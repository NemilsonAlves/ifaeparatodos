export const siteConfig = {
  name: "Instituto de Filosofia e Teologia Yorubá",
  brand: "Ifá é Para Todos",
  fullName: "Instituto de Filosofia e Teologia Yorubá \"Ifá é Para Todos\"",
  url: "https://ifaeparatodos.com.br",
  cnpj: "35.540.717/0001-12",
  email: "administracao@ifaeparatodos.com.br",
  phone: "(11) 95478-5170",
  whatsappConsulta: "5521970033735",
  whatsappInstitucional: "5521980821415",
  whatsappSuporte: "5511942270608",
  telegram: "https://t.me/OluwoIfagbaiyin",
  telegramPrimeiraAula: "https://t.me/OluwoIfagbaiyin/9586",
  facebook: "https://www.facebook.com/groups/696855900516924",
  instagram: "https://www.instagram.com/ifa.paratodos/",
  instagramOluwo: "https://instagram.com/oluwo.ifagbaiyin",
  youtube: "https://www.youtube.com/@BabalawoIfagbaiyinAgboola1935",
  youtubeOluwo: "https://www.youtube.com/@OluwoIfagbaiyin/",
  spotify: "https://open.spotify.com/show/7frfwVQRIOF3Oeo98s2QI6",
  twitterOluwo: "http://twitter.com/O_ifagbaiyin",
  tiktokOluwo: "https://www.tiktok.com/@oluwoifagbaiyin",
  mapsBahia: "https://maps.app.goo.gl/KR5M1ywYKSkcyF9U9",
  addressBahia: {
    street: "Rua José Firmino de Oliveira 189",
    district: "Areia Branca",
    city: "Lauro de Freitas",
    state: "Bahia",
  },
  addressRio: {
    street: "Rua Ulisses Guimarães, 548, Lote 05 Quadra 48",
    district: "Jardim Atlântico Oeste, Itaipuaçú",
    city: "Maricá",
    state: "Rio de Janeiro",
  },
} as const;

export const whatsappLinks = {
  consulta: `https://wa.me/${siteConfig.whatsappConsulta}?text=${encodeURIComponent(
    "Olá, tudo bem? Vim do site, gostaria de agendar atendimento.."
  )}`,
  institucional: `https://wa.me/${siteConfig.whatsappInstitucional}?text=${encodeURIComponent(
    "Àbọ̀rú àbọ̀yé àbọ̀síṣẹ! Gostaria de maiores informações sobre agenda de festivais e consultas."
  )}`,
  suporte: `https://wa.me/${siteConfig.whatsappSuporte}`,
};
