import type { ReactNode } from "react";
import type { Notes } from "../data/notes";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="label mb-3 font-medium text-ink-soft">{title}</h2>
      {children}
    </section>
  );
}

function About({ text }: { text: string }) {
  const paragraphs = text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  return (
    <Section title="About this song">
      <div className="flex flex-col gap-4 font-display text-[clamp(22px,2.1vw,28px)] leading-[1.3]">
        {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
      </div>
    </Section>
  );
}

export function Credits({ credits }: { credits: NonNullable<Notes["credits"]> }) {
  return (
    <Section title="Credits">
      <dl className="grid grid-cols-[minmax(120px,180px)_minmax(0,1fr)] border-t border-ink">
        {credits.map((c, i) => {
          const rule = i === credits.length - 1 ? "border-ink" : "border-rule-soft";
          return (
            <div key={i} className="contents">
              <dt className={`border-b py-2.5 pr-4 text-ink-soft ${rule}`}>{c.role}</dt>
              <dd className={`border-b py-2.5 ${rule}`}>{c.name}</dd>
            </div>
          );
        })}
      </dl>
    </Section>
  );
}

export function Lyrics({ lyrics }: { lyrics: string }) {
  return (
    <Section title="Lyrics">
      <p className="whitespace-pre-line [column-gap:40px] [columns:2_220px]">{lyrics}</p>
    </Section>
  );
}

/** About, credits and lyrics. Any part with nothing in it is left out. */
export default function NotesPanel({ notes }: { notes?: Notes }) {
  const about = notes?.about?.trim();
  const credits = notes?.credits?.filter((c) => c.role.trim() && c.name.trim()) ?? [];
  const lyrics = notes?.lyrics?.trim();
  return (
    <>
      {about ? <About text={about} /> : null}
      {credits.length > 0 ? <Credits credits={credits} /> : null}
      {lyrics ? <Lyrics lyrics={lyrics} /> : null}
    </>
  );
}
