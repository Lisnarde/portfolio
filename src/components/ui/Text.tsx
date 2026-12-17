import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Petit libellé de section dans le contenu : Poppins Medium, `accent-ink`,
 * majuscule initiale (« Compétences mobilisées · 2 », « Ça a marché »).
 * `rule` : souligné d'un trait fin. Rendu en `h3` (titre de sous-partie) par défaut.
 */
export function SectionLabel({
  children,
  rule = false,
  as: Tag = "h3",
}: {
  children: ReactNode;
  rule?: boolean;
  as?: "h3" | "h4";
}) {
  return (
    <Tag
      className={cn("m-0 font-sans text-base font-medium text-accent-ink", rule && "border-b border-border pb-sm")}
    >
      {children}
    </Tag>
  );
}

/** Un libellé de section suivi de son texte. */
export function LabeledSection({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2xs">
      <SectionLabel>{title}</SectionLabel>
      <div className="flex flex-col gap-xs">{children}</div>
    </div>
  );
}

/** Ligne de contexte en mono orange : « projet · IUT · nov. 2026 ». */
export function Eyebrow({ items }: { items: string[] }) {
  return <p className="m-0 font-mono text-caption text-accent-ink">{items.join(" · ")}</p>;
}

/** `xl` : h1 des pages (42, 26 sur mobile). `lg` : noms dans les en-têtes, titres de section (26). */
type HeadingSize = "lg" | "xl";

const headingSizes: Record<HeadingSize, string> = {
  lg: "text-lg",
  xl: "text-lg md:text-xl tracking-tight",
};

interface HeadingProps {
  /** `h1` une seule fois par page ; `p` pour un titre visuel sans niveau. */
  as?: "h1" | "h3" | "p";
  size?: HeadingSize;
  children: ReactNode;
}

export function Heading({ as: Tag = "h1", size = "xl", children }: HeadingProps) {
  return <Tag className={cn("m-0 font-semibold", headingSizes[size])}>{children}</Tag>;
}

/** Chapeau sous un titre, en couleur secondaire. */
export function Lead({ children }: { children: ReactNode }) {
  return <p className="m-0 max-w-readable text-base text-muted">{children}</p>;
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
        "border px-xs font-mono text-micro",
        tone === "frame" ? "border-search-border" : "border-border",
      )}
    >
      {children}
    </kbd>
  );
}
