export const profile = {
  email: 'natthawatkud23@gmail.com',
  phone: '096-4699493',
  github: 'https://n-kid23.github.io/Natthawat.K-Portfolio/',
  cv: {
    th: 'https://drive.google.com/file/d/1HkpeYPyFsmxzYoBWo55joy_cB53sRjvF/view?usp=drive_link',
    en: 'https://drive.google.com/file/d/19ZQ6EbRuwR0TaTKOlJT9kYjEcBjI9k58/view?usp=drive_link',
  },
  location: {
    th: 'อ.บางปะอิน จ.พระนครศรีอยุธยา',
    en: 'Bang Pa-in, Phra Nakhon Si Ayutthaya, Thailand',
  },
  name: {
    th: 'ณัฐวรรธน์ กุดนอก',
    en: 'Natthawat Kudnok',
  },
  shortName: 'Natthawat.K',
  role: {
    th: 'Full-Stack Developer | System & Network Engineer | IT Specialist (ภาคการผลิต)',
    en: 'Full-Stack Developer | System & Network Engineer | IT Specialist (Manufacturing)',
  },
  summary: {
    th: 'Full-Stack Developer และดูแลระบบ IT/Network ในโรงงานอุตสาหกรรม ประสบการณ์ 3 ปี ในงานเปลี่ยนระบบเอกสารกระดาษเป็นดิจิทัล (AIDX) ออกแบบฐานข้อมูล (PostgreSQL, MySQL, Kintone) ทำเว็บแอปพลิเคชัน ดูแลระบบ Network ภายใน (VLAN, Firewall, PPSK) และดึงข้อมูลจากเครื่องจักร (IIoT) มาทำ Real-time Dashboard สำหรับดูค่า % Yield, OEE และ Temperature & Humidity',
    en: 'Full-Stack Developer and IT/Network engineer in manufacturing with 3 years of experience digitizing paper workflows (AIDX), designing databases (PostgreSQL, MySQL, Kintone), building web apps, managing plant networks (VLAN, Firewall, PPSK), and collecting machine/sensor data (IIoT) for real-time % Yield, OEE, and Temperature & Humidity dashboards.',
  },
  highlights: [
    { label: { th: 'ประสบการณ์', en: 'Experience' }, value: { th: '3 ปี', en: '3 Years' }, note: { th: 'ภาคการผลิต (NMB-MinebeaMitsumi)', en: 'Manufacturing (NMB-MinebeaMitsumi)' } },
    { label: { th: 'สายงานหลัก', en: 'Core Focus' }, value: { th: 'Full-Stack + IT', en: 'Full-Stack + IT' }, note: { th: 'Web App, DB, Network, IIoT', en: 'Web App, DB, Network, IIoT' } },
    { label: { th: 'มาตรฐานโรงงาน', en: 'Plant Standards' }, value: { th: 'ISO 9001 / IATF', en: 'ISO 9001 / IATF' }, note: { th: 'ผ่านอบรม Internal Audit', en: 'Internal Audit Training' } },
    { label: { th: 'สถานะ', en: 'Status' }, value: { th: 'Open to talk', en: 'Open to talk' }, note: { th: 'TH / EN Resume & Portfolio', en: 'TH / EN Resume & Portfolio' } },
  ],
};

