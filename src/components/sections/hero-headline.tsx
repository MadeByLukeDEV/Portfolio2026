/** The words rise in with CSS, so the headline shows without waiting for JavaScript. */
export function HeroHeadline({ text }: { text: string }) {
  const words = text.split(" ");

  return (
    <h1 className="max-w-[9em] font-heading text-[clamp(2.6rem,7.4vw,6.25rem)] font-bold leading-[0.95] tracking-[-0.04em] text-balance">
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <span
            className="inline-block motion-safe:animate-headline-rise"
            style={{ animationDelay: `${150 + i * 70}ms` }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </h1>
  );
}
