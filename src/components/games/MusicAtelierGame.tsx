import React, { useState, useEffect, useRef } from 'react';
import { Play, Square, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import {
  PENTATONIC_NOTES,
  playCelebration,
  playGentleNudge,
  playTapPop,
  playTone,
  playWoodDrum,
  speak,
} from '../../utils/sound';

interface Props {
  variant: string;
  onComplete: () => void;
}

export const MusicAtelierGame: React.FC<Props> = ({ variant, onComplete }) => {
  // === AGE 2: PENTATONIC XYLOPHONE ===
  const [taps, setTaps] = useState(0);
  const [litBar, setLitBar] = useState<number | null>(null);

  // === AGE 2: STAMP MEADOW ===
  const STAMPS = ['🌸', '🐞', '☀️', '🦋', '🌳', '🍄', '☁️', '🐝'];
  const [selectedStamp, setSelectedStamp] = useState(STAMPS[0]);
  const [placedStamps, setPlacedStamps] = useState<Array<{ id: number; x: number; y: number; emoji: string; size: number }>>([]);

  // === AGE 3: DRUM ECHO ===
  const DRUMS = [
    { id: 0, label: 'Big Oak Drum', pitch: 140, color: '#D96B43', emoji: '🪘' },
    { id: 1, label: 'Honey Drum', pitch: 210, color: '#E9A825', emoji: '🥁' },
    { id: 2, label: 'High Bird Bell', pitch: 310, color: '#3B82A6', emoji: '🔔' },
  ];
  const ECHO_PATTERNS = [
    [0, 1],
    [0, 0, 1],
    [1, 2, 1],
    [0, 1, 2],
  ];
  const [echoLevel, setEchoLevel] = useState(0);
  const [playingPattern, setPlayingPattern] = useState(false);
  const [litDrum, setLitDrum] = useState<number | null>(null);
  const [userSeq, setUserSeq] = useState<number[]>([]);
  const [echoMsg, setEchoMsg] = useState('Tap "Listen to Pip" first, then echo the wooden drums!');

  // === AGE 5: SYMMETRY BUTTERFLY + 4-BEAT LOOM ===
  const SYM_COLORS = ['#D96B43', '#E9A825', '#2F6F4E', '#3B82A6', '#8C4A78', '#FDF9F0'];
  const [brushColor, setBrushColor] = useState(SYM_COLORS[0]);
  const [wingGrid, setWingGrid] = useState<string[][]>(() =>
    Array.from({ length: 5 }, () => Array.from({ length: 4 }, () => '#FDF9F0'))
  );

  // === AGE 5 & 8-9: GROOVE SEQUENCER ===
  const STEPS = variant === 'age89-harmony-studio' ? 8 : 4;
  const TRACKS =
    variant === 'age89-harmony-studio'
      ? [
          { name: 'High Chime (C6)', freq: 1046.5, type: 'sine' as OscillatorType, color: '#8C4A78' },
          { name: 'Marimba (G5)', freq: 783.99, type: 'triangle' as OscillatorType, color: '#3B82A6' },
          { name: 'Warm Chord (E5)', freq: 659.25, type: 'triangle' as OscillatorType, color: '#2F6F4E' },
          { name: 'Oak Bass (C4)', freq: 261.63, type: 'sine' as OscillatorType, color: '#D96B43' },
        ]
      : [
          { name: 'Sol', freq: 783.99, type: 'triangle' as OscillatorType, color: '#2F6F4E' },
          { name: 'Mi', freq: 659.25, type: 'triangle' as OscillatorType, color: '#E9A825' },
          { name: 'Do', freq: 523.25, type: 'triangle' as OscillatorType, color: '#D96B43' },
        ];
  const [grid, setGrid] = useState<boolean[][]>(() =>
    TRACKS.map((_, r) => Array.from({ length: STEPS }, (__, c) => (r + c) % 3 === 0))
  );
  const [isPlayingLoop, setIsPlayingLoop] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlayingLoop) {
      if (timerRef.current) window.clearInterval(timerRef.current);
      setCurrentStep(-1);
      return;
    }
    let step = 0;
    const playStep = () => {
      setCurrentStep(step);
      TRACKS.forEach((tr, r) => {
        if (grid[r]?.[step]) {
          playTone(tr.freq, 0.24, tr.type, 0.14);
        }
      });
      step = (step + 1) % STEPS;
    };
    playStep();
    timerRef.current = window.setInterval(playStep, 340);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [isPlayingLoop, grid, STEPS]);

  // --- VARIANT 1: Age 2 Pentatonic Xylophone ---
  if (variant === 'age2-xylophone') {
    const playMelodyDemo = () => {
      [0, 1, 2, 4, 5, 4, 2, 0].forEach((barIdx, i) => {
        setTimeout(() => {
          setLitBar(barIdx);
          playTone(PENTATONIC_NOTES[barIdx].freq, 0.35, 'triangle', 0.18);
          setTimeout(() => setLitBar(null), 220);
        }, i * 240);
      });
    };

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
          <p className="font-display text-xl font-bold text-[#1F3528]">
            Tap the rainbow wooden bars — every note sounds lovely together!
          </p>
          <button
            type="button"
            onPointerDown={playMelodyDemo}
            className="tactile-btn inline-flex items-center gap-2 rounded-2xl bg-[#2F6F4E] px-5 py-3 text-base font-bold text-white"
          >
            <Play className="h-5 w-5" /> Hear a Little Song
          </button>
        </div>

        <div className="flex items-end justify-center gap-2 rounded-[32px] border-2 border-[#DFD1B5] bg-[#F5EFE1] p-4 sm:gap-3 sm:p-6">
          {PENTATONIC_NOTES.map((note, idx) => {
            const heightPx = 220 - idx * 14;
            const active = litBar === idx;
            return (
              <button
                key={note.name}
                type="button"
                onPointerDown={() => {
                  playTone(note.freq, 0.45, 'triangle', 0.2);
                  setLitBar(idx);
                  setTimeout(() => setLitBar((b) => (b === idx ? null : b)), 220);
                  setTaps((t) => {
                    const next = t + 1;
                    if (next === 6) onComplete();
                    return next;
                  });
                }}
                style={{ backgroundColor: note.color, height: `${heightPx}px` }}
                className={`flex flex-1 flex-col items-center justify-between rounded-3xl border-2 border-white/50 py-4 text-white shadow-[0_7px_0_rgba(31,53,40,0.2)] transition-transform ${
                  active ? 'scale-105 brightness-110 ring-4 ring-[#FFFDF8]' : 'active:translate-y-1'
                }`}
              >
                <span className="h-3.5 w-3.5 rounded-full bg-white/70" />
                <span className="font-display text-lg font-bold sm:text-2xl">{note.label}</span>
                <span className="h-3.5 w-3.5 rounded-full bg-white/70" />
              </button>
            );
          })}
        </div>

        {taps >= 6 && (
          <div className="flex items-center justify-center gap-2 rounded-2xl bg-[#EBF5EE] py-3 font-display text-lg font-bold text-[#2F6F4E]">
            <Sparkles className="h-5 w-5" /> Lovely music! You played {taps} harmonious notes!
          </div>
        )}
      </div>
    );
  }

  // --- VARIANT 2: Age 2 Sunlit Meadow Stamp Canvas ---
  if (variant === 'age2-paint-meadow') {
    const handleCanvasTap = (e: React.PointerEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      const note = PENTATONIC_NOTES[placedStamps.length % PENTATONIC_NOTES.length];
      playTone(note.freq, 0.25, 'sine', 0.14);
      setPlacedStamps((prev) => {
        const next = [...prev.slice(-35), { id: Date.now() + Math.random(), x, y, emoji: selectedStamp, size: 38 + Math.round(Math.random() * 18) }];
        if (next.length === 5) onComplete();
        return next;
      });
    };

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {STAMPS.map((st) => (
              <button
                key={st}
                type="button"
                onPointerDown={() => {
                  playTapPop();
                  setSelectedStamp(st);
                }}
                className={`tactile-btn rounded-2xl border-2 px-4 py-2.5 text-3xl ${
                  selectedStamp === st ? 'border-[#2F6F4E] bg-[#EBF5EE] scale-110' : 'border-[#E4D9C0] bg-[#FFFDF8]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
          <button
            type="button"
            onPointerDown={() => {
              playTapPop();
              setPlacedStamps([]);
            }}
            className="tactile-btn inline-flex items-center gap-1.5 rounded-2xl bg-[#F5EFE1] px-4 py-2.5 text-sm font-bold text-[#1F3528]"
          >
            <RotateCcw className="h-4 w-4" /> Fresh Meadow
          </button>
        </div>

        <div
          onPointerDown={handleCanvasTap}
          className="relative h-80 w-full cursor-pointer overflow-hidden rounded-[32px] border-[3px] border-[#C9DEC9] bg-gradient-to-b from-[#E5F3FA] via-[#F2F7E9] to-[#CBE3BE] shadow-inner select-none sm:h-96"
        >
          {placedStamps.length === 0 && (
            <div className="pointer-events-none flex h-full items-center justify-center">
              <p className="rounded-3xl bg-white/80 px-6 py-3 font-display text-2xl font-bold text-[#2F6F4E]">
                Tap anywhere in the meadow to stamp {selectedStamp}!
              </p>
            </div>
          )}
          {placedStamps.map((s) => (
            <span
              key={s.id}
              style={{ left: `${s.x}%`, top: `${s.y}%`, fontSize: `${s.size}px` }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 animate-soft-pop"
            >
              {s.emoji}
            </span>
          ))}
        </div>
      </div>
    );
  }

  // --- VARIANT 3: Age 3 Wooden Drum Echo Circle ---
  if (variant === 'age3-drum-echo') {
    const pattern = ECHO_PATTERNS[echoLevel % ECHO_PATTERNS.length];

    const playDemo = () => {
      if (playingPattern) return;
      setPlayingPattern(true);
      setUserSeq([]);
      setEchoMsg('Listen closely to Pip’s forest beat…');
      pattern.forEach((drumIdx, i) => {
        setTimeout(() => {
          setLitDrum(drumIdx);
          playWoodDrum(DRUMS[drumIdx].pitch);
          setTimeout(() => setLitDrum(null), 260);
        }, i * 520 + 200);
      });
      setTimeout(() => {
        setPlayingPattern(false);
        setEchoMsg('Your turn! Tap the drums in the same rhythm!');
        speak('Your turn!');
      }, pattern.length * 520 + 420);
    };

    const hitDrum = (idx: number) => {
      if (playingPattern) return;
      playWoodDrum(DRUMS[idx].pitch);
      setLitDrum(idx);
      setTimeout(() => setLitDrum(null), 220);

      const nextSeq = [...userSeq, idx];
      const pos = nextSeq.length - 1;
      if (pattern[pos] !== idx) {
        playGentleNudge();
        setUserSeq([]);
        setEchoMsg('Almost! Let’s listen to Pip’s rhythm one more time!');
        return;
      }
      setUserSeq(nextSeq);
      if (nextSeq.length === pattern.length) {
        playCelebration();
        setEchoMsg('Woohoo! Your ears matched the rhythm perfectly!');
        speak('Woohoo! You matched the rhythm!');
        onComplete();
        setTimeout(() => {
          setEchoLevel((l) => (l + 1) % ECHO_PATTERNS.length);
          setUserSeq([]);
        }, 1400);
      }
    };

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
          <p className="font-display text-xl font-bold text-[#1F3528]">{echoMsg}</p>
          <button
            type="button"
            onPointerDown={playDemo}
            disabled={playingPattern}
            className="tactile-btn inline-flex items-center gap-2 rounded-2xl bg-[#D96B43] px-5 py-3 text-base font-bold text-white disabled:opacity-60"
          >
            <Volume2 className="h-5 w-5" /> Listen to Pip ({pattern.length} beats)
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {DRUMS.map((d) => {
            const lit = litDrum === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onPointerDown={() => hitDrum(d.id)}
                style={{ backgroundColor: d.color }}
                className={`tactile-btn flex flex-col items-center justify-center rounded-[32px] border-4 border-white/60 py-10 text-white transition-transform ${
                  lit ? 'scale-105 ring-4 ring-[#1F3528]' : ''
                }`}
              >
                <span className="text-5xl sm:text-6xl">{d.emoji}</span>
                <span className="mt-3 font-display text-lg font-bold sm:text-xl">{d.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // --- VARIANT 4: Age 5 Symmetry Butterfly + 4-Beat Loom ---
  if (variant === 'age5-symmetry-loom') {
    const paintCell = (r: number, c: number) => {
      playTone(PENTATONIC_NOTES[(r + c) % PENTATONIC_NOTES.length].freq, 0.2, 'sine', 0.12);
      setWingGrid((prev) => {
        const copy = prev.map((row) => [...row]);
        copy[r][c] = brushColor;
        return copy;
      });
      onComplete();
    };

    return (
      <div className="space-y-6">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-display text-xl font-bold text-[#1F3528]">
              🦋 Paint the Left Wing — Watch Mirror Symmetry Bloom!
            </h4>
            <div className="flex gap-2">
              {SYM_COLORS.map((col) => (
                <button
                  key={col}
                  type="button"
                  onPointerDown={() => setBrushColor(col)}
                  style={{ backgroundColor: col }}
                  className={`h-9 w-9 rounded-full border-2 ${
                    brushColor === col ? 'scale-110 border-[#1F3528] ring-2 ring-[#E9A825]' : 'border-[#D8CCB4]'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 py-2">
            {/* Left Interactive Wing */}
            <div className="grid grid-cols-4 gap-1.5">
              {wingGrid.map((row, r) =>
                row.map((col, c) => (
                  <button
                    key={`l-${r}-${c}`}
                    type="button"
                    onPointerDown={() => paintCell(r, c)}
                    style={{ backgroundColor: col }}
                    className="h-11 w-11 rounded-xl border-2 border-[#D9CEB8] transition hover:scale-105 sm:h-12 sm:w-12"
                  />
                ))
              )}
            </div>

            {/* Butterfly Body Axis */}
            <div className="flex flex-col items-center justify-center px-2">
              <div className="h-5 w-5 rounded-full bg-[#1F3528]" />
              <div className="mt-1 h-48 w-4 rounded-full bg-[#3A4F42]" />
              <span className="mt-1 text-xs font-bold text-[#526B5C]">Axis</span>
            </div>

            {/* Mirrored Right Wing */}
            <div className="grid grid-cols-4 gap-1.5">
              {wingGrid.map((row, r) =>
                [...row].reverse().map((col, c) => (
                  <div
                    key={`r-${r}-${c}`}
                    style={{ backgroundColor: col }}
                    className="h-11 w-11 rounded-xl border-2 border-dashed border-[#D9CEB8] transition-colors sm:h-12 sm:w-12"
                  />
                ))
              )}
            </div>
          </div>
        </div>

        {/* 4-Beat Melody Loom */}
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="font-display text-lg font-bold text-[#1F3528]">🎵 4-Beat Butterfly Melody</h4>
            <button
              type="button"
              onPointerDown={() => setIsPlayingLoop((p) => !p)}
              className="tactile-btn inline-flex items-center gap-2 rounded-2xl bg-[#2F6F4E] px-4 py-2 text-sm font-bold text-white"
            >
              {isPlayingLoop ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isPlayingLoop ? 'Stop' : 'Play Loop'}
            </button>
          </div>
          <div className="space-y-2">
            {TRACKS.map((tr, r) => (
              <div key={tr.name} className="flex items-center gap-2">
                <span className="w-12 text-xs font-bold text-[#455F4F]">{tr.name}</span>
                <div className="grid flex-1 grid-cols-4 gap-2">
                  {grid[r].map((on, c) => (
                    <button
                      key={c}
                      type="button"
                      onPointerDown={() => {
                        playTone(tr.freq, 0.2, tr.type, 0.14);
                        setGrid((prev) =>
                          prev.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? !v : v)) : row))
                        );
                      }}
                      style={{ backgroundColor: on ? tr.color : '#F5EFE1' }}
                      className={`h-11 rounded-xl border-2 transition ${
                        currentStep === c ? 'border-[#1F3528] scale-105' : 'border-[#E4D9C0]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --- VARIANT 5: Ages 8-9 Harmony & Groove Studio ---
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
        <div>
          <h4 className="font-display text-xl font-bold text-[#1F3528]">🎹 8-Beat Polyphonic Harmony Studio</h4>
          <p className="text-sm text-[#4D6656]">Layer bass, warm chords, marimba &amp; high chimes — notice how overlapping rhythms create harmony!</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onPointerDown={() => {
              setIsPlayingLoop((p) => !p);
              onComplete();
            }}
            className="tactile-btn inline-flex items-center gap-2 rounded-2xl bg-[#2F6F4E] px-5 py-3 text-sm font-bold text-white"
          >
            {isPlayingLoop ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {isPlayingLoop ? 'Stop Groove' : 'Play Loop'}
          </button>
          <button
            type="button"
            onPointerDown={() => setGrid(TRACKS.map(() => Array.from({ length: STEPS }, () => false)))}
            className="tactile-btn rounded-2xl bg-[#F5EFE1] px-4 py-3 text-sm font-bold text-[#1F3528]"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="space-y-3 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5">
        {TRACKS.map((tr, r) => (
          <div key={tr.name} className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
            <span className="w-36 shrink-0 text-xs font-extrabold uppercase tracking-wide text-[#3D5647]">
              {tr.name}
            </span>
            <div className="grid flex-1 grid-cols-8 gap-2">
              {grid[r].map((on, c) => (
                <button
                  key={c}
                  type="button"
                  onPointerDown={() => {
                    playTone(tr.freq, 0.25, tr.type, 0.14);
                    setGrid((prev) =>
                      prev.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? !v : v)) : row))
                    );
                  }}
                  style={{ backgroundColor: on ? tr.color : '#F5EFE1' }}
                  className={`h-12 rounded-xl border-2 transition ${
                    currentStep === c ? 'border-[#1F3528] ring-2 ring-[#E9A825]' : 'border-[#E4D9C0]'
                  }`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
