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
    <header className="flex-1 flex items-center justify-between mb-2.5">
      <Logo variant="dark" />

      <ul className="hidden md:flex gap-8 items-center">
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
    <main className="flex items-center justify-between">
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
        className="flex-1 p-14 rounded-2xl flex items-center gap-5 bg-[#292A32]"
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
    <footer className="container flex flex-col gap-12.5 bg-foreground w-full rounded-t-[40px] p-15">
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
