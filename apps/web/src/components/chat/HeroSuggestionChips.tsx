import { BugIcon, CodeIcon, FlaskConicalIcon, GraduationCapIcon, PenLineIcon } from "lucide-react";
import type { ReactNode } from "react";

interface Suggestion {
  readonly key: string;
  readonly icon: ReactNode;
  readonly label: string;
  readonly prompt: string;
}

/** Claude-style starter chips under the new-chat composer; each one seeds the prompt. */
export function HeroSuggestionChips({ onPick }: { onPick: (prompt: string) => void }) {
  const suggestions: ReadonlyArray<Suggestion> = [
    {
      key: "code",
      icon: <CodeIcon />,
      label: "Code",
      prompt: "Help me build ",
    },
    {
      key: "explain",
      icon: <GraduationCapIcon />,
      label: "Explain",
      prompt: "Explain how this codebase handles ",
    },
    {
      key: "debug",
      icon: <BugIcon />,
      label: "Debug",
      prompt: "Find and fix the bug where ",
    },
    {
      key: "test",
      icon: <FlaskConicalIcon />,
      label: "Test",
      prompt: "Write tests for ",
    },
    {
      key: "write",
      icon: <PenLineIcon />,
      label: "Write",
      prompt: "Draft documentation for ",
    },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {suggestions.map((suggestion) => (
        <button
          key={suggestion.key}
          type="button"
          onClick={() => onPick(suggestion.prompt)}
          className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-muted-foreground text-sm transition-colors hover:border-input hover:bg-card hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [&_svg]:size-4 [&_svg]:shrink-0"
        >
          {suggestion.icon}
          {suggestion.label}
        </button>
      ))}
    </div>
  );
}
