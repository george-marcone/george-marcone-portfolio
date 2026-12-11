import type { Metadata } from "next";
import { HomeView } from "../home-view";
import { content } from "../content";

const en = content.en;

export const metadata: Metadata = {
  title: en.title,
  description: en.description,
  alternates: { canonical: "/en", languages: { "pt-BR": "/", en: "/en", "x-default": "/" } },
  openGraph: {
    type: "profile",
    locale: "en_US",
    alternateLocale: ["pt_BR"],
    url: "/en",
    siteName: "George Marcone",
    title: en.title,
    description: en.description,
    firstName: "George",
    lastName: "Marcone",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `George Marcone — ${en.hero.role}` }],
  },
  twitter: { card: "summary_large_image", title: en.title, description: en.description, images: ["/og-image.png"] },
};

export default function HomeEn() {
  return <HomeView lang="en" />;
}
