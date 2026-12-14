import { useEffect } from "react";
import { PlayerProvider } from "./player";
import { findRelease, useRoute } from "./route";
import Header from "./components/Header";
import Shelf from "./components/Shelf";
import Gatefold from "./components/Gatefold";
import Footer from "./components/Footer";
import Player from "./components/Player";

const SITE = "Avdrav · Mantra Pop";

export default function App() {
  const route = useRoute();
  const release = route.page === "gatefold" ? findRelease(route.slug) : undefined;
  const track = route.page === "gatefold" ? route.track : 1;
  const song = release?.tracks[track - 1];

  useEffect(() => {
    if (!release || !song) document.title = SITE;
    else if (song.title === release.title) document.title = `${song.title} · Avdrav`;
    else document.title = `${song.title} · ${release.title} · Avdrav`;
  }, [release, song]);

  return (
    <PlayerProvider>
      <div className="page">
        <Header onShelf={!release} />
        {release ? <Gatefold release={release} track={track} /> : <Shelf />}
        {release ? null : <Footer />}
      </div>
      <Player />
    </PlayerProvider>
  );
}
