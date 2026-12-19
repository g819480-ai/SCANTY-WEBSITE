import Link from "next/link";

const projects = [
  {
    icon: "☁️",
    name: "SCANTY HOST",
    category: "Cloud & Hosting",
    description:
      "A platform for deploying, managing and hosting WhatsApp bots with a modern cloud infrastructure.",
    href: "/projects",
  },
  {
    icon: "🤖",
    name: "SCANTY AI",
    category: "Artificial Intelligence",
    description:
      "An AI-powered learning platform designed to help students understand concepts and improve their studies.",
    href: "/projects",
  },
  {
    icon: "🎬",
    name: "SCANTY CUT",
    category: "Video Editing",
    description:
      "A mobile-focused video editing experience built around creative tools and simple workflows.",
    href: "/projects",
  },
  {
    icon: "🏎️",
    name: "SCANTY RACE",
    category: "Gaming",
    description:
      "An exciting racing game experience featuring AI competitors and multiplayer rooms.",
    href: "/projects",
  },
  {
    icon: "🛍️",
    name: "SCANTY MARKET",
    category: "E-commerce",
    description:
      "A digital marketplace connecting sellers and customers through one shopping platform.",
    href: "/projects",
  },
  {
    icon: "💬",
    name: "SCANTY WHATSAPP MANAGER",
    category: "Communication Technology",
    description:
      "A platform designed to help users manage and access their WhatsApp conversations.",
    href: "/projects",
  },
];

const services = [
  {
    title: "Website Development",
    description:
      "Modern business websites, portfolios, landing pages and professional online experiences.",
  },
  {
    title: "Web Applications",
    description:
      "Custom web platforms, dashboards and digital tools built around your business needs.",
  },
  {
    title: "Digital Product Development",
    description:
      "Turn your ideas into useful digital products, platforms and software experiences.",
  },
];

export default function Home() {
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

      <main>
        <section className="hero">
          <div className="container">
            <span className="hero-label">
              INDEPENDENT TECHNOLOGY & DIGITAL INNOVATION
            </span>

            <h1>
              We turn bold ideas into{" "}
              <span className="gradient-text">digital reality.</span>
            </h1>

            <p>
              SCANTY is a technology brand building digital products,
              intelligent platforms, software and modern websites that help
              people and businesses move forward.
            </p>

            <div className="hero-actions">
              <Link href="/projects" className="btn btn-primary">
                Explore our projects →
              </Link>

              <Link href="/contact" className="btn btn-light">
                Build with SCANTY
              </Link>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading">
              <small>OUR DIGITAL WORLD</small>
              <h2>Ideas become products. Products create possibilities.</h2>
              <p>
                Discover the platforms and digital experiences being developed
                under the SCANTY brand.
              </p>
            </div>

            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.name}>
                  <div className="project-icon">{project.icon}</div>

                  <p>{project.category}</p>
                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                  <Link href={project.href} className="project-link">
                    Discover project →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "#fafaff" }}>
          <div className="container">
            <div className="section-heading">
              <small>WHAT WE DO</small>
              <h2>Technology built around your vision.</h2>
              <p>
                Have an idea, business or project? SCANTY helps transform
                concepts into practical digital experiences.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="cta-section">
              <h2>Your idea deserves to exist.</h2>

              <p>
                Let's create something meaningful. Bring your vision and
                explore what we can build together.
              </p>

              <Link href="/contact" className="btn btn-primary">
                Start a project →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <Link href="/" className="logo">
            SCANTY<span>.</span>
          </Link>

          <p>
            © {new Date().getFullYear()} SCANTY. Built for what comes next.
          </p>

          <p>Technology · Innovation · Digital Experiences</p>
        </div>
      </footer>
    </>
  );
}
