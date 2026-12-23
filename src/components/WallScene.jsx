import React from 'react';
import { assetUrl, thumbUrl, handleImageError } from '../data/portfolio';

function handleModalKeyDown(e, key, onOpenModal) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    onOpenModal(key, e.currentTarget);
  }
}

/**
 * ACTS 4, 5 & 6 ZOOM-IN: Unified continuous vertical plaster wall connecting:
 * - Zone A: Framed Golden-Hour Solo Horizon artwork & upper shelf
 * - Zone B: Mid-century walnut bookshelf with 4 interactive discipline spines
 * - Zone C: Cozy lounge, BNSP certificate, client marks, day-to-night shift, and laptop screen
 */
export function WallScene({
  wallCameraRef,
  activeBook,
  onOpenModal,
  onBookHover,
  onBookLeave,
  onBookToggle,
}) {
  const isFinePointer = () => {
    try {
      return typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(pointer: fine)').matches;
    } catch {
      return false;
    }
  };

  const bookProps = (key, label) => ({
    className: `hero-book${activeBook === key ? ' is-active' : ''}`,
    'data-book': key,
    role: 'button',
    tabIndex: 0,
    'aria-label': label,
    onMouseEnter: (e) => {
      if (isFinePointer()) onBookHover(key, e.currentTarget);
    },
    onMouseLeave: () => {
      if (isFinePointer()) onBookLeave();
    },
    onFocus: (e) => {
      if (isFinePointer()) onBookHover(key, e.currentTarget);
    },
    onBlur: onBookLeave,
    onClick: (e) => {
      e.stopPropagation();
      onBookToggle(key, e.currentTarget);
    },
    onKeyDown: (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onBookToggle(key, e.currentTarget);
      }
    },
  });

  return (
    <section
      id="scene-wall"
      className="scene"
      aria-label="Continuous vertical studio wall from horizon artwork to bookshelf to twilight lounge"
    >
      <div id="wall-camera" ref={wallCameraRef} className="camera-rig">
        <svg
          id="wall-svg"
          viewBox="0 0 1600 900"
          overflow="visible"
          role="img"
          aria-label="Continuous illustrated wall moving from a framed golden-hour Solo horizon artwork down to a craft bookshelf and into a twilight mid-century studio lounge"
        >
          <defs>
            <linearGradient id="plasterWallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F2ECE0" />
              <stop offset="38%" stopColor="#EEE5D6" />
              <stop offset="72%" stopColor="#E9DFCC" />
              <stop offset="100%" stopColor="#E2D6C0" />
            </linearGradient>

            <linearGradient id="soloSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5E8B9B" />
              <stop offset="42%" stopColor="#B9A695" />
              <stop offset="76%" stopColor="#E8A96B" />
              <stop offset="100%" stopColor="#F8D28C" />
            </linearGradient>
            <radialGradient id="soloSunGlow" cx="50%" cy="68%" r="48%">
              <stop offset="0%" stopColor="#FFF5D4" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#F8C87A" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#E8A96B" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="walnutH" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6B4733" />
              <stop offset="50%" stopColor="#7F553E" />
              <stop offset="100%" stopColor="#5D3D2B" />
            </linearGradient>
            <linearGradient id="walnutFloor" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6E4A35" />
              <stop offset="100%" stopColor="#4A3021" />
            </linearGradient>

            <linearGradient id="lampConeGrad" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#FDE3A7" stopOpacity="0.72" />
              <stop offset="45%" stopColor="#F6B95E" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#F6B95E" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="laptopGlowGrad" cx="50%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#9CD1E8" stopOpacity="0.42" />
              <stop offset="45%" stopColor="#F3C67D" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="miniDesktopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#19283B" />
              <stop offset="55%" stopColor="#253E54" />
              <stop offset="100%" stopColor="#3E4C5E" />
            </linearGradient>

            <linearGradient id="valleyHazeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F7CF8B" stopOpacity="0" />
              <stop offset="55%" stopColor="#F7CF8B" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#E8A96B" stopOpacity="0" />
            </linearGradient>

            <clipPath id="horizon-clip">
              <rect x="528" y="182" width="544" height="306" />
            </clipPath>
            <clipPath id="cert-clip">
              <rect x="590" y="2020" width="146" height="196" rx="1" />
            </clipPath>
            <clipPath id="mini-screen-clip">
              <rect x="652" y="2410" width="256" height="154" rx="4" />
            </clipPath>
          </defs>

          <g id="wall-world">
            {/* Continuous Warm Plaster Wall */}
            <rect x="-2000" y="-1400" width="5600" height="3910" fill="url(#plasterWallGrad)" />

            <g opacity="0.14" stroke="#CBBFA9" strokeWidth="1">
              <line x1="-1800" y1="900" x2="3400" y2="900" opacity="0.22" />
              <line x1="-1800" y1="1850" x2="3400" y2="1850" opacity="0.18" />
            </g>

            {/* Lower Lounge Wainscoting & Hardwood Floor */}
            <rect x="-2000" y="2470" width="5600" height="14" fill="#D5C8B2" />
            <rect x="-2000" y="2484" width="5600" height="44" fill="#DFD3BE" />
            <rect x="-2000" y="2528" width="5600" height="18" fill="#5D3E2C" />
            <rect x="-2000" y="2546" width="5600" height="2400" fill="url(#walnutFloor)" />
            <g stroke="#3E271A" strokeWidth="1.2" opacity="0.38">
              <line x1="-1200" y1="2610" x2="2800" y2="2610" />
              <line x1="-1200" y1="2685" x2="2800" y2="2685" />
              <line x1="-1200" y1="2768" x2="2800" y2="2768" />
              <line x1="-1200" y1="2860" x2="2800" y2="2860" />
            </g>

            {/* ZONE A (y = 0..900): FRAMED SOLO HORIZON & UPPER SHELF */}
            <g id="zone-horizon-shelf">
              <rect x="492" y="158" width="628" height="368" rx="4" fill="#B6A58B" opacity="0.45" />
              <rect x="484" y="148" width="632" height="374" rx="4" fill="#5C3D2E" />
              <rect x="492" y="156" width="616" height="358" rx="2" fill="#764F3B" />
              <rect x="504" y="166" width="592" height="338" fill="#F8F4EB" />
              <rect x="526" y="180" width="548" height="310" fill="#D9CFBD" />

              {/* Golden-Hour Central Java / Solo Horizon Panorama */}
              <g id="horizon-artwork" clipPath="url(#horizon-clip)">
                <rect x="528" y="182" width="544" height="306" fill="url(#soloSkyGrad)" />
                <rect x="528" y="182" width="544" height="306" fill="url(#soloSunGlow)" />

                <circle cx="805" cy="368" r="46" fill="#FFF3CE" opacity="0.88" />
                <circle cx="805" cy="368" r="68" fill="#FCE09B" opacity="0.28" />

                <g id="horizon-clouds-back" fill="#FBEAD0" opacity="0.48">
                  <path d="M555 246 Q574 232 598 238 Q616 226 640 238 Q656 238 662 248 L548 248 Z" />
                  <path d="M876 232 Q898 218 924 226 Q944 214 970 226 Q986 226 994 236 L868 236 Z" />
                  <path d="M708 274 Q724 265 744 269 Q760 262 778 272 L702 275 Z" />
                </g>

                <path d="M510 412 L595 362 L658 378 L732 326 L776 346 L844 366 L932 318 L992 356 L1095 395 L1095 495 L510 495 Z" fill="#6F7D8C" opacity="0.62" />
                <path d="M510 426 Q620 388 712 406 T910 384 T1095 416 L1095 495 L510 495 Z" fill="#4E6173" opacity="0.82" />

                <g id="horizon-clouds-front" fill="#FFF5E2" opacity="0.62">
                  <path d="M598 292 Q620 278 648 286 Q666 276 692 288 Q706 289 710 296 L592 296 Z" />
                  <path d="M918 282 Q938 270 962 276 Q980 266 1004 278 L1012 285 L912 285 Z" />
                </g>

                <path d="M520 462 L552 462 L552 452 L566 444 L574 436 L582 444 L596 452 L596 462 L630 462 L634 446 L648 446 L652 462 L692 462 L704 451 L714 436 L718 424 L722 436 L732 451 L744 462 L836 462 L842 446 L868 446 L874 462 L908 462 L922 449 L934 435 L946 449 L960 462 L998 462 L1006 448 L1026 448 L1034 462 L1085 462 L1085 495 L520 495 Z" fill="#2A3A4A" />
                <rect x="528" y="400" width="544" height="68" fill="url(#valleyHazeGrad)" />
                <path d="M520 470 Q680 456 835 468 T1090 462 L1090 496 L520 496 Z" fill="#1E2B38" />

                {/* Drifting Striped Hot-Air Balloon (nested anchor <g>) */}
                <g transform="translate(888, 294)">
                  <g id="horizon-balloon">
                    <path d="M0 -30 C 18 -30, 26 -14, 21 4 C 17 16, 8 24, 6 29 L -6 29 C -8 24, -17 16, -21 4 C -26 -14, -18 -30, 0 -30 Z" fill="#C85D3E" />
                    <path d="M0 -30 C 10 -30, 14 -14, 11 4 C 8 16, 4 24, 3 29 L -3 29 C -4 24, -8 16, -11 4 C -14 -14, -10 -30, 0 -30 Z" fill="#F6E8CC" />
                    <path d="M0 -30 C 4 -30, 5 -14, 4 4 C 3 16, 2 24, 1.5 29 L -1.5 29 C -2 24, -3 16, -4 4 C -5 -14, -4 -30, 0 -30 Z" fill="#E39A3B" />
                    <line x1="-4" y1="29" x2="-3" y2="38" stroke="#473326" strokeWidth="1" />
                    <line x1="4" y1="29" x2="3" y2="38" stroke="#473326" strokeWidth="1" />
                    <rect x="-5.5" y="38" width="11" height="8" rx="1.5" fill="#7D5033" />
                  </g>
                </g>
              </g>

              {/* Upper Wooden Wall Shelf & Props */}
              <g transform="translate(0, 56)">
                <rect x="358" y="602" width="884" height="16" rx="2" fill="#BFA98B" opacity="0.4" />
                <rect x="350" y="576" width="900" height="24" rx="3" fill="url(#walnutH)" />
                <rect x="350" y="594" width="900" height="7" rx="1" fill="#4B3122" />
                <rect x="424" y="601" width="10" height="32" rx="1.5" fill="#463024" />
                <rect x="1166" y="601" width="10" height="32" rx="1.5" fill="#463024" />

                {/* Stacked Project Archive Boxes */}
                <g transform="translate(384, 490)">
                  <rect x="0" y="44" width="128" height="42" rx="3" fill="#2A3E52" />
                  <rect x="-4" y="39" width="136" height="10" rx="2" fill="#375068" />
                  <rect x="44" y="58" width="40" height="14" rx="1.5" fill="#EFE7D8" />
                  <text x="64" y="68" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="500" fill="#1E293B">
                    SYS·01
                  </text>
                  <rect x="12" y="4" width="104" height="35" rx="3" fill="#C4633E" />
                  <rect x="8" y="0" width="112" height="9" rx="2" fill="#D5734E" />
                  <rect x="44" y="16" width="40" height="12" rx="1.5" fill="#FAF5EA" />
                  <text x="64" y="25" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="500" fill="#5C2D1B">
                    IOT·02
                  </text>
                </g>

                {/* CLICKABLE ACADEMIC POSTCARD (Education Timeline) */}
                <g
                  id="prop-education"
                  className="interactive-prop"
                  role="button"
                  tabIndex={0}
                  aria-label="View Rajwa's education journey timeline"
                  transform="translate(534, 496) rotate(-5)"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenModal('education', e.currentTarget);
                  }}
                  onKeyDown={(e) => handleModalKeyDown(e, 'education', onOpenModal)}
                >
                  <rect className="prop-frame" x="0" y="0" width="66" height="82" rx="3" fill="#FAF6EC" stroke="#D1C4AD" strokeWidth="1.4" />
                  <polygon points="33,18 50,26 33,34 16,26" fill="#24384D" />
                  <path d="M23 30 L23 39 Q33 44 43 39 L43 30" fill="#24384D" />
                  <line x1="49" y1="27" x2="49" y2="38" stroke="#D9822B" strokeWidth="1.8" />
                  <circle cx="49" cy="39" r="2" fill="#D9822B" />
                  <line x1="16" y1="52" x2="50" y2="52" stroke="#94A3B8" strokeWidth="1.6" />
                  <line x1="20" y1="60" x2="46" y2="60" stroke="#CBD5E1" strokeWidth="1.6" />
                  <text x="33" y="74" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="6.8" fill="#475569">
                    2011–NOW
                  </text>
                </g>

                {/* Miniature Autonomous Robotics Rover */}
                <g id="shelf-rover" transform="translate(1018, 498)">
                  <line x1="24" y1="22" x2="18" y2="-10" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="18" cy="-12" r="3" fill="#D9822B" />
                  <rect x="20" y="20" width="68" height="10" rx="2" fill="#2D6A4F" />
                  <rect x="34" y="14" width="22" height="7" rx="1.5" fill="#CBD5E1" />
                  <circle className="led-blink" cx="68" cy="24" r="2.2" fill="#F59E0B" />
                  <rect x="74" y="4" width="28" height="16" rx="3" fill="#28587B" />
                  <circle cx="82" cy="12" r="5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.4" />
                  <circle cx="82" cy="12" r="2.3" fill="#1E293B" />
                  <circle cx="95" cy="12" r="5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.4" />
                  <circle cx="95" cy="12" r="2.3" fill="#1E293B" />
                  <rect x="82" y="20" width="8" height="12" fill="#475569" />
                  <rect x="12" y="30" width="94" height="26" rx="5" fill="#1E2F42" />
                  <rect x="20" y="37" width="78" height="6" rx="2" fill="#D9822B" />
                  <circle cx="28" cy="60" r="17" fill="#1F2937" stroke="#475569" strokeWidth="2.5" />
                  <circle cx="28" cy="60" r="6" fill="#D9822B" />
                  <circle cx="90" cy="60" r="17" fill="#1F2937" stroke="#475569" strokeWidth="2.5" />
                  <circle cx="90" cy="60" r="6" fill="#D9822B" />
                </g>

                {/* Potted Succulent */}
                <g transform="translate(1156, 514)">
                  <path d="M8 26 L56 26 L49 62 L15 62 Z" fill="#C4633E" />
                  <rect x="5" y="21" width="54" height="8" rx="2" fill="#D4744F" />
                  <ellipse cx="32" cy="14" rx="9" ry="15" fill="#4E735E" />
                  <ellipse cx="19" cy="18" rx="8" ry="13" transform="rotate(-32 19 18)" fill="#638A72" />
                  <ellipse cx="45" cy="18" rx="8" ry="13" transform="rotate(32 45 18)" fill="#638A72" />
                  <ellipse cx="26" cy="18" rx="6" ry="10" transform="rotate(-14 26 18)" fill="#80A890" />
                  <ellipse cx="38" cy="18" rx="6" ry="10" transform="rotate(14 38 18)" fill="#80A890" />
                </g>
              </g>
            </g>

            {/* ZONE B (y = 950..1820): RICH MID-CENTURY WALNUT BOOKSHELF */}
            <g id="zone-bookshelf">
              <rect x="304" y="1068" width="1008" height="608" rx="8" fill="#B8A68B" opacity="0.38" />
              <polygon points="348,1660 368,1660 358,1712 342,1712" fill="#4A2F21" />
              <polygon points="1232,1660 1252,1660 1258,1712 1242,1712" fill="#4A2F21" />
              <rect x="292" y="1054" width="1016" height="612" rx="7" fill="#5D3D2B" />
              <rect x="302" y="1064" width="996" height="592" rx="4" fill="#734D38" />
              <rect x="322" y="1084" width="956" height="258" rx="2" fill="#432A1E" />
              <rect x="322" y="1370" width="956" height="258" rx="2" fill="#3D261B" />
              <rect x="316" y="1342" width="968" height="28" fill="url(#walnutH)" />
              <rect x="316" y="1364" width="968" height="6" fill="#462C1F" />
              <rect x="316" y="1628" width="968" height="24" fill="url(#walnutH)" />

              {/* Companion Spines Left */}
              <g className="companion-books-left">
                <rect x="348" y="1148" width="44" height="194" rx="3" fill="#4F725D" />
                <rect x="348" y="1166" width="44" height="6" fill="#D5C8AE" opacity="0.7" />
                <text x="370" y="1256" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11.5" fontWeight="500" fill="#F4EFE6" letterSpacing="0.06em" transform="rotate(-90 370 1256)">
                  CLEAN CODE
                </text>
                <rect x="396" y="1164" width="40" height="178" rx="3" fill="#3B526B" />
                <rect x="396" y="1312" width="40" height="8" fill="#D9822B" />
                <text x="416" y="1250" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#E8EFF5" letterSpacing="0.08em" transform="rotate(-90 416 1250)">
                  TCP / IP
                </text>
                <rect x="440" y="1182" width="38" height="160" rx="3" fill="#D9CEB8" />
                <text x="459" y="1264" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10.5" fontWeight="600" fill="#2A3A4A" letterSpacing="0.05em" transform="rotate(-90 459 1264)">
                  ALGORITHMS
                </text>
                <rect x="482" y="1202" width="32" height="140" rx="3" fill="#8C4E3A" />
              </g>

              {/* 4 HERO INTERACTIVE DISCIPLINE BOOK SPINES */}
              <g {...bookProps('software', 'Software Development — Mobile and Web')}>
                <rect className="book-body" x="530" y="1110" width="76" height="232" rx="4" fill="#1D3557" stroke="#13243C" strokeWidth="1.5" />
                <rect x="530" y="1130" width="76" height="7" fill="#E5B25D" />
                <rect x="530" y="1314" width="76" height="7" fill="#E5B25D" />
                <rect x="536" y="1110" width="6" height="232" fill="rgba(255,255,255,0.08)" />
                <text x="568" y="1226" textAnchor="middle" fontFamily="Playfair Display, serif" fontSize="16" fontWeight="600" fill="#FAF5EB" letterSpacing="0.05em" transform="rotate(-90 568 1226)">
                  SOFTWARE DEV
                </text>
                <circle cx="568" cy="1152" r="4" fill="#E5B25D" opacity="0.9" />
              </g>

              <g {...bookProps('network', 'Network and Computer Hardware Engineering')}>
                <rect className="book-body" x="614" y="1122" width="74" height="220" rx="4" fill="#25635D" stroke="#18433F" strokeWidth="1.5" />
                <rect x="614" y="1142" width="74" height="5" fill="#F2E7D3" opacity="0.85" />
                <rect x="614" y="1316" width="74" height="5" fill="#F2E7D3" opacity="0.85" />
                <rect x="620" y="1122" width="6" height="220" fill="rgba(255,255,255,0.09)" />
                <text x="651" y="1234" textAnchor="middle" fontFamily="Playfair Display, serif" fontSize="15.5" fontWeight="600" fill="#FAF5EB" letterSpacing="0.05em" transform="rotate(-90 651 1234)">
                  NETWORK &amp; PC
                </text>
                <rect x="645" y="1156" width="12" height="8" rx="1.5" fill="#F2E7D3" opacity="0.85" />
              </g>

              <g {...bookProps('uiux', 'UI and UX Design Systems')}>
                <rect className="book-body" x="696" y="1114" width="76" height="228" rx="4" fill="#C4633E" stroke="#9A482A" strokeWidth="1.5" />
                <rect x="696" y="1134" width="76" height="6" fill="#FAF2E4" opacity="0.9" />
                <rect x="696" y="1312" width="76" height="6" fill="#FAF2E4" opacity="0.9" />
                <rect x="702" y="1114" width="6" height="228" fill="rgba(255,255,255,0.1)" />
                <text x="734" y="1228" textAnchor="middle" fontFamily="Playfair Display, serif" fontSize="16" fontWeight="600" fill="#FAF5EB" letterSpacing="0.05em" transform="rotate(-90 734 1228)">
                  UI / UX DESIGN
                </text>
                <polygon points="734,1149 740,1158 728,1158" fill="#FAF2E4" opacity="0.9" />
              </g>

              <g {...bookProps('robotics', 'Robotics and Embedded Electronics')}>
                <rect className="book-body" x="780" y="1126" width="74" height="216" rx="4" fill="#D08C2C" stroke="#A16A1C" strokeWidth="1.5" />
                <rect x="780" y="1146" width="74" height="6" fill="#1E2C3A" opacity="0.85" />
                <rect x="780" y="1314" width="74" height="6" fill="#1E2C3A" opacity="0.85" />
                <rect x="786" y="1126" width="6" height="216" fill="rgba(255,255,255,0.14)" />
                <text x="817" y="1236" textAnchor="middle" fontFamily="Playfair Display, serif" fontSize="15.5" fontWeight="600" fill="#182432" letterSpacing="0.05em" transform="rotate(-90 817 1236)">
                  ROBOTICS &amp; IOT
                </text>
                <circle cx="817" cy="1161" r="4.5" fill="none" stroke="#182432" strokeWidth="2" />
              </g>

              {/* Companion Spines Right */}
              <g className="companion-books-right">
                <rect x="870" y="1162" width="42" height="180" rx="3" fill="#4B7B93" />
                <text x="891" y="1252" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11.5" fontWeight="500" fill="#F4F8FA" letterSpacing="0.06em" transform="rotate(-90 891 1252)">
                  FLUTTER
                </text>
                <rect x="916" y="1178" width="40" height="164" rx="3" fill="#5B7357" />
                <text x="936" y="1260" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#F2F6EE" letterSpacing="0.08em" transform="rotate(-90 936 1260)">
                  ESP32
                </text>
                <g transform="translate(990, 1342) rotate(-13)">
                  <rect x="-18" y="-172" width="40" height="172" rx="3" fill="#2A3A4C" />
                  <rect x="-18" y="-154" width="40" height="5" fill="#D9822B" />
                  <text x="2" y="-82" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10.5" fontWeight="500" fill="#E8EEF4" letterSpacing="0.06em" transform="rotate(-90 2 -82)">
                    WEB SYSTEMS
                  </text>
                </g>
                <circle cx="1074" cy="1320" r="22" fill="#C99642" />
                <circle cx="1067" cy="1312" r="6" fill="#F2D28B" opacity="0.65" />
                <g transform="translate(1152, 1244)">
                  <path d="M24 22 Q18 -14 26 -42" fill="none" stroke="#537862" strokeWidth="2.4" />
                  <ellipse cx="14" cy="-6" rx="9" ry="5" transform="rotate(-24 14 -6)" fill="#6B947C" />
                  <ellipse cx="32" cy="-16" rx="9" ry="5" transform="rotate(22 32 -16)" fill="#537862" />
                  <ellipse cx="18" cy="-30" rx="8" ry="4.5" transform="rotate(-18 18 -30)" fill="#7EA68E" />
                  <path d="M14 22 L34 22 L42 66 Q44 98 24 98 Q4 98 6 66 Z" fill="#EAE0CE" />
                  <rect x="13" y="18" width="22" height="6" rx="2" fill="#DDD0BA" />
                </g>
              </g>

              {/* Lower Shelf Volumes */}
              <g transform="translate(360, 1528)">
                <rect x="0" y="70" width="186" height="30" rx="3" fill="#253647" />
                <text x="93" y="89" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10.5" fontWeight="500" fill="#EDE6D8" letterSpacing="0.08em">
                  DESIGN SYSTEMS
                </text>
                <rect x="12" y="42" width="164" height="28" rx="3" fill="#DDD2BE" />
                <text x="94" y="60" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#2A3A4A" letterSpacing="0.06em">
                  CLEAN ARCHITECTURE
                </text>
                <rect x="24" y="16" width="138" height="26" rx="3" fill="#C4633E" />
                <text x="93" y="33" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="500" fill="#FAF5EB" letterSpacing="0.07em">
                  HUMAN INTERFACES
                </text>
              </g>

              <g>
                <rect x="610" y="1462" width="44" height="166" rx="3" fill="#324B61" />
                <text x="632" y="1548" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fill="#E2EBF2" transform="rotate(-90 632 1548)">
                  LINUX ADMIN
                </text>
                <rect x="658" y="1444" width="46" height="184" rx="3" fill="#8E4A36" />
                <text x="681" y="1540" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500" fill="#F9F2E8" transform="rotate(-90 681 1540)">
                  DATABASES
                </text>
                <rect x="708" y="1474" width="40" height="154" rx="3" fill="#E2D7C3" />
                <text x="728" y="1554" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#253647" transform="rotate(-90 728 1554)">
                  TYPESCRIPT
                </text>
                <rect x="752" y="1456" width="44" height="172" rx="3" fill="#4F725D" />
                <text x="774" y="1544" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10.5" fontWeight="500" fill="#F3F7F4" transform="rotate(-90 774 1544)">
                  EMBEDDED C++
                </text>
                <g transform="translate(830, 1628) rotate(-14)">
                  <rect x="-18" y="-158" width="38" height="158" rx="3" fill="#D59238" />
                  <text x="1" y="-76" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10.5" fontWeight="600" fill="#1C2938" transform="rotate(-90 1 -76)">
                    MIKROTIK
                  </text>
                </g>
              </g>

              <g transform="translate(970, 1522)">
                <ellipse cx="48" cy="96" rx="44" ry="12" fill="none" stroke="#538596" strokeWidth="6" />
                <ellipse cx="48" cy="88" rx="40" ry="10" fill="none" stroke="#6FA1B2" strokeWidth="5" />
                <rect x="84" y="92" width="14" height="8" rx="1.5" fill="#E2E8F0" />
                <g transform="translate(132, 34)">
                  <rect x="0" y="14" width="84" height="58" rx="6" fill="#2A3A4A" />
                  <rect x="0" y="14" width="84" height="16" rx="4" fill="#D5CFC2" />
                  <rect x="14" y="6" width="18" height="8" rx="2" fill="#B8B1A3" />
                  <circle cx="46" cy="46" r="18" fill="#16212E" stroke="#C5BEB0" strokeWidth="3.5" />
                  <circle cx="46" cy="46" r="9" fill="#3B556B" />
                  <circle cx="43" cy="43" r="3" fill="#A6CBD9" opacity="0.7" />
                </g>
              </g>
            </g>

            {/* ZONE C (y = 1920..2850): COZY LOUNGE + CURATED WALL + DAY-TO-NIGHT */}
            <g id="zone-lounge">
              {/* BNSP KKNI LEVEL II CERTIFICATE */}
              <g
                id="prop-certificate"
                className="interactive-prop"
                role="button"
                tabIndex={0}
                aria-label="Inspect BNSP KKNI Level II Computer and Network Engineering Certificate"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenModal('certificate', e.currentTarget);
                }}
                onKeyDown={(e) => handleModalKeyDown(e, 'certificate', onOpenModal)}
              >
                <rect x="572" y="2002" width="190" height="240" rx="3" fill="#B5A388" opacity="0.42" />
                <rect className="prop-frame" x="566" y="1994" width="194" height="246" rx="3" fill="#5D3E2D" stroke="#472E20" strokeWidth="1.5" />
                <rect x="578" y="2006" width="170" height="222" fill="#F8F3E8" />
                <g clipPath="url(#cert-clip)">
                  <rect x="590" y="2020" width="146" height="196" fill="#EFE7D6" />
                  <image
                    href={thumbUrl('Depan Sertifikat.jpg')}
                    x="590"
                    y="2020"
                    width="146"
                    height="196"
                    preserveAspectRatio="xMidYMid slice"
                    onError={(e) => handleImageError(e, 'certificate')}
                  />
                </g>
                <rect x="618" y="2248" width="90" height="16" rx="2" fill="#4E3526" opacity="0.88" />
                <text x="663" y="2259" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7.2" fill="#F4EBD9" letterSpacing="0.08em">
                  BNSP · KKNI II
                </text>
              </g>

              {/* MINIMALIST CLIENT MARKS */}
              <g id="client-wall-plaque">
                <rect x="838" y="2212" width="354" height="12" rx="2" fill="#63422F" />
                <rect x="844" y="2224" width="342" height="8" rx="1" fill="#B8A68B" opacity="0.35" />

                <g
                  className="interactive-prop client-plaque"
                  role="button"
                  tabIndex={0}
                  aria-label="Client work for MAN 2 Surakarta"
                  transform="translate(856, 2106)"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenModal('project-man2', e.currentTarget);
                  }}
                  onKeyDown={(e) => handleModalKeyDown(e, 'project-man2', onOpenModal)}
                >
                  <rect className="prop-frame" x="0" y="0" width="94" height="106" rx="3" fill="#FAF6EE" stroke="#D3C7B3" strokeWidth="1.5" />
                  <image
                    href={assetUrl('LOGO MAN 2 Surakarta.png')}
                    x="19"
                    y="14"
                    width="56"
                    height="56"
                    preserveAspectRatio="xMidYMid meet"
                    onError={(e) => handleImageError(e, 'logo-man2')}
                  />
                  <text x="47" y="88" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="7.8" fontWeight="500" fill="#3B4958">
                    MAN 2 Surakarta
                  </text>
                </g>

                <g
                  className="interactive-prop client-plaque"
                  role="button"
                  tabIndex={0}
                  aria-label="Client work for YOKBANGUN.ID"
                  transform="translate(968, 2106)"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenModal('project-yokbangun', e.currentTarget);
                  }}
                  onKeyDown={(e) => handleModalKeyDown(e, 'project-yokbangun', onOpenModal)}
                >
                  <rect className="prop-frame" x="0" y="0" width="94" height="106" rx="3" fill="#1C2026" stroke="#373E49" strokeWidth="1.5" />
                  <image
                    href={thumbUrl('LOGO YOK BAGUN.ID.png')}
                    x="12"
                    y="10"
                    width="70"
                    height="70"
                    preserveAspectRatio="xMidYMid meet"
                    onError={(e) => handleImageError(e, 'logo-yokbangun')}
                  />
                  <text x="47" y="92" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="7.5" fontWeight="500" fill="#D4AF6A" letterSpacing="0.06em">
                    YOKBANGUN.ID
                  </text>
                </g>

                <g
                  className="interactive-prop client-plaque"
                  role="button"
                  tabIndex={0}
                  aria-label="Client and internship studio Karamel.id"
                  transform="translate(1080, 2106)"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenModal('karamel', e.currentTarget);
                  }}
                  onKeyDown={(e) => handleModalKeyDown(e, 'karamel', onOpenModal)}
                >
                  <rect className="prop-frame" x="0" y="0" width="94" height="106" rx="3" fill="#333457" stroke="#252643" strokeWidth="1.5" />
                  <image
                    href={thumbUrl('LOGO Karamel.id.jpg')}
                    x="12"
                    y="12"
                    width="70"
                    height="66"
                    preserveAspectRatio="xMidYMid meet"
                    onError={(e) => handleImageError(e, 'logo-karamel')}
                  />
                  <text x="47" y="92" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="7.8" fontWeight="500" fill="#EAEAF4">
                    Karamel.id
                  </text>
                </g>
              </g>

              {/* Woven Lounge Area Rug */}
              <polygon points="360,2598 1240,2598 1345,2815 255,2815" fill="#D5C1A5" />
              <polygon points="392,2614 1208,2614 1298,2798 302,2798" fill="#E3D3BA" />
              <line x1="335" y1="2742" x2="1265" y2="2742" stroke="#C4633E" strokeWidth="5" opacity="0.42" />
              <line x1="355" y1="2666" x2="1245" y2="2666" stroke="#2D4356" strokeWidth="4" opacity="0.28" />

              {/* Arched Brass Floor Lamp */}
              <g id="lounge-floor-lamp">
                <ellipse cx="195" cy="2724" rx="44" ry="12" fill="#2A1C14" opacity="0.45" />
                <ellipse cx="195" cy="2720" rx="38" ry="10" fill="#B68B4C" />
                <path d="M195 2716 L195 2230 C195 2075, 315 2055, 344 2145" fill="none" stroke="#C49A52" strokeWidth="8" strokeLinecap="round" />
                <path d="M300 2188 C302 2142, 386 2142, 388 2188 Z" fill="#253647" />
                <ellipse cx="344" cy="2188" rx="44" ry="9" fill="#E6C687" />
              </g>

              {/* Mid-Century Terracotta Armchair */}
              <g id="lounge-armchair" transform="translate(178, 2404)">
                <line x1="56" y1="262" x2="42" y2="332" stroke="#4D3122" strokeWidth="10" strokeLinecap="round" />
                <line x1="226" y1="262" x2="240" y2="332" stroke="#4D3122" strokeWidth="10" strokeLinecap="round" />
                <rect x="28" y="28" width="224" height="158" rx="32" fill="#C4633E" />
                <rect x="44" y="42" width="192" height="128" rx="24" fill="#D1704B" />
                <circle cx="104" cy="96" r="4" fill="#9E482A" />
                <circle cx="176" cy="96" r="4" fill="#9E482A" />
                <rect x="18" y="164" width="244" height="96" rx="22" fill="#B55532" />
                <rect x="30" y="168" width="220" height="58" rx="18" fill="#CF6E49" />
                <rect x="8" y="128" width="38" height="128" rx="18" fill="#A94E2D" />
                <rect x="234" y="128" width="38" height="128" rx="18" fill="#A94E2D" />
                <path d="M22 142 Q38 134 52 148 L56 226 Q38 232 18 224 Z" fill="#EDE4D2" />
                <line x1="20" y1="212" x2="54" y2="214" stroke="#C9B99F" strokeWidth="3" />
              </g>

              {/* Cozy Slate Sofa Edge & Plant */}
              <g id="lounge-sofa-plant">
                <g transform="translate(1196, 2328)">
                  <ellipse cx="48" cy="282" rx="44" ry="12" fill="#2A1C14" opacity="0.35" />
                  <path d="M18 192 L78 192 L70 280 Q48 290 26 280 Z" fill="#EAE0CE" />
                  <line x1="34" y1="196" x2="38" y2="278" stroke="#D5C8B2" strokeWidth="2" />
                  <line x1="50" y1="196" x2="50" y2="280" stroke="#D5C8B2" strokeWidth="2" />
                  <line x1="64" y1="196" x2="60" y2="278" stroke="#D5C8B2" strokeWidth="2" />
                  <path d="M48 192 Q45 120 52 40" fill="none" stroke="#5B4232" strokeWidth="5" />
                  <ellipse cx="22" cy="138" rx="28" ry="15" transform="rotate(-28 22 138)" fill="#4B6E59" />
                  <ellipse cx="76" cy="126" rx="30" ry="15" transform="rotate(24 76 126)" fill="#5F876F" />
                  <ellipse cx="26" cy="84" rx="26" ry="14" transform="rotate(-20 26 84)" fill="#6C947C" />
                  <ellipse cx="74" cy="72" rx="26" ry="14" transform="rotate(18 74 72)" fill="#4B6E59" />
                  <ellipse cx="48" cy="36" rx="22" ry="13" fill="#77A188" />
                </g>

                <g transform="translate(1312, 2418)">
                  <rect x="0" y="42" width="248" height="224" rx="28" fill="#2B3E52" />
                  <rect x="18" y="58" width="224" height="122" rx="20" fill="#354C64" />
                  <rect x="-12" y="132" width="46" height="136" rx="18" fill="#233445" />
                  <rect x="44" y="96" width="76" height="72" rx="14" transform="rotate(-12 82 132)" fill="#DDA142" />
                  <line x1="22" y1="264" x2="12" y2="318" stroke="#4A2F21" strokeWidth="10" strokeLinecap="round" />
                </g>
              </g>

              {/* Low Mid-Century Walnut Coffee Table */}
              <g id="lounge-coffee-table">
                <ellipse cx="800" cy="2762" rx="290" ry="26" fill="#2C1C13" opacity="0.34" />
                <line x1="566" y1="2622" x2="540" y2="2754" stroke="#4D3122" strokeWidth="12" strokeLinecap="round" />
                <line x1="1034" y1="2622" x2="1060" y2="2754" stroke="#4D3122" strokeWidth="12" strokeLinecap="round" />
                <line x1="618" y1="2622" x2="604" y2="2726" stroke="#3E261A" strokeWidth="9" strokeLinecap="round" />
                <line x1="982" y1="2622" x2="996" y2="2726" stroke="#3E261A" strokeWidth="9" strokeLinecap="round" />
                <rect x="572" y="2666" width="456" height="14" rx="4" fill="#5D3E2C" />
                <polygon points="502,2594 538,2558 1062,2558 1098,2594" fill="#8B5E44" />
                <rect x="502" y="2594" width="596" height="24" rx="5" fill="#63412E" />
              </g>

              {/* Steaming Ceramic Coffee Mug */}
              <g id="lounge-mug" transform="translate(946, 2528)">
                <ellipse cx="22" cy="52" rx="22" ry="6" fill="#462B1D" opacity="0.42" />
                <path d="M4 12 L4 44 C4 52, 40 52, 40 44 L40 12 Z" fill="#F2E9DA" />
                <path d="M40 18 C52 18, 52 38, 40 38" fill="none" stroke="#E0D4BF" strokeWidth="4.5" strokeLinecap="round" />
                <ellipse cx="22" cy="12" rx="18" ry="5.5" fill="#DFD2BE" />
                <ellipse cx="22" cy="12.5" rx="14" ry="4" fill="#4E301F" />
                <path className="steam-curl" d="M16 0 C11 -12, 22 -20, 17 -34" fill="none" stroke="#F8F3E8" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
                <path className="steam-curl-alt" d="M27 -2 C32 -14, 22 -24, 28 -38" fill="none" stroke="#F8F3E8" strokeWidth="1.8" strokeLinecap="round" opacity="0.52" />
              </g>

              {/* DAY-TO-NIGHT TWILIGHT OVERLAY */}
              <rect id="night-ambient-overlay" x="-2000" y="-1400" width="5600" height="6400" fill="#0B1528" opacity="0" pointerEvents="none" />

              {/* Warm Floor Lamp Light Cone */}
              <g id="lamp-light-cone" opacity="0" pointerEvents="none">
                <polygon points="304,2188 384,2188 532,2750 130,2750" fill="url(#lampConeGrad)" />
                <ellipse cx="344" cy="2188" rx="42" ry="8" fill="#FFF3CC" />
              </g>

              {/* Laptop Table Glow Pool */}
              <ellipse id="laptop-table-glow" cx="780" cy="2595" rx="235" ry="54" fill="url(#laptopGlowGrad)" opacity="0" pointerEvents="none" />

              {/* HERO OPEN LAPTOP (Center locked at EXACTLY x = 780, y = 2487) */}
              <g id="lounge-laptop">
                <rect x="640" y="2398" width="280" height="176" rx="10" fill="#1D2430" stroke="#374354" strokeWidth="2" />
                <circle cx="780" cy="2404" r="1.6" fill="#4A5A70" />
                <rect x="652" y="2410" width="256" height="154" rx="4" fill="#0F1722" />

                <g id="lounge-laptop-screen-glow" clipPath="url(#mini-screen-clip)" opacity="0.28">
                  <rect x="652" y="2410" width="256" height="154" fill="url(#miniDesktopGrad)" />
                  <rect x="652" y="2410" width="256" height="11" fill="rgba(10, 15, 25, 0.72)" />
                  <circle cx="660" cy="2415.5" r="2.6" fill="#D9822B" />
                  <rect x="666" y="2414" width="24" height="3" rx="1.5" fill="rgba(255,255,255,0.65)" />
                  <circle cx="780" cy="2530" r="78" fill="#D9822B" opacity="0.16" />
                  <rect x="676" y="2438" width="96" height="62" rx="4" fill="rgba(248,250,252,0.14)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
                  <rect x="786" y="2446" width="96" height="62" rx="4" fill="rgba(248,250,252,0.12)" stroke="rgba(255,255,255,0.18)" strokeWidth="0.8" />
                  <rect x="730" y="2478" width="96" height="62" rx="4" fill="rgba(18,22,28,0.45)" stroke="rgba(212,175,106,0.35)" strokeWidth="0.8" />
                </g>

                <path d="M614 2574 L946 2574 L938 2586 C936 2588, 932 2589, 926 2589 L634 2589 C628 2589, 624 2588, 622 2586 Z" fill="#9AA5B4" />
                <path d="M614 2574 L946 2574 L944 2579 L616 2579 Z" fill="#C4CDD8" />
                <rect x="752" y="2574" width="56" height="4" rx="2" fill="#64748B" />
              </g>
            </g>
          </g>
        </svg>
      </div>
    </section>
  );
}