export const uiText = {
  th: {
    nav: {
      demo: 'ตัวอย่างระบบ',
      projects: 'ผลงาน',
      skills: 'ทักษะ',
      experience: 'ประสบการณ์',
      contact: 'ติดต่อ',
    },
    hero: {
      badge: 'Manufacturing IT • Full-Stack • Network • IIoT',
      ctaProjects: 'ดูตัวอย่างผลงาน',
      ctaDemo: 'ดู Mock Dashboard',
      ctaCv: 'ดู CV (PDF)',
      copyEmail: 'คัดลอกอีเมล',
      copied: 'คัดลอกแล้ว',
      terminalTitle: 'system-overview.sh',
    },
    demo: {
      eyebrow: 'Interactive Preview',
      title: 'ตัวอย่าง Real-time Dashboard (% Yield, OEE & Downtime)',
      subtitle: 'หน้าตัวอย่างจำลองการแสดงผล KPI จากสายการผลิต เหมือนโครงสร้างที่ใช้จริงบน Grafana / Looker Studio พร้อมยอด Output / NG = % Yield แยกตาม Line A, B, C และรายละเอียด NG Case โดยใช้ข้อมูลจำลองทั้งหมด ไม่เปิดเผยข้อมูลบริษัท',
      sampleBadge: 'Simulated Sample Data',
      tabs: {
        oee: '% Yield & OEE',
        outputNg: 'Output / NG แยก Line',
        downtime: 'Downtime (นาที)',
        lines: 'สถานะเครื่องจักร',
      },
      kpis: [
        { label: 'Average Yield', value: '96.97%', sub: 'Output 23,310 • NG 684 ชิ้น' },
        { label: 'Average OEE', value: '84.2%', sub: 'Availability × Perf × Quality' },
        { label: 'Total Downtime', value: '142 min', sub: 'รอบ 7 วัน (ข้อมูลจำลอง)' },
        { label: 'Active Nodes', value: '12 / 12', sub: 'ESP32 / MQTT → SQLite' },
      ],
      env: {
        eyebrow: 'Environment Monitoring • Rust Prevention',
        title: 'ตัวอย่าง Real-time Dashboard (Temperature & Humidity)',
        subtitle: 'จำลองผัง 3D Layout (Three.js) สำหรับจุดวัด 3 จุดใน Production Line แยกกราฟอุณหภูมิ (18–26°C) และความชื้น (45–75% RH) เพื่อเฝ้าระวังปัญหาสนิมในสายการผลิต',
        badge: 'Three.js 3D • Mockup on SQLite (WAL)',
        zones: {
          point1: 'Point 1: Stamping / Raw Mat',
          point2: 'Point 2: Machining / Assembly',
          point3: 'Point 3: Packing / Anti-Rust',
        },
        currentTemp: 'อุณหภูมิปัจจุบัน',
        currentHumidity: 'ความชื้นปัจจุบัน',
        targetRange: 'ช่วงมาตรฐาน (Spec)',
        statusLabel: 'สถานะจุดวัด',
        normal: 'ปกติ (In Spec)',
        warning: 'เสี่ยงเกิดสนิม (Watch)',
      },
    },
    projects: {
      eyebrow: 'Selected Work',
      title: 'ผลงานและสถาปัตยกรรมระบบ',
      subtitle: 'คัดแยกตาม 3 หมวดงานหลักจาก Resume V3 พร้อมแผนผังการทำงาน (Architecture Diagram) กดที่การ์ดเพื่อดูรายละเอียดปัญหา แนวทางแก้ และ Tech Stack',
      filters: {
        all: 'ทั้งหมด',
        fullstack: 'Full-Stack & DB',
        network: 'IT Network & Security',
        iiot: 'IIoT & AI',
      },
      viewDetail: 'ดูรายละเอียด',
      modal: {
        problem: 'ปัญหาหน้างาน',
        solution: 'สิ่งที่ลงมือทำ',
        architecture: 'แผนผังระบบ (Architecture)',
        stack: 'Tech Stack',
        result: 'ผลลัพธ์',
        note: 'หมายเหตุ: ใช้แผนผังและข้อมูลจำลองเพื่อไม่เปิดเผยข้อมูลภายในบริษัท',
      },
    },
    skills: {
      eyebrow: 'Technical Stack',
      title: 'ทักษะทางเทคนิค',
      subtitle: 'จัดกลุ่มตามประสบการณ์ใช้งานจริงในโรงงานและการดูแลระบบ',
    },
    experience: {
      eyebrow: 'Background',
      title: 'ประสบการณ์การทำงานและการศึกษา',
      workTitle: 'ประสบการณ์การทำงาน',
      eduTitle: 'การศึกษา',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'ช่องทางติดต่อ',
      subtitle: 'สนใจพูดคุยเรื่องงานสาย Full-Stack Developer, System & Network Engineer หรือ IT Specialist ภาคการผลิต ติดต่อได้ตามช่องทางด้านล่างครับ',
      emailLabel: 'อีเมล',
      phoneLabel: 'โทรศัพท์',
      locationLabel: 'พื้นที่',
      copyBtn: 'คัดลอกอีเมล',
      copiedBtn: 'คัดลอกแล้ว',
    },
    footer: 'สร้างด้วย Vite + React + Tailwind CSS • ข้อมูลกราฟทั้งหมดเป็น Simulated Sample Data',
  },
  en: {
    nav: {
      demo: 'Live Demo',
      projects: 'Projects',
      skills: 'Skills',
      experience: 'Experience',
      contact: 'Contact',
    },
    hero: {
      badge: 'Manufacturing IT • Full-Stack • Network • IIoT',
      ctaProjects: 'View Projects',
      ctaDemo: 'Open Mock Dashboard',
      ctaCv: 'View CV (PDF)',
      copyEmail: 'Copy Email',
      copied: 'Copied',
      terminalTitle: 'system-overview.sh',
    },
    demo: {
      eyebrow: 'Interactive Preview',
      title: 'Real-time Dashboard Sample (% Yield, OEE & Downtime)',
      subtitle: 'An interactive sample modeled after the Grafana / Looker Studio production dashboards I build, including daily Output / NG = % Yield by Line A, B, C and NG case breakdowns. All values shown here are simulated and contain no confidential company data.',
      sampleBadge: 'Simulated Sample Data',
      tabs: {
        oee: '% Yield & OEE',
        outputNg: 'Output / NG by Line',
        downtime: 'Downtime (min)',
        lines: 'Machine Status',
      },
      kpis: [
        { label: 'Average Yield', value: '96.97%', sub: 'Output 23,310 • NG 684 pcs' },
        { label: 'Average OEE', value: '84.2%', sub: 'Availability × Perf × Quality' },
        { label: 'Total Downtime', value: '142 min', sub: '7-day sample window' },
        { label: 'Active Nodes', value: '12 / 12', sub: 'ESP32 / MQTT → SQLite' },
      ],
      env: {
        eyebrow: 'Environment Monitoring • Rust Prevention',
        title: 'Real-time Dashboard Sample (Temperature & Humidity)',
        subtitle: 'Interactive Three.js 3D layout of 3 sensor points across a production line, with separate charts for Temperature (18–26°C) and Humidity (45–75% RH) to prevent rust defects.',
        badge: 'Three.js 3D • Mockup on SQLite (WAL)',
        zones: {
          point1: 'Point 1: Stamping / Raw Mat',
          point2: 'Point 2: Machining / Assembly',
          point3: 'Point 3: Packing / Anti-Rust',
        },
        currentTemp: 'Current Temp',
        currentHumidity: 'Current Humidity',
        targetRange: 'Target Spec',
        statusLabel: 'Sensor Status',
        normal: 'Normal (In Spec)',
        warning: 'Rust Risk (Watch)',
      },
    },
    projects: {
      eyebrow: 'Selected Work',
      title: 'Projects & System Architecture',
      subtitle: 'Grouped into the 3 core tracks from my V3 resume, with clean architecture diagrams. Click any card to view the problem, implementation, and stack.',
      filters: {
        all: 'All',
        fullstack: 'Full-Stack & DB',
        network: 'IT Network & Security',
        iiot: 'IIoT & AI',
      },
      viewDetail: 'View details',
      modal: {
        problem: 'Problem',
        solution: 'What I Built',
        architecture: 'System Architecture',
        stack: 'Tech Stack',
        result: 'Outcome',
        note: 'Note: Diagrams and sample metrics are generalized to protect confidential plant data.',
      },
    },
    skills: {
      eyebrow: 'Technical Stack',
      title: 'Technical Skills',
      subtitle: 'Organized by the tools and technologies used in daily manufacturing IT work.',
    },
    experience: {
      eyebrow: 'Background',
      title: 'Experience & Education',
      workTitle: 'Work Experience',
      eduTitle: 'Education',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Get in Touch',
      subtitle: 'Open to discussing Full-Stack Developer, System & Network Engineer, or Manufacturing IT Specialist roles.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      locationLabel: 'Location',
      copyBtn: 'Copy Email',
      copiedBtn: 'Copied',
    },
    footer: 'Built with Vite + React + Tailwind CSS • All chart metrics are Simulated Sample Data',
  },
};

