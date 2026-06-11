/**
 * =============================================================================
 * FAZENDA VERDE — script.js
 * Desenvolvido como Senior Front-End Developer + Game Designer
 * Todos os 8 sistemas integrados e totalmente comentados em português
 * =============================================================================
 */

'use strict';

/* =============================================================================
   1. DADOS DO JOGO — Definições imutáveis de sementes, fertilizantes, estações
   ============================================================================= */

/**
 * Catálogo de sementes disponíveis no jogo.
 * Cada semente possui: emoji, nome, estação ideal, dias para colheita,
 * preço de compra, valor de venda base, e produto colhido.
 */
const SEEDS = {
  trigo:     { id: 'trigo',     emoji: '🌾', nome: 'Trigo',       estacao: 'inverno',   dias: 6,  preco: 15,  venda: 35,  produto: 'Trigo Colhido' },
  milho:     { id: 'milho',     emoji: '🌽', nome: 'Milho',       estacao: 'verao',     dias: 8,  preco: 20,  venda: 50,  produto: 'Milho Colhido' },
  morango:   { id: 'morango',   emoji: '🍓', nome: 'Morango',     estacao: 'primavera', dias: 5,  preco: 25,  venda: 70,  produto: 'Morango' },
  abobora:   { id: 'abobora',   emoji: '🎃', nome: 'Abóbora',    estacao: 'outono',    dias: 9,  preco: 18,  venda: 45,  produto: 'Abóbora' },
  tomate:    { id: 'tomate',    emoji: '🍅', nome: 'Tomate',      estacao: 'verao',     dias: 7,  preco: 22,  venda: 55,  produto: 'Tomate' },
  cenoura:   { id: 'cenoura',   emoji: '🥕', nome: 'Cenoura',    estacao: 'outono',    dias: 6,  preco: 12,  venda: 30,  produto: 'Cenoura' },
  alface:    { id: 'alface',    emoji: '🥬', nome: 'Alface',      estacao: 'primavera', dias: 4,  preco: 10,  venda: 25,  produto: 'Alface' },
  batata:    { id: 'batata',    emoji: '🥔', nome: 'Batata',      estacao: 'inverno',   dias: 10, preco: 16,  venda: 40,  produto: 'Batata' },
  girassol:  { id: 'girassol',  emoji: '🌻', nome: 'Girassol',   estacao: 'verao',     dias: 7,  preco: 30,  venda: 80,  produto: 'Óleo de Girassol' },
  melancia:  { id: 'melancia',  emoji: '🍉', nome: 'Melancia',   estacao: 'verao',     dias: 11, preco: 35,  venda: 100, produto: 'Melancia' },
};

/**
 * Definição das 4 estações.
 * Cada estação possui: nome, duração em dias, emoji, e estação oposta (para cálculo de penalidade).
 */
const ESTACOES = {
  primavera: { nome: 'Primavera', duracao: 28, emoji: '🌸', oposta: 'outono',    proxima: 'verao' },
  verao:     { nome: 'Verão',     duracao: 28, emoji: '☀️',  oposta: 'inverno',   proxima: 'outono' },
  outono:    { nome: 'Outono',    duracao: 28, emoji: '🍂', oposta: 'primavera', proxima: 'inverno' },
  inverno:   { nome: 'Inverno',   duracao: 28, emoji: '❄️',  oposta: 'verao',     proxima: 'primavera' },
};

/**
 * Fertilizantes disponíveis com seus efeitos e custo.
 */
const FERTILIZANTES = {
  low:  { id: 'low',  nome: 'Básico',           emoji: '🔵', cor: 'low',  custo: 10, bonusProd: 0.20, dannoSolo: 15, descricao: '+20% produção, −15 solo' },
  mid:  { id: 'mid',  nome: 'Composto',          emoji: '🟣', cor: 'mid',  custo: 25, bonusProd: 0.40, dannoSolo: 8,  descricao: '+40% produção, −8 solo' },
  high: { id: 'high', nome: 'Orgânico Premium',  emoji: '✨', cor: 'high', custo: 60, bonusProd: 0.70, dannoSolo: 0,  descricao: '+70% produção, solo preservado' },
};

/**
 * Eventos climáticos possíveis por estação.
 * Cada evento tem: nome, emoji, efeito (fator multiplicador na colheita) e descrição.
 */
const EVENTOS_CLIMA = {
  primavera: [
    { id: 'chuva_normal', nome: 'Chuva Moderada',   emoji: '🌧️', efeito: 1.1,  desc: 'As plantas absorveram bem a água.' },
    { id: 'sol_perfeito', nome: 'Sol Perfeito',      emoji: '🌤️', efeito: 1.15, desc: 'Temperatura ideal para o crescimento.' },
    { id: 'geada_leve',   nome: 'Geada Leve',        emoji: '🥶', efeito: 0.9,  desc: 'Geada suave afetou algumas culturas.' },
    { id: 'neutro',       nome: 'Clima Tranquilo',   emoji: '⛅', efeito: 1.0,  desc: 'Dia sem intercorrências climáticas.' },
  ],
  verao: [
    { id: 'seca',         nome: 'Seca Intensa',      emoji: '🏜️', efeito: 0.75, desc: 'A falta de chuva prejudicou as colheitas.' },
    { id: 'chuva_forte',  nome: 'Chuva Forte',       emoji: '⛈️', efeito: 0.85, desc: 'Chuvas em excesso danificaram raízes.' },
    { id: 'onda_calor',   nome: 'Onda de Calor',     emoji: '🌡️', efeito: 0.80, desc: 'Calor extremo reduziu a produção.' },
    { id: 'dia_ideal',    nome: 'Dia Ensolarado',    emoji: '☀️',  efeito: 1.2,  desc: 'Condições perfeitas para plantas de verão.' },
    { id: 'neutro',       nome: 'Clima Tranquilo',   emoji: '⛅', efeito: 1.0,  desc: 'Dia sem intercorrências climáticas.' },
  ],
  outono: [
    { id: 'chuva_normal', nome: 'Chuva de Outono',  emoji: '🌂', efeito: 1.05, desc: 'Chuvas típicas da estação.' },
    { id: 'vento_forte',  nome: 'Ventania',          emoji: '💨', efeito: 0.88, desc: 'Ventos derrubaram parte das plantações.' },
    { id: 'nebuloso',     nome: 'Dia Nublado',       emoji: '☁️', efeito: 0.95, desc: 'Pouca luz solar hoje.' },
    { id: 'neutro',       nome: 'Clima Tranquilo',   emoji: '⛅', efeito: 1.0,  desc: 'Dia sem intercorrências climáticas.' },
  ],
  inverno: [
    { id: 'nevasca',      nome: 'Nevasca',           emoji: '🌨️', efeito: 0.7,  desc: 'A nevasca congelou parte das raízes!' },
    { id: 'geada_forte',  nome: 'Geada Forte',       emoji: '❄️', efeito: 0.78, desc: 'Geada severa reduziu a colheita.' },
    { id: 'chuva_fria',   nome: 'Chuva Gelada',      emoji: '🧊', efeito: 0.90, desc: 'Chuva fria deixou o solo encharcado.' },
    { id: 'neutro',       nome: 'Clima Ameno',       emoji: '🌥️', efeito: 1.0,  desc: 'Dia relativamente tranquilo para o inverno.' },
  ],
};

/* =============================================================================
   2. ESTADO DO JOGO — Objeto central mutable
   ============================================================================= */

