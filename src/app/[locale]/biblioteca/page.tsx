import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { BookOpen, Headphones, PlayCircle, FileText, Library } from "lucide-react";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Biblioteca Digital",
  description:
    "Biblioteca digital do Instituto Ifá é Para Todos: áudios, artigos, vídeos e materiais sobre filosofia e teologia iorubá.",
};

const secoes = [
  {
    icon: Headphones,
    title: "Áudios",
    description:
      "Mais de 4 mil áudios sobre o culto tradicional iorubá, o maior arquivo da América Latina, disponível no Canal do Telegram.",
    cta: "Acessar Áudios",
    href: siteConfig.telegram,
  },
  {
    icon: BookOpen,
    title: "Cursos",
    description:
      "Aulas em vídeo e texto dos cursos livres gratuitos da Escola Superior de Ifá, com módulos e avaliações.",
    cta: "Ver Cursos",
    href: "/cursos",
  },
  {
    icon: PlayCircle,
    title: "Podcast",
    description:
      "Podcast Religião Tradicional Yorubá, com o Oluwo Ifagbaiyin Agboola, disponível no Spotify.",
    cta: "Ouvir Podcast",
    href: siteConfig.spotify,
  },
  {
    icon: FileText,
    title: "Artigos",
    description:
      "Artigos e conteúdos sobre a tradição, festivais, Odus e a filosofia yorubá.",
    cta: "Ler Artigos",
    href: "/blog",
  },
];

export default function BibliotecaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Biblioteca"
        title="Biblioteca Digital"
        description="O maior acervo de conteúdo sobre filosofia e teologia iorubá, com acesso totalmente gratuito."
        breadcrumb={[{ label: "Biblioteca", href: "/biblioteca" }]}
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {secoes.map((secao, i) => (
              <Reveal key={secao.title} delay={(i % 2) * 0.08}>
                <div className="flex h-full flex-col rounded-xl border border-gold/15 bg-brown-dark/40 p-8 transition-colors hover:border-gold/40">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 text-gold">
                    <secao.icon className="h-6 w-6" aria-hidden />
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-ivory">
                    {secao.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ivory/70">
                    {secao.description}
                  </p>
                  <div className="mt-6">
                    <Button
                      href={secao.href}
                      external={secao.href.startsWith("http")}
                      variant="outline"
                      size="sm"
                    >
                      {secao.cta}
                    </Button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-16 rounded-2xl border border-gold/15 bg-brown-dark/40 p-10 text-center">
              <Library className="mx-auto mb-4 h-10 w-10 text-gold" aria-hidden />
              <h2 className="font-display text-2xl font-semibold text-ivory">
                O conhecimento é para todos
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-ivory/70">
                Toda a biblioteca do Instituto é gratuita, reafirmando o
                compromisso com a difusão do conhecimento ancestral.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
