import type { Language } from '../context/languageContextDef';

/**
 * Localized, interaction-aware About content.
 *
 * Paragraphs are stored as segments so specific phrases can be rendered as
 * interactive "inspectable" terms (hover to reveal the topic inspector)
 * while keeping full EN/ID localization — no hardcoded English in the UI.
 */

export type TopicKey = 'fullstack' | 'hci' | 'webgl' | 'performance';

export interface NarrativeSegment {
  text: string;
  topic?: TopicKey;
}

export interface TopicContent {
  label: string;
  category: string;
  details: string;
  stack: string[];
}

export interface MetricDetail {
  value: string;
  /** Numeric portion used by the count-up animation. */
  numeric: number;
  suffix: string;
  labelKey: string;
  subtitle: string;
  description: string;
  icon: 'layers' | 'cpu' | 'check';
}

export interface AboutContent {
  paragraphs: NarrativeSegment[][];
  topics: Record<TopicKey, TopicContent>;
  metrics: MetricDetail[];
}

export const aboutContent: Record<Language, AboutContent> = {
  EN: {
    paragraphs: [
      [
        { text: 'I am Dilfu (Alif Pratama) — an independent creative technologist and ' },
        { text: 'full-stack software engineer', topic: 'fullstack' },
        { text: ' based in Jakarta, specializing in crafting bespoke web architectures and fluid interactive interfaces.' },
      ],
      [
        { text: 'My background bridges ' },
        { text: 'Human-Computer Interaction and Computer Graphics', topic: 'hci' },
        { text: '. I architect end-to-end cloud platforms with React 19, TypeScript, Node.js, and Supabase, alongside real-time ' },
        { text: 'Three.js 3D WebGL experiences', topic: 'webgl' },
        { text: '.' },
      ],
      [
        { text: 'Every engagement is approached with quiet precision: generous negative space, uncompromising typography, and ' },
        { text: 'relentless 60 FPS performance', topic: 'performance' },
        { text: '.' },
      ],
    ],
    topics: {
      fullstack: {
        label: 'Enterprise Full-Stack',
        category: 'Systems Architecture',
        details:
          'Building high-throughput APIs, distributed microservices, and reactive data streams with Node.js, TypeScript, and Supabase.',
        stack: ['React 19', 'TypeScript', 'Node.js', 'Supabase', 'PostgreSQL'],
      },
      hci: {
        label: 'HCI & Computer Graphics',
        category: 'Academic Foundation',
        details:
          'Formal B.S. in Computer Science with specialization in human perception, tactile digital feedback, and visual choreography.',
        stack: ['Spatial Interaction', 'Ergonomics', 'Computer Graphics', 'Shaders'],
      },
      webgl: {
        label: 'Three.js & WebGL 2.0',
        category: 'Spatial Computation',
        details:
          'Designing GPU-accelerated 3D coordinate trajectories, custom physical materials, and mathematical kinematic curves.',
        stack: ['Three.js', 'React Three Fiber', 'GLSL', 'WebGL 2.0'],
      },
      performance: {
        label: 'Relentless 60 FPS',
        category: 'Engineering Rigor',
        details:
          'Sub-second initial paint times, zero layout shifts, requestAnimationFrame debouncing, and lightweight GPU draw calls.',
        stack: ['Lighthouse 98+', 'Performance Profiling', 'Web Vitals'],
      },
    },
    metrics: [
      {
        value: '04+',
        numeric: 4,
        suffix: '+',
        labelKey: 'about.stat.exp',
        subtitle: '2021 — 2026 Journey',
        description:
          'Progressing from full-stack web developer to senior creative technologist, leading ambitious digital projects.',
        icon: 'layers',
      },
      {
        value: '25+',
        numeric: 25,
        suffix: '+',
        labelKey: 'about.stat.projects',
        subtitle: 'Production Releases',
        description:
          '14 commercial client web platforms, 6 open-source packages, and 5 interactive 3D WebGL experiences.',
        icon: 'cpu',
      },
      {
        value: '100%',
        numeric: 100,
        suffix: '%',
        labelKey: 'about.stat.satisfaction',
        subtitle: 'Engineering Standard',
        description:
          'Relentless focus on code quality, strict TypeScript, responsive mobile touch targets, and accessible WCAG criteria.',
        icon: 'check',
      },
    ],
  },
  ID: {
    paragraphs: [
      [
        { text: 'Saya Dilfu (Alif Pratama) — creative technologist independen dan ' },
        { text: 'software engineer full-stack', topic: 'fullstack' },
        { text: ' yang berdomisili di Jakarta, berfokus merancang arsitektur web bespoke dan antarmuka interaktif yang fluid.' },
      ],
      [
        { text: 'Latar belakang saya menyatukan ' },
        { text: 'Interaksi Manusia-Komputer dan Grafika Komputer', topic: 'hci' },
        { text: '. Saya merancang platform cloud menyeluruh dengan React 19, TypeScript, Node.js, dan Supabase, bersama pengalaman ' },
        { text: '3D WebGL real-time dengan Three.js', topic: 'webgl' },
        { text: '.' },
      ],
      [
        { text: 'Setiap karya didekati dengan ketelitian matang: ruang negatif yang lapang, tipografi tanpa kompromi, dan ' },
        { text: 'performa konsisten 60 FPS', topic: 'performance' },
        { text: '.' },
      ],
    ],
    topics: {
      fullstack: {
        label: 'Full-Stack Enterprise',
        category: 'Arsitektur Sistem',
        details:
          'Membangun API berthroughput tinggi, microservices terdistribusi, dan data stream reaktif dengan Node.js, TypeScript, dan Supabase.',
        stack: ['React 19', 'TypeScript', 'Node.js', 'Supabase', 'PostgreSQL'],
      },
      hci: {
        label: 'IMK & Grafika Komputer',
        category: 'Fondasi Akademik',
        details:
          'Gelar S.Kom. Ilmu Komputer dengan spesialisasi persepsi manusia, umpan balik digital taktil, dan koreografi visual.',
        stack: ['Interaksi Spasial', 'Ergonomi', 'Grafika Komputer', 'Shader'],
      },
      webgl: {
        label: 'Three.js & WebGL 2.0',
        category: 'Komputasi Spasial',
        details:
          'Merancang trajektori koordinat 3D terakselerasi GPU, material fisik kustom, dan kurva kinematika matematis.',
        stack: ['Three.js', 'React Three Fiber', 'GLSL', 'WebGL 2.0'],
      },
      performance: {
        label: 'Konsisten 60 FPS',
        category: 'Ketelitian Rekayasa',
        details:
          'Waktu paint awal di bawah satu detik, nol layout shift, requestAnimationFrame debouncing, dan draw call GPU yang ringan.',
        stack: ['Lighthouse 98+', 'Profiling Performa', 'Web Vitals'],
      },
    },
    metrics: [
      {
        value: '04+',
        numeric: 4,
        suffix: '+',
        labelKey: 'about.stat.exp',
        subtitle: 'Perjalanan 2021 — 2026',
        description:
          'Berkembang dari full-stack web developer menjadi senior creative technologist yang memimpin proyek digital ambisius.',
        icon: 'layers',
      },
      {
        value: '25+',
        numeric: 25,
        suffix: '+',
        labelKey: 'about.stat.projects',
        subtitle: 'Rilis Produksi',
        description:
          '14 platform web klien komersial, 6 paket open-source, dan 5 pengalaman 3D WebGL interaktif.',
        icon: 'cpu',
      },
      {
        value: '100%',
        numeric: 100,
        suffix: '%',
        labelKey: 'about.stat.satisfaction',
        subtitle: 'Standar Rekayasa',
        description:
          'Fokus tanpa kompromi pada kualitas kode, TypeScript ketat, target sentuh mobile yang responsif, dan kriteria aksesibilitas WCAG.',
        icon: 'check',
      },
    ],
  },
};
