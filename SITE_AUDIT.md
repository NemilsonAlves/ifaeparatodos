# SITE_AUDIT — Instituto de Filosofia e Teologia Yorubá "Ifá é Para Todos"

> Documento de auditoria produzido por engenharia reversa do site atual.
> **Fonte de verdade:** https://ifaeparatodos.com.br/
> **Plataforma atual:** WordPress + Elementor/Web Builder + LearnDash + WooCommerce (membros)
> **Data da auditoria:** 2026-08-01

Este documento deve ser usado como base para a reconstrução completa do site.
Nenhuma página, imagem, texto ou rota real pode ficar de fora.

---

## 1. Inventário de URLs

### 1.1 Páginas institucionais (page-sitemap.xml)

| Slug | Página | Notas |
|---|---|---|
| `/` | Home | Hero, cursos, Telegram, festivais, redes, rodapé |
| `/cursos-livres/` | Cursos Livres | Grid de cursos + aviso de reformulação |
| `/quem-somos/` | Quem Somos | Missão, objetivos, números, família, mensagem |
| `/oluwo-ifagbaiyin/` | Oluwo Ifagbaiyin Agboola | Biografia + release completo |
| `/araba-akano-fasina-agboola/` | Àràbà Àkànó Fásínà Agboolà | Legado, Odù, história |
| `/familia-ajobi-agboola/` | Família Ajobi Agboola | Linhagem |
| `/iyanifa-ifakemi/` | Iyanifá Ifakemi | Biografia |
| `/criancas-no-ifa/` | Crianças no Ifá | Projeto social |
| `/festivais/` | Festivais | Galeria de festivais |
| `/festival-egungun/` | Festival Egungun | Festa tradicional |
| `/agenda-de-iniciacoes-e-atendimentos/` | Agenda | Agenda do Oluwo (post) |
| `/filme-egungun/` | Filme Egungun | Documentário |
| `/projeto-cem-idosos/` | Projeto Cem Idosos | Ação social |
| `/blog/` | Blog | Index de posts |
| `/social/` | Redes Sociais | Links |
| `/newsletter/` | Newsletter | Captura de e-mail |
| `/termos-de-uso/` | Termos de Uso | Legal |
| `/politicas-de-privacidade/` | Política de Privacidade | Legal |

### 1.2 Área do aluno / contas

- `/entrar/` — Login
- `/cadastre-se/` — Cadastro
- `/minha-conta/` — Minha conta (WooCommerce)
- `/login/`, `/registration/`, `/lost-password/`, `/membership-registration/`, `/membership-pricing/`, `/membership-thankyou/`, `/atualizacao-de-perfil/`, `/inscricao-de-alunos/`, `/cadastro-realizado-com-sucesso/`, `/relatorio/`

### 1.3 Posts reais (post-sitemap.xml)

- `/filme-egungun-minas/`
- `/filme-egungun-rio-de-janeiro/`
- `/oluwo-ifagbaiyin-lanca-podcast-no-spotfy/`
- `/entrevista-com-o-oluwo-ifagbayin-agboola-01-10-2024/`
- `/agenda-de-iniciacoes-e-atendimentos/` (também em posts, categoria "Agenda do Oluwo, Escola Superior de Ifá")

### 1.4 Categorias de posts

- `agenda`, `cultura`, `esi` (Escola Superior de Ifá), `festivais`, `filme`, `podcast`

### 1.5 Cursos reais (sfwd-courses-sitemap.xml) — base `/Cursos/`

1. `filosofia-e-teologia-ioruba-2` — 3 módulos × 16 aulas + avaliação final
2. `segredos-do-babalawo-i`
3. `ose-orisa`
4. `principios-do-awo`
5. `oriṣa-ogun`
6. `orixa-exu`
7. `comidas-para-orisa`
8. `obatala`
9. `yemoja`
10. `oriṣa-aje`
11. `orixa-orunmila`
12. `oriṣa-oya`
13. `iya-mi`
14. `religiao-tradicional-ioruba`
15. `curso-de-babalawo-iyanifa`
16. `omo-isan-egungu`
17. `abiku-agba-o-sobrevivente`
18. `consultando-ifa`
19. `oriṣa-ṣopona`
20. `oriṣa-ṣango`
21. `oriṣa-oṣoosi`
22. `orisa-osun`
23. `egungun-aberto`