export const projects = [
  {
    id: 'aidx-paperless',
    category: 'fullstack',
    diagramType: 'aidx',
    title: {
      th: 'AIDX Paperless Web App',
      en: 'AIDX Paperless Web App',
    },
    subtitle: {
      th: 'เปลี่ยนระบบเอกสารกระดาษหน้างานเป็นเว็บแอปดิจิทัล',
      en: 'Replacing shop-floor paper forms with internal web apps',
    },
    summary: {
      th: 'ทำเว็บแอปภายในโรงงานด้วย React, Next.js, Vite และ Google Apps Script (GAS) เพื่อลดงานกรอกเอกสารซ้ำซ้อนและรวมศูนย์ข้อมูลการผลิต',
      en: 'Built internal factory web apps using React, Next.js, Vite, and Google Apps Script (GAS) to cut manual paperwork and centralize production records.',
    },
    problem: {
      th: 'พนักงานหน้างานต้องจดข้อมูลลงกระดาษแล้วนำไปคีย์ซ้ำลงไฟล์อีกที ทำให้เสียเวลา ค้นหาย้อนหลังยาก และเกิดข้อผิดพลาดจากการคีย์ซ้ำ',
      en: 'Shop-floor staff recorded checks on paper and re-entered them into spreadsheets later, slowing down work and causing duplicate-entry errors.',
    },
    solution: {
      th: 'พัฒนาฟอร์มเว็บแอปให้กรอกผ่านหน้าจอได้ทันที เชื่อมต่อฐานข้อมูล PostgreSQL / MySQL และ Kintone แบบ Real-time พร้อมจัดเก็บประวัติการแก้ไขและหน้าค้นหาข้อมูลย้อนหลัง',
      en: 'Built browser-based forms connected directly to PostgreSQL / MySQL and Kintone in real time, with searchable logs and clean validation rules.',
    },
    result: {
      th: 'ลดเวลาทำงานเอกสารของพนักงานหน้างานและลดปัญหาการคีย์ข้อมูลซ้ำซ้อนลงได้อย่างชัดเจน',
      en: 'Cut manual paperwork time on the shop floor and reduced duplicate data entry across production teams.',
    },
    stack: ['React', 'Next.js', 'Vite', 'Google Apps Script (GAS)', 'PostgreSQL', 'MySQL', 'Kintone'],
  },
  {
    id: 'yield-oee-dashboard',
    category: 'fullstack',
    diagramType: 'dashboard',
    title: {
      th: 'Real-time % Yield & OEE Dashboard',
      en: 'Real-time % Yield & OEE Dashboard',
    },
    subtitle: {
      th: 'ติดตามค่า % Yield และ OEE พร้อมระบบอีเมลแจ้งเตือนอัตโนมัติ',
      en: 'Live % Yield & OEE tracking with automated email alerts',
    },
    summary: {
      th: 'ทำหน้า Dashboard สรุปผลผลิตและประสิทธิภาพเครื่องจักรแบบ Real-time พร้อมส่งอีเมลแจ้งเตือนเมื่อค่าหลุดเกณฑ์ และรันระบบบน Linux Server ด้วย Docker',
      en: 'Built real-time KPI dashboards with automated threshold email alerts, deployed reliably on Linux servers with Docker and Git version control.',
    },
    problem: {
      th: 'ทีมผลิตต้องรอรวบรวมรายงานตอนจบกะถึงจะเห็นปัญหาค่า % Yield ตกหรือเครื่องจักรหยุด ทำให้เข้าไปแก้ปัญหาหน้างานช้ากว่าที่ควร',
      en: 'Supervisors only saw yield drops or stoppages in end-of-shift reports, delaying troubleshooting on the production line.',
    },
    solution: {
      th: 'ดึงข้อมูลการผลิตมารวมบนฐานข้อมูลกลาง ทำหน้า Dashboard ดูแนวโน้มได้ทันที ตั้ง Trigger ส่งอีเมลแจ้งเตือนอัตโนมัติ และ Deploy ด้วย Docker + Git เพื่ออัปเดตและ Backup/Recovery ได้ไว',
      en: 'Consolidated production logs into a central database, built live dashboards with automated email alerts, and containerized deployments with Docker and Git.',
    },
    result: {
      th: 'ทีมเห็นความผิดปกติหน้างานได้เร็วขึ้น และอัปเดต/กู้คืนระบบได้เสถียรขึ้น',
      en: 'Teams detect and fix line issues faster, while server updates and backup/recovery stay predictable and stable.',
    },
    stack: ['PostgreSQL', 'MySQL', 'Kintone', 'Grafana', 'Looker Studio', 'Linux Server', 'Docker', 'Git'],
  },
  {
    id: 'plant-network-vlan',
    category: 'network',
    diagramType: 'network',
    title: {
      th: 'Plant VLAN, PPSK & Firewall Architecture',
      en: 'Plant VLAN, PPSK & Firewall Architecture',
    },
    subtitle: {
      th: 'แยกวง Network ตามแผนก คุม Bandwidth และจำกัดสิทธิ์เข้าถึงข้อมูล',
      en: 'Department VLAN segmentation, bandwidth limits, and firewall policy',
    },
    summary: {
      th: 'วางระบบ Network ภายใน (Router, Switch, TCP/IP, VLAN) ตั้งค่า PPSK และกฎ Firewall แบบระบุ Destination IP พร้อมวางจุดติดตั้ง AP หน้างาน',
      en: 'Designed internal networks (Router, Switch, TCP/IP, VLAN), configured PPSK and destination-IP firewall rules, and planned on-site AP coverage.',
    },
    problem: {
      th: 'การใช้งาน Network ร่วมกันวงเดียวทำให้เกิดคอขวดและเน็ตช้า รวมถึงมีความเสี่ยงหากอุปกรณ์หรือแผนกหนึ่งเข้าถึงข้อมูลที่ไม่เกี่ยวข้องได้โดยตรง',
      en: 'Flat network traffic caused congestion and bottlenecks, while lacking strict isolation between departments and shop-floor devices.',
    },
    solution: {
      th: 'แบ่ง VLAN ตามแผนกและจำกัด Bandwidth ของแต่ละวง ตั้งค่า PPSK และ Firewall rules (บล็อก/อนุญาตตาม Destination IP) รวมถึงจัดวางตำแหน่ง Router / Access Point และแก้ปัญหาหน้างาน',
      en: 'Segmented traffic into per-department VLANs with bandwidth caps, enforced PPSK and destination-IP firewall rules, and planned AP placement for reliable coverage.',
    },
    result: {
      th: 'ลดปัญหาเน็ตช้าและคอขวดของระบบ แยกสิทธิ์การเข้าถึงข้อมูลชัดเจน และช่วยให้พนักงานกับเครื่องจักรทำงานต่อเนื่อง',
      en: 'Reduced network slowdowns and bottlenecks, tightened access control between departments, and kept staff and machines online.',
    },
    stack: ['TCP/IP', 'VLAN', 'Router & Switch', 'Firewall Rules', 'PPSK', 'VPN', 'Access Point'],
  },
  {
    id: 'iiot-pipeline',
    category: 'iiot',
    diagramType: 'iiot',
    title: {
      th: 'IIoT Machine Monitoring Pipeline',
      en: 'IIoT Machine Monitoring Pipeline',
    },
    subtitle: {
      th: 'ดึงข้อมูลจากเครื่องจักรแบบ Real-time ตั้งแต่เซ็นเซอร์ถึงหน้ากราฟ',
      en: 'End-to-end machine data pipeline from ESP32 sensors to live charts',
    },
    summary: {
      th: 'เก็บข้อมูลจากเครื่องจักรด้วย ESP32/ESP8266 ส่งผ่าน MQTT, Node-RED และ FastAPI (Python) บันทึกลง PostgreSQL / MySQL แล้วแสดงผลบน Grafana และ Looker Studio',
      en: 'Collected machine telemetry with ESP32/ESP8266 over MQTT, Node-RED, and FastAPI (Python), stored in PostgreSQL / MySQL, and visualized in Grafana and Looker Studio.',
    },
    problem: {
      th: 'ข้อมูลการทำงานและ Downtime ของเครื่องจักรบางชุดยังต้องจดด้วยมือ ทำให้ไม่เห็นจังหวะที่เครื่องหยุดหรือทำงานช้าแบบทันที',
      en: 'Machine runtime and downtime data were not captured automatically, leaving blind spots during brief stops and cycle slowdowns.',
    },
    solution: {
      th: 'เขียน Firmware บน ESP32/ESP8266 ส่ง Payload ผ่าน MQTT Broker เข้า Node-RED และ FastAPI เพื่อ Validate แล้วเขียนลง PostgreSQL / MySQL แบบ Real-time จากนั้นสร้างกราฟติดตามบน Grafana และ Looker Studio',
      en: 'Built ESP32/ESP8266 firmware publishing via MQTT to Node-RED and FastAPI (Python), persisted structured events to PostgreSQL / MySQL, and built Grafana / Looker Studio charts.',
    },
    result: {
      th: 'เห็นสถานะเครื่องจักรแบบ Real-time และช่วยลด Downtime ของเครื่องจักรลงได้',
      en: 'Provided live visibility into machine status and helped reduce unplanned machine downtime.',
    },
    stack: ['ESP32 / ESP8266', 'Arduino IDE', 'MQTT', 'Node-RED', 'FastAPI (Python)', 'PostgreSQL', 'MySQL', 'Grafana'],
  },
  {
    id: 'local-llm-rootcause',
    category: 'iiot',
    diagramType: 'llm',
    title: {
      th: 'Local LLM Root-Cause Assistant (C.T.A.R.)',
      en: 'Local LLM Root-Cause Assistant (C.T.A.R.)',
    },
    subtitle: {
      th: 'วิเคราะห์ต้นตอปัญหาการผลิตและแจ้งเตือนล่วงหน้าแบบ On-Premise',
      en: 'On-premise LLM integration for root-cause analysis and early alerts',
    },
    summary: {
      th: 'เชื่อมข้อมูลการผลิตจากฐานข้อมูลเข้ากับ Local LLM พร้อมออกแบบ Prompt ด้วยกรอบ C.T.A.R. เพื่อช่วยสรุปสาเหตุปัญหาและแจ้งเตือนก่อนเครื่องจักรเสีย',
      en: 'Connected production logs to an on-premise Local LLM using C.T.A.R. prompt engineering to assist root-cause analysis and flag early failure warnings.',
    },
    problem: {
      th: 'ข้อมูล Log และประวัติการเสียมีจำนวนมาก การไล่ดูย้อนหลังเพื่อหาต้นตอปัญหา (Root Cause) ใช้เวลานาน และไม่สามารถส่งข้อมูลโรงงานขึ้น Cloud ภายนอกได้',
      en: 'Reviewing raw fault logs manually took too long, and plant confidentiality rules prevented sending production data to external cloud APIs.',
    },
    solution: {
      th: 'รัน Local LLM ภายในระบบเองและดึงเฉพาะสรุป Log การผลิตส่งเข้าไปวิเคราะห์ด้วยโครงสร้าง Prompt แบบ C.T.A.R. (Context, Task, Action, Result) เพื่อจัดลำดับสาเหตุที่เป็นไปได้และแจ้งเตือนทีมซ่อมบำรุง',
      en: 'Integrated a Local LLM with structured production summaries using the C.T.A.R. prompt framework to surface likely root causes and trigger early maintenance warnings.',
    },
    result: {
      th: 'ช่วยให้ทีมวิเคราะห์หาต้นตอปัญหาได้เร็วขึ้น โดยข้อมูลยังอยู่ภายในองค์กรทั้งหมด',
      en: 'Sped up fault investigation and early warning checks while keeping all production data strictly on-premise.',
    },
    stack: ['Local LLM', 'Prompt Engineering (C.T.A.R.)', 'Python', 'FastAPI', 'PostgreSQL', 'MySQL', 'Kintone', 'Google AI Studio'],
  },
];

