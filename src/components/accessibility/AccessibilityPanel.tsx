"use client";

import { useEffect, useState } from "react";
import {
  Accessibility,
  Type,
  Contrast,
  MonitorPlay,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const CONTRAST_CLASS = "high-contrast";

export function AccessibilityPanel({
  tools,
  title,
  hint,
  fontSize,
  decreaseFont,
  increaseFont,
  contrast: contrastLabel,
  pauseAnimations,
  close,
}: {
  tools: string;
  title: string;
  hint: string;
  fontSize: string;
  decreaseFont: string;
  increaseFont: string;
  contrast: string;
  pauseAnimations: string;
  close: string;
}) {
  const [open, setOpen] = useState(false);
  const [contrast, setContrast] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle(CONTRAST_CLASS, contrast);
  }, [contrast]);

  const changeFont = (delta: number) => {
    const el = document.documentElement;
    const current = parseFloat(getComputedStyle(el).fontSize) || 16;
    const next = Math.min(22, Math.max(14, current + delta));
    el.style.fontSize = `${next}px`;
  };

  const toggleAnimations = () => {
    const el = document.documentElement;
    const current =
      getComputedStyle(el).getPropertyValue("--paused-animations").trim() ===
      "paused";
    el.style.setProperty("--paused-animations", current ? "" : "paused");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={tools}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="fixed bottom-6 left-6 z-[60] inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-brown-dark/95 text-gold shadow-lg shadow-black/40 backdrop-blur transition-colors hover:bg-gold hover:text-charcoal"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden />
        ) : (
          <Accessibility className="h-5 w-5" aria-hidden />
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={tools}
          className="fixed bottom-24 left-6 z-[60] w-72 rounded-xl border border-gold/20 bg-brown-dark/95 p-5 shadow-2xl shadow-black/60 backdrop-blur-md"
        >
          <h2 className="font-display text-lg font-semibold text-gold">
            {title}
          </h2>
          <p className="mt-1 text-xs text-ivory/60">{hint}</p>

          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-gold/10 bg-charcoal/50 p-3">
              <span className="flex items-center gap-2 text-sm text-ivory/85">
                <Type className="h-4 w-4 text-gold" aria-hidden />
                {fontSize}
              </span>
              <span className="flex gap-1">
                <button
                  type="button"
                  onClick={() => changeFont(-1)}
                  className="h-8 w-8 rounded-md border border-gold/30 text-sm text-ivory hover:bg-gold/10"
                  aria-label={decreaseFont}
                >
                  A−
                </button>
                <button
                  type="button"
                  onClick={() => changeFont(1)}
                  className="h-8 w-8 rounded-md border border-gold/30 text-sm text-ivory hover:bg-gold/10"
                  aria-label={increaseFont}
                >
                  A+
                </button>
              </span>
            </div>

            <button
              type="button"
              onClick={() => setContrast((v) => !v)}
              aria-pressed={contrast}
              className="flex w-full items-center justify-between rounded-lg border border-gold/10 bg-charcoal/50 p-3 text-sm text-ivory/85 transition-colors hover:bg-gold/10"
            >
              <span className="flex items-center gap-2">
                <Contrast className="h-4 w-4 text-gold" aria-hidden />
                {contrastLabel}
              </span>
              <span
                className={cn(
                  "h-5 w-9 rounded-full p-0.5 transition-colors",
                  contrast ? "bg-gold" : "bg-ivory/20"
                )}
                aria-hidden
              >
                <span
                  className={cn(
                    "block h-4 w-4 rounded-full bg-charcoal transition-transform",
                    contrast && "translate-x-4"
                  )}
                />
              </span>
            </button>

            <button
              type="button"
              onClick={toggleAnimations}
              className="flex w-full items-center justify-between rounded-lg border border-gold/10 bg-charcoal/50 p-3 text-sm text-ivory/85 transition-colors hover:bg-gold/10"
            >
              <span className="flex items-center gap-2">
                <MonitorPlay className="h-4 w-4 text-gold" aria-hidden />
                {pauseAnimations}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-1 w-full rounded-lg bg-gold py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-ivory"
            >
              {close}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
