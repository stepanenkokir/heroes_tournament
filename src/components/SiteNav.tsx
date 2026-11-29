"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type SiteNavItem = {
  href: string;
  label: string;
  accent?: boolean;
  /** Extra prefixes that also mark this item current, such as `/heroes` for ratings. */
  also?: string[];
};

function matches(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNav({ items, ariaLabel }: { items: SiteNavItem[]; ariaLabel: string }) {
  const pathname = usePathname();

  return (
    <nav className="site-nav" aria-label={ariaLabel}>
      {items.map((item) => {
        const current =
          matches(pathname, item.href) || (item.also?.some((href) => matches(pathname, href)) ?? false);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current ? "page" : undefined}
            className={`site-nav__link${item.accent ? " site-nav__link--accent" : ""}${
              current ? " site-nav__link--current" : ""
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
