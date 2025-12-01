import React from "react";
import PhilosophyChatBubble from "../hooks/philosohyChatBubble";
import PhilosophyTypingText from "../hooks/philosophyTypingText";

export default function PhilMainComp() {
  const philText = `Our philosophy draws inspiration from the quiet luxury of iconic Italian brands like Loro Piana and Armani.
We blend premium materials, contemporary design, and a modern sense of elegance crafted by a new generation of designers.
The result is a timeless aesthetic — minimal, refined, and effortlessly sophisticated.
Every piece is conceived to last, to be loved, and to be part of your story.`;

  return (
    <div className="mt-40 flex flex-col items-center px-6 gap-14">

      <h1 className="text-4xl font-bold text-black text-center">
        OUR PHILOSOPHY
      </h1>

      {/* --- IMG LEFT | CHAT RIGHT --- */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 w-full">

        {/* LEFT: IMAGE */}
        <img
          src="/assets/philosophy/loropiana.png"
          alt="Philosophy inspiration"
          className="rounded-xl shadow-lg object-cover h-[60vh] w-[40vw] max-w-3xl"
        />

        {/* RIGHT: CHAT BUBBLE */}
        <PhilosophyChatBubble className="w-full max-w-xl">
          <PhilosophyTypingText text={philText} speed={40} />
        </PhilosophyChatBubble>

      </div>

    </div>
  );
}
