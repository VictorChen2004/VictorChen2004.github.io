import type { Metadata } from "next";
import Link from "next/link";
import { ContactSection, HomeIntroduction, structuredData } from "./site-sections";
import { SiteFooter, SiteHeader } from "./site-chrome";
import LegacySectionRedirect from "./legacy-section-redirect";

export const metadata: Metadata = {
  title: {
    absolute: "Victor Xucheng Chen | Economics Researcher at CUHK-Shenzhen",
  },
  description:
    "The academic website of Victor Xucheng Chen, also known as Victor Chen and Xucheng Chen, an economics student and researcher at CUHK-Shenzhen working across applied microeconomics, macroeconomics, labor, education, gender, development, and finance.",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <LegacySectionRedirect />
      <SiteHeader current="home" />
      <main id="top">
        <HomeIntroduction />
        <ContactSection />
        <nav className="page-directory" aria-label="Explore the website">
          <p>
            Please click <Link href="/research/">Research</Link> for papers and RA
            projects, <Link href="/experience/">Experience</Link> for teaching,
            leadership, and service, or <Link href="/materials/">Materials</Link>{" "}
            for presentations, course notes, and code.
          </p>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
