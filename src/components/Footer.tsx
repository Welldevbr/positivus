import { Logo } from "./Logo";
import { NavigationType } from "./Header";
import { NavLink } from "./NavLink";
import { FaFacebook, FaTwitter } from "react-icons/fa";
import { RiLinkedinFill } from "react-icons/ri";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

const navigation: NavigationType[] = [
  { name: "About us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Use Cases", href: "#use-cases" },
  { name: "Pricing", href: "#contact" },
  { name: "Blog", href: "#blog" },
];

const contacts = [
  { label: "Email:", content: "info@positivus.com" },
  { label: "Phone:", content: "555-567-8901" },
  {
    label: "Address:",
    content: "1234 Main St Moonstone City, Stardust State 12345",
  },
];

function FooterHeader() {
  return (
    <header className="flex-1 flex flex-col gap-8 justify-between mb-2.5 lg:flex-row lg:items-center">
      <Logo variant="dark" />

      <ul className="flex flex-col gap-4 lg:gap-8 lg:flex-row lg:items-center">
        {navigation.map((item) => (
          <NavLink key={item.name} href={item.href} variant="dark">
            {item.name}
          </NavLink>
        ))}
      </ul>

      <div className="flex items-center gap-5">
        <FaFacebook className="text-white w-8 h-8" />
        <div className="rounded-full bg-white flex items-center justify-center w-8 h-8">
          <RiLinkedinFill className="text-xl" />
        </div>
        <div className="rounded-full bg-white flex items-center justify-center w-8 h-8">
          <FaTwitter className="text-xl" />
        </div>
      </div>
    </header>
  );
}

function FooterContent() {
  return (
    <main className="flex flex-col gap-8 justify-between lg:flex-row lg:items-center">
      <div className="flex-1 space-y-7">
        <h4 className="text-lg w-fit leading-tight font-medium bg-primary px-2 rounded-sm">
          Contact us:
        </h4>
        <ul className="space-y-5">
          {contacts.map((contact) => (
            <li key={contact.label} className="text-white max-w-2xs">
              <p>
                <span>{contact.label}</span> {contact.content}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <form
        action=""
        className="flex flex-col h-fit rounded-2xl gap-5 lg:flex-1 lg:bg-[#292A32] lg:flex-row lg:items-center lg:p-14"
      >
        <Input placeholder="Email" className="flex-1" />
        <Button type="submit" size="lg" className="flex-1">
          Subscribe to news
        </Button>
      </form>
    </main>
  );
}

export function Footer() {
  return (
    <footer className="flex flex-col gap-12.5 px-10 py-12 bg-foreground w-full rounded-t-[40px] lg:p-15">
      <FooterHeader />
      <FooterContent />
      <div className="border-t border-white pt-12.5 flex gap-10">
        <p className="text-white">{`© ${new Date().getFullYear()} Positivus. All Rights Reserved.`}</p>
        <NavLink href="#" variant="dark">
          Privacy Policy
        </NavLink>
      </div>
    </footer>
  );
}
