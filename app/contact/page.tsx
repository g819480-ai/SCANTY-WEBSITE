import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact SCANTY",
  description:
    "Contact SCANTY for website development, software projects, digital products and business enquiries.",
};

export default function ContactPage() {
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
          <span className="hero-label">LET'S CONNECT</span>

          <h1>
            Let's build something
            <br />
            <span className="gradient-text">extraordinary.</span>
          </h1>

          <p>
            Have a website idea, software project or business enquiry?
            Reach out to SCANTY. We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <small>GET IN TOUCH</small>
            <h2>Choose how you'd like to reach us.</h2>
            <p>
              Whether you're ready to start a project or simply have a
              question, we're available through these contact channels.
            </p>
          </div>

          <div className="services-grid">
            <article className="project-card">
              <div className="project-icon">✉️</div>
              <h3>Email SCANTY</h3>
              <p>Send us your project details and enquiries.</p>
              <a
                className="project-link"
                href="mailto:g819480@gmail.com"
              >
                g819480@gmail.com →
              </a>
            </article>

            <article className="project-card">
              <div className="project-icon">📞</div>
              <h3>Call SCANTY</h3>
              <p>Speak with us directly about your project.</p>
              <a className="project-link" href="tel:+233538573022">
                053 857 3022 →
              </a>
            </article>

            <article className="project-card">
              <div className="project-icon">💬</div>
              <h3>WhatsApp SCANTY</h3>
              <p>Chat with us on our official WhatsApp number.</p>
              <a
                className="project-link"
                href="https://wa.me/233201609372?text=Hello%20SCANTY%2C%20I%20would%20like%20to%20make%20an%20enquiry."
                target="_blank"
                rel="noopener noreferrer"
              >
                Start WhatsApp chat →
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-section">
            <h2>Have an idea? Let's make it real.</h2>
            <p>
              Tell us what you want to create. We're ready to discuss your
              next digital project.
            </p>

            <a
              href="https://wa.me/233201609372?text=Hello%20SCANTY%2C%20I%20want%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Chat with SCANTY →
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <Link href="/" className="logo">
            SCANTY<span>.</span>
          </Link>
          <p>© {new Date().getFullYear()} SCANTY.</p>
          <p>Technology · Innovation · Digital Experiences</p>
        </div>
      </footer>
    </>
  );
}
