// ========== TABS ==========
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

// ========== QUIZ ==========
let questions = [...QUESTIONS];
let answered = 0;
let correctCount = 0;

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function renderQuiz() {
  answered = 0;
  correctCount = 0;
  updateScore();
  const cont = document.getElementById('quiz-container');
  cont.innerHTML = '';
  questions.forEach((q, idx) => {
    const div = document.createElement('div');
    div.className = 'question';
    div.innerHTML = `
      <h3><span class="qnum">${idx + 1}.</span>${q.q}</h3>
      <div class="options">
        ${q.opts.map((o, i) =>
          `<button class="option" data-i="${i}">${o}</button>`
        ).join('')}
      </div>
    `;
    const explain = document.createElement('div');
    explain.className = 'explain';
    explain.style.display = 'none';
    explain.innerHTML = `💡 ${q.explain}`;
    div.appendChild(explain);

    div.querySelectorAll('.option').forEach(btn => {
      btn.addEventListener('click', () => {
        if (div.dataset.done) return;
        div.dataset.done = '1';
        const chosen = parseInt(btn.dataset.i);
        div.querySelectorAll('.option').forEach((b, i) => {
          b.classList.add('disabled');
          if (i === q.correct) b.classList.add('correct');
          if (i === chosen && i !== q.correct) b.classList.add('wrong');
        });
        explain.style.display = 'block';
        answered++;
        if (chosen === q.correct) correctCount++;
        updateScore();
      });
    });
    cont.appendChild(div);
  });
}

function updateScore() {
  document.getElementById('score').textContent =
    `Aciertos: ${correctCount} / ${answered} (Total: ${questions.length})`;
}

document.getElementById('start-quiz').addEventListener('click', () => {
  questions = [...QUESTIONS];
  renderQuiz();
});

document.getElementById('shuffle-quiz').addEventListener('click', () => {
  questions = [...QUESTIONS];
  shuffle(questions);
  renderQuiz();
});

// Renderiza al cargar
renderQuiz();

// ========== EJERCICIOS ==========
function renderExercises() {
  const cont = document.getElementById('exercises');
  EXERCISES.forEach((ex, idx) => {
    const div = document.createElement('div');
    div.className = 'exercise';
    let extras = '';
    if (ex.json) {
      extras += `<p><b>JSON resultante:</b></p>
        <pre><code class="language-json">${escapeHtml(ex.json)}</code></pre>`;
    }
    if (ex.xml) {
      extras += `<p><b>XML resultante:</b></p>
        <pre><code class="language-markup">${escapeHtml(ex.xml)}</code></pre>`;
    }
    const tipsHtml = ex.tips
      ? `<div class="tip"><b>📌 Claves a recordar:</b><ul>${ex.tips.map(t => `<li>${t}</li>`).join('')}</ul></div>`
      : '';

    div.innerHTML = `
      <h2>${ex.title}</h2>
      <p class="enunciat">${ex.desc}</p>
      <button class="toggle-sol">Ver solución</button>
      <div class="sol">
        <pre><code class="language-java">${escapeHtml(ex.code)}</code></pre>
        ${extras}
        ${tipsHtml}
      </div>
    `;
    div.querySelector('.toggle-sol').addEventListener('click', (e) => {
      const sol = div.querySelector('.sol');
      sol.classList.toggle('show');
      e.target.textContent = sol.classList.contains('show') ? 'Ocultar solución' : 'Ver solución';
      if (sol.classList.contains('show')) {
        Prism.highlightAllUnder(sol);
      }
    });
    cont.appendChild(div);
  });
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

renderExercises();

// ========== RESUMEN ==========
function renderSummary() {
  const cont = document.getElementById('summary');
  SUMMARY.forEach(s => {
    const div = document.createElement('div');
    div.className = 'summary-card';
    div.innerHTML = `<h2>${s.title}</h2>${s.html}`;
    cont.appendChild(div);
  });
}
renderSummary();