/**
 * Estado global do jogo. Todos os sistemas leem e escrevem neste objeto.
 */
let estado = {
  dinheiro: 500,
  dia: 1,
  estacao: 'primavera',
  diaEstacao: 1,   // Dia dentro da estação atual (1–28)
  ano: 1,

  // Clima atual
  climaAtual: { id: 'neutro', nome: 'Clima Tranquilo', emoji: '⛅', efeito: 1.0, desc: '' },

  // Grid 4×4 = 16 células
  grid: Array.from({ length: 16 }, (_, i) => criarCelulaVazia(i)),

  // Inventário do jogador
  inventario: {
    sementes: { trigo: 3, milho: 2, morango: 2, alface: 3 },   // estoque inicial
    colheitas: {},
    fertilizantes: { low: 2, mid: 1, high: 0 },
  },

  // Contratos
  contratosPendentes: [],
  contratosAtivos: [],
  contratosCompletos: 0,

  // Estatísticas
  totalColhido: 0,
  totalGanho: 0,
  diasJogados: 0,

  // Tutorial
  tutorialAtivo: true,
  tutorialPasso: 0,
};

/* =============================================================================
   3. ESTADO TEMPORÁRIO DE MODAIS — Dados transitórios para interação
   ============================================================================= */

let plantandoCelula = null;      // Índice da célula sendo plantada
let plantandoSemente = null;     // ID da semente selecionada
let plantandoMetodo = null;      // 'rotation' | 'aggressive'
let fertilizandoCelula = null;   // Índice da célula sendo fertilizada
let fertSelecionado = null;      // ID do fertilizante selecionado

/* =============================================================================
   4. FUNÇÕES DE DADOS — Fábricas e helpers
   ============================================================================= */

/**
 * Cria um objeto de célula vazia para o grid.
 * @param {number} indice - Posição no array do grid
 * @returns {Object} Célula vazia
 */
function criarCelulaVazia(indice) {
  return {
    indice,
    estado: 'vazio',         // 'vazio' | 'crescendo' | 'pronto' | 'morto'
    cultivo: null,           // ID da semente plantada
    diasRestantes: 0,        // Dias até a colheita
    diasTotais: 0,           // Dias totais de cultivo
    saudeSolo: 100,          // 0–100
    metodo: null,            // 'rotation' | 'aggressive'
    fertilizante: null,      // ID do fertilizante aplicado (ou null)
    buffs: [],               // Lista de efeitos ativos ['fert_high', 'estacao_bonus', ...]
    producaoBase: 1,         // Quantidade base a ser colhida
    ultimoCultivo: null,     // ID do último cultivo (para rotação)
  };
}

/**
 * Retorna a estação oposta à atual.
 * @param {string} estacao
 * @returns {string}
 */
function estacaoOposta(estacao) {
  return ESTACOES[estacao]?.oposta || null;
}

/**
 * Calcula o multiplicador de produção levando em conta:
 * - Estação atual vs estação ideal da semente
 * - Saúde do solo
 * - Fertilizante aplicado
 * @param {Object} celula
 * @returns {number} Multiplicador total
 */
function calcularMultiplicador(celula) {
  if (!celula.cultivo) return 1;

  const semente = SEEDS[celula.cultivo];
  let mult = 1;

  // Bônus / penalidade de estação
  if (semente.estacao === estado.estacao) {
    mult *= 1.30;  // +30% estação ideal
  } else if (semente.estacao === estacaoOposta(estado.estacao)) {
    mult *= 0.80;  // -20% estação oposta
  }

  // Saúde do solo
  if (celula.saudeSolo >= 75) {
    mult *= 1.10;  // Solo saudável
  } else if (celula.saudeSolo < 30) {
    mult *= 0.75;  // Solo muito degradado
  }

  // Fertilizante
  if (celula.fertilizante) {
    const fert = FERTILIZANTES[celula.fertilizante];
    if (fert) mult *= (1 + fert.bonusProd);
  }

  // Plantio agressivo aumenta produção
  if (celula.metodo === 'aggressive') {
    mult *= 1.50;
  }

  // Evento climático
  mult *= estado.climaAtual.efeito;

  return mult;
}

/**
 * Calcula a quantidade colhida (arredondada para inteiro, mínimo 1).
 * @param {Object} celula
 * @returns {number}
 */
function calcularQtdColheita(celula) {
  const base = celula.producaoBase || 1;
  const mult = calcularMultiplicador(celula);
  return Math.max(1, Math.round(base * mult));
}

/**
 * Sorteia um evento climático para a estação atual.
 * Chance de 60% de ter algum evento; 40% de ser dia neutro.
 * @returns {Object} Evento climático
 */
function sortearClima() {
  const eventos = EVENTOS_CLIMA[estado.estacao];
  if (!eventos || eventos.length === 0) return { id: 'neutro', nome: 'Neutro', emoji: '⛅', efeito: 1.0, desc: '' };

  // 40% de chance de evento neutro
  if (Math.random() < 0.40) {
    return eventos.find(e => e.id === 'neutro') || eventos[0];
  }
  // Exclui o evento neutro e sorteia entre os demais
  const especiais = eventos.filter(e => e.id !== 'neutro');
  return especiais[Math.floor(Math.random() * especiais.length)];
}

/**
 * Gera um conjunto de contratos disponíveis com base nos itens atuais.
 * @returns {Array}
 */
function gerarContratos() {
  const sementes = Object.keys(SEEDS);
  const novos = [];
  const qtdGerar = 3;

  for (let i = 0; i < qtdGerar; i++) {
    const sementeId = sementes[Math.floor(Math.random() * sementes.length)];
    const seed = SEEDS[sementeId];
    const quantidade = Math.floor(Math.random() * 4) + 2; // 2–5
    const prazo = Math.floor(Math.random() * 15) + 8;      // 8–22 dias
    const bonusMulti = 1.6 + Math.random() * 0.6;          // 1.6× a 2.2× o valor normal
    const recompensa = Math.round(seed.venda * quantidade * bonusMulti);

    novos.push({
      id: `contrato_${Date.now()}_${i}`,
      produto: seed.produto,
      sementeId,
      quantidade,
      entregue: 0,
      prazoEmDias: prazo,
      diaAceito: estado.dia,
      diaLimite: estado.dia + prazo,
      recompensa,
      emoji: seed.emoji,
      ativo: false,
      completo: false,
      expirado: false,
    });
  }
  return novos;
}

/* =============================================================================
   5. SISTEMA DE TEMPO — Avança o dia, processa estações e eventos
   ============================================================================= */

/**
 * Avança o jogo em 1 dia.
 * Lógica: clima → crescimento das plantas → saúde do solo → estação → contratos.
 */
