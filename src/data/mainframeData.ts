import type {
  LabProject,
  OpenRole,
  OperatingPhase,
  SelectedWorkItem,
  ShopProduct,
  StudioCapability,
} from '../types';

export const HERO_VIDEO_URL = '/assets/aistudio/download_6b812f11.mp4';

export const STUDIO_EMAIL = 'hello@mainframe.co';

export const TYPEWRITER_MESSAGE =
  'Glad you stopped in. Good taste tends to find us. Now, what are we building?';

export const LAB_PROJECTS: LabProject[] = [
  {
    id: 'kinetic-scrub',
    title: 'Kinetic Frame Scrubbing',
    category: 'Interfaces',
    year: '2026',
    stage: 'Released',
    summary: 'Zero-latency pointer-to-timeline video interpolation for editorial web surfaces.',
    details:
      'Built to replace heavy WebGL sequences with compressed video timelines driven by queued seek callbacks. Works reliably across trackpads, mice, and touch drags with sub-frame smoothing.',
    outcome: 'Adopted across 6 client launches with 68% lower initial payload.',
  },
  {
    id: 'tactile-grid',
    title: 'Adaptive Typographic Grid',
    category: 'Systems',
    year: '2026',
    stage: 'Active R&D',
    summary: 'Optical measure engine balancing line length and rhythm across arbitrary viewport widths.',
    details:
      'Monitors viewport ratio and font metrics in real time to keep headline containment balanced and body prose within 62–72 characters without layout shifts.',
    outcome: 'Powers internal prototyping tools and client design systems.',
  },
  {
    id: 'haptic-click',
    title: 'Spatial Interface Audio',
    category: 'Audio',
    year: '2025',
    stage: 'Prototype',
    summary: 'Micro-synthesized Web Audio responses tuned to physical detent resistance.',
    details:
      'Replaces static MP3 UI clicks with lightweight oscillator envelopes modulated by pointer velocity and element mass. Fully muted by default until user intent.',
    outcome: 'Featured in our annual craft monograph and hardware collaborations.',
  },
  {
    id: 'calm-canvas',
    title: 'Persistent Spatial Canvas',
    category: 'Interfaces',
    year: '2025',
    stage: 'Released',
    summary: 'Lightweight infinite workspace built around hairline rules and direct manipulation.',
    details:
      'A distraction-free canvas for art direction reviews and component staging. Prioritizes crisp zoom behavior and keyboard-first navigation over chrome.',
    outcome: 'Used weekly by 40+ partner teams for asynchronous design critique.',
  },
  {
    id: 'token-compiler',
    title: 'Contrast-Locked Token Compiler',
    category: 'Systems',
    year: '2025',
    stage: 'Released',
    summary: 'Automated CSS custom property pipeline guaranteeing WCAG AA surface pairings.',
    details:
      'Validates foreground and background luminance pairs at build time across light and dark polarities, preventing split-brain contrast regressions before code ships.',
    outcome: 'Eliminated manual contrast QA passes on 3 enterprise redesigns.',
  },
  {
    id: 'ribbon-synth',
    title: 'Ambient Score Generator',
    category: 'Audio',
    year: '2024',
    stage: 'Archive',
    summary: 'Scroll-reactive harmonic beds scored for exhibition microsites.',
    details:
      'Maps vertical reading cadence and dwell duration to subtle filter sweeps and tape saturation models for museum and architecture launches.',
    outcome: 'Deployed for the Zurich Architectural Triennial digital guide.',
  },
];

export const STUDIO_CAPABILITIES: StudioCapability[] = [
  {
    index: '01.',
    title: 'Product & Interface Design',
    description:
      'Clear information architecture, interaction choreography, and restrained visual systems built for software people use every day.',
  },
  {
    index: '02.',
    title: 'Engineering & Creative Tech',
    description:
      'Production React, TypeScript, and motion engineering. We deliver working code that matches the precision of the layout.',
  },
  {
    index: '03.',
    title: 'Brand & Editorial Systems',
    description:
      'Typographic identity, launch websites, art direction, and cohesive design languages that translate from print to live products.',
  },
  {
    index: '04.',
    title: 'Research & Rapid Prototyping',
    description:
      'Focused two-week explorations that test interaction hypotheses with real users before committing to full engineering cycles.',
  },
];

export const OPERATING_PHASES: OperatingPhase[] = [
  {
    index: '01.',
    title: 'Frame the real problem',
    duration: 'Week 1',
    description:
      'We start with short, direct working sessions—no 90-slide decks. Together we isolate the core product tension, audience constraints, and the single metric that matters.',
  },
  {
    index: '02.',
    title: 'Prototype in the browser',
    duration: 'Weeks 2–3',
    description:
      'Ideas move directly into clickable code and live motion studies. Decisions happen on real devices rather than static screenshots.',
  },
  {
    index: '03.',
    title: 'Design and engineer together',
    duration: 'Weeks 4–7',
    description:
      'Designers and engineers work in the same repository. Typography, responsive breakpoints, accessibility, and edge states ship in lockstep.',
  },
  {
    index: '04.',
    title: 'Ship, measure, refine',
    duration: 'Week 8+',
    description:
      'We launch cleanly, observe real user behavior, trim friction, and hand over readable systems your team can own comfortably.',
  },
];

