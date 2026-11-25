"use client";
import { useState } from "react";

export default function CopyButton({ text }: { text: string }) {
  const [label, setLabel] = useState("Copy email");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setLabel("Copied");
      setTimeout(() => setLabel("Copy email"), 1800);
    } catch {
      setLabel("Select the email above");
    }
  };
  return (
    <button className="btn fill magnetic copy-btn" type="button" onClick={copy}>
      {label}
    </button>
  );
}
