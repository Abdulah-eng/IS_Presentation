import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  Prohibit,
  Pulse,
  TerminalWindow,
  WarningCircle,
} from '@phosphor-icons/react';
import { EASE, Reveal, WordTitle } from '../components/DeckPrimitives';

const FLOW_CARDS = [
  {
    step: '01',
    icon: TerminalWindow,
    title: 'Agent Deployed',
    desc: 'Post-exploitation agent runs tasks on the target via cloud transport.',
    tone: 'neutral',
  },
  {
    step: '02',
    icon: Prohibit,
    title: 'Defenses Strike',
    desc: 'Endpoint security deletes the binary, wipes persistence, or blocks execution.',
    tone: 'alert',
  },
  {
    step: '03',
    icon: WarningCircle,
    title: 'Total Silence',
    desc: 'Session drops with zero machine-readable diagnosis. Manual rebuild required.',
    tone: 'dark',
  },
];

const SRS_METRICS = [
  { value: '30s', label: 'Sentinel heartbeat interval' },
  { value: '≤ 60s', label: 'Mean time to detect loss' },
  { value: '≤ 5 min', label: 'Target verified recovery' },
];

export function ProblemSlide({ step }) {
  const showSolutionBanner = step >= 1;

  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 76, gap: 16 }}>
        <WordTitle wide>When defenses strike</WordTitle>
        <Reveal delay={0.3}>
          <p className="subtitle light" style={{ margin: 0, fontSize: 29 }}>
            Conventional frameworks assume the agent survives. Once removed, the operator only sees silence.
          </p>
        </Reveal>
      </div>

      {/* 3-card problem progression */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 290,
          width: 1680,
          display: 'grid',
          gridTemplateColumns: '1fr 56px 1fr 56px 1fr',
          alignItems: 'center',
        }}
      >
        {FLOW_CARDS.map((card, idx) => {
          const Icon = card.icon;
          const isDark = card.tone === 'dark';
          const isAlert = card.tone === 'alert';

          return (
            <React.Fragment key={card.step}>
              <Reveal delay={0.45 + idx * 0.16} y={26}>
                <div
                  style={{
                    height: 360,
                    borderRadius: 24,
                    background: isDark ? 'var(--ink)' : 'var(--card)',
                    border: isAlert
                      ? '2.5px solid var(--miss)'
                      : isDark
                        ? '2.5px solid var(--ink)'
                        : '2px solid var(--line)',
                    padding: '34px 34px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    color: isDark ? '#ffffff' : 'var(--ink)',
                    boxShadow: isDark ? '0 24px 60px rgb(1 1 44 / 0.18)' : 'none',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div
                      style={{
                        width: 68,
                        height: 68,
                        borderRadius: 999,
                        background: isAlert
                          ? '#fbe9e7'
                          : isDark
                            ? 'rgba(255,255,255,0.14)'
                            : 'var(--tint)',
                        color: isAlert ? 'var(--miss)' : isDark ? '#ffd43b' : 'var(--ink)',
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <Icon size={34} weight="bold" />
                    </div>
                    <span
                      className="num"
                      style={{
                        fontSize: 24,
                        color: isAlert ? 'var(--miss)' : isDark ? '#9f9fc4' : 'var(--ink-3)',
                      }}
                    >
                      {card.step}
                    </span>
                  </div>

                  <div>
                    <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
                      {card.title}
                    </div>
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 500,
                        lineHeight: 1.4,
                        marginTop: 12,
                        color: isDark ? '#d7d7eb' : 'var(--ink-2)',
                      }}
                    >
                      {card.desc}
                    </div>
                  </div>
                </div>
              </Reveal>

              {idx < FLOW_CARDS.length - 1 && (
                <Reveal delay={0.55 + idx * 0.16} y={0} style={{ display: 'grid', placeItems: 'center' }}>
                  <ArrowRight size={32} weight="bold" color="var(--ink-3)" />
                </Reveal>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Step 1 yellow callout + Hydra control-problem metrics */}
      <motion.div
        initial={false}
        animate={showSolutionBanner ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: 0.5, ease: EASE }}
        style={{
          position: 'absolute',
          left: 120,
          top: 710,
          width: 1680,
          borderRadius: 24,
          background: 'var(--card)',
          border: '2px solid var(--ink)',
          padding: '28px 36px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 36,
          boxShadow: '0 24px 60px rgb(1 1 44 / 0.10)',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 820 }}>
          <span
            style={{
              alignSelf: 'flex-start',
              background: '#ffd43b',
              color: '#01012c',
              fontWeight: 800,
              fontSize: 19,
              padding: '6px 16px',
              borderRadius: 999,
            }}
          >
            Hydra shifts from hope to closed-loop control
          </span>
          <div style={{ fontSize: 27, fontWeight: 700, lineHeight: 1.32, color: 'var(--ink)' }}>
            Instead of failing silently, an independent Sentinel detects loss, classifies the failure, and triggers verified recovery.
          </div>
        </div>

        <div style={{ display: 'flex', gap: 20, flexShrink: 0 }}>
          {SRS_METRICS.map((m, idx) => (
            <div
              key={m.label}
              style={{
                width: 230,
                borderRadius: 18,
                background: 'var(--paper)',
                border: '1.5px solid var(--line)',
                padding: '18px 18px',
                textAlign: 'center',
              }}
            >
              <div className="num" style={{ fontSize: 38, color: 'var(--ink)', lineHeight: 1 }}>
                {m.value}
              </div>
              <div style={{ fontSize: 16.5, fontWeight: 600, color: 'var(--ink-2)', marginTop: 8, lineHeight: 1.25 }}>
                {idx === 0 && <Pulse size={15} weight="bold" style={{ verticalAlign: '-2px', marginRight: 5 }} />}
                {idx > 0 && <Clock size={15} weight="bold" style={{ verticalAlign: '-2px', marginRight: 5 }} />}
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
