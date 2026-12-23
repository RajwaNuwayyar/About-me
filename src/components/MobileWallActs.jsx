import React from 'react';
import { assetUrl, thumbUrl, handleImageError } from '../data/portfolio';

const HERO_BOOKS = [
  { key: 'software', label: 'SOFTWARE DEV', sub: 'Web · Mobile', theme: 'm-book--navy', aria: 'Software Development — Mobile and Web' },
  { key: 'network', label: 'NETWORK & PC', sub: 'TKJ · BNSP', theme: 'm-book--teal', aria: 'Network and Computer Hardware Engineering' },
  { key: 'uiux', label: 'UI / UX DESIGN', sub: 'Systems', theme: 'm-book--terra', aria: 'UI and UX Design Systems' },
  { key: 'robotics', label: 'ROBOTICS & IOT', sub: 'ESP32', theme: 'm-book--amber', aria: 'Robotics and Embedded Electronics' },
];

/**
 * DEDICATED GPU-SAFE MOBILE PORTRAIT ACTS 4–5 (max-width: 767px)
 * Uses solid HTML/CSS plaster walls, wooden shelves, twilight overlays, and walnut floor
 * paired with small self-contained SVGs (<= 300px) so Android Chrome Skia NEVER drops GPU tiles.
 */
export function MobileWallActs({ activeBook, onOpenModal, onBookToggle }) {
  return (
    <section
      id="scene-mobile-wall"
      className="scene m-wall-stage"
      aria-label="Framed horizon, craft bookshelf, and twilight lounge"
    >
      {/* Solid full-bleed CSS cream plaster ground — impossible to drop tiles */}
      <div className="m-wall-ground" aria-hidden="true" />

      {/* ====================================================================
          MOBILE ACT 4A (38% – 49%): SOLO HORIZON → FRAMED ARTWORK & SHELF
      ===================================================================== */}
      <div id="m-act4-horizon" className="m-act-layer">
        <div className="m-act-inner m-horizon-layout">
          {/* HTML/CSS Walnut Picture Frame holding compact 544×306 SVG */}
          <div id="m-horizon-card" className="m-horizon-frame">
            <div className="m-horizon-mat">
              <svg
                className="m-horizon-svg"
                viewBox="0 0 544 306"
                role="img"
                aria-label="Golden-hour Solo mountain horizon with drifting hot-air balloon"
              >
                <defs>
                  <linearGradient id="mSoloSky" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#5E8B9B" />
                    <stop offset="42%" stopColor="#B9A695" />
                    <stop offset="76%" stopColor="#E8A96B" />
                    <stop offset="100%" stopColor="#F8D28C" />
                  </linearGradient>
                  <radialGradient id="mSoloSun" cx="50%" cy="68%" r="48%">
                    <stop offset="0%" stopColor="#FFF5D4" stopOpacity="0.95" />
                    <stop offset="45%" stopColor="#F8C87A" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#E8A96B" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="mValleyHaze" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F7CF8B" stopOpacity="0" />
                    <stop offset="55%" stopColor="#F7CF8B" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#E8A96B" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <rect width="544" height="306" fill="url(#mSoloSky)" />
                <rect width="544" height="306" fill="url(#mSoloSun)" />

                <circle cx="277" cy="186" r="46" fill="#FFF3CE" opacity="0.88" />
                <circle cx="277" cy="186" r="68" fill="#FCE09B" opacity="0.28" />

                <g id="m-clouds-back" fill="#FBEAD0" opacity="0.48">
                  <path d="M27 64 Q46 50 70 56 Q88 44 112 56 Q128 56 134 66 L20 66 Z" />
                  <path d="M348 50 Q370 36 396 44 Q416 32 442 44 Q458 44 466 54 L340 54 Z" />
                  <path d="M180 92 Q196 83 216 87 Q232 80 250 90 L174 93 Z" />
                </g>

                <path d="M-10 230 L67 180 L130 196 L204 144 L248 164 L316 184 L404 136 L464 174 L554 213 L554 312 L-10 312 Z" fill="#6F7D8C" opacity="0.62" />
                <path d="M-10 244 Q92 206 184 224 T382 202 T554 234 L554 312 L-10 312 Z" fill="#4E6173" opacity="0.82" />

                <g id="m-clouds-front" fill="#FFF5E2" opacity="0.62">
                  <path d="M70 110 Q92 96 120 104 Q138 94 164 106 Q178 107 182 114 L64 114 Z" />
                  <path d="M390 100 Q410 88 434 94 Q452 84 476 96 L484 103 L384 103 Z" />
                </g>

                <path d="M-8 280 L24 280 L24 270 L38 262 L46 254 L54 262 L68 270 L68 280 L102 280 L106 264 L120 264 L124 280 L164 280 L176 269 L186 254 L190 242 L194 254 L204 269 L216 280 L308 280 L314 264 L340 264 L346 280 L380 280 L394 267 L406 253 L418 267 L432 280 L470 280 L478 266 L498 266 L506 280 L554 280 L554 312 L-8 312 Z" fill="#2A3A4A" />
                <rect y="218" width="544" height="68" fill="url(#mValleyHaze)" />
                <path d="M-8 288 Q152 274 307 286 T554 280 L554 312 L-8 312 Z" fill="#1E2B38" />

                {/* Drifting Striped Hot-Air Balloon */}
                <g transform="translate(362, 112)">
                  <g id="m-balloon">
                    <path d="M0 -30 C 18 -30, 26 -14, 21 4 C 17 16, 8 24, 6 29 L -6 29 C -8 24, -17 16, -21 4 C -26 -14, -18 -30, 0 -30 Z" fill="#C85D3E" />
                    <path d="M0 -30 C 10 -30, 14 -14, 11 4 C 8 16, 4 24, 3 29 L -3 29 C -4 24, -8 16, -11 4 C -14 -14, -10 -30, 0 -30 Z" fill="#F6E8CC" />
                    <path d="M0 -30 C 4 -30, 5 -14, 4 4 C 3 16, 2 24, 1.5 29 L -1.5 29 C -2 24, -3 16, -4 4 C -5 -14, -4 -30, 0 -30 Z" fill="#E39A3B" />
                    <line x1="-4" y1="29" x2="-3" y2="38" stroke="#473326" strokeWidth="1" />
                    <line x1="4" y1="29" x2="3" y2="38" stroke="#473326" strokeWidth="1" />
                    <rect x="-5.5" y="38" width="11" height="8" rx="1.5" fill="#7D5033" />
                  </g>
                </g>
              </svg>
            </div>
          </div>

          {/* Solid HTML/CSS Upper Floating Walnut Shelf + Compact SVG Props */}
          <div id="m-upper-shelf" className="m-shelf-unit">
            <div className="m-shelf-props">
              {/* Compact Stacked Archive Boxes SVG */}
              <svg className="m-prop-boxes" viewBox="0 0 140 90" aria-hidden="true">
                <rect x="6" y="44" width="128" height="42" rx="3" fill="#2A3E52" />
                <rect x="2" y="39" width="136" height="10" rx="2" fill="#375068" />
                <rect x="50" y="58" width="40" height="14" rx="1.5" fill="#EFE7D8" />
                <text x="70" y="68" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="500" fill="#1E293B">SYS·01</text>
                <rect x="18" y="4" width="104" height="35" rx="3" fill="#C4633E" />
                <rect x="14" y="0" width="112" height="9" rx="2" fill="#D5734E" />
                <rect x="50" y="16" width="40" height="12" rx="1.5" fill="#FAF5EA" />
                <text x="70" y="25" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="500" fill="#5C2D1B">IOT·02</text>
              </svg>

              {/* Clickable HTML Academic Postcard (Education Timeline) */}
              <button
                type="button"
                id="m-prop-education"
                className="m-edu-card"
                aria-label="View Rajwa's education journey timeline"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenModal('education', e.currentTarget);
                }}
              >
                <svg width="28" height="22" viewBox="0 0 36 28" aria-hidden="true">
                  <polygon points="18,3 34,11 18,19 2,11" fill="#24384D" />
                  <path d="M8 14 L8 22 Q18 27 28 22 L28 14" fill="#24384D" />
                  <line x1="33" y1="12" x2="33" y2="23" stroke="#D9822B" strokeWidth="2" />
                  <circle cx="33" cy="24" r="2.2" fill="#D9822B" />
                </svg>
                <span className="m-edu-card-line" aria-hidden="true" />
                <span className="m-edu-card-year">2011–NOW</span>
              </button>

              {/* Compact Autonomous Robotics Rover SVG */}
              <svg className="m-prop-rover" viewBox="0 0 120 88" aria-hidden="true">
                <line x1="24" y1="30" x2="18" y2="4" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="18" cy="4" r="3.2" fill="#D9822B" />
                <rect x="20" y="28" width="68" height="10" rx="2" fill="#2D6A4F" />
                <rect x="34" y="22" width="22" height="7" rx="1.5" fill="#CBD5E1" />
                <circle className="led-blink" cx="68" cy="32" r="2.4" fill="#F59E0B" />
                <rect x="74" y="12" width="28" height="16" rx="3" fill="#28587B" />
                <circle cx="82" cy="20" r="5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.4" />
                <circle cx="82" cy="20" r="2.3" fill="#1E293B" />
                <circle cx="95" cy="20" r="5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.4" />
                <circle cx="95" cy="20" r="2.3" fill="#1E293B" />
                <rect x="82" y="28" width="8" height="12" fill="#475569" />
                <rect x="12" y="38" width="94" height="26" rx="5" fill="#1E2F42" />
                <rect x="20" y="45" width="78" height="6" rx="2" fill="#D9822B" />
                <circle cx="28" cy="68" r="16" fill="#1F2937" stroke="#475569" strokeWidth="2.5" />
                <circle cx="28" cy="68" r="5.5" fill="#D9822B" />
                <circle cx="90" cy="68" r="16" fill="#1F2937" stroke="#475569" strokeWidth="2.5" />
                <circle cx="90" cy="68" r="5.5" fill="#D9822B" />
              </svg>

              {/* Compact Potted Succulent SVG */}
              <svg className="m-prop-succulent" viewBox="0 0 64 68" aria-hidden="true">
                <path d="M8 28 L56 28 L49 64 L15 64 Z" fill="#C4633E" />
                <rect x="5" y="23" width="54" height="8" rx="2" fill="#D4744F" />
                <ellipse cx="32" cy="16" rx="9" ry="15" fill="#4E735E" />
                <ellipse cx="19" cy="20" rx="8" ry="13" transform="rotate(-32 19 20)" fill="#638A72" />
                <ellipse cx="45" cy="20" rx="8" ry="13" transform="rotate(32 45 20)" fill="#638A72" />
                <ellipse cx="26" cy="20" rx="6" ry="10" transform="rotate(-14 26 20)" fill="#80A890" />
                <ellipse cx="38" cy="20" rx="6" ry="10" transform="rotate(14 38 20)" fill="#80A890" />
              </svg>
            </div>
            <div className="m-shelf-plank" aria-hidden="true" />
            <div className="m-shelf-brackets" aria-hidden="true">
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>

      {/* ====================================================================
          MOBILE ACT 4B (48.5% – 55.5%): PORTRAIT-FITTED CRAFT BOOKSHELF
      ===================================================================== */}
      <div id="m-act4-bookshelf" className="m-act-layer">
        <div className="m-act-inner m-bookshelf-layout">
          <div className="m-cabinet">
            {/* Upper Shelf: 4 Large Tap-Friendly Hero Discipline Spines */}
            <div className="m-shelf-bay m-shelf-bay--hero">
              <span className="m-mini-spine m-mini-spine--sage" aria-hidden="true">CODE</span>
              {HERO_BOOKS.map((book) => (
                <button
                  key={book.key}
                  type="button"
                  data-book={book.key}
                  aria-label={book.aria}
                  className={`hero-book m-hero-book ${book.theme}${activeBook === book.key ? ' is-active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onBookToggle(book.key, e.currentTarget);
                  }}
                >
                  <span className="m-book-band" aria-hidden="true" />
                  <span className="m-book-title">{book.label}</span>
                  <span className="m-book-band" aria-hidden="true" />
                </button>
              ))}
              <span className="m-mini-spine m-mini-spine--steel" aria-hidden="true">ESP32</span>
            </div>

            <div className="m-cabinet-plank" aria-hidden="true" />

            {/* Lower Shelf: Horizontal Craft Stack + Companion Spines + Camera Accent */}
            <div className="m-shelf-bay m-shelf-bay--lower" aria-hidden="true">
              <div className="m-book-stack">
                <span className="m-stack-item m-stack-item--terra">HUMAN INTERFACES</span>
                <span className="m-stack-item m-stack-item--cream">CLEAN ARCHITECTURE</span>
                <span className="m-stack-item m-stack-item--navy">DESIGN SYSTEMS</span>
              </div>
              <div className="m-lower-companions">
                <span className="m-mini-spine m-mini-spine--slate">TCP/IP</span>
                <span className="m-mini-spine m-mini-spine--rust">SQL</span>
                <span className="m-mini-spine m-mini-spine--cream m-mini-spine--tilt">FLUTTER</span>
              </div>
              <svg className="m-shelf-camera" viewBox="0 0 88 76">
                <rect x="2" y="14" width="84" height="58" rx="6" fill="#2A3A4A" />
                <rect x="2" y="14" width="84" height="16" rx="4" fill="#D5CFC2" />
                <rect x="16" y="6" width="18" height="8" rx="2" fill="#B8B1A3" />
                <circle cx="48" cy="46" r="18" fill="#16212E" stroke="#C5BEB0" strokeWidth="3.5" />
                <circle cx="48" cy="46" r="9" fill="#3B556B" />
                <circle cx="45" cy="43" r="3" fill="#A6CBD9" opacity="0.7" />
              </svg>
            </div>

            <div className="m-cabinet-plank m-cabinet-plank--bottom" aria-hidden="true" />
            <div className="m-cabinet-legs" aria-hidden="true">
              <span />
              <span />
            </div>
          </div>
          <p className="m-bookshelf-hint" aria-hidden="true">Tap a volume to explore</p>
        </div>
      </div>

      {/* ====================================================================
          MOBILE ACT 5 (55% – 75.5%): COZY LOUNGE + DAY-TO-NIGHT + OPEN LAPTOP
      ===================================================================== */}
      <div id="m-act5-lounge" className="m-act-layer m-lounge-stage">
        {/* Solid HTML/CSS Wall + Wainscoting + Walnut Hardwood Floor (Zero Seams!) */}
        <div className="m-lounge-backdrop" aria-hidden="true">
          <div className="m-lounge-wall" />
          <div className="m-lounge-wainscot" />
          <div className="m-lounge-floor">
            <div className="m-lounge-rug" />
          </div>
        </div>

        {/* Pure GPU-Opacity Twilight Atmosphere + Soft Lamp Cone */}
        <div id="m-night-overlay" className="m-night-overlay" aria-hidden="true" />

        <div className="m-act-inner m-lounge-content">
          {/* Upper Lounge Wall Gallery: BNSP Certificate + 3 Client Marks */}
          <div className="m-lounge-gallery">
            <button
              type="button"
              id="m-prop-certificate"
              className="m-cert-frame"
              aria-label="Inspect BNSP KKNI Level II Computer and Network Engineering Certificate"
              onClick={(e) => {
                e.stopPropagation();
                onOpenModal('certificate', e.currentTarget);
              }}
            >
              <span className="m-cert-mat">
                <img
                  src={thumbUrl('Depan Sertifikat.jpg')}
                  alt="BNSP KKNI Level II Certificate"
                  onError={(e) => handleImageError(e, 'certificate')}
                />
              </span>
              <span className="m-cert-badge">BNSP · KKNI II</span>
            </button>

            <div className="m-clients-unit">
              <div className="m-clients-row">
                <button
                  type="button"
                  className="m-client-card m-client-card--ivory"
                  aria-label="Client work for MAN 2 Surakarta"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenModal('project-man2', e.currentTarget);
                  }}
                >
                  <img
                    src={assetUrl('LOGO MAN 2 Surakarta.png')}
                    alt="MAN 2 Surakarta"
                    onError={(e) => handleImageError(e, 'logo-man2')}
                  />
                  <span>MAN 2</span>
                </button>

                <button
                  type="button"
                  className="m-client-card m-client-card--charcoal"
                  aria-label="Client work for YOKBANGUN.ID"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenModal('project-yokbangun', e.currentTarget);
                  }}
                >
                  <img
                    src={thumbUrl('LOGO YOK BAGUN.ID.png')}
                    alt="YOKBANGUN.ID"
                    onError={(e) => handleImageError(e, 'logo-yokbangun')}
                  />
                  <span>YOKBANGUN</span>
                </button>

                <button
                  type="button"
                  className="m-client-card m-client-card--indigo"
                  aria-label="Client and internship studio Karamel.id"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenModal('karamel', e.currentTarget);
                  }}
                >
                  <img
                    src={thumbUrl('LOGO Karamel.id.jpg')}
                    alt="Karamel.id"
                    onError={(e) => handleImageError(e, 'logo-karamel')}
                  />
                  <span>Karamel</span>
                </button>
              </div>
              <div className="m-clients-ledge" aria-hidden="true" />
            </div>
          </div>

          {/* Lower Lounge Furniture: Armchair + Lamp (Left), Solid Coffee Table + Open Laptop (Center), Plant (Right) */}
          <div className="m-lounge-furniture">
            {/* Compact Armchair & Arched Lamp Silhouette (with integrated soft glow cone!) */}
            <svg className="m-prop-chair" viewBox="0 0 180 240" aria-hidden="true">
              <defs>
                <linearGradient id="mLampConeGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#FDE3A7" stopOpacity="0.72" />
                  <stop offset="55%" stopColor="#F6B95E" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#F6B95E" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Arched Brass Lamp */}
              <path d="M24 232 L24 62 C24 12, 92 8, 108 42" fill="none" stroke="#C49A52" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M84 58 C86 34, 130 34, 132 58 Z" fill="#253647" />
              <ellipse cx="108" cy="58" rx="24" ry="5" fill="#E6C687" />
              {/* Terracotta Armchair */}
              <g transform="translate(18, 92)">
                <line x1="28" y1="116" x2="22" y2="144" stroke="#4D3122" strokeWidth="6" strokeLinecap="round" />
                <line x1="116" y1="116" x2="122" y2="144" stroke="#4D3122" strokeWidth="6" strokeLinecap="round" />
                <rect x="14" y="10" width="116" height="74" rx="16" fill="#C4633E" />
                <rect x="22" y="18" width="100" height="58" rx="12" fill="#D1704B" />
                <circle cx="54" cy="44" r="2.5" fill="#9E482A" />
                <circle cx="90" cy="44" r="2.5" fill="#9E482A" />
                <rect x="10" y="72" width="124" height="46" rx="12" fill="#B55532" />
                <rect x="18" y="74" width="108" height="28" rx="9" fill="#CF6E49" />
                <rect x="4" y="54" width="20" height="62" rx="9" fill="#A94E2D" />
                <rect x="120" y="54" width="20" height="62" rx="9" fill="#A94E2D" />
                <path d="M12 64 Q20 60 28 67 L30 106 Q20 109 10 105 Z" fill="#EDE4D2" />
              </g>
              {/* Warm Floor Lamp Cone beaming directly from shade onto armchair (Zero hard box edges!) */}
              <g id="m-lamp-glow" opacity="0">
                <polygon points="84,58 132,58 176,236 22,236" fill="url(#mLampConeGrad)" />
                <ellipse cx="108" cy="58" rx="22" ry="4.5" fill="#FFF3CC" />
              </g>
            </svg>

            {/* Centerpiece: Clearly Visible Open Laptop + Steaming Mug on Solid CSS Coffee Table */}
            <div className="m-table-centerpiece">
              <div id="m-table-glow" className="m-table-glow" aria-hidden="true" />
              <div className="m-table-top-items">
                {/* Crisp HTML/CSS Open Laptop (Guaranteed Zero Missing Tiles!) */}
                <div className="m-open-laptop" aria-hidden="true">
                  <div className="m-laptop-lid">
                    <span className="m-laptop-cam" />
                    <div id="m-laptop-screen-glow" className="m-laptop-screen">
                      <div className="m-mini-os-bar">
                        <span className="m-mini-dot" />
                        <span className="m-mini-bar-pill" />
                      </div>
                      <div className="m-mini-os-wins">
                        <span className="m-mini-win m-mini-win--1" />
                        <span className="m-mini-win m-mini-win--2" />
                        <span className="m-mini-win m-mini-win--3" />
                      </div>
                    </div>
                  </div>
                  <div className="m-laptop-base">
                    <span className="m-laptop-notch" />
                  </div>
                </div>

                {/* Compact Steaming Ceramic Mug */}
                <svg className="m-prop-mug" viewBox="0 0 54 68" aria-hidden="true">
                  <path className="steam-curl" d="M16 18 C12 8, 22 2, 17 -8" fill="none" stroke="#F8F3E8" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
                  <path className="steam-curl-alt" d="M26 16 C30 6, 22 -2, 27 -10" fill="none" stroke="#F8F3E8" strokeWidth="1.8" strokeLinecap="round" opacity="0.52" />
                  <path d="M4 26 L4 54 C4 62, 36 62, 36 54 L36 26 Z" fill="#F2E9DA" />
                  <path d="M36 32 C47 32, 47 48, 36 48" fill="none" stroke="#E0D4BF" strokeWidth="4" strokeLinecap="round" />
                  <ellipse cx="20" cy="26" rx="16" ry="5" fill="#DFD2BE" />
                  <ellipse cx="20" cy="26.5" rx="12" ry="3.4" fill="#4E301F" />
                </svg>
              </div>

              {/* Solid HTML/CSS Mid-Century Walnut Coffee Table */}
              <div className="m-coffee-table" aria-hidden="true">
                <div className="m-table-surface" />
                <div className="m-table-apron" />
                <div className="m-table-legs">
                  <span />
                  <span className="m-table-shelf-bar" />
                  <span />
                </div>
              </div>
            </div>

            {/* Compact Potted Fiddle-Leaf Fig SVG */}
            <svg className="m-prop-plant" viewBox="0 0 96 180" aria-hidden="true">
              <path d="M24 114 L72 114 L66 172 Q48 178 30 172 Z" fill="#EAE0CE" />
              <path d="M48 114 Q45 68 50 18" fill="none" stroke="#5B4232" strokeWidth="4" />
              <ellipse cx="28" cy="84" rx="22" ry="11" transform="rotate(-26 28 84)" fill="#4B6E59" />
              <ellipse cx="68" cy="76" rx="23" ry="11" transform="rotate(24 68 76)" fill="#5F876F" />
              <ellipse cx="30" cy="48" rx="20" ry="10" transform="rotate(-18 30 48)" fill="#6C947C" />
              <ellipse cx="66" cy="40" rx="20" ry="10" transform="rotate(18 66 40)" fill="#4B6E59" />
              <ellipse cx="48" cy="18" rx="18" ry="10" fill="#77A188" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
