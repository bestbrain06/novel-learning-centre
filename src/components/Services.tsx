import type { ComponentType } from "react";
import {
  ClipboardCheck,
  Clock,
  GraduationCap,
  Library,
  Pencil,
} from "lucide-react";
import readingImg from "../assets/images/reading-2.jpg";
import SectionLabel from "./SectionLabel";

type Service = {
  title: string;
  text: string;
  icon: ComponentType<{ size?: number; strokeWidth?: number }>;
};

const services: Service[] = [
  {
    title: "Full-time education",
    icon: GraduationCap,
    text: "A complete school day in a caring, well-organised setting.",
  },
  {
    title: "After-school learning",
    icon: Clock,
    text: "Homework support and tailored tutoring after the school day.",
  },
  {
    title: "Library",
    icon: Library,
    text: "Books and a quiet space to build a daily reading habit.",
  },
  {
    title: "Reading and writing",
    icon: Pencil,
    text: "Focused help to strengthen literacy at every level.",
  },
  {
    title: "Customised learning plans",
    icon: ClipboardCheck,
    text: "A plan shaped around each learner’s needs and goals.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="self-start lg:sticky lg:top-28">
          <SectionLabel>What we offer</SectionLabel>
          <h2 className="mb-4 text-3xl lg:text-4xl">More ways to learn</h2>
          <p className="text-lg text-muted">
            A range of services designed to support your learning journey.
          </p>
          <img
            src={readingImg}
            alt="A girl reading a book beside the library shelves"
            className="mt-8 aspect-4/3 w-full rounded-lg object-cover object-[center_88%]"
          />
        </div>

        <ul className="border-t-2 border-navy self-start">
          {services.map(({ title, text, icon: Icon }) => (
            <li
              key={title}
              className="flex gap-5 border-b border-border py-6 lg:py-7"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-teal/10 text-teal">
                <Icon size={24} strokeWidth={1.7} />
              </span>
              <div>
                <h3 className="text-xl">{title}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
