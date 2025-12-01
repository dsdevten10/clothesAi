import React, { useEffect, useRef } from "react";

interface ChatBubbleProps {
  children: React.ReactNode;
}

export default function ChatBubble({ children }: ChatBubbleProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Smooth auto-scroll quando cambia il contenuto
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const observer = new MutationObserver(() => {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    });

    observer.observe(container, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="bg-orange-800 text-white rounded-xl shadow-lg border border-orange-300
                 w-[80vw] max-w-4xl h-[60vh] p-6 flex flex-col"
    >
      {/* Area scrollabile */}
      <div
        ref={scrollRef}
        className="overflow-y-auto pr-4 text-2xl italic leading-relaxed"
      >
        {children}
      </div>
    </div>
  );
}
