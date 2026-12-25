export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  year: string;
  discipline: string;
  award?: string;
  lede: string;
  problem: string;
  approach: string[];
  spec: Array<{ label: string; value: string }>;
  stack: string[];
  repo: string;
  live?: string;
  video?: { url: string; label: string };
  images?: Array<{ src: string; alt: string; shape: 'wide' | 'tall' }>;
}

export interface AwardItem {
  id: string;
  result: string;
  title: string;
  org: string;
  date: string;
  note: string;
  certificate: string;
  video?: { url: string; label: string };
  lead?: boolean;
}

export interface StageItem {
  id: string;
  role: string;
  title: string;
  org: string;
  detail: string;
  image: string;
  imagePosition: string;
  link?: { href: string; label: string };
  certificate?: string;
}

export const PROFILE = {
  name: 'Ronit Kumar',
  email: 'kumarronitnov26@gmail.com',
  github: 'https://github.com/1hp-Ronit',
  githubHandle: '1hp-Ronit',
  linkedin: 'https://linkedin.com/in/ronitkumar26nov',
  linkedinHandle: 'in/ronitkumar26nov',
  twitter: 'https://x.com/_ronit_26',
  twitterHandle: '@_ronit_26',
  resume: '/resume.pdf',
  location: 'Pune, India',
};

/**
 * The standfirst. Everything here is drawn from the projects below or from
 * what Ronit has said about his own work; no claims are made that the site
 * does not then show evidence for.
 */
export const INTRO = {
  headline: 'I build things that have to work when conditions are bad.',
  body: 'Computer Engineering at Army Institute of Technology, Pune. Most of what I make starts from a failure case: towers that go down in a flood, a credit bureau that returns nothing for an applicant who has been paying by UPI for years, a benchmark that only measures models one at a time.',
};

