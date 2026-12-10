import { useCallback, useEffect, useState } from "react";
import { Camera, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import entrance from "../assets/images/entrance.jpg";
import mapTable from "../assets/images/map-table.jpg";
import room from "../assets/images/room.jpg";
import booksGroup from "../assets/images/books-group.jpg";
import reading from "../assets/images/reading-1.jpg";
import map1 from "../assets/images/map-1.jpg";
import teaching from "../assets/images/teaching.jpg";
import writing from "../assets/images/writing-1.jpg";
import computer from "../assets/images/computer.jpg";

type Photo = { src: string; alt: string; focus: string };

const photos: Photo[] = [
  {
    src: entrance,
    focus: "object-[center_40%]",
    alt: "Learners and a tutor smiling at the entrance of the centre",
  },
  {
    src: mapTable,
    focus: "object-[center_45%]",
    alt: "A tutor and a boy exploring a world map at a table",
  },
  {
    src: room,
    focus: "object-center",
    alt: "The library and computer corner of the centre",
  },
  {
    src: booksGroup,
    focus: "object-[center_55%]",
    alt: "Learners and a tutor reading together in the library corner",
  },
  {
    src: reading,
    focus: "object-[center_75%]",
    alt: "A girl reading a book beside the library shelves",
  },
  {
    src: map1,
    focus: "object-[center_35%]",
    alt: "A tutor guiding a boy as he points at a world map",
  },
  {
    src: teaching,
    focus: "object-[center_35%]",
    alt: "A woman writing a maths problem on the whiteboard",
  },
  {
    src: writing,
    focus: "object-[center_45%]",
    alt: "A boy writing in his exercise book",
  },
  {
    src: computer,
    focus: "object-[center_50%]",
    alt: "A learner working at a computer",
  },
];

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (d: number) =>
      setActive((i) =>
        i === null ? null : (i + d + photos.length) % photos.length,
      ),
    [],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, step]);

  return (
    <section id="gallery" className="section bg-surface">
      <div className="wrap">
        <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-teal">
              <span className="h-0.5 w-7 bg-gold" />
              Photo gallery
            </p>
            <h2 className="mb-4 text-3xl lg:text-4xl">Life at Novel</h2>
            <p className="text-lg text-muted">
              A look inside our centre, our learners and the way we learn
              together.
            </p>
          </div>
          <p className="flex items-center gap-2 text-sm font-semibold text-navy">
            <Camera size={18} className="text-teal" />
            {photos.length} photos
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
          {photos.map((p, i) => (
            <button
              key={p.src}
              onClick={() => setActive(i)}
              aria-label={`Open photo: ${p.alt}`}
              className={`group relative cursor-zoom-in overflow-hidden rounded-lg bg-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${
                i === 0
                  ? "col-span-2 aspect-4/3 sm:row-span-2 sm:aspect-auto"
                  : "aspect-square"
              }`}
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${p.focus}`}
              />
              <span className="absolute inset-0 grid place-items-center bg-navy/0 transition-colors duration-300 group-hover:bg-navy/45">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white/90 text-navy opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Maximize2 size={18} />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[60] flex flex-col bg-navy/95"
          onClick={close}
        >
          <div
            className="flex items-center justify-between px-4 py-4 text-white sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-sm text-white/70">
              {active + 1} / {photos.length}
            </span>
            <button
              onClick={close}
              aria-label="Close"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/40 transition-colors hover:bg-white/10"
            >
              <X size={22} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-24">
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous photo"
              className="absolute left-3 grid h-11 w-11 place-items-center rounded-full border border-white/40 text-white transition-colors hover:bg-white/10 sm:left-8"
            >
              <ChevronLeft size={22} />
            </button>

            <figure className="max-w-full" onClick={(e) => e.stopPropagation()}>
              <img
                src={photos[active].src}
                alt={photos[active].alt}
                className="mx-auto max-h-[62vh] max-w-full rounded-lg object-contain"
              />
              <figcaption className="mt-4 text-center text-sm text-white/80">
                {photos[active].alt}
              </figcaption>
            </figure>

            <button
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next photo"
              className="absolute right-3 grid h-11 w-11 place-items-center rounded-full border border-white/40 text-white transition-colors hover:bg-white/10 sm:right-8"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          <div
            className="overflow-x-auto px-4 py-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto flex w-max gap-2">
              {photos.map((p, i) => (
                <button
                  key={p.src}
                  onClick={() => setActive(i)}
                  aria-label={`Show photo ${i + 1}`}
                  className={`h-14 w-14 shrink-0 overflow-hidden rounded-md transition ${
                    i === active
                      ? "ring-2 ring-gold"
                      : "opacity-50 hover:opacity-100"
                  }`}
                >
                  <img
                    src={p.src}
                    alt=""
                    className={`h-full w-full object-cover ${p.focus}`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
