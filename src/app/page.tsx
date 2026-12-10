import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import PhotoCarousel from './photo-carousel';

const basePath =
  process.env.GITHUB_PAGES === 'true' ? '/rapeeploy-portfolio' : '';
const asset = (path: string) => `${basePath}/${path}`;
const email = 'rapeeploy.js@gmail.com';
const linkedIn = 'https://www.linkedin.com/in/rapeeploy-jamsri-74707a346';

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

const photos = [
  {
    file: 'ascend-money-office-portrait',
    alt: 'Portrait at the Ascend Money office',
    group: 'Ascend Money',
  },
  {
    file: 'ascend-money-office-lobby',
    alt: 'Ascend Money office lobby',
    group: 'Ascend Money',
  },
  {
    file: 'ascend-money-team',
    alt: 'Group photo at Ascend Money',
    group: 'Ascend Money',
  },
  {
    file: 'scifit-project-showcase',
    alt: 'SciFit project showcase',
    group: 'SciFit',
  },
  {
    file: 'code-arcade-award',
    alt: 'Code Arcade award presentation',
    group: 'Code Arcade',
  },
  {
    file: 'icpc-event-group',
    alt: 'ICPC event group photo',
    group: 'ICPC',
  },
  {
    file: 'icpc-staff-team',
    alt: 'ICPC staff team photo',
    group: 'ICPC',
  },
  {
    file: 'microbit-hands-on-session',
    alt: 'Hands-on micro:bit workshop',
    group: 'Micro:bit',
  },
  {
    file: 'microbit-classroom-demo',
    alt: 'Micro:bit classroom demonstration',
    group: 'Micro:bit',
  },
  {
    file: 'microbit-workshop-presentation',
    alt: 'Micro:bit workshop presentation',
    group: 'Micro:bit',
  },
  {
    file: 'professional-development-talk',
    alt: 'Professional development talk',
    group: 'Professional development',
  },
  {
    file: 'professional-development-session',
    alt: 'Professional development session',
    group: 'Professional development',
  },
];

const documents = [
  {
    title: 'Curriculum vitae',
    description: 'Experience, projects and technical skills.',
    file: 'Rapeeploy_Jamsri_CV.pdf',
  },
  {
    title: 'Academic transcript',
    description: 'Computer Science coursework and academic record.',
    file: 'Rapeeploy_Jamsri_Transcript.pdf',
  },
];

const photoGroups = [...new Set(photos.map(({ group }) => group))];

