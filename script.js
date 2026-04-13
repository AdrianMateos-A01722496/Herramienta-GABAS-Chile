const RESPONSE_OPTIONS = [
  { label: "Nunca", value: 0 },
  { label: "Rara vez", value: 1 },
  { label: "A veces", value: 2 },
  { label: "Casi siempre", value: 3 },
  { label: "Siempre", value: 4 },
];

const questionnaire = [
  {
    id: 1,
    title: "Consumo de alimentos frescos",
    question:
      "¿Consumes alimentos frescos provenientes de mercados, ferias o establecimientos confiables?",
    recommendations: {
      Nunca:
        "Empieza incorporando al menos 1 alimento fresco al día y prioriza compras en mercados establecidos.",
      "Rara vez":
        "Intenta sustituir algunos productos procesados por frutas, verduras o alimentos frescos 2–3 veces por semana.",
      "A veces":
        "Buen inicio; busca que la mayoría de tus compras semanales incluyan alimentos frescos.",
      "Casi siempre":
        "Excelente hábito, procura mantener variedad en los alimentos frescos que eliges.",
      Siempre: "¡Excelente! Continúa priorizando alimentos frescos y de calidad.",
    },
  },
  {
    id: 2,
    title: "Consumo de frutas y verduras",
    question:
      "¿Incluyes verduras y frutas en la mayoría de tus comidas diarias?",
    recommendations: {
      Nunca:
        "Agrega una porción de fruta o verdura a una comida diaria para comenzar.",
      "Rara vez":
        "Propón incluir verduras en una comida principal al día.",
      "A veces":
        "Busca llegar a porciones de frutas/verduras en al menos 2–3 comidas diarias.",
      "Casi siempre":
        "Muy buen hábito; sigue variando colores y tipos de vegetales.",
      Siempre: "Excelente, mantén una alimentación colorida y diversa.",
    },
  },
  {
    id: 3,
    title: "Consumo de legumbres",
    question:
      "¿Consumes legumbres (frijoles, lentejas, garbanzos, habas, etc.) en guisos, ensaladas u otras preparaciones?",
    recommendations: {
      Nunca:
        "Introduce legumbres una vez por semana en sopas, ensaladas o guisos.",
      "Rara vez": "Incrementa gradualmente a 2 veces por semana.",
      "A veces":
        "Buen progreso; intenta hacerlas parte habitual de tu menú semanal.",
      "Casi siempre":
        "Excelente frecuencia, mantén variedad entre diferentes legumbres.",
      Siempre:
        "Muy bien, continúalas como fuente importante de proteína y fibra.",
    },
  },
  {
    id: 4,
    title: "Consumo de agua",
    question:
      "¿Bebes agua varias veces al día en lugar de sustituirla por jugos o bebidas azucaradas?",
    recommendations: {
      Nunca: "Sustituye una bebida azucarada diaria por agua.",
      "Rara vez": "Lleva una botella contigo para aumentar tu consumo.",
      "A veces":
        "Intenta establecer horarios recordatorio para beber agua.",
      "Casi siempre": "Muy buen hábito, mantén una hidratación constante.",
      Siempre: "Excelente, sigue priorizando el agua como bebida principal.",
    },
  },
  {
    id: 5,
    title: "Consumo de lácteos",
    question:
      "¿Consumes productos lácteos de manera regular como parte de tu alimentación?",
    recommendations: {
      Nunca:
        "Considera incorporar lácteos o alternativas fortificadas si no consumes por preferencia/restricción.",
      "Rara vez":
        "Intenta añadir pequeñas porciones varias veces por semana.",
      "A veces":
        "Buen hábito; busca regularidad según tus necesidades nutricionales.",
      "Casi siempre": "Muy bien, mantén un consumo equilibrado.",
      Siempre: "Excelente, continúa con consumo moderado y balanceado.",
    },
  },
  {
    id: 6,
    title: "Consumo de pescados, mariscos o algas",
    question:
      "¿Consumes pescados, mariscos o algas provenientes de lugares autorizados/confiables?",
    recommendations: {
      Nunca:
        "Considera incorporar pescado 1 vez por semana si es accesible para ti.",
      "Rara vez": "Busca aumentar gradualmente su frecuencia de consumo.",
      "A veces": "Buen hábito; intenta mantener constancia semanal.",
      "Casi siempre": "Excelente frecuencia, procura variedad de especies.",
      Siempre: "Muy bien, mantén eligiendo fuentes confiables y seguras.",
    },
  },
  {
    id: 7,
    title: "Consumo de ultraprocesados",
    question:
      "¿Evitas consumir productos ultraprocesados o con sellos de advertencia “ALTOS EN”?",
    recommendations: {
      Nunca:
        "Empieza reduciendo un ultraprocesado frecuente por semana.",
      "Rara vez":
        "Identifica cuáles productos puedes sustituir por opciones naturales.",
      "A veces":
        "Buen inicio; busca disminuir su frecuencia gradualmente.",
      "Casi siempre":
        "Muy buen control, continúa priorizando alimentos naturales.",
      Siempre: "Excelente hábito, sigue leyendo etiquetas y evitando excesos.",
    },
  },
  {
    id: 8,
    title: "Participación en cocina",
    question:
      "¿Participas o compartes tareas de cocina y disfrutas preparar recetas nuevas o tradicionales?",
    recommendations: {
      Nunca:
        "Comienza ayudando en preparaciones simples una vez por semana.",
      "Rara vez":
        "Intenta involucrarte más en la planeación o preparación de comidas.",
      "A veces":
        "Buen hábito; cocinar más puede mejorar tu relación con la alimentación.",
      "Casi siempre":
        "Excelente participación, continúa explorando nuevas recetas.",
      Siempre: "Muy bien, sigue fomentando hábitos culinarios saludables.",
    },
  },
  {
    id: 9,
    title: "Comer sin pantallas y en compañía",
    question:
      "¿Comes sin pantallas y acompañado(a) de otras personas cuando es posible?",
    recommendations: {
      Nunca: "Intenta una comida al día sin pantallas.",
      "Rara vez":
        "Establece pequeños momentos de comida consciente sin distracciones.",
      "A veces":
        "Buen inicio; busca hacerlo en la mayoría de tus comidas.",
      "Casi siempre":
        "Excelente hábito, mejora la atención plena al comer.",
      Siempre:
        "Muy bien, continúa favoreciendo una alimentación consciente.",
    },
  },
  {
    id: 10,
    title: "Sustentabilidad alimentaria",
    question:
      "¿Tomas acciones para reducir el desperdicio de comida, ahorrar agua y reciclar/separar basura?",
    recommendations: {
      Nunca:
        "Comienza separando residuos o planificando mejor tus compras.",
      "Rara vez":
        "Identifica una acción ecológica para implementar semanalmente.",
      "A veces":
        "Buen progreso; busca convertir estas prácticas en rutina.",
      "Casi siempre": "Excelente compromiso ambiental, sigue así.",
      Siempre: "¡Felicidades! Mantienes hábitos responsables con el ambiente.",
    },
  },
];

