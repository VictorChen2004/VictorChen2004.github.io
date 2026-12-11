import type { Metadata } from "next";
import { ExperienceSection } from "../site-sections";
import { SiteFooter, SiteHeader } from "../site-chrome";

export const metadata: Metadata = {
  title: "Experience",
  description: "Teaching, academic leadership, and student service of Victor Xucheng Chen.",
  alternates: { canonical: "/experience/" },
  openGraph: {
    title: "Experience | Victor Xucheng Chen",
    description: "Teaching, academic leadership, and student service of Victor Xucheng Chen.",
    url: "/experience/",
  },
};

export default function ExperiencePage() {
  return (
    <>
      <SiteHeader current="experience" />
      <main className="page-main" id="top">
        <ExperienceSection />
      </main>
      <SiteFooter />
    </>
  );
}
