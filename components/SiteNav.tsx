"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { InstagramIcon } from "./icons";

const links = [
  { href: "/work", label: "Work" },
  { href: "/travel", label: "Travel" },
  { href: "/journal", label: "Journal" },
];

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-serif text-lg font-semibold tracking-tight text-[var(--text)]"
        >
          {profile.firstName}
          <span className="text-[var(--accent)]">.</span>
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`link-underline text-sm font-medium transition-colors hover:text-[var(--text)] ${
                    active ? "text-[var(--accent-ink)]" : "text-[var(--text-muted)]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <a
          href={profile.socials.instagram}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-2 text-[var(--text-muted)] shadow-[var(--shadow-sm)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent-ink)]"
        >
          <InstagramIcon className="h-5 w-5" />
        </a>
      </nav>
    </header>
  );
}
