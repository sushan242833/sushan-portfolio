import { ImageResponse } from "next/og";
import { profile, marquee } from "./data";

export const ogSize = { width: 1200, height: 630 };
export const ogAlt = `${profile.name.first} ${profile.name.last}, Frontend Developer`;

/** Loads Syne for the headline; falls back to the default font if Google Fonts is unreachable at build time. */
async function loadSyne(text: string) {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Syne:wght@800&text=${encodeURIComponent(text)}`)).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!src) return [];
    return [{ name: "Syne", data: await (await fetch(src)).arrayBuffer(), weight: 800 as const, style: "normal" as const }];
  } catch {
    return [];
  }
}

export async function renderOgImage() {
  const { first, last } = profile.name;
  const fonts = await loadSyne(first + last);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center",
          padding: "0 90px", background: "#0a0a14", color: "#f3f1ec",
          backgroundImage: "radial-gradient(circle at 12% 8%, rgba(255,90,60,.45), transparent 45%), radial-gradient(circle at 92% 100%, rgba(76,201,240,.35), transparent 45%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#a3a3b8" }}>{profile.location}</div>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: fonts.length ? "Syne" : undefined, fontWeight: 800, fontSize: 150, lineHeight: 0.95, letterSpacing: "-0.03em", margin: "24px 0 28px" }}>
          <span>{first}</span>
          <span style={{ color: "#ff5a3c" }}>{last}</span>
        </div>
        <div style={{ display: "flex", fontSize: 40, color: "#4cc9f0" }}>{profile.roles[0]}</div>
        <div style={{ display: "flex", gap: 14, marginTop: 36 }}>
          {marquee.slice(0, 3).map((t) => (
            <div key={t} style={{ display: "flex", fontSize: 26, padding: "8px 22px", borderRadius: 999, border: "1px solid rgba(255,255,255,.2)", color: "#ffb703" }}>{t}</div>
          ))}
        </div>
      </div>
    ),
    { ...ogSize, fonts }
  );
}
