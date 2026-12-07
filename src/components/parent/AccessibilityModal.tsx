import React from 'react';
import { X, Globe, Eye, Sparkles, Volume2 } from 'lucide-react';
import { AccessibilityPrefs, BilingualLang } from '../../types';
import { BILINGUAL_META, playTapPop, setBilingualLang, setWaitSeconds, speakBilingual } from '../../utils/sound';

interface Props {
  prefs: AccessibilityPrefs;
  onChange: (next: AccessibilityPrefs) => void;
  onClose: () => void;
}

export const AccessibilityModal: React.FC<Props> = ({ prefs, onChange, onClose }) => {
  const update = (patch: Partial<AccessibilityPrefs>) => {
    playTapPop();
    const next = { ...prefs, ...patch };
    if (patch.bilingualLang !== undefined) setBilingualLang(patch.bilingualLang);
    if (patch.waitSeconds !== undefined) setWaitSeconds(patch.waitSeconds);
    onChange(next);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F3528]/55 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl overflow-hidden rounded-[32px] border-2 border-[#DFD1B5] bg-[#FDF9F0] shadow-2xl animate-soft-pop">
        <div className="flex items-center justify-between border-b-2 border-[#E8DFCA] bg-[#FFFDF8] px-6 py-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#2F6F4E]" />
            <h3 className="font-display text-2xl font-bold text-[#1F3528]">
              Bilingual &amp; Comfort Settings
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#F5EFE1] p-2 text-[#1F3528] hover:bg-[#EAE0CB]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[75vh] space-y-5 overflow-y-auto p-6">
          {/* Bilingual Immersion */}
          <div className="rounded-3xl border-2 border-[#B9DCC4] bg-[#EBF5EE] p-4">
            <div className="flex items-center justify-between">
              <h4 className="flex items-center gap-2 font-display text-lg font-bold text-[#1F3528]">
                <Globe className="h-5 w-5 text-[#2F6F4E]" /> Bilingual Immersion (Ages 1–6 Golden Window!)
              </h4>
              <button
                type="button"
                onClick={() => speakBilingual('Hello Bear! Red apple!', 'bear')}
                className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-extrabold text-[#2F6F4E]"
              >
                <Volume2 className="h-3.5 w-3.5" /> Test Voice
              </button>
            </div>
            <p className="mt-1 text-xs font-semibold text-[#3D5647]">
              Hear animals, shapes, body parts &amp; numbers warmly in English plus a second language!
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {(['none', 'es', 'fr', 'zh'] as BilingualLang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => update({ bilingualLang: code })}
                  className={`tactile-btn rounded-2xl border-2 px-3 py-2.5 text-left text-xs font-extrabold ${
                    prefs.bilingualLang === code
                      ? 'border-[#2F6F4E] bg-[#2F6F4E] text-white'
                      : 'border-[#CFE2D4] bg-white text-[#1F3528]'
                  }`}
                >
                  {BILINGUAL_META[code].flag} {BILINGUAL_META[code].label}
                </button>
              ))}
            </div>
          </div>

          {/* Neurodivergent & Sensory Comfort Toggles */}
          <div className="space-y-2.5">
            <h4 className="flex items-center gap-2 font-display text-lg font-bold text-[#1F3528]">
              <Eye className="h-5 w-5 text-[#3B82A6]" /> Sensory &amp; Neurodivergent-Friendly Controls
            </h4>

            {[
              {
                key: 'reducedMotion' as const,
                title: 'Reduced Motion',
                desc: 'Turns off floating, bouncing, and scale transitions across the whole app.',
              },
              {
                key: 'calmPalette' as const,
                title: 'Ultra-Calm Low-Stimulation Palette',
                desc: 'Softens saturation gently for sensory-sensitive moments or evening wind-down.',
              },
              {
                key: 'dyslexiaFont' as const,
                title: 'Dyslexia-Friendly Typography (Lexend)',
                desc: 'Increases letter/word spacing and switches to ultra-legible open-aperture Lexend.',
              },
              {
                key: 'highContrast' as const,
                title: 'High-Contrast Touch Borders',
                desc: 'Adds bold dark ink borders around every card and interactive touch target.',
              },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => update({ [item.key]: !prefs[item.key] })}
                className={`flex w-full items-center justify-between gap-3 rounded-2xl border-2 p-3.5 text-left transition ${
                  prefs[item.key] ? 'border-[#2F6F4E] bg-[#EBF5EE]' : 'border-[#E8DFCA] bg-[#FFFDF8]'
                }`}
              >
                <div>
                  <p className="font-display text-base font-bold text-[#1F3528]">{item.title}</p>
                  <p className="text-xs font-semibold text-[#4D6656]">{item.desc}</p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                    prefs[item.key] ? 'bg-[#2F6F4E] text-white' : 'bg-[#F5EFE1] text-[#6E8276]'
                  }`}
                >
                  {prefs[item.key] ? 'ON' : 'OFF'}
                </span>
              </button>
            ))}

            {/* Auditory Processing Wait Time Slider */}
            <div className="rounded-2xl border-2 border-[#E8DFCA] bg-[#FFFDF8] p-4">
              <div className="flex justify-between text-sm font-bold text-[#1F3528]">
                <span>Auditory Processing Wait Buffer</span>
                <span className="text-[#2F6F4E]">{prefs.waitSeconds} seconds</span>
              </div>
              <p className="text-xs font-semibold text-[#526B5C]">
                Gives toddlers and reflective thinkers extra quiet seconds before Screen-Free Audio prompts advance.
              </p>
              <input
                type="range"
                min={2}
                max={7}
                value={prefs.waitSeconds}
                onChange={(e) => update({ waitSeconds: Number(e.target.value) })}
                className="mt-2 w-full accent-[#2F6F4E]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
