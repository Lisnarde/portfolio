"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, workspaces } from "@/data/site";
import { cn } from "@/lib/cn";
import { Kbd } from "./Text";

function isCurrent(pathname: string, href: string): boolean {
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return href === "/" ? path === "/" : path.startsWith(href);
}

interface TopBarProps {
  /** Ouvre la palette de commandes (Ctrl+K). */
  onSearch?: () => void;
}

/**
 * Barre du haut : espaces de travail numérotés à gauche, recherche et
 * utilisateur à droite. Sur mobile, les espaces deviennent des onglets
 * qui défilent sous la ligne utilisateur.
 */
export function TopBar({ onSearch }: TopBarProps) {
  const pathname = usePathname();

  return (
    <header className="z-(--z-topbar) flex flex-col bg-frame font-mono text-ui text-frame-text md:flex-row md:items-stretch md:justify-between">
      <div className="order-1 flex items-center justify-between pl-3 md:order-2 md:gap-4 md:py-1 md:pr-2 md:pl-0">
        <SearchButton onSearch={onSearch} />
        <span className="max-md:-order-1">{site.user}</span>
      </div>
      <nav aria-label="Navigation principale" className="order-2 scroll-x flex md:order-1 md:flex-wrap">
        {workspaces.map((ws, i) => {
          const current = isCurrent(pathname, ws.href);
          return (
            <Link
              key={ws.href}
              href={ws.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "flex min-h-touch shrink-0 items-center px-3.5 no-underline md:min-h-topbar md:px-4",
                current
                  ? "bg-surface font-bold text-foreground md:bg-accent md:text-on-accent"
                  : "text-frame-text hover:bg-search-bg",
              )}
            >
              {i + 1} {ws.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

function SearchButton({ onSearch }: TopBarProps) {
  return (
    <button
      type="button"
      onClick={onSearch}
      aria-keyshortcuts="Control+K"
      aria-label="chercher projet, techno…"
      className={cn(
        "flex cursor-pointer items-center justify-center text-frame-text rounded-theme",
        "size-touch-mobile md:size-auto md:min-h-titlebar md:min-w-search md:justify-start md:gap-2.5 md:border md:border-search-border md:bg-search-bg md:px-2",
      )}
    >
      <span aria-hidden="true" className="text-accent max-md:hidden">
        &gt;
      </span>
      <span className="grow text-left max-md:hidden" aria-hidden="true">
        chercher projet, techno…
      </span>
      <span className="max-md:hidden" aria-hidden="true">
        <Kbd>ctrl+k</Kbd>
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-5 fill-none stroke-current stroke-2 md:hidden"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </svg>
    </button>
  );
}
