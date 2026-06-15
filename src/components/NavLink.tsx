import Link from "next/link";

export function NavLink({
  href,
  children,
  variant = "light",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "light" | "dark";
}) {
  return (
    <li
      className={`${variant === "dark" ? "text-white" : "text-foreground"} hover:underline list-none`}
    >
      <Link href={href}>{children}</Link>
    </li>
  );
}
