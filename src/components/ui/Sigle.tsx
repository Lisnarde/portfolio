import { cn } from "@/lib/cn";

export type SigleSize = "sm" | "md" | "lg" | "xl";

const sizes: Record<SigleSize, string> = {
  sm: "size-8 font-mono text-micro font-semibold", // lignes de liste
  md: "size-9 font-mono text-micro font-semibold", // cartes de projet, puces de projet
  lg: "size-14 text-ui font-medium", // en-tête du panneau de détail
  xl: "size-22 text-lg font-medium", // en-tête de page projet
};

interface SigleProps {
  sigle: string;
  /** Miniature (chemin déjà préfixé par withBasePath). Sans miniature : le sigle. */
  src?: string;
  /** `cover` : l'image remplit le rond (photo). `contain` : l'image entière, avec une marge (logo). */
  fit?: "cover" | "contain";
  size?: SigleSize;
  /** Hors de la sélection : contour et texte estompés. */
  faded?: boolean;
}

/**
 * Rond de projet : sa miniature, ou à défaut son sigle (« TT »), comme dans le graphe.
 * Décoratif : le nom du projet est toujours écrit à côté.
 */
export function Sigle({ sigle, src, fit = "cover", size = "sm", faded = false }: SigleProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 bg-node-fill leading-none",
        sizes[size],
        faded ? "border-faded text-faded" : "border-foreground text-foreground",
      )}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- export statique, pas d'optimisation d'image
        <img src={src} alt="" loading="lazy" decoding="async" className={cn(
            "size-full",
            fit === "cover" ? "object-cover" : "object-contain p-(--sigle-logo-inset)",
            faded && "opacity-(--sketch-faded-opacity)",
          )}
        />
      ) : (
        sigle
      )}
    </span>
  );
}
