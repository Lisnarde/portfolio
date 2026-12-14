import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Intertitre façon Markdown : « ## lien avec collaborer ». */
export function MdHeading({ children, as: Tag = "h3" }: { children: ReactNode; as?: "h3" | "h4" }) {
  return (
    <Tag className="m-0 font-mono text-ui font-bold text-accent-ink">
      <span aria-hidden="true">## </span>
      {children}
    </Tag>
  );
}

/** Un intertitre Markdown suivi de son texte. */
export function MdSection({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <MdHeading>{title}</MdHeading>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}

/** Ligne de contexte en mono orange : « projet · IUT · nov. 2026 ». */
export function Eyebrow({ items }: { items: string[] }) {
  return <p className="m-0 font-mono text-caption text-accent-ink">{items.join(" · ")}</p>;
}

type HeadingSize = "title" | "display" | "display-lg";

const headingSizes: Record<HeadingSize, string> = {
  title: "text-title",
  display: "text-title md:text-display tracking-tight",
  "display-lg": "text-title md:text-display-lg tracking-tight",
};

interface HeadingProps {
  /** `h1` une seule fois par page ; `p` pour un titre visuel sans niveau. */
  as?: "h1" | "h3" | "p";
  size?: HeadingSize;
  children: ReactNode;
}

export function Heading({ as: Tag = "h1", size = "display", children }: HeadingProps) {
  return <Tag className={cn("m-0 font-bold", headingSizes[size])}>{children}</Tag>;
}

type LeadSize = "md" | "lg";

/** Chapeau sous un titre, en couleur secondaire. */
export function Lead({ size = "md", children }: { size?: LeadSize; children: ReactNode }) {
  return (
    <p className={cn("m-0 max-w-readable text-muted", size === "lg" ? "text-lead-lg" : "text-lead")}>{children}</p>
  );
}

/** Texte secondaire courant. */
export function Muted({ children }: { children: ReactNode }) {
  return <p className="m-0 text-muted">{children}</p>;
}

/** Raccourci clavier. */
export function Kbd({ children, tone = "frame" }: { children: string; tone?: "frame" | "surface" }) {
  return (
    <kbd
      className={cn(
        "border px-1.5 font-mono text-micro",
        tone === "frame" ? "border-search-border" : "border-border",
      )}
    >
      {children}
    </kbd>
  );
}
