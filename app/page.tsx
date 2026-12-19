
import Link from "next/link";
import CinematicExperience from "./components/CinematicExperience";

const projects = [
  {
    icon: "☁️",
    name: "SCANTY HOST",
    category: "Cloud & Hosting",
    description: "Deploy, manage and host WhatsApp bots through a modern cloud hosting platform.",
    url: "https://scanty-host.vercel.app/",
    visual: "host",
    image: "/projects/scanty-host.jpg",
    number: "01",
  },
  {
    icon: "🎮",
    name: "SCANTY FUN",
    category: "Entertainment",
    description: "Explore entertainment and interactive digital experiences from SCANTY.",
    url: "https://scanty-fun.g819480.workers.dev/",
    visual: "fun",
    image: "/projects/scanty-fun.jpg",
    number: "02",
  },
  {
    icon: "🛠️",
    name: "SCANTY TOOLS",
    category: "Digital Tools",
    description: "Discover useful digital tools and practical online utilities.",
    url: "https://scanty-tools.g819480.workers.dev/",
    visual: "tools",
    image: "/projects/scanty-tools.jpg",
    number: "03",
  },
];

const services = [
  {
    icon: "✳",
    title: "Website Development",
    description: "Modern business websites, portfolios, landing pages and professional online experiences.",
  },
  {
    icon: "⌘",
    title: "Web Applications",
    description: "Custom web platforms, dashboards and digital tools built around your business needs.",
  },
  {
    icon: "◇",
    title: "Digital Product Development",
    description: "Turn your ideas into useful digital products, platforms and software experiences.",
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="container footer-inner">
          <Link href="/" className="logo">SCANTY<span>.</span></Link>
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
        <CinematicExperience />
        <section className="hero">
          <div className="container">
            <div className="hero-label">✦ INDEPENDENT TECHNOLOGY & DIGITAL INNOVATION</div>
            <h1>Ideas have power.<br /><span className="gradient-text">We build what’s next.</span></h1>
            <p>
              Meet SCANTY — an independent technology brand creating digital products,
              intelligent platforms, software and modern websites for a connected world.
            </p>
            <div className="hero-actions">
              <Link href="/projects" className="btn btn-primary">Explore our world ↗</Link>
              <Link href="/contact" className="btn btn-light">Start a project</Link>
            </div>

            <div className="hero-showcase" aria-label="SCANTY digital products illustration">
              <div className="showcase-orbit orbit-one"></div>
              <div className="showcase-orbit orbit-two"></div>
              <div className="showcase-glow"></div>
              <div className="showcase-window">
                <div className="showcase-topbar">
                  <div className="window-dots"><i></i><i></i><i></i></div>
                  <span>SCANTY / DIGITAL STUDIO</span>
                  <span className="live-indicator">● LIVE</span>
                </div>
                <div className="showcase-content">
                  <div className="showcase-sidebar">
                    <div className="sidebar-brand">S<span>.</span></div>
                    <b></b><b></b><b></b><b></b>
                  </div>
                  <div className="showcase-main">
                    <div className="showcase-welcome">YOUR DIGITAL UNIVERSE</div>
                    <div className="showcase-headline">One brand.<br /><span>Infinite possibilities.</span></div>
                    <div className="showcase-mini-grid">
                      <div className="mini-product mini-host"><span>☁</span><small>HOSTING</small><b>SCANTY HOST</b></div>
                      <div className="mini-product mini-fun"><span>✳</span><small>EXPERIENCE</small><b>SCANTY FUN</b></div>
                      <div className="mini-product mini-tools"><span>⌘</span><small>PRODUCTIVITY</small><b>SCANTY TOOLS</b></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="floating-note note-left"><span>✦</span><div><b>Built with vision</b><small>Ideas into reality</small></div></div>
              <div className="floating-note note-right"><span>↗</span><div><b>Digital innovation</b><small>Made to move forward</small></div></div>
            </div>
            <div className="hero-bottomline"><span>TECHNOLOGY</span><i></i><span>INNOVATION</span><i></i><span>CREATIVITY</span><i></i><span>BUILDING THE FUTURE</span></div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="container">
            <div className="section-heading">
              <small>✦ THE SCANTY ECOSYSTEM</small>
              <h2>Different ideas.<br />One growing universe.</h2>
              <p>Explore digital platforms and experiences created under the SCANTY name.</p>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <article className={`project-card project-${project.visual}`} key={project.name}>
                  <div className="project-art">
                    <img
                      className="project-preview"
                      src={project.image}
                      alt={`${project.name} product preview`}
                    />
                    <div className="project-art-overlay"></div>
                    <span className="project-number">{project.number} / 03</span>
                    <span className="project-art-word">{project.name}</span>
                  </div>
                  <div className="project-card-body">
                    <p>{project.category}</p>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <a href={project.url} className="project-link" target="_blank" rel="noopener noreferrer">
                      Explore platform <span>↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <div className="center-action">
              <Link href="/projects" className="btn btn-light">Discover our projects ↗</Link>
            </div>
          </div>
        </section>

        <section className="section services-section">
          <div className="container">
            <div className="section-heading">
              <small>WHAT WE CREATE</small>
              <h2>We make digital ideas real.</h2>
              <p>From the first concept to the finished experience, we build technology around your vision.</p>
            </div>
            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="service-arrow">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="cta-section">
              <span className="cta-eyebrow">HAVE AN IDEA?</span>
              <h2>Let’s build something<br /><span className="gradient-text">extraordinary.</span></h2>
              <p>Your next big idea could become the next great digital experience. Let’s make it happen.</p>
              <Link href="/contact" className="btn btn-primary">Build with SCANTY ↗</Link>
              <div className="cta-decoration">S.</div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <Link href="/" className="logo">SCANTY<span>.</span></Link>
          <p>© {new Date().getFullYear()} SCANTY. Built for what comes next.</p>
          <p>Technology · Innovation · Digital Experiences</p>
        </div>
      </footer>
    </>
  );
}
