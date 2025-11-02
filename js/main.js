// ============================================
// 1. CONFIGURACIÓN Y VARIABLES GLOBALES
// ============================================

// Obtener el canvas y su contexto 2D
const canvas = document.getElementById('life')
const ctx = canvas.getContext('2d')

// Constantes de configuración
const CELL_SIZE = 12 // Tamaño de cada célula en píxeles (cambiado a 12 para el ejercicio 1)
const COLS = Math.floor(canvas.width / CELL_SIZE) // Número de columnas
const ROWS = Math.floor(canvas.height / CELL_SIZE) // Número de filas

// Variables de control
let grid = [] // Matriz que representa el estado del juego
let running = true // Estado de la simulación (pausada o en ejecución)
let generations = 0 // Contador de generaciones

// Elementos del DOM
const generationDisplay = document.getElementById('generation') // Contador de generaciones
const statusDisplay = document.getElementById('status') // Estado de la simulación
const resetBtn = document.getElementById('resetBtn') // Botón de reinicio
const clearBtn = document.getElementById('clearBtn') // Botón de limpieza
const randomBtn = document.getElementById('randomBtn') // Botón de aleatorización

// ============================================
// 2. FUNCIONES DE INICIALIZACIÓN
// ============================================

/**
 * Crea una cuadrícula vacía o llena
 * @param {number} rows - Número de filas
 * @param {number} cols - Número de columnas
 * @param {boolean} fill - Si es true, llena con 1s, si es false con 0s
 * @returns {Array} Matriz bidimensional
 */
function createGrid(rows, cols, fill = false) {
	const g = new Array(rows)
	for (let r = 0; r < rows; r++) {
		g[r] = new Array(cols).fill(fill ? 1 : 0)
	}
	return g
}

/**
 * Llena la cuadrícula con células vivas aleatorias
 * @param {number} probability - Probabilidad de que una célula esté viva (0.0 a 1.0)
 */
function randomize(probability = 0.2) {
	for (let r = 0; r < ROWS; r++) {
		for (let c = 0; c < COLS; c++) {
			grid[r][c] = Math.random() < probability ? 1 : 0
		}
	}
}

// ============================================
// 3. FUNCIÓN DE DIBUJO
// ============================================

/**
 * Dibuja el estado actual del juego en el canvas
 * @param {boolean} showGrid - Si es true, muestra las líneas de la cuadrícula
 */
function draw(showGrid = true) {
	// Limpiar el canvas
	ctx.fillStyle = '#ffffff'
	ctx.fillRect(0, 0, canvas.width, canvas.height)

	// Dibujar las células vivas
	ctx.fillStyle = 'limegreen' // Color negro (cambiado a 'limegreen' para el Ejercicio 1)

	for (let r = 0; r < ROWS; r++) {
		for (let c = 0; c < COLS; c++) {
			if (grid[r][c] === 1) {
				ctx.fillRect(c * CELL_SIZE, r * CELL_SIZE, CELL_SIZE, CELL_SIZE)
			}
		}
	}

	// Dibujar la cuadrícula (opcional)
	if (showGrid) {
		ctx.strokeStyle = '#e0e0e0'
		ctx.lineWidth = 0.5
		ctx.beginPath()

		// Líneas verticales
		for (let x = 0; x <= COLS; x++) {
			ctx.moveTo(x * CELL_SIZE, 0)
			ctx.lineTo(x * CELL_SIZE, ROWS * CELL_SIZE)
		}

		// Líneas horizontales
		for (let y = 0; y <= ROWS; y++) {
			ctx.moveTo(0, y * CELL_SIZE)
			ctx.lineTo(COLS * CELL_SIZE, y * CELL_SIZE)
		}

		ctx.stroke()
	}
}

// ============================================
// 4. LÓGICA DEL JUEGO DE LA VIDA
// ============================================

/**
 * Cuenta el número de vecinos vivos de una célula
 * @param {number} r - Fila de la célula
 * @param {number} c - Columna de la célula
 * @returns {number} Número de vecinos vivos (0-8)
 */
function neighbors(r, c) {
	let count = 0

	// Recorrer las 8 casillas adyacentes
	for (let dr = -1; dr <= 1; dr++) {
		for (let dc = -1; dc <= 1; dc++) {
			// Saltar la casilla central (la propia célula)
			if (dr === 0 && dc === 0) continue

			// Calcular posición del vecino con wrap-around (toroide)
			// Esto hace que los bordes se conecten (izquierda con derecha, arriba con abajo)
			const rr = (r + dr + ROWS) % ROWS
			const cc = (c + dc + COLS) % COLS

			// Sumar 1 si el vecino está vivo
			count += grid[rr][cc]
		}
	}

	return count
}

/**
 * Calcula la siguiente generación aplicando las reglas de Conway
 */
