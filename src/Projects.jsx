import "./Projects.css";

const PROJECTS = [
  {
    title: "E‑Commerce Platform",
    description:
      "Product catalog, cart, and checkout-focused UI with polished product detail flows and responsive layouts.",
    tags: ["React", "Payments", "UI"],
    glow: "#06b6d4",
    delay: "0s",
    image: "/project-images/ecommerce.png",
    imageAlt:
      "Isometric illustration of an online store popping out of a laptop with carts, payments, and mobile commerce visuals",
  },
  {
    title: "Fitness Tracker App",
    description:
      "Activity summaries, streaks, and goal tracking with dashboards tuned for daily use on mobile-first screens.",
    tags: ["Mobile UI", "Charts", "PWA"],
    glow: "#f43f5e",
    delay: "0.06s",
    image: "/project-images/fitness.png",
    imageAlt:
      "Dark-mode fitness card showing steps streak with flame icon, daily step progress bar, and weekly checkmarks",
  },
  {
    title: "Content Generator",
    description:
      "Prompt-driven drafts and templates workspace with realtime previews and streamlined export actions.",
    tags: ["AI UI", "Editor", "APIs"],
    glow: "#fb7185",
    delay: "0.12s",
    image: "/project-images/content.png",
    imageAlt:
      "Isometric illustration of a content and analytics workspace with holographic charts, collaboration, and SEO-style messaging",
  },
  {
    title: "Analytics Dashboard",
    description:
      "KPI cards, drill-down charts, and filterable widgets for spotting trends quickly at a glance.",
    tags: ["Dashboard", "Data viz", "React"],
    glow: "#a855f7",
    delay: "0.18s",
    image: "/project-images/dashboard.png",
    imageAlt:
      "Modern analytics dashboard with KPI cards, charts, donut analytics, activity feed, and order status table",
  },
  {
    title: "Task Management",
    description:
      "Boards and lists with drag-ready lanes, due dates, and team-friendly status chips for clear ownership.",
    tags: ["Kanban", "Productivity", "Teams"],
    glow: "#a78bfa",
    delay: "0.24s",
    image: "/project-images/tasks.png",
    imageAlt:
      "Pastel SaaS dashboard with sidebar navigation, welcome banner, course-style cards, and achievement widgets",
  },
  {
    title: "Cafe Website",
    description:
      "Warm branding, menu highlights, and location blocks with smooth scroll and tasteful micro-interactions.",
    tags: ["Brand", "Menu", "Animation"],
    glow: "#38bdf8",
    delay: "0.3s",
    image: "/project-images/cafe.png",
    imageAlt:
      "Dark-themed coffee shop landing page with navy layout, cyan accents, hero drink photo, and menu highlights",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects" aria-labelledby="projects-heading">
      <header className="projects-header">
        <h2 id="projects-heading" className="projects-title">
          Projects
        </h2>
      </header>

      <ul className="projects-grid">
        {PROJECTS.map((project) => (
          <li
            key={project.title}
            className="project-card"
            style={{
              "--card-glow": project.glow,
              animationDelay: project.delay,
            }}
          >
            <article className="project-card-inner">
              <div className="project-preview">
                <div className="project-preview-chrome" aria-hidden>
                  <span className="project-preview-dot" />
                  <span className="project-preview-dot" />
                  <span className="project-preview-dot" />
                </div>
                <div className="project-preview-media">
                  <img
                    className="project-thumb"
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              <div className="project-body">
                <h3 className="project-name">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-actions">
                  <button type="button" className="project-btn project-btn--primary">
                    Live demo
                  </button>
                  <button type="button" className="project-btn project-btn--ghost">
                    Source
                  </button>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Projects;
