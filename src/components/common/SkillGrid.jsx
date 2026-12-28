import {
  FaReact,
  FaNodeJs,
  FaJsSquare,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaFire,
  FaFlask,
  FaPython,
} from "react-icons/fa";
import {
  SiTypescript,
  SiNextdotjs,
  SiRedux,
  SiTailwindcss,
  SiSass,
  SiBootstrap,
  SiMui,
  SiExpress,
  SiSocketdotio,
  SiMongodb,
  SiMysql,
  SiPostman,
  SiDocker,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { SKILL_CATEGORIES } from "@/data/skills";
import "./SkillGrid.css";

const ICON_MAP = {
  html5: <FaHtml5 />,
  css3: <FaCss3Alt />,
  javascript: <FaJsSquare />,
  typescript: <SiTypescript />,
  react: <FaReact />,
  nextjs: <SiNextdotjs />,
  redux: <SiRedux />,
  tailwind: <SiTailwindcss />,
  sass: <SiSass />,
  bootstrap: <SiBootstrap />,
  mui: <SiMui />,
  nodejs: <FaNodeJs />,
  express: <SiExpress />,
  socketio: <SiSocketdotio />,
  rest: <TbApi />,
  python: <FaPython />,
  flask: <FaFlask />,
  mongodb: <SiMongodb />,
  mysql: <SiMysql />,
  firebase: <FaFire />,
  git: <FaGitAlt />,
  github: <FaGithub />,
  postman: <SiPostman />,
  docker: <SiDocker />,
};

export function SkillGrid({ compact = false }) {
  return (
    <div className={`skill-groups ${compact ? "skill-groups--compact" : ""}`}>
      {SKILL_CATEGORIES.map((group) => (
        <div className="skill-group-card" key={group.id}>
          <h3 className="skill-group-card__title">{group.title}</h3>
          <div className="skill-group-card__grid">
            {group.items.map((skill) => (
              <a
                key={skill.name}
                href={skill.url}
                target="_blank"
                rel="noopener noreferrer"
                className="skill-cell"
              >
                <span
                  className="skill-cell__icon"
                  style={{ color: skill.color }}
                  aria-hidden="true"
                >
                  {ICON_MAP[skill.icon]}
                </span>
                <span className="skill-cell__name">{skill.name}</span>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
