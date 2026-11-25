"use client";
import { useEffect, useState } from "react";

export default function Typed({ words }: { words: string[] }) {
  // Server and first client render both show words[0], so there is no mismatch and no-JS readers see a full role.
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Start from the fully typed first word, pause, then delete it.
    let wi = 0, ci = words[0].length, del = false, timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const w = words[wi];
      setText(w.slice(0, ci));
      if (!del && ci === w.length) { del = true; timer = setTimeout(tick, 1400); return; }
      if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; }
      ci += del ? -1 : 1;
      timer = setTimeout(tick, del ? 40 : 85);
    };
    tick();
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">{text}</span>
    </>
  );
}
