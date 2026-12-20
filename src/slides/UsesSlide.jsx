import React from 'react';
import {
  Camera,
  FolderOpen,
  Globe,
  ShieldCheck,
  TerminalWindow,
} from '@phosphor-icons/react';
import { Reveal, WordTitle } from '../components/DeckPrimitives';

const CAPABILITIES = [
  {
    icon: Globe,
    title: 'Browser & Search',
    desc: 'Open the browser and execute automated web searches or navigate URLs on the controlled host.',
  },
  {
    icon: Camera,
    title: 'Screen Capture',
    desc: 'Capture live desktop screenshots on demand to observe active session state.',
  },
  {
    icon: FolderOpen,
    title: 'File Operations',
    desc: 'Download, upload, inspect, or delete files and directories across the target filesystem.',
  },
  {
    icon: TerminalWindow,
    title: 'System & Processes',
    desc: 'Enumerate running processes and execute authorized remote commands via the cloud channel.',
  },
];

const RESEARCH_GOALS = [
  {
    title: 'Stronger Antivirus Detection',
    desc: 'Reveals behavioral and persistence blind spots so AV vendors can harden real-time heuristics.',
  },
  {
    title: 'Repeatable Lab Telemetry',
    desc: 'Produces controlled benchmark data to test and strengthen next-generation endpoint defenses.',
  },
];

export function UsesSlide() {
  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 64, gap: 12 }}>
        <WordTitle wide size={90}>
          Capabilities &amp; uses
        </WordTitle>
        <Reveal delay={0.25}>
          <p className="subtitle light" style={{ margin: 0, fontSize: 26 }}>
            Operations available once control is established — built for offensive security and stronger AV research
          </p>
        </Reveal>
      </div>

      {/* 4 capability cards */}
      <div
        style={{
          position: 'absolute',
          left: 112,
          top: 244,
          width: 1696,
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 24,
        }}
      >
        {CAPABILITIES.map((cap, idx) => {
          const Icon = cap.icon;
          return (
            <Reveal key={cap.title} delay={0.35 + idx * 0.09} y={24}>
              <div
                style={{
                  height: 332,
                  borderRadius: 24,
                  background: 'var(--card)',
                  border: '2px solid var(--line)',
                  padding: '28px 28px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 18,
                    background: 'var(--ink)',
                    color: '#ffd43b',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <Icon size={34} weight="bold" />
                </div>

                <div>
                  <div style={{ fontSize: 27, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink)' }}>
                    {cap.title}
                  </div>
                  <div style={{ fontSize: 19.5, fontWeight: 500, lineHeight: 1.4, color: 'var(--ink-2)', marginTop: 10 }}>
                    {cap.desc}
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* Offensive security & antivirus hardening purpose banner */}
      <Reveal
        delay={0.75}
        y={22}
        style={{
          position: 'absolute',
          left: 112,
          top: 622,
          width: 1696,
        }}
      >
        <div
          style={{
            borderRadius: 24,
            background: 'var(--ink)',
            color: '#ffffff',
            padding: '34px 40px',
            display: 'grid',
            gridTemplateColumns: '1.15fr 1fr',
            gap: 36,
            alignItems: 'center',
            boxShadow: '0 24px 60px rgb(1 1 44 / 0.16)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <span
              style={{
                alignSelf: 'flex-start',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '7px 16px',
                borderRadius: 999,
                background: '#ffd43b',
                color: '#01012c',
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              <ShieldCheck size={20} weight="fill" />
              Offensive Security &amp; Defensive Research
            </span>

            <div style={{ fontSize: 33, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.18 }}>
              Why we build this: engineering stronger antiviruses through realistic threat research.
            </div>

            <div style={{ fontSize: 20, fontWeight: 500, lineHeight: 1.42, color: '#c9c9e0' }}>
              Studying autonomous recovery and evasion inside a permissioned lab exposes how modern endpoint protections fail — giving defenders empirical data to build stronger, resilient antivirus defenses.
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {RESEARCH_GOALS.map((goal) => (
              <div
                key={goal.title}
                style={{
                  borderRadius: 18,
                  background: 'rgba(255,255,255,0.07)',
                  border: '1.5px solid rgba(255,255,255,0.16)',
                  padding: '20px 24px',
                }}
              >
                <div style={{ fontSize: 22, fontWeight: 800, color: '#ffd43b' }}>
                  {goal.title}
                </div>
                <div style={{ fontSize: 18.5, fontWeight: 500, lineHeight: 1.38, color: '#d7d7eb', marginTop: 6 }}>
                  {goal.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
