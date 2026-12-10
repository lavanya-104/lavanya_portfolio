const ProjectArtwork = ({ projectId }) => {
  switch (projectId) {
    case 'hazardeye':
      return (
        <svg viewBox="0 0 420 250" fill="none" className="case-art-svg" aria-hidden="true">
          <rect width="420" height="250" fill="#DCEAF4" />
          <path d="M36 44H384M36 206H384" stroke="#C8CBE8" strokeDasharray="4 4" />
          <circle cx="210" cy="125" r="76" fill="#F8F5EF" stroke="#BBD8D2" strokeWidth="1.4" />
          <circle cx="210" cy="125" r="48" stroke="#C7A8BB" strokeWidth="1.4" strokeDasharray="5 5" />
          <path
            d="M116 125C148 76 272 76 304 125C272 174 148 174 116 125Z"
            fill="#F8F5EF"
            stroke="#123F43"
            strokeWidth="1.8"
          />
          <circle cx="210" cy="125" r="19" fill="#123F43" />
          <circle cx="210" cy="125" r="6" fill="#DCE8D8" />
          <rect x="44" y="172" width="96" height="26" rx="13" fill="#F8F5EF" stroke="#BBD8D2" strokeWidth="1.2" />
          <text x="92" y="189" textAnchor="middle" fill="#123F43" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600">
            OFFLINE SYNC
          </text>
          <path d="M294 58H334L356 80" stroke="#123F43" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="356" cy="80" r="4.5" fill="#C7A8BB" />
        </svg>
      );

    case 'urbancool-ai':
      return (
        <svg viewBox="0 0 420 250" fill="none" className="case-art-svg" aria-hidden="true">
          <rect width="420" height="250" fill="#DCE8D8" fillOpacity="0.65" />
          <path d="M40 70L140 48L240 82L340 42L380 76" stroke="#BBD8D2" strokeWidth="1.4" />
          <path d="M40 120L140 98L240 132L340 92L380 126" stroke="#BBD8D2" strokeWidth="1.4" />
          <path d="M40 170L140 148L240 182L340 142L380 176" stroke="#BBD8D2" strokeWidth="1.4" />
          <circle cx="176" cy="122" r="58" fill="#F0DCE5" fillOpacity="0.82" stroke="#C7A8BB" strokeWidth="1.4" />
          <circle cx="176" cy="122" r="32" fill="#BBD8D2" fillOpacity="0.65" stroke="#123F43" strokeWidth="1.4" />
          <circle cx="284" cy="144" r="38" fill="#F8F5EF" fillOpacity="0.94" stroke="#BBD8D2" strokeWidth="1.4" />
          <circle cx="176" cy="122" r="7" fill="#49364F" />
          <rect x="268" y="42" width="112" height="28" rx="14" fill="#F8F5EF" stroke="#BBD8D2" strokeWidth="1.2" />
          <text x="324" y="60" textAnchor="middle" fill="#123F43" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600">
            SPATIAL GRID
          </text>
        </svg>
      );

    case 'vividyou':
      return (
        <svg viewBox="0 0 420 250" fill="none" className="case-art-svg" aria-hidden="true">
          <rect width="420" height="250" fill="#F0DCE5" fillOpacity="0.72" />
          <circle cx="164" cy="125" r="64" fill="#F8F5EF" stroke="#C7A8BB" strokeWidth="1.5" />
          <circle cx="256" cy="125" r="64" fill="#E5DFF2" fillOpacity="0.82" stroke="#49364F" strokeWidth="1.5" />
          <circle cx="144" cy="116" r="18" fill="#F0DCE5" stroke="#49364F" strokeOpacity="0.28" />
          <circle cx="188" cy="142" r="18" fill="#DCEAF4" stroke="#49364F" strokeOpacity="0.28" />
          <circle cx="242" cy="108" r="18" fill="#C7A8BB" stroke="#49364F" strokeOpacity="0.28" />
          <circle cx="272" cy="148" r="18" fill="#49364F" stroke="#F8F5EF" strokeOpacity="0.5" />
          <rect x="40" y="34" width="106" height="26" rx="13" fill="#F8F5EF" stroke="#C7A8BB" strokeWidth="1.2" />
          <text x="93" y="51" textAnchor="middle" fill="#49364F" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600">
            COLOR THEORY
          </text>
        </svg>
      );

    case 'modular-ugv':
      return (
        <svg viewBox="0 0 420 250" fill="none" className="case-art-svg" aria-hidden="true">
          <rect width="420" height="250" fill="#BBD8D2" fillOpacity="0.34" />
          <path d="M210 58C268 58 314 88 332 128" stroke="#123F43" strokeWidth="1.6" strokeDasharray="4 4" />
          <path d="M210 38C284 38 340 76 362 132" stroke="#C8CBE8" strokeWidth="1.5" strokeDasharray="6 4" />
          <rect x="116" y="114" width="176" height="54" rx="12" fill="#F8F5EF" stroke="#123F43" strokeWidth="1.6" />
          <rect x="156" y="84" width="84" height="30" rx="8" fill="#DCE8D8" stroke="#123F43" strokeWidth="1.5" />
          <circle cx="198" cy="99" r="7" fill="#C7A8BB" />
          <circle cx="148" cy="176" r="22" fill="#123F43" />
          <circle cx="148" cy="176" r="8" fill="#DCE8D8" />
          <circle cx="260" cy="176" r="22" fill="#123F43" />
          <circle cx="260" cy="176" r="8" fill="#DCE8D8" />
          <line x1="88" y1="198" x2="332" y2="198" stroke="#123F43" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'smart-pill-box':
      return (
        <svg viewBox="0 0 420 250" fill="none" className="case-art-svg" aria-hidden="true">
          <rect width="420" height="250" fill="#E5DFF2" fillOpacity="0.65" />
          <rect x="86" y="56" width="248" height="138" rx="20" fill="#F8F5EF" stroke="#49364F" strokeWidth="1.6" />
          <line x1="168" y1="56" x2="168" y2="194" stroke="#C7A8BB" strokeWidth="1.5" />
          <line x1="252" y1="56" x2="252" y2="194" stroke="#C7A8BB" strokeWidth="1.5" />
          <line x1="86" y1="125" x2="334" y2="125" stroke="#C7A8BB" strokeWidth="1.5" />
          <rect x="108" y="76" width="38" height="28" rx="14" fill="#DCE8D8" stroke="#123F43" strokeWidth="1.4" />
          <rect x="191" y="144" width="38" height="28" rx="14" fill="#C7A8BB" />
          <circle cx="293" cy="90" r="14" fill="#DCEAF4" stroke="#123F43" strokeWidth="1.4" />
          <path d="M287 90L291 94L300 85" stroke="#123F43" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'caloriecraft':
      return (
        <svg viewBox="0 0 420 250" fill="none" className="case-art-svg" aria-hidden="true">
          <rect width="420" height="250" fill="#F0DCE5" fillOpacity="0.52" />
          <circle cx="170" cy="125" r="64" fill="#F8F5EF" stroke="#49364F" strokeWidth="1.5" />
          <circle cx="170" cy="125" r="44" fill="#E5DFF2" fillOpacity="0.65" stroke="#C7A8BB" strokeWidth="1.3" strokeDasharray="4 4" />
          <path d="M170 81V125L206 146" stroke="#49364F" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="256" y="70" width="114" height="110" rx="14" fill="#F8F5EF" stroke="#C8CBE8" strokeWidth="1.4" />
          <rect x="274" y="92" width="78" height="10" rx="5" fill="#C7A8BB" />
          <rect x="274" y="114" width="60" height="10" rx="5" fill="#C8CBE8" />
          <rect x="274" y="136" width="44" height="10" rx="5" fill="#123F43" />
        </svg>
      );

    case 'customer-complaint-ai':
      return (
        <svg viewBox="0 0 420 250" fill="none" className="case-art-svg" aria-hidden="true">
          <rect width="420" height="250" fill="#E5DFF2" fillOpacity="0.62" />
          <rect x="64" y="48" width="292" height="154" rx="16" fill="#F8F5EF" stroke="#49364F" strokeWidth="1.5" />
          <rect x="86" y="72" width="144" height="14" rx="7" fill="#DCEAF4" stroke="#123F43" strokeWidth="1.2" />
          <rect x="86" y="98" width="186" height="10" rx="5" fill="#C7A8BB" fillOpacity="0.55" />
          <rect x="86" y="118" width="152" height="10" rx="5" fill="#BBD8D2" />
          <circle cx="304" cy="144" r="32" fill="#F0DCE5" stroke="#49364F" strokeWidth="1.4" />
          <path d="M292 144L300 152L318 134" stroke="#123F43" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="86" y="152" width="108" height="26" rx="13" fill="#123F43" />
          <text x="140" y="169" textAnchor="middle" fill="#F8F5EF" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600">
            PATTERN AI
          </text>
        </svg>
      );

    case 'tourism-platform':
      return (
        <svg viewBox="0 0 420 250" fill="none" className="case-art-svg" aria-hidden="true">
          <rect width="420" height="250" fill="#DCEAF4" fillOpacity="0.72" />
          <path d="M68 178C124 102 184 148 232 94C276 44 328 96 356 68" stroke="#123F43" strokeWidth="1.8" strokeDasharray="5 5" />
          <circle cx="68" cy="178" r="10" fill="#F8F5EF" stroke="#123F43" strokeWidth="2" />
          <circle cx="232" cy="94" r="11" fill="#F0DCE5" stroke="#49364F" strokeWidth="2" />
          <circle cx="356" cy="68" r="12" fill="#BBD8D2" stroke="#123F43" strokeWidth="2" />
          <rect x="254" y="168" width="114" height="28" rx="14" fill="#F8F5EF" stroke="#BBD8D2" strokeWidth="1.2" />
          <text x="311" y="186" textAnchor="middle" fill="#123F43" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600">
            ROUTE DISCOVERY
          </text>
        </svg>
      );

    case 'e-commerce':
      return (
        <svg viewBox="0 0 420 250" fill="none" className="case-art-svg" aria-hidden="true">
          <rect width="420" height="250" fill="#E5DFF2" fillOpacity="0.62" />
          <rect x="86" y="64" width="248" height="122" rx="16" fill="#F8F5EF" stroke="#49364F" strokeWidth="1.5" />
          <rect x="112" y="88" width="84" height="74" rx="10" fill="#F0DCE5" stroke="#C7A8BB" strokeWidth="1.2" />
          <rect x="214" y="92" width="96" height="12" rx="6" fill="#C8CBE8" />
          <rect x="214" y="116" width="72" height="10" rx="5" fill="#DCE8D8" />
          <rect x="214" y="140" width="58" height="20" rx="10" fill="#123F43" />
        </svg>
      );

    case 'event-countdown':
    default:
      return (
        <svg viewBox="0 0 420 250" fill="none" className="case-art-svg" aria-hidden="true">
          <rect width="420" height="250" fill="#DCE8D8" fillOpacity="0.58" />
          <rect x="92" y="68" width="68" height="114" rx="14" fill="#F8F5EF" stroke="#123F43" strokeWidth="1.5" />
          <rect x="176" y="68" width="68" height="114" rx="14" fill="#F8F5EF" stroke="#49364F" strokeWidth="1.5" />
          <rect x="260" y="68" width="68" height="114" rx="14" fill="#F8F5EF" stroke="#123F43" strokeWidth="1.5" />
          <circle cx="126" cy="125" r="14" fill="#F0DCE5" />
          <circle cx="210" cy="125" r="14" fill="#E5DFF2" />
          <circle cx="294" cy="125" r="14" fill="#BBD8D2" />
        </svg>
      );
  }
};

export default ProjectArtwork;