function advanceDay() {
  estado.dia++;
  estado.diaEstacao++;
  estado.diasJogados++;

  // Sorteia o novo clima
  estado.climaAtual = sortearClima();
  const climaEvento = estado.climaAtual;

  // Processa cada célula plantada
  estado.grid.forEach(celula => {
    if (celula.estado !== 'crescendo') return;

    // Avança o crescimento
    celula.diasRestantes = Math.max(0, celula.diasRestantes - 1);

    // Recuperação de solo pela rotação de culturas (+5 pts/dia)
    if (celula.metodo === 'rotation') {
      celula.saudeSolo = Math.min(100, celula.saudeSolo + 5);
    }

    // Penalidade de solo por plantio agressivo (durante cultivo)
    if (celula.metodo === 'aggressive') {
      celula.saudeSolo = Math.max(0, celula.saudeSolo - 2);
    }

    // Colheita automática quando os dias chegam a zero
    if (celula.diasRestantes <= 0) {
      celula.estado = 'pronto';
      const semente = SEEDS[celula.cultivo];
      adicionarLog(`🌾 ${semente.nome} na parcela ${celula.indice + 1} está pronta para colher!`, 'positive');
    }
  });

  // Verifica mudança de estação
  const estacaoAtual = ESTACOES[estado.estacao];
  if (estado.diaEstacao > estacaoAtual.duracao) {
    estado.diaEstacao = 1;
    const proximaEstacao = estacaoAtual.proxima;
    estado.estacao = proximaEstacao;

    // Novo ciclo de ano
    if (proximaEstacao === 'primavera') estado.ano++;

    adicionarLog(`🌍 Nova estação: ${ESTACOES[estado.estacao].nome} ${ESTACOES[estado.estacao].emoji}`, 'info');

    // Refresca contratos disponíveis ao mudar de estação
    estado.contratosPendentes = gerarContratos();
  }

  // Expiração de contratos ativos
  estado.contratosAtivos = estado.contratosAtivos.filter(c => {
    if (!c.completo && estado.dia > c.diaLimite) {
      c.expirado = true;
      adicionarLog(`⚠️ Contrato "${c.produto} ×${c.quantidade}" expirou sem ser cumprido!`, 'negative');
      return false; // Remove
    }
    return true;
  });

  // Log do clima
  if (climaEvento.id !== 'neutro') {
    const tipoLog = climaEvento.efeito >= 1 ? 'positive' : 'negative';
    adicionarLog(`${climaEvento.emoji} ${climaEvento.nome}: ${climaEvento.desc}`, tipoLog);
  }

  // Atualiza a interface
  atualizarUI();
}

/* =============================================================================
   6. SISTEMA DE CULTIVO — Plantar, colher, fertilizar
   ============================================================================= */

/**
 * Abre o modal de plantio para a célula escolhida.
 * @param {number} indiceCelula
 */
function abrirModalPlantio(indiceCelula) {
  const celula = estado.grid[indiceCelula];

  // Só permite plantar em células vazias
  if (celula.estado !== 'vazio') {
    if (celula.estado === 'pronto') {
      colher(indiceCelula);
    }
    return;
  }

  plantandoCelula = indiceCelula;
  plantandoSemente = null;
  plantandoMetodo = null;

  // Desativa o botão de confirmar
  document.getElementById('confirm-plant-btn').disabled = true;

  // Reseta os cartões de método
  document.getElementById('method-rotation').setAttribute('aria-pressed', 'false');
  document.getElementById('method-aggressive').setAttribute('aria-pressed', 'false');

  // Renderiza o grid de sementes disponíveis
  renderizarGridSementes();

  // Exibe o modal
  document.getElementById('plant-overlay').classList.remove('hidden');
}

/**
 * Renderiza as opções de sementes no modal de plantio.
 */
function renderizarGridSementes() {
  const container = document.getElementById('seed-grid');
  container.innerHTML = '';

  Object.values(SEEDS).forEach(semente => {
    const qtd = estado.inventario.sementes[semente.id] || 0;
    const semDisponivel = qtd <= 0;

    const btn = document.createElement('button');
    btn.className = `seed-option${semDisponivel ? ' no-stock' : ''}`;
    btn.dataset.id = semente.id;
    btn.disabled = semDisponivel;
    btn.setAttribute('aria-label', `${semente.nome} — ${qtd} no estoque`);
    btn.innerHTML = `
      <span class="seed-emoji">${semente.emoji}</span>
      <span class="seed-name">${semente.nome}</span>
      <span class="seed-season">${ESTACOES[semente.estacao]?.nome || semente.estacao}</span>
      <span class="seed-days">${semente.dias} dias</span>
      <span class="seed-stock">Estoque: ${qtd}</span>
    `;
    btn.addEventListener('click', () => {
      if (semDisponivel) return;
      // Desseleciona todos
      container.querySelectorAll('.seed-option').forEach(el => el.classList.remove('selected'));
      btn.classList.add('selected');
      plantandoSemente = semente.id;
      verificarBotaoPlantio();
    });

    container.appendChild(btn);
  });
}

/**
 * Seleciona o método de plantio.
 * @param {string} metodo - 'rotation' | 'aggressive'
 */
function selectMethod(metodo) {
  plantandoMetodo = metodo;

  // Atualiza aria-pressed nos botões
  document.getElementById('method-rotation').setAttribute('aria-pressed', metodo === 'rotation' ? 'true' : 'false');
  document.getElementById('method-aggressive').setAttribute('aria-pressed', metodo === 'aggressive' ? 'true' : 'false');

  verificarBotaoPlantio();
}

/**
 * Verifica se o botão "Plantar" deve ficar habilitado.
 */
function verificarBotaoPlantio() {
  const btn = document.getElementById('confirm-plant-btn');
  btn.disabled = !(plantandoSemente && plantandoMetodo);
}

/**
 * Confirma o plantio: planta a semente na célula e atualiza o estado.
 */
function confirmPlant() {
  if (!plantandoSemente || !plantandoMetodo || plantandoCelula === null) return;

  const celula = estado.grid[plantandoCelula];
  const semente = SEEDS[plantandoSemente];

  // Consome a semente do inventário
  estado.inventario.sementes[plantandoSemente] = (estado.inventario.sementes[plantandoSemente] || 0) - 1;

  // Configura a célula
  celula.estado = 'crescendo';
  celula.cultivo = plantandoSemente;
  celula.diasRestantes = semente.dias;
  celula.diasTotais = semente.dias;
  celula.metodo = plantandoMetodo;
  celula.fertilizante = null;
  celula.buffs = [];
  celula.producaoBase = 1;

  // Penalidade imediata do plantio agressivo no solo
  if (plantandoMetodo === 'aggressive') {
    celula.saudeSolo = Math.max(0, celula.saudeSolo - 20);
    celula.buffs.push('plantio_agressivo');
  }

  // Marca a célula como tendo histórico de cultivo (para rotação futura)
  celula.ultimoCultivo = plantandoSemente;

  adicionarLog(`🌱 ${semente.nome} plantada na parcela ${celula.indice + 1} (${plantandoMetodo === 'rotation' ? 'Rotação' : 'Agressivo'})`, 'positive');

  closePlantModal();
  atualizarUI();
}

/**
 * Fecha o modal de plantio e limpa o estado temporário.
 */
function closePlantModal() {
  document.getElementById('plant-overlay').classList.add('hidden');
  plantandoCelula = null;
  plantandoSemente = null;
  plantandoMetodo = null;
}

/**
 * Colhe o cultivo de uma célula pronta.
 * @param {number} indiceCelula
 */
