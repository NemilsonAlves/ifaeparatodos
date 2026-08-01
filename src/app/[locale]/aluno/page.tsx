import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { GraduationCap, LogIn, UserPlus } from "lucide-react";

export const metadata: Metadata = {
  title: "Área do Aluno",
  description:
    "Acesse a área do aluno do Instituto Ifá é Para Todos: seus cursos, aulas, progresso e certificados.",
  robots: { index: false, follow: false },
};

export default function AlunoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Área do Aluno"
        title="Área do Aluno"
        description="Acesse seus cursos gratuitos, aulas e certificados da Escola Superior de Ifá."
        breadcrumb={[{ label: "Área do Aluno", href: "/aluno" }]}
      />

      <section className="py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col rounded-xl border border-gold/15 bg-brown-dark/40 p-8 text-center transition-colors hover:border-gold/40">
                <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold">
                  <LogIn className="h-7 w-7" aria-hidden />
                </div>
                <h2 className="font-display text-2xl font-semibold text-ivory">
                  Já sou aluno
                </h2>
                <p className="mt-3 flex-1 text-sm text-ivory/70">
                  Entre na plataforma para continuar seus cursos, acessar as
                  aulas e acompanhar seu progresso.
                </p>
                <div className="mt-6">
                  <Button
                    href="https://ifaeparatodos.com.br/entrar/"
                    external
                    className="w-full"
                  >
                    Entrar
                  </Button>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex h-full flex-col rounded-xl border border-gold/15 bg-brown-dark/40 p-8 text-center transition-colors hover:border-gold/40">
                <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold">
                  <UserPlus className="h-7 w-7" aria-hidden />
                </div>
                <h2 className="font-display text-2xl font-semibold text-ivory">
                  Criar conta gratuita
                </h2>
                <p className="mt-3 flex-1 text-sm text-ivory/70">
                  Cadastre-se gratuitamente e comece a estudar a filosofia e
                  teologia iorubá hoje mesmo.
                </p>
                <div className="mt-6">
                  <Button
                    href="https://ifaeparatodos.com.br/cadastre-se/"
                    external
                    variant="outline"
                    className="w-full"
                  >
                    Cadastre-se
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="mt-12 rounded-2xl border border-gold/15 bg-brown-dark/40 p-10 text-center">
              <GraduationCap className="mx-auto mb-4 h-10 w-10 text-gold" aria-hidden />
              <h2 className="font-display text-2xl font-semibold text-ivory">
                Cursos com acesso totalmente gratuito
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ivory/70">
                A Escola Superior de Ifá (ESI) é um projeto sem fins lucrativos
                mantido pelo trabalho voluntário. Todos os cursos e o acervo de
                conteúdo são gratuitos.
              </p>
              <div className="mt-6">
                <Button href="/cursos">Ver cursos</Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
