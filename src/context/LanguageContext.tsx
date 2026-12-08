import React, { useState } from 'react';
import { LanguageContext, fallbackHumanMap } from './languageContextDef';
import type { Language } from './languageContextDef';

const translations: Record<Language, Record<string, string>> = {
  EN: {
    // Nav
    'nav.works': 'Works',
    'nav.about': 'About',
    'nav.capabilities': 'Capabilities',
    'nav.contact': 'Contact',
    'nav.available': 'Available for commissions',

    // Hero
    'hero.title': 'DILFU',
    'hero.role': 'Fullstack Developer & Mobile Developer',
    'hero.intro': 'Engineering digital experiences at the intersection of rigorous software systems and creative direction.',
    'hero.scroll': 'Scroll to explore',
    'hero.learnApproach': 'Learn about approach',

    // About
    'about.label': 'Identity & Approach',
    'about.title': 'Identity & Approach',
    'about.quote': 'Software should be authored like architectural monuments — enduring, minimalist, and intentional.',
    'about.radarTitle': 'INTERACTIVE TOPIC RADAR',
    'about.radarHint': 'Hover over the underlined terms in the biography to inspect engineering architecture.',
    'about.p1': 'I am Dilfu (Alif Pratama) — an independent creative technologist and full-stack software engineer based in Jakarta. I specialize in architecting production web systems, interactive 3D digital environments, and fluid client interfaces.',
    'about.p2': 'My multidisciplinary background bridges Computer Science, Human-Computer Interaction, and Computer Graphics. I lead end-to-end engineering from React 19, TypeScript, Node.js, Supabase, and React Native to interactive WebGL experiences in Three.js.',
    'about.p3': 'Every engagement is approached with deliberate editorial restraint: generous negative space, commanding typography, and uncompromising 60 FPS performance.',
    'about.stat.exp': 'Years Studio Practice',
    'about.stat.projects': 'Platforms & Systems Delivered',
    'about.stat.satisfaction': 'Engineering Precision',
    'about.academic': 'Academic Foundation',
    'about.degree': 'B.S. in Computer Science — State University of Technology (2019 — 2023)',
    'about.focus': 'Specialization in Software Engineering, Human-Computer Interaction, and Computer Graphics.',

    // Projects
    'projects.label': 'Selected Works',
    'projects.title': 'Featured Projects',
    'projects.subtitle': 'A curated collection of web systems, 3D audio workstations, headless e-commerce, and spatial applications.',
    'projects.all': 'All Works',
    'projects.view': 'Inspect Project',
    'projects.live': 'Visit Live Site',
    'projects.source': 'Source Code',
    'projects.specFrame': 'PROJECT SPECIFICATION',
    'projects.inspectArtifact': 'INSPECT ARTIFACT',

    // Skills
    'skills.label': 'Technical Capabilities',
    'skills.title': 'Disciplines & Tools',
    'skills.subtitle': 'A structured taxonomy of engineering languages, distributed runtimes, and mobile app toolchains.',
    'skills.filterPlaceholder': 'Filter taxonomy (e.g. React Native, Three.js)...',

    // Contact
    'contact.label': 'Initiate Contact',
    'contact.title': "Let's create something extraordinary.",
    'contact.subtitle': 'Available for technical leadership, high-impact web applications, and creative technology collaborations. Reach out directly.',
    'contact.directComm': 'Direct Communication',
    'contact.studioStatus': 'Studio Status',
    'contact.responseTime': 'TYPICAL RESPONSE TIME: UNDER 24 HOURS',
    'contact.channels': 'Global Public Channels',
    'contact.name': 'Your Name',
    'contact.namePlaceholder': 'e.g. Elena Rostova',
    'contact.email': 'Email Address',
    'contact.emailPlaceholder': 'name@studio.com',
    'contact.subject': 'Subject',
    'contact.subjectPlaceholder': 'e.g. Architectural Commission / Project Inquiry',
    'contact.message': 'Project Details',
    'contact.messagePlaceholder': 'Tell me about your project, timeline, and vision...',
    'contact.send': 'Send Message',
    'contact.sending': 'Sending...',
    'contact.sent': 'Thank you. Your message has been received.',
    'contact.sentDetail': 'Your inquiry has been received. I will review your requirements and respond within 24–48 hours.',
    'contact.sendAnother': 'Send another inquiry →',
    'contact.copyEmail': 'Copy email address',
    'contact.copied': 'Copied to clipboard',
    'contact.whatsapp': 'WhatsApp',
    'contact.whatsappHandle': 'Direct chat',
    'contact.whatsappText': 'Hi Dilfu, I found your portfolio and would like to discuss a project.',
    'contact.errNameRequired': 'Name is required',
    'contact.errNameShort': 'Name must be at least 2 characters',
    'contact.errEmailRequired': 'Email address required',
    'contact.errEmailInvalid': 'Invalid email address',
    'contact.errSubjectRequired': 'Subject required',
    'contact.errMessageRequired': 'Project brief required',
    'contact.errMessageShort': 'Please provide at least 10 characters',
    'contact.sendError': 'The message could not be sent. Please try again or email directly.',
    'contact.draftReady': 'DIRECT EMAIL DRAFT READY',
    'contact.draftTitle': 'One more step.',
    'contact.draftDetail': 'Your message has not been sent yet. Open the prefilled draft in your email app to deliver it directly.',
    'contact.openDraft': 'Open email draft',
    'contact.backToForm': 'Back to form',
    'contact.outro': 'Build the next dimension with me.',
    'contact.outroSign': 'DILFU — CREATIVE TECHNOLOGIST, JAKARTA',

    // Footer
    'footer.backToTop': 'Back to Top',
    'footer.rights': 'All rights reserved.',
  },
  ID: {
    // Nav
    'nav.works': 'Karya',
    'nav.about': 'Tentang',
    'nav.capabilities': 'Kapabilitas',
    'nav.contact': 'Kontak',
    'nav.available': 'Tersedia untuk proyek terpilih',

    // Hero
    'hero.title': 'DILFU',
    'hero.role': 'Fullstack Developer & Mobile Developer',
    'hero.intro': 'Merancang pengalaman digital di persimpangan disiplin rekayasa perangkat lunak dan arahan kreatif.',
    'hero.scroll': 'Gulir untuk menjelajah',
    'hero.learnApproach': 'Pelajari pendekatan saya',

    // About
    'about.label': 'Identitas & Pendekatan',
    'about.title': 'Identitas & Pendekatan',
    'about.quote': 'Perangkat lunak seharusnya dirancang layaknya karya arsitektur — abadi, minimalis, dan berjiwa.',
    'about.radarTitle': 'RADAR TOPIK INTERAKTIF',
    'about.radarHint': 'Arahkan kursor ke istilah bergaris bawah pada biografi untuk menginspeksi arsitektur rekayasa.',
    'about.p1': 'Saya Dilfu (Alif Pratama) — creative technologist independen dan software engineer full-stack berdomisili di Jakarta. Saya berfokus merancang sistem web yang matang, lingkungan digital 3D interaktif, dan antarmuka dinamis.',
    'about.p2': 'Latar belakang saya menyatukan Ilmu Komputer, Interaksi Manusia & Komputer, serta Grafika Komputer. Saya memimpin rekayasa menyeluruh mulai dari React 19, TypeScript, Node.js, Supabase, dan React Native, hingga pengalaman WebGL interaktif dengan Three.js.',
    'about.p3': 'Setiap karya didekati dengan ketelitian matang: ruang negatif yang lapang, tipografi yang tegas, serta performa mulus tanpa kompromi.',
    'about.stat.exp': 'Tahun Pengalaman Studio',
    'about.stat.projects': 'Platform & Sistem Terselesaikan',
    'about.stat.satisfaction': 'Presisi Rekayasa',
    'about.academic': 'Latar Belakang Pendidikan',
    'about.degree': 'S.Kom. Ilmu Komputer — Universitas Teknologi Negeri (2019 — 2023)',
    'about.focus': 'Spesialisasi: Rekayasa Perangkat Lunak, Interaksi Manusia-Komputer & Grafika Komputer.',

    // Projects
    'projects.label': 'Karya Pilihan',
    'projects.title': 'Proyek Unggulan',
    'projects.subtitle': 'Koleksi terpilih platform perangkat lunak, workstation audio 3D, e-commerce headless, dan aplikasi spasial.',
    'projects.all': 'Semua Karya',
    'projects.view': 'Inspeksi Proyek',
    'projects.live': 'Kunjungi Situs',
    'projects.source': 'Kode Sumber',
    'projects.specFrame': 'SPESIFIKASI PROYEK',
    'projects.inspectArtifact': 'INSPEKSI ARTIFAK',

    // Skills
    'skills.label': 'Kapabilitas Teknis',
    'skills.title': 'Disiplin & Perangkat',
    'skills.subtitle': 'Taksonomi terstruktur dari bahasa rekayasa, runtime terdistribusi, dan toolchain aplikasi mobile.',
    'skills.filterPlaceholder': 'Filter taksonomi (mis. React Native, Three.js)...',

    // Contact
    'contact.label': 'Mulai Komunikasi',
    'contact.title': 'Mari ciptakan sesuatu yang luar biasa.',
    'contact.subtitle': 'Tersedia untuk kepemimpinan teknis, aplikasi web berdampak tinggi, dan kolaborasi creative technology. Hubungi langsung.',
    'contact.directComm': 'Komunikasi Langsung',
    'contact.studioStatus': 'Status Studio',
    'contact.responseTime': 'WAKTU RESPONS BIASA: DI BAWAH 24 JAM',
    'contact.channels': 'Saluran Publik Global',
    'contact.name': 'Nama Anda',
    'contact.namePlaceholder': 'mis. Budi Santoso',
    'contact.email': 'Alamat Email',
    'contact.emailPlaceholder': 'nama@studio.com',
    'contact.subject': 'Subjek',
    'contact.subjectPlaceholder': 'mis. Diskusi Arsitektur / Pertanyaan Proyek',
    'contact.message': 'Rincian Proyek',
    'contact.messagePlaceholder': 'Ceritakan tentang visi, batas waktu, dan sasaran proyek Anda...',
    'contact.send': 'Kirim Pesan',
    'contact.sending': 'Mengirim...',
    'contact.sent': 'Terima kasih. Pesan Anda telah terkirim.',
    'contact.sentDetail': 'Pertanyaan Anda telah kami terima. Saya akan meninjau kebutuhan Anda dan merespons dalam 24–48 jam.',
    'contact.sendAnother': 'Kirim pertanyaan lain →',
    'contact.copyEmail': 'Salin alamat email',
    'contact.copied': 'Tersalin ke papan klip',
    'contact.whatsapp': 'WhatsApp',
    'contact.whatsappHandle': 'Chat langsung',
    'contact.whatsappText': 'Halo Dilfu, saya menemukan portofolio Anda dan ingin berdiskusi tentang proyek.',
    'contact.errNameRequired': 'Nama wajib diisi',
    'contact.errNameShort': 'Nama minimal 2 karakter',
    'contact.errEmailRequired': 'Alamat email wajib diisi',
    'contact.errEmailInvalid': 'Alamat email tidak valid',
    'contact.errSubjectRequired': 'Subjek wajib diisi',
    'contact.errMessageRequired': 'Rincian proyek wajib diisi',
    'contact.errMessageShort': 'Mohon isi minimal 10 karakter',
    'contact.sendError': 'Pesan tidak dapat dikirim. Silakan coba lagi atau kirim email langsung.',
    'contact.draftReady': 'DRAF EMAIL LANGSUNG SIAP',
    'contact.draftTitle': 'Satu langkah lagi.',
    'contact.draftDetail': 'Pesan Anda belum terkirim. Buka draf yang sudah terisi di aplikasi email Anda untuk mengirimkannya langsung.',
    'contact.openDraft': 'Buka draf email',
    'contact.backToForm': 'Kembali ke formulir',
    'contact.outro': 'Bangun dimensi berikutnya bersama saya.',
    'contact.outroSign': 'DILFU — CREATIVE TECHNOLOGIST, JAKARTA',

    // Footer
    'footer.backToTop': 'Kembali ke Atas',
    'footer.rights': 'Hak cipta dilindungi.',
  },
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('dilfu_editorial_lang') as Language;
      if (saved === 'EN' || saved === 'ID') return saved;
    }
    return 'EN';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('dilfu_editorial_lang', lang);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'EN' ? 'ID' : 'EN');
  };

  const t = (key: string): string => {
    const langDict = translations[language];
    if (langDict && langDict[key]) return langDict[key];
    const enDict = translations.EN;
    if (enDict && enDict[key]) return enDict[key];
    return fallbackHumanMap[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
