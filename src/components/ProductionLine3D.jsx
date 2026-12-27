import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const SENSOR_POINTS = [
  { key: 'point1', label: 'P1', x: -5.4, z: -2.6, y: 3.1, shortName: 'Warehouse / Intake' },
  { key: 'point2', label: 'P2', x: 0.2, z: -0.2, y: 3.0, shortName: 'Assembly / Robots' },
  { key: 'point3', label: 'P3', x: 5.5, z: 1.5, y: 3.0, shortName: 'Packing / Anti-Rust' },
];

function createRobotArm(x, z, rotY = 0) {
  const arm = new THREE.Group();
  arm.position.set(x, 0, z);
  arm.rotation.y = rotY;

  const yellow = new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.35, metalness: 0.25 });
  const dark = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.5, metalness: 0.4 });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.22, 16), dark);
  base.position.y = 0.11;
  base.castShadow = true;
  arm.add(base);

  const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.34, 16), yellow);
  turret.position.y = 0.38;
  turret.castShadow = true;
  arm.add(turret);

  const lower = new THREE.Group();
  lower.position.set(0, 0.52, 0);
  const lowerSeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.85, 0.18), yellow);
  lowerSeg.position.set(0, 0.4, 0);
  lowerSeg.rotation.z = -0.35;
  lowerSeg.castShadow = true;
  lower.add(lowerSeg);

  const joint = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), dark);
  joint.position.set(0.28, 0.72, 0);
  lower.add(joint);

  const upperSeg = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.14, 0.14), yellow);
  upperSeg.position.set(0.62, 0.68, 0);
  upperSeg.rotation.z = -0.18;
  upperSeg.castShadow = true;
  lower.add(upperSeg);

  const claw = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.2), dark);
  claw.position.set(0.98, 0.58, 0);
  lower.add(claw);

  arm.add(lower);
  arm.userData.turret = lower;
  return arm;
}

function createTruck(x, z, rotY = 0) {
  const truck = new THREE.Group();
  truck.position.set(x, 0, z);
  truck.rotation.y = rotY;

  const white = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.5 });
  const cabMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.45 });
  const dark = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.8 });

  const trailer = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.15, 2.7), white);
  trailer.position.set(0, 0.82, 0);
  trailer.castShadow = true;
  truck.add(trailer);

  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.85, 0.85), cabMat);
  cab.position.set(0, 0.65, -1.82);
  cab.castShadow = true;
  truck.add(cab);

  const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.34, 0.08), dark);
  windshield.position.set(0, 0.82, -2.23);
  truck.add(windshield);

  [-0.52, 0.52].forEach((wx) => {
    [-1.7, -0.5, 0.8].forEach((wz) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.18, 12), dark);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, 0.22, wz);
      truck.add(wheel);
    });
  });
  return truck;
}

function createForklift(x, z, rotY = 0) {
  const fl = new THREE.Group();
  fl.position.set(x, 0, z);
  fl.rotation.y = rotY;

  const yellow = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.4 });
  const dark = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.7 });
  const boxMat = new THREE.MeshStandardMaterial({ color: '#d6b98c', roughness: 0.85 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.48, 0.9), yellow);
  body.position.set(0, 0.38, 0);
  body.castShadow = true;
  fl.add(body);

  const cage = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.52, 0.58), dark);
  cage.position.set(0, 0.84, 0.08);
  cage.material = new THREE.MeshStandardMaterial({ color: '#334155', wireframe: true });
  fl.add(cage);

  const mast = new THREE.Mesh(new THREE.BoxGeometry(0.52, 1.35, 0.1), dark);
  mast.position.set(0, 0.8, -0.5);
  fl.add(mast);

  const palletBox = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.44, 0.58), boxMat);
  palletBox.position.set(0, 0.42, -0.84);
  palletBox.castShadow = true;
  fl.add(palletBox);

  return fl;
}

