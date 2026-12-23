import React from 'react';
import { Reveal, WordTitle } from '../components/DeckPrimitives';

export function ProxyDllSlide() {
  return (
    <div className="slide">
      <div className="center-col" style={{ paddingTop: 56, gap: 10 }}>
        <WordTitle wide size={86}>
          Proxy DLL module
        </WordTitle>
        <Reveal delay={0.25}>
          <p className="subtitle light" style={{ margin: 0, fontSize: 25 }}>
            Build-time export forwarding generation and runtime DLL loading inside HKCU InprocServer32
          </p>
        </Reveal>
      </div>

      {/* Left Panel: BUILD - once per target */}
      <Reveal
        delay={0.35}
        y={24}
        style={{
          position: 'absolute',
          left: 104,
          top: 214,
          width: 820,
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
          <svg viewBox="0 0 820 800" width="100%" height="100%" style={{ display: 'block' }}>
            <defs>
              <marker id="pd-arrow-l" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#01012c" />
              </marker>
            </defs>

            {/* Header pill */}
            <rect x={28} y={24} width={330} height={42} rx={999} fill="#01012c" />
            <text x={193} y={51} textAnchor="middle" fontSize={17} fontWeight={800} fill="#ffd43b">
              BUILD · ONCE PER TARGET
            </text>

            {/* Arrows */}
            <line x1={410} y1={194} x2={410} y2={266} stroke="#01012c" strokeWidth={2.5} markerEnd="url(#pd-arrow-l)" />
            {/* Split generator -> forwarder.def & proxy stub */}
            <line x1={410} y1={374} x2={410} y2={420} stroke="#01012c" strokeWidth={2.5} />
            <line x1={215} y1={420} x2={605} y2={420} stroke="#01012c" strokeWidth={2.5} />
            <line x1={215} y1={420} x2={215} y2={466} stroke="#01012c" strokeWidth={2.5} markerEnd="url(#pd-arrow-l)" />
            <line x1={605} y1={420} x2={605} y2={466} stroke="#01012c" strokeWidth={2.5} markerEnd="url(#pd-arrow-l)" />

            {/* Merge -> proxy DLL */}
            <line x1={215} y1={576} x2={215} y2={622} stroke="#01012c" strokeWidth={2.5} />
            <line x1={605} y1={576} x2={605} y2={622} stroke="#01012c" strokeWidth={2.5} />
            <line x1={215} y1={622} x2={605} y2={622} stroke="#01012c" strokeWidth={2.5} />
            <line x1={410} y1={622} x2={410} y2={668} stroke="#01012c" strokeWidth={2.5} markerEnd="url(#pd-arrow-l)" />

            {/* Node 1: config.h */}
            <rect x={235} y={96} width={350} height={98} rx={16} fill="#f4f4fa" stroke="#01012c" strokeWidth={2.4} />
            <text x={410} y={132} textAnchor="middle" fontSize={22} fontWeight={800} fill="#01012c">
              config.h
            </text>
            <text x={410} y={162} textAnchor="middle" fontSize={18} fontWeight={500} fill="#4a4a68">
              original DLL path · CLSID
            </text>

            {/* Node 2: generator.exe */}
            <rect x={210} y={274} width={400} height={100} rx={16} fill="#ffffff" stroke="#01012c" strokeWidth={2.4} />
            <text x={410} y={314} textAnchor="middle" fontSize={22} fontWeight={800} fill="#01012c">
              generator.exe
            </text>
            <text x={410} y={346} textAnchor="middle" fontSize={17.5} fontWeight={500} fill="#4a4a68">
              Reads original DLL&apos;s export table
            </text>

            {/* Node 3a: forwarder.def */}
            <rect x={60} y={474} width={310} height={102} rx={16} fill="#ffffff" stroke="#01012c" strokeWidth={2.4} />
            <text x={215} y={514} textAnchor="middle" fontSize={21} fontWeight={800} fill="#01012c">
              forwarder.def
            </text>
            <text x={215} y={546} textAnchor="middle" fontSize={17.5} fontWeight={500} fill="#4a4a68">
              One forward per export
            </text>

            {/* Node 3b: proxy stub */}
            <rect x={450} y={474} width={310} height={102} rx={16} fill="#ffffff" stroke="#01012c" strokeWidth={2.4} />
            <text x={605} y={514} textAnchor="middle" fontSize={21} fontWeight={800} fill="#01012c">
              proxy stub
            </text>
            <text x={605} y={546} textAnchor="middle" fontSize={17.5} fontWeight={500} fill="#4a4a68">
              DLLmain + payload
            </text>

            {/* Node 4: proxy DLL */}
            <rect x={235} y={676} width={350} height={86} rx={18} fill="#01012c" />
            <text x={410} y={727} textAnchor="middle" fontSize={25} fontWeight={800} fill="#ffd43b">
              proxy DLL
            </text>
          </svg>
        </div>
      </Reveal>

      {/* Right Panel: RUNTIME - every load */}
      <Reveal
        delay={0.48}
        y={24}
        style={{
          position: 'absolute',
          left: 964,
          top: 214,
          width: 852,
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
          <svg viewBox="0 0 852 800" width="100%" height="100%" style={{ display: 'block' }}>
            <defs>
              <marker id="pd-arrow-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#01012c" />
              </marker>
            </defs>

            {/* Header pill */}
            <rect x={28} y={24} width={310} height={42} rx={999} fill="#ffd43b" stroke="#01012c" strokeWidth={2} />
            <text x={183} y={51} textAnchor="middle" fontSize={17} fontWeight={800} fill="#01012c">
              RUNTIME · EVERY LOAD
            </text>

            {/* Arrows */}
            <line x1={426} y1={174} x2={426} y2={218} stroke="#01012c" strokeWidth={2.5} markerEnd="url(#pd-arrow-r)" />

            {/* Yes -> return */}
            <polyline points="294,296 196,296 196,382" fill="none" stroke="#01012c" strokeWidth={2.4} markerEnd="url(#pd-arrow-r)" />
            <text x={240} y={284} textAnchor="middle" fontSize={17} fontWeight={800} fill="#4a4a68">
              Yes
            </text>

            {/* No -> pin module */}
            <polyline points="558,296 636,296 636,382" fill="none" stroke="#01012c" strokeWidth={2.4} markerEnd="url(#pd-arrow-r)" />
            <text x={598} y={284} textAnchor="middle" fontSize={17} fontWeight={800} fill="#1d6b34">
              No
            </text>

            <line x1={636} y1={474} x2={636} y2={528} stroke="#01012c" strokeWidth={2.4} markerEnd="url(#pd-arrow-r)" />
            <line x1={636} y1={624} x2={636} y2={676} stroke="#01012c" strokeWidth={2.4} markerEnd="url(#pd-arrow-r)" />

            {/* Node 1: DLLmain fires */}
            <rect x={266} y={96} width={320} height={78} rx={16} fill="#f4f4fa" stroke="#01012c" strokeWidth={2.4} />
            <text x={426} y={143} textAnchor="middle" fontSize={22} fontWeight={800} fill="#01012c">
              DLLmain fires
            </text>

            {/* Decision Diamond */}
            <polygon
              points="426,226 562,296 426,366 290,296"
              fill="#fff8dc"
              stroke="#01012c"
              strokeWidth={2.4}
            />
            <text x={426} y={291} textAnchor="middle" fontSize={18} fontWeight={800} fill="#01012c">
              Already running
            </text>
            <text x={426} y={315} textAnchor="middle" fontSize={18} fontWeight={800} fill="#01012c">
              this session?
            </text>

            {/* Yes branch: return */}
            <rect x={86} y={390} width={220} height={84} rx={16} fill="#f4f4fa" stroke="#8a8aa3" strokeWidth={2.2} />
            <text x={196} y={440} textAnchor="middle" fontSize={21} fontWeight={700} fill="#4a4a68">
              return
            </text>

            {/* No branch: pin module */}
            <rect x={476} y={390} width={320} height={84} rx={16} fill="#ffffff" stroke="#01012c" strokeWidth={2.4} />
            <text x={636} y={427} textAnchor="middle" fontSize={20} fontWeight={800} fill="#01012c">
              Pin module
            </text>
            <text x={636} y={454} textAnchor="middle" fontSize={17.5} fontWeight={500} fill="#4a4a68">
              never unload
            </text>

            {/* write own path in HKCU InprocServer32 */}
            <rect x={456} y={536} width={360} height={88} rx={16} fill="#ffffff" stroke="#01012c" strokeWidth={2.4} />
            <text x={636} y={574} textAnchor="middle" fontSize={19.5} fontWeight={800} fill="#01012c">
              Write own path in
            </text>
            <text x={636} y={602} textAnchor="middle" fontSize={18.5} fontWeight={700} fill="#4a4a68">
              HKCU InprocServer32
            </text>

            {/* Start C2 worker */}
            <rect x={476} y={684} width={320} height={84} rx={18} fill="#01012c" />
            <text x={636} y={734} textAnchor="middle" fontSize={23} fontWeight={800} fill="#ffd43b">
              Start C2 worker
            </text>
          </svg>
        </div>
      </Reveal>
    </div>
  );
}
