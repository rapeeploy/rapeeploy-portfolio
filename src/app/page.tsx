import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Download,
  BriefcaseBusiness,
  GraduationCap,
  Trophy,
  BookOpen,
  Code2,
} from 'lucide-react';
const skills = [
  ['Languages', 'Java · Kotlin · Python · TypeScript · JavaScript · SQL'],
  ['Backend', 'Spring Boot · Django REST Framework · Flask · Node.js · Hono'],
  ['Frontend', 'React · Next.js · Tailwind CSS'],
  ['Data & Cloud', 'MySQL · PostgreSQL · Supabase · AWS S3 · CloudWatch'],
  [
    'Engineering',
    'Git · Docker · JMeter · Robot Framework · Cypress · Grafana',
  ],
];
const experiences = [
  {
    role: 'Cooperative Education Intern',
    org: 'Ascend Money',
    period: 'May – Nov 2026',
    points: [
      'Developed QR code management validation for merchant eligibility and contracts.',
      'Built merchant performance and category management features with Java, Spring Boot, React and MySQL.',
      'Implemented Excel import validation and AWS S3-backed report templates.',
      'Maintained automated regression suites and conducted JMeter load tests for ECS-to-EKS migration.',
    ],
  },
  {
    role: 'Backend Developer · Part-time',
    org: 'Devfle',
    period: 'May 2025 – Jan 2026',
    points: [
      'Developed Django REST APIs and PostgreSQL-backed microservices for an online learning platform.',
      'Built a Flask and Gemini-powered retrieval-augmented course Q&A prototype.',
      'Integrated Next.js pages with backend APIs, authentication and protected video embedding.',
    ],
  },
  {
    role: 'Teaching Assistant & Instructor',
    org: 'KMITL',
    period: 'Aug 2025 – Mar 2026',
    points: [
      'Supported 100+ students across Data Communication Systems, Computer Vision and Java programming.',
    ],
  },
];
function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-9">
      <p className="text-sm uppercase tracking-[.24em] text-violet-300">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
        {title}
      </h2>
    </div>
  );
}
function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-slate-300">
      {children}
    </span>
  );
}
export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#080a12]/85 backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4"
        >
          <a href="#home" className="font-bold tracking-tight">
            RJ<span className="text-violet-400">.</span>
          </a>
          <div className="flex items-center gap-4 text-xs text-slate-300 sm:gap-7 sm:text-sm">
            <a className="hover:text-white" href="#about">
              About
            </a>
            <a className="hover:text-white" href="#experience">
              Experience
            </a>
            <a className="hover:text-white" href="#projects">
              Projects
            </a>
            <a className="hover:text-white" href="#contact">
              Contact
            </a>
          </div>
        </nav>
      </header>
      <section
        id="home"
        className="grid-bg glow relative flex min-h-[88vh] items-center pt-28"
      >
        <div className="mx-auto w-full max-w-6xl px-5 py-20">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-400/10 px-4 py-2 text-xs tracking-widest text-violet-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> SOFTWARE
            ENGINEERING PORTFOLIO
          </div>
          <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-7xl">
            Hi, I’m <span className="gradient-text">Rapeeploy.</span>
            <br />I build reliable
            <br />
            software systems.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-400">
            Backend-focused Computer Science student at KMITL with fintech
            engineering experience at Ascend Money. Interested in building
            robust APIs, scalable services, and thoughtful full-stack products.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-xl bg-violet-400 px-6 py-3 font-semibold text-[#0c0a19] transition hover:bg-violet-300"
            >
              Explore projects ↗
            </a>
            <a
              href="https://github.com/rapeeploy"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3 font-semibold transition hover:bg-white/10"
            >
              <Github size={18} /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/rapeeploy-jamsri-74707a346"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3 font-semibold transition hover:bg-white/10"
            >
              <Linkedin size={18} /> LinkedIn
            </a>
            <a
              href="mailto:rapeeploy.js@gmail.com"
              className="flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3 font-semibold transition hover:bg-white/10"
            >
              <Mail size={18} /> Contact
            </a>
          </div>
        </div>
      </section>
      <section id="about" className="mx-auto max-w-6xl px-5 py-24">
        <Heading eyebrow="01 / About" title="Engineering with purpose." />
        <div className="grid gap-8 md:grid-cols-[1.6fr_1fr]">
          <div className="text-lg leading-8 text-slate-400">
            <p>
              I’m a Computer Science student at King Mongkut’s Institute of
              Technology Ladkrabang (KMITL), graduating in 2027. My experience
              spans fintech services, backend microservices, full-stack
              development, testing and research.
            </p>
            <p className="mt-5">
              I enjoy designing maintainable APIs, reasoning about system
              behavior and turning requirements into reliable software.
            </p>
          </div>
          <div className="glass rounded-2xl p-7">
            <GraduationCap className="mb-4 text-violet-300" />
            <h3 className="text-lg font-semibold">B.S. Computer Science</h3>
            <p className="mt-2 text-sm text-slate-400">
              KMITL · 2023 – Present
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Expected graduation 2027 · GPA 3.50
            </p>
          </div>
        </div>
      </section>
      <section
        id="experience"
        className="border-y border-white/10 bg-white/[.025] py-24"
      >
        <div className="mx-auto max-w-6xl px-5">
          <Heading eyebrow="02 / Experience" title="Where I've contributed." />
          <div className="space-y-5">
            {experiences.map((e) => (
              <article key={e.org} className="glass rounded-2xl p-6 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold">{e.role}</h3>
                    <p className="mt-1 text-violet-300">{e.org}</p>
                  </div>
                  <span className="text-sm text-slate-400">{e.period}</span>
                </div>
                <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-400">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="projects" className="mx-auto max-w-6xl px-5 py-24">
        <Heading eyebrow="03 / Selected work" title="Projects I've built." />
        <div className="grid gap-6 md:grid-cols-2">
          <article className="glass overflow-hidden rounded-2xl">
            <div className="aspect-[16/10] overflow-hidden border-b border-white/10">
              <img
                src={`${process.env.GITHUB_PAGES === 'true' ? '/rapeeploy-portfolio' : ''}/scifit-photo.svg`}
                alt="SciFit project presentation photograph"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-7">
              <p className="mb-2 text-xs text-violet-300">
                DEC 2025 – MAR 2026
              </p>
              <h3 className="text-2xl font-bold">SciFit</h3>
              <p className="mt-3 leading-7 text-slate-400">
                REST APIs for workout planning, exercise logging and health
                tracking. Designed relational schemas, validation, authorization
                and layered backend architecture.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  'Node.js',
                  'TypeScript',
                  'Hono',
                  'PostgreSQL',
                  'Drizzle ORM',
                  'Supabase',
                ].map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </div>
            </div>
          </article>
          <article className="glass overflow-hidden rounded-2xl">
            <div className="flex aspect-[16/10] items-center justify-center border-b border-white/10 bg-gradient-to-br from-cyan-900/35 via-slate-900 to-violet-900/30">
              <div className="text-center">
                <BriefcaseBusiness
                  className="mx-auto mb-3 text-cyan-300"
                  size={42}
                />
                <span className="text-3xl font-bold">WANG</span>
                <p className="mt-2 text-sm text-slate-400">
                  Full-Stack Web Application
                </p>
              </div>
            </div>
            <div className="p-7">
              <p className="mb-2 text-xs text-violet-300">JUL – NOV 2025</p>
              <h3 className="text-2xl font-bold">WANG</h3>
              <p className="mt-3 leading-7 text-slate-400">
                A web application helping friends plan activities and find
                mutually available dates, featuring Supabase authentication and
                real-time updates.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {['Next.js', 'Supabase', 'Tailwind CSS', 'Vercel'].map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </div>
              <a
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:text-violet-200"
                href="https://wang-nine-gamma.vercel.app"
                target="_blank"
                rel="noreferrer"
              >
                Live demo <ArrowUpRight size={16} />
              </a>
            </div>
          </article>
        </div>
      </section>
      <section
        id="skills"
        className="border-y border-white/10 bg-white/[.025] py-24"
      >
        <div className="mx-auto max-w-6xl px-5">
          <Heading eyebrow="04 / Toolbox" title="Technologies I work with." />
          <div className="grid gap-4 md:grid-cols-2">
            {skills.map(([name, items]) => (
              <div className="glass rounded-2xl p-6" key={name}>
                <h3 className="mb-3 font-semibold text-violet-200">{name}</h3>
                <p className="text-sm leading-7 text-slate-400">{items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="achievements" className="mx-auto max-w-6xl px-5 py-24">
        <Heading eyebrow="05 / Beyond code" title="Research & achievements." />
        <div className="grid gap-5 md:grid-cols-3">
          <div className="glass rounded-2xl p-6">
            <BookOpen className="mb-4 text-violet-300" />
            <h3 className="font-semibold">IEEE ICSEC 2025</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Contributed to Cross-Domain Robust Liveness Detection research
              through dataset preprocessing and a model demonstration interface.
            </p>
            <a
              className="mt-4 inline-flex items-center gap-1 text-sm text-violet-300"
              href="https://ieeexplore.ieee.org/document/11298074"
              target="_blank"
              rel="noreferrer"
            >
              Publication <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="glass rounded-2xl p-6">
            <Trophy className="mb-4 text-violet-300" />
            <h3 className="font-semibold">1st Place · Code Arcade</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Placed first in the CSKMITL timed programming competition,
              February 2026.
            </p>
          </div>
          <div className="glass rounded-2xl p-6">
            <GraduationCap className="mb-4 text-violet-300" />
            <h3 className="font-semibold">Teaching & Mentorship</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Supported 100+ students through technical instruction, debugging
              and guidance.
            </p>
          </div>
        </div>
      </section>
      <section
        id="contact"
        className="border-t border-white/10 bg-[#0d0e19] py-24"
      >
        <div className="mx-auto max-w-6xl px-5 text-center">
          <p className="text-sm uppercase tracking-[.24em] text-violet-300">
            06 / Contact
          </p>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Let's build something useful.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-slate-400">
            Interested in backend engineering, full-stack opportunities, and
            meaningful software projects.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              className="flex items-center gap-2 rounded-xl bg-violet-400 px-6 py-3 font-semibold text-[#0c0a19]"
              href="mailto:rapeeploy.js@gmail.com"
            >
              <Mail size={17} /> Email me
            </a>
            <a
              className="flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3"
              href="https://www.linkedin.com/in/rapeeploy-jamsri-74707a346"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={17} /> LinkedIn
            </a>
            <a
              className="flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3"
              href="https://github.com/rapeeploy"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} /> GitHub
            </a>
          </div>
          <p className="mt-20 text-xs text-slate-500">
            © {new Date().getFullYear()} Rapeeploy Jamsri. Built with Next.js &
            Tailwind CSS.
          </p>
        </div>
      </section>
    </main>
  );
}
