import React from 'react';
import { Reveal, WordTitle } from '../components/DeckPrimitives';

export function CommandRoundTripSlide() {
  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 56, gap: 10 }}>
        <WordTitle wide size={84}>
          Command → result round trip
        </WordTitle>
        <Reveal delay={0.25}>
          <p className="subtitle light" style={{ margin: 0, fontSize: 25 }}>
            Session establishment and command execution sequence across Operator, Attacker.exe, Trello API, and Victim.exe
          </p>
        </Reveal>
      </div>

      <Reveal
        delay={0.35}
        y={24}
        style={{
          position: 'absolute',
          left: 104,
          top: 210,
          width: 1712,
          height: 814,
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
          <svg viewBox="0 0 1712 814" width="100%" height="100%" style={{ display: 'block' }}>
            <defs>
              <marker id="crt-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#01012c" />
              </marker>
            </defs>

            {/* 4 Lifelines */}
            {[200, 620, 1080, 1500].map((cx) => (
              <line key={cx} x1={cx} y1={72} x2={cx} y2={760} stroke="#8a8aa3" strokeWidth={2} strokeDasharray="5 4" />
            ))}

            {/* Waiting box */}
            <rect x={570} y={518} width={980} height={222} rx={14} fill="#f8f8fc" stroke="#01012c" strokeWidth={2} strokeDasharray="6 4" />
            <path d="M 570 518 H 662 L 648 546 H 570 Z" fill="#01012c" />
            <text x={611} y={537} textAnchor="middle" fontSize={14} fontWeight={800} fill="#ffffff">
              waiting
            </text>
            <text x={678} y={538} fontSize={15} fontWeight={700} fill="#4a4a68">
              up to: 5 × poll_interval
            </text>

            {/* 4 Actor Boxes */}
            {[
              { cx: 200, label: 'Operator', dark: false },
              { cx: 620, label: 'Attacker.exe', dark: false },
              { cx: 1080, label: 'Trello API', dark: true },
              { cx: 1500, label: 'Victim.exe', dark: false },
            ].map((actor) => (
              <g key={actor.label}>
                <rect
                  x={actor.cx - 115}
                  y={18}
                  width={230}
                  height={52}
                  rx={12}
                  fill={actor.dark ? '#01012c' : '#f4f4fa'}
                  stroke="#01012c"
                  strokeWidth={2.2}
                />
                <text
                  x={actor.cx}
                  y={51}
                  textAnchor="middle"
                  fontSize={19}
                  fontWeight={800}
                  fill={actor.dark ? '#ffd43b' : '#01012c'}
                >
                  {actor.label}
                </text>
              </g>
            ))}

            {/* Session start flow */}
            <line x1={200} y1={110} x2={612} y2={110} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#crt-arrow)" />
            <text x={410} y={100} textAnchor="middle" fontSize={15} fontWeight={700} fill="#01012c">
              Launch session for a particular device
            </text>

            <line x1={620} y1={148} x2={1072} y2={148} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#crt-arrow)" />
            <text x={850} y={138} textAnchor="middle" fontSize={15} fontWeight={700} fill="#01012c">
              Posting !session_start in the command list
            </text>

            <line x1={1500} y1={182} x2={1088} y2={182} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#crt-arrow)" />
            <circle cx={1500} cy={182} r={4.5} fill="#01012c" />
            <text x={1290} y={172} textAnchor="middle" fontSize={15} fontWeight={700} fill="#01012c">
              Get Command card
            </text>

            <line x1={1080} y1={216} x2={1492} y2={216} stroke="#01012c" strokeWidth={2} strokeDasharray="6 4" markerEnd="url(#crt-arrow)" />
            <text x={1290} y={206} textAnchor="middle" fontSize={15} fontWeight={700} fill="#01012c">
              Card &quot;!session_start&quot;
            </text>

            {/* StartSession() self call */}
            <polyline
              points="1500,234 1554,234 1554,264 1508,264"
              fill="none"
              stroke="#01012c"
              strokeWidth={2.2}
              markerEnd="url(#crt-arrow)"
            />
            <text x={1564} y={254} fontSize={15} fontWeight={800} fill="#01012c">
              StartSession()
            </text>

            <line x1={1500} y1={296} x2={1088} y2={296} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#crt-arrow)" />
            <text x={1290} y={286} textAnchor="middle" fontSize={15} fontWeight={700} fill="#01012c">
              Posting session_started on result list
            </text>

            <line x1={1500} y1={330} x2={1088} y2={330} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#crt-arrow)" />
            <text x={1290} y={320} textAnchor="middle" fontSize={15} fontWeight={700} fill="#01012c">
              Deleting command card
            </text>

            <line x1={620} y1={362} x2={1072} y2={362} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#crt-arrow)" />
            <circle cx={620} cy={362} r={4.5} fill="#01012c" />
            <text x={850} y={352} textAnchor="middle" fontSize={15} fontWeight={700} fill="#01012c">
              Getting card of Result list
            </text>

            <line x1={1080} y1={394} x2={628} y2={394} stroke="#01012c" strokeWidth={2} strokeDasharray="6 4" markerEnd="url(#crt-arrow)" />
            <text x={850} y={384} textAnchor="middle" fontSize={14.5} fontWeight={600} fill="#4a4a68">
              result card
            </text>

            <line x1={620} y1={426} x2={1072} y2={426} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#crt-arrow)" />
            <circle cx={620} cy={426} r={4.5} fill="#01012c" />
            <text x={850} y={416} textAnchor="middle" fontSize={15} fontWeight={700} fill="#01012c">
              Delete result card
            </text>

            <line x1={620} y1={454} x2={208} y2={454} stroke="#01012c" strokeWidth={2} strokeDasharray="6 4" markerEnd="url(#crt-arrow)" />
            <text x={410} y={444} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1d6b34">
              Connected to Victim machine
            </text>

            {/* Command execution: dir C:\Users */}
            <line x1={200} y1={490} x2={612} y2={490} stroke="#01012c" strokeWidth={2.4} markerEnd="url(#crt-arrow)" />
            <circle cx={200} cy={490} r={5} fill="#01012c" />
            <rect x={335} y={466} width={150} height={24} rx={6} fill="#ffd43b" />
            <text x={410} y={483} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#01012c">
              dir C:\Users
            </text>

            <line x1={620} y1={506} x2={1072} y2={506} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#crt-arrow)" />
            <text x={850} y={496} textAnchor="middle" fontSize={14.5} fontWeight={700} fill="#01012c">
              Posting &quot;dir C:\Users&quot; on Command List
            </text>

            {/* Inside waiting loop */}
            <line x1={1500} y1={572} x2={1088} y2={572} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#crt-arrow)" />
            <text x={1290} y={562} textAnchor="middle" fontSize={14.5} fontWeight={700} fill="#01012c">
              Get command list
            </text>

            <line x1={1080} y1={606} x2={1492} y2={606} stroke="#01012c" strokeWidth={2} strokeDasharray="6 4" markerEnd="url(#crt-arrow)" />
            <text x={1290} y={596} textAnchor="middle" fontSize={14.5} fontWeight={600} fill="#4a4a68">
              first command card
            </text>

            <line x1={1500} y1={640} x2={1088} y2={640} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#crt-arrow)" />
            <circle cx={1500} cy={640} r={4.5} fill="#01012c" />
            <text x={1290} y={630} textAnchor="middle" fontSize={14.5} fontWeight={700} fill="#01012c">
              Posting output on Result List
            </text>

            <line x1={1500} y1={674} x2={1088} y2={674} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#crt-arrow)" />
            <circle cx={1500} cy={674} r={4.5} fill="#01012c" />
            <text x={1290} y={664} textAnchor="middle" fontSize={14.5} fontWeight={700} fill="#01012c">
              Deleting command card
            </text>

            <line x1={620} y1={692} x2={1072} y2={692} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#crt-arrow)" />
            <text x={850} y={682} textAnchor="middle" fontSize={14.5} fontWeight={700} fill="#01012c">
              Get result list
            </text>

            <line x1={1080} y1={726} x2={628} y2={726} stroke="#01012c" strokeWidth={2} strokeDasharray="6 4" markerEnd="url(#crt-arrow)" />
            <text x={850} y={716} textAnchor="middle" fontSize={14} fontWeight={600} fill="#4a4a68">
              Return result card and delete it
            </text>

            {/* Final Formatted Output */}
            <line x1={620} y1={782} x2={208} y2={782} stroke="#01012c" strokeWidth={2.4} strokeDasharray="6 4" markerEnd="url(#crt-arrow)" />
            <rect x={325} y={760} width={170} height={26} rx={999} fill="#01012c" />
            <text x={410} y={778} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#ffd43b">
              Formatted Output
            </text>
          </svg>
        </div>
      </Reveal>
    </div>
  );
}
