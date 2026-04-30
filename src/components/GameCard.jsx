import { motion } from 'motion/react';
import { Play } from 'lucide-react';

export default function GameCard({ game, onClick }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      className="group relative bg-[#111] border border-white/5 rounded-2xl overflow-hidden cursor-pointer"
      onClick={() => onClick(game)}
    >
      <div className="aspect-[16/10] overflow-hidden relative">
        <img 
          src={game.thumbnail} 
          alt={game.title}
          className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform scale-75 group-hover:scale-100">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black shadow-2xl shadow-indigo-500/20">
            <Play className="w-8 h-8 fill-current translate-x-0.5" />
          </div>
        </div>

        <div className="absolute top-3 left-3">
          <span className="px-2 py-0.5 bg-indigo-500/20 backdrop-blur-md border border-indigo-500/30 rounded text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
            {game.category}
          </span>
        </div>
      </div>
      
      <div className="p-4 border-t border-white/5">
        <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors uppercase italic tracking-tight">
          {game.title}
        </h3>
        <p className="text-sm text-white/40 line-clamp-1 mt-1 font-medium">
          {game.description}
        </p>
      </div>
    </motion.div>
  );
}
