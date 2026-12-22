import Image from "next/image";
import Link from "next/link";

// One logo, original colours everywhere (always on a white background).
export default function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Kalpavruksha Developers home">
      <span className="brand-tile">
        <Image className="bi-orig" src="/logos/kd-icon.png" alt="" width={420} height={477} priority />
      </span>
      <span className="brand-text">
        <span className="brand-name">Kalpavruksha</span>
        <span className="brand-sub">Developers</span>
        <span className="brand-tag">Crafting Spaces, Shaping Future</span>
      </span>
    </Link>
  );
}
