const MONTHS_ANO1 = [
  { label: 'Out/27', roman: 'X' },
  { label: 'Nov/27', roman: 'XI' },
  { label: 'Dez/27', roman: 'XII' },
  { label: 'Jan/28', roman: 'I' },
  { label: 'Fev/28', roman: 'II' },
  { label: 'Mar/28', roman: 'III' },
  { label: 'Abr/28', roman: 'IV' },
  { label: 'Mai/28', roman: 'V' },
  { label: 'Jun/28', roman: 'VI' },
  { label: 'Jul/28', roman: 'VII' },
  { label: 'Ago/28', roman: 'VIII' },
  { label: 'Set/28', roman: 'IX' }
];

const MONTHS_ANO2 = [
  { label: 'Out/28', roman: 'X' },
  { label: 'Nov/28', roman: 'XI' },
  { label: 'Dez/28', roman: 'XII' },
  { label: 'Jan/29', roman: 'I' },
  { label: 'Fev/29', roman: 'II' },
  { label: 'Mar/29', roman: 'III' },
  { label: 'Abr/29', roman: 'IV' },
  { label: 'Mai/29', roman: 'V' },
  { label: 'Jun/29', roman: 'VI' },
  { label: 'Jul/29', roman: 'VII' },
  { label: 'Ago/29', roman: 'VIII' },
  { label: 'Set/29', roman: 'IX' },
  { label: 'Out/29', roman: 'X' }
];

// Month indices are 0-based within each cycle array
const GANTT_ITEMS = {
  ano1: [
    { name: 'Assegni di tutorato (Outono)', prize: '€ 1.245 – € 4.980', type: 'unibo', start: 0, end: 1, tip: 'Editais de outono (out–nov/2027)' },
    { name: 'Bando 150 ore (Unibo)', prize: '€ 8,50/h (até € 1.275)', type: 'unibo', start: 0, end: 1, tip: 'Abre no outono, fecha no fim de novembro' },
    { name: 'Global Case Competition (GCCH)', prize: 'US$ 2 mil a US$ 10 mil', type: 'concurso', start: 1, end: 5, tip: 'Inscrições em novembro; caso e finais em fev–mar' },
    { name: 'Assegni di tutorato (2º Sem.)', prize: '€ 1.245 – € 4.980', type: 'unibo', start: 3, end: 3, tip: 'Editais de janeiro' },
    { name: 'St. Gallen Symposium (Essay)', prize: 'CHF 20 mil (top 3)', type: 'concurso', start: 3, end: 4, tip: 'Prazo típico em 1º de fevereiro' },
    { name: 'WU Business Case Challenge', prize: '~€ 12 mil (pool)', type: 'concurso', start: 5, end: 8, tip: 'Kick-off em março; finais em junho' },
    { name: 'IMC Prosperity', prize: 'US$ 50 mil (US$ 25 mil 1º)', type: 'concurso', start: 5, end: 6, tip: 'Meados de março a meados de abril' },
    { name: 'WorldQuant IQC (Etapas 1–3)', prize: 'US$ 100 mil+ / consultor', type: 'concurso', start: 5, end: 11, tip: 'E1 mar–mai; E2 mai–jul; final em set' },
    { name: 'Startup Day Unibo (Almacube)', prize: 'Prêmios locais / incubação', type: 'unibo', start: 8, end: 8, tip: 'Evento principal em junho' },
    { name: 'Rotman European Trading (RETC)', prize: 'Até € 10 mil', type: 'concurso', start: 8, end: 10, tip: 'Inscrições até junho; prova em jul–ago' },
    { name: 'Assegni di tutorato (Verão/Ano 2)', prize: '€ 1.245 – € 4.980', type: 'unibo', start: 9, end: 11, tip: 'Janela principal para o 2º ano (jul–set)' }
  ],
  ano2: [
    { name: 'Assegni di tutorato (Outono)', prize: '€ 1.245 – € 4.980', type: 'unibo', start: 0, end: 1, tip: 'Out–nov/2028' },
    { name: 'Bando 150 ore (Unibo)', prize: '€ 8,50/h (até € 1.275)', type: 'unibo', start: 0, end: 1, tip: 'Fecha fim de nov/2028' },
    { name: 'Global Case Competition (GCCH)', prize: 'US$ 2 mil a US$ 10 mil', type: 'concurso', start: 1, end: 5, tip: 'Nov/2028 a Mar/2029' },
    { name: 'St. Gallen Symposium (Essay)', prize: 'CHF 20 mil (top 3)', type: 'concurso', start: 3, end: 4, tip: 'Prazo típico 1º/fev/2029' },
    { name: 'WU Business Case Challenge', prize: '~€ 12 mil (pool)', type: 'concurso', start: 5, end: 8, tip: 'Mar a Jun/2029' },
    { name: 'IMC Prosperity', prize: 'US$ 50 mil (US$ 25 mil 1º)', type: 'concurso', start: 5, end: 6, tip: 'Mar a Abr/2029' },
    { name: 'WorldQuant IQC (Etapas 1–3)', prize: 'US$ 100 mil+ / consultor', type: 'concurso', start: 5, end: 11, tip: 'Mar a Set/2029' },
    { name: 'ASSIOM FOREX – Orazio Ruggeri', prize: '€ 3.500 (1º) / € 1.500 (2º)', type: 'tese', start: 7, end: 8, tip: 'Inscrições costumam fechar no início de junho/2029' },
    { name: 'Startup Day Unibo (Almacube)', prize: 'Prêmios locais / incubação', type: 'unibo', start: 8, end: 8, tip: 'Junho/2029' },
    { name: 'Rotman European Trading (RETC)', prize: 'Até € 10 mil', type: 'concurso', start: 8, end: 10, tip: 'Jun a Ago/2029' },
    { name: 'Premio Mario Arcelli (Intesa)', prize: '€ 2.500', type: 'tese', start: 11, end: 12, tip: 'Prazo típico entre meados de set e meados de out/2029' }
  ]
};

