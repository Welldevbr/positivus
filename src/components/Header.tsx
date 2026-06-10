"use client";

import Image from "next/image";
import Icon from "@/assets/Icon.svg";
import Link from "next/link";
import { Button } from "./ui/button";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "About us", href: "/about" },
  { name: "Services", href: "/" },
  { name: "Use Cases", href: "/about" },
  { name: "Pricing", href: "/contact" },
  { name: "Blog", href: "/blog" },
];

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link href={href}>{children}</Link>
    </li>
  );
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full pb-3 px-3 bg-background",
        "transition-all duration-200 ease-in-out",
        isScrolled ? "pt-3 border-b border-border" : "pt-14",
      )}
    >
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="text-4xl font-medium flex items-center gap-3">
          <Image src={Icon} alt="Positivus Icon" width={36} height={36} />
          Positivus
        </Link>

        <nav>
          <ul className="flex gap-8 items-center">
            {navigation.map((item) => (
              <NavLink key={item.name} href={item.href}>
                {item.name}
              </NavLink>
            ))}
            <li>
              <Button variant="outline">Request a quote</Button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
