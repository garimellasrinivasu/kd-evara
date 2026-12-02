import Link from "next/link";
import Brand from "./Brand";
import NavLinks from "./NavLinks";
import NavShell from "./NavShell";

export default function Header() {
  return (
    <NavShell>
      <div className="wrap navbar">
        <Brand />
        <nav className="links" aria-label="Main">
          <NavLinks />
          <Link className="btn btn-gold btn-sm" href="/contact">Book a Site Visit</Link>
        </nav>
        <details className="menu">
          <summary aria-label="Menu">☰</summary>
          <div className="menu-panel">
            <NavLinks mobile />
            <Link href="/contact">Book a Site Visit</Link>
          </div>
        </details>
      </div>
    </NavShell>
  );
}
