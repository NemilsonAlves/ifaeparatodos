import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Termos de uso do site do Instituto de Filosofia e Teologia Yorubá Ifá é Para Todos.",
  robots: { index: false, follow: true },
};

export default function TermosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Termos de Uso"
        breadcrumb={[{ label: "Termos de Uso", href: "/termos" }]}
      />
      <section className="py-24">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-ivory/80 sm:px-6">
          <p>
            Ao acessar o site {siteConfig.fullName} (
            {siteConfig.url}), você concorda com os termos descritos abaixo. Se
            não concordar com estes termos, pedimos que não utilize o site.
          </p>
          <h2 className="font-display text-xl font-semibold text-ivory">
            1. Sobre o Instituto
          </h2>
          <p>
            O Instituto de Filosofia e Teologia Yorubá &quot;Ifá é Para
            Todos&quot;, CNPJ {siteConfig.cnpj}, é uma instituição dedicada à
            difusão da Religião Tradicional Yorubá, do culto à Òrúnmílà e à
            Ifá, e ao fortalecimento da tradição no Brasil e no mundo.
          </p>
          <h2 className="font-display text-xl font-semibold text-ivory">
            2. Conteúdo
          </h2>
          <p>
            Todo o conteúdo publicado neste site — textos, imagens, áudios e
            materiais de curso — tem caráter informativo, educacional e
            religioso. Os cursos gratuitos são oferecidos pela Escola Superior
            de Ifá (ESI), um projeto sem fins lucrativos mantido por trabalho
            voluntário.
          </p>
          <h2 className="font-display text-xl font-semibold text-ivory">
            3. Uso permitido
          </h2>
          <p>
            O conteúdo do site pode ser utilizado para fins pessoais e
            educacionais, respeitando a tradição e a identidade institucional.
            A reprodução comercial sem autorização é proibida.
          </p>
          <h2 className="font-display text-xl font-semibold text-ivory">
            4. Contato
          </h2>
          <p>
            Para dúvidas sobre estes termos, entre em contato pelo e-mail{" "}
            {siteConfig.email}.
          </p>
        </div>
      </section>
    </>
  );
}
