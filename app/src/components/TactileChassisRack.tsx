import React, { useState, useEffect } from 'react';
import type { Flashcard } from '../types';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  AlertTriangle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface TactileChassisRackProps {
  flashcards: Flashcard[];
  onLogStudySession: (minutes: number) => void;
  onTriggerChaos: (type: string, desc: string) => void;
}

export const TactileChassisRack: React.FC<TactileChassisRackProps> = ({
  flashcards,
  onLogStudySession,
  onTriggerChaos,
}) => {
  // Focus Timer state
  const [selectedDuration, setSelectedDuration] = useState<number>(50); // minutes
  const [secondsRemaining, setSecondsRemaining] = useState<number>(50 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  // Hardware switches state
  const [telemetryArmed, setTelemetryArmed] = useState<boolean>(true);
  const [failoverActive, setFailoverActive] = useState<boolean>(true);
  const [ias38Engaged, setIas38Engaged] = useState<boolean>(true);

  // Flashcards state
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState<boolean>(false);

  // Timer interval
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isRunning) {
      interval = setInterval(() => {
        setSecondsRemaining((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            onLogStudySession(selectedDuration);
            confetti({ particleCount: 70, spread: 60, origin: { y: 0.8 } });
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, selectedDuration, onLogStudySession]);

  const handleSelectDuration = (mins: number) => {
    setIsRunning(false);
    setSelectedDuration(mins);
    setSecondsRemaining(mins * 60);
  };

  const handleResetTimer = () => {
    setIsRunning(false);
    setSecondsRemaining(selectedDuration * 60);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // SVG Gauge calculations (radius 42, circumference ~ 263.89)
  const totalSeconds = selectedDuration * 60;
  const progressRatio = totalSeconds > 0 ? (totalSeconds - secondsRemaining) / totalSeconds : 0;
  const strokeDashoffset = 263.89 * (1 - progressRatio);

  const hasCards = Boolean(flashcards && flashcards.length > 0);
  const activeCard = hasCards ? (flashcards[activeCardIndex] || flashcards[0]) : null;

  return (
    <div className="w-full bg-white border border-[#e2e8f0] rounded-lg shadow-[0_1px_4px_rgba(11,28,48,0.03)] p-4 sm:p-5 flex flex-col gap-4 relative">
      {/* Vitsoe Rack Screws Top Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-[#f1f5f9]">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#e2e8f0] border border-[#cbd5e1] flex items-center justify-center">
            <div className="w-1.5 h-0.5 bg-[#64748b]"></div>
          </div>
          <span className="font-mono-code text-[11px] font-bold text-[#00236f] uppercase tracking-wider">
            RACK-01 PHYSICAL CHASSIS
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-mono-code text-[10px] text-[#64748b]">DIN EN 60715</span>
          <div className="w-3 h-3 rounded-full bg-[#e2e8f0] border border-[#cbd5e1] flex items-center justify-center">
            <div className="w-1.5 h-0.5 bg-[#64748b]"></div>
          </div>
        </div>
      </div>

      {/* MODULE A: Hardware Actuation Bus */}
      <div className="flex flex-col gap-2">
        <span className="font-mono-code text-[10px] text-[#64748b] uppercase tracking-wider font-semibold">
          HARDWARE ACTUATION BUS
        </span>
        <div className="space-y-1.5">
          {/* Switch 1: Telemetry Bus */}
          <div className="flex items-center justify-between p-2.5 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md">
            <div className="flex items-center gap-2 font-mono-code text-xs">
              <span className={`w-2 h-2 rounded-full ${telemetryArmed ? 'bg-[#10b981] animate-pulse' : 'bg-[#94a3b8]'}`}></span>
              <span className="font-bold text-[#00236f]">TELEMETRY BUS</span>
            </div>
            <button
              onClick={() => setTelemetryArmed(!telemetryArmed)}
              className={`px-3 py-1 font-mono-code text-[11px] font-bold rounded transition-all active:scale-95 ${
                telemetryArmed ? 'bg-[#00236f] text-white shadow-xs' : 'bg-[#e2e8f0] text-[#64748b]'
              }`}
            >
              {telemetryArmed ? 'ARMED' : 'DISARMED'}
            </button>
          </div>

          {/* Switch 2: Failover Cluster */}
          <div className="flex items-center justify-between p-2.5 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md">
            <div className="flex items-center gap-2 font-mono-code text-xs">
              <span className={`w-2 h-2 rounded-full ${failoverActive ? 'bg-[#10b981]' : 'bg-[#94a3b8]'}`}></span>
              <span className="font-bold text-[#00236f]">FAILOVER CLUSTER</span>
            </div>
            <button
              onClick={() => setFailoverActive(!failoverActive)}
              className={`px-3 py-1 font-mono-code text-[11px] font-bold rounded transition-all active:scale-95 ${
                failoverActive ? 'bg-[#006948] text-white shadow-xs' : 'bg-[#e2e8f0] text-[#64748b]'
              }`}
            >
              {failoverActive ? 'ACTIVE' : 'STANDBY'}
            </button>
          </div>

          {/* Switch 3: IAS 38 Auto-Cap */}
          <div className="flex items-center justify-between p-2.5 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md">
            <div className="flex items-center gap-2 font-mono-code text-xs">
              <span className={`w-2 h-2 rounded-full ${ias38Engaged ? 'bg-[#fd651e]' : 'bg-[#94a3b8]'}`}></span>
              <span className="font-bold text-[#00236f]">IAS 38 AUTO-CAP</span>
            </div>
            <button
              onClick={() => setIas38Engaged(!ias38Engaged)}
              className={`px-3 py-1 font-mono-code text-[11px] font-bold rounded transition-all active:scale-95 ${
                ias38Engaged ? 'bg-[#fd651e] text-white shadow-xs' : 'bg-[#e2e8f0] text-[#64748b]'
              }`}
            >
              {ias38Engaged ? 'ENGAGED' : 'BYPASSED'}
            </button>
          </div>
        </div>
      </div>

      {/* MODULE B: Rotary Pomodoro Focus Dial */}
      <div className="p-4 bg-[#f8f9ff] border border-[#e2e8f0] rounded-lg flex flex-col items-center gap-3">
        <div className="w-full flex items-center justify-between font-mono-code text-[11px]">
          <span className="text-[#64748b] uppercase tracking-wider font-semibold">POMODORO FOCUS DIAL</span>
          <span className="text-[#1d4ed8] font-bold">{selectedDuration}M BLOCK</span>
        </div>

        {/* Circular SVG Gauge */}
        <div className="relative w-36 h-36 flex items-center justify-center my-1">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" fill="none" stroke="#e2e8f0" strokeWidth="6" />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#1d4ed8"
              strokeWidth="6"
              strokeDasharray="263.89"
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-300"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-display text-2xl font-bold text-[#00236f] tracking-tight">
              {formatTime(secondsRemaining)}
            </span>
            <span className="font-mono-code text-[9px] text-[#64748b] uppercase tracking-widest mt-0.5">
              {isRunning ? 'CALIBRATING' : 'IDLE'}
            </span>
          </div>
        </div>

        {/* Duration Selectors */}
        <div className="grid grid-cols-2 gap-2 w-full font-mono-code text-xs">
          <button
            onClick={() => handleSelectDuration(25)}
            className={`py-1.5 px-2 rounded font-semibold transition-all ${
              selectedDuration === 25
                ? 'bg-[#00236f] text-white shadow-xs'
                : 'bg-white border border-[#e2e8f0] text-[#64748b] hover:border-[#1d4ed8]'
            }`}
          >
            25M SPRINT
          </button>
          <button
            onClick={() => handleSelectDuration(50)}
            className={`py-1.5 px-2 rounded font-semibold transition-all ${
              selectedDuration === 50
                ? 'bg-[#00236f] text-white shadow-xs'
                : 'bg-white border border-[#e2e8f0] text-[#64748b] hover:border-[#1d4ed8]'
            }`}
          >
            50M DEEP BLOCK
          </button>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 w-full pt-1">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded font-mono-code text-xs font-bold text-white transition-all shadow-xs active:translate-y-0.5 ${
              isRunning ? 'bg-[#b12408] hover:bg-[#991b1b]' : 'bg-[#006948] hover:bg-[#004d35]'
            }`}
          >
            {isRunning ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>PAUSE</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>START TIMER</span>
              </>
            )}
          </button>
          <button
            onClick={handleResetTimer}
            className="p-2 bg-white hover:bg-[#e2e8f0] text-[#64748b] border border-[#e2e8f0] rounded shadow-xs transition-all"
            title="Reset Timer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* MODULE C: Emergency Chaos Injection Button */}
      <div className="p-3.5 bg-[#fff7ed] border border-[#ffedd5] rounded-lg flex flex-col gap-2">
        <div className="flex items-center justify-between font-mono-code text-[11px]">
          <span className="text-[#b45309] font-bold flex items-center gap-1.5 uppercase">
            <AlertTriangle className="w-3.5 h-3.5 text-[#fd651e]" />
            CHAOS INJECTION BANK
          </span>
          <span className="text-[#fd651e] font-semibold bg-white px-1.5 py-0.2 rounded border border-[#fed7aa] text-[10px]">
            HATCH: ARMED
          </span>
        </div>
        <p className="text-xs text-[#78350f] leading-snug">
          Simulate prompt poisoning, context cliffs, or latency stalls to verify DORA Art. 28 failover.
        </p>
        <button
          onClick={() => onTriggerChaos('JAILBREAK_SPOOF', 'Triggered adversarial prompt poisoning vector to test safety gate')}
          className="w-full py-2 bg-[#fd651e] hover:bg-[#ea580c] text-white font-mono-code text-xs font-bold uppercase rounded shadow-xs active:translate-y-0.5 transition-all mt-1"
        >
          TRIGGER JAILBREAK SPOOF
        </button>
      </div>

      {/* MODULE D: Active Flashcard Drill */}
      <div className="p-3.5 bg-[#f8f9ff] border border-[#e2e8f0] rounded-lg flex flex-col gap-2">
        <div className="flex items-center justify-between font-mono-code text-[11px]">
          <span className="text-[#64748b] uppercase tracking-wider font-semibold">ACTIVE FLASHCARD DRILL</span>
          <span className="text-[#1d4ed8] font-bold">
            {hasCards ? `CARD ${activeCardIndex + 1} OF ${flashcards.length}` : 'CARD 0 OF 0'}
          </span>
        </div>

        {activeCard ? (
          <div className="p-3 bg-white border border-[#e2e8f0] rounded-md flex flex-col gap-2 shadow-2xs">
            <span className="font-mono-code text-[10px] text-[#1d4ed8] font-bold uppercase">
              {activeCard.track} // CONTEXT: {activeCard.executiveContext}
            </span>
            <p className="font-display text-xs font-bold text-[#00236f] leading-snug">
              "{activeCard.question}"
            </p>

            {isAnswerRevealed && (
              <div className="pt-2 border-t border-[#f1f5f9] text-xs text-[#475569] leading-relaxed animate-in fade-in duration-200">
                <span className="font-mono-code text-[10px] text-[#006948] font-bold block mb-1">
                  VERIFIED SYNTHESIS:
                </span>
                {activeCard.answer}
              </div>
            )}
          </div>
        ) : (
          <div className="p-4 bg-[#f8f9ff] border border-dashed border-[#cbd5e1] rounded-md text-center">
            <p className="text-xs text-[#64748b] font-mono-code">No flashcards loaded in current deck.</p>
          </div>
        )}

        <div className="flex items-center gap-2 pt-1 font-mono-code text-xs">
          <button
            onClick={() => setIsAnswerRevealed(!isAnswerRevealed)}
            disabled={!hasCards}
            className="flex-1 py-1.5 bg-white hover:bg-[#f1f5f9] text-[#00236f] border border-[#cbd5e1] rounded font-semibold transition-all active:translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAnswerRevealed ? 'CONCEAL SYNTHESIS' : 'REVEAL SYNTHESIS'}
          </button>
          <button
            onClick={() => {
              if (!hasCards) return;
              setIsAnswerRevealed(false);
              setActiveCardIndex((prev) => (prev + 1) % flashcards.length);
            }}
            disabled={!hasCards}
            className="px-3 py-1.5 bg-[#00236f] hover:bg-[#1d4ed8] text-white rounded font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            NEXT
          </button>
        </div>
      </div>
    </div>
  );
};
