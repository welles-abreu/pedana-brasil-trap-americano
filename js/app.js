(function () {
  const STORAGE_KEY = 'pedana_brasil_progress_v2';
  const LANG_KEY = 'pedana_brasil_lang';

  const defaultState = {
    completedModules: {},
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
    } catch {}
  }

  let state = loadState();
  let currentLang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'pt';
  let activeFilter = 'all';
  let simStation = 3;
  let simMode = 'singles';

  const STATION_DATA_PT = {
    1: {
      feet: 'Pés apontando ~15° para a direita do centro da casamata (destro)',
      holdSingles: 'Canto esquerdo da trap house, ~25 cm acima da borda',
      lookSingles: 'Logo abaixo da ponta do cano, na quina esquerda da casamata',
      doubleOrder: '1º Prato: Esquerda (abre rápido) → 2º Prato: Direita (centro)',
      svgHoldX: 204, svgTarget1: { x: 115, y: 45 }, svgTarget2: { x: 255, y: 38 }
    },
    2: {
      feet: 'Pés apontando ~8° para a direita do centro da casamata',
      holdSingles: 'Entre o canto esquerdo e o centro da trap house, ~25 cm acima',
      lookSingles: 'Abaixo do cano, ~3 m à frente da saída esquerda',
      doubleOrder: '1º Prato: Esquerda → 2º Prato: Direita',
      svgHoldX: 217, svgTarget1: { x: 130, y: 40 }, svgTarget2: { x: 270, y: 36 }
    },
    3: {
      feet: 'Base neutra alinhada ao centro da trap house (para Double, leve abertura ao 2º prato)',
      holdSingles: 'Exatamente no centro da trap house, ~25 cm acima da borda',
      lookSingles: 'Borda superior central da casamata',
      doubleOrder: '1º Prato: Esquerda (ou escolha fixa) → 2º Prato: Direita',
      svgHoldX: 230, svgTarget1: { x: 145, y: 36 }, svgTarget2: { x: 315, y: 36 }
    },
    4: {
      feet: 'Pés apontando ~8° para a esquerda do centro para liberar giro à direita',
      holdSingles: 'Entre o centro e o canto direito da trap house, ~25 cm acima',
      lookSingles: 'Abaixo do cano, ~3 m à frente da saída direita',
      doubleOrder: '1º Prato: Direita → 2º Prato: Esquerda',
      svgHoldX: 243, svgTarget1: { x: 330, y: 40 }, svgTarget2: { x: 190, y: 36 }
    },
    5: {
      feet: 'Pés apontando ~15° para a esquerda do centro para não travar o quadril à direita',
      holdSingles: 'Canto direito da trap house, ~25 cm acima da borda',
      lookSingles: 'Logo abaixo da ponta do cano, na quina direita da casamata',
      doubleOrder: '1º Prato: Direita (abre rápido) → 2º Prato: Esquerda (centro)',
      svgHoldX: 256, svgTarget1: { x: 345, y: 45 }, svgTarget2: { x: 205, y: 38 }
    }
  };

  const REFEREE_CASES_PT = [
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

  function getModules() {
    return currentLang === 'en' && window.TRAP_MODULES_EN ? window.TRAP_MODULES_EN : window.TRAP_MODULES;
  }

  function getReports() {
    return currentLang === 'en' && window.TRAP_REPORTS_EN ? window.TRAP_REPORTS_EN : window.TRAP_REPORTS;
  }

  function getRank(xp) {
    if (currentLang === 'en') {
      if (xp >= 1500) return 'American Trap Master';
      if (xp >= 1000) return 'State Champion';
      if (xp >= 600) return 'Competitor';
      if (xp >= 220) return 'Practitioner';
      return 'Beginner';
    }
    if (xp >= 1500) return 'Mestre do Trap Americano';
    if (xp >= 1000) return 'Campeão Estadual';
    if (xp >= 600) return 'Competidor';
    if (xp >= 220) return 'Praticante';
    return 'Iniciante';
  }

  function applyStaticTranslations() {
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'pt-BR';
    const dict = (window.TRAP_I18N_UI && window.TRAP_I18N_UI.en) || {};
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      if (!el.dataset.pt) el.dataset.pt = el.textContent;
      const key = el.getAttribute('data-i18n');
      if (currentLang === 'en' && dict[key]) {
        el.textContent = dict[key];
      } else {
        el.textContent = el.dataset.pt;
      }
    });

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.textContent = currentLang === 'en' ? '🇧🇷 PT' : '🇺🇸 EN';
      langBtn.title = currentLang === 'en' ? 'Mudar para Português' : 'Switch to English';
    }
  }

  function updateHud() {
    const modules = getModules();
    const completedCount = Object.keys(state.completedModules).length;
    const totalModules = modules.length;
    const pct = Math.round((completedCount / totalModules) * 100);

    document.getElementById('hud-xp').textContent = `${state.totalXp} XP`;
    document.getElementById('hud-rank').textContent = getRank(state.totalXp);
    document.getElementById('progress-text').textContent =
      currentLang === 'en'
        ? `${completedCount} of ${totalModules} modules completed (${pct}%)`
        : `${completedCount} de ${totalModules} módulos concluídos (${pct}%)`;
    document.getElementById('progress-fill').style.width = `${pct}%`;

    const badgesContainer = document.getElementById('badges-list');
    const earnedBadges = modules
      .filter((m) => state.completedModules[m.id])
      .map((m) => `<span class="level-badge level-basico">🏅 ${m.badge}</span>`);

    if (state.refereeChallengeDone) {
      earnedBadges.push(
        `<span class="level-badge level-intermediario">⚖️ ${currentLang === 'en' ? 'Range Referee' : 'Árbitro da Pedana'}</span>`
      );
    }

    badgesContainer.innerHTML = earnedBadges.length
      ? earnedBadges.join(' ')
      : `<span style="color: var(--text-muted); font-size: 0.85rem;">${
          currentLang === 'en'
            ? 'Complete a module quiz to unlock your first badge.'
            : 'Conclua o teste de um módulo para desbloquear sua primeira insígnia.'
        }</span>`;

    const certBtn = document.getElementById('open-certificate-btn');
    if (certBtn) {
      certBtn.style.display = completedCount === totalModules ? 'inline-flex' : 'none';
    }
  }

  function renderModules() {
    const grid = document.getElementById('modules-grid');
    const modules = getModules();
    const filtered = modules.filter((m) => {
      if (activeFilter === 'all') return true;
      if (activeFilter === 'completed') return Boolean(state.completedModules[m.id]);
      return m.level === activeFilter;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="card"><p>${
        currentLang === 'en' ? 'No modules found for this filter.' : 'Nenhum módulo encontrado para este filtro.'
      }</p></div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((m) => {
        const done = state.completedModules[m.id];
        const modPrefix = currentLang === 'en' ? 'Module' : 'Módulo';
        const bonusTxt = currentLang === 'en' ? '+25% Perfect' : '+25% Gabarito';
        const doneTxt = currentLang === 'en' ? `✅ Completed (${done?.score}/${done?.total})` : `✅ Concluído (${done?.score}/${done?.total})`;
        const startTxt = currentLang === 'en' ? 'Start →' : 'Iniciar →';
        return `
          <article class="module-card ${done ? 'completed' : ''}" data-module-id="${m.id}" tabindex="0" role="button">
            <div class="module-top">
              <span class="module-num">${modPrefix} ${String(m.id).padStart(2, '0')}</span>
              <span class="level-badge level-${m.level}">${m.levelLabel}</span>
            </div>
            <h3>${m.title}</h3>
            <p>${m.summary}</p>
            <div class="module-footer">
              <span>⏱️ ${m.duration} • ⚡ ${m.xp} XP (${bonusTxt})</span>
              <strong style="color: ${done ? 'var(--success)' : 'var(--accent)'}">
                ${done ? doneTxt : startTxt}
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
    const mod = getModules().find((m) => m.id === id);
    if (!mod) return;

    const modPrefix = currentLang === 'en' ? 'Module' : 'Módulo';
    document.getElementById('modal-mod-kicker').textContent = `${modPrefix} ${String(mod.id).padStart(2, '0')} • ${mod.levelLabel} • ${mod.duration}`;
    document.getElementById('modal-mod-title').textContent = mod.title;
    document.getElementById('tab-theory').innerHTML = mod.theory;
    document.getElementById('tab-practice').innerHTML = mod.practice;

    document.getElementById('tab-videos').innerHTML = `
      <p style="margin-bottom: 14px; color: var(--text-muted);">
        ${
          currentLang === 'en'
            ? 'Watch the curated YouTube videos below to reinforce the concepts visually before taking the quiz:'
            : 'Assista aos vídeos selecionados no YouTube para consolidar o conteúdo visualmente antes de fazer o teste prático:'
        }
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
              ${currentLang === 'en' ? 'Watch on YouTube ↗' : 'Assistir no YouTube ↗'}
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
    const en = currentLang === 'en';

    container.innerHTML = `
      <div class="quiz-box">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <div>
            <h4>${en ? `Gamified Practical Quiz (+${mod.xp} XP)` : `Desafio Prático Gamificado (+${mod.xp} XP)`}</h4>
            <p style="font-size:0.88rem; color:var(--text-muted);">
              ${
                en
                  ? `Score 60%+ to unlock <strong>${mod.badge}</strong>. Score 100% for a <strong>+25% XP bonus</strong>!`
                  : `Acerte 60%+ para conquistar <strong>${mod.badge}</strong>. Gabarite (100%) para ganhar <strong>+25% XP bônus</strong>!`
              }
            </p>
          </div>
          ${previous ? `<span class="level-badge level-basico">${en ? 'Best score' : 'Melhor marca'}: ${previous.score}/${previous.total}</span>` : ''}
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
            <button type="submit" class="btn btn-primary" id="quiz-submit">${en ? 'Submit & Score' : 'Verificar Respostas e Pontuar'}</button>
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
          fb.innerHTML = `✅ <strong>${en ? 'Correct!' : 'Correto!'}</strong> ${item.explanation}`;
        } else {
          fb.innerHTML = `❌ <strong>${en ? 'Note:' : 'Atenção:'}</strong> ${item.explanation}`;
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
          ? (en ? `🔥 PERFECT (${score}/${total})! +${earnedNow} XP (25% bonus) & "${mod.badge}" unlocked!` : `🔥 GABARITO (${score}/${total})! +${earnedNow} XP (com bônus de 25%) e insígnia "${mod.badge}"!`)
          : (en ? `🏆 Well done! ${score}/${total} correct! +${mod.xp} XP & "${mod.badge}" unlocked!` : `🏆 Parabéns! ${score}/${total} acertos! +${mod.xp} XP e insígnia "${mod.badge}"!`);
      } else {
        resultEl.style.color = 'var(--danger)';
        resultEl.textContent = en
          ? `You scored ${score}/${total}. Review the theory and try again!`
          : `Você acertou ${score}/${total}. Revise a teoria e tente novamente!`;
      }
      document.getElementById('quiz-submit').disabled = true;
    });
  }

  function renderSimulator() {
    const info = (currentLang === 'en' && window.TRAP_STATION_DATA_EN ? window.TRAP_STATION_DATA_EN : STATION_DATA_PT)[simStation];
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
        : currentLang === 'en'
          ? 'Singles: 1 target at random angle inside the 45° fan.'
          : 'Singles: 1 prato em ângulo aleatório no leque de 45°.';

    const svg = document.getElementById('sim-svg');
    const t1 = currentLang === 'en' ? '1st Target' : '1º Alvo';
    const t2 = currentLang === 'en' ? '2nd Target' : '2º Alvo';
    const doubleExtras =
      simMode === 'double'
        ? `
          <line x1="230" y1="145" x2="${info.svgTarget1.x}" y2="${info.svgTarget1.y}" stroke="#1f7a4c" stroke-width="2.5" />
          <circle cx="${info.svgTarget1.x}" cy="${info.svgTarget1.y}" r="8" fill="#1f7a4c" />
          <text x="${info.svgTarget1.x}" y="${info.svgTarget1.y - 12}" text-anchor="middle" font-size="10" font-weight="700" fill="#1f7a4c">${t1}</text>
          <line x1="230" y1="145" x2="${info.svgTarget2.x}" y2="${info.svgTarget2.y}" stroke="#d99b26" stroke-width="2.5" stroke-dasharray="4,3" />
          <circle cx="${info.svgTarget2.x}" cy="${info.svgTarget2.y}" r="8" fill="#d99b26" />
          <text x="${info.svgTarget2.x}" y="${info.svgTarget2.y - 12}" text-anchor="middle" font-size="10" font-weight="700" fill="#946200">${t2}</text>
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
    const en = currentLang === 'en';

    const limits = en
      ? {
          '1': { weapons: '4 permitted-use guns', ammo: 4000, req: '8 trainings or matches / 12 months' },
          '2': { weapons: '8 permitted-use guns', ammo: 10000, req: '12 trainings + 4 matches (min. 2 state/regional/national)' },
          '3': { weapons: '16 guns (up to 4 restricted)', ammo: 20000, req: '20 trainings + 6 matches (min. 2 national/international)' }
        }[level]
      : {
          '1': { weapons: '4 armas (uso permitido)', ammo: 4000, req: '8 treinamentos ou competições / 12 meses' },
          '2': { weapons: '8 armas (uso permitido)', ammo: 10000, req: '12 treinamentos + 4 competições (mín. 2 estaduais/regionais/nacionais)' },
          '3': { weapons: '16 armas (até 4 restritas)', ammo: 20000, req: '20 treinamentos + 6 competições (mín. 2 nacionais/internacionais)' }
        }[level];

    const monthlyAmmo = Math.ceil(modShots * sessionsPerMonth * 1.05);
    const annualAmmo = monthlyAmmo * 12;
    const boxes = Math.ceil(modShots / 25);

    document.getElementById('calc-output').innerHTML = en
      ? `
        <div class="sim-metric"><small>Shells per Session (+5% margin)</small><strong>${Math.ceil(modShots * 1.05)} rds (${boxes} boxes of 25)</strong></div>
        <div class="sim-metric"><small>Estimated Annual Usage</small><strong>${annualAmmo.toLocaleString('en-US')} / ${limits.ammo.toLocaleString('en-US')} annual cap</strong></div>
        <div class="sim-metric"><small>Habituality Requirement (Decree 11,615)</small><strong>${limits.req}</strong></div>
        <div class="sim-metric"><small>Permitted Arsenal at Level ${level}</small><strong>Up to ${limits.weapons}</strong></div>
      `
      : `
        <div class="sim-metric"><small>Cartuchos por Sessão (+5% margem)</small><strong>${Math.ceil(modShots * 1.05)} un. (${boxes} caixas de 25)</strong></div>
        <div class="sim-metric"><small>Consumo Anual Estimado</small><strong>${annualAmmo.toLocaleString('pt-BR')} / ${limits.ammo.toLocaleString('pt-BR')} limite anual</strong></div>
        <div class="sim-metric"><small>Meta Legal de Habitualidade (Dec. 11.615)</small><strong>${limits.req}</strong></div>
        <div class="sim-metric"><small>Acervo Permitido no Nível ${level}</small><strong>Até ${limits.weapons}</strong></div>
      `;
  }

  function renderRefereeChallenge() {
    const box = document.getElementById('referee-challenge-box');
    if (!box) return;
    const en = currentLang === 'en';
    const cases = en && window.TRAP_REFEREE_CASES_EN ? window.TRAP_REFEREE_CASES_EN : REFEREE_CASES_PT;

    box.innerHTML = `
      <form id="referee-form">
        ${cases
          .map(
            (c, idx) => `
          <div class="quiz-question">
            <p><strong>${en ? 'Scenario' : 'Situação'} ${idx + 1}:</strong> ${c.q}</p>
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
          )
          .join('')}
        <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
          <button type="submit" class="btn btn-primary" id="ref-submit">${en ? 'Validate Decisions (+150 XP)' : 'Validar Decisões (+150 XP)'}</button>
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
      cases.forEach((c, idx) => {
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
          fb.innerHTML = `✅ <strong>${en ? 'Correct call!' : 'Decisão correta!'}</strong> ${c.explanation}`;
        } else {
          fb.innerHTML = `❌ <strong>${en ? 'Official rule:' : 'Regra oficial:'}</strong> ${c.explanation}`;
        }
        fb.style.display = 'block';
      });
      const res = document.getElementById('ref-result');
      if (score === cases.length) {
        if (!state.refereeChallengeDone) {
          state.refereeChallengeDone = true;
          state.totalXp += 150;
          saveState(state);
          updateHud();
        }
        res.style.color = 'var(--success)';
        res.textContent = en
          ? '⚖️ 3/3! +150 XP & "Range Referee" badge unlocked!'
          : '⚖️ 3/3! +150 XP e insígnia "Árbitro da Pedana" desbloqueada!';
      } else {
        res.style.color = 'var(--danger)';
        res.textContent = en
          ? `You scored ${score}/3. Review the rules and try again!`
          : `Você acertou ${score}/3. Revise as regras e tente novamente!`;
      }
      document.getElementById('ref-submit').disabled = true;
    });
  }

  function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tabName));
    document.querySelectorAll('.tab-pane').forEach((p) => p.classList.toggle('active', p.id === `tab-${tabName}`));
  }

  function renderReports() {
    const grid = document.getElementById('reports-grid');
    const en = currentLang === 'en';
    grid.innerHTML = getReports()
      .map(
        (r) => `
      <article class="card report-card">
        <span class="section-kicker">${r.kicker}</span>
        <h3>${r.title}</h3>
        <p style="font-size:0.9rem; color:var(--text-muted);">${r.summary}</p>
        <small style="color:var(--success); font-weight:600;">✔ ${r.updatedAt}</small>
        <div class="report-actions">
          <button class="btn btn-primary btn-sm" data-open-report="${r.id}">${en ? 'Read & Print' : 'Ler & Imprimir'}</button>
        </div>
      </article>
    `
      )
      .join('');

    grid.querySelectorAll('[data-open-report]').forEach((btn) => {
      btn.addEventListener('click', () => openReportModal(btn.dataset.openReport));
    });
  }

  function openReportModal(id) {
    const rep = getReports().find((r) => r.id === id);
    if (!rep) return;
    document.getElementById('report-modal-title').textContent = rep.title;
    document.getElementById('report-modal-body').innerHTML = `<div class="report-printable">${rep.html}</div>`;
    document.getElementById('report-modal').classList.add('open');
  }

  function openCertificateModal() {
    const en = currentLang === 'en';
    const name =
      prompt(
        en
          ? 'Enter your name (optional, used locally for printing only — LGPD):'
          : 'Digite seu nome (opcional, usado apenas localmente para impressão — LGPD):'
      ) || (en ? 'Graduating Shooter' : 'Atirador(a) Concluinte');
    document.getElementById('report-modal-title').textContent = en
      ? 'Completion Certificate — Pedana Brasil'
      : 'Certificado de Conclusão — Pedana Brasil';
    document.getElementById('report-modal-body').innerHTML = `
      <div class="certificate-box">
        <p style="text-transform:uppercase; letter-spacing:0.1em; font-weight:800; color:var(--accent);">Pedana Brasil • American Trap</p>
        <h2 style="font-size:1.9rem; margin:12px 0;">${en ? 'Certificate of Completion' : 'Certificado de Conclusão'}</h2>
        <p>${en ? 'This certifies that' : 'Certificamos que'}</p>
        <h3 style="font-size:1.5rem; margin:10px 0; color:var(--bg-dark);">${name.replace(/[<>&]/g, '')}</h3>
        <p style="max-width:56ch; margin:0 auto 18px; color:var(--text-muted);">
          ${
            en
              ? `has completed all <strong>10 Learning Modules</strong> of American Trap (Singles 50, 100, 200 &amp; Doubles), earning <strong>${state.totalXp} XP</strong> at the <strong>${getRank(state.totalXp)}</strong> rank.`
              : `concluiu integralmente os <strong>10 Módulos de Aprendizagem</strong> do Trap Americano (Simples 50, 100, 200 e Trap Double), acumulando <strong>${state.totalXp} XP</strong> no nível <strong>${getRank(state.totalXp)}</strong>.`
          }
        </p>
        <small style="color:var(--text-muted);">${en ? 'Local educational certificate • LGPD Law 13,709/2018' : 'Documento educativo local • LGPD Lei nº 13.709/2018'} • ${new Date().toLocaleDateString(en ? 'en-US' : 'pt-BR')}</small>
      </div>
    `;
    document.getElementById('report-modal').classList.add('open');
  }

  function setLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'pt';
    localStorage.setItem(LANG_KEY, currentLang);
    applyStaticTranslations();
    updateHud();
    renderModules();
    renderSimulator();
    updateCalculator();
    renderRefereeChallenge();
    renderReports();
  }

  function initEvents() {
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => setLanguage(currentLang === 'pt' ? 'en' : 'pt'));
    }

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
      const msg =
        currentLang === 'en'
          ? 'Clear your locally saved progress and XP in this browser?'
          : 'Deseja apagar seu progresso e XP salvos localmente neste navegador?';
      if (confirm(msg)) {
        state = { ...defaultState };
        saveState(state);
        updateHud();
        renderModules();
        renderRefereeChallenge();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    setLanguage(currentLang);
    initEvents();
  });
})();
