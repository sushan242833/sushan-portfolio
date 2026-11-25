import type { CSSProperties } from "react";
import Image from "next/image";
import Effects from "@/components/Effects";
import Typed from "@/components/Typed";
import CopyButton from "@/components/CopyButton";
import { profile, marquee, stats, experience, projects, skills, education } from "@/lib/data";

const navItems = [
  ["#home", "Home"], ["#work", "Work"], ["#projects", "Projects"],
  ["#skills", "Skills"], ["#education", "Education"], ["#contact", "Contact"],
];

function Letters({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <>
      {text.split("").map((c, i) => (
        <span className="ch" key={i} style={{ "--i": i + offset } as CSSProperties}>{c}</span>
      ))}
    </>
  );
}

export default function Home() {
  const track = [...marquee, ...marquee, ...marquee, ...marquee];
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <canvas id="bg" aria-hidden="true" />
      <div className="blob b1" aria-hidden="true" /><div className="blob b2" aria-hidden="true" /><div className="blob b3" aria-hidden="true" />
      <div id="glow" aria-hidden="true" />
      <div id="progress" aria-hidden="true" />

      <nav className="nav" aria-label="Sections">
        {navItems.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
      </nav>

      <main id="main" tabIndex={-1}>
        <section id="home" className="hero">
          <div className="wrap">
            <span className="tag-line"><span className="pulse" /> Open to frontend roles · {profile.location}</span>
            <h1 className="name" aria-label={`${profile.name.first} ${profile.name.last}`}>
              <span className="line l1" aria-hidden="true"><Letters text={profile.name.first} /></span>
              <span className="line l2" aria-hidden="true"><Letters text={profile.name.last} offset={6} /></span>
            </h1>
            <div className="role"><Typed words={profile.roles} /><span className="caret" aria-hidden="true" /></div>
            <p className="lead">{profile.summary}</p>
            <div className="actions">
              <a className="btn fill magnetic" href="#projects">See my work</a>
              <a className="btn out magnetic" href="#contact">Let&apos;s talk</a>
            </div>
          </div>
          <div className="floaters" aria-hidden="true">
            <div className="chip">&lt;React /&gt;</div>
            <div className="chip">next.config.js</div>
            <div className="chip">useQuery()</div>
            <div className="chip">TypeScript</div>
          </div>
          <div className="scroll-hint" aria-hidden="true" />
        </section>

        <div className="marquee-clip" aria-hidden="true">
          <div className="marquee">
            <div className="track">{track.map((w, i) => <span key={i}>{w}</span>)}</div>
          </div>
        </div>

        <section>
          <div className="wrap">
            <div className="stats">
              {stats.map((s, i) => (
                <div className="stat rv" key={i}>
                  {"text" in s ? (
                    <b>{s.text}</b>
                  ) : (
                    <b data-count={s.value} data-suffix={s.suffix}>{s.value!.toLocaleString("en-US")}{s.suffix}</b>
                  )}
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="work">
          <div className="wrap">
            <div className="eyebrow rv">01 / Experience</div>
            <h2 className="rv">Where I have shipped code.</h2>
            <div className="tl exp" id="tl">
              <div className="tl-fill" id="tlfill" /><div className="tl-dot" />
              <h3>{experience.title}</h3>
              <div className="meta">{experience.period}</div>
              <ul>{experience.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="wrap">
            <div className="eyebrow rv">02 / Projects</div>
            <h2 className="rv">Live and in production.</h2>
            <div className="projects">
              {projects.map((p) => (
                <article className="proj rv" key={p.title}>
                  <div className="card tilt">
                    <div className="shot">
                      <div className="browser">
                        <div className="bar"><i /><i /><i /><em>{p.host}</em></div>
                        {p.image ? (
                          <div className="shot-img">
                            <Image src={p.image} alt={`Screenshot of the ${p.title} website`} fill sizes="(max-width: 860px) 90vw, 540px" />
                          </div>
                        ) : (
                          <div className="sk" aria-hidden="true"><div /><div /><div /><div /><div /></div>
                        )}
                      </div>
                    </div>
                    <div className="info">
                      <h3>{p.title}</h3>
                      <p>{p.summary}</p>
                      <ul>{p.points.map((pt, i) => <li key={i}>{pt}</li>)}</ul>
                      <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                      <a className="live" href={p.url} target="_blank" rel="noopener noreferrer">Visit live site</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="wrap">
            <div className="eyebrow rv">03 / Skills</div>
            <h2 className="rv">My toolbox.</h2>
            <div className="skills">
              {skills.map((g) => (
                <div className="sg rv" key={g.group} style={g.wide ? { gridColumn: "1 / -1" } : undefined}>
                  <h3>{g.group}</h3>
                  <div className="pills">{g.items.map((it) => <span className="pill" key={it}>{it}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="education">
          <div className="wrap">
            <div className="eyebrow rv">04 / Education</div>
            <h2 className="rv">Learning, certified.</h2>
            <div className="edu">
              {education.map((e) => (
                <div className={`ed rv${e.big ? " big" : ""}`} key={e.title}>
                  <div className="m">{e.period}</div>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <div className="eyebrow rv">05 / Contact</div>
            <h2 className="rv">Let&apos;s build <span>something.</span></h2>
            <div className="mail">{profile.email}</div>
            <div className="links">
              <CopyButton text={profile.email} />
              <a className="btn out magnetic" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="btn out magnetic" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
            <div className="meta2">{profile.phone} · {profile.location}</div>
          </div>
        </section>
      </main>

      <footer><div className="wrap">&copy; {new Date().getFullYear()} {profile.name.first} {profile.name.last}. Designed and built with care.</div></footer>
      <Effects />
    </>
  );
}
