import React from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  CloudArrowUp,
  Database,
  GearSix,
  Heartbeat,
  Package,
  TerminalWindow,
} from '@phosphor-icons/react';
import { EASE, Reveal, StageIcon, WordTitle } from '../components/DeckPrimitives';

const MODULES = [
  {
    id: 'M1',
    icon: TerminalWindow,
    label: 'Payload / C2 Agent',
    count: 9,
    desc: 'Executes tasks and reports results',
    contributes: 'Agent Execution & Communication',
  },
  {
    id: 'M2',
    icon: Database,
    label: 'Persistence Layer',
    count: 9,
    desc: 'Maintains persistence mechanisms',
    contributes: 'Survivability',
  },
  {
    id: 'M3',
    icon: Heartbeat,
    label: 'Sentinel Monitor',
    count: 15,
    desc: 'Monitors health and detects incidents',
    contributes: 'Monitoring & Incident Detection',
  },
  {
    id: 'M4',
    icon: Brain,
    label: 'Recovery Planner',
    count: 10,
    desc: 'Plans and selects recovery strategies',
    contributes: 'Intelligent Recovery',
  },
  {
    id: 'M5',
    icon: GearSix,
    label: 'Controller',
    count: 10,
    desc: 'Coordinates and manages devices',
    contributes: 'Central Control',
  },
  {
    id: 'M6',
    icon: CloudArrowUp,
    label: 'Cloud Transport',
    count: 9,
    desc: 'Handles secure communication',
    contributes: 'Reliable Transport',
  },
  {
    id: 'M7',
    icon: Package,
    label: 'Artifact & Build Farm',
    count: 8,
    desc: 'Manages builds and artifacts',
    contributes: 'Artifact Management',
  },
];

const COL_WIDTH = 228;
const COL_GAP = 18;
const START_X = (1920 - (MODULES.length * COL_WIDTH + (MODULES.length - 1) * COL_GAP)) / 2;

export function RequirementsSlide() {
  const totalReqs = MODULES.reduce((sum, m) => sum + m.count, 0);

  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 72, gap: 14 }}>
        <WordTitle wide size={92}>Requirements and design</WordTitle>
        <Reveal delay={0.3}>
          <p className="subtitle light" style={{ margin: 0, fontSize: 27 }}>
            Hydra SRS traceability across {MODULES.length} modules — {totalReqs} functional requirements total
          </p>
        </Reveal>
      </div>

      {MODULES.map((mod, idx) => {
        const left = START_X + idx * (COL_WIDTH + COL_GAP);
        const baseDelay = 0.45 + idx * 0.1;

        return (
          <div
            key={mod.id}
            style={{
              position: 'absolute',
              left,
              top: 256,
              width: COL_WIDTH,
              textAlign: 'center',
            }}
          >
            <StageIcon icon={mod.icon} delay={baseDelay} size={92} iconSize={44} />

            <Reveal delay={baseDelay + 0.08} y={16}>
              <div
                style={{
                  marginTop: 16,
                  height: 62,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 24,
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.18,
                  color: 'var(--ink)',
                }}
              >
                {mod.label}
              </div>
            </Reveal>

            <Reveal delay={baseDelay + 0.2} y={20}>
              <div
                style={{
                  marginTop: 20,
                  height: 250,
                  borderRadius: 20,
                  background: 'var(--card)',
                  border: '2px solid var(--line)',
                  padding: '22px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  style={{
                    fontSize: 16,
                    fontWeight: 800,
                    padding: '4px 12px',
                    borderRadius: 999,
                    background: 'var(--tint)',
                    color: 'var(--ink)',
                  }}
                >
                  {mod.id}
                </span>

                <div>
                  <div className="num" style={{ fontSize: 46, lineHeight: 1, color: 'var(--ink)' }}>
                    {mod.count}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--ink-3)', marginTop: 4 }}>
                    requirements
                  </div>
                </div>

                <div
                  style={{
                    fontSize: 18.5,
                    fontWeight: 500,
                    lineHeight: 1.3,
                    color: 'var(--ink-2)',
                  }}
                >
                  {mod.desc}
                </div>
              </div>
            </Reveal>

            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.45, ease: EASE, delay: baseDelay + 0.42 }}
              style={{
                width: 3,
                height: 36,
                background: 'var(--ink)',
                opacity: 0.35,
                margin: '0 auto',
                transformOrigin: 'top',
              }}
            />

            <Reveal delay={baseDelay + 0.54} y={20}>
              <div
                style={{
                  height: 132,
                  borderRadius: 20,
                  background: 'var(--ink)',
                  color: '#fff',
                  padding: '16px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', color: '#9f9fc4' }}>
                  CONTRIBUTES TO
                </span>
                <span style={{ fontSize: 21, fontWeight: 700, lineHeight: 1.22 }}>
                  {mod.contributes}
                </span>
              </div>
            </Reveal>
          </div>
        );
      })}

      <Reveal
        delay={1.35}
        y={14}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 948,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <span
          className="pill"
          style={{
            padding: '12px 36px',
            fontSize: 23,
            fontWeight: 700,
            background: 'var(--card)',
          }}
        >
          SRS Total: {totalReqs} Functional &nbsp;·&nbsp; 11 Performance &nbsp;·&nbsp; 12 Safety &nbsp;·&nbsp; 13 Security &nbsp;·&nbsp; 10 Business Rules
        </span>
      </Reveal>
    </div>
  );
}
