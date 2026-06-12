const WORLDS = {
  mundo1: {
    id: "mundo1",
    title: "Mundo 1",
    subtitle: "Números, Cantidades, Ordinales, Escalas",
    description: "Clasifica conceptos entre número, cantidad, ordinal y escala.",
    color: "#7c5cfc",
    categories: {
      right: { name: "Número",   color: "#3498db" },
      left:  { name: "Cantidad", color: "#e67e22" },
      up:    { name: "Ordinal",  color: "#9b59b6" },
      down:  { name: "Escala",   color: "#1abc9c" },
    },
    cards: [
      // ── NÚMEROS (right) ──
      { id: 1,  text: "3",           category: "number",   explanation: "3 es un número entero abstracto." },
      { id: 2,  text: "π",           category: "number",   explanation: "π (pi) es un número irracional." },
      { id: 3,  text: "√2",          category: "number",   explanation: "√2 es un número irracional." },
      { id: 4,  text: "a dozen",     category: "number",   explanation: "A dozen representa el número 12." },
      { id: 5,  text: "a pair",      category: "number",   explanation: "A pair representa el número 2." },
      { id: 6,  text: "⅓",           category: "number",   explanation: "⅓ es un número fraccionario." },
      { id: 7,  text: "0.5",         category: "number",   explanation: "0.5 es un número decimal." },
      { id: 8,  text: "a century",   category: "number",   explanation: "A century representa el número 100." },

      // ── CANTIDADES (left) ──
      { id: 9,  text: "1 meter",     category: "quantity", explanation: "1 meter es una unidad concreta de longitud." },
      { id: 10, text: "g (gravity)", category: "quantity", explanation: "g es la aceleración de la gravedad (9.8 m/s²)." },
      { id: 11, text: "decade",      category: "quantity", explanation: "Década es un periodo concreto de 10 años." },
      { id: 12, text: "pentadactile",category: "quantity", explanation: "Pentadáctile se refiere a 5 dedos, una cantidad concreta." },
      { id: 13, text: "a gallon",    category: "quantity", explanation: "Galón es una unidad concreta de volumen." },
      { id: 14, text: "a mile",      category: "quantity", explanation: "Milla es una unidad concreta de distancia." },
      { id: 15, text: "a ton",       category: "quantity", explanation: "Tonelada es una unidad concreta de peso/masa." },
      { id: 16, text: "a century (years)", category: "quantity", explanation: "Un siglo como periodo concreto de 100 años." },

      // ── ORDINALES (up) ──
      { id: 17, text: "first",       category: "ordinal",  explanation: "First indica la posición 1° en una secuencia." },
      { id: 18, text: "third",       category: "ordinal",  explanation: "Third indica la posición 3° en una secuencia." },
      { id: 19, text: "I",           category: "ordinal",  explanation: "I (1) en números romanos indica posición/orden." },
      { id: 20, text: "IV",          category: "ordinal",  explanation: "IV (4) en números romanos indica posición/orden." },
      { id: 21, text: "VI",          category: "ordinal",  explanation: "VI (6) en números romanos indica posición/orden." },
      { id: 22, text: "eleventh",    category: "ordinal",  explanation: "Eleventh indica la posición 11° en una secuencia." },
      { id: 23, text: "last",        category: "ordinal",  explanation: "Last indica la posición final en una secuencia." },
      { id: 24, text: "next",        category: "ordinal",  explanation: "Next indica la posición inmediatamente posterior." },

      // ── ESCALAS (down) ──
      { id: 25, text: "kilo",        category: "scale",    explanation: "Kilo (k) = factor de 10³ = 1000." },
      { id: 26, text: "mega",        category: "scale",    explanation: "Mega (M) = factor de 10⁶ = 1,000,000." },
      { id: 27, text: "triple",      category: "scale",    explanation: "Triple = factor multiplicativo ×3." },
      { id: 28, text: "double",      category: "scale",    explanation: "Double = factor multiplicativo ×2." },
      { id: 29, text: "micro",       category: "scale",    explanation: "Micro (μ) = factor de 10⁻⁶ = 0.000001." },
      { id: 30, text: "milli",       category: "scale",    explanation: "Milli (m) = factor de 10⁻³ = 0.001." },
      { id: 31, text: "half",        category: "scale",    explanation: "Half = factor multiplicativo ×½ = 0.5." },
      { id: 32, text: "giga",        category: "scale",    explanation: "Giga (G) = factor de 10⁹ = 1,000,000,000." },

      // ── MIX extra ──
      { id: 33, text: "⅔",           category: "number",   explanation: "⅔ es un número fraccionario." },
      { id: 34, text: "a yard",      category: "quantity", explanation: "Yarda es una unidad concreta de longitud (0.914 m)." },
      { id: 35, text: "VII",         category: "ordinal",  explanation: "VII (7) en números romanos indica posición/orden." },
      { id: 36, text: "centi",       category: "scale",    explanation: "Centi (c) = factor de 10⁻² = 0.01." },
    ],
  },
};

const WORLD_LIST = Object.keys(WORLDS).map((id) => ({
  id,
  title: WORLDS[id].title,
  subtitle: WORLDS[id].subtitle,
  color: WORLDS[id].color,
  locked: false,
}));
