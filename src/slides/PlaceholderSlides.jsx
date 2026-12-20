import React from 'react';
import { motion } from 'framer-motion';
import { ArrowSquareOut, PlayCircle } from '@phosphor-icons/react';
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
          NUST SEECS &nbsp;|&nbsp; Information Security
        </span>
      </Reveal>
      <h1
        aria-label="HYDRA"
        style={{
          margin: 0,
          fontSize: 230,
          fontWeight: 800,
          letterSpacing: '-0.055em',
          lineHeight: 1,
          display: 'flex',
        }}
      >
        {'HYDRA'.split('').map((ch, idx) => (
          <span key={idx} style={{ display: 'inline-block', overflow: 'hidden', padding: '0 0.01em' }}>
            <motion.span
              style={{ display: 'inline-block' }}
              initial={{ y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.15 + idx * 0.07 }}
              aria-hidden="true"
            >
              {ch}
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
          Information Security &nbsp;·&nbsp; Semester Project
        </span>
      </Reveal>
      <Reveal delay={1.1} style={{ marginTop: 76, textAlign: 'center', fontSize: 28, lineHeight: 1.48 }}>
        <div style={{ fontWeight: 700 }}>
          Muhammad Abdullah &nbsp;·&nbsp; Abdurrehman Shafique &nbsp;·&nbsp; Mohammad Taimoor Asad &nbsp;·&nbsp; Ammer Saeed
        </div>
        <div style={{ color: 'var(--ink-2)', marginTop: 6 }}>Instructor: Dr. Muhammad Ashraf</div>
        <div style={{ color: 'var(--ink-3)', fontSize: 21, marginTop: 14 }}>
          Controlled laboratory research prototype for cybersecurity research and education
        </div>
      </Reveal>
    </div>
  );
}

const DEMO_VIEW_URL =
  'https://drive.google.com/file/d/1X9-91gfQwmesJsYqfxDA73DNntBQoLJl/view?usp=sharing';
const DEMO_EMBED_URL =
  'https://drive.google.com/file/d/1X9-91gfQwmesJsYqfxDA73DNntBQoLJl/preview';

export function LiveDemoSlide() {
  return (
    <div className="slide" style={{ background: 'var(--ink)', color: '#fff' }}>
      {/* Header */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          right: 110,
          top: 56,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <Reveal delay={0.05}>
            <span
              style={{
                display: 'inline-block',
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: '0.12em',
                color: '#ffd43b',
                textTransform: 'uppercase',
                marginBottom: 8,
              }}
            >
              Controlled Laboratory Prototype
            </span>
          </Reveal>
          <WordTitle size={86} style={{ color: '#fff', letterSpacing: '-0.025em', textAlign: 'left' }}>
            Live demo
          </WordTitle>
        </div>

        <Reveal delay={0.3}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#c9c9e0', fontSize: 21, fontWeight: 600 }}>
            <PlayCircle size={28} weight="fill" color="#ffd43b" />
            <span>End-to-End Autonomous Recovery Walkthrough</span>
          </div>
        </Reveal>
      </div>

      {/* Embedded Google Drive Video Player (16:9) */}
      <Reveal
        delay={0.25}
        y={24}
        style={{
          position: 'absolute',
          left: 110,
          top: 212,
          width: 1220,
          height: 686,
        }}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 22,
            border: '2.5px solid rgba(255, 212, 59, 0.55)',
            background: '#08081e',
            boxShadow: '0 28px 80px rgb(0 0 0 / 0.55)',
            overflow: 'hidden',
          }}
        >
          <iframe
            src={DEMO_EMBED_URL}
            title="Hydra Live Demo Video"
            allow="autoplay; fullscreen"
            allowFullScreen
            style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
          />
        </div>
      </Reveal>

      {/* Footer note */}
      <Reveal delay={0.5} style={{ position: 'absolute', left: 110, top: 936 }}>
        <p style={{ margin: 0, fontSize: 23, color: '#c9c9e0', fontWeight: 500 }}>
          Snapshotted Windows 10/11 VMs &nbsp;·&nbsp; Isolated Broker Relay &nbsp;·&nbsp; Autonomous Sentinel Recovery
        </p>
      </Reveal>

      {/* Right column: Moving 3D shield core + Open in Drive button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.82, rotate: -6 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: [0, -18, 0],
          rotate: [0, 1.4, 0],
        }}
        transition={{
          opacity: { duration: 0.9, ease: EASE, delay: 0.25 },
          scale: { duration: 0.9, ease: EASE, delay: 0.25 },
          y: { duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 1.0 },
          rotate: { duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 1.0 },
        }}
        style={{
          position: 'absolute',
          left: 1378,
          top: 215,
          width: 440,
          height: 440,
          pointerEvents: 'none',
        }}
      >
        <img
          src="/img/hydra-core-3d.jpg"
          alt="3D Hydra crystalline shield core with orbiting security nodes"
          draggable={false}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            mixBlendMode: 'lighten',
            WebkitMaskImage: 'radial-gradient(circle, black 55%, transparent 78%)',
            maskImage: 'radial-gradient(circle, black 55%, transparent 78%)',
          }}
        />
      </motion.div>

      <Reveal
        delay={0.55}
        y={16}
        style={{
          position: 'absolute',
          left: 1378,
          top: 684,
          width: 440,
        }}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            borderRadius: 20,
            border: '1.5px solid rgba(255,255,255,0.16)',
            background: 'rgba(255,255,255,0.06)',
            padding: '22px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{ fontSize: 18, lineHeight: 1.4, color: '#d7d7eb', fontWeight: 500 }}>
            Click play inside the frame, or open the recording directly in a new tab.
          </div>
          <a
            href={DEMO_VIEW_URL}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              padding: '14px 20px',
              borderRadius: 999,
              background: '#ffd43b',
              color: '#01012c',
              fontSize: 20,
              fontWeight: 800,
              textDecoration: 'none',
            }}
          >
            <span>Open in Google Drive</span>
            <ArrowSquareOut size={22} weight="bold" />
          </a>
        </div>
      </Reveal>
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
          NUST SEECS &nbsp;|&nbsp; Information Security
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
          HYDRA | Information Security Semester Project
        </span>
      </Reveal>
      <Reveal delay={1.1} style={{ marginTop: 68, textAlign: 'center', fontSize: 28, lineHeight: 1.48 }}>
        <div style={{ fontWeight: 700 }}>
          Muhammad Abdullah &nbsp;·&nbsp; Abdurrehman Shafique &nbsp;·&nbsp; Mohammad Taimoor Asad &nbsp;·&nbsp; Ammer Saeed
        </div>
        <div style={{ color: 'var(--ink-2)', marginTop: 6 }}>Instructor: Dr. Muhammad Ashraf</div>
        <div style={{ color: 'var(--ink-3)', fontSize: 20, marginTop: 12 }}>
          Controlled laboratory research prototype for cybersecurity research and education
        </div>
      </Reveal>
    </div>
  );
}
