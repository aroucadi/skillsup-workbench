import React, { useState, useEffect } from 'react';
import type { Flashcard } from '../types';
import { 
  X, 
  Play, 
  Pause, 
  RotateCcw, 
  Save 
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface FocusStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  studyNotes: string;
  onSaveNotes: (notes: string) => void;
  onLogStudySession: (minutes: number) => void;
  flashcards: Flashcard[];
}

export const FocusStudioModal: React.FC<FocusStudioModalProps> = ({
  isOpen,
  onClose,
  studyNotes,
  onSaveNotes,
  onLogStudySession,
  flashcards,
}) => {
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [timerInitial, setTimerInitial] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [activeTab, setActiveTab] = useState<'timer' | 'scratchpad' | 'flashcards'>('timer');

  const [localNotes, setLocalNotes] = useState(studyNotes);
  const [prevStudyNotes, setPrevStudyNotes] = useState(studyNotes);
  const [saveToast, setSaveToast] = useState(false);

  const [cardIndex, setCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  if (studyNotes !== prevStudyNotes) {
    setPrevStudyNotes(studyNotes);
    setLocalNotes(studyNotes);
  }

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isRunning) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            const minutesLogged = Math.round(timerInitial / 60);
            onLogStudySession(minutesLogged);
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.6 },
              colors: ['#1d4ed8', '#006948', '#fd651e'],
            });
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timerInitial, onLogStudySession]);

  if (!isOpen) return null;

  const handleStartPause = () => setIsRunning(!isRunning);

  const handleReset = () => {
    setIsRunning(false);
    setTimerSeconds(timerInitial);
  };

  const handleSetPreset = (minutes: number) => {
    setIsRunning(false);
    const secs = minutes * 60;
    setTimerInitial(secs);
    setTimerSeconds(secs);
  };

  const handleSaveNotesClick = () => {
    onSaveNotes(localNotes);
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2000);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const hasCards = Boolean(flashcards && flashcards.length > 0);
  const currentCard = hasCards ? (flashcards[cardIndex] || flashcards[0]) : null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-xl h-full bg-white border-l border-[#e2e8f0] shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-250">
        {/* Header */}
        <div className="h-16 px-6 border-b border-[#e2e8f0] flex items-center justify-between bg-[#f8f9ff]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#1d4ed8] rounded-xs"></span>
            <div>
              <h3 className="font-display text-sm font-bold text-[#00236f] uppercase tracking-wide">
                DEEP WORK STUDIO // CALIBRATION CHAMBER
              </h3>
              <p className="text-[11px] text-[#64748b]">Focus Timer, Executive Drills &amp; Scratchpad</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#64748b] hover:text-[#00236f] hover:bg-[#e2e8f0] rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="px-6 py-2 border-b border-[#f1f5f9] flex gap-2 font-mono-code text-xs bg-white">
          <button
            onClick={() => setActiveTab('timer')}
            className={`px-3 py-1.5 rounded font-semibold transition-all ${
              activeTab === 'timer'
                ? 'bg-[#00236f] text-white shadow-xs'
                : 'text-[#64748b] hover:bg-[#f1f5f9]'
            }`}
          >
            POMODORO
          </button>
          <button
            onClick={() => setActiveTab('scratchpad')}
            className={`px-3 py-1.5 rounded font-semibold transition-all ${
              activeTab === 'scratchpad'
                ? 'bg-[#00236f] text-white shadow-xs'
                : 'text-[#64748b] hover:bg-[#f1f5f9]'
            }`}
          >
            SCRATCHPAD
          </button>
          <button
            onClick={() => setActiveTab('flashcards')}
            className={`px-3 py-1.5 rounded font-semibold transition-all ${
              activeTab === 'flashcards'
                ? 'bg-[#00236f] text-white shadow-xs'
                : 'text-[#64748b] hover:bg-[#f1f5f9]'
            }`}
          >
            FLASHCARDS ({flashcards.length})
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          {activeTab === 'timer' && (
            <div className="flex flex-col items-center justify-center gap-6 py-8">
              {/* Timer Display */}
              <div className="relative w-56 h-56 rounded-full border-4 border-[#e2e8f0] flex flex-col items-center justify-center bg-[#f8f9ff] shadow-inner">
                <span className="font-display text-5xl font-bold text-[#00236f] tracking-tight">
                  {formatTime(timerSeconds)}
                </span>
                <span className="font-mono-code text-[11px] text-[#64748b] uppercase tracking-widest mt-1">
                  {isRunning ? 'CALIBRATING FOCUS' : 'IDLE'}
                </span>
              </div>

              {/* Presets */}
              <div className="flex gap-2 font-mono-code text-xs">
                <button
                  onClick={() => handleSetPreset(25)}
                  className={`px-4 py-2 rounded-md font-semibold transition-all ${
                    timerInitial === 25 * 60
                      ? 'bg-[#00236f] text-white shadow-xs'
                      : 'bg-[#f1f5f9] text-[#64748b] hover:bg-[#e2e8f0]'
                  }`}
                >
                  25M SPRINT
                </button>
                <button
                  onClick={() => handleSetPreset(50)}
                  className={`px-4 py-2 rounded-md font-semibold transition-all ${
                    timerInitial === 50 * 60
                      ? 'bg-[#00236f] text-white shadow-xs'
                      : 'bg-[#f1f5f9] text-[#64748b] hover:bg-[#e2e8f0]'
                  }`}
                >
                  50M DEEP BLOCK
                </button>
                <button
                  onClick={() => handleSetPreset(15)}
                  className={`px-4 py-2 rounded-md font-semibold transition-all ${
                    timerInitial === 15 * 60
                      ? 'bg-[#00236f] text-white shadow-xs'
                      : 'bg-[#f1f5f9] text-[#64748b] hover:bg-[#e2e8f0]'
                  }`}
                >
                  15M REVIEW
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handleStartPause}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-md font-mono-code text-xs font-bold text-white shadow-md transition-all active:translate-y-0.5 ${
                    isRunning ? 'bg-[#b12408] hover:bg-[#991b1b]' : 'bg-[#1d4ed8] hover:bg-[#1e40af]'
                  }`}
                >
                  {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                  <span>{isRunning ? 'PAUSE SESSION' : 'START SPRINT'}</span>
                </button>
                <button
                  onClick={handleReset}
                  className="p-2.5 bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#64748b] rounded-md transition-all"
                  title="Reset Timer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {activeTab === 'scratchpad' && (
            <div className="flex flex-col gap-3 h-full">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-xs text-[#64748b] uppercase">PERSISTENT STUDY SCRATCHPAD:</span>
                <button
                  onClick={handleSaveNotesClick}
                  className="flex items-center gap-1.5 px-3 py-1 bg-[#006948] hover:bg-[#004d35] text-white rounded font-mono-code text-xs font-bold transition-all"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{saveToast ? 'SAVED!' : 'SAVE NOTES'}</span>
                </button>
              </div>
              <textarea
                value={localNotes}
                onChange={(e) => setLocalNotes(e.target.value)}
                placeholder="Record notes on IAS 38 development phase criteria, DORA Art. 28 multi-model failover, Promptfoo assertions, or broker pitch notes..."
                className="w-full flex-1 min-h-[360px] p-4 bg-[#f8f9ff] border border-[#e2e8f0] rounded-lg font-mono-code text-xs text-[#0b1c30] placeholder-[#94a3b8] focus:outline-none focus:border-[#1d4ed8]"
              />
            </div>
          )}

          {activeTab === 'flashcards' && (
            <div className="flex flex-col gap-4 py-4">
              <div className="flex items-center justify-between font-mono-code text-xs">
                <span className="text-[#64748b]">
                  {hasCards ? `CARD ${cardIndex + 1} OF ${flashcards.length}` : 'CARD 0 OF 0'}
                </span>
                {currentCard && (
                  <span className="bg-[#eff4ff] text-[#1d4ed8] px-2 py-0.5 rounded font-bold uppercase">
                    {currentCard.track}
                  </span>
                )}
              </div>

              {currentCard ? (
                <div className="p-5 bg-[#f8f9ff] border border-[#e2e8f0] rounded-lg flex flex-col gap-3 shadow-xs">
                  <span className="font-mono-code text-[10px] text-[#64748b] uppercase font-bold">QUESTION:</span>
                  <h4 className="font-display text-base font-bold text-[#00236f] leading-snug">
                    "{currentCard.question}"
                  </h4>

                  {showAnswer && (
                    <div className="pt-3 border-t border-[#e2e8f0] text-xs text-[#475569] leading-relaxed animate-in fade-in duration-200">
                      <span className="font-mono-code text-[10px] text-[#006948] font-bold block mb-1">
                        EXECUTIVE SYNTHESIS:
                      </span>
                      {currentCard.answer}
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-6 bg-[#f8f9ff] border border-dashed border-[#cbd5e1] rounded-lg text-center font-mono-code text-xs text-[#64748b]">
                  No flashcards available in this view.
                </div>
              )}

              <div className="flex items-center gap-2 font-mono-code text-xs">
                <button
                  onClick={() => setShowAnswer(!showAnswer)}
                  disabled={!hasCards}
                  className="flex-1 py-2 bg-white hover:bg-[#f1f5f9] text-[#00236f] border border-[#cbd5e1] rounded font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {showAnswer ? 'CONCEAL ANSWER' : 'REVEAL ANSWER'}
                </button>
                <button
                  onClick={() => {
                    if (!hasCards) return;
                    setShowAnswer(false);
                    setCardIndex((prev) => (prev + 1) % flashcards.length);
                  }}
                  disabled={!hasCards}
                  className="px-4 py-2 bg-[#00236f] hover:bg-[#1d4ed8] text-white rounded font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  NEXT CARD
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#e2e8f0] bg-[#f8f9ff] flex items-center justify-between font-mono-code text-xs text-[#64748b]">
          <span>AUTOSAVED TO LOCAL STORAGE</span>
          <button
            onClick={() => {
              onLogStudySession(30);
              confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
            }}
            className="text-[#1d4ed8] hover:underline font-bold"
          >
            + LOG 30M OFFLINE
          </button>
        </div>
      </div>
    </div>
  );
};
