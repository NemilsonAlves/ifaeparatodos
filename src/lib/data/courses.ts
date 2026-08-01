export type CourseCategoryValue =
  | "orisa"
  | "filosofia"
  | "sacerdocio"
  | "egungun"
  | "cultura";

export type Course = {
  slug: string;
  title: string;
  shortTitle?: string;
  description: string;
  image: string;
  category: CourseCategoryValue;
  badge?: string;
  url: string;
};

export type CourseCategory = {
  value: CourseCategoryValue;
  label: string;
};

const url = (slug: string) => `https://ifaeparatodos.com.br/Cursos/${slug}`;

export const courses: Course[] = [
  {
    slug: "filosofia-e-teologia-ioruba-2",
    title: "Filosofia e Teologia Iorubá",
    description:
      "Programa completo em 3 módulos com 48 aulas: da história da cultura iorubá à teologia profunda, Odus e tradição oral. Inclui avaliação final.",
    image: "/images/cursos/capa-filosofia-teologia.png",
    category: "filosofia",
    badge: "GRÁTIS",
    url: url("filosofia-e-teologia-ioruba-2"),
  },
  {
    slug: "principios-do-awo",
    title: "Princípios do Awo",
    description:
      "Filosofia e Teologia Iorubá — os fundamentos do conhecimento sacerdotal e a ética do culto tradicional.",
    image: "/images/cursos/principios-awo.jpeg",
    category: "filosofia",
    badge: "GRÁTIS",
    url: url("principios-do-awo"),
  },
  {
    slug: "segredos-do-babalawo-i",
    title: "Segredos do Babalawo I",
    description:
      "Aprofundamento sobre a função, os segredos e a responsabilidade do Bàbáláwo dentro da Religião Tradicional Yorubá.",
    image: "/images/cursos/segredos-babalawo.png",
    category: "sacerdocio",
    url: url("segredos-do-babalawo-i"),
  },
  {
    slug: "ose-orisa",
    title: "Ọ̀sẹ̀ Òrìṣà",
    description:
      "O culto semanal aos Òrìṣà, suas rezas, fundamentos e a prática do dia consagrado a cada divindade.",
    image: "/images/cursos/ose-orisa.jpeg",
    category: "orisa",
    badge: "GRÁTIS",
    url: url("ose-orisa"),
  },
  {
    slug: "orixa-orunmila",
    title: "Òrìṣà Ọ̀rúnmìlà",
    description:
      "Estudo do Òrìṣà da sabedoria, senhor do Ifá, sua história, fundamentos e o papel na adivinhação.",
    image: "/images/cursos/segredos-babalawo.png",
    category: "orisa",
    badge: "GRÁTIS",
    url: url("orixa-orunmila"),
  },
  {
    slug: "orixa-exu",
    title: "Òrìṣà Èṣù",
    description:
      "Desmistificando Èṣù: o mensageiro entre os mundos, sua importância na ritualística e na comunicação com os Òrìṣà.",
    image: "/images/cursos/principios-awo.jpeg",
    category: "orisa",
    badge: "GRÁTIS",
    url: url("orixa-exu"),
  },
  {
    slug: "oriṣa-ogun",
    title: "Òrìṣà Ògún",
    description:
      "O guerreiro do ferro e da tecnologia. História, mitos, fundamentos e a presença de Ògún no cotidiano.",
    image: "/images/cursos/segredos-babalawo.png",
    category: "orisa",
    badge: "GRÁTIS",
    url: url("oriṣa-ogun"),
  },
  {
    slug: "obatala",
    title: "Òrìṣà Obàtálá",
    description:
      "O grande ancestral criador. Estudo do Òrìṣà da paz, da criação e da pureza.",
    image: "/images/cursos/obatala.png",
    category: "orisa",
    badge: "GRÁTIS",
    url: url("obatala"),
  },
  {
    slug: "yemoja",
    title: "Òrìṣà Yemo̩já",
    description:
      "A mãe das águas, protetora dos filhos e das famílias. História, mitos e fundamentos do culto.",
    image: "/images/cursos/yemoja.jpg",
    category: "orisa",
    badge: "GRÁTIS",
    url: url("yemoja"),
  },
  {
    slug: "orisa-osun",
    title: "Òrìṣà Ọ̀ṣun",
    description:
      "A senhora das águas doces, do amor e da fertilidade. Profunda conexão com o Festival de Osun em Osogbo.",
    image: "/images/cursos/osun.jpeg",
    category: "orisa",
    url: url("orisa-osun"),
  },
  {
    slug: "oriṣa-oya",
    title: "Òrìṣà Oyá",
    description:
      "A dona dos ventos, das tempestades e dos espíritos. Energia, transformação e força feminina.",
    image: "/images/cursos/segredos-babalawo.png",
    category: "orisa",
    badge: "NOVO",
    url: url("oriṣa-oya"),
  },
  {
    slug: "oriṣa-aje",
    title: "Òrìṣà Ajé",
    description:
      "A divindade da prosperidade e da riqueza. Estudo do culto que abençoa o sustento e a abundância.",
    image: "/images/cursos/aje.png",
    category: "orisa",
    badge: "NOVO",
    url: url("oriṣa-aje"),
  },
  {
    slug: "comidas-para-orisa",
    title: "Comidas de Orixás",
    description:
      "Aprenda sobre as comidas votivas oferecidas aos Òrìṣà, seus significados e preparos dentro da tradição.",
    image: "/images/cursos/comidas.png",
    category: "cultura",
    badge: "GRÁTIS",
    url: url("comidas-para-orisa"),
  },
  {
    slug: "egungun-aberto",
    title: "Egúngún",
    description:
      "O culto aos ancestrais. História, tradição, fundamentos e os festivais da família Ajobi Agboola.",
    image: "/images/cursos/egungun-festival.jpg",
    category: "egungun",
    url: url("egungun-aberto"),
  },
  {
    slug: "iya-mi",
    title: "Ìyá Mi",
    description:
      "O estudo profundo de Ìyá Mi, as grandes mães ancestrais, e a desinformação em torno do tema.",
    image: "/images/cursos/segredos-babalawo.png",
    category: "sacerdocio",
    url: url("iya-mi"),
  },
  {
    slug: "consultando-ifa",
    title: "Consultando Ifá",
    description:
      "Aprenda como Ifá é consultado, o papel dos Odus e a prática da adivinhação tradicional.",
    image: "/images/cursos/principios-awo.jpeg",
    category: "sacerdocio",
    url: url("consultando-ifa"),
  },
  {
    slug: "curso-de-babalawo-iyanifa",
    title: "Curso de Babalawo e Iyanifá",
    description:
      "Formação voltada à preparação, conforme a tradição Yorubá, de futuros Bàbáláwos e Ìyánífás.",
    image: "/images/cursos/capa-filosofia-teologia.png",
    category: "sacerdocio",
    url: url("curso-de-babalawo-iyanifa"),
  },
  {
    slug: "omo-isan-egungu",
    title: "Omo Isan Egúngún",
    description:
      "O caminho dos filhos do culto de Egúngún — história, iniciação e os festivais da tradição.",
    image: "/images/cursos/egungun-festival.jpg",
    category: "egungun",
    url: url("omo-isan-egungu"),
  },
  {
    slug: "religiao-tradicional-ioruba",
    title: "Religião Tradicional Iorubá",
    description:
      "Visão geral do Isese: a religião tradicional Yorubá, seus princípios, festas e o culto aos Òrìṣà.",
    image: "/images/cursos/ose-orisa.jpeg",
    category: "cultura",
    url: url("religiao-tradicional-ioruba"),
  },
];

export const courseCategories: CourseCategory[] = [
    { value: "orisa", label: "Òrìṣà" },
    { value: "filosofia", label: "Filosofia & Teologia" },
    { value: "sacerdocio", label: "Sacerdócio" },
    { value: "egungun", label: "Egúngún" },
    { value: "cultura", label: "Cultura" },
  ];
