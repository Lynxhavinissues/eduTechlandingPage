import React, { useEffect, useState } from 'react';
import './landingPageForAds.css';

const TIMELINE_STEPS = [
  {
    id: 1,
    headerLabel: 'HOUR 01 — API',
    icon: 'api',
    title: 'API Foundations',
    description: 'Connect the building blocks and learn how APIs enable AI applications.',
    timeLabel: '10:00 – 11:00 AM',
    headerBg: 'bg-light-primary text-light-on-primary',
    iconColor: 'text-light-on-primary',
    connectorBg: 'bg-light-primary',
    statusTitle: 'HOUR 01 — API: Connecting endpoints & request payloads',
    pct: '20%',
    progressLabel: 'STEP 1 OF 5 (20%)',
  },
  {
    id: 2,
    headerLabel: 'HOUR 02 — LLM',
    icon: 'psychology',
    title: 'LLM Brain',
    description: 'Integrate a Large Language Model and understand how it powers your AI Twin.',
    timeLabel: '11:00 – 12:00 PM',
    headerBg: 'bg-light-tertiary text-light-on-tertiary',
    iconColor: 'text-light-on-tertiary',
    connectorBg: 'bg-light-tertiary',
    statusTitle: 'HOUR 02 — LLM: Integrating language model reasoning & persona',
    pct: '40%',
    progressLabel: 'STEP 2 OF 5 (40%)',
  },
  {
    id: 3,
    headerLabel: 'HOUR 03 — RAG',
    icon: 'database',
    title: 'Memory & RAG',
    description: 'Connect knowledge and context using Retrieval-Augmented Generation.',
    timeLabel: '12:00 – 1:00 PM',
    headerBg: 'bg-light-secondary text-light-on-secondary',
    iconColor: 'text-light-on-secondary',
    connectorBg: 'bg-light-secondary',
    statusTitle: 'HOUR 03 — RAG: Wiring personal knowledge & retrieval context',
    pct: '60%',
    progressLabel: 'STEP 3 OF 5 (60%)',
  },
  {
    id: 4,
    headerLabel: 'HOUR 04 — AGENT',
    icon: 'deployed_code',
    title: 'Agent + Deploy',
    description: 'Build your AI Agent and deploy your creation.',
    timeLabel: '1:00 – 2:00 PM',
    headerBg: 'bg-light-success text-light-on-success',
    iconColor: 'text-light-on-success',
    connectorBg: 'bg-light-success',
    statusTitle: 'HOUR 04 — AGENT + DEPLOY: Packaging & shipping to a live URL',
    pct: '80%',
    progressLabel: 'STEP 4 OF 5 (80%)',
  },
  {
    id: 5,
    isMilestone: true,
    headerLabel: 'MILESTONE',
    icon: 'celebration',
    badgeLabel: '2:00 PM',
    title: 'YOUR AI TWIN IS LIVE!',
    description: 'Shareable link, live persona, ready to demo.',
    footerLabel: 'STATUS: DEPLOYED',
    statusTitle: 'YOUR AI TWIN IS LIVE! Ready to chat, demonstrate & share',
    pct: '100%',
    progressLabel: 'COMPLETE (100%)',
  },
];

const COMPARISON_ROWS = [
  {
    before: 'Instead of only watching AI tutorials',
    after: 'Build a working AI project.',
    icon: 'check_circle',
    afterBg: 'bg-green-tint',
  },
  {
    before: 'Instead of simply using AI tools',
    after: 'Understand how AI systems connect.',
    icon: 'hub',
    afterBg: 'bg-blue-tint',
  },
  {
    before: 'Instead of stopping at development',
    after: 'Deploy your AI Twin LIVE.',
    icon: 'rocket_launch',
    afterBg: 'bg-yellow-tint',
  },
];

const OUTCOMES = [
  {
    icon: 'smart_toy',
    iconBg: 'bg-light-primary text-light-on-primary',
    title: 'YOUR OWN AI TWIN',
    description: 'A personalised AI application that represents your configured identity and knowledge.',
    footerLabel: 'CUSTOM PERSONA',
    footerIcon: 'verified',
  },
  {
    icon: 'terminal',
    iconBg: 'bg-light-tertiary text-light-on-tertiary',
    title: 'REAL AI DEVELOPMENT EXPERIENCE',
    description: 'Hands-on exposure to APIs, LLMs, RAG and AI Agents.',
    footerLabel: 'FULL AI STACK',
    footerIcon: 'code',
  },
  {
    icon: 'cloud_upload',
    iconBg: 'bg-light-success text-light-on-success',
    title: 'DEPLOYMENT EXPERIENCE',
    description: 'Understand how to take your creation from development to a live application.',
    footerLabel: 'SHIPPED TO WEB',
    footerIcon: 'public',
  },
  {
    icon: 'present_to_all',
    iconBg: 'bg-light-secondary text-light-on-secondary',
    title: 'A PROJECT TO SHOW',
    description: 'A practical project that you can demonstrate and discuss.',
    footerLabel: 'DEMO-READY',
    footerIcon: 'arrow_forward',
  },
];

const STUDENT_REASONS = [
  {
    colSpan: 'lg:col-span-2',
    bg: 'bg-light-primary',
    textColor: 'text-light-on-primary',
    icon: 'construction',
    text: 'Learn by doing, not just watching.',
  },
  {
    colSpan: 'lg:col-span-2',
    bg: 'bg-blue-tint',
    textColor: 'text-light-on-surface',
    icon: 'schema',
    text: 'Understand how modern AI applications are built.',
  },
  {
    colSpan: 'lg:col-span-2',
    bg: 'bg-green-tint',
    textColor: 'text-light-on-surface',
    icon: 'route',
    text: 'Experience the complete development journey.',
  },
  {
    colSpan: 'lg:col-span-3',
    bg: 'bg-red-tint',
    textColor: 'text-light-on-surface',
    icon: 'bolt',
    text: 'Turn AI curiosity into practical skills.',
  },
  {
    colSpan: 'lg:col-span-3',
    bg: 'bg-light-surface-container-lowest',
    textColor: 'text-light-on-surface',
    icon: 'star',
    text: 'Create something you can proudly demonstrate.',
  },
];