export const FACTS = [
  { label: 'Based', value: 'Pune, India' },
  { label: 'Studying', value: 'B.E. Computer Engineering, AIT Pune, 2025–2029' },
  { label: 'Standing', value: '9.27 SGPA across three semesters' },
  { label: 'Currently', value: 'Building a small LLM from scratch in PyTorch' },
  { label: 'Open to', value: 'Software and AI/ML internships' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'saksham',
    index: '01',
    title: 'Saksham Engine',
    year: '2026',
    discipline: 'Credit scoring',
    award: '1st place, TVS Credit E.P.I.C 8.0 — IT track',
    lede: 'An alternative credit score for the applicants a bureau returns nothing for, with the reasoning shown and a plan to improve it.',
    problem:
      'Thin-file applicants get NO_HIT from traditional bureaus even when they have years of steady UPI, telecom and GST cashflow. A rejection with no explanation leaves them with nothing to act on.',
    approach: [
      'Sits beside the bureau check and only runs when the bureau comes back empty, so it never overrides an existing credit history.',
      'Collects revocable consent over WhatsApp, then reads UPI, telecom and GST adapters in parallel behind interfaces that a live account-aggregator feed can replace without touching the model.',
      'Returns a 300–900 score with SHAP values attached to each contributing signal, plus an improvement plan generated in Hindi, Marathi or English.',
      'Real Meta WhatsApp Cloud API webhook and Gemini plan generation, both with deterministic offline fallbacks so a demo never dies on a dead network.',
      'Covered by 110 backend and end-to-end tests, run with make test.',
    ],
    spec: [
      { label: 'Score range', value: '300–900' },
      { label: 'Model', value: 'LightGBM + SHAP' },
      { label: 'Languages', value: 'Hindi · Marathi · English' },
      { label: 'Tests', value: '110 passing' },
    ],
    stack: ['Python', 'LightGBM', 'SHAP', 'Gemini', 'WhatsApp Cloud API', 'React'],
    repo: 'https://github.com/1hp-Ronit/SakshamEngine',
    video: {
      url: 'https://www.youtube.com/live/gWZwUw4o8C8?si=SmrishfpM6sJR45a&t=4478',
      label: 'Felicitation, 1:14:38',
    },
  },
  {
    id: 'pulsenet',
    index: '02',
    title: 'PulseNet',
    year: '2026',
    discipline: 'Offline networking',
    award: 'Top 13, MUJ HackX 4.0',
    lede: 'A phone-to-phone mesh for the first hours after a disaster, when the towers are down and the internet is gone.',
    problem:
      'Cell infrastructure fails first in a flood or an earthquake. Continuous radio scanning drains the battery of the device that is now someone’s only lifeline, and Android Doze shuts the scan down anyway.',
    approach: [
      'Duty-cycled radio discovery over Google Nearby Connections in P2P_CLUSTER mode, so a stranded phone lasts instead of scanning itself flat.',
      'Stateless HASH_LIST anti-entropy sync moves SOS packets device to device by gossip until one of them reaches a working uplink.',
      'Every message is signed with Ed25519, so a relay cannot forge or alter a request for help.',
      'A five-tap local trigger raises an SOS without unlocking the phone; a background worker translates queued payloads and flushes them to a rescue command map.',
      'Built in 36 hours with Team Kairox.',
    ],
    spec: [
      { label: 'Topology', value: 'P2P cluster, gossip sync' },
      { label: 'Signing', value: 'Ed25519 per message' },
      { label: 'Trigger', value: '5-tap, offline' },
      { label: 'Built in', value: '36 hours' },
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Nearby Connections', 'Express', 'MongoDB', 'Leaflet'],
    repo: 'https://github.com/1hp-Ronit/HackXMUJ',
    video: { url: 'https://www.youtube.com/watch?v=SWFylELmyP4', label: 'Demo video' },
  },
  {
    id: 'veritas',
    index: '03',
    title: 'Veritas',
    year: '2026',
    discipline: 'Multimodal retrieval',
    lede: 'Case intelligence for investigators: retrieve across past cases by text and by photograph, and see what the evidence does not cover.',
    problem:
      'Investigators sift through fragmented reports and photographic evidence by hand. The link to a case closed years ago is in there, but nothing surfaces it, and nothing tells them where the file is thin.',
    approach: [
      'Dual-modal retrieval: Sentence Transformers for written reports, CLIP for evidence photographs, both indexed in ChromaDB.',
      'A Neo4j evidence graph, rendered with React Flow, shows how a new case attaches to resolved ones rather than returning a flat list of hits.',
      'Gemini 2.5 Flash writes up ranked leads and is made to state the blind spots explicitly, so an empty corner of the evidence is visible instead of implied.',
      'Supabase Auth for access; FastAPI and React 19 across the stack.',
    ],
    spec: [
      { label: 'Retrieval', value: 'Text + CLIP images' },
      { label: 'Graph', value: 'Neo4j, React Flow' },
      { label: 'Synthesis', value: 'Gemini 2.5 Flash' },
    ],
    stack: ['Python', 'FastAPI', 'React 19', 'Gemini 2.5 Flash', 'Neo4j', 'ChromaDB', 'Supabase'],
    repo: 'https://github.com/1hp-Ronit/Veritas',
    video: { url: 'https://youtu.be/9rd503tHr6Q?si=D6avMMJRrL1PUc3U', label: 'Demo video' },
  },
  {
    id: 'hunger-games',
    index: '04',
    title: 'AI Hunger Games',
    year: '2026',
    discipline: 'Multi-agent evaluation',
    lede: 'Eight local models play a seven-round elimination game to see how they negotiate, ally and betray, which a static benchmark cannot measure.',
    problem:
      'Benchmarks score models one answer at a time. They say nothing about how a model behaves once it has to persuade, keep a promise, or decide whether to break one.',
    approach: [
      'Eight reasoning archetypes run locally through Ollama, each with its own prompt and private side-channels the others cannot read.',
      'Seven rounds of answers, alliances and votes, streamed live over FastAPI WebSockets to a Flutter Web arena.',
      'Full transcripts, private messages and jury tie-breaks are logged to SQLite for analysis in Pandas afterwards.',
    ],
    spec: [
      { label: 'Agents', value: '8 archetypes' },
      { label: 'Rounds', value: '7 per match' },
      { label: 'Transport', value: 'WebSockets' },
      { label: 'Runtime', value: 'Ollama, local' },
    ],
    stack: ['Python', 'FastAPI', 'Ollama', 'Flutter Web', 'WebSockets', 'SQLite'],
    repo: 'https://github.com/1hp-Ronit/llm-hunger-games',
    images: [
      {
        src: '/images/hungergames-1.jpg',
        alt: 'AI Hunger Games arena showing the elimination log for a running match',
        shape: 'wide',
      },
    ],
  },
  {
    id: 'pothole',
    index: '05',
    title: 'Pothole Severity Detector',
    year: '2026',
    discipline: 'Computer vision',
    lede: 'A YOLOv8 model that grades road damage by severity, not just detection, behind a containerised endpoint.',
    problem:
      'Knowing a pothole exists does not tell a civic team which road to fix first. A box on a photo carries no sense of how bad the damage is.',
    approach: [
      'Fine-tuned YOLOv8n for 50 epochs on 1.2k road images on a Colab T4, reaching 0.60 mAP50 at 0.62 precision and 0.59 recall.',
      'Each detection is graded minor, moderate or severe from the bounding box’s relative coverage of the frame, so severity comes from the image itself.',
      'Inference wrapped in a FastAPI service with an upload UI and Swagger docs, shipped as a Docker image and running on Render.',
    ],
    spec: [
      { label: 'mAP50', value: '0.60' },
      { label: 'Precision / recall', value: '0.62 / 0.59' },
      { label: 'Training set', value: '1.2k+ images' },
    ],
    stack: ['YOLOv8', 'PyTorch', 'FastAPI', 'Docker', 'Render'],
    repo: 'https://github.com/1hp-Ronit/pothole-severity-detector',
    live: 'https://pothole-severity-detector.onrender.com/ui/',
  },
  {
    id: 'lafz',
    index: '06',
    title: 'Lafz',
    year: '2026',
    discipline: 'Mobile architecture',
    lede: 'A Flutter poetry app built as an exercise in clean architecture: separate layers, one state pattern, no shortcuts.',
    problem:
      'Small mobile apps usually braid UI, auth and storage together until nothing can be tested or replaced. Lafz was built to do the opposite on purpose.',
    approach: [
      'Feature-first clean architecture: entities and repository contracts at the centre, use cases around them, BLoC at the edge, GetIt wiring the dependencies.',
      'Supabase for email auth, session persistence, Postgres storage and tagged feeds, with the data layer kept behind interfaces.',
      'Material dark styling, post authoring, tag filters, and a session that survives a cold start.',
    ],
    spec: [
      { label: 'Pattern', value: 'Clean architecture' },
      { label: 'State', value: 'BLoC + GetIt' },
      { label: 'Backend', value: 'Supabase' },
    ],
    stack: ['Flutter', 'Dart', 'Supabase', 'BLoC', 'GetIt'],
    repo: 'https://github.com/1hp-Ronit/Lafz',
    images: [
      { src: '/images/lafz-1.jpg', alt: 'Lafz sign-in screen', shape: 'tall' },
      { src: '/images/lafz-2.jpg', alt: 'Lafz poetry feed', shape: 'tall' },
    ],
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: 'tvs-epic',
    result: '1st place, national',
    title: 'TVS Credit E.P.I.C 8.0 — IT track',
    org: 'TVS Credit Services, Chennai',
    date: 'October 2026',
    note: 'National IT-track winner among 60,000+ participating students, with Saksham Engine. Awarded ₹1,00,000, a pre-placement interview, and covered by BW Businessworld in November 2026.',
    certificate: '/images/tvs-epic-cert.jpg',
    video: { url: 'https://www.youtube.com/live/gWZwUw4o8C8?si=SmrishfpM6sJR45a&t=4478', label: 'Felicitation' },
    lead: true,
  },
  {
    id: 'muj-hackx',
    result: 'Top 13',
    title: 'MUJ HackX 4.0',
    org: 'Manipal University Jaipur, Team Kairox',
    date: 'September 2026',
    note: 'Finalist in a 36-hour international hackathon for PulseNet, the offline disaster mesh network.',
    certificate: '/images/muj-hackx-cert.jpg',
    video: { url: 'https://www.youtube.com/watch?v=SWFylELmyP4', label: 'PulseNet demo' },
  },
  {
    id: 'catalyst',
    result: '3rd place',
    title: 'CATALYST Hackathon',
    org: 'Nature Club and IIC, AIT Pune',
    date: 'January 2026',
    note: 'Third place at CATALYST, run by the Nature Club at AIT Pune with the Institution’s Innovation Council.',
    certificate: '/images/catalyst-cert.jpg',
  },
];

export const STACK = [
  {
    label: 'Languages',
    items: ['Python', 'Dart', 'Kotlin', 'TypeScript', 'C++', 'SQL'],
  },
  {
    label: 'AI / ML',
    items: ['PyTorch', 'LightGBM', 'SHAP', 'Ollama', 'Gemini', 'CLIP', 'Sentence Transformers', 'YOLOv8'],
  },
  {
    label: 'Backend',
    items: ['FastAPI', 'Express', 'Neo4j', 'ChromaDB', 'Postgres', 'Supabase', 'MongoDB', 'SQLite'],
  },
  {
    label: 'Mobile & web',
    items: ['Flutter', 'Jetpack Compose', 'React', 'BLoC', 'Tailwind'],
  },
  {
    label: 'Infrastructure',
    items: ['Docker', 'Linux', 'Nginx', 'GitHub Actions', 'Vercel', 'Render'],
  },
];

export const STAGE: StageItem[] = [
  {
    id: 'reverse',
    role: 'Organiser and performer',
    title: 'ReVerse 9.0',
    org: 'Magazine Board, AIT Pune',
    detail:
      'Co-organised the ninth edition of AIT Pune’s annual poetry slam, running since 2015, and performed original spoken word on the night.',
    image: '/images/reverse-stage.jpg',
    imagePosition: 'object-[50%_60%]',
    link: { href: 'https://reverse9.tech', label: 'reverse9.tech' },
  },
  {
    id: 'kisson',
    role: '2nd place',
    title: 'Kisson Ka Safar',
    org: 'AIT Pune, September 2026',
    detail:
      'Second place in AIT Pune’s storytelling and spoken-word showcase, performing alongside Dhananjay.',
    image: '/images/qisson-stage.jpg',
    imagePosition: 'object-[50%_40%]',
    certificate: '/images/qisson-cert.jpg',
  },
];

export const EDUCATION = {
  institution: 'Army Institute of Technology, Pune',
  degree: 'B.E. Computer Engineering',
  period: '2025 – 2029',
  semesters: [
    { label: 'Semester 1', value: 9.47 },
    { label: 'Semester 2', value: 9.09 },
    { label: 'Semester 3', value: 9.24 },
  ],
  average: 9.27,
};

export const REPOS = [
  {
    name: 'Web-Server',
    lang: 'Python',
    desc: 'An HTTP server built from scratch on raw TCP sockets.',
    url: 'https://github.com/1hp-Ronit/Web-Server',
  },
  {
    name: 'Next-Gen-Search-Engine',
    lang: 'Python',
    desc: 'Custom indexing, tokenisation and relevance ranking.',
    url: 'https://github.com/1hp-Ronit/Next-Gen-Search-Engine',
  },
  {
    name: 'WEAVE',
    lang: 'Python',
    desc: 'Workflow and agent orchestration experiments.',
    url: 'https://github.com/1hp-Ronit/WEAVE',
  },
  {
    name: 'FairForge',
    lang: 'Dart',
    desc: 'A Flutter app focused on clean UI and equitable tooling.',
    url: 'https://github.com/1hp-Ronit/FairForge',
  },
];
