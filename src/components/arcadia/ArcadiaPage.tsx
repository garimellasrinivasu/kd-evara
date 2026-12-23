"use client";
import { useEffect, useMemo, useRef } from "react";
import { startArcadia } from "./interactions";

type Chat = { destroy: () => void };
type ChatWindow = Window & { SiteChat?: { mount: (config: unknown) => Chat }; SiteChatConfig?: unknown };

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

export default function ArcadiaPage({ name, html, whatsapp, className, chat: withChat = false }: { name: string; html: string; whatsapp: string; className?: string; chat?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const markup = useMemo(() => ({ __html: html }), [html]);

  useEffect(() => {
    const page = ref.current;
    if (!page) return;
    const header = document.querySelector<HTMLElement>("header.nav");
    const measure = new ResizeObserver(() => page.style.setProperty("--site-header", `${header?.offsetHeight ?? 0}px`));
    if (header) measure.observe(header);
    const stop = startArcadia(page, whatsapp, name);
    let chat: Chat | undefined;
    let left = false;
    if (withChat) loadChat().then(() => {
      const w = window as ChatWindow;
      if (!left) chat = w.SiteChat?.mount(w.SiteChatConfig);
    }).catch(() => { /* the page works without the chat guide */ });
    return () => { left = true; measure.disconnect(); chat?.destroy(); stop(); };
  }, [whatsapp, name, withChat]);

  return <div ref={ref} id="arcadia-top" className={`arcadia-premium-page ${className ?? ""}`} dangerouslySetInnerHTML={markup} />;
}