const answers = {};

const questionsContainer = document.getElementById("questions-container");
const form = document.getElementById("questionnaire-form");
const validationMessage = document.getElementById("validation-message");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const resultsSection = document.getElementById("results-section");
const rawScoreElement = document.getElementById("raw-score");
const percentageScoreElement = document.getElementById("percentage-score");
const resultCategoryElement = document.getElementById("result-category");
const resultExplanationElement = document.getElementById("result-explanation");
const recommendationsList = document.getElementById("recommendations-list");
const resetButton = document.getElementById("reset-button");
const printButton = document.getElementById("print-button");

function renderQuestions() {
  questionsContainer.innerHTML = questionnaire
    .map((item) => {
      const optionsMarkup = RESPONSE_OPTIONS.map((option) => {
        const inputId = `q${item.id}-${option.value}`;

        return `
          <div class="option-chip">
            <input
              type="radio"
              name="question-${item.id}"
              id="${inputId}"
              value="${option.value}"
              data-question-id="${item.id}"
              data-label="${option.label}"
            />
            <label for="${inputId}">${option.label}</label>
          </div>
        `;
      }).join("");

      return `
        <fieldset class="question-card" id="question-card-${item.id}">
          <legend class="question-header">
            <span class="question-number">${item.id}</span>
            <span class="question-text">${item.question}</span>
          </legend>
          <div class="options-grid">${optionsMarkup}</div>
        </fieldset>
      `;
    })
    .join("");
}

function updateProgress() {
  const answeredCount = Object.keys(answers).length;
  const percentage = (answeredCount / questionnaire.length) * 100;

  progressText.textContent = `${answeredCount} de ${questionnaire.length} respondidas`;
  progressFill.style.width = `${percentage}%`;
}

