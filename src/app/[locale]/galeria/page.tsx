"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

const fotos = [
  { src: "/images/hero-agenda.jpeg", alt: "Agenda de festivais", wide: false },
  { src: "/images/oluwo-iyanifa.png", alt: "Oluwo Ifagbaiyin e Iyanifá Ifakemi", wide: false },
  { src: "/images/oluwo.png", alt: "Oluwo Ifagbaiyin Agboola", wide: false },
  { src: "/images/araba.jpeg", alt: "Àràbà Àkànó Fásínà Agboolà", wide: false },
  { src: "/images/cartaz-egungun.jpg", alt: "Cartaz Festival de Egúngún", wide: true },
  { src: "/images/isese.jpeg", alt: "Celebração Isese Day", wide: false },
  { src: "/images/telegram.jpeg", alt: "Canal do Telegram", wide: false },
  { src: "/images/cursos/egungun-festival.jpg", alt: "Festival de Egúngún", wide: true },
  { src: "/images/cursos/cem-idosos.jpg", alt: "Projeto Cem Idosos", wide: false },
  { src: "/images/cursos/osun.jpeg", alt: "Festival de Òṣun", wide: false },
  { src: "/images/cursos/festival-2.jpeg", alt: "Festival da tradição", wide: false },
  { src: "/images/cursos/festival-3.jpeg", alt: "Festival da tradição", wide: false },
  { src: "/images/cursos/crianca-1.jpeg", alt: "Criança no Ifá", wide: false },
  { src: "/images/cursos/crianca-2.jpeg", alt: "Criança no Ifá", wide: false },
  { src: "/images/cursos/crianca-3.jpeg", alt: "Criança no Ifá", wide: false },
  { src: "/images/cursos/crianca-4.jpeg", alt: "Criança no Ifá", wide: false },
  { src: "/images/filme-egungun.png", alt: "Filme Egúngún — Oluwo Ifagbaiyin", wide: false },
  { src: "/images/cursos/entrevista.jpg", alt: "Entrevista com o Oluwo", wide: true },
];

export default function GaleriaPage() {
  const [selected, setSelected] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setSelected(null);
  }, []);

  const open = (i: number) => {
    openButtonRef.current = document.activeElement as HTMLButtonElement;
    setSelected(i);
  };

  useEffect(() => {
    if (selected === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setSelected((v) => (v === null ? v : (v + 1) % fotos.length));
      if (e.key === "ArrowLeft") setSelected((v) => (v === null ? v : (v - 1 + fotos.length) % fotos.length));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected, close]);

  useEffect(() => {
    if (selected === null) openButtonRef.current?.focus();
  }, [selected]);

  return (
    <>
      <PageHeader
        eyebrow="Galeria"
        title="Galeria de Fotos"
        description="Momentos dos festivais, iniciações, projetos sociais e da vida da família Ajobi Agboola."
        breadcrumb={[{ label: "Galeria", href: "/galeria" }]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {fotos.map((foto, i) => (
              <button
                key={`${foto.src}-${i}`}
                type="button"
                onClick={() => open(i)}
                className={cn(
                  "group relative overflow-hidden rounded-xl border border-gold/15 focus-visible:outline-2 focus-visible:outline-gold",
                  foto.wide && "col-span-2 row-span-2"
                )}
                aria-label={`Ampliar foto: ${foto.alt}`}
              >
                <Image
                  src={foto.src}
                  alt={foto.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-charcoal/0 opacity-0 transition-all duration-300 group-hover:bg-charcoal/50 group-hover:opacity-100">
                  <ZoomIn className="h-8 w-8 text-gold" aria-hidden />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selected !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Visualização da imagem"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            type="button"
            ref={closeRef}
            onClick={close}
            aria-label="Fechar visualização"
            className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-charcoal"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
          <div
            className="relative max-h-[85vh] max-w-4xl overflow-hidden rounded-xl border border-gold/20"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={fotos[selected].src}
              alt={fotos[selected].alt}
              width={1200}
              height={900}
              className="h-auto w-full object-contain"
            />
            <p className="absolute bottom-0 left-0 right-0 bg-charcoal/80 px-4 py-3 text-sm text-ivory/85">
              {fotos[selected].alt}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
