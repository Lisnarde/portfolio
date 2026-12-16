/** Occupe la place du graphe pendant son chargement (évite un saut de mise en page). */
export function GraphPlaceholder() {
  return <div aria-hidden="true" className="h-full w-full" />;
}