export const skillGroups = [
  {
    title: 'Full-Stack Developer',
    items: ['JavaScript', 'Python', 'HTML', 'CSS', 'SQL', 'React', 'Next.js', 'Vite', 'FastAPI', 'Google Apps Script (GAS)'],
  },
  {
    title: 'Database & Data Analyst',
    items: ['PostgreSQL', 'MySQL', 'Kintone', 'SQL', 'Looker Studio', 'Grafana', 'Node-RED', 'Data Visualization (% Yield, OEE)'],
  },
  {
    title: 'System & Network',
    items: ['Linux Server', 'Docker', 'TCP/IP', 'VLAN', 'Router', 'Switch', 'Firewall', 'VPN', 'PPSK', 'Network Troubleshooting'],
  },
  {
    title: 'IIoT & AI',
    items: ['ESP32', 'ESP8266', 'MQTT Protocol', 'Local LLM Integration', 'Prompt Engineering (C.T.A.R. Framework)'],
  },
  {
    title: 'Tools & Process',
    items: ['Git / Version Control', 'VS Code', 'Codex', 'Google AI Studio', 'Arduino IDE', 'System Documentation', 'Internal Audit (ISO 9001, IATF 16949)'],
  },
];

export const experience = {
  company: 'NMB-MinebeaMitsumi',
  period: {
    th: 'กุมภาพันธ์ 2567 – ปัจจุบัน',
    en: 'Feb 2024 – Present',
  },
  role: {
    th: 'Staff Engineer (Full-Stack Developer, IT Network & IIoT)',
    en: 'Staff Engineer (Full-Stack Developer, IT Network & IIoT)',
  },
  groups: [
    {
      title: 'Full-Stack & Database',
      bullets: {
        th: [
          'พัฒนาเว็บแอปภายในโรงงาน (AIDX) ด้วย React, Next.js, Vite และ Google Apps Script (GAS) เพื่อเปลี่ยนงานเอกสารกระดาษเป็นดิจิทัล ลดเวลาทำงานของพนักงานหน้างานลงได้',
          'ออกแบบและดูแลฐานข้อมูล (PostgreSQL, MySQL) เชื่อมข้อมูลกับ Kintone เพื่อเก็บข้อมูลการผลิตแบบ Real-time ลดปัญหาการคีย์ข้อมูลซ้ำซ้อนลงได้',
          'ทำหน้า Real-time Dashboard พร้อมระบบส่งอีเมลแจ้งเตือนอัตโนมัติ สำหรับติดตามค่า % Yield และ OEE ช่วยให้ทีมเห็นปัญหาหน้างานและเข้าไปแก้ไขได้เร็วขึ้น',
          'ดูแล Linux Server และ Deploy โปรเจกต์ด้วย Docker พร้อมใช้ Git เก็บเวอร์ชันโค้ด ทำให้อัปเดตระบบและกู้คืนข้อมูล (Backup/Recovery) ได้รวดเร็วและเสถียรยิ่งขึ้น',
        ],
        en: [
          'Built internal factory web apps (AIDX) with React, Next.js, Vite, and Google Apps Script (GAS) to replace paper forms and cut manual work time for shop-floor staff.',
          'Designed and maintained PostgreSQL and MySQL databases integrated with Kintone to log real-time production data and reduce duplicate data entry.',
          'Built real-time dashboards with automated email alerts to track % Yield and OEE so teams spot and fix line issues faster.',
          'Managed Linux servers, deployed services with Docker, and used Git for version control to keep updates and backup/recovery fast and reliable.',
        ],
      },
    },
    {
      title: 'IT Network & Security',
      bullets: {
        th: [
          'วางระบบ Network ภายในองค์กร (Router, Switch, TCP/IP, VLAN) แยกวงตามแผนกและจำกัด Bandwidth ช่วยลดปัญหาเน็ตช้าและคอขวดของระบบ',
          'ตั้งค่า PPSK และกฎ Firewall (บล็อก/อนุญาตตาม Destination IP) เพื่อแบ่งสิทธิ์การเข้าถึงข้อมูลของแต่ละแผนกและป้องกันข้อมูลรั่วไหล',
          'วางจุดติดตั้ง Router / Access Point และแก้ปัญหา Network หน้างาน ให้พนักงานและเครื่องจักรใช้งานได้ต่อเนื่อง',
        ],
        en: [
          'Set up and maintained internal networks (Router, Switch, TCP/IP, VLAN), segmenting by department with bandwidth limits to reduce slowdowns and bottlenecks.',
          'Configured PPSK and Firewall rules (allow/block by destination IP) to isolate department access and prevent data leaks.',
          'Planned Router / Access Point placement and debugged on-site network issues to keep staff and production machines online.',
        ],
      },
    },
    {
      title: 'IIoT & Data Analytics',
      bullets: {
        th: [
          'ดึงข้อมูลจากเครื่องจักรด้วย ESP32/ESP8266 ส่งผ่าน MQTT, Node-RED และ FastAPI (Python) เก็บลง PostgreSQL / MySQL แบบ Real-time แล้วทำกราฟด้วย Grafana และ Looker Studio ช่วยลด Downtime เครื่องจักรลง',
          'นำข้อมูลการผลิตมาต่อกับ Local LLM และใช้ Prompt Engineering (C.T.A.R.) เพื่อช่วยวิเคราะห์หาต้นตอของปัญหา (Root Cause) และแจ้งเตือนก่อนเครื่องจักรเสีย',
        ],
        en: [
          'Collected machine data via ESP32/ESP8266 over MQTT, Node-RED, and FastAPI (Python), stored in PostgreSQL / MySQL in real time, and built Grafana and Looker Studio charts to reduce machine downtime.',
          'Connected production data to a Local LLM using C.T.A.R. prompt engineering to assist root-cause analysis and flag early failure warnings.',
        ],
      },
    },
  ],
};

