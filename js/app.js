(function () {
  const STORAGE_KEY = 'pedana_brasil_progress_v1';

  const defaultState = {
    completedModules: {}, // { [id]: { score, total, xpEarned } }
    totalXp: 0
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        completedModules: parsed.completedModules || {},
        totalXp: Number(parsed.totalXp) || 0
      };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  let state = loadState();
  let activeFilter = 'all';
  let currentModuleId = null;

  function getRank(xp) {
    if (xp >= 1200) return 'Mestre do Trap Americano';
    if (xp >= 800) return 'Mestre da Pedana';
    if (xp >= 450) return 'Competidor';
    if (xp >= 150) return 'Praticante';
    return 'Iniciante';
  }

  function updateHud() {
    const completedCount = Object.keys(state.completedModules).length;
    const totalModules = window.TRAP_MODULES.length;
    const pct = Math.round((completedCount / totalModules) * 100);

    document.getElementById('hud-xp').textContent = `${state.totalXp} XP`;
    document.getElementById('hud-rank').textContent = getRank(state.totalXp);
    document.getElementById('progress-text').textContent = `${completedCount} de ${totalModules} módulos concluídos (${pct}%)`;
    document.getElementById('progress-fill').style.width = `${pct}%`;

    const badgesContainer = document.getElementById('badges-list');
    const earnedBadges = window.TRAP_MODULES
      .filter((m) => state.completedModules[m.id])
      .map((m) => `<span class="level-badge level-basico">🏅 ${m.badge}</span>`);

    badgesContainer.innerHTML = earnedBadges.length
      ? earnedBadges.join(' ')
      : '<span style="color: var(--text-muted); font-size: 0.85rem;">Conclua o teste de um módulo para desbloquear sua primeira insígnia.</span>';
  }

  function renderModules() {
    const grid = document.getElementById('modules-grid');
    const filtered = window.TRAP_MODULES.filter((m) => {
      if (activeFilter === 'all') return true;
      if (activeFilter === 'completed') return Boolean(state.completedModules[m.id]);
      return m.level === activeFilter;
    });

    if (!filtered.length) {
      grid.innerHTML = '<div class="card"><p>Nenhum módulo encontrado para este filtro.</p></div>';
      return;
    }

    grid.innerHTML = filtered
      .map((m) => {
        const done = state.completedModules[m.id];
        return `
          <article class="module-card ${done ? 'completed' : ''}" data-module-id="${m.id}" tabindex="0" role="button" aria-label="Abrir Módulo ${m.id}: ${m.title}">
            <div class="module-top">
              <span class="module-num">Módulo ${String(m.id).padStart(2, '0')}</span>
              <span class="level-badge level-${m.level}">${m.levelLabel}</span>
            </div>
            <h3>${m.title}</h3>
            <p>${m.summary}</p>
            <div class="module-footer">
              <span>⏱️ ${m.duration} • ⚡ ${m.xp} XP</span>
              <strong style="color: ${done ? 'var(--success)' : 'var(--accent)'}">
                ${done ? `✅ Concluído (${done.score}/${done.total})` : 'Iniciar →'}
              </strong>
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('.module-card').forEach((card) => {
      const open = () => openModuleModal(Number(card.dataset.moduleId));
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openModuleModal(id) {
    const mod = window.TRAP_MODULES.find((m) => m.id === id);
    if (!mod) return;
    currentModuleId = id;

    document.getElementById('modal-mod-kicker').textContent = `Módulo ${String(mod.id).padStart(2, '0')} • ${mod.levelLabel} • ${mod.duration}`;
    document.getElementById('modal-mod-title').textContent = mod.title;
    document.getElementById('tab-theory').innerHTML = mod.theory;
    document.getElementById('tab-practice').innerHTML = mod.practice;

    document.getElementById('tab-videos').innerHTML = `
      <p style="margin-bottom: 14px; color: var(--text-muted);">
        Assista aos vídeos selecionados no YouTube para consolidar o conteúdo visualmente antes de fazer o teste prático:
      </p>
      <div class="video-grid">
        ${mod.videos
          .map(
            (v) => `
          <div class="video-card">
            <span class="video-channel">▶ ${v.channel}</span>
            <h4>${v.title}</h4>
            <p style="font-size: 0.88rem; color: var(--text-muted);">${v.desc}</p>
            <a class="btn btn-outline btn-sm" href="${v.url}" target="_blank" rel="noopener noreferrer" style="margin-top: auto;">
              Assistir no YouTube ↗
            </a>
          </div>
        `
          )
          .join('')}
      </div>
    `;

    renderQuiz(mod);
    switchTab('theory');
    document.getElementById('module-modal').classList.add('open');
  }

  function renderQuiz(mod) {
    const container = document.getElementById('tab-quiz');
    const previous = state.completedModules[mod.id];

    container.innerHTML = `
      <div class="quiz-box">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <div>
            <h4>Desafio Prático Gamificado (+${mod.xp} XP)</h4>
            <p style="font-size:0.88rem; color:var(--text-muted);">Acerte pelo menos 2/3 das questões para conquistar a insígnia <strong>${mod.badge}</strong>.</p>
          </div>
          ${previous ? `<span class="level-badge level-basico">Melhor marca: ${previous.score}/${previous.total}</span>` : ''}
        </div>
        <form id="quiz-form">
          ${mod.quiz
            .map(
              (item, qIdx) => `
            <div class="quiz-question" data-q="${qIdx}">
              <p><strong>${qIdx + 1}. ${item.q}</strong></p>
              <div class="quiz-options">
                ${item.options
                  .map(
                    (opt, oIdx) => `
                  <button type="button" class="quiz-opt" data-q="${qIdx}" data-opt="${oIdx}">
                    ${opt}
                  </button>
                `
                  )
                  .join('')}
              </div>
              <div class="quiz-feedback" id="feedback-${qIdx}" style="display:none;"></div>
            </div>
          `
            )
            .join('')}
          <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap; margin-top:14px;">
            <button type="submit" class="btn btn-primary" id="quiz-submit">Verificar Respostas e Pontuar</button>
            <span id="quiz-result" style="font-weight:700;"></span>
          </div>
        </form>
      </div>
    `;

    const answers = {};
    container.querySelectorAll('.quiz-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.dataset.q);
        const oIdx = Number(btn.dataset.opt);
        answers[qIdx] = oIdx;
        container.querySelectorAll(`.quiz-opt[data-q="${qIdx}"]`).forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });

    document.getElementById('quiz-form').addEventListener('submit', (e) => {
      e.preventDefault();
      let score = 0;
      const total = mod.quiz.length;

      mod.quiz.forEach((item, qIdx) => {
        const chosen = answers[qIdx];
        const fb = document.getElementById(`feedback-${qIdx}`);
        const buttons = container.querySelectorAll(`.quiz-opt[data-q="${qIdx}"]`);
        buttons.forEach((b) => {
          b.disabled = true;
          const idx = Number(b.dataset.opt);
          if (idx === item.correct) b.classList.add('correct');
          else if (idx === chosen && chosen !== item.correct) b.classList.add('wrong');
        });
        if (chosen === item.correct) {
          score++;
          fb.innerHTML = `✅ <strong>Correto!</strong> ${item.explanation}`;
        } else {
          fb.innerHTML = `❌ <strong>Atenção:</strong> ${item.explanation}`;
        }
        fb.style.display = 'block';
      });

      const passed = score / total >= 0.6;
      const resultEl = document.getElementById('quiz-result');
      if (passed) {
        const alreadyDone = Boolean(state.completedModules[mod.id]);
        if (!alreadyDone) {
          state.totalXp += mod.xp;
        }
        state.completedModules[mod.id] = {
          score,
          total,
          xpEarned: mod.xp
        };
        saveState(state);
        updateHud();
        renderModules();
        resultEl.style.color = 'var(--success)';
        resultEl.textContent = alreadyDone
          ? `🎉 Acertou ${score}/${total}! Módulo revisado com sucesso.`
          : `🏆 Parabéns! ${score}/${total} acertos! +${mod.xp} XP e insígnia "${mod.badge}" desbloqueada!`;
      } else {
        resultEl.style.color = 'var(--danger)';
        resultEl.textContent = `Você acertou ${score}/${total}. Revise a teoria e tente novamente!`;
      }
      document.getElementById('quiz-submit').disabled = true;
    });
  }

  function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === tabName);
    });
    document.querySelectorAll('.tab-pane').forEach((p) => {
      p.classList.toggle('active', p.id === `tab-${tabName}`);
    });
  }

  function renderReports() {
    const grid = document.getElementById('reports-grid');
    grid.innerHTML = window.TRAP_REPORTS.map(
      (r) => `
      <article class="card report-card">
        <span class="section-kicker">${r.kicker}</span>
        <h3>${r.title}</h3>
        <p style="font-size:0.9rem; color:var(--text-muted);">${r.summary}</p>
        <small style="color:var(--success); font-weight:600;">✔ ${r.updatedAt}</small>
        <div class="report-actions">
          <button class="btn btn-primary btn-sm" data-open-report="${r.id}">Ler & Imprimir</button>
        </div>
      </article>
    `
    ).join('');

    grid.querySelectorAll('[data-open-report]').forEach((btn) => {
      btn.addEventListener('click', () => openReportModal(btn.dataset.openReport));
    });
  }

  function openReportModal(id) {
    const rep = window.TRAP_REPORTS.find((r) => r.id === id);
    if (!rep) return;
    document.getElementById('report-modal-title').textContent = rep.title;
    document.getElementById('report-modal-body').innerHTML = `<div class="report-printable">${rep.html}</div>`;
    document.getElementById('report-modal').classList.add('open');
  }

  function initEvents() {
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderModules();
      });
    });

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('close-module-modal').addEventListener('click', () => {
      document.getElementById('module-modal').classList.remove('open');
    });
    document.getElementById('module-modal').addEventListener('click', (e) => {
      if (e.target.id === 'module-modal') {
        document.getElementById('module-modal').classList.remove('open');
      }
    });

    document.getElementById('close-report-modal').addEventListener('click', () => {
      document.getElementById('report-modal').classList.remove('open');
    });
    document.getElementById('report-modal').addEventListener('click', (e) => {
      if (e.target.id === 'report-modal') {
        document.getElementById('report-modal').classList.remove('open');
      }
    });

    document.getElementById('print-report-btn').addEventListener('click', () => {
      window.print();
    });

    document.getElementById('start-mod-1').addEventListener('click', (e) => {
      e.preventDefault();
      openModuleModal(1);
    });

    document.getElementById('reset-progress-btn').addEventListener('click', () => {
      if (confirm('Deseja apagar seu progresso e XP salvos localmente neste navegador?')) {
        state = { ...defaultState };
        saveState(state);
        updateHud();
        renderModules();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateHud();
    renderModules();
    renderReports();
    initEvents();
  });
})();
