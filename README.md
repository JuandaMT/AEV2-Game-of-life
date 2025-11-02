# 🎮 Juego de la Vida de Conway - Guía del Proyecto

## 📁 Estructura de Archivos

```
game-of-life/
├── index.html          # Archivo HTML principal
├── js/
│   └── main.js        # Lógica completa del juego
└── README.md          # Este archivo
```

## 🚀 Cómo ejecutar el proyecto

1. Abre el archivo `index.html` en tu navegador (Chrome recomendado para las pruebas de rendimiento)
2. El juego comenzará automáticamente con una población aleatoria
3. Usa la barra espaciadora para pausar/reanudar
4. Usa los botones para controlar la simulación

## 📖 Explicación del Código

### **index.html**
- Estructura básica HTML5
- Canvas de 640x480 píxeles para el juego
- Botones de control (Reiniciar, Limpiar, Aleatorio)
- Panel de información (generación actual, estado)
- Instrucciones para el usuario
- Estilos CSS integrados para un diseño limpio

### **main.js** - Dividido en 8 secciones:

#### **1. Configuración (líneas 1-22)**
```javascript
const CELL_SIZE = 8;        // Tamaño de cada célula
const COLS = 80;            // 640 / 8 = 80 columnas
const ROWS = 60;            // 480 / 8 = 60 filas
let grid = [];              // Matriz principal
let running = true;         // Control de pausa
let generations = 0;        // Contador
```

#### **2. Inicialización (líneas 24-44)**
- `createGrid()`: Crea una matriz vacía de ROWS x COLS
- `randomize()`: Llena el grid aleatoriamente (20% de células vivas por defecto)

#### **3. Dibujo (líneas 46-93)**
- `draw()`: Renderiza el estado actual en el canvas
  - Primero pinta el fondo blanco
  - Luego pinta las células vivas en negro
  - Opcionalmente dibuja la cuadrícula

#### **4. Lógica del juego (líneas 95-168)**
- `neighbors()`: Cuenta los vecinos vivos de una célula (0-8)
  - Usa wrap-around (toroide): los bordes se conectan
- `step()`: Aplica las reglas de Conway:
  - **Supervivencia**: célula viva con 2-3 vecinos → vive
  - **Nacimiento**: célula muerta con 3 vecinos → revive
  - **Muerte**: cualquier otro caso → muere

#### **5. Animación (líneas 170-179)**
- `loop()`: Bucle principal usando `requestAnimationFrame`
  - Se ejecuta ~60 veces por segundo
  - Solo avanza si `running = true`

#### **6. Controles (líneas 181-209)**
- `clearAll()`: Vacía toda la cuadrícula
- `reset()`: Nueva población + resetea generaciones
- `randomFill()`: Nueva población sin resetear contador

#### **7. Event Listeners (líneas 211-237)**
- Espacio: pausa/reanuda
- Botones: ejecutan las funciones de control

#### **8. Inicio (líneas 239-247)**
- Inicializa el juego al cargar la página

## 🎯 Ejercicios a Completar

### ✅ **Ejercicio 1: Cambiar apariencia**
**Dónde:** `main.js` líneas 10 y 72
```javascript
// Cambiar:
const CELL_SIZE = 8;           // → 12
ctx.fillStyle = '#000000';     // → 'limegreen'
```

### ✅ **Ejercicio 2: Pausa con mensajes**
**Ya está implementado!** (líneas 213-227)
- Presiona espacio
- Verás mensajes en consola y cambio de estado visual

### ✅ **Ejercicio 3: Botón reiniciar**
**Ya está implementado!** (líneas 191-197 y 235)
- El botón ya existe en el HTML
- La función `reset()` ya está creada

### ✅ **Ejercicio 4: Mostrar generaciones**
**Ya está implementado!** (líneas 14, 154 y generationDisplay)
- La variable `generations` se incrementa en `step()`
- Se muestra en el elemento `<span id="generation">`

### 🔨 **Ejercicio 5: Patrones clásicos**
**Esto hay que añadirlo.** Necesitas crear funciones como:
```javascript
function setBlinker(r, c) {
    grid[r][c-1] = 1;
    grid[r][c] = 1;
    grid[r][c+1] = 1;
}
```
Y llamarlas en lugar de `randomize()` para probar cada patrón.

### 🔬 **Ejercicio 6: Análisis de rendimiento**
**Instrucciones:**
1. Abre el juego en Chrome
2. F12 → Lighthouse → Generate report (Performance)
3. Guarda el HTML/PDF
4. F12 → Performance → Grabar 5-10 segundos → Analizar

## 🧮 Conceptos Clave

### **Las Reglas de Conway**
```
Para cada célula en cada generación:

1. Viva + 2-3 vecinos  → VIVE (supervivencia)
2. Viva + <2 vecinos   → MUERE (soledad)
3. Viva + >3 vecinos   → MUERE (sobrepoblación)
4. Muerta + 3 vecinos  → REVIVE (reproducción)
```

### **Toroide (Wrap-around)**
Los bordes están conectados:
- Salir por la derecha = entrar por la izquierda
- Salir por arriba = entrar por abajo

Esto se logra con el operador módulo `%`:
```javascript
const rr = (r + dr + ROWS) % ROWS;
const cc = (c + dc + COLS) % COLS;
```

### **Double Buffering**
Para evitar conflictos, calculamos la nueva generación en una matriz separada (`next`) y luego la copiamos a `grid`. Nunca modificamos `grid` mientras la leemos.

## 🎨 Personalizaciones Posibles

1. **Velocidad**: Añade un delay en `loop()`
2. **Colores**: Cambia `ctx.fillStyle`
3. **Tamaño**: Modifica `CELL_SIZE`
4. **Densidad inicial**: Cambia el parámetro de `randomize()`
5. **Interactividad**: Añade clic del ratón para dibujar células

## 🐛 Problemas Comunes

**El juego va muy rápido:**
- Es normal, corre a ~60 FPS
- Puedes añadir un contador para ejecutar `step()` cada N frames

**No veo la cuadrícula:**
- Verifica que `draw(true)` tenga `true`
- Aumenta `ctx.lineWidth` si es muy fina

**Las células desaparecen rápido:**
- Prueba con más densidad: `randomize(0.30)` (30%)
- O implementa patrones estables (Ejercicio 5)

## 📚 Recursos Adicionales

- [Wikipedia: Conway's Game of Life](https://en.wikipedia.org/wiki/Conway%27s_Game_of_Life)
- [Video explicativo](https://www.youtube.com/watch?v=My8AsV7bA94)
- [Patrones clásicos](https://conwaylife.com/wiki/Category:Patterns)

## ✨ Estado Actual

- ✅ Estructura HTML completa
- ✅ Canvas funcional
- ✅ Reglas de Conway implementadas
- ✅ Controles de pausa/reinicio
- ✅ Contador de generaciones
- ✅ Interfaz visual mejorada
- 🔨 Faltan patrones clásicos (Ejercicio 5)
- 🔬 Falta análisis de rendimiento (Ejercicio 6)

---

**¡El proyecto base está completo y funcional!** 🎉

Ahora puedes:
1. Probar el juego
2. Completar el Ejercicio 1 (cambios estéticos)
3. Implementar los patrones del Ejercicio 5
4. Realizar el análisis de rendimiento del Ejercicio 6