import React from 'react';
import { CheckCircle, CircleDashed, GitBranch, Kanban } from '@phosphor-icons/react';
import { Reveal, WordTitle } from '../components/DeckPrimitives';

const STATS = [
  { num: '4', label: 'Done modules', bg: '#dff3e4', color: '#1d6b34' },
  { num: '3', label: 'In progress', bg: 'var(--tint)', color: 'var(--ink)' },
  { num: 'KAN', label: 'Jira board key', bg: '#fff4cc', color: '#6b5300' },
];

const WORKFLOW_ITEMS = [
  {
    icon: Kanban,
    title: 'Jira Kanban Board (Hydra · KAN)',
    text: 'Every module (KAN-4 through KAN-9) is tracked across In Progress, In Review, and Done columns with clear owners (MA & MS).',
  },
  {
    icon: CheckCircle,
    title: 'Completed Tickets (4)',
    text: 'Persistence layer (KAN-6), Payload (KAN-7), Health Monitor (KAN-8), and Cloud transport verified in Done.',
  },
  {
    icon: CircleDashed,
    title: 'Active Sprint Items (3)',
    text: 'Recovery mechanism (KAN-4), Artifact Store (KAN-5), and Controller (KAN-9) actively tracked in In Progress.',
  },
  {
    icon: GitBranch,
    title: 'GitHub Version Control',
    text: 'Codebase and SRS synced in Abdulah-eng/Project_Hydra alongside Jira task milestones.',
  },
];

export function CollaborationSlide() {
  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 64, gap: 10 }}>
        <WordTitle wide size={88}>
          Collaboration on Jira
        </WordTitle>
        <Reveal delay={0.25}>
          <p className="subtitle light" style={{ margin: 0, fontSize: 25 }}>
            Task tracking, sprint visibility, and module ownership across Jira (KAN) and GitHub
          </p>
        </Reveal>
      </div>

      {/* Left: Actual Jira Kanban board screenshot */}
      <Reveal
        delay={0.35}
        y={24}
        style={{
          position: 'absolute',
          left: 100,
          top: 238,
          width: 1080,
          height: 618,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 22,
            border: '2.5px solid var(--ink)',
            background: '#16171a',
            boxShadow: '0 28px 70px rgb(1 1 44 / 0.16)',
            overflow: 'hidden',
          }}
        >
          <img
            src="/img/jira-board.png"
            alt="Hydra Jira Kanban board showing In Progress (KAN-4, KAN-5, KAN-9) and Done (KAN-6, KAN-7, KAN-8, Cloud transport)"
            draggable={false}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top',
              display: 'block',
            }}
          />
        </div>
      </Reveal>

      {/* Bottom caption under screenshot */}
      <Reveal delay={0.5} style={{ position: 'absolute', left: 100, top: 882, width: 1080 }}>
        <div
          style={{
            borderRadius: 16,
            background: 'var(--card)',
            border: '2px solid var(--line)',
            padding: '16px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--ink)' }}>
            Live Jira Space: <span style={{ color: 'var(--ink-2)' }}>Hydra (Project Key: KAN)</span>
          </span>
          <span style={{ fontSize: 19, fontWeight: 600, color: 'var(--ink-2)' }}>
            Assignees: <b>MA</b> (Muhammad Abdullah) &nbsp;·&nbsp; <b>MS</b> (Abdullah Saleem)
          </span>
        </div>
      </Reveal>

      {/* Right column: Summary stats + structured highlights */}
      <div
        style={{
          position: 'absolute',
          left: 1216,
          top: 238,
          width: 604,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <Reveal delay={0.4} y={20}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
            {STATS.map((st) => (
              <div
                key={st.label}
                style={{
                  borderRadius: 18,
                  background: st.bg,
                  border: '2px solid var(--line)',
                  padding: '18px 14px',
                  textAlign: 'center',
                }}
              >
                <div className="num" style={{ fontSize: 38, lineHeight: 1, color: st.color }}>
                  {st.num}
                </div>
                <div style={{ fontSize: 15.5, fontWeight: 700, color: st.color, marginTop: 6 }}>
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {WORKFLOW_ITEMS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.title} delay={0.5 + idx * 0.08} y={18}>
              <div
                style={{
                  borderRadius: 18,
                  background: 'var(--card)',
                  border: '2px solid var(--line)',
                  padding: '16px 20px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: 'var(--ink)',
                    color: '#ffd43b',
                    display: 'grid',
                    placeItems: 'center',
                    flex: 'none',
                    marginTop: 2,
                  }}
                >
                  <Icon size={24} weight="bold" />
                </div>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--ink)' }}>{item.title}</div>
                  <div style={{ fontSize: 16.5, fontWeight: 500, lineHeight: 1.36, color: 'var(--ink-2)', marginTop: 4 }}>
                    {item.text}
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
