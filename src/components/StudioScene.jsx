import React from 'react';
import { thumbUrl, handleImageError } from '../data/portfolio';

function handlePropKeyDown(e, key, onOpenModal) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    onOpenModal(key, e.currentTarget);
  }
}

/**
 * ACTS 2 & 3 (10% – 38%): Unified isometric Maker's Desk (wireframe-to-color + cursive "hello")
 * zooming seamlessly out into the Dual-World Tech & Maker Studio.
 */
export function StudioScene({ studioCameraRef, onOpenModal }) {
  return (
    <section id="scene-studio" className="scene" aria-label="Maker desk and dual-world studio">
      <div id="studio-camera" ref={studioCameraRef} className="camera-rig">
        <svg
          id="studio-svg"
          viewBox="0 0 1600 900"
          overflow="visible"
          role="img"
          aria-label="Isometric illustration of Rajwa's maker desk zooming out into a hardware, network, and digital product studio"
        >
          <defs>
            <linearGradient id="blueprintGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3E5C6E" />
              <stop offset="55%" stopColor="#314B5C" />
              <stop offset="100%" stopColor="#253A48" />
            </linearGradient>
            <linearGradient id="studioWallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F3EDE2" />
              <stop offset="100%" stopColor="#E6DCCB" />
            </linearGradient>
            <linearGradient id="floorDiamondGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EDE3D1" />
              <stop offset="55%" stopColor="#E2D5BE" />
              <stop offset="100%" stopColor="#D7C6AA" />
            </linearGradient>
            <linearGradient id="sunBeamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#FFF5D6" stopOpacity="0" />
            </linearGradient>
            <pattern id="blueprintGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.055)" strokeWidth="1" />
            </pattern>
            <filter id="softIsoShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#1E293B" floodOpacity="0.14" />
            </filter>
            <clipPath id="bossePhotoClip">
              <rect x="0" y="0" width="96" height="62" rx="2" />
            </clipPath>
            <clipPath id="karamelPhotoClip">
              <rect x="0" y="0" width="96" height="62" rx="2" />
            </clipPath>
          </defs>

          {/* Edge-to-edge bleed backdrops so any aspect ratio stays seamless */}
          <rect id="studio-room-bg" x="-1600" y="-1200" width="4800" height="3400" fill="url(#studioWallGrad)" opacity="0" />
          <g id="studio-blueprint-bg">
            <rect x="-1600" y="-1200" width="4800" height="3400" fill="url(#blueprintGrad)" />
            <rect x="-1600" y="-1200" width="4800" height="3400" fill="url(#blueprintGrid)" />
          </g>

          {/* ACT 3 SURROUNDINGS: FULL DUAL-WORLD ISOMETRIC STUDIO */}
          <g id="studio-surroundings" opacity="0">
            {/* Isometric Floor Base + Shadow Thickness */}
            <polygon points="800,132 1495,480 800,828 105,480" fill="#CFC0A6" transform="translate(0,18)" opacity="0.55" />
            <polygon points="800,132 1495,480 800,828 105,480" fill="url(#floorDiamondGrad)" />
            {/* Subtle isometric floor planks */}
            <g stroke="#CBBBA0" strokeWidth="1" opacity="0.45">
              <line x1="278" y1="393" x2="973" y2="741" />
              <line x1="452" y1="306" x2="1147" y2="654" />
              <line x1="626" y1="219" x2="1321" y2="567" />
              <line x1="278" y1="567" x2="973" y2="219" />
              <line x1="452" y1="654" x2="1147" y2="306" />
              <line x1="626" y1="741" x2="1321" y2="393" />
            </g>

            {/* Back-Left Wall (Hardware & Network Wing) */}
            <polygon points="105,480 800,132 800,-42 105,306" fill="#E9E0D0" />
            <polygon points="105,480 800,132 800,114 105,462" fill="#D4C6AE" />
            {/* Back-Right Wall (Digital & Product Wing) */}
            <polygon points="800,132 1495,480 1495,306 800,-42" fill="#F2EBE0" />
            <polygon points="800,132 1495,480 1495,462 800,114" fill="#DCD0BC" />
            <line x1="800" y1="-42" x2="800" y2="132" stroke="#D5C8B2" strokeWidth="2" />

            {/* Central woven studio rug beneath Rajwa's hero desk */}
            <polygon points="800,362 1020,472 800,582 580,472" fill="#D9C5A8" opacity="0.72" />
            <polygon points="800,374 996,472 800,570 604,472" fill="none" stroke="#C09A70" strokeWidth="2" strokeDasharray="6 5" opacity="0.5" />

            {/* LEFT WING: HARDWARE & NETWORK (BOSSE COM / SMKN 1 SAWIT TKJ) */}
            <g id="wing-hardware">
              {/* Left Wall Tool Pegboard */}
              <g transform="translate(270, 260) skewY(-26.56)">
                <rect x="0" y="0" width="168" height="106" rx="4" fill="#233242" stroke="#18232F" strokeWidth="2.5" />
                <g fill="#425970" opacity="0.75">
                  <circle cx="16" cy="16" r="1.8" /><circle cx="36" cy="16" r="1.8" /><circle cx="56" cy="16" r="1.8" /><circle cx="76" cy="16" r="1.8" /><circle cx="96" cy="16" r="1.8" /><circle cx="116" cy="16" r="1.8" /><circle cx="136" cy="16" r="1.8" /><circle cx="152" cy="16" r="1.8" />
                  <circle cx="16" cy="90" r="1.8" /><circle cx="36" cy="90" r="1.8" /><circle cx="56" cy="90" r="1.8" /><circle cx="76" cy="90" r="1.8" /><circle cx="96" cy="90" r="1.8" /><circle cx="116" cy="90" r="1.8" /><circle cx="136" cy="90" r="1.8" /><circle cx="152" cy="90" r="1.8" />
                </g>
                <rect x="20" y="24" width="8" height="20" rx="2" fill="#D9822B" />
                <line x1="24" y1="44" x2="24" y2="74" stroke="#CBD5E1" strokeWidth="2.2" />
                <rect x="38" y="24" width="8" height="18" rx="2" fill="#C4633E" />
                <line x1="42" y1="42" x2="42" y2="68" stroke="#CBD5E1" strokeWidth="2" />
                <rect x="62" y="28" width="9" height="24" rx="2.5" fill="#4A7C7E" />
                <path d="M66.5 52 L66.5 76" stroke="#94A3B8" strokeWidth="2.5" />
                <path d="M66.5 28 C66.5 18 76 18 76 26" fill="none" stroke="#111827" strokeWidth="1.8" />
                <rect x="88" y="26" width="32" height="50" rx="3" fill="#D9822B" />
                <rect x="93" y="31" width="22" height="14" rx="1.5" fill="#C8DBC9" />
                <circle cx="104" cy="59" r="8" fill="#1F2D3D" />
                <line x1="104" y1="53" x2="108" y2="63" stroke="#F5EFE6" strokeWidth="1.8" />
                <circle cx="142" cy="52" r="14" fill="none" stroke="#62909E" strokeWidth="3.2" />
                <circle cx="142" cy="52" r="9.5" fill="none" stroke="#85B3C0" strokeWidth="2" />
              </g>

              {/* Hardware Repair Workbench */}
              <g id="repair-workbench">
                <polygon points="330,625 510,535 425,492 245,582" fill="#BFA98B" opacity="0.5" />
                <rect x="260" y="510" width="9" height="66" fill="#2A3B4C" />
                <rect x="334" y="548" width="9" height="68" fill="#1E2C3A" />
                <rect x="492" y="468" width="9" height="66" fill="#2A3B4C" />
                <rect x="418" y="432" width="9" height="64" fill="#1E2C3A" />
                <polygon points="266,554 422,476 498,514 342,592" fill="#3B4F63" opacity="0.88" />
                <polygon points="246,502 422,414 514,460 338,548" fill="#8B5E44" />
                <polygon points="246,502 338,548 338,558 246,512" fill="#63412E" />
                <polygon points="338,548 514,460 514,470 338,558" fill="#523525" />
                <polygon points="274,500 416,429 484,463 342,534" fill="#2E6B56" />
                <polygon points="282,500 414,434 476,465 344,531" fill="none" stroke="#5EA187" strokeWidth="1" strokeDasharray="4 3" opacity="0.65" />

                {/* Oscilloscope */}
                <polygon points="384,412 438,385 466,399 412,426" fill="#D6D2C9" />
                <polygon points="384,412 412,426 412,464 384,450" fill="#B5B0A6" />
                <polygon points="412,426 466,399 466,437 412,464" fill="#1E2B38" />
                <polygon points="417,429 450,412 450,435 417,452" fill="#10252A" />
                <path d="M419 442 Q424 429 429 437 T439 431 T448 423" fill="none" stroke="#F5B041" strokeWidth="2" strokeLinecap="round" />
                <circle cx="458" cy="416" r="2.2" fill="#D9822B" />
                <circle cx="458" cy="424" r="2.2" fill="#64748B" />

                {/* Open PC Motherboard */}
                <polygon points="315,488 370,460 404,477 349,505" fill="#1E3A34" />
                <polygon points="338,480 356,471 368,477 350,486" fill="#CBD5E1" />
                <circle cx="378" cy="476" r="6" fill="#2B3D4F" stroke="#94A3B8" strokeWidth="1.2" />

                {/* Dual-Antenna Wi-Fi Router */}
                <polygon points="274,484 312,465 332,475 294,494" fill="#243447" />
                <polygon points="274,484 294,494 294,504 274,494" fill="#1A2634" />
                <polygon points="294,494 332,475 332,485 294,504" fill="#32465D" />
                <line x1="286" y1="477" x2="282" y2="444" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
                <line x1="308" y1="466" x2="306" y2="434" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
                <circle className="led-blink" cx="302" cy="496" r="2" fill="#34D399" />
                <circle className="led-blink-alt" cx="310" cy="492" r="2" fill="#F59E0B" />
                <circle cx="318" cy="488" r="2" fill="#38BDF8" />
              </g>

              {/* Small Hardware Crate */}
              <g transform="translate(208, 560)">
                <polygon points="0,18 32,2 64,18 32,34" fill="#C48F5A" />
                <polygon points="0,18 32,34 32,62 0,46" fill="#9E6E3F" />
                <polygon points="32,34 64,18 64,46 32,62" fill="#7D542E" />
              </g>

              {/* CLICKABLE POLAROID #1: BOSSE COM (6 Months PKL) */}
              <g
                id="polaroid-bosse"
                className="interactive-prop polaroid-prop"
                role="button"
                tabIndex={0}
                aria-label="View BOSSE COM 6-month hardware repair internship details"
                transform="translate(522, 165) rotate(-3)"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenModal('bosse', e.currentTarget);
                }}
                onKeyDown={(e) => handlePropKeyDown(e, 'bosse', onOpenModal)}
              >
                <rect x="-14" y="-12" width="140" height="118" fill="transparent" />
                <rect x="2" y="5" width="112" height="94" rx="2.5" fill="rgba(20, 30, 44, 0.16)" />
                <rect className="prop-frame" x="0" y="0" width="112" height="94" rx="2.5" fill="#FBF8F1" stroke="#DFD5C3" strokeWidth="1.2" />
                <g transform="translate(8, 8)" clipPath="url(#bossePhotoClip)">
                  <rect width="96" height="62" fill="#2A3E52" />
                  <image
                    href={thumbUrl('PKL BOSSE.jpg')}
                    width="96"
                    height="62"
                    preserveAspectRatio="xMidYMid slice"
                    onError={(e) => handleImageError(e, 'bosse')}
                  />
                </g>
                <text x="56" y="84" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="8.2" fontWeight="500" fill="#3B4958" letterSpacing="0.03em">
                  BOSSE COM · PKL
                </text>
                <circle cx="56" cy="4" r="4" fill="#C4633E" />
                <circle cx="55" cy="3" r="1.4" fill="#F6C5A4" />
              </g>
            </g>

            {/* RIGHT WING: DIGITAL & PRODUCT (KARAMEL.ID / UNIVERSITAS DUTA BANGSA) */}
            <g id="wing-digital">
              {/* Right Wall UI Wireframe Pinboard */}
              <g transform="translate(1135, 195) skewY(26.56)">
                <rect x="0" y="0" width="178" height="108" rx="4" fill="#FAF6EE" stroke="#B68B5F" strokeWidth="4" />
                <rect x="14" y="16" width="52" height="72" rx="2" fill="#FFFFFF" stroke="#D5CBB8" strokeWidth="1" />
                <rect x="20" y="22" width="40" height="14" rx="1.5" fill="#2C3E52" opacity="0.85" />
                <rect x="20" y="42" width="18" height="18" rx="1.5" fill="#D9822B" opacity="0.7" />
                <rect x="42" y="42" width="18" height="18" rx="1.5" fill="#7EA5B2" opacity="0.65" />
                <line x1="20" y1="68" x2="54" y2="68" stroke="#94A3B8" strokeWidth="2" />
                <line x1="20" y1="76" x2="44" y2="76" stroke="#CBD5E1" strokeWidth="2" />
                <rect x="78" y="16" width="44" height="58" rx="3" fill="#FFFFFF" stroke="#D5CBB8" strokeWidth="1" />
                <rect x="84" y="22" width="32" height="18" rx="1.5" fill="#C4633E" opacity="0.78" />
                <line x1="84" y1="48" x2="112" y2="48" stroke="#64748B" strokeWidth="2" />
                <line x1="84" y1="56" x2="104" y2="56" stroke="#CBD5E1" strokeWidth="2" />
                <rect x="132" y="18" width="28" height="26" fill="#F4C97A" />
                <rect x="136" y="52" width="28" height="26" fill="#8FB7C2" />
                <path d="M66 48 L77 48" stroke="#C4633E" strokeWidth="1.5" />
              </g>

              {/* Collaborative Product Studio Table */}
              <g id="product-table">
                <polygon points="1085,535 1265,625 1350,582 1170,492" fill="#BFA98B" opacity="0.48" />
                <line x1="1116" y1="480" x2="1108" y2="544" stroke="#5C3D2E" strokeWidth="7" strokeLinecap="round" />
                <line x1="1186" y1="448" x2="1186" y2="508" stroke="#5C3D2E" strokeWidth="7" strokeLinecap="round" />
                <line x1="1266" y1="556" x2="1272" y2="618" stroke="#4D3225" strokeWidth="7" strokeLinecap="round" />
                <line x1="1334" y1="520" x2="1340" y2="582" stroke="#4D3225" strokeWidth="7" strokeLinecap="round" />
                <polygon points="1090,462 1184,415 1356,501 1262,548" fill="#E6D2B5" />
                <polygon points="1090,462 1262,548 1262,559 1090,473" fill="#C4AA86" />
                <polygon points="1262,548 1356,501 1356,512 1262,559" fill="#AA8E6A" />
                <polygon points="1164,468 1222,439 1258,457 1200,486" fill="#1E293B" />
                <polygon points="1171,468 1220,443 1250,458 1201,483" fill="#7EA5B2" />
                <line x1="1228" y1="484" x2="1256" y2="470" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
                <polygon points="1234,502 1286,476 1324,495 1272,521" fill="#FAF7F0" stroke="#D1C7B7" strokeWidth="1" />
                <line x1="1254" y1="502" x2="1288" y2="485" stroke="#C4633E" strokeWidth="1.6" />
                <line x1="1264" y1="507" x2="1298" y2="490" stroke="#64748B" strokeWidth="1.4" />
                <ellipse cx="1220" cy="602" rx="22" ry="12" fill="#BFA98B" opacity="0.45" />
                <line x1="1208" y1="566" x2="1204" y2="600" stroke="#5C3D2E" strokeWidth="4" strokeLinecap="round" />
                <line x1="1232" y1="566" x2="1236" y2="600" stroke="#5C3D2E" strokeWidth="4" strokeLinecap="round" />
                <ellipse cx="1220" cy="562" rx="22" ry="12" fill="#C4633E" />
              </g>

              {/* Tall Botanical Fiddle-Leaf Fig Plant */}
              <g transform="translate(1355, 425)">
                <ellipse cx="32" cy="110" rx="26" ry="12" fill="#BFA98B" opacity="0.45" />
                <path d="M12 66 L52 66 L46 108 Q32 114 18 108 Z" fill="#C26A4A" />
                <ellipse cx="32" cy="66" rx="20" ry="7" fill="#5C3D2E" />
                <path d="M32 66 Q30 30 34 -4" fill="none" stroke="#5C4435" strokeWidth="3.5" />
                <ellipse cx="16" cy="30" rx="18" ry="10" transform="rotate(-26 16 30)" fill="#4F725D" />
                <ellipse cx="48" cy="24" rx="19" ry="10" transform="rotate(22 48 24)" fill="#638A72" />
                <ellipse cx="22" cy="4" rx="16" ry="9" transform="rotate(-18 22 4)" fill="#739C83" />
                <ellipse cx="44" cy="-4" rx="15" ry="9" transform="rotate(14 44 -4)" fill="#4F725D" />
              </g>

              {/* Small Snake Plant near Back Center Corner */}
              <g transform="translate(772, 118)">
                <path d="M10 38 L46 38 L42 64 Q28 69 14 64 Z" fill="#E3DAC8" stroke="#C5B9A3" strokeWidth="1" />
                <path d="M22 38 Q16 12 20 -6 Q28 14 27 38 Z" fill="#4E735E" />
                <path d="M29 38 Q30 6 35 -12 Q39 10 34 38 Z" fill="#6D947C" />
                <path d="M36 38 Q42 16 44 4 Q44 22 39 38 Z" fill="#3E5E4C" />
              </g>

              {/* CLICKABLE POLAROID #2: KARAMEL.ID (3 Months Internship) */}
              <g
                id="polaroid-karamel"
                className="interactive-prop polaroid-prop"
                role="button"
                tabIndex={0}
                aria-label="View Karamel.id digital studio internship details"
                transform="translate(966, 165) rotate(3)"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenModal('karamel', e.currentTarget);
                }}
                onKeyDown={(e) => handlePropKeyDown(e, 'karamel', onOpenModal)}
              >
                <rect x="-14" y="-12" width="140" height="118" fill="transparent" />
                <rect x="2" y="5" width="112" height="94" rx="2.5" fill="rgba(20, 30, 44, 0.16)" />
                <rect className="prop-frame" x="0" y="0" width="112" height="94" rx="2.5" fill="#FBF8F1" stroke="#DFD5C3" strokeWidth="1.2" />
                <g transform="translate(8, 8)" clipPath="url(#karamelPhotoClip)">
                  <rect width="96" height="62" fill="#2A3E52" />
                  <image
                    href={thumbUrl('Magang Karamel.id.jpeg')}
                    width="96"
                    height="62"
                    preserveAspectRatio="xMidYMid slice"
                    onError={(e) => handleImageError(e, 'karamel')}
                  />
                </g>
                <text x="56" y="84" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="8.2" fontWeight="500" fill="#3B4958" letterSpacing="0.03em">
                  Karamel.id · Intern
                </text>
                <circle cx="56" cy="4" r="4" fill="#D9822B" />
                <circle cx="55" cy="3" r="1.4" fill="#FDE4B4" />
              </g>
            </g>

            {/* Warm Afternoon Sunlight Shafts */}
            <polygon points="1080,30 1440,210 1090,640 730,460" fill="url(#sunBeamGrad)" pointerEvents="none" />
          </g>

          {/* ACT 2 HERO DESK — CENTERED AT (800, 470) */}
          <g id="hero-desk-group">
            {/* COLOR LAYER */}
            <g id="desk-color" opacity="0">
              <polygon points="800,564 978,475 800,386 622,475" fill="#B9A68B" opacity="0.45" transform="translate(0, 42)" />
              <polygon points="658,494 670,500 670,582 658,576" fill="#253647" />
              <polygon points="670,500 678,496 678,578 670,582" fill="#182532" />
              <polygon points="792,562 804,568 804,642 792,636" fill="#253647" />
              <polygon points="804,568 812,564 812,638 804,642" fill="#182532" />
              <polygon points="932,492 944,498 944,578 932,572" fill="#253647" />
              <polygon points="944,498 952,494 952,574 944,578" fill="#182532" />
              <polygon points="678,518 796,459 932,527 932,538 796,470 678,529" fill="#1D2B38" opacity="0.82" />
              <polygon points="632,472 800,388 968,472 800,556" fill="#8D5F43" />
              <line x1="680" y1="454" x2="848" y2="538" stroke="#7A4F36" strokeWidth="1" opacity="0.45" />
              <line x1="726" y1="431" x2="894" y2="515" stroke="#A37253" strokeWidth="1" opacity="0.35" />
              <polygon points="632,472 800,556 800,570 632,486" fill="#67422D" />
              <polygon points="800,556 968,472 968,486 800,570" fill="#513221" />
              <polygon points="706,466 812,413 916,465 810,518" fill="#22303F" />

              {/* Ultrawide Monitor */}
              <polygon points="768,418 808,398 836,412 796,432" fill="#2D3E50" />
              <polygon points="794,412 806,406 806,368 794,374" fill="#1E2C3A" />
              <polygon points="722,386 878,308 886,312 730,390" fill="#3B4E62" />
              <polygon points="730,390 886,312 886,404 730,482" fill="#182432" />
              <polygon points="722,386 730,390 730,482 722,478" fill="#2B3C4E" />
              <polygon points="736,393 880,321 880,398 736,470" fill="#122130" />
              <polygon points="742,395 796,368 776,448 742,465" fill="rgba(255,255,255,0.035)" />

              {/* Secondary Laptop */}
              <polygon points="668,468 718,443 754,461 704,486" fill="#C9D0D7" />
              <polygon points="668,468 704,486 704,491 668,473" fill="#9AA4B0" />
              <polygon points="682,466 716,449 742,462 708,479" fill="#344354" />
              <polygon points="668,468 718,443 710,400 660,425" fill="#1E2B39" />
              <polygon points="671,464 714,442 707,405 664,427" fill="#2A4658" />
              <line x1="674" y1="432" x2="698" y2="420" stroke="#F4C77D" strokeWidth="2" opacity="0.85" />
              <line x1="676" y1="440" x2="704" y2="426" stroke="#99C2CE" strokeWidth="1.5" opacity="0.7" />
              <line x1="678" y1="447" x2="698" y2="437" stroke="#99C2CE" strokeWidth="1.5" opacity="0.5" />

              {/* Mechanical Keyboard */}
              <polygon points="750,486 822,450 852,465 780,501" fill="#E8E1D3" />
              <polygon points="750,486 780,501 780,507 750,492" fill="#BFB5A2" />
              <polygon points="780,501 852,465 852,471 780,507" fill="#A59B87" />
              <polygon points="758,484 766,480 772,483 764,487" fill="#D9822B" />
              <polygon points="768,479 818,454 834,462 784,487" fill="#46586B" />
              <polygon points="776,491 814,472 820,475 782,494" fill="#64788C" />

              {/* Microcontroller Board (ESP32) */}
              <g id="desk-microcontroller">
                <polygon points="852,472 894,451 924,466 882,487" fill="#2D6A4F" />
                <polygon points="852,472 882,487 882,491 852,476" fill="#1E4B37" />
                <polygon points="870,467 886,459 898,465 882,473" fill="#CBD5E1" />
                <polygon points="856,474 863,470 867,472 860,476" fill="#94A3B8" />
                <circle cx="888" cy="480" r="1.4" fill="#F5C77E" />
                <circle cx="894" cy="477" r="1.4" fill="#F5C77E" />
                <circle cx="900" cy="474" r="1.4" fill="#F5C77E" />
                <circle cx="906" cy="471" r="1.4" fill="#F5C77E" />
                <circle className="led-blink" cx="876" cy="477" r="2" fill="#F59E0B" />
                <path d="M894 477 C 902 454, 922 452, 926 468" fill="none" stroke="#D9822B" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M900 474 C 908 446, 932 450, 932 472" fill="none" stroke="#60A5B8" strokeWidth="1.8" strokeLinecap="round" />
              </g>

              {/* Open Sketchbook */}
              <polygon points="690,498 730,478 764,495 724,515" fill="#F7F2E7" stroke="#D6CCB8" strokeWidth="1" />
              <line x1="710" y1="488" x2="744" y2="505" stroke="#C8BDAA" strokeWidth="1.2" />
              <line x1="726" y1="490" x2="742" y2="498" stroke="#64748B" strokeWidth="1.2" opacity="0.6" />
              <line x1="721" y1="494" x2="736" y2="501" stroke="#64748B" strokeWidth="1.2" opacity="0.6" />
              <line x1="736" y1="514" x2="762" y2="501" stroke="#243447" strokeWidth="2.4" strokeLinecap="round" />

              {/* Warm Terracotta Coffee Mug */}
              <g transform="translate(842, 496)">
                <ellipse cx="12" cy="20" rx="11" ry="5.5" fill="#523525" opacity="0.35" />
                <path d="M3 4 L3 17 A9 4.5 0 0 0 21 17 L21 4 Z" fill="#C4633E" />
                <path d="M21 7 C27 7 27 15 21 15" fill="none" stroke="#A64E2E" strokeWidth="2.4" strokeLinecap="round" />
                <ellipse cx="12" cy="4" rx="9" ry="4.2" fill="#E9DFCE" />
                <ellipse cx="12" cy="4.2" rx="7" ry="3.1" fill="#4A2E1F" />
                <path className="steam-curl" d="M9 -2 Q6 -10 11 -16" fill="none" stroke="#FAF6EE" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
                <path className="steam-curl-alt" d="M15 -3 Q18 -11 13 -18" fill="none" stroke="#FAF6EE" strokeWidth="1.3" strokeLinecap="round" opacity="0.5" />
              </g>
            </g>

            {/* WIREFRAME LAYER */}
            <g id="desk-wireframe" fill="none" stroke="#F8FAFC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon className="wire-path" pathLength="1" points="632,472 800,388 968,472 800,556" />
              <path className="wire-path" pathLength="1" d="M632,472 L632,486 L800,570 L968,486 L968,472" />
              <path className="wire-path" pathLength="1" d="M658,494 L658,576 L670,582 L678,578 L678,496" />
              <path className="wire-path" pathLength="1" d="M792,562 L792,636 L804,642 L812,638 L812,564" />
              <path className="wire-path" pathLength="1" d="M932,492 L932,572 L944,578 L952,574 L952,494" />
              <polygon className="wire-path" pathLength="1" points="706,466 812,413 916,465 810,518" strokeOpacity="0.7" />
              <polygon className="wire-path" pathLength="1" points="730,390 886,312 886,404 730,482" />
              <polygon className="wire-path" pathLength="1" points="736,393 880,321 880,398 736,470" strokeOpacity="0.75" />
              <path className="wire-path" pathLength="1" d="M722,386 L878,308 L886,312 M722,386 L722,478 L730,482" />
              <path className="wire-path" pathLength="1" d="M794,412 L794,374 M806,406 L806,368 M768,418 L808,398 L836,412 L796,432 Z" />
              <polygon className="wire-path" pathLength="1" points="668,468 718,443 754,461 704,486" />
              <polygon className="wire-path" pathLength="1" points="668,468 718,443 710,400 660,425" />
              <polygon className="wire-path" pathLength="1" points="750,486 822,450 852,465 780,501" />
              <polygon className="wire-path" pathLength="1" points="852,472 894,451 924,466 882,487" />
              <path className="wire-path" pathLength="1" d="M894 477 C 902 454, 922 452, 926 468" />
              <path className="wire-path" pathLength="1" d="M900 474 C 908 446, 932 450, 932 472" />
              <polygon className="wire-path" pathLength="1" points="690,498 730,478 764,495 724,515" />
              <path className="wire-path" pathLength="1" d="M845,500 L845,513 A9 4.5 0 0 0 863,513 L863,500 M854,500 m-9,0 a9,4.2 0 1,0 18,0 a9,4.2 0 1,0 -18,0" />
            </g>

            {/* CURSIVE "hello" SCRIPT DRAWN ACROSS MONITOR */}
            <g id="hello-script" transform="translate(756, 424) skewY(-26.56) scale(0.84)">
              <path
                id="hello-path"
                pathLength="1"
                fill="none"
                stroke="#F8F3E8"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M 4 28 C 12 18, 22 -8, 17 -14 C 12 -18, 8 4, 8 28 C 11 16, 19 8, 25 11 C 30 13, 25 26, 32 27 C 39 28, 46 21, 51 15 C 55 10, 50 6, 45 10 C 39 15, 41 27, 50 27 C 59 27, 68 12, 74 -8 C 77 -16, 70 -16, 68 -6 C 65 8, 65 27, 73 27 C 81 27, 90 12, 96 -8 C 99 -16, 92 -16, 90 -6 C 87 8, 87 27, 95 27 C 102 27, 108 20, 113 14 C 118 8, 128 8, 130 16 C 132 24, 122 30, 114 26 C 108 23, 110 13, 118 11 C 125 9, 134 15, 138 14"
              />
              <circle id="hello-dot" cx="145" cy="24" r="3" fill="#E89A3C" opacity="0" />
            </g>
          </g>
        </svg>
      </div>
    </section>
  );
}