const COMPETITIONS = [
  {
    title: 'WorldQuant International Quant Championship (IQC)',
    category: 'quant',
    badge: 'Quant & Dados',
    prize: 'Pool global de US$ 100.000+',
    desc: 'Competição na plataforma BRAIN para construir modelos preditivos (alphas) com dados de mercado. Além do prêmio, abre caminho para contrato remoto pago como BRAIN Research Consultant.',
    meta: 'Janela: Março a Setembro · Individual ou equipe (1–4)'
  },
  {
    title: 'IMC Prosperity',
    category: 'quant',
    badge: 'Quant & Trading',
    prize: 'Pool de US$ 50.000 (US$ 25.000 para o 1º)',
    desc: 'Desafio global curto (~16 dias) combinando algoritmos de trading em Python e decisões manuais em mercado simulado.',
    meta: 'Janela: Meados de março a abril · Pagamento até ~julho'
  },
  {
    title: 'Global Case Competition at Harvard (GCCH)',
    category: 'case',
    badge: 'Finanças & Valuation',
    prize: 'US$ 10.000 (1º), US$ 5.000 (2º), US$ 2.000 (3º)',
    desc: 'Competição virtual voltada a valuation corporativo, M&A e private equity, muito frequentada por estudantes de mestrado europeus.',
    meta: 'Janela: Inscrições em nov; caso e final em fev–mar'
  },
  {
    title: 'Business Case Challenge (WU Viena)',
    category: 'case',
    badge: 'Consultoria & Estratégia',
    prize: 'Pool de ~€ 12.000 (ex.: € 1.500 por trilha)',
    desc: 'Competição europeia tradicional com casos reais de empresas parceiras e sessões de coaching.',
    meta: 'Janela: Março (kick-off) a Junho (final)'
  },
  {
    title: 'Rotman European Trading Competition (RETC)',
    category: 'quant',
    badge: 'Trading Simulado (Itália)',
    prize: 'Até € 10.000 em edições europeias',
    desc: 'Organizada com a Universidade Luiss (Roma) no simulador RIT, cobrindo liquidez, volatilidade e execução algorítmica.',
    meta: 'Janela: Inscrições até junho; prova em jul–ago'
  },
  {
    title: 'BNP Paribas Ace Manager',
    category: 'case',
    badge: 'Banking & Negócios',
    prize: '€ 9.000 (1º), € 3.000 (2º), € 1.500 (3º)',
    desc: 'Jogo internacional online de gestão bancária e finanças corporativas (valores baseados nas edições históricas).',
    meta: 'Janela: Variável conforme abertura do edital anual'
  },
  {
    title: 'St. Gallen Symposium (Essay Competition)',
    category: 'ensaio',
    badge: 'Ensaio Internacional',
    prize: 'Pool de CHF 20.000 dividido entre o top 3',
    desc: 'Um dos prêmios estudantis mais prestigiados da Europa para ensaios de economia, política e negócios, com convite para o simpósio na Suíça.',
    meta: 'Prazo típico: 1º de fevereiro'
  },
  {
    title: 'Hayek Essay Contest (Mont Pelerin Society)',
    category: 'ensaio',
    badge: 'Economia Liberal / Mercado',
    prize: 'US$ 2.500 (1º), US$ 1.500 (2º), US$ 1.000 (3º)',
    desc: 'Concurso voltado a jovens pesquisadores e estudantes até 36 anos sobre economia de mercado e ideias liberais, com auxílio viagem.',
    meta: 'Janela: Ciclo ligado ao congresso (primavera/verão europeu)'
  },
  {
    title: 'IEA Monetary Policy Essay Prize',
    category: 'ensaio',
    badge: 'Política Monetária (UK)',
    prize: 'Até £ 1.000 (1º) e £ 200–£ 300 demais',
    desc: 'Concursos universitários do Institute of Economic Affairs em macroeconomia e política monetária.',
    meta: 'Janela: Variável por edição'
  },
  {
    title: 'ASSIOM FOREX – Orazio Ruggeri',
    category: 'tese',
    badge: 'Premio di Laurea (Itália)',
    prize: '€ 3.500 (1º) e € 1.500 (2º)',
    desc: 'Prêmio para dissertações de mestrado italianas com enfoque empírico em mercados financeiros, instrumentos e inovação.',
    meta: 'Prazo típico: Início de junho após a defesa'
  },
  {
    title: 'Premio Mario Arcelli (Intesa Sanpaolo)',
    category: 'tese',
    badge: 'Premio di Laurea (Itália)',
    prize: '€ 2.500',
    desc: 'Premia teses de mestrado de destaque em economia, política monetária, creditícia e europeia.',
    meta: 'Prazo típico: Setembro a Outubro'
  },
  {
    title: 'Prêmios do DSE Unibo (ex.: Pierpaolo Giannoccolo)',
    category: 'tese',
    badge: 'Premio DSE · Bolonha',
    prize: '~€ 1.500 (editais DSE de € 1.000 a € 5.000)',
    desc: 'Prêmios em memória e bolsas departamentais para teses em economia política, econometria ou mercados aplicados na Unibo.',
    meta: 'Acompanhar em bandi.unibo.it e dse.unibo.it'
  },
  {
    title: 'CFA Institute Research Challenge & Fund Mgmt.',
    category: 'prestigio',
    badge: 'Alerta: Sem Dinheiro no Bolso',
    prize: 'Troféu, FactSet, networking (prêmio global vai à universidade)',
    desc: 'Excelentes para o currículo na Itália (etapas da CFA Society Italy entre out e jun), mas a etapa italiana não costuma pagar prêmio em dinheiro direto aos alunos.',
    meta: 'Use pelo networking e peso no CV, não para caixa imediato'
  },
  {
    title: 'Reply Investment & Bloomberg Trading Challenge',
    category: 'prestigio',
    badge: 'Alerta: Eletrônicos, Não Dinheiro',
    prize: 'MacBook Pro, iPad Pro, AirPods Pro',
    desc: 'Ótimas competições de portfólio simulado para visibilidade com recrutadores, mas premiam com hardware e convites, não transferência em euro.',
    meta: 'Úteis para currículo e prêmios em equipamento'
  }
];

