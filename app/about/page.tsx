import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About SCANTY",
  description:
    "Discover SCANTY, an independent technology brand focused on digital innovation, software and creative solutions.",
};

type ValueIconProps = { type: "innovation" | "creativity" | "progress" };

function ValueIcon({ type }: ValueIconProps) {
  if (type === "innovation") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
        <path d="M9.5 20h5M10 17.2h4M8.3 14.2a6 6 0 1 1 7.4 0" />
        <path d="M12 2v2M4.9 4.9l1.4 1.4M2 12h2M19.1 4.9l-1.4 1.4M20 12h2" />
      </svg>
    );
  }

  if (type === "creativity") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
        <path d="M12 3.5a8.5 8.5 0 0 0-3 16.5v1h6v-1a8.5 8.5 0 0 0-3-16.5Z" />
        <path d="M9 17h6M12 7v5M9.8 9.2 12 11l2.2-1.8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
      <path d="M4 19.5V14M10 19.5V9M16 19.5V5M22 19.5V2.5" />
      <path d="m3 10 6-5 6 2 6-5" />
    </svg>
  );
}

const values = [
  {
    number: "01",
    type: "innovation" as const,
    title: "Innovation",
    description:
      "We explore new ideas and technologies to create better digital experiences.",
  },
  {
    number: "02",
    type: "creativity" as const,
    title: "Creativity",
    description:
      "We believe great products begin with imagination and thoughtful design.",
  },
  {
    number: "03",
    type: "progress" as const,
    title: "Progress",
    description:
      "We believe in learning, building and improving with every project.",
  },
];

const capabilities = [
  "Software and digital platforms",
  "Websites and web applications",
  "AI-powered experiences",
  "Digital tools and entertainment products",
  "Technology solutions",
];

const projects = [
  {
    name: "SCANTY HOST",
    category: "Bot Hosting Platform",
    description: "Deploy, manage and host WhatsApp bots through a modern cloud platform.",
    image: "/projects/scanty-host.jpg",
    url: "https://scanty-host.vercel.app/",
  },
  {
    name: "SCANTY FUN",
    category: "Entertainment",
    description: "Explore a bold digital universe for movies, music and more.",
    image: "/projects/scanty-fun.jpg",
    url: "https://scanty-fun.g819480.workers.dev/",
  },
  {
    name: "SCANTY TOOLS",
    category: "Digital Tools",
    description: "Useful online utilities brought together in one practical experience.",
    image: "/projects/scanty-tools.jpg",
    url: "https://scanty-tools.g819480.workers.dev/",
  },
];

export default function AboutPage() {
  return (
    <>
      <header className="site-header">
        <div className="container footer-inner">
          <Link href="/" className="logo">
            SCANTY<span>.</span>
          </Link>
          <nav className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/services">Services</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
      </header>

      <main className="about-page">
        <section className="about-hero">
          <div className="about-hero-orbit about-hero-orbit-one" />
          <div className="about-hero-orbit about-hero-orbit-two" />
          <div className="container about-hero-grid">
            <div className="about-hero-copy">
              <span className="about-kicker">ABOUT SCANTY</span>
              <h1>
                We turn ambitious ideas into <span className="gradient-text">digital reality.</span>
              </h1>
              <p>
                SCANTY is an independent technology brand focused on building innovative software,
                digital products, websites and technology solutions that make a difference.
              </p>
              <div className="about-hero-actions">
                <Link href="/projects" className="btn btn-primary">Explore our work <span>↗</span></Link>
                <Link href="/contact" className="btn btn-light">Start a conversation</Link>
              </div>
            </div>

            <div className="about-innovation-visual" aria-label="SCANTY innovation visual">
              <div className="about-visual-glow" />
              <div className="about-visual-ring about-visual-ring-one" />
              <div className="about-visual-ring about-visual-ring-two" />
              <div className="about-visual-core">
                <span className="about-visual-mark">S<span>.</span></span>
                <span className="about-visual-label">IDEAS IN MOTION</span>
              </div>
              <span className="about-visual-chip chip-top">BUILD / 01</span>
              <span className="about-visual-chip chip-bottom">SCANTY DIGITAL STUDIO</span>
            </div>
          </div>
        </section>

        <section className="about-values-section">
          <div className="container">
            <div className="about-section-heading">
              <span className="about-kicker">WHAT DRIVES US</span>
              <h2>Built on curiosity. Guided by purpose.</h2>
              <p>
                The way we work is shaped by a simple belief: useful technology should feel considered,
                human and ready for what comes next.
              </p>
            </div>

            <div className="about-values-grid">
              {values.map((value) => (
                <article className="about-value-card" key={value.title}>
                  <div className="about-value-topline">
                    <span className="about-value-number">{value.number}</span>
                    <span className={`about-value-icon about-value-icon-${value.type}`}>
                      <ValueIcon type={value.type} />
                    </span>
                  </div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-build-section">
          <div className="container about-build-grid">
            <div className="about-section-heading">
              <span className="about-kicker">WHAT WE BUILD</span>
              <h2>Digital products with a reason to exist.</h2>
              <p>
                From early concepts to live platforms, we turn ambitious thinking into clear,
                engaging experiences people can use.
              </p>
            </div>
            <div className="about-capability-list">
              {capabilities.map((capability, index) => (
                <div className="about-capability" key={capability}>
                  <span>0{index + 1}</span>
                  <strong>{capability}</strong>
                  <span className="about-capability-arrow">↗</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="about-vision-section">
          <div className="container">
            <div className="about-vision-card">
              <div>
                <span className="about-kicker">OUR VISION</span>
                <h2>Building beyond what&apos;s possible.</h2>
              </div>
              <p>
                Our vision is to grow SCANTY into a recognized technology brand known for creativity,
                innovation and useful digital experiences.
              </p>
            </div>
          </div>
        </section>

        <section className="about-projects-section">
          <div className="container">
            <div className="about-section-heading about-projects-heading">
              <span className="about-kicker">OUR PROJECTS</span>
              <h2>Ideas made real under the SCANTY name.</h2>
              <p>Explore a few of the products and experiences we&apos;ve brought to life.</p>
            </div>

            <div className="about-projects-grid">
              {projects.map((project, index) => (
                <a
                  className="about-project-card"
                  href={project.url}
                  key={project.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="about-project-image">
                    <img src={project.image} alt={`${project.name} product preview`} />
                    <span>0{index + 1} / 03</span>
                    <strong>↗</strong>
                  </div>
                  <div className="about-project-body">
                    <span>{project.category}</span>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="about-cta-section">
          <div className="container">
            <div className="about-cta">
              <span className="about-kicker">HAVE AN IDEA?</span>
              <h2>Let&apos;s make what&apos;s next.</h2>
              <p>Bring us the ambition. We&apos;ll bring the technology and imagination.</p>
              <Link href="/contact" className="btn btn-primary">Connect with SCANTY <span>↗</span></Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <Link href="/" className="logo">SCANTY<span>.</span></Link>
          <p>© {new Date().getFullYear()} SCANTY.</p>
          <p>Technology · Innovation · Digital Experiences</p>
        </div>
      </footer>
    </>
  );
}
