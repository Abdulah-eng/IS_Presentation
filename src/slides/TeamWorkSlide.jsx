import React from 'react';
import { CheckCircle, CircleDashed, User } from '@phosphor-icons/react';
import { Reveal, WordTitle } from '../components/DeckPrimitives';

const MEMBERS = [
  {
    name: 'Muhammad Abdullah',
    role: 'Persistence & Recovery Planning',
    modules: [
      { id: 'M2', name: 'Persistence Layer', pct: '100%', done: true },
      { id: 'M4', name: 'Intelligent Model / Recovery Planner', pct: '40–60%', done: false },
    ],
  },
  {
    name: 'Abdurrehman Shafique',
    role: 'Payload Execution & Cloud Transport',
    modules: [
      { id: 'M1', name: 'Payload / C2 Agent', pct: '100%', done: true },
      { id: 'M6', name: 'Cloud Transport Abstraction', pct: '100%', done: true },
    ],
  },
  {
    name: 'Mohammad Taimoor Asad',
    role: 'Health Monitoring & AV Verification',
    modules: [
      { id: 'M3', name: 'Sentinel (Health Monitor)', pct: '100%', done: true },
      { id: 'LAB', name: 'AV Bypass & Lab Evaluation', pct: '100%', done: true },
    ],
  },
  {
    name: 'Ammer Saeed',
    role: 'Control Plane & Artifact Pipeline',
    modules: [
      { id: 'M5', name: 'Controller', pct: '40–60%', done: false },
      { id: 'M7', name: 'Artifact Store and Build Farm', pct: '40–60%', done: false },
    ],
  },
];

export function TeamWorkSlide() {
  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 64, gap: 12 }}>
        <WordTitle wide size={92}>
          Team work division
        </WordTitle>
        <Reveal delay={0.3}>
          <p className="subtitle light" style={{ margin: 0, fontSize: 26 }}>
            Each member owns module design, implementation, and integration within the Information Security project
          </p>
        </Reveal>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 112,
          top: 238,
          width: 1696,
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 28,
        }}
      >
        {MEMBERS.map((member, idx) => (
          <Reveal key={member.name} delay={0.4 + idx * 0.1} y={24}>
            <div
              style={{
                height: 364,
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
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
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
                  <div>
                    <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink)' }}>
                      {member.name}
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--ink-2)', marginTop: 2 }}>
                      {member.role}
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ height: 2, background: 'var(--line)', margin: '14px 0' }} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {member.modules.map((mod) => (
                  <div
                    key={mod.id}
                    style={{
                      borderRadius: 16,
                      border: '1.5px solid var(--line)',
                      background: '#fafafe',
                      padding: '14px 18px',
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
                          borderRadius: 10,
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
        ))}
      </div>
    </div>
  );
}
