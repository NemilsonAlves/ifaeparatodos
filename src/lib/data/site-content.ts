export type Evento = {
  id: string;
  title: string;
  description: string;
  image: string;
  period: string;
  cta: string;
};

export const eventos: Evento[] = [
  {
    id: "egungun",
    title: "Festival de Egúngún",
    description:
      "O culto aos ancestrais e a maior celebração da família Ajobi Agboola. No Festival de Egúngún, os Ojes e Omo Isan homenageiam os antepassados que retornam para abençoar a comunidade.",
    image: "/images/cartaz-egungun.jpg",
    period: "Acompanhe a agenda anual",
    cta: "Saiba Mais",
  },
  {
    id: "isese",
    title: "Isese Day",
    description:
      "Celebração internacional da Religião Tradicional Yorubá. O Isese Day valoriza a ancestralidade, a identidade e a continuidade do culto aos Òrìṣà no Brasil e no mundo.",
    image: "/images/isese.jpeg",
    period: "Acompanhe a agenda anual",
    cta: "Saiba Mais",
  },
  {
    id: "osun",
    title: "Festival de Òṣun",
    description:
      "Inspirado no grande festival de Osogbo, na Nigéria, o Festival de Òṣun do Instituto celebra a senhora das águas doces com oferendas, cânticos e iniciações.",
    image: "/images/cursos/osun.jpeg",
    period: "Acompanhe a agenda anual",
    cta: "Saiba Mais",
  },
];

export const faqItems = [
  {
    question: "O que é a Religião Tradicional Yorubá (Isese)?",
    answer:
      "É a religião ancestral do povo Yorubá, com mais de 12.000 anos de história, que cultua Olódùmarè por meio dos Òrìṣà, dos ancestrais e do oráculo de Ifá. Foi trazida para o Brasil pelos nossos ancestrais africanos durante o tráfico de escravos.",
  },
  {
    question: "Os cursos do Instituto são realmente gratuitos?",
    answer:
      "Sim. A Escola Superior de Ifá (ESI) é um projeto sem fins lucrativos, mantido pelo trabalho voluntário, com acesso totalmente gratuito ao maior acervo de conteúdo sobre filosofia e teologia iorubá.",
  },
  {
    question: "Preciso me iniciar para estudar?",
    answer:
      "Não. Os cursos livres são abertos a todo público que queira ampliar seu conhecimento sobre o povo e os Òrìṣà iorubanos. A iniciação é um passo posterior, orientado por Ifá e pelo sacerdócio.",
  },
  {
    question: "Como posso agendar uma consulta?",
    answer:
      "As consultas são agendadas diretamente pelo WhatsApp institucional. Basta nos chamar e nossa equipe irá orientar sobre horários e procedimentos.",
  },
  {
    question: "Como funciona o Projeto Cem Idosos?",
    answer:
      "É um projeto social que distribui alimentos a idosos no município onde a Egbe Ifá Agboola está localizada, com ações também na Argentina e em outros estados do Brasil.",
  },
  {
    question: "Posso iniciar crianças no Ifá?",
    answer:
      "Sim. O Instituto facilita iniciações gratuitas de crianças, jovens, adultos e idosos, sob a orientação de Ifá. Criamos inclusive o Dia Internacional da Criança no Ifá, celebrado em 20 de agosto.",
  },
];
