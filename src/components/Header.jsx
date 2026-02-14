import { motion } from 'framer-motion';

function Header({ currentStreak, maxStreak }) {
  const progress = (currentStreak / 365) * 100;

  return (
    <header className="border-b border-dark-700 bg-dark-800/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="text-4xl">🔥</div>
            <div>
              <h1 className="text-2xl font-display font-bold text-accent-primary">
                365
              </h1>
              <p className="text-xs text-gray-500 uppercase tracking-wider">
                Challenge
              </p>
            </div>
          </motion.div>

          {/* Streak Counter */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-right"
          >
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-display font-bold text-accent-primary">
                {currentStreak}
              </span>
              <span className="text-gray-500 text-sm">/365</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Racha actual
            </p>
            {maxStreak > 0 && (
              <p className="text-xs text-accent-secondary mt-1">
                Mejor: {maxStreak} días
              </p>
            )}
          </motion.div>
        </div>

        {/* Progress Bar */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-4 h-1 bg-dark-700 rounded-full overflow-hidden"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-tertiary"
          />
        </motion.div>
      </div>
    </header>
  );
}

export default Header;
