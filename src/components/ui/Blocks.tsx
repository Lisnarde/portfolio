import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SectionLabel } from "./Text";

/** Bloc à contour fin (retour d'expérience : Ça a marché / Ça a coincé / J'en garde). */
export function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-xs border border-border bg-surface p-md">
      <SectionLabel>{title}</SectionLabel>
      <p className="m-0">{children}</p>
    </div>
  );
}

/** Grille de blocs : empilés sur mobile, en colonnes au-delà. */
export function NoteGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 gap-sm p-md md:grid-cols-3">{children}</div>;
}

export interface ChecklistItem {
  label: string;
  done: boolean;
}

/** Liste de cases à cocher en lecture seule (TODO.md). */
export function Checklist({ items }: { items: ChecklistItem[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-sm px-lg py-md">
      {items.map((item) => (
        <li key={item.label} className="flex items-start gap-sm">
          <span
            aria-hidden="true"
            className={cn(
              "mt-2xs flex size-4 shrink-0 items-center justify-center border text-micro leading-none font-semibold",
              item.done ? "border-accent bg-accent text-on-accent" : "border-foreground",
            )}
          >
            {item.done ? "✓" : ""}
          </span>
          <span className={cn(item.done && "text-muted line-through")}>
            <span className="sr-only">{item.done ? "fait : " : "à faire : "}</span>
            {item.label}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Liste à puces simple dans un panneau (construit.md). */
export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="m-0 flex list-disc flex-col gap-2xs py-md pr-lg pl-xl">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export type CaptureRatio = "capture" | "card" | "photo";

const ratios: Record<CaptureRatio, string> = {
  capture: "aspect-capture", // 21/9, page projet
  card: "aspect-card", // 16/9, carte projet
  photo: "aspect-photo", // portrait, accueil
};

interface CaptureProps {
  /** Chemin déjà préfixé par withBasePath. Sans image : un emplacement en attente. */
  src?: string;
  alt: string;
  ratio?: CaptureRatio;
  /** Texte de l'emplacement en attente (par défaut : `alt`). */
  placeholder?: string;
  /** Image importante (au-dessus de la ligne de flottaison) : pas de chargement différé. */
  priority?: boolean;
}

/** Illustration (capture de projet, photo), ou un emplacement en attente. */
export function Capture({ src, alt, ratio = "capture", placeholder, priority = false }: CaptureProps) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={`${alt} (à venir)`}
        className={cn("flex w-full items-center justify-center bg-placeholder font-mono text-ui text-muted", ratios[ratio])}
      >
        <span aria-hidden="true">{placeholder ?? alt}</span>
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- export statique, pas d'optimisation d'image
    <img
      src={src}
      alt={alt}
      className={cn("block w-full object-cover", ratios[ratio])}
      loading={priority ? "eager" : "lazy"}
    />
  );
}

export interface Crumb {
  label: string;
  href?: string;
}

/** Fil d'Ariane en mono : « projets / tristik ». */
export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Fil d'Ariane" className="font-mono text-caption text-muted">
      {items.map((item, i) => (
        <span key={item.label}>
          {i > 0 && " / "}
          {item.href ? (
            <Link href={item.href} className="hover:text-accent-ink">
              {item.label}
            </Link>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

interface PagerLink {
  href: string;
  label: string;
}

/** Navigation projet précédent / suivant, en tuiles. */
export function Pager({ prev, next }: { prev?: PagerLink; next?: PagerLink }) {
  return (
    <nav aria-label="Autres projets" className="flex gap-tile">
      {prev && <PagerItem link={prev} hint="← projet précédent" align="start" />}
      {next && <PagerItem link={next} hint="projet suivant →" align="end" />}
    </nav>
  );
}

function PagerItem({ link, hint, align }: { link: PagerLink; hint: string; align: "start" | "end" }) {
  return (
    <Link
      href={link.href}
      className={cn(
        "flex flex-1 flex-col bg-surface px-md py-sm text-foreground no-underline hover:bg-selected-row",
        align === "end" && "items-end text-right",
      )}
    >
      <span className="font-mono text-caption text-muted">{hint}</span>
      <span className="font-semibold">{link.label}</span>
    </Link>
  );
}

/** Lien discret en mono : « ouvrir dans le graphe → ». */
export function MonoLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-mono text-caption hover:text-accent-ink">
      {children}
    </Link>
  );
}
