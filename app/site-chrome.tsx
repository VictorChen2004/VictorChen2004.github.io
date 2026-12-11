import Link from "next/link";

type SitePage = "home" | "research" | "experience" | "materials";

const navigation: { page: SitePage; href: string; label: string }[] = [
  { page: "home", href: "/#about", label: "About" },
  { page: "research", href: "/research/", label: "Research" },
  { page: "experience", href: "/experience/", label: "Experience" },
  { page: "materials", href: "/materials/", label: "Materials" },
];

export function SiteHeader({ current }: { current: SitePage }) {
  return (
    <header className="site-header">
      <a className="wordmark" href={current === "home" ? "#top" : "/#top"} aria-label="Victor Xucheng Chen — home">
        <span className="wordmark-mark" aria-hidden="true">VC</span>
        <span>Victor Xucheng Chen</span>
      </a>
      <nav className="nav-links" aria-label="Primary navigation">
        {navigation.map(({ page, href, label }) => (
          page === "home" ? (
            <a key={page} href={current === "home" ? "#about" : href} aria-current={current === page ? "page" : undefined}>
              {label}
            </a>
          ) : (
          <Link key={page} href={href} aria-current={current === page ? "page" : undefined}>
            {label}
          </Link>
          )
        ))}
      </nav>
      <a className="header-contact" href="mailto:xuchengchen@link.cuhk.edu.cn">
        Contact
      </a>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <div>
        <strong>Xucheng Chen</strong>
        <span>Victor Chen · 陈绪成</span>
      </div>
      <p>Economics · CUHK-Shenzhen</p>
      <div className="footer-links">
        <Link href="/privacy/">Privacy &amp; Analytics</Link>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
