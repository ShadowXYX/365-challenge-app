# 🧪 Guía de Testing Manual

Esta guía te ayudará a probar todas las funcionalidades de la aplicación.

## 🎯 Checklist de Funcionalidades

### ✅ 1. Primera Carga
- [ ] La app carga sin errores
- [ ] Se muestra el reto del día
- [ ] La racha comienza en 0
- [ ] El header muestra "0/365"
- [ ] Las estadísticas muestran valores iniciales (todos en 0)

### ✅ 2. Completar un Reto

**Test:** Responder correctamente el reto de hoy

1. Lee el reto del día
2. Escribe la respuesta correcta (está en `challenges.js`)
3. Haz clic en "Verificar Respuesta"
4. **Resultado esperado:**
   - ✓ Aparece modal de éxito con "🔥 1"
   - ✓ La racha cambia a 1
   - ✓ Se muestra la explicación
   - ✓ El reto se marca como completado
   - ✓ El input se deshabilita

### ✅ 3. Respuesta Incorrecta

**Test:** Ingresar una respuesta equivocada

1. Escribe una respuesta incorrecta
2. Haz clic en "Verificar"
3. **Resultado esperado:**
   - ✓ El input hace un shake animation
   - ✓ Contador de intentos aumenta
   - ✓ Después de 3 intentos, aparece la pista (si existe)
   - ✓ El reto NO se marca como completado

### ✅ 4. Pistas

**Test:** Solicitar una pista

1. Haz clic en "💡 Necesito una pista"
2. **Resultado esperado:**
   - ✓ Se muestra la pista con animación
   - ✓ El botón desaparece
   - ✓ Aún puedes responder el reto

### ✅ 5. Persistencia de Datos

**Test:** Los datos se guardan correctamente

1. Completa el reto de hoy
2. Cierra la pestaña
3. Vuelve a abrir la app
4. **Resultado esperado:**
   - ✓ La racha se mantiene
   - ✓ El reto sigue marcado como completado
   - ✓ Las estadísticas son las mismas

### ✅ 6. Validación de Racha

**Test A: Racha Continua**

1. Abre DevTools (F12) > Application > Local Storage
2. Cambia `dailyChallenge_lastCompleted` a ayer: 
   ```
   "2025-02-12" (si hoy es 2025-02-13)
   ```
3. Recarga la página
4. **Resultado esperado:**
   - ✓ La racha se mantiene
   - ✓ Estado muestra "¡Mantén tu racha!"
   - ✓ Puedes completar el reto de hoy

**Test B: Racha Rota**

1. Cambia `dailyChallenge_lastCompleted` a hace 3 días:
   ```
   "2025-02-10" (si hoy es 2025-02-13)
   ```
2. Recarga la página
3. **Resultado esperado:**
   - ✓ La racha se resetea a 0
   - ✓ Estado muestra "Comienza tu racha"
   - ✓ Puedes completar el reto de hoy
   - ✓ Al completar, racha sube a 1

### ✅ 7. Prevención de Duplicados

**Test:** No puedes completar el mismo día dos veces

1. Completa el reto de hoy
2. Abre la consola (F12)
3. Intenta ejecutar:
   ```javascript
   StorageManager.markTodayComplete()
   ```
4. **Resultado esperado:**
   - ✓ Retorna `false`
   - ✓ La racha NO aumenta
   - ✓ Mensaje en consola: "Ya completaste el reto de hoy"

### ✅ 8. Diferentes Retos por Día

**Test:** Cada día muestra un reto diferente

1. Nota el reto de hoy (ID y pregunta)
2. Abre DevTools > Application > Local Storage
3. Cambia `dailyChallenge_lastCompleted` a ayer
4. Recarga
5. **Resultado esperado:**
   - ✓ Se muestra un reto diferente
   - ✓ El ID del reto es diferente
   - ✓ Puedes completar este "nuevo" reto

### ✅ 9. Estadísticas

**Test:** Las estadísticas se actualizan correctamente

1. Completa varios retos (simulando diferentes días)
2. Verifica el panel de estadísticas
3. **Resultado esperado:**
   - ✓ Total Completados aumenta
   - ✓ Racha Máxima se actualiza
   - ✓ Tasa de Éxito se calcula correctamente
   - ✓ Días Restantes = 365 - racha actual

### ✅ 10. Modal de Éxito

**Test:** El modal muestra mensajes apropiados

1. Completa el primer reto (racha = 1)
   - ✓ Mensaje: "¡Bienvenido a tu racha!"
   
