import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Explore SCANTY's technology products, software platforms, digital tools and creative projects.",
};

const projects = [
  {
    number: "01",
    icon: "☁️",
    name: "SCANTY HOST",
    type: "Cloud Hosting Platform",
    description:
      "A WhatsApp bot hosting platform built to deploy, manage and monitor automated WhatsApp services.",
    status: "Platform",
  },
  {
    number: "02",
    icon: "🤖",
    name: "SCANTY AI",
    type: "Artificial Intelligence",
    description:
      "An AI-powered learning environment that helps students explore concepts, solve problems and improve their writing.",
    status: "AI Platform",
  },
  {
    number: "03",
    icon: "🎬",
    name: "SCANTY CUT",
    type: "Creative Technology",
    description:
      "A video editing experience focused on accessible creative tools and intuitive mobile editing.",
    status: "Creative Tool",
  },
  {
    number: "04",
    icon: "🏎️",
    name: "SCANTY RACE",
    type: "Gaming & Entertainment",
    description:
      "A racing game experience featuring computer-controlled competitors and room-based multiplayer.",
    status: "Game",
  },
  {
    number: "05",
    icon: "🛍️",
    name: "SCANTY MARKET",
    type: "Digital Commerce",
    description:
      "A marketplace concept designed to connect sellers and customers in a convenient online environment.",
    status: "Marketplace",
  },
  {
    number: "06",
    icon: "💬",
    name: "SCANTY WHATSAPP MANAGER",
    type: "Communication Technology",
    description:
      "A WhatsApp management experience designed to help users access and manage their conversations.",
    status: "Software",
  },
  {
    number: "07",
    icon: "🏨",
    name: "THE GRAND PALACE",
    type: "Luxury Hospitality Experience",
    description:
      "A premium hotel website concept showcasing luxury hospitality through elegant digital presentation.",
    status: "Web Experience",
  },
];

export default function ProjectsPage() {
  return (
    <main>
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

      <section className="hero">
        <div className="container">
          <span className="hero-label">THE SCANTY PORTFOLIO</span>

          <h1>
            Built from ideas.
            <br />
            Designed for <span className="gradient-text">possibilities.</span>
          </h1>

          <p>
            Every project represents an idea, a challenge and an opportunity
            to create something useful through technology.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <small>EXPLORE OUR WORK</small>
            <h2>Meet the SCANTY projects.</h2>
            <p>
              Explore our growing collection of independent digital products,
              platforms and creative experiences.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-icon">{project.icon}</div>

                <p>{project.number} / {project.type}</p>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <span className="project-link">{project.status}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-section">
            <h2>Have an idea for the next project?</h2>
            <p>
              Your idea could become the next digital experience created with
              SCANTY.
            </p>

            <Link href="/contact" className="btn btn-primary">
              Let's build it →
            </Link>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <Link href="/" className="logo">
            SCANTY<span>.</span>
          </Link>
          <p>© {new Date().getFullYear()} SCANTY.</p>
        </div>
      </footer>
    </main>
  );
}
