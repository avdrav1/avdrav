import { PLATFORMS, type Release } from "../data/catalog";
import { notes } from "../data/notes";
import { usePlayer } from "../player";
import { gatefoldHref, shelfHref } from "../route";
import { formatDate } from "../format";
import Cover from "./Cover";
import TrackList from "./TrackList";
import NotesPanel from "./NotesPanel";

export default function Gatefold({ release, track }: { release: Release; track: number }) {
  const { play } = usePlayer();
  const total = release.tracks.length;
  const song = release.tracks[track - 1];
  const prev = track > 1 ? release.tracks[track - 2] : null;
  const next = track < total ? release.tracks[track] : null;

  return (
    <>
      <main className="flex flex-wrap gap-x-[72px] gap-y-10 pb-14 pt-12">
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-8">
          <Cover release={release} eager />
          <TrackList release={release} current={track} />
        </div>

        <article className="flex min-w-0 flex-[1.4_1_480px] flex-col gap-9">
          <div>
            <p className="label mb-3 text-ink-soft">Liner notes · {total === 1 ? "Single" : `Track ${track} of ${total}`}</p>
            <h1 className="break-words font-display text-[clamp(48px,6vw,88px)] italic leading-none tracking-[-0.01em] text-blue">{song.title}</h1>
            <p className="mt-4">Released {formatDate(release.date)}</p>
          </div>

          <NotesPanel notes={notes[song.videoId]} />

          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn btn-blue" onClick={() => play({ videoId: song.videoId, title: song.title, from: release.title })}>Play on YouTube</button>
            <a className="btn btn-outline" href={PLATFORMS.spotify} target="_blank" rel="noopener">Spotify</a>
            <a className="btn btn-outline" href={PLATFORMS.apple} target="_blank" rel="noopener">Apple Music</a>
          </div>
        </article>
      </main>

      <nav aria-label="Tracks" className="label flex flex-wrap justify-between gap-x-6 gap-y-1 border-t-2 border-ink pb-10 pt-2">
        <div className="flex flex-wrap gap-x-8">
          {prev ? <a href={gatefoldHref(release.slug, track - 1)} className="py-3 text-ink">Previous: {prev.title}</a> : null}
          {next ? <a href={gatefoldHref(release.slug, track + 1)} className="py-3 text-ink">Next: {next.title}</a> : null}
        </div>
        <a href={shelfHref()} className="py-3 text-ink">Return to the shelf</a>
      </nav>
    </>
  );
}
