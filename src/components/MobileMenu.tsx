import { NavLink } from "./NavLink";
import { Button } from "./ui/button";
import { NavigationType } from "./Header";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  data: {
    open: boolean;
    isScrolled: boolean;
    navigation: NavigationType[];
    setOpen(value: boolean): void;
  };
}

export function MobileMenu({
  data: { open, isScrolled, navigation, setOpen },
}: MobileMenuProps) {
  return (
    <div
      className={cn(
        "absolute left-0 z-30 w-full p-6 bg-white border-b lg:hidden",
        "transition-all ease-in-out duration-300",
        isScrolled ? "top-18" : "top-28",
        open
          ? "visible opacity-100 translate-y-0"
          : "invisible opacity-0 -translate-y-1/2",
      )}
    >
      <ul className="flex flex-col justify-center gap-8 ">
        {navigation.map((item) => (
          <button
            key={item.name}
            onClick={() => setOpen(false)}
            className="w-fit"
          >
            <NavLink href={item.href}>{item.name}</NavLink>
          </button>
        ))}
        <li>
          <Button variant="outline">Request a quote</Button>
        </li>
      </ul>
    </div>
  );
}
