import React, { useState } from 'react';
import { RotateCw, Sparkles } from 'lucide-react';
import { playCelebration, playGentleNudge, playTapPop, speak } from '../../utils/sound';

interface Props {
  variant: string;
  onComplete: () => void;
}

export const ShapeBuilderGame: React.FC<Props> = ({ variant, onComplete }) => {
  // === AGE 2: WOODEN SHAPE NESTING ===
  const A2_SHAPES = [
    { id: 'circle', name: 'Circle', color: '#D96B43' },
    { id: 'square', name: 'Square', color: '#3B82A6' },
    { id: 'triangle', name: 'Triangle', color: '#2F6F4E' },
  ];
  const [a2TargetIdx, setA2TargetIdx] = useState(0);
  const [a2Msg, setA2Msg] = useState('Tap the matching wooden Circle block!');

  // === AGE 4: TANGRAM CRITTER BUILDER ===
  const [tangramPlaced, setTangramPlaced] = useState<Record<string, boolean>>({});
  const [tangramMsg, setTangramMsg] = useState('Tap each geometric shape piece to assemble our cozy House!');

  // === AGES 6-7: 90° MENTAL ROTATION ===
  const [rotationDeg, setRotationDeg] = useState(0);
  const TARGET_DEG = 90;

  // === AGES 10-12: ECO-PARK COORDINATE BLUEPRINT ===
  type TileType = 'empty' | 'tree' | 'path' | 'garden' | 'pond';
  const TILE_META: Record<TileType, { emoji: string; bg: string; label: string }> = {
    empty: { emoji: '', bg: '#FDF9F0', label: 'Grass' },
    tree: { emoji: '🌳', bg: '#D8ECD9', label: 'Oak Tree' },
    path: { emoji: '🪨', bg: '#EFE7D6', label: 'Walk Path' },
    garden: { emoji: '🥕', bg: '#FBEBD4', label: 'Food Garden' },
    pond: { emoji: '💧', bg: '#D7EDF7', label: 'Rain Pond' },
  };
  const [brush, setBrush] = useState<TileType>('tree');
  const [parkGrid, setParkGrid] = useState<TileType[]>(Array(25).fill('empty'));

  // --- VARIANT: AGE 2 WOODEN SHAPE MATCH ---
  if (variant === 'age2-match') {
    const target = A2_SHAPES[a2TargetIdx % A2_SHAPES.length];
    const renderSvg = (id: string, fill: string, size = 90) => (
      <svg width={size} height={size} viewBox="0 0 100 100">
        {id === 'circle' && <circle cx="50" cy="50" r="42" fill={fill} />}
        {id === 'square' && <rect x="12" y="12" width="76" height="76" rx="12" fill={fill} />}
        {id === 'triangle' && <polygon points="50,10 90,86 10,86" fill={fill} />}
      </svg>
    );

    return (
      <div className="space-y-5 text-center">
        <div className="flex flex-col items-center rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5">
          <p className="font-display text-2xl font-bold text-[#1F3528]">{a2Msg}</p>
          <div className="mt-4 flex h-32 w-32 items-center justify-center rounded-3xl border-4 border-dashed border-[#CBBFA4] bg-[#F5EFE1]">
            {renderSvg(target.id, '#DDD2BA', 84)}
          </div>
          <span className="mt-2 font-display text-xl font-bold text-[#526B5C]">Empty {target.name} Spot</span>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {A2_SHAPES.map((s) => (
            <button
              key={s.id}
              type="button"
              onPointerDown={() => {
                if (s.id === target.id) {
                  playCelebration();
                  setA2Msg(`Yay! The ${s.name} clicks right in!`);
                  speak(`Yay! You matched the ${s.name}!`);
                  onComplete();
                  setTimeout(() => {
                    const next = (a2TargetIdx + 1) % A2_SHAPES.length;
                    setA2TargetIdx(next);
                    setA2Msg(`Now tap the matching wooden ${A2_SHAPES[next].name}!`);
                  }, 1300);
                } else {
                  playGentleNudge();
                  setA2Msg(`That’s a ${s.name}! Look for the ${target.name}!`);
                  speak(`That is a ${s.name}! Find the ${target.name}!`);
                }
              }}
              className="story-card story-card-interactive flex flex-col items-center rounded-[28px] p-5"
            >
              {renderSvg(s.id, s.color, 76)}
              <span className="mt-2 font-display text-xl font-bold text-[#1F3528]">{s.name}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // --- VARIANT: AGE 4 TANGRAM BUILDER ---
  if (variant === 'age4-tangram') {
    const PIECES = [
      { id: 'roof', label: '🔺 Big Triangle (Roof)', color: '#D96B43' },
      { id: 'wall', label: '🟦 Big Square (Walls)', color: '#E9A825' },
      { id: 'door', label: '🚪 Rectangle (Door)', color: '#2F6F4E' },
      { id: 'window', label: '⚪ Circle (Round Window)', color: '#3B82A6' },
    ];
    const doneCount = Object.keys(tangramPlaced).length;

    return (
      <div className="space-y-5">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4 text-center">
          <p className="font-display text-xl font-bold text-[#1F3528]">{tangramMsg}</p>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
          <div className="flex justify-center rounded-3xl border-2 border-[#E4D9C0] bg-[#EAF6FC] p-6">
            <svg viewBox="0 0 220 220" className="h-56 w-56">
              {/* Roof Triangle */}
              <polygon
                points="110,20 200,100 20,100"
                fill={tangramPlaced.roof ? '#D96B43' : '#DCE6EA'}
                stroke="#8A9BA3"
                strokeDasharray={tangramPlaced.roof ? undefined : '6 4'}
                strokeWidth="3"
              />
              {/* Wall Square */}
              <rect
                x="40"
                y="100"
                width="140"
                height="105"
                fill={tangramPlaced.wall ? '#E9A825' : '#DCE6EA'}
                stroke="#8A9BA3"
                strokeDasharray={tangramPlaced.wall ? undefined : '6 4'}
                strokeWidth="3"
              />
              {/* Door */}
              <rect
                x="62"
                y="142"
                width="38"
                height="63"
                rx="4"
                fill={tangramPlaced.door ? '#2F6F4E' : '#CFDCE0'}
                stroke="#7B8E96"
                strokeWidth="2.5"
              />
              {/* Round Window */}
              <circle
                cx="142"
                cy="145"
                r="20"
                fill={tangramPlaced.window ? '#3B82A6' : '#CFDCE0'}
                stroke="#7B8E96"
                strokeWidth="2.5"
              />
            </svg>
          </div>

          <div className="space-y-3">
            {PIECES.map((p) => {
              const placed = tangramPlaced[p.id];
              return (
                <button
                  key={p.id}
                  type="button"
                  disabled={placed}
                  onPointerDown={() => {
                    playTapPop();
                    const next = { ...tangramPlaced, [p.id]: true };
                    setTangramPlaced(next);
                    if (Object.keys(next).length === PIECES.length) {
                      playCelebration();
                      setTangramMsg('🏡 Woohoo! You combined 4 geometric shapes into a complete cottage!');
                      onComplete();
                    }
                  }}
                  className={`tactile-btn flex w-full items-center justify-between rounded-2xl border-2 px-5 py-4 font-display text-lg font-bold ${
                    placed ? 'border-[#B9DCC4] bg-[#EBF5EE] text-[#2F6F4E]' : 'border-[#E4D9C0] bg-[#FFFDF8]'
                  }`}
                >
                  <span>{p.label}</span>
                  <span>{placed ? '✓ Snapped!' : 'Tap to Fit →'}</span>
                </button>
              );
            })}
            {doneCount === PIECES.length && (
              <p className="text-center text-sm font-bold text-[#2F6F4E]">
                ✨ Spatial Shape Composition Complete!
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- VARIANT: AGES 6-7 90° MENTAL ROTATION ---
  if (variant === 'age67-rotate') {
    const matched = rotationDeg % 360 === TARGET_DEG;
    return (
      <div className="space-y-5 text-center">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
          <h4 className="font-display text-xl font-bold text-[#1F3528]">
            🧩 Rotate the L-Tile by 90° Steps Until It Matches the Target Silhouette!
          </h4>
          <p className="text-sm text-[#4D6656]">
            Current rotation: <strong>{rotationDeg % 360}°</strong> (Uttal mental rotation training transfers directly to STEM &amp; geometry!)
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex flex-col items-center rounded-3xl border-2 border-[#E4D9C0] bg-[#FDF9F0] p-6">
            <span className="mb-3 text-xs font-extrabold uppercase text-[#526B5C]">Target Silhouette</span>
            <svg viewBox="0 0 120 120" className="h-40 w-40">
              <g transform={`rotate(${TARGET_DEG} 60 60)`}>
                <path d="M35 20 H60 V75 H95 V100 H35 Z" fill="#C7D9CC" stroke="#2F6F4E" strokeWidth="3" strokeDasharray="6 4" />
                <circle cx="47" cy="34" r="6" fill="#2F6F4E" />
              </g>
            </svg>
          </div>

          <div className="flex flex-col items-center rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-6">
            <span className="mb-3 text-xs font-extrabold uppercase text-[#D96B43]">Your Wooden Piece</span>
            <svg viewBox="0 0 120 120" className="h-40 w-40">
              <g transform={`rotate(${rotationDeg} 60 60)`} className="transition-transform duration-300">
                <path d="M35 20 H60 V75 H95 V100 H35 Z" fill="#D96B43" stroke="#1F3528" strokeWidth="3" />
                <circle cx="47" cy="34" r="6" fill="#FDF9F0" />
              </g>
            </svg>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onPointerDown={() => {
              playTapPop();
              const next = (rotationDeg + 90) % 360;
              setRotationDeg(next);
              if (next === TARGET_DEG) {
                playCelebration();
                onComplete();
              }
            }}
            className="tactile-btn inline-flex items-center gap-2 rounded-2xl bg-[#3B82A6] px-6 py-3.5 font-display text-lg font-bold text-white"
          >
            <RotateCw className="h-5 w-5" /> Rotate +90° Clockwise
          </button>
          {matched && (
            <span className="inline-flex items-center gap-1.5 rounded-2xl bg-[#EBF5EE] px-5 py-3 font-display text-lg font-bold text-[#2F6F4E]">
              <Sparkles className="h-5 w-5" /> Exact 90° Spatial Match!
            </span>
          )}
        </div>
      </div>
    );
  }

  // --- VARIANT: AGES 10-12 ECO-PARK BLUEPRINT ---
  const counts = {
    tree: parkGrid.filter((t) => t === 'tree').length,
    path: parkGrid.filter((t) => t === 'path').length,
    garden: parkGrid.filter((t) => t === 'garden').length,
    pond: parkGrid.filter((t) => t === 'pond').length,
  };
  const parkComplete = counts.tree >= 5 && counts.path >= 4 && counts.garden >= 3 && counts.pond >= 2;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
        <div>
          <h4 className="font-display text-xl font-bold text-[#1F3528]">
            📐 Eco-Park Blueprint (Each Square = 10m × 10m = 100 m²)
          </h4>
          <p className="text-sm text-[#4D6656]">
            Design Challenge: Include ≥5 Oak Trees, ≥4 Walk Paths, ≥3 Food Gardens, and ≥2 Rain Ponds!
          </p>
        </div>
        {parkComplete && (
          <span className="inline-flex items-center gap-1.5 rounded-2xl bg-[#EBF5EE] px-4 py-2 text-sm font-bold text-[#2F6F4E]">
            <Sparkles className="h-4 w-4" /> Eco-Park Approved! (2,500 m²)
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {(['tree', 'path', 'garden', 'pond', 'empty'] as TileType[]).map((t) => (
          <button
            key={t}
            type="button"
            onPointerDown={() => setBrush(t)}
            className={`tactile-btn rounded-2xl border-2 px-4 py-2 text-sm font-bold ${
              brush === t ? 'border-[#1F3528] bg-[#E9A825]/35' : 'border-[#E4D9C0] bg-[#FFFDF8]'
            }`}
          >
            {TILE_META[t].emoji || '⬜'} {TILE_META[t].label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-3">
        <div className="mx-auto grid grid-cols-5 gap-2 rounded-3xl border-2 border-[#B9DCC4] bg-[#EBF5EE] p-4 md:col-span-2">
          {parkGrid.map((cell, i) => (
            <button
              key={i}
              type="button"
              onPointerDown={() => {
                playTapPop();
                setParkGrid((prev) => {
                  const next = [...prev];
                  next[i] = brush;
                  const cTree = next.filter((x) => x === 'tree').length;
                  const cPath = next.filter((x) => x === 'path').length;
                  const cGard = next.filter((x) => x === 'garden').length;
                  const cPond = next.filter((x) => x === 'pond').length;
                  if (cTree >= 5 && cPath >= 4 && cGard >= 3 && cPond >= 2) {
                    playCelebration();
                    onComplete();
                  }
                  return next;
                });
              }}
              style={{ backgroundColor: TILE_META[cell].bg }}
              className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-[#CBD9C8] text-2xl transition hover:scale-105"
            >
              {TILE_META[cell].emoji}
            </button>
          ))}
        </div>

        <div className="space-y-2 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4 text-sm font-bold">
          <h5 className="font-display text-lg text-[#1F3528]">Area Budget (2,500 m²)</h5>
          <p className={counts.tree >= 5 ? 'text-[#2F6F4E]' : 'text-[#526B5C]'}>
            🌳 Shade Canopy: {counts.tree}/5 ({counts.tree * 100} m²)
          </p>
          <p className={counts.path >= 4 ? 'text-[#2F6F4E]' : 'text-[#526B5C]'}>
            🪨 Walk Paths: {counts.path}/4 ({counts.path * 100} m²)
          </p>
          <p className={counts.garden >= 3 ? 'text-[#2F6F4E]' : 'text-[#526B5C]'}>
            🥕 Gardens: {counts.garden}/3 ({counts.garden * 100} m²)
          </p>
          <p className={counts.pond >= 2 ? 'text-[#2F6F4E]' : 'text-[#526B5C]'}>
            💧 Rain Ponds: {counts.pond}/2 ({counts.pond * 100} m²)
          </p>
        </div>
      </div>
    </div>
  );
};
