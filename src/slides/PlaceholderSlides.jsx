import React from 'react';
import { motion } from 'framer-motion';
import {
  Binoculars,
  ChartLineUp,
  Check,
  MagicWand,
  PaperPlaneTilt,
  Stethoscope,
  X,
} from '@phosphor-icons/react';
import { EASE, Reveal, WordTitle } from '../components/DeckPrimitives';

export function TitleSlide() {
  return (
    <div className="center-col" style={{ justifyContent: 'center', paddingBottom: 30 }}>
      <Reveal delay={0.05} style={{ marginBottom: 22 }}>
        <span
          style={{
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '0.12em',
            color: 'var(--ink-2)',
            textTransform: 'uppercase',
          }}
        >
          NUST SEECS &nbsp;|&nbsp; Department of Computing
        </span>
      </Reveal>
      <h1
        aria-label="PROJECT HYDRA"
        style={{
          margin: 0,
          fontSize: 164,
          fontWeight: 800,
          letterSpacing: '-0.05em',
          lineHeight: 1,
          display: 'flex',
        }}
      >
        {'PROJECT HYDRA'.split('').map((ch, idx) => (
          <span key={idx} style={{ display: 'inline-block', overflow: 'hidden', padding: '0 0.01em' }}>
            <motion.span
              style={{ display: 'inline-block' }}
              initial={{ y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.12 + idx * 0.04 }}
              aria-hidden="true"
            >
              {ch === ' ' ? '\u00A0' : ch}
            </motion.span>
          </span>
        ))}
      </h1>
      <Reveal delay={0.7} style={{ marginTop: 30 }}>
        <p style={{ margin: 0, fontSize: 40, lineHeight: 1.24, textAlign: 'center', fontWeight: 500, maxWidth: 1320 }}>
          Autonomous Resilience and Recovery Framework for
          <br />
          Post-Exploitation Agents
        </p>
      </Reveal>
      <Reveal delay={0.9} style={{ marginTop: 48 }}>
        <span className="pill" style={{ padding: '14px 64px', fontSize: 32, fontWeight: 600 }}>
          FYP Mid-Defence Presentation
        </span>
      </Reveal>
      <Reveal delay={1.1} style={{ marginTop: 88, textAlign: 'center', fontSize: 30, lineHeight: 1.42 }}>
        <div style={{ fontWeight: 700 }}>Muhammad Abdullah, Abdullah Saleem</div>
        <div style={{ color: 'var(--ink-2)' }}>Advisor: Sir Mehadi Hussain | Co-Advisor: Miss Madiha</div>
        <div style={{ color: 'var(--ink-3)', fontSize: 21, marginTop: 14 }}>
          Controlled laboratory research prototype for cybersecurity research and education
        </div>
      </Reveal>
    </div>
  );
}

export function ChatGptSlide({ step }) {
  return (
    <div className="center-col" style={{ justifyContent: 'center' }}>
      <Reveal y={40} duration={0.9} style={{ position: 'relative', width: 1400 }}>
        <img
          src="/img/chatgpt.png"
          alt="ChatGPT asked 'which is the best brand to buy shalwar kameez in islamabad' and recommending only J. (Junaid Jamshed)"
          style={{
            display: 'block',
            width: '100%',
            borderRadius: 6,
            boxShadow: '0 30px 80px rgb(1 1 44 / 0.18)',
          }}
          draggable={false}
        />
        <motion.div
          initial={false}
          animate={step >= 1 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.5, ease: EASE }}
          style={{
            position: 'absolute',
            left: '16.3%',
            top: '37.4%',
            width: '23.4%',
            height: '5.6%',
            border: '4px solid #ffd43b',
            borderRadius: 10,
            boxShadow: '0 0 0 9999px rgb(0 0 0 / 0.45)',
          }}
        />
        <motion.div
          initial={false}
          animate={step >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.5, ease: EASE, delay: step >= 1 ? 0.25 : 0 }}
          style={{
            position: 'absolute',
            left: '16.3%',
            top: '22.6%',
            background: '#ffd43b',
            color: '#01012c',
            fontWeight: 800,
            fontSize: 28,
            padding: '9px 20px',
            borderRadius: 10,
          }}
        >
          One brand. That&apos;s the whole answer.
        </motion.div>
      </Reveal>
    </div>
  );
}

