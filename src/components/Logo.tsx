import Image from "next/image";
import Icon from "@/assets/Icon.svg";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ variant = "light" }: { variant?: "dark" | "light" }) {
  return (
    <Link
      href="/"
      className={cn(
        "font-medium flex items-center gap-3",
        variant === "dark"
          ? "text-white text-2xl"
          : "text-foreground text-2xl lg:text-4xl",
      )}
    >
      <Image
        src={Icon}
        alt="Positivus Icon"
        className={variant === "dark" ? "invert w-6 h-6" : "w-9 h-9"}
      />
      Positivus
    </Link>
  );
}
