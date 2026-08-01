import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-african-texture px-4 pt-36 pb-20">
      <div className="text-center">
        <p className="font-display text-7xl font-semibold text-gradient-gold">
          404
        </p>
        <h1 className="mt-4 font-display text-3xl font-semibold text-ivory">
          Página não encontrada
        </h1>
        <p className="mx-auto mt-3 max-w-md text-ivory/70">
          A página que você procura não existe ou foi movida. Volte para a
          página inicial para continuar navegando.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-3 text-sm font-semibold text-charcoal shadow-lg shadow-gold/20 transition-all hover:bg-ivory"
          >
            Voltar à página inicial
          </Link>
        </div>
      </div>
    </section>
  );
}
