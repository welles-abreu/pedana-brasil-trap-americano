window.TRAP_MODULES = [
  {
    id: 1,
    level: 'basico',
    levelLabel: 'Básico',
    title: 'Introdução ao Trap Americano, Geometria Real e Segurança',
    duration: '18 min',
    xp: 120,
    badge: 'Guardião da Pedana',
    summary: 'História, medidas oficiais da pedana (16 jardas, 108 mm, 68–72 km/h), as 4 regras de ouro de segurança e etiqueta obrigatória.',
    theory: `
      <figure class="module-figure">
        <img src="images/mod-01-seguranca.jpg" alt="Ilustração de segurança com espingarda aberta fora da pedana e geometria da trap house" />
        <figcaption><strong>Figura 1:</strong> Trap house à frente, arco das 16 jardas e deslocamento seguro com a espingarda sempre aberta (quebrada) fora do posto.</figcaption>
      </figure>
      <div class="content-block">
        <h4>O que é o Trap Americano e seus Números Reais</h4>
        <p>Regido internacionalmente pela <strong>ATA</strong> (<em>Amateur Trapshooting Association</em>) e no Brasil pela <strong>CBTE</strong> e <strong>LNTP</strong>, o Trap Americano coloca 5 atiradores em arco a <strong>16 jardas (~14,63 m)</strong> atrás da casamata (<em>trap house</em>). O prato oficial mede <strong>108 mm de diâmetro</strong>, pesa cerca de <strong>105 g</strong> e sai da máquina a aproximadamente <strong>68 a 72 km/h (42–45 mph)</strong>, atingindo cerca de 2,5 a 3,6 metros de altura a 10 jardas da casamata e caindo entre 44 e 48 metros se não for atingido.</p>
      </div>
      <div class="content-block">
        <h4>As 4 Regras Inegociáveis de Segurança</h4>
        <ul>
          <li><strong>Arma sempre aberta fora da pedana:</strong> Espingardas sobrepostas quebradas e semiautomáticas com ferrolho aberto e bandeira de segurança (<em>chamber flag</em>).</li>
          <li><strong>Municiamento apenas no posto:</strong> Só insira cartuchos quando estiver posicionado na sua pedana, com o cano apontado para a zona segura à frente, na sua vez de atirar.</li>
          <li><strong>Controle de cano absoluto:</strong> Nunca aponte para trás, para os lados ou apoie a boca do cano sobre o pé.</li>
          <li><strong>EPI obrigatório:</strong> Óculos de proteção e protetor auricular dentro de toda a área de tiro.</li>
        </ul>
      </div>
      <div class="callout callout-safe">
        <strong>Segredo de Pedana (O que poucos contam):</strong> Ao sair do Posto 5 para o Posto 1, nunca caminhe pela frente dos colegas e evite conversar enquanto o próximo atirador já estiver com a arma fechada. Se precisar abrir a arma por falha de extração ou nega (<em>misfire</em>), mantenha o cano apontado para a frente por pelo menos 10 segundos antes de abrir.
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 01 — Rotina de Deslocamento e Chamada</h4>
        <ol>
          <li>Confira visual e fisicamente a câmara vazia antes de entrar na pedana.</li>
          <li>Pratique a rotação dos 5 postos (1 → 2 → 3 → 4 → 5 → 1 por trás da linha), sempre com a arma aberta.</li>
          <li>Treine uma chamada de voz limpa e constante no <em>phono-pull</em> ("Pull!" ou "Já!"): chamadas longas ou agudas demais atrasam ou disparam o microfone antes da hora.</li>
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
        q: 'Qual é a distância padrão da linha de tiro dos iniciantes até a trap house no Trap Americano?',
        options: ['10 metros', '16 jardas (~14,63 metros)', '27 jardas'],
        correct: 1,
        explanation: 'A linha padrão de entrada (Singles e Doubles) fica a 16 jardas (~14,63 m) da trap house.'
      },
      {
        q: 'Qual deve ser a condição da espingarda sobreposta ao caminhar do Posto 5 para o Posto 1?',
        options: ['Fechada com trava ativada', 'Aberta (quebrada) e totalmente descarregada', 'Com 1 cartucho na câmara inferior'],
        correct: 1,
        explanation: 'A arma deve estar sempre aberta e descarregada fora do momento exato do disparo no posto.'
      },
      {
        q: 'O que fazer imediatamente se ocorrer uma nega (misfire — o gatilho acionou mas o tiro não saiu)?',
        options: [
          'Abrir a arma imediatamente e olhar dentro do cano',
          'Manter a arma apontada para a zona segura à frente por pelo menos 10 segundos antes de abrir',
          'Virar a arma para trás para mostrar ao árbitro'
        ],
        correct: 1,
        explanation: 'Aguardar ~10 segundos com o cano para a frente protege contra ignição retardada (hangfire).'
      },
      {
        q: 'Por onde o atirador deve caminhar ao trocar do Posto 5 para o Posto 1?',
        options: ['Pela frente dos demais atiradores', 'Por trás da linha dos demais atiradores', 'Pelo lado da trap house'],
        correct: 1,
        explanation: 'Sempre por trás da linha de tiro, mantendo o controle de cano.'
      }
    ]
  },
  {
    id: 2,
    level: 'basico',
    levelLabel: 'Básico',
    title: 'Modalidades: Simples (50, 100, 200), Handicap e Trap Double',
    duration: '18 min',
    xp: 120,
    badge: 'Estrategista das Séries',
    summary: 'Diferenças entre Trap 50, 100, 200, sistema de Handicap (17–27 jardas), Trap Double, classes técnicas e critérios de desempate.',
    theory: `
      <figure class="module-figure">
        <img src="images/mod-02-modalidades.jpg" alt="Comparação visual entre linhas de 16 jardas, Handicap e lançamento duplo no Trap Double" />
        <figcaption><strong>Figura 2:</strong> Linhas de tiro (16 jardas padrão e recuos de Handicap 17–27 jardas) e trajetória divergente do Trap Double.</figcaption>
      </figure>
      <div class="content-block">
        <h4>Estrutura das Modalidades</h4>
        <ul>
          <li><strong>Trap 50 (Singles):</strong> 2 séries de 25 pratos (50 alvos). Em muitos torneios, seus primeiros 50 pratos do Trap 100 podem contar simultaneamente para o Trap 50.</li>
          <li><strong>Trap 100 (Singles):</strong> 4 séries de 25 pratos (100 alvos). Padrão oficial nacional da CBTE e LNTP.</li>
          <li><strong>Trap 200 (Singles):</strong> 8 séries de 25 pratos (200 alvos). Prova de resistência e regularidade.</li>
          <li><strong>Trap Double (Duplo):</strong> 100 pratos em 2 séries de 50 pratos (50 pares). Dois pratos lançados simultaneamente a cada chamada, exigindo dois disparos rápidos.</li>
          <li><strong>Handicap (17 a 27 jardas):</strong> Em provas de Handicap (padrão ATA), quanto maior o desempenho histórico do atirador, mais para trás ele recua (de 17 até 27 jardas), nivelando a disputa.</li>
        </ul>
      </div>
      <div class="callout">
        <strong>Segredo de Pedana (Classes e Desempate):</strong> Você não compete contra campeões nacionais logo na estreia — as ligas dividem os atletas por índice percentual (Classes A, B, C, D, E) e categoria etária (Júnior, Sênior, Dama, Máster, Veterano). Em etapas on-line, o desempate segue contagem regressiva da última série para a primeira!
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 02 — Leitura de Súmula e Planejamento de Cartuchos</h4>
        <ol>
          <li>Separe sempre 10% a mais de cartuchos em provas oficiais para eventuais pratos quebrados na saída (<em>no bird</em>) ou <em>shoot-offs</em> de desempate.</li>
          <li>Acompanhe uma súmula real de 25 pratos marcando "X" (quebrado) e "O" (perdido) para entender a rotação dos 5 postos.</li>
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
        q: 'Quantas séries de 25 pratos compõem o Trap 200 Singles?',
        options: ['4 séries', '6 séries', '8 séries'],
        correct: 2,
        explanation: '8 séries × 25 pratos = 200 pratos.'
      },
      {
        q: 'Como funciona o lançamento no Trap Double?',
        options: [
          'Dois pratos lançados simultaneamente (50 pares = 100 pratos)',
          'Dois tiros permitidos no mesmo prato',
          'Um prato seguido do outro após 5 segundos'
        ],
        correct: 0,
        explanation: 'São 50 pares simultâneos divididos em 2 séries de 50 pratos.'
      },
      {
        q: 'O que acontece quando um prato sai quebrado da máquina (no bird)?',
        options: [
          'É contado como erro automaticamente',
          'O árbitro declara "No Bird" e o lançamento é repetido sem prejuízo ao atirador',
          'O atirador perde a vez no posto'
        ],
        correct: 1,
        explanation: 'Pratos quebrados na saída da máquina são anulados ("No Bird") e repetidos.'
      },
      {
        q: 'Qual critério padrão é usado para desempate em etapas simultâneas da LNTP/CBTE?',
        options: [
          'Menor tempo de série',
          'Contagem regressiva a partir da última série (última, penúltima, etc.)',
          'Peso da espingarda'
        ],
        correct: 1,
        explanation: 'Compara-se o escore da última série; persistindo o empate, da penúltima e assim por diante.'
      }
    ]
  },
  {
    id: 3,
    level: 'basico',
    levelLabel: 'Básico',
    title: 'A Arma, Balística de Peneira (POI 60/40 vs 70/30) e Gun Fit',
    duration: '22 min',
    xp: 140,
    badge: 'Artilheiro Técnico',
    summary: 'Espingarda sobreposta, semiauto e mono-cano; teste real na placa de padronagem (Patterning Board) e ajuste de coronha (Gun Fit).',
    theory: `
      <figure class="module-figure">
        <img src="images/mod-03-poi.jpg" alt="Placa de padronagem de 30 polegadas mostrando Ponto de Impacto 70/30 acima do ponto visado" />
        <figcaption><strong>Figura 3:</strong> Placa de padronagem (30" a 35–40 jardas) com POI 70/30 — 70% da nuvem acima do ponto visado para interceptar o prato ascendente.</figcaption>
      </figure>
      <div class="content-block">
        <h4>Tipos de Espingarda e Canos</h4>
        <ul>
          <li><strong>Sobreposta (Over/Under - O/U):</strong> Padrão ouro de versatilidade. Permite combinar dois chokes (essencial no Trap Double) e abertura rápida/segura.</li>
          <li><strong>Semiautomática:</strong> Menor recuo percebido; exige <em>shell catcher</em> no Singles para não ejetar estojos no colega à direita.</li>
          <li><strong>Comprimento de Cano:</strong> 30" a 32" (76–81 cm) dão swing estável e linha de visada longa.</li>
        </ul>
      </div>
      <div class="content-block">
        <h4>O Segredo do Ponto de Impacto (POI) na Placa de Padronagem</h4>
        <p>Diferente de armas de caça/Skeet (50/50), espingardas de Trap Americano são reguladas para atirar <strong>alto</strong>: <strong>60/40 ou 70/30</strong> (60% a 70% da nuvem de chumbo acima do ponto visado e 30% a 40% abaixo). Por quê? Porque o prato está sempre <strong>subindo</strong>! Com POI 60/40 ou 70/30, você vê o prato inteiro flutuando logo acima da massa de mira sem escondê-lo atrás do cano.</p>
      </div>
      <div class="callout">
        <strong>Segredo de Pedana (Como testar seu POI):</strong> Em uma chapa ou papelão de 1,20×1,20 m a <strong>35–40 jardas (~32–36 m)</strong> com um ponto central marcado, faça 3 disparos rápidos sem ficar "mirando como fuzil" (apenas encaixe natural). Conte quantos furos ficaram acima e abaixo da linha do centro dentro de um círculo de 30" (76 cm). Ajuste a altura do <em>comb</em> da coronha até atingir ~60/40 ou 70/30!
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 03 — Teste de Encaixe (Gun Fit) e Alinhamento</h4>
        <ol>
          <li>Com a arma descarregada, feche os olhos e encaixe no ombro e na bochecha naturalmente.</li>
          <li>Ao abrir os olhos, se a mira frontal e a intermediária formarem um "8" vertical (fita levemente visível), sua altura está próxima de 60/40–70/30.</li>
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
        q: 'O que significa dizer que uma espingarda de Trap tem Ponto de Impacto (POI) 70/30?',
        options: [
          '70% dos chumbos atingem acima do ponto visado e 30% abaixo',
          '70% dos chumbos caem no chão',
          'A arma pesa 70% na coronha e 30% no cano'
        ],
        correct: 0,
        explanation: 'POI 70/30 coloca a maior parte da nuvem acima da mira, ideal para alvos ascendentes sem cobrir o prato.'
      },
      {
        q: 'A que distância padrão se realiza o teste de padronagem (Patterning Board) em círculo de 30"?',
        options: ['5 metros', '35 a 40 jardas (~32 a 36 metros)', '100 metros'],
        correct: 1,
        explanation: '35 a 40 jardas reproduz a distância real de quebra do prato no Trap Americano.'
      },
      {
        q: 'Qual acessório é recomendado em semiautomáticas no Trap Singles?',
        options: ['Shell catcher (coletor de estojos)', 'Luneta 4x', 'Bipé'],
        correct: 0,
        explanation: 'Evita que o estojo ejetado atinja o atirador do posto à direita.'
      },
      {
        q: 'Por que canos de 30" ou 32" são preferidos no Trap Americano?',
        options: [
          'Porque dão mais velocidade ao chumbo',
          'Porque proporcionam swing mais suave e linha de visada mais longa e estável',
          'Porque são obrigatórios por lei'
        ],
        correct: 1,
        explanation: 'O comprimento maior desloca o centro de massa suavemente, evitando movimentos bruscos de ponta de cano.'
      }
    ]
  },
  {
    id: 4,
    level: 'basico',
    levelLabel: 'Básico',
    title: 'Equipamentos, Lentes, Chokes em Milésimos e Cartuchos 24g',
    duration: '18 min',
    xp: 140,
    badge: 'Especialista em Gear',
    summary: 'Escolha científica de lentes para cada luminosidade, constrição real dos chokes e quando usar chumbo nº 8 vs nº 7½.',
    theory: `
      <figure class="module-figure">
        <img src="images/mod-04-chokes.jpg" alt="Comparação de dispersão de chokes (Modified, IM, Full) e lentes filtrantes de tiro" />
        <figcaption><strong>Figura 4:</strong> Dispersão comparativa dos chokes (Modified, Improved Modified e Full) e seleção de lentes (âmbar, roxa/vermelha e amarela).</figcaption>
      </figure>
      <div class="content-block">
        <h4>Óculos de Tiro: A Cor Certa para Cada Céu</h4>
        <ul>
          <li><strong>Âmbar / Laranja:</strong> Aumentam o contraste do prato alaranjado contra fundo de árvores verdes ou céu parcialmente nublado.</li>
          <li><strong>Roxa / Vermelha (Purple/Vermilion):</strong> Filtram o verde e o azul intenso do céu limpo, fazendo o prato laranja "saltar" aos olhos.</li>
          <li><strong>Amarela / Transparente:</strong> Dias muito nublados ou fim de tarde com pouca luz.</li>
        </ul>
      </div>
      <div class="content-block">
        <h4>Constrição dos Chokes (Calibre 12 — Diâmetro nominal .729")</h4>
        <ul>
          <li><strong>Modified (M / ***):</strong> Constrição ~0.020" — Ótimo para iniciantes a 16 jardas e obrigatório no 1º tiro do Trap Double.</li>
          <li><strong>Improved Modified (IM / **):</strong> Constrição ~0.025" — Equilíbrio versátil para Singles.</li>
          <li><strong>Full (F / *):</strong> Constrição ~0.035" — Padrão clássico do Trap Singles e do 2º tiro no Trap Double; mantém a nuvem densa aos 32–38 m.</li>
        </ul>
      </div>
      <div class="callout">
        <strong>Segredo de Pedana (Contagem de Esferas — 24g):</strong> Um cartucho de 24g com <strong>chumbo nº 8</strong> contém cerca de <strong>340–350 esferas</strong>; já o <strong>chumbo nº 7½</strong> contém cerca de <strong>290–300 esferas</strong> mais pesadas. Use o <strong>nº 8</strong> para máxima densidade no Singles sem vento e o <strong>nº 7½</strong> para o 2º tiro do Double ou dias de vento forte!
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 04 — Checklist Técnico de Campo</h4>
        <ol>
          <li>Nunca deixe os chokes secarem sem graxa antiengripante (<em>choke grease</em>) nas roscas — a pólvora trava o tubo no cano.</li>
          <li>Verifique o aperto do choke com a chave antes de cada prova (arma descarregada!).</li>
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
        q: 'Qual cor de lente é mais indicada para cortar o brilho de um céu azul intenso e destacar o prato laranja?',
        options: ['Lente transparente', 'Lente roxa/vermelha (Purple/Vermilion)', 'Lente amarela'],
        correct: 1,
        explanation: 'Lentes roxas/vermelhas filtram a luz azul/verde e fazem o laranja do prato se destacar.'
      },
      {
        q: 'Por que o chumbo nº 8 é tão popular no Trap Singles de 24g?',
        options: [
          'Porque tem maior densidade de esferas (~340+) preenchendo melhor a nuvem',
          'Porque fura aço',
          'Porque tem menos esferas que o nº 7½'
        ],
        correct: 0,
        explanation: 'Mais esferas em 24g reduzem buracos na nuvem de chumbo.'
      },
      {
        q: 'Qual choke tem constrição aproximada de .035" e é o clássico do Trap Singles?',
        options: ['Cylinder', 'Full (*)', 'Skeet'],
        correct: 1,
        explanation: 'O choke Full (~.035") mantém o padrão fechado para quebras limpas entre 30 e 38 metros.'
      },
      {
        q: 'Qual cuidado mecânico evita que o choke intercambiável trave dentro do cano?',
        options: [
          'Usar graxa específica na rosca e checar o aperto periodicamente',
          'Nunca limpar a rosca',
          'Atirar sem choke'
        ],
        correct: 0,
        explanation: 'Graxa de choke e limpeza de roscas evitam travamento por resíduos e calor.'
      }
    ]
  },
  {
    id: 5,
    level: 'intermediario',
    levelLabel: 'Intermediário',
    title: 'Dominância Ocular, Visão Binocular e "Visão Dura vs Macia"',
    duration: '20 min',
    xp: 160,
    badge: 'Olho de Águia',
    summary: 'Domine a hierarquia visual: teste de dominância, como lidar com dominância cruzada e a diferença entre visão dura no prato e periférica no cano.',
    theory: `
      <figure class="module-figure">
        <img src="images/mod-05-dominancia.jpg" alt="Ilustração do teste de dominância ocular e linha visual direta até o prato" />
        <figcaption><strong>Figura 5:</strong> Teste do triângulo e alinhamento do olho dominante com visão dura no prato e visão macia no cano.</figcaption>
      </figure>
      <div class="content-block">
        <h4>Visão Dura no Alvo, Visão Macia na Arma</h4>
        <p>O olho humano só consegue focar nitidamente um plano de profundidade por vez. Se você focar na massa de mira (a 80 cm), o prato (a 25 m) fica borrado e seu cérebro desacelera o swing. Mantenha <strong>100% do foco nítido no prato</strong> (visão dura) enquanto o cano permanece na visão periférica (visão macia).</p>
      </div>
      <div class="callout">
        <strong>Segredo de Pedana (Dominância Cruzada &amp; Magic Dot):</strong> Se você é destro mas tem olho dominante esquerdo, existem duas soluções limpas: (1) usar uma fita translúcida fosca (<em>Magic Dot</em>) exatamente sobre a pupila do olho esquerdo na lente dos óculos — ela bloqueia a imagem do cano para o olho esquerdo sem tirar sua visão periférica binocular; ou (2) aprender a atirar pelo lado do olho dominante desde o início.
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 05 — Teste do Triângulo e Foco em Movimento</h4>
        <ol>
          <li>Faça o teste do triângulo com as mãos a distância de braço estendido para confirmar seu olho diretor.</li>
          <li>Na pedana, enquanto outros atiram, acompanhe os pratos apenas com os olhos tentando ler a borda giratória do prato — treine o cérebro a travar no alvo.</li>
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
        q: 'O que acontece quando o atirador muda o foco visual do prato para a massa de mira antes de atirar?',
        options: [
          'O cérebro freia o movimento do cano (parando o swing) e o tiro passa atrás',
          'A precisão aumenta',
          'O recuo diminui'
        ],
        correct: 0,
        explanation: 'Olhar para o cano interrompe a leitura de velocidade do prato e faz o cano parar.'
      },
      {
        q: 'Para que serve o "Magic Dot" (fita fosca) na lente do olho não dominante?',
        options: [
          'Para escurecer o sol',
          'Para impedir que o olho não dominante assuma o alinhamento do cano sem perder a visão periférica',
          'Para aumentar o zoom'
        ],
        correct: 1,
        explanation: 'Elimina o conflito de dupla imagem mantendo os dois olhos abertos.'
      },
      {
        q: 'Qual o benefício da visão binocular (dois olhos abertos) no Trap Americano?',
        options: [
          'Melhor julgamento de profundidade, velocidade e distância do prato',
          'Permite usar chokes mais abertos',
          'Dispensa protetor auricular'
        ],
        correct: 0,
        explanation: 'Dois olhos fornecem visão estereoscópica essencial para interceptar alvos em 3D.'
      }
    ]
  },
  {
    id: 6,
    level: 'intermediario',
    levelLabel: 'Intermediário',
    title: 'Postura (Stance), Encaixe (Gun Mount) e Alinhamento nos 5 Postos',
    duration: '20 min',
    xp: 160,
    badge: 'Base Sólida',
    summary: 'Construa a base corporal perfeita, evite tensão nos ombros e posicione os pés corretamente nos Postos 1 a 5.',
    theory: `
      <figure class="module-figure">
        <img src="images/postura-visada.jpg" alt="Postura atlética correta e encaixe da coronha no bolso do ombro e bochecha" />
        <figcaption><strong>Figura 6:</strong> Base equilibrada (60% do peso à frente), soleira no bolso do ombro e bochecha travada no comb da coronha.</figcaption>
      </figure>
      <div class="content-block">
        <h4>Postura Neutra e Triângulo Rígido</h4>
        <p>Pés na largura dos ombros, joelhos destravados, <strong>60% do peso na perna da frente</strong>. A soleira entra firme no "bolso" do ombro (nunca no bíceps!) e a bochecha trava no <em>comb</em>. Ombro, bochecha e arma formam um bloco único que gira a partir do quadril e pernas.</p>
      </div>
      <div class="callout">
        <strong>Segredo de Pedana (A Regra da Ponta dos Pés):</strong> Alinhe seus pés em direção à zona onde você pretende <strong>quebrar</strong> o prato — não onde ele sai! No Posto 1 (destro), gire os pés ligeiramente para o centro-direita da casamata; no Posto 5, alinhe para a direita do centro para não travar o quadril em pratos que abrem forte à direita.
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 06 — Teste da Parede de Giro</h4>
        <ol>
          <li>Com a arma descarregada, gire da esquerda para a direita apenas com quadril e joelhos.</li>
          <li>Se sentir os ombros travando ou a coronha escorregando na bochecha, reajuste o ângulo do pé de trás.</li>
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
        q: 'Onde a soleira da coronha deve apoiar no corpo do atirador?',
        options: ['No músculo do bíceps', 'No bolso do ombro (acima da axila, junto à clavícula)', 'No centro do peito'],
        correct: 1,
        explanation: 'O bolso do ombro absorve o recuo de forma estável e mantém o rosto alinhado.'
      },
      {
        q: 'De onde parte o movimento horizontal da espingarda ao rastrear o prato?',
        options: ['Dos punhos', 'Da rotação conjunta de tornozelos, joelhos e quadril', 'Do pescoço'],
        correct: 1,
        explanation: 'Girar pelo quadril mantém a cabeça colada na coronha e o cano alinhado.'
      },
      {
        q: 'Qual o percentual aproximado de peso na perna dianteira?',
        options: ['60% na frente / 40% atrás', '100% atrás', '100% na ponta de um pé'],
        correct: 0,
        explanation: '60/40 garante equilíbrio contra o recuo e mobilidade lateral.'
      }
    ]
  },
  {
    id: 7,
    level: 'intermediario',
    levelLabel: 'Intermediário',
    title: 'Hold Point (Ponto de Espera) e Look Point (Ponto de Visada)',
    duration: '20 min',
    xp: 180,
    badge: 'Mestre da Espera',
    summary: 'Calibre com precisão onde estacionar o cano e para onde olhar em cada posto para eliminar o "susto" na saída do prato.',
    theory: `
      <figure class="module-figure">
        <img src="images/mod-07-holdpoint.jpg" alt="Perspectiva do atirador mostrando Hold Point acima da trap house e Look Point abaixo do cano" />
        <figcaption><strong>Figura 7:</strong> Perspectiva na pedana: cano estacionado acima da borda da trap house (Hold Point) e olhos focados logo abaixo (Look Point).</figcaption>
      </figure>
      <div class="content-block">
        <h4>Hold Point vs Look Point</h4>
        <ul>
          <li><strong>Hold Point (Cano):</strong> ~20 a 30 cm acima da borda superior da <em>trap house</em>. Nos Postos 1 e 2 desloca-se para o canto esquerdo; no Posto 3 fica no centro; nos Postos 4 e 5 desloca-se para o canto direito.</li>
          <li><strong>Look Point (Olhos):</strong> Foque os olhos um pouco abaixo da ponta do cano (próximo à borda da casamata) ou ~3 metros à frente da saída, com visão macia no cano.</li>
        </ul>
      </div>
      <div class="callout">
        <strong>Segredo de Pedana (A Zona de Borrão):</strong> Nos primeiros 2 metros após sair da casamata, o prato viaja rápido demais para o olho humano focar ("borrão laranja"). Se seu Hold Point for baixo demais, você reage ao borrão com um tranco brusco. Suba o Hold Point o suficiente para interceptar o prato quando ele já estiver nítido!
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 07 — Use o Simulador Interativo do Portal</h4>
        <ol>
          <li>Teste os 5 postos no <strong>Simulador Interativo de Hold Point</strong> na página inicial deste portal (tanto em Simples quanto em Double).</li>
          <li>Reproduza exatamente o mesmo posicionamento na próxima visita ao clube.</li>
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
        q: 'Por que não devemos colar a ponta do cano muito baixa, cobrindo a trap house?',
        options: [
          'Porque o cano esconde a saída do prato e força uma reação tardia e brusca',
          'Porque quebra a máquina',
          'Porque é proibido pela CBTE'
        ],
        correct: 0,
        explanation: 'Manter o cano acima da borda permite ver o prato surgir limpo.'
      },
      {
        q: 'No Posto 5 (extrema direita), para qual lado da trap house se desloca o Hold Point?',
        options: ['Para o canto direito da casamata', 'Para o canto esquerdo', 'Para o chão'],
        correct: 0,
        explanation: 'Deslocar o Hold Point para a direita no Posto 5 reduz o curso do cano nos ângulos abertos.'
      },
      {
        q: 'Onde fica o Look Point em relação ao Hold Point?',
        options: [
          'Ligeiramente abaixo da ponta do cano, próximo à zona de saída do prato',
          'Atrás do atirador',
          'Colado na massa de mira'
        ],
        correct: 0,
        explanation: 'Olhar abaixo do cano permite captar o prato assim que ele surge.'
      }
    ]
  },
  {
    id: 8,
    level: 'intermediario',
    levelLabel: 'Intermediário',
    title: 'Swing, Timing, Vento e Acionamento do Gatilho',
    duration: '25 min',
    xp: 180,
    badge: 'Quebra Limpa',
    summary: 'Elimine a parada de cano (follow-through), entenda o timing ideal de quebra (0,6s–0,8s) e compense vento contra ou a favor.',
    theory: `
      <figure class="module-figure">
        <img src="images/mod-08-swing.jpg" alt="Diagrama aerodinâmico do efeito do vento contra e vento a favor na trajetória do prato" />
        <figcaption><strong>Figura 8:</strong> Efeito do vento na trajetória do prato: vento contra gera sustentação (voo mais alto); vento a favor achata e acelera o voo.</figcaption>
      </figure>
      <div class="content-block">
        <h4>Timing e Follow-Through</h4>
        <p>O prato leva cerca de 0,6 a 0,8 segundos para alcançar o ponto ideal de quebra (entre 28 e 35 metros do atirador). O disparo ocorre <strong>em movimento contínuo</strong>: após puxar o gatilho, continue o swing na mesma linha por mais meio metro (<em>follow-through</em>).</p>
      </div>
      <div class="callout">
        <strong>Segredo de Pedana (Efeito do Vento no Prato):</strong>
        <ul>
          <li><strong>Vento contra (soprando da frente para você):</strong> O prato sobe mais alto e mais rápido (<em>air lift</em>) e desacelera antes — atire um pouco mais alto/acima da borda superior.</li>
          <li><strong>Vento a favor (das suas costas para a frente):</strong> O vento empurra o prato para baixo (trajetória rasa e rápida) — baixe ligeiramente o Hold Point e seja mais rápido no gatilho!</li>
        </ul>
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 08 — Dry Fire em Linha Diagonal</h4>
        <ol>
          <li>Com a arma vazia e <em>snap caps</em>, acompanhe uma moldura diagonal na parede com movimento contínuo de quadril.</li>
          <li>Acione o gatilho sem hesitar no meio do trajeto e mantenha o cano deslizando após o clique.</li>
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
        q: 'Qual é o efeito do vento soprando de frente (contra o atirador) sobre o voo do prato?',
        options: [
          'Faz o prato mergulhar para o chão',
          'Gera sustentação (lift), fazendo o prato subir mais alto e mais rápido',
          'Não altera o voo'
        ],
        correct: 1,
        explanation: 'O vento contra empurra por baixo da concavidade do prato, elevando sua trajetória.'
      },
      {
        q: 'Qual é o efeito do vento soprando pelas costas do atirador (a favor)?',
        options: [
          'Emburra o prato para baixo, deixando a trajetória mais rasa e veloz',
          'Faz o prato parar no ar',
          'Faz o prato voltar'
        ],
        correct: 0,
        explanation: 'Vento nas costas achata a trajetória, exigindo Hold Point ligeiramente menor e reação ágil.'
      },
      {
        q: 'O que define um bom Follow-Through?',
        options: [
          'Frear a arma no instante do tiro',
          'Continuar movendo a arma na linha do prato após o disparo',
          'Soltar a bochecha antes do tiro'
        ],
        correct: 1,
        explanation: 'Manter o movimento garante que o chumbo intercepte o prato à frente.'
      }
    ]
  },
  {
    id: 9,
    level: 'avancado',
    levelLabel: 'Avançado',
    title: 'Trap 100 e 200: Rotina Pré-Tiro, Fadiga e Psicologia de Prova',
    duration: '25 min',
    xp: 220,
    badge: 'Mente Inabalável',
    summary: 'Como sustentar 95%+ de aproveitamento em provas longas de 100 e 200 pratos: rotina de 8 segundos, hidratação e reset pós-erro.',
    theory: `
      <figure class="module-figure">
        <img src="images/mod-09-rotina.jpg" alt="Ciclo da rotina pré-tiro em 4 etapas: respiração, fechamento/encaixe, foco e reset mental" />
        <figcaption><strong>Figura 9:</strong> Ciclo repetível da rotina pré-tiro (respiração → encaixe → Hold/Look Point → quebra limpa e reset pós-tiro).</figcaption>
      </figure>
      <div class="content-block">
        <h4>Consistência do Prato #1 ao #200</h4>
        <p>Em provas de 100 e 200 pratos, um erro técnico isolado raramente derruba o atirador — o que derruba é a <strong>sequência de 2 ou 3 erros seguidos</strong> por frustração ou perda de rotina.</p>
      </div>
      <div class="callout">
        <strong>Segredo de Pedana (O Ciclo de 8 Segundos &amp; Miragem de Cano):</strong> Crie um ritual idêntico antes de cada tiro: (1) respire fundo enquanto o colega anterior atira; (2) feche a arma suavemente sem bater a báscula; (3) encaixe ombro e bochecha; (4) posicione Hold Point e Look Point; (5) chame em até 2 segundos. Em dias quentes de Trap 200, o calor dos canos gera "miragem" — descanse a arma aberta na sombra entre séries!
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 09 — Diário de Diagnóstico Pós-Série</h4>
        <ol>
          <li>Após cada série de 25 pratos, anote os pratos perdidos pelo motivo técnico (e não apenas pelo placar).</li>
          <li>Use a Tabela de Diagnóstico do portal para corrigir o padrão dominante antes da próxima série.</li>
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
        q: 'Por que não devemos esperar muito tempo (mais de 5 segundos) com a arma encaixada antes de chamar o prato?',
        options: [
          'Porque os olhos ressecam, perdem o foco nítido e os braços ficam tensos',
          'Porque o cartucho esfria',
          'Porque a máquina desliga'
        ],
        correct: 0,
        explanation: 'A rigidez muscular e a fadiga ocular crescem rapidamente após 3 segundos de espera.'
      },
      {
        q: 'Como lidar imediatamente com um "zero" (prato perdido) no meio de uma série de 25?',
        options: [
          'Fazer um reset mental curto e executar exatamente a mesma rotina pré-tiro no próximo prato',
          'Mudar a postura drasticamente',
          'Apressar o próximo tiro por raiva'
        ],
        correct: 0,
        explanation: 'Manter a rotina protege os próximos alvos e impede erros em cascata.'
      },
      {
        q: 'Em provas de Trap 200 sob sol forte, o que ajuda a preservar a visão e o equipamento?',
        options: [
          'Hidratação constante entre séries e descanso da arma aberta na sombra',
          'Tomar café expresso antes de cada prato',
          'Manter os canos fechados no sol'
        ],
        correct: 0,
        explanation: 'Hidratação evita fadiga visual e manter a arma na sombra reduz a miragem térmica sobre a fita.'
      }
    ]
  },
  {
    id: 10,
    level: 'avancado',
    levelLabel: 'Avançado',
    title: 'Trap Double (Duplo): Sequência, Transição Ocular e Estratégia',
    duration: '30 min',
    xp: 260,
    badge: 'Mestre do Double',
    summary: 'Domine os 50 pares simultâneos: escolha do primeiro alvo por posto, regra "Bang-Look-Bang" e seleção de chokes M/F.',
    theory: `
      <figure class="module-figure">
        <img src="images/mod-10-double.jpg" alt="Diagrama de transição ocular Bang-Look-Bang entre dois pratos divergentes no Trap Double" />
        <figcaption><strong>Figura 10:</strong> Transição no Trap Double: quebre o 1º prato e salte os olhos imediatamente para o 2º prato antes de mover o cano.</figcaption>
      </figure>
      <div class="content-block">
        <h4>A Regra "Bang, Look, Bang!"</h4>
        <p>No Trap Double, os dois pratos saem ao mesmo tempo em ângulos divergentes. Você <strong>nunca</strong> tenta ver os dois juntos: quebre o 1º prato de forma limpa e imediatamente <strong>salte seus olhos</strong> para o 2º prato antes de mover o cano ("Bang, Look, Bang!"). O cano segue os olhos automaticamente.</p>
      </div>
      <div class="content-block">
        <h4>Qual Prato Atirar Primeiro em Cada Posto?</h4>
        <ul>
          <li><strong>Postos 1 e 2:</strong> Quebre o prato da <strong>esquerda</strong> primeiro (abre rápido para fora) e recolha para o da <strong>direita</strong>.</li>
          <li><strong>Posto 3 (Centro):</strong> Escolha fixa (normalmente esquerda → direita para destros, pois o giro para a direita é natural).</li>
          <li><strong>Postos 4 e 5:</strong> Quebre o prato da <strong>direita</strong> primeiro e recolha para o da <strong>esquerda</strong>.</li>
        </ul>
      </div>
      <div class="callout">
        <strong>Segredo de Pedana (Base para o Segundo Prato):</strong> Alinhe seus pés para a direção aproximada do <strong>segundo prato</strong>. Assim, você faz uma leve torção para quebrar o 1º e seu corpo "desenrola" naturalmente sem esforço rumo ao 2º! Use <strong>Modified (baixo)</strong> + <strong>Full (cima)</strong> e chumbo <strong>7½</strong> para garantir energia no 2º tiro mais distante.
      </div>
    `,
    practice: `
      <div class="content-block">
        <h4>Exercício Prático 10 — Treino de Transição Sem Apressar o 1º Tiro</h4>
        <ol>
          <li>O erro nº 1 no Double é apressar o 1º tiro pensando no 2º — e acabar errando os dois!</li>
          <li>Garanta o 1º prato com calma e só então dispare os olhos para o 2º.</li>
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
        q: 'Qual é o erro mais comum de quem está começando no Trap Double?',
        options: [
          'Apressar o primeiro tiro pensando no segundo e acabar perdendo o par inteiro',
          'Usar choke Full no cano de cima',
          'Atirar de olhos abertos'
        ],
        correct: 0,
        explanation: 'Se você não quebrar o 1º com controle, seu ritmo para o 2º desmorona.'
      },
      {
        q: 'No Posto 5 do Trap Double, qual prato deve ser alvejado primeiro?',
        options: ['O prato da direita', 'O prato da esquerda', 'O que estiver mais baixo'],
        correct: 0,
        explanation: 'Nos postos 4 e 5, atira-se no prato da direita primeiro e depois recolhe-se para o da esquerda.'
      },
      {
        q: 'Para onde devem apontar seus pés no Trap Double?',
        options: [
          'Alinhados em direção ao segundo prato, para o corpo desenrolar na transição',
          'De costas para a trap house',
          'Totalmente para o lado oposto ao segundo prato'
        ],
        correct: 0,
        explanation: 'Alinhar a base para o 2º prato libera a tensão do quadril durante a transição.'
      },
      {
        q: 'Qual combinação de chumbo e chokes é clássica no Trap Double?',
        options: [
          'Chumbo 7½ com Modified (1º tiro) e Full (2º tiro)',
          'Chumbo 9 com Cylinder nos dois canos',
          'Balote no cano de cima'
        ],
        correct: 0,
        explanation: 'Modified cobre o 1º prato mais perto; Full + chumbo 7½ garantem energia no 2º prato mais distante.'
      }
    ]
  }
];
