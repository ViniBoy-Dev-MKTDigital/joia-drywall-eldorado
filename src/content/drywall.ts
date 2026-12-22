// Todos os textos da página de drywall. Para mudar o que aparece no site, edite aqui.
// Os componentes em src/components/sections só cuidam do layout.
import {
  CalendarCheck,
  ClipboardList,
  Layers3,
  MessageCircle,
  PackageCheck,
  PanelsTopLeft,
  Ruler,
  ShieldCheck,
  Sparkles,
  Store,
  Volume2,
  Zap,
  type LucideIcon,
} from "lucide-react";

type IconItem = { icon: LucideIcon; title: string; text: string };

export const hero = {
  tag: "Drywall em Contagem e região",
  title: "Paredes e forros de drywall sob medida",
  text: "Instalação de paredes divisórias e forros de drywall, com o material na nossa loja no Eldorado, em Contagem. Mande as medidas e receba o orçamento.",
  primaryCta: "Pedir orçamento no WhatsApp",
  secondaryCta: "Preencher formulário",
  checks: ["Orçamento sem compromisso", "Material e instalação no mesmo lugar"],
  // Imagem do topo. Se o arquivo não existir em public/images/, o topo aparece só com o texto.
  // imageKind "produto": foto centralizada ao lado do texto.
  // imageKind "figura": personagem de fundo transparente "em pé" sobre a faixa de benefícios.
  image: "/images/chapa-gesso-topo.webp",
  imageWidth: 640,
  imageHeight: 400,
  imageKind: "produto" as "produto" | "figura",
  imageAlt: "Chapas de gesso para drywall: standard, resistente à umidade e resistente ao fogo",
};

export const productsIntro = {
  title: "Materiais para drywall na loja",
  subtitle: "Tudo o que a sua obra precisa no Depósito Joia, no Eldorado.",
  cta: "Consultar no WhatsApp",
};

// Mosaico de produtos. Fotos em public/images/produtos/<nome>-<largura>.webp.
// tile: "grande" (quadrado grande), "larga" (faixa deitada 2×1) ou "pequena" (quadrado).
// O primeiro da lista deve ser o "grande"; depois a "larga" e as duas "pequena".
export type Product = {
  name: string;
  title: string;
  alt: string;
  tile: "grande" | "larga" | "pequena";
  widths: number[];
  whatsappMessage: string;
};

export const products: Product[] = [
  {
    name: "estruturas-metalicas",
    title: "Estruturas metálicas",
    alt: "Perfis metálicos para drywall: guia, montante, cantoneiras, canaletas e tabicas",
    tile: "grande",
    widths: [480, 900],
    whatsappMessage: "Olá! Vim pelo site e quero saber sobre estruturas metálicas para drywall.",
  },
  {
    name: "chapa-gesso",
    title: "Chapas de gesso",
    alt: "Chapas de gesso standard, resistente à umidade e resistente ao fogo",
    tile: "larga",
    widths: [640],
    whatsappMessage: "Olá! Vim pelo site e quero saber sobre chapas de gesso para drywall.",
  },
  {
    name: "placa-cimenticia",
    title: "Placas cimentícias",
    alt: "Pilha de placas cimentícias",
    tile: "pequena",
    widths: [460],
    whatsappMessage: "Olá! Vim pelo site e quero saber sobre placas cimentícias.",
  },
  {
    name: "fixacao-acessorios",
    title: "Fixação e acessórios",
    alt: "Buchas e parafusos de fixação para drywall",
    tile: "pequena",
    widths: [460, 860],
    whatsappMessage: "Olá! Vim pelo site e quero saber sobre fixação e acessórios para drywall.",
  },
];

export const galleryIntro = { title: "Nossos serviços" };

// Fotos reais de obras em public/images/servicos/, cada uma em duas larguras:
// <nome>-400.webp e <nome>-720.webp (proporção 3×4, em pé). Acrescente o nome aqui.
// Com a lista vazia, a seção não aparece.
export const gallery: { name: string; alt: string }[] = [
  { name: "parede-isolamento", alt: "Parede de drywall sendo montada com lã de isolamento acústico" },
  { name: "escritorio-estrutura", alt: "Estrutura metálica de drywall dividindo uma sala comercial" },
  { name: "painel-tv", alt: "Painel de TV em drywall com nichos iluminados" },
  { name: "parede-porta", alt: "Parede de drywall com vão de porta em um galpão" },
  { name: "estante-nichos", alt: "Estante de drywall com nichos e iluminação embutida" },
];

export const benefits: { icon: LucideIcon; label: string }[] = [
  { icon: PanelsTopLeft, label: "Paredes e forros sob medida" },
  { icon: PackageCheck, label: "Material na loja" },
  { icon: Ruler, label: "Orçamento por m²" },
  { icon: ShieldCheck, label: "Instalação especializada" },
];

export type Service = {
  icon: LucideIcon;
  title: string;
  text: string;
  items: string[];
  whatsappMessage: string;
};

export const servicesIntro = {
  title: "Escolha o tipo de serviço",
  subtitle: "O valor da mão de obra é calculado por m² e passado no orçamento.",
  note: "Placas, perfis, massa e parafusos você encontra na nossa loja. A gente orienta a quantidade.",
};

