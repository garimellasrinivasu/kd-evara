"use client";
import { useEffect } from "react";

// Next.js does not track plain "#section" links in its history, so after using one and moving to another page,
// the Back button changed the address without bringing the page back. This scrolls to the section and updates
// the address without adding an untracked history entry.
export default function SamePageLinks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
      if (!link || link.target || link.hash.length < 2) return;
      const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView();
      // Keyboard users continue from the section, as with a normal jump link.
      if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
      target.focus({ preventScroll: true });
      window.history.replaceState(window.history.state, "", link.hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