let currentCycle = 'ano1';
let currentCalFilter = 'all';
let currentCompFilter = 'all';

function renderGantt() {
  const container = document.getElementById('gantt-container');
  const months = currentCycle === 'ano1' ? MONTHS_ANO1 : MONTHS_ANO2;
  const items = GANTT_ITEMS[currentCycle].filter(
    item => currentCalFilter === 'all' || item.type === currentCalFilter
  );

  let html = '<table class="gantt-table"><thead><tr><th>Oportunidade</th><th>Valor / Prêmio</th>';
  months.forEach(m => {
    html += `<th>${m.label}<br><small>${m.roman}</small></th>`;
  });
  html += '</tr></thead><tbody>';

  items.forEach(item => {
    html += `<tr>
      <td class="gantt-task-name" title="${item.tip}">${item.name}</td>
      <td class="gantt-task-prize">${item.prize}</td>`;
    months.forEach((_, idx) => {
      const active = idx >= item.start && idx <= item.end;
      if (active) {
        html += `<td class="gantt-cell"><span class="gantt-bar bar-${item.type}" title="${item.name}: ${item.tip}"></span></td>`;
      } else {
        html += '<td class="gantt-cell"></td>';
      }
    });
    html += '</tr>';
  });

  html += '</tbody></table>';
  container.innerHTML = html;
}

