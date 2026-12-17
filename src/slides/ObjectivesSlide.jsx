import React from 'react';
import { Reveal, WordTitle } from '../components/DeckPrimitives';

const OBJECTIVES = [
  {
    code: 'O1',
    title: 'Develop a modular research framework',
    line: 'Separate victim, transport, controller, and build environments behind explicit interfaces',
  },
  {
    code: 'O2',
    title: 'Establish independent health monitoring',
    line: 'Run Sentinel outside the payload agent to observe survivability and health continuously',
  },
  {
    code: 'O3',
    title: 'Implement structured incident reporting',
    line: 'Standardize health anomalies and agent telemetry into traceable incident payloads',
  },
  {
    code: 'O4',
    title: 'Introduce policy-constrained intelligent planning',
    line: 'Select recovery strategies strictly over validated options and historical context',
  },
  {
    code: 'O5',
    title: 'Develop controller-side recovery orchestration',
    line: 'Coordinate device registry, operator visibility, and post-recovery verification',
  },
  {
    code: 'O6',
    title: 'Support interchangeable communication infrastructure',
    line: 'Route HTTPS messages across Trello, Firebase, or Supabase via one abstraction',
  },
  {
    code: 'O7',
    title: 'Evaluate performance in controlled environments',
    line: 'Measure recovery effectiveness and reliability under repeatable lab test conditions',
  },
];

export function ObjectivesSlide() {
  const topRow = OBJECTIVES.slice(0, 4);
  const bottomRow = OBJECTIVES.slice(4);

  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 76 }}>
        <WordTitle wide>Objectives</WordTitle>
      </div>

      {topRow.map((obj, idx) => (
        <Reveal
          key={obj.code}
          delay={0.4 + idx * 0.09}
          y={24}
          style={{
            position: 'absolute',
            left: 114 + idx * 428,
            top: 268,
            width: 404,
          }}
        >
          <ObjectiveCard obj={obj} height={320} />
        </Reveal>
      ))}

      {bottomRow.map((obj, idx) => (
        <Reveal
          key={obj.code}
          delay={0.76 + idx * 0.09}
          y={24}
          style={{
            position: 'absolute',
            left: 242 + idx * 488,
            top: 620,
            width: 460,
          }}
        >
          <ObjectiveCard obj={obj} height={310} />
        </Reveal>
      ))}
    </div>
  );
}

function ObjectiveCard({ obj, height }) {
  return (
    <div
      style={{
        height,
        borderRadius: 24,
        background: 'var(--card)',
        border: '2px solid var(--line)',
        padding: '30px 30px',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
      }}
    >
      <span
        style={{
          alignSelf: 'flex-start',
          padding: '6px 14px',
          borderRadius: 999,
          background: 'var(--ink)',
          color: '#ffffff',
          fontSize: 18,
          fontWeight: 800,
          letterSpacing: '0.03em',
        }}
      >
        {obj.code}
      </span>
      <div
        style={{
          fontSize: 30,
          fontWeight: 800,
          letterSpacing: '-0.02em',
          lineHeight: 1.18,
          color: 'var(--ink)',
        }}
      >
        {obj.title}
      </div>
      <div
        style={{
          fontSize: 21,
          fontWeight: 500,
          lineHeight: 1.38,
          color: 'var(--ink-2)',
        }}
      >
        {obj.line}
      </div>
    </div>
  );
}
