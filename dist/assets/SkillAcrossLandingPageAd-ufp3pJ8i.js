import{n as e,r as t}from"./index-BtpmSF10.js";t();var n=`<!DOCTYPE html><html lang="en" class="scroll-smooth"><head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SkillAcross — AI Engineering Cohort for Freshers | Powered by Kodefaber</title>
  <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"><\/script>
  <script id="tailwind-config">/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'highlight': '#FDBA45',
        'highlight-soft': '#FFEEDA',
        'on-highlight': '#281900',
        'tech-soft': '#F0EFFF',
        'tech-tint': '#DDE1FF',
        'on-tech-soft': '#001355',
        'light-primary': '#C83E2B',
        'light-on-primary': '#FFFFFF',
        'light-primary-container': '#FFEDEA',
        'light-on-primary-container': '#670400',
        'light-secondary': '#2D4FCF',
        'light-on-secondary': '#FFFFFF',
        'light-secondary-container': '#DDE1FF',
        'light-on-secondary-container': '#001355',
        'light-tertiary': '#754F00',
        'light-on-tertiary': '#FFFFFF',
        'light-tertiary-container': '#FFDEAE',
        'light-on-tertiary-container': '#281900',
        'light-error': '#BA1A1A',
        'light-on-error': '#FFFFFF',
        'light-error-container': '#FFDAD6',
        'light-on-error-container': '#93000A',
        'light-background': '#FBF9F6',
        'light-on-background': '#1B1C1A',
        'light-surface': '#FBF9F6',
        'light-surface-dim': '#EAE8E5',
        'light-surface-bright': '#FFFFFF',
        'light-surface-container-lowest': '#FFFFFF',
        'light-surface-container-low': '#F5F3F0',
        'light-surface-container': '#EFEEEB',
        'light-surface-container-high': '#EAE8E5',
        'light-surface-container-highest': '#E4E2DF',
        'light-on-surface': '#1B1C1A',
        'light-surface-variant': '#EFEEEB',
        'light-on-surface-variant': '#474745',
        'light-outline': '#777775',
        'light-outline-variant': '#E4E2DF',
        'light-inverse-surface': '#1B1C1A',
        'light-inverse-on-surface': '#F5F3F0',
        'light-inverse-primary': '#FFB4A7',
        'dark-primary': '#FFB4A7',
        'dark-on-primary': '#670400',
        'dark-primary-container': '#A62515',
        'dark-on-primary-container': '#FFF0EE',
        'dark-secondary': '#B8C3FF',
        'dark-on-secondary': '#002388',
        'dark-secondary-container': '#0736BA',
        'dark-on-secondary-container': '#DDE1FF',
        'dark-tertiary': '#FDBA45',
        'dark-on-tertiary': '#432C00',
        'dark-tertiary-container': '#754F00',
        'dark-on-tertiary-container': '#FFEEDA',
        'dark-error': '#FFB4AB',
        'dark-on-error': '#690005',
        'dark-error-container': '#93000A',
        'dark-on-error-container': '#FFDAD6',
        'dark-background': '#131412',
        'dark-on-background': '#E4E2DF',
        'dark-surface': '#131412',
        'dark-surface-dim': '#131412',
        'dark-surface-bright': '#30312F',
        'dark-surface-container-lowest': '#0E0E0D',
        'dark-surface-container-low': '#1B1C1A',
        'dark-surface-container': '#1F201E',
        'dark-surface-container-high': '#2A2A28',
        'dark-surface-container-highest': '#343533',
        'dark-on-surface': '#E4E2DF',
        'dark-surface-variant': '#30312F',
        'dark-on-surface-variant': '#C8C6C4',
        'dark-outline': '#91918E',
        'dark-outline-variant': '#30312F',
        'dark-inverse-surface': '#E4E2DF',
        'dark-inverse-on-surface': '#1B1C1A',
        'dark-inverse-primary': '#C83E2B',
      },
      borderRadius: {
        'sm': '6px',
        'DEFAULT': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'full': '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'gutter-2xl': '48px',
        'section-sm': '56px',
        'section-lg': '96px',
      },
      fontFamily: {
        'display': ['"Baskervville"', 'sans-serif'],
        'headline': ['"Baskervville"', 'sans-serif'],
        'title': ['"Lato"', 'sans-serif'],
        'body': ['"Lato"', 'sans-serif'],
        'label': ['"Lato"', 'sans-serif'],
        'mono': ['"Spline Sans Mono"', 'monospace'],
      },
      fontSize: {
        'display-lg': ['56px', { lineHeight: '64px', letterSpacing: '-0.75px', fontWeight: '400' }],
        'display-lg-mobile': ['32px', { lineHeight: '38px', letterSpacing: '-0.25px', fontWeight: '400' }],
        'display-md': ['44px', { lineHeight: '52px', letterSpacing: '-0.5px', fontWeight: '400' }],
        'display-md-mobile': ['28px', { lineHeight: '34px', letterSpacing: '-0.25px', fontWeight: '400' }],
        'headline-lg': ['36px', { lineHeight: '44px', letterSpacing: '-0.25px', fontWeight: '400' }],
        'headline-lg-mobile': ['26px', { lineHeight: '32px', letterSpacing: '0px', fontWeight: '400' }],
        'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '-0.15px', fontWeight: '700' }],
        'title-lg': ['20px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '700' }],
        'title-md': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '700' }],
        'body-lg': ['18px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['15px', { lineHeight: '24px', letterSpacing: '0.1px', fontWeight: '400' }],
        'body-sm': ['13px', { lineHeight: '20px', letterSpacing: '0.15px', fontWeight: '400' }],
        'label-lg': ['15px', { lineHeight: '20px', letterSpacing: '0.1px', fontWeight: '700' }],
        'label-md': ['13px', { lineHeight: '18px', letterSpacing: '0.25px', fontWeight: '700' }],
        'label-sm': ['11px', { lineHeight: '16px', letterSpacing: '0.8px', fontWeight: '600' }],
        'mono-md': ['13px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '500' }],
      },
      transitionDuration: {
        'state-change': '150ms',
        'surface-enter': '250ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
};
if (typeof module !== 'undefined') module.exports = globalThis.tailwind.config;
<\/script>
  <link href="https://fonts.googleapis.com/css2?family=Baskervville:ital@0;1&amp;family=Lato:wght@400;700;900&amp;family=Spline+Sans+Mono:wght@500;600&amp;display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=block" rel="stylesheet">
  <style>
    .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, .material-icons {
      display: inline-block;
      width: 1em;
      height: 1em;
      line-height: 1 !important;
      box-sizing: content-box;
      overflow: hidden;
      white-space: nowrap;
      direction: ltr;
      vertical-align: middle;
    }
  </style>
</head>
<body class="min-h-[1024px] bg-light-surface text-light-on-surface font-body antialiased selection:bg-highlight-soft selection:text-on-highlight" data-stitch-vh="min-h-[1024px]===min-h-screen">

  <!-- Minimal Sticky Navigation -->
  <header class="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface">
    <div class="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-4 lg:px-12">
      <a href="#" class="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm">
        <img src="/skillacrosslogo.svg" alt="SkillAcross" class="h-6 w-auto" />
        <span class="hidden sm:inline-block font-mono text-label-sm text-light-on-surface-variant" aria-hidden="true">×</span>
        <img src="/kodefaber-logo.svg" alt="Kodefaber" class="hidden sm:inline-block h-6 w-auto" />
      </a>

      <nav aria-label="Primary Navigation" class="hidden md:flex items-center gap-8">
        <a href="#problem" class="font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change hover:text-light-on-surface" data-design-text-token="label-md">The Shift</a>
        <a href="#journey" class="font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change hover:text-light-on-surface" data-design-text-token="label-md">3-Month Roadmap</a>
        <a href="#projects" class="font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change hover:text-light-on-surface" data-design-text-token="label-md">What You Build</a>
        <a href="#learning" class="font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change hover:text-light-on-surface" data-design-text-token="label-md">How You Learn</a>
      </nav>

      <div class="flex items-center gap-3">
        <!-- COMPONENT: button-primary -->
        <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" onclick="openBookingModal(&#39;cohort&#39;)" class="inline-flex items-center justify-center gap-2 rounded-sm bg-light-primary px-5 py-2.5 text-light-on-primary transition-colors duration-state-change ease-state-change hover:bg-light-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2">
          <span class="font-label text-label-md" data-design-text-token="label-md">Join the Cohort</span>
        </button>

        <!-- Mobile Menu Toggle -->
        <button data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Toggle navigation menu" aria-expanded="false" onclick="toggleMobileMenu()" class="md:hidden inline-flex items-center justify-center rounded-sm border border-light-outline-variant bg-light-surface-container-lowest p-2 text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-container-low">
          <span class="material-symbols-outlined text-title-lg" aria-hidden="true">menu</span>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div id="mobile-nav" class="hidden md:hidden border-t border-light-outline-variant bg-light-surface-container-low px-5 py-4">
      <nav class="flex flex-col gap-3">
        <a href="#problem" onclick="toggleMobileMenu()" class="font-label text-label-lg text-light-on-surface py-1" data-design-text-token="label-lg">The Shift</a>
        <a href="#journey" onclick="toggleMobileMenu()" class="font-label text-label-lg text-light-on-surface py-1" data-design-text-token="label-lg">3-Month Roadmap</a>
        <a href="#projects" onclick="toggleMobileMenu()" class="font-label text-label-lg text-light-on-surface py-1" data-design-text-token="label-lg">What You Build</a>
        <a href="#learning" onclick="toggleMobileMenu()" class="font-label text-label-lg text-light-on-surface py-1" data-design-text-token="label-lg">How You Learn</a>
        <button type="button" onclick="toggleMobileMenu(); openBookingModal(&#39;guidance&#39;);" class="mt-2 inline-flex items-center justify-center rounded-sm border border-light-outline bg-light-surface-container-lowest px-4 py-2.5 text-light-on-surface">
          <span class="font-label text-label-md" data-design-text-token="label-md">Book a Free Guidance Call</span>
        </button>
      </nav>
    </div>
  </header>

  <main>
    <!-- 1. HERO SECTION -->
    <section class="mx-auto max-w-[1280px] px-5 pt-10 pb-16 lg:px-12 lg:pt-16 lg:pb-24">
      <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
        <!-- Left Copy Column -->
        <div class="lg:col-span-6 flex flex-col items-start gap-6">
          <div class="flex flex-wrap items-center gap-3">
            <span class="font-mono text-label-sm uppercase text-light-on-surface-variant" data-design-text-token="label-sm">AI ENGINEERING COHORT FOR FRESHERS</span>
          </div>

          <h1 data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" class="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            Everyone Says Learn AI. We&#39;ll Show You How to Build It.
          </h1>

          <p data-component-id="typography-body" data-component-type="typography" data-component-variant="body" data-design-text-token="body-lg" class="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Go beyond using AI tools. Learn programming, software engineering and advanced AI technologies through a structured 3-month journey. Build real-world AI applications and develop the skills to become an AI product builder.
          </p>

          <!-- Primary & Secondary CTAs -->
          <div class="flex flex-wrap items-center gap-4 pt-2">
            <!-- COMPONENT: button-with-icon -->
            <button data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" onclick="openBookingModal(&#39;cohort&#39;)" class="inline-flex items-center justify-center gap-2 rounded-sm bg-light-primary px-6 py-3.5 text-light-on-primary transition-colors duration-state-change ease-state-change hover:bg-light-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2">
              <span class="font-label text-label-lg" data-design-text-token="label-lg">Join the Cohort</span>
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </button>

            <!-- COMPONENT: button-secondary -->
            <button data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" type="button" onclick="openBookingModal(&#39;guidance&#39;)" class="inline-flex items-center justify-center gap-2 rounded-sm border border-light-outline bg-light-surface-container-lowest px-6 py-3.5 text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-surface focus-visible:ring-offset-2">
              <span class="font-label text-label-lg" data-design-text-token="label-lg">Book a Free Guidance Call</span>
            </button>
          </div>

          <!-- Supporting Highlights -->
          <div class="mt-2 w-full border-t border-light-outline-variant pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="flex items-center gap-2.5">
              <span class="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">calendar_month</span>
              <span class="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">3-Month Structured Learning</span>
            </div>
            <div class="flex items-center gap-2.5">
              <span class="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">school</span>
              <span class="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Expert-Led Guidance</span>
            </div>
            <div class="flex items-center gap-2.5">
              <span class="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">deployed_code</span>
              <span class="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Real-World Projects</span>
            </div>
          </div>
        </div>

        <!-- Right Visual Column: Student + Real AI Application Architecture Overlay -->
        <div class="lg:col-span-6">
          <div class="relative rounded-lg border border-light-outline-variant bg-light-surface-container-low p-3 sm:p-4">
            <div class="relative overflow-hidden rounded-md border border-light-outline-variant bg-light-surface-container-lowest">
              <img src="/images/hero-student.jpg" alt="Fresher engineering student building an AI application on a laptop" class="w-full aspect-[4/3] object-cover">
            </div>

            <!-- Technical Architecture Diagram Strip (LLM -> Vector DB -> RAG -> AI Agents -> Deployment) -->
            <div class="mt-3 rounded-md border border-tech-tint bg-light-surface-container-lowest p-4">
              <div class="flex items-center justify-between border-b border-light-outline-variant pb-2.5 mb-3">
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">account_tree</span>
                  <span class="font-mono text-label-sm uppercase text-light-on-surface" data-design-text-token="label-sm">STUDENT BUILD ARCHITECTURE</span>
                </div>
                <span class="rounded-sm bg-tech-soft px-2 py-0.5 font-mono text-label-sm text-on-tech-soft border border-tech-tint" data-design-text-token="label-sm">v1.0.prod</span>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 items-stretch">
                <div class="rounded-sm border border-light-outline-variant bg-light-surface-container-low p-2.5 flex flex-col gap-1">
                  <span class="font-mono text-label-sm text-light-secondary" data-design-text-token="label-sm">01</span>
                  <span class="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">LLM</span>
                  <span class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Reasoning</span>
                </div>
                <div class="rounded-sm border border-light-outline-variant bg-light-surface-container-low p-2.5 flex flex-col gap-1">
                  <span class="font-mono text-label-sm text-light-secondary" data-design-text-token="label-sm">02</span>
                  <span class="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Vector DB</span>
                  <span class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Vectors</span>
                </div>
                <div class="rounded-sm border border-tech-tint bg-tech-soft p-2.5 flex flex-col gap-1">
                  <span class="font-mono text-label-sm text-light-secondary" data-design-text-token="label-sm">03</span>
                  <span class="font-label text-label-md text-on-tech-soft" data-design-text-token="label-md">RAG</span>
                  <span class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Retrieval</span>
                </div>
                <div class="rounded-sm border border-light-outline-variant bg-light-surface-container-low p-2.5 flex flex-col gap-1">
                  <span class="font-mono text-label-sm text-light-secondary" data-design-text-token="label-sm">04</span>
                  <span class="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">AI Agents</span>
                  <span class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Tool Calls</span>
                </div>
                <div class="col-span-2 sm:col-span-1 rounded-sm border border-highlight bg-highlight-soft p-2.5 flex flex-col gap-1">
                  <span class="font-mono text-label-sm text-on-highlight" data-design-text-token="label-sm">05</span>
                  <span class="font-label text-label-md text-on-highlight" data-design-text-token="label-md">Deploy</span>
                  <span class="font-body text-body-sm text-on-highlight" data-design-text-token="body-sm">Live API</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. BOOK YOUR FREE GUIDANCE CALL (LEAD CAPTURE FORM) -->
    <section id="problem" class="border-y border-light-outline-variant bg-light-surface-container-low py-16 lg:py-24">
      <div class="mx-auto max-w-[1280px] px-5 lg:px-12">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <!-- Left Column: Editorial Headline, Description & Student AI Builder Illustration -->
          <div class="lg:col-span-5 flex flex-col items-start gap-6">
            <span class="font-mono text-label-sm uppercase text-light-on-surface-variant" data-design-text-token="label-sm">BOOK YOUR FREE GUIDANCE CALL</span>

            <h2 class="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance" data-design-text-token="display-md">
              Your AI Journey Starts With One Step.
            </h2>

            <p class="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose" data-design-text-token="body-lg">
              Not sure where to begin? Tell us a little about yourself. Our team will help you understand the cohort, learning roadmap and how you can become an AI builder.
            </p>

            <div class="w-full overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-3">
              <img src="/images/mentor-collab.jpg" alt="Student collaborating with an AI engineering mentor on a modular AI architecture" class="w-full aspect-[4/3] object-cover rounded-md">
            </div>

            <div class="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4 flex items-center gap-3">
              <span class="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">verified</span>
              <span class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">1:1 guidance with Kodefaber AI engineers • Cohort starts 21 December</span>
            </div>
          </div>

          <!-- Right Column: Spacious Lead Capture Form Card -->
          <div class="lg:col-span-7">
            <div class="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 sm:p-8 lg:p-10">
              <form id="guidance-section-form" onsubmit="submitGuidanceSection(event)" class="flex flex-col gap-5">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div class="flex flex-col gap-2">
                    <label for="lead-name" class="font-label text-label-md text-light-on-surface">Full Name</label>
                    <input id="lead-name" type="text" required class="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20">
                  </div>

                  <div class="flex flex-col gap-2">
                    <label for="lead-email" class="font-label text-label-md text-light-on-surface">Email Address</label>
                    <input id="lead-email" type="email" required class="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20">
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div class="flex flex-col gap-2">
                    <label for="lead-phone" class="font-label text-label-md text-light-on-surface">Phone Number</label>
                    <div class="flex items-stretch gap-2">
                      <select id="lead-country-code" aria-label="Country code" class="w-24 shrink-0 rounded-sm border border-light-outline-variant bg-light-surface px-2.5 py-3 font-mono text-mono-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20">
                        <option value="+91">+91</option>
                        <option value="+1">+1</option>
                        <option value="+44">+44</option>
                        <option value="+971">+971</option>
                        <option value="+65">+65</option>
                      </select>
                      <input id="lead-phone" type="tel" required class="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20">
                    </div>
                  </div>

                  <div class="flex flex-col gap-2">
                    <label for="lead-status" class="font-label text-label-md text-light-on-surface">Current Status</label>
                    <select id="lead-status" required class="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20">
                      <option value disabled selected>Select your current status</option>
                      <option value="College Student">College Student</option>
                      <option value="Recent Graduate">Recent Graduate</option>
                      <option value="Working Professional">Working Professional</option>
                      <option value="Career Switcher">Career Switcher</option>
                    </select>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div class="flex flex-col gap-2">
                    <label for="lead-org" class="font-label text-label-md text-light-on-surface">College / Company Name</label>
                    <input id="lead-org" type="text" required class="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20">
                  </div>

                  <div class="flex flex-col gap-2">
                    <label for="lead-familiarity" class="font-label text-label-md text-light-on-surface">How familiar are you with programming?</label>
                    <select id="lead-familiarity" required class="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20">
                      <option value disabled selected>Select experience level</option>
                      <option value="Complete Beginner">Complete Beginner</option>
                      <option value="Basic Knowledge">Basic Knowledge</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                </div>

                <div class="flex flex-col gap-2">
                  <label for="lead-interest" class="font-label text-label-md text-light-on-surface">
                    What interests you most about learning AI? <span class="font-body text-body-sm text-light-on-surface-variant">(Optional)</span>
                  </label>
                  <textarea id="lead-interest" rows="3" class="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"></textarea>
                </div>

                <div class="pt-2 flex flex-col gap-3">
                  <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="submit" class="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-light-primary px-6 py-4 text-light-on-primary transition-colors duration-state-change ease-state-change hover:bg-light-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2">
                    <span class="font-label text-label-lg" data-design-text-token="label-lg">Book My Free Guidance Call</span>
                    <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                  </button>

                  <p class="text-center font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    No commitment. Just clarity on your AI learning journey.
                  </p>
                </div>
              </form>

              <div id="guidance-section-success" class="hidden rounded-md border border-highlight bg-highlight-soft p-8 text-center flex flex-col items-center gap-3">
                <span class="material-symbols-outlined text-display-md-mobile text-on-highlight" aria-hidden="true">check_circle</span>
                <h3 class="font-display text-headline-md text-on-highlight" data-design-text-token="headline-md">Your Syllabus Is Ready</h3>
                <p class="font-body text-body-md text-on-highlight max-w-md" data-design-text-token="body-md">
                  Thank you for sharing your details. Click below to download the 3-month AI engineering cohort syllabus.
                </p>
                <a href="/assets/Gen%20AI%20Cohort%20Syllabus.pdf" download="Gen AI Cohort Syllabus.pdf" class="inline-flex items-center gap-2 mt-2 px-6 py-3 rounded-lg bg-accent-600 text-on-accent font-label text-label-lg hover:opacity-90 transition-opacity">
                  Download Syllabus
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. LEARNING JOURNEY SECTION: 3-MONTH ROADMAP -->
    <section id="journey" class="mx-auto max-w-[1280px] px-5 py-16 lg:px-12 lg:py-24">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
        <div class="max-w-2xl flex flex-col gap-3">
          <span class="font-mono text-label-sm uppercase text-light-on-surface-variant" data-design-text-token="label-sm">3-MONTH CURRICULUM</span>
          <h2 class="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance" data-design-text-token="display-md">
            A Clear Path From Beginner to AI Builder.
          </h2>
        </div>
        <div class="flex items-center gap-3">
          <span class="rounded-full bg-highlight-soft border border-highlight px-3.5 py-1.5 font-mono text-label-sm text-on-highlight" data-design-text-token="label-sm">7 CONNECTED STAGES • 12 WEEKS</span>
        </div>
      </div>

      <!-- Connected 7-Stage Vertical-to-Grid Roadmap -->
      <div class="grid grid-cols-1 gap-4 lg:gap-5">
        <!-- Stage 01 -->
        <div class="grid grid-cols-1 md:grid-cols-12 items-center gap-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 lg:p-6 transition-colors duration-state-change hover:border-light-secondary">
          <div class="md:col-span-2 flex items-center gap-3">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-light-surface-container font-mono text-label-md text-light-on-surface border border-light-outline-variant" data-design-text-token="label-md">01</span>
            <span class="font-mono text-label-sm uppercase text-light-on-surface-variant" data-design-text-token="label-sm">MONTH 01</span>
          </div>
          <div class="md:col-span-4">
            <h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">Programming Foundations</h3>
          </div>
          <div class="md:col-span-6 flex flex-wrap items-center gap-2">
            <span class="rounded-sm bg-light-surface-container-low border border-light-outline-variant px-3 py-1 font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">Python</span>
            <span class="rounded-sm bg-light-surface-container-low border border-light-outline-variant px-3 py-1 font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">Problem Solving</span>
            <span class="rounded-sm bg-light-surface-container-low border border-light-outline-variant px-3 py-1 font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">Data Structures</span>
          </div>
        </div>

        <!-- Stage 02 -->
        <div class="grid grid-cols-1 md:grid-cols-12 items-center gap-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 lg:p-6 transition-colors duration-state-change hover:border-light-secondary">
          <div class="md:col-span-2 flex items-center gap-3">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-light-surface-container font-mono text-label-md text-light-on-surface border border-light-outline-variant" data-design-text-token="label-md">02</span>
            <span class="font-mono text-label-sm uppercase text-light-on-surface-variant" data-design-text-token="label-sm">MONTH 01</span>
          </div>
          <div class="md:col-span-4">
            <h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">Software Engineering</h3>
          </div>
          <div class="md:col-span-6 flex flex-wrap items-center gap-2">
            <span class="rounded-sm bg-light-surface-container-low border border-light-outline-variant px-3 py-1 font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">DBMS</span>
            <span class="rounded-sm bg-light-surface-container-low border border-light-outline-variant px-3 py-1 font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">Git &amp; GitHub</span>
            <span class="rounded-sm bg-light-surface-container-low border border-light-outline-variant px-3 py-1 font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">System Design</span>
          </div>
        </div>

        <!-- Stage 03 -->
        <div class="grid grid-cols-1 md:grid-cols-12 items-center gap-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 lg:p-6 transition-colors duration-state-change hover:border-light-secondary">
          <div class="md:col-span-2 flex items-center gap-3">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-light-surface-container font-mono text-label-md text-light-on-surface border border-light-outline-variant" data-design-text-token="label-md">03</span>
            <span class="font-mono text-label-sm uppercase text-light-on-surface-variant" data-design-text-token="label-sm">MONTH 01–02</span>
          </div>
          <div class="md:col-span-4">
            <h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">Backend Development</h3>
          </div>
          <div class="md:col-span-6 flex flex-wrap items-center gap-2">
            <span class="rounded-sm bg-light-surface-container-low border border-light-outline-variant px-3 py-1 font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">APIs</span>
            <span class="rounded-sm bg-light-surface-container-low border border-light-outline-variant px-3 py-1 font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">FastAPI</span>
            <span class="rounded-sm bg-light-surface-container-low border border-light-outline-variant px-3 py-1 font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">Backend Engineering</span>
          </div>
        </div>

        <!-- Stage 04 -->
        <div class="grid grid-cols-1 md:grid-cols-12 items-center gap-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 lg:p-6 transition-colors duration-state-change hover:border-light-secondary">
          <div class="md:col-span-2 flex items-center gap-3">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-tech-soft font-mono text-label-md text-on-tech-soft border border-tech-tint" data-design-text-token="label-md">04</span>
            <span class="font-mono text-label-sm uppercase text-light-secondary" data-design-text-token="label-sm">MONTH 02</span>
          </div>
          <div class="md:col-span-4">
            <h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">Artificial Intelligence</h3>
          </div>
          <div class="md:col-span-6 flex flex-wrap items-center gap-2">
            <span class="rounded-sm bg-tech-soft border border-tech-tint px-3 py-1 font-body text-body-sm text-on-tech-soft" data-design-text-token="body-sm">AI Fundamentals</span>
            <span class="rounded-sm bg-tech-soft border border-tech-tint px-3 py-1 font-body text-body-sm text-on-tech-soft" data-design-text-token="body-sm">Machine Learning</span>
            <span class="rounded-sm bg-tech-soft border border-tech-tint px-3 py-1 font-body text-body-sm text-on-tech-soft" data-design-text-token="body-sm">Deep Learning</span>
          </div>
        </div>

        <!-- Stage 05 -->
        <div class="grid grid-cols-1 md:grid-cols-12 items-center gap-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 lg:p-6 transition-colors duration-state-change hover:border-light-secondary">
          <div class="md:col-span-2 flex items-center gap-3">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-tech-soft font-mono text-label-md text-on-tech-soft border border-tech-tint" data-design-text-token="label-md">05</span>
            <span class="font-mono text-label-sm uppercase text-light-secondary" data-design-text-token="label-sm">MONTH 02</span>
          </div>
          <div class="md:col-span-4">
            <h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">Generative AI</h3>
          </div>
          <div class="md:col-span-6 flex flex-wrap items-center gap-2">
            <span class="rounded-sm bg-tech-soft border border-tech-tint px-3 py-1 font-body text-body-sm text-on-tech-soft" data-design-text-token="body-sm">LLMs</span>
            <span class="rounded-sm bg-tech-soft border border-tech-tint px-3 py-1 font-body text-body-sm text-on-tech-soft" data-design-text-token="body-sm">Prompt Engineering</span>
            <span class="rounded-sm bg-tech-soft border border-tech-tint px-3 py-1 font-body text-body-sm text-on-tech-soft" data-design-text-token="body-sm">LLM Integration</span>
          </div>
        </div>

        <!-- Stage 06 -->
        <div class="grid grid-cols-1 md:grid-cols-12 items-center gap-4 rounded-md border border-light-secondary bg-light-surface-container-lowest p-5 lg:p-6 transition-colors duration-state-change">
          <div class="md:col-span-2 flex items-center gap-3">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-tech-soft font-mono text-label-md text-on-tech-soft border border-tech-tint" data-design-text-token="label-md">06</span>
            <span class="font-mono text-label-sm uppercase text-light-secondary" data-design-text-token="label-sm">MONTH 03</span>
          </div>
          <div class="md:col-span-4">
            <h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">Intelligent Systems</h3>
          </div>
          <div class="md:col-span-6 flex flex-wrap items-center gap-2">
            <span class="rounded-sm bg-tech-soft border border-tech-tint px-3 py-1 font-body text-body-sm text-on-tech-soft" data-design-text-token="body-sm">RAG</span>
            <span class="rounded-sm bg-tech-soft border border-tech-tint px-3 py-1 font-body text-body-sm text-on-tech-soft" data-design-text-token="body-sm">Vector Databases</span>
            <span class="rounded-sm bg-tech-soft border border-tech-tint px-3 py-1 font-body text-body-sm text-on-tech-soft" data-design-text-token="body-sm">AI Agents</span>
            <span class="rounded-sm bg-tech-soft border border-tech-tint px-3 py-1 font-body text-body-sm text-on-tech-soft" data-design-text-token="body-sm">MCP</span>
          </div>
        </div>

        <!-- Stage 07 -->
        <div class="grid grid-cols-1 md:grid-cols-12 items-center gap-4 rounded-md border border-highlight bg-highlight-soft p-5 lg:p-6">
          <div class="md:col-span-2 flex items-center gap-3">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-light-surface-container-lowest font-mono text-label-md text-on-highlight border border-highlight" data-design-text-token="label-md">07</span>
            <span class="font-mono text-label-sm uppercase text-on-highlight" data-design-text-token="label-sm">MONTH 03</span>
          </div>
          <div class="md:col-span-4">
            <h3 class="font-title text-title-lg text-on-highlight" data-design-text-token="title-lg">Production &amp; Deployment</h3>
          </div>
          <div class="md:col-span-6 flex flex-wrap items-center gap-2">
            <span class="rounded-sm bg-light-surface-container-lowest border border-highlight px-3 py-1 font-body text-body-sm text-on-highlight" data-design-text-token="body-sm">MLOps</span>
            <span class="rounded-sm bg-light-surface-container-lowest border border-highlight px-3 py-1 font-body text-body-sm text-on-highlight" data-design-text-token="body-sm">LLMOps</span>
            <span class="rounded-sm bg-light-surface-container-lowest border border-highlight px-3 py-1 font-body text-body-sm text-on-highlight" data-design-text-token="body-sm">AI Security</span>
            <span class="rounded-sm bg-light-surface-container-lowest border border-highlight px-3 py-1 font-body text-body-sm text-on-highlight" data-design-text-token="body-sm">Deployment</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. WHAT YOU WILL BUILD SECTION -->
    <section id="projects" class="border-y border-light-outline-variant bg-light-surface-container-low py-16 lg:py-24">
      <div class="mx-auto max-w-[1280px] px-5 lg:px-12">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <!-- Left Sticky Narrative & Outcomes -->
          <div class="lg:col-span-4 flex flex-col gap-6">
            <span class="font-mono text-label-sm uppercase text-light-on-surface-variant" data-design-text-token="label-sm">HANDS-ON ENGINEERING</span>
            <h2 class="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance" data-design-text-token="display-md">
              Don&#39;t Just Complete Lessons. Build Real Products.
            </h2>

            <ul class="flex flex-col gap-4 border-t border-light-outline-variant pt-6">
              <li class="flex items-center gap-3">
                <span class="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">terminal</span>
                <span class="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">Build functional AI applications.</span>
              </li>
              <li class="flex items-center gap-3">
                <span class="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">api</span>
                <span class="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">Work with real APIs and LLMs.</span>
              </li>
              <li class="flex items-center gap-3">
                <span class="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">hub</span>
                <span class="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">Implement RAG and AI agents.</span>
              </li>
              <li class="flex items-center gap-3">
                <span class="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">rocket_launch</span>
                <span class="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">Develop and deploy working projects.</span>
              </li>
            </ul>

            <!-- Product Preview Switcher Tabs -->
            <div class="flex flex-wrap gap-2 pt-2" role="tablist" aria-label="Product Previews">
              <button type="button" role="tab" aria-selected="true" id="tab-ide" onclick="switchPreview(&#39;ide&#39;)" class="rounded-sm bg-light-on-surface px-4 py-2 font-label text-label-md text-light-surface transition-colors duration-state-change">
                Coding Environment
              </button>
              <button type="button" role="tab" aria-selected="false" id="tab-deploy" onclick="switchPreview(&#39;deploy&#39;)" class="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2 font-label text-label-md text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-container">
                Deployed App
              </button>
            </div>
          </div>

          <!-- Right Large Product-Style Visual Previews -->
          <div class="lg:col-span-8">
            <!-- Preview 1: Coding Environment -->
            <div id="preview-ide" class="rounded-lg border border-light-outline-variant bg-light-inverse-surface text-light-inverse-on-surface overflow-hidden">
              <div class="flex items-center justify-between border-b border-dark-outline-variant px-5 py-3">
                <span class="font-mono text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">main.py — FastAPI + LangGraph Agent</span>
                <span class="rounded-sm bg-light-secondary px-2.5 py-0.5 font-mono text-label-sm text-light-on-secondary" data-design-text-token="label-sm">Python 3.12</span>
              </div>
              <pre class="p-6 font-mono text-mono-md overflow-x-auto leading-relaxed text-dark-on-surface"><code>from fastapi import FastAPI
from app.rag import VectorRetriever
from app.agents import ResearchAgent

app = FastAPI(title=&#34;SkillAcross AI Engine&#34;)
retriever = VectorRetriever(collection=&#34;product_docs&#34;)
agent = ResearchAgent(retriever=retriever, guardrails=True)

@app.post(&#34;/v1/ask&#34;)
async def ask_agent(query: str):
    context = await retriever.search(query, top_k=5)
    response = await agent.run(query=query, context=context)
    return {&#34;answer&#34;: response.text, &#34;citations&#34;: response.sources}</code></pre>
              <div class="border-t border-dark-outline-variant bg-dark-surface-container-lowest px-6 py-4 flex items-center justify-between">
                <span class="font-mono text-label-sm text-dark-tertiary" data-design-text-token="label-sm">$ uvicorn main:app --reload  //  INFO: Uvicorn running on http://0.0.0.0:8000</span>
                <span class="font-mono text-label-sm text-dark-secondary" data-design-text-token="label-sm">200 OK</span>
              </div>
            </div>

            <!-- Preview 2: Deployed Application (Hidden by default) -->
            <div id="preview-deploy" class="hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
              <div class="flex items-center justify-between border-b border-light-outline-variant bg-light-surface-container px-5 py-3">
                <span class="font-mono text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">https://resume-copilot.student-build.app</span>
                <span class="rounded-full bg-highlight-soft border border-highlight px-2.5 py-0.5 font-mono text-label-sm text-on-highlight" data-design-text-token="label-sm">DEPLOYED LIVE</span>
              </div>
              <div class="p-6 flex flex-col gap-5">
                <div class="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">AI Career &amp; Code Reviewer</h3>
                    <p class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Deployed with Docker, GitHub Actions, and LLMOps Guardrails</p>
                  </div>
                  <span class="rounded-sm bg-tech-soft border border-tech-tint px-3 py-1 font-mono text-label-sm text-on-tech-soft" data-design-text-token="label-sm">99.9% Uptime</span>
                </div>
                <div class="rounded-md border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col gap-3">
                  <div class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">verified_user</span>
                    <span class="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Security &amp; Prompt Injection Shield Active</span>
                  </div>
                  <p class="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">Students ship live URLs with telemetry, rate limiting, and automated evaluation suites ready for technical interviews.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. HOW YOU WILL LEARN SECTION -->
    <section id="learning" class="mx-auto max-w-[1280px] px-5 py-16 lg:px-12 lg:py-24">
      <div class="mx-auto max-w-2xl text-center mb-12 lg:mb-16 flex flex-col items-center gap-4">
        <span class="font-mono text-label-sm uppercase text-light-on-surface-variant" data-design-text-token="label-sm">COHORT EXPERIENCE</span>
        <h2 class="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance" data-design-text-token="display-md">
          Learn at Your Pace. Never Learn Alone.
        </h2>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        <!-- Card 1 -->
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="h-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
          <div class="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-light-surface-container border border-light-outline-variant">
            <span class="material-symbols-outlined text-headline-md text-light-on-surface" aria-hidden="true">menu_book</span>
          </div>
          <h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">Structured self-paced lessons.</h3>
          <p class="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">Clear, modular video and written engineering lessons designed to fit around college schedules.</p>
        </article>

        <!-- Card 2 -->
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="h-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
          <div class="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-tech-soft border border-tech-tint">
            <span class="material-symbols-outlined text-headline-md text-light-secondary" aria-hidden="true">videocam</span>
          </div>
          <h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">Weekly live classes.</h3>
          <p class="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">Interactive deep-dives with AI engineers to unpack architecture decisions and debug live.</p>
        </article>

        <!-- Card 3 -->
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="h-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
          <div class="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-light-surface-container border border-light-outline-variant">
            <span class="material-symbols-outlined text-headline-md text-light-on-surface" aria-hidden="true">code</span>
          </div>
          <h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">Hands-on coding labs.</h3>
          <p class="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">Write real Python, FastAPI, and LLM orchestration code instead of watching passive slides.</p>
        </article>

        <!-- Card 4 -->
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="h-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
          <div class="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-highlight-soft border border-highlight">
            <span class="material-symbols-outlined text-headline-md text-on-highlight" aria-hidden="true">support_agent</span>
          </div>
          <h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">One-on-one mentor guidance.</h3>
          <p class="font-body text-body-md text-light-on-surface-variant text-balance" data-design-text-token="body-md">Direct 1:1 feedback on your code, GitHub portfolio, and career direction when you get stuck.</p>
        </article>

        <!-- Card 5 -->
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="h-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
          <div class="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-light-surface-container border border-light-outline-variant">
            <span class="material-symbols-outlined text-headline-md text-light-on-surface" aria-hidden="true">fact_check</span>
          </div>
          <h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">Practical assessments.</h3>
          <p class="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">Build-based checkpoints that verify you can engineer systems independently before advancing.</p>
        </article>

        <!-- Card 6 -->
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="h-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
          <div class="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-tech-soft border border-tech-tint">
            <span class="material-symbols-outlined text-headline-md text-light-secondary" aria-hidden="true">layers</span>
          </div>
          <h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">Real-world projects.</h3>
          <p class="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">Graduate with deployed RAG, agentic, and full-stack AI products you can demo live.</p>
        </article>
      </div>
    </section>

    <!-- 6. FINAL CTA SECTION -->
    <section id="register" class="border-t border-light-outline-variant bg-light-surface-container-low py-16 lg:py-24">
      <div class="mx-auto max-w-[1280px] px-5 lg:px-12">
        <div class="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-8 sm:p-12 lg:p-16 text-center flex flex-col items-center gap-6">
          <span class="inline-flex items-center gap-2 font-mono text-label-sm uppercase text-light-on-surface-variant" data-design-text-token="label-sm">
            <span class="material-symbols-outlined text-title-md text-light-on-surface-variant" aria-hidden="true">event</span>
            Cohort Starts: 21 December
          </span>

          <h2 class="font-display text-display-md-mobile lg:text-display-md text-light-on-surface max-w-3xl text-balance" data-design-text-token="display-md">
            Stop Just Using AI. Start Building With It.
          </h2>

          <p class="font-body text-body-lg text-light-on-surface-variant max-w-xl text-pretty" data-design-text-token="body-lg">
            Your journey from learning technology to building intelligent products starts here.
          </p>

          <div class="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" onclick="openBookingModal(&#39;cohort&#39;)" class="inline-flex items-center justify-center gap-2 rounded-sm bg-light-primary px-7 py-4 text-light-on-primary transition-colors duration-state-change ease-state-change hover:bg-light-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2">
              <span class="font-label text-label-lg" data-design-text-token="label-lg">Join the Cohort</span>
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </button>

            <button data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" type="button" onclick="openBookingModal(&#39;guidance&#39;)" class="inline-flex items-center justify-center gap-2 rounded-sm border border-light-outline bg-light-surface-container-lowest px-7 py-4 text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-surface focus-visible:ring-offset-2">
              <span class="font-label text-label-lg" data-design-text-token="label-lg">Book Your Free Guidance Call</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- Minimal Editorial Footer -->
  <footer class="border-t border-light-outline-variant bg-light-surface py-10">
    <div class="mx-auto flex max-w-[1280px] flex-col sm:flex-row items-center justify-between gap-4 px-5 lg:px-12">
      <div class="flex items-center gap-3">
        <img src="/skillacrosslogo.svg" alt="SkillAcross" class="h-6 w-auto" />
        <span class="font-mono text-label-sm text-light-on-surface-variant" aria-hidden="true">×</span>
        <img src="/kodefaber-logo.svg" alt="Kodefaber" class="h-6 w-auto" />
      </div>
      <div class="flex flex-wrap items-center gap-6">
        <a href="#problem" class="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface" data-design-text-token="body-sm">AI Users vs Builders</a>
        <a href="#journey" class="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface" data-design-text-token="body-sm">3-Month Roadmap</a>
        <a href="#projects" class="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface" data-design-text-token="body-sm">Projects</a>
        <span class="font-mono text-label-sm text-light-on-surface" data-design-text-token="label-sm">Next Cohort: 21 December</span>
      </div>
    </div>
  </footer>

  <!-- Interactive Cohort Registration / Free Guidance Call Modal -->
  <div id="booking-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-light-inverse-surface/60 p-4" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <div class="w-full max-w-md rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 sm:p-8 flex flex-col gap-5">
      <div class="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
        <div>
          <span id="modal-eyebrow" class="font-mono text-label-sm uppercase text-light-primary" data-design-text-token="label-sm">COHORT STARTS 21 DECEMBER</span>
          <h3 id="modal-title" class="font-display text-headline-md text-light-on-surface mt-1" data-design-text-token="headline-md">Join the Cohort</h3>
        </div>
        <button type="button" onclick="closeBookingModal()" aria-label="Close modal" class="inline-flex items-center justify-center rounded-sm border border-light-outline-variant p-1.5 text-light-on-surface hover:bg-light-surface-container-low">
          <span class="material-symbols-outlined text-title-lg" aria-hidden="true">close</span>
        </button>
      </div>

      <form id="booking-form" onsubmit="submitBooking(event)" class="flex flex-col gap-4">
        <div class="flex flex-col gap-1.5">
          <label for="student-name" class="font-label text-label-md text-light-on-surface">Full Name</label>
          <input id="student-name" type="text" required class="rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-light-secondary">
        </div>
        <div class="flex flex-col gap-1.5">
          <label for="student-email" class="font-label text-label-md text-light-on-surface">Email Address</label>
          <input id="student-email" type="email" required class="rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-light-secondary">
        </div>
        <div class="flex flex-col gap-1.5">
          <label for="student-phone" class="font-label text-label-md text-light-on-surface">Phone / WhatsApp Number</label>
          <input id="student-phone" type="tel" required class="rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-light-secondary">
        </div>
        <button type="submit" id="modal-submit-btn" class="mt-2 inline-flex items-center justify-center gap-2 rounded-sm bg-light-primary px-6 py-3 text-light-on-primary transition-colors duration-state-change hover:bg-light-on-primary-container">
          <span id="modal-submit-label" class="font-label text-label-lg" data-design-text-token="label-lg">Reserve My Seat</span>
        </button>
      </form>

      <div id="booking-success" class="hidden rounded-md border border-highlight bg-highlight-soft p-4 text-center flex flex-col gap-2">
        <span class="material-symbols-outlined text-headline-md text-on-highlight mx-auto" aria-hidden="true">check_circle</span>
        <p class="font-title text-title-md text-on-highlight" data-design-text-token="title-md">Request Confirmed</p>
        <p class="font-body text-body-sm text-on-highlight" data-design-text-token="body-sm">Our SkillAcross advisor from Kodefaber will reach out within 24 hours with next steps for the 21 December cohort.</p>
      </div>
    </div>
  </div>

  <script>
    function toggleMobileMenu() {
      const menu = document.getElementById('mobile-nav');
      menu.classList.toggle('hidden');
    }

    function switchPreview(key) {
      const panels = ['ide', 'deploy'];
      panels.forEach((p) => {
        const panelEl = document.getElementById('preview-' + p);
        const tabEl = document.getElementById('tab-' + p);
        if (p === key) {
          panelEl.classList.remove('hidden');
          tabEl.setAttribute('aria-selected', 'true');
          tabEl.className = 'rounded-sm bg-light-on-surface px-4 py-2 font-label text-label-md text-light-surface transition-colors duration-state-change';
        } else {
          panelEl.classList.add('hidden');
          tabEl.setAttribute('aria-selected', 'false');
          tabEl.className = 'rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2 font-label text-label-md text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-container';
        }
      });
    }

    function openBookingModal(mode) {
      const modal = document.getElementById('booking-modal');
      const title = document.getElementById('modal-title');
      const eyebrow = document.getElementById('modal-eyebrow');
      const submitLabel = document.getElementById('modal-submit-label');
      const form = document.getElementById('booking-form');
      const success = document.getElementById('booking-success');

      form.classList.remove('hidden');
      success.classList.add('hidden');

      if (mode === 'guidance') {
        eyebrow.textContent = '1:1 CAREER & SYLLABUS CALL';
        title.textContent = 'Book a Free Guidance Call';
        submitLabel.textContent = 'Confirm Guidance Call';
      } else {
        eyebrow.textContent = 'COHORT STARTS 21 DECEMBER';
        title.textContent = 'Join the Cohort';
        submitLabel.textContent = 'Reserve My Seat';
      }
      modal.classList.remove('hidden');
    }

    function closeBookingModal() {
      document.getElementById('booking-modal').classList.add('hidden');
    }

    function submitBooking(e) {
      e.preventDefault();
      var form = document.getElementById('booking-form');
      var inputs = form ? form.querySelectorAll('input') : [];
      var payload = {
        fullName: inputs[0] ? inputs[0].value.trim() : '',
        email: inputs[1] ? inputs[1].value.trim() : '',
        phone: inputs[2] ? inputs[2].value.trim() : '',
        source: 'Reserve My Seat Modal',
        submittedAt: new Date().toISOString()
      };
      fetch('https://script.google.com/macros/s/AKfycbypeXNdk0pe3JhizwO1EoyVUlWAXQKrZtvJ882vpxNXbCUGeaSavPheCKgy28MSEIFZ7w/exec', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      }).catch(function () {});
      form.classList.add('hidden');
      document.getElementById('booking-success').classList.remove('hidden');
    }

    function submitGuidanceSection(e) {
      e.preventDefault();
      var form = document.getElementById('guidance-section-form');
      var inputs = form ? form.querySelectorAll('input, select, textarea') : [];
      var payload = {
        fullName: inputs[0] ? inputs[0].value.trim() : '',
        email: inputs[1] ? inputs[1].value.trim() : '',
        phone: (inputs[2] ? inputs[2].value : '') + ' ' + (inputs[3] ? inputs[3].value.trim() : ''),
        currentStatus: inputs[4] ? inputs[4].value : '',
        organization: inputs[5] ? inputs[5].value.trim() : '',
        experience: inputs[6] ? inputs[6].value : '',
        aiInterest: inputs[7] ? inputs[7].value.trim() : '',
        source: 'Guidance Form',
        submittedAt: new Date().toISOString()
      };
      fetch('https://script.google.com/macros/s/AKfycbypeXNdk0pe3JhizwO1EoyVUlWAXQKrZtvJ882vpxNXbCUGeaSavPheCKgy28MSEIFZ7w/exec', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      }).catch(function () {});
      form.classList.add('hidden');
      document.getElementById('guidance-section-success').classList.remove('hidden');
    }
  <\/script>


</body></html>
`,r=e();function i(){return(0,r.jsx)(`iframe`,{srcDoc:n,title:`SkillAcross x Kodefaber`,style:{width:`100%`,height:`100vh`,border:`none`,display:`block`}})}export{i as default};