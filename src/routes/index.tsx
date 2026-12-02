import { createFileRoute } from "@tanstack/react-router";
import colecaoImg from "@/assets/colecao-tres-livros.png.asset.json";
import entradasImg from "@/assets/food/ceia-entradas.jpg.asset.json";
import assadosImg from "@/assets/food/ceia-assados.jpg.asset.json";
import pratosImg from "@/assets/food/ceia-pratos.jpg.asset.json";
import acompImg from "@/assets/food/ceia-acompanhamentos.jpg.asset.json";
import sobremesasImg from "@/assets/food/ceia-sobremesas.jpg.asset.json";
import bebidasImg from "@/assets/food/ceia-bebidas.jpg.asset.json";
import { useRef } from "react";
import { ArrowLeft, ArrowRight, Check, ChefHat, Clock3, Compass, Heart, ListChecks, ShoppingBasket, Sparkles, Timer, Users, X, ChevronDown } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Ceia de Natal sem Complicação | Receitas Natalinas da Vovó" },
    { name: "description", content: "Organize sua ceia de Natal com mais leveza: ideias reunidas, planejamento das compras e mais tempo com a família." },
    { property: "og:title", content: "Ceia de Natal sem Complicação" },
    { property: "og:description", content: "Menos tempo procurando receitas. Mais tempo vivendo o Natal." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ]}),
  component: Index,
});

/** Links de pagamento. Deixe vazio enquanto o checkout não estiver configurado. */
const CHECKOUT = { essencial: "", completo: "" };

const marquee = ["OFERTA ESPECIAL DE NATAL", "ENTREGA DIGITAL GRÁTIS", "ACESSO AOS MATERIAIS", "MAIS PRATICIDADE PARA SUA CEIA"];

const benefits = [
  { icon: Clock3, t: "Economia de tempo", d: "Encontre ideias reunidas sem precisar passar horas pesquisando em vários lugares." },
  { icon: Compass, t: "Decidir fica mais fácil", d: "Tenha referências claras para escolher o que preparar na sua ceia." },
  { icon: ShoppingBasket, t: "Compras organizadas", d: "Planeje melhor os ingredientes e evite deixar tudo para a última hora." },
  { icon: Timer, t: "Menos correria", d: "Tenha mais clareza sobre o que precisa ser preparado — e quando." },
  { icon: ChefHat, t: "Confiança na cozinha", d: "Conte com orientações e receitas que ajudam em cada etapa do preparo." },
  { icon: Heart, t: "Mais tempo com a família", d: "Aproveite o Natal sem transformar a ceia em uma preocupação constante." },
];

const before = ["Procurar receitas em vários lugares.", "Ficar em dúvida sobre o que preparar.", "Esquecer ingredientes na hora das compras.", "Deixar tudo para a última hora.", "Ter pouco tempo para aproveitar a família."];
const after = ["Ideias reunidas em um só material.", "Mais facilidade para escolher o cardápio.", "Melhor planejamento das compras.", "Preparação com mais antecedência.", "Mais tempo para aproveitar os momentos especiais."];

const gallery = [
  { img: entradasImg.url, t: "Entradas", s: "Para abrir a celebração" },
  { img: assadosImg.url, t: "Assados", s: "O destaque da mesa" },
  { img: pratosImg.url, t: "Pratos principais", s: "Sabores para compartilhar" },
  { img: acompImg.url, t: "Acompanhamentos", s: "Combinações que encantam" },
  { img: sobremesasImg.url, t: "Sobremesas", s: "Um final cheio de carinho" },
  { img: bebidasImg.url, t: "Bebidas não alcoólicas", s: "Para brindar em família" },
];

const volumes = [
  { n: "01", t: "Receitas Tradicionais", tone: "vol-wine", items: ["40 receitas tradicionais completas", "5 capítulos organizados", "Dicas e orientações"] },
  { n: "02", t: "Mais Sabor e Organização", tone: "vol-green", items: ["Sobremesas", "Bebidas não alcoólicas", "Reaproveitamento de sobras", "Planejamento e organização"] },
  { n: "03", t: "Receitas Salgadas Especiais", tone: "vol-gold", items: ["30 receitas salgadas especiais", "Entradas", "Pratos principais", "Acompanhamentos"] },
];

