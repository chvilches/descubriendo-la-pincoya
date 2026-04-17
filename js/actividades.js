// ============================================
// Actividades interactivas
// ============================================

// ------- Actividad 1: Match pairs -------
const matchPairs = [
  { char: '🐺 Millalobo', desc: 'Rey del mar, padre de La Pincoya' },
  { char: '🚢 El Caleuche', desc: 'Barco fantasma que navega de noche' },
  { char: '🌲 El Trauco', desc: 'Pequeño ser del bosque' },
  { char: '🎵 El Pincoy', desc: 'Esposo de La Pincoya, canta para llamar peces' },
  { char: '🪱 La Huenchula', desc: 'Madre mortal de La Pincoya' },
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function initMatchGame() {
  const container = document.getElementById('match-game');
  if (!container) return;

  const chars = shuffle(matchPairs.map(p => p.char));
  const descs = shuffle(matchPairs.map(p => p.desc));

  container.innerHTML = `
    <div class="match-col" data-col="chars">
      ${chars.map(c => `<button class="match-item" data-value="${c}">${c}</button>`).join('')}
    </div>
    <div class="match-col" data-col="descs">
      ${descs.map(d => `<button class="match-item" data-value="${d}">${d}</button>`).join('')}
    </div>
  `;

  let selectedChar = null;
  let selectedDesc = null;

  container.querySelectorAll('.match-item').forEach(item => {
    item.addEventListener('click', () => {
      if (item.classList.contains('matched')) return;
      const col = item.parentElement.dataset.col;

      if (col === 'chars') {
        container.querySelectorAll('[data-col="chars"] .match-item').forEach(i => {
          if (!i.classList.contains('matched')) i.classList.remove('selected');
        });
        item.classList.add('selected');
        selectedChar = item;
      } else {
        container.querySelectorAll('[data-col="descs"] .match-item').forEach(i => {
          if (!i.classList.contains('matched')) i.classList.remove('selected');
        });
        item.classList.add('selected');
        selectedDesc = item;
      }

      if (selectedChar && selectedDesc) {
        const pair = matchPairs.find(p =>
          p.char === selectedChar.dataset.value && p.desc === selectedDesc.dataset.value
        );
        if (pair) {
          selectedChar.classList.remove('selected');
          selectedDesc.classList.remove('selected');
          selectedChar.classList.add('matched');
          selectedDesc.classList.add('matched');
          selectedChar.disabled = true;
          selectedDesc.disabled = true;
          checkMatchComplete();
        } else {
          const charEl = selectedChar;
          const descEl = selectedDesc;
          charEl.classList.add('wrong');
          descEl.classList.add('wrong');
          setTimeout(() => {
            charEl.classList.remove('wrong', 'selected');
            descEl.classList.remove('wrong', 'selected');
          }, 600);
        }
        selectedChar = null;
        selectedDesc = null;
      }
    });
  });
}

function checkMatchComplete() {
  const items = document.querySelectorAll('#match-game .match-item');
  const allMatched = [...items].every(i => i.classList.contains('matched'));
  if (allMatched) {
    setTimeout(() => {
      alert('🎉 ¡Muy bien! ¡Uniste todos los personajes correctamente!');
    }, 300);
  }
}

document.getElementById('match-reset')?.addEventListener('click', initMatchGame);

// ------- Actividad 2: Verdadero o Falso -------
const tfQuestions = [
  { q: 'La Pincoya vive en el desierto de Atacama.', a: false, explain: 'Vive en el mar de Chiloé, al sur de Chile.' },
  { q: 'Si La Pincoya danza mirando al mar, habrá abundancia de peces.', a: true, explain: '¡Correcto! Es la señal más esperada por los pescadores.' },
  { q: 'La Pincoya tiene cabello dorado y viste con algas marinas.', a: true, explain: 'Así la describen los antiguos chilotes.' },
  { q: 'El Trauco es el padre de La Pincoya.', a: false, explain: 'Su padre es Millalobo, el rey del mar.' },
  { q: 'La Pincoya rescata a pescadores en peligro.', a: true, explain: 'Por eso los pescadores la respetan y le cantan.' },
];

function initTFGame() {
  const container = document.getElementById('tf-game');
  if (!container) return;

  container.innerHTML = tfQuestions.map((q, i) => `
    <div class="tf-question" data-idx="${i}">
      <p>${i + 1}. ${q.q}</p>
      <div class="tf-buttons">
        <button class="tf-btn" data-ans="true">✅ Verdadero</button>
        <button class="tf-btn" data-ans="false">❌ Falso</button>
      </div>
      <p class="tf-feedback"></p>
    </div>
  `).join('');

  container.querySelectorAll('.tf-question').forEach((box, i) => {
    const buttons = box.querySelectorAll('.tf-btn');
    const feedback = box.querySelector('.tf-feedback');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const answer = btn.dataset.ans === 'true';
        const correct = tfQuestions[i].a;
        buttons.forEach(b => b.disabled = true);
        if (answer === correct) {
          btn.classList.add('correct');
          feedback.textContent = '🌟 ¡Correcto! ' + tfQuestions[i].explain;
          feedback.className = 'tf-feedback ok';
        } else {
          btn.classList.add('wrong');
          buttons.forEach(b => {
            if (b.dataset.ans === String(correct)) b.classList.add('correct');
          });
          feedback.textContent = '🤔 No era esa. ' + tfQuestions[i].explain;
          feedback.className = 'tf-feedback no';
        }
      });
    });
  });
}

// ------- Actividad 3: Fill in the blank -------
const fillQuestions = [
  {
    before: 'La Pincoya vive en el archipiélago de',
    after: ', en el sur de Chile.',
    answer: 'Chiloé',
    options: ['Atacama', 'Chiloé', 'Patagonia'],
  },
  {
    before: 'Su misión es',
    after: 'los peces y mariscos.',
    answer: 'fertilizar',
    options: ['comer', 'fertilizar', 'esconder'],
  },
  {
    before: 'La Pincoya está casada con',
    after: ', que canta para llamar peces.',
    answer: 'Pincoy',
    options: ['Trauco', 'Pincoy', 'Millalobo'],
  },
  {
    before: 'Cuando danza de espaldas al mar, habrá',
    after: 'de pesca.',
    answer: 'escasez',
    options: ['abundancia', 'escasez', 'tormenta'],
  },
];

function initFillGame() {
  const container = document.getElementById('fill-game');
  if (!container) return;

  container.innerHTML = fillQuestions.map((q, i) => `
    <div class="fill-sentence" data-idx="${i}">
      ${q.before} <strong style="color:var(--coral)">______</strong> ${q.after}
      <div class="options">
        ${q.options.map(opt => `<button class="fill-opt" data-value="${opt}">${opt}</button>`).join('')}
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.fill-sentence').forEach((box, i) => {
    const buttons = box.querySelectorAll('.fill-opt');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const value = btn.dataset.value;
        const correct = fillQuestions[i].answer;
        buttons.forEach(b => b.disabled = true);
        if (value === correct) {
          btn.classList.add('correct');
        } else {
          btn.classList.add('wrong');
          buttons.forEach(b => {
            if (b.dataset.value === correct) b.classList.add('correct');
          });
        }
      });
    });
  });
}

initMatchGame();
initTFGame();
initFillGame();