export const education = {
  degree: {
    th: 'ปริญญาตรี วิศวกรรมศาสตร์ (สาขาวิศวกรรมไฟฟ้าสื่อสาร)',
    en: 'B.Eng. in Telecommunication & Electrical Engineering',
  },
  university: {
    th: 'มหาวิทยาลัยอุบลราชธานี (UBU)',
    en: 'Ubon Ratchathani University (UBU)',
  },
  year: {
    th: 'สำเร็จการศึกษา พ.ศ. 2564',
    en: 'Graduated 2021',
  },
};

// Clearly simulated sample datasets for the interactive dashboard widgets.
export const ngCaseMeta = [
  { key: 'scratch', th: 'รอยขีดข่วน (Scratch)', en: 'Scratch', color: '#0f172a' },
  { key: 'dimension', th: 'ขนาดเกินเกณฑ์ (Dimension Out)', en: 'Dimension Out', color: '#0284c7' },
  { key: 'burr', th: 'ครีบ/เสี้ยน (Burr)', en: 'Burr / Flash', color: '#d97706' },
  { key: 'dent', th: 'บุบ/กระแทก (Dent)', en: 'Dent / Impact', color: '#dc2626' },
  { key: 'missing', th: 'ชิ้นส่วนไม่ครบ (Missing Part)', en: 'Missing Part', color: '#7c3aed' },
];

