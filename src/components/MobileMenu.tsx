import { NavLink } from "./NavLink";
import { Button } from "./ui/button";
import { NavigationType } from "./Header";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  data: {
    open: boolean;
    isScrolled: boolean;
    navigation: NavigationType[];
  };
}

export function MobileMenu({
  data: { open, isScrolled, navigation },
}: MobileMenuProps) {
  return (
    <div
      className={cn(
        "absolute left-0 z-30 w-full p-6 bg-white border-b md:hidden",
        "transition-all ease-in-out duration-300",
        isScrolled ? "top-18" : "top-28",
        open
          ? "visible opacity-100 translate-y-0"
          : "invisible opacity-0 -translate-y-1/2",
      )}
    >
      <ul className="flex flex-col justify-center gap-8 ">
        {navigation.map((item) => (
          <NavLink key={item.name} href={item.href}>
            {item.name}
          </NavLink>
        ))}
        <li>
          <Button variant="outline">Request a quote</Button>
        </li>
      </ul>
    </div>
  );
}
