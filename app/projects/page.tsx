import Link from "next/link";

const projects = [
  {
    name: "SCANTY HOST",
    category: "Bot Hosting Platform",
    description:
      "A platform for deploying, managing and hosting WhatsApp bots with an intuitive dashboard.",
    url: "https://scanty-host.vercel.app/",
    number: "01",
    image: "/projects/scanty-host.jpg",
  },
  {
    name: "SCANTY FUN",
    category: "Entertainment",
    description: "Explore the SCANTY FUN digital experience.",
    url: "https://scanty-fun.g819480.workers.dev/",
    number: "02",
    image: "/projects/scanty-fun.jpg",
  },
  {
    name: "SCANTY TOOLS",
    category: "Digital Tools",
    description: "A collection of useful digital tools built under the SCANTY brand.",
    url: "https://scanty-tools.g819480.workers.dev/",
    number: "03",
    image: "/projects/scanty-tools.jpg",
  },
];

export default function ProjectsPage() {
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

      <main className="projects-page">
        <section className="section-heading">
          <span className="eyebrow">THE SCANTY ECOSYSTEM</span>
          <h1>Our Projects</h1>
          <p>
            Discover digital products and platforms created by SCANTY.
            Built with creativity, technology and innovation.
          </p>
        </section>

        <section className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div className="project-card-top">
                <span className="project-number">{project.number}</span>
                <span className="project-category">{project.category}</span>
              </div>

              <div className="projects-page-preview">
                <img src={project.image} alt={`${project.name} product preview`} />
              </div>

              <h2>{project.name}</h2>
              <p>{project.description}</p>

              <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">
                Explore project <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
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
