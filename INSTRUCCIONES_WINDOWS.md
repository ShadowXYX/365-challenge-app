# 🪟 GUÍA RÁPIDA PARA WINDOWS

## ✅ Lo que acabas de descargar

Un proyecto completo de React para crear una app de retos diarios.

---

## 🚀 PASOS PARA EJECUTAR

### 1️⃣ Extrae el archivo ZIP

1. Click derecho en `daily-challenge-app.zip`
2. Selecciona **"Extraer todo..."** o **"Extract All..."**
3. Elige una ubicación (recomiendo: `Documentos\MisProyectos`)
4. Click **"Extraer"**

Ahora tendrás una carpeta llamada `daily-challenge-app`

---

### 2️⃣ Abre la carpeta en VS Code

**Opción A: Click Derecho**
1. Ve a la carpeta `daily-challenge-app`
2. Click DERECHO sobre la carpeta
3. Selecciona **"Open with Code"**

**Opción B: Desde VS Code**
1. Abre Visual Studio Code
2. File → Open Folder
3. Selecciona la carpeta `daily-challenge-app`

---

### 3️⃣ Abre la Terminal

En VS Code:
- Menú: **Terminal** → **New Terminal**
- O presiona: **Ctrl + `** (la tecla ` está sobre Tab)

Verás un panel abajo con algo como:
```
PS C:\...\daily-challenge-app>
```

---

### 4️⃣ Instala las dependencias

En la terminal, escribe:

```powershell
npm install
```

Presiona **Enter** y espera 1-3 minutos.

Verás muchas líneas de texto. Cuando termine dirá:
```
added 234 packages...
```

---

### 5️⃣ Ejecuta la aplicación

En la terminal, escribe:

```powershell
npm run dev
```

Presiona **Enter**.

Verás algo como:
```
VITE v5.0.0  ready in 352 ms

➜  Local:   http://localhost:3000/
```

**¡Tu navegador se abrirá automáticamente con la app!**

Si no se abre, ve manualmente a: `http://localhost:3000`

---

## 🎉 ¡LISTO!

Deberías ver la aplicación funcionando con:
- 🔥 Un contador de racha
- 📝 Un reto del día
- 📊 Estadísticas

---

## 🛑 Para detener el servidor

En la terminal:
- Presiona **Ctrl + C**
- Si pregunta, escribe **Y** y Enter

---

## ❓ ¿Problemas?

### Error: "npm no se reconoce"
→ Node.js no está instalado. Ve a https://nodejs.org

### Error al instalar
→ Ejecuta PowerShell como Administrador y vuelve a intentar

### Puerto 3000 ocupado
→ Vite te ofrecerá usar otro puerto (3001, 3002). Di que sí (Y)

---

## 📁 Archivos importantes

- `src/data/challenges.js` → Aquí están los 100 retos
- `src/components/` → Los componentes visuales
- `tailwind.config.js` → Colores y estilos

---

**¿Necesitas más ayuda? Lee el archivo `SETUP_GUIDE.md`**
