import { createFileRoute } from "@tanstack/react-router";
import { useRef, type RefObject } from "react";
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, Check, ChefHat, Clock3, Gift, Heart, ListChecks, ShoppingBasket, Sparkles, Utensils, Wine, X } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Ceia de Natal sem Complicação | Receitas Natalinas da Vovó" },
    { name: "description", content: "Uma coleção especial de receitas e ideias para organizar uma ceia de Natal deliciosa e prática." },
    { property: "og:title", content: "Ceia de Natal sem Complicação" },
    { property: "og:description", content: "Receitas Natalinas da Vovó — uma ceia especial começa com organização." },
  ]}),
  component: Index,
});

const volumes = [
  { n:"01", title:"Receitas Natalinas da Vovó", sub:"40 receitas completas · 5 capítulos organizados", desc:"Receitas tradicionais, dicas e orientações para deixar sua cozinha mais especial neste Natal.", ribbon:"O ESSENCIAL", color:"book-red" },
  { n:"02", title:"Receitas Natalinas da Vovó", sub:"Volume 2", desc:"Sabores especiais, sobremesas, bebidas sem álcool, ideias para reaproveitar sobras e organização da ceia.", ribbon:"SABORES ESPECIAIS", color:"book-green" },
  { n:"03", title:"Ceia Premium", sub:"30 receitas salgadas especiais", desc:"Entradas, pratos principais e acompanhamentos para uma celebração inesquecível.", ribbon:"VOLUME 3", color:"book-gold" },
];
const recipes = [
  {emoji:"🥧",title:"Entradas natalinas",sub:"Para começar a celebração",tone:"food-1"},
  {emoji:"🍗",title:"Assados especiais",sub:"O destaque da mesa",tone:"food-2"},
  {emoji:"🍽️",title:"Pratos principais",sub:"Sabores para compartilhar",tone:"food-3"},
  {emoji:"🥗",title:"Acompanhamentos",sub:"Combinações que encantam",tone:"food-4"},
  {emoji:"🍰",title:"Sobremesas",sub:"Um final cheio de carinho",tone:"food-5"},
  {emoji:"🍹",title:"Bebidas sem álcool",sub:"Para brindar em família",tone:"food-6"},
];

function BookMockup({volume,small=false}:{volume:typeof volumes[number],small?:boolean}) {
  return <div className={`book-mockup ${volume.color} ${small?"book-small":""}`}><div className="book-spine"/><div className="book-cover-inner"><div className="book-holly">✦ ❧ ✦</div><div className="book-kicker">RECEITAS</div><div className="book-title">NATALINAS</div><div className="book-by">DA VOVÓ</div><div className="book-ribbon">{volume.n==="01"?"40 RECEITAS":volume.n==="02"?"VOLUME 2":"CEIA PREMIUM"}</div><div className="book-food">✧ 🍽️ ✧</div><div className="book-sub">{volume.sub}</div><div className="book-ornament">❧ ✦ ❧</div></div></div>;
}

