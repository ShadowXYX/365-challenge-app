import { motion } from 'framer-motion';

function SuccessModal({ streak, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 px-4"
    >
      <motion.div
        initial={{ scale: 0.8, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-dark-800 border-2 border-accent-primary rounded-2xl p-8 max-w-md w-full text-center shadow-2xl"
      >
        {/* Animated Fire Emoji */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            repeatDelay: 0.3,
          }}
          className="text-8xl mb-4"
        >
          🔥
        </motion.div>

        {/* Streak Number */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <h2 className="text-6xl font-display font-bold text-accent-primary mb-2">
            {streak}
          </h2>
          <p className="text-gray-400 text-lg mb-6">
            {streak === 1 ? '¡Primer día!' : `días seguidos`}
          </p>
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-white mb-2">
            {streak === 1 && '¡Bienvenido a tu racha!'}
            {streak > 1 && streak < 7 && '¡Sigue así!'}
            {streak >= 7 && streak < 30 && '¡Increíble progreso!'}
            {streak >= 30 && streak < 100 && '¡Eres imparable!'}
            {streak >= 100 && streak < 365 && '¡Leyenda en construcción!'}
            {streak === 365 && '🎉 ¡LOGRO DESBLOQUEADO! 🎉'}
          </h3>
          <p className="text-gray-500 text-sm">
            {streak < 365 
              ? `Quedan ${365 - streak} días para la meta`
              : '¡Has completado el desafío de 365 días!'}
          </p>
        </motion.div>

        {/* Milestones */}
        {[7, 30, 100, 365].includes(streak) && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6 p-4 bg-gradient-to-r from-accent-primary/10 to-accent-tertiary/10 border border-accent-primary/30 rounded-xl"
          >
            <p className="text-accent-primary font-display text-sm uppercase tracking-wider">
              ✨ Hito Alcanzado ✨
            </p>
            <p className="text-white font-bold mt-1">
              {streak === 7 && 'Una Semana Completa'}
              {streak === 30 && 'Un Mes Entero'}
              {streak === 100 && 'Centenario'}
              {streak === 365 && 'Maestro del Año'}
            </p>
          </motion.div>
        )}

        {/* Auto-close indicator */}
        <motion.div
          initial={{ width: '100%' }}
          animate={{ width: '0%' }}
          transition={{ duration: 3, ease: 'linear' }}
          className="h-1 bg-accent-primary mt-8 rounded-full"
        />
      </motion.div>
    </motion.div>
  );
}

export default SuccessModal;
