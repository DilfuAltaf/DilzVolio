import React, { useEffect, useRef, useState } from 'react';
import { projectsData } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Cursor-following project preview.
 *
 * While the pointer hovers a project title, a floating editorial frame
 * trails the cursor showing that project's generative visual composition
 * (distinct per project) — the "image reveal on hover" layer of the
 * showcase. Disabled on touch devices; the live simulators inside each
 * project frame remain the touch-native interaction.
 */

function GrowspaceVisual({ accent }: { accent: string }) {
  const nodes = Array.from({ length: 12 });
  return (
    <svg viewBox="0 0 280 180" className="w-full h-full">
      {/* Sensor node grid */}
      {nodes.map((_, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const cx = 48 + col * 60;
        const cy = 40 + row * 46;
        return (
          <g key={i}>
            {col < 3 && (
              <line x1={cx} y1={cy} x2={cx + 60} y2={cy} stroke={accent} strokeOpacity={0.25} strokeWidth={1} />
            )}
            {row < 2 && (
              <line x1={cx} y1={cy} x2={cx} y2={cy + 46} stroke={accent} strokeOpacity={0.15} strokeWidth={1} />
            )}
            <circle cx={cx} cy={cy} r={4} fill="none" stroke={accent} strokeOpacity={0.8} strokeWidth={1.2} />
            <circle cx={cx} cy={cy} r={2} fill={accent}>
              <animate attributeName="opacity" values="1;0.25;1" dur={`${1.2 + (i % 4) * 0.35}s`} repeatCount="indefinite" />
            </circle>
          </g>
        );
      })}
      {/* Moisture telemetry bar */}
      <rect x={40} y={162} width={200} height={4} rx={2} fill="#1f1f1f" />
      <rect x={40} y={162} width={128} height={4} rx={2} fill={accent}>
        <animate attributeName="width" values="110;134;110" dur="3s" repeatCount="indefinite" />
      </rect>
    </svg>
  );
}

