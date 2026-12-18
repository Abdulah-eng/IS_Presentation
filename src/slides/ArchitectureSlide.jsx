import React from 'react';
import { motion } from 'framer-motion';
import {
  Cloud,
  Cpu,
  Database,
  LockKey,
  Package,
  ShieldCheck,
  TerminalWindow,
} from '@phosphor-icons/react';
import { EASE, Reveal, WordTitle } from '../components/DeckPrimitives';

function ModuleCard({
  x,
  y,
  w,
  h,
  code,
  title,
  desc,
  iface,
  dark = false,
  subtle = false,
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: 16,
        background: dark ? '#01012c' : subtle ? '#f4f4fa' : '#ffffff',
        border: dark ? '2.5px solid #01012c' : '2.5px solid #01012c',
        color: dark ? '#ffffff' : '#01012c',
        padding: '14px 18px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: dark ? '0 12px 28px rgb(1 1 44 / 0.18)' : 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span
          style={{
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: '0.04em',
            padding: '3px 9px',
            borderRadius: 999,
            background: dark ? 'rgba(255,255,255,0.16)' : '#e8e8f1',
            color: dark ? '#ffffff' : '#01012c',
            flexShrink: 0,
          }}
        >
          {code}
        </span>
        <span
          style={{
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: '-0.02em',
            lineHeight: 1.15,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {title}
        </span>
      </div>

      <div
        style={{
          fontSize: 14.5,
          fontWeight: 500,
          lineHeight: 1.25,
          color: dark ? '#d7d7eb' : '#4a4a68',
        }}
      >
        {desc}
      </div>

      <div
        style={{
          fontSize: 12,
          fontWeight: 600,
          color: dark ? '#a6a6c9' : '#6c6c8a',
          borderTop: dark ? '1px solid rgba(255,255,255,0.14)' : '1px solid #e6e6ef',
          paddingTop: 6,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {iface}
      </div>
    </div>
  );
}

function LayerBadge({ x, y, w, h, lines }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: 16,
        background: '#f1f1f7',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 14px',
        gap: 4,
      }}
    >
      {lines.map((line, i) => (
        <div
          key={line}
          style={{
            fontSize: i === 0 ? 17 : 13,
            fontWeight: i === 0 ? 800 : 600,
            letterSpacing: '0.07em',
            color: i === 0 ? '#01012c' : '#4a4a68',
            textTransform: 'uppercase',
          }}
        >
          {line}
        </div>
      ))}
    </div>
  );
}

const INFRA_GROUPS = [
  {
    title: 'VICTIM ENVIRONMENT',
    items: [
      { icon: TerminalWindow, label: 'M1 Payload / C2' },
      { icon: Database, label: 'M2 Persistence' },
      { icon: ShieldCheck, label: 'M3 Sentinel' },
    ],
  },
  {
    title: 'TRANSPORT CHANNELS',
    items: [
      { icon: Cloud, label: 'Trello Adapter' },
      { icon: Cloud, label: 'Firebase Adapter' },
      { icon: Cloud, label: 'Supabase Adapter' },
    ],
  },
  {
    title: 'CONTROLLER · ONLINE',
    items: [
      { icon: Cpu, label: 'M5 Controller' },
      { icon: Cpu, label: 'M4 Recovery Planner' },
      { icon: LockKey, label: 'Policy Constraints' },
    ],
  },
  {
    title: 'OFFLINE BUILD & TRUST',
    items: [
      { icon: Package, label: 'M7 Build Farm' },
      { icon: ShieldCheck, label: 'SHA-256 Verification' },
      { icon: LockKey, label: 'HTTPS Incident Relay' },
    ],
  },
];

export function ArchitectureSlide() {
  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 52, gap: 10 }}>
        <WordTitle wide size={96}>
          System architecture
        </WordTitle>
        <Reveal delay={0.25}>
          <p className="subtitle light" style={{ fontSize: 25, margin: 0 }}>
            Seven modules across four environments — victim observes, transport relays over HTTPS, controller decides.
          </p>
        </Reveal>
      </div>

      {/* Main layered canvas styled after the reference diagram */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 215,
          width: 1700,
          height: 812,
          background: '#ffffff',
          borderRadius: 20,
          border: '1.5px solid #e4e4ee',
          boxShadow: '0 20px 60px rgb(1 1 44 / 0.05)',
          overflow: 'hidden',
        }}
      >
        {/* Row 1: Controller-Side & Offline Build */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE, delay: 0.35 }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <LayerBadge x={18} y={16} w={218} h={176} lines={['Controller', 'Control & Build']} />

          <div
            style={{
              position: 'absolute',
              left: 264,
              top: 16,
              width: 1418,
              height: 176,
              borderRadius: 20,
              border: '2px dashed #01012c',
            }}
          >
            <span
              style={{
                position: 'absolute',
                left: 20,
                top: 10,
                fontSize: 13.5,
                fontWeight: 700,
                letterSpacing: '0.06em',
                color: '#4a4a68',
              }}
            >
              CONTROLLER-SIDE · ONLINE ORCHESTRATION &amp; OFFLINE BUILD
            </span>
          </div>

          <ModuleCard
            x={288}
            y={48}
            w={370}
            h={128}
            code="M5"
            title="Controller"
            desc="Orchestrates analysis, verification & registry"
            iface="Provides: operator view · Requires: incidents, plans"
          />

          <ModuleCard
            x={736}
            y={48}
            w={430}
            h={128}
            code="M4"
            title="Recovery Planner"
            desc="Intelligent planner over validated policy options"
            iface="Provides: recovery plans · Requires: incidents, history"
            dark
          />

          <ModuleCard
            x={1246}
            y={48}
            w={416}
            h={128}
            code="M7"
            title="Artifact Store & Build Farm"
            desc="Offline build; checked with SHA-256 before use"
            iface="Provides: verified artifacts (SHA-256)"
            subtle
          />

          {/* Hairline row separator */}
          <div style={{ position: 'absolute', left: 18, right: 18, top: 206, height: 1, background: '#e5e5ef' }} />
        </motion.div>

        {/* Row 2: Transport Layer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE, delay: 0.55 }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <LayerBadge x={18} y={222} w={218} h={158} lines={['Transport', 'HTTPS Relay']} />

          <div
            style={{
              position: 'absolute',
              left: 380,
              top: 230,
              width: 940,
              height: 142,
              borderRadius: 18,
              border: '2.5px solid #01012c',
              background: '#ffffff',
              padding: '16px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 800,
                    padding: '3px 9px',
                    borderRadius: 999,
                    background: '#e8e8f1',
                    color: '#01012c',
                  }}
                >
                  M6
                </span>
                <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em' }}>
                  Cloud Transport Abstraction
                </span>
              </div>
              <div style={{ fontSize: 15, color: '#4a4a68', fontWeight: 500 }}>
                One unified interface, interchangeable channels carrying status &amp; incidents over HTTPS
              </div>
              <div style={{ fontSize: 12.5, color: '#6c6c8a', fontWeight: 600 }}>
                Provides: one channel interface · Requires: Trello, Firebase, Supabase
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, flexShrink: 0 }}>
              {['Trello', 'Firebase', 'Supabase'].map((channel) => (
                <span
                  key={channel}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 999,
                    border: '2px solid #01012c',
                    background: '#f4f4fa',
                    fontSize: 15,
                    fontWeight: 700,
                    color: '#01012c',
                  }}
                >
                  {channel}
                </span>
              ))}
            </div>
          </div>

          <div style={{ position: 'absolute', left: 18, right: 18, top: 396, height: 1, background: '#e5e5ef' }} />
        </motion.div>

        {/* Row 3: Laboratory-Side Victim + Connectors SVG */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE, delay: 0.75 }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <LayerBadge x={18} y={412} w={218} h={172} lines={['Laboratory', 'Victim Side']} />

          <ModuleCard
            x={264}
            y={434}
            w={450}
            h={130}
            code="M1"
            title="Payload / C2 Agent"
            desc="Victim-side agent under test; executes tasks"
            iface="Provides: status reports · Requires: commands"
          />

          <ModuleCard
            x={746}
            y={434}
            w={448}
            h={130}
            code="M2"
            title="Persistence Layer"
            desc="Keeps agent state intact across restarts"
            iface="Provides: persisted agent state"
          />

          <ModuleCard
            x={1226}
            y={434}
            w={456}
            h={130}
            code="M3"
            title="Sentinel (Health Monitor)"
            desc="Independent monitor for health & anomaly detection"
            iface="Provides: health status, incident reports"
          />

          {/* Orthogonal Vector Connectors */}
          <svg
            width={1700}
            height={600}
            style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}
          >
            <defs>
              <marker id="arrow-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#01012c" />
              </marker>
            </defs>

            {/* M5 <-> M4 */}
            <line
              x1={658}
              y1={112}
              x2={736}
              y2={112}
              stroke="#01012c"
              strokeWidth={2.2}
              markerStart="url(#arrow-ink)"
              markerEnd="url(#arrow-ink)"
            />

            {/* M7 -> M4 */}
            <line
              x1={1246}
              y1={112}
              x2={1168}
              y2={112}
              stroke="#01012c"
              strokeWidth={2.2}
              markerEnd="url(#arrow-ink)"
            />
            <text x={1207} y={102} textAnchor="middle" fontSize={12} fontWeight={700} fill="#4a4a68">
              SHA-256
            </text>

            {/* M6 -> M5 (incident reports) */}
            <line
              x1={460}
              y1={230}
              x2={460}
              y2={178}
              stroke="#01012c"
              strokeWidth={2.2}
              markerEnd="url(#arrow-ink)"
            />
            <text x={450} y={208} textAnchor="end" fontSize={12.5} fontWeight={600} fill="#4a4a68">
              incidents
            </text>

            {/* M5 -> M6 (commands & recovery plans) */}
            <line
              x1={540}
              y1={176}
              x2={540}
              y2={228}
              stroke="#01012c"
              strokeWidth={2.2}
              strokeDasharray="5 4"
              markerEnd="url(#arrow-ink)"
            />
            <text x={550} y={208} fontSize={12.5} fontWeight={600} fill="#4a4a68">
              commands &amp; plans
            </text>

            {/* M1 -> M6 (status reports) */}
            <line
              x1={470}
              y1={434}
              x2={470}
              y2={374}
              stroke="#01012c"
              strokeWidth={2.2}
              markerEnd="url(#arrow-ink)"
            />
            <text x={460} y={409} textAnchor="end" fontSize={12.5} fontWeight={600} fill="#4a4a68">
              status
            </text>

            {/* M6 -> M1 (commands, dashed) */}
            <line
              x1={520}
              y1={372}
              x2={520}
              y2={432}
              stroke="#01012c"
              strokeWidth={2}
              strokeDasharray="5 4"
              markerEnd="url(#arrow-ink)"
            />
            <text x={530} y={409} fontSize={12.5} fontWeight={600} fill="#4a4a68">
              commands
            </text>

            {/* M2 -> M6 (persisted state, dashed) */}
            <line
              x1={970}
              y1={434}
              x2={970}
              y2={374}
              stroke="#01012c"
              strokeWidth={2}
              strokeDasharray="5 4"
              markerEnd="url(#arrow-ink)"
            />
            <text x={980} y={409} fontSize={12.5} fontWeight={600} fill="#4a4a68">
              persisted state
            </text>

            {/* M3 -> M6 (health & incidents elbow) */}
            <polyline
              points="1454,434 1454,404 1220,404 1220,374"
              fill="none"
              stroke="#01012c"
              strokeWidth={2.2}
              markerEnd="url(#arrow-ink)"
            />
            <text x={1350} y={396} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="#4a4a68">
              health status &amp; incident reports
            </text>
          </svg>
        </motion.div>

        {/* Row 4: Environments & Mechanisms strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE, delay: 0.95 }}
          style={{ position: 'absolute', left: 18, right: 18, top: 604, bottom: 16 }}
        >
          <div style={{ height: 2.5, background: '#01012c', marginBottom: 10 }} />
          <div
            style={{
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: '0.06em',
              color: '#01012c',
              marginBottom: 10,
            }}
          >
            ENVIRONMENTS AND CORE MECHANISMS
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 16,
              height: 144,
            }}
          >
            {INFRA_GROUPS.map((group) => (
              <div
                key={group.title}
                style={{
                  borderRadius: 14,
                  border: '1.5px solid #d6d6e0',
                  background: '#fafafe',
                  padding: '12px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div
                  style={{
                    fontSize: 12.5,
                    fontWeight: 800,
                    letterSpacing: '0.06em',
                    color: '#4a4a68',
                  }}
                >
                  {group.title}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {group.items.map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 9,
                        fontSize: 15.5,
                        fontWeight: 700,
                        color: '#01012c',
                      }}
                    >
                      <Icon size={18} weight="bold" color="#01012c" />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
