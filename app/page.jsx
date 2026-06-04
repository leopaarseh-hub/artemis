// app/page.jsx — Server Component
// Fetches Artworks + Portfolio from Sanity on the server and passes them
// to the client app. If Sanity isn't configured, these return [] and the
// client falls back to its embedded sample data.

import ArtemisApp from "./ArtemisApp";
import { getArtworks, getPortfolioProjects } from "@/sanity/client";

// Revalidate the cached data every 60 seconds (ISR).
export const revalidate = 60;

export default async function Page() {
  const [artworks, projects] = await Promise.all([
    getArtworks(),
    getPortfolioProjects(),
  ]);

  return <ArtemisApp artworks={artworks} projects={projects} />;
}
