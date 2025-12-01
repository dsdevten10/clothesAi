import React from "react";
import { philosophyTypingEffect } from "../hooks/philosophyTypingEffect";

interface TypingTextProps {
  text: string;
  speed?: number;
  showCursor?: boolean;
}

export default function PhilosophyTypingText({
  text,
  speed = 25,
  showCursor = true,
}: TypingTextProps) {
  const typed = philosophyTypingEffect(text, speed);

  return (
    <div className="whitespace-pre-line">
      <span>{typed}</span>
      {showCursor && <span className="inline-block ml-1 animate-pulse">▍</span>}
    </div>
  );
}
