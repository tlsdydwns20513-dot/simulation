import React from 'react';
import { Check, Compass } from 'lucide-react';
import type { CityHotspot, CityLayerCategory } from '../data/economyData';
import type { YearSnapshot } from '../utils/simulation';

interface CityStageSvgProps {
  snapshot: YearSnapshot;
  layerFilter: CityLayerCategory;
  selectedHotspotId: string | null;
  discoveredIds: string[];
  onSelectHotspot: (hotspot: CityHotspot) => void;
  compact?: boolean;
}

export const CityStageSvg: React.FC<CityStageSvgProps> = ({
  snapshot,
  layerFilter,
  selectedHotspotId,
  discoveredIds,
  onSelectHotspot,
  compact = false,
}) => {
  const { visual, hotspots, year } = snapshot;

  const layerOpacity = (category: Exclude<CityLayerCategory, 'all'>) => {
    if (layerFilter === 'all' || layerFilter === category) return 1;
    return 0.32;
  };

  const skyGradientColors = {
    rural_clear: { top: '#BAE6FD', bottom: '#FEF3C7' },
    industrial_haze: { top: '#CBD5E1', bottom: '#FDE68A' },
    urban_bright: { top: '#7DD3FC', bottom: '#E0F2FE' },
    eco_clear: { top: '#60A5FA', bottom: '#ECFDF5' },
  }[visual.skyMode];

  const aptHeight = Math.max(0, visual.apartmentFloors * 4.2);

  return (
    <div
      data-testid="city-stage"
      data-year={year}
      className="relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-sky-50 select-none"
    >
      <svg
        viewBox="0 0 960 520"
        className="block w-full h-auto"
        role="img"
        aria-label={`${year}년 대한민국 도시 변화 시뮬레이션 화면`}
      >
        <defs>
          <linearGradient id={`sky-${year}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={skyGradientColors.top} />
            <stop offset="100%" stopColor={skyGradientColors.bottom} />
          </linearGradient>
          <linearGradient id="riverGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={visual.skyMode === 'industrial_haze' ? '#64748B' : '#38BDF8'} />
            <stop offset="100%" stopColor={visual.skyMode === 'industrial_haze' ? '#475569' : '#0284C7'} />
          </linearGradient>
          <linearGradient id="gold63" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <linearGradient id="lotteGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="60%" stopColor="#93C5FD" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect x="0" y="0" width="960" height="330" fill={`url(#sky-${year})`} />

        {/* Sun */}
        <circle
          cx="120"
          cy="78"
          r={visual.skyMode === 'industrial_haze' ? 26 : 32}
          fill={visual.skyMode === 'industrial_haze' ? '#FCD34D' : '#FDE047'}
          opacity={visual.skyMode === 'industrial_haze' ? 0.65 : 0.95}
        />

        {/* Soft Clouds */}
        <g fill="#FFFFFF" opacity={visual.skyMode === 'industrial_haze' ? 0.5 : 0.85}>
          <ellipse cx="260" cy="76" rx="44" ry="18" />
          <ellipse cx="290" cy="68" rx="34" ry="18" />
          <ellipse cx="560" cy="64" rx="48" ry="16" />
          <ellipse cx="595" cy="58" rx="32" ry="15" />
          <ellipse cx="810" cy="88" rx="38" ry="14" />
        </g>

        {/* Distant Mountains (Bukhansan & Namsan) */}
        <path
          d="M0 280 Q110 185 240 245 Q380 160 520 235 Q670 175 820 240 L960 215 L960 330 L0 330 Z"
          fill={visual.skyMode === 'eco_clear' ? '#4ADE80' : '#86EFAC'}
          opacity="0.55"
        />
        <path
          d="M0 295 Q160 220 310 265 Q460 190 610 265 Q780 210 960 265 L960 330 L0 330 Z"
          fill={visual.skyMode === 'eco_clear' ? '#22C55E' : '#4ADE80'}
          opacity="0.72"
        />

        {/* Wind Turbines on Distant Ridge (2016+) */}
        {visual.hasWindTurbines && (
          <g style={{ opacity: layerOpacity('industry') }} transform="translate(860, 175)">
            {[0, 42].map((dx, i) => (
              <g key={i} transform={`translate(${dx}, ${i * 8})`}>
                <line x1="0" y1="0" x2="0" y2="48" stroke="#F8FAFC" strokeWidth="3" />
                <circle cx="0" cy="0" r="3.5" fill="#0F172A" />
                <path d="M0 0 L-4 -20 L3 -18 Z" fill="#FFFFFF" />
                <path d="M0 0 L18 10 L14 15 Z" fill="#FFFFFF" />
                <path d="M0 0 L-16 12 L-19 7 Z" fill="#FFFFFF" />
              </g>
            ))}
          </g>
        )}

        {/* Namsan Seoul Tower (1975+) */}
        {visual.hasNamsanTower && (
          <g transform="translate(462, 118)">
            <rect x="-3" y="42" width="6" height="58" fill="#E2E8F0" stroke="#64748B" strokeWidth="1" />
            <polygon points="-14,42 14,42 10,30 -10,30" fill="#1E293B" />
            <rect x="-10" y="25" width="20" height="6" fill="#EF4444" />
            <line x1="0" y1="25" x2="0" y2="0" stroke="#94A3B8" strokeWidth="2.5" />
            <circle cx="0" cy="0" r="2.5" fill="#EF4444" />
          </g>
        )}

        {/* Han River */}
        <rect x="0" y="295" width="960" height="72" fill="url(#riverGrad)" />
        {/* Riverbank */}
        {visual.skyMode === 'rural_clear' ? (
          <path d="M0 295 Q240 288 480 295 Q720 302 960 295 L960 306 L0 306 Z" fill="#EAB308" opacity="0.6" />
        ) : (
          <rect x="0" y="292" width="960" height="8" fill={visual.hasCheonggyecheon ? '#22C55E' : '#94A3B8'} />
        )}

        {/* Han River Bridges */}
        <g style={{ opacity: layerOpacity('transport') }}>
          {/* Primary Hangang Bridge */}
          <g transform="translate(150, 290)">
            <rect x="0" y="22" width="170" height="8" fill="#475569" />
            <path d="M15 22 Q50 -2 85 22 Q120 -2 155 22" fill="none" stroke="#334155" strokeWidth="3.5" />
            <rect x="20" y="30" width="8" height="35" fill="#64748B" />
            <rect x="82" y="30" width="8" height="35" fill="#64748B" />
            <rect x="142" y="30" width="8" height="35" fill="#64748B" />
          </g>
          {visual.bridgeCount >= 2 && (
            <g transform="translate(420, 294)">
              <rect x="0" y="18" width="160" height="7" fill="#64748B" />
              <rect x="30" y="25" width="7" height="34" fill="#475569" />
              <rect x="120" y="25" width="7" height="34" fill="#475569" />
            </g>
          )}
          {visual.bridgeCount >= 3 && (
            <g transform="translate(650, 286)">
              <rect x="0" y="24" width="190" height="7" fill="#334155" />
              <polygon points="95,-6 91,24 99,24" fill="#EF4444" />
              <line x1="95" y1="-4" x2="25" y2="24" stroke="#F8FAFC" strokeWidth="1.5" />
              <line x1="95" y1="-4" x2="55" y2="24" stroke="#F8FAFC" strokeWidth="1.5" />
              <line x1="95" y1="-4" x2="135" y2="24" stroke="#F8FAFC" strokeWidth="1.5" />
              <line x1="95" y1="-4" x2="165" y2="24" stroke="#F8FAFC" strokeWidth="1.5" />
            </g>
          )}
        </g>

        {/* Ground / Urban Land */}
        <rect
          x="0"
          y="362"
          width="960"
          height="158"
          fill={visual.roadPaved ? '#E2E8F0' : '#D9F99D'}
        />

        {/* Han River Park / Green Belt (1986+ and stronger 2005+) */}
        {visual.hasOlympicStadium && (
          <rect
            x="0"
            y="355"
            width="960"
            height="18"
            fill={visual.hasCheonggyecheon ? '#4ADE80' : '#86EFAC'}
          />
        )}

        {/* Restored Cheonggyecheon Stream Park (2005+) */}
        {visual.hasCheonggyecheon && (
          <g style={{ opacity: layerOpacity('housing') }} transform="translate(260, 360)">
            <path d="M0 16 Q90 4 190 16 L190 32 Q90 20 0 32 Z" fill="#38BDF8" />
            <path d="M0 16 Q90 4 190 16" fill="none" stroke="#16A34A" strokeWidth="4" />
            <circle cx="30" cy="14" r="6" fill="#15803D" />
            <circle cx="95" cy="8" r="7" fill="#16A34A" />
            <circle cx="160" cy="14" r="6" fill="#15803D" />
          </g>
        )}

        {/* LEFT ZONE: HOUSING EVOLUTION */}
        <g style={{ opacity: layerOpacity('housing') }}>
          {/* 1960s-70s Thatch-Roof Houses (초가집) */}
          {Array.from({ length: visual.thatchRoofCount }).map((_, idx) => {
            const hx = 36 + idx * 66;
            const hy = 332 + (idx % 2) * 14;
            return (
              <g key={`thatch-${idx}`} transform={`translate(${hx}, ${hy})`}>
                <rect x="6" y="18" width="42" height="22" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
                <path d="M0 20 Q27 -4 54 20 Z" fill="#D97706" stroke="#92400E" strokeWidth="1.5" />
                <rect x="22" y="25" width="10" height="15" fill="#78350F" />
              </g>
            );
          })}

          {/* Low Tiled / Brick Houses */}
          {Array.from({ length: visual.lowHouseCount }).map((_, idx) => {
            const hx = 48 + idx * 58;
            const hy = 342;
            if (visual.thatchRoofCount > 2 && idx < 2) return null;
            return (
              <g key={`low-${idx}`} transform={`translate(${hx}, ${hy})`}>
                <rect x="4" y="12" width="40" height="24" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
                <polygon points="0,12 24,-2 48,12" fill={year >= 1975 ? '#2563EB' : '#475569'} />
                <rect x="12" y="18" width="8" height="8" fill="#93C5FD" />
                <rect x="28" y="18" width="8" height="18" fill="#64748B" />
              </g>
            );
          })}

          {/* Apartment Blocks (1968+ -> scaling up to 2020s) */}
          {Array.from({ length: visual.apartmentBlockCount }).map((_, idx) => {
            const bx = 36 + idx * 68;
            const width = 56;
            const height = aptHeight + (idx % 2 === 0 ? 12 : 0);
            const by = 352 - height;
            const rows = Math.max(2, Math.floor(height / 16));
            const blockColor =
              year < 1980 ? '#E2E8F0' : year < 1995 ? '#F8FAFC' : year < 2010 ? '#EFF6FF' : '#F1F5F9';

            return (
              <g key={`apt-${idx}`} transform={`translate(${bx}, ${by})`}>
                <rect
                  x="0"
                  y="0"
                  width={width}
                  height={height}
                  rx="3"
                  fill={blockColor}
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                />
                {/* Apartment Roof Accents */}
                {visual.hasSolarPanels && (
                  <g>
                    <rect x="6" y="-7" width="18" height="7" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="1" />
                    <rect x="28" y="-7" width="18" height="7" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="1" />
                  </g>
                )}
                {visual.hasGreenRoofs && (
                  <rect x="2" y="-3" width={width - 4} height="4" rx="2" fill="#16A34A" />
                )}
                {/* Windows Grid */}
                {Array.from({ length: rows }).map((__, r) => (
                  <g key={r}>
                    <rect x="8" y={8 + r * 14} width="10" height="8" rx="1" fill="#60A5FA" opacity="0.85" />
                    <rect x="23" y={8 + r * 14} width="10" height="8" rx="1" fill="#FDE047" opacity="0.7" />
                    <rect x="38" y={8 + r * 14} width="10" height="8" rx="1" fill="#60A5FA" opacity="0.85" />
                  </g>
                ))}
              </g>
            );
          })}

          {/* 88 Olympic Stadium (1986+) */}
          {visual.hasOlympicStadium && (
            <g transform="translate(335, 294)">
              <ellipse cx="52" cy="36" rx="50" ry="18" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.5" />
              <ellipse cx="52" cy="32" rx="44" ry="13" fill="#CBD5E1" stroke="#475569" strokeWidth="1.2" />
              <ellipse cx="52" cy="32" rx="28" ry="8" fill="#22C55E" />
              <path d="M8 32 Q52 52 96 32" fill="none" stroke="#94A3B8" strokeWidth="2" />
            </g>
          )}
        </g>

        {/* RIGHT ZONE: INDUSTRY & LANDMARKS */}
        <g style={{ opacity: layerOpacity('industry') }}>
          {/* 1960s-70s Textile / Light Industry Factory */}
          {year < 1995 && (
            <g transform="translate(595, 286)">
              <rect x="0" y="24" width="92" height="44" fill="#B45309" stroke="#78350F" strokeWidth="1.5" />
              <polygon points="0,24 23,6 23,24 46,6 46,24 69,6 69,24 92,6 92,24" fill="#92400E" />
              <rect x="14" y="38" width="14" height="12" fill="#FDE68A" />
              <rect x="38" y="38" width="14" height="12" fill="#FDE68A" />
              <rect x="64" y="38" width="14" height="12" fill="#FDE68A" />
              {/* Factory Chimney */}
              <rect x="76" y="-22" width="10" height="32" fill="#475569" />
              {visual.hasFactorySmoke && (
                <g fill="#CBD5E1" opacity="0.75">
                  <circle cx="84" cy="-30" r="8" />
                  <circle cx="96" cy="-40" r="10" />
                  <circle cx="110" cy="-48" r="12" />
                </g>
              )}
            </g>
          )}

          {/* 1970s-2000s Steel Mill / Shipyard Crane (중화학 공업) */}
          {visual.hasSteelMill && (
            <g transform="translate(725, 250)">
              <rect x="10" y="34" width="28" height="68" fill="#475569" stroke="#1E293B" strokeWidth="1.5" />
              <rect x="44" y="48" width="44" height="54" fill="#64748B" stroke="#1E293B" strokeWidth="1.5" />
              <rect x="18" y="8" width="12" height="28" fill="#334155" />
              <circle cx="24" cy="4" r="7" fill="#F97316" opacity="0.85" />
              {/* Crane */}
              <line x1="98" y1="102" x2="98" y2="20" stroke="#EA580C" strokeWidth="4" />
              <line x1="72" y1="26" x2="132" y2="16" stroke="#EA580C" strokeWidth="3.5" />
            </g>
          )}

          {/* 1985+ Golden 63 Building */}
          {visual.has63Building && (
            <g transform="translate(572, 146)">
              <polygon points="8,0 44,0 50,206 2,206" fill="url(#gold63)" stroke="#B45309" strokeWidth="1.5" />
              {Array.from({ length: 14 }).map((_, i) => (
                <line
                  key={i}
                  x1="7"
                  y1={14 + i * 14}
                  x2="45"
                  y2={14 + i * 14}
                  stroke="#FEF08A"
                  strokeWidth="1"
                  opacity="0.7"
                />
              ))}
              <line x1="26" y1="0" x2="26" y2="-16" stroke="#D97706" strokeWidth="2" />
            </g>
          )}

          {/* 1992+ Glass IT & Venture Skyscrapers */}
          {visual.hasGlassSkyscrapers && (
            <g transform="translate(636, 168)">
              <rect x="0" y="22" width="54" height="164" rx="3" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="64" y="0" width="60" height="186" rx="3" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="1.5" />
              {Array.from({ length: 9 }).map((_, i) => (
                <g key={i}>
                  <line x1="6" y1={38 + i * 16} x2="48" y2={38 + i * 16} stroke="#E0F2FE" strokeWidth="2" />
                  <line x1="70" y1={18 + i * 18} x2="118" y2={18 + i * 18} stroke="#DBEAFE" strokeWidth="2" />
                </g>
              ))}
              {visual.hasGreenRoofs && (
                <g>
                  <rect x="4" y="16" width="46" height="6" rx="2" fill="#16A34A" />
                  <rect x="68" y="-6" width="52" height="6" rx="2" fill="#16A34A" />
                  {/* Vertical wall garden */}
                  <rect x="70" y="26" width="8" height="120" rx="3" fill="#22C55E" opacity="0.85" />
                  <rect x="108" y="42" width="8" height="104" rx="3" fill="#22C55E" opacity="0.85" />
                </g>
              )}
            </g>
          )}

          {/* 2017+ Lotte World Tower (123F Landmark) */}
          {visual.hasLotteTower && (
            <g transform="translate(780, 62)">
              <polygon points="28,0 10,290 48,290" fill="url(#lotteGrad)" stroke="#1D4ED8" strokeWidth="1.5" />
              <line x1="28" y1="0" x2="28" y2="290" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
              {Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={i}
                  x1={25 - i * 1.1}
                  y1={36 + i * 21}
                  x2={31 + i * 1.3}
                  y2={36 + i * 21}
                  stroke="#E0F2FE"
                  strokeWidth="1"
                />
              ))}
            </g>
          )}

          {/* 2020s Eco Trees around Towers */}
          {visual.hasGreenRoofs && (
            <g transform="translate(550, 326)">
              {[0, 30, 290, 325, 355].map((tx, i) => (
                <g key={i} transform={`translate(${tx}, 0)`}>
                  <rect x="6" y="16" width="4" height="14" fill="#78350F" />
                  <circle cx="8" cy="12" r="11" fill="#16A34A" />
                </g>
              ))}
            </g>
          )}
        </g>

        {/* FOREGROUND ZONE: ROADS, RAILWAYS & ANIMATED VEHICLES */}
        <g style={{ opacity: layerOpacity('transport') }}>
          {/* KTX Elevated Track (2004+) */}
          {visual.hasKtx && (
            <g transform="translate(0, 368)">
              <rect x="0" y="0" width="960" height="8" fill="#64748B" />
              <rect x="0" y="8" width="960" height="4" fill="#334155" />
              {[90, 240, 390, 540, 690, 840].map((px) => (
                <rect key={px} x={px} y="12" width="12" height="28" fill="#94A3B8" />
              ))}
              {/* Animated KTX Bullet Train */}
              <g transform="translate(0, -14)">
                <g className="animate-ktx">
                  <path d="M0 14 L18 3 L190 3 L208 14 Z" fill="#F8FAFC" stroke="#1D4ED8" strokeWidth="1.5" />
                  <rect x="16" y="7" width="174" height="4" fill="#1D4ED8" />
                  <path d="M188 6 L204 12 L188 12 Z" fill="#0F172A" />
                </g>
              </g>
            </g>
          )}

          {/* Main Highway / Avenue */}
          <rect
            x="0"
            y="412"
            width="960"
            height={visual.roadPaved ? 74 : 56}
            fill={visual.roadPaved ? '#334155' : '#D6B88D'}
          />
          {visual.roadPaved && (
            <g>
              <line x1="0" y1="414" x2="960" y2="414" stroke="#F8FAFC" strokeWidth="2" />
              <line
                x1="0"
                y1="449"
                x2="960"
                y2="449"
                stroke="#FACC15"
                strokeWidth="3"
                strokeDasharray="22 16"
              />
              <line x1="0" y1="484" x2="960" y2="484" stroke="#F8FAFC" strokeWidth="2" />
            </g>
          )}

          {/* Subway Entrance / Metro Sign (1974+) placed cleanly on foreground sidewalk */}
          {visual.hasSubway && (
            <g transform="translate(866, 378)">
              <rect x="0" y="6" width="60" height="28" rx="5" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
              <rect x="7" y="12" width="46" height="14" rx="2.5" fill="#2563EB" />
              <text x="30" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">
                지하철
              </text>
            </g>
          )}

          {/* Animated Vehicles by Era */}
          {year < 1972 && (
            <g transform="translate(0, 421)">
              <g className="animate-drive-slow">
                {/* Vintage Bus */}
                <rect x="0" y="0" width="66" height="25" rx="4" fill="#0284C7" stroke="#0F172A" strokeWidth="1.2" />
                <rect x="4" y="4" width="58" height="10" fill="#E0F2FE" />
                <circle cx="14" cy="26" r="5" fill="#0F172A" />
                <circle cx="52" cy="26" r="5" fill="#0F172A" />
              </g>
            </g>
          )}

          {year >= 1972 && year < 2015 && (
            <g transform="translate(0, 420)">
              <g className="animate-drive-med">
                {/* Classic Korean Compact Sedan (Pony / Sedan) */}
                <path d="M4 18 L12 6 L38 6 L48 16 L54 18 L54 25 L4 25 Z" fill="#2563EB" stroke="#1E3A8A" strokeWidth="1.2" />
                <rect x="15" y="9" width="20" height="7" fill="#DBEAFE" />
                <circle cx="15" cy="26" r="5" fill="#0F172A" />
                <circle cx="43" cy="26" r="5" fill="#0F172A" />
              </g>
            </g>
          )}

          {year >= 1982 && (
            <g transform="translate(0, 456)">
              <g className="animate-drive-reverse">
                {/* Reverse lane car / taxi */}
                <path d="M4 16 L12 5 L38 5 L46 15 L52 16 L52 23 L4 23 Z" fill={year >= 2015 ? '#10B981' : '#F97316'} />
                <rect x="14" y="8" width="20" height="6" fill="#FEF3C7" />
                <circle cx="14" cy="24" r="4.5" fill="#0F172A" />
                <circle cx="42" cy="24" r="4.5" fill="#0F172A" />
              </g>
            </g>
          )}

          {visual.hasAutonomousShuttle && (
            <g transform="translate(0, 417)">
              <g className="animate-drive-med">
                {/* Autonomous Electric Shuttle */}
                <rect x="0" y="0" width="76" height="28" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
                <rect x="10" y="6" width="56" height="11" rx="3" fill="#0F172A" />
                <circle cx="16" cy="29" r="5.5" fill="#0F172A" />
                <circle cx="60" cy="29" r="5.5" fill="#0F172A" />
                <text x="38" y="14" textAnchor="middle" fill="#34D399" fontSize="7" fontWeight="700">
                  자율주행 EV
                </text>
              </g>
            </g>
          )}

          {/* Bike Path & EV Charger (2014+) */}
          {visual.hasSolarPanels && (
            <g transform="translate(0, 488)">
              <rect x="0" y="0" width="960" height="18" fill="#FCA5A5" opacity="0.65" />
              <rect x="160" y="-14" width="14" height="16" rx="2" fill="#059669" />
              <circle cx="167" cy="-8" r="3" fill="#ECFDF5" />
            </g>
          )}

          {/* UAM Air Taxi Drone (2021+) */}
          {visual.hasUamDrone && (
            <g transform="translate(360, 86)">
              <g className="animate-float-slow">
                <line x1="-22" y1="6" x2="22" y2="6" stroke="#334155" strokeWidth="2.5" />
                <ellipse cx="-22" cy="4" rx="12" ry="3" fill="#94A3B8" />
                <ellipse cx="22" cy="4" rx="12" ry="3" fill="#94A3B8" />
                <rect x="-14" y="6" width="28" height="12" rx="6" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
                <rect x="-8" y="9" width="16" height="5" rx="2" fill="#38BDF8" />
              </g>
            </g>
          )}
        </g>
      </svg>

      {/* Interactive Tappable Hotspot Pins */}
      {!compact && (
        <div className="absolute inset-0 pointer-events-none">
          {hotspots.map((hs) => {
            const isSelected = selectedHotspotId === hs.id;
            const isDiscovered = discoveredIds.includes(hs.id);
            const isHighlighted = layerFilter === 'all' || layerFilter === hs.category;

            return (
              <button
                key={hs.id}
                type="button"
                onClick={() => onSelectHotspot(hs)}
                style={{
                  left: `${hs.x}%`,
                  top: `${hs.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                aria-label={`${hs.label} 자세히 보기`}
                aria-pressed={isSelected}
                className={`pointer-events-auto absolute min-h-[40px] px-3 py-1.5 rounded-full text-xs md:text-sm font-semibold shadow-md transition-all duration-150 flex items-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isSelected
                    ? 'bg-blue-700 text-white ring-4 ring-blue-200 scale-105 z-20'
                    : isDiscovered
                      ? 'bg-white/95 text-slate-800 border border-emerald-500 hover:bg-emerald-50 z-10'
                      : 'bg-white/95 text-slate-900 border border-slate-300 hover:border-blue-500 hover:bg-blue-50 z-10'
                } ${isHighlighted ? 'opacity-100' : 'opacity-40'}`}
              >
                {isDiscovered ? (
                  <Check className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-white' : 'text-emerald-600'}`} />
                ) : (
                  <Compass className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-white' : 'text-blue-600'}`} />
                )}
                <span>{hs.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