export const services: Service[] = [
  {
    icon: PanelsTopLeft,
    title: "Parede divisória",
    text: "Um quarto novo, escritório ou closet, sem obra de alvenaria.",
    items: [
      "Drywall simples: uma placa de cada lado",
      "Drywall dupla: duas placas de cada lado, mais resistente",
      "Opção com isolamento acústico",
      "Placas resistentes à umidade para banheiro e cozinha",
    ],
    whatsappMessage: "Olá! Vim pelo site e quero um orçamento de parede de drywall.",
  },
  {
    icon: Layers3,
    title: "Forro de drywall",
    text: "Teto com acabamento liso, ideal para valorizar a iluminação.",
    items: [
      "Forro liso, com acabamento contínuo",
      "Forro com tabica ou rebaixo",
      "Pronto para iluminação embutida",
    ],
    whatsappMessage: "Olá! Vim pelo site e quero um orçamento de forro de drywall.",
  },
];

export const processIntro = {
  title: "Como funciona",
  subtitle: "Do orçamento à parede pronta.",
};

export const steps: IconItem[] = [
  { icon: MessageCircle, title: "Chame no WhatsApp", text: "Mande as medidas, fotos e o tipo de serviço." },
  { icon: ClipboardList, title: "Receba o orçamento", text: "O valor da instalação e a lista de material do seu projeto." },
  { icon: Store, title: "Escolha o material", text: "Tem tudo na loja, com orientação sobre as quantidades." },
  { icon: CalendarCheck, title: "Instalação", text: "A gente agenda e instala no prazo combinado." },
];

export const whyIntro = {
  title: "Por que fazer drywall com o Depósito Joia",
  text: "Somos uma loja de material de construção no Eldorado. O material, a orientação e a equipe de instalação estão no mesmo lugar.",
  cta: "Conversar sobre o meu projeto",
};

export const reasons: IconItem[] = [
  { icon: Zap, title: "Mais rápido", text: "Sem esperar a cura da argamassa de uma parede de tijolo." },
  { icon: Sparkles, title: "Mais limpo", text: "Menos entulho de tijolo e cimento dentro de casa." },
  { icon: Volume2, title: "Mais conforto", text: "Isolamento acústico e térmico com o preenchimento certo." },
  { icon: Store, title: "Loja no bairro", text: "Material à mão e endereço fixo para você nos encontrar." },
];

// Depoimentos reais (Google, WhatsApp...). Com a lista vazia, a seção não aparece.
// Exemplo: { name: "Maria S.", service: "Parede divisória", text: "..." }
export const testimonials: { name: string; service: string; text: string }[] = [];

export const quoteIntro = {
  title: "Peça seu orçamento",
  text: "Preencha os dados e a mensagem abre pronta no WhatsApp. É só enviar.",
  button: "Enviar pelo WhatsApp",
  disclaimer: "Seus dados vão direto para a conversa no WhatsApp. Não guardamos nada no site.",
  consultantsLabel: "Converse diretamente com um de nossos consultores:",
  // Campos do formulário
  amountLabel: "Metragem aproximada (m²)",
  amountMessageLabel: "Metragem aproximada",
  amountPlaceholder: "Ex.: 3 m × 2,80 m",
  detailsLabel: "Mais alguma informação?",
  detailsPlaceholder: "Ex.: dividir o quarto, com porta",
};

export const serviceOptions = ["Parede divisória", "Forro de drywall", "Ainda não sei"];

export const faqIntro = { title: "Dúvidas frequentes" };

export const faqs: { question: string; answer: string }[] = [
  {
    question: "O material está incluso no orçamento?",
    answer: "O orçamento da instalação é só a mão de obra. Placas, perfis, massa e parafusos são comprados à parte, na nossa loja. A gente orienta a quantidade de material.",
  },
  {
    question: "Qual a diferença entre drywall simples e duplo?",
    answer: "Na parede simples, cada lado tem uma placa. Com duas placas de cada lado, a parede fica mais resistente e isola melhor o som.",
  },
  {
    question: "Drywall pode ser usado em banheiro ou cozinha?",
    answer: "Sim, com placas resistentes à umidade. Em áreas com contato direto com água, também é preciso impermeabilizar. A equipe orienta a escolha.",
  },
  {
    question: "Quanto tempo leva a instalação?",
    answer: "Depende da metragem, do acabamento e do local. Uma parede média costuma ficar pronta em cerca de um dia. O prazo do seu projeto vem no orçamento.",
  },
  {
    question: "Drywall aguenta TV e prateleira?",
    answer: "Sim, com as fixações certas. Para peso maior, a estrutura recebe reforço. Conte no orçamento o que vai pendurar.",
  },
  {
    question: "Dá para colocar isolamento acústico?",
    answer: "Sim. Dá para colocar lã de vidro ou lã de rocha dentro da parede para isolar melhor o som e o calor.",
  },
  {
    question: "Como faço para medir?",
    answer: "Para paredes, multiplique o comprimento pela altura. Para forros, o comprimento pela largura. Mande as medidas e, se puder, fotos pelo WhatsApp.",
  },
  {
    question: "Quais formas de pagamento vocês aceitam?",
    answer: "Pix, dinheiro e cartão. As condições são combinadas no orçamento.",
  },
];

export const finalCta = {
  title: "Tem as medidas? Já dá para começar",
  text: "Mande o tipo de serviço, a metragem e fotos do ambiente pelo WhatsApp.",
  button: "Chamar no WhatsApp",
  image: "/images/joia-final.webp",
  imageAlt: "Joia, mascote do Depósito Joia, fazendo sinal de positivo",
};
