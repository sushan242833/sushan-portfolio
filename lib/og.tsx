import { ImageResponse } from "next/og";
import { profile, marquee } from "./data";

export const ogSize = { width: 1200, height: 630 };
export const ogAlt = `${profile.name.first} ${profile.name.last}, Full Stack Developer`;

/** Loads a Google font subset for the given text; returns nothing (default font) if it is unreachable at build time. */
async function loadFont(family: string, weight: 500 | 800, text: string) {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`,
      )
    ).text();
    const src = css.match(
      /src: url\((.+?)\) format\('(opentype|truetype)'\)/,
    )?.[1];
    if (!src) return [];
    return [
      {
        name: family,
        data: await (await fetch(src)).arrayBuffer(),
        weight,
        style: "normal" as const,
      },
    ];
  } catch {
    return [];
  }
}

export async function renderOgImage() {
  const { first, last } = profile.name;
  const pills = marquee.slice(0, 3);
  const [syne, jost] = await Promise.all([
    loadFont("Syne", 800, first + last),
    loadFont("Jost", 500, profile.location + profile.roles[0] + pills.join("")),
  ]);
  const fonts = [...jost, ...syne];
  return new ImageResponse(
    <div
      tw="flex h-full w-full flex-col justify-center bg-[#0a0a14] px-[90px] text-[#f3f1ec]"
      // Satori's Tailwind support has no custom font families or arbitrary gradients, so these two stay as style.
      style={{
        fontFamily: jost.length ? "Jost" : undefined,
        backgroundImage:
          "radial-gradient(circle at 12% 8%, rgba(255,90,60,.45), transparent 45%), radial-gradient(circle at 92% 100%, rgba(76,201,240,.35), transparent 45%)",
      }}
    >
      <div tw="flex text-[30px] text-[#a3a3b8]">{profile.location}</div>
      <div
        tw="mb-[28px] mt-[24px] flex flex-col text-[150px] font-extrabold leading-[0.95] tracking-[-0.03em]"
        style={{ fontFamily: syne.length ? "Syne" : undefined }}
      >
        <span>{first}</span>
        <span tw="text-[#ff5a3c]">{last}</span>
      </div>
      <div tw="flex text-[40px] text-[#4cc9f0]">{profile.roles[0]}</div>
      <div tw="mt-[36px] flex">
        {pills.map((t) => (
          <div
            key={t}
            tw="mr-[14px] flex rounded-full border border-white/20 px-[22px] py-[8px] text-[26px] text-[#ffb703]"
          >
            {t}
          </div>
        ))}
      </div>
    </div>,
    { ...ogSize, fonts },
  );
}