### 1.6 Estrutura de aulas (exemplo — Filosofia e Teologia Iorubá)

- Módulo Inicial (16 aulas): Odùduwà; Conceitos básicos de Ifá; Ajogúns e Elénìnì; Cumprimento entre iniciados; O Bàbáláwo brasileiro; Honestidade, sacerdócio e verdade; Descoberta do Òrìṣà; Despreparo e perigo; Universo empresarial e os Òrìṣàs; Iniciação em Ifá sem mistérios; Vantagens de quem deve ser iniciado; Ifá e hierarquia; Orixás direitos e deveres; Bàbàláwo; Homem, o Sacerdote e o Deus; Dúvidas frequentes sobre Òrúnmìlá e Ifá.
- Módulo Intermediário (16 aulas): Água, Folha e Pedra; Colcha de Retalhos e o Ifá; Iniciação em Òrìṣà e Ifá; Educação no Àṣẹ; Ọṣẹ́fá; Ọṣẹ́fá e Ìtẹ́fá; Égún e Òkú; Ẹbọ; Àbíkú; Ìyá Mi e desinformação; Ìyá mi Òṣòròngà; A verdade sobre Egúngún; Iba Olódùmarè; Òrúnmìlá, Ògbóni, Edan, Ìtagbè; Ìwà-Pẹ̀lẹ́; Ìyá Òdù.
- Módulo Avançado (16 aulas): Odus (Iwori Ofun, Ogbe Ate, Ogbe Osa, Ofun Ose, Idin Ogbe, Ogbe Odi, Òtúrá-Rete, Òtúrà Ógbè, Ogbe Alara, Ose Otura, Otura Ogunda, Ogunda Rosun, Ogbe Bara, Ose Obara, Ogunda Bede, Ogbe Ogunda).
- Avaliação final.

---

## 2. Inventário de mídia (imagens reais)

### 2.1 Identidade / logo
- `https://ifaeparatodos.com.br/wp-content/uploads/2023/01/Ifa-e-para-todos-1.png` — Logo principal (header)
- `https://ifaeparatodos.com.br/wp-content/uploads/2021/04/Copia-de-Ifa-e-para-todos.png` — Logo login
- `https://ifaeparatodos.com.br/wp-content/uploads/2021/04/cropped-Design-sem-nome.png` — Favicon/cropped
- `https://ifaeparatodos.com.br/wp-content/uploads/2021/04/Design-sem-nome.png`

### 2.2 Home
- `2024/12/agenda-864x1080.jpeg` — Hero principal (agenda/festivais)
- `2021/08/WhatsApp-Image-2021-08-17-at-18.23.40.jpeg` — Card Cursos Gratuitos
- `2026/07/canal-do-telegram.jpeg` — Card Canal Telegram
- `2023/01/2.svg` — Ícone Festival de Egungun
- `2021/04/WhatsApp-Image-2021-04-19-at-21.53.21.jpeg` — Card Isese Day
- `2023/01/3.svg` — Ícone Festival de Osun
- `2021/05/whatsapp1-1080x1080.png` — Botão WhatsApp flutuante

### 2.3 Quem Somos
- `2022/01/opele-ifa-opele-ifa-rosario-de-ifa_MLB-F-4530490129_062013.jpg` — Opelê Ifá
- `2023/01/IFAKEMI-E-IFAGBAIYIN.png` — Oluwo + Iyanifá

### 2.4 Oluwo Ifagbaiyin
- `2023/08/Design-sem-nome-3.png` — Retrato do Oluwo
- `2023/01/IFAKEMI-E-IFAGBAIYIN.png` — Casal sacerdotal

### 2.5 Àràbà Àkànó Fásínà Agboolà
- `2021/04/WhatsApp-Image-2021-04-19-at-20.21.41.jpeg` — Retrato
- `2023/08/Araba_Akano_Fasina_Agboola_01-removebg-preview.png` — Retrato sem fundo
- `2023/06/Cartaz-Egungun-A-sabedoria-ancestral-da-familia-Agboola.jpg` — Cartaz Egungun

### 2.6 Iyanifá
- `2023/08/Copia-de-Design-sem-nome.png`

