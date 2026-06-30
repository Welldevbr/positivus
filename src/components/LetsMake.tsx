import Image from "next/image";

import { Button } from "./ui/button";
import Illustration from "@/assets/images/Illustration-two.svg";

export function LetsMake() {
  return (
    <section className="relative bg-gray-100 p-10 lg:p-15 rounded-3xl w-full my-10">
      <div className="flex flex-col gap-6.5 max-w-125">
        <h3>Let’s make things happen</h3>
        <p>
          Contact us today to learn more about how our digital marketing
          services can help your business grow and succeed online.
        </p>
        <Button variant="dark">Get your free proposal</Button>
      </div>
      <Image
        src={Illustration}
        alt="illustration"
        className="hidden absolute right-15 -top-10 lg:flex"
      />
    </section>
  );
}
