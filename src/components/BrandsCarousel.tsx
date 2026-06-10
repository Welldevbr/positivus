import Image from "next/image";

import Amazon from "@/assets/brands/company-logo.svg";
import Dribbble from "@/assets/brands/company-logo-1.svg";
import Hubspot from "@/assets/brands/company-logo-2.svg";
import Notion from "@/assets/brands/company-logo-3.svg";
import Netflix from "@/assets/brands/company-logo-4.svg";
import Zoom from "@/assets/brands/company-logo-5.svg";
import { Fragment } from "react/jsx-runtime";

const BRANDS = [
  { name: "amazon", image: Amazon },
  { name: "dribbble", image: Dribbble },
  { name: "hubspot", image: Hubspot },
  { name: "notion", image: Notion },
  { name: "netflix", image: Netflix },
  { name: "zoom", image: Zoom },
];

export function BrandsCarousel() {
  const brandLoop = [...BRANDS, ...BRANDS, ...BRANDS];

  return (
    <div className="w-full relative overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-0 z-10 h-full w-28 bg-linear-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute top-0 right-0 z-10 h-full w-28 bg-linear-to-l from-background to-transparent" />

      <ul className="flex items-center gap-12 animate-scroll-left hover:animate-none! transition duration-300 ease-in-out">
        {brandLoop.map((brand, index) => (
          <li
            key={index}
            className="shrink-0 grayscale opacity-50 transition duration-300 ease-in-out hover:opacity-100 hover:grayscale-0"
          >
            <Image src={brand.image} alt="brand" />
          </li>
        ))}
      </ul>
    </div>
  );
}
