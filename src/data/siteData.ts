export const WHATSAPP_NUMBER = '5528999415508';

export const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_URL =
  'https://wa.me/5528999415508?text=Ol%C3%A1,%20vim%20do%20Site%20e%20gostaria%20de%20realizar%20um%20pedido!';

export const IFOOD_URL =
  'https://www.ifood.com.br/delivery/cachoeiro-de-itapemirim-es/casa-da-torta-santo-antonio/16818caf-0025-42ec-b040-e2870405aeda?UTM_Medium=share.';

export const GOOGLE_MAPS_LINK = 'https://share.google/Sbw8ASXVmePCauLP5';

export const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Casa%20da%20Torta%20-%20Cachoeiro%20de%20Itapemirim&t=m&z=13&ie=UTF8&output=embed';

export const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/casadatorta.cachu',
  instagram: 'https://www.instagram.com/casadatorta.cachoeiro',
  kolmme: 'https://kolmme.com.br',
};

export const SITE_IMAGES = {
  heroTorta: '/src/assets/images/torta-salgada-Ss1Nthe009QVUsHa.webp',
  tortaMaionese: '/src/assets/images/torta-salgada-maionese-rj0oBquuYrxDuOjW.webp',
  tortaRequeijao: '/src/assets/images/torta-salgada-Ss1Nthe009QVUsHa.webp',
  miniSalgadinhos: '/src/assets/images/salgadinhos-GC9Tk8RfdCtTFIYV.webp',
  boloConfeitado: '/src/assets/images/bolo-casa-da-torta-DmO4rT4IkPaa5MJv.jpeg',
  pudim: '/src/assets/images/pudim-RxbMGWkHVd2KDtl9.webp',
  docinhos: '/src/assets/images/docinhos-ptf9BHOJWPOMtQMq.webp',
  sanduicheNatural: '/src/assets/images/sanduiche-natural-oVHsA637kCRR2sIR.webp',
  logoKolmmeBranca: '/src/assets/images/logo-agencia-kolmme-branca.png',
  logoOval: '/src/assets/images/casa-da-torta-logo-oval-Mwavj2r8L5GGZ4wY.png',
  logoRedonda: '/src/assets/images/logo-redonda-RiQeAtgvA1yfinao.png',
  cardapioNatal: '/src/assets/images/cardapio-de-natal-casa-da-torta-cachoeiro-de-itapemirim.png',
  novidadeBombomTravessa: '/src/assets/images/novidade-bombom-travessa-morango-uva-cachoeiro.jpeg',
  novidadeEmpadao: '/src/assets/images/novidade-empadao-frango-requeijao-cachoeiro.jpeg',
  novidadeManjarCoco: '/src/assets/images/novidade-manjar-de-coco-cachoeiro.png',
  novidadeTortaLimao: '/src/assets/images/novidade-torta-de-limao-cachoeiro.png',
  novidadeTortaMorango: '/src/assets/images/novidade-torta-de-morango-cachoeiro.png',
} as const;

// Altere para false após o Natal para remover o cardápio e voltar as imagens originais
export const SHOW_CHRISTMAS_MENU = true;

export const CHRISTMAS_MENU_DATA = {
  image: SITE_IMAGES.cardapioNatal,
  imageAlt: 'Cardápio de Natal Casa da Torta em Cachoeiro de Itapemirim',
  mobileKicker: 'Confira o nosso Cardápio de Natal',
};

export const HERO_DATA = {
  kicker: '11 anos de Tradição em Cachoeiro',
  titlePrefix: 'Tortas ',
  titleStrong: 'Salgadas',
  titleSuffix: ' e Mini Salgadinhos',
  description:
    'Recheio farto e tempero caseiro para sua festa ou reunião. Encomende com praticidade pelo WhatsApp.',
  whatsappCta: 'Faça seu pedido pelo WhatsApp',
  ifoodCta: 'Peça pelo Ifood',
  image: SITE_IMAGES.heroTorta,
  imageAlt: 'Tortas para encomendas em Cachoeiro de Itapemirim',
};

export const ABOUT_DATA = {
  kicker: 'Nossa Essência',
  title: 'Sabor Caseiro, Preparo Tradicional',
  description:
    'Há mais de 11 anos fazendo parte da história de Cachoeiro de Itapemirim. Do coração do bairro Santo Antônio, preparamos cada torta, bolo e salgadinho com ingredientes frescos, recheio farto e o verdadeiro sabor caseiro que atravessa gerações.',
  image: SITE_IMAGES.tortaMaionese,
  imageAlt: 'Torta em Cachoeiro de Itapemirim',
};

