"use client";

import { useTranslations } from "next-intl";
import { Scissors } from "lucide-react";
import type { SVGProps } from "react";

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M15 8h-2a2 2 0 0 0-2 2v10M9 13h4" />
      <circle cx="12" cy="12" r="9.5" />
    </svg>
  );
}

function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  );
}

export function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background px-5 md:px-8 py-10">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <div className="flex items-center gap-2 justify-center sm:justify-start">
            <Scissors className="size-4 text-primary" />
            <span className="font-display text-base">
              Forge<span className="text-primary">&</span>Fade
            </span>
          </div>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {t("tagline")}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {[InstagramIcon, FacebookIcon, XIcon].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="flex items-center justify-center size-9 rounded-md border border-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
            >
              <Icon className="size-4" />
            </a>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-6xl mt-6 pt-6 border-t border-border/60 text-center text-xs text-muted-foreground">
        © {year} Forge & Fade. {t("rights")}
      </div>
    </footer>
  );
}
