import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/ServicePage";
import { serviceJsonLd } from "@/lib/service-schema";
import img from "@/assets/team-cleaning.jpg";

export const Route = createFileRoute("/services/schools-childcare-cleaning")({
  head: () => ({
    meta: [
      { title: "Schools & Childcare Cleaning Melbourne | Crystal Facilities Group" },
      { name: "description", content: "Safe, child-friendly cleaning for schools, kindergartens and childcare centres across Melbourne. Non-toxic products and thorough disinfection." },
      { property: "og:title", content: "Schools & Childcare Cleaning Melbourne" },
      { property: "og:description", content: "Child-safe products and thorough disinfection for classrooms and play areas." },
      { property: "og:image", content: "/og-schools.jpg" },
      { property: "og:url", content: "/services/schools-childcare-cleaning" },
    ],
    links: [{ rel: "canonical", href: "/services/schools-childcare-cleaning" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(serviceJsonLd({ name: 'Schools & Childcare Cleaning', description: 'Safe, child-friendly cleaning for schools, kindergartens and childcare centres across Melbourne. Non-toxic products and thorough disinfection.', path: '/services/schools-childcare-cleaning' })) },
    ],
  }),
  component: () => <ServicePage content={content} />,
});

const content = {
  title: "Schools & Childcare Cleaning",
  tagline: "Education Cleaning",
  image: img,
  intro:
    "Safe, child-friendly products and thorough disinfection for classrooms, play areas and shared surfaces. We help schools and childcare centres protect little ones while meeting compliance obligations.",
  bullets: [
    "Classrooms, desks and shared surfaces sanitised",
    "Toys, mats and play equipment disinfected",
    "Bathrooms cleaned to child-friendly hygiene standards",
    "Kitchens and eating areas food-safe cleaned",
    "Non-toxic, low-fragrance products used throughout",
    "Working with Children-checked, trained cleaners",
  ],
  process: [
    { step: "Site review", desc: "We assess every room, play zone and outdoor area." },
    { step: "Safe program", desc: "A checklist built around non-toxic products and child safety." },
    { step: "Service", desc: "After-hours cleaning by trained, checked staff." },
    { step: "Quality audits", desc: "Regular reviews to keep standards consistently high." },
  ],
  faqs: [
    { q: "Are your products safe for children?", a: "Yes — we use non-toxic, low-fragrance, eco-certified products in child-facing areas." },
    { q: "Do your cleaners have Working with Children Checks?", a: "All cleaners on childcare and school accounts hold current WWCC credentials." },
    { q: "Can you clean during term breaks?", a: "Yes — deep cleans during school holidays are a specialty of ours." },
    { q: "Do you disinfect during outbreaks?", a: "Yes, on-demand disinfection cleans are available for outbreak response." },
  ],
};