function step() {
	// Crear una nueva cuadrícula para la siguiente generación
	const next = createGrid(ROWS, COLS, false)

	// Aplicar las reglas a cada célula
	for (let r = 0; r < ROWS; r++) {
		for (let c = 0; c < COLS; c++) {
			const alive = grid[r][c] === 1
			const n = neighbors(r, c)

			// Reglas de Conway:
			// 1. Célula viva con 2-3 vecinos → sobrevive
			// 2. Célula muerta con exactamente 3 vecinos → revive
			// 3. En cualquier otro caso → muere
			if ((alive && (n === 2 || n === 3)) || (!alive && n === 3)) {
				next[r][c] = 1
			} else {
				next[r][c] = 0
			}
		}
	}

	// Actualizar la cuadrícula
	grid = next

	// Incrementar contador de generaciones
	generations++
	generationDisplay.textContent = generations

	// Redibujar
	draw()
}

// ============================================
// 5. BUCLE DE ANIMACIÓN
// ============================================

/**
 * Bucle principal que se ejecuta en cada frame
 */
function loop() {
	if (running) {
		step()
	}
	requestAnimationFrame(loop)
}

// ============================================
// 6. FUNCIONES DE CONTROL
// ============================================

/**
 * Limpia toda la cuadrícula (todas las células muertas)
 */
function clearAll() {
	grid = createGrid(ROWS, COLS, false)
	generations = 0
	generationDisplay.textContent = generations
	draw()
}

/**
 * Reinicia el juego con una nueva población aleatoria
 */
function reset() {
	grid = createGrid(ROWS, COLS, false)
	randomize(0.2)
	generations = 0
	generationDisplay.textContent = generations
	draw()
}

/**
 * Genera población aleatoria sin reiniciar el contador
 */
function randomFill() {
	randomize(0.2)
	draw()
}

// ============================================
// 7. EVENT LISTENERS
// ============================================

// Tecla espacio para pausar/reanudar
document.addEventListener('keydown', (e) => {
	if (e.key === ' ') {
		running = !running
		e.preventDefault()

		// Actualizar el estado en pantalla
		if (running) {
			console.log('Simulación en ejecución')
			statusDisplay.textContent = 'En ejecución'
			statusDisplay.style.color = '#2e7d32'
		} else {
			console.log('Simulación pausada')
			statusDisplay.textContent = 'Pausada'
			statusDisplay.style.color = '#d32f2f'
		}
	}
})

// Botón de reiniciar
resetBtn.addEventListener('click', reset)

// Botón de limpiar
clearBtn.addEventListener('click', clearAll)

// Botón de aleatorio
randomBtn.addEventListener('click', randomFill)

// ============================================
// 8. INICIALIZACIÓN
// ============================================

// Inicializar el juego al cargar la página
grid = createGrid(ROWS, COLS, false)
randomize(0.2) // 20% de células vivas inicialmente
draw()
loop() // Iniciar el bucle de animación

console.log('🎮 Juego de la Vida inicializado')
console.log(`📐 Dimensiones: ${COLS} x ${ROWS} células`)
console.log(`⌨️  Presiona ESPACIO para pausar/reanudar`)

// ============================================
// STILL LIFES (Naturalezas Muertas)
// ============================================

/**
 * Block (Bloque) 2×2 - La figura estable más simple
 * @param {number} r - Fila central
 * @param {number} c - Columna central
 */
function setBlock(r, c) {
	grid[r][c] = 1
	grid[r][c + 1] = 1
	grid[r + 1][c] = 1
	grid[r + 1][c + 1] = 1
}

/**
 * Beehive (Colmena) - Hexágono estable
 */
function setBeehive(r, c) {
	grid[r][c + 1] = 1
	grid[r][c + 2] = 1
	grid[r + 1][c] = 1
	grid[r + 1][c + 3] = 1
	grid[r + 2][c + 1] = 1
	grid[r + 2][c + 2] = 1
}

/**
 * Loaf (Pan) - Figura estable asimétrica
 */
function setLoaf(r, c) {
	grid[r][c + 1] = 1
	grid[r][c + 2] = 1
	grid[r + 1][c] = 1
	grid[r + 1][c + 3] = 1
	grid[r + 2][c + 1] = 1
	grid[r + 2][c + 3] = 1
	grid[r + 3][c + 2] = 1
}

/**
 * Boat (Bote) - Pequeña figura estable
 */
function setBoat(r, c) {
	grid[r][c] = 1
	grid[r][c + 1] = 1
	grid[r + 1][c] = 1
	grid[r + 1][c + 2] = 1
	grid[r + 2][c + 1] = 1
}

/**
 * Tub (Tina) - Pequeño contenedor estable
 */
