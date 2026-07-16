import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  Phone,
  Mail,
  Globe,
  MapPin,
  CheckCircle2,
  Building2,
  Dumbbell,
  Stethoscope,
  UtensilsCrossed,
  GraduationCap,
  SprayCan,
  Sparkles,
  ShieldCheck,
  Leaf,
  Droplets,
  Trash2,
  ShowerHead,
  Clock,
  Star,
  ArrowRight,
} from "lucide-react";
import logo from "@/assets/cfg-logo.png";
import hero from "@/assets/hero-cleaning.jpg";
import team from "@/assets/team-cleaning.jpg";
import galleryOffice from "@/assets/gallery-office.jpg";
import galleryWindow from "@/assets/gallery-window.jpg";
import galleryCarpet from "@/assets/gallery-carpet.jpg";
import serviceConcrete from "@/assets/service-concrete.jpg";
import serviceBathroom from "@/assets/service-bathroom.jpg";
import serviceWaste from "@/assets/service-waste.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Crystal Facilities Group | Commercial Cleaning Services Melbourne" },
      { name: "description", content: "Melbourne's flawless clean. Commercial, office, medical, gym, school and hospitality cleaning — reliable programs tailored to your site. Free quotes." },
      { property: "og:title", content: "Crystal Facilities Group | Flawless Clean Melbourne" },
      { property: "og:description", content: "Professional commercial and residential cleaning across Melbourne — offices, medical, gyms, schools, hospitality and more." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: "/og-home.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Crystal Facilities Group | Flawless Clean Melbourne" },
      { name: "twitter:description", content: "Professional cleaning across Melbourne — offices, medical, gyms, schools, hospitality and more." },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Crystal Facilities Group",
        image: "/og-home.jpg",
        telephone: "0433 984 088",
        email: "info@crystalfacilitiesgroup.com.au",
        url: "https://www.crystalfacilitiesgroup.com.au",
        areaServed: "Melbourne, Australia",
        description: "Commercial and residential cleaning services across Melbourne.",
      }),
    }],
  }),
  component: Home,
});

const gallery = [
  { src: galleryOffice, label: "Office & Commercial Cleaning" },
  { src: galleryWindow, label: "Window & Glass Cleaning" },
  { src: galleryCarpet, label: "Carpet Deep Cleaning" },
  { src: serviceConcrete, label: "Concrete High-Pressure Cleaning" },
  { src: serviceBathroom, label: "Bathroom Hygiene" },
  { src: serviceWaste, label: "Waste Management" },
];

const PHONE = "0433 984 088";
const EMAIL = "info@crystalfacilitiesgroup.com.au";
const SITE = "www.crystalfacilitiesgroup.com.au";


const services: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  to?: string;
}[] = [
  { icon: Building2, title: "Commercial & Office Cleaning", desc: "Immaculate offices, warehouses and corporate spaces cleaned to a professional standard, tailored to your schedule.", to: "/services/commercial-office-cleaning" },
  { icon: Dumbbell, title: "Gym & Yoga Centre Cleaning", desc: "Hygienic, sweat-free studios and gyms with sanitised equipment and fresh change rooms after every service.", to: "/services/gym-yoga-centre-cleaning" },
  { icon: Stethoscope, title: "Medical Centre Cleaning", desc: "Hospital-grade protocols for clinics and medical practices — protecting staff, patients and visitors.", to: "/services/medical-centre-cleaning" },
  { icon: UtensilsCrossed, title: "Bar & Restaurant Cleaning", desc: "Front and back-of-house cleans that keep your venue guest-ready and compliant with hospitality standards.", to: "/services/bar-restaurant-cleaning" },
  { icon: GraduationCap, title: "Schools & Childcare Cleaning", desc: "Safe, child-friendly products and thorough disinfection for classrooms, play areas and shared surfaces.", to: "/services/schools-childcare-cleaning" },
  { icon: SprayCan, title: "Carpet & Window Cleaning", desc: "Deep carpet extraction and streak-free windows — inside and out — for a genuinely finished result.", to: "/services/carpet-window-cleaning" },
  { icon: Droplets, title: "Concrete High-Pressure Cleaning", desc: "Restore driveways, car parks, footpaths and warehouse floors — lifting oil, grime and stains with commercial-grade pressure washing.", to: "/services/concrete-high-pressure-cleaning" },
  { icon: ShowerHead, title: "Bathroom Hygiene Services", desc: "Deep sanitisation of washrooms, fixtures and tiles, with restocked consumables and odour control for a truly hygienic space.", to: "/services/bathroom-hygiene" },
  { icon: Trash2, title: "Waste Management", desc: "Reliable waste collection, bin sanitation and recycling programs tailored to your site's volume and compliance needs.", to: "/services/waste-management" },
];

