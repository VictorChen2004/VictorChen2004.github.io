import type { Metadata } from "next";
import {
  ContactSection,
  HomeIntroduction,
  HonorsSection,
  ResearchInterestsSection,
  structuredData,
} from "./site-sections";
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
        <div className="home-honors">
          <HonorsSection />
        </div>
        <ResearchInterestsSection />
      </main>
      <SiteFooter />
    </>
  );
}
