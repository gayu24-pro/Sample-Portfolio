import "./Contact.css";
import contactIllustration from "./Assets/contact-illustration.png";
import { SiGmail, SiGithub, SiInstagram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { useTheme } from "./ThemeContext.jsx";

function SunIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75-.75V9a.75.75 0 011.5 0v2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/** Replace these with your real profiles before publishing. */
const SOCIAL_LINKS = [
  {
    name: "Gmail",
    href: "mailto:your.email@gmail.com",
    Icon: SiGmail,
    brandClass: "contact-social--gmail",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/your-profile",
    Icon: FaLinkedin,
    brandClass: "contact-social--linkedin",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/your.username",
    Icon: SiInstagram,
    brandClass: "contact-social--instagram",
  },
  {
    name: "GitHub",
    href: "https://github.com/your-username",
    Icon: SiGithub,
    brandClass: "contact-social--github",
  },
];

const HIRE_MAIL = "mailto:your.email@gmail.com?subject=Hire%20inquiry";

function Contact() {
  const { theme, toggleTheme } = useTheme();

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const first = String(fd.get("firstName") ?? "").trim();
    const last = String(fd.get("lastName") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Portfolio message from ${first} ${last}`.trim() || "Portfolio contact");
    const body = encodeURIComponent(
      [`Email: ${email}`, `Phone: ${phone}`, "", message].filter(Boolean).join("\n")
    );
    window.location.href = `mailto:your.email@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section className="contact" id="contact" aria-labelledby="contact-heading">
      <div className="contact-layout">
        <div className="contact-main">
          <div className="contact-title-stack">
            <div className="contact-card">
          <h2 id="contact-heading" className="contact-section-title">
            Contact
          </h2>

          <div className="contact-toolbar" role="presentation">
            <span className="contact-toolbar-active">Contact</span>
            <div className="contact-toolbar-actions">
              <button
                type="button"
                className="contact-theme-toggle"
                onClick={toggleTheme}
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              >
                {theme === "dark" ? <SunIcon /> : <MoonIcon />}
              </button>
              <a className="contact-hire-btn" href={HIRE_MAIL}>
                Hire Me
              </a>
            </div>
          </div>

          <p className="contact-kicker">
            Get in <span className="contact-heading-accent">Touch</span>
          </p>
          <p className="contact-subheading">Tell us about your project</p>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="contact-form-row contact-form-row--split">
            <div className="contact-field">
              <label className="visually-hidden" htmlFor="contact-first-name">
                First name
              </label>
              <input
                id="contact-first-name"
                name="firstName"
                type="text"
                autoComplete="given-name"
                placeholder="First Name"
                className="contact-input"
              />
            </div>
            <div className="contact-field">
              <label className="visually-hidden" htmlFor="contact-last-name">
                Last name
              </label>
              <input
                id="contact-last-name"
                name="lastName"
                type="text"
                autoComplete="family-name"
                placeholder="Last Name"
                className="contact-input"
              />
            </div>
          </div>
          <div className="contact-field">
            <label className="visually-hidden" htmlFor="contact-email">
              Email address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Email Address"
              className="contact-input"
            />
          </div>
          <div className="contact-field">
            <label className="visually-hidden" htmlFor="contact-phone">
              Phone number
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="Phone Number"
              className="contact-input"
            />
          </div>
          <div className="contact-field">
            <label className="visually-hidden" htmlFor="contact-message">
              Your message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Your Message"
              className="contact-input contact-textarea"
            />
          </div>
          <button type="submit" className="contact-submit">
            Send Message
          </button>
        </form>
            </div>
          </div>

          <div className="contact-social-block">
            <p className="contact-social-lead">Or reach me directly</p>
            <nav className="contact-socials" aria-label="Social and email links">
              {SOCIAL_LINKS.map(({ name, href, Icon, brandClass }) => (
                <a
                  key={name}
                  href={href}
                  className={`contact-social ${brandClass}`}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <Icon className="contact-social-icon" aria-hidden />
                  <span className="contact-social-label">{name}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="contact-visual">
          <img
            src={contactIllustration}
            alt="3D illustration of a friendly young woman with glasses and a blue cap holding a tablet, surrounded by floating digital interface icons"
            className="contact-hero-img"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}

export default Contact;
