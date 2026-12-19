import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  CodeXml,
  ExternalLink,
  NotebookPen,
  Smartphone,
  Utensils,
  X,
} from "lucide-react";
import { projects, imagesFor, type Project } from "../../data/projects";
import { ui, sections } from "../../data/ui";
import { useLanguage } from "../../state";
import { Title, Badges } from "../Common";
import { Carousel } from "./Carousel";

const covers: Record<string, typeof CodeXml> = {
  papelaria: NotebookPen,
  "portal-solicitacoes": ClipboardList,
  cardapiu: Utensils,
  "cardapiu-mobile": Smartphone,
};

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (slide: number) => void;
}) {
  const l = useLanguage();
  const images = imagesFor(project);
  const Cover = covers[project.id] ?? CodeXml;
  const reduced = useReducedMotion();
  const [preview, setPreview] = useState(false);
  const [frame, setFrame] = useState(0);
  const delay = useRef<number>(0);
  const count = images.length || 1 + Math.min(3, project.tech.length);

  useEffect(() => () => clearTimeout(delay.current), []);
  useEffect(() => {
    if (!preview || reduced || count < 2) return;
    const timer = window.setInterval(
      () => setFrame((i) => (i + 1) % count),
      2200,
    );
    return () => clearInterval(timer);
  }, [count, preview, reduced]);

  function stop() {
    clearTimeout(delay.current);
    setPreview(false);
    setFrame(0);
  }

  return (
    <article className="project">
      <h3>
        <button
          id={"trigger-" + project.id}
          className="project-card"
          aria-haspopup="dialog"
          data-preview={preview}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse")
              delay.current = window.setTimeout(() => setPreview(true), 220);
          }}
          onPointerLeave={stop}
          onPointerCancel={stop}
          onClick={() => {
            stop();
            onOpen(images.length ? frame : 0);
          }}
        >
          <span className="project-preview" aria-hidden="true">
            {images.length ? (
              <img loading="lazy" src={images[frame].src} alt="" />
            ) : frame ? (
              <Badges items={[project.tech[frame - 1]]} />
            ) : (
              <Cover size={48} />
            )}
          </span>
          <span className="project-category">{project.category[l]}</span>
          <span className="project-title">{project.title[l]}</span>
          <span className="project-link">
            {ui.details[l]} <ArrowUpRight size={18} />
          </span>
        </button>
      </h3>
    </article>
  );
}

function Details({ project: p, slide }: { project: Project; slide: number }) {
  const l = useLanguage();
  const images = imagesFor(p);
  return (
    <div className="inside" id={p.id}>
      <em>{p.category[l]}</em>
      <h3 id="project-title">{p.title[l]}</h3>
      {images.length > 0 && (
        <Carousel images={images} vertical={p.vertical} initial={slide} />
      )}
      <p>{p.description[l]}</p>
      <Badges items={p.tech} />
      <h4>{ui.features[l]}</h4>
      <ul>
        {p.features.map((t) => (
          <li key={t.en}>{t[l]}</li>
        ))}
      </ul>
      {(
        [
          [p.githubUrl, "GitHub"],
          [p.demoUrl, ui.demo[l]],
        ] as const
      ).map(
        ([url, name]) =>
          url &&
          URL.canParse(url) &&
          ["https:", "http:"].includes(new URL(url).protocol) && (
            <a
              className="btn mr-2"
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {name}
              <ExternalLink />
            </a>
          ),
      )}
    </div>
  );
}

export function Projects() {
  const l = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<{ index: number; slide: number } | null>(
    null,
  );

  function change(index: number, slide = 0) {
    setActive({ index: (index + projects.length) % projects.length, slide });
    const modal = dialog.current!;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }

  return (
    <section id="projetos" className="wrap block-section">
      <Title text={sections.projetos[l]} />
      <p>{ui.projects[l]}</p>
      <div className="projects">
        {projects.map((p, i) => (
          <ProjectCard
            project={p}
            key={p.id}
            onOpen={(slide) => change(i, slide)}
          />
        ))}
      </div>
      <dialog
        className="project-dialog"
        ref={dialog}
        aria-labelledby="project-title"
        onClose={(event) => {
          if (event.target === event.currentTarget) setActive(null);
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const rect = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          )
            event.currentTarget.close();
        }}
      >
        <div className="project-tools">
          {projects.length > 1 && (
            <>
              <button
                className="icon"
                aria-label={ui.prevProject[l]}
                onClick={() => active && change(active.index - 1)}
              >
                <ChevronLeft />
              </button>
              <span aria-live="polite">
                {sections.projetos[l]} · {(active?.index ?? 0) + 1} /{" "}
                {projects.length}
              </span>
              <button
                className="icon"
                aria-label={ui.nextProject[l]}
                onClick={() => active && change(active.index + 1)}
              >
                <ChevronRight />
              </button>
            </>
          )}
          <button
            className="icon ml-auto"
            aria-label={ui.close[l]}
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        {active && (
          <Details
            key={active.index}
            project={projects[active.index]}
            slide={active.slide}
          />
        )}
      </dialog>
    </section>
  );
}
