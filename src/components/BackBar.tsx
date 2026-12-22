"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

// Where Back goes when the visitor opened the page directly. Pages without an entry show no Back button.
function fallbackFor(path: string): string | null {
  if (path === "/contact") return "/";
  if (/^\/project\/[^/]+$/.test(path)) return "/project";
  return null;
}

export default function BackBar() {
  const path = usePathname().replace(/(.)\/$/, "$1");
  const router = useRouter();
  const trail = useRef<string[]>([]); // pages seen on this site, so Back never leaves it

  useEffect(() => {
    const t = trail.current;
    if (t[t.length - 1] === path) return;
    if (t[t.length - 2] === path) t.pop(); else t.push(path);
  }, [path]);

  const fallback = fallbackFor(path);
  if (!fallback) return null;
  return (
    <div className="back-bar">
      <div className="wrap">
        <Link
          href={fallback}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || trail.current.length < 2) return;
            e.preventDefault();
            router.back();
          }}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
          Back
        </Link>
      </div>
    </div>
  );
}