function PortfolioImage({ photo }: { photo: (typeof photos)[number] }) {
  return (
    <img
      src={asset(`photos/${photo.file}.webp`)}
      alt={photo.alt}
      loading="lazy"
      decoding="async"
    />
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <nav className="shell nav" aria-label="Main navigation">
          <a className="wordmark" href="#home">
            RJ<span>.</span>
          </a>
          <div className="nav-links">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#gallery">Photos</a>
            <a href="#documents">Documents</a>
          </div>
        </nav>
      </header>
      <main id="home">
        <section id="about" className="shell hero">
          <div>
            <p className="kicker">Computer Science · KMITL</p>
            <h1>
              Rapeeploy
              <br />
              Jamsri<span>.</span>
            </h1>
            <p className="hero-intro">
              Backend-focused developer with fintech engineering experience at
              Ascend Money. I build APIs, services and full-stack products.
            </p>
            <div className="actions">
              <a className="button primary" href="#projects">
                Explore projects <ArrowDown size={17} aria-hidden />
              </a>
              <a className="button" href="#documents">
                CV & transcript <FileText size={17} aria-hidden />
              </a>
            </div>
          </div>
          <div className="hero-photo">
            <img
              src={asset('profile.png')}
              alt="Portrait of Rapeeploy Jamsri"
              fetchPriority="high"
            />
          </div>
        </section>

        <section id="experience" className="shell section">
          <h2>Experience</h2>
          <div className="experience-grid">
            <div className="timeline">
              {experiences.map(({ role, org, period, points }) => (
                <article key={org}>
                  <p className="kicker">
                    {period} · {org}
                  </p>
                  <h3>{role}</h3>
                  <ul>
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <aside className="panel panel-content" id="skills">
              <h3>Education & skills</h3>
              <p>
                B.S. Computer Science, KMITL
                <br />
                Expected graduation 2027 · GPA 3.50
              </p>
              <dl>
                {skills.map(([name, items]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{items}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        <section id="projects" className="shell section">
          <h2>Selected projects</h2>
          <div className="project-grid">
            <article className="panel project">
              <div className="project-image">
                <PortfolioImage photo={photos[3]} />
              </div>
              <div className="panel-content">
                <p className="kicker">Dec 2025 – Mar 2026</p>
                <h3>SciFit</h3>
                <p>
                  REST APIs for workout planning, exercise logging and health
                  tracking, with relational schemas, validation and
                  authorization.
                </p>
                <p className="stack">
                  Node.js · TypeScript · Hono · PostgreSQL · Drizzle ORM ·
                  Supabase
                </p>
              </div>
            </article>
            <article className="panel project">
              <div className="project-image">
                <img
                  src={asset('WANG/wang-trip-planning-homepage.png')}
                  alt="WANG trip planning homepage"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="panel-content">
                <p className="kicker">Jul – Nov 2025</p>
                <h3>WANG</h3>
                <p>
                  A web app that helps friends find mutually available dates,
                  with Supabase authentication and real-time updates.
                </p>
                <p className="stack">
                  Next.js · Supabase · Tailwind CSS · Vercel
                </p>
                <a
                  className="text-link"
                  href="https://wang-nine-gamma.vercel.app"
                >
                  Live demo <ArrowUpRight size={16} aria-hidden />
                </a>
              </div>
            </article>
          </div>
        </section>

        <section id="achievements" className="shell section">
          <h2>Research & achievements</h2>
          <div className="project-grid">
            <article className="panel panel-content">
              <h3>IEEE ICSEC 2025</h3>
              <p>
                Contributed to Cross-Domain Robust Liveness Detection research
                through dataset preprocessing and a model demonstration
                interface.
              </p>
              <a
                className="text-link"
                href="https://ieeexplore.ieee.org/document/11298074"
              >
                Publication <ArrowUpRight size={16} aria-hidden />
              </a>
            </article>
            <article className="panel panel-content">
              <h3>1st place · Code Arcade</h3>
              <p>
                Placed first in the CSKMITL timed programming competition in
                February 2026.
              </p>
            </article>
          </div>
        </section>

        <section id="gallery" className="shell section">
          <h2>Photo gallery</h2>
          <div className="photo-groups">
            {photoGroups.map((group) => {
              const images = photos
                .filter((photo) => photo.group === group)
                .map((photo) => (
                  <figure key={photo.file}>
                    <div className="gallery-photo">
                      <PortfolioImage photo={photo} />
                    </div>
                    <figcaption>{photo.alt}</figcaption>
                  </figure>
                ));

              return (
                <div className="photo-group" key={group}>
                  <h3>{group}</h3>
                  {images.length > 1 ? (
                    <PhotoCarousel label={group}>{images}</PhotoCarousel>
                  ) : (
                    images
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section id="documents" className="shell section">
          <h2>CV & transcript</h2>
          <div className="project-grid">
            {documents.map(({ title, description, file }) => {
              const href = asset(`CV%20and%20Transcript/${file}`);
              return (
                <article className="panel panel-content" key={file}>
                  <p className="kicker">PDF</p>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className="actions">
                    <a
                      className="button"
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${title} PDF`}
                    >
                      View PDF <ArrowUpRight size={16} aria-hidden />
                    </a>
                    <a
                      className="text-link"
                      href={href}
                      download
                      aria-label={`Download ${title}`}
                    >
                      Download <ArrowDown size={16} aria-hidden />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="shell footer">
          <div>
            <h2>Get in touch</h2>
            <p>© {new Date().getFullYear()} Rapeeploy Jamsri</p>
          </div>
          <div className="actions">
            <a className="button" href={`mailto:${email}`}>
              <Mail size={17} aria-hidden /> Email
            </a>
            <a className="button" href={linkedIn}>
              <Linkedin size={17} aria-hidden /> LinkedIn
            </a>
            <a className="button" href="https://github.com/rapeeploy">
              <Github size={17} aria-hidden /> GitHub
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
