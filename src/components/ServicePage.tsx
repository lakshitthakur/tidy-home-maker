import { Link } from "@tanstack/react-router";
import { Phone, Mail, ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/cfg-logo.png";

const PHONE = "0433 984 088";
const EMAIL = "info@crystalfacilitiesgroup.com.au";

export type ServiceContent = {
  title: string;
  tagline: string;
  intro: string;
  image: string;
  bullets: string[];
  process: { step: string; desc: string }[];
  faqs: { q: string; a: string }[];
};

export function ServicePage({ content }: { content: ServiceContent }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Crystal Facilities Group" className="h-12 w-auto" />
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <Link to="/" hash="services" className="hover:text-primary transition-colors">Services</Link>
            <Link to="/" hash="contact" className="hover:text-primary transition-colors">Contact</Link>
          </nav>
          <a
            href={`tel:${PHONE.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow hover:brightness-95 transition"
          >
            <Phone className="h-4 w-4" /> Get a Quote
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-hero text-secondary-foreground">
        <div className="absolute inset-0 opacity-25">
          <img src={content.image} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/85 to-secondary/40" />
        <div className="pointer-events-none absolute -right-24 top-0 h-40 w-96 rotate-12 bg-primary/90" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">{content.tagline}</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl max-w-3xl">{content.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-secondary-foreground/80">{content.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/"
              hash="contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-glow hover:brightness-95 transition"
            >
              Request a Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`tel:${PHONE.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full border border-secondary-foreground/30 px-6 py-3 font-semibold hover:border-primary hover:text-primary transition"
            >
              Call {PHONE}
            </a>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">What's included</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">A complete, no-shortcuts service</h2>
            <ul className="mt-8 space-y-3">
              {content.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <img
            src={content.image}
            alt={content.title}
            width={1024}
            height={1024}
            loading="lazy"
            className="rounded-3xl shadow-card-soft"
          />
        </div>
      </section>

      {/* Process */}
      <section className="bg-muted/40 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Our Process</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">How we deliver a flawless clean</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {content.process.map((p, i) => (
              <div key={p.step} className="rounded-2xl border border-border bg-card p-6 shadow-card-soft">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
                  {i + 1}
                </div>
                <h3 className="font-semibold">{p.step}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-3xl px-4 py-20">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">FAQs</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Frequently asked questions</h2>
        </div>
        <div className="mt-10 space-y-3">
          {content.faqs.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-hero p-10 text-center text-secondary-foreground shadow-glow md:p-14">
          <div className="pointer-events-none absolute -right-16 top-0 h-40 w-96 rotate-12 bg-primary/90" />
          <div className="relative">
            <h2 className="text-3xl font-bold md:text-4xl">Ready for a flawless clean?</h2>
            <p className="mx-auto mt-4 max-w-xl text-secondary-foreground/80">
              Get a tailored quote for {content.title.toLowerCase()} — usually within the same business day.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/"
                hash="contact"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:brightness-95 transition"
              >
                Book an Appointment <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full border border-secondary-foreground/30 px-6 py-3 font-semibold hover:border-primary hover:text-primary transition"
              >
                <Mail className="h-4 w-4" /> Email Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-secondary text-secondary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-8 text-center text-xs text-secondary-foreground/60">
          © {new Date().getFullYear()} Crystal Facilities Group. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-border bg-card shadow-card-soft">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium"
        aria-expanded={open}
      >
        <span>{q}</span>
        <ChevronDown className={`h-5 w-5 shrink-0 text-primary transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="border-t border-border px-5 py-4 text-sm text-muted-foreground">{a}</div>}
    </div>
  );
}
