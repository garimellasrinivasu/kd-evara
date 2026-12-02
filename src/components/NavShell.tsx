"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function NavShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.querySelectorAll("details.menu[open]").forEach((d) => d.removeAttribute("open"));
  }, [path]);
  const overlay = path === "/" && !scrolled;
  const home = path === "/";
  return <header className={`nav${home ? " nav-home" : ""}${overlay ? " nav-clear" : ""}`}>{children}</header>;
}
