import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About SCANTY",
  description:
    "Discover SCANTY, an independent technology brand focused on digital innovation, software and creative solutions.",
};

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

      <section className="hero">
        <div className="container">
          <span className="hero-label">GET TO KNOW US</span>

          <h1>
            We believe every
            <br />
            idea has <span className="gradient-text">potential.</span>
          </h1>

          <p>
            SCANTY is an independent technology brand focused on turning
            creative ideas into meaningful digital experiences.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <small>WHO WE ARE</small>
            <h2>Technology should create possibilities.</h2>
            <p>
              We build and explore digital products, websites, software
              platforms and technology solutions. Our work is driven by
              curiosity, creativity and the belief that technology can make
              everyday experiences better.
            </p>
          </div>

          <div className="services-grid">
            <article className="service-card">
              <div className="project-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                To transform ideas into useful digital solutions through
                creativity, technology and continuous development.
              </p>
            </article>

            <article className="service-card">
              <div className="project-icon">🌍</div>
              <h3>Our Vision</h3>
              <p>
                To grow SCANTY into a recognised technology brand creating
                innovative products and digital experiences for people and
                businesses.
              </p>
            </article>

            <article className="service-card">
              <div className="project-icon">💡</div>
              <h3>Our Approach</h3>
              <p>
                We explore ideas, build practical solutions, learn from
                challenges and keep improving what technology can make
                possible.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fafaff" }}>
        <div className="container">
          <div className="section-heading">
            <small>WHAT DRIVES US</small>
            <h2>Built on creativity. Driven by innovation.</h2>
          </div>

          <div className="project-grid">
            <article className="project-card">
              <h3>Innovation</h3>
              <p>
                We explore new ideas and technologies to create better digital
                experiences.
              </p>
            </article>

            <article className="project-card">
              <h3>Creativity</h3>
              <p>
                We believe great products begin with imagination and thoughtful
                design.
              </p>
            </article>

            <article className="project-card">
              <h3>Progress</h3>
              <p>
                We believe in learning, building and improving with every
                project.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-section">
            <h2>The next idea could start with you.</h2>
            <p>
              Have something in mind? Let's explore what we can create
              together.
            </p>

            <Link href="/contact" className="btn btn-primary">
              Connect with SCANTY →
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
