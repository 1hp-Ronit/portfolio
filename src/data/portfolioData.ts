export type ProjectCategory = 'all' | 'ai-ml' | 'systems-mobile' | 'full-stack';

export interface ProjectItem {
  id: 'saksham' | 'pulsenet' | 'veritas' | 'hunger-games' | 'pothole' | 'lafz';
  title: string;
  year: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  awardBadge?: string;
  featured: boolean;
  stack: string[];
  logo: string;
  oneLiner: string;
  problem: string;
  summary: string;
  architecture: string[];
  metrics: Array<{ label: string; value: string }>;
  repoUrl: string;
  liveUrl?: string;
  videoUrl?: string;
  youtubeEmbed?: string;
  screenshots?: Array<{
    src: string;
    alt: string;
    orientation: 'landscape' | 'portrait';
  }>;
}

export interface AchievementItem {
  id: string;
  rank: string;
  title: string;
  org: string;
  date: string;
  highlight?: boolean;
  summary: string;
  badgeDetail?: string;
  certificateImage: string;
  videoUrl?: string;
  videoLabel?: string;
  youtubeEmbed?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: Array<{ name: string; src: string }>;
}

export const PROFILE = {
  name: 'Ronit Kumar',
  shortName: 'Ronit',
  tagline: 'Systems that hold up when the network doesn’t — and words that hold a room.',
  roleSummary:
    'Computer Engineering undergrad at AIT Pune. I engineer offline-first mobile networks, explainable AI backends, and containerized services — and write spoken-word poetry on the side.',
  location: 'Pune, India',
  coordinates: '18.6069° N · 73.8742° E',
  availability: 'Open to Software & AI Internships',
  email: 'kumarronitnov26@gmail.com',
  github: 'https://github.com/1hp-Ronit',
  githubHandle: '1hp-Ronit',
  linkedin: 'https://linkedin.com/in/ronitkumar26nov',
  linkedinHandle: 'in/ronitkumar26nov',
  twitter: 'https://x.com/_ronit_26',
  twitterHandle: '@_ronit_26',
  resumeUrl: '/resume.pdf',
  felicitationVideo: 'https://www.youtube.com/live/gWZwUw4o8C8?si=SmrishfpM6sJR45a&t=4478',
  felicitationEmbed: 'https://www.youtube.com/embed/gWZwUw4o8C8?start=4478',
  education: {
    institution: 'Army Institute of Technology (AIT), Pune',
    degree: 'B.E. in Computer Engineering',
    period: '2025 – 2029',
    semesters: [
      { label: 'Sem 1', sgpa: 9.47 },
      { label: 'Sem 2', sgpa: 9.09 },
      { label: 'Sem 3', sgpa: 9.24 },
    ],
    average: '9.27',
  },
};

