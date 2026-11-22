import { highlightCode } from "../_lib/highlight";
import { CopyButton } from "./copy-button";

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

export function CodeBlock({ code, language, title }: CodeBlockProps) {
  const formattedCode = code.replace(/\n$/, "");
  const preClassName = `twinkleplop overflow-x-auto px-4 py-3.5 font-mono text-xs leading-relaxed text-foreground ${title ? "" : "pr-12"}`;
  const highlightedHtml = highlightCode(formattedCode, language, preClassName);

  return (
    <div
      data-language={language || undefined}
      className="group relative my-4 overflow-hidden rounded-lg border border-border bg-muted/50 shadow-xs"
    >
      {title ? (
        <div className="flex items-center justify-between gap-4 border-b border-border bg-card/80 px-4 py-2">
          <span className="truncate font-mono text-xs text-muted-foreground">{title}</span>
          <CopyButton code={formattedCode} />
        </div>
      ) : (
        <CopyButton code={formattedCode} className="absolute top-2.5 right-2.5" />
      )}
      {highlightedHtml ? (
        <div dangerouslySetInnerHTML={{ __html: highlightedHtml }} />
      ) : (
        <pre className={preClassName}>
          <code>{formattedCode}</code>
        </pre>
      )}
    </div>
  );
}
