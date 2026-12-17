import { cn } from "@/lib/cn";

interface TagListProps {
  /** Nom de la liste : « Technologies ». */
  label: string;
  tags: string[];
}

/** Tags de techno : texte mono minuscule dans un cadre fin. */
export function TagList({ label, tags }: TagListProps) {
  return (
    <ul aria-label={label} className="m-0 flex list-none flex-wrap gap-2xs p-0 font-mono text-caption">
      {tags.map((tag) => (
        <li key={tag}>
          <Tag>{tag}</Tag>
        </li>
      ))}
    </ul>
  );
}

/** `accent` : marque particulière (« imposé »), en orange. */
export function Tag({ children, tone = "default" }: { children: string; tone?: "default" | "accent" }) {
  return (
    <span
      className={cn(
        "inline-block border px-sm py-2xs font-mono text-caption lowercase",
        tone === "accent" ? "border-accent-ink text-accent-ink" : "border-border",
      )}
    >
      {children}
    </span>
  );
}
