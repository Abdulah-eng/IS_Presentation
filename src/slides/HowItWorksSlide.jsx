import React from 'react';
import { motion } from 'framer-motion';
import {
  BellRinging,
  Brain,
  Check,
  Heartbeat,
  PaperPlaneTilt,
  ShieldCheck,
  TerminalWindow,
} from '@phosphor-icons/react';
import { EASE, Reveal, WordTitle } from '../components/DeckPrimitives';

const LOOP_STAGES = [
  { icon: TerminalWindow, label: 'Execute', sub: 'Lab .exe & Trello C2' },
  { icon: Heartbeat, label: 'Monitor', sub: 'Sentinel health check' },
  { icon: BellRinging, label: 'Alert', sub: 'Ping Controller on risk' },
  { icon: Brain, label: 'Regenerate', sub: 'AI builds new .exe' },
  { icon: PaperPlaneTilt, label: 'Redeploy', sub: 'Deliver new payload' },
];

export function HowItWorksSlide({ step }) {
  const showPing = step >= 1;
  const rebuilt = step >= 2;
  const ring = { cx: 540, cy: 640, r: 250 };
  const lap = 8;
  const startDelay = 1.8;

  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 72, gap: 18 }}>
        <WordTitle size={112}>How Hydra works</WordTitle>
        <Reveal delay={0.35}>
          <p className="subtitle">
            Continuous monitoring and AI-driven payload recovery inside a controlled lab.
          </p>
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

      <Reveal
        delay={startDelay}
        y={0}
        style={{ position: 'absolute', left: ring.cx, top: ring.cy, width: 0, height: 0 }}
      >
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
              style={{ position: 'absolute', left: x - 54, top: y - 54, width: 108, height: 108 }}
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
                <Icon size={48} weight="bold" />
              </div>
            </motion.div>
            <Reveal
              delay={0.85 + idx * 0.15}
              y={8}
              style={{
                position: 'absolute',
                left: x - 130,
                top: y + 60,
                width: 260,
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 27, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
                {stage.label}
              </div>
              <div style={{ fontSize: 17, fontWeight: 600, color: 'var(--ink-2)', marginTop: 3 }}>
                {stage.sub}
              </div>
            </Reveal>
          </div>
        );
      })}

      <Reveal
        delay={1.5}
        style={{ position: 'absolute', left: ring.cx - 160, top: ring.cy - 44, width: 320, textAlign: 'center' }}
      >
        <div style={{ fontSize: 54, fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 1 }}>24/7</div>
        <div style={{ fontSize: 21, fontWeight: 600, color: 'var(--ink-2)', marginTop: 8 }}>
          Autonomous health loop
        </div>
      </Reveal>

      <div style={{ position: 'absolute', left: 1050, top: 300, width: 750 }}>
        <Reveal show={showPing}>
          <div style={{ fontSize: 48, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.08 }}>
            Threat detected. Sentinel pings.
          </div>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={showPing ? { opacity: 1, x: 0 } : { opacity: 0, x: 80 }}
          transition={{ type: 'spring', stiffness: 120, damping: 18, delay: showPing ? 0.2 : 0 }}
          style={{
            marginTop: 28,
            background: '#fff',
            borderRadius: 20,
            padding: '26px 30px 28px',
            boxShadow: '0 30px 70px rgb(1 1 44 / 0.14), 0 0 0 1px rgb(1 1 44 / 0.06)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 20, color: 'var(--ink-2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: 'var(--ink)',
                  color: '#fff',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <Heartbeat size={20} weight="bold" />
              </span>
              <b style={{ color: 'var(--ink)' }}>M3 Sentinel</b>
              <span>via Trello / HTTPS</span>
            </div>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: 999,
                background: 'var(--tint)',
                color: 'var(--ink)',
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              Lab VM
            </span>
          </div>

          <div style={{ fontSize: 26, lineHeight: 1.38, marginTop: 18, color: 'var(--ink)' }}>
            Reverse shell active via <b>Trello</b>. Victim defenses are closing in on the running <b>.exe</b> — alerting <b>M5 Controller</b>.
          </div>

          <div style={{ position: 'relative', height: 64, marginTop: 24 }}>
            <motion.div
              animate={rebuilt ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: rebuilt ? 0.25 : 0 }}
              style={{ position: 'absolute', inset: 0, display: 'flex', gap: 14 }}
            >
              <motion.span
                animate={rebuilt ? { scale: [1, 0.92, 1] } : { scale: 1 }}
                transition={{ duration: 0.3 }}
                style={{
                  background: 'var(--ink)',
                  color: '#fff',
                  borderRadius: 12,
                  padding: '0 28px',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                AI Generate New .exe
              </motion.span>
              <span
                style={{
                  border: '2px solid var(--line)',
                  borderRadius: 12,
                  padding: '0 24px',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: 24,
                  fontWeight: 600,
                  color: 'var(--ink-2)',
                }}
              >
                Inspect telemetry
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={rebuilt ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.4, ease: EASE, delay: rebuilt ? 0.45 : 0 }}
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                fontSize: 26,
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
                  flex: 'none',
                }}
              >
                <Check size={28} weight="bold" />
              </span>
              New AI-built .exe verified (SHA-256) &amp; delivered.
            </motion.div>
          </div>
        </motion.div>

        <Reveal show={rebuilt} delay={0.8} style={{ marginTop: 32 }}>
          <p style={{ margin: 0, fontSize: 28, lineHeight: 1.38, color: 'var(--ink-2)' }}>
            <b style={{ color: 'var(--ink)' }}>Authorized lab execution.</b> All reverse-shell access, AI payload regeneration, and redeployment run strictly with explicit permission in an isolated laboratory environment.
          </p>
          <div
            style={{
              marginTop: 18,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 18px',
              borderRadius: 999,
              background: '#dff3e4',
              color: '#1d6b34',
              fontSize: 19,
              fontWeight: 700,
            }}
          >
            <ShieldCheck size={22} weight="fill" />
            Permissioned &amp; Controlled Lab Environment
          </div>
        </Reveal>
      </div>
    </div>
  );
}
