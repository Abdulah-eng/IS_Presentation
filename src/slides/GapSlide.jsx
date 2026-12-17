import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, X } from '@phosphor-icons/react';
import { EASE, Reveal, WordTitle } from '../components/DeckPrimitives';

const EXISTING_GAPS = [
  {
    name: 'Conventional C2 Frameworks',
    detail: 'Provide reliable command transport, but assume the agent stays alive once deployed.',
    missing: 'No autonomous recovery',
  },
  {
    name: 'Metamorphic Engines',
    detail: 'Vary binary signatures to evade static hashes, leaving persistence mechanisms unprotected.',
    missing: 'No persistence resilience',
  },
  {
    name: 'Automated Program Repair',
    detail: 'Focus on patching defensive source code offline rather than live agent survivability.',
    missing: 'Not built for runtime survival',
  },
  {
    name: 'Manual Re-engineering',
    detail: 'Operators detect loss only through silence, forcing slow ad-hoc rebuilds and redeployment.',
    missing: 'No structured diagnosis',
  },
];

const HYDRA_PILLARS = [
  'No direct victim ↔ controller path (cloud broker only)',
  'Separate Payload & Sentinel binaries, persistence & channels',
  'Policy-constrained reasoning strictly controller-side',
  'Prebuilt, SHA-256 hash-verified artifacts only',
];

export function GapSlide({ step }) {
  const showPillars = step >= 1;

  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 76, gap: 16 }}>
        <WordTitle wide>Why existing tools fall short</WordTitle>
        <Reveal delay={0.3}>
          <p className="subtitle light" style={{ margin: 0, fontSize: 29 }}>
            Prior approaches address isolated pieces — none close the detection-to-recovery loop.
          </p>
        </Reveal>
      </div>

      {/* 4 existing-approach gap cards */}
      <div
        style={{
          position: 'absolute',
          left: 112,
          top: 280,
          width: 1696,
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 24,
        }}
      >
        {EXISTING_GAPS.map((item, idx) => (
          <Reveal key={item.name} delay={0.45 + idx * 0.1} y={24}>
            <div
              style={{
                height: 360,
                borderRadius: 24,
                background: 'var(--card)',
                border: '2px dashed #c9c9d6',
                padding: '32px 28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.2, color: 'var(--ink)' }}>
                  {item.name}
                </div>
                <div style={{ fontSize: 20, fontWeight: 500, lineHeight: 1.42, color: 'var(--ink-2)', marginTop: 16 }}>
                  {item.detail}
                </div>
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  alignSelf: 'flex-start',
                  padding: '8px 14px',
                  borderRadius: 999,
                  background: '#fbe9e7',
                  color: 'var(--miss)',
                  fontSize: 17.5,
                  fontWeight: 700,
                }}
              >
                <X size={17} weight="bold" />
                {item.missing}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Hydra's 4 architectural properties from SRS 1.4.2 */}
      <motion.div
        initial={false}
        animate={showPillars ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: 0.5, ease: EASE }}
        style={{
          position: 'absolute',
          left: 112,
          top: 690,
          width: 1696,
          borderRadius: 24,
          background: 'var(--ink)',
          color: '#ffffff',
          padding: '30px 36px',
          boxShadow: '0 24px 60px rgb(1 1 44 / 0.18)',
        }}
      >
        <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: '0.08em', color: '#ffd43b', marginBottom: 18 }}>
          HOW HYDRA SOLVES IT — FOUR ARCHITECTURAL GUARANTEES
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '18px 36px' }}>
          {HYDRA_PILLARS.map((pillar) => (
            <div key={pillar} style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 23, fontWeight: 600 }}>
              <CheckCircle size={28} weight="fill" color="#ffd43b" style={{ flex: 'none' }} />
              <span>{pillar}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
