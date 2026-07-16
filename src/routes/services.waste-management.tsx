import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/ServicePage";
import { serviceJsonLd } from "@/lib/service-schema";
import img from "@/assets/service-waste.jpg";

export const Route = createFileRoute("/services/waste-management")({
  head: () => ({
    meta: [
      { title: "Commercial Waste Management Melbourne | Crystal Facilities Group" },
      { name: "description", content: "Reliable waste collection, bin sanitation and recycling programs for Melbourne businesses. Tailored to your volume and compliance needs." },
      { property: "og:title", content: "Commercial Waste Management Melbourne" },
      { property: "og:description", content: "Reliable waste collection, bin sanitation and recycling programs tailored to your site." },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(serviceJsonLd({ name: 'Commercial Waste Management', description: 'Reliable waste collection, bin sanitation and recycling programs for Melbourne businesses. Tailored to your volume and compliance needs.', path: '/services/waste-management' })) },
    ],
  }),
  component: () => <ServicePage content={content} />,
});

const content = {
  title: "Waste Management",
  tagline: "Waste & Recycling",
  image: img,
  intro:
    "Predictable, compliant and clean. We manage general waste, recycling and organics collections for Melbourne businesses — including bin sanitation, on-site sorting support and reporting for your ESG obligations.",
  bullets: [
    "General waste, co-mingled recycling and organics",
    "Cardboard, paper and confidential document streams",
    "Bin wash and sanitation service",
    "Waste audits and diversion reporting",
    "Public-area bin management for retail and venues",
    "Scheduled or on-demand collections",
  ],
  process: [
    { step: "Waste audit", desc: "We measure your current volumes and stream mix on-site." },
    { step: "Program build", desc: "We right-size bins and frequencies to cut cost and contamination." },
    { step: "Service delivery", desc: "Reliable collections plus bin sanitation on a set cadence." },
    { step: "Reporting", desc: "Diversion and volume reports to support your ESG reporting." },
  ],
  faqs: [
    { q: "Do you provide the bins?", a: "Yes — we supply bins in the sizes and quantities your site needs, including lockable options." },
    { q: "Can you handle confidential document destruction?", a: "Yes, secure document destruction with certificates of destruction is available as an add-on stream." },
    { q: "How does bin sanitation work?", a: "Bins are washed and sanitised on a scheduled rotation using enclosed truck-mounted wash systems — no runoff into stormwater." },
    { q: "Can you help us divert more waste from landfill?", a: "That's the goal. Our audit shows what's currently going to landfill that could be recycled, and we build a plan to lift diversion." },
  ],
};
