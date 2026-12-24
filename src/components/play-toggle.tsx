interface PlayToggleProps {
  playing: boolean;
  onToggle: () => void;
  className?: string;
}

/** Autoplaying video needs a visible way to stop it (WCAG 2.2.2). */
export function PlayToggle({ playing, onToggle, className = "" }: PlayToggleProps) {
  return (
    <button type="button" onClick={onToggle} aria-label={playing ? "Pause videos" : "Play videos"} className={`grid size-11 shrink-0 place-items-center rounded-full ${className}`}>
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="currentColor"><path d={playing ? "M4 3h4v14H4zM12 3h4v14h-4z" : "M5 2.5v15l12-7.5z"} /></svg>
    </button>
  );
}
