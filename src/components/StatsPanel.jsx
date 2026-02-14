import { motion } from 'framer-motion';

function StatsPanel({ stats }) {
  const statsData = [
    {
      label: 'Total Completados',
      value: stats.totalCompleted,
      icon: '✓',
      color: 'text-success',
    },
    {
      label: 'Racha Máxima',
      value: stats.maxStreak,
      icon: '🏆',
      color: 'text-accent-secondary',
    },
    {
      label: 'Tasa de Éxito',
      value: `${stats.completionRate}%`,
      icon: '📊',
      color: 'text-accent-primary',
    },
    {
      label: 'Días Restantes',
      value: stats.daysRemaining,
      icon: '🎯',
      color: 'text-accent-tertiary',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-4"
    >
      {statsData.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 + index * 0.1 }}
          whileHover={{ scale: 1.05 }}
          className="bg-dark-800 border border-dark-700 rounded-xl p-6 text-center hover:border-dark-600 transition-colors"
        >
          <div className="text-3xl mb-2">{stat.icon}</div>
          <div className={`text-3xl font-display font-bold ${stat.color} mb-1`}>
            {stat.value}
          </div>
          <div className="text-xs text-gray-500 uppercase tracking-wider">
            {stat.label}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

export default StatsPanel;