function colher(indiceCelula) {
  const celula = estado.grid[indiceCelula];
  if (celula.estado !== 'pronto') return;

  const semente = SEEDS[celula.cultivo];
  const qtd = calcularQtdColheita(celula);

  // Adiciona ao armazém
  estado.inventario.colheitas[semente.produto] = (estado.inventario.colheitas[semente.produto] || 0) + qtd;
  estado.totalColhido += qtd;

  // Atualiza progresso de contratos ativos
  verificarContratos(semente.produto, qtd);

  // Exibe modal de resultado
  exibirResultadoColheita(semente, qtd, celula);

  // Reseta a célula (mantém saúde do solo acumulada)
  const saudeAtual = celula.saudeSolo;
  const indice = celula.indice;
  estado.grid[indice] = criarCelulaVazia(indice);
  estado.grid[indice].saudeSolo = saudeAtual;
  estado.grid[indice].ultimoCultivo = celula.cultivo;

  atualizarUI();
}

/**
 * Exibe o modal com o resultado da colheita.
 * @param {Object} semente
 * @param {number} qtd
 * @param {Object} celula
 */
function exibirResultadoColheita(semente, qtd, celula) {
  const mult = calcularMultiplicador(celula);
  const valorTotal = Math.round(semente.venda * qtd);

  document.getElementById('harvest-anim').textContent = semente.emoji;
  document.getElementById('harvest-title').textContent = `${semente.nome} Colhida!`;
  document.getElementById('harvest-text').innerHTML = `
    Você colheu <strong>${qtd} unidade(s)</strong> de ${semente.nome}.<br>
    Multiplicador aplicado: <strong>${(mult * 100).toFixed(0)}%</strong><br>
    Valor estimado: <strong>$${valorTotal}</strong> (se vendido pelo preço base)
  `;

  document.getElementById('harvest-modal').classList.remove('hidden');
  adicionarLog(`🌾 Colheu ${qtd}× ${semente.nome}! (+$${valorTotal} potencial)`, 'positive');
}

/**
 * Fecha o modal de colheita.
 */
function closeHarvestModal() {
  document.getElementById('harvest-modal').classList.add('hidden');
}

/* =============================================================================
   7. SISTEMA DE FERTILIZANTES
   ============================================================================= */

/**
 * Abre o modal de fertilizante para uma célula com cultivo.
 * @param {number} indiceCelula
 * @param {Event} e - Evento de clique (para parar propagação)
 */
function abrirModalFertilizante(indiceCelula, e) {
  if (e) e.stopPropagation();
  const celula = estado.grid[indiceCelula];
  if (celula.estado !== 'crescendo') return;

  fertilizandoCelula = indiceCelula;
  fertSelecionado = null;

  document.getElementById('confirm-fert-btn').disabled = true;
  document.querySelectorAll('.fert-card').forEach(c => c.classList.remove('selected'));
  document.getElementById('fert-overlay').classList.remove('hidden');
}

/**
 * Seleciona um tipo de fertilizante no modal.
 * @param {string} tipo - 'low' | 'mid' | 'high'
 */
function selectFertilizer(tipo) {
  // Verifica se tem estoque
  if ((estado.inventario.fertilizantes[tipo] || 0) <= 0) {
    adicionarLog(`⚠️ Você não tem ${FERTILIZANTES[tipo].nome} no estoque!`, 'warning');
    return;
  }

  fertSelecionado = tipo;
  document.querySelectorAll('.fert-card').forEach(c => c.classList.remove('selected'));
  document.getElementById(`fert-${tipo}`).classList.add('selected');
  document.getElementById('confirm-fert-btn').disabled = false;
}

/**
 * Confirma a aplicação do fertilizante na célula.
 */
function confirmFertilizer() {
  if (!fertSelecionado || fertilizandoCelula === null) return;

  const celula = estado.grid[fertilizandoCelula];
  const fert = FERTILIZANTES[fertSelecionado];

  // Consome do inventário
  estado.inventario.fertilizantes[fertSelecionado]--;

  // Aplica o efeito na célula
  celula.fertilizante = fertSelecionado;
  celula.buffs = celula.buffs.filter(b => !b.startsWith('fert_'));
  celula.buffs.push(`fert_${fertSelecionado}`);

  // Dano ao solo (imediato)
  celula.saudeSolo = Math.max(0, celula.saudeSolo - fert.dannoSolo);

  adicionarLog(`🧪 Fertilizante "${fert.nome}" aplicado na parcela ${fertilizandoCelula + 1}. ${fert.descricao}`, 'info');

  closeFertModal();
  atualizarUI();
}

/**
 * Fecha o modal de fertilizante.
 */
function closeFertModal() {
  document.getElementById('fert-overlay').classList.add('hidden');
  fertilizandoCelula = null;
  fertSelecionado = null;
}

/* =============================================================================
   8. SISTEMA DE MERCADO — Comprar e vender
   ============================================================================= */

/**
 * Compra uma semente na loja.
 * @param {string} sementeId
 */
function comprarSemente(sementeId) {
  const semente = SEEDS[sementeId];
  if (!semente) return;

  if (estado.dinheiro < semente.preco) {
    adicionarLog(`💸 Dinheiro insuficiente para comprar ${semente.nome}!`, 'negative');
    return;
  }

  estado.dinheiro -= semente.preco;
  estado.inventario.sementes[sementeId] = (estado.inventario.sementes[sementeId] || 0) + 1;

  adicionarLog(`🛒 Comprou 1× ${semente.nome} por $${semente.preco}`, 'info');
  atualizarUI();
}

/**
 * Compra um fertilizante na loja.
 * @param {string} fertId
 */
function comprarFertilizante(fertId) {
  const fert = FERTILIZANTES[fertId];
  if (!fert) return;

  if (estado.dinheiro < fert.custo) {
    adicionarLog(`💸 Dinheiro insuficiente para comprar ${fert.nome}!`, 'negative');
    return;
  }

  estado.dinheiro -= fert.custo;
  estado.inventario.fertilizantes[fertId] = (estado.inventario.fertilizantes[fertId] || 0) + 1;

  adicionarLog(`🛒 Comprou 1× Fertilizante ${fert.nome} por $${fert.custo}`, 'info');
  atualizarUI();
}

/**
 * Vende uma colheita do armazém.
 * @param {string} produto - Nome do produto colhido
 */
function venderColheita(produto) {
  const qtd = estado.inventario.colheitas[produto] || 0;
  if (qtd <= 0) return;

  // Encontra a semente correspondente ao produto
  const semente = Object.values(SEEDS).find(s => s.produto === produto);
  if (!semente) return;

  const valor = semente.venda * qtd;
  estado.dinheiro += valor;
  estado.totalGanho += valor;
  delete estado.inventario.colheitas[produto];

  adicionarLog(`💰 Vendeu ${qtd}× ${produto} por $${valor}`, 'positive');
  atualizarUI();
}

/* =============================================================================
   9. SISTEMA DE CONTRATOS
   ============================================================================= */

/**
 * Aceita um contrato pendente, movendo-o para ativos.
 * @param {string} contratoId
 */
function aceitarContrato(contratoId) {
  const idx = estado.contratosPendentes.findIndex(c => c.id === contratoId);
  if (idx === -1) return;

  const contrato = estado.contratosPendentes.splice(idx, 1)[0];
  contrato.ativo = true;
  contrato.diaAceito = estado.dia;
  contrato.diaLimite = estado.dia + contrato.prazoEmDias;
  estado.contratosAtivos.push(contrato);

  adicionarLog(`📋 Contrato aceito: ${contrato.emoji} ${contrato.produto} ×${contrato.quantidade} em ${contrato.prazoEmDias} dias`, 'info');
  atualizarUI();
}

/**
 * Tenta entregar um contrato ativo se o jogador tem o produto em estoque.
 * @param {string} contratoId
 */
