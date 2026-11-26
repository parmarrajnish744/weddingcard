import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

export interface MusicPlayerProps {
  className?: string;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ className = '' }) => {
  const { t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef<number>(0);

  // Traditional Raga Bhupali/Kalyan auspicious scale frequencies in Hz
  // Sa (C4 ~261.63), Re (D4 ~293.66), Ga (E4 ~329.63), Pa (G4 ~392.00), Dha (A4 ~440.00), Sa' (C5 ~523.25)
  const ragaNotes = [
    261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 293.66,
    261.63, 329.63, 392.0, 523.25, 392.0, 329.63,
  ];

  const playShehnaiNote = useCallback((freq: number, duration = 0.55) => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const now = ctx.currentTime;

    // Dual oscillator for rich Shehnai / Reeds timbre
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    // Sawtooth + Triangle gives rich reedy Shehnai / Shenai sound
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 1.003, now); // subtle chorus detune

    // Warm resonant bandpass filter characteristic of wooden Shehnai pipe
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(freq * 1.8, now);
    filter.Q.setValueAtTime(3.0, now);

    // Envelope
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.045, now + 0.08); // gentle soft attack
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration); // smooth decay

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
  }, []);

  const startMusicLoop = useCallback(() => {
    if (typeof window === 'undefined') return;

    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }

    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }

    stepRef.current = 0;
    const tick = () => {
      const freq = ragaNotes[stepRef.current % ragaNotes.length];
      playShehnaiNote(freq, 0.65);
      stepRef.current = (stepRef.current + 1) % ragaNotes.length;
      timerRef.current = window.setTimeout(tick, 620);
    };

    tick();
  }, [playShehnaiNote]);

  const stopMusicLoop = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
      audioCtxRef.current.suspend();
    }
  }, []);

  const toggleMusic = useCallback(() => {
    if (isPlaying) {
      stopMusicLoop();
      setIsPlaying(false);
    } else {
      startMusicLoop();
      setIsPlaying(true);
    }
  }, [isPlaying, startMusicLoop, stopMusicLoop]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <div className={`music-player-container inline-flex items-center ${className}`}>
      <button
        type="button"
        onClick={toggleMusic}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-serif border transition-all cursor-pointer shadow-sm select-none ${
          isPlaying
            ? 'bg-[#F8DCE5] text-[#8C1D38] border-[#D6B36A] ring-2 ring-[#D6B36A]/40'
            : 'bg-[#FFF9F0] text-[#604B50] border-[#D6B36A]/60 hover:bg-[#FFF3F6]'
        }`}
        title={isPlaying ? t.common.musicPause : t.common.musicPlay}
        aria-label={t.common.musicAria}
        aria-pressed={isPlaying}
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-3.5 h-3.5 text-[#8C1D38] animate-pulse" />
            <span className="hidden sm:inline font-medium text-[11px] tracking-wide">
              {t.common.musicPause}
            </span>
            <span className="flex items-end gap-0.5 h-3 ml-0.5">
              <span className="w-0.5 bg-[#8C1D38] h-full animate-[pulse_0.6s_ease-in-out_infinite]" />
              <span className="w-0.5 bg-[#D6B36A] h-2/3 animate-[pulse_0.8s_ease-in-out_infinite]" />
              <span className="w-0.5 bg-[#8C1D38] h-4/5 animate-[pulse_0.5s_ease-in-out_infinite]" />
            </span>
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5 text-[#A9823D]" />
            <span className="hidden sm:inline font-medium text-[11px] tracking-wide text-[#604B50]">
              {t.common.musicPlay}
            </span>
          </>
        )}
      </button>
    </div>
  );
};
