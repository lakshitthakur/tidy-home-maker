import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/ServicePage";
import { serviceJsonLd } from "@/lib/service-schema";
import img from "@/assets/hero-cleaning.jpg";

export const Route = createFileRoute("/services/bar-restaurant-cleaning")({
  head: () => ({
    meta: [
      { title: "Bar & Restaurant Cleaning Melbourne | Crystal Facilities Group" },
      { name: "description", content: "Front and back-of-house cleaning for Melbourne bars, cafés and restaurants — guest-ready venues and compliant kitchens." },
      { property: "og:title", content: "Bar & Restaurant Cleaning Melbourne" },
      { property: "og:description", content: "Guest-ready venues and compliant back-of-house cleaning for hospitality." },
      { property: "og:image", content: "/og-restaurant.jpg" },
      { property: "og:url", content: "/services/bar-restaurant-cleaning" },
    ],
    links: [{ rel: "canonical", href: "/services/bar-restaurant-cleaning" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(serviceJsonLd({ name: 'Bar & Restaurant Cleaning', description: 'Front and back-of-house cleaning for Melbourne bars, cafés and restaurants — guest-ready venues and compliant kitchens.', path: '/services/bar-restaurant-cleaning' })) },
    ],
  }),
  component: () => <ServicePage content={content} />,
});

const content = {
  title: "Bar & Restaurant Cleaning",
  tagline: "Hospitality Cleaning",
  image: img,
  intro:
    "Front and back-of-house cleans that keep your venue guest-ready and compliant with hospitality standards. From dining rooms and bars to kitchens and cool rooms — we cover every zone that matters.",
  bullets: [
    "Dining rooms, bars and booths detailed",
    "Kitchen degreasing and equipment cleaning",
    "Cool room and dry-store hygiene",
    "Bathrooms sanitised to high-traffic standards",
    "Floors, tiles and grout deep-cleaned",
    "Overnight service so you open ready every day",
  ],
  process: [
    { step: "Site visit", desc: "We tour the venue and understand your service style and volumes." },
    { step: "Scope & schedule", desc: "A cleaning cadence built around your trading hours." },
    { step: "Nightly service", desc: "Trained hospitality cleaners follow a documented checklist." },
    { step: "Weekly deep clean", desc: "Rotational deep-clean tasks keep the venue in top shape." },
  ],
  faqs: [
    { q: "Do you handle kitchen degreasing?", a: "Yes — from cook lines to filters, we degrease and sanitise on a scheduled rotation." },
    { q: "Can you service overnight?", a: "Overnight is our default for hospitality clients so you never lose trading time." },
    { q: "Do you work with our food-safety compliance?", a: "Absolutely — we support HACCP-aligned cleaning routines and record-keeping." },
    { q: "Do you supply cleaning chemicals?", a: "Yes — food-safe, commercial-grade chemicals are included in your program." },
  ],
};
