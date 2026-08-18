"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Scissors, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetHeader,
} from "@/components/ui/sheet";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { cn } from "@/lib/utils";

const SECTION_IDS = [
  "home",
  "services",
  "barbers",
  "gallery",
  "reviews",
  "contact",
] as const;

function scrollToSection(id: string, close?: () => void) {
  close?.();
  setTimeout(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, 150);
}

export function Navbar() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = SECTION_IDS.map((id) => ({ id, label: t(id) }));

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border"
          : "bg-transparent border-b border-transparent",
      )}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 h-16 md:h-20 flex items-center justify-between">
        <button
          onClick={() => scrollToSection("home")}
          className="flex items-center gap-2 group"
        >
          <Scissors className="size-5 text-primary transition-transform group-hover:-rotate-12" />
          <span className="font-display text-lg tracking-wide">
            Forge<span className="text-primary">&</span>Fade
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="text-sm text-foreground/75 hover:text-primary transition-colors"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <LanguageSwitcher />
          <Button
            onClick={() => scrollToSection("booking")}
            className="ml-2"
          >
            {t("book")}
          </Button>
        </div>

        <div className="flex lg:hidden items-center gap-1">
          <LanguageSwitcher />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-card border-border w-72"
            >
              <SheetHeader>
                <SheetTitle className="font-display text-left">
                  Forge<span className="text-primary">&</span>Fade
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                {links.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id, () => setOpen(false))}
                    className="text-left py-3 text-base border-b border-border/60 text-foreground/85 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
                <Button
                  onClick={() =>
                    scrollToSection("booking", () => setOpen(false))
                  }
                  className="mt-4"
                >
                  {t("book")}
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
