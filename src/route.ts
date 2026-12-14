import { useEffect, useState } from "react";
import { releases, type Release } from "./data/catalog";

export type Route =
  | { page: "shelf" }
  | { page: "gatefold"; slug: string; track: number };

export const shelfHref = () => "#/";
export const gatefoldHref = (slug: string, track?: number) =>
  track && track > 1 ? `#/r/${slug}/${track}` : `#/r/${slug}`;

export const findRelease = (slug: string): Release | undefined =>
  releases.find((r) => r.slug === slug);

/** `#/r/<slug>` and `#/r/<slug>/<n>` open a gatefold. Everything else is the shelf. */
export function parseRoute(hash: string): Route {
  const m = /^#\/r\/([^/]+)(?:\/(\d+))?\/?$/.exec(hash);
  if (!m) return { page: "shelf" };
  const release = findRelease(m[1]);
  if (!release) return { page: "shelf" };
  const n = m[2] ? Number(m[2]) : 1;
  const track = n >= 1 && n <= release.tracks.length ? n : 1;
  return { page: "gatefold", slug: release.slug, track };
}

const routeKey = (r: Route) => (r.page === "shelf" ? "shelf" : `${r.slug}/${r.track}`);

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseRoute(location.hash));

  useEffect(() => {
    const onChange = () => {
      const next = parseRoute(location.hash);
      setRoute((prev) => (routeKey(prev) === routeKey(next) ? prev : next));
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  // New screen: start at the top, unless the hash names a section (#singles, #about).
  useEffect(() => {
    const id = location.hash.startsWith("#/") ? "" : location.hash.slice(1);
    const section = id ? document.getElementById(id) : null;
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [route]);

  return route;
}
