"use client";

import { Button } from "./ui/button";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { MenuIcon, X } from "lucide-react";
import { NavLink } from "./NavLink";
import { MobileMenu } from "./MobileMenu";
import { Logo } from "./Logo";

export type NavigationType = {
  name: string;
  href: string;
};

const navigation: NavigationType[] = [
  { name: "About us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Use Cases", href: "#use-cases" },
  { name: "Pricing", href: "#contact" },
  { name: "Blog", href: "#blog" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 top-0 z-50 w-full bg-background",
        "transition-all duration-200 ease-in-out",
        isScrolled ? "border-b border-border" : "",
      )}
    >
      <div
        className={cn(
          "container relative z-50 bg-background pb-3 mx-auto flex items-center justify-between",
          "transition-all duration-200 ease-in-out",
          isScrolled ? "pt-4" : "pt-14",
        )}
      >
        <Logo />

        <nav>
          <ul className="hidden lg:flex gap-8 items-center">
            {navigation.map((item) => (
              <NavLink key={item.name} href={item.href}>
                {item.name}
              </NavLink>
            ))}
            <li>
              <Button variant="outline">Request a quote</Button>
            </li>
          </ul>

          <Button
            size="icon"
            variant="outline"
            onClick={() => setOpen(!open)}
            className="lg:hidden"
          >
            {open ? <X /> : <MenuIcon />}
          </Button>
        </nav>
      </div>
      <MobileMenu data={{ open, isScrolled, navigation, setOpen }} />
    </header>
  );
}
