// A name whose letters rise in one after another. Screen readers get the whole word.
export function Letters({ text, start = 0.15, step = 0.09 }: { text: string; start?: number; step?: number }) {
  return (
    <h1 className="letters" aria-label={text}>
      {[...text].map((letter, i) => (
        <span key={i} aria-hidden="true" style={{ animationDelay: `${(start + i * step).toFixed(2)}s` }}>{letter}</span>
      ))}
    </h1>
  );
}
