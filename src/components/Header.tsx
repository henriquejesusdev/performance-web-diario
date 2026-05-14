import { Gauge } from 'lucide-react';

export function Header() {
  return (
    <header className="hero">
      <nav className="nav">
        <div className="brand">
          <Gauge size={28} aria-hidden="true" />
          <strong>Diário de Performance</strong>
        </div>
        <a href="#analise">Ver análise</a>
      </nav>

      <section className="heroContent">
        <span className="tag">Projeto otimizado para Lighthouse</span>
        <h1>Performance web com métricas reais</h1>
        <p>
          Página criada para demonstrar análise inicial, otimizações e comparação final usando Chrome DevTools e Lighthouse.
        </p>
        <a className="button" href="#posts">Explorar conteúdos</a>
      </section>
    </header>
  );
}
