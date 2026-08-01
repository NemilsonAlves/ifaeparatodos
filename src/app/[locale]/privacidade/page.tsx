import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Política de privacidade do site do Instituto de Filosofia e Teologia Yorubá Ifá é Para Todos.",
  robots: { index: false, follow: true },
};

export default function PrivacidadePage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Política de Privacidade"
        breadcrumb={[{ label: "Política de Privacidade", href: "/privacidade" }]}
      />
      <section className="py-24">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-ivory/80 sm:px-6">
          <p>
            A presente Política de Privacidade descreve como o {siteConfig.fullName} (
            {siteConfig.url}) coleta, utiliza e protege as informações dos
            visitantes.
          </p>
          <h2 className="font-display text-xl font-semibold text-ivory">
            1. Dados coletados
          </h2>
          <p>
            Coletamos apenas as informações necessárias ao funcionamento do
            site, como nome e e-mail no cadastro de alunos, além de dados
            anônimos de navegação (cookies) para melhorar a experiência.
          </p>
          <h2 className="font-display text-xl font-semibold text-ivory">
            2. Uso dos dados
          </h2>
          <p>
            Os dados são utilizados exclusivamente para acesso à área do aluno,
            comunicação institucional e melhoria dos serviços educacionais.
            Não vendemos nem compartilhamos dados pessoais com terceiros.
          </p>
          <h2 className="font-display text-xl font-semibold text-ivory">
            3. Cookies
          </h2>
          <p>
            Utilizamos cookies para garantir a melhor experiência de navegação.
            Ao continuar usando o site, você concorda com o uso de cookies.
          </p>
          <h2 className="font-display text-xl font-semibold text-ivory">
            4. Segurança
          </h2>
          <p>
            Adotamos medidas técnicas para proteger os dados dos usuários contra
            acesso não autorizado.
          </p>
          <h2 className="font-display text-xl font-semibold text-ivory">
            5. Contato
          </h2>
          <p>
            Para dúvidas sobre esta política, entre em contato pelo e-mail{" "}
            {siteConfig.email}.
          </p>
        </div>
      </section>
    </>
  );
}
