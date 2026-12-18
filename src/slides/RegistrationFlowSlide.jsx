import React from 'react';
import { motion } from 'framer-motion';
import { ArrowsClockwise, IdentificationCard, Kanban } from '@phosphor-icons/react';
import { EASE, Reveal, WordTitle } from '../components/DeckPrimitives';

const PHASE_NOTES = [
  {
    icon: IdentificationCard,
    badge: 'Phase 1 · Steps 1–2',
    title: 'Host Identification',
    text: 'TrelloSync queries the host system for Hostname, User, and PID to establish a deterministic device identity.',
  },
  {
    icon: Kanban,
    badge: 'Phase 2 · Steps 3–4',
    title: 'Initial Registration',
    text: 'Agent creates an unassigned registration card on Trello via HTTPS and receives back its Registration Card ID.',
  },
  {
    icon: ArrowsClockwise,
    badge: 'Loop · Every 5s',
    title: 'Provisioning Wait',
    text: 'Polls the registration card every 5 seconds until the controller assigns target lists for command and health channels.',
  },
];

export function RegistrationFlowSlide() {
  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 60, gap: 10 }}>
        <WordTitle wide size={84}>
          Device registration flow
        </WordTitle>
        <Reveal delay={0.25}>
          <p className="subtitle light" style={{ margin: 0, fontSize: 25 }}>
            TrelloSync sequence from host identification through 5-second provisioning wait on Trello
          </p>
        </Reveal>
      </div>

      {/* Left: Vector Sequence Diagram matching the PDF */}
      <Reveal
        delay={0.35}
        y={24}
        style={{
          position: 'absolute',
          left: 104,
          top: 218,
          width: 1140,
          height: 794,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: '#ffffff',
            border: '2px solid var(--line)',
            boxShadow: '0 20px 60px rgb(1 1 44 / 0.06)',
            overflow: 'hidden',
          }}
        >
          <svg viewBox="0 0 1140 794" width="100%" height="100%" style={{ display: 'block' }}>
            <defs>
              <marker
                id="seq-arrow"
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto"
              >
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#01012c" />
              </marker>
            </defs>

            {/* Lifelines */}
            {[175, 570, 965].map((cx) => (
              <line
                key={cx}
                x1={cx}
                y1={92}
                x2={cx}
                y2={702}
                stroke="#8a8aa3"
                strokeWidth={2}
              />
            ))}

            {/* Loop Box */}
            <rect
              x={518}
              y={476}
              width={498}
              height={204}
              rx={14}
              fill="#f8f8fc"
              stroke="#01012c"
              strokeWidth={2}
              strokeDasharray="6 5"
            />
            <path d="M 518 476 H 604 L 590 508 H 518 Z" fill="#01012c" />
            <text x={556} y={497} textAnchor="middle" fontSize={15} fontWeight={800} fill="#ffffff">
              loop
            </text>
            <text x={618} y={498} fontSize={15.5} fontWeight={700} fill="#4a4a68">
              [Provisioning Wait (Every 5s)]
            </text>

            {/* Actor Boxes Top & Bottom */}
            {[28, 702].map((topY) => (
              <g key={topY}>
                <rect x={55} y={topY} width={240} height={64} rx={14} fill="#f4f4fa" stroke="#01012c" strokeWidth={2.4} />
                <text x={175} y={topY + 39} textAnchor="middle" fontSize={20} fontWeight={800} fill="#01012c">
                  Host System
                </text>

                <rect x={445} y={topY} width={250} height={64} rx={14} fill="#01012c" stroke="#01012c" strokeWidth={2.4} />
                <text x={570} y={topY + 39} textAnchor="middle" fontSize={20} fontWeight={800} fill="#ffffff">
                  Agent (TrelloSync)
                </text>

                <rect x={845} y={topY} width={240} height={64} rx={14} fill="#f4f4fa" stroke="#01012c" strokeWidth={2.4} />
                <text x={965} y={topY + 39} textAnchor="middle" fontSize={20} fontWeight={800} fill="#01012c">
                  Trello Service
                </text>
              </g>
            ))}

            {/* Phase 1 Banner */}
            <rect x={230} y={114} width={295} height={36} rx={999} fill="#ffd43b" stroke="#01012c" strokeWidth={2} />
            <text x={377.5} y={138} textAnchor="middle" fontSize={16.5} fontWeight={800} fill="#01012c">
              1. Host Identification
            </text>

            {/* Step 1 */}
            <motion.line
              x1={570}
              y1={198}
              x2={182}
              y2={198}
              stroke="#01012c"
              strokeWidth={2.4}
              markerEnd="url(#seq-arrow)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.45 }}
            />
            <text x={372} y={175} textAnchor="middle" fontSize={16.5} fontWeight={700} fill="#01012c">
              Query System Info
            </text>
            <text x={372} y={191} textAnchor="middle" fontSize={14} fontWeight={600} fill="#4a4a68">
              (Hostname, User, PID)
            </text>
            <circle cx={570} cy={198} r={14} fill="#01012c" />
            <text x={570} y={203} textAnchor="middle" fontSize={14} fontWeight={800} fill="#ffd43b">
              1
            </text>

            {/* Step 2 */}
            <motion.line
              x1={175}
              y1={262}
              x2={563}
              y2={262}
              stroke="#01012c"
              strokeWidth={2.4}
              strokeDasharray="6 5"
              markerEnd="url(#seq-arrow)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.6 }}
            />
            <text x={372} y={251} textAnchor="middle" fontSize={16.5} fontWeight={700} fill="#01012c">
              Return Device Identity
            </text>
            <circle cx={175} cy={262} r={14} fill="#01012c" />
            <text x={175} y={267} textAnchor="middle" fontSize={14} fontWeight={800} fill="#ffd43b">
              2
            </text>

            {/* Phase 2 Banner */}
            <rect x={540} y={294} width={455} height={36} rx={999} fill="#ffd43b" stroke="#01012c" strokeWidth={2} />
            <text x={767.5} y={318} textAnchor="middle" fontSize={16.5} fontWeight={800} fill="#01012c">
              2. Initial Registration
            </text>

            {/* Step 3 */}
            <motion.line
              x1={570}
              y1={382}
              x2={958}
              y2={382}
              stroke="#01012c"
              strokeWidth={2.4}
              markerEnd="url(#seq-arrow)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.75 }}
            />
            <text x={767} y={358} textAnchor="middle" fontSize={16.5} fontWeight={700} fill="#01012c">
              Create Unassigned
            </text>
            <text x={767} y={375} textAnchor="middle" fontSize={16.5} fontWeight={700} fill="#01012c">
              Registration Card
            </text>
            <circle cx={570} cy={382} r={14} fill="#01012c" />
            <text x={570} y={387} textAnchor="middle" fontSize={14} fontWeight={800} fill="#ffd43b">
              3
            </text>

            {/* Step 4 */}
            <motion.line
              x1={965}
              y1={444}
              x2={577}
              y2={444}
              stroke="#01012c"
              strokeWidth={2.4}
              strokeDasharray="6 5"
              markerEnd="url(#seq-arrow)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.9 }}
            />
            <text x={767} y={433} textAnchor="middle" fontSize={16.5} fontWeight={700} fill="#01012c">
              Return Registration Card ID
            </text>
            <circle cx={965} cy={444} r={14} fill="#01012c" />
            <text x={965} y={449} textAnchor="middle" fontSize={14} fontWeight={800} fill="#ffd43b">
              4
            </text>

            {/* Step 5 */}
            <motion.line
              x1={570}
              y1={566}
              x2={958}
              y2={566}
              stroke="#01012c"
              strokeWidth={2.4}
              markerEnd="url(#seq-arrow)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, ease: EASE, delay: 1.05 }}
            />
            <text x={767} y={542} textAnchor="middle" fontSize={16} fontWeight={700} fill="#01012c">
              Check Registration Card
            </text>
            <text x={767} y={559} textAnchor="middle" fontSize={16} fontWeight={700} fill="#01012c">
              for Assigned Lists
            </text>
            <circle cx={570} cy={566} r={14} fill="#01012c" />
            <text x={570} y={571} textAnchor="middle" fontSize={14} fontWeight={800} fill="#ffd43b">
              5
            </text>

            {/* Step 6 */}
            <motion.line
              x1={965}
              y1={642}
              x2={577}
              y2={642}
              stroke="#01012c"
              strokeWidth={2.4}
              strokeDasharray="6 5"
              markerEnd="url(#seq-arrow)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, ease: EASE, delay: 1.2 }}
            />
            <text x={767} y={618} textAnchor="middle" fontSize={16} fontWeight={700} fill="#01012c">
              Return Card Details
            </text>
            <text x={767} y={635} textAnchor="middle" fontSize={14.5} fontWeight={600} fill="#4a4a68">
              (Unassigned)
            </text>
            <circle cx={965} cy={642} r={14} fill="#01012c" />
            <text x={965} y={647} textAnchor="middle" fontSize={14} fontWeight={800} fill="#ffd43b">
              6
            </text>
          </svg>
        </div>
      </Reveal>

      {/* Right: 3 breakdown cards */}
      <div
        style={{
          position: 'absolute',
          left: 1276,
          top: 218,
          width: 540,
          height: 794,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {PHASE_NOTES.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.title} delay={0.45 + idx * 0.14} y={20}>
              <div
                style={{
                  height: 246,
                  borderRadius: 22,
                  background: 'var(--card)',
                  border: '2px solid var(--line)',
                  padding: '26px 28px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span
                    style={{
                      padding: '6px 14px',
                      borderRadius: 999,
                      background: 'var(--tint)',
                      color: 'var(--ink)',
                      fontSize: 15,
                      fontWeight: 800,
                      letterSpacing: '0.03em',
                    }}
                  >
                    {item.badge}
                  </span>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      background: 'var(--ink)',
                      color: '#ffd43b',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <Icon size={26} weight="bold" />
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 27, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink)' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 500, lineHeight: 1.4, color: 'var(--ink-2)', marginTop: 8 }}>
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
