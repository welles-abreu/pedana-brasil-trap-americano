(function () {
  const STORAGE_KEY = 'pedana_brasil_progress_v2';

  const defaultState = {
    completedModules: {}, // { [id]: { score, total, xpEarned } }
    refereeChallengeDone: false,
    totalXp: 0
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('pedana_brasil_progress_v1');
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        completedModules: parsed.completedModules || {},
        refereeChallengeDone: Boolean(parsed.refereeChallengeDone),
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
  let simStation = 3;
  let simMode = 'singles';

  const STATION_DATA = {
    1: {
      feet: 'Pés apontando ~15° para a direita do centro da casamata (destro)',
      holdSingles: 'Canto esquerdo da trap house, ~25 cm acima da borda',
      lookSingles: 'Logo abaixo da ponta do cano, na quina esquerda da casamata',
      doubleOrder: '1º Prato: Esquerda (abre rápido) → 2º Prato: Direita (centro)',
      svgHoldX: 204,
      svgTarget1: { x: 115, y: 45 },
      svgTarget2: { x: 255, y: 38 }
    },
    2: {
      feet: 'Pés apontando ~8° para a direita do centro da casamata',
      holdSingles: 'Entre o canto esquerdo e o centro da trap house, ~25 cm acima',
      lookSingles: 'Abaixo do cano, ~3 m à frente da saída esquerda',
      doubleOrder: '1º Prato: Esquerda → 2º Prato: Direita',
      svgHoldX: 217,
      svgTarget1: { x: 130, y: 40 },
      svgTarget2: { x: 270, y: 36 }
    },
    3: {
      feet: 'Base neutra alinhada ao centro da trap house (para Double, leve abertura ao 2º prato)',
      holdSingles: 'Exatamente no centro da trap house, ~25 cm acima da borda',
      lookSingles: 'Borda superior central da casamata',
      doubleOrder: '1º Prato: Esquerda (ou escolha fixa) → 2º Prato: Direita',
      svgHoldX: 230,
      svgTarget1: { x: 145, y: 36 },
      svgTarget2: { x: 315, y: 36 }
    },
    4: {
      feet: 'Pés apontando ~8° para a esquerda do centro para liberar giro à direita',
      holdSingles: 'Entre o centro e o canto direito da trap house, ~25 cm acima',
      lookSingles: 'Abaixo do cano, ~3 m à frente da saída direita',
      doubleOrder: '1º Prato: Direita → 2º Prato: Esquerda',
      svgHoldX: 243,
      svgTarget1: { x: 330, y: 40 },
      svgTarget2: { x: 190, y: 36 }
    },
    5: {
      feet: 'Pés apontando ~15° para a esquerda do centro para não travar o quadril à direita',
      holdSingles: 'Canto direito da trap house, ~25 cm acima da borda',
      lookSingles: 'Logo abaixo da ponta do cano, na quina direita da casamata',
      doubleOrder: '1º Prato: Direita (abre rápido) → 2º Prato: Esquerda (centro)',
      svgHoldX: 256,
      svgTarget1: { x: 345, y: 45 },
      svgTarget2: { x: 205, y: 38 }
    }
  };

  const REFEREE_CASES = [
    {
      q: 'No Posto 3, você chama "Pull!" e o prato sai da máquina já partido em dois pedaços no ar.',
      options: ['O árbitro marca Zero (perdido)', 'O árbitro declara "No Bird" e o lançamento é repetido', 'Você deve tentar acertar o pedaço maior'],
      correct: 1,
      explanation: 'Pelas regras ATA/CBTE/LNTP, prato quebrado na saída é "No Bird" e deve ser repetido.'
    },
    {
      q: 'Durante uma série de Trap Singles, o colega do Posto 2 fecha a arma e você ainda está no meio da conversa com outro amigo.',
      options: [
        'Continuar conversando em voz baixa',
        'Fazer silêncio imediato — a pedana exige silêncio absoluto quando o atirador fecha a arma',
        'Pedir para ele esperar'
      ],
      correct: 1,
      explanation: 'Silêncio na linha de tiro é regra básica de respeito e concentração.'
    },
    {
      q: 'Você acionou o gatilho no Posto 4 e ouviu apenas o "clique" (nega / misfire). Qual a conduta segura?',
      options: [
        'Abrir a espingarda na mesma hora para ver a espoleta',
        'Manter o cano apontado para a zona segura à frente por ~10 segundos antes de abrir',
        'Bater a coronha no chão'
      ],
      correct: 1,
      explanation: 'Aguardar ~10s com cano à frente protege contra ignição retardada (hangfire).'
    }
  ];

  function getRank(xp) {
    if (xp >= 1500) return 'Mestre do Trap Americano';
    if (xp >= 1000) return 'Campeão Estadual';
    if (xp >= 600) return 'Competidor';
    if (xp >= 220) return 'Praticante';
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

    if (state.refereeChallengeDone) {
      earnedBadges.push('<span class="level-badge level-intermediario">⚖️ Árbitro da Pedana</span>');
    }

    badgesContainer.innerHTML = earnedBadges.length
      ? earnedBadges.join(' ')
      : '<span style="color: var(--text-muted); font-size: 0.85rem;">Conclua o teste de um módulo para desbloquear sua primeira insígnia.</span>';

    const certBtn = document.getElementById('open-certificate-btn');
    if (certBtn) {
      certBtn.style.display = completedCount === totalModules ? 'inline-flex' : 'none';
    }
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
          <article class="module-card ${done ? 'completed' : ''}" data-module-id="${m.id}" tabindex="0" role="button" aria-label="Abrir Módulo ${m.id}: ${m.title}" data-help-title="Módulo ${String(m.id).padStart(2, '0')} (${m.levelLabel})" data-help="Clique para abrir: Teoria com ilustração explicativa, Prática na Pedana, Vídeos do YouTube e Teste Gamificado (+${m.xp} XP).">
            <div class="module-top">
              <span class="module-num">Módulo ${String(m.id).padStart(2, '0')}</span>
              <span class="level-badge level-${m.level}">${m.levelLabel}</span>
            </div>
            <h3>${m.title}</h3>
            <p>${m.summary}</p>
            <div class="module-footer">
              <span>⏱️ ${m.duration} • ⚡ ${m.xp} XP (+25% Gabarito)</span>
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
            <p style="font-size:0.88rem; color:var(--text-muted);">Acerte 60%+ para conquistar <strong>${mod.badge}</strong>. Gabarite (100%) para ganhar <strong>+25% XP bônus</strong>!</p>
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
      const perfect = score === total;
      const bonusXp = perfect ? Math.round(mod.xp * 0.25) : 0;
      const earnedNow = mod.xp + bonusXp;
      const resultEl = document.getElementById('quiz-result');

      if (passed) {
        const prev = state.completedModules[mod.id];
        if (!prev) {
          state.totalXp += earnedNow;
        } else if (perfect && prev.xpEarned < earnedNow) {
          state.totalXp += earnedNow - prev.xpEarned;
        }
        state.completedModules[mod.id] = {
          score: prev ? Math.max(prev.score, score) : score,
          total,
          xpEarned: prev ? Math.max(prev.xpEarned, earnedNow) : earnedNow
        };
        saveState(state);
        updateHud();
        renderModules();
        resultEl.style.color = 'var(--success)';
        resultEl.textContent = perfect
          ? `🔥 GABARITO (${score}/${total})! +${earnedNow} XP (com bônus de 25%) e insígnia "${mod.badge}"!`
          : `🏆 Parabéns! ${score}/${total} acertos! +${mod.xp} XP e insígnia "${mod.badge}"!`;
      } else {
        resultEl.style.color = 'var(--danger)';
        resultEl.textContent = `Você acertou ${score}/${total}. Revise a teoria e tente novamente!`;
      }
      document.getElementById('quiz-submit').disabled = true;
    });
  }

  function renderSimulator() {
    const info = STATION_DATA[simStation];
    const stationCoords = {
      1: { x: 95, y: 218 },
      2: { x: 160, y: 233 },
      3: { x: 230, y: 240 },
      4: { x: 300, y: 233 },
      5: { x: 365, y: 218 }
    };
    const pos = stationCoords[simStation];

    document.getElementById('sim-feet').textContent = info.feet;
    document.getElementById('sim-hold').textContent = info.holdSingles;
    document.getElementById('sim-look').textContent = info.lookSingles;
    document.getElementById('sim-double').textContent =
      simMode === 'double'
        ? info.doubleOrder
        : 'Singles: 1 prato em ângulo aleatório no leque de 45°.';

    const svg = document.getElementById('sim-svg');
    const doubleExtras =
      simMode === 'double'
        ? `
          <line x1="230" y1="145" x2="${info.svgTarget1.x}" y2="${info.svgTarget1.y}" stroke="#1f7a4c" stroke-width="2.5" />
          <circle cx="${info.svgTarget1.x}" cy="${info.svgTarget1.y}" r="8" fill="#1f7a4c" />
          <text x="${info.svgTarget1.x}" y="${info.svgTarget1.y - 12}" text-anchor="middle" font-size="10" font-weight="700" fill="#1f7a4c">1º Alvo</text>
          <line x1="230" y1="145" x2="${info.svgTarget2.x}" y2="${info.svgTarget2.y}" stroke="#d99b26" stroke-width="2.5" stroke-dasharray="4,3" />
          <circle cx="${info.svgTarget2.x}" cy="${info.svgTarget2.y}" r="8" fill="#d99b26" />
          <text x="${info.svgTarget2.x}" y="${info.svgTarget2.y - 12}" text-anchor="middle" font-size="10" font-weight="700" fill="#946200">2º Alvo</text>
        `
        : `
          <line x1="230" y1="145" x2="115" y2="30" stroke="#e85d22" stroke-width="1.8" />
          <line x1="230" y1="145" x2="230" y2="22" stroke="#e85d22" stroke-width="1.8" />
          <line x1="230" y1="145" x2="345" y2="30" stroke="#e85d22" stroke-width="1.8" />
          <circle cx="115" cy="30" r="5" fill="#e85d22" />
          <circle cx="230" cy="22" r="5" fill="#e85d22" />
          <circle cx="345" cy="30" r="5" fill="#e85d22" />
        `;

    svg.innerHTML = `
      <polygon points="230,145 75,18 385,18" fill="rgba(232,93,34,0.09)" stroke="#e85d22" stroke-dasharray="5,5" stroke-width="1.5" />
      ${doubleExtras}
      <line x1="${pos.x}" y1="${pos.y}" x2="${info.svgHoldX}" y2="128" stroke="#0f1b16" stroke-width="2.2" stroke-dasharray="5,3" />
      <circle cx="${info.svgHoldX}" cy="128" r="6" fill="#0f1b16" />
      <text x="${info.svgHoldX}" y="118" text-anchor="middle" font-size="9" font-weight="700" fill="#0f1b16">Hold Point</text>
      <rect x="208" y="142" width="44" height="24" rx="4" fill="#182a22" />
      <text x="230" y="157" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">TRAP</text>
      <path d="M 90 218 Q 230 262 370 218" fill="none" stroke="#516058" stroke-dasharray="4,4" stroke-width="1.4" />
      ${[1, 2, 3, 4, 5]
        .map((n) => {
          const c = stationCoords[n];
          const active = n === simStation;
          return `
            <circle cx="${c.x}" cy="${c.y}" r="14" fill="${active ? '#e85d22' : '#ffffff'}" stroke="#0f1b16" stroke-width="2" />
            <text x="${c.x}" y="${c.y + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="${active ? '#ffffff' : '#0f1b16'}">${n}</text>
          `;
        })
        .join('')}
    `;
  }

  function updateCalculator() {
    const modShots = Number(document.getElementById('calc-modality').value);
    const sessionsPerMonth = Number(document.getElementById('calc-freq').value);
    const level = document.getElementById('calc-level').value;

    const limits = {
      '1': { weapons: '4 armas (uso permitido)', ammo: 4000, req: '8 treinamentos ou competições / 12 meses' },
      '2': { weapons: '8 armas (uso permitido)', ammo: 10000, req: '12 treinamentos + 4 competições (mín. 2 estaduais/regionais/nacionais)' },
      '3': { weapons: '16 armas (até 4 restritas)', ammo: 20000, req: '20 treinamentos + 6 competições (mín. 2 nacionais/internacionais)' }
    }[level];

    const monthlyAmmo = Math.ceil(modShots * sessionsPerMonth * 1.05);
    const annualAmmo = monthlyAmmo * 12;
    const boxes = Math.ceil(modShots / 25);

    document.getElementById('calc-output').innerHTML = `
      <div class="sim-metric"><small>Cartuchos por Sessão (+5% margem)</small><strong>${Math.ceil(modShots * 1.05)} un. (${boxes} caixas de 25)</strong></div>
      <div class="sim-metric"><small>Consumo Anual Estimado</small><strong>${annualAmmo.toLocaleString('pt-BR')} / ${limits.ammo.toLocaleString('pt-BR')} limite anual</strong></div>
      <div class="sim-metric"><small>Meta Legal de Habitualidade (Dec. 11.615)</small><strong>${limits.req}</strong></div>
      <div class="sim-metric"><small>Acervo Permitido no Nível ${level}</small><strong>Até ${limits.weapons}</strong></div>
    `;
  }

  function renderRefereeChallenge() {
    const box = document.getElementById('referee-challenge-box');
    if (!box) return;
    box.innerHTML = `
      <form id="referee-form">
        ${REFEREE_CASES.map(
          (c, idx) => `
          <div class="quiz-question">
            <p><strong>Situação ${idx + 1}:</strong> ${c.q}</p>
            <div class="quiz-options">
              ${c.options
                .map(
                  (opt, oIdx) => `
                <button type="button" class="quiz-opt ref-opt" data-rq="${idx}" data-ropt="${oIdx}">${opt}</button>
              `
                )
                .join('')}
            </div>
            <div class="quiz-feedback" id="ref-fb-${idx}" style="display:none;"></div>
          </div>
        `
        ).join('')}
        <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
          <button type="submit" class="btn btn-primary" id="ref-submit">Validar Decisões (+150 XP)</button>
          <span id="ref-result" style="font-weight:700;"></span>
        </div>
      </form>
    `;

    const refAns = {};
    box.querySelectorAll('.ref-opt').forEach((b) => {
      b.addEventListener('click', () => {
        const q = Number(b.dataset.rq);
        refAns[q] = Number(b.dataset.ropt);
        box.querySelectorAll(`.ref-opt[data-rq="${q}"]`).forEach((x) => x.classList.remove('selected'));
        b.classList.add('selected');
      });
    });

    document.getElementById('referee-form').addEventListener('submit', (e) => {
      e.preventDefault();
      let score = 0;
      REFEREE_CASES.forEach((c, idx) => {
        const chosen = refAns[idx];
        const fb = document.getElementById(`ref-fb-${idx}`);
        box.querySelectorAll(`.ref-opt[data-rq="${idx}"]`).forEach((b) => {
          b.disabled = true;
          const oi = Number(b.dataset.ropt);
          if (oi === c.correct) b.classList.add('correct');
          else if (oi === chosen && chosen !== c.correct) b.classList.add('wrong');
        });
        if (chosen === c.correct) {
          score++;
          fb.innerHTML = `✅ <strong>Decisão correta!</strong> ${c.explanation}`;
        } else {
          fb.innerHTML = `❌ <strong>Regra oficial:</strong> ${c.explanation}`;
        }
        fb.style.display = 'block';
      });
      const res = document.getElementById('ref-result');
      if (score === REFEREE_CASES.length) {
        if (!state.refereeChallengeDone) {
          state.refereeChallengeDone = true;
          state.totalXp += 150;
          saveState(state);
          updateHud();
        }
        res.style.color = 'var(--success)';
        res.textContent = '⚖️ 3/3! +150 XP e insígnia "Árbitro da Pedana" desbloqueada!';
      } else {
        res.style.color = 'var(--danger)';
        res.textContent = `Você acertou ${score}/3. Revise as regras e tente novamente!`;
      }
      document.getElementById('ref-submit').disabled = true;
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
      <article class="card report-card" data-help-title="Relatório Imprimível (${r.kicker})" data-help="Clique em Ler &amp; Imprimir para abrir o documento completo em formato A4 com links oficiais do governo e entidades esportivas.">
        <span class="section-kicker">${r.kicker}</span>
        <h3>${r.title}</h3>
        <p style="font-size:0.9rem; color:var(--text-muted);">${r.summary}</p>
        <small style="color:var(--success); font-weight:600;">✔ ${r.updatedAt}</small>
        <div class="report-actions">
          <button class="btn btn-primary btn-sm" data-open-report="${r.id}">Ler &amp; Imprimir</button>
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

  function openCertificateModal() {
    const name = prompt('Digite seu nome (opcional, usado apenas localmente para impressão — LGPD):') || 'Atirador(a) Concluinte';
    document.getElementById('report-modal-title').textContent = 'Certificado de Conclusão — Pedana Brasil';
    document.getElementById('report-modal-body').innerHTML = `
      <div class="certificate-box">
        <p style="text-transform:uppercase; letter-spacing:0.1em; font-weight:800; color:var(--accent);">Portal Pedana Brasil • Trap Americano</p>
        <h2 style="font-size:1.9rem; margin:12px 0;">Certificado de Conclusão</h2>
        <p>Certificamos que</p>
        <h3 style="font-size:1.5rem; margin:10px 0; color:var(--bg-dark);">${name.replace(/[<>&]/g, '')}</h3>
        <p style="max-width:56ch; margin:0 auto 18px; color:var(--text-muted);">
          concluiu integralmente os <strong>10 Módulos de Aprendizagem</strong> do Trap Americano (Simples 50, 100, 200 e Trap Double), acumulando <strong>${state.totalXp} XP</strong> no nível <strong>${getRank(state.totalXp)}</strong>.
        </p>
        <small style="color:var(--text-muted);">Documento educativo local • LGPD Lei nº 13.709/2018 • ${new Date().toLocaleDateString('pt-BR')}</small>
      </div>
    `;
    document.getElementById('report-modal').classList.add('open');
  }

  function initEvents() {
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    if (navToggle && navLinks) {
      navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
      navLinks.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => navLinks.classList.remove('open'));
      });
    }

    document.querySelectorAll('[data-sim-station]').forEach((btn) => {
      btn.addEventListener('click', () => {
        simStation = Number(btn.dataset.simStation);
        document.querySelectorAll('[data-sim-station]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderSimulator();
      });
    });

    document.querySelectorAll('[data-sim-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        simMode = btn.dataset.simMode;
        document.querySelectorAll('[data-sim-mode]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderSimulator();
      });
    });

    ['calc-modality', 'calc-freq', 'calc-level'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', updateCalculator);
    });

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
      if (e.target.id === 'module-modal') document.getElementById('module-modal').classList.remove('open');
    });

    document.getElementById('close-report-modal').addEventListener('click', () => {
      document.getElementById('report-modal').classList.remove('open');
    });
    document.getElementById('report-modal').addEventListener('click', (e) => {
      if (e.target.id === 'report-modal') document.getElementById('report-modal').classList.remove('open');
    });

    document.getElementById('print-report-btn').addEventListener('click', () => window.print());

    document.getElementById('start-mod-1').addEventListener('click', (e) => {
      e.preventDefault();
      openModuleModal(1);
    });

    const certBtn = document.getElementById('open-certificate-btn');
    if (certBtn) certBtn.addEventListener('click', openCertificateModal);

    document.getElementById('reset-progress-btn').addEventListener('click', () => {
      if (confirm('Deseja apagar seu progresso e XP salvos localmente neste navegador?')) {
        state = { ...defaultState };
        saveState(state);
        updateHud();
        renderModules();
        renderRefereeChallenge();
      }
    });
  }

  function initTooltips() {
    const tip = document.createElement('div');
    tip.className = 'portal-tooltip';
    tip.setAttribute('role', 'tooltip');
    document.body.appendChild(tip);

    let activeEl = null;

    function positionTip(x, y) {
      const pad = 14;
      const rect = tip.getBoundingClientRect();
      let left = x + pad;
      let top = y + pad;
      if (left + rect.width > window.innerWidth - 10) {
        left = Math.max(10, x - rect.width - pad);
      }
      if (top + rect.height > window.innerHeight - 10) {
        top = Math.max(10, y - rect.height - pad);
      }
      tip.style.left = `${left}px`;
      tip.style.top = `${top}px`;
    }

    function showTip(el, clientX, clientY) {
      const text = el.getAttribute('data-help');
      if (!text) return;
      const title = el.getAttribute('data-help-title');
      tip.innerHTML = `${title ? `<strong>${title}</strong>` : ''}${text}`;
      tip.classList.add('visible');
      activeEl = el;
      if (clientX != null && clientY != null) {
        positionTip(clientX, clientY);
      } else {
        const r = el.getBoundingClientRect();
        positionTip(r.left + 12, r.bottom + 4);
      }
    }

    function hideTip() {
      tip.classList.remove('visible');
      activeEl = null;
    }

    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest('[data-help]');
      if (!target) {
        if (activeEl) hideTip();
        return;
      }
      showTip(target, e.clientX, e.clientY);
    });

    document.addEventListener('mousemove', (e) => {
      if (activeEl) positionTip(e.clientX, e.clientY);
    });

    document.addEventListener('focusin', (e) => {
      const target = e.target.closest('[data-help]');
      if (target) showTip(target);
    });

    document.addEventListener('focusout', () => hideTip());

    // Touch / tap support for mobile & tablet
    document.addEventListener('click', (e) => {
      const target = e.target.closest('[data-help]');
      if (!target) {
        if (activeEl) hideTip();
        return;
      }
      if (e.target.closest('a, button, select, input, .module-card')) return;
      if (activeEl === target) {
        hideTip();
      } else {
        showTip(target, e.clientX, e.clientY);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateHud();
    renderModules();
    renderSimulator();
    updateCalculator();
    renderRefereeChallenge();
    renderReports();
    initEvents();
    initTooltips();
  });
})();
