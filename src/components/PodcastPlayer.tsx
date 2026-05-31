import React, { useState, useEffect, useRef } from "react";
import { PODCAST_EPISODES } from "../data";
import { PodcastEpisode } from "../types";
import { Play, Pause, Headphones, Calendar, Clock, Sparkles, CheckCircle2, ChevronRight, Volume2, SkipForward, SkipBack } from "lucide-react";

export default function PodcastPlayer() {
  const [selectedEpisode, setSelectedEpisode] = useState<PodcastEpisode>(PODCAST_EPISODES[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(12); // Simulated timeline progress percent
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(86); // Simulated current time (1:26)
  const [volume, setVolume] = useState<number>(80);
  const playIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Simulated audio player timer logic
  useEffect(() => {
    if (isPlaying) {
      playIntervalRef.current = setInterval(() => {
        setCurrentTimeSec((prev) => {
          const nextVal = prev + 1;
          // Parse duration (e.g., "24:18")
          const [minStr, secStr] = selectedEpisode.duration.split(":");
          const totalSec = parseInt(minStr) * 60 + parseInt(secStr);
          if (nextVal >= totalSec) {
            setIsPlaying(false);
            return 0;
          }
          setProgress((nextVal / totalSec) * 100);
          return nextVal;
        });
      }, 1000);
    } else {
      if (playIntervalRef.current) {
        clearInterval(playIntervalRef.current);
      }
    }

    return () => {
      if (playIntervalRef.current) clearInterval(playIntervalRef.current);
    };
  }, [isPlaying, selectedEpisode]);

  const handleEpisodeSelect = (episode: PodcastEpisode) => {
    setSelectedEpisode(episode);
    setIsPlaying(false);
    setProgress(0);
    setCurrentTimeSec(0);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseInt(e.target.value);
    setProgress(newProgress);
    const [minStr, secStr] = selectedEpisode.duration.split(":");
    const totalSec = parseInt(minStr) * 60 + parseInt(secStr);
    setCurrentTimeSec(Math.floor((newProgress / 100) * totalSec));
  };

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="space-y-8">
      {/* Editorial Podcast Intro Cover Banner */}
      <div className="relative rounded-2xl overflow-hidden bg-white border border-slate-200 p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 shadow-sm">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(79,70,229,0.04),transparent_50%)] pointer-events-none" />
        
        {/* Album Cover Art */}
        <div className="relative h-40 w-40 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-700 to-indigo-900 flex flex-col justify-between p-4 shadow-xl shadow-indigo-900/10 shrink-0 select-none">
          <div className="flex justify-between items-start">
            <span className="text-[10px] bg-white/20 text-indigo-100 px-2.5 py-0.5 rounded-full backdrop-blur-sm font-semibold tracking-wider font-mono">
              PODCAST
            </span>
            <Headphones className="h-4 w-4 text-white" />
          </div>
          <div>
            <span className="text-indigo-200 font-mono text-[9px] uppercase tracking-widest block font-bold leading-none">
              The Clarity
            </span>
            <span className="text-white font-sans text-lg font-black tracking-tight block leading-tight">
              You Deserve
            </span>
          </div>
          <div className="flex justify-between items-center text-[8px] text-white/80 font-semibold font-mono">
            <span>BK FOUNDATION</span>
            <span>VOL. 01</span>
          </div>
        </div>

        {/* Banner Details */}
        <div className="flex-1 text-center md:text-left space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-mono font-medium">
            <Sparkles className="h-3.5 w-3.5 text-indigo-650 animate-pulse" />
            <span>A Profound Promise of Personal Breakthrough</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 font-sans">
            "The Clarity You Deserve" Podcast
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm max-w-2xl leading-relaxed">
            Our specialized series is designed to dismantle choices paralysis, clarify muddy thoughts, end chronic overthinking, and release you from feeling stuck. 
            <span className="text-indigo-600 font-semibold"> If you must... listen to this conversation.</span> Your future survival skills begin with a clear mindset.
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-mono text-slate-500 mt-2">
            <span>Hosted by: <strong className="text-slate-800 font-semibold">Mr. Bassajja Karim</strong></span>
            <span className="h-3 w-[1px] bg-slate-200" />
            <span>Format: <strong className="text-slate-800 font-semibold">Mindset Catalyst Sessions</strong></span>
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout (Active Player Left, Selection List Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Dynamic Interactive player (Left Column: 5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-5 relative overflow-hidden flex flex-col justify-between h-full shadow-sm">
            <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-indigo-600 via-indigo-500 to-transparent" />
            
            {/* Header section of player */}
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wide">
                Now Playing: Session {selectedEpisode.episodeNumber}
              </span>
              <span className="flex items-center gap-1.5 text-[10px] uppercase font-mono text-emerald-600 font-bold">
                <span className={`h-1.5 w-1.5 rounded-full bg-emerald-550 ${isPlaying ? "animate-ping" : ""}`} />
                {isPlaying ? "Streaming" : "Ready"}
              </span>
            </div>

            {/* Episode Title on Player */}
            <div className="space-y-1.5">
              <h3 className="text-lg font-bold text-slate-950 tracking-tight leading-snug line-clamp-2">
                {selectedEpisode.title}
              </h3>
              <p className="text-slate-600 text-xs line-clamp-3 leading-relaxed">
                {selectedEpisode.description}
              </p>
            </div>

            {/* Simulated Animated Pulse Waveform */}
            <div className="py-4 flex items-center justify-between gap-1 h-14 bg-slate-50 px-3 rounded-xl border border-slate-100 select-none">
              {[12, 24, 18, 42, 60, 48, 32, 28, 48, 62, 85, 96, 60, 45, 30, 18, 24, 40, 56, 72, 80, 52, 36, 12, 18, 28, 48, 64, 40, 24, 32, 50].map((h, idx) => {
                // Generate slightly random scales if playing for action feedback
                const animateHeight = isPlaying 
                  ? Math.min(100, Math.max(10, h * (0.6 + Math.random() * 0.8))) 
                  : Math.max(12, h * 0.3);
                return (
                  <div
                    key={idx}
                    style={{ height: `${animateHeight}%` }}
                    className={`w-1 rounded-full transition-all duration-300 ${
                      isPlaying 
                        ? "bg-gradient-to-t from-indigo-600 to-indigo-450" 
                        : "bg-slate-300"
                    }`}
                  />
                );
              })}
            </div>

            {/* Timeline Controls */}
            <div className="space-y-2">
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={handleProgressChange}
                className="w-full accent-indigo-600 bg-slate-200 h-1 rounded-lg cursor-pointer transition-all"
              />
              <div className="flex justify-between items-center text-xs font-mono text-slate-500">
                <span>{formatTime(currentTimeSec)}</span>
                <span>{selectedEpisode.duration}</span>
              </div>
            </div>

            {/* Controls Bar */}
            <div className="flex items-center justify-between pt-1">
              {/* Volume sliders */}
              <div className="flex items-center gap-2 group w-24">
                <Volume2 className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(e) => setVolume(parseInt(e.target.value))}
                  className="w-16 accent-indigo-400 bg-slate-200 h-1 rounded-lg cursor-pointer"
                />
              </div>

              {/* Central Trigger Actions */}
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => handleEpisodeSelect(PODCAST_EPISODES[Math.max(0, PODCAST_EPISODES.indexOf(selectedEpisode) - 1)])}
                  disabled={PODCAST_EPISODES.indexOf(selectedEpisode) === 0}
                  className="p-1 rounded text-slate-400 hover:text-slate-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <SkipBack className="h-5 w-5" />
                </button>
                <button
                  id="podcast-play-btn"
                  onClick={togglePlay}
                  className="h-12 w-12 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-md hover:bg-indigo-700 hover:scale-105 active:scale-95 transition-all text-center font-bold cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="h-5 w-5 fill-white stroke-white" />
                  ) : (
                    <Play className="h-5 w-5 fill-white stroke-white translate-x-0.5" />
                  )}
                </button>
                <button 
                  onClick={() => handleEpisodeSelect(PODCAST_EPISODES[Math.min(PODCAST_EPISODES.length - 1, PODCAST_EPISODES.indexOf(selectedEpisode) + 1)])}
                  disabled={PODCAST_EPISODES.indexOf(selectedEpisode) === PODCAST_EPISODES.length - 1}
                  className="p-1 rounded text-slate-400 hover:text-slate-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <SkipForward className="h-5 w-5" />
                </button>
              </div>

              {/* Quick speed tag */}
              <div className="text-xs font-mono text-slate-500 bg-slate-50 px-2 py-0.5 rounded border border-slate-200">
                1.0x
              </div>
            </div>
          </div>
        </div>

        {/* Episode Content details & list selection (Right Column: 7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Active Overthinking Combat Block */}
          <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 flex flex-col justify-center shadow-sm">
            <h4 className="text-indigo-750 text-xs uppercase font-mono font-bold tracking-widest flex items-center gap-1.5 mb-1.5">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              Overthinking Combat Tip
            </h4>
            <p className="text-slate-700 text-xs sm:text-sm italic leading-relaxed">
              "{selectedEpisode.overthinkingCombatTip}"
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-slate-500 font-mono text-xs uppercase tracking-wider font-bold">
              Key Breakthrough Takeaways:
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {selectedEpisode.keyTakeaways.map((takeaway, idx) => (
                <li key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200 text-slate-705 text-xs leading-normal shadow-sm">
                  <CheckCircle2 className="h-4 w-4 text-emerald-505 shrink-0 mt-0.5" />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Episode Selection List */}
          <div className="space-y-3">
            <h3 className="text-slate-500 font-mono text-xs uppercase tracking-wider font-bold">
              All Available Conversations:
            </h3>
            <div className="space-y-2">
              {PODCAST_EPISODES.map((ep) => {
                const isCurrent = ep.id === selectedEpisode.id;
                return (
                  <button
                    key={ep.id}
                    id={`podcast-ep-item-${ep.id}`}
                    onClick={() => handleEpisodeSelect(ep)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-4 cursor-pointer group ${
                      isCurrent
                        ? "bg-indigo-50/50 border-indigo-500/30 shadow-sm"
                        : "bg-white border-slate-205 hover:bg-slate-50 hover:border-slate-300 shadow-sm"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Left Number Tag */}
                      <span className={`text-sm font-mono font-extrabold w-6 text-center ${isCurrent ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"}`}>
                        {ep.episodeNumber.toString().padStart(2, "0")}
                      </span>
                      {/* Info Area */}
                      <div>
                        <h4 className={`text-sm font-bold tracking-tight transition-colors ${isCurrent ? "text-indigo-900" : "text-slate-805 group-hover:text-indigo-600"}`}>
                          {ep.title}
                        </h4>
                        <div className="flex items-center gap-3 text-[11px] text-slate-500 font-mono mt-1">
                          <span className="flex items-center gap-1"><Clock className="h-3 w-3 text-slate-400" /> {ep.duration}</span>
                          <span className="h-2 w-[1px] bg-slate-200" />
                          <span className="flex items-center gap-1"><Calendar className="h-3 w-3 text-slate-400" /> {ep.publishDate}</span>
                        </div>
                      </div>
                    </div>

                    {/* Right Icon indicator */}
                    <div className={`h-8 w-8 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                      isCurrent 
                        ? "bg-indigo-600 border-indigo-600 text-white shadow-sm" 
                        : "border-slate-200 bg-white text-slate-400 group-hover:border-slate-300 group-hover:text-slate-600"
                    }`}>
                      {isCurrent && isPlaying ? (
                        <Pause className="h-3.5 w-3.5 fill-current" />
                      ) : (
                        <Play className="h-3.5 w-3.5 fill-current translate-x-0.5" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
