export interface ProjectItem {
  id: 'saksham' | 'pulsenet' | 'veritas' | 'hunger-games' | 'pothole' | 'lafz';
  title: string;
  year: string;
  stack: string[];
  logo: string;
  summary: string;
  architecture: string[];
  repoUrl: string;
  liveUrl?: string;
  videoUrl?: string;
  youtubeEmbed?: string;
  screenshots?: Array<{
    src: string;
    alt: string;
    orientation: 'landscape' | 'portrait';
  }>;
  note?: string;
}

export interface AchievementItem {
  id: string;
  rank: string;
  title: string;
  org: string;
  date: string;
  summary: string;
  certificateImage: string;
  videoUrl?: string;
  videoLabel?: string;
}

export const PROFILE = {
  name: 'Ronit Kumar',
  shortName: 'RONIT',
  roleLine1: 'AI/ML, FLUTTER &',
  roleLine2: 'BACKEND ENGINEER.',
  introText:
    'Computer Engineering undergrad at AIT Pune. I build Flutter apps, Python/FastAPI AI backends, and am currently learning DevOps, Docker, and Linux infrastructure.',
  location: 'Pune, India',
  email: 'kumarronitnov26@gmail.com',
  github: 'https://github.com/1hp-Ronit',
  githubHandle: '1hp-Ronit',
  linkedin: 'https://linkedin.com/in/ronitkumar26nov',
  linkedinHandle: 'in/ronitkumar26nov',
  twitter: 'https://x.com/_ronit_26',
  twitterHandle: '@_ronit_26',
  felicitationVideo: 'https://www.youtube.com/live/gWZwUw4o8C8?si=SmrishfpM6sJR45a&t=4478',
  felicitationEmbed: 'https://www.youtube.com/embed/gWZwUw4o8C8?start=4478',
  education: {
    institution: 'Army Institute of Technology (AIT), Pune',
    degree: 'B.E. Computer Engineering',
    period: '2025 – 2029',
    sgpa: 'Sem 1: 9.47 · Sem 2: 9.09 · Sem 3: 9.24',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pulsenet',
    title: 'PulseNet',
    year: '2026',
    stack: ['Kotlin', 'Jetpack Compose', 'Room DB', 'BLE / Wi-Fi Direct', 'Express', 'MongoDB'],
    logo: '/logos/kotlin.svg',
    summary:
      'Asynchronous, sensor-triggered survival mesh network built for disaster scenarios when cellular and internet infrastructure fail. Avoids Android Doze battery drain with duty-cycled radio discovery and a 5-tap SOS trigger, syncing across devices via stateless anti-entropy gossip (HASH_LIST) and bridging to a live Leaflet rescue dashboard once any device regains connectivity.',
    architecture: [
      'GossipEngine layered over Google Nearby Connections (P2P_CLUSTER) with Ed25519 payload signing.',
      'BridgeFlushWorker translates collected offline SOS messages via Sarvam AI and streams to Express + MongoDB + WebSockets.',
      'Top 13 Finalist at MUJ HackX 4.0 (Team Kairox).',
    ],
    repoUrl: 'https://github.com/1hp-Ronit/HackXMUJ',
    videoUrl: 'https://www.youtube.com/watch?v=SWFylELmyP4',
    youtubeEmbed: 'https://www.youtube.com/embed/SWFylELmyP4',
  },
  {
    id: 'saksham',
    title: 'Saksham Engine',
    year: '2026',
    stack: ['Python', 'LightGBM', 'SHAP', 'Gemini', 'WhatsApp Cloud API', 'React'],
    logo: '/logos/python.svg',
    summary:
      'Alternative-credit safety net that runs when a traditional bureau check returns NO_HIT. Collects granular, revocable WhatsApp consent, queries bank/UPI, telecom, and GST/mandi adapters in parallel, produces a calibrated 300–900 LightGBM score with SHAP explanations, and sends plain-language improvement plans in Hindi, Marathi, and English.',
    architecture: [
      'Real Meta WhatsApp Cloud API consent webhook + Gemini improvement-plan generator with offline fallbacks.',
      'Prototype trained on synthetic data with 110 backend/e2e tests (`make test`); external bureau & AA feeds isolated behind adapter interfaces.',
      'Winning IT Track build at TVS Credit E.P.I.C 8.0.',
    ],
    repoUrl: 'https://github.com/1hp-Ronit/SakshamEngine',
    videoUrl: 'https://www.youtube.com/live/gWZwUw4o8C8?si=SmrishfpM6sJR45a&t=4478',
  },
  {
    id: 'pothole',
    title: 'Pothole Severity Detector',
    year: '2026',
    stack: ['YOLOv8', 'PyTorch', 'FastAPI', 'Docker', 'Python'],
    logo: '/logos/docker.svg',
    summary:
      'Automated road-damage detection service using a fine-tuned YOLOv8n model (1.2k+ road images) packaged in Docker and served via a FastAPI /detect endpoint that classifies each detection as minor, moderate, or severe by relative bounding-box area.',
    architecture: [
      'mAP50: 0.60 · Precision: 0.62 · Recall: 0.59 (50 epochs on Colab T4 GPU).',
      'Containerized with Dockerfile and deployed live on Render with an interactive upload UI and Swagger docs.',
    ],
    repoUrl: 'https://github.com/1hp-Ronit/pothole-severity-detector',
    liveUrl: 'https://pothole-severity-detector.onrender.com/ui/',
  },
  {
    id: 'veritas',
    title: 'Veritas',
    year: '2026',
    stack: ['Python', 'FastAPI', 'React 19', 'Gemini 2.5 Flash', 'Neo4j', 'ChromaDB', 'Supabase'],
    logo: '/logos/neo4j.svg',
    summary:
      'Multimodal RAG case intelligence platform that cross-references active investigations against resolved historical cases using Sentence Transformers (all-MiniLM-L6-v2) for text and OpenAI CLIP (clip-vit-base-patch32) for evidence photos.',
    architecture: [
      'Vector retrieval in ChromaDB paired with a Neo4j + React Flow (@xyflow/react) knowledge graph linking shared M.O. and tags.',
      'Gemini 2.5 Flash synthesizes ranked investigative leads and flags blind spots; secured with Supabase Auth and Docker Compose.',
    ],
    repoUrl: 'https://github.com/1hp-Ronit/Veritas',
    videoUrl: 'https://youtu.be/9rd503tHr6Q?si=D6avMMJRrL1PUc3U',
    youtubeEmbed: 'https://www.youtube.com/embed/9rd503tHr6Q',
  },
  {
    id: 'hunger-games',
    title: 'AI Hunger Games',
    year: '2026',
    stack: ['Python', 'FastAPI', 'Ollama', 'Flutter Web', 'WebSocket', 'SQLite'],
    logo: '/logos/ollama.svg',
    summary:
      'Multi-agent LLM elimination benchmark where 8 distinct reasoning archetypes (Analyst, Engineer, Poet, Philosopher, Devil’s Advocate, Contrarian, Optimist, Minimalist) answer prompts, hold private hidden side-conversations, and vote each other out across 7 rounds.',
    architecture: [
      'Parallel local LLM calls via Ollama streamed over WebSockets to a Flutter Web frontend.',
      'Persists full round transcripts, private conversation events, and jury tie-breaker votes in SQLite for Pandas analysis.',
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
    id: 'lafz',
    title: 'Lafz',
    year: '2026',
    stack: ['Flutter', 'Dart', 'Supabase', 'BLoC', 'GetIt'],
    logo: '/logos/flutter.svg',
    summary:
      'End-to-end Flutter poetry blogging app structured with feature-first clean architecture (data, domain, and presentation layers), BLoC state management, GetIt dependency injection, and Supabase auth + database + storage.',
    architecture: [
      'Strict separation of entities, use cases, repository contracts, and BLoC presentation state.',
      'Persistent Supabase session checks, image uploads, and dark-mode Material UI.',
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
    rank: '1ST PLACE · NATIONAL WINNER',
    title: 'TVS Credit E.P.I.C 8.0 — IT Challenge',
    org: 'TVS Credit Services · Chennai',
    date: 'Oct 2026',
    summary:
      'National IT Track Winner among 60,000+ participating students with Saksham Engine. Awarded ₹1,00,000 prize, a Pre-Placement Interview (PPI), and featured in BW Businessworld (Nov 2026).',
    certificateImage: '/images/tvs-epic-cert.jpg',
    videoUrl: 'https://www.youtube.com/live/gWZwUw4o8C8?si=SmrishfpM6sJR45a&t=4478',
    videoLabel: 'Felicitation Video (1:14:38)',
  },
  {
    id: 'muj-hackx',
    rank: 'TOP 13 FINALIST',
    title: 'MUJ HackX 4.0 — International Hackathon',
    org: 'Manipal University Jaipur · Team Kairox',
    date: 'Sep 2026',
    summary:
      'Selected among the Top 13 Teams in MUJ’s 36-hour international hackathon for building PulseNet, an offline disaster-survival mesh network and rescue dashboard.',
    certificateImage: '/images/muj-hackx-cert.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=SWFylELmyP4',
    videoLabel: 'PulseNet Demo Video',
  },
  {
    id: 'catalyst',
    rank: '3RD POSITION',
    title: 'CATALYST Hackathon — Nature Club AIT',
    org: 'Nature Club & IIC · AIT Pune',
    date: 'Jan 2026',
    summary:
      'Secured 3rd Position in CATALYST organized by Nature Club, Army Institute of Technology, Pune in association with the Institution’s Innovation Council.',
    certificateImage: '/images/catalyst-cert.jpg',
  },
];

export const MORE_REPOS = [
  {
    name: 'Web-Server',
    lang: 'Python',
    desc: 'HTTP web server built from scratch over raw Python TCP sockets.',
    url: 'https://github.com/1hp-Ronit/Web-Server',
  },
  {
    name: 'WEAVE',
    lang: 'Python',
    desc: 'Experimental workflow & agent orchestration tooling.',
    url: 'https://github.com/1hp-Ronit/WEAVE',
  },
  {
    name: 'Next-Gen-Search-Engine',
    lang: 'Python',
    desc: 'Custom indexing, tokenization, and relevance ranking engine.',
    url: 'https://github.com/1hp-Ronit/Next-Gen-Search-Engine',
  },
  {
    name: 'FairForge',
    lang: 'Dart',
    desc: 'Flutter application focused on clean UI and equitable tooling.',
    url: 'https://github.com/1hp-Ronit/FairForge',
  },
];

export const EXTRACURRICULAR = [
  {
    id: 'reverse',
    role: 'Organizer & Performer',
    title: 'ReVerse 9.0 — Poetry Slam & Open Mic',
    org: 'Magazine Board · AIT Pune',
    detail:
      'Co-organized the 9th edition of AIT Pune’s annual flagship poetry slam (founded 2015) and performed original spoken word on stage.',
    link: 'https://reverse9.tech',
    image: '/images/reverse-stage.jpg',
    caption: 'Performing spoken word at ReVerse, AIT Pune',
  },
  {
    id: 'kisson',
    role: '2nd Position',
    title: 'Kisson Ka Safar — Storytelling & Poetry',
    org: 'AIT Pune · Sep 2026',
    detail: 'Secured 2nd position alongside Dhananjay in AIT Pune’s storytelling and spoken-word showcase.',
    image: '/images/qisson-stage.jpg',
    certImage: '/images/qisson-cert.jpg',
    caption: 'On stage at Kisson Ka Safar, AIT Pune (Sep 2026)',
  },
];
