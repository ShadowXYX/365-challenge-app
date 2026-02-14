/**
 * DateManager - Gestión centralizada de fechas y validación de rachas
 * ====================================================================
 * 
 * Todas las fechas se manejan en UTC a medianoche para evitar problemas
 * de zona horaria y garantizar que todos los usuarios vean el mismo reto.
 */

export class DateManager {
  // Fecha de inicio del sistema (epoch)
  static EPOCH_DATE = new Date('2025-01-01T00:00:00Z');
  
  /**
   * Obtiene la fecha UTC actual normalizada a medianoche
   * @returns {string} Fecha en formato YYYY-MM-DD
   */
  static getTodayUTC() {
    const now = new Date();
    const utcDate = new Date(Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate()
    ));
    return this.formatDate(utcDate);
  }
  
  /**
   * Convierte un objeto Date a string YYYY-MM-DD
   * @param {Date} date - Objeto Date a formatear
   * @returns {string} Fecha formateada
   */
  static formatDate(date) {
    return date.toISOString().split('T')[0];
  }
  
  /**
   * Calcula el número de día desde la época (día 0 = 2025-01-01)
   * Este número se usa como índice para seleccionar el reto del día
   * 
   * @param {string|null} dateString - Fecha en formato YYYY-MM-DD (null = hoy)
   * @returns {number} Número de día desde epoch
   */
  static getDayNumber(dateString = null) {
    const targetDate = dateString 
      ? new Date(dateString + 'T00:00:00Z')
      : new Date(this.getTodayUTC() + 'T00:00:00Z');
    
    const diffMs = targetDate - this.EPOCH_DATE;
    const dayNumber = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    return dayNumber;
  }
  
  /**
   * Verifica si una fecha está en el futuro
   * @param {string} dateString - Fecha a verificar
   * @returns {boolean} true si es fecha futura
   */
  static isFutureDate(dateString) {
    return dateString > this.getTodayUTC();
  }
  
  /**
   * Verifica si la racha continúa válida
   * La racha es válida si el último día completado fue ayer o hoy
   * 
   * @param {string|null} lastCompletedDate - Última fecha completada
   * @returns {boolean} true si la racha continúa
   */
  static isStreakValid(lastCompletedDate) {
    if (!lastCompletedDate) return false;
    
    const todayNum = this.getDayNumber();
    const lastNum = this.getDayNumber(lastCompletedDate);
    
    // Racha válida si completamos hoy o ayer
    const diff = todayNum - lastNum;
    return diff <= 1;
  }
  
  /**
   * Calcula el estado de la racha respecto al día actual
   * 
   * @param {string|null} lastCompletedDate - Última fecha completada
   * @returns {object} { status: 'completed'|'active'|'broken', daysAgo: number }
   */
  static getStreakStatus(lastCompletedDate) {
    if (!lastCompletedDate) {
      return { status: 'broken', daysAgo: null };
    }
    
    const todayNum = this.getDayNumber();
    const lastNum = this.getDayNumber(lastCompletedDate);
    const diff = todayNum - lastNum;
    
    if (diff === 0) {
      return { status: 'completed', daysAgo: 0 };
    } else if (diff === 1) {
      return { status: 'active', daysAgo: 1 };
    } else {
      return { status: 'broken', daysAgo: diff };
    }
  }
  
  /**
   * Obtiene una representación legible de la fecha
   * @param {string} dateString - Fecha en formato YYYY-MM-DD
   * @returns {string} Fecha formateada (ej: "13 de febrero de 2025")
   */
  static getReadableDate(dateString = null) {
    const date = dateString 
      ? new Date(dateString + 'T00:00:00Z')
      : new Date(this.getTodayUTC() + 'T00:00:00Z');
    
    const options = { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric',
      timeZone: 'UTC'
    };
    
    return date.toLocaleDateString('es-ES', options);
  }
  
  /**
   * Obtiene el día de la semana
   * @param {string} dateString - Fecha en formato YYYY-MM-DD
   * @returns {string} Día de la semana
   */
  static getDayOfWeek(dateString = null) {
    const date = dateString 
      ? new Date(dateString + 'T00:00:00Z')
      : new Date(this.getTodayUTC() + 'T00:00:00Z');
    
    const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    return days[date.getUTCDay()];
  }
}
