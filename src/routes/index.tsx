import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Check, ChefHat, Clock3, Gift, Heart, ListChecks, ShieldCheck, Sparkles, Utensils, Wine } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Receitas Natalinas da Vovó | Sua ceia sem complicação" },
      { name: "description", content: "Receitas especiais, ideias para a ceia e materiais digitais para organizar seu Natal com mais sabor e tranquilidade." },
      { property: "og:title", content: "Receitas Natalinas da Vovó" },
      { property: "og:description", content: "Sua cozinha mais especial neste Natal." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

const essentials = [
  "40 receitas completas",
  "Entradas e petiscos",
  "Pratos principais",
  "Acompanhamentos",
  "Molhos e complementos",
  "Receitas econômicas",
];

const complete = [
  "Tudo do Acesso Essencial",
  "Volume 2: sabores especiais e sobremesas",
  "Volume 3: Ceia Premium",
  "Mais opções para montar uma ceia especial",
  "Planejamento para 10, 15 e 20 pessoas*",
  "Lista de compras e organização da preparação*",
  "Sugestões de cardápios e apresentação da mesa*",
];

function Index() {
  return (
    <main className="christmas-page">
      <div className="topline"><span>✦</span> UM NATAL MAIS SABOROSO COMEÇA AQUI <span>✦</span></div>
      <header className="site-header">
        <a href="#inicio" className="brand"><span className="brand-mark">✧</span><span>Receitas Natalinas <b>da Vovó</b></span></a>
        <nav><a href="#colecao">A coleção</a><a href="#beneficios">Benefícios</a><a href="#ofertas">Escolha seu acesso</a></nav>
        <a className="header-cta" href="#ofertas">Ver ofertas <ArrowRight size={15}/></a>
      </header>

      <section className="hero section-wrap" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={15}/> EDIÇÃO ESPECIAL DE NATAL</div>
          <h1>Uma ceia deliciosa, <em>sem passar horas</em> procurando receitas.</h1>
          <p className="hero-lead">Reúna entradas, pratos principais, acompanhamentos e sobremesas em uma coleção especial para deixar seu Natal mais gostoso e muito mais organizado.</p>
          <ul className="hero-points">
            <li><Check size={17}/> Receitas reunidas em um só lugar</li>
            <li><Check size={17}/> Ideias para diferentes momentos da ceia</li>
            <li><Check size={17}/> Mais tranquilidade para planejar</li>
          </ul>
          <a className="button button-gold" href="#ofertas">QUERO MINHA CEIA SEM COMPLICAÇÃO <ArrowRight size={17}/></a>
          <div className="micro-proof"><ShieldCheck size={16}/> Material digital para consultar quando quiser</div>
        </div>
        <div className="hero-art">
          <div className="hero-glow"/>
          <div className="hero-cover"><img src="/images/receitas-v1.webp" alt="Capa Receitas Natalinas da Vovó, Volume 1"/></div>
          <div className="hero-stamp"><span>Um Natal</span><b>cheio de sabor</b><small>✦ feito com carinho ✦</small></div>
          <div className="hero-sprig">✦</div>
        </div>
      </section>

      <section className="pain-band">
        <div className="section-wrap pain-inner">
          <div><span className="eyebrow light">CHEGA DE CORRERIA</span><h2>Você também acaba procurando receitas em mil lugares?</h2></div>
          <p>Vídeos salvos, links espalhados, listas que não combinam… Na época mais especial do ano, organizar a ceia não precisa virar mais uma preocupação.</p>
        </div>
      </section>

      <section className="section-wrap collection-section" id="colecao">
        <div className="section-heading">
          <span className="eyebrow">CONHEÇA A COLEÇÃO</span>
          <h2>Três volumes para inspirar sua ceia</h2>
          <p>Uma apresentação especial para você visualizar os materiais que compõem a coleção.</p>
        </div>
        <div className="volume-grid">
          <article className="volume-card"><div className="volume-image"><img src="/images/receitas-v1.webp" alt="Receitas Natalinas da Vovó, Volume 1"/></div><div className="volume-info"><span>VOLUME 1</span><h3>Receitas Natalinas da Vovó</h3><p>40 receitas completas, capítulos organizados e dicas para sua cozinha neste Natal.</p></div></article>
          <article className="volume-card"><div className="volume-image"><img src="/images/receitas-v2.webp" alt="Receitas Natalinas da Vovó, Volume 2"/></div><div className="volume-info"><span>VOLUME 2</span><h3>Sabores especiais</h3><p>Uma seleção com sabores especiais, sobremesas e ideias para uma ceia inesquecível.</p></div></article>
          <article className="volume-card"><div className="volume-image"><img src="/images/receitas-v3.webp" alt="Receitas Natalinas da Vovó, Volume 3, Ceia Premium"/></div><div className="volume-info"><span>VOLUME 3 · CEIA PREMIUM</span><h3>Uma celebração especial</h3><p>30 receitas salgadas especiais para caprichar ainda mais na celebração.</p></div></article>
        </div>
      </section>

      <section className="benefits-section" id="beneficios">
        <div className="section-wrap">
          <div className="section-heading light-heading"><span className="eyebrow light">MAIS SABOR, MENOS CONFUSÃO</span><h2>O prazer de preparar. A alegria de compartilhar.</h2><p>Tenha inspiração e organização ao seu alcance para aproveitar melhor cada momento.</p></div>
          <div className="benefit-grid">
            <div className="benefit"><Clock3/><h3>Ganhe tempo</h3><p>Encontre ideias reunidas sem precisar começar uma busca do zero a cada receita.</p></div>
            <div className="benefit"><Utensils/><h3>Mais variedade</h3><p>Explore opções para diferentes etapas e gostos da sua ceia.</p></div>
            <div className="benefit"><ListChecks/><h3>Planeje melhor</h3><p>Organize escolhas e preparativos com mais clareza.</p></div>
            <div className="benefit"><Heart/><h3>Compartilhe momentos</h3><p>Deixe a comida fazer parte das lembranças especiais do Natal.</p></div>
          </div>
        </div>
      </section>

      <section className="section-wrap offer-section" id="ofertas">
        <div className="section-heading"><span className="eyebrow">ESCOLHA SEU ACESSO</span><h2>Seu Natal merece uma ceia especial</h2><p>Escolha a opção que combina com o que você deseja preparar.</p></div>
        <div className="offer-grid">
          <article className="offer-card">
            <div className="offer-kicker">PARA COMEÇAR</div><h3>Acesso Essencial</h3><p className="offer-desc">O conteúdo essencial para encontrar boas ideias para sua ceia.</p>
            <div className="price"><small>R$</small> 9<span>,90</span></div>
            <div className="price-caption">Pagamento único</div>
            <ul>{essentials.map((item) => <li key={item}><Check size={16}/>{item}</li>)}</ul>
            <a className="button button-outline" href="#checkout-pendente">QUERO O ACESSO ESSENCIAL <ArrowRight size={16}/></a>
          </article>
          <article className="offer-card featured">
            <div className="popular-ribbon">COLEÇÃO COMPLETA</div>
            <div className="offer-kicker">A EXPERIÊNCIA MAIS COMPLETA</div><h3>Ceia de Natal sem Complicação</h3><p className="offer-desc">A coleção com os três volumes para ampliar suas possibilidades neste Natal.</p>
            <div className="price"><small>R$</small> 49<span>,90</span></div>
            <div className="price-caption">Pagamento único · 3 volumes</div>
            <ul>{complete.map((item, i) => <li key={item}><Check size={16}/>{item}</li>)}</ul>
            <a className="button button-gold" href="#checkout-pendente">QUERO A COLEÇÃO COMPLETA <ArrowRight size={16}/></a>
            <div className="best-choice"><Gift size={15}/> Mais conteúdo para preparar sua celebração</div>
          </article>
        </div>
        <p className="footnote">*Os detalhes de planejamento, lista de compras e organização serão exibidos conforme o conteúdo confirmado nos materiais originais.</p>
        <div id="checkout-pendente" className="checkout-note">Os links de pagamento serão conectados nesta etapa assim que forem informados.</div>
      </section>

      <section className="showcase-section">
        <div className="section-wrap showcase-inner">
          <div className="showcase-copy"><span className="eyebrow light">SUA COLEÇÃO DE NATAL</span><h2>Uma coleção feita para entrar no clima da celebração.</h2><p>Veja os três materiais reunidos em uma apresentação especial. Escolha suas receitas, organize os preparativos e prepare tudo com carinho.</p><a className="button button-gold" href="#ofertas">ESCOLHER MEU ACESSO <ArrowRight size={17}/></a></div>
          <div className="collection-mockup"><img src="/images/colecao-natal.webp" alt="Mockup dos três livros Receitas Natalinas da Vovó"/></div>
        </div>
      </section>

      <section className="section-wrap faq-section">
        <div className="section-heading"><span className="eyebrow">DÚVIDAS FREQUENTES</span><h2>Antes de escolher, veja isto</h2></div>
        <div className="faq-list">
          <details><summary>Como vou receber o material?</summary><p>O produto é apresentado como material digital. As instruções de entrega serão informadas no checkout escolhido.</p></details>
          <details><summary>Preciso instalar algum aplicativo?</summary><p>Não é necessário um aplicativo específico para visualizar arquivos PDF. Você pode usar um leitor de PDF no seu dispositivo.</p></details>
          <details><summary>Posso acessar pelo celular?</summary><p>Sim. Arquivos PDF podem ser visualizados em celulares, tablets e computadores compatíveis.</p></details>
          <details><summary>Qual é a diferença entre as ofertas?</summary><p>O Acesso Essencial reúne o conteúdo básico de receitas. A Ceia Completa reúne os três volumes e os conteúdos adicionais descritos na oferta.</p></details>
          <details><summary>Preciso imprimir os materiais?</summary><p>Não. Você pode consultar os arquivos digitalmente. A impressão é opcional.</p></details>
        </div>
      </section>

      <section className="final-cta">
        <div className="final-ornament">✦ ✧ ✦</div><span className="eyebrow light">O NATAL É FEITO DE MOMENTOS</span><h2>Prepare uma ceia especial e aproveite cada momento.</h2><p>Escolha seu acesso e comece a planejar um Natal cheio de sabor.</p><a className="button button-gold" href="#ofertas">VER AS OPÇÕES DE ACESSO <ArrowRight size={17}/></a>
      </section>
      <footer><span>Receitas Natalinas da Vovó</span><small>© {new Date().getFullYear()} · Material digital</small></footer>
    </main>
  );
}