function createPalletRack(x, z, rows = 3) {
  const rack = new THREE.Group();
  rack.position.set(x, 0, z);

  const frameMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.5, metalness: 0.4 });
  const beamMat = new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.4 });
  const boxMat1 = new THREE.MeshStandardMaterial({ color: '#e5d3b3', roughness: 0.85 });
  const boxMat2 = new THREE.MeshStandardMaterial({ color: '#d4be98', roughness: 0.85 });

  const width = 4.2;
  const depth = 0.85;
  const height = rows * 0.9 + 0.3;

  [-width / 2, -width / 6, width / 6, width / 2].forEach((px) => {
    [-depth / 2, depth / 2].forEach((pz) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, height, 0.08), frameMat);
      post.position.set(px, height / 2, pz);
      post.castShadow = true;
      rack.add(post);
    });
  });

  for (let r = 0; r < rows; r += 1) {
    const y = 0.4 + r * 0.88;
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(width + 0.08, 0.07, depth + 0.06), beamMat);
    shelf.position.y = y;
    rack.add(shelf);

    [-1.4, 0, 1.4].forEach((bx, bi) => {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.54, 0.68),
        (r + bi) % 2 === 0 ? boxMat1 : boxMat2
      );
      box.position.set(bx, y + 0.31, 0);
      box.castShadow = true;
      rack.add(box);
    });
  }
  return rack;
}

function createConveyor(x, z, lenX, lenZ) {
  const conv = new THREE.Group();
  conv.position.set(x, 0, z);

  const beltMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.65, metalness: 0.3 });
  const legMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.5, metalness: 0.5 });

  const deck = new THREE.Mesh(new THREE.BoxGeometry(lenX, 0.14, lenZ), beltMat);
  deck.position.y = 0.42;
  deck.castShadow = true;
  deck.receiveShadow = true;
  conv.add(deck);

  const railMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.4 });
  if (lenX >= lenZ) {
    [-lenZ / 2 + 0.04, lenZ / 2 - 0.04].forEach((rz) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(lenX, 0.08, 0.05), railMat);
      rail.position.set(0, 0.51, rz);
      conv.add(rail);
    });
    const legCount = Math.max(2, Math.floor(lenX / 2.2));
    for (let i = 0; i <= legCount; i += 1) {
      const lx = -lenX / 2 + 0.25 + (i * (lenX - 0.5)) / legCount;
      [-lenZ / 2 + 0.1, lenZ / 2 - 0.1].forEach((lz) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.38, 0.08), legMat);
        leg.position.set(lx, 0.19, lz);
        conv.add(leg);
      });
    }
  } else {
    [-lenX / 2 + 0.04, lenX / 2 - 0.04].forEach((rx) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, lenZ), railMat);
      rail.position.set(rx, 0.51, 0);
      conv.add(rail);
    });
    const legCount = Math.max(2, Math.floor(lenZ / 2.0));
    for (let i = 0; i <= legCount; i += 1) {
      const lz = -lenZ / 2 + 0.25 + (i * (lenZ - 0.5)) / legCount;
      [-lenX / 2 + 0.1, lenX / 2 - 0.1].forEach((lx) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.38, 0.08), legMat);
        leg.position.set(lx, 0.19, lz);
        conv.add(leg);
      });
    }
  }
  return conv;
}

