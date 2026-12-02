import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";

const WHATSAPP = "233550634100";
const ADDRESS =
  "18 Prince of Peace St (35 Owuley Lartey St.), Kwashieman, Accra";

const input =
  "w-full rounded-lg border border-white/20 bg-white/5 px-5 py-4 text-base text-white outline-none transition placeholder:text-white/40 focus:border-gold focus:bg-white/10 focus:ring-4 focus:ring-gold/20";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-white/90">
        {label}
      </span>
      {children}
    </label>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const update = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text =
      `Hello Novel Community Learning Centre, my name is ${form.name}.\n` +
      `My phone number is ${form.phone}.\n\n${form.message}`;
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener",
    );
  }

  return (
    <section
      id="contact"
      className="section relative overflow-hidden bg-linear-to-br from-navy via-navy to-teal-dark text-white"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full border border-white/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full border border-white/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 rounded-full border border-gold/20"
      />

      <div className="wrap relative">
        <div className="mx-auto max-w-3xl">
          {/* Heading */}
          <div className="text-center">
            <p className="mb-4 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-gold">
              <span className="h-0.5 w-7 bg-gold" />
              Get in touch
              <span className="h-0.5 w-7 bg-gold" />
            </p>
            <h2 className="mb-4 text-3xl text-white lg:text-5xl">
              Start your learning journey
            </h2>
            <p className="mx-auto max-w-xl text-lg text-white/75">
              To enrol and get more information, contact our administrative
              assistant.
            </p>
          </div>

          {/* Contact details */}
          <div className="mt-12 grid gap-8 text-center sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-white/15">
            <div className="sm:px-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                Phone / WhatsApp
              </p>
              <a
                href="tel:+233550634100"
                className="mt-3 block font-heading text-3xl text-white transition-colors hover:text-gold"
              >
                0550634100
              </a>
            </div>
            <div className="sm:px-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                Address
              </p>
              <p className="mt-3 text-lg leading-snug text-white/90">
                {ADDRESS}
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 font-semibold text-gold transition-colors hover:text-white"
              >
                Get directions <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="mt-12 border-t border-white/15 pt-10"
          >
            <h3 className="text-center text-2xl text-white lg:text-3xl">
              Send us a message
            </h3>
            <p className="mt-2 text-center text-white/70">
              Fill in the form and we will continue the conversation on
              WhatsApp.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <Field label="Full name">
                <input
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  className={input}
                  placeholder="e.g. Ama Mensah"
                />
              </Field>
              <Field label="Phone number">
                <input
                  required
                  type="tel"
                  autoComplete="tel"
                  pattern="[0-9+\s]{9,15}"
                  title="Enter a valid phone number, for example 024 000 0000"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className={input}
                  placeholder="e.g. 024 000 0000"
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Your message">
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    className={`${input} resize-none`}
                    placeholder="Tell us which program you are interested in"
                  />
                </Field>
              </div>
            </div>

            <div className="mt-8 text-center">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-10 py-4 font-bold text-navy shadow-lg shadow-black/20 transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
              >
                <MessageCircle size={18} /> Send via WhatsApp
              </button>
              <p className="mt-4 text-sm text-white/60">
                Your message opens in WhatsApp. Nothing is stored on this
                website.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
