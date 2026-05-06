// =============================================
//   RETO MATEMÁTICO — Lógica del Juego
//   Para niños de 4° de primaria 🎉
// =============================================

const QUESTIONS = [
  {
    tag: "Cambio – Aumento",
    text: "En una papelería había 245 cuadernos en la mañana. Durante el día llegaron 120 cuadernos más. ¿Cuántos cuadernos hay ahora en la papelería?",
    options: ["355", "365", "375", "345"],
    correct: 1
  },
  {
    tag: "Cambio – Disminución",
    text: "En una biblioteca había 560 libros. Durante la semana se prestaron 175 libros. ¿Cuántos libros quedaron en la biblioteca?",
    options: ["385", "395", "375", "405"],
    correct: 0
  },
  {
    tag: "Cambio – Cantidad inicial desconocida",
    text: "En una tienda se vendieron 350 jugos en total durante el día. En la tarde se vendieron 140 jugos. ¿Cuántos jugos se vendieron en la mañana?",
    options: ["200", "210", "220", "190"],
    correct: 1
  },
  {
    tag: "Comparación",
    text: "El grado cuarto recolectó 420 kg de cartón y el grado quinto recolectó 365 kg. ¿Cuántos kilogramos más recolectó el grado cuarto que el grado quinto?",
    options: ["45 kg", "55 kg", "65 kg", "35 kg"],
    correct: 1
  },
  {
    tag: "Comparación – Cantidad desconocida",
    text: "Andrea tiene 150 láminas. Sofía tiene 45 láminas menos que Andrea. ¿Cuántas láminas tiene Sofía?",
    options: ["95", "105", "115", "100"],
    correct: 1
  },
  {
    tag: "Igualación – Agregar para igualar",
    text: "Mateo tiene 980 puntos en un videojuego y Daniel tiene 850 puntos. ¿Cuántos puntos necesita ganar Daniel para tener la misma cantidad que Mateo?",
    options: ["120", "130", "140", "110"],
    correct: 1
  },
  {
    tag: "Igualación – Quitar para igualar",
    text: "Laura tiene 3.200 pesos y Mariana tiene 2.750 pesos. ¿Cuánto dinero se le debe quitar a Laura para que tenga la misma cantidad de dinero que Mariana?",
    options: ["350", "450", "400", "300"],
    correct: 1
  },
  {
    tag: "Igualación – Cantidad inicial desconocida",
    text: "Valentina recorrió 5.480 metros en bicicleta. Si Samuel caminara 620 metros más, recorrería la misma distancia que Valentina. ¿Cuántos metros ha recorrido Samuel?",
    options: ["4.760", "4.860", "4.960", "4.660"],
    correct: 0
  }
];

const LETTERS = ['A', 'B', 'C', 'D'];
const COLORS_LETTER = ['#8B5CF6', '#3B82F6', '#EC4899', '#F97316'];
const POINTS_CORRECT = 10;
const POINTS_WRONG = -5;

// ---- State ----
let currentQ = 0;
let score = 0;
let selectedOption = null;
let correctCount = 0;
let wrongCount = 0;
let shuffledCorrectIndex = 0; // índice correcto DESPUÉS de mezclar

// ---- DOM ----
const screens = {
  start:    document.getElementById('screen-start'),
  game:     document.getElementById('screen-game'),
  feedback: document.getElementById('screen-feedback'),
  end:      document.getElementById('screen-end')
};

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
}

// ---- Listeners ----
document.getElementById('btn-start').addEventListener('click', startGame);
document.getElementById('btn-confirm').addEventListener('click', confirmAnswer);
document.getElementById('btn-next').addEventListener('click', nextQuestion);
document.getElementById('btn-restart').addEventListener('click', restartGame);

// ---- Game Logic ----
function startGame() {
  currentQ = 0; score = 0; correctCount = 0; wrongCount = 0; selectedOption = null;
  showScreen('game');
  renderQuestion();
}

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function renderQuestion() {
  const q = QUESTIONS[currentQ];
  selectedOption = null;

  document.getElementById('q-current').textContent = currentQ + 1;
  document.getElementById('q-total').textContent = QUESTIONS.length;
  document.getElementById('score-display').textContent = score;
  document.getElementById('progress-fill').style.width = ((currentQ / QUESTIONS.length) * 100) + '%';

  document.getElementById('question-tag').textContent = q.tag;
  document.getElementById('question-number').textContent = `Pregunta ${currentQ + 1}`;
  document.getElementById('question-text').textContent = q.text;

  // Re-animate card
  const card = document.getElementById('question-card');
  card.style.animation = 'none';
  void card.offsetWidth;
  card.style.animation = 'cardEnter .45s cubic-bezier(.175,.885,.32,1.275) both';

  // Mezclar opciones aleatoriamente
  const correctText = q.options[q.correct];
  const indices = shuffle([0, 1, 2, 3]);
  const shuffledOptions = indices.map(i => q.options[i]);
  shuffledCorrectIndex = shuffledOptions.indexOf(correctText);

  // Build options
  const grid = document.getElementById('options-grid');
  grid.innerHTML = '';
  shuffledOptions.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.dataset.index = i;
    btn.innerHTML = `
      <span class="option-letter" style="background:${COLORS_LETTER[i]}20;color:${COLORS_LETTER[i]};border:2px solid ${COLORS_LETTER[i]}40">${LETTERS[i]}</span>
      <span class="option-text">${opt}</span>
    `;
    btn.addEventListener('click', () => selectOption(i));
    grid.appendChild(btn);
  });

  const confirmBtn = document.getElementById('btn-confirm');
  confirmBtn.disabled = true;
  confirmBtn.textContent = '✔ Confirmar Respuesta';
}

