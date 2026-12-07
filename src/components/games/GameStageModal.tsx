import React, { useState } from 'react';
import { X, BookOpen, Home, Sparkles, MessageCircleHeart, ChevronDown, ChevronUp } from 'lucide-react';
import { ActivityItem } from '../../types';
import { DOMAIN_MAP } from '../../data/domains';
import { stopSpeaking } from '../../utils/sound';
import { LivingBookCanvas } from './LivingBookCanvas';
import { ToddlerMeadowGame } from './ToddlerMeadowGame';
import { TwoWordStoryGame } from './TwoWordStoryGame';
import { BodyBounceGame } from './BodyBounceGame';
import { MathGardenGame } from './MathGardenGame';
import { BrainBossGame } from './BrainBossGame';
import { WonderLabGame } from './WonderLabGame';
import { PracticalLifeGame } from './PracticalLifeGame';
import { StoryLoomGame } from './StoryLoomGame';
import { HeartGardenGame } from './HeartGardenGame';
import { MusicAtelierGame } from './MusicAtelierGame';
import { ShapeBuilderGame } from './ShapeBuilderGame';
import { WiggleMapGame } from './WiggleMapGame';

interface Props {
  activity: ActivityItem;
  toddlerLock: boolean;
  onClose: () => void;
  onComplete: (activityId: string) => void;
}