const faq = [
  { q: "Como vou receber o material?", a: "O produto é digital. As instruções de acesso são apresentadas no checkout utilizado na compra." },
  { q: "Posso acessar pelo celular?", a: "Sim. Os materiais podem ser consultados em celulares, tablets e computadores com leitor de PDF." },
  { q: "O Acesso Completo inclui os três volumes?", a: "Sim. O Acesso Completo, de R$ 49,90, reúne os três volumes da coleção." },
  { q: "Qual é a diferença entre o Acesso Essencial e o Acesso Completo?", a: "O Acesso Essencial (R$ 9,90) inclui somente o Volume 1, com 40 receitas tradicionais, 5 capítulos e dicas. O Acesso Completo (R$ 49,90) inclui os três volumes, com sobremesas, bebidas não alcoólicas, reaproveitamento de sobras, planejamento, entradas, pratos principais e acompanhamentos." },
  { q: "O material é físico ou digital?", a: "É 100% digital. Não há envio de livro físico nem frete." },
];

const flakes = Array.from({ length: 36 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 3 + ((i * 7) % 5),
  dur: 11 + ((i * 13) % 12),
  delay: -((i * 17) % 20),
  drift: ((i % 5) - 2) * 18,
}));

function Snow() {
  return <div className="snow" aria-hidden="true">{flakes.map((f, i) => <span key={i} style={{ left: `${f.left}%`, width: f.size, height: f.size, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s`, ["--drift" as string]: `${f.drift}px` }} />)}</div>;
}

function CheckoutButton({ plan, label, variant }: { plan: keyof typeof CHECKOUT; label: string; variant: string }) {
  const url = CHECKOUT[plan];
  if (url) return <a className={`btn ${variant}`} href={url}>{label} <ArrowRight size={17} /></a>;
  return <>
    <a className={`btn ${variant}`} href={`#pendente-${plan}`}>{label} <ArrowRight size={17} /></a>
    <p id={`pendente-${plan}`} className="pending">Link de pagamento ainda não configurado.</p>
  </>;
}

function Index() {
  const rail = useRef<HTMLDivElement>(null);
  const move = (dir: number) => { const el = rail.current; if (el) el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.8), behavior: "smooth" }); };
  const loop = [...marquee, ...marquee];
  return <main className="page">
    <Snow />
    <div className="marquee" role="region" aria-label="Oferta especial de Natal">
      <div className="marquee-track">{[0, 1].map(k => <div className="marquee-group" key={k} aria-hidden={k === 1}>{loop.map((m, i) => <span key={i}>{m}<i>✦</i></span>)}</div>)}</div>
    </div>

    <header className="header wrap">
      <a href="#inicio" className="brand"><span className="brand-star">✦</span><span>Ceia de Natal<b>sem Complicação</b></span></a>
      <nav><a href="#beneficios">Benefícios</a><a href="#volumes">Os volumes</a><a href="#ofertas">Ofertas</a><a href="#duvidas">Dúvidas</a></nav>
      <a className="header-cta" href="#ofertas">Ver ofertas</a>
    </header>

    <section className="hero" id="inicio">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="kicker"><Sparkles size={14} /> Edição especial de Natal</span>
          <h1>Seu Natal pode ser muito mais <em>leve, organizado</em> e saboroso.</h1>
          <p className="lead">Tenha ideias reunidas, descubra o que preparar, organize suas compras e aproveite cada momento sem precisar passar horas procurando receitas e tentando planejar tudo sozinho.</p>
          <p className="highlight">Menos tempo procurando receitas. <strong>Mais tempo vivendo o Natal.</strong></p>
          <a className="btn btn-gold" href="#ofertas">QUERO UMA CEIA SEM COMPLICAÇÃO <ArrowRight size={18} /></a>
          <p className="micro"><Check size={14} /> Material digital • Entrega online • Sem frete físico</p>
        </div>
        <figure className="hero-visual">
          <img src={colecaoImg.url} alt="Os três volumes da coleção Receitas Natalinas da Vovó" width={1536} height={1024} fetchPriority="high" />
          <figcaption>Coleção digital em 3 volumes</figcaption>
        </figure>
      </div>
    </section>

    <section className="section benefits" id="beneficios">
      <div className="wrap">
        <div className="heading"><span className="kicker">O que muda na sua ceia</span><h2>Mais leveza em cada etapa do seu Natal.</h2><p>Mais do que receitas: um jeito mais tranquilo de preparar a noite mais especial do ano.</p></div>
        <div className="benefit-grid">{benefits.map(({ icon: Icon, t, d }, i) => <article key={t}><span className="b-icon"><Icon size={22} /></span><small>0{i + 1}</small><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div>
    </section>

    <section className="emotional">
      <div className="wrap emo-grid">
        <h2>Você merece aproveitar o Natal, não passar o dia inteiro tentando organizar tudo.</h2>
        <div className="emo-text">
          <p>O Natal é uma época para reunir a família, compartilhar momentos especiais e criar lembranças. Mas, quando chega a hora de organizar a ceia, muitas pessoas acabam enfrentando horas de pesquisa, dúvidas sobre o cardápio e aquela correria para deixar tudo pronto.</p>
          <p>Com o <strong>Ceia de Natal sem Complicação</strong>, você encontra referências e ideias reunidas para planejar sua ceia com mais tranquilidade.</p>
          <p className="emo-close">Porque o mais importante do Natal não é passar o dia inteiro na cozinha. É aproveitar quem está ao seu lado.</p>
        </div>
      </div>
    </section>

    <section className="section compare">
      <div className="wrap">
        <div className="heading"><span className="kicker">Antes e depois</span><h2>Pequenas facilidades que fazem uma grande diferença na sua ceia.</h2></div>
        <div className="compare-grid">
          <article className="cmp cmp-before"><h3>Antes — sem organização</h3><ul>{before.map(b => <li key={b}><X size={16} />{b}</li>)}</ul></article>
          <article className="cmp cmp-after"><h3>Com mais organização</h3><ul>{after.map(b => <li key={b}><Check size={16} />{b}</li>)}</ul></article>
        </div>
        <p className="fine">Os materiais são ferramentas de apoio à organização. Os resultados dependem do seu planejamento.</p>
      </div>
    </section>

    <section className="section gallery">
      <div className="wrap">
        <div className="gallery-head">
          <div className="heading left"><span className="kicker">Inspiração para a sua mesa</span><h2>O que pode estar na sua ceia este ano.</h2></div>
          <div className="rail-nav"><button aria-label="Categorias anteriores" onClick={() => move(-1)}><ArrowLeft size={18} /></button><button aria-label="Próximas categorias" onClick={() => move(1)}><ArrowRight size={18} /></button></div>
        </div>
        <div className="rail" ref={rail}>{gallery.map(g => <article className="dish" key={g.t}><img src={g.img} alt={g.t} width={1536} height={1024} loading="lazy" /><div><h3>{g.t}</h3><p>{g.s}</p></div></article>)}</div>
        <p className="fine">Imagens meramente ilustrativas das categorias. Não são fotos dos arquivos do produto.</p>
      </div>
    </section>

    <section className="section volumes" id="volumes">
      <div className="wrap">
        <div className="heading"><span className="kicker">A coleção</span><h2>Tudo organizado para ajudar você a preparar uma ceia especial.</h2></div>
        <div className="vol-grid">{volumes.map(v => <article className={`vol ${v.tone}`} key={v.n}>
          <div className="vol-cover" aria-hidden="true"><span className="vol-n">VOL. {v.n}</span><span className="vol-orn">✦ ❧ ✦</span><span className="vol-title">{v.t}</span><span className="vol-foot">Ceia de Natal sem Complicação</span></div>
          <div className="vol-body"><small>Volume {Number(v.n)}</small><h3>{v.t}</h3><ul>{v.items.map(it => <li key={it}><Check size={15} />{it}</li>)}</ul></div>
        </article>)}</div>
        <p className="fine">Capas ilustrativas.</p>
      </div>
    </section>

    <section className="section planning">
      <div className="wrap plan-grid">
        <div>
          <span className="kicker">Planejamento da ceia</span>
          <h2>Uma ceia para 10, 15 ou 20 pessoas começa com um bom plano.</h2>
          <p>Os materiais trazem referências para ajudar você a pensar a ceia conforme o número de convidados — e a distribuir o trabalho ao longo dos dias, sem tudo acumular na véspera.</p>
          <div className="guests">{["10", "15", "20"].map(n => <div key={n}><Users size={18} /><b>{n}</b><span>pessoas</span></div>)}</div>
          <p className="fine left">Quantidades e orientações específicas devem seguir o conteúdo dos materiais.</p>
        </div>
        <ol className="steps">
          <li><ShoppingBasket size={20} /><div><b>Planeje as compras</b><span>Saiba o que comprar antes de ir ao mercado.</span></div></li>
          <li><Clock3 size={20} /><div><b>Adiante o que der</b><span>Organize a preparação com antecedência.</span></div></li>
          <li><ListChecks size={20} /><div><b>Distribua as tarefas</b><span>Divida as etapas ao longo dos dias.</span></div></li>
        </ol>
      </div>
    </section>

    <section className="section offers" id="ofertas">
      <div className="wrap">
        <div className="heading"><span className="kicker">Escolha seu acesso</span><h2>Seu Natal merece uma ceia especial.</h2><p>Pagamento único. Acesso digital.</p></div>
        <div className="offer-grid">
          <article className="offer">
            <span className="o-kicker">Para começar</span><h3>Acesso Essencial</h3>
            <div className="price"><small>R$</small>9<span>,90</span></div><p className="o-cap">Pagamento único</p>
            <ul><li><Check size={16} />Volume 1</li><li><Check size={16} />40 receitas tradicionais completas</li><li><Check size={16} />5 capítulos organizados</li><li><Check size={16} />Dicas e orientações</li></ul>
            <ul className="excluded" aria-label="Não incluído"><li><X size={15} />Volume 2</li><li><X size={15} />Volume 3</li><li><X size={15} />Sobremesas e bebidas não alcoólicas</li><li><X size={15} />Reaproveitamento de sobras</li><li><X size={15} />Planejamento e organização</li></ul>
            <CheckoutButton plan="essencial" label="QUERO O ACESSO ESSENCIAL" variant="btn-outline" />
          </article>
          <article className="offer featured">
            <span className="ribbon">Mais completo</span>
            <span className="o-kicker">A coleção inteira</span><h3>Acesso Completo</h3>
            <div className="price"><small>R$</small>49<span>,90</span></div><p className="o-cap">Pagamento único · 3 volumes</p>
            <img src={colecaoImg.url} alt="Os três volumes da coleção" width={1536} height={1024} loading="lazy" className="offer-img" />
            <ul><li><Check size={16} />Os três volumes</li><li><Check size={16} />120 receitas e itens no conjunto completo</li><li><Check size={16} />Sobremesas</li><li><Check size={16} />Bebidas não alcoólicas</li><li><Check size={16} />Reaproveitamento de sobras</li><li><Check size={16} />Planejamento e organização</li><li><Check size={16} />Entradas</li><li><Check size={16} />Pratos principais</li><li><Check size={16} />Acompanhamentos</li></ul>
            <CheckoutButton plan="completo" label="QUERO O ACESSO COMPLETO" variant="btn-gold" />
          </article>
        </div>
      </div>
    </section>

    <section className="section faq" id="duvidas">
      <div className="wrap narrow">
        <div className="heading"><span className="kicker">Perguntas frequentes</span><h2>Ficou alguma dúvida?</h2></div>
        <div className="faq-list">{faq.map(f => <details key={f.q}><summary>{f.q}<ChevronDown size={18} /></summary><p>{f.a}</p></details>)}</div>
      </div>
    </section>

    <section className="final">
      <div className="wrap narrow">
        <span className="kicker light">✦ Feliz Natal ✦</span>
        <h2>Prepare uma ceia especial. Aproveite cada momento do seu Natal.</h2>
        <p>Você não precisa passar horas procurando ideias e tentando organizar tudo sozinho. Tenha referências reunidas para planejar sua ceia com mais tranquilidade e aproveitar o que realmente importa: estar perto de quem você ama.</p>
        <a className="btn btn-gold" href="#ofertas">QUERO MINHA CEIA SEM COMPLICAÇÃO <ArrowRight size={18} /></a>
      </div>
    </section>

    <footer className="footer"><div className="wrap foot-grid"><a href="#inicio" className="brand light"><span className="brand-star">✦</span><span>Ceia de Natal<b>sem Complicação</b></span></a><small>Receitas Natalinas da Vovó · Produto digital · © {new Date().getFullYear()}</small></div></footer>
  </main>;
}
