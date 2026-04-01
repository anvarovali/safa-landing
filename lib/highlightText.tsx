import React from "react";

export function highlightWords(
  text: string,
  words: string[],
  className: string
): React.ReactNode[] {
  if (!words.length) return [text];

  const escaped = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp(`(${escaped.join("|")})`, "g");
  const parts = text.split(pattern);

  return parts.map((part, i) => {
    if (words.includes(part)) {
      return (
        <span key={i} className={className}>
          {part}
        </span>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}
