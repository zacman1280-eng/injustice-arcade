import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import GameCard from './components/GameCard';
import GamePlayer from './components/GamePlayer';
import gamesData from './data/games.json';

export default function App() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGames = useMemo(() => {
    return gamesData.filter(game => 
      game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleHomeClick = () => {
    setSelectedGame(null);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-indigo-500 selection:text-white font-sans antialiased">
      <Navbar 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        onHomeClick={handleHomeClick} 
      />

      <main className="relative">
        <AnimatePresence mode="wait">
          {selectedGame ? (
            <GamePlayer 
              game={selectedGame} 
              onBack={() => setSelectedGame(null)} 
            />
          ) : (
            <motion.div
              key="hall"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-6 py-12"
            >
              {/* Hero Section */}
              <div className="mb-16 text-center">
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-5xl md:text-8xl font-black uppercase tracking-tighter italic mb-4"
                >
                  Enter the <span className="text-indigo-500">Arcade</span>
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-white/40 text-lg md:text-xl font-medium max-w-2xl mx-auto"
                >
                  Unblocked web games curated for high performance. No delays, no limits, just play.
                </motion.p>
              </div>

              {/* Category Filters */}
              <div className="flex flex-wrap justify-center gap-3 mb-12">
                {['All', 'Classic', 'Puzzle', 'Arcade', 'Action', 'Strategy'].map((cat, i) => (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    key={cat}
                    className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-white/10 hover:border-white/20 transition-all text-white/60 hover:text-white"
                  >
                    {cat}
                  </motion.button>
                ))}
              </div>

              {/* Game Grid */}
              {filteredGames.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredGames.map((game) => (
                    <GameCard 
                      key={game.id} 
                      game={game} 
                      onClick={(g) => setSelectedGame(g)} 
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-24 border border-dashed border-white/10 rounded-3xl bg-white/5">
                  <p className="text-white/40 font-bold uppercase tracking-widest">No games found matches your search.</p>
                </div>
              )}

              {/* Footer */}
              <footer className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-sm font-bold uppercase tracking-widest text-white/20">
                  © 2026 NOVA GAMES PORTAL
                </div>
                <div className="flex gap-8">
                  <a href="#" className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-indigo-400 transition-colors">Privacy</a>
                  <a href="#" className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-indigo-400 transition-colors">Terms</a>
                  <a href="#" className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-indigo-400 transition-colors">Discord</a>
                </div>
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
