// Lecture des tokens de theme.css côté client (graphe, media queries).

function readVar(name: string, el: Element = document.documentElement): string {
  return getComputedStyle(el).getPropertyValue(name).trim();
}

function readNumber(name: string, el?: Element): number {
  const value = Number.parseFloat(readVar(name, el));
  if (Number.isNaN(value)) throw new Error(`Token manquant ou invalide dans theme.css : ${name}`);
  return value;
}

/** Géométrie des croquis, en unités du viewBox. */
export interface SketchTokens {
  nodeProject: number;
  nodeExperience: number;
  nodeSkill: number;
  labelGap: number;
  loopProject: number;
  loopPad: number;
  charWidth: number;
  nodeSpacing: number;
  curve: number;
}

export function readSketchTokens(el?: Element): SketchTokens {
  return {
    nodeProject: readNumber("--sketch-node-project", el),
    nodeExperience: readNumber("--sketch-node-experience", el),
    nodeSkill: readNumber("--sketch-node-skill", el),
    labelGap: readNumber("--sketch-label-gap", el),
    loopProject: readNumber("--sketch-loop-project", el),
    loopPad: readNumber("--sketch-loop-pad", el),
    charWidth: readNumber("--sketch-char-width", el),
    nodeSpacing: readNumber("--sketch-node-spacing", el),
    curve: readNumber("--sketch-curve", el),
  };
}

/** Limites du séparateur entre colonnes, en px. */
export interface SplitTokens {
  sideMin: number;
  mainMin: number;
  step: number;
}

export function readSplitTokens(el?: Element): SplitTokens {
  return {
    sideMin: readNumber("--split-side-min", el),
    mainMin: readNumber("--split-main-min", el),
    step: readNumber("--split-step", el),
  };
}

/** Media query « bureau », d'après le point de rupture `md` du thème. */
export function desktopQuery(): string {
  return `(min-width: ${readVar("--layout-desktop") || "48rem"})`;
}