export const SELECTED_WORK: SelectedWorkItem[] = [
  {
    client: 'Kestrel Audio',
    year: '2026',
    discipline: 'Launch Site · Industrial Product Configurator',
    summary:
      'Interactive studio monitor launch experience driven by frame-accurate pointer scrubbing and minimal spec tables.',
    metric: '+162% direct hardware inquiries in 90 days',
  },
  {
    client: 'Northline Transit',
    year: '2025',
    discipline: 'Product Design · Wayfinding System',
    summary:
      'Redesigned commuter dispatch interface prioritizing tabular clarity, high-contrast legibility, and zero visual noise.',
    metric: '38% faster incident triage across 14 hubs',
  },
  {
    client: 'Atelier Verve',
    year: '2025',
    discipline: 'Editorial Commerce · Identity',
    summary:
      'Quiet monograph storefront built for small-batch furniture editions with tactile imagery and instant inquiry flows.',
    metric: '2.4x increase in average order value',
  },
];

export const OPEN_ROLES: OpenRole[] = [
  {
    id: 'senior-design-engineer',
    title: 'Senior Design Engineer',
    department: 'Engineering',
    location: 'New York or Remote (ET)',
    format: 'Full-time',
    compensation: '$175k – $210k',
    summary:
      'Bridge visual craft and front-end architecture across launch sites, design systems, and bespoke interactive products.',
    responsibilities: [
      'Own interaction fidelity from early prototype through production React and TypeScript.',
      'Partner directly with founders and design directors with minimal meeting overhead.',
      'Build reusable motion primitives and accessible, zero-jank UI components.',
    ],
  },
  {
    id: 'staff-product-designer',
    title: 'Staff Product Designer',
    department: 'Design',
    location: 'London or Remote (GMT)',
    format: 'Full-time',
    compensation: '£115k – £145k',
    summary:
      'Lead end-to-end visual and systems direction for ambitious software products and digital flagships.',
    responsibilities: [
      'Shape clear product narratives, typographic hierarchy, and scalable design tokens.',
      'Critique and elevate work across studio pods through hands-on prototyping.',
      'Present concise, opinionated design rationale to executive partners.',
    ],
  },
  {
    id: 'creative-technologist',
    title: 'Creative Technologist (Motion & Video)',
    department: 'Engineering',
    location: 'New York',
    format: 'Full-time / Contract',
    compensation: '$155k – $190k',
    summary:
      'Prototype expressive browser interactions spanning scrubbed video, shaders, and responsive typography.',
    responsibilities: [
      'Collaborate inside Mainframe Labs to turn raw technical experiments into client-ready patterns.',
      'Optimize media pipelines for fast load times and smooth frame pacing on mobile hardware.',
      'Document repeatable techniques for the broader engineering team.',
    ],
  },
  {
    id: 'studio-producer',
    title: 'Executive Producer',
    department: 'Operations',
    location: 'New York or London',
    format: 'Full-time',
    compensation: '$140k – $165k',
    summary:
      'Protect deep focus for designers and engineers while keeping client engagements calm, transparent, and on schedule.',
    responsibilities: [
      'Scope multi-disciplinary sprints with realistic milestones and clear deliverables.',
      'Run crisp weekly checkpoints and maintain direct partner communication.',
      'Coordinate recruiting pipelines and studio object production runs.',
    ],
  },
];

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'monograph-01',
    title: 'Mainframe Monograph No. 01',
    edition: 'First printing · 400 copies',
    category: 'Print',
    price: 58,
    description:
      '216-page Swiss-bound softcover documenting three years of interface studies, grids, and studio notes.',
    details: 'Uncoated 120gsm Munken Polar stock · Offset black & silver spot ink · 210 × 280 mm.',
    inStock: true,
  },
  {
    id: 'heavyweight-tee',
    title: 'Studio Wordmark Tee — Bone',
    edition: 'Seasonal batch',
    category: 'Apparel',
    price: 64,
    description:
      'Boxy heavyweight organic cotton tee with subtle chest embroidery and tonal back hem label.',
    details: '280gsm combed ring-spun cotton · Pre-shrunk · Relaxed unisex cut.',
    inStock: true,
  },
  {
    id: 'desk-mat',
    title: 'Gridline Desk Surface',
    edition: 'Limited run · 150 units',
    category: 'Object',
    price: 46,
    description:
      'Matte wool-felt and natural cork desk pad printed with minimal optical alignment marks.',
    details: '900 × 380 mm · 3.5 mm profile · Stitched monochrome edge.',
    inStock: true,
  },
  {
    id: 'display-type-license',
    title: 'MF Sans Specimen + Trial Pack',
    edition: 'Digital release',
    category: 'Digital',
    price: 35,
    description:
      'PDF specimen booklet and full desktop/web trial font suite for personal and evaluation projects.',
    details: '4 weights (Regular, Medium, SemiBold, Bold) · OTF & WOFF2 · Tabular numerals.',
    inStock: true,
  },
];
