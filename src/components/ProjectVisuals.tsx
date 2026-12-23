import React, { useEffect, useRef } from 'react';

/** Animated SVG architectural flow diagram for Saksham Engine */
export const SakshamSchematic: React.FC = () => (
  <div className="relative w-full h-full min-h-[220px] schematic-grid bg-[#0d0d10] p-5 sm:p-6 flex flex-col justify-between overflow-hidden">
    <div className="flex items-center justify-between font-mono-tech text-[11px] text-[var(--text-muted)]">
      <span>ARCHITECTURE · NO_HIT FALLBACK</span>
      <span className="text-[var(--accent)]">300–900 SCORE</span>
    </div>

    <svg
      viewBox="0 0 560 190"
      className="w-full h-auto my-2"
      role="img"
      aria-label="Saksham Engine pipeline: WhatsApp Consent to parallel UPI, Telecom, and GST adapters, then LightGBM and SHAP scoring, then multilingual Gemini improvement plan"
    >
      {/* Flowing dashed connectors */}
      <path d="M116 95 L164 40" stroke="rgba(244,242,236,0.28)" strokeWidth="1.5" fill="none" className="flow-line" />
      <path d="M116 95 L164 95" stroke="rgba(244,242,236,0.28)" strokeWidth="1.5" fill="none" className="flow-line" />
      <path d="M116 95 L164 150" stroke="rgba(244,242,236,0.28)" strokeWidth="1.5" fill="none" className="flow-line" />

      <path d="M274 40 L322 95" stroke="rgba(244,242,236,0.28)" strokeWidth="1.5" fill="none" className="flow-line" />
      <path d="M274 95 L322 95" stroke="rgba(255,79,31,0.75)" strokeWidth="1.75" fill="none" className="flow-line" />
      <path d="M274 150 L322 95" stroke="rgba(244,242,236,0.28)" strokeWidth="1.5" fill="none" className="flow-line" />

      <path d="M432 95 L462 95" stroke="rgba(255,79,31,0.85)" strokeWidth="1.75" fill="none" className="flow-line" />

      {/* Node 1: WhatsApp Consent */}
      <g transform="translate(8,66)">
        <rect width="108" height="58" rx="10" fill="#151519" stroke="rgba(244,242,236,0.2)" />
        <text x="12" y="24" fill="#ff4f1f" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">01 · CONSENT</text>
        <text x="12" y="42" fill="#f4f2ec" fontSize="11.5" fontWeight="600" fontFamily="IBM Plex Sans, sans-serif">WhatsApp API</text>
      </g>

      {/* Node 2: Parallel Adapters */}
      <g transform="translate(164,18)">
        <rect width="110" height="44" rx="8" fill="#151519" stroke="rgba(244,242,236,0.16)" />
        <text x="55" y="26" textAnchor="middle" fill="#e8e5dd" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">UPI / Bank</text>
      </g>
      <g transform="translate(164,73)">
        <rect width="110" height="44" rx="8" fill="#151519" stroke="rgba(244,242,236,0.16)" />
        <text x="55" y="26" textAnchor="middle" fill="#e8e5dd" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">Telecom</text>
      </g>
      <g transform="translate(164,128)">
        <rect width="110" height="44" rx="8" fill="#151519" stroke="rgba(244,242,236,0.16)" />
        <text x="55" y="26" textAnchor="middle" fill="#e8e5dd" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">GST / Mandi</text>
      </g>

      {/* Node 3: LightGBM + SHAP */}
      <g transform="translate(322,60)">
        <rect width="110" height="70" rx="10" fill="#191614" stroke="#ff4f1f" strokeWidth="1.4" />
        <text x="12" y="26" fill="#ff4f1f" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">EXPLAINABLE</text>
        <text x="12" y="44" fill="#f4f2ec" fontSize="11.5" fontWeight="600" fontFamily="IBM Plex Sans, sans-serif">LightGBM</text>
        <text x="12" y="59" fill="#b0aca2" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">+ SHAP weights</text>
      </g>

      {/* Node 4: Multilingual Plan */}
      <g transform="translate(462,62)">
        <rect width="90" height="66" rx="10" fill="#151519" stroke="rgba(244,242,236,0.22)" />
        <text x="10" y="24" fill="#b0aca2" fontSize="9" fontFamily="IBM Plex Mono, monospace">GEMINI PLAN</text>
        <text x="10" y="42" fill="#f4f2ec" fontSize="11" fontWeight="600" fontFamily="IBM Plex Sans, sans-serif">HI · MR · EN</text>
        <text x="10" y="56" fill="#8a867c" fontSize="9" fontFamily="IBM Plex Mono, monospace">110 tests</text>
      </g>
    </svg>

    <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] sm:text-[11px] text-[var(--text-muted)]">
      <span className="truncate">Revocable consent · Adapters</span>
      <span className="shrink-0">Offline fallbacks</span>
    </div>
  </div>
);

