import { Search, Gamepad2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar({ searchQuery, setSearchQuery, onHomeClick }) {
  return (
    <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <motion.div 
          onClick={onHomeClick}
          className="flex items-center gap-2 cursor-pointer group"
          whileHover={{ scale: 1.02 }}
        >
          <div className="p-2 bg-indigo-600 rounded-lg group-hover:bg-indigo-500 transition-colors">
            <Gamepad2 className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white uppercase italic">
            Injustice<span className="text-indigo-500">Arcade</span>
          </span>
        </motion.div>

        <div className="relative flex-1 max-w-md hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            type="text"
            placeholder="Search games..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all shadow-inner"
          />
        </div>

        <div className="flex items-center gap-6">
          <button className="text-sm font-medium text-white/60 hover:text-white transition-colors">Browse</button>
          <button className="text-sm font-medium text-white/60 hover:text-white transition-colors">Top Rated</button>
          <button className="px-4 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-white/90 transition-all">
            Join Community
          </button>
        </div>
      </div>
    </nav>
  );
}
