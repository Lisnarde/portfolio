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

type HeadingSize = "title" | "display" | "display-lg" | "hero";

const headingSizes: Record<HeadingSize, string> = {
  title: "text-title",
  display: "text-title md:text-display tracking-tight",
  "display-lg": "text-title md:text-display-lg tracking-tight",
  hero: "text-display md:text-hero tracking-tight",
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

type LeadSize = "md" | "lg" | "intro";

const leadSizes: Record<LeadSize, string> = {
  md: "text-lead",
  lg: "text-lead-lg",
  intro: "text-lead-lg md:text-intro",
};

/** Chapeau sous un titre, en couleur secondaire. */
export function Lead({ size = "md", children }: { size?: LeadSize; children: ReactNode }) {
  return (
    <p className={cn("m-0 max-w-readable text-muted", leadSizes[size])}>{children}</p>
  );
}

/**
 * Petit libellé mono au-dessus d'une liste : « compétences mobilisées · 2 ».
 * `rule` : souligné d'un trait fin. Rendu en `h3` (titre de sous-partie).
 */
export function SectionLabel({ children, rule = false }: { children: ReactNode; rule?: boolean }) {
  return (
    <h3 className={cn("m-0 font-mono text-caption font-normal text-muted", rule && "border-b border-border pb-2")}>
      {children}
    </h3>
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
