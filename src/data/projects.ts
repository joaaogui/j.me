export type ProjectKind = "Personal demo" | "Public tool";

export interface ProjectEntry {
  title: string;
  description: string;
  url: string;
  host: string;
  kind: ProjectKind;
}

export const projects: ProjectEntry[] = [
  {
    title: "Kingshot Account",
    description:
      "Personal Kingshot account dashboard with current kingdom and player stats.",
    url: "https://kingshot.joaog.site",
    host: "kingshot.joaog.site",
    kind: "Personal demo",
  },
  {
    title: "Clash Deck Advisor",
    description:
      "Personal Clash Royale report for one account. Collection-aware swaps that keep the deck's archetype.",
    url: "https://clash.joaog.site",
    host: "clash.joaog.site",
    kind: "Personal demo",
  },
  {
    title: "Brawl Account Coach",
    description:
      "Personal Brawl Stars dossier for one account: upgrades, trophy pushes, and a next-session plan.",
    url: "https://brawl.joaog.site",
    host: "brawl.joaog.site",
    kind: "Personal demo",
  },
  {
    title: "Listening Habits",
    description:
      "A decade of Last.fm scrobbles, read for obsessions, discovery, and how taste changes over time.",
    url: "https://lastfm.joaog.site",
    host: "lastfm.joaog.site",
    kind: "Public tool",
  },
  {
    title: "Verity",
    description:
      "Document checks that return a verdict in seconds instead of a pile of manual review.",
    url: "https://verity.joaog.site",
    host: "verity.joaog.site",
    kind: "Public tool",
  },
  {
    title: "YouTube Analyzer",
    description:
      "Channel and video performance, ranked by what actually got watched rather than by upload date.",
    url: "https://youtube.joaog.site",
    host: "youtube.joaog.site",
    kind: "Public tool",
  },
  {
    title: "Spotify Popularity",
    description: "Search an artist and see which tracks are carrying them right now.",
    url: "https://spotify.joaog.site",
    host: "spotify.joaog.site",
    kind: "Public tool",
  },
  {
    title: "IMDb Best Season",
    description: "Episode ratings rolled up so the best season of a show is obvious.",
    url: "https://imdb.joaog.site",
    host: "imdb.joaog.site",
    kind: "Public tool",
  },
];

export const PROJECTS = projects;
