import React from 'react';
import { motion } from 'framer-motion';
import { EASE, Reveal, WordTitle } from '../components/DeckPrimitives';

const MONTHS = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];

// start & end are in month-grid units (0 = start of Oct, 6 = end of Mar; Dec is 2..3)
const TASKS = [
  {
    name: 'M1 Payload / C2 Agent',
    owner: 'Abdurrehman Shafique',
    start: 0,
    end: 1.85,
    status: 'done',
    bold: false,
  },
  {
    name: 'M2 Persistence Layer',
    owner: 'Muhammad Abdullah',
    start: 0.15,
    end: 2.0,
    status: 'done',
    bold: false,
  },
  {
    name: 'M3 Sentinel (Health Monitor)',
    owner: 'Mohammad Taimoor Asad',
    start: 0.9,
    end: 2.35,
    status: 'done',
    bold: false,
  },
  {
    name: 'M6 Cloud Transport Abstraction',
    owner: 'Abdurrehman Shafique',
    start: 1.0,
    end: 2.4,
    status: 'done',
    bold: false,
  },
  {
    name: 'M5 Controller (40–60%)',
    owner: 'Ammer Saeed',
    start: 1.65,
    end: 3.1,
    status: 'active',
    bold: true,
  },
  {
    name: 'M4 Recovery Planner (40–60%)',
    owner: 'Muhammad Abdullah',
    start: 2.0,
    end: 3.45,
    status: 'active',
    bold: true,
  },
  {
    name: 'M7 Artifact Store & Build Farm (40–60%)',
    owner: 'Ammer Saeed',
    start: 2.1,
    end: 3.8,
    status: 'active',
    bold: true,
  },
  {
    name: 'End-to-End Failover & Integration',
    owner: 'Team',
    start: 3.15,
    end: 4.85,
    status: 'planned',
    bold: false,
  },
  {
    name: 'Lab AV Evaluation & IS Project Demo',
    owner: 'Mohammad Taimoor Asad, Team',
    start: 1.0,
    end: 6.0,
    status: 'research',
    bold: false,
  },
];

const STATUS_STYLE = {
  done: { bg: '#2f9e55', border: '#01012c', label: 'Done (100%)' },
  active: { bg: '#2563eb', border: '#01012c', label: 'In progress (Dec)' },
  planned: { bg: '#ffffff', border: '#01012c', label: 'Planned' },
  research: { bg: '#8a8aa3', border: '#01012c', label: 'Ongoing lab research' },
};

export function RoadmapSlide() {
  const todayPct = (2.5 / MONTHS.length) * 100;

  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 62, gap: 10 }}>
        <WordTitle wide size={88}>
          Project timeline &amp; progress
        </WordTitle>
        <Reveal delay={0.25}>
          <p className="subtitle light" style={{ margin: 0, fontSize: 25 }}>
            Completed foundation modules, active December milestones, and remaining Information Security work
          </p>
        </Reveal>
      </div>

      <Reveal
        delay={0.35}
        y={24}
        style={{
          position: 'absolute',
          left: 108,
          top: 222,
          width: 1704,
          height: 792,
        }}
      >
        <div
          style={{
            height: '100%',
            borderRadius: 24,
            background: 'var(--card)',
            border: '2px solid var(--line)',
            padding: '28px 40px 24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Header Row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '470px 240px 1fr',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: '0.06em', color: 'var(--ink-3)', textTransform: 'uppercase' }}>
              Module / Workstream
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: '0.06em', color: 'var(--ink-3)', textTransform: 'uppercase' }}>
              Owner
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(6, 1fr)',
                gap: 10,
              }}
            >
              {MONTHS.map((month) => {
                const isCurrent = month === 'Dec';
                return (
                  <div
                    key={month}
                    style={{
                      textAlign: 'center',
                      padding: '9px 0',
                      borderRadius: 12,
                      border: '2px solid var(--ink)',
                      background: isCurrent ? 'var(--ink)' : 'var(--tint)',
                      color: isCurrent ? '#ffffff' : 'var(--ink)',
                      fontSize: 20,
                      fontWeight: 800,
                    }}
                  >
                    {month}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Gantt Rows + Vertical Today Line */}
          <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-evenly', marginTop: 8 }}>
            {/* Today vertical dashed line aligned over the timeline column */}
            <div
              style={{
                position: 'absolute',
                left: 730,
                right: 0,
                top: -6,
                bottom: -14,
                pointerEvents: 'none',
              }}
            >
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.7 }}
                style={{
                  position: 'absolute',
                  left: `${todayPct}%`,
                  top: 0,
                  bottom: 18,
                  width: 0,
                  borderLeft: '3px dashed var(--miss)',
                  transformOrigin: 'top',
                }}
              />
              <Reveal
                delay={1.0}
                y={6}
                style={{
                  position: 'absolute',
                  left: `${todayPct}%`,
                  bottom: -6,
                  transform: 'translateX(-50%)',
                  fontSize: 17,
                  fontWeight: 800,
                  color: 'var(--miss)',
                }}
              >
                Today
              </Reveal>
            </div>

            {TASKS.map((task, idx) => {
              const leftPct = (task.start / MONTHS.length) * 100;
              const widthPct = ((task.end - task.start) / MONTHS.length) * 100;
              const st = STATUS_STYLE[task.status];

              return (
                <div
                  key={task.name}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '470px 240px 1fr',
                    alignItems: 'center',
                    gap: 20,
                    height: 46,
                  }}
                >
                  <div
                    style={{
                      fontSize: 22,
                      fontWeight: task.bold ? 800 : 600,
                      color: 'var(--ink)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {task.name}
                  </div>

                  <div
                    style={{
                      fontSize: 19,
                      fontWeight: 500,
                      color: 'var(--ink-2)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {task.owner}
                  </div>

                  <div style={{ position: 'relative', height: 30 }}>
                    <motion.div
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      transition={{ duration: 0.55, ease: EASE, delay: 0.45 + idx * 0.06 }}
                      style={{
                        position: 'absolute',
                        left: `${leftPct}%`,
                        width: `${widthPct}%`,
                        height: 30,
                        borderRadius: 999,
                        background: st.bg,
                        border: `2.2px solid ${st.border}`,
                        transformOrigin: 'left',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Legend + Dependency Bar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 36, paddingLeft: 4 }}>
              {Object.entries(STATUS_STYLE).map(([key, st]) => (
                <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 999,
                      background: st.bg,
                      border: `2.2px solid ${st.border}`,
                      display: 'inline-block',
                    }}
                  />
                  <span style={{ fontSize: 19, fontWeight: 600, color: 'var(--ink-2)' }}>
                    {st.label}
                  </span>
                </div>
              ))}
            </div>

            <div
              style={{
                borderRadius: 999,
                border: '2px solid var(--ink)',
                background: 'var(--tint)',
                padding: '11px 26px',
                fontSize: 19,
                fontWeight: 500,
                color: 'var(--ink)',
              }}
            >
              <b style={{ fontWeight: 800 }}>Depends on:</b> M4 &amp; M5 orchestration builds on M3/M6 telemetry &nbsp;·&nbsp; End-to-end failover reuses M7 SHA-256 artifact catalog &nbsp;·&nbsp; Final evaluation runs across controlled lab VMs
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
