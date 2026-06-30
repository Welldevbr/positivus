import Image from "next/image";
import { Button } from "./ui/button";

import Illustration from "@/assets/images/Illustration.svg";

export function Hero() {
  return (
    <div className="w-full flex flex-col gap-6 items-center justify-between mt-24 lg:flex-row md:items-start">
      <div className="space-y-9 max-w-lg order-2 lg:order-1">
        <h2 className="text-6xl font-medium leading-snug">
          Navigating the digital landscape for success
        </h2>
        <p className="text-xl">
          Our digital marketing agency helps businesses grow and succeed online
          through a range of services including SEO, PPC, social media
          marketing, and content creation.
        </p>
        <Button variant="dark" className="px-9 w-full md:w-fit">
          Book a consultation
        </Button>
      </div>
      <Image
        src={Illustration}
        alt="Hero Image"
        className="flex-1 order-1 w-150 h-128.5 md:mx-auto lg:mx-none lg:order-2"
      />
    </div>
  );
}
