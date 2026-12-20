import React from 'react';
import { CheckCircle, CircleDashed, User } from '@phosphor-icons/react';
import { Reveal, WordTitle } from '../components/DeckPrimitives';

const MEMBERS = [
  {
    name: 'Muhammad Abdullah',
    role: 'Persistence & AI Recovery',
    modules: [
      { id: 'M2', name: 'Persistence Layer', pct: '100%', done: true },
      { id: 'M4', name: 'Recovery Planner (AI)', pct: '40–60%', done: false },
    ],
  },
  {
    name: 'Abdurrehman Shafique',
    role: 'Agent Execution & Cloud Relay',
    modules: [
      { id: 'M1', name: 'Payload / C2 Agent', pct: '100%', done: true },
      { id: 'M6', name: 'Cloud Transport Abstraction', pct: '100%', done: true },
    ],
  },
  {
    name: 'Mohammad Taimoor Asad',
    role: 'Health Monitoring & Control',
    modules: [
      { id: 'M3', name: 'Sentinel (Health Monitor)', pct: '100%', done: true },
      { id: 'M5', name: 'Controller', pct: '40–60%', done: false },
    ],
  },
  {
    name: 'Ammer Saeed',
    role: 'Artifact Builds & Lab Verification',
    modules: [
      { id: 'M7', name: 'Artifact Store & Build Farm', pct: '40–60%', done: false },
      { id: 'QA', name: 'AV Evasion & Lab Testing', pct: '100%', done: true },
    ],
  },
];

export function TeamWorkSlide() {
  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 64, gap: 12 }}>
        <WordTitle wide size={92}>Team work division</WordTitle>
        <Reveal delay={0.3}>
          <p className="subtitle light" style={{ margin: 0, fontSize: 27 }}>
            Four-member Information Security team — module ownership from implementation through lab verification
          </p>
        </Reveal>
      </div>

      {MEMBERS.map((member, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);

        return (
          <Reveal
            key={member.name}
            delay={0.4 + idx * 0.12}
            y={24}
            style={{
              position: 'absolute',
              left: 110 + col * 868,
              top: 248 + row * 374,
              width: 832,
            }}
          >
            <div
              style={{
                height: 348,
                borderRadius: 24,
                background: 'var(--card)',
                border: '2px solid var(--line)',
                padding: '28px 32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, minWidth: 0 }}>
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 999,
                      background: 'var(--ink)',
                      color: '#ffd43b',
                      display: 'grid',
                      placeItems: 'center',
                      flex: 'none',
                    }}
                  >
                    <User size={28} weight="bold" />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 31,
                        fontWeight: 800,
                        letterSpacing: '-0.02em',
                        color: 'var(--ink)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {member.name}
                    </div>
                    <div style={{ fontSize: 17.5, fontWeight: 600, color: 'var(--ink-2)', marginTop: 2 }}>
                      {member.role}
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ height: 2, background: 'var(--line)' }} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {member.modules.map((mod) => (
                  <div
                    key={mod.id}
                    style={{
                      borderRadius: 14,
                      border: '1.5px solid var(--line)',
                      background: '#fafafe',
                      padding: '13px 18px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 14,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                      <span
                        style={{
                          padding: '5px 11px',
                          borderRadius: 9,
                          background: 'var(--ink)',
                          color: '#fff',
                          fontSize: 16,
                          fontWeight: 800,
                          flex: 'none',
                        }}
                      >
                        {mod.id}
                      </span>
                      <span
                        style={{
                          fontSize: 21,
                          fontWeight: 700,
                          color: 'var(--ink)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {mod.name}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 'none' }}>
                      <span className="num" style={{ fontSize: 21, color: 'var(--ink)' }}>
                        {mod.pct}
                      </span>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          padding: '5px 12px',
                          borderRadius: 999,
                          fontSize: 15.5,
                          fontWeight: 700,
                          background: mod.done ? '#dff3e4' : 'var(--tint)',
                          color: mod.done ? '#1d6b34' : 'var(--ink-2)',
                        }}
                      >
                        {mod.done ? (
                          <CheckCircle size={18} weight="fill" />
                        ) : (
                          <CircleDashed size={18} weight="bold" />
                        )}
                        {mod.done ? 'Completed' : 'In Progress'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
