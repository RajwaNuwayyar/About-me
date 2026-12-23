/* ==========================================================================
   CENTRALIZED PORTFOLIO DATA & ASSET HELPERS
   Single source of truth for subtitles, books, modals, contacts & fallbacks
   ========================================================================== */

export const EMAIL_ADDRESS = 'rajwa1904@gmail.com';
export const TERMINAL_CMD = 'rm -rf ./contact-page';
export const GITHUB_URL = 'https://github.com/RajwaNuwayyar';

/**
 * Resolves a filename inside public/assets/images/ safely for both dev & subpath builds.
 */
export function assetUrl(filename) {
  return `${import.meta.env.BASE_URL}assets/images/${encodeURIComponent(filename)}`;
}

/**
 * Lightweight downsized copies (public/assets/images/thumbs/) for in-scene props.
 * Keeps GPU/decoded-image memory small on mobile; lightboxes still use full resolution.
 */
export function thumbUrl(filename) {
  return `${import.meta.env.BASE_URL}assets/images/thumbs/${encodeURIComponent(filename)}`;
}

/**
 * Clean inline editorial SVG fallback if any image fails to load.
 */
export function makeFallbackSvg(label) {
  const safeLabel = String(label || 'Asset Preview').replace(/[<>&"]/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
    <rect width="640" height="400" fill="#1C2836"/>
    <rect x="24" y="24" width="592" height="352" rx="12" fill="none" stroke="#D9822B" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="8 6"/>
    <circle cx="320" cy="175" r="34" fill="#2A3C4E"/>
    <path d="M306 184l10-12 9 10 8-9 11 11z" fill="#D9822B"/>
    <text x="320" y="242" text-anchor="middle" fill="#F2ECE0" font-family="Inter, sans-serif" font-size="18" font-weight="500">${safeLabel}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/**
 * Safe React onError handler for both HTML <img> and SVG <image> elements.
 */
export function handleImageError(event, label) {
  const target = event.currentTarget;
  if (!target || target.dataset.fallbackApplied) return;
  target.dataset.fallbackApplied = '1';
  const fallback = makeFallbackSvg(label || target.getAttribute('alt') || 'Asset Preview');
  if (target.tagName.toLowerCase() === 'image') {
    target.setAttribute('href', fallback);
  } else {
    target.src = fallback;
  }
}

/* --------------------------------------------------------------------------
   SUBTITLE NARRATION CUES (Scrub-synced across Acts 2–6)
   -------------------------------------------------------------------------- */
export const SUBTITLES = [
  // Act 2 (10% – 24%): Wireframe-to-Color Maker's Desk
  { start: 0.105, end: 0.174, text: 'My name is Rajwa Nuwayyar Saif Lawahidz.' },
  { start: 0.178, end: 0.242, text: 'I build software, fix hardware, design interfaces, and tinker with robotics.' },

  // Act 3 (24% – 38%): Seamless Camera Zoom-Out — Dual-World Studio
  { start: 0.252, end: 0.312, text: 'From computer repair benches at BOSSE COM...' },
  { start: 0.316, end: 0.376, text: '...to digital product workflows at Karamel.id, and Information Systems at Universitas Duta Bangsa.' },

  // Act 4 (38% – 54%): Framed Horizon Match-Cut → Bookshelf Pan
  { start: 0.392, end: 0.464, text: 'Every chapter of my journey expanded how I see technology.' },
  { start: 0.470, end: 0.542, text: 'Always learning across software, networking, design, and robotics.' },

  // Act 5 (54% – 70%): Cozy Lounge + Day-to-Night Lighting Shift
  { start: 0.556, end: 0.624, text: 'Certified in Computer & Network Engineering (BNSP), trusted by schools and brands.' },
  { start: 0.630, end: 0.696, text: 'Where late-night ideas turn into real working systems.' },

  // Act 6 (70% – 88%): Laptop Screen Showcase → Terminal Plot Twist
  { start: 0.715, end: 0.794, text: 'Turning real-world needs into working systems.' },
  { start: 0.798, end: 0.866, text: "And most importantly... let's build something together." },
];

/* --------------------------------------------------------------------------
   HERO BOOKSHELF DISCIPLINE TOOLTIPS (Act 4)
   -------------------------------------------------------------------------- */
export const BOOK_TOOLTIPS = {
  software: {
    title: 'Software Dev · Mobile & Web',
    desc: 'Full-stack web apps, Flutter mobile interfaces, clean APIs, and automated business workflows.',
  },
  network: {
    title: 'Network & PC Engineering',
    desc: 'BNSP KKNI Level II certified — routing, switching, Mikrotik, Wi-Fi/CCTV, and board-level diagnostics.',
  },
  uiux: {
    title: 'UI / UX Design',
    desc: 'Editorial interfaces, structured design systems, interactive prototyping, and frictionless user journeys.',
  },
  robotics: {
    title: 'Robotics & Embedded Systems',
    desc: 'ESP32 & Arduino tinkering, ultrasonic navigation rovers, sensors, and connected IoT hardware.',
  },
};

/* --------------------------------------------------------------------------
   CURATED LIGHTBOX MODAL CONTENT (Opened ONLY on intentional prop clicks)
   -------------------------------------------------------------------------- */
export const MODAL_DATA = {
  bosse: {
    eyebrow: 'Hardware & Network Field Experience · 6 Months PKL',
    title: 'BOSSE COM — Technical Repair Bench',
    desc: 'Completed a 6-month Vocational Field Work Practice (PKL) during SMK Negeri 1 Sawit (Computer & Network Engineering), diagnosing and repairing PCs, laptops, Wi-Fi infrastructure, and CCTV installations directly for customers.',
    tags: ['PC & Laptop Repair', 'Wi-Fi Networking', 'CCTV Systems', 'SMK Negeri 1 Sawit'],
    images: [{ label: 'Field Photo', src: assetUrl('PKL BOSSE.jpg'), alt: 'Rajwa at BOSSE COM during 6 months PKL' }],
    links: [{ label: 'Open Location on Google Maps ↗', href: 'https://share.google/Mku7CgUhsFWaioB4v' }],
  },
  karamel: {
    eyebrow: 'Digital Product & Creative Studio · 3 Months Internship',
    title: 'Karamel.id — Studio Internship',
    desc: 'Collaborated for 3 months in a fast-moving digital product and creative workflow environment while pursuing Information Systems at Universitas Duta Bangsa — bridging structured design thinking with clean web implementation.',
    tags: ['Digital Product Workflows', 'UI/UX Collaboration', 'Web Engineering', 'Universitas Duta Bangsa'],
    images: [{ label: 'Studio Photo', src: assetUrl('Magang Karamel.id.jpeg'), alt: 'Rajwa and team during Karamel.id internship' }],
    links: [{ label: 'Open Location on Google Maps ↗', href: 'https://share.google/x0EipU7VLXth0W8d1' }],
  },
  education: {
    eyebrow: 'Academic Foundations · 2011 – Present',
    title: 'Education Journey',
    desc: 'From early curiosity in Kartasura and Boyolali to formal Computer & Network Engineering and Information Systems.',
    timeline: [
      { year: '2011 – 2017', school: 'SD Negeri 02 Sraten', note: 'Elementary Foundation' },
      { year: '2017 – 2020', school: 'SMP Negeri 3 Kartasura', note: 'Junior High School' },
      { year: '2020 – 2023', school: 'SMK Negeri 1 Sawit', note: 'Computer & Network Engineering (TKJ) · BNSP KKNI II' },
      { year: '2023 – Present', school: 'Universitas Duta Bangsa', note: 'Bachelor of Information Systems' },
    ],
  },
  certificate: {
    eyebrow: 'National Professional Certification · Dec 2022',
    title: 'BNSP KKNI Level II — Computer & Network Engineering',
    desc: 'Officially certified competent by Badan Nasional Sertifikasi Profesi (BNSP) via LSP SMK Negeri 1 Sawit across 13 core network engineering competency units, spanning network topology, addressing, switching, routing, wireless, and security monitoring.',
    tags: ['BNSP Certified', 'KKNI Level II', '13 Competency Units', 'LSP SMKN 1 Sawit'],
    images: [
      { label: 'Front Certificate', src: assetUrl('Depan Sertifikat.jpg'), alt: 'Front side of BNSP KKNI Level II Certificate for Rajwa Nuwayyar Saif Lawahidz' },
      { label: 'Back · 13 Competency Units', src: assetUrl('Belakang Sertifikat.jpg'), alt: 'Back side listing 13 BNSP Competency Units' },
    ],
  },
  'project-man2': {
    eyebrow: 'Institutional Web System · Client: MAN 2 Surakarta',
    title: 'School Correspondence Management System',
    desc: 'A streamlined institutional correspondence and disposition portal built for MAN 2 Surakarta to track incoming letters, outgoing letters, official travel assignments (SPPD), and approval workflows without visual clutter.',
    tags: ['Full-Stack Web', 'Document Tracking', 'Role-Based Portal', 'Institutional UI'],
    images: [
      { label: 'Monitoring Dashboard', src: assetUrl('MAN 2 DashBoard.PNG'), alt: 'MAN 2 Surakarta Correspondence Monitoring Dashboard' },
      { label: 'Institutional Login', src: assetUrl('MAN 2 Login.PNG'), alt: 'MAN 2 Surakarta Institutional Portal Login Screen' },
    ],
  },
  'project-ahmad': {
    eyebrow: 'Service Automation Platform · Client: Ahmad Computer',
    title: 'Automated WhatsApp Repair & Customer Service System',
    desc: 'End-to-end workshop operations and repair monitoring web application for Ahmad Computer, featuring real-time service ticket status tracking and automated WhatsApp customer notifications when devices are ready for pickup.',
    tags: ['WhatsApp Automation', 'Service Tracking', 'Inventory & Reports', 'Web Dashboard'],
    images: [
      { label: 'Service Monitoring UI', src: assetUrl('Web Ahmad Listrik.PNG'), alt: 'Ahmad Computer Repair Monitoring Dashboard with WhatsApp automation' },
    ],
  },
  'project-yokbangun': {
    eyebrow: 'Brand & Web Profile · Client: YOKBANGUN.ID',
    title: 'YOKBANGUN.ID — Construction & Architecture Profile',
    desc: 'A modern, architectural company profile and digital brand showcase designed for YOKBANGUN.ID, pairing refined gold-on-charcoal visual identity with clear construction service presentation and client inquiry flows.',
    tags: ['Company Profile', 'UI/UX Direction', 'Responsive Web', 'Architectural Branding'],
    images: [
      { label: 'Brand Mark', src: assetUrl('LOGO YOK BAGUN.ID.png'), alt: 'YOKBANGUN.ID Architectural Gold Logo' },
    ],
  },
};

/* --------------------------------------------------------------------------
   FINALE CONTACT LINKS (Act 7)
   -------------------------------------------------------------------------- */
export const CONTACT_LINKS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '+62 857-2995-9997',
    href: 'https://api.whatsapp.com/send/?phone=6285729959997&text&type=phone_number&app_absent=0',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    handle: EMAIL_ADDRESS,
    href: `mailto:${EMAIL_ADDRESS}`,
    external: false,
    hasCopyButton: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: '@RajwaNuwayyar',
    href: GITHUB_URL,
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Rajwa Nuwayyar S. L.',
    href: 'https://www.linkedin.com/in/rajwa-nuwayyar-saif-lawahidz-3840b442b/',
    external: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@rajwa_nxl',
    href: 'https://www.instagram.com/rajwa_nxl/',
    external: true,
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@rajwa_nxl',
    href: 'https://www.tiktok.com/@rajwa_nxl?_r=1&_t=ZS-990VGof8GLX',
    external: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'Rajwa Nuwayyar',
    href: 'https://www.facebook.com/share/1C8vztQ2y2/',
    external: true,
  },
];
