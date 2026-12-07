import React, { useState, useRef, useEffect } from 'react';
import { RotateCw, Sparkles, RotateCcw } from 'lucide-react';
import {
  getBilingualLang,
  PENTATONIC_NOTES,
  playCelebration,
  playGentleNudge,
  playTapPop,
  playTone,
  speakBilingual,
  translateWord,
} from '../../utils/sound';

interface Props {
  variant: string;
  onComplete: () => void;
}

const TRACE_SHAPES = [
  { id: 'circle', name: 'Big Sun Circle', hint: 'Trace around the sunny circle with your finger!' },
  { id: 'wave', name: 'Pond Water Wave', hint: 'Glide smoothly left-to-right like ocean waves!' },
  { id: 'mountain', name: 'Oak Mountain Zigzag', hint: 'Climb up and slide down the mountain peaks!' },
  { id: 'letterP', name: 'Letter P for Pip!', hint: 'Go straight down, then curve around the top!' },
];

export const ShapeBuilderGame: React.FC<Props> = ({ variant, onComplete }) => {
  const lang = getBilingualLang();

  // === AGE 2: WOODEN SHAPE NESTING ===
  const A2_SHAPES = [
    { id: 'circle', name: 'Circle', color: '#D96B43' },
    { id: 'square', name: 'Square', color: '#3B82A6' },
    { id: 'triangle', name: 'Triangle', color: '#2F6F4E' },
  ];
  const [a2TargetIdx, setA2TargetIdx] = useState(0);
  const [a2Msg, setA2Msg] = useState('Tap the matching wooden Circle block!');

  // === AGES 2.5 - 4: FINGER-TRACE CANVAS ===
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [traceIdx, setTraceIdx] = useState(0);
  const [isDrawing, setIsDrawing] = useState(false);
  const [strokePoints, setStrokePoints] = useState(0);
  const [traceDone, setTraceDone] = useState(false);

  // === AGE 4: TANGRAM CRITTER BUILDER ===
  const [tangramScene, setTangramScene] = useState<'house' | 'boat'>('house');
  const [tangramPlaced, setTangramPlaced] = useState<Record<string, boolean>>({});
  const [tangramMsg, setTangramMsg] = useState('Tap each geometric shape piece to assemble our cozy House!');

  // === AGES 6-7: 90° MENTAL ROTATION ===
  const ROT_TARGETS = [90, 180, 270];
  const [rotRound, setRotRound] = useState(0);
  const [rotationDeg, setRotationDeg] = useState(0);

  // === AGES 10-14: ECO-PARK COORDINATE BLUEPRINT ===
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

  // Draw dashed guide path for Finger-Trace Studio
  const drawGuide = (shapeId: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Warm paper guide backdrop
    ctx.fillStyle = '#FFFDF8';
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.strokeStyle = '#D7CCB4';
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash([16, 18]);

    ctx.beginPath();
    if (shapeId === 'circle') {
      ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.34, 0, Math.PI * 2);
    } else if (shapeId === 'wave') {
      ctx.moveTo(60, h / 2);
      ctx.bezierCurveTo(w * 0.28, h * 0.14, w * 0.42, h * 0.86, w * 0.56, h / 2);
      ctx.bezierCurveTo(w * 0.72, h * 0.14, w * 0.82, h * 0.86, w - 60, h / 2);
    } else if (shapeId === 'mountain') {
      ctx.moveTo(60, h * 0.76);
      ctx.lineTo(w * 0.32, h * 0.24);
      ctx.lineTo(w * 0.54, h * 0.72);
      ctx.lineTo(w * 0.74, h * 0.24);
      ctx.lineTo(w - 60, h * 0.76);
    } else {
      // Letter P
      ctx.moveTo(w * 0.38, h * 0.82);
      ctx.lineTo(w * 0.38, h * 0.2);
      ctx.arc(w * 0.44, h * 0.38, h * 0.18, -Math.PI / 2, Math.PI / 2);
      ctx.lineTo(w * 0.38, h * 0.56);
    }
    ctx.stroke();
    ctx.restore();

    // Start indicator dot
    ctx.fillStyle = '#2F6F4E';
    ctx.beginPath();
    if (shapeId === 'circle') ctx.arc(w / 2 + Math.min(w, h) * 0.34, h / 2, 14, 0, Math.PI * 2);
    else if (shapeId === 'wave') ctx.arc(60, h / 2, 14, 0, Math.PI * 2);
    else if (shapeId === 'mountain') ctx.arc(60, h * 0.76, 14, 0, Math.PI * 2);
    else ctx.arc(w * 0.38, h * 0.2, 14, 0, Math.PI * 2);
    ctx.fill();
  };

  useEffect(() => {
    if (variant === 'trace-paths') {
      drawGuide(TRACE_SHAPES[traceIdx % TRACE_SHAPES.length].id);
      setStrokePoints(0);
      setTraceDone(false);
    }
  }, [variant, traceIdx]);

  // --- VARIANT: FINGER-TRACE STUDIO (Ages 2.5 - 4) ---
  if (variant === 'trace-paths') {
    const cur = TRACE_SHAPES[traceIdx % TRACE_SHAPES.length];

    const getCanvasPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * e.currentTarget.width,
        y: ((e.clientY - rect.top) / rect.height) * e.currentTarget.height,
      };
    };

    const handleDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      setIsDrawing(true);
      const { x, y } = getCanvasPos(e);
      const ctx = canvasRef.current?.getContext('2d');
      if (!ctx) return;
      ctx.strokeStyle = '#D96B43';
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(x, y);
      playTone(PENTATONIC_NOTES[0].freq, 0.16, 'sine', 0.1);
    };

    const handleMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!isDrawing) return;
      const { x, y } = getCanvasPos(e);
      const ctx = canvasRef.current?.getContext('2d');
      if (!ctx) return;
      ctx.lineTo(x, y);
      ctx.stroke();

      setStrokePoints((pts) => {
        const next = pts + 1;
        if (next % 14 === 0) {
          playTone(PENTATONIC_NOTES[(next / 14) % PENTATONIC_NOTES.length].freq, 0.15, 'sine', 0.09);
        }
        if (next === 36 && !traceDone) {
          setTraceDone(true);
          playCelebration();
          speakBilingual(`Wonderful tracing! ${cur.name}!`);
          onComplete();
        }
        return next;
      });
    };

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {TRACE_SHAPES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onPointerDown={() => {
                  playTapPop();
                  setTraceIdx(i);
                }}
                className={`tactile-btn rounded-2xl px-4 py-2 text-sm font-bold ${
                  traceIdx === i ? 'bg-[#2F6F4E] text-white' : 'bg-[#F5EFE1] text-[#1F3528]'
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
          <button
            type="button"
            onPointerDown={() => {
              drawGuide(cur.id);
              setStrokePoints(0);
              setTraceDone(false);
            }}
            className="tactile-btn inline-flex items-center gap-1.5 rounded-2xl bg-[#E9A825]/30 px-4 py-2 text-xs font-bold text-[#1F3528]"
          >
            <RotateCcw className="h-4 w-4" /> Clear Path
          </button>
        </div>

        <div className="flex items-center justify-between rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] px-5 py-3">
          <p className="font-display text-lg font-bold text-[#1F3528]">✨ {cur.hint}</p>
          {traceDone && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF5EE] px-3 py-1 text-xs font-extrabold text-[#2F6F4E]">
              <Sparkles className="h-3.5 w-3.5" /> Smooth Tracing!
            </span>
          )}
        </div>

        <canvas
          ref={canvasRef}
          width={680}
          height={340}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerUp={() => setIsDrawing(false)}
          onPointerCancel={() => setIsDrawing(false)}
          className="h-72 w-full touch-none rounded-[32px] border-[3px] border-[#DFD1B5] bg-[#FFFDF8] shadow-inner cursor-crosshair sm:h-80"
        />
        <p className="text-center text-xs font-bold text-[#5C7365]">
          Start at the green dot and trace along the warm dotted path! ({Math.min(100, Math.round((strokePoints / 36) * 100))}% traced)
        </p>
      </div>
    );
  }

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
          <span className="mt-2 font-display text-xl font-bold text-[#526B5C]">
            Empty {target.name} Spot {translateWord(target.id, lang) ? `(${translateWord(target.id, lang)})` : ''}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {A2_SHAPES.map((s) => {
            const foreign = translateWord(s.id, lang);
            return (
              <button
                key={s.id}
                type="button"
                onPointerDown={() => {
                  if (s.id === target.id) {
                    playCelebration();
                    setA2Msg(`Yay! The ${s.name} clicks right in!`);
                    speakBilingual(`Yay! You matched the ${s.name}!`, s.id);
                    onComplete();
                    setTimeout(() => {
                      const next = (a2TargetIdx + 1) % A2_SHAPES.length;
                      setA2TargetIdx(next);
                      setA2Msg(`Now tap the matching wooden ${A2_SHAPES[next].name}!`);
                    }, 1350);
                  } else {
                    playGentleNudge();
                    setA2Msg(`That’s a ${s.name}! Look for the ${target.name}!`);
                    speakBilingual(`That is a ${s.name}! Find the ${target.name}!`, s.id);
                  }
                }}
                className="story-card story-card-interactive flex flex-col items-center rounded-[28px] p-5"
              >
                {renderSvg(s.id, s.color, 76)}
                <span className="mt-2 font-display text-xl font-bold text-[#1F3528]">{s.name}</span>
                {foreign && <span className="text-xs font-extrabold text-[#2F6F4E]">{foreign}</span>}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // --- VARIANT: AGE 4 TANGRAM BUILDER (House + Sailboat!) ---
  if (variant === 'age4-tangram') {
    const PIECES =
      tangramScene === 'house'
        ? [
            { id: 'roof', label: '🔺 Big Triangle (Roof)' },
            { id: 'wall', label: '🟦 Big Square (Walls)' },
            { id: 'door', label: '🚪 Rectangle (Door)' },
            { id: 'window', label: '⚪ Circle (Round Window)' },
          ]
        : [
            { id: 'sail1', label: '🔺 Tall Sail Triangle' },
            { id: 'sail2', label: '🔻 Front Jib Triangle' },
            { id: 'hull', label: '🚤 Trapezoid Boat Hull' },
            { id: 'sun', label: '☀️ Warm Sun Circle' },
          ];
    const doneCount = Object.keys(tangramPlaced).length;

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
          <p className="font-display text-xl font-bold text-[#1F3528]">{tangramMsg}</p>
          <div className="flex gap-2">
            <button
              type="button"
              onPointerDown={() => {
                setTangramScene('house');
                setTangramPlaced({});
                setTangramMsg('Tap each geometric shape piece to assemble our cozy House!');
              }}
              className={`tactile-btn rounded-xl px-3.5 py-2 text-xs font-bold ${
                tangramScene === 'house' ? 'bg-[#2F6F4E] text-white' : 'bg-[#F5EFE1]'
              }`}
            >
              🏡 Cottage
            </button>
            <button
              type="button"
              onPointerDown={() => {
                setTangramScene('boat');
                setTangramPlaced({});
                setTangramMsg('Tap each geometric shape piece to launch our Sailboat!');
              }}
              className={`tactile-btn rounded-xl px-3.5 py-2 text-xs font-bold ${
                tangramScene === 'boat' ? 'bg-[#3B82A6] text-white' : 'bg-[#F5EFE1]'
              }`}
            >
              ⛵ Sailboat
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
          <div className="flex justify-center rounded-3xl border-2 border-[#E4D9C0] bg-[#EAF6FC] p-6">
            {tangramScene === 'house' ? (
              <svg viewBox="0 0 220 220" className="h-56 w-56">
                <polygon points="110,20 200,100 20,100" fill={tangramPlaced.roof ? '#D96B43' : '#DCE6EA'} stroke="#8A9BA3" strokeDasharray={tangramPlaced.roof ? undefined : '6 4'} strokeWidth="3" />
                <rect x="40" y="100" width="140" height="105" fill={tangramPlaced.wall ? '#E9A825' : '#DCE6EA'} stroke="#8A9BA3" strokeDasharray={tangramPlaced.wall ? undefined : '6 4'} strokeWidth="3" />
                <rect x="62" y="142" width="38" height="63" rx="4" fill={tangramPlaced.door ? '#2F6F4E' : '#CFDCE0'} stroke="#7B8E96" strokeWidth="2.5" />
                <circle cx="142" cy="145" r="20" fill={tangramPlaced.window ? '#3B82A6' : '#CFDCE0'} stroke="#7B8E96" strokeWidth="2.5" />
              </svg>
            ) : (
              <svg viewBox="0 0 220 220" className="h-56 w-56">
                <circle cx="176" cy="40" r="22" fill={tangramPlaced.sun ? '#E9A825' : '#DCE6EA'} stroke="#8A9BA3" strokeDasharray={tangramPlaced.sun ? undefined : '6 4'} strokeWidth="3" />
                <polygon points="105,28 105,134 172,134" fill={tangramPlaced.sail1 ? '#FFFDF8' : '#DCE6EA'} stroke="#8A9BA3" strokeDasharray={tangramPlaced.sail1 ? undefined : '6 4'} strokeWidth="3" />
                <polygon points="96,54 96,134 48,134" fill={tangramPlaced.sail2 ? '#D96B43' : '#DCE6EA'} stroke="#8A9BA3" strokeDasharray={tangramPlaced.sail2 ? undefined : '6 4'} strokeWidth="3" />
                <polygon points="32,144 188,144 166,184 54,184" fill={tangramPlaced.hull ? '#2F6F4E' : '#DCE6EA'} stroke="#8A9BA3" strokeDasharray={tangramPlaced.hull ? undefined : '6 4'} strokeWidth="3" />
              </svg>
            )}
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
                      setTangramMsg('✨ Woohoo! You combined 4 geometric shapes into a complete picture!');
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
                ✨ Spatial Shape Composition Complete! Try switching scenes above!
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- VARIANT: AGES 6-7 90° MENTAL ROTATION ---
  if (variant === 'age67-rotate') {
    const targetDeg = ROT_TARGETS[rotRound % ROT_TARGETS.length];
    const matched = rotationDeg % 360 === targetDeg;

    return (
      <div className="space-y-5 text-center">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
          <h4 className="font-display text-xl font-bold text-[#1F3528]">
            🧩 Challenge {(rotRound % ROT_TARGETS.length) + 1}: Rotate the Wooden Tile Until It Matches!
          </h4>
          <p className="text-sm text-[#4D6656]">
            Current rotation: <strong>{rotationDeg % 360}°</strong> — imagine turning it in your head first!
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex flex-col items-center rounded-3xl border-2 border-[#E4D9C0] bg-[#FDF9F0] p-6">
            <span className="mb-3 text-xs font-extrabold uppercase text-[#526B5C]">Target Silhouette</span>
            <svg viewBox="0 0 120 120" className="h-40 w-40">
              <g transform={`rotate(${targetDeg} 60 60)`}>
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
              if (next === targetDeg) {
                playCelebration();
                onComplete();
              }
            }}
            className="tactile-btn inline-flex items-center gap-2 rounded-2xl bg-[#3B82A6] px-6 py-3.5 font-display text-lg font-bold text-white"
          >
            <RotateCw className="h-5 w-5" /> Rotate +90° Clockwise
          </button>
          {matched && (
            <button
              type="button"
              onPointerDown={() => {
                setRotRound((r) => r + 1);
                setRotationDeg(0);
              }}
              className="tactile-btn inline-flex items-center gap-1.5 rounded-2xl bg-[#2F6F4E] px-5 py-3 font-display text-lg font-bold text-white"
            >
              <Sparkles className="h-5 w-5" /> Exact Match! Next Angle →
            </button>
          )}
        </div>
      </div>
    );
  }

  // --- VARIANT: AGES 10-14 ECO-PARK BLUEPRINT ---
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
            📐 Eco-District Coordinate Blueprint (Each Square = 100 m²)
          </h4>
          <p className="text-sm text-[#4D6656]">
            Design Challenge: Include ≥5 Oak Trees, ≥4 Walk Paths, ≥3 Food Gardens, and ≥2 Rain Ponds!
          </p>
        </div>
        {parkComplete && (
          <span className="inline-flex items-center gap-1.5 rounded-2xl bg-[#EBF5EE] px-4 py-2 text-sm font-bold text-[#2F6F4E]">
            <Sparkles className="h-4 w-4" /> Blueprint Approved! (2,500 m²)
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