/** Live lightweight HTML5 Canvas P2P gossip mesh simulation for PulseNet */
export const PulseNetMeshCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let inView = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const nodes = [
      { x: 0.14, y: 0.56, vx: 0.00018, vy: 0.00012, role: 'sos' },
      { x: 0.31, y: 0.32, vx: -0.00012, vy: 0.00015, role: 'relay' },
      { x: 0.36, y: 0.72, vx: 0.00014, vy: -0.00014, role: 'relay' },
      { x: 0.55, y: 0.48, vx: -0.00016, vy: 0.00011, role: 'relay' },
      { x: 0.7, y: 0.28, vx: 0.0001, vy: 0.00016, role: 'relay' },
      { x: 0.74, y: 0.71, vx: -0.00013, vy: -0.00012, role: 'relay' },
      { x: 0.88, y: 0.5, vx: 0, vy: 0, role: 'bridge' },
    ];

    const edges: Array<[number, number]> = [
      [0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [3, 4], [3, 5], [4, 6], [5, 6], [2, 5],
    ];

    const packets = [
      { edge: 0, t: 0.1, speed: 0.009 },
      { edge: 2, t: 0.4, speed: 0.008 },
      { edge: 5, t: 0.75, speed: 0.0075 },
      { edge: 7, t: 0.2, speed: 0.0085 },
      { edge: 8, t: 0.6, speed: 0.007 },
    ];

    let tick = 0;

    const drawFrame = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // Move nodes gently within safe bounds
      if (!reducedMotion) {
        for (const n of nodes) {
          if (n.role === 'bridge') continue;
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0.1 || n.x > 0.82) n.vx *= -1;
          if (n.y < 0.2 || n.y > 0.82) n.vy *= -1;
        }
        tick += 1;
      }

      // Draw edges
      for (const [aIdx, bIdx] of edges) {
        const a = nodes[aIdx];
        const b = nodes[bIdx];
        ctx.beginPath();
        ctx.moveTo(a.x * w, a.y * h);
        ctx.lineTo(b.x * w, b.y * h);
        ctx.strokeStyle = 'rgba(244, 242, 236, 0.14)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw moving Ed25519 gossip packets
      for (const p of packets) {
        if (!reducedMotion) {
          p.t += p.speed;
          if (p.t > 1) p.t = 0;
        }
        const [aIdx, bIdx] = edges[p.edge];
        const a = nodes[aIdx];
        const b = nodes[bIdx];
        const px = (a.x + (b.x - a.x) * p.t) * w;
        const py = (a.y + (b.y - a.y) * p.t) * h;

        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#ff4f1f';
        ctx.fill();
      }

      // Draw SOS ripple on origin node
      const sos = nodes[0];
      const ripple = (tick * 0.65) % 34;
      ctx.beginPath();
      ctx.arc(sos.x * w, sos.y * h, 7 + ripple, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 79, 31, ${Math.max(0, 0.55 - ripple / 60)})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Draw nodes
      for (const n of nodes) {
        const nx = n.x * w;
        const ny = n.y * h;
        const radius = n.role === 'relay' ? 4.5 : 7;

        ctx.beginPath();
        ctx.arc(nx, ny, radius + 5, 0, Math.PI * 2);
        ctx.fillStyle = n.role === 'relay' ? 'rgba(244,242,236,0.06)' : 'rgba(255,79,31,0.16)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(nx, ny, radius, 0, Math.PI * 2);
        ctx.fillStyle = n.role === 'relay' ? '#f4f2ec' : '#ff4f1f';
        ctx.fill();

        if (n.role === 'sos' || n.role === 'bridge') {
          ctx.font = '500 10px "IBM Plex Mono", monospace';
          ctx.fillStyle = 'rgba(244, 242, 236, 0.78)';
          ctx.textAlign = n.role === 'sos' ? 'left' : 'right';
          ctx.fillText(
            n.role === 'sos' ? '5-TAP SOS' : 'BRIDGE → MAP',
            n.role === 'sos' ? nx - 4 : nx + 4,
            ny - 16
          );
        }
      }

      if (inView && !reducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView && !reducedMotion && !rafId) {
          rafId = requestAnimationFrame(drawFrame);
        } else if (!inView && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);
    drawFrame();

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[220px] schematic-grid bg-[#0d0d10] p-5 sm:p-6 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between font-mono-tech text-[11px] text-[var(--text-muted)] z-10">
        <span>GOSSIP ENGINE · P2P_CLUSTER</span>
        <span className="text-[var(--accent)]">OFFLINE READY</span>
      </div>

      <canvas
        ref={canvasRef}
        className="w-full h-44 sm:h-48 my-1 block"
        aria-label="Live simulation of PulseNet peer-to-peer gossip mesh forwarding SOS packets to a rescue bridge node"
      />

      <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] sm:text-[11px] text-[var(--text-muted)] z-10">
        <span className="truncate">HASH_LIST · Ed25519</span>
        <span className="shrink-0">BLE / Wi-Fi Direct</span>
      </div>
    </div>
  );
};

