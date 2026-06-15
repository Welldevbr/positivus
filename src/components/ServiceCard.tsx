import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import Image from "next/image";
import { ArrowUp } from "lucide-react";

interface ServiceCardProps {
  data: {
    title: string;
    variant?: "primary" | "secondary" | "dark";
    image: string;
  };
  btnTitle?: string;
}

export function ServiceCard({
  data: { title, variant, image },
  btnTitle = "Learn more",
}: ServiceCardProps) {
  return (
    <Card
      className={cn(
        "flex flex-row items-center justify-between w-full p-10 rounded-[40px] border border-b-8 border-foreground",
        variant === "secondary"
          ? "bg-primary"
          : variant === "dark"
            ? "bg-foreground"
            : "",
      )}
    >
      <div className="space-y-28">
        <h3 className="text-3xl font-medium leading-tight max-w-60">
          <span
            className={cn(
              "px-2 rounded-md box-decoration-clone",
              variant === "primary" ? "bg-primary" : "bg-accent",
            )}
          >
            {title}
          </span>
        </h3>
        <Button
          variant="ghost"
          className={`${variant === "dark" && "text-white hover:text-white"} p-0 pr-4 h-fit hover:bg-primary/20`}
        >
          <div
            className={`${variant === "dark" ? "bg-white text-gray-950" : "bg-gray-950 text-white"} p-1 rounded-full`}
          >
            <ArrowUp className="w-10 h-10 rotate-45" />
          </div>
          {btnTitle}
        </Button>
      </div>
      <Image src={image} alt={`image from ${title}`} />
    </Card>
  );
}
