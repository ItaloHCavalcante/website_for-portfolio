import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Mouse,
  ChevronDown,
  GraduationCap,
  Languages,
  Layers,
  Server,
  Workflow,
  Bot,
  Boxes,
  Smartphone,
  Copy,
  Check,
} from "lucide-react";
import { Space } from "../space/Space";
import { profile } from "../../data/profile";
import { areas, education as ed } from "../../data/education";
import { experience } from "../../data/experience";
import { groups, mainSkills } from "../../data/skills";
import { sections, ui } from "../../data/ui";
import { useLanguage } from "../../state";
import { Resume, Social, Badges, Title } from "../Common";
export function Hero() {
  const l = useLanguage();
  return (
    <section id="inicio">
      <div className="wrap hero">
        <div className="copy">
          <h1>
            Italo <span>Henrique</span>
          </h1>
          <div className="role">
            {ui.job[l]} <b>|</b> Full Stack
          </div>
          <p>
            {profile.intro[l]
              .split(/(Python|Django|Java|Spring Boot|React)/)
              .map((v, i) => (i % 2 ? <strong key={i}>{v}</strong> : v))}
          </p>
          <div className="actions">
            <a className="btn primary" href="#projetos">
              {ui.view[l]}
              <ArrowUpRight />
            </a>
            <Resume />
            <a className="btn" href="#contato">
              <Mail />
              {ui.contact[l]}
            </a>
          </div>
          <div className="details flex items-center">
            <Social />
            <span className="flex items-center gap-2">
              <MapPin size={16} />
              {profile.location[l]}
            </span>
          </div>
        </div>
        <Space />
        <div className="scroll">
          <Mouse size={19} />
          {ui.scroll[l]}
          <ChevronDown size={16} />
        </div>
      </div>
    </section>
  );
}
export function About() {
  const l = useLanguage();
  return (
    <section id="sobre" className="block-section wrap">
      <Title text={ui.about[l]} />
      <div className="about">
        <div>
          {profile.about.map((t) => (
            <p key={t.en}>{t[l]}</p>
          ))}
        </div>
        <aside className="panel">
          <GraduationCap size={36} />
          <h3>{ui.education[l]}</h3>
          <strong>{ed.course[l]}</strong>
          <p>{ed.school}</p>
          <em>{ed.term[l]}</em>
          <p>{ed.dates[l]}</p>
          <div className="flex gap-3">
            <Languages />
            {ed.language[l]}
          </div>
        </aside>
      </div>
      <div className="areas">
        {areas.map((area, i) => {
          const Icon =
            [Server, Layers, Workflow, Bot, Boxes, Smartphone][i] ?? Boxes;
          return (
            <div key={area.en}>
              <Icon />
              {area[l]}
            </div>
          );
        })}
      </div>
    </section>
  );
}
export function Experience() {
  const l = useLanguage();
  return (
    <section id="experiencia" className="block-section wrap">
      <Title text={ui.work[l]} />
      <div className="timeline">
        {experience.map((e) => (
          <article key={e.project.en} className="panel">
            <em>
              {e.company} • {e.project[l]}
            </em>
            <h3>{e.role[l]}</h3>
            <p>{e.description[l]}</p>
            <ul>
              {e.tasks.map((t) => (
                <li key={t.en}>{t[l]}</li>
              ))}
            </ul>
            <Badges items={e.tech} />
          </article>
        ))}
      </div>
    </section>
  );
}
export function Skills() {
  const l = useLanguage();
  return (
    <section id="tecnologias" className="block-section wrap">
      <Title text={sections.tecnologias[l]} />
      <div className="constellation">
        <Badges items={mainSkills} />
      </div>
      {groups.map((g) => (
        <div className="group-row" key={g.title.en}>
          <h3>{g.title[l]}</h3>
          <Badges items={g.items} />
        </div>
      ))}
    </section>
  );
}
export function Contact() {
  const l = useLanguage(),
    [message, set] = useState<"done" | "error" | null>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      set("done");
    } catch {
      set("error");
    }
  }
  return (
    <section className="block-section text-center" id="contato">
      <div className="wrap">
        <Title text={ui.contactTitle[l]} />
        <div className="actions justify-center">
          <a className="btn primary" href={"mailto:" + profile.email}>
            <Mail />
            {ui.email[l]}
          </a>
          <Social labels />
        </div>
        <button
          className="email"
          onClick={copy}
          aria-label={ui.copy[l] + " " + profile.email}
        >
          {profile.email}
          {message === "done" ? <Check /> : <Copy />}
        </button>
        <div role="status">{message && ui[message][l]}</div>
        {message === "error" && (
          <input
            readOnly
            value={profile.email}
            onFocus={(e) => e.target.select()}
          />
        )}
      </div>
    </section>
  );
}