/** Clean SVG graph visualization for Veritas multimodal RAG */
export const VeritasGraphSchematic: React.FC = () => (
  <div className="relative w-full aspect-[16/10] schematic-grid bg-[#0d0d10] p-4 flex flex-col justify-between overflow-hidden">
    <div className="flex items-center justify-between font-mono-tech text-[10px] text-[var(--text-muted)]">
      <span>MULTIMODAL RAG</span>
      <span>NEO4J + CHROMADB</span>
    </div>
    <svg viewBox="0 0 320 140" className="w-full h-auto" aria-hidden="true">
      <line x1="60" y1="45" x2="155" y2="70" stroke="rgba(244,242,236,0.22)" strokeWidth="1.2" className="flow-line" />
      <line x1="60" y1="100" x2="155" y2="70" stroke="rgba(244,242,236,0.22)" strokeWidth="1.2" className="flow-line" />
      <line x1="155" y1="70" x2="255" y2="38" stroke="rgba(255,79,31,0.75)" strokeWidth="1.4" className="flow-line" />
      <line x1="155" y1="70" x2="255" y2="75" stroke="rgba(244,242,236,0.28)" strokeWidth="1.2" />
      <line x1="155" y1="70" x2="255" y2="112" stroke="rgba(244,242,236,0.28)" strokeWidth="1.2" />

      <circle cx="60" cy="45" r="20" fill="#16161a" stroke="rgba(244,242,236,0.24)" />
      <text x="60" y="48" textAnchor="middle" fill="#f4f2ec" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">TEXT</text>

      <circle cx="60" cy="100" r="20" fill="#16161a" stroke="rgba(244,242,236,0.24)" />
      <text x="60" y="103" textAnchor="middle" fill="#f4f2ec" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">CLIP</text>

      <circle cx="155" cy="70" r="26" fill="#1b1614" stroke="#ff4f1f" strokeWidth="1.4" />
      <text x="155" y="68" textAnchor="middle" fill="#ff4f1f" fontSize="8" fontFamily="IBM Plex Mono, monospace">NEO4J</text>
      <text x="155" y="80" textAnchor="middle" fill="#f4f2ec" fontSize="8" fontFamily="IBM Plex Mono, monospace">GRAPH</text>

      <rect x="220" y="24" width="84" height="26" rx="6" fill="#16161a" stroke="rgba(255,79,31,0.5)" />
      <text x="262" y="40" textAnchor="middle" fill="#f4f2ec" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">Blind Spots</text>

      <rect x="220" y="62" width="84" height="26" rx="6" fill="#16161a" stroke="rgba(244,242,236,0.16)" />
      <text x="262" y="78" textAnchor="middle" fill="#b0aca2" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">Ranked Leads</text>

      <rect x="220" y="100" width="84" height="26" rx="6" fill="#16161a" stroke="rgba(244,242,236,0.16)" />
      <text x="262" y="116" textAnchor="middle" fill="#b0aca2" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">Case Links</text>
    </svg>
    <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">
      Sentence Transformers · Gemini 2.5 Flash
    </div>
  </div>
);

/** Clean visual plate for Pothole Severity Detector metrics & detection box */
export const PotholeDetectorVisual: React.FC = () => (
  <div className="relative w-full aspect-[16/10] schematic-grid bg-[#0d0d10] p-4 flex flex-col justify-between overflow-hidden">
    <div className="flex items-center justify-between font-mono-tech text-[10px]">
      <span className="text-[var(--text-muted)]">POST /DETECT</span>
      <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] signal-dot" />
        LIVE ON RENDER
      </span>
    </div>

    {/* Stylized bounding-box severity visualizer */}
    <div className="relative my-2 flex-1 rounded-lg border border-white/[0.08] bg-[#121216] overflow-hidden flex items-center justify-center p-3">
      <div className="w-full h-full relative">
        <div className="absolute left-[8%] top-[16%] w-[41%] h-[46%] rounded-sm border border-[#ff4f1f] bg-[#ff4f1f]/10 flex flex-col justify-between p-1.5">
          <span className="font-mono-tech text-[8.5px] sm:text-[9px] text-[#ff4f1f] leading-none whitespace-nowrap">SEVERE · 0.87</span>
          <span className="font-mono-tech text-[8px] text-white/65 leading-none">area 14.2%</span>
        </div>
        <div className="absolute right-[8%] bottom-[14%] w-[40%] h-[40%] rounded-sm border border-white/45 bg-white/[0.04] flex flex-col justify-between p-1.5">
          <span className="font-mono-tech text-[8.5px] sm:text-[9px] text-white/90 leading-none whitespace-nowrap">MOD · 0.72</span>
          <span className="font-mono-tech text-[8px] text-white/60 leading-none">area 6.8%</span>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-3 gap-2 font-mono-tech text-[10px]">
      <div>
        <span className="text-[var(--text-muted)] block">mAP50</span>
        <span className="text-[var(--text-primary)] font-semibold">0.60</span>
      </div>
      <div>
        <span className="text-[var(--text-muted)] block">Precision</span>
        <span className="text-[var(--text-primary)] font-semibold">0.62</span>
      </div>
      <div>
        <span className="text-[var(--text-muted)] block">Recall</span>
        <span className="text-[var(--text-primary)] font-semibold">0.59</span>
      </div>
    </div>
  </div>
);