function entregarContrato(contratoId) {
  const contrato = estado.contratosAtivos.find(c => c.id === contratoId);
  if (!contrato) return;

  const disponivel = estado.inventario.colheitas[contrato.produto] || 0;
  const necessario = contrato.quantidade - contrato.entregue;

  if (disponivel <= 0) {
    adicionarLog(`⚠️ Você não tem ${contrato.produto} para entregar!`, 'warning');
    return;
  }

  const entregando = Math.min(disponivel, necessario);
  estado.inventario.colheitas[contrato.produto] = disponivel - entregando;
  if (estado.inventario.colheitas[contrato.produto] <= 0) delete estado.inventario.colheitas[contrato.produto];
  contrato.entregue += entregando;

  if (contrato.entregue >= contrato.quantidade) {
    // Contrato cumprido!
    contrato.completo = true;
    estado.dinheiro += contrato.recompensa;
    estado.totalGanho += contrato.recompensa;
    estado.contratosCompletos++;
    estado.contratosAtivos = estado.contratosAtivos.filter(c => c.id !== contratoId);
    adicionarLog(`✅ Contrato cumprido! Ganhou $${contrato.recompensa} de bônus! 🎉`, 'positive');
  } else {
    adicionarLog(`📦 Entregou ${entregando}× ${contrato.produto}. Faltam ${contrato.quantidade - contrato.entregue}.`, 'info');
  }

  atualizarUI();
}

/**
 * Verifica se algum contrato ativo foi progredido pela nova colheita.
 * @param {string} produto
 * @param {number} qtd
 */
function verificarContratos(produto, qtd) {
  estado.contratosAtivos.forEach(c => {
    if (c.produto === produto && !c.completo) {
      adicionarLog(`📋 Você tem um contrato para ${produto}! Entregue no painel de Contratos.`, 'warning');
    }
  });
}

/* =============================================================================
   10. SISTEMA DE TOOLTIP — Informações detalhadas ao passar o mouse
   ============================================================================= */

/**
 * Exibe o tooltip com informações da célula ao passar o mouse.
 * @param {number} indiceCelula
 * @param {MouseEvent} e
 */
function mostrarTooltip(indiceCelula, e) {
  const celula = estado.grid[indiceCelula];
  const tooltip = document.getElementById('cell-tooltip');

  let conteudo = '';

  if (celula.estado === 'vazio') {
    conteudo = `
      <div class="tooltip-title">Parcela ${indiceCelula + 1} — Vazia</div>
      <div class="tooltip-row"><span class="tooltip-label">Solo:</span><span class="tooltip-val">${celula.saudeSolo}/100</span></div>
      <div class="tooltip-row"><span class="tooltip-label">Clique</span><span class="tooltip-val">para plantar</span></div>
    `;
  } else {
    const semente = SEEDS[celula.cultivo];
    const mult = calcularMultiplicador(celula);
    const qtdEst = calcularQtdColheita(celula);
    const soloColor = celula.saudeSolo >= 60 ? 'tooltip-buff' : celula.saudeSolo >= 30 ? '' : 'tooltip-debuff';

    // Estação
    let estacaoTexto = '—';
    if (semente.estacao === estado.estacao) estacaoTexto = '✅ Ideal';
    else if (semente.estacao === estacaoOposta(estado.estacao)) estacaoTexto = '❌ Oposta';
    else estacaoTexto = '➖ Neutra';

    // Buffs listados
    const buffsHtml = celula.buffs.map(b => `<div class="tooltip-buff">⚡ ${b.replace('_', ' ')}</div>`).join('');

    conteudo = `
      <div class="tooltip-title">${semente.emoji} ${semente.nome}</div>
      <div class="tooltip-row"><span class="tooltip-label">Estado:</span><span class="tooltip-val">${celula.estado === 'pronto' ? '✅ Pronto!' : '🌱 Crescendo'}</span></div>
      <div class="tooltip-row"><span class="tooltip-label">Dias restantes:</span><span class="tooltip-val">${celula.diasRestantes}</span></div>
      <div class="tooltip-row"><span class="tooltip-label">Solo:</span><span class="tooltip-val ${soloColor}">${celula.saudeSolo}/100</span></div>
      <div class="tooltip-row"><span class="tooltip-label">Estação:</span><span class="tooltip-val">${estacaoTexto}</span></div>
      <div class="tooltip-row"><span class="tooltip-label">Método:</span><span class="tooltip-val">${celula.metodo === 'rotation' ? '♻️ Rotação' : '⚡ Agressivo'}</span></div>
      <div class="tooltip-row"><span class="tooltip-label">Fertilizante:</span><span class="tooltip-val">${celula.fertilizante ? FERTILIZANTES[celula.fertilizante].nome : 'Nenhum'}</span></div>
      <div class="tooltip-row"><span class="tooltip-label">Mult. total:</span><span class="tooltip-val">${(mult * 100).toFixed(0)}%</span></div>
      <div class="tooltip-row"><span class="tooltip-label">Qtd estimada:</span><span class="tooltip-val">${qtdEst} unid.</span></div>
      ${buffsHtml}
    `;
  }

  tooltip.innerHTML = conteudo;
  tooltip.classList.remove('hidden');
  moverTooltip(e);
}

/**
 * Move o tooltip acompanhando o cursor.
 * @param {MouseEvent} e
 */
function moverTooltip(e) {
  const tooltip = document.getElementById('cell-tooltip');
  const offset = 14;
  let x = e.clientX + offset;
  let y = e.clientY + offset;

  // Evita ultrapassar a borda direita
  if (x + 210 > window.innerWidth) x = e.clientX - 210 - offset;
  if (y + 220 > window.innerHeight) y = e.clientY - 220 - offset;

  tooltip.style.left = `${x}px`;
  tooltip.style.top  = `${y}px`;
}

/**
 * Oculta o tooltip.
 */
function ocultarTooltip() {
  document.getElementById('cell-tooltip').classList.add('hidden');
}

/* =============================================================================
   11. RENDERIZAÇÃO DA UI
   ============================================================================= */

/**
 * Atualiza toda a interface do jogo com o estado atual.
 */
function atualizarUI() {
  atualizarHUD();
  renderizarGrid();
  renderizarMercado();
  renderizarContratos();
  renderizarInventario();
  renderizarAlmanaque();
  atualizarClasseEstacao();
}

/**
 * Atualiza o HUD (cabeçalho) com dinheiro, dia, estação e clima.
 */
function atualizarHUD() {
  document.getElementById('stat-money').textContent = `$${estado.dinheiro}`;
  document.getElementById('stat-day').textContent   = estado.dia;
  document.getElementById('stat-season').textContent = `${ESTACOES[estado.estacao].emoji} ${ESTACOES[estado.estacao].nome} (D${estado.diaEstacao})`;
  document.getElementById('stat-weather').textContent = `${estado.climaAtual.emoji} ${estado.climaAtual.nome}`;
}

/**
 * Adiciona classe de estação ao body para estilos temáticos.
 */
function atualizarClasseEstacao() {
  document.body.className = `season-${estado.estacao}`;
}

/**
 * Renderiza o grid 4×4 da fazenda.
 */