function selectOption(index) {
  selectedOption = index;
  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.classList.toggle('selected', i === index);
  });
  document.getElementById('btn-confirm').disabled = false;
}

function confirmAnswer() {
  if (selectedOption === null) return;
  const isCorrect = selectedOption === shuffledCorrectIndex;

  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (i === shuffledCorrectIndex) btn.classList.add('correct');
    if (i === selectedOption && !isCorrect) btn.classList.add('wrong');
  });

  document.getElementById('btn-confirm').disabled = true;

  const gained = isCorrect ? POINTS_CORRECT : POINTS_WRONG;
  score += gained;
  if (isCorrect) correctCount++; else wrongCount++;

  setTimeout(() => showFeedback(isCorrect, gained), 750);
}

function showFeedback(isCorrect, gained) {
  const card = document.getElementById('feedback-card');
  card.className = 'feedback-card ' + (isCorrect ? 'correct-bg' : 'wrong-bg');

  const correctText = QUESTIONS[currentQ].options[QUESTIONS[currentQ].correct];

  document.getElementById('feedback-icon').textContent = isCorrect ? '🎉' : '😔';
  document.getElementById('feedback-title').textContent = isCorrect ? '¡Correcto!' : '¡Incorrecto!';
  document.getElementById('feedback-msg').textContent = isCorrect
    ? '¡Excelente! Pensaste muy bien para resolver el problema. ¡Sigue así!'
    : `La respuesta correcta era la opción ${LETTERS[shuffledCorrectIndex]}: ${correctText}`;

  const pts = document.getElementById('points-gained');
  pts.textContent = gained > 0 ? `+${gained} puntos 🌟` : `${gained} puntos`;
  pts.className = 'points-gained ' + (gained > 0 ? 'positive' : 'negative');

  const nextBtn = document.getElementById('btn-next');
  nextBtn.textContent = currentQ < QUESTIONS.length - 1 ? 'Siguiente Pregunta →' : '🏆 Ver Resultados';

  showScreen('feedback');

  if (isCorrect) launchConfetti();
}

function nextQuestion() {
  currentQ++;
  if (currentQ >= QUESTIONS.length) {
    showEndScreen();
  } else {
    showScreen('game');
    renderQuestion();
  }
}

function showEndScreen() {
  let medal, title, msg;
  if (score >= 70) {
    medal = '🥇'; title = '¡Excelente Dominio!';
    msg = '¡Eres increíble! Demostraste que entiendes muy bien los problemas matemáticos. ¡Felicitaciones!';
  } else if (score >= 50) {
    medal = '🥈'; title = '¡Buen Desempeño!';
    msg = '¡Lo hiciste muy bien! Con un poco más de práctica lo lograrás perfecto.';
  } else if (score >= 30) {
    medal = '🥉'; title = 'Nivel Básico';
    msg = 'Vas por buen camino. Repasa los tipos de problemas y vuelve a intentarlo, ¡tú puedes!';
  } else {
    medal = '💪'; title = '¡A Seguir Practicando!';
    msg = 'No te desanimes. Revisa bien los problemas de cambio, comparación e igualación. ¡La práctica hace al maestro!';
  }

  document.getElementById('end-medal').textContent = medal;
  document.getElementById('end-title').textContent = title;
  document.getElementById('end-msg').textContent = msg;
  document.getElementById('stat-correct').textContent = correctCount;
  document.getElementById('stat-wrong').textContent = wrongCount;
  document.getElementById('final-score-num').textContent = 0;

  showScreen('end');
  animateNumber('final-score-num', 0, score, 1200);
  if (score >= 50) launchConfetti(80);
}

function animateNumber(id, from, to, duration) {
  const el = document.getElementById(id);
  const start = performance.now();
  const range = to - from;
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(from + range * eased);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function restartGame() { startGame(); }

// ---- Confeti ----
const CONFETTI_COLORS = ['#FFD93D','#FF6B35','#FF4EB8','#8B5CF6','#3B82F6','#22C55E','#06C8D4'];

function launchConfetti(count = 60) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.cssText = `
        left: ${Math.random() * 100}vw;
        background: ${CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]};
        width: ${6 + Math.random() * 8}px;
        height: ${6 + Math.random() * 8}px;
        border-radius: ${Math.random() > .5 ? '50%' : '2px'};
        animation-duration: ${1.4 + Math.random() * 1.6}s;
        animation-delay: 0s;
      `;
      document.body.appendChild(el);
      el.addEventListener('animationend', () => el.remove());
    }, i * 30);
  }
}