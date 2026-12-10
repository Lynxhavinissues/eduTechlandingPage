import { useEffect, useRef } from 'react';
import './ApproachSection.css';

const MOTION_CSS = `
/* Launch Card Motion */
.lc-armed .lc-curve{clip-path:inset(0 100% 0 0)}
.lc-armed .lc-dot,.lc-armed .lc-ring{scale:0}
.lc-armed .lc-label,.lc-armed .lc-kpi-value,.lc-armed .lc-pill{opacity:0;translate:0 8px}
.lc-play .lc-curve{animation:lcD 1.3s cubic-bezier(.65,0,.35,1) forwards}
.lc-play .lc-dot{animation:lcP .5s cubic-bezier(.34,1.56,.64,1) var(--d,0s) forwards}
.lc-play .lc-label,.lc-play .lc-kpi-value,.lc-play .lc-pill{animation:lcU .5s ease-out var(--d,0s) forwards}
.lc-play .lc-ring{animation:lcP .5s cubic-bezier(.34,1.56,.64,1) 1.2s forwards,lcR 1.8s ease-in-out 1.7s infinite}
.lc-d-plan,.lc-l-plan{--d:.3s}.lc-d-design,.lc-l-design{--d:.6s}.lc-d-build,.lc-l-build{--d:.85s}
.lc-d-launch,.lc-l-launch{--d:1.1s}.lc-kpi-value{--d:.1s}.lc-pill{--d:1.3s}
@keyframes lcD{to{clip-path:inset(0)}}@keyframes lcP{to{scale:1}}@keyframes lcU{to{opacity:1;translate:0}}
@keyframes lcR{50%{scale:1.22;opacity:.55}}
.lc-canvas{transform:scale(var(--lc-s,1))}

/* CRM Card Motion */
.cc-armed .cc-up{opacity:0;translate:0 24px}
.cc-armed .cc-avatar,.cc-armed .cc-plus{scale:0}
.cc-armed .cc-divider{scale:0 1}
.cc-play .cc-up{animation:ccU .8s cubic-bezier(.16,1,.3,1) var(--d,0s) forwards}
.cc-play .cc-avatar{animation:ccP .5s cubic-bezier(.34,1.56,.64,1) var(--d) forwards}
.cc-play .cc-divider{animation:ccP .7s cubic-bezier(.16,1,.3,1) .75s forwards}
.cc-play .cc-plus{animation:ccR .6s cubic-bezier(.34,1.56,.64,1) 1.2s forwards}
.cc-play .cc-badge{animation:ccU .8s cubic-bezier(.16,1,.3,1) .85s forwards,ccG 2.4s ease-out 1.8s infinite}
.cc-layer-mid{--d:.08s}.cc-card{--d:.15s}.cc-av-1{--d:.4s}.cc-av-2{--d:.5s}.cc-av-3{--d:.6s}.cc-av-4{--d:.7s}
.cc-chip-1{--d:.9s}.cc-chip-2{--d:1s}.cc-chip-3{--d:1.1s}
@keyframes ccU{to{opacity:1;translate:0}}@keyframes ccP{to{scale:1}}
@keyframes ccR{from{rotate:-90deg}to{scale:1;rotate:0deg}}
@keyframes ccG{0%{box-shadow:0 0 0 0 #1095544d}100%{box-shadow:0 0 0 10px #10955400}}

/* Board Cursor Motion */
.bc-cursor{animation:var(--k) var(--t) ease-in-out var(--d) infinite;animation-play-state:paused}
.bc-live .bc-cursor{animation-play-state:running}
.bc-c-shohan{--k:bcA;--t:11s;--d:-2s}.bc-c-joy{--k:bcB;--t:12s;--d:-5s}.bc-c-jhon{--k:bcC;--t:10s;--d:0s}
.bc-c-sohel{--k:bcB;--t:13s;--d:-8s}.bc-c-mostahid{--k:bcA;--t:12.5s;--d:-6s}.bc-c-comment{--k:bcD;--t:14s;--d:-3s}
@keyframes bcA{0%,100%{translate:0 0}22%,30%{translate:-46px 28px}55%,62%{translate:18px 62px}80%{translate:34px 8px}}
@keyframes bcB{0%,100%{translate:0 0}18%,26%{translate:52px -24px}50%,58%{translate:86px 40px}78%{translate:20px 30px}}
@keyframes bcC{0%,100%{translate:0 0}20%,28%{translate:-58px 34px}48%,56%{translate:-14px 96px}76%{translate:40px 50px}}
@keyframes bcD{0%,100%{translate:0 0}30%,40%{translate:-30px -40px}70%,80%{translate:-60px 20px}}

/* KPI Card Motion */
.kc-armed .kc-line-box{scale:1 0}
.kc-armed .kc-bar{opacity:0;translate:-28px 0;scale:.6 1}
.kc-play .kc-line-box{animation:kcG .9s cubic-bezier(.16,1,.3,1) forwards}
.kc-play .kc-bar{animation:kcB .9s cubic-bezier(.16,1,.3,1) forwards}
.kc-hot{transform:translateY(-4px) scale(1.06);box-shadow:0 8px 20px #593fe055}
@keyframes kcG{to{scale:1}}@keyframes kcB{to{opacity:1;translate:0;scale:1}}

.approach-section .gradient-sweep {
  display: inline-block;
  vertical-align: baseline;
  background-image: linear-gradient(90deg, #ffffff 0% 33%, #8fe6f4 44%, #5b7cf0 50%, #f13ca4 56%, #ffffff 67% 100%);
  background-size: 380% 100%;
  background-position: 100% 0%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  animation: approachGradientSweep 5s ease-in-out infinite;
}

@keyframes approachGradientSweep {
  0%, 100% { background-position: 100% 0%; }
  50% { background-position: 0% 0%; }
}

.approach-section .card-item.is-light {
  background-color: transparent !important;
  background-image: url("data:image/svg+xml,%3Csvg width='720' height='900' viewBox='0 0 720 900' fill='none' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M720 39V0L0 0L0 39C24 45.4308 24 51.3165 24 63L24 827C24 844.525 24 844 0 851L0 900H720V851.224C696 844.659 696 844.525 696 827L696 63C696 51.3165 696 45.5 720 39Z' fill='%23FFFFFF'/%3E%3C/svg%3E") !important;
  background-size: 100% 100% !important;
  background-repeat: no-repeat !important;
}

.approach-section .cards-track {
  left: 0 !important;
  width: max-content !important;
  justify-content: flex-start !important;
  flex-shrink: 0 !important;
  will-change: transform;
}
`;

