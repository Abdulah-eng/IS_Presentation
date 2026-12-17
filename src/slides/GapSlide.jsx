import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, X } from '@phosphor-icons/react';
import { EASE, Reveal } from '../components/DeckPrimitives';

const EXISTING_GAPS = [
  {
    name: 'Conventional C2',
    detail: 'Provides reliable command transport, but assumes the agent survives once deployed.',
    missing: 'No autonomous recovery',
  },
  {
    name: 'Metamorphic Engines',
    detail: 'Vary binary signatures to evade static hashes, leaving persistence unprotected.',
    missing: 'No persistence resilience',
  },
  {
    name: 'Program Repair (APR)',
    detail: 'Focuses on patching defensive source code offline rather than live agent survival.',
    missing: 'Not built for runtime survival',
  },
  {
    name: 'Manual Re-engineering',
    detail: 'Operators notice loss only through silence, forcing slow ad-hoc rebuilds.',
    missing: 'No structured diagnosis',
  },
];

const HYDRA_PILLARS = [
  'Cloud broker only (no direct path)',
  'Separate Sentinel & Payload',
  'Controller-side reasoning only',
  'SHA-256 verified artifacts',
];

export function GapSlide() {
  return (
    <div className="slide">
      {/* Left column: clear non-clipped headline + 2x2 gap grid + Hydra guarantee bar */}
      <div style={{ position: 'absolute', left: 108, top: 88, width: 1070 }}>
        <Reveal y={24} delay={0.05}>
          <h1
            style={{
              margin: 0,
              fontSize: 88,
              fontWeight: 800,
              letterSpacing: '-0.035em',
              lineHeight: 1.04,
              color: 'var(--ink)',
              textTransform: 'uppercase',
            }}
          >
            Why Existing Tools
            <br />
            Fall Short
          </h1>
        </Reveal>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.25 }}
          style={{
            width: 480,
            height: 4,
            background: 'var(--ink)',
            marginTop: 20,
            transformOrigin: 'left',
          }}
        />

        <Reveal delay={0.3}>
          <p className="subtitle light" style={{ margin: '18px 0 0', textAlign: 'left', fontSize: 25 }}>
            Prior approaches address isolated pieces — none close the detection-to-recovery loop.
          </p>
        </Reveal>

        {/* 2x2 Gap Cards */}
        <div
          style={{
            marginTop: 30,
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 18,
          }}
        >
          {EXISTING_GAPS.map((item, idx) => (
            <Reveal key={item.name} delay={0.4 + idx * 0.08} y={20}>
              <div
                style={{
                  height: 222,
                  borderRadius: 20,
                  background: 'var(--card)',
                  border: '2px dashed #c9c9d6',
                  padding: '22px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontSize: 25, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink)' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: 18.5, fontWeight: 500, lineHeight: 1.38, color: 'var(--ink-2)', marginTop: 8 }}>
                    {item.detail}
                  </div>
                </div>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 7,
                    alignSelf: 'flex-start',
                    padding: '6px 13px',
                    borderRadius: 999,
                    background: '#fbe9e7',
                    color: 'var(--miss)',
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                >
                  <X size={15} weight="bold" />
                  {item.missing}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Hydra 4 Architectural Guarantees */}
        <Reveal delay={0.8} y={18}>
          <div
            style={{
              marginTop: 20,
              borderRadius: 20,
              background: 'var(--ink)',
              color: '#ffffff',
              padding: '20px 26px',
              boxShadow: '0 20px 50px rgb(1 1 44 / 0.14)',
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.08em', color: '#ffd43b', marginBottom: 12 }}>
              HYDRA CLOSES THE LOOP — FOUR ARCHITECTURAL GUARANTEES
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px 24px' }}>
              {HYDRA_PILLARS.map((pillar) => (
                <div key={pillar} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 19, fontWeight: 600 }}>
                  <CheckCircle size={22} weight="fill" color="#ffd43b" style={{ flex: 'none' }} />
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Right column: Swaying organic blob + floating 3D cyber agent model */}
      <div
        style={{
          position: 'absolute',
          left: 1200,
          top: 145,
          width: 640,
          height: 800,
          pointerEvents: 'none',
        }}
      >
        <motion.svg
          viewBox="0 0 600 660"
          width={620}
          height={680}
          style={{ position: 'absolute', left: 10, top: 60 }}
          initial={{ opacity: 0, scale: 0.78 }}
          animate={{
            opacity: 0.85,
            scale: 1,
            x: [0, 14, 0],
            y: [0, -18, 0],
            rotate: [0, 2.5, 0],
          }}
          transition={{
            opacity: { duration: 0.9, ease: EASE },
            scale: { duration: 0.9, ease: EASE },
            x: { duration: 11, repeat: Infinity, ease: 'easeInOut' },
            y: { duration: 11, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: 11, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <defs>
            <linearGradient id="hydra-blob-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e4e6f5" />
              <stop offset="100%" stopColor="#d3d6ef" />
            </linearGradient>
          </defs>
          <path
            d="M326,48 C438,44 544,126 558,242 C572,358 492,472 414,548 C336,624 218,642 134,580 C50,518 22,380 48,262 C74,144 214,52 326,48 Z"
            fill="url(#hydra-blob-grad)"
          />
        </motion.svg>

        {/* Floating 3D agent render */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -22, 0],
            rotate: [0, 1.4, 0],
          }}
          transition={{
            opacity: { duration: 0.9, ease: EASE, delay: 0.25 },
            scale: { duration: 0.9, ease: EASE, delay: 0.25 },
            y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.1 },
            rotate: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.1 },
          }}
          style={{
            position: 'absolute',
            left: 20,
            top: 85,
            width: 600,
            height: 600,
          }}
        >
          <img
            src="/img/hydra-agent-3d.jpg"
            alt="Stylized 3D Hydra autonomous cyber agent model"
            draggable={false}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              mixBlendMode: 'multiply',
              WebkitMaskImage: 'radial-gradient(circle, black 64%, transparent 88%)',
              maskImage: 'radial-gradient(circle, black 64%, transparent 88%)',
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}
