"use client";

// Splits a string into words and staggers their entrance — Comeau-style hero reveal.
export default function StaggerText({
  text,
  as: Tag = "span",
  className = "",
}: {
  text: string;
  as?: "h1" | "h2" | "p" | "span";
  className?: string;
}) {
  const words = text.split(" ");

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="stagger-word"
          style={{ ["--word-index" as string]: i }}
          aria-hidden="true"
        >
          {word}
          {i < words.length - 1 ? "\u00a0" : ""}
        </span>
      ))}
    </Tag>
  );
}