function OrbimVisual({ accent }: { accent: string }) {
  const bars = Array.from({ length: 14 });
  return (
    <svg viewBox="0 0 280 180" className="w-full h-full">
      <circle cx={140} cy={86} r={44} fill="none" stroke={accent} strokeOpacity={0.3} strokeWidth={1} />
      <circle cx={140} cy={86} r={28} fill="none" stroke={accent} strokeOpacity={0.18} strokeWidth={1}>
        <animate attributeName="r" values="28;34;28" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <circle cx={140} cy={86} r={5} fill={accent} />
      {bars.map((_, i) => {
        const x = 22 + i * 18;
        const h = 14 + ((i * 37) % 5) * 11;
        return (
          <rect key={i} x={x} y={168 - h} width={5} rx={2} height={h} fill={accent} fillOpacity={0.75}>
            <animate
              attributeName="height"
              values={`${h};${h * 0.4};${h}`}
              dur={`${0.7 + (i % 5) * 0.18}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="y"
              values={`${168 - h};${168 - h * 0.4};${168 - h}`}
              dur={`${0.7 + (i % 5) * 0.18}s`}
              repeatCount="indefinite"
            />
          </rect>
        );
      })}
    </svg>
  );
}

function QifayaVisual({ accent }: { accent: string }) {
  const lines = Array.from({ length: 7 });
  return (
    <svg viewBox="0 0 280 180" className="w-full h-full">
      {/* Woven textile arcs */}
      {lines.map((_, i) => (
        <path
          key={i}
          d={`M 20 ${30 + i * 20} Q 140 ${4 + i * 20} 260 ${30 + i * 20}`}
          fill="none"
          stroke={accent}
          strokeOpacity={i % 2 ? 0.55 : 0.2}
          strokeWidth={i % 2 ? 1.4 : 1}
        >
          <animate
            attributeName="d"
            values={`M 20 ${30 + i * 20} Q 140 ${4 + i * 20} 260 ${30 + i * 20};
                     M 20 ${30 + i * 20} Q 140 ${18 + i * 20} 260 ${30 + i * 20};
                     M 20 ${30 + i * 20} Q 140 ${4 + i * 20} 260 ${30 + i * 20}`}
            dur={`${2.6 + i * 0.3}s`}
            repeatCount="indefinite"
          />
        </path>
      ))}
      <line x1={140} y1={26} x2={140} y2={150} stroke="#f5f2eb" strokeOpacity={0.35} strokeWidth={1} strokeDasharray="2 4" />
      <circle cx={140} cy={88} r={3} fill={accent} />
    </svg>
  );
}

function BroAgentVisual({ accent }: { accent: string }) {
  const pts = [
    [50, 46], [110, 28], [176, 52], [232, 34], [84, 96], [150, 110], [216, 92], [58, 142], [128, 152], [196, 138],
  ];
  return (
    <svg viewBox="0 0 280 180" className="w-full h-full">
      {/* Embedding constellation */}
      {pts.map(([x, y], i) => {
        const next = pts[(i + 3) % pts.length];
        return i % 2 === 0 ? (
          <line key={`l${i}`} x1={x} y1={y} x2={next[0]} y2={next[1]} stroke={accent} strokeOpacity={0.22} strokeWidth={1} />
        ) : null;
      })}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 2.5} fill={i % 3 === 0 ? accent : 'none'} stroke={accent} strokeOpacity={0.85} strokeWidth={1}>
          <animate attributeName="opacity" values="1;0.3;1" dur={`${1.4 + (i % 4) * 0.4}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </svg>
  );
}

function PamaliVisual({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 280 180" className="w-full h-full">
      <rect width="280" height="180" fill="#050505" />
      {/* Flashlight cone */}
      <polygon points="60,10 250,140 190,168" fill={accent} fillOpacity={0.10}>
        <animate attributeName="fillOpacity" values="0.10;0.22;0.10" dur="2.8s" repeatCount="indefinite" />
      </polygon>
      <line x1={60} y1={10} x2={250} y2={140} stroke={accent} strokeOpacity={0.5} strokeWidth={1} />
      <line x1={60} y1={10} x2={190} y2={168} stroke={accent} strokeOpacity={0.5} strokeWidth={1} />
      <circle cx={60} cy={10} r={4} fill={accent} />
      {/* Silhouette treeline */}
      <path d="M0 180 L0 150 L30 150 L38 128 L52 150 L80 150 L80 162 L110 162 L110 138 L126 120 L142 138 L142 168 L180 168 L180 146 L200 132 L216 146 L216 180 Z" fill="#0d0d0d" />
    </svg>
  );
}

function LenteraVisual({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 280 180" className="w-full h-full">
      <rect width="280" height="180" fill="#070c14" />
      <line x1="140" y1="160" x2="140" y2="50" stroke="#64748b" strokeWidth="3" />
      <circle cx="140" cy="50" r="8" fill="#0f172a" stroke={accent} strokeWidth="2" />
      <circle cx="140" cy="50" r="3" fill={accent}>
        <animate attributeName="r" values="2;5;2" dur="1.2s" repeatCount="indefinite" />
      </circle>
      <ellipse cx="140" cy="50" rx="36" ry="14" fill="none" stroke={accent} strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 3">
        <animate attributeName="rx" values="36;56;36" dur="2s" repeatCount="indefinite" />
      </ellipse>
      <path d="M 60 130 Q 90 110 120 130 L 110 145 Z" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1" />
      <path d="M 160 120 Q 190 100 220 120 L 210 135 Z" fill="#38bdf8" fillOpacity="0.15" stroke="#38bdf8" strokeWidth="1" />
    </svg>
  );
}

function SmartGadgetVisual({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 280 180" className="w-full h-full">
      <rect width="280" height="180" fill="#0a0814" />
      <rect x="90" y="50" width="100" height="80" rx="6" fill="#1e1b4b" stroke={accent} strokeWidth="1.5" />
      <circle cx="140" cy="90" r="18" fill="#312e81" stroke={accent} strokeWidth="1" />
      <circle cx="140" cy="90" r="6" fill={accent} />
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={i} x1={50 + i * 36} y1="20" x2={50 + i * 36} y2="50" stroke={accent} strokeOpacity="0.4" strokeWidth="1.5" />
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={`b${i}`} x1={50 + i * 36} y1="130" x2={50 + i * 36} y2="160" stroke={accent} strokeOpacity="0.4" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

function KoperasikuVisual({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 280 180" className="w-full h-full">
      <rect width="280" height="180" fill="#04140e" />
      <line x1="140" y1="150" x2="140" y2="40" stroke="#34d399" strokeWidth="4" />
      <line x1="70" y1="65" x2="210" y2="55" stroke={accent} strokeWidth="3" strokeLinecap="round" />
      {/* Left Pan */}
      <line x1="70" y1="65" x2="55" y2="115" stroke="#a7f3d0" strokeWidth="1" />
      <line x1="70" y1="65" x2="85" y2="115" stroke="#a7f3d0" strokeWidth="1" />
      <ellipse cx="70" cy="115" rx="24" ry="7" fill="#064e3b" stroke={accent} strokeWidth="1.5" />
      {/* Right Pan */}
      <line x1="210" y1="55" x2="195" y2="105" stroke="#a7f3d0" strokeWidth="1" />
      <line x1="210" y1="55" x2="225" y2="105" stroke="#a7f3d0" strokeWidth="1" />
      <ellipse cx="210" cy="105" rx="24" ry="7" fill="#064e3b" stroke={accent} strokeWidth="1.5" />
    </svg>
  );
}

const VISUALS: Record<string, (p: { accent: string }) => React.ReactNode> = {
  growspace: GrowspaceVisual,
  orbim: OrbimVisual,
  qifaya: QifayaVisual,
  broagent: BroAgentVisual,
  pamali: PamaliVisual,
  lentera: LenteraVisual,
  smartgadget: SmartGadgetVisual,
  koperasiku: KoperasikuVisual,
};

const CAPTIONS: Record<string, string> = {
  growspace: 'IOT TELEMETRY FIELD',
  orbim: 'SPATIAL AUDIO ENGINE',
  qifaya: 'BESPOKE COMMERCE',
  broagent: 'SEMANTIC RAG CORE',
  pamali: 'FOLKLORE HORROR ENGINE',
  lentera: 'WEBSOCKET COMMS GATEWAY',
  smartgadget: 'HARDWARE BENCHMARK RIG',
  koperasiku: 'ATOMIC LEDGER BALANCE',
};

export const ProjectPreview: React.FC<{ activeId: string | null }> = ({ activeId }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [isTouch] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(pointer: coarse)').matches : false
  );

  useEffect(() => {
    if (isTouch || reducedMotion) return;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let seen = false;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!seen) {
        seen = true;
        pos.x = target.x;
        pos.y = target.y;
      }
    };

    let raf = 0;
    const tick = () => {
      pos.x += (target.x - pos.x) * 0.16;
      pos.y += (target.y - pos.y) * 0.16;
      const vx = target.x - pos.x;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${pos.x + 28}px, ${pos.y - 190}px, 0) rotate(${Math.max(-6, Math.min(6, vx * 0.06))}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [isTouch, reducedMotion]);

  if (isTouch) return null;

  const project = activeId ? projectsData.find((p) => p.id === activeId) : null;
  if (!project) return null;

  const accent = project.accentColor || '#c89b65';
  const Visual = VISUALS[project.id];
  const projectIndex = projectsData.findIndex((p) => p.id === project.id);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed top-0 left-0 z-30 pointer-events-none w-[300px] will-change-transform"
      style={{ opacity: 1, transition: 'opacity 250ms ease' }}
    >
      <div className="rounded-lg overflow-hidden border border-white/[0.12] bg-[#0a0a0a]/95 backdrop-blur-md shadow-2xl">
        <div className="h-[190px] relative">
          <div className="absolute inset-0">{Visual ? <Visual accent={accent} /> : null}</div>
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-2.5 border-t border-white/[0.08] bg-[#070707]/85 text-[9px] font-mono tracking-widest">
            <span style={{ color: accent }}>
              {String(projectIndex + 1).padStart(2, '0')} / {CAPTIONS[project.id] || project.category.toUpperCase()}
            </span>
            <span className="text-[#827e77]">{project.title.toUpperCase()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