export interface SpecialtyItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageAnimation: 'slide-left' | 'rise' | 'slide-right';
  textAnimation: 'none' | 'rise' | 'slide-right';
}

export const SPECIALTIES_DATA = {
  kicker: 'Nossas Estrelas',
  title: 'Especialidades da Casa',
  subtitle:
    'Descubra os sabores que fazem da Casa da Torta a escolha perfeita para seus momentos especiais.',
  items: [
    {
      id: 'torta-maionese',
      title: 'Torta Salgada de Maionese',
      description:
        'Com camadas generosas de frango desfiado e maionese cremosa, um clássico irresistível.',
      image: SITE_IMAGES.tortaMaionese,
      imageAlt: 'Torta Salgada de Maionese em Cachoeiro de Itapemirim',
      imageAnimation: 'slide-left',
      textAnimation: 'none',
    },
    {
      id: 'torta-requeijao',
      title: 'Torta de Requeijão Cremoso',
      description:
        'O toque suave do requeijão artesanal que derrete na boca, combinando com diversos recheios.',
      image: SITE_IMAGES.tortaRequeijao,
      imageAlt: 'Torta Salgada de Requeijão em Cachoeiro de Itapemirim',
      imageAnimation: 'rise',
      textAnimation: 'rise',
    },
    {
      id: 'mini-salgadinhos',
      title: 'Mini Salgadinhos Crocantes',
      description:
        'Coxinhas, risoles e bolinhas de queijo, dourados e preparados no dia para sua festa.',
      image: SITE_IMAGES.miniSalgadinhos,
      imageAlt: 'Mini Salgadinhos em Cachoeiro de Itapemirim',
      imageAnimation: 'slide-right',
      textAnimation: 'slide-right',
    },
  ] satisfies SpecialtyItem[],
};

export interface DecemberNoveltyItem {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export const DECEMBER_NOVELTIES_DATA = {
  kicker: 'Edição Especial',
  title: 'Novidades de Dezembro',
  subtitle:
    'Delícias especiais de fim de ano preparadas sob encomenda. Clique em qualquer opção para pedir pelo WhatsApp.',
  items: [
    {
      id: 'torta-de-limao',
      title: 'Torta de Limão',
      image: SITE_IMAGES.novidadeTortaLimao,
      imageAlt: 'Torta de Limão artesanal em Cachoeiro de Itapemirim - Casa da Torta',
      whatsappMessage:
        'Olá, vim do Site e gostaria de saber mais sobre a Torta de Limão.',
    },
    {
      id: 'torta-de-morango',
      title: 'Torta de Morango',
      image: SITE_IMAGES.novidadeTortaMorango,
      imageAlt: 'Torta de Morango para festas em Cachoeiro de Itapemirim - Casa da Torta',
      whatsappMessage:
        'Olá, vim do Site e gostaria de saber mais sobre a Torta de Morango.',
    },
    {
      id: 'bombom-na-travessa',
      title: 'Bombom na Travessa',
      image: SITE_IMAGES.novidadeBombomTravessa,
      imageAlt: 'Doces de morango e uva em Cachoeiro de Itapemirim - Casa da Torta',
      whatsappMessage:
        'Olá, vim do Site e gostaria de saber mais sobre o Bombom na Travessa de morango e uva.',
    },
    {
      id: 'empadao-frango-requeijao',
      title: 'Empadão de Frango',
      image: SITE_IMAGES.novidadeEmpadao,
      imageAlt: 'Empadão de frango com requeijão em Cachoeiro de Itapemirim - Casa da Torta',
      whatsappMessage:
        'Olá, vim do Site e gostaria de saber mais sobre o Empadão de Frango.',
    },
    {
      id: 'manjar-de-coco',
      title: 'Manjar de Coco',
      image: SITE_IMAGES.novidadeManjarCoco,
      imageAlt: 'Manjar de coco com calda de ameixa em Cachoeiro de Itapemirim - Casa da Torta',
      whatsappMessage:
        'Olá, vim do Site e gostaria de saber mais sobre o Manjar de Coco.',
    },
  ] satisfies DecemberNoveltyItem[],
};

export interface ComplementaryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageSide: 'right' | 'left';
}

