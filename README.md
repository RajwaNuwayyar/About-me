# Rajwa Nuwayyar Saif Lawahidz — Interactive Portfolio Film

An illustrated, scroll-driven storytelling personal portfolio website built as an interactive 7-act animated short film controlled by scrolling. Designed around **Software Development**, **Network & Computer Hardware Engineering**, **UI/UX Design**, and **Robotics**.

## Highlights

- **Visual-First, Zero Clutter:** No top navbars, side chapter dots, HUD counters, or walls of text — the viewport stays fully immersive across a pinned `100vw × 100svh` stage over a `1020svh` scroll runway.
- **Cinematic Subtitle Narration:** Story beats unfold through short, scrub-synced one-line subtitles in a minimal dark translucent pill at the bottom-center of the screen.
- **Seamless Virtual Camera Continuity:** A mathematical focal-point camera rig drives GPU-composited `transform`, `opacity`, and SVG `stroke-dashoffset` choreography at 60fps with zero React re-renders during scroll.
- **Curated Interactive World Props:** Real photos, certifications, and project previews are integrated directly into the illustrated world (studio Polaroids, framed certificate, client shelf marks, laptop OS windows). Full details open in a clean lightbox modal only when intentionally clicked.
- **Accessible & Responsive:** Adapts camera scales seamlessly between desktop and mobile viewports and respects `prefers-reduced-motion`.

## 7-Act Storyboard

| Act | Scroll Range | Scene & Camera Transition |
| :--- | :--- | :--- |
| **Act 1** | `0% – 10%` | Minimalist sky-teal intro (*"a website to scroll down slowly"*) with gentle scroll-mouse cue dissolving upward. |
| **Act 2** | `10% – 24%` | Wireframe-to-color isometric maker's desk with cursive SVG **`hello`** drawn across the monitor screen. |
| **Act 3** | `24% – 38%` | Smooth camera zoom-out revealing the Dual-World Studio (Hardware/Network & Digital/Product wings) with clickable **BOSSE COM** and **Karamel.id** Polaroids. |
| **Act 4** | `38% – 54%` | Sky sweep to a golden-hour Solo-inspired horizon with parallax clouds & drifting balloon, match-cut pull-back onto a wooden shelf (with clickable education postcard & rover), and continuous vertical pan down to the craft bookshelf (4 interactive hero book spines). |
| **Act 5** | `54% – 70%` | Continuous pan down the same wall into a mid-century lounge featuring the **BNSP KKNI Level II** certificate (Front/Back lightbox), subtle client marks (**MAN 2 Surakarta**, **YOKBANGUN.ID**, **Karamel.id**), and a smooth day-to-night lighting shift. |
| **Act 6** | `70% – 88%` | Camera zooms straight into the open laptop screen showing 3 cascading OS project windows (**MAN 2 Surakarta**, **Ahmad Computer**, **YOKBANGUN.ID**) followed by a scrub-typed terminal plot twist (`rm -rf ./contact-page`). |
| **Act 7** | `88% – 100%` | Micro glitch cut to a matte-black error screen punchline and clean contact finale with 7 direct links, one-click email copy toast, and scroll-to-top button. |

## Tech Stack

- **React 19** & **Vite 6** (`base: './'` for static hosting flexibility)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **GSAP 3 + ScrollTrigger** & **`@gsap/react`** (`useGSAP()` with clean resize rebuilds and StrictMode teardown)
- **Lenis Smooth Scroll** synced tightly with `gsap.ticker`

## Project Structure

```text
├── index.html                  # Vite entry HTML, Google Fonts & inline favicon
├── vite.config.js              # Vite + React + Tailwind v4 configuration
├── package.json
├── public/
│   └── assets/
│       └── images/             # Verified portfolio photos, logos, certificate & previews
└── src/
    ├── main.jsx                # React root entry (StrictMode)
    ├── App.jsx                 # Master useGSAP() 7-act timeline & camera rig controller
    ├── data/
    │   └── portfolio.js        # Centralized subtitles, book tooltips, modals, contacts & SVG fallbacks
    ├── hooks/
    │   ├── useLenisScroll.js   # Lenis ↔ GSAP ticker sync, modal pause & cleanup
    │   └── useViewportResize.js# Debounced viewport size & prefers-reduced-motion listener
    ├── styles/
    │   └── index.css           # Tailwind v4 + editorial palette, keyframes & responsive rules
    └── components/
        ├── IntroScene.jsx      # Act 1
        ├── StudioScene.jsx     # Acts 2 & 3 (Desk & Dual-World Studio SVG)
        ├── WallScene.jsx       # Acts 4–6 zoom-in (Continuous vertical wall SVG)
        ├── LaptopScene.jsx     # Act 6 (Laptop OS windows & terminal)
        ├── FinaleScene.jsx     # Act 7 (Glitch cut & matte-black contact finale)
        ├── SubtitleBar.jsx     # Ref-driven bottom-center narration pill
        ├── BookTooltip.jsx     # Floating tooltip for the 4 hero bookshelf spines
        ├── LightboxModal.jsx   # Clean modal with image tabs, timeline & external links
        └── Toast.jsx           # Copy-email confirmation toast
```

## Getting Started

Make sure you have **Node.js** (v18+ recommended) installed.

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build production bundle into dist/
npm run build

# Preview the production build locally
npm run preview
```

## Author & Contact

**Rajwa Nuwayyar Saif Lawahidz**

- **GitHub:** [@RajwaNuwayyar](https://github.com/RajwaNuwayyar)
- **Email:** [rajwa1904@gmail.com](mailto:rajwa1904@gmail.com)
- **LinkedIn:** [Rajwa Nuwayyar S. L.](https://www.linkedin.com/in/rajwa-nuwayyar-saif-lawahidz-3840b442b/)
- **WhatsApp:** [+62 857-2995-9997](https://api.whatsapp.com/send/?phone=6285729959997&text&type=phone_number&app_absent=0)
