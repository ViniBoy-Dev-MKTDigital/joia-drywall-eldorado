import { createFileRoute } from '@tanstack/react-router';
import { ArrowDown, ArrowRight, Check, CheckCheck, Clock3, Gem, Layers3, MapPin, MessageCircle, MoveRight, PackageCheck, PanelsTopLeft, Ruler, ShieldCheck, Sparkles, Volume2, Wallet, Zap } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import sala from '@/assets/drywall-sala.asset.json';
import escritorio from '@/assets/drywall-escritorio.asset.json';

const whatsapp = 'https://wa.me/553133954832?text=' + encodeURIComponent('Olá! Quero um orçamento de drywall.');
const title = 'Instalação de Drywall | Paredes e Forros | Depósito Joia';
const description = 'Instalação profissional de drywall — paredes divisórias e forros. Mão de obra por m² + material na loja. Orçamento pelo WhatsApp.';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Index,
});

function WhatsApp({ children = 'Pedir orçamento pelo WhatsApp', className = '' }: { children?: React.ReactNode; className?: string }) {
  return <a className={`whatsapp-button ${className}`} href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={21} strokeWidth={1.8} /><span>{children}</span><ArrowRight size={18} /></a>;
}
function Brand() { return <a href="#inicio" className="brand" aria-label="Depósito Joia — início"><span className="brand-mark"><Gem size={30} strokeWidth={1.8} /></span><span><span className="brand-small">DEPÓSITO</span><strong>JOIA<span className="brand-dot">.</span></strong></span></a>; }
const faqs = [
  ['O material está incluso no preço?', 'Não. Os valores referem-se somente à mão de obra. Placas, perfis, massa e parafusos são adquiridos separadamente no Depósito Joia. No orçamento, orientamos a quantidade de material necessária.'],
  ['Qual a diferença entre drywall simples e dupla face?', 'Na parede simples, cada lado tem uma placa. Na opção com duas placas por lado, há mais resistência e possibilidade de melhor isolamento, conforme a composição do sistema.'],
  ['Drywall pode ser usado em banheiro ou cozinha?', 'Sim, com placas resistentes à umidade e um sistema adequado ao ambiente. Em áreas de contato direto com água, também é necessário prever a impermeabilização. Nossa equipe orienta a escolha.'],
  ['Quanto tempo leva a instalação?', 'O prazo depende da metragem, do acabamento e das condições do local. Uma parede média pode ser instalada em cerca de um dia; o prazo do seu projeto será informado no orçamento.'],
  ['Drywall é resistente?', 'Sim. Prateleiras, quadros e TVs exigem fixações adequadas. Para cargas mais pesadas, é necessário prever reforços na estrutura. Informe o uso desejado no orçamento.'],
  ['Posso colocar isolamento acústico?', 'Sim. É possível adicionar lã de vidro ou lã de rocha à estrutura para melhorar o isolamento acústico e térmico. O resultado depende do sistema escolhido.'],
  ['Como faço para medir?', 'Para paredes, multiplique comprimento × altura. Para forros, comprimento × largura. Envie as medidas e, se possível, fotos pelo WhatsApp para receber orientação.'],
  ['Quais são as formas de pagamento?', 'Aceitamos Pix, dinheiro e cartão. Consulte as condições diretamente com a loja.'],
];

