import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary";

const base =
  "inline-flex min-h-touch items-center gap-sm px-md font-sans text-base font-medium no-underline rounded-theme transition-colors";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-on-accent hover:bg-foreground hover:text-surface",
  secondary: "border border-foreground text-foreground hover:bg-foreground hover:text-surface",
};

export function buttonClasses(variant: ButtonVariant = "primary", className?: string): string {
  return cn(base, variants[variant], className);
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

/** Bouton d'action. Principal : plein orange. Secondaire : contour. */
export function Button({ variant = "primary", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, className)} {...props} />;
}

interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  /** Lien hors du site (dépôt, prod) : ouvert tel quel, sans next/link. */
  external?: boolean;
  /** Fichier à télécharger (CV…) : lien simple avec l'attribut `download`. */
  download?: boolean;
  className?: string;
  children: ReactNode;
}

/** Lien qui a l'apparence d'un bouton (« Voir le projet → », « Code source ↗ »…). Majuscule initiale. */
export function ButtonLink({
  href,
  variant = "primary",
  external = false,
  download = false,
  className,
  children,
}: ButtonLinkProps) {
  const classes = buttonClasses(variant, className);
  if (download) {
    return (
      <a href={href} className={classes} download>
        {children}
      </a>
    );
  }
  if (external) {
    return (
      <a href={href} className={classes} rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
