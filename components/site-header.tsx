import Link from "next/link";
import { Menu, Search } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";

const navigation = [
  { href: "/learn", label: "Resources" },
  { href: "/projects", label: "Projects" },
  { href: "/archive", label: "Archive" },
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="wordmark" href="/" aria-label="UCD ElecSoc Resource Hub home">
          <BrandMark />
          <span>
            <strong>UCD ElecSoc</strong>
            <small>Resource Hub</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="button button-small button-orange header-resource-cta" href="/learn">
          <Search size={15} /> Search resources
        </Link>

        <details className="mobile-menu">
          <summary aria-label="Open navigation">
            <Menu size={21} />
          </summary>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
