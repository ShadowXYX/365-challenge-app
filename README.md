# 365 Daily Challenge - MVP

Una aplicación web interactiva de retos diarios donde los usuarios resuelven un enigma cada día para mantener su racha de 365 días.

## 🚀 Características

- **100% Client-Side**: Sin backend, toda la lógica en el navegador
- **Persistencia Local**: Usa localStorage para guardar progreso
- **100 Retos Únicos**: Pool de enigmas que rotan cíclicamente
- **Sistema de Rachas**: Seguimiento de días consecutivos completados
- **Validación de Fechas**: Lógica UTC para consistencia global
- **Prevención de Fraude**: Validaciones básicas contra manipulación
- **UI/UX Moderna**: Diseño minimalista con animaciones suaves
- **Modo Oscuro**: Tema oscuro por defecto optimizado para la vista

## 📁 Estructura del Proyecto

```
daily-challenge-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Barra superior con racha
│   │   ├── ChallengeCard.jsx    # Tarjeta del reto diario
│   │   ├── SuccessModal.jsx     # Modal de éxito
│   │   └── StatsPanel.jsx       # Panel de estadísticas
│   ├── data/
│   │   └── challenges.js        # 100 retos + lógica de validación
│   ├── utils/
│   │   ├── dateManager.js       # Gestión de fechas UTC
│   │   └── storageManager.js    # Persistencia localStorage
│   ├── App.jsx                  # Componente principal
│   ├── App.css                  # Estilos globales
│   └── main.jsx                 # Entry point
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🛠️ Instalación y Ejecución

### Prerequisitos
- Node.js 16+ 
- npm o yarn

### Pasos

1. **Instalar dependencias**
```bash
npm install
```

2. **Ejecutar en modo desarrollo**
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

3. **Compilar para producción**
```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`

4. **Preview de producción**
```bash
npm run preview
```

## 🎯 Cómo Funciona

### Sistema de Fechas
- **Normalización UTC**: Todas las fechas se normalizan a medianoche UTC
- **Day Number**: Se calcula el número de día desde epoch (2025-01-01)
- **Selección de Reto**: `dayNumber % 100` determina qué reto se muestra
- **Validación de Racha**: Se compara el último día completado con el día actual

### Flujo de Usuario
1. El usuario abre la app
2. Se verifica si la racha está rota (resetea a 0 si es necesario)
3. Se carga el reto del día basado en la fecha UTC actual
4. Si ya completó el reto hoy, se muestra como completado
5. El usuario intenta resolver el reto
6. Al responder correctamente:
   - Se marca el día como completado
   - Se actualiza la racha (+1 si continúa, reset a 1 si se rompió)
   - Se muestra un modal de éxito
   - Se actualizan las estadísticas

### Almacenamiento Local
```javascript
{
  currentStreak: 15,           // Racha actual
  maxStreak: 30,               // Mejor racha
  lastCompleted: "2025-02-13", // Última fecha completada
  completedDays: ["2025-02-01", "2025-02-02", ...], // Historial
  totalCompleted: 45,          // Total de retos completados
  startDate: "2025-01-15"      // Fecha de inicio del usuario
}
```

## 🔒 Prevención de Fraude

### Medidas Implementadas
1. **Validación de Fechas Futuras**: No se puede completar un reto del futuro
2. **Verificación de Duplicados**: No se puede completar el mismo día dos veces
3. **Recalculo de Racha**: La racha se resetea automáticamente si el usuario deja pasar un día

### Limitaciones
- Client-side es inherentemente inseguro
- Un usuario técnico puede manipular localStorage
- Para producción real, se requiere backend con autenticación

## 🎨 Personalización

### Colores (tailwind.config.js)
```javascript
colors: {
  dark: { /* Fondos oscuros */ },
  accent: {
    primary: '#ffd60a',    // Amarillo dorado
    secondary: '#ffc300',  // Amarillo
    tertiary: '#ff6b35',   // Naranja
  },
  success: '#06d6a0',      // Verde
  failure: '#ef476f',      // Rojo
}
```

### Fuentes
- **Display**: Space Mono (monospace, números y títulos)
- **Body**: Inter (texto general)

## 📝 Agregar Más Retos

Edita `src/data/challenges.js` y añade objetos al array `CHALLENGES`:

```javascript
{
  id: 101,
  type: 'logic',              // logic, math, riddle, pattern, wordplay
  difficulty: 'medium',       // easy, medium, hard
  question: '¿Tu pregunta?',
  hint: 'Pista opcional',     // Puede ser null
  answer: 'respuesta',        // Case-insensitive
  explanation: 'Explicación de por qué esta es la respuesta'
}
```

## 🧪 Testing Manual

1. **Test de Racha**:
   - Completa el reto de hoy
   - Abre DevTools > Application > localStorage
   - Cambia `dailyChallenge_lastCompleted` a ayer
   - Recarga la página
   - Verifica que la racha continúe

2. **Test de Reset**:
   - Cambia `dailyChallenge_lastCompleted` a hace 3 días
   - Recarga
   - Verifica que la racha se resetee a 0

3. **Reset Completo**:
   ```javascript
   // En la consola del navegador
   localStorage.clear()
   location.reload()
   ```

## 🚀 Deploy

### Vercel / Netlify
1. Conecta tu repositorio
2. Build command: `npm run build`
3. Output directory: `dist`

### GitHub Pages
```bash
npm run build
# Sube la carpeta dist/ a gh-pages branch
```

## 📄 Licencia

MIT License - Úsalo como quieras

## 👨‍💻 Desarrollador

Creado con ❤️ como MVP de un sistema de retos diarios

---

**¿Necesitas ayuda?** Abre un issue en el repositorio o consulta la documentación de:
- [React](https://react.dev)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
