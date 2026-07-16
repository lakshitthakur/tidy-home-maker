import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/ServicePage";
import { serviceJsonLd } from "@/lib/service-schema";
import img from "@/assets/gallery-office.jpg";

export const Route = createFileRoute("/services/commercial-office-cleaning")({
  head: () => ({
    meta: [
      { title: "Commercial & Office Cleaning Melbourne | Crystal Facilities Group" },
      { name: "description", content: "Professional commercial and office cleaning across Melbourne — daily, weekly or fortnightly programs tailored to your workplace." },
      { property: "og:title", content: "Commercial & Office Cleaning Melbourne" },
      { property: "og:description", content: "Immaculate offices, warehouses and corporate spaces cleaned to a professional standard." },
      { property: "og:image", content: "/og-commercial-office.jpg" },
      { property: "og:url", content: "/services/commercial-office-cleaning" },
    ],
    links: [{ rel: "canonical", href: "/services/commercial-office-cleaning" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(serviceJsonLd({ name: 'Commercial & Office Cleaning', description: 'Professional commercial and office cleaning across Melbourne — daily, weekly or fortnightly programs tailored to your workplace.', path: '/services/commercial-office-cleaning' })) },
    ],
  }),
  component: () => <ServicePage content={content} />,
});

const content = {
  title: "Commercial & Office Cleaning",
  tagline: "Workplace Cleaning",
  image: img,
  intro:
    "Immaculate offices, warehouses and corporate spaces cleaned to a professional standard, tailored to your schedule. We keep your workplace fresh, healthy and presentable for every staff member and visitor.",
  bullets: [
    "Desks, workstations and shared surfaces sanitised",
    "Kitchens, breakout areas and boardrooms detailed",
    "Reception and high-touch points disinfected",
    "Rubbish removal and recycling handled",
    "Floor vacuuming, mopping and hard-floor care",
    "After-hours or before-hours scheduling available",
  ],
  process: [
    { step: "Walkthrough", desc: "We tour your workspace and understand your priorities." },
    { step: "Quote & scope", desc: "A clear, written scope of works and fair fixed pricing." },
    { step: "Onboard", desc: "Trained cleaners assigned to your site with a full brief." },
    { step: "Deliver & review", desc: "Consistent service with regular quality checks." },
  ],
  faqs: [
    { q: "Do you clean after hours?", a: "Yes — most commercial clients are serviced outside business hours to avoid disruption to staff." },
    { q: "Are your cleaners insured?", a: "All our staff are fully insured, police-checked and trained on site-specific procedures." },
    { q: "Can you do one-off cleans?", a: "Absolutely — spring cleans, end-of-lease and post-event cleans are all available." },
    { q: "Do you supply consumables?", a: "Yes — toilet paper, hand towel, soap and bin liners can all be bundled into your service." },
  ],
};
