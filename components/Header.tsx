import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="top">
      <Link className="brand" href="/" aria-label="Victor Adepoju, home">
        <span className="brand-mark">VA</span>
        <span className="brand-name">Victor Adepoju</span>
      </Link>
      <nav aria-label="Primary">
        <Link href="/#work">Work</Link>
        <Link href="/#experience">Experience</Link>
        <Link href="/writing/">Writing</Link>
        <Link href="/#contact">Contact</Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}