### 2.7 Crianças no Ifá
- `2021/08/WhatsApp-Image-2021-08-17-at-18.23.47-169x300.jpeg`
- `2021/08/WhatsApp-Image-2021-08-30-at-21.13.54-225x300.jpeg`
- `2021/08/WhatsApp-Image-2021-08-30-at-21.13.53-2-225x300.jpeg`
- `2021/08/WhatsApp-Image-2021-08-30-at-21.13.53-1-169x300.jpeg`

### 2.8 Festivais
- `2023/02/Imagem-do-WhatsApp-de-2023-02-21-as-16.01.56.jpg`
- `2021/04/WhatsApp-Image-2021-04-19-at-21.53.23-2.jpeg`
- `2021/04/WhatsApp-Image-2021-04-19-at-21.53.28-1.jpeg`

### 2.9 Projeto Cem Idosos
- `2021/07/projeto-cem-idosos.jpg`
- `2021/08/Imagem2.jpg` … `Imagem24.jpg` (série de fotos sociais)
- `2023/03/qrcode-pix.png` — Doação PIX
- `2021/05/WhatsApp-Image-2021-05-02-at-12.41.48-1-225x300.jpeg`
- `2021/05/WhatsApp-Image-2021-05-02-at-12.41.47-225x300.jpeg`
- `2022/04/WhatsApp-Image-2022-04-06-at-16.10.57-1-768x1024.jpeg`

### 2.10 Filme Egungun
- `2023/09/Oluwo-Ifagbaiyin-Agboola-Dirigido-por-Gilucci-Augusto.png` — Poster do filme
- `2023/09/WhatsApp-Image-2023-09-18-at-19.31.49-1080x1080.jpeg`

### 2.11 Podcast
- `2023/08/Podcast-Religiao-Tradicional-yoruba_Oluwo-Ifagbaiyin-Agboola.png` (e 1080x1080)

### 2.12 Capas de cursos
- `2021/04/Capa-Modulos-Ifa-e-Para-Todos-2.png` — Filosofia e Teologia
- `2022/06/22.png` — Segredos do Babalawo I
- `2021/04/WhatsApp-Image-2021-04-19-at-21.53.25-1.jpeg` — Ọ̀ṣẹ̀ Òrìṣà
- `2021/08/WhatsApp-Image-2021-08-17-at-18.23.40.jpeg` — Princípios do Awo
- `2023/09/Copia-de-...-Capa-Modulo-Egungun-210-×-297-mm.png` — Òrìṣà Ògún
- `2023/09/Copia-de-...-Capa-Modulo-Egungun-...svg` — Òrìṣà Èṣù
- `2024/03/comidas.png` — Comidas de Orixás
- `2024/03/obatala.png` — Obàtálá
- `2024/03/yemoja-1-e1755482452481.jpg` — Yemojá
- `2024/03/aje.png` — Ajé
- `2023/09/Copia-de-...-Capa-Modulo-Egungun-...-1.png` — Ọ̀rúnmìlà
- `2024/06/Copia-de-...-Capa-Modulo-Egungun-...-2.png` — Oyá
- `2023/10/Copia-de-...-Capa-Modulo-Egungun-...-Post-do-Instagram.png` — Iyá Mi
- `2024/05/17.png` — Ṣàngó
- `2021/04/WhatsApp-Image-2021-04-19-at-20.21.52.jpeg` — Ọ̀ṣun

---

## 3. Inventário de conteúdo

### 3.1 Home
- Saudação: "Seja bem vindo à família"
- Nome: "Oluwo Ifagbaiyin Agboola"
- CTAs: WhatsApp (agenda e consultas), Acessar Cursos, Saiba Mais
- Cards: Cursos Gratuitos ("Aprenda sobre orixás, comidas e filosofia e teologia iorubá"), Canal Telegram ("+4 mil áudios sobre o culto tradicional iorubá"), Festival de Egungun, Isese Day, Festival de Osun
- Redes: Facebook, Instagram, Telegram, YouTube, WhatsApp

