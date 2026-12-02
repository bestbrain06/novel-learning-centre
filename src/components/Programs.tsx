import type { ComponentType } from "react";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  School,
  Settings,
  Users,
} from "lucide-react";
import SectionLabel from "./SectionLabel";

type Program = {
  title: string;
  text: string;
  icon: ComponentType<{
    size?: number;
    strokeWidth?: number;
    className?: string;
  }>;
};

const programs: Program[] = [
  {
    title: "Primary Education",
    icon: BookOpen,
    text: "A strong start in reading, writing, numbers and curiosity.",
  },
  {
    title: "Junior High School",
    icon: GraduationCap,
    text: "Subject support that builds confidence and exam readiness.",
  },
  {
    title: "Senior High School",
    icon: School,
    text: "Focused teaching and guidance for the road to higher learning.",
  },
  {
    title: "Adult Education",
    icon: Users,
    text: "Flexible learning for adults who want to study and grow.",
  },
  {
    title: "Vocational Education",
    icon: Settings,
    text: "Practical, hands-on skills for work and everyday life.",
  },
];

export default function Programs() {
  return (
    <section id="programs" className="section bg-navy text-white">
      <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-24">
        <div className="self-start lg:sticky lg:top-28">
          <SectionLabel light>Our programs</SectionLabel>
          <h2 className="mb-4 text-3xl text-white lg:text-4xl">
            Education for every stage
          </h2>
          <p className="text-lg text-white/75">
            From early learning to adult education, we’ve got you covered.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 font-semibold text-white transition-colors hover:bg-teal-dark"
          >
            Enrol Now <ArrowRight size={16} />
          </a>
        </div>

        <ul className="border-t border-white/30">
          {programs.map(({ title, text, icon: Icon }) => (
            <li
              key={title}
              className="flex gap-6 border-b border-white/15 py-7 lg:py-9"
            >
              <Icon
                size={32}
                strokeWidth={1.4}
                className="mt-1 shrink-0 text-gold"
              />
              <div>
                <h3 className="text-2xl text-white lg:text-3xl">{title}</h3>
                <p className="mt-2 text-white/70 lg:text-lg">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
