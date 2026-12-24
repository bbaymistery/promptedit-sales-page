/** Splits a text into words, so CSS can animate them one after another. See .reveal-text (scroll) and .typed-text (time) in globals.css. */
export function RevealText({ children, className = "reveal-text" }: { children: string; className?: string }) {
  const words = children.split(" ");

  // --at runs from 0 for the first word to 1 for the last one. The spaces stay between the spans, so the text copies and reads normally.
  return <span className={className}>{words.map((word, index) => <span key={index} style={{ "--at": index / words.length } as React.CSSProperties}>{word}{index < words.length - 1 ? " " : ""}</span>)}</span>;
}
