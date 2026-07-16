import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/ServicePage";
import { serviceJsonLd } from "@/lib/service-schema";
import img from "@/assets/service-bathroom.jpg";

export const Route = createFileRoute("/services/bathroom-hygiene")({
  head: () => ({
    meta: [
      { title: "Bathroom Hygiene Services Melbourne | Crystal Facilities Group" },
      { name: "description", content: "Deep bathroom & washroom sanitisation, consumable restocking and odour control for offices, gyms and public venues in Melbourne." },
      { property: "og:title", content: "Bathroom Hygiene Services Melbourne" },
      { property: "og:description", content: "Deep sanitisation of washrooms, fixtures and tiles for a truly hygienic space." },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(serviceJsonLd({ name: 'Bathroom Hygiene Services', description: 'Deep bathroom & washroom sanitisation, consumable restocking and odour control for offices, gyms and public venues in Melbourne.', path: '/services/bathroom-hygiene' })) },
    ],
  }),
  component: () => <ServicePage content={content} />,
});

const content = {
  title: "Bathroom Hygiene Services",
  tagline: "Washroom Sanitisation",
  image: img,
  intro:
    "A clean washroom is the strongest signal a business sends about its standards. We deliver deep sanitisation of fixtures, tiles and grout, restock consumables and control odours — so every visitor's experience is a hygienic one.",
  bullets: [
    "Hospital-grade disinfection of toilets, urinals and basins",
    "Deep tile and grout cleaning to remove build-up",
    "Sanitary bin servicing and disposal",
    "Consumables restocking — soap, paper, air-fresheners",
    "Odour neutralisation and drain treatment",
    "Scheduled programs: daily, weekly or fortnightly",
  ],
  process: [
    { step: "Audit", desc: "We audit your washroom fixtures, footfall and current products." },
    { step: "Program design", desc: "We propose a schedule and product mix suited to your venue." },
    { step: "Service", desc: "Trained cleaners follow a documented checklist on every visit." },
    { step: "Report & restock", desc: "You get service records and restocking as part of the program." },
  ],
  faqs: [
    { q: "Do you supply the consumables?", a: "Yes — soap, hand-towel, toilet-paper and air-freshener supply can be bundled into your service." },
    { q: "How often should washrooms be serviced?", a: "High-traffic venues benefit from daily service; smaller offices are usually well-served by 2–3 visits a week." },
    { q: "Can you handle after-hours servicing?", a: "Absolutely. Most of our commercial washroom clients are cleaned outside business hours to avoid disruption." },
    { q: "Are your products safe and eco-friendly?", a: "We use hospital-grade disinfectants alongside eco-certified detergents wherever possible." },
  ],
};
