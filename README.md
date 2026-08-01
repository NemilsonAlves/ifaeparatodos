# Ifá é Para Todos — Instituto de Filosofia e Teologia Yorubá

Portal institucional premium reconstruído em **Next.js 16** (App Router), com
identidade visual inspirada na tradição Yorubá (terra, ouro, bronze, madeira,
palha) e todo o conteúdo e acervo fotográfico reaproveitados do site original
[ifaeparatodos.com.br](https://ifaeparatodos.com.br).

## Tecnologias

- **Next.js 16** + **React 19** + **TypeScript** (Turbopack, App Router, RSC)
- **Tailwind CSS 4** (design system via `@theme`)
- **Motion (Framer Motion)** para animações e scroll cinematográfico
- **GSAP** + ScrollTrigger (apenas na Hero, com parallax)
- **Lenis** para smooth scroll
- **Lucide** + ícones sociais customizados (SVG)
- **SEO completo**: metadata, Open Graph, JSON-LD (Schema.org), sitemap, robots, PWA

## Paleta (identidade Yorubá)

| Cor | Hex |
|---|---|
| Preto Carvão | `#121212` |
| Marrom Escuro | `#2B2118` |
| Marrom Terra | `#4E342E` |
| Bronze | `#8B5E34` |
| Ouro | `#C89B3C` |
| Areia | `#D9C3A5` |
| Marfim | `#F7F4ED` |
| Verde Folha | `#355E3B` |
| Vermelho Ocre | `#8B2E1C` |

Tipografia: **Cormorant Garamond** (títulos) + **Inter** (texto).

## Início rápido

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev      # servidor de desenvolvimento (Turbopack)
npm run build    # build de produção
npm run start    # servidor de produção
npm run lint     # ESLint (flat config)
```

## Estrutura

```
src/
├── app/                      # Rotas (App Router)
│   ├── layout.tsx            # Layout raiz, metadata, fontes
│   ├── page.tsx              # Home
│   ├── sitemap.ts            # Sitemap automático
│   ├── robots.ts             # Robots.txt
│   ├── manifest.ts           # PWA manifest
│   ├── instituto/            # Quem Somos, História
│   ├── oluwo/                # Biografia + linha do tempo
│   ├── araba/                # Àràbà Àkànó Fásínà
│   ├── familia/              # Família Ajobi Agboola
│   ├── iyanifa/              # Iyanifá Ifakemi
│   ├── criancas-no-ifa/      # Projeto Crianças no Ifá
│   ├── projeto-cem-idosos/   # Projeto Cem Idosos
│   ├── ifa/                  # O que é Ifá
│   ├── isese/                # O que é Isese
│   ├── filosofia/            # Filosofia Yorubá
│   ├── egungun/              # Culto aos ancestrais
│   ├── orixas/               # Lista + páginas dinâmicas [slug]
│   ├── cursos/               # Grid com busca e filtros
│   ├── eventos/              # Agenda e festivais
│   ├── biblioteca/           # Biblioteca digital
│   ├── galeria/              # Masonry + lightbox
│   ├── blog/                 # Artigos
│   ├── faq/                  # Perguntas frequentes
│   ├── contato/              # Contato
│   ├── aluno/                # Área do aluno
│   ├── termos/               # Termos de uso
│   └── privacidade/          # Política de privacidade
├── components/
│   ├── layout/               # Navbar, Footer, WhatsApp, BackToTop, Cookies
│   ├── sections/             # Hero
│   ├── courses/              # CourseCard
│   ├── ui/                   # Button, Reveal, PageHeader, Timeline, SectionHeading
│   └── icons/                # Ícones sociais
└── lib/
    ├── site.ts               # Dados institucionais (contatos, endereços)
    ├── data/                 # Cursos, timeline, Òrìṣà, eventos, FAQ
    └── utils.ts              # cn()
```

## Conteúdo reaproveitado do site original

- **22 cursos reais** (slugs e capas de `/Cursos/...`)
- **36 imagens do acervo** em `public/images/`
- **Release completo** do Oluwo Ifagbaiyin (1960–2025)
- Histórias do Àràbà, Família Ajobi Agboola, Iyanifá
- Contatos, endereços, CNPJ, WhatsApp e redes reais
- Aviso: **não altere a identidade institucional** (logo, nome, CNPJ, endereços)

## Fontes de mídia remota

O arquivo `next.config.ts` permite otimização de imagens do domínio
`ifaeparatodos.com.br`. Para adicionar mais imagens do acervo, use
`next/image` com o caminho local em `public/images` ou a URL remota completa.

## Deploy (Vercel)

```bash
npm run build
npx vercel
```

Ou importe o repositório na [Vercel](https://vercel.com). Não há
dependências de ambiente obrigatórias para o site estático; Supabase,
Cloudinary e MDX podem ser adicionados conforme a evolução do painel
administrativo.

## Expansão futura

- Painel administrativo (Supabase): cursos, eventos, artigos, biblioteca, galeria
- Área do aluno com progresso (migração do modelo LearnDash)
- Blog em MDX com rotas dinâmicas
- Internacionalização PT/EN
- Redirecionamentos 301 das rotas antigas do WordPress
