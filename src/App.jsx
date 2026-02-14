import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DateManager } from './utils/dateManager';
import { StorageManager } from './utils/storageManager';
import { getTodayChallenge } from './data/challenges';
import ChallengeCard from './components/ChallengeCard';
import SuccessModal from './components/SuccessModal';
import StatsPanel from './components/StatsPanel';
import Header from './components/Header';
import './App.css';

function App() {
  const [stats, setStats] = useState(null);
  const [challenge, setChallenge] = useState(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [streakStatus, setStreakStatus] = useState(null);

  // Inicializar app
  useEffect(() => {
    // Actualizar racha si se rompió
    StorageManager.updateStreakIfBroken();
    
    // Cargar estado
    const currentStats = StorageManager.getStats();
    setStats(currentStats);
    
    // Cargar reto del día
    const dayNumber = DateManager.getDayNumber();
    const todayChallenge = getTodayChallenge(dayNumber);
    setChallenge(todayChallenge);
    
    // Verificar si ya está completado
    const completed = StorageManager.isTodayComplete();
    setIsCompleted(completed);
    
    // Verificar estado de racha
    const status = DateManager.getStreakStatus(currentStats.lastCompleted);
    setStreakStatus(status);
  }, []);

  // Manejar respuesta correcta
  const handleSuccess = () => {
    const success = StorageManager.markTodayComplete();
    
    if (success) {
      setIsCompleted(true);
      setShowSuccess(true);
      
      // Actualizar stats
      const newStats = StorageManager.getStats();
      setStats(newStats);
      
      // Cerrar modal después de 3 segundos
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  if (!stats || !challenge) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-4 border-accent-primary border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-900 text-white font-body">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-tertiary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <Header 
          currentStreak={stats.currentStreak} 
          maxStreak={stats.maxStreak}
        />

        <main className="container mx-auto px-4 py-8 max-w-4xl">
          {/* Date & Status */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <p className="text-accent-primary font-display text-sm tracking-wider uppercase mb-2">
              {DateManager.getDayOfWeek()}
            </p>
            <h2 className="text-2xl md:text-3xl font-light text-gray-300">
              {DateManager.getReadableDate()}
            </h2>
            
            {/* Streak Status Indicator */}
            {streakStatus && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-700/50 border border-dark-600"
              >
                {streakStatus.status === 'completed' && (
                  <>
                    <span className="text-success">✓</span>
                    <span className="text-sm text-gray-400">Completado hoy</span>
                  </>
                )}
                {streakStatus.status === 'active' && (
                  <>
                    <span className="text-accent-primary animate-pulse">🔥</span>
                    <span className="text-sm text-gray-400">¡Mantén tu racha!</span>
                  </>
                )}
                {streakStatus.status === 'broken' && stats.currentStreak === 0 && (
                  <>
                    <span className="text-gray-500">○</span>
                    <span className="text-sm text-gray-400">Comienza tu racha</span>
                  </>
                )}
              </motion.div>
            )}
          </motion.div>

          {/* Main Challenge Card */}
          <ChallengeCard
            challenge={challenge}
            isCompleted={isCompleted}
            onSuccess={handleSuccess}
          />

          {/* Stats Panel */}
          <StatsPanel stats={stats} />
        </main>

        {/* Footer */}
        <footer className="text-center py-8 text-gray-500 text-sm">
          <p>365 Challenge • Un enigma cada día</p>
          <p className="mt-2 text-xs">
            Día #{DateManager.getDayNumber()} desde el inicio
          </p>
        </footer>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <SuccessModal 
            streak={stats.currentStreak}
            onClose={() => setShowSuccess(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
