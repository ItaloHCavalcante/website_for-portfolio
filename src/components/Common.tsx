import { useContext } from "react";
import { FaGithub, FaLinkedin, FaJava } from "react-icons/fa";
import {
  SiPython,
  SiDjango,
  SiSpringboot,
  SiDocker,
  SiReact,
  SiPostgresql,
  SiJavascript,
  SiTypescript,
  SiDart,
  SiNodedotjs,
  SiJsonwebtokens,
  SiFlutter,
  SiMui,
  SiSqlite,
  SiFirebase,
  SiRedis,
  SiGit,
  SiGithub,
  SiCelery,
  SiTrello,
  SiWhatsapp,
  SiPrisma,
  SiExpress,
} from "react-icons/si";
import {
  Database,
  Network,
  Workflow,
  Columns3,
  Download,
  CodeXml,
} from "lucide-react";
import { motion, MotionConfigContext } from "motion/react";
import { profile } from "../data/profile";
import { ui } from "../data/ui";
import { useLanguage } from "../state";
export function Social({ labels = false }) {
  return (
    <div className="social flex items-center gap-3">
      {(
        [
          ["GitHub", profile.github, FaGithub],
          ["LinkedIn", profile.linkedin, FaLinkedin],
        ] as const
      ).map(([name, url, Icon]) => (
        <a
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          className={labels ? "btn" : ""}
        >
          <Icon />
          {labels && name}
        </a>
      ))}
    </div>
  );
}
export function Resume() {
  const l = useLanguage();
  return __cv__ ? (
    <a className="btn" download href={profile.cv}>
      <Download />
      {ui.cv[l]}
    </a>
  ) : null;
}
const icons: Record<string, typeof SiPython | typeof Database> = {
  Python: SiPython,
  Django: SiDjango,
  "Django REST Framework": SiDjango,
  Java: FaJava,
  "Spring Boot": SiSpringboot,
  Docker: SiDocker,
  "Docker Compose": SiDocker,
  React: SiReact,
  PostgreSQL: SiPostgresql,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Dart: SiDart,
  SQL: Database,
  "Node.js": SiNodedotjs,
  "APIs REST": Workflow,
  Microsserviços: Network,
  JWT: SiJsonwebtokens,
  Flutter: SiFlutter,
  "Material UI": SiMui,
  SQLite: SiSqlite,
  Firebase: SiFirebase,
  Redis: SiRedis,
  Git: SiGit,
  GitHub: SiGithub,
  Celery: SiCelery,
  Trello: SiTrello,
  Kanban: Columns3,
  "WhatsApp Business API": SiWhatsapp,
  Prisma: SiPrisma,
  Express: SiExpress,
};
export function Badges({ items }: { items: string[] }) {
  const l = useLanguage();
  return (
    <span className="badges">
      {items.map((name) => {
        const Icon = icons[name] ?? CodeXml;
        return (
          <span key={name}>
            <Icon aria-hidden />
            {l === "en"
              ? name === "Microsserviços"
                ? "Microservices"
                : name === "APIs REST"
                  ? "REST APIs"
                  : name
              : name}
          </span>
        );
      })}
    </span>
  );
}
export function Title({ text }: { text: string }) {
  const { reducedMotion } = useContext(MotionConfigContext);
  return (
    <motion.h2
      initial={reducedMotion === "always" ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {text}
    </motion.h2>
  );
}
