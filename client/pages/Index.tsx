import { useRef } from 'react';
import Journey from './Journey';

export default function Index() {
  const audioRef = useRef<HTMLAudioElement>(null);

  return (
    // The fix: changed to min-h-screen and overflow-x-hidden
    <div className="w-full min-h-screen overflow-x-hidden bg-slate-950">
      <audio
        ref={audioRef}
        src="/music.mp3"
        loop
        preload="auto"
      />
      <Journey audioRef={audioRef} />
    </div>
  );
}