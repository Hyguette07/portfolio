import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { navLinks, profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-display text-lg font-semibold">
              <span className="text-amber">{"{"}</span> {profile.githubHandle}{" "}
              <span className="text-steel">{"}"}</span>
            </p>
            <p className="mt-1 max-w-xs text-sm text-muted">
              Building reliable, user-centered systems — one repository at a time.
            </p>
            <div className="mt-4 flex gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-lg border border-line p-2 text-muted transition-colors hover:border-amber/60 hover:text-amber"
              >
                <GithubIcon className="size-4" aria-hidden />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-lg border border-line p-2 text-muted transition-colors hover:border-amber/60 hover:text-amber"
              >
                <LinkedinIcon className="size-4" aria-hidden />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="rounded-lg border border-line p-2 text-muted transition-colors hover:border-amber/60 hover:text-amber"
              >
                <Mail className="size-4" aria-hidden />
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.githubHandle}. All rights reserved.
          </p>
          <p className="font-mono">Designed &amp; built with Next.js and TypeScript.</p>
        </div>
      </div>
    </footer>
  );
}
