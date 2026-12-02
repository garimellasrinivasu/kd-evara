const paths: Record<string, string> = {
  road: "M9 3 6 21M15 3l3 18M12 5v3M12 11v3M12 17v3",
  park: "M12 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 13v8M9 21h6",
  wall: "M4 20h16M5 20V10l7-5 7 5v10M9 20v-6h6v6",
  light: "M8 21h8M12 21V9M12 9a4 4 0 0 1 4-4h2",
  bolt: "M13 3 5 14h6l-1 7 8-11h-6z",
  water: "M12 3s6 6 6 11a6 6 0 0 1-12 0c0-5 6-11 6-11z",
  drain: "M3 8h18M3 12h18M3 16h18",
  tree: "M9 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM16 8a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM9 10v10M16 13v7",
  doc: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5",
  shield: "M12 3 5 6v6c0 5 3 8 7 9 4-1 7-4 7-9V6z",
  pin: "M12 21s6-6 6-11a6 6 0 0 0-12 0c0 5 6 11 6 11zM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  factory: "M3 21V10l6 4V10l6 4V6h3v15zM3 21h18",
  rail: "M7 3h10v12H7zM7 9h10M9 18l-2 3M15 18l2 3",
  chart: "M4 20V10M10 20V4M16 20v-8M22 20H2",
  ev: "M5 16l2-6h10l2 6M3 16h18v3H3zM7 19v2M17 19v2M12 3l-2 4h4l-2 4",
  hall: "M3 20h18M5 20V8l7-4 7 4v12M9 20v-6h6v6M9 10h6",
  game: "M4 8h16v8H4zM8 10v4M6 12h4M15 11h.01M17 13h.01",
  amph: "M3 20h18M4 20c0-6 3-10 8-10s8 4 8 10M8 20c0-3 1.5-5 4-5s4 2 4 5",
  ball: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18",
  cycle: "M6 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15l4-7h5l3 7M10 8H8",
  gym: "M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12",
  plane: "M3 12 21 4l-6 16-3-7z",
};

export default function Icon({ name, size = 22 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name] ?? paths.doc} />
    </svg>
  );
}