export const sampleDailyProduction = [
  {
    day: 'Mon',
    lines: {
      A: { output: 1200, oee: 85.2, downtime: 8, cases: { scratch: 12, dimension: 8, burr: 6, dent: 4, missing: 2 } },
      B: { output: 1100, oee: 80.1, downtime: 11, cases: { scratch: 15, dimension: 11, burr: 9, dent: 5, missing: 4 } },
      C: { output: 950, oee: 81.0, downtime: 5, cases: { scratch: 10, dimension: 7, burr: 5, dent: 6, missing: 2 } },
    },
  },
  {
    day: 'Tue',
    lines: {
      A: { output: 1250, oee: 87.5, downtime: 5, cases: { scratch: 10, dimension: 7, burr: 5, dent: 4, missing: 1 } },
      B: { output: 1150, oee: 83.9, downtime: 8, cases: { scratch: 13, dimension: 9, burr: 7, dent: 5, missing: 3 } },
      C: { output: 980, oee: 84.8, downtime: 5, cases: { scratch: 9, dimension: 6, burr: 6, dent: 4, missing: 2 } },
    },
  },
  {
    day: 'Wed',
    lines: {
      A: { output: 1180, oee: 81.4, downtime: 10, cases: { scratch: 14, dimension: 10, burr: 8, dent: 5, missing: 3 } },
      B: { output: 1020, oee: 75.8, downtime: 19, cases: { scratch: 20, dimension: 16, burr: 11, dent: 8, missing: 5 } },
      C: { output: 920, oee: 81.6, downtime: 7, cases: { scratch: 11, dimension: 8, burr: 7, dent: 4, missing: 2 } },
    },
  },
  {
    day: 'Thu',
    lines: {
      A: { output: 1280, oee: 88.2, downtime: 4, cases: { scratch: 9, dimension: 6, burr: 5, dent: 3, missing: 2 } },
      B: { output: 1160, oee: 85.1, downtime: 6, cases: { scratch: 11, dimension: 8, burr: 7, dent: 5, missing: 2 } },
      C: { output: 1000, oee: 85.3, downtime: 4, cases: { scratch: 9, dimension: 6, burr: 5, dent: 4, missing: 1 } },
    },
  },
  {
    day: 'Fri',
    lines: {
      A: { output: 1240, oee: 86.4, downtime: 6, cases: { scratch: 11, dimension: 8, burr: 6, dent: 3, missing: 2 } },
      B: { output: 1120, oee: 82.7, downtime: 9, cases: { scratch: 14, dimension: 10, burr: 8, dent: 6, missing: 3 } },
      C: { output: 960, oee: 85.3, downtime: 6, cases: { scratch: 10, dimension: 7, burr: 6, dent: 4, missing: 2 } },
    },
  },
  {
    day: 'Sat',
    lines: {
      A: { output: 1300, oee: 89.0, downtime: 3, cases: { scratch: 8, dimension: 6, burr: 5, dent: 3, missing: 1 } },
      B: { output: 1180, oee: 85.8, downtime: 5, cases: { scratch: 11, dimension: 7, burr: 6, dent: 4, missing: 2 } },
      C: { output: 1020, oee: 86.2, downtime: 4, cases: { scratch: 8, dimension: 6, burr: 5, dent: 3, missing: 2 } },
    },
  },
  {
    day: 'Sun',
    lines: {
      A: { output: 1220, oee: 86.1, downtime: 5, cases: { scratch: 11, dimension: 7, burr: 6, dent: 4, missing: 2 } },
      B: { output: 1110, oee: 83.2, downtime: 7, cases: { scratch: 13, dimension: 9, burr: 8, dent: 5, missing: 3 } },
      C: { output: 970, oee: 83.6, downtime: 5, cases: { scratch: 9, dimension: 7, burr: 5, dent: 4, missing: 2 } },
    },
  },
];

