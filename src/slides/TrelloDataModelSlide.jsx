import React from 'react';
import { Reveal, WordTitle } from '../components/DeckPrimitives';

export function TrelloDataModelSlide() {
  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 58, gap: 10 }}>
        <WordTitle wide size={86}>
          Trello board data model
        </WordTitle>
        <Reveal delay={0.25}>
          <p className="subtitle light" style={{ margin: 0, fontSize: 25 }}>
            How Hydra maps device registration, periodic health heartbeats, commands, and results onto Trello lists and cards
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
              <marker id="tdm-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#01012c" />
              </marker>
            </defs>

            {/* Connectors */}
            {/* Board -> horizontal bus -> 3 branches */}
            <line x1={856} y1={134} x2={856} y2={194} stroke="#01012c" strokeWidth={2.4} />
            <line x1={220} y1={194} x2={1270} y2={194} stroke="#01012c" strokeWidth={2.4} />
            <line x1={220} y1={194} x2={220} y2={252} stroke="#01012c" strokeWidth={2.4} markerEnd="url(#tdm-arrow)" />
            <line x1={630} y1={194} x2={630} y2={252} stroke="#01012c" strokeWidth={2.4} markerEnd="url(#tdm-arrow)" />
            <line x1={1270} y1={194} x2={1270} y2={252} stroke="#01012c" strokeWidth={2.4} markerEnd="url(#tdm-arrow)" />

            {/* Status List -> Card */}
            <line x1={220} y1={336} x2={220} y2={426} stroke="#01012c" strokeWidth={2.4} markerEnd="url(#tdm-arrow)" />

            {/* Registration List -> Card */}
            <line x1={630} y1={336} x2={630} y2={426} stroke="#01012c" strokeWidth={2.4} markerEnd="url(#tdm-arrow)" />

            {/* Per Device Pair -> Commands & Results */}
            <line x1={1270} y1={336} x2={1270} y2={382} stroke="#01012c" strokeWidth={2.4} />
            <line x1={1020} y1={382} x2={1470} y2={382} stroke="#01012c" strokeWidth={2.4} />
            <line x1={1020} y1={382} x2={1020} y2={426} stroke="#01012c" strokeWidth={2.4} markerEnd="url(#tdm-arrow)" />
            <line x1={1470} y1={382} x2={1470} y2={426} stroke="#01012c" strokeWidth={2.4} markerEnd="url(#tdm-arrow)" />

            {/* Commands List -> Card */}
            <line x1={1020} y1={526} x2={1020} y2={616} stroke="#01012c" strokeWidth={2.4} markerEnd="url(#tdm-arrow)" />

            {/* Results List -> 2 Cards */}
            <line x1={1470} y1={526} x2={1470} y2={572} stroke="#01012c" strokeWidth={2.4} />
            <line x1={1335} y1={572} x2={1580} y2={572} stroke="#01012c" strokeWidth={2.4} />
            <line x1={1335} y1={572} x2={1335} y2={616} stroke="#01012c" strokeWidth={2.4} markerEnd="url(#tdm-arrow)" />
            <line x1={1580} y1={572} x2={1580} y2={616} stroke="#01012c" strokeWidth={2.4} markerEnd="url(#tdm-arrow)" />

            {/* Root: Board */}
            <rect x={716} y={48} width={280} height={86} rx={18} fill="#01012c" />
            <text x={856} y={99} textAnchor="middle" fontSize={30} fontWeight={800} fill="#ffd43b">
              Trello Board
            </text>

            {/* Level 2: Status List, Registration List, Per Device Pair */}
            <rect x={85} y={260} width={270} height={76} rx={16} fill="#f4f4fa" stroke="#01012c" strokeWidth={2.4} />
            <text x={220} y={306} textAnchor="middle" fontSize={23} fontWeight={800} fill="#01012c">
              Status List
            </text>

            <rect x={495} y={260} width={270} height={76} rx={16} fill="#f4f4fa" stroke="#01012c" strokeWidth={2.4} />
            <text x={630} y={306} textAnchor="middle" fontSize={23} fontWeight={800} fill="#01012c">
              Registration List
            </text>

            <rect x={1120} y={260} width={300} height={76} rx={16} fill="#ffd43b" stroke="#01012c" strokeWidth={2.4} />
            <text x={1270} y={306} textAnchor="middle" fontSize={23} fontWeight={800} fill="#01012c">
              Per-Device List Pair
            </text>

            {/* Level 3: Status Card */}
            <rect x={48} y={434} width={344} height={154} rx={18} fill="#ffffff" stroke="#01012c" strokeWidth={2.4} />
            <text x={220} y={474} textAnchor="middle" fontSize={16} fontWeight={800} fill="#4a4a68">
              CARD FORMAT
            </text>
            <text x={220} y={506} textAnchor="middle" fontSize={20} fontWeight={800} fill="#01012c">
              sysName | UserName | Pid
            </text>
            <text x={220} y={544} textAnchor="middle" fontSize={17.5} fontWeight={500} fill="#4a4a68">
              Description: Periodic heartbeats
            </text>
            <text x={220} y={568} textAnchor="middle" fontSize={17.5} fontWeight={500} fill="#4a4a68">
              from victim machine
            </text>

            {/* Level 3: Registration Card */}
            <rect x={458} y={434} width={344} height={154} rx={18} fill="#ffffff" stroke="#01012c" strokeWidth={2.4} />
            <text x={630} y={474} textAnchor="middle" fontSize={16} fontWeight={800} fill="#4a4a68">
              CARD FORMAT
            </text>
            <text x={630} y={506} textAnchor="middle" fontSize={20} fontWeight={800} fill="#01012c">
              sysName | UserName | Pid
            </text>
            <text x={630} y={544} textAnchor="middle" fontSize={17.5} fontWeight={500} fill="#4a4a68">
              Description: Command List ID
            </text>
            <text x={630} y={568} textAnchor="middle" fontSize={17.5} fontWeight={500} fill="#4a4a68">
              and Result List ID
            </text>

            {/* Level 3: Commands List */}
            <rect x={846} y={434} width={348} height={92} rx={16} fill="#01012c" />
            <text x={1020} y={472} textAnchor="middle" fontSize={15} fontWeight={800} fill="#ffd43b">
              LIST NAME
            </text>
            <text x={1020} y={502} textAnchor="middle" fontSize={18} fontWeight={700} fill="#ffffff">
              sysName : UserName : Pid : Commands
            </text>

            {/* Level 3: Results List */}
            <rect x={1276} y={434} width={388} height={92} rx={16} fill="#01012c" />
            <text x={1470} y={472} textAnchor="middle" fontSize={15} fontWeight={800} fill="#ffd43b">
              LIST NAME
            </text>
            <text x={1470} y={502} textAnchor="middle" fontSize={18} fontWeight={700} fill="#ffffff">
              sysName : UserName : Pid : Results
            </text>

            {/* Level 4: Commands Card */}
            <rect x={860} y={624} width={320} height={118} rx={16} fill="#ffffff" stroke="#01012c" strokeWidth={2.4} />
            <text x={1020} y={668} textAnchor="middle" fontSize={19} fontWeight={800} fill="#01012c">
              Card Name: raw command
            </text>
            <text x={1020} y={702} textAnchor="middle" fontSize={18} fontWeight={500} fill="#4a4a68">
              e.g. dir, tasklist
            </text>

            {/* Level 4: Results Cards */}
            <rect x={1216} y={624} width={238} height={118} rx={16} fill="#ffffff" stroke="#01012c" strokeWidth={2.4} />
            <text x={1335} y={668} textAnchor="middle" fontSize={18} fontWeight={800} fill="#01012c">
              Card: raw command
            </text>
            <text x={1335} y={702} textAnchor="middle" fontSize={17.5} fontWeight={500} fill="#4a4a68">
              Description: Output
            </text>

            <rect x={1478} y={624} width={204} height={118} rx={16} fill="#f4f4fa" stroke="#01012c" strokeWidth={2.4} />
            <text x={1580} y={672} textAnchor="middle" fontSize={17.5} fontWeight={800} fill="#01012c">
              File Upload &amp;
            </text>
            <text x={1580} y={700} textAnchor="middle" fontSize={17.5} fontWeight={800} fill="#01012c">
              Download Handling
            </text>
          </svg>
        </div>
      </Reveal>
    </div>
  );
}
