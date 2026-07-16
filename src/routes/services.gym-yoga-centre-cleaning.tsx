import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/ServicePage";
import { serviceJsonLd } from "@/lib/service-schema";
import img from "@/assets/team-cleaning.jpg";

export const Route = createFileRoute("/services/gym-yoga-centre-cleaning")({
  head: () => ({
    meta: [
      { title: "Gym & Yoga Centre Cleaning Melbourne | Crystal Facilities Group" },
      { name: "description", content: "Hygienic, sweat-free cleaning for gyms, studios and yoga centres in Melbourne. Sanitised equipment and fresh change rooms after every service." },
      { property: "og:title", content: "Gym & Yoga Centre Cleaning Melbourne" },
      { property: "og:description", content: "Sanitised equipment, fresh change rooms and a hygienic training environment." },
      { property: "og:image", content: "/og-gym-yoga.jpg" },
      { property: "og:url", content: "/services/gym-yoga-centre-cleaning" },
    ],
    links: [{ rel: "canonical", href: "/services/gym-yoga-centre-cleaning" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(serviceJsonLd({ name: 'Gym & Yoga Centre Cleaning', description: 'Hygienic, sweat-free cleaning for gyms, studios and yoga centres in Melbourne. Sanitised equipment and fresh change rooms after every service.', path: '/services/gym-yoga-centre-cleaning' })) },
    ],
  }),
  component: () => <ServicePage content={content} />,
});

const content = {
  title: "Gym & Yoga Centre Cleaning",
  tagline: "Fitness Facility Cleaning",
  image: img,
  intro:
    "Hygienic, sweat-free studios and gyms with sanitised equipment and fresh change rooms after every service. We help you protect your members and your brand with consistent, disinfectant-grade cleaning.",
  bullets: [
    "Cardio and strength equipment sanitised daily",
    "Mats, benches and shared props disinfected",
    "Change rooms, showers and lockers deep-cleaned",
    "Reception, retail and studio floors detailed",
    "Odour control and air-freshening programs",
    "Flexible early-morning or late-night scheduling",
  ],
  process: [
    { step: "Site tour", desc: "We map traffic flow, equipment zones and problem areas." },
    { step: "Program design", desc: "Custom sanitation checklist matched to your class timetable." },
    { step: "Service", desc: "Trained cleaners follow the checklist on every visit." },
    { step: "Quality checks", desc: "Regular audits keep hygiene standards consistently high." },
  ],
  faqs: [
    { q: "Do you clean between classes?", a: "Yes — we can build fast turnaround cleans between studio classes into your program." },
    { q: "What products do you use on equipment?", a: "Gym-safe disinfectants that kill bacteria and viruses without damaging vinyl or rubber." },
    { q: "Can you service 24/7 gyms?", a: "Absolutely — we schedule around your quietest windows for minimal disruption." },
    { q: "Do you handle change-room restocking?", a: "Yes, we can restock soap, sanitiser and paper products as part of the service." },
  ],
};
