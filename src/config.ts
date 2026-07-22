export interface SiteConfig {
  mode: 'demo' | 'production';
  canonicalUrl: string;
  brand: {
    name: string;
    developer: string;
    logo: string;
    favicon: string;
  };
  property: {
    name: string;
    status: string;
    description: string;
    tagline: string;
    location: string;
    city: string;
    specs: { label: string; value: string }[];
    differentials: { title: string; description: string; icon: string }[];
    media: { src: string; alt: string; type: 'photo' | 'render' | 'illustration'; caption: string }[];
    plants: { name: string; image: string; areas: string; description: string }[];
    commonAreas: string[];
    pointsOfInterest: { name: string; distance: string }[];
    conditions?: string;
    legalNotice?: string;
  };
  responsible: {
    name: string;
    credentials: string;
    logo?: string;
  };
  contact: {
    phone: string;
    whatsapp: string;
    email: string;
    formEndpoint?: string;
    bookingUrl?: string;
  };
  seo: { title: string; description: string; ogImage: string };
  analytics?: { googleId?: string };
  faq: { question: string; answer: string }[];
}

const config: SiteConfig = {
  mode: 'demo',
  canonicalUrl: 'https://imoveis-demo.vercel.app',
  brand: {
    name: 'Reserva das Palmeiras',
    developer: 'Construtora Demo Ltda.',
    logo: '/logo.svg',
    favicon: '/favicon.svg',
  },
  property: {
    name: 'Reserva das Palmeiras',
    status: 'Lançamento',
    description: 'Apartamentos de 2 e 3 dormitórios com lazer completo no coração do Jardim América. Um empreendimento que combina arquitetura contemporânea com áreas verdes preservadas.',
    tagline: 'Seu novo lar no Jardim América',
    location: 'Rua Exemplo, 500 — Jardim América, São Paulo',
    city: 'São Paulo, SP',
    specs: [
      { label: 'Dormitórios', value: '2 e 3' },
      { label: 'Área privativa', value: '52 a 78 m²' },
      { label: 'Suítes', value: '1 a 2' },
      { label: 'Vagas', value: '1 a 2' },
      { label: 'Unidades', value: '48' },
      { label: 'Andares', value: '12' },
      { label: 'Previsão de entrega', value: '2027/2028' },
    ],
    differentials: [
      { title: 'Arquitetura Contemporânea', description: 'Projeto assinado com fachada em vidro e painéis verdes.', icon: '🏛️' },
      { title: 'Lazer Completo', description: 'Piscina, academia, salão de festas, brinquedoteca e espaço gourmet.', icon: '🏊' },
      { title: 'Sustentabilidade', description: 'Sistema de reaproveitamento de água e energia solar.', icon: '🌱' },
      { title: 'Localização Premium', description: 'Próximo a shoppings, escolas, hospitais e parques.', icon: '📍' },
    ],
    media: [
      { src: '/media/fachada.jpg', alt: 'Fachada do empreendimento', type: 'render', caption: 'Vista frontal — imagem ilustrativa' },
      { src: '/media/salao.jpg', alt: 'Salão de festas', type: 'render', caption: 'Salão de festas — imagem ilustrativa' },
      { src: '/media/piscina.jpg', alt: 'Área da piscina', type: 'render', caption: 'Piscina — imagem ilustrativa' },
      { src: '/media/apto.jpg', alt: 'Sala de estar do apartamento decorado', type: 'illustration', caption: 'Apartamento decorado — ilustração' },
    ],
    plants: [
      { name: 'Planta 2 Dormitórios', image: '/plants/planta-2d.jpg', areas: '52 m²', description: '2 dormitórios, sala, cozinha, banheiro social e vaga.' },
      { name: 'Planta 3 Dormitórios', image: '/plants/planta-3d.jpg', areas: '68 m²', description: '3 dormitórios (1 suíte), sala, cozinha, banheiro social e 2 vagas.' },
      { name: 'Planta 3 Dormitórios Plus', image: '/plants/planta-3d-plus.jpg', areas: '78 m²', description: '3 dormitórios (2 suítes), sala ampla, cozinha, lavabo e 2 vagas.' },
    ],
    commonAreas: ['Piscina adulto e infantil', 'Academia equipada', 'Salão de festas', 'Brinquedoteca', 'Espaço gourmet', 'Playground', 'Salão de jogos', 'Horta comunitária'],
    pointsOfInterest: [
      { name: 'Shopping Jardim', distance: '5 min' },
      { name: 'Parque da Cidade', distance: '10 min' },
      { name: 'Estação de Metrô', distance: '8 min a pé' },
      { name: 'Hospital São Lucas', distance: '7 min' },
    ],
    conditions: 'Preços e condições comerciais sob consulta. Sujeito a alteração sem aviso prévio.',
    legalNotice: 'Imagens meramente ilustrativas. Este é um site de demonstração.',
  },
  responsible: {
    name: 'Construtora Demo Ltda.',
    credentials: 'CRECI/SP 123.456-D (Demonstração)',
  },
  contact: {
    phone: '(11) 97777-6666',
    whatsapp: '5511997776666',
    email: 'vendas@reservapalmeiras.demo',
  },
  seo: {
    title: 'Reserva das Palmeiras — Apartamentos no Jardim América | Construtora Demo',
    description: 'Apartamentos de 2 e 3 dormitórios com lazer completo no Jardim América. Pré-lançamento com condições especiais.',
    ogImage: '/og-image.jpg',
  },
  faq: [
    { question: 'Qual a previsão de entrega?', answer: 'A previsão é 2027/2028. Consulte nosso time para cronograma atualizado.' },
    { question: 'Aceitam financiamento?', answer: 'Sim, trabalhamos com os principais bancos. Nossa equipe acompanha todo o processo.' },
    { question: 'Quais são as opções de lazer?', answer: 'Piscina, academia, salão de festas, brinquedoteca, espaço gourmet e muito mais.' },
    { question: 'Têm unidades decoradas para visitar?', answer: 'Sim, agende uma visita pelo WhatsApp para conhecer o decorado.' },
  ],
};

export default config;