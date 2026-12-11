import type { Metadata } from "next";
import { MaterialsSection } from "../site-sections";
import { SiteFooter, SiteHeader } from "../site-chrome";

export const metadata: Metadata = {
  title: "Materials",
  description: "Paper readings, presentations, course reviews, lecture notes, and selected code shared by Victor Xucheng Chen.",
  alternates: { canonical: "/materials/" },
  openGraph: {
    title: "Materials | Victor Xucheng Chen",
    description: "Paper readings, presentations, course reviews, lecture notes, and selected code shared by Victor Xucheng Chen.",
    url: "/materials/",
  },
};

export default function MaterialsPage() {
  return (
    <>
      <SiteHeader current="materials" />
      <main className="page-main" id="top">
        <MaterialsSection />
      </main>
      <SiteFooter />
    </>
  );
}