export default function ProductionLine3D({ zones, activeZone, onSelectZone, lang }) {
  const containerRef = useRef(null);
  const onSelectRef = useRef(onSelectZone);
  onSelectRef.current = onSelectZone;

  const activeZoneRef = useRef(activeZone);
  activeZoneRef.current = activeZone;

  const [pins, setPins] = useState([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const getSize = () => ({
      w: container.clientWidth || 860,
      h: container.clientHeight || 300,
    });

    const { w: initW, h: initH } = getSize();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#f8fafc');

    // Isometric-feel camera with responsive auto-fit for narrow mobile screens
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    const updateFrustum = (w, h) => {
      const asp = w / Math.max(h, 1);
      const viewD = Math.max(10.6, 15.2 / asp);
      camera.left = -viewD * asp;
      camera.right = viewD * asp;
      camera.top = viewD;
      camera.bottom = -viewD;
      camera.updateProjectionMatrix();
    };
    updateFrustum(initW, initH);

    let yaw = Math.PI / 4; // 45-degree classic isometric angle
    const pitch = 0.62;
    const camDist = 28;

    const updateCamera = () => {
      camera.position.set(
        Math.cos(pitch) * Math.sin(yaw) * camDist,
        Math.sin(pitch) * camDist,
        Math.cos(pitch) * Math.cos(yaw) * camDist
      );
      camera.lookAt(0, 0.4, 0);
    };
    updateCamera();

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      return;
    }
    renderer.setSize(initW, initH);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Soft Studio Lighting (Bright isometric look)
    const hemi = new THREE.HemisphereLight(0xffffff, 0xe2e8f0, 0.95);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xffffff, 0.85);
    sun.position.set(12, 22, 10);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 55;
    const sBound = 16;
    sun.shadow.camera.left = -sBound;
    sun.shadow.camera.right = sBound;
    sun.shadow.camera.top = sBound;
    sun.shadow.camera.bottom = -sBound;
    sun.shadow.bias = -0.0008;
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0xe0f2fe, 0.35);
    fill.position.set(-14, 10, -8);
    scene.add(fill);

    // Factory Floor Slab
    const floorMat = new THREE.MeshStandardMaterial({ color: '#e9eef3', roughness: 0.9 });
    const floor = new THREE.Mesh(new THREE.BoxGeometry(17.5, 0.4, 13.5), floorMat);
    floor.position.y = -0.2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Subtle floor zone markings
    const zonePatches = [
      { x: -5.4, z: -2.6, w: 5.8, d: 6.4, color: '#dbeafe' }, // P1 Warehouse/Intake
      { x: 0.2, z: -0.2, w: 6.2, d: 7.4, color: '#fef3c7' },  // P2 Assembly/Robots
      { x: 5.5, z: 1.5, w: 5.4, d: 6.2, color: '#d1fae5' },   // P3 Packing/Anti-Rust
    ];
    zonePatches.forEach((zp) => {
      const patch = new THREE.Mesh(
        new THREE.PlaneGeometry(zp.w, zp.d),
        new THREE.MeshBasicMaterial({ color: zp.color, transparent: true, opacity: 0.42 })
      );
      patch.rotation.x = -Math.PI / 2;
      patch.position.set(zp.x, 0.015, zp.z);
      scene.add(patch);
    });

    // Cutaway Back Walls
    const wallMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.8 });
    const wallBack = new THREE.Mesh(new THREE.BoxGeometry(17.5, 2.2, 0.22), wallMat);
    wallBack.position.set(0, 1.1, -6.75);
    wallBack.receiveShadow = true;
    scene.add(wallBack);

    const wallLeft = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.2, 13.5), wallMat);
    wallLeft.position.set(-8.75, 1.1, 0);
    wallLeft.receiveShadow = true;
    scene.add(wallLeft);

    // Dock Doors on Left Wall + Incoming Trucks
    [-4.2, -1.8, 0.6].forEach((dz) => {
      const door = new THREE.Mesh(
        new THREE.BoxGeometry(0.26, 1.55, 1.35),
        new THREE.MeshStandardMaterial({ color: '#475569' })
      );
      door.position.set(-8.74, 0.78, dz);
      scene.add(door);

      const truck = createTruck(-10.45, dz, -Math.PI / 2);
      scene.add(truck);
    });

    // Dock Doors on Right Front Edge + Outgoing Trucks
    [0.2, 2.6, 5.0].forEach((dz) => {
      const truck = createTruck(10.4, dz, Math.PI / 2);
      scene.add(truck);
    });

    // Warehouse Pallet Racks (Top Left)
    scene.add(createPalletRack(-5.2, -5.4, 3));
    scene.add(createPalletRack(-5.2, -3.7, 3));
    scene.add(createPalletRack(-5.2, -2.0, 2));

    // Forklifts
    scene.add(createForklift(-7.1, 1.2, 0.4));
    scene.add(createForklift(6.2, 4.9, -0.6));

    // Winding Conveyor Production Line
    scene.add(createConveyor(-3.2, 2.2, 5.2, 0.9));
    scene.add(createConveyor(-0.6, 0.2, 0.9, 4.8));
    scene.add(createConveyor(1.5, -2.1, 4.6, 0.9));
    scene.add(createConveyor(3.5, 0.3, 0.9, 5.2));
    scene.add(createConveyor(5.5, 2.5, 4.6, 0.9));
    // Parallel upper conveyor branch
    scene.add(createConveyor(1.0, -4.5, 6.2, 0.85));

    // Robotic Arms along the conveyors
    const robotArms = [
      createRobotArm(-4.4, 1.0, 0.8),
      createRobotArm(-2.2, 3.3, -1.2),
      createRobotArm(-1.7, 0.2, 0.1),
      createRobotArm(0.6, -0.9, -2.1),
      createRobotArm(2.4, -3.3, 2.5),
      createRobotArm(2.4, 0.8, 0.3),
      createRobotArm(4.6, 1.2, -1.4),
      createRobotArm(-0.8, -5.6, -1.2),
      createRobotArm(2.6, -5.6, -2.0),
    ];
    robotArms.forEach((r) => scene.add(r));

    // Moving Packages along Conveyor
    const pkgGeo = new THREE.BoxGeometry(0.45, 0.28, 0.45);
    const pkgMatBox = new THREE.MeshStandardMaterial({ color: '#d6b98c', roughness: 0.8 });
    const pkgMatBlue = new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.5 });
    const movingPkgs = [];
    for (let i = 0; i < 6; i += 1) {
      const m = new THREE.Mesh(pkgGeo, i % 2 === 0 ? pkgMatBox : pkgMatBlue);
      m.position.set(-5.0 + i * 1.1, 0.64, 2.2);
      m.castShadow = true;
      scene.add(m);
      movingPkgs.push({ mesh: m, offset: i * 0.16 });
    }

    // Packing Pallets on Right Side (Anti-Rust Packing Area)
    const palletMat = new THREE.MeshStandardMaterial({ color: '#92400e', roughness: 0.9 });
    const crateMat = new THREE.MeshStandardMaterial({ color: '#e5d3b3', roughness: 0.8 });
    [
      [6.2, -1.2],
      [7.4, -1.2],
      [6.2, 0.2],
      [7.4, 0.2],
    ].forEach(([px, pz], idx) => {
      const pal = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.14, 0.9), palletMat);
      pal.position.set(px, 0.07, pz);
      scene.add(pal);
      const stack = new THREE.Mesh(
        new THREE.BoxGeometry(0.78, idx % 2 === 0 ? 0.72 : 1.0, 0.78),
        crateMat
      );
      stack.position.set(px, idx % 2 === 0 ? 0.5 : 0.64, pz);
      stack.castShadow = true;
      scene.add(stack);
    });

    // Glass Control Room (Bottom Center-Front)
    const glassMat = new THREE.MeshStandardMaterial({
      color: '#bae6fd',
      transparent: true,
      opacity: 0.35,
      roughness: 0.1,
    });
    const glassFront = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.5, 0.08), glassMat);
    glassFront.position.set(0.2, 0.75, 4.0);
    scene.add(glassFront);

    const glassRight = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.5, 2.7), glassMat);
    glassRight.position.set(2.4, 0.75, 5.35);
    scene.add(glassRight);

    const glassLeft = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.5, 2.7), glassMat);
    glassLeft.position.set(-2.0, 0.75, 5.35);
    scene.add(glassLeft);

    // Control Room Desks + Blue Monitors
    [-0.9, 1.1].forEach((dx) => {
      const desk = new THREE.Mesh(
        new THREE.BoxGeometry(1.3, 0.55, 0.6),
        new THREE.MeshStandardMaterial({ color: '#f1f5f9' })
      );
      desk.position.set(dx, 0.28, 5.2);
      scene.add(desk);

      const mon = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, 0.38, 0.06),
        new THREE.MeshStandardMaterial({ color: '#0284c7', emissive: '#0284c7', emissiveIntensity: 0.5 })
      );
      mon.position.set(dx, 0.78, 5.08);
      scene.add(mon);
    });

    // 3 Sensor Beacons (P1, P2, P3)
    const clickableMeshes = [];
    const sensorRefs = {};
    SENSOR_POINTS.forEach((sp) => {
      const z = zones[sp.key];
      const isWarn = z?.status === 'warning';
      const color = isWarn ? 0xf59e0b : 0x10b981;

      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, sp.y - 0.5, 10),
        new THREE.MeshStandardMaterial({ color: '#475569' })
      );
      pole.position.set(sp.x, (sp.y - 0.5) / 2, sp.z);
      scene.add(pole);

      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 20, 20),
        new THREE.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: 0.55,
          roughness: 0.2,
        })
      );
      orb.position.set(sp.x, sp.y, sp.z);
      orb.userData.zoneKey = sp.key;
      scene.add(orb);
      clickableMeshes.push(orb);

      const ringMat = new THREE.MeshBasicMaterial({
        color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.55,
      });
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.65, 0.92, 32), ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(sp.x, 0.05, sp.z);
      scene.add(ring);

      sensorRefs[sp.key] = { orb, ring, ringMat, pos: new THREE.Vector3(sp.x, sp.y + 0.55, sp.z) };
    });

    // Drag to rotate slightly + Click sensor orb
    let isDragging = false;
    let dragMoved = false;
    let prevX = 0;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onDown = (e) => {
      isDragging = true;
      dragMoved = false;
      prevX = e.clientX;
    };
    const onMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      if (Math.abs(dx) > 3) dragMoved = true;
      yaw -= dx * 0.006;
      yaw = Math.max(0.25, Math.min(1.3, yaw));
      prevX = e.clientX;
      updateCamera();
    };
    const onUp = (e) => {
      if (!dragMoved) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits.length > 0 && hits[0].object.userData.zoneKey) {
          onSelectRef.current(hits[0].object.userData.zoneKey);
        }
      }
      isDragging = false;
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const handleResize = () => {
      if (!container) return;
      const { w, h } = getSize();
      updateFrustum(w, h);
      renderer.setSize(w, h);
      projectPins();
    };
    window.addEventListener('resize', handleResize);

    // Project 3D pin coordinates to 2D overlay labels
    const projectPins = () => {
      const { w, h } = getSize();
      const projected = SENSOR_POINTS.map((sp) => {
        const v = sensorRefs[sp.key].pos.clone().project(camera);
        return {
          key: sp.key,
          label: sp.label,
          shortName: sp.shortName,
          left: (v.x * 0.5 + 0.5) * w,
          top: (-v.y * 0.5 + 0.5) * h,
        };
      });
      setPins(projected);
    };

    let animId;
    let frameCount = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Gently animate robotic arms
      robotArms.forEach((arm, idx) => {
        if (arm.userData.turret) {
          arm.userData.turret.rotation.y = Math.sin(t * 1.4 + idx * 0.9) * 0.45;
        }
      });

      // Move packages along lower conveyor
      movingPkgs.forEach(({ mesh, offset }) => {
        const p = (t * 0.14 + offset) % 1;
        mesh.position.x = -5.4 + p * 4.4;
      });

      // Pulse sensor beacons
      SENSOR_POINTS.forEach((sp, idx) => {
        const ref = sensorRefs[sp.key];
        const isSel = sp.key === activeZoneRef.current;
        const s = 1 + Math.sin(t * 3 + idx * 1.5) * (isSel ? 0.18 : 0.08);
        ref.orb.scale.set(s, s, s);
        ref.ringMat.opacity = isSel ? 0.85 : 0.35;
      });

      renderer.render(scene, camera);
      frameCount += 1;
      if (frameCount % 3 === 1 || isDragging) {
        projectPins();
      }
    };
    projectPins();
    animate();

    return () => {
      cancelAnimationFrame(animId);
      renderer.domElement.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [zones]);

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-inner">
      <div
        ref={containerRef}
        className="h-[300px] w-full cursor-grab touch-pan-y active:cursor-grabbing sm:h-[430px]"
      />

      {/* Top HUD Tag */}
      <div className="pointer-events-none absolute left-2 top-2 flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/90 px-2 py-1 font-mono text-[10px] font-medium text-slate-700 shadow-sm backdrop-blur sm:left-3 sm:top-3 sm:gap-2 sm:px-2.5 sm:py-1.5 sm:text-[11px]">
        <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
        <span className="hidden sm:inline">Three.js Isometric Smart Factory • </span>
        {lang === 'th' ? 'ลากเพื่อหมุน / คลิกจุด P1-P3' : 'Drag to rotate / Click P1-P3'}
      </div>

      {/* Floating 3D Sensor Labels */}
      {pins.map((pin) => {
        const z = zones[pin.key];
        const latest = z.series[z.series.length - 1];
        const isSel = activeZone === pin.key;
        const isWarn = z.status === 'warning';
        return (
          <button
            key={pin.key}
            type="button"
            onClick={() => onSelectZone(pin.key)}
            style={{
              left: `${pin.left}px`,
              top: `${pin.top}px`,
              transform: 'translate(-50%, -100%)',
            }}
            className={`absolute z-10 flex items-center gap-1 whitespace-nowrap rounded-md border px-1.5 py-0.5 font-mono text-[9px] shadow-md backdrop-blur transition hover:scale-105 sm:gap-1.5 sm:rounded-lg sm:px-2 sm:py-1 sm:text-[10px] ${
              isSel
                ? 'border-slate-900 bg-slate-900 text-white'
                : isWarn
                  ? 'border-amber-300 bg-amber-50/95 text-amber-950'
                  : 'border-emerald-300 bg-white/95 text-slate-800'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isWarn ? 'bg-amber-400' : 'bg-emerald-500'
              }`}
            />
            <span className="font-bold">{pin.label}</span>
            <span className={isSel ? 'text-rose-300' : 'text-rose-600'}>
              {latest.temp.toFixed(1)}°C
            </span>
            <span className={isSel ? 'text-sky-300' : 'text-sky-700'}>
              {latest.humidity}%
            </span>
          </button>
        );
      })}

      {/* Bottom Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-4 py-2.5">
        <div className="flex flex-wrap gap-2">
          {SENSOR_POINTS.map((sp) => {
            const z = zones[sp.key];
            const isSel = activeZone === sp.key;
            const isWarn = z.status === 'warning';
            return (
              <button
                key={sp.key}
                type="button"
                onClick={() => onSelectZone(sp.key)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${
                  isSel
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isWarn ? 'bg-amber-400' : 'bg-emerald-500'
                  }`}
                />
                <strong>{sp.label}</strong> {sp.shortName}
              </button>
            );
          })}
        </div>
        <div className="font-mono text-[11px] text-slate-500">
          Temp Spec: <strong className="text-rose-600">18–26°C</strong> | Humidity Spec:{' '}
          <strong className="text-sky-600">45–75% RH</strong>
        </div>
      </div>
    </div>
  );
}
