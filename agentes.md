# `agentes.md` — Arquitetura Agêntica do Portal Pedana Brasil

Este documento descreve os papéis agênticos, fluxos de verificação e diretrizes de conformidade usados para criar, auditar e manter o portal **Pedana Brasil (Trap Americano)**.

---

## 1. Papéis Agênticos do Projeto

| Agente / Papel | Responsabilidade Principal | Ferramentas / Fontes |
|---|---|---|
| **Agente Coordenador & Arquiteto Web** | Planejamento da arquitetura estática, UX responsiva, acessibilidade, gamificação (`localStorage`) e publicação no GitHub Pages. | HTML5, CSS3 (`@media print`), JavaScript modular, `gh` CLI |
| **Agente Pesquisador Legislativo & Esportivo** | Levantamento e checagem de normas brasileiras vigentes (Lei nº 10.826/2003, Decreto nº 11.615/2023, IN DG/PF nº 311/2025, 322/2025 e 330/2026) e regulamentos da CBTE/LNTP/ATA. | `planalto.gov.br`, `gov.br/pf`, `in.gov.br`, `cbte.org.br`, `tirobrasil.com.br` |
| **Agente Curador de Mídia & Conteúdo Técnico** | Estruturação dos 10 módulos (básico ao avançado: Simples 50/100/200 e Double), exercícios práticos de pedana e seleção de vídeos reais do YouTube. | Canais verificados (No Fly Zone, VISADA, Beardz Outdoors, Target Focused Life, Kay Ohye, Trap Talk) |
| **Agente Ilustrador (`image-generator`)** | Geração de ilustrações editoriais e técnicas do campo de Trap, espingarda sobreposta, equipamentos, postura e infográfico. | Subagente `image-generator` |
| **Agente Auditor LGPD & Integridade** | Garantia de *Privacy by Design* (zero coleta de dados pessoais, CPF ou CR; zero cookies de rastreamento; progresso 100% local) e verificação factual de links. | Lei nº 13.709/2018 (LGPD), revisão de código e links |
| **Agente de Atualização Contínua (Automação)** | Verificação periódica semanal de mudanças na legislação da Polícia Federal (Sinarm-CAC), calendários CBTE/LNTP e integridade dos links do portal. | GitHub Actions + Sidecar agendado (`atualizacao-portal-trap`) |

---

## 2. Regras Inegociáveis de Conteúdo e Conformidade

1. **Verificação Factual (Zero Alucinação):** Toda norma legal, quantidade de armas/munições, regra de habitualidade ou regulamento esportivo deve ser conferido em fonte oficial antes de entrar em `js/reports-data.js` ou `js/modules-data.js`.
2. **Privacidade por Padrão (LGPD - Lei nº 13.709/2018):** O portal nunca deve solicitar nome completo, CPF, número de CR, endereço ou e-mail. O progresso dos quizzes permanece exclusivamente no `localStorage` do navegador do usuário.
3. **Segurança em Primeiro Lugar:** Todo exercício prático deve reforçar as 4 regras de segurança na pedana (arma aberta fora do posto, municiamento apenas no posto, controle de cano e EPI obrigatório).
4. **Links Oficiais e Imprimíveis:** Os 4 relatórios em `js/reports-data.js` devem manter formatação limpa para impressão (`@media print`) e apontar para URLs oficiais governamentais ou desportivas.

---

## 3. Estrutura de Arquivos do Repositório

- `index.html` — Página principal do portal (Hero, Modalidades, Diagrama SVG, 10 Módulos, Guia Visual e Relatórios).
- `styles.css` — Sistema de design responsivo e regras `@media print` para impressão em A4.
- `js/modules-data.js` — Conteúdo teórico, prático, vídeos do YouTube e quizzes gamificados dos 10 módulos.
- `js/reports-data.js` — Conteúdo dos 4 relatórios explicativos imprimíveis com links oficiais.
- `js/app.js` — Lógica de filtros, modais, avaliação de quizzes, XP/patentes e persistência local.
- `infografico.html` — Infográfico explicando todo o conteúdo e o fluxo agêntico de criação do portal.
- `fontes.html` — Catálogo completo de todas as fontes legislativas, entidades e vídeos utilizados.
- `tutorial.html` — Guia passo a passo detalhado de acesso, uso e roteiro de vídeo tutorial.
- `.github/workflows/atualizacao-portal.yml` — Verificação automatizada semanal de links e fontes no GitHub.
