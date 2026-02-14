# 🚀 Guía de Configuración Rápida

Esta guía te llevará paso a paso para tener la aplicación funcionando en tu máquina local.

## ✅ Pre-requisitos

Antes de empezar, asegúrate de tener instalado:

- **Node.js** (versión 16 o superior)
  - Descarga: https://nodejs.org/
  - Verifica la instalación: `node --version`
  
- **npm** (viene con Node.js)
  - Verifica: `npm --version`

- **Un editor de código** (recomendado: VS Code)
  - Descarga: https://code.visualstudio.com/

## 📦 Instalación Paso a Paso

### 1. Abre la terminal en la carpeta del proyecto

**Windows:**
- Haz clic derecho en la carpeta `daily-challenge-app`
- Selecciona "Abrir en Terminal" o "Git Bash Here"

**Mac/Linux:**
- Abre Terminal
- Navega a la carpeta: `cd /ruta/a/daily-challenge-app`

### 2. Instala las dependencias

```bash
npm install
```

Este comando descargará e instalará todas las librerías necesarias. Puede tomar 1-2 minutos.

⏳ **Espera a ver**: `added XXX packages`

### 3. Inicia el servidor de desarrollo

```bash
npm run dev
```

✅ **Verás algo como:**
```
  VITE v5.0.0  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### 4. Abre la aplicación

- Abre tu navegador (Chrome, Firefox, Safari)
- Ve a: `http://localhost:3000`
- ¡Deberías ver la aplicación funcionando! 🎉

## 🎨 Estructura Visual de lo que Verás

```
┌─────────────────────────────────────┐
│  🔥 365 Challenge    [15/365]       │  ← Header con racha
├─────────────────────────────────────┤
│                                     │
│     Viernes, 13 de febrero         │  ← Fecha actual
│                                     │
│  ┌─────────────────────────────┐  │
│  │  💡 Reto del Día            │  │
│  │                              │  │
│  │  [Pregunta del enigma...]   │  │  ← Tarjeta del reto
│  │                              │  │
│  │  [Input para respuesta]     │  │
│  │  [Botón: Verificar]         │  │
│  └─────────────────────────────┘  │
│                                     │
│  [✓ Total] [🏆 Racha] [📊 %] [🎯]  │  ← Estadísticas
│                                     │
└─────────────────────────────────────┘
```

## 🛠️ Comandos Útiles

### Desarrollo
```bash
npm run dev          # Inicia el servidor de desarrollo
```

### Producción
```bash
npm run build        # Compila la app para producción
npm run preview      # Preview de la build de producción
```

### Limpieza
```bash
rm -rf node_modules  # Elimina dependencias
npm install          # Reinstala todo
```

## 🔧 Solución de Problemas Comunes

### ❌ Error: "npm: command not found"
**Solución:** Instala Node.js desde https://nodejs.org/

### ❌ Error: "Port 3000 is already in use"
**Solución:** 
- Opción 1: Cierra otras apps en el puerto 3000
- Opción 2: El servidor te sugerirá otro puerto automáticamente

### ❌ Error: "EACCES: permission denied"
**Solución (Mac/Linux):**
```bash
sudo chown -R $USER ~/.npm
```

### ❌ La página está en blanco
**Solución:**
1. Abre la consola del navegador (F12)
2. Busca errores en rojo
3. Intenta: `npm run dev` de nuevo

### ❌ Los cambios no se reflejan
**Solución:**
1. Guarda el archivo (Ctrl+S / Cmd+S)
2. Si no funciona, detén el servidor (Ctrl+C) y reinicia (`npm run dev`)

## 📝 Editar el Código en VS Code

1. **Abre la carpeta en VS Code:**
   ```bash
   code .
   ```

2. **Extensiones Recomendadas:**
   - ES7+ React/Redux/React-Native snippets
   - Tailwind CSS IntelliSense
   - Prettier - Code formatter

3. **Archivos Clave para Editar:**
   - `src/data/challenges.js` → Agregar/editar retos
   - `src/App.jsx` → Lógica principal
   - `tailwind.config.js` → Colores y temas
   - `src/components/` → Componentes visuales

## 🎯 Próximos Pasos

Ahora que tienes la app funcionando:

1. ✅ **Prueba completar un reto**
   - Responde el enigma del día
   - Observa cómo aumenta la racha

2. 🎨 **Personaliza el diseño**
   - Cambia colores en `tailwind.config.js`
   - Modifica textos en los componentes

3. 📝 **Agrega tus propios retos**
   - Abre `src/data/challenges.js`
   - Sigue el formato de los existentes

4. 🚀 **Deploy a producción**
   - Vercel: https://vercel.com/
   - Netlify: https://www.netlify.com/
   - GitHub Pages: https://pages.github.com/

## 💡 Tips Profesionales

### Hot Reload
Los cambios se reflejan automáticamente. Solo guarda el archivo y mira el navegador.

### DevTools de React
Instala la extensión "React Developer Tools" para debugging avanzado.

### localStorage Inspector
- Abre DevTools (F12)
- Ve a: Application > Local Storage > http://localhost:3000
- Aquí puedes ver/editar el progreso guardado

### Reset Total del Progreso
```javascript
// En la consola del navegador (F12 > Console)
localStorage.clear()
location.reload()
```

## 📚 Recursos de Aprendizaje

- **React:** https://react.dev/learn
- **Tailwind CSS:** https://tailwindcss.com/docs
- **Framer Motion:** https://www.framer.com/motion/introduction/
- **Vite:** https://vitejs.dev/guide/

## 🆘 ¿Necesitas Ayuda?

1. Revisa la consola del navegador (F12)
2. Consulta el README.md para más detalles
3. Busca el error específico en Google/Stack Overflow

---

**¡Listo para empezar! 🚀**

Cualquier duda, recuerda: la mejor forma de aprender es experimentando. No tengas miedo de romper cosas - siempre puedes volver atrás con Git.
