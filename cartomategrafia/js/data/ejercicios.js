const EJERCICIOS = {
  mundo1: [
    {
      id: "e01",
      question: "¿'A dozen' es un número, cantidad, ordinal o escala?",
      answer: "number",
      explanation: "'A dozen' representa el número 12, un valor numérico abstracto.",
    },
    {
      id: "e02",
      question: "¿'1 meter' es un número, cantidad, ordinal o escala?",
      answer: "quantity",
      explanation: "1 meter es una unidad concreta de longitud, una cantidad física.",
    },
    {
      id: "e03",
      question: "¿'First' es un número, cantidad, ordinal o escala?",
      answer: "ordinal",
      explanation: "'First' indica la primera posición en una secuencia ordenada.",
    },
    {
      id: "e04",
      question: "¿'Kilo' es un número, cantidad, ordinal o escala?",
      answer: "scale",
      explanation: "'Kilo' es un prefijo que representa el factor 10³.",
    },
    {
      id: "e05",
      question: "¿'π' es un número, cantidad, ordinal o escala?",
      answer: "number",
      explanation: "π (pi) es un número irracional, un valor matemático abstracto.",
    },
    {
      id: "e06",
      question: "¿'Double' es un número, cantidad, ordinal o escala?",
      answer: "scale",
      explanation: "'Double' representa el factor multiplicativo ×2.",
    },
    {
      id: "e07",
      question: "¿'g (gravity)' es un número, cantidad, ordinal o escala?",
      answer: "quantity",
      explanation: "g (gravedad = 9.8 m/s²) es una cantidad física concreta.",
    },
    {
      id: "e08",
      question: "¿'XI' es un número, cantidad, ordinal o escala?",
      answer: "ordinal",
      explanation: "XI (11 en romanos) representa una posición en una secuencia ordenada.",
    },
    {
      id: "e09",
      question: "¿'A ton' es un número, cantidad, ordinal o escala?",
      answer: "quantity",
      explanation: "Una tonelada es una unidad concreta de peso/masa.",
    },
    {
      id: "e10",
      question: "¿'Milli' es un número, cantidad, ordinal o escala?",
      answer: "scale",
      explanation: "'Milli' (m) es un prefijo que representa el factor 10⁻³.",
    },
  ],
};

function getEjercicios(worldId) {
  return EJERCICIOS[worldId] || [];
}
