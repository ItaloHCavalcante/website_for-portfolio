import { useContext } from "react";
import { useRef, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { MotionConfigContext } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Project } from "../../data/projects";
import { ui } from "../../data/ui";
import { useLanguage } from "../../state";
export function Carousel({
  images,
  vertical,
  initial = 0,
}: {
  images: NonNullable<Project["images"]>;
  vertical?: boolean;
  initial?: number;
}) {
  const l = useLanguage(),
    [index, set] = useState(initial),
    dialog = useRef<HTMLDialogElement>(null),
    slides = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useContext(MotionConfigContext);
  const [ref, api] = useEmblaCarousel({
    startIndex: initial,
    loop: images.length > 1,
    duration: reducedMotion === "always" ? 0 : 22,
  });
  useEffect(() => {
    if (!api) return;
    const sync = () => set(api.selectedScrollSnap());
    api.on("select", sync);
    return () => {
      api.off("select", sync);
    };
  }, [api]);
  function controls() {
    return (
      images.length > 1 && (
        <div className="controls">
          <button aria-label={ui.prev[l]} onClick={() => api?.scrollPrev()}>
            <ChevronLeft />
          </button>
          <div className="dots">
            {images.map((img, i) => (
              <button
                key={img.src}
                aria-label={ui.image[l] + " " + (i + 1)}
                aria-current={i === index}
                onClick={() => api?.scrollTo(i)}
              />
            ))}
          </div>
          <span aria-live="polite">
            {index + 1} / {images.length}
          </span>
          <button aria-label={ui.next[l]} onClick={() => api?.scrollNext()}>
            <ChevronRight />
          </button>
        </div>
      )
    );
  }
  return (
    <div
      className="gallery"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          if (e.key === "ArrowLeft") api?.scrollPrev();
          else api?.scrollNext();
        }
      }}
    >
      <div ref={ref} className="overflow-hidden">
        <div ref={slides} className="flex touch-pan-y">
          {images.map((img, i) => (
            <button
              key={img.src}
              tabIndex={index === i ? 0 : -1}
              aria-hidden={index !== i}
              className={"slide " + (vertical ? "portrait" : "")}
              aria-label={ui.zoom[l] + " " + img.alt[l]}
              onClick={() => {
                dialog.current?.showModal();
              }}
            >
              <img loading="lazy" src={img.src} alt={img.alt[l]} />
            </button>
          ))}
        </div>
      </div>
      {controls()}
      <dialog
        ref={dialog}
        aria-label={ui.zoom[l]}
        onClose={() =>
          slides.current
            ?.querySelector<HTMLButtonElement>('[tabindex="0"]')
            ?.focus({ preventScroll: true })
        }
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <button
          className="icon close"
          aria-label={ui.close[l]}
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <img
          loading="lazy"
          src={images[index].src}
          alt={images[index].alt[l]}
        />
        {controls()}
      </dialog>
    </div>
  );
}
