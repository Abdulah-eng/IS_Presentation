import React from 'react';
import { ArrowsClockwise, IdentificationCard, ListPlus } from '@phosphor-icons/react';
import { Reveal, WordTitle } from '../components/DeckPrimitives';

const STEPS_SUMMARY = [
  {
    icon: IdentificationCard,
    badge: 'Step 1 · Host Info',
    title: 'Post Registration Card',
    text: 'Victim.exe reads GetComputerName(), GetUserName(), and GetProcessID(), then posts an empty registration card.',
  },
  {
    icon: ListPlus,
    badge: 'Step 2 · Provision Lists',
    title: 'Attacker Creates Channels',
    text: 'Attacker.exe creates per-device Commands and Results lists and writes both List IDs into the card description.',
  },
  {
    icon: ArrowsClockwise,
    badge: 'Step 3 · Steady State',
    title: 'Command & Health Loop',
    text: 'Once Victim.exe reads both List IDs, it continuously polls Commands and posts periodic health updates.',
  },
];

export function RegistrationHandshakeSlide() {
  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 56, gap: 10 }}>
        <WordTitle wide size={84}>
          Registration handshake
        </WordTitle>
        <Reveal delay={0.25}>
          <p className="subtitle light" style={{ margin: 0, fontSize: 25 }}>
            Three-party sequence across Victim.exe, Trello API, and Attacker.exe to establish command and result lists
          </p>
        </Reveal>
      </div>

      {/* Left: Crisp Sequence Diagram */}
      <Reveal
        delay={0.35}
        y={24}
        style={{
          position: 'absolute',
          left: 96,
          top: 210,
          width: 1216,
          height: 810,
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
          <svg viewBox="0 0 1216 810" width="100%" height="100%" style={{ display: 'block' }}>
            <defs>
              <marker id="rh-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#01012c" />
              </marker>
            </defs>

            {/* Lifelines */}
            {[170, 608, 1046].map((cx) => (
              <line key={cx} x1={cx} y1={72} x2={cx} y2={746} stroke="#8a8aa3" strokeWidth={2} strokeDasharray="5 4" />
            ))}

            {/* Loop 1: Every 5 sec until description is filled */}
            <rect x={120} y={292} width={540} height={116} rx={12} fill="#f8f8fc" stroke="#01012c" strokeWidth={2} strokeDasharray="6 4" />
            <path d="M 120 292 H 194 L 182 320 H 120 Z" fill="#01012c" />
            <text x={152} y={311} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#ffffff">
              Loop
            </text>
            <text x={208} y={312} fontSize={14.5} fontWeight={700} fill="#4a4a68">
              Every 5 sec until description is filled
            </text>

            {/* Loop 2: Polling & Health Update */}
            <rect x={120} y={644} width={540} height={92} rx={12} fill="#f8f8fc" stroke="#01012c" strokeWidth={2} strokeDasharray="6 4" />
            <path d="M 120 644 H 194 L 182 672 H 120 Z" fill="#01012c" />
            <text x={152} y={663} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#ffffff">
              Loop
            </text>

            {/* Actor boxes */}
            {[18, 746].map((topY) => (
              <g key={topY}>
                <rect x={65} y={topY} width={210} height={50} rx={12} fill="#f4f4fa" stroke="#01012c" strokeWidth={2.2} />
                <text x={170} y={topY + 32} textAnchor="middle" fontSize={18} fontWeight={800} fill="#01012c">
                  Victim.exe
                </text>

                <rect x={503} y={topY} width={210} height={50} rx={12} fill="#01012c" />
                <text x={608} y={topY + 32} textAnchor="middle" fontSize={18} fontWeight={800} fill="#ffd43b">
                  Trello API
                </text>

                <rect x={941} y={topY} width={210} height={50} rx={12} fill="#f4f4fa" stroke="#01012c" strokeWidth={2.2} />
                <text x={1046} y={topY + 32} textAnchor="middle" fontSize={18} fontWeight={800} fill="#01012c">
                  Attacker.exe
                </text>
              </g>
            ))}

            {/* Victim local box: GetComputerName, GetUserName, GetProcessID */}
            <rect x={36} y={84} width={268} height={74} rx={14} fill="#ffd43b" stroke="#01012c" strokeWidth={2} />
            <text x={170} y={108} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#01012c">
              GetComputerName(),
            </text>
            <text x={170} y={127} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#01012c">
              GetUserName(),
            </text>
            <text x={170} y={146} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#01012c">
              GetProcessID()
            </text>

            {/* 1. Post Registration Card */}
            <line x1={170} y1={212} x2={600} y2={212} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#rh-arrow)" />
            <circle cx={170} cy={212} r={5} fill="#01012c" />
            <text x={389} y={180} textAnchor="middle" fontSize={15} fontWeight={800} fill="#01012c">
              Post Registration Card (Registration List)
            </text>
            <text x={389} y={200} textAnchor="middle" fontSize={13.5} fontWeight={600} fill="#4a4a68">
              Card: sysName | userName | pid · Description: Empty
            </text>

            {/* 2. Corresponding card ID */}
            <line x1={608} y1={262} x2={178} y2={262} stroke="#01012c" strokeWidth={2} strokeDasharray="6 4" markerEnd="url(#rh-arrow)" />
            <text x={389} y={252} textAnchor="middle" fontSize={14.5} fontWeight={700} fill="#01012c">
              Corresponding card ID in registration list
            </text>

            {/* 3. Loop 1: Get card description / Empty Description */}
            <line x1={170} y1={352} x2={600} y2={352} stroke="#01012c" strokeWidth={2} markerEnd="url(#rh-arrow)" />
            <circle cx={170} cy={352} r={4.5} fill="#01012c" />
            <text x={389} y={342} textAnchor="middle" fontSize={14.5} fontWeight={700} fill="#01012c">
              Get card description
            </text>

            <line x1={608} y1={388} x2={178} y2={388} stroke="#01012c" strokeWidth={2} strokeDasharray="6 4" markerEnd="url(#rh-arrow)" />
            <text x={389} y={378} textAnchor="middle" fontSize={14} fontWeight={600} fill="#4a4a68">
              Empty Description
            </text>

            {/* 4. Attacker creates lists */}
            <line x1={1046} y1={436} x2={616} y2={436} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#rh-arrow)" />
            <circle cx={1046} cy={436} r={5} fill="#01012c" />
            <text x={827} y={426} textAnchor="middle" fontSize={15} fontWeight={800} fill="#01012c">
              Creating Lists
            </text>
            <text x={827} y={456} textAnchor="middle" fontSize={13.5} fontWeight={600} fill="#4a4a68">
              SysName : UserName : Pid : Commands / Results
            </text>

            {/* 5. Commands and Results List IDs */}
            <line x1={608} y1={496} x2={1038} y2={496} stroke="#01012c" strokeWidth={2} strokeDasharray="6 4" markerEnd="url(#rh-arrow)" />
            <text x={827} y={486} textAnchor="middle" fontSize={14.5} fontWeight={700} fill="#01012c">
              Commands and Results List IDs
            </text>

            {/* 6. Attacker writes list IDs into description */}
            <line x1={1046} y1={546} x2={616} y2={546} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#rh-arrow)" />
            <text x={827} y={534} textAnchor="middle" fontSize={14.5} fontWeight={700} fill="#01012c">
              Add command &amp; result list IDs to card description
            </text>

            {/* 7. Victim reads description */}
            <line x1={170} y1={584} x2={600} y2={584} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#rh-arrow)" />
            <circle cx={170} cy={584} r={5} fill="#01012c" />
            <text x={389} y={574} textAnchor="middle" fontSize={14.5} fontWeight={700} fill="#01012c">
              Get Card Description
            </text>

            <line x1={608} y1={622} x2={178} y2={622} stroke="#01012c" strokeWidth={2} strokeDasharray="6 4" markerEnd="url(#rh-arrow)" />
            <text x={389} y={612} textAnchor="middle" fontSize={14.5} fontWeight={700} fill="#01012c">
              Description carrying both List IDs
            </text>

            {/* 8. Loop 2: Poll & Health */}
            <line x1={170} y1={686} x2={600} y2={686} stroke="#01012c" strokeWidth={2} markerEnd="url(#rh-arrow)" />
            <circle cx={170} cy={686} r={4.5} fill="#01012c" />
            <text x={389} y={676} textAnchor="middle" fontSize={14.5} fontWeight={700} fill="#01012c">
              Polling Command List for commands from attacker
            </text>

            <line x1={170} y1={720} x2={600} y2={720} stroke="#01012c" strokeWidth={2} markerEnd="url(#rh-arrow)" />
            <circle cx={170} cy={720} r={4.5} fill="#01012c" />
            <text x={389} y={710} textAnchor="middle" fontSize={14.5} fontWeight={700} fill="#01012c">
              Putting health update every time interval
            </text>
          </svg>
        </div>
      </Reveal>

      {/* Right column: 3 breakdown cards */}
      <div
        style={{
          position: 'absolute',
          left: 1340,
          top: 210,
          width: 484,
          height: 810,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {STEPS_SUMMARY.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.title} delay={0.45 + idx * 0.14} y={20}>
              <div
                style={{
                  height: 252,
                  borderRadius: 22,
                  background: 'var(--card)',
                  border: '2px solid var(--line)',
                  padding: '26px 26px',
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
                  <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink)' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: 18.5, fontWeight: 500, lineHeight: 1.4, color: 'var(--ink-2)', marginTop: 8 }}>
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
