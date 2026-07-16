import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/ServicePage";
import { serviceJsonLd } from "@/lib/service-schema";
import img from "@/assets/service-concrete.jpg";

export const Route = createFileRoute("/services/concrete-high-pressure-cleaning")({
  head: () => ({
    meta: [
      { title: "Concrete High-Pressure Cleaning Melbourne | Crystal Facilities Group" },
      { name: "description", content: "Commercial-grade high-pressure cleaning for driveways, car parks, footpaths and warehouse floors across Melbourne. Free quotes." },
      { property: "og:title", content: "Concrete High-Pressure Cleaning Melbourne" },
      { property: "og:description", content: "Restore concrete surfaces — lift oil, grime and stains with commercial-grade pressure washing." },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(serviceJsonLd({ name: 'Concrete High-Pressure Cleaning', description: 'Commercial-grade high-pressure cleaning for driveways, car parks, footpaths and warehouse floors across Melbourne.', path: '/services/concrete-high-pressure-cleaning' })) },
    ],
  }),
  component: () => <ServicePage content={content} />,
});

const content = {
  title: "Concrete High-Pressure Cleaning",
  tagline: "Pressure Washing Services",
  image: img,
  intro:
    "Restore driveways, car parks, footpaths and warehouse floors to like-new condition. Our commercial-grade pressure washing lifts oil, grease, gum, mould and years of ground-in grime — safely and thoroughly.",
  bullets: [
    "Driveways, paths, patios and pool surrounds",
    "Commercial car parks and warehouse floors",
    "Oil, grease and rubber tyre-mark removal",
    "Mould, moss and algae treatment",
    "Chewing-gum removal from paved areas",
    "Eco-conscious detergents and water recovery where required",
  ],
  process: [
    { step: "Site inspection", desc: "We assess surface type, staining and access before quoting." },
    { step: "Prep & protect", desc: "Nearby landscaping and fixtures are protected before we start." },
    { step: "High-pressure clean", desc: "Commercial 3000+ PSI units with the right nozzle for the job." },
    { step: "Final rinse", desc: "Surfaces are rinsed and inspected — we don't leave streaks or overspray." },
  ],
  faqs: [
    { q: "How long does a driveway clean take?", a: "Most residential driveways are completed within 1–3 hours. Larger commercial car parks are quoted after a site visit." },
    { q: "Will pressure cleaning damage my concrete?", a: "No. Our technicians match pressure and nozzle to the surface so aged, stamped or coloured concrete is cleaned safely." },
    { q: "Can you remove oil stains?", a: "Yes — we pre-treat oil and grease with degreasers before pressure cleaning for the best possible lift." },
    { q: "Do I need to supply water?", a: "For most jobs we use your on-site water. For sites without access we can bring tanked water — just let us know at quoting." },
  ],
};
