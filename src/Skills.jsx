import "./Skills.css";
import skillsScene from "./Assets/skills-scene.png";
import { useTheme } from "./ThemeContext.jsx";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiVite,
  SiGit,
  SiGithub,
  SiFigma,
  SiRedux,
  SiNextdotjs,
  SiNpm,
  SiWebpack,
} from "react-icons/si";

const FRONTEND_SKILLS = [
  { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", Icon: SiCss, color: "#1572B6" },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", Icon: SiNextdotjs, adaptiveLogo: true },
  { name: "Tailwind", Icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Redux", Icon: SiRedux, color: "#764ABC" },
  { name: "Vite", Icon: SiVite, color: "#646CFF" },
  { name: "Webpack", Icon: SiWebpack, color: "#8DD6F9" },
  { name: "npm", Icon: SiNpm, color: "#CB3837" },
  { name: "Git", Icon: SiGit, color: "#F05032" },
  { name: "GitHub", Icon: SiGithub, adaptiveLogo: true },
  { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
];

function iconColor(skill, isDark) {
  if (skill.adaptiveLogo) {
    return isDark ? "#f8fafc" : "#181717";
  }
  return skill.color;
}

function Skills() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className="skills" id="skills" aria-labelledby="skills-heading">
      <header className="skills-header">
        <h2 id="skills-heading" className="skills-title">
          Skills &amp; Tools
        </h2>
        <p className="skills-intro">
          Core frontend technologies and tools I use to design, build, and ship
          polished user interfaces.
        </p>
      </header>

      <div className="skills-layout">
        <ul className="skills-grid">
          {FRONTEND_SKILLS.map((skill) => {
            const { name, Icon } = skill;
            return (
              <li key={name} className="skill-tile">
                <span className="skill-icon-wrap">
                  <Icon
                    aria-hidden
                    className="skill-icon"
                    style={{ color: iconColor(skill, isDark) }}
                  />
                </span>
                <span className="skill-label">{name}</span>
              </li>
            );
          })}
        </ul>

        <div className="skills-visual">
          <img
            src={skillsScene}
            alt="Developer working at a desk with laptop and modern workspace illustration"
            className="skills-scene-img"
          />
          <p className="skills-visual-caption">
            Crafting thoughtful UI with modern frontend tooling — from prototypes
            in Figma to production React apps.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Skills;
