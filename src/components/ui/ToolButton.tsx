import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ToolButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> {
  /** Obligatoire : le bouton n'affiche souvent qu'un symbole. */
  label: string;
  children: ReactNode;
}

/** Petit bouton carré posé sur un dessin (zoom, recentrer). */
export function ToolButton({ label, className, type = "button", children, ...props }: ToolButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        "flex min-h-topbar min-w-topbar cursor-pointer items-center justify-center border border-foreground bg-surface px-sm font-mono text-ui text-foreground rounded-theme transition-colors hover:bg-foreground hover:text-surface",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

/** Rangée de boutons d'outils, alignée à droite sous un dessin. */
export function ToolBar({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={label} className="flex justify-end gap-xs px-md pb-md">
      {children}
    </div>
  );
}
