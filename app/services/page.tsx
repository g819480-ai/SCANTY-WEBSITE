import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "SCANTY offers professional website development, custom web applications, software and digital product development.",
};

const services = [
  {
    icon: "🌐",
    title: "Business Website Development",
    description:
      "Professional websites for businesses, companies, brands and organisations that want a strong online presence.",
    features: ["Business websites", "Company profiles", "Landing pages"],
  },
  {
    icon: "🛒",
    title: "E-commerce Websites",
    description:
      "Online shopping experiences designed to help businesses showcase products and connect with customers.",
    features: ["Online stores", "Product catalogues", "Seller platforms"],
  },
  {
    icon: "⚙️",
    title: "Custom Web Applications",
    description:
      "Purpose-built web applications, dashboards and management systems designed around your requirements.",
    features: ["Web applications", "Admin dashboards", "Management systems"],
  },
  {
    icon: "🤖",
    title: "AI & Automation Solutions",
    description:
      "Intelligent digital experiences and automation tools that help simplify tasks and improve workflows.",
    features: ["AI integrations", "Automation", "Smart digital tools"],
  },
  {
    icon: "🎨",
    title: "UI & Website Design",
    description:
      "Modern, attractive and responsive interfaces that make digital products easier and more enjoyable to use.",
    features: ["UI design", "Mobile-friendly layouts", "Brand experiences"],
  },
  {
    icon: "🚀",
    title: "Digital Product Development",
    description:
      "From an early idea to a working platform, we help transform concepts into digital products.",
    features: ["Product development", "Prototypes", "Platform development"],
  },
];

export default function ServicesPage() {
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

      <section className="hero">
        <div className="container">
          <span className="hero-label">WHAT WE CAN BUILD TOGETHER</span>

          <h1>
            Digital solutions for
            <br />
            <span className="gradient-text">ambitious ideas.</span>
          </h1>

          <p>
            Whether you need a professional website, a custom platform or a
            completely new digital product, SCANTY can help bring your vision
            to life.
          </p>

          <Link href="/contact" className="btn btn-primary">
            Request a project →
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <small>OUR CAPABILITIES</small>
            <h2>What we create.</h2>
            <p>
              Practical technology and creative digital experiences built to
              solve real problems.
            </p>
          </div>

          <div className="project-grid">
            {services.map((service) => (
              <article className="project-card" key={service.title}>
                <div className="project-icon">{service.icon}</div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <ul style={{ marginTop: 18, paddingLeft: 18 }}>
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      style={{
                        color: "#667085",
                        fontSize: 13,
                        marginBottom: 8,
                      }}
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-section">
            <h2>Let's discuss your project.</h2>
            <p>
              Tell us what you want to build. We'll work with your vision to
              plan the right digital solution.
            </p>

            <Link href="/contact" className="btn btn-primary">
              Contact SCANTY →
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
    </>
  );
}
