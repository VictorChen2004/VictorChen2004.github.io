import type { Metadata } from "next";
import { ResearchSection } from "../site-sections";
import { SiteFooter, SiteHeader } from "../site-chrome";

export const metadata: Metadata = {
  title: "Research",
  description: "Research papers, work in progress, selected writing, and research assistant experience of Victor Xucheng Chen.",
  alternates: { canonical: "/research/" },
  openGraph: {
    title: "Research | Victor Xucheng Chen",
    description: "Research papers, work in progress, selected writing, and research assistant experience of Victor Xucheng Chen.",
    url: "/research/",
  },
};

export default function ResearchPage() {
  return (
    <>
      <SiteHeader current="research" />
      <main className="page-main" id="top">
        <ResearchSection />
      </main>
      <SiteFooter />
    </>
  );
}