function renderizarGrid() {
  const container = document.getElementById('farm-grid');
  container.innerHTML = '';

  estado.grid.forEach((celula, i) => {
    const div = document.createElement('div');
    div.className = `farm-cell ${celula.estado}`;
    div.setAttribute('role', 'gridcell');
    div.dataset.indice = i;

    // Eventos de tooltip
    div.addEventListener('mouseenter', e => mostrarTooltip(i, e));
    div.addEventListener('mousemove',  e => moverTooltip(e));
    div.addEventListener('mouseleave', ocultarTooltip);

    if (celula.estado === 'vazio') {
      // Célula vazia: clique para plantar
      div.addEventListener('click', () => abrirModalPlantio(i));
      div.setAttribute('aria-label', `Parcela ${i + 1} vazia — clique para plantar`);

      div.innerHTML = `
        <span class="cell-emoji">🟫</span>
        <span class="cell-crop-name">Vazio</span>
      `;

      // Indicador de saúde do solo na barra inferior
      const corSolo = corSaude(celula.saudeSolo);
      div.innerHTML += `<div class="cell-soil-bar" style="width:${celula.saudeSolo}%;background:${corSolo}"></div>`;

    } else if (celula.estado === 'crescendo') {
      const semente = SEEDS[celula.cultivo];
      const progresso = ((celula.diasTotais - celula.diasRestantes) / celula.diasTotais * 100).toFixed(0);
      div.setAttribute('aria-label', `Parcela ${i + 1}: ${semente.nome}, ${celula.diasRestantes} dias restantes`);

      div.innerHTML = `
        <span class="cell-emoji">${semente.emoji}</span>
        <span class="cell-crop-name">${semente.nome}</span>
        <span class="cell-days">${celula.diasRestantes}d rest.</span>
        <span class="cell-status-badge">${progresso}%</span>
      `;

      const corSolo = corSaude(celula.saudeSolo);
      div.innerHTML += `<div class="cell-soil-bar" style="width:${celula.saudeSolo}%;background:${corSolo}"></div>`;

      // Botão de fertilizar
      const btnFert = document.createElement('button');
      btnFert.className = 'btn btn-fert';
      btnFert.style.cssText = 'position:absolute;bottom:4px;font-size:0.6rem;padding:2px 7px;';
      btnFert.textContent = '🧪';
      btnFert.title = 'Aplicar fertilizante';
      btnFert.setAttribute('aria-label', 'Aplicar fertilizante nesta parcela');
      btnFert.addEventListener('click', e => abrirModalFertilizante(i, e));
      div.appendChild(btnFert);

      // Clique no fundo da célula para info (sem abrir modal)
      div.addEventListener('click', e => {
        if (e.target !== btnFert) { /* apenas tooltip */ }
      });

    } else if (celula.estado === 'pronto') {
      const semente = SEEDS[celula.cultivo];
      div.setAttribute('aria-label', `Parcela ${i + 1}: ${semente.nome} pronta para colher!`);

      div.innerHTML = `
        <span class="cell-emoji">${semente.emoji}</span>
        <span class="cell-crop-name">${semente.nome}</span>
      `;

      const btnColher = document.createElement('button');
      btnColher.className = 'btn btn-harvest';
      btnColher.textContent = '🌾 Colher';
      btnColher.style.cssText = 'position:absolute;bottom:5px;font-size:0.62rem;padding:3px 8px;';
      btnColher.setAttribute('aria-label', `Colher ${semente.nome}`);
      btnColher.addEventListener('click', e => { e.stopPropagation(); colher(i); });
      div.appendChild(btnColher);

    } else if (celula.estado === 'morto') {
      div.innerHTML = `<span class="cell-emoji">💀</span><span class="cell-crop-name">Morto</span>`;
      div.addEventListener('click', () => {
        estado.grid[i] = criarCelulaVazia(i);
        estado.grid[i].saudeSolo = 20;
        atualizarUI();
      });
    }

    container.appendChild(div);
  });
}

/**
 * Retorna a cor da barra de saúde do solo com base no valor.
 * @param {number} saude - 0 a 100
 * @returns {string} CSS color
 */
function corSaude(saude) {
  if (saude >= 70) return '#27ae60';
  if (saude >= 40) return '#e67e22';
  return '#e74c3c';
}

/**
 * Renderiza o painel de mercado (loja de sementes, fertilizantes, venda).
 */
function renderizarMercado() {
  // Loja de sementes
  const shopSeedsContainer = document.getElementById('shop-seeds');
  shopSeedsContainer.innerHTML = '';
  Object.values(SEEDS).forEach(semente => {
    const item = document.createElement('div');
    item.className = 'shop-item';
    const estacaoInfo = ESTACOES[semente.estacao];
    const estacaoMatch = semente.estacao === estado.estacao ? '✅' : '';
    item.innerHTML = `
      <span class="item-emoji">${semente.emoji}</span>
      <div class="item-info">
        <div class="item-name">${semente.nome} ${estacaoMatch}</div>
        <div class="item-meta">${estacaoInfo?.nome || semente.estacao} · ${semente.dias} dias · Vende: $${semente.venda}</div>
      </div>
      <span class="item-price">$${semente.preco}</span>
      <button class="btn btn-buy" onclick="comprarSemente('${semente.id}')" aria-label="Comprar ${semente.nome} por $${semente.preco}">Comprar</button>
    `;
    shopSeedsContainer.appendChild(item);
  });

  // Fertilizantes no inventário + opções de compra
  const fertInvContainer = document.getElementById('fert-inventory');
  fertInvContainer.innerHTML = '';
  Object.values(FERTILIZANTES).forEach(fert => {
    const qtd = estado.inventario.fertilizantes[fert.id] || 0;
    const badge = document.createElement('div');
    badge.className = `fert-inv-badge ${fert.cor}`;
    badge.innerHTML = `${fert.emoji} ${fert.nome}: ${qtd}
      <button class="btn btn-buy btn-sm" style="margin-left:6px" onclick="comprarFertilizante('${fert.id}')" aria-label="Comprar ${fert.nome} por $${fert.custo}">+$${fert.custo}</button>`;
    fertInvContainer.appendChild(badge);
  });

  // Venda de colheitas
  const sellContainer = document.getElementById('sell-list');
  sellContainer.innerHTML = '';
  const colheitas = Object.entries(estado.inventario.colheitas);
  if (colheitas.length === 0) {
    sellContainer.innerHTML = '<div class="empty-state">Nenhuma colheita no armazém.</div>';
  } else {
    colheitas.forEach(([produto, qtd]) => {
      const semente = Object.values(SEEDS).find(s => s.produto === produto);
      if (!semente) return;
      const valor = semente.venda * qtd;

      const item = document.createElement('div');
      item.className = 'sell-item';
      item.innerHTML = `
        <span class="item-emoji">${semente.emoji}</span>
        <div class="item-info">
          <div class="item-name">${produto}</div>
          <div class="item-meta">${qtd} unid. × $${semente.venda} cada</div>
        </div>
        <span class="item-price">$${valor}</span>
        <button class="btn btn-sell" onclick="venderColheita('${produto}')" aria-label="Vender ${produto} por $${valor}">Vender</button>
      `;
      sellContainer.appendChild(item);
    });
  }
}

/**
 * Renderiza o painel de contratos.
 */
