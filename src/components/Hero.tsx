import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import reading from "../assets/images/reading-1.jpg";
import writing from "../assets/images/writing-1.jpg";
import teaching from "../assets/images/teaching.jpg";

const slides = [
  {
    image: reading,
    focus: "object-[center_72%]",
    alt: "A girl reading a book at the learning centre",
    eyebrow: "Welcome to Novel",
    title: "A place to learn, grow and",
    highlight: "flourish.",
    text: "Supporting children and adults through meaningful learning opportunities.",
  },
  {
    image: writing,
    focus: "object-[center_35%]",
    alt: "A boy writing in his exercise book",
    eyebrow: "After-school learning",
    title: "Homework support and",
    highlight: "tailored tutoring.",
    text: "Extra help that builds confidence, one learner at a time.",
  },
  {
    image: teaching,
    focus: "object-[center_40%]",
    alt: "A woman writing a maths problem on a whiteboard",
    eyebrow: "Learning for every age",
    title: "Education for every",
    highlight: "stage of life.",
    text: "From primary school to adult and vocational education.",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = (i: number) => setIndex((i + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => go(index + 1), 6000);
    return () => clearTimeout(timer);
  }, [index, paused]);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured messages"
    >
      <h1 className="sr-only">Novel Community Learning Centre</h1>

      <div className="grid">
        {slides.map((s, i) => (
          <div
            key={s.title}
            aria-hidden={i !== index}
            className={`relative col-start-1 row-start-1 transition-opacity duration-700 ${
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <img
              src={s.image}
              alt={s.alt}
              className={`absolute inset-y-0 right-0 h-full w-full object-cover lg:w-3/5 lg:[mask-image:linear-gradient(90deg,transparent,#000_38%)] ${s.focus}`}
            />
            <div className="absolute inset-0 bg-linear-to-r from-navy/95 via-navy/70 to-transparent lg:hidden" />

            <div className="wrap relative py-20 pb-28 lg:py-32 lg:pb-36">
              <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em]">
                <span className="h-0.5 w-7 bg-gold" />
                {s.eyebrow}
              </p>
              <h2 className="max-w-[11em] text-4xl text-white sm:text-5xl lg:text-6xl">
                {s.title} <span className="text-gold">{s.highlight}</span>
              </h2>
              <p className="mt-5 max-w-[34ch] text-lg text-white/90">
                {s.text}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  tabIndex={i === index ? 0 : -1}
                  className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 font-semibold text-white transition-colors hover:bg-teal-dark"
                >
                  Enrol Now <ArrowRight size={16} />
                </a>
                <a
                  href="#contact"
                  tabIndex={i === index ? 0 : -1}
                  className="inline-flex items-center rounded-full border-2 border-white/80 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => go(index - 1)}
        aria-label="Previous slide"
        className="absolute bottom-4 left-4 z-10 grid h-10 w-10 place-items-center rounded-full border-2 border-white text-white transition-colors hover:bg-white/15 sm:bottom-auto sm:left-6 sm:top-1/2 sm:-translate-y-1/2"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={() => go(index + 1)}
        aria-label="Next slide"
        className="absolute bottom-4 right-4 z-10 grid h-10 w-10 place-items-center rounded-full border-2 border-white bg-navy text-white transition-colors hover:bg-navy/80 sm:bottom-auto sm:right-6 sm:top-1/2 sm:-translate-y-1/2"
      >
        <ChevronRight size={20} />
      </button>

      <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center gap-2.5">
        {slides.map((s, i) => (
          <button
            key={s.title}
            onClick={() => go(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-3 w-3 rounded-full transition ${
              i === index
                ? "bg-teal ring-2 ring-white"
                : "bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
