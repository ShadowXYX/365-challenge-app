/**
 * StorageManager - Gestión de persistencia en localStorage
 * =========================================================
 * 
 * Maneja todo el estado del usuario: racha, historial, estadísticas
 */

import { DateManager } from './dateManager';

export class StorageManager {
  // Claves de localStorage
  static KEYS = {
    CURRENT_STREAK: 'dailyChallenge_currentStreak',
    MAX_STREAK: 'dailyChallenge_maxStreak',
    LAST_COMPLETED: 'dailyChallenge_lastCompleted',
    COMPLETED_DAYS: 'dailyChallenge_completedDays',
    TOTAL_COMPLETED: 'dailyChallenge_totalCompleted',
    START_DATE: 'dailyChallenge_startDate',
    VERSION: 'dailyChallenge_version'
  };
  
  static VERSION = '1.0.0';
  
  /**
   * Inicializa el storage si es la primera vez
   */
  static initialize() {
    const version = localStorage.getItem(this.KEYS.VERSION);
    
    if (!version) {
      // Primera vez - inicializar
      localStorage.setItem(this.KEYS.VERSION, this.VERSION);
      localStorage.setItem(this.KEYS.CURRENT_STREAK, '0');
      localStorage.setItem(this.KEYS.MAX_STREAK, '0');
      localStorage.setItem(this.KEYS.TOTAL_COMPLETED, '0');
      localStorage.setItem(this.KEYS.COMPLETED_DAYS, '[]');
      localStorage.setItem(this.KEYS.START_DATE, DateManager.getTodayUTC());
    }
  }
  
  /**
   * Obtiene el estado completo del usuario
   * @returns {object} Estado del usuario
   */
  static getState() {
    this.initialize();
    
    return {
      currentStreak: parseInt(localStorage.getItem(this.KEYS.CURRENT_STREAK)) || 0,
      maxStreak: parseInt(localStorage.getItem(this.KEYS.MAX_STREAK)) || 0,
      lastCompleted: localStorage.getItem(this.KEYS.LAST_COMPLETED) || null,
      completedDays: JSON.parse(localStorage.getItem(this.KEYS.COMPLETED_DAYS) || '[]'),
      totalCompleted: parseInt(localStorage.getItem(this.KEYS.TOTAL_COMPLETED)) || 0,
      startDate: localStorage.getItem(this.KEYS.START_DATE) || DateManager.getTodayUTC()
    };
  }
  
  /**
   * Verifica si el reto de hoy ya fue completado
   * @returns {boolean} true si ya se completó hoy
   */
  static isTodayComplete() {
    const today = DateManager.getTodayUTC();
    const lastCompleted = localStorage.getItem(this.KEYS.LAST_COMPLETED);
    return lastCompleted === today;
  }
  
  /**
   * Marca el día de hoy como completado
   * @returns {boolean} true si se completó exitosamente, false si ya estaba completado o es fecha inválida
   */
  static markTodayComplete() {
    const today = DateManager.getTodayUTC();
    const state = this.getState();
    
    // Validación 1: Prevenir fechas futuras
    if (DateManager.isFutureDate(today)) {
      console.warn('⚠️ Intento de completar fecha futura detectado');
      return false;
    }
    
    // Validación 2: Prevenir completar dos veces el mismo día
    if (state.lastCompleted === today) {
      console.log('ℹ️ Ya completaste el reto de hoy');
      return false;
    }
    
    // Calcular nueva racha
    let newStreak = 1;
    const streakStatus = DateManager.getStreakStatus(state.lastCompleted);
    
    if (streakStatus.status === 'active') {
      // Continúa la racha
      newStreak = state.currentStreak + 1;
    } else if (streakStatus.status === 'completed') {
      // No debería pasar por la validación anterior, pero por seguridad
      newStreak = state.currentStreak;
    }
    // Si status === 'broken', newStreak = 1 (reset)
    
    // Actualizar historial
    const completedDays = [...state.completedDays, today];
    const maxStreak = Math.max(newStreak, state.maxStreak);
    const totalCompleted = state.totalCompleted + 1;
    
    // Guardar en localStorage
    localStorage.setItem(this.KEYS.CURRENT_STREAK, newStreak.toString());
    localStorage.setItem(this.KEYS.MAX_STREAK, maxStreak.toString());
    localStorage.setItem(this.KEYS.LAST_COMPLETED, today);
    localStorage.setItem(this.KEYS.COMPLETED_DAYS, JSON.stringify(completedDays));
    localStorage.setItem(this.KEYS.TOTAL_COMPLETED, totalCompleted.toString());
    
    console.log(`✅ Día completado! Racha: ${newStreak} días`);
    
    return true;
  }
  
  /**
   * Actualiza la racha después de verificar el estado actual
   * Se ejecuta al cargar la app para resetear racha si se rompió
   */
  static updateStreakIfBroken() {
    const state = this.getState();
    const streakStatus = DateManager.getStreakStatus(state.lastCompleted);
    
    if (streakStatus.status === 'broken' && state.currentStreak > 0) {
      // La racha se rompió - resetear a 0
      localStorage.setItem(this.KEYS.CURRENT_STREAK, '0');
      console.log('💔 Racha rota. Iniciando desde cero...');
      return true;
    }
    
    return false;
  }
  
  /**
   * Obtiene estadísticas del usuario
   * @returns {object} Estadísticas calculadas
   */
  static getStats() {
    const state = this.getState();
    const today = DateManager.getTodayUTC();
    const startDate = state.startDate;
    
    // Días desde que el usuario empezó
    const daysSinceStart = DateManager.getDayNumber(today) - DateManager.getDayNumber(startDate) + 1;
    
    // Tasa de completitud
    const completionRate = daysSinceStart > 0 
      ? Math.round((state.totalCompleted / daysSinceStart) * 100) 
      : 0;
    
    return {
      ...state,
      daysSinceStart,
      completionRate,
      daysRemaining: 365 - state.currentStreak
    };
  }
  
  /**
   * Reset completo del storage (útil para testing o reiniciar)
   */
  static reset() {
    Object.values(this.KEYS).forEach(key => localStorage.removeItem(key));
    this.initialize();
    console.log('🔄 Storage reseteado completamente');
  }
  
  /**
   * Exporta los datos del usuario (para backup)
   * @returns {string} JSON con todos los datos
   */
  static exportData() {
    const state = this.getState();
    return JSON.stringify(state, null, 2);
  }
  
  /**
   * Importa datos del usuario (desde backup)
   * @param {string} jsonData - Datos en formato JSON
   * @returns {boolean} true si se importó correctamente
   */
  static importData(jsonData) {
    try {
      const data = JSON.parse(jsonData);
      
      localStorage.setItem(this.KEYS.CURRENT_STREAK, data.currentStreak.toString());
      localStorage.setItem(this.KEYS.MAX_STREAK, data.maxStreak.toString());
      localStorage.setItem(this.KEYS.LAST_COMPLETED, data.lastCompleted || '');
      localStorage.setItem(this.KEYS.COMPLETED_DAYS, JSON.stringify(data.completedDays || []));
      localStorage.setItem(this.KEYS.TOTAL_COMPLETED, data.totalCompleted.toString());
      localStorage.setItem(this.KEYS.START_DATE, data.startDate);
      
      console.log('✅ Datos importados exitosamente');
      return true;
    } catch (error) {
      console.error('❌ Error al importar datos:', error);
      return false;
    }
  }
}