function renderizarContratos() {
  const pendentesContainer = document.getElementById('contract-list');
  const ativosContainer   = document.getElementById('active-contract-list');

  pendentesContainer.innerHTML = '';
  ativosContainer.innerHTML   = '';

  // Pendentes
  if (estado.contratosPendentes.length === 0) {
    pendentesContainer.innerHTML = '<div class="empty-state">Sem contratos disponíveis. Avance dias para novos surgirem.</div>';
  } else {
    estado.contratosPendentes.forEach(c => {
      const card = criarCardContrato(c, false);
      pendentesContainer.appendChild(card);
    });
  }

  // Ativos
  if (estado.contratosAtivos.length === 0) {
    ativosContainer.innerHTML = '<div class="empty-state">Nenhum contrato ativo no momento.</div>';
  } else {
    estado.contratosAtivos.forEach(c => {
      const card = criarCardContrato(c, true);
      ativosContainer.appendChild(card);
    });
  }
}

/**
 * Cria o elemento DOM de um contrato.
 * @param {Object} c - Contrato
 * @param {boolean} ativo
 * @returns {HTMLElement}
 */
function criarCardContrato(c, ativo) {
  const diasRestantes = c.diaLimite - estado.dia;
  const urgente = diasRestantes <= 3;
  const progresso = ativo ? (c.entregue / c.quantidade * 100).toFixed(0) : 0;

  const card = document.createElement('div');
  card.className = `contract-card ${ativo ? 'active-contract' : ''}`;
  card.innerHTML = `
    <div class="contract-top">
      <span class="contract-crop">${c.emoji} ${c.produto} ×${c.quantidade}</span>
      <span class="contract-reward">+$${c.recompensa}</span>
    </div>
    <div class="contract-meta">
      ${ativo ? `Entregue: ${c.entregue}/${c.quantidade}` : `Prazo: ${c.prazoEmDias} dias`}
    </div>
    ${ativo ? `<div class="contract-progress"><div class="contract-progress-fill" style="width:${progresso}%"></div></div>` : ''}
    <div class="contract-deadline ${urgente ? 'urgent' : ''}">
      ⏰ ${ativo ? `${diasRestantes} dia(s) restantes` : `Aceite e entregue em ${c.prazoEmDias} dias`}
    </div>
    <div class="contract-actions">
      ${ativo
        ? `<button class="btn btn-contract-deliver" onclick="entregarContrato('${c.id}')">📦 Entregar</button>`
        : `<button class="btn btn-contract-accept" onclick="aceitarContrato('${c.id}')">✅ Aceitar</button>`
      }
    </div>
  `;
  return card;
}

/**
 * Renderiza o inventário completo do jogador.
 */
function renderizarInventario() {
  // Sementes
  const semContainer = document.getElementById('inv-seeds');
  semContainer.innerHTML = '';
  Object.entries(estado.inventario.sementes).forEach(([id, qtd]) => {
    if (qtd <= 0) return;
    const s = SEEDS[id];
    if (!s) return;
    const div = document.createElement('div');
    div.className = 'inv-item';
    div.innerHTML = `<span class="item-emoji">${s.emoji}</span><div class="item-info"><div class="item-name">${s.nome}</div><div class="item-meta">Estação: ${ESTACOES[s.estacao]?.nome}</div></div><span class="item-price">${qtd}×</span>`;
    semContainer.appendChild(div);
  });
  if (semContainer.innerHTML === '') semContainer.innerHTML = '<div class="empty-state">Nenhuma semente.</div>';

  // Colheitas
  const harvContainer = document.getElementById('inv-harvest');
  harvContainer.innerHTML = '';
  Object.entries(estado.inventario.colheitas).forEach(([prod, qtd]) => {
    if (qtd <= 0) return;
    const s = Object.values(SEEDS).find(s => s.produto === prod);
    const div = document.createElement('div');
    div.className = 'inv-item';
    div.innerHTML = `<span class="item-emoji">${s?.emoji || '🌾'}</span><div class="item-info"><div class="item-name">${prod}</div></div><span class="item-price">${qtd}×</span>`;
    harvContainer.appendChild(div);
  });
  if (harvContainer.innerHTML === '') harvContainer.innerHTML = '<div class="empty-state">Armazém vazio.</div>';

  // Fertilizantes
  const fertsContainer = document.getElementById('inv-ferts');
  fertsContainer.innerHTML = '';
  Object.entries(estado.inventario.fertilizantes).forEach(([id, qtd]) => {
    const fert = FERTILIZANTES[id];
    const div = document.createElement('div');
    div.className = 'inv-item';
    div.innerHTML = `<span class="item-emoji">${fert.emoji}</span><div class="item-info"><div class="item-name">${fert.nome}</div><div class="item-meta">${fert.descricao}</div></div><span class="item-price">${qtd}×</span>`;
    fertsContainer.appendChild(div);
  });
}

/**
 * Renderiza o almanaque de sementes.
 */
function renderizarAlmanaque() {
  const container = document.getElementById('almanac-list');
  if (container.innerHTML !== '') return; // Só renderiza uma vez (conteúdo estático)

  Object.values(SEEDS).forEach(s => {
    const item = document.createElement('div');
    item.className = 'almanac-item';
    item.innerHTML = `
      <span class="almanac-emoji">${s.emoji}</span>
      <div class="almanac-info">
        <div class="almanac-name">${s.nome}</div>
        <div class="almanac-stats">
          <span class="almanac-season-badge">${ESTACOES[s.estacao]?.nome || s.estacao}</span><br>
          Dias de cultivo: ${s.dias} · Compra: $${s.preco} · Venda: $${s.venda}<br>
          Produto: ${s.produto}
        </div>
      </div>
    `;
    container.appendChild(item);
  });
}

/* =============================================================================
   12. SISTEMA DE LOG DE EVENTOS
   ============================================================================= */

/** Fila de mensagens recentes */
const logFila = [];

/**
 * Adiciona uma entrada ao log de eventos na barra inferior.
 * @param {string} mensagem
 * @param {string} tipo - 'positive' | 'negative' | 'warning' | 'info' | ''
 */
function adicionarLog(mensagem, tipo = '') {
  const logContainer = document.getElementById('event-log');
  const entry = document.createElement('div');
  entry.className = `log-entry ${tipo}`;
  entry.textContent = mensagem;

  logContainer.prepend(entry);

  // Remove entradas antigas (mantém até 12)
  while (logContainer.children.length > 12) {
    logContainer.removeChild(logContainer.lastChild);
  }
}

/* =============================================================================
   13. SISTEMA DE ABAS
   ============================================================================= */

/**
 * Alterna entre os painéis laterais (abas).
 * @param {string} aba - 'market' | 'contracts' | 'inventory' | 'almanac'
 */
function switchTab(aba) {
  // Remove classe active de todos os botões e painéis
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
    btn.setAttribute('aria-selected', 'false');
  });
  document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));

  // Ativa o selecionado
  document.getElementById(`tab-${aba}`).classList.add('active');
  document.getElementById(`tab-${aba}`).setAttribute('aria-selected', 'true');
  document.getElementById(`panel-${aba}`).classList.add('active');

  // Re-renderiza conteúdo relevante ao trocar de aba
  if (aba === 'market')     renderizarMercado();
  if (aba === 'contracts')  renderizarContratos();
  if (aba === 'inventory')  renderizarInventario();
  if (aba === 'almanac')    renderizarAlmanaque();
}

/* =============================================================================
   14. SISTEMA DE TUTORIAL
   ============================================================================= */

