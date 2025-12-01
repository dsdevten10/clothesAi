import React, { useEffect, useRef } from "react";

interface ChatBubbleProps {
  children: React.ReactNode;
  className?: string;
}

export default function PhilosophyChatBubble({
  children,
  className = "",
}: ChatBubbleProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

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
         className={`
        bg-black text-white rounded-xl shadow-lg border border-gray-700
        w-full max-w-4xl h-[60vh] p-6 flex flex-col ${className}
      `}
    >
        <div
        ref={scrollRef}
        className="overflow-y-auto pr-4 text-3xl italic leading-relaxed text-left"
      >
        {children}
      </div>
    </div>
  );
}
