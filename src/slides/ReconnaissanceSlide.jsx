import React from 'react';
import { Reveal, WordTitle } from '../components/DeckPrimitives';

export function ReconnaissanceSlide() {
  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 56, gap: 10 }}>
        <WordTitle wide size={84}>
          COM hijacking reconnaissance
        </WordTitle>
        <Reveal delay={0.25}>
          <p className="subtitle light" style={{ margin: 0, fontSize: 25 }}>
            Filtering Procmon boot and logon traces to isolate viable user-writable COM persistence candidates
          </p>
        </Reveal>
      </div>

      <Reveal
        delay={0.35}
        y={24}
        style={{
          position: 'absolute',
          left: 104,
          top: 214,
          width: 1712,
          height: 800,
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
          <svg viewBox="0 0 1712 800" width="100%" height="100%" style={{ display: 'block' }}>
            <defs>
              <marker id="rec-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#01012c" />
              </marker>
            </defs>

            {/* Stage column labels */}
            <rect x={44} y={24} width={764} height={752} rx={20} fill="#fafafe" stroke="#d6d6e0" strokeWidth={2} />
            <text x={72} y={56} fontSize={15} fontWeight={800} letterSpacing="0.06em" fill="#4a4a68">
              STAGE 1 · PROCMON TRACE CAPTURE &amp; INITIAL FILTERING
            </text>

            <rect x={852} y={24} width={816} height={752} rx={20} fill="#fafafe" stroke="#d6d6e0" strokeWidth={2} />
            <text x={880} y={56} fontSize={15} fontWeight={800} letterSpacing="0.06em" fill="#4a4a68">
              STAGE 2 · CLSID VALIDATION &amp; CANDIDATE SELECTION
            </text>

            {/* Bridge arrow Stage 1 -> Stage 2 */}
            <polyline
              points="318,734 830,734 830,136 1054,136"
              fill="none"
              stroke="#01012c"
              strokeWidth={2.6}
              markerEnd="url(#rec-arrow)"
            />

            {/* LEFT STAGE CONNECTORS */}
            {/* Capture -> 3 VMs */}
            <line x1={318} y1={164} x2={318} y2={190} stroke="#01012c" strokeWidth={2.2} />
            <line x1={140} y1={190} x2={496} y2={190} stroke="#01012c" strokeWidth={2.2} />
            <line x1={140} y1={190} x2={140} y2={212} stroke="#01012c" strokeWidth={2.2} />
            <line x1={318} y1={190} x2={318} y2={212} stroke="#01012c" strokeWidth={2.2} />
            <line x1={496} y1={190} x2={496} y2={212} stroke="#01012c" strokeWidth={2.2} />

            {/* 3 VMs -> Raw registry ops */}
            <line x1={140} y1={262} x2={140} y2={284} stroke="#01012c" strokeWidth={2.2} />
            <line x1={318} y1={262} x2={318} y2={284} stroke="#01012c" strokeWidth={2.2} />
            <line x1={496} y1={262} x2={496} y2={284} stroke="#01012c" strokeWidth={2.2} />
            <line x1={140} y1={284} x2={496} y2={284} stroke="#01012c" strokeWidth={2.2} />
            <line x1={318} y1={284} x2={318} y2={308} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#rec-arrow)" />

            {/* Raw ops -> Diamond 1 */}
            <line x1={318} y1={380} x2={318} y2={412} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#rec-arrow)" />
            {/* Diamond 1 No -> Discard */}
            <line x1={482} y1={478} x2={582} y2={478} stroke="#c8433a" strokeWidth={2.2} markerEnd="url(#rec-arrow)" />
            <text x={526} y={468} textAnchor="middle" fontSize={14} fontWeight={800} fill="#c8433a">
              No
            </text>
            {/* Diamond 1 Yes -> Diamond 2 */}
            <line x1={318} y1={540} x2={318} y2={572} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#rec-arrow)" />
            <text x={338} y={562} fontSize={14} fontWeight={800} fill="#1d6b34">
              Yes
            </text>
            {/* Diamond 2 No -> Discard */}
            <line x1={482} y1={638} x2={582} y2={638} stroke="#c8433a" strokeWidth={2.2} markerEnd="url(#rec-arrow)" />
            <text x={526} y={628} textAnchor="middle" fontSize={14} fontWeight={800} fill="#c8433a">
              No
            </text>
            {/* Diamond 2 Yes -> Stage 2 */}
            <line x1={318} y1={700} x2={318} y2={734} stroke="#01012c" strokeWidth={2.4} />
            <text x={338} y={722} fontSize={14} fontWeight={800} fill="#1d6b34">
              Yes
            </text>

            {/* LEFT STAGE NODES */}
            <rect x={108} y={84} width={420} height={80} rx={16} fill="#01012c" />
            <text x={318} y={118} textAnchor="middle" fontSize={18} fontWeight={800} fill="#ffd43b">
              Capture full boot or logon event
            </text>
            <text x={318} y={144} textAnchor="middle" fontSize={17.5} fontWeight={700} fill="#ffffff">
              sequence through Procmon
            </text>

            {['VM-01', 'VM-02', 'VM-03'].map((vm, i) => (
              <g key={vm}>
                <rect x={76 + i * 178} y={212} width={128} height={50} rx={12} fill="#ffffff" stroke="#01012c" strokeWidth={2.2} />
                <text x={140 + i * 178} y={243} textAnchor="middle" fontSize={17} fontWeight={800} fill="#01012c">
                  {vm}
                </text>
              </g>
            ))}

            <rect x={148} y={314} width={340} height={66} rx={14} fill="#f4f4fa" stroke="#01012c" strokeWidth={2.2} />
            <text x={318} y={354} textAnchor="middle" fontSize={19} fontWeight={800} fill="#01012c">
              Raw registry operations
            </text>

            {/* Diamond 1 */}
            <polygon points="318,418 482,478 318,538 154,478" fill="#fff8dc" stroke="#01012c" strokeWidth={2.2} />
            <text x={318} y={473} textAnchor="middle" fontSize={15.5} fontWeight={800} fill="#01012c">
              Operation is RegOpenKey /
            </text>
            <text x={318} y={495} textAnchor="middle" fontSize={15.5} fontWeight={800} fill="#01012c">
              RegQueryValue?
            </text>

            <rect x={588} y={450} width={180} height={56} rx={14} fill="#fbe9e7" stroke="#c8433a" strokeWidth={2} />
            <text x={678} y={484} textAnchor="middle" fontSize={17} fontWeight={800} fill="#c8433a">
              Discard Event
            </text>

            {/* Diamond 2 */}
            <polygon points="318,578 482,638 318,698 154,638" fill="#fff8dc" stroke="#01012c" strokeWidth={2.2} />
            <text x={318} y={633} textAnchor="middle" fontSize={15.5} fontWeight={800} fill="#01012c">
              Result status =
            </text>
            <text x={318} y={655} textAnchor="middle" fontSize={15.5} fontWeight={800} fill="#01012c">
              &apos;NAME NOT FOUND&apos;?
            </text>

            <rect x={588} y={610} width={180} height={56} rx={14} fill="#fbe9e7" stroke="#c8433a" strokeWidth={2} />
            <text x={678} y={644} textAnchor="middle" fontSize={17} fontWeight={800} fill="#c8433a">
              Discard Event
            </text>

            {/* RIGHT STAGE CONNECTORS */}
            <line x1={1220} y1={178} x2={1220} y2={228} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#rec-arrow)" />
            <line x1={1376} y1={302} x2={1452} y2={302} stroke="#c8433a" strokeWidth={2.2} markerEnd="url(#rec-arrow)" />
            <text x={1410} y={292} textAnchor="middle" fontSize={14} fontWeight={800} fill="#c8433a">
              No
            </text>

            <line x1={1220} y1={372} x2={1220} y2={420} stroke="#01012c" strokeWidth={2.2} markerEnd="url(#rec-arrow)" />
            <text x={1240} y={402} fontSize={14} fontWeight={800} fill="#1d6b34">
              Yes
            </text>

            <line x1={1376} y1={494} x2={1452} y2={494} stroke="#c8433a" strokeWidth={2.2} markerEnd="url(#rec-arrow)" />
            <text x={1410} y={484} textAnchor="middle" fontSize={14} fontWeight={800} fill="#c8433a">
              No
            </text>

            <line x1={1220} y1={564} x2={1220} y2={624} stroke="#01012c" strokeWidth={2.5} markerEnd="url(#rec-arrow)" />
            <text x={1240} y={598} fontSize={14} fontWeight={800} fill="#1d6b34">
              Yes
            </text>

            {/* RIGHT STAGE NODES */}
            <rect x={1062} y={96} width={316} height={82} rx={16} fill="#ffffff" stroke="#01012c" strokeWidth={2.4} />
            <text x={1220} y={132} textAnchor="middle" fontSize={18.5} fontWeight={800} fill="#01012c">
              Isolate log events matching
            </text>
            <text x={1220} y={158} textAnchor="middle" fontSize={18.5} fontWeight={800} fill="#01012c">
              the target CLSID
            </text>

            {/* Diamond 3 */}
            <polygon points="1220,234 1376,302 1220,370 1064,302" fill="#fff8dc" stroke="#01012c" strokeWidth={2.2} />
            <text x={1220} y={297} textAnchor="middle" fontSize={16} fontWeight={800} fill="#01012c">
              Corresponding HKCR or
            </text>
            <text x={1220} y={319} textAnchor="middle" fontSize={16} fontWeight={800} fill="#01012c">
              HKLM fallback?
            </text>

            <rect x={1458} y={274} width={174} height={56} rx={14} fill="#fbe9e7" stroke="#c8433a" strokeWidth={2} />
            <text x={1545} y={308} textAnchor="middle" fontSize={17} fontWeight={800} fill="#c8433a">
              Discard Event
            </text>

            {/* Diamond 4 */}
            <polygon points="1220,426 1376,494 1220,562 1064,494" fill="#fff8dc" stroke="#01012c" strokeWidth={2.2} />
            <text x={1220} y={489} textAnchor="middle" fontSize={16} fontWeight={800} fill="#01012c">
              Points to valid
            </text>
            <text x={1220} y={511} textAnchor="middle" fontSize={16} fontWeight={800} fill="#01012c">
              system binary?
            </text>

            <rect x={1458} y={466} width={174} height={56} rx={14} fill="#fbe9e7" stroke="#c8433a" strokeWidth={2} />
            <text x={1545} y={500} textAnchor="middle" fontSize={17} fontWeight={800} fill="#c8433a">
              Discard Event
            </text>

            {/* Final Output Box */}
            <rect x={1000} y={632} width={440} height={106} rx={20} fill="#01012c" />
            <text x={1220} y={677} textAnchor="middle" fontSize={21} fontWeight={800} fill="#ffd43b">
              VIABLE CANDIDATE FOUND
            </text>
            <text x={1220} y={711} textAnchor="middle" fontSize={20} fontWeight={700} fill="#ffffff">
              Flag as viable COM hijacking candidate
            </text>
          </svg>
        </div>
      </Reveal>
    </div>
  );
}
