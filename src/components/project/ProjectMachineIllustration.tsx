import React, { useState } from 'react';
import type { Project } from '../../types/portfolio';

interface ProjectMachineIllustrationProps {
  project: Project;
}

/**
 * ProjectMachineIllustration
 *
 * Implements the Anatomy specification:
 * "The object is the explanation."
 * Translates each software project into a bespoke, highly detailed, physical isometric machine
 * with precision parts, four-tone shading, interactive moving elements, and live calibrated readouts.
 */
export const ProjectMachineIllustration: React.FC<ProjectMachineIllustrationProps> = ({ project }) => {

  // 1. GrowSpace State: Solenoid Valve & Moisture Gauge
  const [soilMoisture, setSoilMoisture] = useState(64);

  // 2. ORBIM State: Oscillator Frequency & Note Key
  const [synthFreq, setSynthFreq] = useState(440);

  // 3. BroAgent State: RAG Vector Depth & Ingestion Mode
  const [ragConfidence, setRagConfidence] = useState(94.2);

  // 4. Qifaya State: Tailoring Caliper Dimension
  const [chestDimension, setChestDimension] = useState(104);

  // 5. Lentera Sosmed State: WebSocket Channel Throughput
  const [packetRate, setPacketRate] = useState(128);

  // 6. Smart Gadget Hub State: Benchmark Load Factor
  const [clockSpeed, setClockSpeed] = useState(3.4);

  // 7. Koperasiku State: Ledger Journal Entry Balance
  const [dividendRate, setDividendRate] = useState(8.5);

  // 8. PAMALI State: Flashlight Beam & Acoustic Sound
  const [batteryLevel, setBatteryLevel] = useState(78);

  return (
    <div className="w-full select-none">
      {/* ── Anatomy Card Header Frame: Fig Number + Title + Status ── */}
      <div className="flex items-center justify-between px-2 pb-4 text-xs font-mono border-b border-white/[0.08] mb-4">
        <div className="flex items-center gap-2">
          <span className="text-[#d4f522] font-bold">
            FIG. {project.id.toUpperCase()} // 01
          </span>
          <span className="text-white/20">|</span>
          <span className="text-[#827e77] uppercase tracking-wider">
            {project.title} TECHNICAL APPARATUS
          </span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-[#827e77]">
          <span className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse" />
          <span>CALIBRATED RIG</span>
        </div>
      </div>

      {/* ── Isometric Machine Canvas Container ── */}
      <div className="relative w-full aspect-[16/9] max-h-[460px] flex items-center justify-center overflow-hidden bg-[#070707] rounded-xl border border-white/[0.06] p-4">
        {/* Subtle Isometric Background Grid */}
        <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="iso-grid" width="60" height="34.64" patternUnits="userSpaceOnUse">
              <path d="M 0 17.32 L 30 0 L 60 17.32 L 30 34.64 Z" fill="none" stroke="#f5f2eb" strokeWidth="0.75" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#iso-grid)" />
        </svg>

        {/* ── 1. GrowSpace: Automated Irrigation & Soil Telemetry Rig ── */}
        {project.id === 'growspace' && (
          <svg viewBox="0 0 640 380" className="w-full h-full max-h-[400px]">
            {/* Baseplate Solid */}
            <path d="M 120 220 L 320 110 L 520 220 L 320 330 Z" fill="#111815" stroke="#1f2923" strokeWidth="1.5" />
            <path d="M 120 220 L 120 236 L 320 346 L 320 330 Z" fill="#0b100e" stroke="#1f2923" strokeWidth="1" />
            <path d="M 520 220 L 520 236 L 320 346 L 320 330 Z" fill="#0e1411" stroke="#1f2923" strokeWidth="1" />

            {/* Corner Screws */}
            <circle cx="160" cy="220" r="3" fill="#374151" stroke="#111827" strokeWidth="1" />
            <circle cx="320" cy="136" r="3" fill="#374151" stroke="#111827" strokeWidth="1" />
            <circle cx="480" cy="220" r="3" fill="#374151" stroke="#111827" strokeWidth="1" />
            <circle cx="320" cy="304" r="3" fill="#374151" stroke="#111827" strokeWidth="1" />

            {/* Brass Solenoid Valve Housing */}
            <path d="M 280 200 L 340 166 L 380 188 L 320 222 Z" fill="#b45309" stroke="#78350f" strokeWidth="1.2" />
            <path d="M 280 200 L 280 226 L 320 248 L 320 222 Z" fill="#92400e" stroke="#78350f" strokeWidth="1" />
            <path d="M 380 188 L 380 214 L 320 248 L 320 222 Z" fill="#78350f" stroke="#451a03" strokeWidth="1" />

            {/* Copper Irrigation Pipe Manifold */}
            <path d="M 200 240 L 280 196" fill="none" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
            <path d="M 340 166 L 420 122" fill="none" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
            {/* Animated Flow Drops */}
            <circle cx="240" cy="218" r="2.5" fill="#38bdf8">
              <animate attributeName="cx" values="200;280" dur="1.2s" repeatCount="indefinite" />
              <animate attributeName="cy" values="240;196" dur="1.2s" repeatCount="indefinite" />
            </circle>

            {/* Plant Bed Soil Slab */}
            <path d="M 200 160 L 290 110 L 380 160 L 290 210 Z" fill="#1c1917" stroke="#292524" strokeWidth="1" />
            {/* Sprout Iconography */}
            <path d="M 290 160 Q 290 130 275 125 Q 290 145 290 160" fill="#22c55e" stroke="#15803d" strokeWidth="1" />
            <path d="M 290 160 Q 290 120 305 115 Q 290 140 290 160" fill="#4ade80" stroke="#15803d" strokeWidth="1" />

            {/* Dial Gauge Tower on Brass Stand */}
            <line x1="440" y1="210" x2="440" y2="130" stroke="#9ca3af" strokeWidth="4" />
            <circle cx="440" cy="110" r="36" fill="#111827" stroke="#00e89a" strokeWidth="2.5" />
            <circle cx="440" cy="110" r="30" fill="#030712" />
            {/* Dial Gauge Ticks */}
            {Array.from({ length: 9 }).map((_, i) => {
              const ang = -140 + i * 35;
              const rad = (ang * Math.PI) / 180;
              const x1 = 440 + Math.cos(rad) * 22;
              const y1 = 110 + Math.sin(rad) * 22;
              const x2 = 440 + Math.cos(rad) * 27;
              const y2 = 110 + Math.sin(rad) * 27;
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#6ee7b7" strokeWidth="1.5" />;
            })}
            {/* Needle */}
            <line
              x1="440"
              y1="110"
              x2={440 + Math.cos(((-140 + (soilMoisture / 100) * 280) * Math.PI) / 180) * 22}
              y2={110 + Math.sin(((-140 + (soilMoisture / 100) * 280) * Math.PI) / 180) * 22}
              stroke="#00e89a"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="440" cy="110" r="4" fill="#00e89a" />

            {/* Telemetry Monospace Text */}
            <text x="440" y="80" textAnchor="middle" fill="#00e89a" fontSize="10" fontFamily="monospace" fontWeight="bold">
              {soilMoisture.toFixed(1)}% MOIST
            </text>
          </svg>
        )}

        {/* ── 2. ORBIM: Modular Audio Synthesizer Rack & Spectrogram ── */}
        {project.id === 'orbim' && (
          <svg viewBox="0 0 640 380" className="w-full h-full max-h-[400px]">
            {/* Slanted Rack Enclosure */}
            <path d="M 140 260 L 320 150 L 500 240 L 320 350 Z" fill="#18181b" stroke="#27272a" strokeWidth="1.5" />
            <path d="M 140 260 L 140 180 L 320 70 L 320 150 Z" fill="#27272a" stroke="#3f3f46" strokeWidth="1" />
            <path d="M 500 240 L 500 160 L 320 70 L 320 150 Z" fill="#202023" stroke="#3f3f46" strokeWidth="1" />

            {/* Front Aluminum Faceplate */}
            <path d="M 155 180 L 320 80 L 485 162 L 320 262 Z" fill="#121215" stroke="#3f3f46" strokeWidth="1.5" />

            {/* Three Knurled Aluminum Knobs */}
            {[
              { cx: 210, cy: 195, label: 'OSC 1', val: synthFreq },
              { cx: 260, cy: 170, label: 'REVERB', val: 75 },
              { cx: 310, cy: 145, label: 'FILTER', val: 820 },
            ].map((knob, idx) => (
              <g key={idx}>
                <ellipse cx={knob.cx} cy={knob.cy} rx="18" ry="11" fill="#3f3f46" stroke="#d4cfc5" strokeWidth="1.2" />
                <ellipse cx={knob.cx} cy={knob.cy - 6} rx="18" ry="11" fill="#71717a" stroke="#d4cfc5" strokeWidth="1" />
                <line x1={knob.cx} y1={knob.cy - 6} x2={knob.cx + 6} y2={knob.cy - 12} stroke="#f5f2eb" strokeWidth="2" />
                <text x={knob.cx} y={knob.cy + 18} textAnchor="middle" fill="#a1a1aa" fontSize="7" fontFamily="monospace">
                  {knob.label}
                </text>
              </g>
            ))}

            {/* CRT Waveform Display Screen in Isometric Plane */}
            <path d="M 350 130 L 460 185 L 460 235 L 350 180 Z" fill="#09090b" stroke="#38bdf8" strokeWidth="1.5" />
            {/* Oscilloscope Waveform Path */}
            <path
              d="M 360 160 Q 380 140 405 180 T 450 195"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <animate attributeName="d" values="M 360 160 Q 380 140 405 180 T 450 195; M 360 165 Q 390 190 415 150 T 450 190; M 360 160 Q 380 140 405 180 T 450 195" dur="1.5s" repeatCount="indefinite" />
            </path>

            {/* 12-Band VU Meter Tubes */}
            {Array.from({ length: 8 }).map((_, i) => {
              const x = 360 + i * 11;
              const h = 12 + ((i * 17) % 24);
              return (
                <rect key={i} x={x} y={230 - h} width="6" height={h} rx="2" fill="#d4cfc5" fillOpacity="0.75" />
              );
            })}

            <text x="405" y="145" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="monospace">
              {synthFreq} Hz // 12ms LATENCY
            </text>
          </svg>
        )}

        {/* ── 3. BroAgent: Neural RAG Reasoning Engine ── */}
        {project.id === 'broagent' && (
          <svg viewBox="0 0 640 380" className="w-full h-full max-h-[400px]">
            {/* Hexagonal Computation Plinth */}
            <path d="M 220 170 L 320 110 L 420 170 L 420 260 L 320 320 L 220 260 Z" fill="#18181b" stroke="#3f3f46" strokeWidth="1.5" />
            <path d="M 220 170 L 320 230 L 420 170" fill="none" stroke="#27272a" strokeWidth="1.5" />
            <line x1="320" y1="230" x2="320" y2="320" stroke="#27272a" strokeWidth="1.5" />

            {/* 3 Memory Cartridge Slots */}
            {[-45, 0, 45].map((off, i) => (
              <g key={i}>
                <rect x={305 + off} y={150 + off * 0.4} width="28" height="40" rx="3" fill="#09090b" stroke="#a1a1aa" strokeWidth="1" transform={`skewY(-20)`} />
                <circle cx={319 + off} cy={165 + off * 0.4} r="2.5" fill="#38bdf8" />
              </g>
            ))}

            {/* Holographic Neural Beam / Vector Constellation */}
            <ellipse cx="320" cy="110" rx="60" ry="24" fill="none" stroke="#827e77" strokeWidth="1" strokeDasharray="3 3" />
            <ellipse cx="320" cy="80" rx="40" ry="16" fill="none" stroke="#a1a1aa" strokeWidth="1" />
            <line x1="320" y1="110" x2="320" y2="60" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 2" />

            {/* Nixie Tube / Confidence Readout */}
            <rect x="270" y="270" width="100" height="26" rx="4" fill="#09090b" stroke="#27272a" strokeWidth="1" />
            <text x="320" y="287" textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">
              RAG: {ragConfidence}%
            </text>
          </svg>
        )}

        {/* ── 4. Qifaya: Bespoke Tailoring Caliper Engine ── */}
        {project.id === 'qifaya' && (
          <svg viewBox="0 0 640 380" className="w-full h-full max-h-[400px]">
            {/* Wooden Cutting Table Slab */}
            <path d="M 120 220 L 320 110 L 520 220 L 320 330 Z" fill="#292524" stroke="#44403c" strokeWidth="1.5" />
            <path d="M 120 220 L 120 240 L 320 350 L 320 330 Z" fill="#1c1917" stroke="#44403c" strokeWidth="1" />
            <path d="M 520 220 L 520 240 L 320 350 L 320 330 Z" fill="#1c1917" stroke="#44403c" strokeWidth="1" />

            {/* Brass Vernier Caliper Scale */}
            <path d="M 180 230 L 440 100" fill="none" stroke="#e2b17a" strokeWidth="10" strokeLinecap="round" />
            {/* Measurement Ticks */}
            {Array.from({ length: 20 }).map((_, i) => {
              const x = 200 + i * 11;
              const y = 220 - i * 5.5;
              return <line key={i} x1={x} y1={y} x2={x - 2} y2={y - 8} stroke="#78350f" strokeWidth="1.2" />;
            })}

            {/* Sliding Vernier Jaws */}
            <rect x="290" y="145" width="24" height="45" rx="3" fill="#b45309" stroke="#fef3c7" strokeWidth="1" transform="rotate(-26 300 160)" />

            {/* Textile Fabric Drape Curve */}
            <path d="M 220 200 Q 320 280 420 180" fill="none" stroke="#f5f2eb" strokeWidth="3" strokeDasharray="4 2" />

            {/* Digital Sizing Metric HUD */}
            <rect x="260" y="70" width="120" height="28" rx="4" fill="#09090b" stroke="#e2b17a" strokeWidth="1.2" />
            <text x="320" y="88" textAnchor="middle" fill="#e2b17a" fontSize="10" fontFamily="monospace" fontWeight="bold">
              CHEST: {chestDimension} cm // FIT
            </text>
          </svg>
        )}

        {/* ── 5. Lentera Sosmed: Realtime WebSocket Tower ── */}
        {project.id === 'lentera' && (
          <svg viewBox="0 0 640 380" className="w-full h-full max-h-[400px]">
            {/* Hexagonal Server Platform */}
            <path d="M 160 240 L 320 150 L 480 240 L 320 330 Z" fill="#0f172a" stroke="#1e293b" strokeWidth="1.5" />
            {/* Dual Antenna Communication Tower */}
            <line x1="280" y1="210" x2="280" y2="80" stroke="#64748b" strokeWidth="4" />
            <line x1="360" y1="210" x2="360" y2="80" stroke="#64748b" strokeWidth="4" />
            <line x1="280" y1="120" x2="360" y2="120" stroke="#38bdf8" strokeWidth="2" />
            <line x1="280" y1="160" x2="360" y2="160" stroke="#38bdf8" strokeWidth="2" />

            {/* Parabolic Dish at Tower Peak */}
            <ellipse cx="320" cy="80" rx="36" ry="14" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="320" cy="80" r="4" fill="#38bdf8">
              <animate attributeName="r" values="3;6;3" dur="1s" repeatCount="indefinite" />
            </circle>

            {/* Pulsing Packet Signal Rings */}
            <ellipse cx="320" cy="80" rx="55" ry="22" fill="none" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3">
              <animate attributeName="opacity" values="1;0;1" dur="2s" repeatCount="indefinite" />
            </ellipse>

            {/* Stream Status Readout */}
            <text x="320" y="300" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold">
              WS: {packetRate} MSG/S // 0% DROP
            </text>
          </svg>
        )}

        {/* ── 6. Smart Gadget Hub: Hardware Benchmark Rig ── */}
        {project.id === 'smartgadget' && (
          <svg viewBox="0 0 640 380" className="w-full h-full max-h-[400px]">
            {/* Silicon Test Plinth */}
            <path d="M 140 230 L 320 130 L 500 230 L 320 330 Z" fill="#1e1b4b" stroke="#312e81" strokeWidth="1.5" />
            {/* CPU Die Centerpiece */}
            <path d="M 260 210 L 320 175 L 380 210 L 320 245 Z" fill="#312e81" stroke="#a78bfa" strokeWidth="2" />
            <circle cx="320" cy="210" r="8" fill="#a78bfa" />

            {/* Multi-axis Thermal Test Probe Arm */}
            <line x1="320" y1="210" x2="320" y2="110" stroke="#cbd5e1" strokeWidth="3" />
            <line x1="320" y1="110" x2="420" y2="80" stroke="#94a3b8" strokeWidth="4" />

            {/* Benchmark Radar Needle */}
            <circle cx="440" cy="140" r="32" fill="#09090b" stroke="#a78bfa" strokeWidth="2" />
            <line x1="440" y1="140" x2="460" y2="125" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" />

            <text x="320" y="295" textAnchor="middle" fill="#a78bfa" fontSize="10" fontFamily="monospace" fontWeight="bold">
              FREQ: {clockSpeed} GHz // SPEC BENCHMARK
            </text>
          </svg>
        )}

        {/* ── 7. Koperasiku: Double-Entry Mechanical Balance ── */}
        {project.id === 'koperasiku' && (
          <svg viewBox="0 0 640 380" className="w-full h-full max-h-[400px]">
            {/* Granite Balance Plinth */}
            <path d="M 150 240 L 320 150 L 490 240 L 320 330 Z" fill="#064e3b" stroke="#047857" strokeWidth="1.5" />
            {/* Fulcrum Pillar */}
            <line x1="320" y1="240" x2="320" y2="120" stroke="#d1fae5" strokeWidth="5" />
            {/* Balance Beam */}
            <line x1="200" y1="140" x2="440" y2="120" stroke="#34d399" strokeWidth="4" strokeLinecap="round" />

            {/* Left Pan: Member Capital */}
            <line x1="200" y1="140" x2="180" y2="190" stroke="#a7f3d0" strokeWidth="1.5" />
            <line x1="200" y1="140" x2="220" y2="190" stroke="#a7f3d0" strokeWidth="1.5" />
            <ellipse cx="200" cy="190" rx="28" ry="10" fill="#065f46" stroke="#34d399" strokeWidth="1.5" />

            {/* Right Pan: Loan Reserves */}
            <line x1="440" y1="120" x2="420" y2="170" stroke="#a7f3d0" strokeWidth="1.5" />
            <line x1="440" y1="120" x2="460" y2="170" stroke="#a7f3d0" strokeWidth="1.5" />
            <ellipse cx="440" cy="170" rx="28" ry="10" fill="#065f46" stroke="#34d399" strokeWidth="1.5" />

            {/* Ledger Audit Readout */}
            <text x="320" y="300" textAnchor="middle" fill="#34d399" fontSize="10" fontFamily="monospace" fontWeight="bold">
              ATOMIC LEDGER // DIVIDEND {dividendRate}%
            </text>
          </svg>
        )}

        {/* ── 8. PAMALI: Folklore Exploration Lantern ── */}
        {project.id === 'pamali' && (
          <svg viewBox="0 0 640 380" className="w-full h-full max-h-[400px]">
            {/* Weathered Stone Altar */}
            <path d="M 140 240 L 320 140 L 500 240 L 320 340 Z" fill="#1c1917" stroke="#292524" strokeWidth="1.5" />
            {/* Brass Storm Lantern Cage */}
            <path d="M 280 200 L 320 170 L 360 200 L 360 250 L 320 280 L 280 250 Z" fill="#0c0a09" stroke="#b8906f" strokeWidth="2" />
            {/* Lantern Glass Chimney */}
            <rect x="295" y="190" width="50" height="50" fill="#b8906f" fillOpacity="0.15" stroke="#b8906f" strokeWidth="1" />
            {/* Flickering Flame Center */}
            <circle cx="320" cy="215" r="7" fill="#f59e0b">
              <animate attributeName="r" values="6;9;6" dur="0.8s" repeatCount="indefinite" />
            </circle>

            {/* Light Cone Sweeping into Fog */}
            <polygon points="320,215 480,130 540,220" fill="#b8906f" fillOpacity="0.12" />

            <text x="320" y="310" textAnchor="middle" fill="#b8906f" fontSize="10" fontFamily="monospace" fontWeight="bold">
              TORCH: {batteryLevel}% // SPATIAL RADAR
            </text>
          </svg>
        )}
      </div>

      {/* ── Anatomy Card Bottom Legend & Interactive Calibrator ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-4 px-2 text-xs font-mono">
        <div className="flex items-center gap-2 text-[#827e77]">
          <span className="text-white/40">CALIBRATE:</span>
          {project.id === 'growspace' && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSoilMoisture((prev) => Math.min(100, prev + 5))}
                className="px-2.5 py-1 rounded bg-white/[0.06] text-[#f5f2eb] hover:bg-white/10"
              >
                + Water Pulse
              </button>
              <button
                onClick={() => setSoilMoisture((prev) => Math.max(20, prev - 5))}
                className="px-2.5 py-1 rounded bg-white/[0.06] text-[#f5f2eb] hover:bg-white/10"
              >
                - Dry Out
              </button>
            </div>
          )}
          {project.id === 'orbim' && (
            <div className="flex items-center gap-2">
              {[220, 330, 440, 587, 880].map((f) => (
                <button
                  key={f}
                  onClick={() => setSynthFreq(f)}
                  className={`px-2 py-0.5 rounded text-[10px] ${
                    synthFreq === f ? 'bg-[#d4cfc5] text-[#070707] font-bold' : 'bg-white/[0.06]'
                  }`}
                >
                  {f}Hz
                </button>
              ))}
            </div>
          )}
          {project.id === 'broagent' && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setRagConfidence((prev) => +(prev === 94.2 ? 98.4 : 94.2).toFixed(1))}
                className="px-2.5 py-1 rounded bg-white/[0.06] text-[#38bdf8]"
              >
                Toggle Graph RAG
              </button>
            </div>
          )}
          {project.id === 'qifaya' && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setChestDimension((prev) => (prev >= 110 ? 96 : prev + 4))}
                className="px-2.5 py-1 rounded bg-white/[0.06] text-[#e2b17a]"
              >
                Cycle Size Matrix
              </button>
            </div>
          )}
          {project.id === 'lentera' && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPacketRate((prev) => (prev >= 512 ? 128 : prev * 2))}
                className="px-2.5 py-1 rounded bg-white/[0.06] text-[#38bdf8]"
              >
                Burst Transmit
              </button>
            </div>
          )}
          {project.id === 'smartgadget' && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setClockSpeed((prev) => +(prev >= 4.2 ? 2.8 : prev + 0.4).toFixed(1))}
                className="px-2.5 py-1 rounded bg-white/[0.06] text-[#a78bfa]"
              >
                Boost Clock
              </button>
            </div>
          )}
          {project.id === 'koperasiku' && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setDividendRate((prev) => +(prev >= 12 ? 6.5 : prev + 1.0).toFixed(1))}
                className="px-2.5 py-1 rounded bg-white/[0.06] text-[#34d399]"
              >
                Recompute SHU
              </button>
            </div>
          )}
          {project.id === 'pamali' && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setBatteryLevel((prev) => (prev <= 20 ? 100 : prev - 20))}
                className="px-2.5 py-1 rounded bg-white/[0.06] text-[#b8906f]"
              >
                Replace Battery
              </button>
            </div>
          )}
        </div>

        <div className="text-[11px] text-[#827e77]">
          <span>METRIC GROUNDED IN PRODUCTION BEHAVIOR</span>
        </div>
      </div>
    </div>
  );
};
