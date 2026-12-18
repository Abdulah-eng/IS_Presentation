import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Heartbeat, Package, ShieldCheck } from '@phosphor-icons/react';
import { EASE, Reveal } from '../components/DeckPrimitives';

const ABSTRACT_POINTS = [
  {
    num: '01',
    icon: ShieldCheck,
    title: 'Bypass & Full Lab Access',
    text: 'Tested against Bitdefender, Microsoft Defender, Windows Defender, Kaspersky, and Quick Heal. Running the .exe on a lab victim machine gives full access to its data.',
  },
  {
    num: '02',
    icon: Heartbeat,
    title: 'Always-On Health Monitor',
    text: 'Unlike typical malware that disappears once caught, Hydra includes its own monitor that constantly checks whether the agent is healthy.',
  },
  {
    num: '03',
    icon: Brain,
    title: 'AI Rebuild & Redeploy',
    text: 'If the agent is caught or about to be caught, the Controller uses AI and pre-built modules to create a new .exe and run it on the victim machine.',
  },
  {
    num: '04',
    icon: Package,
    title: 'Tracked in Artifact Store',
    text: 'Every generated build, version, and recovery step is recorded and verified inside the Artifact Store.',
  },
];

export function AbstractSlide() {
  return (
    <div className="slide">
      {/* Left column: Layman-friendly abstract */}
      <div style={{ position: 'absolute', left: 108, top: 76, width: 1070 }}>
        <Reveal delay={0.05}>
          <span
            style={{
              display: 'inline-block',
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--ink-2)',
              marginBottom: 8,
            }}
          >
            Plain-Language Overview &nbsp;·&nbsp; Controlled Lab Prototype
          </span>
        </Reveal>

        <Reveal y={24} delay={0.1}>
          <h1
            style={{
              margin: 0,
              fontSize: 92,
              fontWeight: 800,
              letterSpacing: '-0.035em',
              lineHeight: 1.02,
              color: 'var(--ink)',
              textTransform: 'uppercase',
            }}
          >
            Abstract
          </h1>
        </Reveal>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.25 }}
          style={{
            width: 240,
            height: 4,
            background: 'var(--ink)',
            marginTop: 14,
            transformOrigin: 'left',
          }}
        />

        <Reveal delay={0.3}>
          <p
            style={{
              margin: '18px 0 0',
              fontSize: 25.5,
              fontWeight: 600,
              lineHeight: 1.38,
              color: 'var(--ink)',
            }}
          >
            In simple terms: Hydra is a self-healing lab agent that watches its own health and rebuilds itself automatically if defenses try to remove it.
          </p>
        </Reveal>

        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {ABSTRACT_POINTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.num} delay={0.38 + idx * 0.09} y={18}>
                <div
                  style={{
                    borderRadius: 18,
                    background: 'var(--card)',
                    border: '2px solid var(--line)',
                    padding: '16px 22px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 18,
                  }}
                >
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      background: 'var(--ink)',
                      color: '#ffd43b',
                      display: 'grid',
                      placeItems: 'center',
                      flex: 'none',
                      marginTop: 2,
                    }}
                  >
                    <Icon size={28} weight="bold" />
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="num" style={{ fontSize: 16, color: 'var(--ink-3)' }}>
                        {item.num}
                      </span>
                      <span style={{ fontSize: 23, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink)' }}>
                        {item.title}
                      </span>
                    </div>
                    <div style={{ fontSize: 19, fontWeight: 500, lineHeight: 1.38, color: 'var(--ink-2)', marginTop: 4 }}>
                      {item.text}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Right column: Swaying organic blob + floating 3D modular resilience cube */}
      <div
        style={{
          position: 'absolute',
          left: 1200,
          top: 120,
          width: 640,
          height: 850,
          pointerEvents: 'none',
        }}
      >
        <motion.svg
          viewBox="0 0 600 660"
          width={620}
          height={680}
          style={{ position: 'absolute', left: 10, top: 40 }}
          initial={{ opacity: 0, scale: 0.78 }}
          animate={{
            opacity: 0.85,
            scale: 1,
            x: [0, 14, 0],
            y: [0, -18, 0],
            rotate: [0, 2.2, 0],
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
            <linearGradient id="abstract-blob-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e4e6f5" />
              <stop offset="100%" stopColor="#d3d6ef" />
            </linearGradient>
          </defs>
          <path
            d="M310,42 C430,36 546,120 562,238 C578,356 498,478 418,554 C338,630 212,644 128,582 C44,520 20,378 48,258 C76,138 190,48 310,42 Z"
            fill="url(#abstract-blob-grad)"
          />
        </motion.svg>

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
            y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.0 },
            rotate: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.0 },
          }}
          style={{
            position: 'absolute',
            left: 20,
            top: 80,
            width: 600,
            height: 600,
          }}
        >
          <img
            src="/img/hydra-abstract-3d.jpg"
            alt="3D modular Hydra resilience cube with protective orbiting ring"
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

        <Reveal
          delay={0.85}
          y={14}
          style={{
            position: 'absolute',
            left: 50,
            right: 50,
            top: 718,
          }}
        >
          <div
            style={{
              borderRadius: 18,
              background: 'var(--ink)',
              color: '#ffffff',
              padding: '16px 24px',
              textAlign: 'center',
              boxShadow: '0 18px 44px rgb(1 1 44 / 0.14)',
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.09em', color: '#ffd43b' }}>
              CORE CONCEPT
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>
              Monitor → Alert Controller → AI New .exe → Artifact Store
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
