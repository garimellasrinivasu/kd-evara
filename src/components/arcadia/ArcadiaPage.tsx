"use client";
import { useEffect, useRef } from "react";
import { arcadiaHtml } from "./content";
import { startArcadia } from "./interactions";

type Chat = { destroy: () => void };
type ChatWindow = Window & { SiteChat?: { mount: (config: unknown) => Chat }; SiteChatConfig?: unknown };

const markup = { __html: arcadiaHtml };

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => { s.remove(); reject(new Error(`Could not load ${src}`)); };
    document.head.append(s);
  });
}

let chatReady: Promise<void> | undefined;
function loadChat() {
  chatReady ??= loadScript("/arcadia-premium/chatbot-config.js")
    .then(() => loadScript("/arcadia-premium/chatbot.js"))
    .catch((e) => { chatReady = undefined; throw e; });
  return chatReady;
}

export default function ArcadiaPage({ whatsapp, className }: { whatsapp: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = ref.current;
    if (!page) return;
    const header = document.querySelector<HTMLElement>("header.nav");
    const measure = new ResizeObserver(() => page.style.setProperty("--site-header", `${header?.offsetHeight ?? 0}px`));
    if (header) measure.observe(header);
    const stop = startArcadia(page, whatsapp);
    let chat: Chat | undefined;
    let left = false;
    loadChat().then(() => {
      const w = window as ChatWindow;
      if (!left) chat = w.SiteChat?.mount(w.SiteChatConfig);
    }).catch(() => { /* the page works without the chat guide */ });
    return () => { left = true; measure.disconnect(); chat?.destroy(); stop(); };
  }, [whatsapp]);

  return <div ref={ref} id="arcadia-top" className={`arcadia-premium-page ${className ?? ""}`} dangerouslySetInnerHTML={markup} />;
}