### 3.2 Quem Somos
- Missão: "realizar a difusão da Religião Tradicional Yorubá (Culto à Òrúnmílà / Culto à Ifá), e seu fortalecimento no Brasil e no mundo. Religião com mais de 12.000 anos desde seu surgimento na África, trazida para o Brasil pelos ancestrais durante o tráfico de escravos."
- Objetivos (11 itens): acesso a consultas para crianças e idosos; divulgação do culto; desmistificar a iniciação de Bàbàláwo/Iyanifás no Brasil; aproximar iniciados; facilitar iniciações; promover cultura da Paz; preparar futuros Bàbàláwos; resgatar valores filosóficos/históricos; fortalecer identidade religiosa; organização nacional/internacional do Projeto IFÁ É PARA TODOS.
- Números: Cursos Gratuitos 0+; Alunos concluintes 0K; Satisfação 0% (placeholders no site atual — substituir por dados reais quando disponíveis)
- Citação: "Viva como se você fosse morrer amanhã. Aprenda como se você fosse viver para sempre."
- Família: Oluwo Ifagbaiyin (1º Bàbáláwo da história do Sul do Brasil, iniciado em 28/10/1960); Àràbà Àkànó Fásínà Agboolà; Família Ajobi Agboola
- Mensagem: "O propósito da educação é substituir uma mente vazia por uma mente aberta." — Oluwo Ifagbaiyin Agboola

### 3.3 Oluwo Ifagbaiyin (release completo — resumo)
- Nome: Gilmar Xavier de Oliveira; **Oluwo Ifágbaíyin Awolola Agboolà**
- Nasceu em 3 de outubro de 1956 (Porto Alegre/RS)
- Iniciado em 28 de outubro de 1960 (Soponnan e Obatala) com o pai
- 1969: iniciações (Esu, Osun, Osanyin)
- 1974: Forças Especiais do Exército Brasileiro
- 1981: Federação de Cultos Afro Brasileiro (RS) + início dos estudos de Ifá
- 1982: estudos de Yorubá; assessor de imprensa Afrobras
- 1983: PDT gaúcho; Centro Africano 13 de Junho (Porto Alegre)
- 1986-87: divulgação do culto na Argentina, Uruguai, Colômbia, Venezuela e Chile
- 1989: primeira sede do centro cultural (Viamão)
- 1990: professor assistente de Teologia (Faculdade Católica)
- 1991: iniciado nos segredos do culto a Egúngún
- 1992: INABRA; Gantois (Ìyálórìsà Edelzuita de Òṣàlá); INAEOSSTECAB
- 1993-95: Sindicato dos Sacerdotes; OSPRA; intercâmbio Brasil-Nigéria
- 1996: acordo de intercâmbio com a Nigéria; estudos com Àwó Ifá Adeleke Ajiyobiojo
- 2007-08: conselho de segurança de SC
- 2011: consagrado Bàbáláwo (Oluwo Oyeniyi Awolola Agboola, São Paulo); viagens à Nigéria; Festival de Orunmila (Lagos); Festival de Osun (Osogbo); renomeia centro para Egbe Ifá Agboola
- 2012: projeto **IFÁ É PARA TODOS** (fev/2012, SP→Porto Alegre); intercâmbio com a família Agboola (Nigéria)
- 2014: Oye de Apena Ogboni; Oye de Alaagba (Egúngún); 2.000 iniciações com o projeto
- 2015: sede do Egbe Ifá Agboola na Bahia
- 2016: divulgação no Uruguai; Dia Internacional da Criança no Ifá (20 de agosto)
- 2017: Ifá Nacional (PAIN); MABBB; Encontro Nacional de Umbanda, Ifá e Candomblé; Conselho Brasileiro de Ifá (presidência)
- 2018: **Escola Superior de Ifá (ESI)**; maior arquivo de áudios da América Latina (+3.000)
- 2019: reeleito; intercâmbio com a Princesa da Família Real de Osogbo (Iyalorisa Oladunni Osunbunmi Keshinro); Teologia na Estácio de Sá
- 2021: Instituto de Filosofia e Teologia Yoruba; Projeto Cem Idosos
- 2022: cursos presenciais; 33 novos Ojes (maior festa de Egungun da história); +500 iniciações em Osun
- 2023: +200 novos Omo Isan; Festival de Egungun (300 iniciações a custo zero)
- 2024: oito mil iniciações; título de **Ááre Awo** (chefe de todos os Babalawos da família Agboola no mundo); formação de administradores de filiais
- 2025: Conselho dos Chefes do Araba Awodiran Agboola (Odu Ika Ofun); sede própria da família no RJ
- Redes do Oluwo: Facebook, Instagram (@oluwo.ifagbaiyin), YouTube, Spotify, Twitter (@O_ifagbaiyin), Telegram, TikTok

