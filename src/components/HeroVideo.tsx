"use client";
import { useState } from "react";

export default function HeroVideo({ sources, poster }: { sources: string[]; poster?: string }) {
  const [i, setI] = useState(0);
  const [failed, setFailed] = useState(0);
  if (!sources.length || failed >= sources.length) return null;
  const next = () => setI((n) => (n + 1) % sources.length);
  return (
    <video
      key={i}
      className="hero-video"
      src={sources[i]}
      poster={poster}
      autoPlay
      muted
      playsInline
      loop={sources.length === 1}
      preload="auto"
      onEnded={next}
      onError={() => { setFailed((f) => f + 1); next(); }}
      aria-hidden="true"
    />
  );
}
