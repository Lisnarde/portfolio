interface TagListProps {
  /** Nom de la liste : « Technologies ». */
  label: string;
  tags: string[];
}

/** Tags de techno : texte mono minuscule dans un cadre fin. */
export function TagList({ label, tags }: TagListProps) {
  return (
    <ul aria-label={label} className="m-0 flex list-none flex-wrap gap-1 p-0 font-mono text-caption">
      {tags.map((tag) => (
        <li key={tag}>
          <Tag>{tag}</Tag>
        </li>
      ))}
    </ul>
  );
}

export function Tag({ children }: { children: string }) {
  return <span className="inline-block border border-border px-2 py-0.5 font-mono text-caption lowercase">{children}</span>;
}
