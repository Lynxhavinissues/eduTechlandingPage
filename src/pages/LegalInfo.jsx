import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div style={{ backgroundColor: '#f7f5f5', color: '#141414', minHeight: '100vh' }}>
      <header
        style={{
          maxWidth: '820px',
          margin: '0 auto',
          padding: '28px 24px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <a href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: '#141414', fontWeight: 600 }}>
          <img src="/kodefaber-logo.svg" alt="Kódefaber" style={{ height: '24px' }} />
        </a>
        <a
          href="/"
          style={{
            fontSize: '14px',
            color: '#141414',
            textDecoration: 'none',
            padding: '8px 16px',
            borderRadius: '999px',
            border: '1px solid rgba(20, 20, 20, 0.15)',
          }}
        >
          ← Back to Home
        </a>
      </header>
      <main
        style={{
          maxWidth: '820px',
          margin: '0 auto',
          padding: '120px 24px 80px',
          fontFamily: "var(--font-sans, 'Inter', sans-serif)",
          lineHeight: 1.7,
        }}
      >
        <p
          style={{
            fontSize: '12px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#5e5e5e',
            marginBottom: '12px',
          }}
        >
          Legal
        </p>
        <h1
          style={{
            fontFamily: "var(--font-sans, 'Inter', sans-serif)",
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: 600,
            letterSpacing: '-0.02em',
            marginBottom: '12px',
          }}
        >
          Privacy &amp; Policy
        </h1>
        <p style={{ fontSize: '14px', color: '#5e5e5e', marginBottom: '40px' }}>
          Last updated: December 11, 2026
        </p>

        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '10px' }}>
            1. Information We Collect
          </h2>
          <p style={{ color: '#333333', fontSize: '15px' }}>
            When you register for a cohort, request a syllabus, or book a guidance call on
            Kódefaber, we collect the details you provide—such as your full name, email address,
            phone/WhatsApp number, college or organization, year of study, coding experience, and
            project interests.
          </p>
        </section>

        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '10px' }}>
            2. How We Use Your Information
          </h2>
          <p style={{ color: '#333333', fontSize: '15px' }}>
            We use your information to deliver the requested syllabus, contact you regarding cohort
            admissions, schedule guidance calls, and share relevant program updates. We do not sell
            or rent your personal data to third parties.
          </p>
        </section>

        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '10px' }}>
            3. Data Storage &amp; Security
          </h2>
          <p style={{ color: '#333333', fontSize: '15px' }}>
            Your submissions are securely transmitted over HTTPS and stored in our internal
            admissions records. Access is restricted to authorized Kódefaber team members.
          </p>
        </section>

        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '10px' }}>
            4. Cookies &amp; Analytics
          </h2>
          <p style={{ color: '#333333', fontSize: '15px' }}>
            We may use essential cookies and basic analytics to understand site traffic, improve
            page performance, and remember your form submission state. You can disable cookies in
            your browser settings at any time.
          </p>
        </section>

        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '10px' }}>
            5. Your Rights &amp; Contact
          </h2>
          <p style={{ color: '#333333', fontSize: '15px' }}>
            You may request access to, correction of, or deletion of your personal information at
            any time by contacting our team through our official website channels.
          </p>
        </section>

        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '10px' }}>
            6. Changes to This Policy
          </h2>
          <p style={{ color: '#333333', fontSize: '15px' }}>
            We may update this Privacy &amp; Policy from time to time. Any changes will be posted on
            this page with an updated revision date.
          </p>
        </section>
      </main>
    </div>
  );
}
