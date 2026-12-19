import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact SCANTY",
  description:
    "Contact SCANTY for website development, software projects, digital products and business enquiries.",
};

type ContactIconProps = { type: "email" | "phone" | "whatsapp" };

function ContactIcon({ type }: ContactIconProps) {
  if (type === "email") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }

  if (type === "phone") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
        <path d="M7.2 3.5h2.4l1.3 4.2-1.8 1.8a14.2 14.2 0 0 0 5.4 5.4l1.8-1.8 4.2 1.3v2.4c0 1.1-.9 2-2 2C10.5 18.8 5.2 13.5 5.2 7.5c0-1.1.9-2 2-2Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
      <path d="M20 11.3a7.5 7.5 0 0 1-11.1 6.6L4 19l1.2-4.5A7.5 7.5 0 1 1 20 11.3Z" />
      <path d="M8.5 9.1c.2 2.1 2.3 4.2 4.4 4.4l1-1a.8.8 0 0 1 .8-.2l1.5.5c.4.1.6.5.5.9l-.2.9c-.1.5-.6.8-1.1.7-4.5-.7-7.7-3.9-8.4-8.4-.1-.5.2-1 .7-1.1l.9-.2c.4-.1.8.2.9.5l.5 1.5a.8.8 0 0 1-.2.8l-1.3.7Z" />
    </svg>
  );
}

const contactOptions = [
  {
    type: "email" as const,
    eyebrow: "EMAIL SCANTY",
    description: "Send us your project details and enquiries.",
    value: "g819480@gmail.com",
    href: "mailto:g819480@gmail.com",
  },
  {
    type: "phone" as const,
    eyebrow: "CALL SCANTY",
    description: "Speak with us directly about your project.",
    value: "0538573022",
    href: "tel:+233538573022",
  },
  {
    type: "whatsapp" as const,
    eyebrow: "WHATSAPP SCANTY",
    description: "Chat with us on our official WhatsApp number.",
    value: "+233201609372",
    href: "https://wa.me/233201609372",
  },
];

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

      <main className="contact-page">
        <section className="contact-hero">
          <div className="contact-hero-orb contact-hero-orb-one" />
          <div className="contact-hero-orb contact-hero-orb-two" />
          <div className="container contact-hero-content">
            <span className="contact-kicker">LET&apos;S CONNECT</span>
            <h1>
              Bring your next idea
              <br />
              <span className="gradient-text">to life.</span>
            </h1>
            <p>
              Tell us what you&apos;re building, exploring or imagining. The SCANTY
              team is ready to listen and help shape what comes next.
            </p>
          </div>
        </section>

        <section className="contact-options-section">
          <div className="container">
            <div className="contact-section-heading">
              <span className="contact-kicker">GET IN TOUCH</span>
              <h2>Choose your preferred way to connect.</h2>
              <p>
                Whether you have a clear brief or an early idea, we&apos;re only a
                message away.
              </p>
            </div>

            <div className="contact-options-grid">
              {contactOptions.map((option) => (
                <a
                  className={`contact-option-card contact-option-${option.type}`}
                  href={option.href}
                  key={option.type}
                  target={option.type === "whatsapp" ? "_blank" : undefined}
                  rel={option.type === "whatsapp" ? "noopener noreferrer" : undefined}
                >
                  <div className="contact-option-topline">
                    <span className="contact-icon">
                      <ContactIcon type={option.type} />
                    </span>
                    <span className="contact-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                  <span className="contact-option-eyebrow">{option.eyebrow}</span>
                  <h2>{option.description}</h2>
                  <span className="contact-option-value">{option.value}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-cta-section">
          <div className="container">
            <div className="contact-cta">
              <span className="contact-kicker">READY WHEN YOU ARE</span>
              <h2>Let&apos;s build something great.</h2>
              <p>
                Start with a conversation and let&apos;s turn your ambition into a
                thoughtful digital experience.
              </p>
              <a
                href="https://wa.me/233201609372?text=Hello%20SCANTY%2C%20I%20want%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Start a conversation <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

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
