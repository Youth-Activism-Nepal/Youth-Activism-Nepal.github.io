import type { Metadata } from "next";
import HomePageClient from "./HomePageClient";
import { buildMetadata } from "@/lib/seo";
import { STATIC_HOME_ITEMS } from "@/data/homeContent";

export const metadata: Metadata = buildMetadata({
    title: "Youth Activism Nepal",
    description:
        "Explore Youth Activism Nepal's mission, activities, youth leadership work, and community impact across Nepal.",
    path: "/",
    keywords: ["youth development Nepal", "Nepal nonprofit", "youth-led initiatives"],
});

// The home page sections are static for now (src/data/homeContent.ts).
// To switch back to the API-driven version (/data/Main, editable from the
// admin panel), render `<HomePageClient />` without the `staticItems` prop.
export default function Page() {
    return <HomePageClient staticItems={STATIC_HOME_ITEMS} />;
}