function Index() {
  return <>
    <header className="site-header" id="inicio"><div className="container header-inner"><Brand /><span className="header-location"><MapPin size={16} /> Eldorado, Contagem – MG</span><a className="header-contact" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Fale com a Joia <ArrowRight size={16} /></a></div></header>
    <main>
      <section className="hero">
        <img src={sala.url} alt="Ambiente ilustrativo com forro de drywall e iluminação embutida" width={1792} height={1008} fetchPriority="high" className="hero-photo" />
        <div className="hero-shade" />
        <div className="container hero-inner"><div className="hero-copy">
          <div className="eyebrow hero-eyebrow"><span /> SEU AMBIENTE, NOVAS POSSIBILIDADES</div>
          <h1>Drywall profissional.<br />Seu espaço,<br /><em>do seu jeito.</em></h1>
          <p>Paredes divisórias e forros sob medida, com instalação profissional e todo o material na nossa loja.</p>
          <WhatsApp />
          <div className="hero-note"><CheckCheck size={16} /> Envie as medidas. A gente cuida do resto.</div>
          <div className="hero-benefits"><span><ShieldCheck size={19} /> Instalação especializada</span><span><Ruler size={19} /> Orçamento por m²</span></div>
        </div><div className="hero-image-label"><Sparkles size={15} /> Inspiração para o seu próximo ambiente</div></div>
      </section>
      <div className="trust-strip"><div className="container trust-inner"><span><PanelsTopLeft /> Paredes e forros sob medida</span><span><PackageCheck /> Material e instalação em um só lugar</span><span><MapPin /> Depósito Joia, em Contagem</span></div></div>
      <section className="section prices" id="valores"><div className="container">
        <div className="section-heading"><span className="eyebrow">PLANEJE SUA TRANSFORMAÇÃO</span><h2>Valores transparentes.<br className="mobile-break" /> Sem surpresa.</h2><p>Mão de obra por m². O material você encontra no Depósito Joia.</p></div>
        <div className="demo-label"><span /> TABELA ILUSTRATIVA · VALORES FICTÍCIOS</div>
        <div className="price-grid">
          <article className="price-card"><div className="price-card-top"><span className="icon-box"><PanelsTopLeft size={27} /></span><span className="service-label">NOVOS ESPAÇOS</span></div><h3>Parede divisória</h3><p>Um novo quarto, escritório ou closet.<br />Divida ambientes sem a obra de alvenaria.</p><div className="price-row"><span>Drywall simples<small>1 placa por lado</small></span><strong>R$ 75<span>,00</span><small>/m²</small></strong></div><div className="price-row"><span>Drywall dupla face<small>2 placas por lado</small></span><strong>R$ 95<span>,00</span><small>/m²</small></strong></div><a href={whatsapp} className="price-link" target="_blank" rel="noopener noreferrer">Orçar minha parede <ArrowRight size={18} /></a></article>
          <article className="price-card"><div className="price-card-top"><span className="icon-box"><Layers3 size={27} /></span><span className="service-label">UM NOVO ACABAMENTO</span></div><h3>Forro de drywall</h3><p>Um teto com acabamento elegante.<br />Ideal para valorizar a iluminação do ambiente.</p><div className="price-row"><span>Forro liso<small>Acabamento contínuo</small></span><strong>R$ 65<span>,00</span><small>/m²</small></strong></div><div className="price-row"><span>Forro com tabica<small>Com tabica ou rebaixo</small></span><strong>R$ 85<span>,00</span><small>/m²</small></strong></div><a href={whatsapp} className="price-link" target="_blank" rel="noopener noreferrer">Orçar meu forro <ArrowRight size={18} /></a></article>
        </div>
        <div className="material-notice"><PackageCheck size={25} /><div><strong>Mão de obra e material: cada um no seu lugar.</strong><p>O material não está incluso. Placas, perfis, massa e parafusos são adquiridos separadamente na loja. Nossa equipe orienta a quantidade necessária.</p></div></div>
        <div className="price-example"><Ruler size={20} /><p><strong>Na prática:</strong> uma parede de 3 m × 2,80 m = 8,4 m².<br className="mobile-break" /> Neste exemplo, <strong>R$ 630,00 de mão de obra.</strong> <span>Material não incluso. Valor fictício.</span></p></div>
        <div className="section-cta"><WhatsApp>Quero saber o valor do meu projeto</WhatsApp><small>Os valores acima são fictícios. Consulte os preços reais pelo WhatsApp.</small></div>
      </div></section>
      <section className="section advantages"><div className="container"><div className="section-heading"><span className="eyebrow">MENOS OBRA. MAIS POSSIBILIDADES.</span><h2>Por que escolher drywall?</h2><p>Uma maneira prática de repensar seu espaço.</p></div><div className="benefit-grid">{[
        { icon: Zap, title: 'Mais rápido', text: 'Instalação prática, sem esperar a cura da argamassa de uma parede de alvenaria.' },
        { icon: Sparkles, title: 'Mais limpo', text: 'Menos entulho de tijolo e cimento. Uma obra mais organizada no seu ambiente.' },
        { icon: Volume2, title: 'Mais conforto', text: 'Possibilidade de isolamento acústico e térmico com o preenchimento adequado.' },
        { icon: Wallet, title: 'Melhor aproveitamento', text: 'Construção leve, com menos desperdício e mais flexibilidade para seu projeto.' },
      ].map(item => <article className="benefit-card" key={item.title}><span className="benefit-icon"><item.icon size={25} /></span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>
      <section className="section process"><div className="container"><div className="section-heading"><span className="eyebrow">SIMPLES DO INÍCIO AO FIM</span><h2>Do orçamento à parede pronta.</h2><p>Você imagina. A Joia ajuda a transformar.</p></div><div className="steps">{[
        ['Fale com a gente', 'Envie as medidas, fotos e o tipo de serviço pelo WhatsApp.'], ['Receba o orçamento', 'Conheça o valor da instalação e a lista de materiais do seu projeto.'], ['Escolha o material', 'Encontre tudo na loja, com orientação sobre as quantidades.'], ['Hora de transformar', 'Agendamos a instalação e colocamos seu projeto em prática.'],
      ].map(([name, text], i) => <article className="step" key={name}><span className="step-number">0{i + 1}</span><h3>{name}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="section one-place"><div className="container one-place-grid"><div className="store-visual"><img src={escritorio.url} alt="Inspiração de escritório separado por uma parede de drywall" width={1472} height={1104} loading="lazy" /><div className="visual-caption"><Gem size={24} /><div><strong>Seu projeto começa na Joia.</strong><span>Material + orientação + instalação</span></div></div></div><div className="one-place-copy"><span className="eyebrow">POR QUE O DEPÓSITO JOIA?</span><h2>Tudo em um só lugar.<br /><span>Do material ao acabamento.</span></h2><p>Não precisa complicar sua obra. Conte com a loja e com a equipe de instalação para tirar sua ideia do papel.</p><ul>{['Mão de obra e material na mesma empresa', 'Orçamento por m², claro e detalhado', 'Equipe especializada em drywall', 'Orientação para a quantidade de material', 'Placas standard e resistentes à umidade', 'Instalação prática e organizada'].map(text => <li key={text}><Check size={17} />{text}</li>)}</ul><WhatsApp>Vamos conversar sobre seu projeto</WhatsApp></div></div></section>
      <section className="section gallery-section"><div className="container"><div className="gallery-heading"><div><span className="eyebrow">IDEIAS QUE GANHAM FORMA</span><h2>Imagine as possibilidades.</h2></div><p>Novos ambientes. Novos acabamentos.<br />O mesmo espaço, um novo olhar.</p></div><div className="gallery"><figure><img src={escritorio.url} width={1472} height={1104} loading="lazy" alt="Divisória de drywall criando um escritório" /><figcaption><span>Parede divisória</span><strong>Um espaço só seu.</strong><ArrowRight size={20} /></figcaption></figure><figure><img src={sala.url} width={1792} height={1008} loading="lazy" alt="Forro de drywall com iluminação indireta" /><figcaption><span>Forro com iluminação</span><strong>O detalhe que transforma.</strong><ArrowRight size={20} /></figcaption></figure><figure><img src={escritorio.url} className="gallery-crop" width={1472} height={1104} loading="lazy" alt="Ambiente integrado com acabamento de drywall" /><figcaption><span>Ambientes sob medida</span><strong>Mais possibilidades.</strong><ArrowRight size={20} /></figcaption></figure></div><p className="image-disclaimer">Imagens ilustrativas geradas para inspiração. Não representam obras realizadas pelo Depósito Joia.</p></div></section>
      <section className="contact-section"><div className="container contact-panel"><div><span className="eyebrow">SEU PROJETO COMEÇA COM UMA CONVERSA</span><h2>Tem as medidas?<br />Já podemos começar.</h2><p>Envie o tipo de serviço, a metragem aproximada e fotos do ambiente. A gente orienta os próximos passos pelo WhatsApp.</p></div><div className="contact-panel-action"><MessageCircle size={35} /><WhatsApp>Solicitar meu orçamento</WhatsApp><span>Direto com a equipe do Depósito Joia</span></div></div></section>
      <section className="section faq"><div className="container faq-grid"><div><span className="eyebrow">PODE PERGUNTAR</span><h2>Suas dúvidas,<br />respondidas.</h2><p>Quer falar sobre um detalhe do seu projeto? Estamos no WhatsApp.</p><a className="inline-contact" href={whatsapp} target="_blank" rel="noopener noreferrer">Falar com a equipe <MoveRight size={20} /></a></div><Accordion type="single" collapsible>{faqs.map(([question, answer], i) => <AccordionItem value={`faq-${i}`} key={question}><AccordionTrigger className="faq-question">{question}</AccordionTrigger><AccordionContent className="faq-answer">{answer}</AccordionContent></AccordionItem>)}</Accordion></div></section>
      <section className="final-cta"><div className="container final-inner"><span className="eyebrow">PRONTO PARA DAR O PRÓXIMO PASSO?</span><h2>Seu espaço tem potencial.<br />Vamos transformar?</h2><p>Paredes e forros sob medida. Material na loja.<br />E uma equipe para ajudar do começo ao fim.</p><WhatsApp /><span className="final-note"><MapPin size={15} /> Depósito Joia · Eldorado, Contagem</span></div></section>
    </main>
    <footer className="footer"><div className="container footer-grid"><div><Brand /><p>Material para construir.<br />Cuidado para transformar.</p></div><div className="footer-address"><span className="footer-title">VENHA ATÉ A LOJA</span><a href="https://www.google.com/maps/search/?api=1&query=Av.+Jos%C3%A9+Faria+da+Rocha+5614+Contagem" target="_blank" rel="noopener noreferrer"><MapPin size={19} /><span>Av. José Faria da Rocha, 5614 – Eldorado<br />Contagem – MG, 32310-210</span></a></div><div><span className="footer-title">FALE COM A JOIA</span><a className="footer-phone" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> (31) 3395-4832</a></div></div><div className="container footer-bottom"><span>© 2026 Depósito Joia. Todos os direitos reservados.</span><span>Preços fictícios para demonstração. Consulte a loja.</span></div></footer>
    <a className="floating-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Falar pelo WhatsApp"><MessageCircle size={29} /><span className="floating-dot" /></a>
  </>;
}
