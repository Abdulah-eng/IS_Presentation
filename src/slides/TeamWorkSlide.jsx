import React from 'react';
import { CheckCircle, CircleDashed, User } from '@phosphor-icons/react';
import { Reveal, WordTitle } from '../components/DeckPrimitives';

const MEMBERS = [
  {
    name: 'Muhammad Abdullah',
    responsibility:
      'Design and implementation of the assigned modules, their functionality, and their integration with the overall system.',
    modules: [
      { id: 'M2', name: 'Persistence Layer', pct: '100%', done: true },
      { id: 'M4', name: 'Intelligent Model / Recovery Planner', pct: '40–60%', done: false },
      { id: 'M7', name: 'Artifact Store and Build Farm', pct: '40–60%', done: false },
    ],
  },
  {
    name: 'Abdullah Saleem',
    responsibility:
      'Design and implementation of the assigned modules, their functionality, and their integration with the overall system.',
    modules: [
      { id: 'M1', name: 'Payload / C2 Agent', pct: '100%', done: true },
      { id: 'M3', name: 'Sentinel (Health Monitor)', pct: '100%', done: true },
      { id: 'M5', name: 'Controller', pct: '40–60%', done: false },
      { id: 'M6', name: 'Cloud Transport Abstraction', pct: '100%', done: true },
    ],
  },
];

export function TeamWorkSlide() {
  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 72, gap: 16 }}>
        <WordTitle wide size={96}>Team work division</WordTitle>
        <Reveal delay={0.3}>
          <p className="subtitle light" style={{ margin: 0, fontSize: 28 }}>
            Each member owns a set of modules, from design and implementation through integration.
          </p>
        </Reveal>
      </div>

      {MEMBERS.map((member, idx) => (
        <Reveal
          key={member.name}
          delay={0.45 + idx * 0.16}
          y={28}
          style={{
            position: 'absolute',
            left: 120 + idx * 870,
            top: 268,
            width: 810,
          }}
        >
          <div
            style={{
              height: 696,
              borderRadius: 24,
              background: 'var(--card)',
              border: '2px solid var(--line)',
              padding: '36px 40px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 999,
                  background: 'var(--ink)',
                  color: '#fff',
                  display: 'grid',
                  placeItems: 'center',
                  flex: 'none',
                }}
              >
                <User size={32} weight="bold" />
              </div>
              <div style={{ fontSize: 38, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink)' }}>
                {member.name}
              </div>
            </div>

            <div style={{ marginTop: 24 }}>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  color: 'var(--ink-3)',
                  marginBottom: 8,
                }}
              >
                MAIN RESPONSIBILITY
              </div>
              <div style={{ fontSize: 22, fontWeight: 500, lineHeight: 1.38, color: 'var(--ink-2)' }}>
                {member.responsibility}
              </div>
            </div>

            <div style={{ height: 2, background: 'var(--line)', margin: '26px 0 24px' }} />

            <div
              style={{
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: '0.06em',
                color: 'var(--ink-3)',
                marginBottom: 16,
              }}
            >
              ASSIGNED MODULES &amp; IMPLEMENTATION PROGRESS
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
              {member.modules.map((mod) => (
                <div
                  key={mod.id}
                  style={{
                    borderRadius: 16,
                    border: '1.5px solid var(--line)',
                    background: '#fafafe',
                    padding: '16px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 16,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
                    <span
                      style={{
                        padding: '6px 12px',
                        borderRadius: 10,
                        background: 'var(--ink)',
                        color: '#fff',
                        fontSize: 18,
                        fontWeight: 800,
                        flex: 'none',
                      }}
                    >
                      {mod.id}
                    </span>
                    <span
                      style={{
                        fontSize: 23,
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

                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 'none' }}>
                    <span className="num" style={{ fontSize: 24, color: 'var(--ink)' }}>
                      {mod.pct}
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '6px 14px',
                        borderRadius: 999,
                        fontSize: 17,
                        fontWeight: 700,
                        background: mod.done ? '#dff3e4' : 'var(--tint)',
                        color: mod.done ? '#1d6b34' : 'var(--ink-2)',
                      }}
                    >
                      {mod.done ? (
                        <CheckCircle size={20} weight="fill" />
                      ) : (
                        <CircleDashed size={20} weight="bold" />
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
  );
}
