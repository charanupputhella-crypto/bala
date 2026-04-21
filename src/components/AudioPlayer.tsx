import React, { useState, useRef, useEffect } from 'react';

const TRACKS = [
  { id: 1, title: 'SYNTH_WAVE_01', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'NULL_PULSE', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: 3, title: 'FREQ_DISSONANCE', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
];

export default function AudioPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log('Autoplay blocked', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const { currentTime, duration } = audioRef.current;
      setProgress((currentTime / duration) * 100 || 0);
    }
  };

  const handleEnded = () => {
    playNext();
  };

  const playNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current && e.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickPos = (e.clientX - rect.left) / rect.width;
      audioRef.current.currentTime = clickPos * audioRef.current.duration;
    }
  };

  return (
    <div className="w-full flex flex-col font-pixel text-[10px]">
      <audio 
        ref={audioRef}
        src={TRACKS[currentTrackIndex].url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <div className="flex flex-col border border-magenta p-3 mb-6 bg-[#0a0a0a]">
         <span className="text-magenta mb-2 bg-black self-start px-2 py-1">{"<"}TARGET_STREAM{">"}</span>
         <span className="text-cyan text-sm truncate uppercase glitch-text" data-text={TRACKS[currentTrackIndex].title}>
             {TRACKS[currentTrackIndex].title}
         </span>
         <div className="flex justify-between text-cyan opacity-80 mt-2 text-[8px]">
            <span>{`[${currentTrackIndex + 1}/${TRACKS.length}]`}</span>
            <span className={isPlaying ? 'animate-pulse text-magenta' : ''}>{isPlaying ? 'TX_ACTIVE' : 'TX_IDLE'}</span>
         </div>
      </div>

      <div 
        className="w-full h-[12px] border-[2px] border-cyan bg-black mb-6 cursor-pointer relative"
        onClick={handleSeek}
      >
        <div 
          className="h-full bg-magenta transition-all duration-300 pointer-events-none"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex justify-between items-center px-2">
        <button onClick={playPrev} className="btn-glitch px-3 py-2">
          {"<<"}
        </button>
        <button 
          onClick={togglePlay} 
          className="btn-glitch px-6 py-2"
        >
          {isPlaying ? 'PAUSE' : 'PLAY'}
        </button>
        <button onClick={playNext} className="btn-glitch px-3 py-2">
          {">>"}
        </button>
      </div>
    </div>
  );
}
