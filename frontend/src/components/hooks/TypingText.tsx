import React, { useEffect, useState } from "react";

interface TypingTextProps {
  text: string;
  speed?: number; // ms per carattere
}

export default function TypingText({ text, speed = 30 }: TypingTextProps) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <p className="whitespace-pre-line leading-relaxed">{displayed}</p>;
}