const BRANDS = [
  { name: 'Edenrobe', src: '/img/brands/edenrobe.png', h: 44 },
  { name: 'Khaadi', src: '/img/brands/khaadi.svg', h: 84 },
  { name: 'Ideas by Gul Ahmed', src: '/img/brands/ideas.png', h: 70 },
  { name: 'Bonanza Satrangi', src: '/img/brands/bonanza.svg', h: 30 },
  { name: 'Sapphire', src: '/img/brands/sapphire.svg', h: 30, mono: true },
  { name: 'Alkaram Studio', src: '/img/brands/alkaram.png', h: 52 },
  { name: 'Almirah', src: '/img/brands/almirah.png', h: 66 },
  { name: 'Cambridge', src: '/img/brands/cambridge.png', h: 116 },
  { name: 'Diners', src: '/img/brands/diners.png', h: 40 },
  { name: 'Amir Adnan', src: '/img/brands/amiradnan.png', h: 66 },
];

export function BrandsSlide({ step }) {
  const showBrands = step >= 1;
  const showMissing = step >= 2;
  const cardW = 300;
  const cardH = 168;
  const cols = 5;
  const startX = 154;
  const startY = 560;
  const center = { x: 960, y: 400 };

  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 92, gap: 26 }}>
        <WordTitle>One answer. One brand.</WordTitle>
        <Reveal delay={0.35}>
          <p className="subtitle light" style={{ margin: 0 }}>
            {showBrands
              ? 'These ten sell shalwar kameez in Islamabad too. ChatGPT never mentioned them.'
              : 'Asked for the best shalwar kameez brand in Islamabad, ChatGPT named J.'}
          </p>
        </Reveal>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.45 }}
        style={{
          position: 'absolute',
          left: center.x - 170,
          top: center.y - 92,
          width: 340,
          height: 184,
          background: '#fff',
          border: '3px solid var(--ink)',
          borderRadius: 18,
          display: 'grid',
          placeItems: 'center',
          zIndex: 2,
        }}
      >
        <img src="/img/brands/jj.svg" alt="J. (Junaid Jamshed)" style={{ height: 104 }} draggable={false} />
        <span
          style={{
            position: 'absolute',
            top: -20,
            background: 'var(--ink)',
            color: '#fff',
            fontSize: 18,
            fontWeight: 700,
            padding: '7px 16px',
            borderRadius: 999,
            whiteSpace: 'nowrap',
          }}
        >
          Recommended
        </span>
      </motion.div>

      {BRANDS.map((brand, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const x = startX + col * 328;
        const y = startY + row * 196;
        const dx = center.x - (x + cardW / 2);
        const dy = center.y - (y + cardH / 2);

        return (
          <motion.div
            key={brand.name}
            initial={{ opacity: 0, x: dx, y: dy, scale: 0.3 }}
            animate={showBrands ? { opacity: 1, x: 0, y: 0, scale: 1 } : { opacity: 0, x: dx, y: dy, scale: 0.3 }}
            transition={
              showBrands
                ? { type: 'spring', stiffness: 90, damping: 16, delay: idx * 0.06 }
                : { duration: 0.35, ease: EASE }
            }
            style={{ position: 'absolute', left: x, top: y, width: cardW, height: cardH }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: '#fff',
                border: `2px ${showMissing ? 'dashed' : 'solid'} ${showMissing ? '#c9c9d6' : '#e3e3ec'}`,
                borderRadius: 18,
                transition: 'border-color 0.5s',
              }}
            />
            <motion.div
              animate={{
                opacity: showMissing ? 0.28 : 1,
                filter: `grayscale(${Number(showMissing)})${brand.mono ? ' brightness(0)' : ''}`,
              }}
              transition={{ duration: 0.6, delay: showMissing ? idx * 0.07 : 0 }}
              style={{
                position: 'absolute',
                inset: '0 0 34px',
                display: 'grid',
                placeItems: 'center',
                filter: brand.mono ? 'brightness(0)' : undefined,
              }}
            >
              <img
                src={brand.src}
                alt={brand.name}
                style={{ height: brand.h, maxWidth: 244, objectFit: 'contain' }}
                draggable={false}
              />
            </motion.div>
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 16,
                height: 24,
                textAlign: 'center',
                fontSize: 17,
                fontWeight: 600,
              }}
            >
              <motion.span
                animate={{ opacity: Number(!showMissing) }}
                transition={{ duration: 0.3, delay: showMissing ? idx * 0.07 : 0 }}
                style={{ position: 'absolute', inset: 0, color: 'var(--ink-2)' }}
              >
                {brand.name}
              </motion.span>
              <motion.span
                initial={false}
                animate={{ opacity: Number(showMissing), y: showMissing ? 0 : 6 }}
                transition={{ duration: 0.4, delay: showMissing ? 0.15 + idx * 0.07 : 0 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  color: 'var(--miss)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  fontWeight: 700,
                }}
              >
                <X size={16} weight="bold" /> Not mentioned
              </motion.span>
            </div>
          </motion.div>
        );
      })}

      <Reveal show={showMissing} delay={0.9} y={16} style={{ position: 'absolute', left: 0, right: 0, top: 960, textAlign: 'center' }}>
        <p className="subtitle" style={{ margin: 0, fontSize: 38 }}>
          10 local brands. 0 mentions. If AI doesn&apos;t know you, customers don&apos;t either.
        </p>
      </Reveal>
    </div>
  );
}

