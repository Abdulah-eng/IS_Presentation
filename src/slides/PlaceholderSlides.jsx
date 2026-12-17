import React from 'react';
import { motion } from 'framer-motion';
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

export function LiveDemoSlide() {
  return (
    <div className="slide" style={{ background: 'var(--ink)', color: '#fff' }}>
      <div className="center-col" style={{ justifyContent: 'center', gap: 28 }}>
        <Reveal delay={0.1}>
          <span
            style={{
              fontSize: 21,
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: '#ffd43b',
              textTransform: 'uppercase',
            }}
          >
            Controlled Laboratory Prototype
          </span>
        </Reveal>
        <WordTitle size={196} style={{ color: '#fff', letterSpacing: '-0.02em' }}>
          Live demo
        </WordTitle>
        <Reveal delay={0.45}>
          <p style={{ margin: 0, fontSize: 30, color: '#c9c9e0', textAlign: 'center', fontWeight: 500 }}>
            Snapshotted Windows 10/11 VMs &nbsp;·&nbsp; Isolated Broker Relay &nbsp;·&nbsp; Autonomous Sentinel Recovery
          </p>
        </Reveal>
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
          HYDRA | FYP Mid-Defence Presentation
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