export const COMPLEMENTARY_DATA = {
  kicker: 'Para Festas Completas',
  title: 'Acompanhamentos Perfeitos',
  items: [
    {
      id: 'bolo-confeitado',
      title: 'Bolo Confeitado para Celebrar',
      description:
        'Bolos com glacê ou chantilly, decorados com carinho para adoçar seu aniversário.',
      image: SITE_IMAGES.boloConfeitado,
      imageAlt: 'Bolos confeitados em Cachoeiro de Itapemirim',
      imageSide: 'right',
    },
    {
      id: 'pudim',
      title: 'Pudim de Leite Condensado',
      description:
        'A sobremesa clássica com calda caramelizada, cremosa e irresistível.',
      image: SITE_IMAGES.pudim,
      imageAlt: 'Pudim em Cachoeiro de Itapemirim',
      imageSide: 'left',
    },
    {
      id: 'docinhos',
      title: 'Docinhos para Todos os Gostos',
      description:
        'Brigadeiros e beijinhos, a doçura que não pode faltar na sua festa.',
      image: SITE_IMAGES.docinhos,
      imageAlt: 'Docinhos para festa em Cachoeiro de Itapemirim',
      imageSide: 'right',
    },
    {
      id: 'sanduiche-natural',
      title: 'Sanduíche Natural Leve',
      description:
        'Opções saudáveis e saborosas para lanches e cafés da tarde, com recheios frescos.',
      image: SITE_IMAGES.sanduicheNatural,
      imageAlt: 'Sanduiche natural em Cachoeiro de Itapemirim',
      imageSide: 'left',
    },
  ] satisfies ComplementaryItem[],
};

export interface OccasionItem {
  number: string;
  title: string;
  description: string;
}

export const OCCASIONS_DATA = {
  kicker: 'Momentos Especiais',
  title: 'Ideal para Sua Ocasião',
  items: [
    {
      number: '01',
      title: 'Festas e Aniversários',
      description:
        'Tortas salgadas, salgadinhos, docinhos e bolos para aniversários, festas e outras ocasiões especiais.',
    },
    {
      number: '02',
      title: 'Reuniões e Empresas',
      description:
        'Opções pensadas para reuniões, cafés da tarde, encontros de equipe e aquele lanche especial no trabalho.',
    },
    {
      number: '03',
      title: 'Encomendas para o Dia a Dia',
      description:
        'Do lanche rápido à sobremesa, encontre opções fresquinhas para deixar qualquer momento do seu dia mais gostoso.',
    },
    {
      number: '04',
      title: 'Lanches em Família',
      description:
        'Para o café da tarde, uma visita inesperada ou aquele encontro que fica ainda melhor ao redor da mesa.',
    },
  ] satisfies OccasionItem[],
};

export const FINAL_CTA_DATA = {
  title: 'Sua Festa Começa Aqui!',
  description:
    'Pronto para levar o sabor caseiro da Casa da Torta para seu evento? Fale conosco pelo WhatsApp e faça seu pedido.',
  ctaLabel: 'Fazer Pedido Agora',
};

export const LOCATION_DATA = {
  kicker: 'Onde Estamos',
  title: 'Nossa Localização',
  address:
    'Avenida Jones dos Santos Neves, 181 - Santo Antônio, Cachoeiro de Itapemirim - ES, 29300-500',
  hoursHeading: 'Horário de atendimento',
  schedule: [
    { days: 'Segunda à Sexta', hours: '9:00 às 19:00' },
    { days: 'Sábado', hours: '9:00 às 16:00' },
  ],
};

export const FOOTER_DATA = {
  brandName: 'Casa da Torta',
  tagline: 'Melhor sabor, não há!',
  navLabel: 'Início',
  ordersLabel: 'Encomendas',
  addressLines: [
    'Av. Jones dos Santos Neves, 181 - Santo Antônio',
    'Cachoeiro de Itapemirim - ES, 29300-500',
    'WhatsApp: (28) 99941-5508',
    'Instagram: @casadatorta.cachoeiro',
  ],
  copyrightPrefix: '© 2026 Casa da Torta',
  copyrightSuffix: 'Todos os direitos reservados.',
  neighborhood: 'Santo Antônio - Cachoeiro de Itapemirim',
  agencyLogo: SITE_IMAGES.logoKolmmeBranca,
  agencyLogoAlt: 'Agência Kolmme',
};