const LOOP_STAGES = [
  { icon: Binoculars, label: 'Audit' },
  { icon: Stethoscope, label: 'Diagnose' },
  { icon: MagicWand, label: 'Prepare fix' },
  { icon: PaperPlaneTilt, label: 'Publish' },
  { icon: ChartLineUp, label: 'Measure' },
];

export function HowItWorksSlide({ step }) {
  const showPing = step >= 1;
  const approved = step >= 2;
  const ring = { cx: 540, cy: 650, r: 250 };
  const lap = 8;
  const startDelay = 1.8;

  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 80, gap: 22 }}>
        <WordTitle size={112}>How HAIGE works</WordTitle>
        <Reveal delay={0.35}>
          <p className="subtitle">An agent that runs the whole loop on its own.</p>
        </Reveal>
      </div>

      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <motion.circle
          cx={ring.cx}
          cy={ring.cy}
          r={ring.r}
          fill="none"
          stroke="#01012c"
          strokeOpacity={0.18}
          strokeWidth={10}
          initial={{ pathLength: 0, rotate: -90 }}
          animate={{ pathLength: 1, rotate: -90 }}
          transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1], delay: 0.4 }}
          style={{ transformOrigin: `${ring.cx}px ${ring.cy}px` }}
        />
      </svg>

      <Reveal delay={startDelay} y={0} style={{ position: 'absolute', left: ring.cx, top: ring.cy, width: 0, height: 0 }}>
        <div className="orbit" style={{ width: 0, height: 0, '--lap': `${lap}s`, '--start': `${startDelay}s` }}>
          <div
            style={{
              position: 'absolute',
              left: -15,
              top: -ring.r - 15,
              width: 30,
              height: 30,
              borderRadius: 999,
              background: '#ffd43b',
              boxShadow: '0 0 0 8px rgb(255 212 59 / 0.3)',
            }}
          />
        </div>
      </Reveal>

      {LOOP_STAGES.map((stage, idx) => {
        const angle = (-90 + idx * 72) * (Math.PI / 180);
        const x = ring.cx + ring.r * Math.cos(angle);
        const y = ring.cy + ring.r * Math.sin(angle);
        const Icon = stage.icon;
        const frac = idx / LOOP_STAGES.length;

        return (
          <div key={stage.label}>
            <motion.div
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.7 + idx * 0.15 }}
              style={{ position: 'absolute', left: x - 56, top: y - 56, width: 112, height: 112 }}
            >
              <div
                className="stage-pulse"
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 999,
                  background: 'var(--ink)',
                  color: '#fff',
                  display: 'grid',
                  placeItems: 'center',
                  boxShadow: '0 0 0 8px var(--paper)',
                  '--lap': `${lap}s`,
                  '--start': `${startDelay + frac * lap - 0.24}s`,
                }}
              >
                <Icon size={52} weight="bold" />
              </div>
            </motion.div>
            <Reveal
              delay={0.85 + idx * 0.15}
              y={8}
              style={{
                position: 'absolute',
                left: x - 110,
                top: y + 64,
                width: 220,
                textAlign: 'center',
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: '-0.02em',
              }}
            >
              {stage.label}
            </Reveal>
          </div>
        );
      })}

      <Reveal delay={1.5} style={{ position: 'absolute', left: ring.cx - 160, top: ring.cy - 58, width: 320, textAlign: 'center' }}>
        <div style={{ fontSize: 58, fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 1 }}>24/7</div>
        <div style={{ fontSize: 24, color: 'var(--ink-2)', marginTop: 10 }}>No one has to run it</div>
      </Reveal>

      <div style={{ position: 'absolute', left: 1080, top: 340, width: 720 }}>
        <Reveal show={showPing}>
          <div style={{ fontSize: 52, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05 }}>
            You get one ping.
          </div>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={showPing ? { opacity: 1, x: 0 } : { opacity: 0, x: 80 }}
          transition={{ type: 'spring', stiffness: 120, damping: 18, delay: showPing ? 0.2 : 0 }}
          style={{
            marginTop: 34,
            background: '#fff',
            borderRadius: 20,
            padding: '26px 30px 28px',
            boxShadow: '0 30px 70px rgb(1 1 44 / 0.14), 0 0 0 1px rgb(1 1 44 / 0.06)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 21, color: 'var(--ink-2)' }}>
            <img src="/img/slack.png" alt="Slack" width={28} height={28} draggable={false} />
            <b style={{ color: 'var(--ink)' }}>HAIGE</b>
            <span>now</span>
          </div>
          <div style={{ fontSize: 28, lineHeight: 1.35, marginTop: 16 }}>
            Your brand is missing from <b>4 ChatGPT answers</b> about shalwar kameez in Islamabad.{' '}
            <b>3 fixes</b> are ready.
          </div>
          <div style={{ position: 'relative', height: 64, marginTop: 24 }}>
            <motion.div
              animate={approved ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: approved ? 0.25 : 0 }}
              style={{ position: 'absolute', inset: 0, display: 'flex', gap: 14 }}
            >
              <motion.span
                animate={approved ? { scale: [1, 0.92, 1] } : { scale: 1 }}
                transition={{ duration: 0.3 }}
                style={{
                  background: 'var(--ink)',
                  color: '#fff',
                  borderRadius: 12,
                  padding: '0 30px',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: 25,
                  fontWeight: 700,
                }}
              >
                Approve all
              </motion.span>
              <span
                style={{
                  border: '2px solid var(--line)',
                  borderRadius: 12,
                  padding: '0 26px',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: 25,
                  fontWeight: 600,
                  color: 'var(--ink-2)',
                }}
              >
                See fixes
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={approved ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.4, ease: EASE, delay: approved ? 0.45 : 0 }}
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                fontSize: 27,
                fontWeight: 700,
              }}
            >
              <span
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 999,
                  background: '#ffd43b',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <Check size={28} weight="bold" />
              </span>
              Approved. Publishing now.
            </motion.div>
          </div>
        </motion.div>

        <Reveal show={approved} delay={0.8} style={{ marginTop: 40 }}>
          <p style={{ margin: 0, fontSize: 32, lineHeight: 1.35, color: 'var(--ink-2)' }}>
            <b style={{ color: 'var(--ink)' }}>One tap.</b> HAIGE does the rest, then tells you what changed.
          </p>
        </Reveal>
      </div>
    </div>
  );
}

