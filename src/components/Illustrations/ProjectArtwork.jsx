const ProjectArtwork = ({ projectId, accent = '#A64B3C' }) => {
  switch (projectId) {
    case 'hazardeye':
      return (
        <svg viewBox="0 0 320 190" fill="none" className="project-art-svg" aria-hidden="true">
          <rect width="320" height="190" fill="#0C1220" />
          <path d="M24 24H296M24 166H296" stroke="#8993A4" strokeOpacity="0.16" strokeDasharray="4 4" />
          <circle cx="160" cy="95" r="58" stroke="#8993A4" strokeOpacity="0.32" strokeWidth="1.2" />
          <circle cx="160" cy="95" r="38" stroke={accent} strokeOpacity="0.7" strokeWidth="1.4" strokeDasharray="5 5" />
          <path d="M84 95C108 58 212 58 236 95C212 132 108 132 84 95Z" fill="#111827" stroke="#EAE4D8" strokeOpacity="0.75" strokeWidth="1.4" />
          <circle cx="160" cy="95" r="15" fill={accent} fillOpacity="0.88" stroke="#EAE4D8" strokeWidth="1.3" />
          <circle cx="160" cy="95" r="4.5" fill="#EAE4D8" />
          <rect x="26" y="132" width="78" height="22" rx="11" fill="#111827" stroke="#8993A4" strokeOpacity="0.4" strokeWidth="1" />
          <text x="65" y="146" textAnchor="middle" fill="#EAE4D8" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="500">
            OFFLINE SYNC
          </text>
          <path d="M224 44L258 44L276 62" stroke="#A64B3C" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="276" cy="62" r="3.5" fill="#A64B3C" stroke="#EAE4D8" strokeWidth="1.1" />
        </svg>
      );

    case 'event-countdown':
      return (
        <svg viewBox="0 0 320 190" fill="none" className="project-art-svg" aria-hidden="true">
          <rect width="320" height="190" fill="#0C1220" />
          <circle cx="152" cy="95" r="62" fill="#111827" stroke="#8993A4" strokeOpacity="0.45" strokeWidth="1.3" />
          <circle cx="152" cy="95" r="44" stroke="#8993A4" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="3 5" />
          <path d="M152 95L152 52M152 95L188 112" stroke="#EAE4D8" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="152" cy="95" r="5.5" fill="#A64B3C" stroke="#EAE4D8" strokeWidth="1.2" />
          <rect x="210" y="34" width="84" height="30" rx="8" fill="#111827" stroke="#8993A4" strokeOpacity="0.45" strokeWidth="1.1" />
          <text x="252" y="53" textAnchor="middle" fill="#EAE4D8" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="500">
            T-00:42:18
          </text>
          <rect x="34" y="136" width="58" height="16" rx="8" fill="#A64B3C" fillOpacity="0.25" stroke="#A64B3C" strokeWidth="1.1" />
        </svg>
      );

    case 'tourism-platform':
      return (
        <svg viewBox="0 0 320 190" fill="none" className="project-art-svg" aria-hidden="true">
          <rect width="320" height="190" fill="#0C1220" />
          <path d="M24 146C72 110 112 152 162 118C210 86 244 128 296 86" stroke="#8993A4" strokeOpacity="0.24" strokeWidth="1.2" />
          <path d="M24 122C80 86 124 128 176 94C224 62 252 102 296 62" stroke="#B89B72" strokeOpacity="0.7" strokeWidth="1.6" strokeDasharray="5 5" />
          <path d="M114 78C114 60 128 46 146 46C164 46 178 60 178 78C178 102 146 132 146 132C146 132 114 102 114 78Z" fill="#A64B3C" fillOpacity="0.88" stroke="#EAE4D8" strokeWidth="1.4" />
          <circle cx="146" cy="76" r="9.5" fill="#111827" stroke="#EAE4D8" strokeWidth="1.3" />
          <circle cx="242" cy="52" r="15" fill="#111827" stroke="#B89B72" strokeWidth="1.4" />
          <path d="M242 32V72M222 52H262" stroke="#8993A4" strokeWidth="1" strokeOpacity="0.45" />
        </svg>
      );

    case 'smart-pill-box':
      return (
        <svg viewBox="0 0 320 190" fill="none" className="project-art-svg" aria-hidden="true">
          <rect width="320" height="190" fill="#0C1220" />
          <rect x="66" y="42" width="188" height="106" rx="18" fill="#111827" stroke="#8993A4" strokeOpacity="0.5" strokeWidth="1.4" />
          <line x1="128" y1="42" x2="128" y2="148" stroke="#8993A4" strokeOpacity="0.3" strokeWidth="1.2" />
          <line x1="192" y1="42" x2="192" y2="148" stroke="#8993A4" strokeOpacity="0.3" strokeWidth="1.2" />
          <line x1="66" y1="95" x2="254" y2="95" stroke="#8993A4" strokeOpacity="0.3" strokeWidth="1.2" />
          <rect x="82" y="57" width="30" height="22" rx="11" fill="#7D9488" fillOpacity="0.7" stroke="#EAE4D8" strokeOpacity="0.7" strokeWidth="1.2" />
          <rect x="145" y="110" width="30" height="22" rx="11" fill="#A64B3C" fillOpacity="0.82" stroke="#EAE4D8" strokeOpacity="0.7" strokeWidth="1.2" />
          <circle cx="223" cy="68" r="11" fill="#172033" stroke="#7D9488" strokeWidth="1.3" />
          <path d="M218 68L222 72L229 64" stroke="#EAE4D8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'e-commerce':
      return (
        <svg viewBox="0 0 320 190" fill="none" className="project-art-svg" aria-hidden="true">
          <rect width="320" height="190" fill="#0C1220" />
          <rect x="52" y="34" width="144" height="122" rx="12" fill="#111827" stroke="#8993A4" strokeOpacity="0.45" strokeWidth="1.3" />
          <rect x="66" y="50" width="116" height="58" rx="7" fill="#7B92B0" fillOpacity="0.16" stroke="#7B92B0" strokeOpacity="0.45" strokeWidth="1.1" />
          <rect x="66" y="120" width="70" height="8" rx="4" fill="#EAE4D8" fillOpacity="0.7" />
          <rect x="66" y="135" width="46" height="7" rx="3.5" fill="#A64B3C" />
          <rect x="176" y="76" width="96" height="78" rx="12" fill="#172033" stroke="#EAE4D8" strokeOpacity="0.55" strokeWidth="1.3" />
          <path d="M204 76V64C204 53 213 44 224 44C235 44 244 53 244 64V76" stroke="#EAE4D8" strokeOpacity="0.7" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="224" cy="115" r="11" fill="#A64B3C" fillOpacity="0.85" stroke="#EAE4D8" strokeWidth="1.2" />
        </svg>
      );

    case 'ugv-robotics':
    default:
      return (
        <svg viewBox="0 0 320 190" fill="none" className="project-art-svg" aria-hidden="true">
          <rect width="320" height="190" fill="#0C1220" />
          <path d="M160 44C204 44 240 66 254 98" stroke="#7B92B0" strokeOpacity="0.7" strokeWidth="1.4" strokeDasharray="4 4" />
          <path d="M160 28C218 28 264 58 280 100" stroke="#A64B3C" strokeOpacity="0.7" strokeWidth="1.3" strokeDasharray="6 4" />
          <rect x="88" y="88" width="136" height="44" rx="10" fill="#A64B3C" fillOpacity="0.85" stroke="#EAE4D8" strokeOpacity="0.75" strokeWidth="1.4" />
          <rect x="118" y="64" width="64" height="24" rx="7" fill="#111827" stroke="#EAE4D8" strokeOpacity="0.75" strokeWidth="1.3" />
          <circle cx="150" cy="76" r="5.5" fill="#7B92B0" stroke="#EAE4D8" strokeWidth="1.2" />
          <circle cx="112" cy="138" r="17" fill="#111827" stroke="#EAE4D8" strokeOpacity="0.65" strokeWidth="1.3" />
          <circle cx="112" cy="138" r="6" fill="#EAE4D8" fillOpacity="0.85" />
          <circle cx="200" cy="138" r="17" fill="#111827" stroke="#EAE4D8" strokeOpacity="0.65" strokeWidth="1.3" />
          <circle cx="200" cy="138" r="6" fill="#EAE4D8" fillOpacity="0.85" />
          <line x1="68" y1="156" x2="252" y2="156" stroke="#8993A4" strokeOpacity="0.5" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
  }
};

export default ProjectArtwork;
