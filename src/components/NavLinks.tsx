"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/data/site";

export default function NavLinks({ mobile = false }: { mobile?: boolean }) {
  const path = usePathname();
  return (
    <>
      {nav.map((n) => {
        const active = n.href === "/" ? path === "/" : path === n.href || path.startsWith(n.href + "/");
        const cls = active ? "active" : "";
        if (n.children && mobile) {
          return (
            <div key={n.href} className="m-group">
              <Link href={n.href} className={cls}>{n.label}</Link>
              {n.children.map((c) => (
                <Link key={c.href} href={c.href} className="m-sub">{c.label}</Link>
              ))}
            </div>
          );
        }
        if (n.children) {
          return (
            <Dropdown key={n.href} n={n} cls={cls} />
          );
        }
        return <Link key={n.href} href={n.href} className={cls}>{n.label}</Link>;
      })}
    </>
  );
}

function Dropdown({ n, cls }: { n: { label: string; href: string; children?: { label: string; href: string }[] }; cls: string }) {
  const [shut, setShut] = useState(false);
  const close = () => {
    setShut(true);
    (document.activeElement as HTMLElement | null)?.blur();
  };
  return (
    <div className={`dd${shut ? " shut" : ""}`} onMouseLeave={() => setShut(false)}>
      <Link href={n.href} className={cls} onClick={close}>{n.label} <span aria-hidden="true">▾</span></Link>
      <div className="dd-panel">
        {n.children!.map((c) => (
          <Link key={c.href} href={c.href} onClick={close}>{c.label}</Link>
        ))}
      </div>
    </div>
  );
}
