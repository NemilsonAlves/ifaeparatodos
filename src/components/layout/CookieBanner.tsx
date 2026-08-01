"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { localizedPath } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

export function CookieBanner({
  title,
  text,
  accept: acceptLabel,
  privacy,
  locale,
}: {
  title: string;
  text: string;
  accept: string;
  privacy: string;
  locale: Locale;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookies-accepted");
    if (!accepted) {
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookies-accepted", "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={title}
      className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-2xl rounded-xl border border-gold/20 bg-brown-dark/95 p-5 shadow-2xl shadow-black/60 backdrop-blur-md"
    >
      <p className="text-sm text-ivory/85">{text}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={accept}
          className="rounded-full bg-gold px-5 py-2 text-sm font-semibold text-charcoal transition-colors hover:bg-ivory"
        >
          {acceptLabel}
        </button>
        <Link
          href={localizedPath(locale, "/privacidade")}
          className="text-sm text-gold underline-offset-4 hover:underline"
        >
          {privacy}
        </Link>
      </div>
    </div>
  );
}