export const HERO_HIGHLIGHTS = [
  {
    value: '1st / 60,000+',
    label: 'TVS Credit E.P.I.C 8.0 · National IT Winner',
  },
  {
    value: 'Top 13',
    label: 'MUJ HackX 4.0 · International Hackathon',
  },
  {
    value: '9.27 SGPA',
    label: 'AIT Pune · B.E. Computer Engineering',
  },
  {
    value: 'BW Featured',
    label: 'Businessworld National Winner Coverage',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'saksham',
    title: 'Saksham Engine',
    year: '2026',
    category: 'ai-ml',
    categoryLabel: 'Explainable AI · FinTech',
    awardBadge: '1st Place · TVS Credit E.P.I.C 8.0',
    featured: true,
    stack: ['Python', 'LightGBM', 'SHAP', 'Gemini', 'WhatsApp Cloud API', 'React'],
    logo: '/logos/python.svg',
    oneLiner:
      'Explainable 300–900 alternative credit scoring with revocable WhatsApp consent and multilingual improvement plans.',
    problem:
      'Millions of thin-file applicants return NO_HIT from traditional credit bureaus despite steady UPI, telecom, and GST cashflows.',
    summary:
      'Sits beside traditional bureau checks when an applicant returns NO_HIT. Collects revocable WhatsApp consent, reads UPI/telecom/GST adapters in parallel, and outputs a SHAP-explained score plus actionable improvement plans in Hindi, Marathi, and English.',
    architecture: [
      'Real Meta WhatsApp Cloud API webhook and Gemini improvement-plan generator with deterministic offline fallbacks.',
      'Parallel data adapters behind clean interfaces so live AA/bureau feeds swap in cleanly; trained on synthetic data.',
      'Verified with 110 automated backend & end-to-end tests (`make test`). Awarded 1st Place IT Track among 60,000+ students.',
    ],
    metrics: [
      { label: 'Score Range', value: '300–900' },
      { label: 'Test Suite', value: '110 tests' },
      { label: 'Languages', value: 'HI · MR · EN' },
    ],
    repoUrl: 'https://github.com/1hp-Ronit/SakshamEngine',
    videoUrl: 'https://www.youtube.com/live/gWZwUw4o8C8?si=SmrishfpM6sJR45a&t=4478',
    youtubeEmbed: 'https://www.youtube.com/embed/gWZwUw4o8C8?start=4478',
  },
  {
    id: 'pulsenet',
    title: 'PulseNet',
    year: '2026',
    category: 'systems-mobile',
    categoryLabel: 'Distributed Mesh · Android',
    awardBadge: 'Top 13 Finalist · MUJ HackX 4.0',
    featured: true,
    stack: ['Kotlin', 'Jetpack Compose', 'Room DB', 'BLE / Wi-Fi Direct', 'Express', 'MongoDB'],
    logo: '/logos/kotlin.svg',
    oneLiner:
      'Offline disaster-survival mesh network with duty-cycled gossip sync, Ed25519 signatures, and live rescue command map.',
    problem:
      'During floods, quakes, or outages, cell towers fail first — while continuous radio scanning drains stranded devices under Android Doze.',
    summary:
      'Built for scenarios where cell towers and internet fail completely. Avoids Android Doze drain via duty-cycled radio discovery and a 5-tap SOS trigger, syncing offline packets device-to-device via gossip before bridging to a rescue command heatmap.',
    architecture: [
      'GossipEngine over Google Nearby Connections (P2P_CLUSTER) using stateless HASH_LIST anti-entropy sync and Ed25519 message signing.',
      'BridgeFlushWorker translates queued SOS payloads via Sarvam AI and streams them to Express, MongoDB, and a live Leaflet heatmap.',
      'Built in 36 hours as Team Kairox — Top 13 Finalist at MUJ HackX 4.0 international hackathon.',
    ],
    metrics: [
      { label: 'Topology', value: 'P2P Cluster' },
      { label: 'SOS Trigger', value: '5-tap local' },
      { label: 'Auth', value: 'Ed25519' },
    ],
    repoUrl: 'https://github.com/1hp-Ronit/HackXMUJ',
    videoUrl: 'https://www.youtube.com/watch?v=SWFylELmyP4',
    youtubeEmbed: 'https://www.youtube.com/embed/SWFylELmyP4',
  },
  {
    id: 'veritas',
    title: 'Veritas',
    year: '2026',
    category: 'ai-ml',
    categoryLabel: 'Multimodal RAG · Graph DB',
    featured: false,
    stack: ['Python', 'FastAPI', 'React 19', 'Gemini 2.5 Flash', 'Neo4j', 'ChromaDB'],
    logo: '/logos/neo4j.svg',
    oneLiner:
      'Multimodal RAG case intelligence pairing CLIP/MiniLM retrieval with a Neo4j evidence graph and blind-spot detection.',
    problem:
      'Investigators manually sift across fragmented text reports and photographic evidence, missing subtle links to historical cases.',
    summary:
      'Cross-references new investigations against resolved historical cases using Sentence Transformers for narratives and OpenAI CLIP for evidence photos, surfacing ranked leads alongside explicit investigative blind spots.',
    architecture: [
      'Dual-modal vector search in ChromaDB paired with a Neo4j + React Flow (@xyflow/react) interactive case relationship graph.',
      'Gemini 2.5 Flash synthesizes ranked leads and explicitly flags unverified blind spots; secured with Supabase Auth.',
    ],
    metrics: [
      { label: 'Retrieval', value: 'Text + CLIP' },
      { label: 'Graph', value: 'Neo4j + Flow' },
      { label: 'Model', value: 'Gemini 2.5' },
    ],
    repoUrl: 'https://github.com/1hp-Ronit/Veritas',
    videoUrl: 'https://youtu.be/9rd503tHr6Q?si=D6avMMJRrL1PUc3U',
    youtubeEmbed: 'https://www.youtube.com/embed/9rd503tHr6Q',
  },
  {
    id: 'hunger-games',
    title: 'AI Hunger Games',
    year: '2026',
    category: 'ai-ml',
    categoryLabel: 'Multi-Agent · Simulation',
    featured: false,
    stack: ['Python', 'FastAPI', 'Ollama', 'Flutter Web', 'WebSocket', 'SQLite'],
    logo: '/logos/ollama.svg',
    oneLiner:
      'Open-source multi-agent LLM elimination benchmark across 8 reasoning archetypes streamed live over WebSockets.',
    problem:
      'Static benchmarks measure isolated answers — not how distinct LLM personas negotiate, form alliances, or betray each other.',
    summary:
      'Eight local LLM personality archetypes answer prompts, hold unobservable private side-conversations, and vote each other out across seven rounds to study emergent alliance behavior and voting rationales.',
    architecture: [
      'Parallel Ollama inference streamed live over FastAPI WebSockets to a Flutter Web arena and round-by-round data explorer.',
      'Logs complete transcripts, private DM events, and eliminated-jury tie-breakers in SQLite for downstream Pandas analysis.',
    ],
    metrics: [
      { label: 'Agents', value: '8 archetypes' },
      { label: 'Rounds', value: '7 per match' },
      { label: 'Transport', value: 'WebSockets' },
    ],
    repoUrl: 'https://github.com/1hp-Ronit/llm-hunger-games',
    screenshots: [
      {
        src: '/images/hungergames-1.jpg',
        alt: 'AI Hunger Games live arena and elimination battle log',
        orientation: 'landscape',
      },
      {
        src: '/images/hungergames-2.jpg',
        alt: 'AI Hunger Games data explorer with round votes and reasoning',
        orientation: 'landscape',
      },
    ],
  },
  {
    id: 'pothole',
    title: 'Pothole Severity Detector',
    year: '2026',
    category: 'full-stack',
    categoryLabel: 'Computer Vision · Docker',
    featured: false,
    stack: ['YOLOv8', 'PyTorch', 'FastAPI', 'Docker', 'Python'],
    logo: '/logos/docker.svg',
    oneLiner:
      'Dockerized YOLOv8n FastAPI /detect service estimating road damage severity from relative bounding-box area.',
    problem:
      'Raw pothole detections alone do not help civic teams triage which road hazards need urgent repair first.',
    summary:
      'Fine-tuned YOLOv8n on 1.2k+ road images and wrapped inference in a containerized FastAPI endpoint that classifies each detected pothole as minor, moderate, or severe based on relative bounding-box coverage.',
    architecture: [
      'Trained for 50 epochs on Colab T4 GPU (mAP50: 0.60, Precision: 0.62, Recall: 0.59).',
      'Packaged with Docker and deployed live on Render with an interactive image upload UI and Swagger /detect docs.',
    ],
    metrics: [
      { label: 'mAP50', value: '0.60' },
      { label: 'Precision / Recall', value: '0.62 / 0.59' },
      { label: 'Dataset', value: '1.2k+ imgs' },
    ],
    repoUrl: 'https://github.com/1hp-Ronit/pothole-severity-detector',
    liveUrl: 'https://pothole-severity-detector.onrender.com/ui/',
  },
  {
    id: 'lafz',
    title: 'Lafz',
    year: '2026',
    category: 'systems-mobile',
    categoryLabel: 'Flutter · Clean Architecture',
    featured: false,
    stack: ['Flutter', 'Dart', 'Supabase', 'BLoC', 'GetIt'],
    logo: '/logos/flutter.svg',
    oneLiner:
      'End-to-end clean-architecture Flutter poetry blogging app backed by Supabase Auth, Postgres, and BLoC.',
    problem:
      'Writing-first mobile apps often tangle UI, auth, and storage together, making iteration and testing brittle.',
    summary:
      'Feature-first Flutter mobile app cleanly separating data, domain, and presentation layers with BLoC state management, GetIt dependency injection, and persistent Supabase authentication, storage, and tagged feeds.',
    architecture: [
      'Strict clean architecture boundaries across entities, repository contracts, use cases, and BLoC presentation state.',
      'Supports Supabase email auth, session persistence, post authoring, tag filters, and dark-mode Material styling.',
    ],
    metrics: [
      { label: 'Pattern', value: 'Clean Arch' },
      { label: 'State', value: 'BLoC + GetIt' },
      { label: 'Backend', value: 'Supabase' },
    ],
    repoUrl: 'https://github.com/1hp-Ronit/Lafz',
    screenshots: [
      {
        src: '/images/lafz-1.jpg',
        alt: 'Lafz Supabase sign-in screen',
        orientation: 'portrait',
      },
      {
        src: '/images/lafz-2.jpg',
        alt: 'Lafz poetry blog feed',
        orientation: 'portrait',
      },
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'tvs-epic',
    rank: '1st Place · National Winner',
    title: 'TVS Credit E.P.I.C 8.0 — IT Challenge',
    org: 'TVS Credit Services · Chennai',
    date: 'Oct 2026',
    highlight: true,
    badgeDetail: '₹1,00,000 Prize · PPI · BW Businessworld',
    summary:
      'National IT Track Winner among 60,000+ participating students with Saksham Engine. Awarded ₹1,00,000 prize, a Pre-Placement Interview (PPI), and featured in BW Businessworld coverage (Nov 2026).',
    certificateImage: '/images/tvs-epic-cert.jpg',
    videoUrl: 'https://www.youtube.com/live/gWZwUw4o8C8?si=SmrishfpM6sJR45a&t=4478',
    videoLabel: 'Watch Felicitation (1:14:38)',
    youtubeEmbed: 'https://www.youtube.com/embed/gWZwUw4o8C8?start=4478',
  },
  {
    id: 'muj-hackx',
    rank: 'Top 13 Finalist',
    title: 'MUJ HackX 4.0 — International Hackathon',
    org: 'Manipal University Jaipur · Team Kairox',
    date: 'Sep 2026',
    badgeDetail: '36-Hour International Hackathon',
    summary:
      'Selected among the Top 13 Teams in MUJ’s flagship 36-hour international hackathon for building PulseNet, an offline disaster-survival mesh network and rescue dashboard.',
    certificateImage: '/images/muj-hackx-cert.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=SWFylELmyP4',
    videoLabel: 'Watch PulseNet Demo',
    youtubeEmbed: 'https://www.youtube.com/embed/SWFylELmyP4',
  },
  {
    id: 'catalyst',
    rank: '3rd Position',
    title: 'CATALYST Hackathon — Nature Club AIT',
    org: 'Nature Club & IIC · AIT Pune',
    date: 'Jan 2026',
    badgeDetail: 'Institution’s Innovation Council',
    summary:
      'Secured 3rd Position in CATALYST organized by Nature Club, Army Institute of Technology, Pune in association with the Institution’s Innovation Council.',
    certificateImage: '/images/catalyst-cert.jpg',
  },
];

export const MORE_REPOS = [
  {
    name: 'Web-Server',
    lang: 'Python',
    langColor: '#3776ab',
    desc: 'HTTP web server built from scratch over raw Python TCP sockets.',
    url: 'https://github.com/1hp-Ronit/Web-Server',
  },
  {
    name: 'WEAVE',
    lang: 'Python',
    langColor: '#3776ab',
    desc: 'Experimental workflow & agent orchestration tooling.',
    url: 'https://github.com/1hp-Ronit/WEAVE',
  },
  {
    name: 'Next-Gen-Search-Engine',
    lang: 'Python',
    langColor: '#3776ab',
    desc: 'Custom indexing, tokenization, and relevance ranking engine.',
    url: 'https://github.com/1hp-Ronit/Next-Gen-Search-Engine',
  },
  {
    name: 'FairForge',
    lang: 'Dart',
    langColor: '#00c4b3',
    desc: 'Flutter application focused on clean UI and equitable tooling.',
    url: 'https://github.com/1hp-Ronit/FairForge',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-ml',
    title: 'AI / ML & Retrieval',
    description: 'Explainable tabular models, multimodal RAG, local LLM orchestration, and graph memory.',
    items: [
      { name: 'Python', src: '/logos/python.svg' },
      { name: 'PyTorch', src: '/logos/pytorch.svg' },
      { name: 'Gemini', src: '/logos/gemini.svg' },
      { name: 'Ollama', src: '/logos/ollama.svg' },
      { name: 'Neo4j', src: '/logos/neo4j.svg' },
      { name: 'FastAPI', src: '/logos/fastapi.svg' },
    ],
  },
  {
    id: 'mobile-ui',
    title: 'Mobile & Product UI',
    description: 'Offline-first Android networking, clean-architecture Flutter apps, and React 19 interfaces.',
    items: [
      { name: 'Flutter', src: '/logos/flutter.svg' },
      { name: 'Dart', src: '/logos/dart.svg' },
      { name: 'Kotlin', src: '/logos/kotlin.svg' },
      { name: 'React', src: '/logos/react.svg' },
      { name: 'Supabase', src: '/logos/supabase.svg' },
      { name: 'C++', src: '/logos/cpp.svg' },
    ],
  },
  {
    id: 'devops',
    title: 'Infra & DevOps',
    description: 'Containerized inference APIs, Linux environments, reverse proxies, and automated CI workflows.',
    items: [
      { name: 'Docker', src: '/logos/docker.svg' },
      { name: 'Linux', src: '/logos/linux.svg' },
      { name: 'Git', src: '/logos/git.svg' },
      { name: 'Actions', src: '/logos/githubactions.svg' },
      { name: 'Nginx', src: '/logos/nginx.svg' },
      { name: 'GitHub', src: '/logos/github.svg' },
    ],
  },
];

export const EXTRACURRICULAR = [
  {
    id: 'reverse',
    role: 'Organizer & Performer',
    title: 'ReVerse 9.0 — Poetry Slam & Open Mic',
    org: 'Magazine Board · AIT Pune',
    detail:
      'Co-organized the 9th edition of AIT Pune’s annual flagship poetry slam (founded 2015) and performed original spoken word live on stage.',
    link: 'https://reverse9.tech',
    image: '/images/reverse-stage.jpg',
    imagePosition: 'object-[50%_62%]',
    caption: 'Performing spoken word at ReVerse, AIT Pune',
  },
  {
    id: 'kisson',
    role: '2nd Position',
    title: 'Kisson Ka Safar — Storytelling & Poetry',
    org: 'AIT Pune · Sep 2026',
    detail:
      'Secured 2nd position alongside Dhananjay in AIT Pune’s storytelling and spoken-word showcase.',
    image: '/images/qisson-stage.jpg',
    imagePosition: 'object-[50%_42%]',
    certImage: '/images/qisson-cert.jpg',
    caption: 'On stage at Kisson Ka Safar, AIT Pune (Sep 2026)',
  },
];
