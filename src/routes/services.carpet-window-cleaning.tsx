import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/ServicePage";
import { serviceJsonLd } from "@/lib/service-schema";
import img from "@/assets/gallery-carpet.jpg";

export const Route = createFileRoute("/services/carpet-window-cleaning")({
  head: () => ({
    meta: [
      { title: "Carpet & Window Cleaning Melbourne | Crystal Facilities Group" },
      { name: "description", content: "Deep carpet extraction and streak-free window cleaning across Melbourne — inside and out — for commercial and residential clients." },
      { property: "og:title", content: "Carpet & Window Cleaning Melbourne" },
      { property: "og:description", content: "Deep carpet extraction and streak-free windows — inside and out." },
      { property: "og:image", content: "/og-carpet-window.jpg" },
      { property: "og:url", content: "/services/carpet-window-cleaning" },
    ],
    links: [{ rel: "canonical", href: "/services/carpet-window-cleaning" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(serviceJsonLd({ name: 'Carpet & Window Cleaning', description: 'Deep carpet extraction and streak-free window cleaning across Melbourne — inside and out — for commercial and residential clients.', path: '/services/carpet-window-cleaning' })) },
    ],
  }),
  component: () => <ServicePage content={content} />,
});

const content = {
  title: "Carpet & Window Cleaning",
  tagline: "Detail Cleaning",
  image: img,
  intro:
    "Deep carpet extraction and streak-free windows — inside and out — for a genuinely finished result. Whether it's an office fitout, end-of-lease or seasonal refresh, we bring the equipment and know-how.",
  bullets: [
    "Hot-water extraction for carpets and rugs",
    "Stain, odour and spot treatment",
    "Internal and external window cleaning",
    "Frames, tracks and sills detailed",
    "Reach-and-wash poles for high glazing",
    "Fast-drying, low-moisture options available",
  ],
  process: [
    { step: "Inspection", desc: "We assess fibre type, staining and glazing access." },
    { step: "Pre-treatment", desc: "Stains and traffic lanes are pre-sprayed and agitated." },
    { step: "Extraction / wash", desc: "Commercial extractors and pure-water window systems." },
    { step: "Final check", desc: "We walk the space with you to confirm the finish." },
  ],
  faqs: [
    { q: "How long does carpet take to dry?", a: "Most commercial carpets are touch-dry within 2–4 hours using our low-moisture systems." },
    { q: "Can you remove old stains?", a: "Many old stains lift with specialist treatment — we'll advise honestly what's achievable." },
    { q: "Do you clean high external windows?", a: "Yes, with reach-and-wash poles and trained operators; abseiling partners for very high glazing." },
    { q: "Can this be part of a recurring program?", a: "Absolutely — quarterly or biannual carpet and window cycles keep your space presentable year-round." },
  ],
};
