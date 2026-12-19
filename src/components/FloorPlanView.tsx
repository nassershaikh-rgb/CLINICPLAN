import { useState } from 'react';
import {
  CONSULTATION_IMAGE,
  EXTERIOR_IMAGE,
  type ClinicConfig,
} from '@/src/data/clinicData';
import { calculateFloorPlan, getConsultationRooms } from '@/src/lib/financialEngine';

interface FloorPlanViewProps {
  config: ClinicConfig;
  onToggleService: (field: 'includePharmacy' | 'includeLabCollection') => void;
}

const ZONE_FILL: Record<string, { bg: string; stroke: string; label: string }> = {
  Public: { bg: '#F8FAF9', stroke: '#0F5132', label: 'Public Zone' },
  Clinical: { bg: '#EDF5F0', stroke: '#0B3D26', label: 'Clinical Zone' },
  Support: { bg: '#F3F4F6', stroke: '#6B7280', label: 'Support Zone' },
  Restricted: { bg: '#FEF7EE', stroke: '#B45309', label: 'Restricted / IPC' },
};

export default function FloorPlanView({ config, onToggleService }: FloorPlanViewProps) {
  const [showFlow, setShowFlow] = useState(true);
  const [selectedRoomId, setSelectedRoomId] = useState<string>('consult');
  const rooms = calculateFloorPlan(config);
  const consultRooms = getConsultationRooms(config);
  const selected = rooms.find((r) => r.id === selectedRoomId) ?? rooms[0];

  return (
    <div className="space-y-10 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#0F5132]">
            Outpatient Architecture · {config.areaSqFt.toLocaleString('en-IN')} sq ft conceptual layout
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium text-[#111827] sm:text-4xl">
            Clinic Floor Plan & Spatial Zoning
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#4B5563]">
            Balanced for step-free accessibility, acoustic privacy, unidirectional patient flow,
            infection prevention, and rear biomedical waste isolation ({consultRooms} consultation chambers).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <label className="inline-flex items-center gap-2 rounded-md border border-[#D1D5DB] bg-white px-3 py-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showFlow}
              onChange={(e) => setShowFlow(e.target.checked)}
              className="accent-[#0F5132]"
            />
            Patient Flow Path
          </label>
          <label className="inline-flex items-center gap-2 rounded-md border border-[#D1D5DB] bg-white px-3 py-2 cursor-pointer">
            <input
              type="checkbox"
              checked={config.includePharmacy}
              onChange={() => onToggleService('includePharmacy')}
              className="accent-[#0F5132]"
            />
            Pharmacy
          </label>
          <label className="inline-flex items-center gap-2 rounded-md border border-[#D1D5DB] bg-white px-3 py-2 cursor-pointer">
            <input
              type="checkbox"
              checked={config.includeLabCollection}
              onChange={() => onToggleService('includeLabCollection')}
              className="accent-[#0F5132]"
            />
            Sample Collection
          </label>
        </div>
      </div>

      {/* Interactive Conceptual Blueprint + Selected Room Inspector */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-lg border border-[#E5E7EB] bg-white p-5 lg:col-span-8">
          <div className="overflow-x-auto">
            <svg
              viewBox="0 0 1000 620"
              className="w-full min-w-[600px] h-auto"
              role="img"
              aria-label="Conceptual outpatient clinic floor plan schematic"
            >
              {/* Outer shell */}
              <rect x="20" y="20" width="960" height="580" fill="#FFFFFF" stroke="#111827" strokeWidth="3" rx="4" />

              {/* Rooms */}
              {rooms.map((room) => {
                const z = ZONE_FILL[room.zone];
                const active = room.id === selected.id;
                return (
                  <g
                    key={room.id}
                    onClick={() => setSelectedRoomId(room.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={room.x}
                      y={room.y}
                      width={room.w}
                      height={room.h}
                      fill={active ? '#DDECE3' : z.bg}
                      stroke={active ? '#0F5132' : z.stroke}
                      strokeWidth={active ? '3' : '1.5'}
                      rx="3"
                    />
                    <text
                      x={room.x + room.w / 2}
                      y={room.y + room.h / 2 - 8}
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="600"
                      fill="#111827"
                      fontFamily="DM Sans, sans-serif"
                    >
                      {room.name}
                    </text>
                    <text
                      x={room.x + room.w / 2}
                      y={room.y + room.h / 2 + 14}
                      textAnchor="middle"
                      fontSize="12"
                      fill="#4B5563"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {room.sqFt} sq ft ({room.pct}%)
                    </text>
                  </g>
                );
              })}

              {/* Main Entry Arrow */}
              <text x="145" y="16" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0F5132" fontFamily="DM Sans, sans-serif">
                MAIN ACCESSIBLE ENTRY (RAMP)
              </text>
              <line x1="145" y1="20" x2="145" y2="48" stroke="#0F5132" strokeWidth="3" />

              {/* Rear BMW Exit */}
              <text x="870" y="614" textAnchor="middle" fontSize="11" fontWeight="600" fill="#B45309" fontFamily="DM Sans, sans-serif">
                REAR SERVICE / BMW EXIT
              </text>

              {/* Patient flow overlay */}
              {showFlow && (
                <g pointerEvents="none">
                  <path
                    d="M 145 360 L 145 190 L 340 190 L 360 350 L 560 220 L 560 340"
                    fill="none"
                    stroke="#0F5132"
                    strokeWidth="2.5"
                    strokeDasharray="7 5"
                  />
                  {[
                    { cx: 145, cy: 360, n: '1' },
                    { cx: 210, cy: 190, n: '2' },
                    { cx: 360, cy: 350, n: '3' },
                    { cx: 560, cy: 190, n: '4' },
                    { cx: 560, cy: 340, n: '5' },
                  ].map((pt) => (
                    <g key={pt.n}>
                      <circle cx={pt.cx} cy={pt.cy} r="12" fill="#0F5132" />
                      <text
                        x={pt.cx}
                        y={pt.cy + 4}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="600"
                        fill="#FFFFFF"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {pt.n}
                      </text>
                    </g>
                  ))}
                </g>
              )}
            </svg>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3F4F6] pt-3 text-xs text-[#4B5563]">
            <div className="flex flex-wrap items-center gap-4">
              {Object.entries(ZONE_FILL).map(([k, v]) => (
                <span key={k} className="inline-flex items-center gap-1.5">
                  <span
                    className="inline-block h-3 w-3 rounded-sm border"
                    style={{ background: v.bg, borderColor: v.stroke }}
                  />
                  {v.label}
                </span>
              ))}
            </div>
            <span>Flow: 1 Check-in → 2 Wait → 3 Triage → 4 Consult → 5 Exam</span>
          </div>
        </div>

        <aside className="rounded-lg border border-[#E5E7EB] bg-white p-6 lg:col-span-4 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-[#6B7280]">Selected Zone · {selected.zone}</p>
              <h2 className="mt-1 font-display text-2xl font-medium text-[#111827]">
                {selected.name}
              </h2>
              <p className="mt-1 font-mono text-sm font-semibold text-[#0F5132] tabular-nums">
                {selected.sqFt} sq ft · {selected.pct}% of total footprint
              </p>
            </div>

            <div className="border-t border-[#F3F4F6] pt-4 space-y-3 text-sm">
              <div>
                <p className="text-xs font-semibold text-[#111827]">Privacy Standard</p>
                <p className="mt-1 text-[#4B5563] leading-relaxed">{selected.privacyNote}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#111827]">Infection Prevention & Control</p>
                <p className="mt-1 text-[#4B5563] leading-relaxed">{selected.infectionNote}</p>
              </div>
            </div>
          </div>

          <div className="rounded-md bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 text-xs leading-relaxed text-[#4B5563]">
            <strong className="font-semibold text-[#111827]">Architectural Disclaimer:</strong>{' '}
            Conceptual spatial zoning only. Final MEP, fire exits, accessibility ramp slope (1:12),
            and municipal setbacks require licensed healthcare architect sign-off before construction.
          </div>
        </aside>
      </div>

      {/* Room-wise Area Allocation Table */}
      <div className="overflow-x-auto rounded-lg border border-[#E5E7EB] bg-white">
        <table className="w-full min-w-[700px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-medium text-[#4B5563]">
              <th className="px-4 py-3">Space / Room</th>
              <th className="px-4 py-3">Zone</th>
              <th className="px-4 py-3 text-right">Allocation (sq ft)</th>
              <th className="px-4 py-3 text-right">Share %</th>
              <th className="px-4 py-3">Privacy & Infection Control Note</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3F4F6]">
            {rooms.map((r) => (
              <tr
                key={r.id}
                onClick={() => setSelectedRoomId(r.id)}
                className={`cursor-pointer transition-colors ${
                  r.id === selected.id ? 'bg-[#EDF5F0]/60' : 'hover:bg-[#F9FAFB]'
                }`}
              >
                <td className="px-4 py-3 font-medium text-[#111827]">{r.name}</td>
                <td className="px-4 py-3 text-xs text-[#4B5563]">{r.zone}</td>
                <td className="px-4 py-3 text-right font-mono text-xs tabular-nums text-[#111827]">
                  {r.sqFt.toLocaleString('en-IN')}
                </td>
                <td className="px-4 py-3 text-right font-mono text-xs tabular-nums text-[#4B5563]">
                  {r.pct}%
                </td>
                <td className="px-4 py-3 text-xs text-[#6B7280]">{r.infectionNote}</td>
              </tr>
            ))}
            <tr className="border-t-2 border-[#D1D5DB] bg-[#F9FAFB] font-semibold">
              <td className="px-4 py-3 text-[#111827]">Total Carpet Area Allocated</td>
              <td className="px-4 py-3 text-xs font-normal text-[#6B7280]">All zones</td>
              <td className="px-4 py-3 text-right font-mono text-xs tabular-nums text-[#0F5132]">
                {rooms.reduce((s, r) => s + r.sqFt, 0).toLocaleString('en-IN')}
              </td>
              <td className="px-4 py-3 text-right font-mono text-xs tabular-nums">100%</td>
              <td className="px-4 py-3 text-xs font-normal text-[#6B7280]">Sums strictly to selected footprint</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Reference Architectural Imagery */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <figure className="space-y-2">
          <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F3F4F6]">
            <img
              src={CONSULTATION_IMAGE}
              alt="Contemporary doctor consultation room with acoustic wood slat panel and examination couch"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="text-xs text-[#6B7280]">
            Fig. 1 — Target consultation chamber benchmark: acoustic wood finish, daylight privacy frosting, clear washbasin access.
          </figcaption>
        </figure>
        <figure className="space-y-2">
          <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F3F4F6]">
            <img
              src={EXTERIOR_IMAGE}
              alt="Minimalist ground-floor outpatient clinic entrance with accessible ramp"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="text-xs text-[#6B7280]">
            Fig. 2 — Storefront benchmark: dignified matte facade, step-free accessible ramp, warm transparent entry lighting.
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
