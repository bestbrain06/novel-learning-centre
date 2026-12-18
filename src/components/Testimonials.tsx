import type { ComponentType } from "react";
import { BookOpen, GraduationCap, Quote, Users } from "lucide-react";

// Set to false once these are replaced with real feedback
const SAMPLE = true;

type Testimonial = {
  role: string;
  name: string;
  quote: string;
  icon: ComponentType<{ size?: number; strokeWidth?: number }>;
};

const testimonials: Testimonial[] = [
  {
    role: "Parent",
    name: "Parent name",
    icon: Users,
    quote:
      "My child comes home eager to tell me what they learned. The teachers are patient and truly care about every learner.",
  },
  {
    role: "Student",
    name: "Student name",
    icon: GraduationCap,
    quote:
      "My tutors ask me questions that help me think for myself and overcome difficult math problems. Homework and tests don't feel scary anymore. I'm more confident in class.",
  },
  {
    role: "Adult learner",
    name: "Learner name",
    icon: BookOpen,
    quote:
      "I can study at a pace that fits my life. The centre welcomed me warmly and helped me believe in myself again.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-teal">
            <span className="h-0.5 w-7 bg-gold" />
            Testimonials
            <span className="h-0.5 w-7 bg-gold" />
          </p>
          <h2 className="mb-4 text-3xl lg:text-4xl">
            Voices from our community
          </h2>
          <p className="text-lg text-muted">
            Hear from the parents, students and adult learners we support.
          </p>
        </div>

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-3 lg:gap-12">
          {testimonials.map(({ role, name, quote, icon: Icon }) => (
            <figure
              key={role}
              className="flex flex-col border-t-2 border-navy pt-8"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-teal">
                  <Icon size={18} strokeWidth={1.8} />
                  {role}
                </span>
                <span
                  className="text-sm tracking-[0.25em] text-gold"
                  aria-label="Five stars"
                >
                  ★★★★★
                </span>
              </div>

              <Quote
                size={36}
                strokeWidth={1.4}
                className="mb-4 text-gold"
                aria-hidden
              />

              <blockquote className="flex-1 font-heading text-xl italic leading-relaxed text-navy">
                “{quote}”
              </blockquote>

              <figcaption className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                <span
                  aria-hidden
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-navy font-heading text-lg text-gold"
                >
                  {name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold text-navy">{name}</span>
                  <span className="text-sm text-muted">{role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {SAMPLE && (
          <p className="mt-14 text-center text-sm text-muted">
            Sample text for the prototype. Real feedback will replace it.
          </p>
        )}
      </div>
    </section>
  );
}