export const GameStageModal: React.FC<Props> = ({ activity, toddlerLock, onClose, onComplete }) => {
  const [showResearch, setShowResearch] = useState(false);
  const [completedNow, setCompletedNow] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const domain = DOMAIN_MAP[activity.domain];

  const handleCompleted = () => {
    if (!completedNow) {
      setCompletedNow(true);
      onComplete(activity.id);
    }
  };

  // Parent-safe exit when Toddler Lock is active (hold 1.2s so a 2-year-old gripping the tablet doesn't exit accidentally!)
  const handleExitStart = () => {
    if (!toddlerLock) {
      stopSpeaking();
      onClose();
      return;
    }
    let elapsed = 0;
    const interval = window.setInterval(() => {
      elapsed += 100;
      setHoldProgress(Math.min(100, Math.round((elapsed / 1200) * 100)));
      if (elapsed >= 1200) {
        window.clearInterval(interval);
        stopSpeaking();
        onClose();
      }
    }, 100);
    const clear = () => {
      window.clearInterval(interval);
      setHoldProgress(0);
      window.removeEventListener('pointerup', clear);
      window.removeEventListener('pointercancel', clear);
    };
    window.addEventListener('pointerup', clear);
    window.addEventListener('pointercancel', clear);
  };

  const renderEngine = () => {
    switch (activity.engine) {
      case 'living-book':
        return <LivingBookCanvas variant={activity.variant} onComplete={handleCompleted} />;
      case 'toddler-meadow':
        return <ToddlerMeadowGame onComplete={handleCompleted} />;
      case 'two-word-story':
        return <TwoWordStoryGame onComplete={handleCompleted} />;
      case 'body-bounce':
        return <BodyBounceGame onComplete={handleCompleted} />;
      case 'math-garden':
        return <MathGardenGame variant={activity.variant} onComplete={handleCompleted} />;
      case 'brain-boss':
        return <BrainBossGame variant={activity.variant} onComplete={handleCompleted} />;
      case 'wonder-lab':
        return <WonderLabGame variant={activity.variant} onComplete={handleCompleted} />;
      case 'practical-life':
        return <PracticalLifeGame variant={activity.variant} onComplete={handleCompleted} />;
      case 'story-loom':
        return <StoryLoomGame variant={activity.variant} onComplete={handleCompleted} />;
      case 'heart-garden':
        return <HeartGardenGame variant={activity.variant} onComplete={handleCompleted} />;
      case 'music-atelier':
        return <MusicAtelierGame variant={activity.variant} onComplete={handleCompleted} />;
      case 'shape-builder':
        return <ShapeBuilderGame variant={activity.variant} onComplete={handleCompleted} />;
      case 'wiggle-map':
        return <WiggleMapGame variant={activity.variant} onComplete={handleCompleted} />;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#1F3528]/55 p-3 backdrop-blur-sm sm:p-6">
      <div className="my-auto w-full max-w-4xl overflow-hidden rounded-[36px] border-2 border-[#DFD1B5] bg-[#FDF9F0] shadow-2xl animate-soft-pop">
        {/* Top Bar — Edge-Safe Exit + Domain Badge */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#E8DFCA] bg-[#FFFDF8] px-5 py-4">
          <div className="flex items-center gap-3">
            <span
              style={{ backgroundColor: domain.bgSoft, borderColor: domain.borderSoft, color: domain.color }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 text-2xl"
            >
              {activity.emoji}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ backgroundColor: domain.bgSoft, color: domain.color }}
                  className="rounded-full px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wide"
                >
                  {domain.icon} {domain.shortName}
                </span>
                {completedNow && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF5EE] px-2.5 py-0.5 text-xs font-extrabold text-[#2F6F4E]">
                    <Sparkles className="h-3.5 w-3.5" /> Explored!
                  </span>
                )}
              </div>
              <h3 className="font-display text-2xl font-bold text-[#1F3528]">{activity.title}</h3>
            </div>
          </div>

          <button
            type="button"
            onPointerDown={handleExitStart}
            className="tactile-btn relative overflow-hidden rounded-2xl border-2 border-[#E4D9C0] bg-[#F5EFE1] px-4 py-2.5 text-sm font-bold text-[#1F3528]"
          >
            {holdProgress > 0 && (
              <span
                style={{ width: `${holdProgress}%` }}
                className="absolute inset-y-0 left-0 bg-[#E9A825]/40 transition-all"
              />
            )}
            <span className="relative flex items-center gap-1.5">
              <X className="h-4 w-4" />
              {toddlerLock ? 'Hold to Exit' : 'Back to Atlas'}
            </span>
          </button>
        </div>

        {/* AAP Interactive Co-Play Bridge Strip */}
        <div className="flex items-start gap-3 border-b border-[#E8DFCA] bg-[#FEF8E8] px-5 py-3">
          <MessageCircleHeart className="mt-0.5 h-5 w-5 shrink-0 text-[#D96B43]" />
          <p className="text-sm font-bold text-[#453B2B]">
            <span className="text-[#D96B43]">Co-Play Prompt:</span> {activity.coPlayPrompt}
          </p>
        </div>

        {/* Main Interactive Play Canvas */}
        <div className="p-5 sm:p-7">{renderEngine()}</div>

        {/* Real-World Transfer Bridge + Research Transparency Footer */}
        <div className="border-t-2 border-[#E8DFCA] bg-[#FFFDF8] px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <Home className="mt-0.5 h-5 w-5 shrink-0 text-[#2F6F4E]" />
              <p className="text-sm font-bold text-[#1F3528]">
                <span className="text-[#2F6F4E]">Off-Screen Bridge:</span> {activity.realWorldBridge}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowResearch((s) => !s)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#F5EFE1] px-3.5 py-2 text-xs font-extrabold text-[#1F3528] hover:bg-[#EAE0CB]"
            >
              <BookOpen className="h-4 w-4 text-[#2F6F4E]" />
              Why This Works
              {showResearch ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>

          {showResearch && (
            <div className="mt-3 grid grid-cols-1 gap-3 rounded-2xl border border-[#E4D9C0] bg-[#FDF9F0] p-4 text-xs sm:grid-cols-3">
              <div>
                <p className="font-extrabold uppercase text-[#2F6F4E]">Milestone Targeted</p>
                <p className="mt-1 font-semibold text-[#3D5647]">{activity.milestoneLinked}</p>
              </div>
              <div>
                <p className="font-extrabold uppercase text-[#3B82A6]">Peer-Reviewed Basis</p>
                <p className="mt-1 font-semibold text-[#3D5647]">{activity.researchBacking}</p>
              </div>
              <div>
                <p className="font-extrabold uppercase text-[#D96B43]">Hirsh-Pasek 4 Pillars</p>
                <p className="mt-1 font-semibold text-[#3D5647]">{activity.fourPillarsNote}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