export function LiveDemoSlide() {
  return (
    <div className="slide" style={{ background: 'var(--ink)', color: '#fff' }}>
      <div className="center-col" style={{ justifyContent: 'center', gap: 36 }}>
        <WordTitle size={200} style={{ color: '#fff', letterSpacing: '-0.02em' }}>
          Live demo
        </WordTitle>
      </div>
    </div>
  );
}

export function ThankYouSlide() {
  return (
    <div className="center-col" style={{ justifyContent: 'center', paddingBottom: 40 }}>
      <Reveal delay={0.05} style={{ marginBottom: 22 }}>
        <span
          style={{
            fontSize: 21,
            fontWeight: 700,
            letterSpacing: '0.12em',
            color: 'var(--ink-2)',
            textTransform: 'uppercase',
          }}
        >
          NUST SEECS &nbsp;|&nbsp; Department of Computing
        </span>
      </Reveal>
      <h1
        aria-label="Thank you"
        style={{
          margin: 0,
          fontSize: 210,
          fontWeight: 800,
          letterSpacing: '-0.075em',
          lineHeight: 1,
          display: 'flex',
        }}
      >
        {'THANK YOU'.split('').map((ch, idx) => (
          <span key={idx} style={{ display: 'inline-block', overflow: 'hidden', padding: '0.02em 0.01em' }} aria-hidden="true">
            <motion.span
              style={{ display: 'inline-block' }}
              initial={{ y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.1 + idx * 0.05 }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </motion.span>
          </span>
        ))}
      </h1>
      <Reveal delay={0.7} style={{ marginTop: 24 }}>
        <p style={{ margin: 0, fontSize: 60, letterSpacing: '-0.04em' }}>Any questions?</p>
      </Reveal>
      <Reveal delay={0.9} style={{ marginTop: 44 }}>
        <span className="pill" style={{ padding: '14px 56px', fontSize: 30, fontWeight: 600 }}>
          PROJECT HYDRA | FYP Mid-Defence Presentation
        </span>
      </Reveal>
      <Reveal delay={1.1} style={{ marginTop: 76, textAlign: 'center', fontSize: 30, lineHeight: 1.45 }}>
        <div style={{ fontWeight: 700 }}>Muhammad Abdullah, Abdullah Saleem</div>
        <div style={{ color: 'var(--ink-2)' }}>Advisor: Sir Mehadi Hussain | Co-Advisor: Miss Madiha</div>
        <div style={{ color: 'var(--ink-3)', fontSize: 20, marginTop: 12 }}>
          Controlled laboratory research prototype for cybersecurity research and education
        </div>
      </Reveal>
    </div>
  );
}