### 3.4 Àràbà Àkànó Fásínà Agboolà
- Àràbà (sumo-sacerdote de Ifá) falecido em 14/09/1991; família originária de Osogbo; consultou Ifá em 1935 e mudou-se para Lagos (Ebute Metta)
- Odù: Ogbe Alara (Ogbe Otura)
- Filho do Olúwo Fásínà (Ogbe Di); neto do Olúwo Ifagbemi (Ogbe Meji); bisneto do Olúwo Fatoki (Ogbe Sa)
- Esposa: Ìyánifá Mojisola Olasinde Agboola (Odù Iretekàà)
- Filho: Àràbà Awódiran Agboolà (atual líder máximo; "este Ifá é hereditário")
- Legado no cinema (filme/documentário)

### 3.5 Contatos reais
- E-mail: administracao@ifaeparatodos.com.br
- Telefone: (11) 95478-5170
- WhatsApp agenda/consultas: 5521980821415
- WhatsApp atendimento: 5521970033735
- WhatsApp suporte aluno: 5511942270608
- Telegram: t.me/OluwoIfagbaiyin (primeira aula: t.me/OluwoIfagbaiyin/9586)
- Facebook: facebook.com/groups/696855900516924
- Instagram: instagram.com/ifa.paratodos
- YouTube: youtube.com/@BabalawoIfagbaiyinAgboola1935
- Spotify: open.spotify.com/show/7frfwVQRIOF3Oeo98s2QI6
- Google Maps (sede Bahia): maps.app.goo.gl/KR5M1ywYKSkcyF9U9

### 3.6 Endereços
- **Bahia (sede):** Rua José Firmino de Oliveira 189, Areia Branca, Lauro de Freitas
- **Rio de Janeiro (sede própria 2025):** Rua Ulisses Guimarães, 548, Lote 05 Quadra 48, Jardim Atlântico Oeste, Itaipuaçú, Maricá
- CNPJ: 35.540.717/0001-12

---

## 4. Componentes atuais

1. Header com logo + menu (Cursos, Quem Somos, Entrar, Cadastre-se, Consulta) — duplicado em mobile
2. Hero com imagem (agenda) e saudação
3. Cards de conteúdo (Cursos, Telegram, festivais)
4. Seção de redes sociais
5. Rodapé (endereços, copyright, Termos, Privacidade, crédito "Web Builder")
6. Botão WhatsApp flutuante
7. Cookie banner
8. Páginas de login/cadastro com logo
9. Bloqueio de conteúdo com login (LearnDash)

---

## 5. Fluxo do usuário atual

1. Home → conhece o Instituto, Oluwo, cursos, festivais
2. Cursos Livres → escolhe curso → redirecionado para área do aluno (login/cadastro)
3. Quem Somos → missão/objetivos/família
4. WhatsApp/Telegram → atendimento direto
5. Footer → endereços, termos, privacidade

---

## 6. Diagnóstico

- **Design:** datado (2015-2018), muito branco/azul/cinza, sem identidade africana, hierarquia fraca.
- **Narrativa:** inexistente; falta storytelling, autoridade e jornada do usuário.
- **SEO:** pouco conteúdo, sem páginas ricas (Ifá, Isese, Filosofia, Egúngún), blog quase vazio.
- **Conteúdo:** enorme riqueza (release do Oluwo, cursos, Odus) escondida em páginas profundas.
- **Acessibilidade:** contrastes e semântica insuficientes.
- **Tecnologia:** WordPress + LearnDash; necessidade de preservar acesso de alunos na migração.

---

## 7. Diretrizes de reconstrução

1. Reaproveitar TODO conteúdo e imagens acima.
2. Preservar a identidade (logo, nome, CNPJ, endereços, cores da marca).
3. Reconstruir UX/UI como portal institucional premium.
4. Migrar estrutura de cursos (módulos/aulas/avaliação) preservando login e progresso.
5. Redirecionar rotas antigas via 301 quando mudar slugs.
6. Paleta Yorubá: #121212, #2B2118, #4E342E, #8B5E34, #C89B3C, #D9C3A5, #F7F4ED, #355E3B, #8B2E1C.
7. Tipografia: Cormorant Garamond/Cinzel (títulos) + Inter (texto).