const TARGET_AUDIENCE = [
  { icon: 'school', bg: 'bg-light-primary text-light-on-primary', text: 'College students curious about AI.' },
  { icon: 'explore', bg: 'bg-light-success text-light-on-success', text: 'Beginners who want practical AI experience.' },
  { icon: 'code', bg: 'bg-light-tertiary text-light-on-tertiary', text: 'Developers interested in LLM applications.' },
  { icon: 'build', bg: 'bg-light-secondary text-light-on-secondary', text: 'Students who want to build real-world projects.' },
  { icon: 'bolt', bg: 'bg-light-primary text-light-on-primary', text: 'Anyone excited to explore AI development.' },
];

const INITIAL_FORM_DATA = {
  fullName: '',
  email: '',
  phone: '',
  college: '',
  yearOfStudy: '',
  department: '',
  codingExperience: '',
  buildGoal: '',
  consent: false,
};

function getRegisteredList() {
  try {
    return JSON.parse(localStorage.getItem('skillacross_ai_twin_registrations') || '[]');
  } catch {
    return [];
  }
}

function saveRegisteredEntry(email, phone) {
  try {
    const list = getRegisteredList();
    list.push({ email: email.toLowerCase(), phone, ts: Date.now() });
    localStorage.setItem('skillacross_ai_twin_registrations', JSON.stringify(list));
  } catch {
    // Ignore storage errors in sandboxed iframes
  }
}

