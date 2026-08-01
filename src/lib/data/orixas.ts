export type Orixa = {
  slug: string;
  name: string;
  role: string;
  description: string;
  elements: string[];
  courseSlug?: string;
};

export const orixas: Orixa[] = [
  {
    slug: "orunmila",
    name: "Ọ̀rúnmìlà",
    role: "O Òrìṣà da sabedoria e do destino",
    description:
      "Ọ̀rúnmìlà é o grande Òrìṣà da sabedoria, o testemunho da criação e aquele que detém o conhecimento de Ifá. É o senhor do oráculo, que orienta a humanidade sobre o seu destino (àkúnlẹ̀yàn). O culto a Ọ̀rúnmìlà é a base da Religião Tradicional Yorubá, também conhecida como culto à Ifá.",
    elements: ["Opele", "Ikin", "Ifá", "Até"],
    courseSlug: "orixa-orunmila",
  },
  {
    slug: "exu",
    name: "Èṣù",
    role: "O mensageiro entre os mundos",
    description:
      "Èṣù é o Òrìṣà mensageiro, o princípio do movimento e da comunicação. Longe das distorções, Èṣù é aquele que transporta as oferendas, abre os caminhos e garante o equilíbrio entre o Órun (mundo espiritual) e o Àiyé (mundo material). Todo culto começa por Èṣù.",
    elements: ["Fogo", "Movimento", "Comunicação", "Caminhos"],
    courseSlug: "orixa-exu",
  },
  {
    slug: "ogun",
    name: "Ògún",
    role: "O guerreiro do ferro e da tecnologia",
    description:
      "Ògún é o Òrìṣà do ferro, da guerra justa, do trabalho e da tecnologia. Ele é aquele que abre caminhos na mata, o patrono dos ferreiros, agricultores e de todos que transformam a matéria. Sua força representa a determinação e a luta pela justiça.",
    elements: ["Ferro", "Facão", "Mata", "Trabalho"],
    courseSlug: "oriṣa-ogun",
  },
  {
    slug: "obatala",
    name: "Obàtálá",
    role: "O grande ancestral da criação",
    description:
      "Obàtálá é o Òrìṣà da criação, da paz e da pureza. Considerado o grande ancestral, modelou a humanidade com o barro. É o Òrìṣà do branco, da sabedoria e da justiça, símbolo de paciência e do equilíbrio espiritual.",
    elements: ["Branco", "Paz", "Criação", "Justiça"],
    courseSlug: "obatala",
  },
  {
    slug: "yemoja",
    name: "Yemo̩já",
    role: "A mãe das águas",
    description:
      "Yemo̩já é a grande mãe, o Òrìṣà das águas que rege a maternidade, a proteção e a família. É a mãe de muitos Òrìṣà, aquela que acolhe, protege e cuida dos seus filhos com infinita ternura.",
    elements: ["Águas", "Maternidade", "Proteção", "Família"],
    courseSlug: "yemoja",
  },
  {
    slug: "osun",
    name: "Ọ̀ṣun",
    role: "A senhora das águas doces",
    description:
      "Ọ̀ṣun é o Òrìṣà das águas doces, do amor, da fertilidade e da prosperidade. Seu grande festival ocorre em Osogbo, na Nigéria — uma das maiores celebrações do mundo. Ọ̀ṣun representa o encanto, a doçura e o poder feminino.",
    elements: ["Águas doces", "Amor", "Fertilidade", "Prosperidade"],
    courseSlug: "orisa-osun",
  },
  {
    slug: "sango",
    name: "Ṣàngó",
    role: "O senhor dos raios",
    description:
      "Ṣàngó é o Òrìṣà do trovão, dos raios e da justiça. Grande guerreiro e rei, representa o poder, a coragem e a autoridade. Seus filhos são reconhecidos pela força e pelo senso de justiça.",
    elements: ["Raios", "Fogo", "Justiça", "Realeza"],
    courseSlug: "oriṣa-ṣango",
  },
  {
    slug: "oya",
    name: "Oyá",
    role: "A dona dos ventos e dos espíritos",
    description:
      "Oyá é o Òrìṣà dos ventos, das tempestades e dos espíritos dos mortos. É a guerreira que acompanha Ṣàngó, a que transforma e renova. Oyá representa a força da mudança e a coragem diante das transformações da vida.",
    elements: ["Ventos", "Tempestades", "Egúngún", "Transformação"],
    courseSlug: "oriṣa-oya",
  },
  {
    slug: "aje",
    name: "Ajé",
    role: "A divindade da prosperidade",
    description:
      "Ajé é a divindade da riqueza e da prosperidade. No culto tradicional, Ajé abençoa o trabalho, o sustento e a abundância, garantindo que as famílias e as comunidades prosperem em harmonia.",
    elements: ["Prosperidade", "Riqueza", "Abundância", "Sustento"],
    courseSlug: "oriṣa-aje",
  },
];

export const getOrixa = (slug: string) =>
  orixas.find((o) => o.slug === slug);