const industries = [
  "Corporate Offices",
  "Medical Facilities",
  "Schools & Universities",
  "Gyms & Fitness Centres",
  "Retail & Outlets",
  "Restaurants & Cafés",
  "Auto Dealerships",
  "Entertainment Venues",
];

const testimonials = [
  { name: "Monique Zhang", text: "Excellent service and efficient staff. The team turned up on time and left our office spotless. Highly recommended." },
  { name: "PJ Sullivan", text: "Very satisfied with the initial clean. Punctual, professional, meticulous and very thorough — exactly what we needed." },
  { name: "Jason Touma", text: "A great company to deal with. Professional, friendly and helpful. Special mention to the crew — amazing every time." },
  { name: "Greg Ecker", text: "Very friendly, very professional and quick to reply. Left the place clean and smelling fresh. Near perfect in every regard." },
];

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top contact strip */}
      <div className="bg-secondary text-secondary-foreground text-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2">
          <div className="flex flex-wrap items-center gap-4">
            <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 hover:text-primary transition-colors">
              <Phone className="h-3.5 w-3.5" /> {PHONE}
            </a>
            <a href={`mailto:${EMAIL}`} className="hidden sm:inline-flex items-center gap-2 hover:text-primary transition-colors">
              <Mail className="h-3.5 w-3.5" /> {EMAIL}
            </a>
          </div>
          <div className="hidden md:flex items-center gap-2 text-secondary-foreground/70">
            <MapPin className="h-3.5 w-3.5" /> Serving Melbourne & surrounds
          </div>
        </div>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <a href="#top" className="flex items-center gap-3">
            <img src={logo} alt="Crystal Facilities Group" className="h-12 w-auto" />
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#services" className="hover:text-primary transition-colors">Services</a>
            <a href="#industries" className="hover:text-primary transition-colors">Industries</a>
            <a href="#why" className="hover:text-primary transition-colors">Why Us</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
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
      <section id="top" className="relative overflow-hidden bg-hero text-secondary-foreground">
        <div className="absolute inset-0 opacity-30">
          <img src={hero} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/85 to-secondary/40" />
        {/* Yellow accent shape echoing the business card */}
        <div className="pointer-events-none absolute -right-24 top-0 h-40 w-96 rotate-12 bg-primary/90" />
        <div className="pointer-events-none absolute -left-10 bottom-0 h-24 w-72 -rotate-6 bg-primary/80" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Melbourne's Flawless Clean
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-[1.05] md:text-6xl">
              Professional <span className="text-primary">Cleaning Services</span> Across Melbourne
            </h1>
            <p className="mt-6 max-w-xl text-lg text-secondary-foreground/80">
              Crystal Facilities Group delivers regular, weekly and fortnightly cleaning for offices, medical
              centres, schools, gyms and homes — done thoroughly, every single time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-glow hover:brightness-95 transition">
                Book an Appointment <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#services" className="inline-flex items-center gap-2 rounded-full border border-secondary-foreground/30 px-6 py-3 font-semibold hover:border-primary hover:text-primary transition">
                Our Services
              </a>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-secondary-foreground/15 pt-6 max-w-md">
              <Stat n="10+" l="Years experience" />
              <Stat n="500+" l="Happy clients" />
              <Stat n="24/7" l="Support" />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">About Us</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Improving living and working environments across Melbourne.
            </h2>
            <p className="mt-5 text-muted-foreground">
              Crystal Facilities Group was founded on a simple idea — cleaning done properly. Our seasoned team of
              professional cleaners take pride in what they do, and it shows in every finished space. From high-rise
              offices to family homes, we deliver a consistent standard that earns us long-term clients.
            </p>
            <p className="mt-4 text-muted-foreground">
              Whether you need a one-off deep clean or a recurring service, we tailor the scope, schedule and
              products to suit your site — using eco-friendly solutions wherever possible.
            </p>
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card-soft">
              <div className="h-14 w-14 shrink-0 rounded-full bg-primary/20 grid place-items-center text-primary">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <div>
                <p className="font-semibold">Sandeep Dadhwal — Owner</p>
                <p className="text-sm text-muted-foreground">Personally overseeing quality on every account.</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img src={team} alt="Crystal Facilities Group cleaning team" className="rounded-3xl shadow-card-soft" loading="lazy" />
            <div className="absolute -bottom-6 -left-6 hidden md:flex items-center gap-3 rounded-2xl bg-secondary px-5 py-4 text-secondary-foreground shadow-glow">
              <Sparkles className="h-6 w-6 text-primary" />
              <div>
                <p className="text-lg font-bold leading-tight">Flawless Clean</p>
                <p className="text-xs text-secondary-foreground/70">Guaranteed on every visit</p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature strip */}
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          <Feature icon={ShieldCheck} title="Highly-Trained Staff" desc="Vetted, insured and briefed on your site's specific requirements." />
          <Feature icon={SprayCan} title="Quality Cleaning Tools" desc="Commercial-grade equipment and eco-friendly consumables." />
          <Feature icon={Clock} title="Fast & Effective Service" desc="Reliable schedules and rapid response for one-off jobs." />
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-muted/40 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Services We Offer</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">A cleaning solution for every space</h2>
            <p className="mt-4 text-muted-foreground">
              Tailored programs for commercial, industrial and residential clients — priced fairly, delivered
              thoroughly.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const inner = (
                <>
                  <div className="absolute right-0 top-0 h-16 w-16 -translate-y-8 translate-x-8 rotate-12 bg-primary/80 transition group-hover:translate-x-6" />
                  <div className="relative">
                    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary">
                      <s.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold">{s.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                    {s.to && (
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                        Learn more <ArrowRight className="h-4 w-4" />
                      </span>
                    )}
                  </div>
                </>
              );
              const cls =
                "group relative block overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-card-soft transition hover:-translate-y-1 hover:shadow-glow";
              return s.to ? (
                <Link key={s.title} to={s.to} className={cls}>{inner}</Link>
              ) : (
                <article key={s.title} className={cls}>{inner}</article>
              );
            })}
          </div>

          {/* Photo gallery */}
          <div className="mt-20">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">Our Work</p>
              <h3 className="mt-3 text-3xl font-bold md:text-4xl">A closer look at what we deliver</h3>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((g) => (
                <figure key={g.label} className="group relative overflow-hidden rounded-2xl shadow-card-soft">
                  <img
                    src={g.src}
                    alt={g.label}
                    width={1024}
                    height={1024}
                    loading="lazy"
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-secondary/95 via-secondary/60 to-transparent p-4 text-sm font-semibold text-secondary-foreground">
                    {g.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section id="why" className="relative overflow-hidden bg-secondary py-20 text-secondary-foreground">
        <div className="pointer-events-none absolute -right-16 top-10 h-40 w-80 rotate-12 bg-primary/90" />
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Why Crystal Facilities Group</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Quality cleaning. Fair prices. No shortcuts.</h2>
            <p className="mt-5 text-secondary-foreground/80">
              We combine years of experience with advanced equipment and environmentally friendly products, so every
              space we finish is fresh, hygienic and welcoming.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "100% Australian-owned & operated",
                "Top-quality industrial cleaning equipment",
                "Eco-friendly cleaning products",
                "100% satisfaction guaranteed",
                "Friendly, experienced cleaners",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <MiniStat icon={Leaf} k="Eco" v="Friendly products" />
            <MiniStat icon={ShieldCheck} k="Insured" v="Fully covered" />
            <MiniStat icon={Clock} k="On-Time" v="Every visit" />
            <MiniStat icon={Star} k="5-Star" v="Google reviews" />
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="mx-auto max-w-7xl px-4 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Industries We Serve</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Trusted across sectors</h2>
        </div>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          {industries.map((i) => (
            <div key={i} className="rounded-xl border border-border bg-card px-5 py-4 text-sm font-medium shadow-card-soft transition hover:border-primary hover:text-primary">
              {i}
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-muted/40 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">What Our Clients Say</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Real feedback from real clients</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-2xl border border-border bg-card p-7 shadow-card-soft">
                <div className="mb-4 flex gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="text-foreground/90">"{t.text}"</blockquote>
                <figcaption className="mt-5 text-sm font-semibold">{t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-10 rounded-3xl bg-hero p-8 text-secondary-foreground shadow-glow md:grid-cols-2 md:p-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Get In Touch</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Book an appointment</h2>
            <p className="mt-4 text-secondary-foreground/80">
              Tell us about your space and cleaning needs. We'll come back with a tailored quote — usually within
              the same business day.
            </p>
            <div className="mt-8 space-y-4">
              <ContactRow icon={Phone} label="Call us" value={PHONE} href={`tel:${PHONE.replace(/\s/g, "")}`} />
              <ContactRow icon={Mail} label="Email" value={EMAIL} href={`mailto:${EMAIL}`} />
              <ContactRow icon={Globe} label="Website" value={SITE} />
              <ContactRow icon={MapPin} label="Location" value="Melbourne, Victoria" />
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
          <div className="md:col-span-2">
            <img src={logo} alt="Crystal Facilities Group" className="h-14 w-auto" />
            <p className="mt-4 max-w-md text-sm text-secondary-foreground/70">
              Crystal Facilities Group — a Melbourne cleaning company delivering reliable, high-quality commercial
              and residential cleaning services.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-primary">Contact</h4>
            <ul className="mt-4 space-y-2 text-sm text-secondary-foreground/80">
              <li>Sandeep Dadhwal — Owner</li>
              <li><a href={`tel:${PHONE.replace(/\s/g, "")}`} className="hover:text-primary">{PHONE}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="hover:text-primary break-all">{EMAIL}</a></li>
              <li>{SITE}</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-primary">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm text-secondary-foreground/80">
              <li><a href="#about" className="hover:text-primary">About</a></li>
              <li><a href="#services" className="hover:text-primary">Services</a></li>
              <li><a href="#industries" className="hover:text-primary">Industries</a></li>
              <li><a href="#contact" className="hover:text-primary">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-secondary-foreground/10 py-5 text-center text-xs text-secondary-foreground/60">
          © {new Date().getFullYear()} Crystal Facilities Group. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <div className="text-2xl font-bold text-primary md:text-3xl">{n}</div>
      <div className="text-xs uppercase tracking-widest text-secondary-foreground/60">{l}</div>
    </div>
  );
}

function Feature({ icon: Icon, title, desc }: { icon: React.ComponentType<{ className?: string }>; title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-card-soft">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}

function MiniStat({ icon: Icon, k, v }: { icon: React.ComponentType<{ className?: string }>; k: string; v: string }) {
  return (
    <div className="rounded-2xl border border-secondary-foreground/10 bg-secondary-foreground/5 p-5">
      <Icon className="h-6 w-6 text-primary" />
      <div className="mt-3 text-xl font-bold">{k}</div>
      <div className="text-xs text-secondary-foreground/70">{v}</div>
    </div>
  );
}

function ContactRow({ icon: Icon, label, value, href }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; href?: string }) {
  const Wrapper: React.ElementType = href ? "a" : "div";
  return (
    <Wrapper {...(href ? { href } : {})} className="flex items-center gap-4 rounded-xl border border-secondary-foreground/10 bg-secondary-foreground/5 p-4 transition hover:border-primary">
      <div className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-widest text-secondary-foreground/60">{label}</div>
        <div className="font-medium">{value}</div>
      </div>
    </Wrapper>
  );
}

function Field({
  name,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  return (
    <label className="grid gap-1.5 text-sm">
      <span className="font-medium">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        className={`rounded-lg border bg-background px-3 py-2.5 outline-none focus:border-primary ${
          error ? "border-destructive" : "border-border"
        }`}
      />
      {error && <span className="text-xs text-destructive">{error}</span>}
    </label>
  );
}

const SERVICE_OPTIONS = [
  "Commercial & Office Cleaning",
  "Medical Centre Cleaning",
  "Gym & Yoga Cleaning",
  "Restaurant & Hotel Cleaning",
  "School & Childcare Cleaning",
  "Carpet & Window Cleaning",
  "Concrete High-Pressure Cleaning",
  "Bathroom Hygiene Services",
  "Waste Management",
  "Residential / Domestic",
  "Other",
];

function EnquiryForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (k: keyof typeof form) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = "Please enter a valid email.";
    if (form.phone.replace(/\D/g, "").length < 8) e.phone = "Please enter a valid phone number.";
    if (!form.service) e.service = "Please select a service.";
    if (form.message.trim().length < 10) e.message = "Please add a few details (min 10 characters).";
    return e;
  };

  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    const subject = encodeURIComponent(`Cleaning enquiry — ${form.service}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\n\n${form.message}`,
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", service: "", message: "" });
  };

  if (submitted) {
    return (
      <div className="grid place-items-center rounded-2xl bg-background p-8 text-center text-foreground shadow-card-soft">
        <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="text-xl font-bold">Thanks — your enquiry is on its way!</h3>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          We've opened your email client with the details. Our team will get back to you with a tailored quote —
          usually within the same business day.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:border-primary hover:text-primary transition"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-4 rounded-2xl bg-background p-6 text-foreground shadow-card-soft">
      <Field name="name" label="Your Name" placeholder="Jane Smith" value={form.name} onChange={set("name")} error={errors.name} />
      <Field name="email" label="Email" type="email" placeholder="jane@company.com.au" value={form.email} onChange={set("email")} error={errors.email} />
      <Field name="phone" label="Phone" placeholder="04xx xxx xxx" value={form.phone} onChange={set("phone")} error={errors.phone} />
      <label className="grid gap-1.5 text-sm">
        <span className="font-medium">Service <span className="text-destructive">*</span></span>
        <select
          name="service"
          value={form.service}
          onChange={(e) => set("service")(e.target.value)}
          aria-invalid={!!errors.service}
          className={`rounded-lg border bg-background px-3 py-2.5 outline-none focus:border-primary ${
            errors.service ? "border-destructive" : "border-border"
          }`}
        >
          <option value="">Select a service…</option>
          {SERVICE_OPTIONS.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        {errors.service && <span className="text-xs text-destructive">{errors.service}</span>}
      </label>
      <label className="grid gap-1.5 text-sm">
        <span className="font-medium">Message</span>
        <textarea
          name="message"
          rows={4}
          placeholder="Tell us about your site and preferred schedule..."
          value={form.message}
          onChange={(e) => set("message")(e.target.value)}
          aria-invalid={!!errors.message}
          className={`rounded-lg border bg-background px-3 py-2.5 outline-none focus:border-primary ${
            errors.message ? "border-destructive" : "border-border"
          }`}
        />
        {errors.message && <span className="text-xs text-destructive">{errors.message}</span>}
      </label>
      <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:brightness-95 transition">
        Send Enquiry <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}