function Index() {
  const volumeRail = useRef<HTMLDivElement>(null);
  const foodRail = useRef<HTMLDivElement>(null);
  const move = (ref:RefObject<HTMLDivElement|null>,dir:number) => ref.current?.scrollBy({left:dir* Math.max(260,ref.current.clientWidth*.72),behavior:"smooth"});
  return <main className="christmas-page">
    <div className="topline"><span>✦</span> UM NATAL MAIS SABOROSO COMEÇA AQUI <span>✦</span></div>
    <header className="site-header"><a href="#inicio" className="brand"><span className="brand-mark">✧</span><span>Receitas Natalinas <b>da Vovó</b></span></a><nav><a href="#colecao">A coleção</a><a href="#beneficios">Benefícios</a><a href="#ofertas">Ofertas</a></nav><a className="header-cta" href="#ofertas">Ver ofertas <ArrowRight size={15}/></a></header>

    <section className="hero section-wrap" id="inicio">
      <div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> EDIÇÃO ESPECIAL DE NATAL</div>
        <h1>Uma ceia deliciosa, <em>sem passar horas</em> procurando receitas.</h1>
        <p className="hero-lead">Tenha ideias de entradas, pratos principais, acompanhamentos, sobremesas e muito mais reunidas em um só lugar para organizar seu Natal com mais praticidade.</p>
        <div className="hero-visual" aria-label="Composição ilustrativa dos três volumes da coleção">
          <div className="hero-book hero-book-one"><BookMockup volume={volumes[0]}/></div><div className="hero-book hero-book-two"><BookMockup volume={volumes[1]}/></div><div className="hero-book hero-book-three"><BookMockup volume={volumes[2]}/></div>
          <div className="hero-spark spark-a">✦</div><div className="hero-spark spark-b">✧</div><div className="hero-shadow"/>
        </div>
        <a className="button button-gold hero-button" href="#ofertas">QUERO MINHA CEIA SEM COMPLICAÇÃO <ArrowRight size={17}/></a>
        <div className="micro-proof"><Check size={15}/> Material digital · Acesso para consultar quando quiser</div>
      </div>
      <div className="hero-side-note"><span className="note-line"/> <span>TRADIÇÃO, SABOR<br/>E MOMENTOS ESPECIAIS</span></div>
    </section>

    <section className="pain-band"><div className="section-wrap"><div className="pain-heading"><span className="eyebrow light">CHEGA DE CORRERIA</span><h2>Você também acaba procurando receitas em mil lugares?</h2><p>Vídeos salvos, links espalhados, listas que não combinam... Na época mais especial do ano, organizar a ceia não precisa virar mais uma preocupação.</p></div><div className="pain-grid"><article><span className="pain-icon"><BookOpen/></span><h3>Receitas espalhadas</h3><p>Você salva links, vídeos e publicações e depois não encontra o que precisava.</p></article><article><span className="pain-icon"><Utensils/></span><h3>Dúvida sobre o cardápio</h3><p>São tantas opções que escolher o que preparar pode virar uma tarefa cansativa.</p></article><article><span className="pain-icon"><ShoppingBasket/></span><h3>Falta de organização</h3><p>Compras e preparos sem uma sequência clara aumentam a correria.</p></article></div></div></section>

    <section className="collection-section section-wrap" id="colecao"><div className="section-heading"><span className="eyebrow">CONHEÇA A COLEÇÃO</span><h2>Três volumes para inspirar sua ceia</h2><p>Uma coleção com opções para diferentes momentos da celebração.</p></div>
      <div className="carousel-controls"><span>DESLIZE PARA CONHECER <i>✦</i></span><div><button aria-label="Volumes anteriores" onClick={()=>move(volumeRail,-1)}><ArrowLeft/></button><button aria-label="Próximos volumes" onClick={()=>move(volumeRail,1)}><ArrowRight/></button></div></div>
      <div className="volume-rail" ref={volumeRail}>{volumes.map(v=><article className="volume-card" key={v.n}><div className="volume-art"><BookMockup volume={v}/><span className="volume-number">0{Number(v.n)} / 03</span></div><div className="volume-info"><span>{v.ribbon}</span><h3>{v.title}</h3><p>{v.desc}</p><small>{v.sub}</small></div></article>)}</div>
    </section>

    <section className="benefits-section" id="beneficios"><div className="section-wrap"><div className="section-heading"><span className="eyebrow light">MAIS SABOR, MENOS CONFUSÃO</span><h2>Mais praticidade para aproveitar o que realmente importa.</h2><p>Inspiração e organização para que você possa aproveitar cada momento.</p></div><div className="benefit-grid">
      <article><Clock3/><h3>Receitas reunidas</h3><p>Encontre diferentes ideias em uma coleção organizada.</p></article><article><Utensils/><h3>Mais opções para a ceia</h3><p>Explore entradas, pratos principais, acompanhamentos e sobremesas.</p></article><article><Heart/><h3>Ideias para diferentes gostos</h3><p>Monte combinações que façam sentido para sua celebração.</p></article><article><ShoppingBasket/><h3>Planejamento e compras</h3><p>Conte com materiais de apoio para organizar os preparativos.</p></article><article><ListChecks/><h3>Organização do preparo</h3><p>Tenha mais clareza para distribuir as etapas da sua ceia.</p></article></div></div></section>

    <section className="planning-section"><div className="section-wrap planning-layout"><div className="planning-copy"><span className="eyebrow">MENOS IMPROVISO, MAIS TRANQUILIDADE</span><h2>Organize sua ceia sem deixar tudo para a última hora.</h2><p>Planeje a celebração considerando o número de convidados e organize os preparativos com apoio dos materiais da coleção.</p><div className="guest-chips"><span>10 pessoas</span><span>15 pessoas</span><span>20 pessoas</span></div><small>Referências de planejamento indicadas para consulta nos materiais. Quantidades específicas devem seguir as orientações do conteúdo.</small></div><div className="planning-board"><div className="board-top"><span>SEU PLANO DE NATAL</span><span>✦</span></div><div className="board-row"><CalendarDays/><div><b>Defina o cardápio</b><small>Escolha entradas, pratos e sobremesas</small></div><Check/></div><div className="board-row"><ShoppingBasket/><div><b>Organize as compras</b><small>Reúna os ingredientes necessários</small></div><Check/></div><div className="board-row"><Clock3/><div><b>Distribua os preparos</b><small>Planeje o que pode ser adiantado</small></div><Check/></div><div className="board-footer">UM PASSO DE CADA VEZ · SUA CEIA COM CARINHO</div></div></div></section>

    <section className="offer-section section-wrap" id="ofertas"><div className="section-heading"><span className="eyebrow">ESCOLHA SEU ACESSO</span><h2>Seu Natal merece uma ceia especial</h2><p>Escolha a opção ideal para o que você deseja preparar.</p></div><div className="offer-grid">
      <article className="offer-card"><div className="offer-kicker">PARA COMEÇAR</div><h3>Acesso Essencial</h3><p className="offer-desc">O primeiro volume para inspirar sua ceia com receitas tradicionais.</p><div className="price"><small>R$</small> 9<span>,90</span></div><div className="price-caption">Pagamento único</div><ul><li><Check/> Volume 1 — Receitas Natalinas da Vovó</li><li><Check/> 40 receitas tradicionais completas</li><li><Check/> 5 capítulos organizados</li><li><Check/> Dicas e orientações</li></ul><div className="not-included"><b>Não incluídos nesta opção</b><span><X/> Volume 2 e suas receitas extras</span><span><X/> Volume 3 — Ceia Premium</span><span><X/> Materiais adicionais de planejamento</span></div><a className="button button-outline" href="#checkout-essencial">QUERO A VERSÃO ESSENCIAL <ArrowRight size={16}/></a><div id="checkout-essencial" className="checkout-note">Checkout essencial: aguardando o link configurado.</div></article>
      <article className="offer-card featured"><div className="popular-ribbon">ACESSO COMPLETO</div><div className="offer-kicker">A COLEÇÃO COMPLETA</div><h3>Ceia de Natal sem Complicação</h3><p className="offer-desc">Os três volumes reunidos para uma experiência mais completa.</p><div className="price"><small>R$</small> 49<span>,90</span></div><div className="price-caption">Pagamento único · 3 volumes</div><div className="offer-mini-books"><BookMockup volume={volumes[0]} small/><BookMockup volume={volumes[1]} small/><BookMockup volume={volumes[2]} small/></div><ul><li><Check/> Os três volumes da coleção</li><li><Check/> 120 receitas e ideias para a ceia</li><li><Check/> Entradas, pratos principais e acompanhamentos</li><li><Check/> Sobremesas e bebidas não alcoólicas</li><li><Check/> Ideias para reaproveitar sobras</li><li><Check/> Materiais de planejamento e organização</li></ul><a className="button button-gold" href="#checkout-completo">QUERO ACESSO COMPLETO <ArrowRight size={16}/></a><div id="checkout-completo" className="checkout-note">Checkout completo: aguardando o link configurado.</div><div className="best-choice"><Gift size={15}/> A coleção para preparar uma celebração especial</div></article>
    </div></section>

    <section className="food-section"><div className="section-wrap"><div className="section-heading"><span className="eyebrow light">INSPIRAÇÃO PARA A SUA MESA</span><h2>Olha só o que você pode preparar neste Natal!</h2><p>Uma seleção visual de categorias para despertar ideias para sua celebração.</p></div><div className="carousel-controls food-controls"><span>EXPLORE AS CATEGORIAS <i>✦</i></span><div><button aria-label="Categorias anteriores" onClick={()=>move(foodRail,-1)}><ArrowLeft/></button><button aria-label="Próximas categorias" onClick={()=>move(foodRail,1)}><ArrowRight/></button></div></div><div className="food-rail" ref={foodRail}>{recipes.map(r=><article className={`food-card ${r.tone}`} key={r.title}><div className="food-emoji">{r.emoji}</div><div><span>INSPIRAÇÃO DE NATAL</span><h3>{r.title}</h3><p>{r.sub}</p></div></article>)}</div></div></section>

    <section className="faq-section section-wrap"><div className="section-heading"><span className="eyebrow">DÚVIDAS FREQUENTES</span><h2>Antes de escolher, veja isto</h2></div><div className="faq-list">
      <details><summary>Como receberei o material?</summary><p>O produto é digital. As instruções para recebimento serão apresentadas no checkout utilizado na compra.</p></details>
      <details><summary>Posso consultar as receitas pelo celular?</summary><p>Sim. Os arquivos digitais podem ser consultados em celulares, tablets e computadores compatíveis com leitura de PDF.</p></details>
      <details><summary>O acesso inclui os três volumes?</summary><p>Os três volumes fazem parte da opção Acesso Completo de R$ 49,90. A opção Essencial de R$ 9,90 inclui somente o Volume 1.</p></details>
      <details><summary>Qual a diferença entre a versão essencial e a completa?</summary><p>A versão Essencial inclui o Volume 1, com 40 receitas completas, 5 capítulos organizados e dicas e orientações. A versão Completa reúne os três volumes e os conteúdos adicionais descritos na oferta.</p></details>
      <details><summary>O material é físico ou digital?</summary><p>É um produto digital. Não há envio de livro físico.</p></details>
    </div></section>

    <section className="final-cta"><div className="final-books"><BookMockup volume={volumes[0]} small/><BookMockup volume={volumes[1]} small/><BookMockup volume={volumes[2]} small/></div><span className="eyebrow light">O NATAL É FEITO DE MOMENTOS</span><h2>Seu Natal merece uma ceia especial. Comece a organizar a sua!</h2><p>Reúna suas ideias, escolha suas receitas e tenha mais praticidade para preparar momentos especiais com quem você ama.</p><a className="button button-gold" href="#ofertas">QUERO MINHA CEIA SEM COMPLICAÇÃO <ArrowRight size={17}/></a></section>
    <footer><span>Receitas Natalinas da Vovó</span><small>Produto digital · © {new Date().getFullYear()}</small></footer>
  </main>;
}
