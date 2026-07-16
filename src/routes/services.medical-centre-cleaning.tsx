import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/ServicePage";
import { serviceJsonLd } from "@/lib/service-schema";
import img from "@/assets/team-cleaning.jpg";

export const Route = createFileRoute("/services/medical-centre-cleaning")({
  head: () => ({
    meta: [
      { title: "Medical Centre Cleaning Melbourne | Crystal Facilities Group" },
      { name: "description", content: "Hospital-grade cleaning and infection control for medical centres, GP clinics and dental practices across Melbourne." },
      { property: "og:title", content: "Medical Centre Cleaning Melbourne" },
      { property: "og:description", content: "Hospital-grade protocols protecting staff, patients and visitors." },
      { property: "og:image", content: "/og-medical.jpg" },
      { property: "og:url", content: "/services/medical-centre-cleaning" },
    ],
    links: [{ rel: "canonical", href: "/services/medical-centre-cleaning" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(serviceJsonLd({ name: 'Medical Centre Cleaning', description: 'Hospital-grade cleaning and infection control for medical centres, GP clinics and dental practices across Melbourne.', path: '/services/medical-centre-cleaning' })) },
    ],
  }),
  component: () => <ServicePage content={content} />,
});

const content = {
  title: "Medical Centre Cleaning",
  tagline: "Healthcare Cleaning",
  image: img,
  intro:
    "Hospital-grade protocols for clinics and medical practices — protecting staff, patients and visitors. Every surface, waiting area and consulting room is cleaned to strict infection-control standards.",
  bullets: [
    "Consulting rooms and treatment areas disinfected",
    "Waiting rooms and reception high-touch cleaning",
    "Bathrooms and washrooms sanitised to clinical standards",
    "Clinical waste handling in line with regulations",
    "Hospital-grade disinfectants and colour-coded equipment",
    "Documented checklists and audit-ready records",
  ],
  process: [
    { step: "Compliance review", desc: "We align with your infection-control and WHS requirements." },
    { step: "Program build", desc: "Room-by-room checklists with the right chemistry for each zone." },
    { step: "Trained delivery", desc: "Cleaners trained in colour-coding and cross-contamination prevention." },
    { step: "Reporting", desc: "Signed-off checklists you can rely on for audits." },
  ],
  faqs: [
    { q: "Do you follow infection-control guidelines?", a: "Yes — we align with Australian infection-control standards and use hospital-grade disinfectants." },
    { q: "Can you clean between patient sessions?", a: "Yes, rapid turnover cleans between appointments can be built into your program." },
    { q: "Do you handle clinical waste?", a: "We handle general and recyclable waste; clinical waste is disposed of via approved partner services." },
    { q: "How are cleaners trained?", a: "Every cleaner is briefed on infection control, colour-coding, and your specific practice protocols." },
  ],
};
