import { Pane } from "./Pane";

/** Ligne de sortie : texte brut, ou un hash de commit suivi d'un message. */
export type TerminalOutput = string | { hash: string; text: string };

export interface TerminalEntry {
  command: string;
  /** Invite affichée avant la commande. Par défaut « ~$ ». */
  prompt?: string;
  output?: TerminalOutput[];
}

interface TerminalProps {
  entries: TerminalEntry[];
  /** Invite de la dernière ligne, celle du curseur. */
  finalPrompt?: string;
  title?: string;
  grow?: boolean;
}

/** Panneau terminal avec de vraies commandes en rapport avec la page. */
export function Terminal({ entries, finalPrompt = "~$", title = "terminal", grow = true }: TerminalProps) {
  return (
    <Pane title={title} variant="terminal" grow={grow}>
      <pre className="m-0 overflow-x-auto px-3.5 py-3 font-mono text-ui whitespace-pre-wrap text-terminal-fg">
        {entries.map((entry, i) => (
          <span key={i}>
            <Prompt>{entry.prompt ?? "~$"}</Prompt> {entry.command}
            {"\n"}
            {entry.output?.map((line, j) => (
              <span key={j}>
                {typeof line === "string" ? (
                  line
                ) : (
                  <>
                    <span className="text-terminal-hash">{line.hash}</span> {line.text}
                  </>
                )}
                {"\n"}
              </span>
            ))}
          </span>
        ))}
        <Prompt>{finalPrompt}</Prompt> <span aria-hidden="true" className="bg-terminal-fg">{" "}</span>
      </pre>
    </Pane>
  );
}

function Prompt({ children }: { children: string }) {
  return <span className="text-terminal-prompt">{children}</span>;
}
