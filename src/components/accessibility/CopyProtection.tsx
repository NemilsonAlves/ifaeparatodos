"use client";

import { useEffect } from "react";

export function CopyProtection({ message }: { message: string }) {
  useEffect(() => {
    const showToast = () => {
      let toast = document.getElementById("copy-protection-toast");
      if (!toast) {
        toast = document.createElement("div");
        toast.id = "copy-protection-toast";
        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");
        toast.style.cssText =
          "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);" +
          "background:#c89b3c;color:#121212;font-weight:600;font-size:14px;" +
          "padding:12px 20px;border-radius:999px;z-index:9999;box-shadow:0 8px 24px rgba(0,0,0,.5);" +
          "transition:opacity .3s ease;opacity:0;pointer-events:none;";
        document.body.appendChild(toast);
      }
      toast.textContent = message;
      requestAnimationFrame(() => {
        toast.style.opacity = "1";
      });
      clearTimeout((toast as HTMLDivElement & { _timer?: number })._timer);
      (toast as HTMLDivElement & { _timer?: number })._timer = window.setTimeout(
        () => {
          toast.style.opacity = "0";
        },
        2200
      );
    };

    const onCopy = (e: ClipboardEvent) => {
      e.preventDefault();
      showToast();
    };
    const onCut = (e: ClipboardEvent) => {
      e.preventDefault();
      showToast();
    };
    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        (e.ctrlKey || e.metaKey) &&
        ["c", "x", "s", "u"].includes(e.key.toLowerCase())
      ) {
        e.preventDefault();
        showToast();
      }
    };
    const onDragStart = (e: DragEvent) => {
      e.preventDefault();
      showToast();
    };

    document.addEventListener("copy", onCopy);
    document.addEventListener("cut", onCut);
    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("dragstart", onDragStart);

    return () => {
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("cut", onCut);
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("dragstart", onDragStart);
    };
  }, [message]);

  return null;
}
