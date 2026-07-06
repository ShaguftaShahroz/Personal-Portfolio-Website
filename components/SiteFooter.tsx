import Link from "next/link";
import { profile } from "@/data/portfolio";
import WaveDivider from "./WaveDivider";
import { GithubIcon, InstagramIcon, LinkedinIcon, MailIcon } from "./icons";

const roomLinks = [
  { href: "/work", label: "Work" },
  { href: "/travel", label: "Travel" },
  { href: "/journal", label: "Journal" },
  { href: "/instagram", label: "Instagram" },
];

const connectLinks = [
  { href: profile.socials.linkedin, label: "LinkedIn", external: true },
  { href: profile.socials.github, label: "GitHub", external: true },
  { href: profile.socials.instagram, label: "Instagram", external: true },
  { href: `mailto:${profile.email}`, label: "Email", external: true },
];

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <WaveDivider flip />

      <div className="site-footer-inner mx-auto max-w-5xl px-6 pb-12 pt-4">
        {/* CTA row */}
        <div className="mb-12 flex flex-col gap-6 border-b border-[var(--footer-border)] pb-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-2xl font-semibold text-[var(--footer-text)]">
              {profile.firstName}
              <span className="text-[var(--accent)]">.</span>
            </p>
            <p className="mt-1 text-sm text-[var(--footer-muted)]">
              Engineer, traveler, writer. Say hello sometime.
            </p>
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="btn-spring inline-flex items-center gap-2 self-start rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-md)] hover:bg-[var(--accent-ink)] sm:self-center"
          >
            <MailIcon className="h-4 w-4" />
            {profile.email}
          </a>
        </div>

        {/* Link columns */}
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <h3 className="section-label section-label--footer mb-4">Rooms</h3>
            <ul className="space-y-2">
              {roomLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="footer-link"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="section-label section-label--footer mb-4">Connect</h3>
            <ul className="space-y-2">
              {connectLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="section-label section-label--footer mb-4">Studio</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/admin/login" className="footer-link">
                  Write in the journal
                </Link>
              </li>
              <li>
                <Link href="/work#contact" className="footer-link">
                  Hire me / collaborate
                </Link>
              </li>
            </ul>
            <div className="mt-6 flex gap-2">
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="footer-icon-btn"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="footer-icon-btn"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <Link href="/instagram" aria-label="Instagram" className="footer-icon-btn">
                <InstagramIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <p className="footer-tagline mt-12 text-center font-serif text-lg italic text-[var(--footer-muted)]">
          Built with curiosity &amp; a warm cup of chai.
        </p>
        <p className="mt-3 text-center text-xs text-[var(--footer-subtle)]">
          &copy; {year} {profile.name}
        </p>
      </div>
    </footer>
  );
}