function setTub(r, c) {
	grid[r][c + 1] = 1
	grid[r + 1][c] = 1
	grid[r + 1][c + 2] = 1
	grid[r + 2][c + 1] = 1
}

// ============================================
// OSCILLATORS (Osciladores - Periodo 2)
// ============================================

/**
 * Blinker - El oscilador más simple (periodo 2)
 * Alterna entre vertical y horizontal
 */
function setBlinker(r, c) {
	grid[r - 1][c] = 1
	grid[r][c] = 1
	grid[r + 1][c] = 1
}

/**
 * Toad (Sapo) - Oscilador periodo 2
 */
function setToad(r, c) {
	// Fila superior
	grid[r][c + 1] = 1
	grid[r][c + 2] = 1
	grid[r][c + 3] = 1
	// Fila inferior
	grid[r + 1][c] = 1
	grid[r + 1][c + 1] = 1
	grid[r + 1][c + 2] = 1
}

/**
 * Beacon (Faro) - Oscilador periodo 2
 * Dos bloques que se tocan en diagonal
 */
function setBeacon(r, c) {
	// Bloque superior-izquierdo
	grid[r][c] = 1
	grid[r][c + 1] = 1
	grid[r + 1][c] = 1
	grid[r + 1][c + 1] = 1
	// Bloque inferior-derecho
	grid[r + 2][c + 2] = 1
	grid[r + 2][c + 3] = 1
	grid[r + 3][c + 2] = 1
	grid[r + 3][c + 3] = 1
}

/**
 * Pulsar - Oscilador periodo 3 (grande)
 * Una de las figuras más espectaculares
 */
function setPulsar(r, c) {
	// Cuadrante superior-izquierdo
	const pattern = [
		// Cruz superior
		[-6, -4],
		[-6, -3],
		[-6, -2],
		[-6, 2],
		[-6, 3],
		[-6, 4],
		[-4, -6],
		[-3, -6],
		[-2, -6],
		[-4, -1],
		[-3, -1],
		[-2, -1],
		[-4, 1],
		[-3, 1],
		[-2, 1],
		[-4, 6],
		[-3, 6],
		[-2, 6],
		// Cruz inferior
		[-1, -4],
		[-1, -3],
		[-1, -2],
		[-1, 2],
		[-1, 3],
		[-1, 4],
		[1, -4],
		[1, -3],
		[1, -2],
		[1, 2],
		[1, 3],
		[1, 4],
		// Espejos
		[2, -6],
		[3, -6],
		[4, -6],
		[2, -1],
		[3, -1],
		[4, -1],
		[2, 1],
		[3, 1],
		[4, 1],
		[2, 6],
		[3, 6],
		[4, 6],
		[6, -4],
		[6, -3],
		[6, -2],
		[6, 2],
		[6, 3],
		[6, 4],
	]

	for (let [dr, dc] of pattern) {
		grid[r + dr][c + dc] = 1
	}
}

// ============================================
// SPACESHIPS (Naves Espaciales)
// ============================================

/**
 * Glider - La nave más famosa
 * Se mueve en diagonal (1 celda cada 4 generaciones)
 */
function setGlider(r, c) {
	grid[r][c + 1] = 1
	grid[r + 1][c + 2] = 1
	grid[r + 2][c] = 1
	grid[r + 2][c + 1] = 1
	grid[r + 2][c + 2] = 1
}

/**
 * LWSS (Lightweight Spaceship) - Nave ligera
 * Se mueve horizontalmente hacia la derecha
 */
function setLWSS(r, c) {
	grid[r][c + 1] = 1
	grid[r][c + 4] = 1
	grid[r + 1][c] = 1
	grid[r + 2][c] = 1
	grid[r + 2][c + 4] = 1
	grid[r + 3][c] = 1
	grid[r + 3][c + 1] = 1
	grid[r + 3][c + 2] = 1
	grid[r + 3][c + 3] = 1
}

/**
 * MWSS (Middleweight Spaceship) - Nave media
 */
function setMWSS(r, c) {
	grid[r][c + 2] = 1
	grid[r + 1][c] = 1
	grid[r + 1][c + 4] = 1
	grid[r + 2][c] = 1
	grid[r + 3][c] = 1
	grid[r + 3][c + 4] = 1
	grid[r + 4][c] = 1
	grid[r + 4][c + 1] = 1
	grid[r + 4][c + 2] = 1
	grid[r + 4][c + 3] = 1
}

/**
 * HWSS (Heavyweight Spaceship) - Nave pesada
 */
function setHWSS(r, c) {
	grid[r][c + 2] = 1
	grid[r][c + 3] = 1
	grid[r + 1][c] = 1
	grid[r + 1][c + 5] = 1
	grid[r + 2][c] = 1
	grid[r + 3][c] = 1
	grid[r + 3][c + 5] = 1
	grid[r + 4][c] = 1
	grid[r + 4][c + 1] = 1
	grid[r + 4][c + 2] = 1
	grid[r + 4][c + 3] = 1
	grid[r + 4][c + 4] = 1
}