function validateAnswers() {
  const missingQuestions = questionnaire.filter((item) => !(item.id in answers));

  document.querySelectorAll(".question-card").forEach((card) => {
    card.classList.remove("is-incomplete");
  });

  if (missingQuestions.length === 0) {
    validationMessage.textContent = "";
    validationMessage.classList.add("hidden");
    return [];
  }

  missingQuestions.forEach((item) => {
    document
      .getElementById(`question-card-${item.id}`)
      .classList.add("is-incomplete");
  });

  const missingLabels = missingQuestions.map((item) => item.id).join(", ");
  validationMessage.textContent = `Debes responder todas las preguntas antes de continuar. Faltan las preguntas: ${missingLabels}.`;
  validationMessage.classList.remove("hidden");
  return missingQuestions;
}

function calculateRawScore() {
  return Object.values(answers).reduce((total, answer) => total + answer.value, 0);
}

function calculatePercentageScore(rawScore) {
  return (rawScore / 40) * 100;
}

function getInterpretation(percentageScore) {
  if (percentageScore <= 24) {
    return {
      category: "Muy baja adherencia a hábitos de alimentación saludable",
      explanation:
        "El puntaje sugiere una adherencia muy limitada a los hábitos evaluados. Conviene priorizar cambios graduales y sostenidos en la selección de alimentos, hidratación y entorno de la alimentación.",
    };
  }

  if (percentageScore <= 49) {
    return {
      category: "Baja adherencia",
      explanation:
        "El resultado muestra presencia parcial de prácticas saludables, pero todavía con varias áreas por fortalecer. Un plan de mejoras concretas puede elevar la calidad global de la alimentación.",
    };
  }

  if (percentageScore <= 74) {
    return {
      category: "Adherencia moderada",
      explanation:
        "El puntaje indica una base favorable de hábitos de alimentación saludable. Aun así, existen oportunidades para consolidar mayor regularidad y variedad en las conductas evaluadas.",
    };
  }

  return {
    category: "Buena adherencia",
    explanation:
      "El resultado refleja una buena adherencia a los hábitos alimentarios evaluados. La recomendación principal es mantener la constancia y seguir reforzando la diversidad y sostenibilidad de estas prácticas.",
  };
}

function generateRecommendations() {
  return questionnaire.map((item) => {
    const selectedAnswer = answers[item.id];

    return {
      title: item.title,
      selectedLabel: selectedAnswer.label,
      recommendation: item.recommendations[selectedAnswer.label],
    };
  });
}

function renderResults() {
  const rawScore = calculateRawScore();
  const percentageScore = calculatePercentageScore(rawScore);
  const interpretation = getInterpretation(percentageScore);
  const recommendations = generateRecommendations();
  const roundedPercentage = Number.isInteger(percentageScore)
    ? percentageScore.toString()
    : percentageScore.toFixed(1);

  rawScoreElement.textContent = `${rawScore} / 40`;
  percentageScoreElement.textContent = `${roundedPercentage}%`;
  resultCategoryElement.textContent = interpretation.category;
  resultExplanationElement.textContent = interpretation.explanation;

  recommendationsList.innerHTML = recommendations
    .map(
      (item) => `
        <article class="recommendation-card">
          <h4>${item.title}</h4>
          <p class="recommendation-meta">Respuesta elegida: ${item.selectedLabel}</p>
          <p class="recommendation-text">${item.recommendation}</p>
        </article>
      `
    )
    .join("");

  resultsSection.classList.remove("hidden");
  resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetQuestionnaire() {
  Object.keys(answers).forEach((key) => {
    delete answers[key];
  });

  form.reset();
  validationMessage.textContent = "";
  validationMessage.classList.add("hidden");
  resultsSection.classList.add("hidden");

  document.querySelectorAll(".question-card").forEach((card) => {
    card.classList.remove("is-incomplete");
  });

  updateProgress();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

renderQuestions();
updateProgress();

questionsContainer.addEventListener("change", (event) => {
  const target = event.target;

  if (!(target instanceof HTMLInputElement) || target.type !== "radio") {
    return;
  }

  const questionId = Number(target.dataset.questionId);
  answers[questionId] = {
    value: Number(target.value),
    label: target.dataset.label,
  };

  document
    .getElementById(`question-card-${questionId}`)
    .classList.remove("is-incomplete");

  if (validationMessage.textContent) {
    validateAnswers();
  }

  updateProgress();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const missingQuestions = validateAnswers();
  if (missingQuestions.length > 0) {
    validationMessage.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  renderResults();
});

resetButton.addEventListener("click", resetQuestionnaire);
printButton.addEventListener("click", () => window.print());
