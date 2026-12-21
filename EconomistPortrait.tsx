interface EconomistPortraitProps {
  id: string;
  name: string;
  className?: string;
}

/**
 * Uniform monochrome archival plate illustrations for the 9 economists.
 * Crafted with bespoke historical silhouette contours, stipple/engraving linework,
 * and technical coordinate framing so no fragile external portrait URLs can break.
 */
export function EconomistPortrait({ id, name, className = '' }: EconomistPortraitProps) {
  const renderBust = () => {
    switch (id) {
      case 'smith':
        // 18th-century profile with curled Enlightenment wig & cravat
        return (
          <g>
            {/* Shoulders & coat */}
            <path d="M28 180 C34 148, 56 136, 76 132 L104 132 C124 136, 146 148, 152 180 Z" fill="#1A1D20" stroke="#F2F4F3" strokeOpacity="0.45" strokeWidth="1.2" />
            {/* Cravat & collar */}
            <path d="M74 130 L90 154 L106 130 Z" fill="#D5D9D7" fillOpacity="0.85" />
            {/* Wig curls (18th century) */}
            <path d="M58 106 C50 96, 52 72, 62 56 C72 40, 102 36, 118 52 C128 62, 130 82, 122 98 C126 110, 120 124, 110 128 L66 126 C56 122, 54 114, 58 106 Z" fill="#2A2F33" stroke="#F2F4F3" strokeOpacity="0.65" strokeWidth="1.2" />
            {/* Side-profile face */}
            <path d="M78 60 C96 58, 112 66, 115 80 L121 93 L114 96 L116 105 L111 108 L113 115 C110 124, 100 130, 88 128 C76 126, 70 112, 72 95 C72 78, 72 65, 78 60 Z" fill="#E5E8E6" fillOpacity="0.9" />
            {/* Engraving contour lines */}
            <path d="M62 72 Q68 85 63 100 M68 62 Q73 78 68 95 M94 82 L106 82" stroke="#090A0B" strokeWidth="1.1" fill="none" />
          </g>
        );
      case 'ricardo':
        // Early 19th-c Regency gentleman: swept-back hair, sharp nose, high stock collar
        return (
          <g>
            <path d="M26 180 C32 146, 54 134, 74 128 L106 128 C126 134, 148 146, 154 180 Z" fill="#181B1E" stroke="#F2F4F3" strokeOpacity="0.5" strokeWidth="1.2" />
            <path d="M76 124 L90 148 L104 124 L100 116 L80 116 Z" fill="#F2F4F3" fillOpacity="0.9" />
            {/* Head & face */}
            <path d="M68 74 C68 50, 112 50, 112 74 L111 100 C110 116, 100 124, 90 124 C80 124, 70 116, 69 100 Z" fill="#E1E4E2" fillOpacity="0.9" />
            {/* Regency sideburns & wavy hair */}
            <path d="M66 78 C64 56, 76 42, 92 42 C108 42, 117 56, 114 78 C111 66, 102 60, 90 60 C78 60, 70 66, 66 78 Z" fill="#1D2024" stroke="#F2F4F3" strokeOpacity="0.5" strokeWidth="1" />
            <path d="M68 80 L73 96 M112 80 L107 96 M80 84 L86 84 M94 84 L100 84 M85 107 L95 107" stroke="#090A0B" strokeWidth="1.2" fill="none" />
          </g>
        );
      case 'say':
        // French Empire high-lapel coat, neat cropped hair
        return (
          <g>
            <path d="M28 180 C34 148, 56 135, 75 130 L105 130 C124 135, 146 148, 152 180 Z" fill="#1B1E22" stroke="#F2F4F3" strokeOpacity="0.5" strokeWidth="1.2" />
            <path d="M72 130 L84 156 L90 140 L96 156 L108 130 Z" fill="#D8DCD9" fillOpacity="0.85" />
            <path d="M68 72 C68 48, 112 48, 112 72 L111 102 C109 117, 100 125, 90 125 C80 125, 71 117, 69 102 Z" fill="#E4E7E5" fillOpacity="0.9" />
            <path d="M66 76 C65 54, 78 44, 91 44 C105 44, 115 54, 114 76 C109 62, 99 58, 90 58 C80 58, 72 64, 66 76 Z" fill="#23272B" />
            <path d="M78 83 L86 83 M94 83 L102 83 M90 85 L90 98 M83 108 Q90 111 97 108" stroke="#090A0B" strokeWidth="1.2" fill="none" />
          </g>
        );
      case 'malthus':
        // Clerical collar, calm Victorian brow, receding hairline
        return (
          <g>
            <path d="M26 180 C34 148, 56 136, 76 131 L104 131 C124 136, 146 148, 154 180 Z" fill="#15181B" stroke="#F2F4F3" strokeOpacity="0.5" strokeWidth="1.2" />
            <path d="M79 128 L90 144 L101 128 Z" fill="#F2F4F3" fillOpacity="0.92" />
            <path d="M69 72 C69 48, 111 48, 111 72 L110 102 C108 117, 99 125, 90 125 C81 125, 72 117, 70 102 Z" fill="#DFE3E0" fillOpacity="0.9" />
            {/* Side curls + high forehead */}
            <path d="M65 88 C63 70, 68 58, 74 56 C70 66, 70 78, 71 92 Z M115 88 C117 70, 112 58, 106 56 C110 66, 110 78, 109 92 Z" fill="#282C30" />
            <path d="M78 84 L85 84 M95 84 L102 84 M90 86 L90 99 M84 109 L96 109" stroke="#090A0B" strokeWidth="1.2" fill="none" />
          </g>
        );
      case 'mill':
        // High bald dome forehead, sharp cheekbones, side tufts, Victorian frock coat
        return (
          <g>
            <path d="M26 180 C34 146, 56 135, 76 130 L104 130 C124 135, 146 146, 154 180 Z" fill="#16191C" stroke="#F2F4F3" strokeOpacity="0.5" strokeWidth="1.2" />
            <path d="M77 128 L90 150 L103 128 Z" fill="#EAECEB" fillOpacity="0.88" />
            <path d="M70 66 C70 43, 110 43, 110 66 L108 102 C106 117, 98 126, 90 126 C82 126, 74 117, 72 102 Z" fill="#E3E6E4" fillOpacity="0.92" />
            {/* Side hair tufts only */}
            <path d="M66 90 C65 78, 67 68, 71 66 L72 94 Z M114 90 C115 78, 113 68, 109 66 L108 94 Z" fill="#202428" />
            <path d="M78 82 L86 82 M94 82 L102 82 M90 83 L90 99 M84 110 Q90 108 96 110" stroke="#090A0B" strokeWidth="1.2" fill="none" />
          </g>
        );
      case 'menger':
        // Full Austrian professorial beard & moustache
        return (
          <g>
            <path d="M26 180 C34 146, 56 135, 75 130 L105 130 C124 135, 146 146, 154 180 Z" fill="#1A1D21" stroke="#F2F4F3" strokeOpacity="0.5" strokeWidth="1.2" />
            <path d="M70 68 C70 46, 110 46, 110 68 L110 100 C110 116, 101 124, 90 124 C79 124, 70 116, 70 100 Z" fill="#E1E4E2" fillOpacity="0.9" />
            {/* Hair */}
            <path d="M67 74 C66 50, 76 42, 90 42 C104 42, 114 50, 113 74 C107 60, 99 56, 90 56 C81 56, 73 60, 67 74 Z" fill="#23272B" />
            {/* Long beard */}
            <path d="M70 96 C70 120, 78 142, 90 144 C102 142, 110 120, 110 96 C103 102, 97 104, 90 104 C83 104, 77 102, 70 96 Z" fill="#2B3035" stroke="#F2F4F3" strokeOpacity="0.4" strokeWidth="1" />
            <path d="M78 81 L86 81 M94 81 L102 81 M90 83 L90 95" stroke="#090A0B" strokeWidth="1.2" fill="none" />
          </g>
        );
      case 'jevons':
        // Thick Victorian full beard, broad brow
        return (
          <g>
            <path d="M26 180 C34 146, 56 135, 76 130 L104 130 C124 135, 146 146, 154 180 Z" fill="#171A1E" stroke="#F2F4F3" strokeOpacity="0.5" strokeWidth="1.2" />
            <path d="M69 70 C69 47, 111 47, 111 70 L110 102 L70 102 Z" fill="#E3E6E4" fillOpacity="0.9" />
            <path d="M67 76 C66 52, 77 44, 90 44 C103 44, 114 52, 113 76 C108 62, 100 59, 90 59 C80 59, 72 62, 67 76 Z" fill="#25292E" />
            <path d="M68 94 C66 118, 74 136, 90 138 C106 136, 114 118, 112 94 C104 99, 96 101, 90 101 C84 101, 76 99, 68 94 Z" fill="#22262A" stroke="#F2F4F3" strokeOpacity="0.4" strokeWidth="1" />
            <path d="M78 82 L86 82 M94 82 L102 82 M90 84 L90 94" stroke="#090A0B" strokeWidth="1.2" fill="none" />
          </g>
        );
      case 'walras':
        // Pince-nez spectacles, neat goatee/moustache, wavy hair
        return (
          <g>
            <path d="M28 180 C34 148, 56 136, 75 130 L105 130 C124 136, 146 148, 152 180 Z" fill="#181B1F" stroke="#F2F4F3" strokeOpacity="0.5" strokeWidth="1.2" />
            <path d="M79 128 L90 146 L101 128 Z" fill="#E5E8E6" fillOpacity="0.88" />
            <path d="M70 70 C70 46, 110 46, 110 70 L108 104 C106 118, 98 126, 90 126 C82 126, 74 118, 72 104 Z" fill="#E2E5E3" fillOpacity="0.9" />
            <path d="M67 74 C65 50, 77 42, 90 42 C103 42, 115 50, 113 74 C107 60, 99 57, 90 57 C81 57, 73 60, 67 74 Z" fill="#24282D" />
            {/* Spectacles */}
            <circle cx="82" cy="82" r="5.5" fill="none" stroke="#090A0B" strokeWidth="1.3" />
            <circle cx="98" cy="82" r="5.5" fill="none" stroke="#090A0B" strokeWidth="1.3" />
            <line x1="87.5" y1="82" x2="92.5" y2="82" stroke="#090A0B" strokeWidth="1.3" />
            {/* Moustache & goatee */}
            <path d="M81 104 Q90 99 99 104 M86 115 L90 125 L94 115" stroke="#1E2226" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'marshall':
      default:
        // Iconic Cambridge white walrus moustache, white hair, scholarly brow
        return (
          <g>
            <path d="M26 180 C34 146, 56 135, 76 130 L104 130 C124 135, 146 146, 154 180 Z" fill="#171A1D" stroke="#F2F4F3" strokeOpacity="0.55" strokeWidth="1.2" />
            <path d="M79 128 L90 148 L101 128 Z" fill="#F2F4F3" fillOpacity="0.9" />
            <path d="M69 70 C69 47, 111 47, 111 70 L109 103 C107 118, 99 126, 90 126 C81 126, 73 118, 71 103 Z" fill="#E4E7E5" fillOpacity="0.92" />
            {/* Silver hair */}
            <path d="M66 76 C65 52, 76 42, 90 42 C104 42, 115 52, 114 76 C108 61, 99 58, 90 58 C81 58, 72 61, 66 76 Z" fill="#9DA4A8" />
            {/* Iconic white walrus moustache */}
            <path d="M74 103 C78 97, 86 98, 90 101 C94 98, 102 97, 106 103 C107 111, 99 114, 90 109 C81 114, 73 111, 74 103 Z" fill="#F2F4F3" stroke="#090A0B" strokeWidth="0.9" />
            <path d="M78 82 L86 82 M94 82 L102 82 M90 84 L90 96" stroke="#090A0B" strokeWidth="1.2" fill="none" />
          </g>
        );
    }
  };

  return (
    <div
      className={`relative overflow-hidden border border-white/15 bg-[#0E1012] ${className}`}
      role="img"
      aria-label={`${name} 档案单色肖像版画`}
    >
      <svg
        viewBox="0 0 180 180"
        className="h-full w-full block"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`hatch-${id}`} width="6" height="6" patternUnits="userSpaceOnUse">
            <line x1="0" y1="6" x2="6" y2="0" stroke="rgba(242,244,243,0.06)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="180" height="180" fill="#0E1012" />
        <rect width="180" height="180" fill={`url(#hatch-${id})`} />
        {/* Archival reticle & coordinate ticks */}
        <circle cx="90" cy="90" r="68" fill="none" stroke="rgba(242,244,243,0.1)" strokeDasharray="3 4" strokeWidth="0.8" />
        <line x1="12" y1="90" x2="24" y2="90" stroke="rgba(200,249,4,0.45)" strokeWidth="1" />
        <line x1="156" y1="90" x2="168" y2="90" stroke="rgba(200,249,4,0.45)" strokeWidth="1" />
        <line x1="90" y1="10" x2="90" y2="20" stroke="rgba(242,244,243,0.25)" strokeWidth="1" />
        {renderBust()}
        {/* Corner registration brackets */}
        <path d="M8 18 L8 8 L18 8 M162 8 L172 8 L172 18 M8 162 L8 172 L18 172 M162 172 L172 172 L172 162" fill="none" stroke="rgba(242,244,243,0.3)" strokeWidth="1" />
      </svg>
      {/* Hover scan beam */}
      <div
        aria-hidden="true"
        className="portrait-scan-line pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-transparent via-[#C8F904]/25 to-transparent"
      />
    </div>
  );
}
