// Ilustrações desenhadas (SVG) para as etapas 03, 04 e 05: nada de fotografia, só o que a
// etapa representa, nas cores da marca (mocha, camurça, taupe, leite).
// Desenhadas numa tela de 1200x1200 com o assunto ao centro, para funcionar recortada
// tanto no ecrã vertical do telemóvel como no horizontal do computador.
// Os valores são exemplos (marcados como tal), não registos reais.

const SANS = "var(--font-sans), system-ui, sans-serif";
const SERIF = "var(--font-serif), Georgia, serif";

function Backdrop({ id }) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-bg`} cx="50%" cy="40%" r="75%">
          <stop offset="0%" stopColor="#5A473C" />
          <stop offset="55%" stopColor="#33271F" />
          <stop offset="100%" stopColor="#1A1411" />
        </radialGradient>
        <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBF8F4" />
          <stop offset="100%" stopColor="#EDE4DA" />
        </linearGradient>
        <filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="28" stdDeviation="26" floodColor="#000" floodOpacity="0.45" />
        </filter>
      </defs>
      {/* no computador o fundo vem da secção (o desenho aparece inteiro, sem junta nos lados) */}
      {!id.endsWith("meet") && <rect width="1200" height="1200" fill={`url(#${id}-bg)`} />}
      {/* halo fino atrás do objeto */}
      <circle cx="600" cy="470" r="330" fill="none" stroke="#A89482" strokeOpacity="0.16" />
      <circle cx="600" cy="470" r="420" fill="none" stroke="#A89482" strokeOpacity="0.08" />
      <circle cx="600" cy="470" r="250" fill="#A89482" fillOpacity="0.05" />
    </>
  );
}

function Lines({ x, y, w, n, gap = 22, color = "#CDBFB2" }) {
  return Array.from({ length: n }, (_, i) => (
    <rect key={i} x={x} y={y + i * gap} width={i === n - 1 ? w * 0.6 : w} height="7" rx="3.5" fill={color} />
  ));
}

function Tag({ x, y, children, dark }) {
  return (
    <g>
      <rect x={x} y={y} width="96" height="28" rx="14" fill={dark ? "#221A16" : "none"} stroke="#A89482" strokeOpacity={dark ? 0 : 0.8} />
      <text x={x + 48} y={y + 19} textAnchor="middle" fontSize="13" letterSpacing="2.4" fill={dark ? "#F5F0EA" : "#93664C"} style={{ fontFamily: SANS, fontWeight: 600 }}>
        {children}
      </text>
    </g>
  );
}

