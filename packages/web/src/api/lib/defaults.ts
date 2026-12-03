// Default site content. Only verified store facts are filled in; prices, ingredients
// and product photos are left for the administrator to register.

export const defaultSettings = {
  theme: {
    background: "#0B0B0E",
    surface: "#17171D",
    accent: "#F5B301",
    blue: "#1F6FEB",
    green: "#2DBE4E",
    red: "#E53935",
    yellow: "#FFD400",
    text: "#FFFFFF",
  },
  brand: {
    name: "Sorvetes Natuice",
    logoUrl: "/images/logo-natuice.png",
    tagline: "Felicidade em forma de sorvete!",
  },
  hero: {
    eyebrow: "Sorveteria · Ipiranga · São Paulo",
    title: "Felicidade em forma de sorvete!",
    subtitle:
      "Sorvetes, picolés, açaí e self-service por quilo, com venda direta da fábrica.",
    bannerUrl: "",
    primaryCta: "Conheça nosso cardápio",
    secondaryCta: "Visite nossa loja",
  },
  highlights: [
    { title: "Sorvetes", subtitle: "Massa, cones, copões e sundaes" },
    { title: "Picolés", subtitle: "Frutas, cremosos e paletas" },
    { title: "Açaí", subtitle: "Tradicional e com leite condensado" },
    { title: "Self-service", subtitle: "Monte o seu por quilo" },
  ],
  history: {
    title: "A história da Natuice",
    founded: "2004",
    city: "Piracicaba",
    text:
      "A Sorvetes Natuice foi fundada em 2004, na cidade de Piracicaba, e possui mais de duas décadas de atuação. A marca trabalha com variedade de sorvetes, picolés, açaí, paletas, sobremesas e produtos para levar.",
    concept: "Venda direta da fábrica, com preço de fábrica para o cliente.",
  },
  rating: {
    score: 4.7,
    total: 63,
    highlights: [
      "Atendimento cordial",
      "Variedade de produtos",
      "Bom custo-benefício",
      "Preço de fábrica",
    ],
    googleReviewsUrl: "",
  },
  store: {
    name: "Sorvetes Natuice",
    address: "Rua Xavier Curado, 239 - Ipiranga, São Paulo - SP, CEP 04210-100",
    phone: "(11) 2273-4912",
    phoneHref: "+551122734912",
    instagram: "natuiceipiranga",
    instagramUrl: "https://www.instagram.com/natuiceipiranga",
    hours: "Segunda a domingo, das 11h às 18h",
    openFrom: 11,
    openTo: 18,
    mapsQuery: "Rua Xavier Curado, 239 - Ipiranga, São Paulo - SP, 04210-100",
    nearby: "Próximo ao Museu do Ipiranga",
    activities: [
      "Atendimento presencial",
      "Venda de sorvetes",
      "Venda de picolés",
      "Açaí",
      "Self-service por quilo",
      "Produtos para levar",
    ],
  },
  specialLines: [
    { title: "Zero adição de açúcares", description: "Opções sem adição de açúcar." },
    { title: "Zero lactose", description: "Opções sem lactose." },
    { title: "Zero gordura", description: "Opções sem gordura." },
    { title: "Linha proteica", description: "Opções com foco em proteína." },
  ],
  selfService: {
    title: "Self-service por quilo",
    text: "Monte o seu próprio sorvete: escolha os sabores e depois os acompanhamentos.",
    steps: ["Escolha os sabores", "Adicione os acompanhamentos", "Pese e pague por quilo"],
    images: [] as string[],
  },
  pages: {
    menuTitle: "Cardápio digital",
    menuIntro: "Escolha seu favorito. Os preços são informados pela loja.",
    contactTitle: "Localização e contato",
  },
};

export type SiteSettings = typeof defaultSettings;

export const seedCategories = [
  { id: "cat-picoles", name: "Picolés", slug: "picoles", sortOrder: 1 },
  { id: "cat-sorvetes", name: "Sorvetes", slug: "sorvetes", sortOrder: 2 },
  { id: "cat-acai", name: "Açaí", slug: "acai", sortOrder: 3 },
  { id: "cat-especiais", name: "Linhas especiais", slug: "linhas-especiais", sortOrder: 4 },
];

const placeholder = "";

export const seedProducts = [
  { id: "p-picole-frutas", categoryId: "cat-picoles", name: "Picolés de frutas", sortOrder: 1, imageUrl: "/images/prod-picoles.png" },
  { id: "p-picole-cremoso", categoryId: "cat-picoles", name: "Picolés cremosos", sortOrder: 2 },
  { id: "p-paleta-mexicana", categoryId: "cat-picoles", name: "Paletas mexicanas", sortOrder: 3 },
  { id: "p-natufruit", categoryId: "cat-picoles", name: "Linha Natufruit", sortOrder: 4 },
  { id: "p-sorvete-massa", categoryId: "cat-sorvetes", name: "Sorvetes de massa", sortOrder: 1, featured: true, imageUrl: "/images/prod-sorvete-massa.png" },
  { id: "p-cone", categoryId: "cat-sorvetes", name: "Cones", sortOrder: 2, featured: true },
  { id: "p-copao", categoryId: "cat-sorvetes", name: "Copões", sortOrder: 3 },
  { id: "p-sundae", categoryId: "cat-sorvetes", name: "Sundaes", sortOrder: 4 },
  { id: "p-pote-15", categoryId: "cat-sorvetes", name: "Potes de 1,5 litro", sortOrder: 5 },
  { id: "p-pote-2", categoryId: "cat-sorvetes", name: "Potes de 2 litros", sortOrder: 6 },
  { id: "p-acai-trad", categoryId: "cat-acai", name: "Açaí tradicional", sortOrder: 1, featured: true, imageUrl: "/images/prod-acai.png" },
  { id: "p-acai-leite", categoryId: "cat-acai", name: "Açaí com leite condensado", sortOrder: 2, featured: true },
  { id: "p-acompanhamentos", categoryId: "cat-acai", name: "Acompanhamentos", sortOrder: 3 },
  { id: "p-mousse-coco", categoryId: "cat-especiais", name: "Mousse de coco", sortOrder: 1, featured: true },
  { id: "p-algodao", categoryId: "cat-especiais", name: "Algodão doce", sortOrder: 2, featured: true },
  { id: "p-melancia", categoryId: "cat-especiais", name: "Melancia", sortOrder: 3, featured: true },
  { id: "p-cone-tentacao", categoryId: "cat-especiais", name: "Cone tentação", sortOrder: 4, featured: true },
  { id: "p-copao-brigadeiro", categoryId: "cat-especiais", name: "Copão brigadeiro", sortOrder: 5, featured: true },
  { id: "p-sundae-baunilha", categoryId: "cat-especiais", name: "Sundae de baunilha", sortOrder: 6, featured: true },
].map((p) => ({
  description: placeholder,
  details: "",
  tags: "",
  price: null as string | null,
  imageUrl: null as string | null,
  active: true,
  featured: false,
  ...p,
}));
