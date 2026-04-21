import AudioPlayer from './components/AudioPlayer';
import SnakeGame from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#050505] text-cyan p-4 relative overflow-hidden font-vt">
      {/* FX Overlays */}
      <div className="scanlines"></div>
      <div className="static-noise"></div>
      
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col gap-6 screen-tear pt-8">
        <header className="border-b-[4px] border-magenta pb-4 mb-4 flex flex-col md:flex-row items-center justify-between">
          <div>
            <h1 className="font-pixel text-[24px] md:text-[32px] text-cyan glitch-text" data-text="SYS.OP_NEON">SYS.OP_NEON</h1>
            <p className="text-magenta font-pixel text-[10px] mt-4 tracking-widest">V_3.1.4 // INIT_SEQUENCE</p>
          </div>
          <div className="mt-4 md:mt-0 p-2 bg-magenta text-black font-pixel text-[12px] animate-pulse uppercase">
            STATUS: ENCRYPTED
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-8">
          <section className="container-glitch p-6 relative">
             <div className="absolute top-[-10px] left-4 bg-[#050505] px-2 text-cyan font-pixel text-[10px]">
               EXEC: VIRTUAL_SNAKE.EXE
             </div>
             <SnakeGame />
          </section>

          <aside className="flex flex-col gap-8">
             <div className="container-glitch p-6 relative">
                 <div className="absolute top-[-10px] left-4 bg-[#050505] px-2 text-magenta font-pixel text-[10px]">
                   DATALINK: AUDIO_STREAM
                 </div>
                 <AudioPlayer />
             </div>
             
             <div className="container-glitch p-6 relative">
                 <div className="absolute top-[-10px] left-4 bg-[#050505] px-2 text-magenta font-pixel text-[10px]">
                   SYS_DIAGNOSTICS
                 </div>
                 <div className="text-[16px] leading-relaxed">
                    <p className="text-cyan mb-2">{">"} UPLINK_ESTABLISHED...</p>
                    <p className="text-magenta mb-2">{">"} MEMORY_CORRUPTION_DETECTED</p>
                    <p className="text-cyan mb-2">{">"} INPUT_REQ: W,A,S,D / ARROWS</p>
                    <p className="text-cyan animate-pulse">{">"} AWAITING_OPERATOR_ACTION_</p>
                 </div>
             </div>
          </aside>
        </main>
      </div>
    </div>
  );
}