// ============================================
// METHUSELAHS (Matusalenes)
// ============================================

/**
 * R-pentomino - ¡5 células que duran 1103 generaciones!
 * Uno de los patrones más caóticos
 */
function setRPentomino(r, c) {
	grid[r][c + 1] = 1
	grid[r][c + 2] = 1
	grid[r + 1][c] = 1
	grid[r + 1][c + 1] = 1
	grid[r + 2][c + 1] = 1
}

/**
 * Acorn (Bellota) - 7 células que duran 5206 generaciones
 */
function setAcorn(r, c) {
	grid[r][c + 1] = 1
	grid[r + 1][c + 3] = 1
	grid[r + 2][c] = 1
	grid[r + 2][c + 1] = 1
	grid[r + 2][c + 4] = 1
	grid[r + 2][c + 5] = 1
	grid[r + 2][c + 6] = 1
}

/**
 * Diehard - 7 células que desaparecen después de 130 generaciones
 */
function setDiehard(r, c) {
	grid[r][c + 6] = 1
	grid[r + 1][c] = 1
	grid[r + 1][c + 1] = 1
	grid[r + 2][c + 1] = 1
	grid[r + 2][c + 5] = 1
	grid[r + 2][c + 6] = 1
	grid[r + 2][c + 7] = 1
}

// ============================================
// OTROS PATRONES INTERESANTES
// ============================================

/**
 * Pentadecathlon - Oscilador de periodo 15
 */
function setPentadecathlon(r, c) {
	// Configuración horizontal
	for (let i = 0; i < 10; i++) {
		grid[r][c + i] = 1
	}
	grid[r - 1][c + 2] = 1
	grid[r - 1][c + 7] = 1
	grid[r + 1][c + 2] = 1
	grid[r + 1][c + 7] = 1
}

/**
 * Galaxy - Oscilador de periodo 8 con simetría rotacional
 */
function setGalaxy(r, c) {
	// Brazo superior-izquierdo
	for (let i = 0; i < 6; i++) {
		grid[r - 3][c - 3 + i] = 1
		grid[r - 2][c - 3 + i] = 1
	}
	grid[r - 1][c - 3] = 1
	grid[r][c - 3] = 1
	grid[r + 1][c - 3] = 1

	// Brazo inferior-derecho (espejo rotado)
	for (let i = 0; i < 6; i++) {
		grid[r + 2][c - 2 + i] = 1
		grid[r + 3][c - 2 + i] = 1
	}
	grid[r - 1][c + 3] = 1
	grid[r][c + 3] = 1
	grid[r + 1][c + 3] = 1
}

// ============================================
// FUNCIÓN DE DEMOSTRACIÓN
// ============================================

/**
 * Crea una demostración con varios patrones
 * Úsala para el Ejercicio 5
 */
function demoPatterns() {
	clearAll() // Limpiar todo primero

	const centerR = Math.floor(ROWS / 2)
	const centerC = Math.floor(COLS / 2)

	// Colocar varios patrones en el tablero
	setBlinker(10, 10)
	setToad(10, 20)
	setBeacon(10, 30)
	setGlider(5, 5)
	setBlock(20, 10)
	setBeehive(20, 20)
	setLWSS(30, 15)

	draw()
	console.log('✨ Patrones demostración cargados')
}

// ============================================
// MENÚ DE PATRONES
// ============================================

/**
 * Función auxiliar para crear un patrón específico
 * @param {string} patternName - Nombre del patrón
 */
function createPattern(patternName) {
	clearAll()

	const centerR = Math.floor(ROWS / 2)
	const centerC = Math.floor(COLS / 2)

	switch (patternName.toLowerCase()) {
		case 'blinker':
			setBlinker(centerR, centerC)
			break
		case 'toad':
			setToad(centerR, centerC)
			break
		case 'beacon':
			setBeacon(centerR, centerC)
			break
		case 'glider':
			setGlider(centerR, centerC)
			break
		case 'lwss':
			setLWSS(centerR, centerC)
			break
		case 'pulsar':
			setPulsar(centerR, centerC)
			break
		case 'rpentomino':
			setRPentomino(centerR, centerC)
			break
		case 'acorn':
			setAcorn(centerR, centerC)
			break
		case 'block':
			setBlock(centerR, centerC)
			break
		case 'beehive':
			setBeehive(centerR, centerC)
			break
		default:
			console.log('❌ Patrón no encontrado')
			return
	}

	draw()
	console.log(`✅ Patrón "${patternName}" creado`)
}

// Exportar funciones para usar en consola
// Puedes llamarlas así: createPattern('glider')
