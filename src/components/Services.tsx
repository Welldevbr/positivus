import { HeadingSection } from "./HeadingSection";

import service1 from "@/assets/services/service-1.svg";
import service2 from "@/assets/services/service-2.svg";
import service3 from "@/assets/services/service-3.svg";
import service4 from "@/assets/services/service-4.svg";
import service5 from "@/assets/services/service-5.svg";
import service6 from "@/assets/services/service-6.svg";
import { ServiceCard } from "./ServiceCard";

type ServiceType = {
  title: string;
  image: string;
  variant: "primary" | "secondary" | "dark";
};

const SERVICES: ServiceType[] = [
  {
    title: "Search engine optimization",
    image: service1,
    variant: "primary",
  },
  {
    title: "Pay-per-click advertising",
    image: service2,
    variant: "secondary",
  },
  {
    title: "Social Media Marketing",
    image: service3,
    variant: "dark",
  },
  {
    title: "Email Marketing",
    image: service4,
    variant: "primary",
  },
  {
    title: "Content Creation",
    image: service5,
    variant: "secondary",
  },
  {
    title: "Analytics and Tracking",
    image: service6,
    variant: "dark",
  },
];

export function Services() {
  return (
    <div id="services" className="space-y-20">
      <HeadingSection
        title="Services"
        description="At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:"
      />
      <ul className="grid lg:grid-cols-2 gap-14">
        {SERVICES.map((service) => (
          <ServiceCard key={service.title} data={{ ...service }} />
        ))}
      </ul>
    </div>
  );
}
