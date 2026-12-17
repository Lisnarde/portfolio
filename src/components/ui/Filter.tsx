import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface FilterGroupProps {
  /** Nom du groupe lu par les lecteurs d'écran : « Filtrer par compétence ». */
  label: string;
  children: ReactNode;
}

/** Rangée de filtres. Défile horizontalement sur mobile, passe à la ligne au-delà. */
export function FilterGroup({ label, children }: FilterGroupProps) {
  return (
    <div role="group" aria-label={label} className="scroll-x flex max-w-full gap-2xs md:flex-wrap">
      {children}
    </div>
  );
}

interface FilterButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-pressed"> {
  pressed: boolean;
}

/** Filtre carré à contour ; l'actif est plein orange. */
export function FilterButton({ pressed, className, type = "button", ...props }: FilterButtonProps) {
  return (
    <button
      type={type}
      aria-pressed={pressed}
      className={cn(
        "min-h-topbar shrink-0 cursor-pointer border px-sm text-ui rounded-theme transition-colors",
        pressed
          ? "border-accent bg-accent font-semibold text-on-accent"
          : "border-border bg-transparent text-foreground hover:border-foreground",
        className,
      )}
      {...props}
    />
  );
}

export interface ToggleOption<T extends string> {
  value: T;
  label: string;
}

interface ToggleGroupProps<T extends string> {
  label: string;
  options: ToggleOption<T>[];
  value: T;
  onChange?: (value: T) => void;
  /** Sur mobile, les options se partagent toute la largeur. */
  stretch?: boolean;
}

/** Bascule à options exclusives (« graphe / liste »), cadre plein `foreground`. */
export function ToggleGroup<T extends string>({ label, options, value, onChange, stretch = false }: ToggleGroupProps<T>) {
  return (
    <div role="group" aria-label={label} className={cn("flex border border-foreground", stretch && "max-md:w-full")}>
      {options.map((option) => {
        const pressed = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={pressed}
            onClick={onChange ? () => onChange(option.value) : undefined}
            className={cn(
              "min-h-topbar cursor-pointer px-md text-ui rounded-theme transition-colors",
              stretch && "max-md:flex-1",
              pressed ? "bg-foreground text-surface" : "bg-transparent text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
