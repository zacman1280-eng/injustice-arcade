import React from 'react';
import { ArrowLeft, Maximize, RotateCcw, Share2, Info } from 'lucide-react';
import { motion } from 'motion/react';

export default function GamePlayer({ game, onBack }) {
  const handleReload = () => {
    const iframe = document.getElementById('game-iframe');
    if (iframe) iframe.src = game.iframeUrl;
  };

  const handleFullscreen = () => {
    const iframe = document.getElementById('game-iframe');
    if (iframe?.requestFullscreen) {
      iframe.requestFullscreen();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-[calc(100vh-4rem)] bg-black p-4 md:p-8"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-white/60 hover:text-white transition-colors w-fit group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-bold uppercase tracking-widest">Back to Hall</span>
        </button>

        <div className="relative aspect-video w-full bg-[#050505] rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-indigo-500/5">
          <iframe
            id="game-iframe"
            src={game.iframeUrl}
            className="w-full h-full border-none"
            allowFullScreen
            title={game.title}
          />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-8 bg-[#111] rounded-3xl border border-white/5">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">
                {game.title}
              </h2>
              <span className="px-2 py-0.5 bg-indigo-500/20 border border-indigo-500/30 rounded text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
                {game.category}
              </span>
            </div>
            <p className="text-white/60 leading-relaxed font-medium">
              {game.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ActionButton icon={<RotateCcw className="w-4 h-4" />} label="Reload" onClick={handleReload} />
            <ActionButton icon={<Maximize className="w-4 h-4" />} label="Fullscreen" onClick={handleFullscreen} />
            <ActionButton icon={<Share2 className="w-4 h-4" />} label="Share" onClick={() => {}} />
            <ActionButton icon={<Info className="w-4 h-4" />} label="Info" onClick={() => {}} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ActionButton({ icon, label, onClick }) {
  return (
    <button 
      onClick={onClick}
      className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white/80 hover:text-white transition-all group"
    >
      {icon}
      <span className="text-xs font-bold uppercase tracking-widest opacity-60 group-hover:opacity-100">{label}</span>
    </button>
  );
}
