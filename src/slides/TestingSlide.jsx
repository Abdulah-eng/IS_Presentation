import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Cube, PuzzlePiece, ShieldCheck } from '@phosphor-icons/react';
import { Reveal, WordTitle } from '../components/DeckPrimitives';

const TEST_GROUPS = [
  {
    icon: Cube,
    name: 'Module & unit tests',
    items: [
      'M1 Payload / C2 task execution & status serialization',
      'M2 Persistence state retention across restarts',
      'M3 Sentinel independent health & anomaly checks',
      'M7 SHA-256 artifact integrity verification before load',
    ],
  },
  {
    icon: PuzzlePiece,
    name: 'Integration & system',
    items: [
      'Victim-to-Controller relay over M6 HTTPS abstraction',
      'Channel switching across Trello, Firebase & Supabase',
      'M4 policy-constrained recovery plan selection',
      'M5 device registry, command dispatch & verification',
    ],
  },
  {
    icon: ShieldCheck,
    name: 'Lab AV verification',
    badge: 'Bypassed in controlled lab tests',
    items: [
      'Bitdefender',
      'Microsoft Defender',
      'Windows Defender',
      'Kaspersky',
      'Quick Heal',
    ],
  },
];

export function TestingSlide() {
  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 76, gap: 12 }}>
        <WordTitle wide size={92}>Testing and verification</WordTitle>
        <Reveal delay={0.3}>
          <p className="subtitle light" style={{ margin: 0, fontSize: 27 }}>
            Module validation, end-to-end transport integration, and controlled laboratory AV evasion checks
          </p>
        </Reveal>
      </div>

      {TEST_GROUPS.map((group, idx) => {
        const Icon = group.icon;
        return (
          <Reveal
            key={group.name}
            delay={0.45 + idx * 0.16}
            y={30}
            style={{ position: 'absolute', left: 114 + idx * 576, top: 280, width: 540 }}
          >
            <div
              style={{
                height: 640,
                borderRadius: 24,
                background: 'var(--card)',
                border: '2px solid var(--line)',
                padding: '38px 38px 34px',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 999,
                    background: 'var(--ink)',
                    color: '#fff',
                    display: 'grid',
                    placeItems: 'center',
                    flex: 'none',
                  }}
                >
                  <Icon size={36} weight="bold" />
                </div>
                <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>
                  {group.name}
                </div>
              </div>

              <div style={{ height: 2, background: 'var(--line)', margin: '28px 0 26px' }} />

              {group.badge && (
                <div style={{ marginBottom: 20 }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '8px 16px',
                      borderRadius: 999,
                      background: '#dff3e4',
                      color: '#1d6b34',
                      fontSize: 19,
                      fontWeight: 700,
                    }}
                  >
                    <CheckCircle size={22} weight="fill" />
                    {group.badge}
                  </span>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: group.badge ? 22 : 26, flex: 1 }}>
                {group.items.map((item) => (
                  <motion.div
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: group.badge ? 'center' : 'flex-start',
                      justifyContent: group.badge ? 'space-between' : 'flex-start',
                      gap: 14,
                      fontSize: group.badge ? 26 : 24,
                      fontWeight: group.badge ? 700 : 500,
                      lineHeight: 1.35,
                      color: group.badge ? 'var(--ink)' : 'var(--ink-2)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: group.badge ? 'center' : 'flex-start', gap: 14 }}>
                      <CheckCircle
                        size={28}
                        weight="fill"
                        color="#2f9e55"
                        style={{ flex: 'none', marginTop: group.badge ? 0 : 2 }}
                      />
                      <span>{item}</span>
                    </div>
                    {group.badge && (
                      <span
                        style={{
                          fontSize: 16,
                          fontWeight: 700,
                          color: '#1d6b34',
                          background: '#dff3e4',
                          padding: '4px 12px',
                          borderRadius: 999,
                          flexShrink: 0,
                        }}
                      >
                        Bypassed
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