2. Simula racha de 7 días
   - ✓ Mensaje: "Una Semana Completa"
   
3. Simula racha de 30 días
   - ✓ Mensaje: "Un Mes Entero"

### ✅ 11. Responsive Design

**Test:** La app funciona en diferentes tamaños

1. Abre DevTools (F12) > Toggle Device Toolbar
2. Prueba en:
   - ✓ Mobile (375px)
   - ✓ Tablet (768px)
   - ✓ Desktop (1280px+)
3. **Resultado esperado:**
   - ✓ Todo se ve bien en todos los tamaños
   - ✓ No hay scroll horizontal
   - ✓ Los textos son legibles

## 🛠️ Comandos Útiles para Testing

### Inspeccionar localStorage
```javascript
// En la consola del navegador (F12)

// Ver todos los datos
console.log(StorageManager.getState());

// Ver estadísticas
console.log(StorageManager.getStats());

// Exportar datos
console.log(StorageManager.exportData());
```

### Manipular la Racha
```javascript
// Cambiar racha actual
localStorage.setItem('dailyChallenge_currentStreak', '50');

// Cambiar última fecha completada (simular día específico)
localStorage.setItem('dailyChallenge_lastCompleted', '2025-02-10');

// Recargar
location.reload();
```

### Reset Completo
```javascript
// Opción 1: Usando la utilidad
StorageManager.reset();
location.reload();

// Opción 2: Manual
localStorage.clear();
location.reload();
```

### Ver el Reto de un Día Específico
```javascript
import { getTodayChallenge } from './data/challenges';
import { DateManager } from './utils/dateManager';

// Ver reto del día 10
const challenge = getTodayChallenge(10);
console.log(challenge);
```

## 🐛 Bugs Conocidos a Verificar

### ❌ Cosas que NO deberían pasar:

1. **No se puede completar retos futuros**
   ```javascript
   // Esto debería fallar
   localStorage.setItem('dailyChallenge_lastCompleted', '2025-12-31');
   StorageManager.markTodayComplete(); // debe retornar false
   ```

2. **La racha no debe ser negativa**
   ```javascript
   // Verifica que currentStreak >= 0 siempre
   console.log(StorageManager.getState().currentStreak >= 0); // true
   ```

3. **El total completado no debe disminuir**
   ```javascript
   const before = StorageManager.getState().totalCompleted;
   // ... completa un reto ...
   const after = StorageManager.getState().totalCompleted;
   console.log(after >= before); // siempre true
   ```

## 📊 Casos Edge a Probar

### 1. Cambio de Año
```javascript
// Simula completar el 31 de dic y luego 1 de enero
localStorage.setItem('dailyChallenge_lastCompleted', '2024-12-31');
// Recarga y completa el reto
// La racha debería continuar
```

### 2. Zona Horaria
```javascript
// Verifica que siempre uses UTC
console.log(DateManager.getTodayUTC()); // Formato: YYYY-MM-DD
```

### 3. Pool de Retos Cíclico
```javascript
// Día 0 y día 100 deberían mostrar el mismo reto
const challenge0 = getTodayChallenge(0);
const challenge100 = getTodayChallenge(100);
console.log(challenge0.id === challenge100.id); // true
```

## ✨ Testing de UX

### Animaciones
- [ ] El modal de éxito aparece con animación suave
- [ ] La llama en el modal tiene animación continua
- [ ] El shake en respuestas incorrectas es visible
- [ ] La barra de progreso se anima al cargar
- [ ] Los stats tienen animación stagger

### Accesibilidad
- [ ] Se puede navegar con Tab
- [ ] El input tiene focus visible
- [ ] Los colores tienen buen contraste
- [ ] Los textos son legibles

### Performance
- [ ] La app carga en menos de 2 segundos
- [ ] No hay lag al escribir en el input
- [ ] Las animaciones son fluidas (60fps)

## 📝 Checklist Final Pre-Deploy

Antes de hacer deploy a producción:

- [ ] Todos los tests manuales pasan
- [ ] No hay errores en la consola
- [ ] No hay warnings de React
- [ ] Los 100 retos tienen respuestas válidas
- [ ] Las explicaciones están completas
- [ ] El README está actualizado
- [ ] Los assets (favicon, etc.) están presentes
- [ ] `npm run build` funciona sin errores
- [ ] El preview de producción funciona: `npm run preview`

---

**Happy Testing! 🧪**

Recuerda: Cada bug que encuentres es una oportunidad para mejorar la app.
