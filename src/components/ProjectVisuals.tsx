import type { ArchitectureType, MockupType } from "@/data/profile";

interface ProjectVisualsProps {
  title: string;
  mockupType: MockupType;
  architectureType: ArchitectureType;
  compact?: boolean;
}

/**
 * 좌측 컬럼용 디바이스 목업 + 시스템 아키텍처 다이어그램 SVG.
 * 웹 포트폴리오와 A4 PDF 인쇄 뷰 모두에서 동일한 해상도로 출력됩니다.
 */
export function ProjectVisuals({
  title,
  mockupType,
  architectureType,
  compact = false,
}: ProjectVisualsProps) {
  return (
    <div className={compact ? "space-y-3" : "space-y-4"}>
      {/* 1. Device Mockup Frame */}
      <div className="border border-slate-200 bg-slate-50 p-3.5">
        <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-200">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-500">
            DEVICE PREVIEW · {mockupType.toUpperCase()}
          </span>
          <span className="font-mono text-[10px] text-[#2563EB]">UI SPEC</span>
        </div>

        {mockupType === "mobile" && (
          <svg
            viewBox="0 0 360 156"
            className="w-full h-auto block"
            role="img"
            aria-label={`${title} 모바일 앱 UI 목업`}
          >
            {/* Phone Frame Left */}
            <rect
              x="24"
              y="8"
              width="124"
              height="140"
              rx="10"
              fill="#FFFFFF"
              stroke="#1E293B"
              strokeWidth="1.2"
            />
            <line x1="72" y1="16" x2="100" y2="16" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
            <rect x="34" y="26" width="104" height="18" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="0.8" />
            <text x="41" y="38" fill="#2563EB" fontSize="7.5" fontFamily="monospace">
              LOCAL SYNC · OK
            </text>
            <line x1="34" y1="56" x2="112" y2="56" stroke="#1E293B" strokeWidth="2" />
            <line x1="34" y1="68" x2="132" y2="68" stroke="#CBD5E1" strokeWidth="1.2" />
            <line x1="34" y1="78" x2="124" y2="78" stroke="#CBD5E1" strokeWidth="1.2" />
            <rect x="34" y="92" width="104" height="22" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="0.9" />
            <text x="41" y="106" fill="#475569" fontSize="7" fontFamily="monospace">
              Block AST · 11.4ms
            </text>
            <rect x="34" y="122" width="46" height="16" fill="#2563EB" />
            <text x="43" y="133" fill="#FFFFFF" fontSize="7" fontFamily="monospace">
              SAVE
            </text>

            {/* Sync Arrow */}
            <line x1="156" y1="78" x2="196" y2="78" stroke="#2563EB" strokeWidth="1.2" strokeDasharray="3 2" />
            <polygon points="196,74 203,78 196,82" fill="#2563EB" />

            {/* Desktop Companion Preview Right */}
            <rect
              x="210"
              y="18"
              width="130"
              height="120"
              rx="4"
              fill="#FFFFFF"
              stroke="#1E293B"
              strokeWidth="1.2"
            />
            <line x1="210" y1="34" x2="340" y2="34" stroke="#E2E8F0" strokeWidth="1" />
            <circle cx="220" cy="26" r="2.2" fill="#CBD5E1" />
            <circle cx="228" cy="26" r="2.2" fill="#CBD5E1" />
            <circle cx="236" cy="26" r="2.2" fill="#2563EB" />
            <rect x="218" y="42" width="32" height="86" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="0.8" />
            <line x1="258" y1="52" x2="316" y2="52" stroke="#1E293B" strokeWidth="1.8" />
            <line x1="258" y1="64" x2="328" y2="64" stroke="#CBD5E1" strokeWidth="1.2" />
            <line x1="258" y1="74" x2="322" y2="74" stroke="#CBD5E1" strokeWidth="1.2" />
            <rect x="258" y="88" width="72" height="34" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="0.9" />
            <text x="265" y="108" fill="#2563EB" fontSize="7.5" fontFamily="monospace">
              CRDT MERGED
            </text>
          </svg>
        )}

        {mockupType === "desktop" && (
          <svg
            viewBox="0 0 360 156"
            className="w-full h-auto block"
            role="img"
            aria-label={`${title} 디자인 시스템 UI 목업`}
          >
            <rect
              x="16"
              y="10"
              width="328"
              height="136"
              rx="4"
              fill="#FFFFFF"
              stroke="#1E293B"
              strokeWidth="1.2"
            />
            <line x1="16" y1="28" x2="344" y2="28" stroke="#E2E8F0" strokeWidth="1" />
            <text x="26" y="22" fill="#64748B" fontSize="7.5" fontFamily="monospace">
              FORMA STUDIO · 38 COMPONENTS · WCAG AA
            </text>
            {/* Sidebar */}
            <rect x="24" y="36" width="74" height="100" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="0.8" />
            <line x1="32" y1="50" x2="84" y2="50" stroke="#2563EB" strokeWidth="1.8" />
            <line x1="32" y1="64" x2="78" y2="64" stroke="#CBD5E1" strokeWidth="1.2" />
            <line x1="32" y1="76" x2="82" y2="76" stroke="#CBD5E1" strokeWidth="1.2" />
            <line x1="32" y1="88" x2="70" y2="88" stroke="#CBD5E1" strokeWidth="1.2" />

            {/* Component Spec Grid */}
            <rect x="110" y="36" width="106" height="46" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
            <rect x="120" y="48" width="54" height="18" fill="#2563EB" />
            <text x="130" y="60" fill="#FFFFFF" fontSize="7.5" fontFamily="monospace">
              PRIMARY
            </text>
            <rect x="180" y="48" width="28" height="18" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="0.8" />

            <rect x="226" y="36" width="108" height="46" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
            <text x="236" y="52" fill="#1E293B" fontSize="7.5" fontFamily="monospace">
              Overlay Stack
            </text>
            <rect x="236" y="58" width="88" height="14" fill="#F8FAFC" stroke="#2563EB" strokeWidth="0.9" />

            <rect x="110" y="90" width="224" height="46" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
            <text x="120" y="108" fill="#64748B" fontSize="7.5" fontFamily="monospace">
              TOKENS · --bg:#FFFFFF  --ink:#1E293B  --accent:#2563EB
            </text>
            <rect x="120" y="116" width="18" height="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.8" />
            <rect x="144" y="116" width="18" height="10" fill="#1E293B" />
            <rect x="168" y="116" width="18" height="10" fill="#2563EB" />
            <rect x="192" y="116" width="18" height="10" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="0.8" />
          </svg>
        )}

        {mockupType === "dashboard" && (
          <svg
            viewBox="0 0 360 156"
            className="w-full h-auto block"
            role="img"
            aria-label={`${title} 성능 모니터링 대시보드 목업`}
          >
            <rect
              x="16"
              y="10"
              width="328"
              height="136"
              rx="4"
              fill="#FFFFFF"
              stroke="#1E293B"
              strokeWidth="1.2"
            />
            <line x1="16" y1="28" x2="344" y2="28" stroke="#E2E8F0" strokeWidth="1" />
            <text x="26" y="22" fill="#64748B" fontSize="7.5" fontFamily="monospace">
              TRACEBOARD RUM · DEPLOY #a8f31c vs #9c20e1
            </text>

            {/* Metric Cards Row */}
            <rect x="26" y="36" width="96" height="32" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="0.9" />
            <text x="34" y="48" fill="#64748B" fontSize="7" fontFamily="monospace">
              LCP p75
            </text>
            <text x="34" y="61" fill="#2563EB" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
              1.12s
            </text>

            <rect x="132" y="36" width="96" height="32" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="0.9" />
            <text x="140" y="48" fill="#64748B" fontSize="7" fontFamily="monospace">
              INP p75
            </text>
            <text x="140" y="61" fill="#1E293B" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
              42ms
            </text>

            <rect x="238" y="36" width="96" height="32" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="0.9" />
            <text x="246" y="48" fill="#2563EB" fontSize="7" fontFamily="monospace">
              EVENTS / DAY
            </text>
            <text x="246" y="61" fill="#2563EB" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
              1.24M
            </text>

            {/* Waterfall Timeline */}
            <line x1="26" y1="132" x2="334" y2="132" stroke="#1E293B" strokeWidth="1" />
            <text x="26" y="88" fill="#64748B" fontSize="7" fontFamily="monospace">
              TTFB
            </text>
            <rect x="64" y="80" width="44" height="9" fill="#1E293B" />

            <text x="26" y="105" fill="#2563EB" fontSize="7" fontFamily="monospace">
              LCP
            </text>
            <rect x="108" y="97" width="128" height="9" fill="#2563EB" />
            <text x="244" y="105" fill="#2563EB" fontSize="7" fontFamily="monospace">
              -310ms
            </text>

            <text x="26" y="122" fill="#64748B" fontSize="7" fontFamily="monospace">
              API
            </text>
            <rect x="82" y="114" width="90" height="9" fill="#CBD5E1" />
          </svg>
        )}
      </div>

      {/* 2. Architecture Diagram Frame */}
      <div className="border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-200">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-500">
            SYSTEM ARCHITECTURE
          </span>
          <span className="font-mono text-[10px] text-slate-500">
            FIG. {architectureType.toUpperCase()}
          </span>
        </div>

        {architectureType === "sync" && (
          <svg
            viewBox="0 0 360 94"
            className="w-full h-auto block"
            role="img"
            aria-label={`${title} 동기화 아키텍처 다이어그램`}
          >
            <rect x="8" y="22" width="96" height="50" fill="#F8FAFC" stroke="#1E293B" strokeWidth="1" />
            <text x="20" y="44" fill="#1E293B" fontSize="8" fontFamily="monospace" fontWeight="bold">
              UI + AST
            </text>
            <text x="20" y="58" fill="#64748B" fontSize="7" fontFamily="monospace">
              Block Virtual
            </text>

            <line x1="104" y1="47" x2="128" y2="47" stroke="#2563EB" strokeWidth="1.2" />
            <polygon points="128,44 134,47 128,50" fill="#2563EB" />

            <rect x="134" y="16" width="100" height="62" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.1" />
            <text x="146" y="40" fill="#2563EB" fontSize="8" fontFamily="monospace" fontWeight="bold">
              Yjs CRDT
            </text>
            <text x="146" y="54" fill="#1E293B" fontSize="7" fontFamily="monospace">
              IndexedDB SSOT
            </text>
            <text x="146" y="66" fill="#64748B" fontSize="6.8" fontFamily="monospace">
              Offline Queue
            </text>

            <line x1="234" y1="47" x2="258" y2="47" stroke="#1E293B" strokeWidth="1.2" strokeDasharray="3 2" />
            <polygon points="258,44 264,47 258,50" fill="#1E293B" />

            <rect x="264" y="22" width="88" height="50" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1" />
            <text x="275" y="44" fill="#1E293B" fontSize="8" fontFamily="monospace" fontWeight="bold">
              SYNC EDGE
            </text>
            <text x="275" y="58" fill="#64748B" fontSize="7" fontFamily="monospace">
              WS + SQLite
            </text>
          </svg>
        )}

        {architectureType === "design-system" && (
          <svg
            viewBox="0 0 360 94"
            className="w-full h-auto block"
            role="img"
            aria-label={`${title} 토큰 파이프라인 아키텍처 다이어그램`}
          >
            <rect x="8" y="22" width="90" height="50" fill="#F8FAFC" stroke="#1E293B" strokeWidth="1" />
            <text x="18" y="44" fill="#1E293B" fontSize="8" fontFamily="monospace" fontWeight="bold">
              FIGMA VARS
            </text>
            <text x="18" y="58" fill="#64748B" fontSize="7" fontFamily="monospace">
              JSON Export
            </text>

            <line x1="98" y1="47" x2="122" y2="47" stroke="#2563EB" strokeWidth="1.2" />
            <polygon points="122,44 128,47 122,50" fill="#2563EB" />

            <rect x="128" y="16" width="106" height="62" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.1" />
            <text x="139" y="40" fill="#2563EB" fontSize="8" fontFamily="monospace" fontWeight="bold">
              TOKEN BUILD
            </text>
            <text x="139" y="54" fill="#1E293B" fontSize="7" fontFamily="monospace">
              CSS Vars + TS
            </text>
            <text x="139" y="66" fill="#64748B" fontSize="6.8" fontFamily="monospace">
              Auto PR Sync
            </text>

            <line x1="234" y1="47" x2="258" y2="47" stroke="#1E293B" strokeWidth="1.2" />
            <polygon points="258,44 264,47 258,50" fill="#1E293B" />

            <rect x="264" y="22" width="88" height="50" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1" />
            <text x="274" y="44" fill="#1E293B" fontSize="8" fontFamily="monospace" fontWeight="bold">
              4 PROD APPS
            </text>
            <text x="274" y="58" fill="#64748B" fontSize="7" fontFamily="monospace">
              Tree-shaken
            </text>
          </svg>
        )}

        {architectureType === "telemetry" && (
          <svg
            viewBox="0 0 360 94"
            className="w-full h-auto block"
            role="img"
            aria-label={`${title} 텔레메트리 수집 파이프라인 다이어그램`}
          >
            <rect x="8" y="22" width="90" height="50" fill="#F8FAFC" stroke="#1E293B" strokeWidth="1" />
            <text x="18" y="44" fill="#1E293B" fontSize="8" fontFamily="monospace" fontWeight="bold">
              SDK 2.1kB
            </text>
            <text x="18" y="58" fill="#64748B" fontSize="7" fontFamily="monospace">
              sendBeacon()
            </text>

            <line x1="98" y1="47" x2="122" y2="47" stroke="#2563EB" strokeWidth="1.2" />
            <polygon points="122,44 128,47 122,50" fill="#2563EB" />

            <rect x="128" y="16" width="106" height="62" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.1" />
            <text x="138" y="40" fill="#2563EB" fontSize="8" fontFamily="monospace" fontWeight="bold">
              EDGE BATCH
            </text>
            <text x="138" y="54" fill="#1E293B" fontSize="7" fontFamily="monospace">
              200-ev Buffer
            </text>
            <text x="138" y="66" fill="#64748B" fontSize="6.8" fontFamily="monospace">
              CF Workers
            </text>

            <line x1="234" y1="47" x2="258" y2="47" stroke="#1E293B" strokeWidth="1.2" />
            <polygon points="258,44 264,47 258,50" fill="#1E293B" />

            <rect x="264" y="22" width="88" height="50" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1" />
            <text x="275" y="44" fill="#1E293B" fontSize="8" fontFamily="monospace" fontWeight="bold">
              POSTGRES
            </text>
            <text x="275" y="58" fill="#64748B" fontSize="7" fontFamily="monospace">
              RSC Analytics
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}
