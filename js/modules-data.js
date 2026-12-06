window.TRAP_MODULES = [
  {
    id: 1,
    level: 'basico',
    levelLabel: 'Básico',
    title: 'Introdução ao Trap Americano e Segurança na Pedana',
    duration: '15 min',
    xp: 100,
    badge: 'Guardião da Pedana',
    summary: 'Conheça a história, a lógica do esporte, as 4 regras de ouro de segurança e a etiqueta obrigatória em um clube de tiro ao prato.',
    theory: `
      <div class="content-block">
        <h4>O que é o Trap Americano?</h4>
        <p>O Trap Americano (regido pela ATA — <em>Amateur Trapshooting Association</em>, e no Brasil pela CBTE e LNTP) é a porta de entrada mais democrática e apaixonante do tiro ao prato. Cinco atiradores posicionam-se em arco atrás de uma casamata baixa (<em>trap house</em>), que lança pratos de argila/betume alaranjados em ângulos horizontais aleatórios dentro de um leque de até 45°.</p>
      </div>
      <div class="content-block">
        <h4>As 4 Regras Inegociáveis de Segurança</h4>
        <ul>
          <li><strong>Arma sempre aberta fora da pedana:</strong> Espingardas sobrepostas devem estar quebradas (abertas) e semiautomáticas com ferrolho aberto e bandeira de segurança (<em>chamber flag</em>) ao circular pelo clube.</li>
          <li><strong>Municiamento apenas no posto:</strong> Só coloque cartuchos na arma quando estiver posicionado na pedana, com o cano apontado para a zona segura à frente, e apenas na sua vez de atirar.</li>
          <li><strong>Controle de cano absoluto:</strong> Nunca aponte o cano para trás, para os lados ou para os pés.</li>
          <li><strong>EPI obrigatório:</strong> Óculos de proteção e protetor auricular são obrigatórios dentro da área de tiro, inclusive para acompanhantes.</li>
        </ul>
      </div>
      <div class="callout callout-safe">
        <strong>Etiqueta de Pedana:</strong> Mantenha silêncio enquanto o colega chama o prato ("Pull!" ou "Já!"). Ao trocar do Posto 5 para o Posto 1, caminhe por trás dos demais atiradores, sempre com a arma aberta e descarregada.
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 01 — Rotina de Deslocamento Seguro</h4>
        <ol>
          <li>Antes de entrar na pedana, confira visualmente e fisicamente se a câmara está vazia.</li>
          <li>Simule a troca de postos (1 → 2 → 3 → 4 → 5 → 1) mantendo a espingarda aberta (ou no descanso de ombro/sapata se permitido pelo clube, com canos apontados para cima ou para a frente segura).</li>
          <li>Pratique o comando de chamada claro e firme no microfone (<em>phono-pull</em>): evite sussurrar ou gritar de forma inconsistente.</li>
        </ol>
      </div>
    `,
    videos: [
      {
        channel: 'No Fly Zone (Brasil)',
        title: 'Trap Shooting - American Trap (Introdução ao Trap Americano)',
        desc: 'Explicação objetiva sobre como funciona o esporte e por que ele é a porta de entrada do tiro ao voo.',
        url: 'https://www.youtube.com/results?search_query=No+Fly+Zone+Trap+Shooting+American+Trap'
      },
      {
        channel: 'Programa VISADA',
        title: 'Trap Americano: Regras e Técnicas com Edu Melo',
        desc: 'Campeão mundial Eduardo Melo detalha a trap house, regras da pedana e segurança.',
        url: 'https://www.youtube.com/results?search_query=Trap+Americano+Regras+e+Tecnicas+com+Edu+Melo+VISADA'
      }
    ],
    quiz: [
      {
        q: 'Qual deve ser a condição da espingarda sobreposta ao caminhar do Posto 5 para o Posto 1?',
        options: [
          'Fechada, com a trava de segurança ativada',
          'Aberta (quebrada) e totalmente descarregada',
          'Com um cartucho na câmara inferior pronto para o Posto 1'
        ],
        correct: 1,
        explanation: 'A arma deve estar sempre aberta e descarregada fora do momento exato do disparo na pedana.'
      },
      {
        q: 'Em qual momento é permitido inserir o cartucho na arma?',
        options: [
          'Ainda na sala de espera antes da série começar',
          'Somente posicionado no posto de tiro, com o cano apontado para a área segura à frente',
          'Enquanto caminha para o Posto 1'
        ],
        correct: 1,
        explanation: 'O municiamento ocorre exclusivamente na pedana, com o cano direcionado à zona de tiro.'
      },
      {
        q: 'Ao terminar os 5 tiros no Posto 5, por onde você deve caminhar até o Posto 1?',
        options: [
          'Pela frente dos atiradores, perto da trap house',
          'Por trás da linha dos demais atiradores',
          'Pelo lado esquerdo do Posto 1'
        ],
        correct: 1,
        explanation: 'Caminha-se sempre por trás dos demais atiradores, nunca à frente da linha de tiro.'
      }
    ]
  },
  {
    id: 2,
    level: 'basico',
    levelLabel: 'Básico',
    title: 'Modalidades: Trap Simples (50, 100, 200) e Trap Double',
    duration: '15 min',
    xp: 100,
    badge: 'Estrategista das Séries',
    summary: 'Entenda as diferenças entre Trap 50, 100, 200 e Trap Double, além da dinâmica de séries, escores, classes e desempates.',
    theory: `
      <div class="content-block">
        <h4>Estrutura das Modalidades</h4>
        <ul>
          <li><strong>Trap 50 (Singles):</strong> 2 séries de 25 pratos (50 alvos no total). Ideal para iniciantes ou provas rápidas de clube.</li>
          <li><strong>Trap 100 (Singles):</strong> 4 séries de 25 pratos (100 alvos). É a modalidade padrão mais popular nos campeonatos da LNTP e CBTE.</li>
          <li><strong>Trap 200 (Singles):</strong> 8 séries de 25 pratos (200 alvos). Testa resistência física, foco mental e consistência ao longo do dia.</li>
          <li><strong>Trap Double (Duplo):</strong> 100 pratos divididos em 2 séries de 50 pratos (50 pares). A cada chamada, a máquina lança <strong>dois pratos simultaneamente</strong> em ângulos divergentes, exigindo dois disparos rápidos.</li>
        </ul>
      </div>
      <div class="content-block">
        <h4>Dinâmica de uma Série de 25 Pratos</h4>
        <p>Em uma esquadra de 5 atiradores, cada atleta atira 5 pratos em seu posto (um por vez, em sequência) e todos rotacionam para a direita (5 → 1). Ao fim de 5 rotações, cada atirador completou 25 disparos.</p>
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 02 — Leitura de Súmula e Planejamento</h4>
        <ol>
          <li>Observe uma série completa de 25 pratos no seu clube antes de atirar, acompanhando a rotação dos 5 postos.</li>
          <li>Calcule quantas caixas de 25 cartuchos precisa separar para cada modalidade: 2 caixas (Trap 50), 4 caixas (Trap 100), 8 caixas (Trap 200) e 4 caixas (Trap Double 50 pares).</li>
        </ol>
      </div>
    `,
    videos: [
      {
        channel: 'Beardz Outdoors',
        title: 'Como funciona a modalidade de tiro esportivo Trap Americano',
        desc: 'Visão prática da dinâmica dos disparos, postos e contagem de séries.',
        url: 'https://www.youtube.com/results?search_query=Como+funciona+a+modalidade+de+tiro+esportivo+Trap+Americano+Beardz'
      }
    ],
    quiz: [
      {
        q: 'Quantas séries de 25 pratos compõem uma prova oficial de Trap 100 Singles?',
        options: ['2 séries', '4 séries', '8 séries'],
        correct: 1,
        explanation: '4 séries × 25 pratos = 100 pratos.'
      },
      {
        q: 'Como funciona o lançamento no Trap Double?',
        options: [
          'Dois pratos lançados um após o outro com 5 segundos de intervalo',
          'Dois pratos lançados simultaneamente a cada chamada, totalizando 50 pares (100 pratos)',
          'Um prato maior que vale dois pontos'
        ],
        correct: 1,
        explanation: 'No Trap Double são lançados dois pratos simultâneos em ângulos fixos/divergentes, em 2 séries de 50 pratos (50 pares).'
      },
      {
        q: 'Qual critério padrão é usado para desempate em provas online da LNTP/CBTE?',
        options: [
          'Sorteio simples',
          'Contagem regressiva a partir da última série (maior escore na última, penúltima, etc.)',
          'Menor tempo de tiro'
        ],
        correct: 1,
        explanation: 'Adota-se a contagem regressiva das séries finais (última série, depois penúltima, etc.).'
      }
    ]
  },
  {
    id: 3,
    level: 'basico',
    levelLabel: 'Básico',
    title: 'A Arma: Espingarda Calibre 12, Canos, Rib e Coronha',
    duration: '20 min',
    xp: 120,
    badge: 'Artilheiro Técnico',
    summary: 'Tudo sobre espingardas sobrepostas (Over/Under), semiautomáticas, mono-cano, comprimento de cano, fita ventilada (rib) e ajuste de coronha (Gun Fit).',
    theory: `
      <div class="content-block">
        <h4>Tipos de Espingarda no Trap Americano</h4>
        <ul>
          <li><strong>Sobreposta (Over/Under - O/U):</strong> A mais versátil e usada. Permite usar dois chokes diferentes (fundamental para o Trap Double) e facilita a abertura segura na pedana.</li>
          <li><strong>Semiautomática:</strong> Absorve parte do recuo pelo sistema a gás/inercial, ótima opção inicial, mas exige coletor de estojos (<em>shell catcher</em>) no Singles para não incomodar o colega à direita.</li>
          <li><strong>Mono-cano (Single Barrel):</strong> Especializada para Trap Singles; excelente equilíbrio, mas não serve para Trap Double.</li>
        </ul>
      </div>
      <div class="content-block">
        <h4>Comprimento de Cano, Rib e Gun Fit</h4>
        <p>Canos de <strong>30" a 32"</strong> (76 a 81 cm) oferecem linha de visada longa e swing suave. A <strong>coronha regulável (adjustable comb)</strong> é essencial para alinhar seu olho perfeitamente com a fita ventilada (<em>rib</em>), definindo o Ponto de Impacto (POI) — geralmente entre 60/40 e 70/30 acima do ponto visado no Trap Americano, pois o prato está subindo.</p>
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 03 — Teste de Encaixe (Gun Fit) no Espelho</h4>
        <ol>
          <li>Com a arma <strong>descarregada e conferida</strong> em casa, feche os olhos e encaixe a coronha no ombro e na bochecha naturalmente.</li>
          <li>Abra os olhos: a massa de mira deve estar centralizada e você deve ver apenas uma pequena porção da fita (ou um "oito" alinhado entre a mira intermediária e a frontal).</li>
          <li>Se precisar entortar o pescoço para enxergar a fita, a altura do <em>comb</em> precisa de ajuste.</li>
        </ol>
      </div>
    `,
    videos: [
      {
        channel: 'Trap Talk From the Back Fence',
        title: 'Gun Fit, Comb Adjustments & Point of Impact (POI) for Trap',
        desc: 'Análise profunda sobre ajuste de coronha e ponto de impacto para Singles e Doubles.',
        url: 'https://www.youtube.com/results?search_query=Trap+Talk+From+the+Back+Fence+gun+fit+POI'
      },
      {
        channel: 'No Fly Zone',
        title: 'Qual Espingarda Escolher para Tiro ao Prato',
        desc: 'Comparativo entre sobreposta e semiautomática para quem está começando.',
        url: 'https://www.youtube.com/results?search_query=No+Fly+Zone+espingarda+tiro+ao+prato'
      }
    ],
    quiz: [
      {
        q: 'Por que espingardas dedicadas ao Trap Americano costumam ter Ponto de Impacto (POI) de 60/40 ou 70/30?',
        options: [
          'Porque o prato no Trap Americano sai em trajetória ascendente (subindo)',
          'Para atirar no chão antes do prato subir',
          'Para reduzir o barulho do disparo'
        ],
        correct: 0,
        explanation: 'Como o prato sobe após sair da trap house, um POI ligeiramente alto ajuda a cobrir/interceptar o alvo sem esconder o prato atrás do cano.'
      },
      {
        q: 'Qual acessório é educado e recomendado usar em uma espingarda semiautomática durante o Trap Singles?',
        options: [
          'Luneta telescópica',
          'Coletor de estojos (Shell Catcher)',
          'Bipé tático'
        ],
        correct: 1,
        explanation: 'O shell catcher impede que o estojo vazio seja ejetado no colega do posto ao lado.'
      }
    ]
  },
  {
    id: 4,
    level: 'basico',
    levelLabel: 'Básico',
    title: 'Equipamentos, EPIs, Chokes e Cartuchos (24g, Chumbo 7½ e 8)',
    duration: '15 min',
    xp: 120,
    badge: 'Especialista em Gear',
    summary: 'Monte seu kit completo: óculos com lentes filtrantes, abafadores, colete, porta-cartuchos, seleção de chokes e cartuchos permitidos.',
    theory: `
      <div class="content-block">
        <h4>EPIs e Acessórios Essenciais</h4>
        <ul>
          <li><strong>Óculos de Tiro:</strong> Lentes de policarbonato de alto impacto. Lentes <strong>âmbar/laranja</strong> realçam o prato contra céu claro ou fundo verde; lentes <strong>roxas/vermelhas</strong> cortam o brilho do céu azul intenso; lentes <strong>amarelas</strong> ajudam em dias nublados.</li>
          <li><strong>Proteção Auditiva:</strong> Abafadores eletrônicos permitem ouvir comandos da pedana enquanto bloqueiam o estampido.</li>
          <li><strong>Colete de Tiro e Porta-Cartuchos:</strong> Bolsos largos para 25+ cartuchos e almofada de ombro fina que não enrosca a soleira.</li>
        </ul>
      </div>
      <div class="content-block">
        <h4>Cartuchos e Chokes (Padrão CBTE / LNTP)</h4>
        <ul>
          <li><strong>Gramatura oficial:</strong> Máximo de <strong>24 gramas</strong> de chumbo em competições oficiais (alinhado ao padrão ATA/internacional).</li>
          <li><strong>Chumbo nº 8 vs nº 7½:</strong> O <strong>nº 8</strong> possui mais esferas por cartucho (nuvem mais densa, ótimo para Singles). O <strong>nº 7½</strong> tem maior massa por esfera e energia a longa distância (muito usado no 2º tiro do Double e em dias de vento forte).</li>
          <li><strong>Chokes:</strong> No Singles, usa-se tradicionalmente <strong>Full (F)</strong> ou <strong>Improved Modified (IM)</strong> (ou <strong>Modified</strong> para iniciantes). No Double, usa-se <strong>Modified (baixo) + Full (cima)</strong>.</li>
        </ul>
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 04 — Checklist de Mochila e Chokes</h4>
        <ol>
          <li>Verifique o aperto dos seus chokes intercambiáveis antes de cada treino (sempre com a arma descarregada!).</li>
          <li>Organize sua bolsa de pedana: óculos, abafador, colete, 100 cartuchos 24g, chave de choke, toalha de suor e documentação (CR, CRAF, GTE e RG).</li>
        </ol>
      </div>
    `,
    videos: [
      {
        channel: 'No Fly Zone',
        title: 'O que levar para o clube de tiro ao prato',
        desc: 'Lista completa de equipamentos e EPIs para sua primeira ida à pedana.',
        url: 'https://www.youtube.com/results?search_query=No+Fly+Zone+o+que+levar+clube+tiro+ao+prato'
      }
    ],
    quiz: [
      {
        q: 'Qual é a carga máxima de chumbo permitida nos cartuchos de competições oficiais de Trap Americano (CBTE/LNTP)?',
        options: ['24 gramas', '36 gramas', '12 gramas'],
        correct: 0,
        explanation: 'O padrão oficial de competição é de no máximo 24g de chumbo (nº 7½, 8 ou 9).'
      },
      {
        q: 'Qual combinação de chokes é clássica para o Trap Double em espingarda sobreposta?',
        options: [
          'Cylinder no primeiro tiro e Cylinder no segundo',
          'Modified (M) no cano de baixo (1º tiro) e Full (F) no cano de cima (2º tiro)',
          'Full no primeiro e Cylinder no segundo'
        ],
        correct: 1,
        explanation: 'O primeiro prato é quebrado mais perto (Modified) e o segundo mais distante (Full).'
      }
    ]
  },
  {
    id: 5,
    level: 'intermediario',
    levelLabel: 'Intermediário',
    title: 'Dominância Ocular, Visão Binocular e Foco no Alvo',
    duration: '20 min',
    xp: 150,
    badge: 'Olho de Águia',
    summary: 'Descubra seu olho dominante, resolva problemas de dominância cruzada e aprenda a manter o foco nítido no prato, não na ponta do cano.',
    theory: `
      <div class="content-block">
        <h4>Por que a Dominância Ocular Decide seu Escore?</h4>
        <p>Na espingarda, seu olho dominante funciona como a alça de mira. Se você é destro (apoia no ombro direito), mas tem olho dominante esquerdo, o cérebro alinhará o prato pelo olho esquerdo, fazendo o tiro passar longe do alvo.</p>
      </div>
      <div class="content-block">
        <h4>Os Dois Olhos Abertos (Visão Binocular)</h4>
        <p>Atirar com os dois olhos abertos preserva a percepção de profundidade e velocidade. Se houver dominância cruzada leve ou dupla imagem do cano, instrutores costumam usar uma pequena fita fosca (<em>magic dot</em>) na lente do olho não dominante — permitindo entrada de luz sem perder a percepção espacial.</p>
      </div>
      <div class="callout">
        <strong>Regra de Ouro Visual:</strong> 100% do foco visual deve estar no prato (visão dura no alvo) e apenas percepção periférica no cano (visão macia na arma). Se você olhar para a massa de mira, o cano para de se mover!
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 05 — Teste do Triângulo</h4>
        <ol>
          <li>Estenda os dois braços à frente formando um pequeno triângulo com polegares e indicadores.</li>
          <li>Com os dois olhos abertos, enquadre um objeto distante dentro do triângulo.</li>
          <li>Feche o olho esquerdo: se o objeto continuar no centro, seu olho dominante é o <strong>direito</strong>. Se sumir, é o <strong>esquerdo</strong>.</li>
        </ol>
      </div>
    `,
    videos: [
      {
        channel: 'Target Focused Life',
        title: 'Eye Dominance & Shotgun Shooting',
        desc: 'Explicação clara sobre dominância ocular e foco no alvo voador.',
        url: 'https://www.youtube.com/results?search_query=Target+Focused+Life+Eye+Dominance+Shotgun'
      },
      {
        channel: 'Kay Ohye / Cory Kruse',
        title: 'Eye Dominance Secret & Peripheral Vision in Trap',
        desc: 'Dicas de campeões sobre alinhamento de cabeça e visão periférica.',
        url: 'https://www.youtube.com/results?search_query=Kay+Ohye+Eye+Dominance+Secret+Trap'
      }
    ],
    quiz: [
      {
        q: 'Onde deve estar o foco nítido (visão dura) dos seus olhos no momento do disparo?',
        options: [
          'Na massa de mira na ponta do cano',
          'No prato de argila, mantendo o cano apenas na visão periférica',
          'Na janela da trap house'
        ],
        correct: 1,
        explanation: 'Olhar para o cano faz o cérebro frear o movimento (swing). O foco deve estar sempre no prato.'
      },
      {
        q: 'Qual a vantagem de atirar com os dois olhos abertos?',
        options: [
          'Melhor percepção de profundidade, distância e velocidade do prato',
          'Reduz o recuo da espingarda pela metade',
          'Não precisa ajustar a coronha'
        ],
        correct: 0,
        explanation: 'A visão binocular garante julgamento preciso de profundidade e trajetória.'
      }
    ]
  },
  {
    id: 6,
    level: 'intermediario',
    levelLabel: 'Intermediário',
    title: 'Postura (Stance), Encaixe (Gun Mount) e Alinhamento nos 5 Postos',
    duration: '20 min',
    xp: 150,
    badge: 'Base Sólida',
    summary: 'Construa uma base atlética estável, distribua o peso corretamente e ajuste o ângulo dos pés em cada um dos 5 postos da pedana.',
    theory: `
      <div class="content-block">
        <h4>Postura Neutra e Atlética</h4>
        <p>Esqueça posturas rígidas de tiro defensivo. No Trap Americano, os pés ficam afastados na largura dos ombros, joelhos levemente destravados, com cerca de 60% do peso na perna da frente. O tronco inclina-se suavemente à frente para absorver o recuo sem perder mobilidade lateral.</p>
      </div>
      <div class="content-block">
        <h4>Posicionamento por Posto (Stations 1 a 5)</h4>
        <ul>
          <li><strong>Posto 3 (Centro):</strong> Pés apontando quase diretamente para o centro da <em>trap house</em> (ângulo neutro).</li>
          <li><strong>Postos 1 e 2 (Esquerda):</strong> Gire o corpo ligeiramente para a direita (para um destro) para ter amplitude confortável caso o prato cruze da esquerda para a direita.</li>
          <li><strong>Postos 4 e 5 (Direita):</strong> Gire o corpo ligeiramente para a esquerda, garantindo rotação fluida de quadril se o prato abrir forte para a direita.</li>
        </ul>
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 06 — Rotação de Quadril sem Tensão</h4>
        <ol>
          <li>Posicione-se no Posto 1 com a arma encaixada (descarregada) e faça o movimento completo até o limite esquerdo e depois direito.</li>
          <li>Note se o giro parte dos tornozelos/joelhos/quadril (correto) ou apenas dos braços (errado, causa paradas no swing).</li>
        </ol>
      </div>
    `,
    videos: [
      {
        channel: 'Trapshooting Fundamentals',
        title: 'American Trap Stance & Foot Position',
        desc: 'Como posicionar pés, joelhos e ombros em cada uma das 5 pedanas.',
        url: 'https://www.youtube.com/results?search_query=american+trap+stance+foot+position+stations'
      }
    ],
    quiz: [
      {
        q: 'De onde deve partir o movimento lateral da espingarda ao acompanhar o prato?',
        options: [
          'Apenas dos punhos e braços',
          'Da rotação fluida de pernas, quadril e tronco mantendo o triângulo ombro-bochecha-arma intacto',
          'Movendo apenas o pescoço'
        ],
        correct: 1,
        explanation: 'A arma e a cabeça formam um bloco único; quem gira é o conjunto quadril-tronco-pernas.'
      },
      {
        q: 'Como deve estar distribuído o peso corporal na postura de Trap?',
        options: [
          '100% no calcanhar de trás',
          'Equilibrado com cerca de 60% na perna da frente e joelhos destravados',
          'Apoiado em um pé só'
        ],
        correct: 1,
        explanation: 'Peso ligeiramente à frente absorve o recuo e mantém o equilíbrio dinâmico.'
      }
    ]
  },
  {
    id: 7,
    level: 'intermediario',
    levelLabel: 'Intermediário',
    title: 'Hold Point (Ponto de Espera) e Look Point (Ponto de Visada)',
    duration: '20 min',
    xp: 160,
    badge: 'Mestre da Espera',
    summary: 'Aprenda onde posicionar o cano da espingarda (Hold Point) e para onde olhar (Look Point) antes de chamar o prato em cada posto.',
    theory: `
      <div class="content-block">
        <h4>Diferença entre Hold Point e Look Point</h4>
        <ul>
          <li><strong>Hold Point (Ponto de Espera do Cano):</strong> Onde a ponta do cano fica parada antes do comando. Geralmente fica cerca de 20 a 30 cm acima da borda superior da <em>trap house</em> (variando conforme altura do atirador e ângulo do posto).</li>
          <li><strong>Look Point (Ponto de Olhar):</strong> Onde seus olhos focam antes do "Pull!". Olhe um pouco abaixo do cano, próximo à borda da casamata, sem deixar os olhos colados na massa de mira.</li>
        </ul>
      </div>
      <div class="content-block">
        <h4>Ajuste Horizontal do Hold Point</h4>
        <p>No <strong>Posto 3</strong>, aponte no centro da casamata. No <strong>Posto 1</strong>, aponte próximo ao canto esquerdo da casamata; no <strong>Posto 5</strong>, próximo ao canto direito. Isso reduz o deslocamento necessário do cano em ângulos extremos!</p>
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 07 — Mapeando os 5 Hold Points</h4>
        <ol>
          <li>Na pedana, sem atirar, observe de onde o prato se torna nítido para seus olhos (cerca de 3 a 5 metros após sair da casamata).</li>
          <li>Posicione seu Hold Point exatamente na linha que reduz sua reação brusca: você não quer perseguir um borrão laranja, quer encontrá-lo suavemente assim que ele ganha foco.</li>
        </ol>
      </div>
    `,
    videos: [
      {
        channel: 'Trapshooting Coaching',
        title: 'American Trap Hold Points & Look Points Explained',
        desc: 'Diagramação prática de onde colocar o cano e os olhos em cada posto.',
        url: 'https://www.youtube.com/results?search_query=american+trap+hold+points+look+points'
      }
    ],
    quiz: [
      {
        q: 'Por que nos Postos 1 e 5 o Hold Point é deslocado lateralmente em direção às extremidades da trap house?',
        options: [
          'Por pura estética',
          'Para encurtar a distância que o cano precisa percorrer nos ângulos mais abertos',
          'Porque o prato sai de outra máquina'
        ],
        correct: 1,
        explanation: 'Alinhar o Hold Point ao ângulo do posto evita movimentos bruscos e atrasos na aquisição do prato.'
      },
      {
        q: 'O que acontece se você colocar o Hold Point baixo demais (cobrindo a casamata)?',
        options: [
          'O prato fica oculto pelo cano nos primeiros metros, gerando susto e reação atrasada',
          'O tiro sai mais rápido',
          'Melhora a visão periférica'
        ],
        correct: 0,
        explanation: 'O cano tampa o ponto de saída do prato; manter o cano ligeiramente acima da borda permite vê-lo surgir limpo.'
      }
    ]
  },
  {
    id: 8,
    level: 'intermediario',
    levelLabel: 'Intermediário',
    title: 'Swing, Avanço (Lead) e Acionamento do Gatilho',
    duration: '25 min',
    xp: 180,
    badge: 'Quebra Limpa',
    summary: 'Domine a mecânica do movimento contínuo (follow-through), os métodos de avanço e como acionar o gatilho sem parar o cano.',
    theory: `
      <div class="content-block">
        <h4>Nunca Pare o Cano (Follow-Through)</h4>
        <p>O erro nº 1 do iniciante é alinhar o prato, parar o cano e puxar o gatilho. Como o prato voa a mais de 60 km/h, enquanto o chumbo percorre o cano e o ar, o prato já saiu daquela posição. O disparo deve acontecer <strong>em movimento</strong>, mantendo a velocidade do swing após o tiro.</p>
      </div>
      <div class="content-block">
        <h4>Métodos de Swing no Trap</h4>
        <ul>
          <li><strong>Swing Through (Ultrapassagem):</strong> Começa atrás do prato, alcança, ultrapassa ligeiramente na linha de voo e dispara em movimento.</li>
          <li><strong>Pull Away (Afastamento):</strong> Iguala a velocidade do prato, abre a pequena margem necessária à frente/acima e dispara.</li>
        </ul>
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 08 — Treino a Seco (Dry Fire) na Parede</h4>
        <ol>
          <li>Com a arma <strong>rigorosamente vazia</strong> e usando <em>snap caps</em> (cartuchos de manejo), trace uma linha diagonal imaginária na parede.</li>
          <li>Acompanhe a linha com movimento suave de quadril, acione o gatilho sem hesitar e continue o movimento por mais 30 cm após o "clique".</li>
        </ol>
      </div>
    `,
    videos: [
      {
        channel: 'Shotgun Coaching',
        title: 'Follow Through & Swing Mechanics in Trap Shooting',
        desc: 'Por que parar o cano causa erros atrás do prato e como corrigir.',
        url: 'https://www.youtube.com/results?search_query=trap+shooting+follow+through+swing+mechanics'
      }
    ],
    quiz: [
      {
        q: 'Qual é a causa mais comum de errar um prato "por trás" no Trap Americano?',
        options: [
          'Choke muito aberto',
          'Parar o movimento do cano (frear o swing) no instante em que puxa o gatilho',
          'Usar óculos de lente âmbar'
        ],
        correct: 1,
        explanation: 'Parar a arma no momento do disparo faz a nuvem de chumbo passar atrás da trajetória do prato.'
      },
      {
        q: 'O que significa Follow-Through?',
        options: [
          'Abaixar a arma imediatamente após o tiro',
          'Manter o movimento fluido do cano acompanhando a linha do prato mesmo após o disparo',
          'Atirar o mais rápido possível sem mirar'
        ],
        correct: 1,
        explanation: 'Continuar o movimento após o tiro garante que a arma não pare antes da saída do chumbo.'
      }
    ]
  },
  {
    id: 9,
    level: 'avancado',
    levelLabel: 'Avançado',
    title: 'Trap 50, 100 e 200: Rotina Pré-Tiro e Gestão Mental',
    duration: '25 min',
    xp: 200,
    badge: 'Mente Inabalável',
    summary: 'Construa consistência para provas longas de 100 e 200 pratos: rotina pré-tiro, respiração, recuperação após um "zero" e hidratação.',
    theory: `
      <div class="content-block">
        <h4>O Desafio do Trap 100 e Trap 200</h4>
        <p>Em provas longas, a técnica física raramente falha primeiro — quem cansa é o cérebro. Em um Trap 200, manter a mesma qualidade de atenção do prato #1 ao #200 exige uma <strong>rotina pré-tiro repetível</strong>.</p>
      </div>
      <div class="content-block">
        <h4>Os 3 Pilares da Rotina Pré-Tiro</h4>
        <ol>
          <li><strong>Reset entre pratos:</strong> Errou um prato? Analise por 2 segundos (ex.: "parei o cano") e deixe o erro para trás antes de fechar a arma para o próximo.</li>
          <li><strong>Respiração e Fechamento:</strong> Respire fundo antes de fechar a arma; encaixe a bochecha na coronha com a mesma pressão em todos os tiros.</li>
          <li><strong>Hidratação e Energia:</strong> Em provas de 100 e 200 pratos, beba água entre séries e proteja-se do sol para evitar fadiga ocular.</li>
        </ol>
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 09 — Simulação de Série sob Pressão</h4>
        <ol>
          <li>No próximo treino de 25 pratos, defina um cronômetro mental de no máximo 8 segundos entre fechar a arma e chamar o prato.</li>
          <li>Anote em um caderno a causa de cada prato perdido (ex.: "precipitei", "olhei pro cano", "postura fechada") para identificar padrões.</li>
        </ol>
      </div>
    `,
    videos: [
      {
        channel: 'Mental Game / Trap Coaching',
        title: 'Pre-Shot Routine & Mental Focus for 100/200 Trap',
        desc: 'Como atletas de ponta lidam com séries longas e recuperação após um erro.',
        url: 'https://www.youtube.com/results?search_query=trap+shooting+pre+shot+routine+mental+game'
      }
    ],
    quiz: [
      {
        q: 'Qual é a melhor atitude imediatamente após errar um prato no meio de uma prova de Trap 100?',
        options: [
          'Ficar remoendo o erro durante os próximos 5 pratos',
          'Identificar brevemente a causa, resetar a mente e executar a rotina pré-tiro normal no próximo prato',
          'Mudar o choke no meio da série'
        ],
        correct: 1,
        explanation: 'O prato perdido já passou; proteger os próximos alvos depende do reset mental rápido.'
      },
      {
        q: 'Em provas de Trap 200 (8 séries), o que mais costuma derrubar o rendimento nas últimas séries?',
        options: [
          'Desidratação, fadiga ocular e quebra da rotina pré-tiro',
          'A espingarda perde alcance',
          'Os pratos ficam mais pesados'
        ],
        correct: 0,
        explanation: 'A gestão de energia, hidratação e disciplina mental sustenta a regularidade até o prato 200.'
      }
    ]
  },
  {
    id: 10,
    level: 'avancado',
    levelLabel: 'Avançado',
    title: 'Trap Double (Duplo): Sequência, Transição Ocular e Estratégia',
    duration: '30 min',
    xp: 250,
    badge: 'Mestre do Double',
    summary: 'Domine a modalidade mais dinâmica do Trap Americano: dois pratos simultâneos, escolha do primeiro alvo, transição de olhos e ritmo.',
    theory: `
      <div class="content-block">
        <h4>A Regra de Ouro do Trap Double</h4>
        <p>No Trap Double, os dois pratos saem juntos em ângulos pré-regulados (esquerda e direita). O segredo absoluto é: <strong>seus olhos devem saltar para o segundo prato antes da arma</strong> ("Bang, Look, Bang!"). Nunca tente "empurrar" o cano às cegas para o outro lado.</p>
      </div>
      <div class="content-block">
        <h4>Qual Prato Atirar Primeiro em Cada Posto?</h4>
        <ul>
          <li><strong>Postos 1 e 2:</strong> Atire primeiro no prato da <strong>esquerda</strong> (que abre mais rápido para fora do campo) e depois gire suavemente para a direita no segundo prato (que está mais próximo da linha central).</li>
          <li><strong>Posto 3 (Centro):</strong> Escolha consistente (geralmente esquerda primeiro, depois direita, ou vice-versa conforme sua preferência natural de giro).</li>
          <li><strong>Postos 4 e 5:</strong> Atire primeiro no prato da <strong>direita</strong> (mais agudo/rápido para fora) e depois recolha para o da <strong>esquerda</strong>.</li>
        </ul>
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 10 — Transição Ocular "Bang-Look-Bang"</h4>
        <ol>
          <li>Posicione os pés levemente voltados para a direção do <strong>segundo prato</strong> (assim você quebra o primeiro com leve torção e o corpo desenrola naturalmente rumo ao segundo!).</li>
          <li>Chame o par com calma, quebre o 1º prato de forma decisiva (sem apressar) e mova os olhos imediatamente para o 2º prato antes de puxar a arma.</li>
        </ol>
      </div>
    `,
    videos: [
      {
        channel: 'ATA / Trap Doubles Coaching',
        title: 'How to Shoot Trap Doubles - Stance, Hold Points & Eye Transition',
        desc: 'Estratégia completa dos 5 postos no Trap Double e transição visual.',
        url: 'https://www.youtube.com/results?search_query=how+to+shoot+trap+doubles+stance+hold+point'
      }
    ],
    quiz: [
      {
        q: 'No Trap Double, qual deve ser a sequência de movimento entre o primeiro e o segundo prato?',
        options: [
          'Mover o cano primeiro e depois procurar o segundo prato',
          'Quebrar o 1º prato, saltar os olhos imediatamente para o 2º prato e deixar o cano seguir os olhos',
          'Atirar os dois tiros no mesmo lugar'
        ],
        correct: 1,
        explanation: 'A regra "Bang, Look, Bang" garante que o cérebro trave no segundo prato antes de guiar a arma.'
      },
      {
        q: 'No Posto 1 do Trap Double, qual prato costuma ser abatido primeiro?',
        options: [
          'O prato da esquerda (ângulo mais aberto para fora)',
          'O prato da direita',
          'O que cair no chão primeiro'
        ],
        correct: 0,
        explanation: 'Nos postos da esquerda (1 e 2), atira-se no prato da esquerda primeiro e depois acompanha-se o da direita.'
      },
      {
        q: 'Para onde é recomendável alinhar a postura dos pés no Trap Double?',
        options: [
          'De costas para a trap house',
          'Ligeiramente aberta em direção ao segundo prato, para o corpo desenrolar naturalmente na transição',
          'Exatamente para o lado oposto ao segundo prato'
        ],
        correct: 1,
        explanation: 'Alinhar a base para o segundo prato faz o corpo liberar tensão na transição do 1º para o 2º disparo.'
      }
    ]
  }
];
