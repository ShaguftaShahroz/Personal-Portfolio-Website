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
  { href: "/instagram", label: "Instagram", icon: true },
];

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "site-header--scrolled" : ""
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-serif text-lg font-semibold tracking-tight text-[var(--text)] transition-transform hover:scale-[1.02]"
        >
          {profile.firstName}
          <span className="text-[var(--accent)]">.</span>
        </Link>

        {/* Desktop */}
        <ul className="hidden items-center gap-6 md:flex">
          {links.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`nav-link link-underline text-sm font-medium transition-colors hover:text-[var(--text)] ${
                    active ? "text-[var(--accent-ink)]" : "text-[var(--text-muted)]"
                  }`}
                >
                  {link.icon ? (
                    <span className="inline-flex items-center gap-1.5">
                      <InstagramIcon className="h-3.5 w-3.5" />
                      {link.label}
                    </span>
                  ) : (
                    link.label
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/login"
            className="btn-spring hidden rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-1.5 text-sm font-medium text-[var(--text)] shadow-[var(--shadow-sm)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] sm:inline-flex"
          >
            Studio
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="btn-spring flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] md:hidden"
          >
            <span
              className={`block h-0.5 w-5 rounded-full bg-[var(--text)] transition-all duration-300 ${
                menuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded-full bg-[var(--text)] transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded-full bg-[var(--text)] transition-all duration-300 ${
                menuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`mobile-drawer md:hidden ${menuOpen ? "mobile-drawer--open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <ul className="flex flex-col gap-1 px-6 py-4">
          {links.map((link, i) => {
            const active = pathname === link.href;
            return (
              <li
                key={link.href}
                className="mobile-drawer-item"
                style={{ ["--item-index" as string]: i }}
              >
                <Link
                  href={link.href}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-lg font-medium transition-colors ${
                    active
                      ? "bg-[var(--accent-soft)] text-[var(--accent-ink)]"
                      : "text-[var(--text)] hover:bg-[var(--bg-sunken)]"
                  }`}
                >
                  {link.icon && <InstagramIcon className="h-5 w-5" />}
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li
            className="mobile-drawer-item mt-2 border-t border-[var(--border)] pt-3"
            style={{ ["--item-index" as string]: links.length }}
          >
            <Link
              href="/admin/login"
              className="flex items-center rounded-xl px-4 py-3 text-lg font-medium text-[var(--text-muted)] hover:bg-[var(--bg-sunken)]"
            >
              Studio
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
