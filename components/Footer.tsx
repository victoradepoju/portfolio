import Link from "next/link";
import LagosTime from "./LagosTime";
import Year from "./Year";
import { site } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="foot">
      <span>© <Year initial={new Date().getFullYear()} /> {site.name}</span>
      <span className="mono">
        Lagos, Nigeria · <LagosTime />
      </span>
      <span>
        <Link href="/writing/">Writing</Link> ·{" "}
        <a href={site.linkedin} target="_blank" rel="me noopener noreferrer">
          LinkedIn
        </a>
        {site.github && (
          <>
            {" "}·{" "}
            <a href={site.github} target="_blank" rel="me noopener noreferrer">
              GitHub
            </a>
          </>
        )}{" "}
        ·{" "}
        <a href={site.medium} target="_blank" rel="me noopener noreferrer">
          Medium
        </a>
      </span>
    </footer>
  );
}
