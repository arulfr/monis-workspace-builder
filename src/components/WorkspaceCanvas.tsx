'use client';

import { DESKS, CHAIRS } from '@/data/catalog';
import { useWorkspaceStore } from '@/store/useWorkspaceStore';

export default function WorkspaceCanvas() {
  const { selectedDeskId, selectedChairId, selectedAccessoryIds } = useWorkspaceStore();

  const desk = DESKS.find((d) => d.id === selectedDeskId) ?? DESKS[0];
  const chair = CHAIRS.find((c) => c.id === selectedChairId) ?? CHAIRS[0];

  const hasMainMonitor = selectedAccessoryIds.includes('acc-monitor-27');
  const hasDualMonitor = selectedAccessoryIds.includes('acc-dual-monitor');
  const hasLamp = selectedAccessoryIds.includes('acc-lamp');
  const hasPlant = selectedAccessoryIds.includes('acc-plant');
  const hasCoffee = selectedAccessoryIds.includes('acc-coffee');

  const deskY = desk.isStanding ? 195 : 220;

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-sky-50 via-amber-50/40 to-stone-100 p-4 shadow-inner">
      <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
        <span>LIVE BALI STUDIO PREVIEW</span>
        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-emerald-700">
          {desk.dimensions}
        </span>
      </div>

      <svg viewBox="0 0 640 380" className="h-auto w-full drop-shadow-sm">
        {/* Floor */}
        <ellipse cx="320" cy="340" rx="280" ry="26" fill="#E2E8F0" />

        {/* Bali Window Backdrop */}
        <rect x="210" y="30" width="220" height="130" rx="12" fill="#BAE6FD" stroke="#94A3B8" strokeWidth="3" />
        <line x1="320" y1="30" x2="320" y2="160" stroke="#94A3B8" strokeWidth="3" />
        <circle cx="385" cy="68" r="18" fill="#FDE047" opacity="0.85" />

        {/* Plant Accessory (Left) */}
        {hasPlant && (
          <g className="transition-all duration-300">
            <rect x="95" y="275" width="38" height="45" rx="6" fill="#C2410C" />
            <ellipse cx="114" cy="255" rx="26" ry="22" fill="#15803D" />
            <ellipse cx="98" cy="245" rx="16" ry="12" fill="#22C55E" />
            <ellipse cx="130" cy="248" rx="16" ry="12" fill="#16A34A" />
          </g>
        )}

        {/* Desk Legs */}
        <rect x="175" y={deskY + 14} width="12" height={325 - deskY} fill="#1E293B" rx="2" />
        <rect x="453" y={deskY + 14} width="12" height={325 - deskY} fill="#1E293B" rx="2" />

        {/* Desk Tabletop */}
        <rect
          x="150"
          y={deskY}
          width="340"
          height="16"
          rx="6"
          fill={desk.color}
          className="transition-colors duration-300"
        />

        {/* Laptop (Always included base) */}
        <rect x="295" y={deskY - 6} width="54" height="6" rx="2" fill="#64748B" />
        <polygon points={`300,${deskY - 6} 344,${deskY - 6} 340,${deskY - 34} 304,${deskY - 34}`} fill="#334155" />

        {/* Main 27" Monitor */}
        {hasMainMonitor && (
          <g>
            <rect x="285" y={deskY - 12} width="24" height="12" fill="#475569" />
            <rect x="235" y={deskY - 82} width="124" height="72" rx="6" fill="#0F172A" stroke="#475569" strokeWidth="3" />
            <rect x="242" y={deskY - 75} width="110" height="58" rx="3" fill="#38BDF8" opacity="0.25" />
          </g>
        )}

        {/* Secondary Vertical Monitor */}
        {hasDualMonitor && (
          <g>
            <rect x="380" y={deskY - 12} width="18" height="12" fill="#475569" />
            <rect x="368" y={deskY - 92} width="46" height="82" rx="5" fill="#0F172A" stroke="#475569" strokeWidth="3" />
            <rect x="373" y={deskY - 86} width="36" height="70" rx="2" fill="#A855F7" opacity="0.25" />
          </g>
        )}

        {/* Architect Lamp */}
        {hasLamp && (
          <g>
            <rect x="175" y={deskY - 6} width="24" height="6" rx="2" fill="#334155" />
            <polyline
              points={`187,${deskY - 6} 172,${deskY - 52} 205,${deskY - 78}`}
              fill="none"
              stroke="#475569"
              strokeWidth="4"
            />
            <polygon points={`198,${deskY - 84} 222,${deskY - 72} 210,${deskY - 64}`} fill="#F59E0B" />
          </g>
        )}

        {/* Coffee Machine Side Table */}
        {hasCoffee && (
          <g>
            <rect x="515" y="255" width="75" height="70" rx="6" fill="#CBD5E1" />
            <rect x="530" y="210" width="44" height="45" rx="6" fill="#1E293B" />
            <circle cx="552" cy="226" r="6" fill="#EF4444" />
            <rect x="544" y="240" width="16" height="12" rx="2" fill="#F8FAFC" />
          </g>
        )}

        {/* Chair (Foreground) */}
        <g>
          {/* Chair Base & Wheels */}
          <line x1="320" y1="305" x2="320" y2="335" stroke="#1E293B" strokeWidth="6" />
          <line x1="285" y1="335" x2="355" y2="335" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
          {/* Seat */}
          <rect x="278" y="292" width="84" height="14" rx="7" fill={chair.accentColor} />
          {/* Backrest */}
          <rect
            x="284"
            y="222"
            width="72"
            height="64"
            rx="14"
            fill={chair.accentColor}
            className="transition-colors duration-300"
          />
        </g>
      </svg>
    </div>
  );
}