/** Passos do tutorial */
const TUTORIAL_PASSOS = [
  {
    icon: '🌱',
    titulo: 'Bem-vindo à Fazenda Verde!',
    texto: 'Este é um jogo de agronomia sustentável. Sua missão é cultivar sua fazenda de forma eficiente e responsável ao longo das estações do ano.',
    exemplo: '💡 Você tem $500 para começar. Use com sabedoria: compre sementes, plante, colha e venda para ganhar mais!',
  },
  {
    icon: '📅',
    titulo: 'Tempo e Estações',
    texto: 'O ano possui 4 estações: Primavera, Verão, Outono e Inverno. Cada uma dura 28 dias. O tempo não passa sozinho — clique em "Avançar Dia" quando estiver pronto!',
    exemplo: '💡 Exemplo: Morangos são da Primavera. Se plantados na Primavera, produzem 30% a mais. Se plantados no Outono (estação oposta), produzem 20% menos.',
  },
  {
    icon: '🚜',
    titulo: 'A Grade de Cultivo',
    texto: 'Sua fazenda tem 16 parcelas (4×4). Clique em qualquer parcela vazia para plantar. Passe o mouse sobre uma parcela para ver detalhes: tipo de cultivo, saúde do solo, dias restantes e efeitos ativos.',
    exemplo: '💡 A barra colorida na base de cada parcela mostra a saúde do solo: verde = saudável, laranja = alerta, vermelho = crítico.',
  },
  {
    icon: '🌾',
    titulo: 'Sementes e Colheita',
    texto: 'Cada semente tem um tempo de cultivo (dias), estação ideal, preço de compra e valor de venda. Compre sementes no painel "Mercado". Quando prontas, clique no botão "Colher" da parcela.',
    exemplo: '💡 Milho leva 8 dias e vale $50 na venda. Trigo leva 6 dias mas vale $35. Planeje sua rotação de plantio!',
  },
  {
    icon: '⚙️',
    titulo: 'Métodos de Plantio',
    texto: 'Ao plantar, você escolhe um método:\n• Rotação de Culturas: recupera a saúde do solo (+5/dia). Produção padrão.\n• Plantio Agressivo: +50% de produção imediata, mas reduz a saúde do solo em 20 pontos na hora do plantio.',
    exemplo: '💡 Solos com saúde ≥ 75 ganham +10% extra na colheita. Solos com saúde < 30 perdem 25%! Cuidado com o Plantio Agressivo excessivo.',
  },
  {
    icon: '🧪',
    titulo: 'Fertilizantes',
    texto: 'Aplique fertilizantes em parcelas com cultivo crescendo (botão 🧪). Existem 3 qualidades:\n🔵 Básico ($10): +20% produção, −15 solo\n🟣 Composto ($25): +40%, −8 solo\n✨ Orgânico Premium ($60): +70%, sem dano ao solo',
    exemplo: '💡 O Fertilizante Orgânico Premium é caro, mas não degrada o solo — ideal para parcelas já fragilizadas ou cultivos de alto valor como Melancia ($100).',
  },
  {
    icon: '🌦️',
    titulo: 'Eventos Climáticos',
    texto: 'A cada dia, pode ocorrer um evento climático que afeta todas as colheitas do dia. Verão tem risco de secas e ondas de calor. Inverno pode ter nevascas. Primavera e Outono são mais estáveis.',
    exemplo: '💡 Uma "Nevasca" no Inverno reduz em 30% a produção de TODAS as colheitas daquele dia. Um "Dia Ensolarado" no Verão aumenta em 20%!',
  },
  {
    icon: '📋',
    titulo: 'Contratos e Mercado',
    texto: 'No painel "Contratos", aceite pedidos de produção. Entregue a quantidade pedida dentro do prazo e ganhe recompensas bem acima do valor de mercado! No painel "Mercado", venda suas colheitas a qualquer momento.',
    exemplo: '💡 Um contrato pode pedir 5× Tomate em 15 dias e pagar $200 de bônus! Mas se expirar sem entrega, você perde a oportunidade sem compensação.',
  },
  {
    icon: '🎯',
    titulo: 'Dica Final: Estratégia',
    texto: 'A chave do jogo é o equilíbrio sustentável: produza muito sem destruir seu solo. Um solo saudável rende por muitas estações. Priorize contratos com boa recompensa e plante na estação correta!',
    exemplo: '🌟 Você está pronto para cultivar! Comece comprando sementes no Mercado, plante nas parcelas e avance os dias. Boa colheita!',
  },
];

let tutorialPassoAtual = 0;

/**
 * Renderiza o passo atual do tutorial.
 */
function renderizarTutorial() {
  const passo = TUTORIAL_PASSOS[tutorialPassoAtual];
  document.getElementById('tutorial-step-icon').textContent = passo.icon;
  document.getElementById('tutorial-title').textContent     = passo.titulo;
  document.getElementById('tutorial-text').textContent      = passo.texto;
  document.getElementById('tutorial-example').textContent   = passo.exemplo;
  document.getElementById('tutorial-counter').textContent   = `${tutorialPassoAtual + 1} / ${TUTORIAL_PASSOS.length}`;

  const btnPrev = document.getElementById('tutorial-prev');
  const btnNext = document.getElementById('tutorial-next');

  btnPrev.style.visibility = tutorialPassoAtual === 0 ? 'hidden' : 'visible';

  const isUltimo = tutorialPassoAtual === TUTORIAL_PASSOS.length - 1;
  btnNext.textContent = isUltimo ? '🚀 Começar!' : 'Próximo →';
}

/**
 * Avança para o próximo passo do tutorial.
 */
function tutorialNext() {
  if (tutorialPassoAtual < TUTORIAL_PASSOS.length - 1) {
    tutorialPassoAtual++;
    renderizarTutorial();
  } else {
    fecharTutorial();
  }
}

/**
 * Retorna para o passo anterior do tutorial.
 */
function tutorialPrev() {
  if (tutorialPassoAtual > 0) {
    tutorialPassoAtual--;
    renderizarTutorial();
  }
}

/**
 * Fecha o tutorial e inicia o jogo.
 */
function fecharTutorial() {
  document.getElementById('tutorial-overlay').classList.add('hidden');
  estado.tutorialAtivo = false;
  adicionarLog('🎮 Bem-vindo à Fazenda Verde! Plante, cuide e colha com sustentabilidade.', 'positive');
}

/**
 * Reabre o tutorial a partir do botão na interface.
 */
function openTutorial() {
  tutorialPassoAtual = 0;
  renderizarTutorial();
  document.getElementById('tutorial-overlay').classList.remove('hidden');
}

/* =============================================================================
   15. INICIALIZAÇÃO DO JOGO
   ============================================================================= */

/**
 * Inicializa o jogo: gera contratos iniciais, renderiza a UI e exibe o tutorial.
 */
function iniciarJogo() {
  // Garante que o clima inicial seja neutro (dia 1)
  estado.climaAtual = { id: 'neutro', nome: 'Clima Tranquilo', emoji: '⛅', efeito: 1.0, desc: '' };

  // Gera contratos iniciais
  estado.contratosPendentes = gerarContratos();

  // Renderiza toda a UI
  atualizarUI();

  // Exibe o tutorial
  renderizarTutorial();

  // Log de boas-vindas
  adicionarLog('🌿 Nova partida iniciada! Primavera, Dia 1. Boa sorte!', 'positive');

  console.log('%c🌱 Fazenda Verde inicializada!', 'color: #4caf79; font-weight: bold; font-size: 14px;');
  console.log('Estado do jogo:', estado);
}

// Inicia quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', iniciarJogo);