// ============================================
// Quiz final — 10 preguntas
// ============================================

const quizQuestions = [
  {
    q: '¿En qué región de Chile se originó el mito de La Pincoya?',
    options: ['Atacama', 'Chiloé', 'Patagonia', 'Santiago'],
    correct: 1,
    explain: 'La Pincoya es parte de la mitología de Chiloé, un archipiélago mágico al sur de Chile.'
  },
  {
    q: '¿Cómo se describe físicamente a La Pincoya?',
    options: ['Una anciana sabia', 'Una joven hermosa con cabello dorado', 'Un pez gigante', 'Una niña pequeña'],
    correct: 1,
    explain: 'Es descrita como una joven hermosa con largo cabello dorado y vestida con algas marinas.'
  },
  {
    q: '¿Qué significa que La Pincoya dance mirando hacia el mar?',
    options: ['Que habrá tormenta', 'Que habrá abundancia de peces', 'Que está triste', 'Que habrá lluvia'],
    correct: 1,
    explain: 'Cuando danza mirando al mar, los pescadores tendrán un año abundante.'
  },
  {
    q: '¿Y si La Pincoya danza de espaldas al mar?',
    options: ['Habrá escasez de pesca', 'Llegará el verano', 'Habrá buena suerte', 'Aparecerá un barco'],
    correct: 0,
    explain: 'Los peces migrarán lejos y habrá escasez. Los pescadores deberán esperar.'
  },
  {
    q: '¿Con quién está casada La Pincoya?',
    options: ['El Trauco', 'Pincoy', 'Millalobo', 'El Caleuche'],
    correct: 1,
    explain: 'Está casada con Pincoy, quien canta para atraer a los peces.'
  },
  {
    q: '¿Quiénes son los padres de La Pincoya?',
    options: ['El Caleuche y la Sirena', 'Millalobo y la Huenchula', 'El Trauco y la Fiura', 'Dos pescadores'],
    correct: 1,
    explain: 'Su padre es Millalobo (rey del mar) y su madre es la Huenchula (una mujer mortal).'
  },
  {
    q: '¿Cuál es la misión principal de La Pincoya en el mar?',
    options: ['Asustar a los pescadores', 'Fertilizar los peces y mariscos', 'Esconder los barcos', 'Cantar canciones'],
    correct: 1,
    explain: 'Fertiliza los peces y mariscos para que las costas de Chiloé estén llenas de comida.'
  },
  {
    q: '¿Qué tipo de ropa usa La Pincoya?',
    options: ['Un vestido de oro', 'Ropa de algas marinas', 'Un traje de cuero', 'No usa ropa'],
    correct: 1,
    explain: 'La Pincoya viste con algas marinas, que ella misma teje.'
  },
  {
    q: '¿A quiénes ayuda La Pincoya cuando están en peligro?',
    options: ['A los turistas', 'A los pescadores y náufragos', 'A los comerciantes', 'A los agricultores'],
    correct: 1,
    explain: 'Rescata a pescadores y náufragos, llevándolos sanos a la costa.'
  },
  {
    q: '¿Cuál de estos NO es un personaje de la mitología chilota?',
    options: ['El Trauco', 'El Caleuche', 'La Fiura', 'El Minotauro'],
    correct: 3,
    explain: 'El Minotauro es de la mitología griega. El resto son todos de Chiloé.'
  },
];

let currentQ = 0;
let score = 0;
let selectedOption = null;

const questionEl = document.getElementById('quiz-question');
const optionsEl = document.getElementById('quiz-options');
const feedbackEl = document.getElementById('quiz-feedback');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const nextBtn = document.getElementById('next-btn');
const resultScreen = document.getElementById('quiz-result');
const quizContainer = document.getElementById('quiz-container');

function renderQuestion() {
  const q = quizQuestions[currentQ];
  selectedOption = null;
  questionEl.textContent = q.q;
  optionsEl.innerHTML = q.options.map((opt, i) =>
    `<button class="quiz-opt" data-idx="${i}">${opt}</button>`
  ).join('');
  feedbackEl.className = '';
  feedbackEl.textContent = '';
  nextBtn.style.display = 'none';

  progressFill.style.width = ((currentQ) / quizQuestions.length * 100) + '%';
  progressText.textContent = `Pregunta ${currentQ + 1} de ${quizQuestions.length}`;

  optionsEl.querySelectorAll('.quiz-opt').forEach(btn => {
    btn.addEventListener('click', () => handleAnswer(parseInt(btn.dataset.idx, 10), btn));
  });
}

function handleAnswer(idx, btn) {
  if (selectedOption !== null) return;
  selectedOption = idx;

  const q = quizQuestions[currentQ];
  const buttons = optionsEl.querySelectorAll('.quiz-opt');
  buttons.forEach(b => b.disabled = true);

  if (idx === q.correct) {
    btn.classList.add('correct');
    score++;
    feedbackEl.className = 'show ok';
    feedbackEl.textContent = '🌟 ¡Correcto! ' + q.explain;
  } else {
    btn.classList.add('wrong');
    buttons[q.correct].classList.add('correct');
    feedbackEl.className = 'show no';
    feedbackEl.textContent = '🤔 No era esa. ' + q.explain;
  }

  nextBtn.style.display = 'inline-block';
  nextBtn.textContent = currentQ === quizQuestions.length - 1 ? 'Ver resultado 🎯' : 'Siguiente →';
}

nextBtn.addEventListener('click', () => {
  currentQ++;
  if (currentQ >= quizQuestions.length) {
    showResult();
  } else {
    renderQuestion();
  }
});

function showResult() {
  quizContainer.style.display = 'none';
  resultScreen.style.display = 'block';

  const titleEl = document.getElementById('result-title');
  const scoreEl = document.getElementById('result-score');
  const msgEl = document.getElementById('result-message');

  scoreEl.textContent = `${score} / ${quizQuestions.length}`;

  if (score === quizQuestions.length) {
    titleEl.textContent = '🏆 ¡Perfecto!';
    msgEl.textContent = '¡Sos una experta en La Pincoya! 🧜‍♀️✨';
  } else if (score >= 8) {
    titleEl.textContent = '🌟 ¡Excelente!';
    msgEl.textContent = '¡Aprendiste mucho sobre la mitología chilota!';
  } else if (score >= 5) {
    titleEl.textContent = '💪 ¡Bien!';
    msgEl.textContent = 'Vas por buen camino. ¿Leés otra vez la historia y lo intentás de nuevo?';
  } else {
    titleEl.textContent = '📖 ¡A seguir aprendiendo!';
    msgEl.textContent = 'La Pincoya tiene muchos secretos. Volvé a la historia y probá de nuevo.';
  }
}

document.getElementById('restart-btn').addEventListener('click', () => {
  currentQ = 0;
  score = 0;
  quizContainer.style.display = 'block';
  resultScreen.style.display = 'none';
  renderQuestion();
});

renderQuestion();
