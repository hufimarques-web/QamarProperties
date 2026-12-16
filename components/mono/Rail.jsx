"use client";

// Faixa que desliza para o lado no telemóvel (no computador continua a grelha normal).
// Encurta a página: em vez de empilhar cartões uns por baixo dos outros, ficam lado a lado.
// Cada cartão roda em 3D ao entrar e sair do centro; a barra por baixo mostra quanto falta.
// `className` leva as classes da grelha do computador (ex.: "md:grid md:grid-cols-3").
export function Rail({ name, as: Tag = "div", className = "", light = false, children }) {
  return (
    <div style={{ timelineScope: `--${name}` }}>
      <Tag className={`q-rail ${className}`} style={{ scrollTimeline: `--${name} inline` }}>
        {children}
      </Tag>
      <div aria-hidden="true" className={`q-rail-bar md:hidden ${light ? "q-rail-bar--light" : ""}`}>
        <span style={{ animationTimeline: `--${name}` }} />
      </div>
    </div>
  );
}
