import React from 'react';
import skillAcrossHtml from './skillAcrossLandingPage.html?raw';

export default function SkillAcrossLandingPageAd() {
  return (
    <iframe
      srcDoc={skillAcrossHtml}
      title="SkillAcross x Kodefaber"
      style={{
        width: '100%',
        height: '100vh',
        border: 'none',
        display: 'block',
      }}
    />
  );
}