export default function LandingPageForAds() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Build Your Own AI Twin in 4 Hours | SkillAcross × Kōdefaber';

    const fontLinks = [
      'https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@700;800;900&family=Commissioner:wght@400;500;600;700&family=Spline+Sans+Mono:wght@600;700&display=swap',
      'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block',
    ].map((href) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      document.head.appendChild(link);
      return link;
    });

    const bodyClasses = [
      'bg-light-surface',
      'text-light-on-surface',
      'font-body',
      'antialiased',
      'selection:bg-light-primary',
      'selection:text-light-on-primary',
    ];
    document.body.classList.add(...bodyClasses);

    return () => {
      document.title = prevTitle;
      document.body.classList.remove(...bodyClasses);
      fontLinks.forEach((link) => link.remove());
    };
  }, []);

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  const activeStepInfo =
    TIMELINE_STEPS.find((step) => step.id === currentStep) || TIMELINE_STEPS[0];

  const handleStepThrough = () => {
    setCurrentStep((prev) => (prev >= 5 ? 1 : prev + 1));
  };

  const handleFieldChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    const trimmed = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      college: formData.college.trim(),
      yearOfStudy: formData.yearOfStudy,
      department: formData.department.trim(),
      codingExperience: formData.codingExperience,
      buildGoal: formData.buildGoal.trim(),
      consent: formData.consent,
    };

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email);
    const digitsOnly = trimmed.phone.replace(/\D/g, '');
    const phoneValid = digitsOnly.length >= 10 && digitsOnly.length <= 15;

    const nextErrors = {
      fullName: !trimmed.fullName,
      email: !emailValid,
      phone: !phoneValid,
      college: !trimmed.college,
      yearOfStudy: !trimmed.yearOfStudy,
      department: !trimmed.department,
      codingExperience: !trimmed.codingExperience,
      consent: !trimmed.consent,
    };

    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    const existing = getRegisteredList();
    const isDuplicate = existing.some(
      (item) => item.email === trimmed.email.toLowerCase() || item.phone === digitsOnly
    );
    if (isDuplicate) {
      setFeedback('A registration with this email or phone number has already been submitted from this browser.');
      return;
    }

    const endpoint =
      import.meta.env.VITE_FORM_ENDPOINT ||
      (typeof window !== 'undefined' ? window.SKILLACROSS_FORM_ENDPOINT : '') ||
      '';
    if (!endpoint) {
      console.warn('VITE_FORM_ENDPOINT is not configured.');
      setFeedback('Registration is temporarily unavailable. Please try again later.');
      return;
    }

    const payload = {
      ...trimmed,
      workshop: 'SkillAcross × Kōdefaber AI Twin Workshop',
      schedule: 'Saturday, 12 December 2026 | 10:00 AM – 2:00 PM',
    };

    const isGoogleAppsScript = endpoint.includes('script.google.com');

    setIsSubmitting(true);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: isGoogleAppsScript
          ? { 'Content-Type': 'text/plain;charset=utf-8' }
          : { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Submission failed');
      if (isGoogleAppsScript) {
        const result = await res.json().catch(() => ({ ok: true }));
        if (result && result.ok === false) {
          throw new Error(result.error || 'Submission failed');
        }
      }
      saveRegisteredEntry(trimmed.email, digitsOnly);
      setIsRegistered(true);
    } catch {
      setFeedback('We could not reach the registration server. Please try again in a moment.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-primary selection:text-light-on-primary">
        <div
          className="min-h-[1024px] flex flex-col pb-20 md:pb-0"
          data-stitch-vh="min-h-[1024px]===min-h-screen"
        >
          {/* Top Navigation Bar (Focused, Zero Distractions) */}
          <header className="sticky top-0 z-40 bg-light-surface border-b-2 border-light-outline">
            <div className=" px-gutter-md md:px-gutter-xl py-3.5 flex items-center justify-between gap-4">
              <a
                href="#top"
                className="flex items-center gap-2.5 group"
                aria-label="SkillAcross and Kodefaber Home"
              >
                <img
                  src="/skillacrosslogo.svg"
                  alt="SkillAcross"
                  className="h-8 w-auto object-contain"
                />
                <span
                  className="font-mono text-label-sm text-light-on-surface-variant"
                  data-design-text-token="label-sm"
                  aria-hidden="true"
                >
                  ×
                </span>
                <img
                  src="/kodefaber-logo.svg"
                  alt="Kōdefaber"
                  className="h-7 w-auto object-contain"
                />
              </a>

              <div className="flex items-center gap-3">
                <div className="hidden sm:inline-flex items-center gap-2 bg-light-surface-container-lowest border-2 border-light-outline rounded-full px-3.5 py-1.5 font-mono tabular-nums">
                  <span className="w-2.5 h-2.5 rounded-full bg-light-success border border-light-outline" />
                  <span className="text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                    SAT, 12 DEC 2026
                  </span>
                </div>
                <a
                  href="#register"
                  data-component-id="button-primary-compact"
                  data-component-type="button"
                  data-component-variant="primary"
                  className="brutal-btn inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary border-2 border-light-outline rounded px-4 py-2 md:px-5 md:py-2.5 font-label transition-transform duration-press ease-press"
                >
                  <span className="text-label-lg" data-design-text-token="label-lg">
                    RESERVE MY SPOT →
                  </span>
                </a>
              </div>
            </div>
          </header>

          <main id="top" className="flex-1">
            {/* 1. HERO SECTION */}
            <section className="relative overflow-hidden border-b-2 border-light-outline bg-light-surface">
              <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Left Hero Copy */}
                <div className="lg:col-span-7 flex flex-col items-start gap-6">
                  <span
                    data-component-id="badge-status"
                    data-component-type="badge"
                    data-component-variant="status"
                    role="status"
                    className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary border-2 border-light-outline rounded-full px-4 py-1.5 font-mono brutal-shadow"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-vibrant-red border border-bold-black" />
                    <span className="text-label-sm" data-design-text-token="label-sm">
                      LIVE AI BUILDING WORKSHOP
                    </span>
                  </span>

                  <h1
                    className="font-headline text-display-xl-mobile md:text-display-xl text-light-on-surface text-balance uppercase"
                    data-design-text-token="display-xl"
                  >
                    WHAT IF YOUR AI COULD{' '}
                    <span className="highlight-word bg-light-primary text-light-on-primary">THINK,</span>{' '}
                    <span className="highlight-word bg-light-tertiary text-light-on-tertiary">TALK</span>{' '}
                    &amp;{' '}
                    <span className="highlight-word bg-light-success text-light-on-success">RESPOND</span>{' '}
                    LIKE YOU?
                  </h1>

                  <div className="flex flex-col gap-3 max-w-prose">
                    <p
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Build Your Own AI Twin. Deploy It. Make It LIVE.
                    </p>
                    <p
                      className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                      data-design-text-token="body-lg"
                    >
                      Stop just exploring AI tools. Learn how AI systems actually work by building your own personalised AI Twin in one action-packed afternoon.
                    </p>
                  </div>

                  {/* 3 Bold Feature Labels */}
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className="inline-flex items-center gap-1.5 bg-yellow-tint text-light-on-surface border-2 border-light-outline rounded-sm px-3.5 py-1.5 font-mono text-mono-md brutal-shadow"
                      data-design-text-token="mono-md"
                    >
                      <span className="material-symbols-outlined text-light-on-surface" aria-hidden="true">
                        schedule
                      </span>
                      4 HOURS.
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 bg-blue-tint text-light-on-surface border-2 border-light-outline rounded-sm px-3.5 py-1.5 font-mono text-mono-md brutal-shadow"
                      data-design-text-token="mono-md"
                    >
                      <span className="material-symbols-outlined text-light-on-surface" aria-hidden="true">
                        face
                      </span>
                      ONE AI TWIN.
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 bg-green-tint text-light-on-surface border-2 border-light-outline rounded-sm px-3.5 py-1.5 font-mono text-mono-md brutal-shadow"
                      data-design-text-token="mono-md"
                    >
                      <span className="material-symbols-outlined text-light-on-surface" aria-hidden="true">
                        code
                      </span>
                      BUILT BY YOU.
                    </span>
                  </div>

                  {/* Date & Time Strip */}
                  <div className="w-full sm:w-auto inline-flex flex-wrap items-center gap-3 bg-light-surface-container-lowest border-2 border-light-outline rounded px-4 py-3 brutal-shadow tabular-nums">
                    <span className="material-symbols-outlined text-light-on-surface" aria-hidden="true">
                      calendar_month
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface" data-design-text-token="mono-md">
                      Saturday, 12 December 2026 | 10:00 AM – 2:00 PM
                    </span>
                  </div>

                  {/* Hero CTAs & Offline Location */}
                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <a
                      href="#register"
                      data-component-id="button-primary"
                      data-component-type="button"
                      data-component-variant="primary"
                      className="brutal-btn inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary border-2 border-light-outline rounded px-6 py-3.5 font-label transition-transform duration-press ease-press"
                    >
                      <span className="text-label-lg" data-design-text-token="label-lg">
                        RESERVE MY SPOT →
                      </span>
                    </a>
                    <div className="brutal-shadow bg-light-surface-container-lowest border-2 border-light-outline rounded px-4 py-3 max-w-sm flex flex-col gap-1">
                      <span
                        className="font-label text-label-lg text-light-on-surface-variant"
                        data-design-text-token="label-lg"
                      >
                        Offline location
                      </span>
                      <span
                        className="font-mono text-label-sm text-light-on-surface leading-snug"
                        data-design-text-token="label-sm"
                      >
                        3rd Floor, Chandra Towers, No 23, Rajaji Rd, West Tambaram, Tambaram, Tamil Nadu 600045
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Hero Browser-Window Visual */}
                <div className="lg:col-span-5">
                  <article
                    data-component-id="card-elevated"
                    data-component-type="card"
                    data-component-variant="elevated"
                    className="brutal-shadow-lg bg-light-surface-container-lowest border-2 border-light-outline rounded-lg overflow-hidden flex flex-col"
                  >
                    <div className="flex items-center justify-between px-4 py-3 bg-light-primary border-b-2 border-light-outline">
                      <div className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 rounded-full bg-vibrant-red border-2 border-bold-black" />
                        <span className="w-3.5 h-3.5 rounded-full bg-warm-cream border-2 border-bold-black" />
                        <span className="w-3.5 h-3.5 rounded-full bg-vivid-green border-2 border-bold-black" />
                      </div>
                      <div
                        className="bg-light-surface-container-lowest border-2 border-light-outline rounded-full px-3 py-0.5 font-mono text-label-sm text-light-on-surface"
                        data-design-text-token="label-sm"
                      >
                        ai-twin.live
                      </div>
                      <span className="font-mono text-label-sm text-light-on-primary" data-design-text-token="label-sm">
                        4 HRS
                      </span>
                    </div>

                    <div className="relative bg-warm-cream border-b-2 border-light-outline">
                      <img
                        src="/aitwin.svg"
                        alt="Student building an interactive AI digital twin on a laptop"
                        className="w-full aspect-[4/3] object-cover block"
                      />
                    </div>

                    <div className="p-5 bg-light-surface-container-lowest flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-mono text-label-sm text-light-on-surface-variant uppercase"
                          data-design-text-token="label-sm"
                        >
                          WORKSHOP THEME
                        </span>
                        <span
                          className="inline-flex items-center gap-1.5 bg-green-tint text-light-on-surface border border-light-outline rounded-full px-2.5 py-0.5 font-mono text-label-sm"
                          data-design-text-token="label-sm"
                        >
                          <span className="w-2 h-2 rounded-full bg-light-success" />
                          HANDS-ON BUILD
                        </span>
                      </div>
                      <p className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">
                        What Would Your AI Clone Say About You?
                      </p>
                      <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                        Build Your Own Digital Twin in Just 4 Hours.
                      </p>
                    </div>
                  </article>
                </div>
              </div>

              <div className="flex justify-center pb-5 -mt-2">
                <a
                  href="#register"
                  className="capsule-dim-glow inline-flex items-center justify-center bg-[#DACC00] text-white font-label font-bold text-sm px-4 py-[10px] rounded-[70px]"
                >
                  Fill the form
                </a>
              </div>
            </section>

            {/* REGISTRATION SECTION — MOST IMPORTANT */}
            <section id="register" className="border-b-2 border-light-outline bg-light-secondary">
              <div className="max-w-5xl mx-auto px-gutter-md md:px-gutter-xl py-14 md:py-20 flex flex-col gap-8">
                <div className="flex flex-col gap-4 items-center text-center">
                  <span
                    className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary border-2 border-light-outline rounded-full px-4 py-1 font-mono text-label-sm brutal-shadow"
                    data-design-text-token="label-sm"
                  >
                    LIMITED STUDENT SEATS • SAT, 12 DEC 2026
                  </span>
                  <h2
                    className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-secondary text-balance uppercase"
                    data-design-text-token="display-lg"
                  >
                    YOUR AI TWIN STARTS HERE.
                  </h2>
                  <p
                    className="font-body text-body-lg text-light-on-secondary text-pretty max-w-2xl"
                    data-design-text-token="body-lg"
                  >
                    Four hours from now, you could be looking at an AI application you built yourself. Don&apos;t miss the opportunity to experience AI development hands-on.
                  </p>
                </div>

                {/* Browser-Window Registration Form Card */}
                <div className="brutal-shadow-lg bg-light-surface-container-lowest border-2 border-light-outline rounded-lg overflow-hidden">
                  <div className="px-4 sm:px-5 py-3 bg-light-primary border-b-2 border-light-outline flex items-center justify-between gap-2 sm:gap-4">
                    <div className="hidden sm:flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-vibrant-red border border-bold-black" />
                      <span className="w-3 h-3 rounded-full bg-warm-cream border border-bold-black" />
                      <span className="w-3 h-3 rounded-full bg-vivid-green border border-bold-black" />
                    </div>
                    <span className="font-mono text-label-sm text-light-on-primary uppercase" data-design-text-token="label-sm">
                      STUDENT ENROLLMENT FORM
                    </span>
                    <span
                      className="font-mono text-label-sm text-light-on-primary tabular-nums"
                      data-design-text-token="label-sm"
                    >
                      10:00 AM – 2:00 PM
                    </span>
                  </div>

                  {!isRegistered ? (
                    <form onSubmit={handleSubmit} noValidate className="p-6 md:p-8 flex flex-col gap-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* 1. Full Name */}
                        <label
                          data-component-id="input-field-text"
                          data-component-type="input-field"
                          data-component-variant="text"
                          className="flex flex-col gap-1.5"
                        >
                          <span data-design-text-token="label-lg" className="font-label text-label-lg text-light-on-surface">
                            Full Name *
                          </span>
                          <input
                            id="fullName"
                            name="fullName"
                            type="text"
                            required
                            value={formData.fullName}
                            onChange={handleFieldChange}
                            aria-invalid={errors.fullName ? 'true' : 'false'}
                            placeholder="e.g. Ananya Verma"
                            className="w-full bg-light-surface text-light-on-surface border-2 border-light-outline rounded px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-tertiary"
                          />
                          {errors.fullName && (
                            <span
                              className="font-mono text-label-sm text-light-error"
                              role="alert"
                              data-design-text-token="label-sm"
                            >
                              Please enter your full name.
                            </span>
                          )}
                        </label>

                        {/* 2. Email Address */}
                        <label
                          data-component-id="input-field-icon"
                          data-component-type="input-field"
                          data-component-variant="with-icon"
                          className="flex flex-col gap-1.5"
                        >
                          <span data-design-text-token="label-lg" className="font-label text-label-lg text-light-on-surface">
                            Email Address *
                          </span>
                          <div className="relative flex items-center">
                            <span
                              aria-hidden="true"
                              className="material-symbols-outlined absolute left-3.5 text-light-on-surface-variant pointer-events-none"
                            >
                              mail
                            </span>
                            <input
                              id="email"
                              name="email"
                              type="email"
                              required
                              inputMode="email"
                              value={formData.email}
                              onChange={handleFieldChange}
                              aria-invalid={errors.email ? 'true' : 'false'}
                              placeholder="you@college.edu"
                              className="w-full bg-light-surface text-light-on-surface border-2 border-light-outline rounded pl-11 pr-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-tertiary"
                            />
                          </div>
                          {errors.email && (
                            <span
                              className="font-mono text-label-sm text-light-error"
                              role="alert"
                              data-design-text-token="label-sm"
                            >
                              Enter a valid email address.
                            </span>
                          )}
                        </label>

                        {/* 3. Mobile / WhatsApp Number */}
                        <label
                          data-component-id="input-field-icon"
                          data-component-type="input-field"
                          data-component-variant="with-icon"
                          className="flex flex-col gap-1.5"
                        >
                          <span data-design-text-token="label-lg" className="font-label text-label-lg text-light-on-surface">
                            Mobile Number / WhatsApp Number *
                          </span>
                          <div className="relative flex items-center">
                            <span
                              aria-hidden="true"
                              className="material-symbols-outlined absolute left-3.5 text-light-on-surface-variant pointer-events-none"
                            >
                              call
                            </span>
                            <input
                              id="phone"
                              name="phone"
                              type="tel"
                              required
                              inputMode="tel"
                              value={formData.phone}
                              onChange={handleFieldChange}
                              aria-invalid={errors.phone ? 'true' : 'false'}
                              placeholder="+91 98765 43210"
                              className="w-full bg-light-surface text-light-on-surface border-2 border-light-outline rounded pl-11 pr-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-tertiary"
                            />
                          </div>
                          {errors.phone && (
                            <span
                              className="font-mono text-label-sm text-light-error"
                              role="alert"
                              data-design-text-token="label-sm"
                            >
                              Enter a valid 10–15 digit phone or WhatsApp number.
                            </span>
                          )}
                        </label>

                        {/* 4. College / University Name */}
                        <label
                          data-component-id="input-field-text"
                          data-component-type="input-field"
                          data-component-variant="text"
                          className="flex flex-col gap-1.5"
                        >
                          <span data-design-text-token="label-lg" className="font-label text-label-lg text-light-on-surface">
                            College / University Name *
                          </span>
                          <input
                            id="college"
                            name="college"
                            type="text"
                            required
                            value={formData.college}
                            onChange={handleFieldChange}
                            aria-invalid={errors.college ? 'true' : 'false'}
                            placeholder="e.g. RV College of Engineering"
                            className="w-full bg-light-surface text-light-on-surface border-2 border-light-outline rounded px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-tertiary"
                          />
                          {errors.college && (
                            <span
                              className="font-mono text-label-sm text-light-error"
                              role="alert"
                              data-design-text-token="label-sm"
                            >
                              Please enter your college or university name.
                            </span>
                          )}
                        </label>

                        {/* 5. Current Year of Study */}
                        <label className="flex flex-col gap-1.5">
                          <span data-design-text-token="label-lg" className="font-label text-label-lg text-light-on-surface">
                            Current Year of Study *
                          </span>
                          <select
                            id="yearOfStudy"
                            name="yearOfStudy"
                            required
                            value={formData.yearOfStudy}
                            onChange={handleFieldChange}
                            aria-invalid={errors.yearOfStudy ? 'true' : 'false'}
                            className="w-full bg-light-surface text-light-on-surface border-2 border-light-outline rounded px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-tertiary"
                          >
                            <option value="">Select your year</option>
                            <option value="1st Year">1st Year</option>
                            <option value="2nd Year">2nd Year</option>
                            <option value="3rd Year">3rd Year</option>
                            <option value="4th Year">4th Year</option>
                            <option value="Postgraduate / Other">Postgraduate / Other</option>
                          </select>
                          {errors.yearOfStudy && (
                            <span
                              className="font-mono text-label-sm text-light-error"
                              role="alert"
                              data-design-text-token="label-sm"
                            >
                              Please select your current year of study.
                            </span>
                          )}
                        </label>

                        {/* 6. Department / Course */}
                        <label
                          data-component-id="input-field-text"
                          data-component-type="input-field"
                          data-component-variant="text"
                          className="flex flex-col gap-1.5"
                        >
                          <span data-design-text-token="label-lg" className="font-label text-label-lg text-light-on-surface">
                            Department / Course *
                          </span>
                          <input
                            id="department"
                            name="department"
                            type="text"
                            required
                            value={formData.department}
                            onChange={handleFieldChange}
                            aria-invalid={errors.department ? 'true' : 'false'}
                            placeholder="e.g. B.Tech Computer Science"
                            className="w-full bg-light-surface text-light-on-surface border-2 border-light-outline rounded px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-tertiary"
                          />
                          {errors.department && (
                            <span
                              className="font-mono text-label-sm text-light-error"
                              role="alert"
                              data-design-text-token="label-sm"
                            >
                              Please enter your department or course.
                            </span>
                          )}
                        </label>
                      </div>

                      {/* 7. Coding Experience */}
                      <fieldset className="flex flex-col gap-2">
                        <legend data-design-text-token="label-lg" className="font-label text-label-lg text-light-on-surface mb-1">
                          Coding Experience *
                        </legend>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {[
                            { value: 'Beginner', hoverBg: 'hover:bg-yellow-tint' },
                            { value: 'Intermediate', hoverBg: 'hover:bg-blue-tint' },
                            { value: 'Advanced', hoverBg: 'hover:bg-green-tint' },
                          ].map((opt) => (
                            <label
                              key={opt.value}
                              className={`flex items-center gap-3 bg-light-surface border-2 border-light-outline rounded px-4 py-3 cursor-pointer ${opt.hoverBg}`}
                            >
                              <input
                                type="radio"
                                name="codingExperience"
                                value={opt.value}
                                required
                                checked={formData.codingExperience === opt.value}
                                onChange={handleFieldChange}
                                className="w-4 h-4 text-bold-black border-2 border-bold-black focus:ring-light-tertiary"
                              />
                              <span className="font-label text-label-lg text-light-on-surface" data-design-text-token="label-lg">
                                {opt.value}
                              </span>
                            </label>
                          ))}
                        </div>
                        {errors.codingExperience && (
                          <span
                            className="font-mono text-label-sm text-light-error"
                            role="alert"
                            data-design-text-token="label-sm"
                          >
                            Please select your coding experience level.
                          </span>
                        )}
                      </fieldset>

                      {/* 8. What do you want to build with AI? (Optional) */}
                      <label className="flex flex-col gap-1.5">
                        <span data-design-text-token="label-lg" className="font-label text-label-lg text-light-on-surface">
                          What do you want to build with AI? (Optional)
                        </span>
                        <textarea
                          id="buildGoal"
                          name="buildGoal"
                          rows={3}
                          value={formData.buildGoal}
                          onChange={handleFieldChange}
                          placeholder="e.g. An AI Twin that answers questions about my coding projects and study notes..."
                          className="w-full bg-light-surface text-light-on-surface border-2 border-light-outline rounded px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-tertiary"
                        />
                      </label>

                      {/* Required Consent Checkbox */}
                      <div className="flex flex-col gap-1.5">
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            id="consent"
                            name="consent"
                            type="checkbox"
                            required
                            checked={formData.consent}
                            onChange={handleFieldChange}
                            aria-invalid={errors.consent ? 'true' : 'false'}
                            className="w-5 h-5 shrink-0 rounded-sm border-2 border-light-outline text-bold-black focus:ring-light-tertiary"
                          />
                          <span className="font-body text-body-md text-light-on-surface" data-design-text-token="body-md">
                            I agree to be contacted regarding this workshop and my registration.
                          </span>
                        </label>
                        {errors.consent && (
                          <span
                            className="font-mono text-label-sm text-light-error"
                            role="alert"
                            data-design-text-token="label-sm"
                          >
                            You must agree to be contacted to complete registration.
                          </span>
                        )}
                      </div>

                      {/* Feedback Banner */}
                      {feedback && (
                        <div
                          className="border-2 border-light-outline rounded-md p-4 bg-yellow-tint text-light-on-surface"
                          role="status"
                        >
                          {feedback}
                        </div>
                      )}

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        data-component-id="button-primary"
                        data-component-type="button"
                        data-component-variant="primary"
                        className="brutal-btn w-full inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary border-2 border-light-outline rounded px-3 sm:px-6 py-3.5 font-label transition-transform duration-press ease-press cursor-pointer disabled:opacity-60"
                      >
                        <span className="text-label-lg" data-design-text-token="label-lg">
                          {isSubmitting ? 'SUBMITTING...' : 'YES! I WANT TO BUILD MY AI TWIN →'}
                        </span>
                      </button>
                    </form>
                  ) : (
                    /* Registration Success View */
                    <div className="p-6 md:p-10 flex flex-col items-center text-center gap-5 bg-green-tint">
                      <div className="w-16 h-16 rounded-full bg-light-success border-2 border-light-outline brutal-shadow flex items-center justify-center">
                        <span className="material-symbols-outlined text-light-on-success" aria-hidden="true">
                          check_circle
                        </span>
                      </div>
                      <h3
                        className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface uppercase"
                        data-design-text-token="headline-lg"
                      >
                        YOU ARE REGISTERED!
                      </h3>
                      <p className="font-body text-body-lg text-light-on-surface max-w-xl text-pretty" data-design-text-token="body-lg">
                        Your seat is reserved. Further joining details and workshop setup instructions will be shared through your registered email and WhatsApp number.
                      </p>
                      <div className="bg-light-surface-container-lowest border-2 border-light-outline rounded-md px-6 py-4 brutal-shadow flex flex-col gap-1 tabular-nums">
                        <span
                          className="font-mono text-label-sm text-light-on-surface-variant uppercase"
                          data-design-text-token="label-sm"
                        >
                          WORKSHOP SCHEDULE
                        </span>
                        <span className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">
                          Saturday, 12 December 2026 | 10:00 AM – 2:00 PM
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* 2. ATTENTION-GRABBING COMPARISON SECTION */}
            <section className="border-b-2 border-light-outline bg-dark-ink text-on-dark-ink">
              <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-14 md:py-20 flex flex-col gap-10">
                <div className="flex flex-col gap-4 max-w-3xl">
                  <span
                    className="inline-flex self-start items-center gap-2 bg-light-primary text-light-on-primary border-2 border-light-outline rounded-full px-3.5 py-1 font-mono text-label-sm"
                    data-design-text-token="label-sm"
                  >
                    NO ENDLESS THEORY
                  </span>
                  <h2
                    className="font-headline text-display-lg-mobile md:text-display-lg text-on-dark-ink text-balance uppercase"
                    data-design-text-token="display-lg"
                  >
                    FOUR HOURS. ONE SATURDAY. SOMETHING REAL TO SHOW.
                  </h2>
                  <p
                    className="font-body text-body-lg text-on-dark-ink text-pretty max-w-prose"
                    data-design-text-token="body-lg"
                  >
                    No endless theory. No boring PPT lectures. Just one afternoon of building, experimenting and deploying your own AI Twin.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {COMPARISON_ROWS.map((row) => (
                    <div
                      key={row.before}
                      className="grid grid-cols-1 md:grid-cols-12 items-stretch gap-3 bg-light-surface text-light-on-surface border-2 border-light-outline rounded-md p-4 md:p-5 brutal-shadow"
                    >
                      <div className="md:col-span-5 flex items-center gap-3 bg-red-tint border-2 border-light-outline rounded-sm px-4 py-3">
                        <span className="material-symbols-outlined text-light-on-surface" aria-hidden="true">
                          close
                        </span>
                        <span className="font-body text-body-md text-light-on-surface" data-design-text-token="body-md">
                          {row.before}
                        </span>
                      </div>
                      <div className="md:col-span-2 flex items-center justify-center">
                        <span
                          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary border-2 border-light-outline font-mono text-mono-md text-light-on-primary"
                          aria-hidden="true"
                        >
                          →
                        </span>
                      </div>
                      <div
                        className={`md:col-span-5 flex items-center gap-3 ${row.afterBg} border-2 border-light-outline rounded-sm px-4 py-3`}
                      >
                        <span className="material-symbols-outlined text-light-on-surface" aria-hidden="true">
                          {row.icon}
                        </span>
                        <span className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">
                          {row.after}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 3. WORKSHOP LEARNING JOURNEY (INTERACTIVE 4-HOUR TIMELINE) */}
            <section id="timeline" className="border-b-2 border-light-outline bg-light-surface dot-grid">
              <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-14 md:py-20 flex flex-col gap-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="flex flex-col gap-3 max-w-2xl">
                    <span
                      className="inline-flex self-start items-center gap-2 bg-blue-tint text-light-on-surface border-2 border-light-outline rounded-full px-3.5 py-1 font-mono text-label-sm"
                      data-design-text-token="label-sm"
                    >
                      4-HOUR BUILD ROADMAP
                    </span>
                    <h2
                      className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance uppercase"
                      data-design-text-token="display-lg"
                    >
                      YOUR AI TWIN. BUILT IN 4 HOURS.
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={handleStepThrough}
                    data-component-id="button-with-icon-secondary"
                    data-component-type="button"
                    data-component-variant="with-icon"
                    className="brutal-btn self-start inline-flex items-center gap-2 bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline rounded px-6 py-3.5 font-label transition-transform duration-press ease-press cursor-pointer"
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      play_arrow
                    </span>
                    <span className="text-label-lg" data-design-text-token="label-lg">
                      STEP THROUGH TIMELINE
                    </span>
                  </button>
                </div>

                {/* Horizontal Timeline Cards */}
                <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 items-stretch">
                  {TIMELINE_STEPS.map((step) => {
                    const isSelected = currentStep === step.id;
                    const outlineStyle = {
                      outline: isSelected ? '3px solid #080808' : 'none',
                      outlineOffset: isSelected ? '2px' : '0px',
                    };

                    if (step.isMilestone) {
                      return (
                        <button
                          key={step.id}
                          type="button"
                          onClick={() => setCurrentStep(step.id)}
                          style={outlineStyle}
                          className="timeline-card brutal-shadow-md brutal-card-hover text-left bg-dark-ink text-on-dark-ink border-2 border-light-outline rounded-md overflow-hidden flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-light-primary md:col-span-2 lg:col-span-1"
                        >
                          <div className="w-full">
                            <div className="px-4 py-2.5 bg-light-success border-b-2 border-light-outline flex items-center justify-between">
                              <span className="font-mono text-label-sm text-light-on-success" data-design-text-token="label-sm">
                                {step.headerLabel}
                              </span>
                              <span className="material-symbols-outlined text-light-on-success" aria-hidden="true">
                                {step.icon}
                              </span>
                            </div>
                            <div className="p-5 flex flex-col gap-3">
                              <span
                                className="inline-flex self-start items-center gap-1.5 bg-light-primary text-light-on-primary border border-light-outline rounded-full px-2.5 py-0.5 font-mono text-label-sm"
                                data-design-text-token="label-sm"
                              >
                                {step.badgeLabel}
                              </span>
                              <h3
                                className="font-headline text-headline-md text-on-dark-ink uppercase"
                                data-design-text-token="headline-md"
                              >
                                {step.title}
                              </h3>
                              <p className="font-body text-body-md text-on-dark-ink" data-design-text-token="body-md">
                                {step.description}
                              </p>
                            </div>
                          </div>
                          <div className="px-5 pb-4">
                            <span className="font-mono text-label-sm text-light-primary" data-design-text-token="label-sm">
                              {step.footerLabel}
                            </span>
                          </div>
                        </button>
                      );
                    }

                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => setCurrentStep(step.id)}
                        style={outlineStyle}
                        className="timeline-card brutal-shadow brutal-card-hover text-left bg-light-surface-container-lowest border-2 border-light-outline rounded-md overflow-hidden flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-light-tertiary"
                      >
                        <div className="w-full">
                          <div
                            className={`px-4 py-2.5 ${step.headerBg} border-b-2 border-light-outline flex items-center justify-between`}
                          >
                            <span className="font-mono text-label-sm tabular-nums" data-design-text-token="label-sm">
                              {step.headerLabel}
                            </span>
                            <span className={`material-symbols-outlined ${step.iconColor}`} aria-hidden="true">
                              {step.icon}
                            </span>
                          </div>
                          <div className="p-5 flex flex-col gap-2">
                            <h3 className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">
                              {step.title}
                            </h3>
                            <p
                              className="font-body text-body-md text-light-on-surface-variant text-pretty"
                              data-design-text-token="body-md"
                            >
                              {step.description}
                            </p>
                          </div>
                        </div>
                        <div className="px-5 pb-4 flex items-center justify-between">
                          <span
                            className="font-mono text-label-sm text-light-on-surface-variant tabular-nums"
                            data-design-text-token="label-sm"
                          >
                            {step.timeLabel}
                          </span>
                          <span
                            className={`timeline-connector hidden lg:inline-block w-6 h-1 ${step.connectorBg} border border-light-outline rounded-full`}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Interactive Progress Bar & Live Status Output */}
                <div className="bg-light-surface-container-lowest border-2 border-light-outline rounded-md p-5 brutal-shadow flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-2.5">
                      <span className="w-3 h-3 rounded-full bg-light-success border border-light-outline" />
                      <span className="font-mono text-mono-md text-light-on-surface" data-design-text-token="mono-md">
                        {activeStepInfo.statusTitle}
                      </span>
                    </div>
                    <span
                      className="font-mono text-label-sm text-light-on-surface-variant tabular-nums"
                      data-design-text-token="label-sm"
                    >
                      {activeStepInfo.progressLabel}
                    </span>
                  </div>
                  <div className="w-full h-3.5 bg-light-surface-container border-2 border-light-outline rounded-full overflow-hidden">
                    <div
                      className="h-full bg-light-primary border-r-2 border-light-outline transition-all duration-timeline-step ease-timeline-step"
                      style={{ width: activeStepInfo.pct }}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 4. WHAT WILL YOU WALK AWAY WITH? */}
            <section className="border-b-2 border-light-outline bg-yellow-tint">
              <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-14 md:py-20 flex flex-col gap-10">
                <div className="flex flex-col gap-3 max-w-3xl">
                  <span
                    className="inline-flex self-start items-center gap-2 bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline rounded-full px-3.5 py-1 font-mono text-label-sm"
                    data-design-text-token="label-sm"
                  >
                    TANGIBLE OUTCOMES
                  </span>
                  <h2
                    className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance uppercase"
                    data-design-text-token="display-lg"
                  >
                    DON&apos;T JUST ATTEND. WALK AWAY WITH SOMETHING YOU BUILT.
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                  {OUTCOMES.map((item) => (
                    <article
                      key={item.title}
                      data-component-id="card-action"
                      data-component-type="card"
                      data-component-variant="action"
                      className="brutal-shadow brutal-card-hover bg-light-surface-container-lowest border-2 border-light-outline rounded-md p-6 flex flex-col justify-between gap-4"
                    >
                      <div className="flex flex-col gap-3">
                        <div
                          className={`w-12 h-12 rounded ${item.iconBg} border-2 border-light-outline flex items-center justify-center`}
                        >
                          <span className="material-symbols-outlined" aria-hidden="true">
                            {item.icon}
                          </span>
                        </div>
                        <h3 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                          {item.title}
                        </h3>
                        <p
                          className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                          data-design-text-token="body-lg"
                        >
                          {item.description}
                        </p>
                      </div>
                      <footer className="pt-3 border-t-2 border-light-surface-container flex items-center justify-between">
                        <span className="font-mono text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                          {item.footerLabel}
                        </span>
                        <span className="material-symbols-outlined text-light-on-surface" aria-hidden="true">
                          {item.footerIcon}
                        </span>
                      </footer>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 5. WHY SHOULD STUDENTS JOIN? */}
            <section className="border-b-2 border-light-outline bg-light-surface">
              <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-14 md:py-20 flex flex-col gap-10">
                <div className="flex flex-col gap-3 max-w-3xl">
                  <span
                    className="inline-flex self-start items-center gap-2 bg-green-tint text-light-on-surface border-2 border-light-outline rounded-full px-3.5 py-1 font-mono text-label-sm"
                    data-design-text-token="label-sm"
                  >
                    BUILT FOR STUDENTS
                  </span>
                  <h2
                    className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance uppercase"
                    data-design-text-token="display-lg"
                  >
                    THE FUTURE BELONGS TO BUILDERS. NOT JUST USERS.
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 items-stretch">
                  {STUDENT_REASONS.map((reason) => (
                    <div
                      key={reason.text}
                      className={`${reason.colSpan} brutal-shadow brutal-card-hover ${reason.bg} border-2 border-light-outline rounded-md p-6 flex flex-col gap-3`}
                    >
                      <span className={`material-symbols-outlined ${reason.textColor}`} aria-hidden="true">
                        {reason.icon}
                      </span>
                      <p className={`font-headline text-title-lg ${reason.textColor}`} data-design-text-token="title-lg">
                        {reason.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 6. WHO SHOULD JOIN? */}
            <section className="border-b-2 border-light-outline bg-blue-tint">
              <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 flex flex-col gap-4 items-start">
                  <span
                    className="inline-flex items-center gap-2 bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline rounded-full px-3.5 py-1 font-mono text-label-sm"
                    data-design-text-token="label-sm"
                  >
                    OPEN TO ALL LEARNERS
                  </span>
                  <h2
                    className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance uppercase"
                    data-design-text-token="display-lg"
                  >
                    IS THIS WORKSHOP FOR YOU?
                  </h2>
                  <p
                    className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                    data-design-text-token="body-lg"
                  >
                    Whether you are writing your first API call or already experimenting with prompts, you will leave with a deployed AI Twin.
                  </p>
                  <a
                    href="#register"
                    data-component-id="button-primary"
                    data-component-type="button"
                    data-component-variant="primary"
                    className="brutal-btn inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary border-2 border-light-outline rounded px-6 py-3.5 font-label transition-transform duration-press ease-press"
                  >
                    <span className="text-label-lg" data-design-text-token="label-lg">
                      RESERVE MY SPOT →
                    </span>
                  </a>
                </div>

                <div className="lg:col-span-7 flex flex-col gap-3.5">
                  {TARGET_AUDIENCE.map((audience) => (
                    <div
                      key={audience.text}
                      className="brutal-shadow bg-light-surface-container-lowest border-2 border-light-outline rounded-md px-5 py-4 flex items-center gap-4"
                    >
                      <span
                        className={`w-9 h-9 rounded-full ${audience.bg} border-2 border-light-outline flex items-center justify-center shrink-0`}
                      >
                        <span className="material-symbols-outlined" aria-hidden="true">
                          {audience.icon}
                        </span>
                      </span>
                      <span className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">
                        {audience.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 8. FINAL CTA SECTION */}
            <section className="border-b-2 border-light-outline bg-light-primary">
              <div className="max-w-5xl mx-auto px-gutter-md md:px-gutter-xl py-16 md:py-24 flex flex-col items-center text-center gap-6">
                <span
                  className="inline-flex items-center gap-2 bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline rounded-full px-4 py-1 font-mono text-label-sm brutal-shadow"
                  data-design-text-token="label-sm"
                >
                  ONE SATURDAY. FOUR HOURS. ONE LIVE AI CREATION.
                </span>
                <h2
                  className="font-headline text-display-xl-mobile md:text-display-xl text-light-on-primary text-balance uppercase"
                  data-design-text-token="display-xl"
                >
                  YOUR NEXT BIG PROJECT COULD BE YOUR AI TWIN.
                </h2>
                <p className="font-mono text-mono-md text-light-on-primary tabular-nums" data-design-text-token="mono-md">
                  Saturday, 12 December 2026 | 10 AM – 2 PM
                </p>
                <a
                  href="#register"
                  data-component-id="button-with-icon"
                  data-component-type="button"
                  data-component-variant="with-icon"
                  className="brutal-btn inline-flex items-center justify-center gap-2 bg-dark-ink text-on-dark-ink border-2 border-light-outline rounded px-8 py-4 font-label transition-transform duration-press ease-press"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    bolt
                  </span>
                  <span className="text-label-lg" data-design-text-token="label-lg">
                    RESERVE YOUR SPOT NOW →
                  </span>
                </a>
              </div>
            </section>
          </main>

          {/* Footer */}
          <footer className="bg-dark-ink text-on-dark-ink">
            <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2.5 bg-light-surface rounded px-3.5 py-2">
                <img
                  src="/skillacrosslogo.svg"
                  alt="SkillAcross"
                  className="h-7 w-auto object-contain"
                />
                <span
                  className="font-mono text-label-sm text-light-on-surface-variant"
                  data-design-text-token="label-sm"
                  aria-hidden="true"
                >
                  ×
                </span>
                <img
                  src="/kodefaber-logo.svg"
                  alt="Kōdefaber"
                  className="h-6 w-auto object-contain"
                />
              </div>
              <p
                className="font-mono text-label-sm text-on-dark-ink tabular-nums text-center sm:text-right text-balance"
                data-design-text-token="label-sm"
              >
                Saturday, 12 December 2026 | 10:00 AM – 2:00 PM
              </p>
            </div>
          </footer>

          {/* Sticky Mobile Registration CTA */}
          <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-light-surface border-t-2 border-light-outline px-gutter-md py-3">
            <a
              href="#register"
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              className="brutal-btn w-full inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary border-2 border-light-outline rounded px-6 py-3.5 font-label transition-transform duration-press ease-press"
            >
              <span className="text-label-lg" data-design-text-token="label-lg">
                RESERVE MY SPOT →
              </span>
            </a>
          </div>
        </div>
      </div>
  );
}
