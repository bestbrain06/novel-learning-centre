import type { ComponentType } from "react";
import { Drama, Music } from "lucide-react";
import { Basketball, Football, Swimming, TableTennis } from "./ActivityIcons";
import SectionLabel from "./SectionLabel";

type Activity = {
  label: string;
  text: string;
  icon: ComponentType<{ className?: string }>;
};

const activities: Activity[] = [
  {
    label: "Football",
    icon: Football,
    text: "Teamwork, fitness and friendly competition on the field.",
  },
  {
    label: "Basketball",
    icon: Basketball,
    text: "Fast-paced play that builds coordination and team spirit.",
  },
  {
    label: "Table tennis",
    icon: TableTennis,
    text: "Sharpens focus, reflexes and patience.",
  },
  {
    label: "Swimming",
    icon: Swimming,
    text: "A life skill that builds confidence and fitness.",
  },
  {
    label: "Drama & poetry",
    icon: Drama,
    text: "Stage and spoken word to grow voice, confidence and creativity.",
  },
  {
    label: "Music",
    icon: Music,
    text: "Developing musical talent through singing, instrumental performance and creative expression.",
  },
];

export default function Activities() {
  return (
    <section id="activities" className="section bg-surface">
      <div className="wrap">
        <div className="mb-10 max-w-xl lg:mb-14">
          <SectionLabel>Beyond the classroom</SectionLabel>
          <h2 className="mb-4 text-3xl lg:text-4xl">Sport, drama and more</h2>
          <p className="text-lg text-muted">
            Extra-curricular activities that build confidence, teamwork and
            creativity alongside academic learning.
          </p>
        </div>

        <ul className="border-t-2 border-navy">
          {activities.map(({ label, text, icon: Icon }) => (
            <li
              key={label}
              className="grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-1 border-b border-border py-6 md:grid-cols-[auto_1fr_1.4fr] md:gap-x-10 md:py-8"
            >
              <span className="row-span-2 grid h-14 w-14 place-items-center rounded-xl bg-teal/10 text-teal md:row-span-1 md:h-16 md:w-16">
                <Icon className="h-7 w-7" />
              </span>
              <h3 className="text-xl md:text-2xl">{label}</h3>
              <p className="text-muted md:text-lg">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
