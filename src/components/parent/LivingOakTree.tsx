import React from 'react';
import { DomainId } from '../../types';
import { DOMAINS } from '../../data/domains';

interface Props {
  childName: string;
  domainCounts: Record<DomainId, number>;
}

const DOMAIN_GIFTS: Record<DomainId, { element: string; symbol: string }> = {
  life: { element: 'Deep Golden Roots', symbol: '🌱' },
  executive: { element: 'Strong Trunk Rings', symbol: '🪵' },
  science: { element: 'Lush Oak Canopy', symbol: '🍃' },
  language: { element: 'Woodland Songbirds', symbol: '🐦' },
  math: { element: 'Golden Acorns', symbol: '🌰' },
  sel: { element: 'Warm Tree Blossoms', symbol: '🌸' },
  creative: { element: 'Glowing Lanterns', symbol: '🏮' },
  motor: { element: 'Meadow Butterflies', symbol: '🦋' },
};

export const LivingOakTree: React.FC<Props> = ({ childName, domainCounts }) => {
  const activeDomains = DOMAINS.filter((d) => (domainCounts[d.id] || 0) > 0).length;
  const totalExplored = Object.values(domainCounts).reduce((a, b) => a + b, 0);

  const stageLabel =
    activeDomains === 0
      ? 'Tiny Acorn Pip'
      : activeDomains <= 2
        ? 'Tender Green Sprout'
        : activeDomains <= 5
          ? 'Growing Sunlit Sapling'
          : 'Blossoming Mighty Oak';

  const has = (d: DomainId) => (domainCounts[d] || 0) > 0;

  return (
    <div className="story-card overflow-hidden rounded-[30px] bg-gradient-to-b from-[#EDF6FA] via-[#FDF9F0] to-[#EBF5EE] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="rounded-full bg-white px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-[#2F6F4E]">
            Intrinsic Growth Mirror (Zero XP / Zero Streaks)
          </span>
          <h3 className="mt-1 font-display text-2xl font-bold text-[#1F3528]">
            {childName}’s Living Oak — <span className="text-[#2F6F4E]">{stageLabel}</span>
          </h3>
        </div>
        <span className="rounded-2xl bg-[#2F6F4E]/10 px-3 py-1.5 text-xs font-extrabold text-[#2F6F4E]">
          {activeDomains}/8 Domains Blooming • {totalExplored} Moments
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 items-center gap-4 lg:grid-cols-12">
        {/* Hand-crafted Dynamic Botanical SVG Oak */}
        <div className="flex justify-center lg:col-span-5">
          <svg viewBox="0 0 320 220" className="h-52 w-full max-w-[320px]">
            {/* Warm sunlit hill */}
            <ellipse cx="160" cy="205" rx="150" ry="32" fill="#CBE3BE" />
            <circle cx="272" cy="40" r="24" fill="#FBE5A2" opacity="0.85" />

            {/* Deep Roots (Life Skills) */}
            <g opacity={has('life') ? 1 : 0.3}>
              <path d="M150 184 Q122 195 96 202" stroke="#8A5E35" strokeWidth={has('life') ? 6 : 3} fill="none" strokeLinecap="round" />
              <path d="M170 184 Q198 195 224 202" stroke="#8A5E35" strokeWidth={has('life') ? 6 : 3} fill="none" strokeLinecap="round" />
              <path d="M160 186 Q158 198 148 208" stroke="#A67648" strokeWidth={has('life') ? 5 : 2} fill="none" strokeLinecap="round" />
            </g>

            {/* Trunk (scales smoothly with activeDomains & Executive Function!) */}
            <path
              d={
                activeDomains === 0
                  ? 'M156 188 L156 170 Q160 164 164 170 L164 188 Z'
                  : activeDomains <= 2
                    ? 'M152 188 Q155 152 156 130 L164 130 Q165 152 168 188 Z'
                    : 'M144 188 Q150 144 148 108 L172 108 Q170 144 176 188 Z'
              }
              fill="#8C5D34"
            />
            {has('executive') && (
              <path d="M155 166 Q160 162 165 166 M153 144 Q160 140 167 144" stroke="#B68659" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            )}

            {/* Canopy Clouds (grows with Science & overall balance) */}
            {activeDomains === 0 ? (
              <g>
                <ellipse cx="160" cy="176" rx="14" ry="12" fill="#B67C46" />
                <path d="M160 166 Q168 150 176 156 Q168 166 160 166 Z" fill="#6AA86D" />
              </g>
            ) : (
              <g>
                <circle cx="160" cy="86" r={activeDomains <= 2 ? 32 : 52} fill={has('science') ? '#498A5F' : '#74A97E'} />
                <circle cx="118" cy="100" r={activeDomains <= 2 ? 22 : 38} fill={has('science') ? '#5B9D6D' : '#85B68C'} />
                <circle cx="202" cy="100" r={activeDomains <= 2 ? 22 : 38} fill={has('science') ? '#3D7D54' : '#6DA378'} />
                {activeDomains >= 4 && <circle cx="160" cy="54" r="34" fill="#63A774" />}
              </g>
            )}

            {/* Language: Songbirds */}
            {has('language') && (
              <g className="animate-gentle-float">
                <text x="98" y="84" fontSize="20">🐦</text>
                <text x="208" y="78" fontSize="18">🐤</text>
              </g>
            )}

            {/* Math: Golden Acorns */}
            {has('math') && (
              <g>
                <text x="128" y="114" fontSize="16">🌰</text>
                <text x="182" y="118" fontSize="16">🌰</text>
              </g>
            )}

            {/* SEL: Warm Tree Blossoms */}
            {has('sel') && (
              <g>
                <text x="148" y="72" fontSize="16">🌸</text>
                <text x="186" y="88" fontSize="15">🌼</text>
                <text x="114" y="102" fontSize="15">🌸</text>
              </g>
            )}

            {/* Creative: Glowing Meadow Lanterns */}
            {has('creative') && (
              <g>
                <line x1="120" y1="124" x2="120" y2="140" stroke="#8C5D34" strokeWidth="2" />
                <circle cx="120" cy="144" r="7" fill="#F6C851" stroke="#D96B43" strokeWidth="1.5" />
                <line x1="202" y1="124" x2="202" y2="140" stroke="#8C5D34" strokeWidth="2" />
                <circle cx="202" cy="144" r="7" fill="#F6C851" stroke="#D96B43" strokeWidth="1.5" />
              </g>
            )}

            {/* Motor: Butterflies */}
            {has('motor') && (
              <g className="animate-gentle-float">
                <text x="64" y="66" fontSize="20">🦋</text>
                <text x="234" y="128" fontSize="19">🦋</text>
              </g>
            )}
          </svg>
        </div>

        {/* 8-Domain Botanical Legend */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-span-7">
          {DOMAINS.map((d) => {
            const unlocked = has(d.id);
            const gift = DOMAIN_GIFTS[d.id];
            return (
              <div
                key={d.id}
                style={{
                  backgroundColor: unlocked ? d.bgSoft : '#FFFDF8',
                  borderColor: unlocked ? d.color : '#E8DFCA',
                }}
                className="rounded-2xl border p-2.5 text-xs transition"
              >
                <div className="flex items-center justify-between">
                  <span className="text-base">{gift.symbol}</span>
                  <span className={`font-extrabold ${unlocked ? 'text-[#2F6F4E]' : 'text-[#8FA096]'}`}>
                    {unlocked ? 'Blooming' : 'Waiting'}
                  </span>
                </div>
                <p className="mt-1 font-display text-sm font-bold text-[#1F3528]">{d.shortName}</p>
                <p className="text-[11px] font-semibold text-[#5C7365]">{gift.element}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
