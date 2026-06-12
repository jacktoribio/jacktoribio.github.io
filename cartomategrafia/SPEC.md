# Cartomategrafía: EL IDIOMA DEL RAZONAMIENTO

Especificación técnica y de diseño.

---

## 1. Overview

**Cartomategrafía** es un juego de cartas interactivo para aprender conceptos matemáticos mediante clasificación por deslizamiento (swipe). Cada **Mundo** presenta una temática distinta con 4 categorías de clasificación.

### Audiencia
Estudiantes de matemáticas (nivel primaria a secundaria) y cualquier persona interesada en reforzar conceptos.

### Acceso
Subsite en `jacktoribio.github.io/cartomategrafia/`

---

## 2. Game Mechanics

### 2.1 Swipe System

| Dirección | Acción |
|-----------|--------|
| ➡️ Right | Clasifica en categoría 1 |
| ⬅️ Left | Clasifica en categoría 2 |
| ⬆️ Up | Clasifica en categoría 3 |
| ⬇️ Down | Clasifica en categoría 4 |

Soporte para:
- **Touch**: swipe con dedo en dispositivos móviles
- **Mouse**: click + arrastre en desktop
- **Keyboard**: flechas como alternativa

### 2.2 Card Flow

1. Aparece una tarjeta con un concepto/texto/valor
2. El jugador desliza en una de 4 direcciones
3. **Acierto**: ✓ animación verde, +10 puntos, siguiente carta
4. **Fallo**: ✗ animación roja, se muestra la categoría correcta, siguiente carta
5. Al terminar el mazo → pantalla de resultados (puntaje, % aciertos, tiempo)

### 2.3 Game State

```json
{
  "currentWorld": "mundo1",
  "currentCard": 0,
  "cards": [],
  "score": 0,
  "total": 0,
  "correct": 0,
  "wrong": 0,
  "startTime": null,
  "endTime": null,
  "history": []
}
```

### 2.4 Dificultad

Cada mundo puede tener variantes:
- **Fácil**: menos cartas, sin tiempo límite
- **Normal**: mazo completo, sin tiempo
- **Difícil**: mazo completo + contador de tiempo

---

## 3. Mundo Definitions

### 3.1 Mundo 1: Números, Cantidades, Ordinales, Escalas

| Dirección | Categoría | Descripción | Ejemplos |
|-----------|-----------|-------------|----------|
| ➡️ Right | **Número** | Valores numéricos abstractos o implícitos | `3`, `π`, `√2`, *a dozen* (12), *a pair* (2) |
| ⬅️ Left | **Cantidad** | Medidas concretas de cosas reales | *1 meter*, *g (gravity)*, *decade* (10 años), *pentadactile* (5 dedos) |
| ⬆️ Up | **Ordinal** | Posición, orden, rango | *first*, *third*, `I`, `IV`, `VI`, *eleventh* |
| ⬇️ Down | **Escala** | Factores multiplicativos y prefijos métricos | *kilo* (10³), *mega* (10⁶), *triple* (×3), *double* (×2) |

### 3.2 Mundo 2: [Por definir]

### 3.3 Mundo 3: [Por definir]

### 3.4 Mundo 4: [Por definir]

### 3.5 Mundo 5: [Por definir]

---

## 4. Data Model

### 4.1 Card Schema

```typescript
interface Card {
  id: number;
  text: string;        // Texto mostrado en la tarjeta
  category: "number" | "quantity" | "ordinal" | "scale";
  hint?: string;       // Pista opcional
  explanation?: string; // Explicación tras responder
}
```

### 4.2 World Schema

```typescript
interface World {
  id: string;             // "mundo1"
  title: string;          // "Mundo 1: Números y Cantidades"
  description: string;    // Descripción corta
  categories: {           // Mapeo swipe → categoría
    right: string;
    left: string;
    up: string;
    down: string;
  };
  cards: Card[];          // Mazo de cartas
  color: string;          // Color temático (hex)
}
```

### 4.3 Directory Structure

```
/cartomategrafia/
├── index.html            (hub / menú principal)
├── SPEC.md               (este documento)
├── styles/
│   └── main.css
├── js/
│   ├── app.js            (enrutamiento, carga de mundos)
│   ├── game.js           (máquina de estados del juego)
│   ├── swipe.js          (detección de swipe touch/mouse)
│   └── data/
│       ├── mundo1.js     (datos del Mundo 1)
│       ├── mundo2.js     (placeholder)
│       ├── mundo3.js     (placeholder)
│       ├── mundo4.js     (placeholder)
│       ├── mundo5.js     (placeholder)
│       └── ejercicios.js (ejercicios y respuestas)
└── assets/
    └── cards/            (PDF descargables de mazos físicos)
```

---

## 5. Technical Architecture

### 5.1 Stack
- **Vanilla HTML5** — sin frameworks
- **CSS3** — diseño responsivo, dark theme, animaciones
- **Vanilla JS (ES6+)** — sin dependencias externas
- **GitHub Pages** — hosting estático

### 5.2 Swipe Detection Strategy

Archivo `swipe.js`:
- Eventos `touchstart`, `touchmove`, `touchend` para móvil
- Eventos `mousedown`, `mousemove`, `mouseup` para desktop
- Cálculo de delta X/Y para determinar dirección (umbral mínimo 30px)
- Devolución: `"right"`, `"left"`, `"up"`, `"down"` o `null`

### 5.3 Game State Machine

```
[hub] → selecciona mundo → [playing] → swipe → [feedback] → [playing]
                                                    ↓ (fin mazo)
                                              [results] → replay → [playing]
                                                        → menu → [hub]
```

### 5.4 Naming Conventions
- Funciones: `camelCase`
- Constantes: `UPPER_SNAKE_CASE`
- Archivos: `lowercase-with-hyphens.js`
- Variables CSS: `--kebab-case`

### 5.5 Responsive Design
- Mobile-first
- Breakpoints: 480px, 768px, 1024px
- Tarjetas adaptables al ancho de pantalla

---

## 6. Card Decks (Printable)

Los mazos físicos descargables en PDF contendrán:
- Portada del mundo
- Instrucciones de juego físico
- 20–40 cartas por mazo (concepto en anverso, categoría en reverso)
- Formato: carta tamaño poker (63×88mm) en hoja A4 para imprimir

---

## 7. Exercises

### 7.1 Format
Los ejercicios complementarios estarán en formato pregunta-respuesta:

```json
{
  "id": "e01",
  "world": "mundo1",
  "question": "¿'A dozen' es un número, cantidad, ordinal o escala?",
  "answer": "number",
  "explanation": "A dozen representa el número 12"
}
```

### 7.2 Answer Key
Sección de respuestas con explicaciones detalladas para cada ejercicio.

---

## 8. Roadmap

| Fase | Contenido |
|------|-----------|
| **Fase 1** | SPEC.md + Hub page + Mundo 1 + swipe engine |
| **Fase 2** | Mundo 2 |
| **Fase 3** | Mundo 3 |
| **Fase 4** | Mundo 4 |
| **Fase 5** | Mundo 5 + ejercicios + apéndice |
| **Fase 6** | Mazos PDF descargables |
