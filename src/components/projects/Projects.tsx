import { useContext } from "react";
import { useEffect, useRef, useState } from "react";
import { motion, MotionConfigContext } from "motion/react";
import { ExternalLink } from "lucide-react";
import { projects, imagesFor, type Project } from "../../data/projects";
import { ui, sections } from "../../data/ui";
import { useLanguage } from "../../state";
import { Title, Badges } from "../Common";
import { Carousel } from "./Carousel";
function valid(url?: string) {
  return (
    !!url &&
    URL.canParse(url) &&
    ["https:", "http:"].includes(new URL(url).protocol)
  );
}
function Details({ project: p }: { project: Project }) {
  const l = useLanguage(),
    images = imagesFor(p);
  return (
    <div className="inside">
      {images.length ? (
        <Carousel images={images} vertical={p.vertical} />
      ) : (
        <div className="cover">{p.title[l]}</div>
      )}
      <em>{p.category[l]}</em>
      <p>{p.description[l]}</p>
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
          valid(url) && (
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
type Active = { id: string; pinned: boolean } | null;
export function Projects() {
  const l = useLanguage(),
    [active, set] = useState<Active>(null),
    timer = useRef<number>(0);
  const { reducedMotion } = useContext(MotionConfigContext);
  const cancel = () => clearTimeout(timer.current);
  useEffect(() => {
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && !document.querySelector("dialog[open]")) {
        cancel();
        if (
          active &&
          document.getElementById(active.id)?.contains(document.activeElement)
        )
          document.getElementById("trigger-" + active.id)?.focus();
        set(null);
      }
    }
    document.addEventListener("keydown", escape);
    return () => {
      cancel();
      document.removeEventListener("keydown", escape);
    };
  }, [active]);
  return (
    <section id="projetos" className="wrap block-section">
      <Title text={sections.projetos[l]} />
      <p>{ui.projects[l]}</p>
      <div className="projects">
        {projects.map((p) => {
          const id = p.id,
            open = active?.id === id;
          return (
            <article
              className="panel project"
              key={id}
              data-open={open}
              onPointerEnter={(e) => {
                if (
                  e.pointerType === "mouse" &&
                  !(active?.pinned || document.querySelector("dialog[open]"))
                ) {
                  cancel();
                  set({ id, pinned: false });
                }
              }}
              onPointerLeave={() => {
                if (open && !active.pinned) {
                  cancel();
                  timer.current = window.setTimeout(() => {
                    if (
                      !document.querySelector("dialog[open]") &&
                      !document
                        .getElementById(id)
                        ?.contains(document.activeElement)
                    )
                      set((current) =>
                        current?.id === id && !current.pinned ? null : current,
                      );
                  }, 300);
                }
              }}
              onFocus={(e) => {
                if (e.target.closest(".inside")) {
                  cancel();
                  set({ id, pinned: true });
                }
              }}
            >
              <h3>
                <button
                  id={"trigger-" + id}
                  aria-expanded={open}
                  aria-controls={id}
                  aria-pressed={open && active.pinned}
                  onClick={() => {
                    cancel();
                    set(open && active.pinned ? null : { id, pinned: true });
                  }}
                >
                  {p.title[l]}
                  <Badges items={p.tech} />
                </button>
              </h3>
              <motion.div
                id={id}
                inert={!open}
                className="expand"
                initial={false}
                animate={{
                  height: open ? "auto" : 0,
                  opacity: open ? 1 : 0,
                  y: open ? 0 : -5,
                }}
                transition={{
                  duration: reducedMotion === "always" ? 0 : 0.36,
                  ease: [0.3, 0, 0.2, 1],
                }}
              >
                <Details project={p} />
              </motion.div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