export const sampleMachines = [
  { id: 'MC-01', line: 'Line A', node: 'ESP32-A1', status: 'running', yield: '97.6%', temp: '41°C' },
  { id: 'MC-02', line: 'Line A', node: 'ESP32-A2', status: 'running', yield: '97.4%', temp: '43°C' },
  { id: 'MC-03', line: 'Line B', node: 'ESP32-B1', status: 'warning', yield: '94.1%', temp: '58°C' },
  { id: 'MC-04', line: 'Line B', node: 'ESP8266-B2', status: 'running', yield: '97.2%', temp: '39°C' },
  { id: 'MC-05', line: 'Line C', node: 'ESP32-C1', status: 'running', yield: '97.1%', temp: '42°C' },
  { id: 'MC-06', line: 'Line C', node: 'ESP32-C2', status: 'idle', yield: '—', temp: '31°C' },
];

export const ENV_SPECS = {
  tempMin: 18,
  tempMax: 26,
  humMin: 45,
  humMax: 75,
};

export const sampleEnvZones = {
  point1: {
    id: 'point1',
    shortLabel: 'P1',
    station: { th: 'จุดที่ 1: Stamping / วัตถุดิบ', en: 'Point 1: Stamping / Raw Material' },
    sensor: 'ESP32-LINE-P1 (SHT31)',
    status: 'normal',
    series: [
      { time: '00:00', temp: 21.8, humidity: 54 },
      { time: '02:00', temp: 21.5, humidity: 55 },
      { time: '04:00', temp: 21.2, humidity: 57 },
      { time: '06:00', temp: 21.9, humidity: 56 },
      { time: '08:00', temp: 22.8, humidity: 58 },
      { time: '10:00', temp: 23.6, humidity: 60 },
      { time: '12:00', temp: 24.4, humidity: 61 },
      { time: '14:00', temp: 24.8, humidity: 60 },
      { time: '16:00', temp: 24.1, humidity: 58 },
      { time: '18:00', temp: 23.3, humidity: 56 },
      { time: '20:00', temp: 22.6, humidity: 55 },
      { time: '22:00', temp: 22.1, humidity: 54 },
    ],
  },
  point2: {
    id: 'point2',
    shortLabel: 'P2',
    station: { th: 'จุดที่ 2: Machining / ประกอบ', en: 'Point 2: Machining / Assembly' },
    sensor: 'ESP32-LINE-P2 (SHT31)',
    status: 'warning',
    series: [
      { time: '00:00', temp: 23.1, humidity: 61 },
      { time: '02:00', temp: 22.8, humidity: 63 },
      { time: '04:00', temp: 22.6, humidity: 65 },
      { time: '06:00', temp: 23.4, humidity: 66 },
      { time: '08:00', temp: 24.5, humidity: 68 },
      { time: '10:00', temp: 25.3, humidity: 71 },
      { time: '12:00', temp: 26.2, humidity: 74 },
      { time: '14:00', temp: 26.4, humidity: 76 },
      { time: '16:00', temp: 25.6, humidity: 72 },
      { time: '18:00', temp: 24.7, humidity: 68 },
      { time: '20:00', temp: 23.9, humidity: 65 },
      { time: '22:00', temp: 23.4, humidity: 63 },
    ],
  },
  point3: {
    id: 'point3',
    shortLabel: 'P3',
    station: { th: 'จุดที่ 3: Packing / กันสนิม', en: 'Point 3: Packing / Anti-Rust' },
    sensor: 'ESP32-LINE-P3 (SHT31)',
    status: 'normal',
    series: [
      { time: '00:00', temp: 20.6, humidity: 50 },
      { time: '02:00', temp: 20.4, humidity: 51 },
      { time: '04:00', temp: 20.3, humidity: 52 },
      { time: '06:00', temp: 20.8, humidity: 51 },
      { time: '08:00', temp: 21.5, humidity: 53 },
      { time: '10:00', temp: 22.1, humidity: 54 },
      { time: '12:00', temp: 22.7, humidity: 55 },
      { time: '14:00', temp: 22.9, humidity: 54 },
      { time: '16:00', temp: 22.3, humidity: 53 },
      { time: '18:00', temp: 21.6, humidity: 52 },
      { time: '20:00', temp: 21.1, humidity: 51 },
      { time: '22:00', temp: 20.8, humidity: 50 },
    ],
  },
};
