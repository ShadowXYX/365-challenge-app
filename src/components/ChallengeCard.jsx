import { useState } from 'react';
import { motion } from 'framer-motion';
import { checkAnswer } from '../data/challenges';

function ChallengeCard({ challenge, isCompleted, onSuccess }) {
  const [answer, setAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isWrong, setIsWrong] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!answer.trim()) return;

    const isCorrect = checkAnswer(answer, challenge.answer);

    if (isCorrect) {
      setShowExplanation(true);
      onSuccess();
    } else {
      setIsWrong(true);
      setAttempts(prev => prev + 1);
      
      // Shake animation
      setTimeout(() => setIsWrong(false), 500);
      
      // Auto-mostrar hint después de 3 intentos
      if (attempts >= 2 && challenge.hint) {
        setShowHint(true);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="mb-8"
    >
      <div className="bg-dark-800 border border-dark-700 rounded-2xl p-8 shadow-2xl">
        {/* Challenge Type & Difficulty */}
        <div className="flex items-center justify-between mb-6">
          <span className="px-3 py-1 bg-dark-700 rounded-full text-xs font-display text-accent-primary uppercase tracking-wider">
            {challenge.type}
          </span>
          <div className="flex gap-1">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i < (challenge.difficulty === 'easy' ? 1 : challenge.difficulty === 'medium' ? 2 : 3)
                    ? 'bg-accent-primary'
                    : 'bg-dark-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Question */}
        <motion.h3
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-2xl md:text-3xl font-light leading-relaxed mb-8 text-gray-100"
        >
          {challenge.question}
        </motion.h3>

        {/* Hint */}
        {challenge.hint && (
          <div className="mb-6">
            {!showHint ? (
              <button
                onClick={() => setShowHint(true)}
                className="text-sm text-accent-secondary hover:text-accent-primary transition-colors flex items-center gap-2"
              >
                <span>💡</span>
                <span>Necesito una pista</span>
              </button>
            ) : (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="p-4 bg-dark-700/50 border border-accent-primary/20 rounded-lg"
              >
                <p className="text-sm text-accent-primary flex items-start gap-2">
                  <span className="text-lg">💡</span>
                  <span>{challenge.hint}</span>
                </p>
              </motion.div>
            )}
          </div>
        )}

        {/* Answer Form */}
        {!isCompleted && !showExplanation && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <motion.div
              animate={isWrong ? { x: [-10, 10, -10, 10, 0] } : {}}
              transition={{ duration: 0.4 }}
            >
              <input
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Escribe tu respuesta..."
                className={`w-full px-6 py-4 bg-dark-700 border-2 rounded-xl text-lg focus:outline-none transition-all ${
                  isWrong
                    ? 'border-failure focus:border-failure'
                    : 'border-dark-600 focus:border-accent-primary'
                }`}
                autoFocus
              />
            </motion.div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-8 py-4 bg-gradient-to-r from-accent-primary to-accent-secondary text-dark-900 font-display font-bold rounded-xl hover:shadow-lg hover:shadow-accent-primary/20 transition-all uppercase tracking-wider"
            >
              Verificar Respuesta
            </motion.button>

            {attempts > 0 && (
              <p className="text-center text-sm text-gray-500">
                Intentos: {attempts}
              </p>
            )}
          </form>
        )}

        {/* Completed State */}
        {(isCompleted || showExplanation) && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            {/* Success Message */}
            <div className="p-6 bg-success/10 border border-success/30 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">✓</span>
                <div>
                  <h4 className="text-success font-display font-bold text-lg">
                    ¡Correcto!
                  </h4>
                  <p className="text-sm text-gray-400">
                    Respuesta: <span className="text-white">{challenge.answer}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Explanation */}
            <div className="p-6 bg-dark-700/50 rounded-xl">
              <h5 className="font-display text-accent-primary mb-2 uppercase text-sm tracking-wider">
                Explicación
              </h5>
              <p className="text-gray-300 leading-relaxed">
                {challenge.explanation}
              </p>
            </div>

            {/* Come Back Tomorrow */}
            <div className="text-center pt-4">
              <p className="text-gray-500 text-sm">
                ✨ Vuelve mañana para un nuevo reto ✨
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export default ChallengeCard;