function renderCompetitions() {
  const grid = document.getElementById('competitions-grid');
  const filtered = COMPETITIONS.filter(
    c => currentCompFilter === 'all' || c.category === currentCompFilter
  );

  grid.innerHTML = filtered
    .map(c => {
      const alertClass = c.category === 'prestigio' ? ' is-alert' : '';
      return `
        <article class="comp-card${alertClass}">
          <div>
            <span class="comp-badge">${c.badge}</span>
            <h3>${c.title}</h3>
            <div class="comp-prize">${c.prize}</div>
            <p class="comp-desc">${c.desc}</p>
          </div>
          <div class="comp-meta">${c.meta}</div>
        </article>
      `;
    })
    .join('');
}

function formatEUR(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2
  }).format(value);
}

function updateSimulator() {
  const tutorato = parseFloat(document.getElementById('sim-tutorato').value) || 0;
  const ore150 = parseFloat(document.getElementById('sim-150ore').value) || 0;
  const meses = parseInt(document.getElementById('sim-tirocinio').value, 10) || 0;
  const mensal = parseFloat(document.getElementById('sim-tirocinio-valor').value) || 0;
  const extra = parseFloat(document.getElementById('sim-extra').value) || 0;

  document.getElementById('tirocinio-meses-label').textContent = meses;

  const estagioTotal = meses * mensal;
  const total = tutorato + ore150 + estagioTotal + extra;
  const mediaMensal = total / 12;

  document.getElementById('sim-total').textContent = formatEUR(total);
  document.getElementById('sim-monthly').textContent = `Média de ${formatEUR(mediaMensal)} / mês ao longo de 12 meses`;

  document.getElementById('sim-breakdown').innerHTML = `
    <div class="sim-breakdown-row"><span>Assegno di tutorato</span><strong>${formatEUR(tutorato)}</strong></div>
    <div class="sim-breakdown-row"><span>Colaboração 150 ore</span><strong>${formatEUR(ore150)}</strong></div>
    <div class="sim-breakdown-row"><span>Tirocinio / Part-time (${meses}m)</span><strong>${formatEUR(estagioTotal)}</strong></div>
    <div class="sim-breakdown-row"><span>Aulas / Prêmios ocasionais</span><strong>${formatEUR(extra)}</strong></div>
  `;
}

// Event Listeners
document.querySelectorAll('[data-cycle]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-cycle]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCycle = btn.dataset.cycle;
    renderGantt();
  });
});

document.querySelectorAll('[data-cal-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-cal-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCalFilter = btn.dataset.calFilter;
    renderGantt();
  });
});

document.querySelectorAll('[data-comp-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-comp-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCompFilter = btn.dataset.compFilter;
    renderCompetitions();
  });
});

['sim-tutorato', 'sim-150ore', 'sim-tirocinio', 'sim-tirocinio-valor', 'sim-extra'].forEach(id => {
  document.getElementById(id).addEventListener('input', updateSimulator);
  document.getElementById(id).addEventListener('change', updateSimulator);
});

renderGantt();
renderCompetitions();
updateSimulator();
