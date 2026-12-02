import { ArrowRight } from "lucide-react";
import roomImg from "../assets/images/room.jpg";
import SectionLabel from "./SectionLabel";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[5fr_6fr] lg:gap-24">
        <img
          src={roomImg}
          alt="The library and computer corner at Novel Community Learning Centre"
          className="aspect-4/3 w-full rounded-lg object-cover"
        />
        <div>
          <SectionLabel>About us</SectionLabel>
          <h2 className="mb-4 text-3xl lg:text-4xl">
            Welcome to Novel Community Learning Centre
          </h2>
          <p className="text-lg text-muted">
            We provide quality education for children and adults in a supportive
            and nurturing environment, helping every learner reach their full
            potential.
          </p>
          <p className="mt-4 text-lg text-muted">
            Would you like your child to learn in a loving, caring and exciting
            environment, or pursue adult education? We have a place for you.
          </p>
          <a
            href="#programs"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3 font-semibold text-white transition-colors hover:bg-navy/90"
          >
            Learn More <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