// ── 03 · Orçamentos e dossier: orçamento de obra e certidões a sair da pasta ──
export function ArtDossier({ fit = "slice" }) {
  const rows = [
    ["Cozinha", "8 400 €"],
    ["Casa de banho", "4 900 €"],
    ["Caixilharia", "5 200 €"],
    ["Pintura", "2 100 €"],
  ];
  return (
    <svg viewBox="0 0 1200 1200" preserveAspectRatio={`xMidYMid ${fit}`} className="h-full w-full" role="img" aria-label="Pasta do dossier da casa com o orçamento de obra e as certidões">
      <Backdrop id={`a3${fit}`} />
      <g className="q-art-float">
        {/* certidões (atrás) */}
        <g transform="rotate(8 650 420)" filter={`url(#a3${fit}-shadow)`}>
          <rect x="500" y="190" width="300" height="400" rx="16" fill={`url(#a3${fit}-paper)`} />
          <text x="530" y="240" fontSize="15" letterSpacing="3" fill="#93664C" style={{ fontFamily: SANS, fontWeight: 600 }}>CERTIDÕES</text>
          <Lines x={530} y={262} w={220} n={3} />
          <circle cx="740" cy="530" r="30" fill="none" stroke="#A89482" strokeWidth="3" />
          <circle cx="740" cy="530" r="20" fill="none" stroke="#A89482" strokeWidth="1.5" strokeDasharray="3 4" />
        </g>
        {/* orçamento de obra (à frente) */}
        <g transform="rotate(-5 560 440)" filter={`url(#a3${fit}-shadow)`}>
          <rect x="400" y="215" width="340" height="440" rx="16" fill={`url(#a3${fit}-paper)`} />
          <text x="432" y="266" fontSize="15" letterSpacing="3" fill="#93664C" style={{ fontFamily: SANS, fontWeight: 600 }}>ORÇAMENTO DE OBRA</text>
          <Tag x={612} y={282}>EXEMPLO</Tag>
          {rows.map(([k, v], i) => (
            <g key={k}>
              <text x="432" y={350 + i * 40} fontSize="20" fill="#4E3D33" style={{ fontFamily: SANS }}>{k}</text>
              <text x="708" y={350 + i * 40} fontSize="20" textAnchor="end" fill="#221A16" style={{ fontFamily: SANS, fontWeight: 500 }}>{v}</text>
              <line x1="432" x2="708" y1={362 + i * 40} y2={362 + i * 40} stroke="#E2D6CA" />
            </g>
          ))}
          <text x="432" y="532" fontSize="22" fill="#221A16" style={{ fontFamily: SANS, fontWeight: 600 }}>Total</text>
          <text x="708" y="532" fontSize="26" textAnchor="end" fill="#221A16" style={{ fontFamily: SERIF }}>20 600 €</text>
        </g>
        {/* pasta (à frente de tudo) */}
        <g filter={`url(#a3${fit}-shadow)`} transform="translate(0 52)">
          <path d="M370 520 h150 l26 -26 h284 a18 18 0 0 1 18 18 v262 a18 18 0 0 1 -18 18 h-442 a18 18 0 0 1 -18 -18 v-236 a18 18 0 0 1 0 -18z" fill="#4E3D33" />
          <path d="M370 548 h460" stroke="#A89482" strokeOpacity="0.35" />
          <rect x="430" y="600" width="340" height="110" rx="12" fill="none" stroke="#A89482" strokeOpacity="0.55" />
          <text x="600" y="648" textAnchor="middle" fontSize="18" letterSpacing="5" fill="#F5F0EA" style={{ fontFamily: SANS, fontWeight: 600 }}>DOSSIER DA CASA</text>
          <text x="600" y="682" textAnchor="middle" fontSize="15" letterSpacing="1.5" fill="#A89482" style={{ fontFamily: SANS }}>Documentos · Certidões · Pagamentos</text>
        </g>
      </g>
    </svg>
  );
}

// ── 04 · Janela de propostas: três propostas lado a lado, com data limite ──
export function ArtPropostas({ fit = "slice" }) {
  const cards = [
    { k: "A", v: "212 000 €", r: -13, cx: 455, cy: 500 },
    { k: "C", v: "218 500 €", r: 13, cx: 745, cy: 500 },
    { k: "B", v: "221 000 €", r: 0, cx: 600, cy: 470, top: true },
  ];
  return (
    <svg viewBox="0 0 1200 1200" preserveAspectRatio={`xMidYMid ${fit}`} className="h-full w-full" role="img" aria-label="Três propostas de compra lado a lado, com data limite">
      <Backdrop id={`a4${fit}`} />
      {/* data limite */}
      <g className="q-art-float q-art-float--slow">
        <rect x="430" y="168" width="340" height="56" rx="28" fill="#F5F0EA" fillOpacity="0.08" stroke="#A89482" strokeOpacity="0.5" />
        <circle cx="468" cy="196" r="14" fill="none" stroke="#F5F0EA" strokeWidth="2.5" />
        <path d="M468 187 v10 l7 5" stroke="#F5F0EA" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <text x="496" y="203" fontSize="19" letterSpacing="1" fill="#F5F0EA" style={{ fontFamily: SANS }}>Data limite · sexta, 18h</text>
      </g>
      <g className="q-art-float">
        {cards.map((c) => (
          <g key={c.k} transform={`rotate(${c.r} ${c.cx} ${c.cy + 170})`} filter={`url(#a4${fit}-shadow)`}>
            <rect x={c.cx - 135} y={c.cy - 180} width="270" height="360" rx="18" fill={c.top ? `url(#a4${fit}-paper)` : "#E9E0D6"} />
            <text x={c.cx - 105} y={c.cy - 132} fontSize="14" letterSpacing="3" fill="#93664C" style={{ fontFamily: SANS, fontWeight: 600 }}>PROPOSTA {c.k}</text>
            <Lines x={c.cx - 105} y={c.cy - 104} w={150} n={2} gap={20} />
            <text x={c.cx - 105} y={c.cy - 4} fontSize={c.top ? 40 : 34} fill="#221A16" style={{ fontFamily: SERIF }}>{c.v}</text>
            <line x1={c.cx - 105} x2={c.cx + 105} y1={c.cy + 22} y2={c.cy + 22} stroke="#D9CBBE" />
            {/* crédito simulado */}
            <circle cx={c.cx - 93} cy={c.cy + 62} r="13" fill={c.top ? "#221A16" : "none"} stroke="#4E3D33" strokeWidth="2" />
            <path d={`M${c.cx - 99} ${c.cy + 62} l4 5 l9 -10`} stroke={c.top ? "#F5F0EA" : "#4E3D33"} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x={c.cx - 70} y={c.cy + 69} fontSize="17" fill="#4E3D33" style={{ fontFamily: SANS }}>Crédito simulado</text>
            {c.top && <Tag x={c.cx - 105} y={c.cy + 108} dark>MELHOR</Tag>}
          </g>
        ))}
      </g>
      <text x="600" y="790" textAnchor="middle" fontSize="13" letterSpacing="3" fill="#A89482" fillOpacity="0.7" style={{ fontFamily: SANS }}>EXEMPLO</text>
    </svg>
  );
}

