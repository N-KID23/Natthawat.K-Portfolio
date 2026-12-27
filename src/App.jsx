import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Check,
  Copy,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import Navbar from './components/Navbar';
import DashboardDemo from './components/DashboardDemo';
import NetworkFlowDiagram from './components/NetworkFlowDiagram';
import ProjectCard from './components/ProjectCard';
import ProjectModal from './components/ProjectModal';
import {
  education,
  experience,
  profile,
  projects,
  skillGroups,
  uiText,
} from './data/portfolio';

export default function App() {
  const [lang, setLangState] = useState(() => {
    const param = new URLSearchParams(window.location.search).get('lang');
    return param === 'en' || param === 'th' ? param : 'en';
  });

  const setLang = (next) => {
    setLangState(next);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', next);
    window.history.replaceState({}, '', url);
  };
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [copied, setCopied] = useState(false);

  const text = uiText[lang];

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return projects;
    return projects.filter((p) => p.category === filter);
  }, [filter]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar lang={lang} setLang={setLang} text={text} shortName={profile.shortName} />

      {/* Hero */}
      <section className="grid-bg border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-white bg-sky-600 shadow-lg ring-1 ring-slate-200 sm:h-28 sm:w-28">
                <img
                  src="./images/profile-comics.jpg"
                  alt={profile.name[lang]}
                  width="112"
                  height="112"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-700">
                  {text.hero.badge}
                </span>

                <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                  {profile.name[lang]}
                </h1>
              </div>
            </div>

            <p className="mt-4 text-base font-medium text-slate-700 sm:text-lg">
              {profile.role[lang]}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {profile.summary[lang]}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                {text.hero.ctaProjects}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#demo"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50"
              >
                {text.hero.ctaDemo}
              </a>
              <a
                href={profile.cv[lang]}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-red-600 bg-red-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:border-red-700 hover:bg-red-700"
              >
                <FileText className="h-4 w-4" />
                {text.hero.ctaCv}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                {copied ? text.hero.copied : text.hero.copyEmail}
              </button>
            </div>
          </div>

          {/* Terminal Overview Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-slate-100 shadow-lg">
              <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">{text.hero.terminalTitle}</span>
              </div>
              <div className="space-y-2 p-5 font-mono text-xs leading-relaxed">
                <p className="text-slate-400">$ whoami</p>
                <p className="text-emerald-400">natthawat.k — Staff Engineer (Manufacturing IT)</p>
                <p className="pt-2 text-slate-400">$ stack --core</p>
                <p className="text-slate-200">web: React, Next.js, Vite, FastAPI, GAS</p>
                <p className="text-slate-200">db : PostgreSQL, MySQL, Kintone, Grafana</p>
                <p className="text-slate-200">net: Linux, Docker, VLAN, Firewall, PPSK</p>
                <p className="text-slate-200">iot: ESP32/8266, MQTT, Node-RED, Local LLM</p>
                <p className="pt-2 text-slate-400">$ location</p>
                <p className="text-sky-300">{profile.location[lang]}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights Strip */}
        <div className="border-t border-slate-200 bg-slate-50/70">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-5 sm:px-6 lg:grid-cols-4">
            {profile.highlights.map((h) => (
              <div key={h.label.en}>
                <p className="font-mono text-[11px] uppercase tracking-wide text-slate-500">
                  {h.label[lang]}
                </p>
                <p className="mt-0.5 text-lg font-bold text-slate-900">{h.value[lang]}</p>
                <p className="text-xs text-slate-600">{h.note[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Dashboard Demo */}
      <DashboardDemo text={text} lang={lang} />

      {/* Projects */}
      <section id="projects" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                {text.projects.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {text.projects.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                {text.projects.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {Object.entries(text.projects.filters).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                    filter === key
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                lang={lang}
                viewDetailLabel={text.projects.viewDetail}
                onSelect={setSelectedProject}
              />
            ))}
          </div>

          {/* Network Topology & VLAN Flow Chart */}
          <div className="mt-10">
            <NetworkFlowDiagram lang={lang} />
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section id="skills" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
          {text.skills.eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {text.skills.title}
        </h2>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">{text.skills.subtitle}</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h3 className="text-sm font-bold text-slate-900">{group.title}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience & Education */}
      <section id="experience" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
            {text.experience.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {text.experience.title}
          </h2>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Work */}
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Briefcase className="h-4 w-4 text-slate-600" />
                {text.experience.workTitle}
              </div>

              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-6">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="text-lg font-bold text-slate-900">{experience.company}</h3>
                  <span className="font-mono text-xs text-slate-500">
                    {experience.period[lang]}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-slate-700">{experience.role[lang]}</p>

                <div className="mt-5 space-y-5">
                  {experience.groups.map((grp) => (
                    <div key={grp.title}>
                      <h4 className="text-sm font-bold text-slate-900">{grp.title}</h4>
                      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
                        {grp.bullets[lang].map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Education & Personal Photo */}
            <div className="space-y-6 lg:col-span-4">
              <div>
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <GraduationCap className="h-4 w-4 text-slate-600" />
                  {text.experience.eduTitle}
                </div>

                <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/50">
                  <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1">
                    <div className="aspect-[4/3] overflow-hidden rounded-lg bg-slate-200">
                      <img
                        src="./images/me04.jpg"
                        alt={education.university[lang]}
                        className="h-full w-full object-cover object-top transition duration-500 hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                    <div className="aspect-[4/3] overflow-hidden rounded-lg bg-slate-200">
                      <img
                        src="./images/me05.jpg"
                        alt={education.university[lang]}
                        className="h-full w-full object-cover object-top transition duration-500 hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="p-5">
                    <span className="font-mono text-xs text-slate-500">{education.year[lang]}</span>
                    <h3 className="mt-1.5 text-base font-bold leading-snug text-slate-900">
                      {education.degree[lang]}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{education.university[lang]}</p>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1">
                  <div className="aspect-[4/5] overflow-hidden rounded-lg bg-slate-200">
                    <img
                      src="./images/me02.jpg"
                      alt={`${profile.name[lang]} — Outdoor`}
                      className="h-full w-full object-cover object-center transition duration-500 hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                  <div className="aspect-[4/5] overflow-hidden rounded-lg bg-slate-200">
                    <img
                      src="./images/me03.jpg"
                      alt={`${profile.name[lang]} — Casual`}
                      className="h-full w-full object-cover object-top transition duration-500 hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    {lang === 'th' ? 'นอกเวลางาน • Get to Know Me' : 'Beyond the Terminal'}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {lang === 'th'
                      ? 'ชอบเรียนรู้เทคโนโลยีใหม่ๆ ทำโปรเจกต์ IIoT / Automation และออกไปพักผ่อนกับธรรมชาติในวันหยุดครับ'
                      : 'Always curious about new tech, tinkering with IIoT / automation projects, and recharging outdoors on weekends.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
              {text.contact.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {text.contact.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              {text.contact.subtitle}
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                <Mail className="h-3.5 w-3.5" /> {text.contact.emailLabel}
              </div>
              <a
                href={`mailto:${profile.email}`}
                className="mt-1.5 block break-all text-sm font-semibold text-slate-900 hover:underline"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? text.contact.copiedBtn : text.contact.copyBtn}
              </button>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                <Phone className="h-3.5 w-3.5" /> {text.contact.phoneLabel}
              </div>
              <a
                href={`tel:${profile.phone.replace(/-/g, '')}`}
                className="mt-1.5 block text-sm font-semibold text-slate-900 hover:underline"
              >
                {profile.phone}
              </a>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                <MapPin className="h-3.5 w-3.5" /> {text.contact.locationLabel}
              </div>
              <p className="mt-1.5 text-sm font-semibold text-slate-900">
                {profile.location[lang]}
              </p>
              <a
                href={profile.cv[lang]}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700 hover:underline"
              >
                <FileText className="h-3.5 w-3.5" />
                {text.hero.ctaCv} ({lang.toUpperCase()})
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-center text-xs text-slate-500 sm:flex-row sm:px-6 sm:text-left">
          <p>© {new Date().getFullYear()} {profile.name.en}</p>
          <p>{text.footer}</p>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        lang={lang}
        labels={text.projects.modal}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