export default function ApproachSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const lcRef = useRef(null);
  const ccRef = useRef(null);
  const bcRef = useRef(null);
  const kcRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const underlay = section?.querySelector('.approach-underlay');
    const card1 = track?.querySelector('.is-card-1');
    if (!section || !track) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lcPlayed = false;
    let ccPlayed = false;
    let kcPlayed = false;
    let kcOn = false;

    const animateNum = (el, to, fmt, ms) => {
      if (!el) return;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / ms);
        el.textContent = fmt(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const playKpi = () => {
      const kc = kcRef.current;
      if (!kc) return;
      kc.classList.remove('kc-play');
      void kc.offsetWidth;
      kc.classList.add('kc-play');
      animateNum(
        kc.querySelector('.kc-pct'),
        93.3,
        (v) => `${v.toFixed(1).replace('.', ',')}%`,
        1400
      );
      kc.querySelectorAll('.kc-val').forEach((v, i) => {
        if (v.parentNode) v.parentNode.style.animationDelay = `${0.35 + i * 0.15}s`;
        setTimeout(() => animateNum(v, 134, (x) => `${Math.round(x)}M`, 900), 350 + i * 150);
      });
    };

    const isCardVisible = (el) => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.left < window.innerWidth * 0.9 && r.right > window.innerWidth * 0.05;
    };

    const checkCardAnimations = () => {
      if (reduced) return;
      if (!lcPlayed && isCardVisible(lcRef.current)) {
        lcPlayed = true;
        lcRef.current.classList.add('lc-play');
      }
      if (!ccPlayed && isCardVisible(ccRef.current)) {
        ccPlayed = true;
        const cc = ccRef.current;
        cc.classList.add('cc-play');
        cc.querySelectorAll('.cc-count').forEach((n, i) => {
          const targetVal = Number(n.dataset.target || n.textContent);
          n.dataset.target = String(targetVal);
          const start = performance.now() + 900 + i * 100;
          const step = (now) => {
            const p = Math.min(1, Math.max(0, (now - start) / 700));
            n.textContent = String(Math.round(targetVal * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      }
      if (bcRef.current) {
        bcRef.current.classList.toggle('bc-live', isCardVisible(bcRef.current));
      }
      if (kcRef.current) {
        kcOn = isCardVisible(kcRef.current);
        if (kcOn && !kcPlayed) {
          kcPlayed = true;
          playKpi();
        }
      }
    };

    let targetP = 0;
    let currentP = 0;
    let scrollRaf = null;

    const computeProgress = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return 0;
      return Math.max(0, Math.min(1, -rect.top / scrollable));
    };

    const applyProgress = (p) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const totalTravel = Math.max(0, track.scrollWidth);

      const x = vw - p * totalTravel;
      track.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;

      // Exact IX2 a-306 bottom-right entrance for Card 1 (p: 0 -> 0.25)
      if (card1) {
        const t = Math.max(0, Math.min(1, p / 0.25));
        const eased = 1 - Math.pow(1 - t, 3);
        const cx = (1 - eased) * (vw * 0.45);
        const cy = (1 - eased) * (vh * 0.7);
        const sc = 0.62 + eased * 0.38;
        const rot = (1 - eased) * 6;
        card1.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
      }

      // Underlay fades out as Card 1 rises into center (p: 0.10 -> 0.26)
      if (underlay) {
        const fadeT = Math.max(0, Math.min(1, (p - 0.1) / 0.16));
        underlay.style.opacity = (1 - fadeT).toFixed(3);
        underlay.style.transform = `scale(${(1 - fadeT * 0.06).toFixed(3)})`;
      }
    };

    const tickTrack = () => {
      scrollRaf = null;
      targetP = computeProgress();
      currentP += (targetP - currentP) * 0.14;
      if (Math.abs(targetP - currentP) < 0.0004) {
        currentP = targetP;
      } else {
        scrollRaf = requestAnimationFrame(tickTrack);
      }
      applyProgress(currentP);
      checkCardAnimations();
    };

    const onScroll = () => {
      if (!scrollRaf) {
        scrollRaf = requestAnimationFrame(tickTrack);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    const resizeObservers = [];
    const observeScale = (el, baseWidth, isCssVar) => {
      if (!el || !('ResizeObserver' in window)) return;
      const fit = () => {
        const ratio = el.clientWidth / baseWidth;
        if (isCssVar) {
          el.style.setProperty('--lc-s', String(ratio));
        } else if (el.firstElementChild) {
          el.firstElementChild.style.transform = `scale(${ratio})`;
        }
      };
      fit();
      const ro = new ResizeObserver(fit);
      ro.observe(el);
      resizeObservers.push(ro);
    };

    observeScale(lcRef.current, 684, true);
    observeScale(ccRef.current, 684, false);
    observeScale(bcRef.current, 726, false);
    observeScale(kcRef.current, 736, false);

    if (!reduced) {
      lcRef.current?.classList.add('lc-armed');
      ccRef.current?.classList.add('cc-armed');
      kcRef.current?.classList.add('kc-armed');
    }

    let typedTimer = null;
    const typedEl = bcRef.current?.querySelector('.bc-typed');
    if (!reduced && typedEl) {
      const word = 'have a look...';
      let idx = 0;
      let dir = 1;
      typedEl.textContent = '';
      const stepType = () => {
        if (bcRef.current?.classList.contains('bc-live')) {
          idx += dir;
          typedEl.textContent = word.slice(0, idx);
          if (idx === word.length) dir = -1;
          else if (idx === 0) dir = 1;
        }
        typedTimer = setTimeout(
          stepType,
          idx === word.length ? 1800 : idx === 0 ? 700 : dir > 0 ? 110 : 40
        );
      };
      stepType();
    }

    const bars = kcRef.current ? kcRef.current.querySelectorAll('.kc-bar') : [];
    let k = 0;
    const kpiInterval = setInterval(() => {
      if (!kcOn || !bars.length) return;
      bars.forEach((b) => b.classList.remove('kc-hot'));
      bars[k++ % bars.length].classList.add('kc-hot');
    }, 1600);

    const pill = kcRef.current?.querySelector('.kc-pill');
    const onPillClick = () => {
      kcRef.current?.classList.add('kc-armed');
      playKpi();
    };
    pill?.addEventListener('click', onPillClick);

    currentP = computeProgress();
    applyProgress(currentP);
    checkCardAnimations();

    return () => {
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      clearTimeout(typedTimer);
      clearInterval(kpiInterval);
      pill?.removeEventListener('click', onPillClick);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      resizeObservers.forEach((r) => r.disconnect());
    };
  }, []);

  return (
    <>
      <style>{MOTION_CSS}</style>
      <section ref={sectionRef} className="approach-section" style={{ backgroundColor: '#010101' }}>
        <div className="approach-sticky">
          <div className="approach-underlay">
            <div className="text-block-780 center">
              <div className="underlay-badge">
                <div>The Outcome</div>
              </div>
              <h2 className="heading-h1 text-white _400">
                The Future Doesn't Need More AI Users. It Needs <br></br>AI Engineers.
                <span className="gradient-sweep">Be the Mind Behind the Machine.</span>
              </h2>
            </div>
          </div>

          <div ref={trackRef} className="cards-track">
            {/* Card 1: Light, text top + laptop image bottom */}
            <div className="card-item is-card-1 is-light">
              <div className="approach-card-content approach-card-content--split-top">
                <div className="text-block-580 center _1">
                  <h2 className="heading-h2">Discover What Makes AI Intelligent</h2>
                  <div className="text-body-18">
                  Go beyond using AI tools. Understand the models, algorithms, architectures, and technologies that power them. Develop the technical depth to understand how intelligent systems work, why they work, and how to engineer them yourself.
                  </div>
                </div>
                <div className="approach-card-media approach-card-media--bleed-bottom">
                  <img
                    src="/assets/firstcardddd.svg"
                    alt="Live cohort session"
                    className="approach-card-img approach-card-img--laptop"
                    draggable={false}
                  />
                </div>
              </div>
            </div>

            {/* Card 2: Dark, hands + book image top + text bottom */}
            <div className="card-item is-dark">
              <div className="approach-card-content approach-card-content--split-bottom">
                <div className="approach-card-media approach-card-media--bleed-top">
                  <img
                    src="/assets/secondcardimng.svg"
                    alt="Hands passing a book"
                    className="approach-card-img approach-card-img--hands"
                    draggable={false}
                  />
                </div>
                <div className="text-block-420 center">
                  <h2 className="heading-h2 text-white">Turn Knowledge Into Creation</h2>
                  <div className="text-body-18 text-white-90">
                   Move from consuming technology to creating it. Design intelligent systems, connect different technologies, develop AI-powered applications, and experience the complete journey from your first line of code to a working product.
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Light, text top + rocket image bottom */}
            <div className="card-item is-light">
              <div className="approach-card-content approach-card-content--split-top">
                <div className="text-block-420 center">
                  <h2 className="heading-h2">It Goes Beyond Just Knowing</h2>
                  <div className="text-body-18">
                    Prepare yourself for more than technical interviews. Develop practical engineering capabilities, work with industry-relevant technologies, solve real-world challenges, and build the confidence to contribute meaningfully to the world of AI.
                  </div>
                </div>
                <div className="approach-card-media approach-card-media--inset-bottom">
                  <img
                    src="/assets/thirdcardimg.svg"
                    alt="Rocket launch over horizon"
                    className="approach-card-img approach-card-img--rocket"
                    draggable={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