// ── 05 · Escritura: a chave da casa pousada sobre a escritura assinada ──
export function ArtEscritura({ fit = "slice" }) {
  return (
    <svg viewBox="0 0 1200 1200" preserveAspectRatio={`xMidYMid ${fit}`} className="h-full w-full" role="img" aria-label="Chave da casa sobre a escritura assinada">
      <Backdrop id={`a5${fit}`} />
      <defs>
        <linearGradient id={`a5${fit}-key`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBF8F4" />
          <stop offset="45%" stopColor="#D9CBBE" />
          <stop offset="100%" stopColor="#A89482" />
        </linearGradient>
      </defs>
      <g className="q-art-float q-art-float--slow">
        <g transform="rotate(-4 600 450)" filter={`url(#a5${fit}-shadow)`}>
          <rect x="420" y="170" width="360" height="520" rx="16" fill={`url(#a5${fit}-paper)`} />
          <text x="600" y="228" textAnchor="middle" fontSize="14" letterSpacing="4" fill="#93664C" style={{ fontFamily: SANS, fontWeight: 600 }}>ESCRITURA</text>
          <text x="600" y="262" textAnchor="middle" fontSize="22" fill="#221A16" style={{ fontFamily: SERIF }}>Compra e venda</text>
          <line x1="560" x2="640" y1="282" y2="282" stroke="#A89482" />
          <Lines x={460} y={310} w={280} n={5} />
          <Lines x={460} y={440} w={280} n={3} />
          {/* assinaturas */}
          <path d="M462 600 c18 -30 34 -30 30 -6 s20 10 34 -10 s16 14 40 -2" stroke="#221A16" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <line x1="460" x2="580" y1="616" y2="616" stroke="#CDBFB2" />
          <path d="M628 598 c10 -24 30 -26 26 -4 c-4 18 18 12 30 -8 c8 -14 20 -6 32 -4" stroke="#221A16" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <line x1="620" x2="740" y1="616" y2="616" stroke="#CDBFB2" />
          {/* selo */}
          <circle cx="702" cy="520" r="34" fill="none" stroke="#93664C" strokeWidth="2.5" />
          <circle cx="702" cy="520" r="25" fill="none" stroke="#93664C" strokeWidth="1.2" strokeDasharray="3 4" />
          <path d="M702 504 l5 10 l11 2 l-8 8 l2 11 l-10 -5 l-10 5 l2 -11 l-8 -8 l11 -2z" fill="#93664C" />
        </g>
      </g>
      {/* chave com a cabeça em forma de casa */}
      <g className="q-art-float" filter={`url(#a5${fit}-shadow)`}>
        <g transform="rotate(-28 560 640)">
          <path d="M380 640 l70 -62 l70 62 v70 h-140z" fill="none" stroke={`url(#a5${fit}-key)`} strokeWidth="22" strokeLinejoin="round" />
          <circle cx="450" cy="660" r="16" fill="none" stroke={`url(#a5${fit}-key)`} strokeWidth="9" />
          <rect x="530" y="636" width="330" height="26" rx="13" fill={`url(#a5${fit}-key)`} />
          <path d="M780 660 v44 h24 v-22 h22 v32 h26 v-54" fill={`url(#a5${fit}-key)`} />
          <circle cx="360" cy="604" r="42" fill="none" stroke="#A89482" strokeWidth="5" />
        </g>
      </g>
    </svg>
  );
}
