let currentUni = 'all';
let currentCycle = 'ano1';
let currentCalFilter = 'all';
let currentCompFilter = 'all';
let currentEligFilter = 'all';

const matchesUni = item => currentUni === 'all' || !item.uni || item.uni === currentUni;
const uniTag = item => (item.uni ? `<span class="uni-tag uni-${item.uni}">${UNIS[item.uni].short}</span>` : '');

function renderGantt() {
  const container = document.getElementById('gantt-container');
  const months = MONTHS[currentCycle];
  const items = GANTT_ITEMS[currentCycle].filter(
    item => matchesUni(item) && (currentCalFilter === 'all' || item.type === currentCalFilter)
  );

  if (!items.length) {
    container.innerHTML = '<p class="empty-note">Nada desse tipo neste período. Prêmios de tese começam no fim do 2º ano, e os editais da universidade acabam com o curso.</p>';
    return;
  }

  let html = '<table class="gantt-table"><thead><tr><th>Oportunidade</th><th>Valor / Prêmio</th>';
  months.forEach(m => {
    html += `<th>${m.label}<br><small>${m.roman}</small></th>`;
  });
  html += '</tr></thead><tbody>';

  items.forEach(item => {
    html += `<tr>
      <td class="gantt-task-name" title="${item.tip}"><span class="verdict-dot v-${item.verdict}" title="${VERDICTS[item.verdict]}"></span>${item.name}${uniTag(item)}<small>${item.tip}</small></td>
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

function matchesCategory(c) {
  if (currentCompFilter === 'all') return true;
  if (currentCompFilter === 'prestigio') return !c.cash;
  return c.category === currentCompFilter;
}

function renderCompetitions() {
  const grid = document.getElementById('competitions-grid');
  const order = { pode: 0, cond: 1, verificar: 2 };
  const available = COMPETITIONS.filter(matchesUni);
  const filtered = available
    .filter(c => matchesCategory(c) && (currentEligFilter === 'all' || c.verdict === currentEligFilter))
    .sort((a, b) => order[a.verdict] - order[b.verdict]);

  document.getElementById('competitions-count').textContent =
    `${filtered.length} de ${available.length} oportunidades${currentUni === 'all' ? '' : ` para ${UNIS[currentUni].short}`}`;

  if (!filtered.length) {
    grid.innerHTML = '<p class="empty-note">Nenhuma oportunidade com essa combinação de filtros.</p>';
    return;
  }

  grid.innerHTML = filtered
    .map(c => `
        <article class="comp-card card-${c.verdict}">
          <div>
            <div class="comp-top">
              <span class="verdict v-${c.verdict}">${VERDICTS[c.verdict]}</span>
              ${uniTag(c)}
              ${c.isNew ? '<span class="new-tag">Nova</span>' : ''}
            </div>
            <span class="comp-badge">${CATEGORIES[c.category]}</span>
            <h3>${c.title}</h3>
            <div class="comp-prize">${c.prize}</div>
            <div class="comp-skills">${c.skills}</div>
            <p class="comp-who"><strong>Quem pode:</strong> ${c.who}</p>
            <p class="comp-desc">${c.desc}</p>
          </div>
          <div class="comp-meta">
            ${c.meta}<br>
            <a href="${c.url}" target="_blank" rel="noopener">${c.source === 'oficial' ? 'Fonte oficial' : 'Fonte secundária'}</a>
          </div>
        </article>
      `)
    .join('');
}

function renderExcluded() {
  document.getElementById('excluded-list').innerHTML = EXCLUDED
    .map(x => `<li><strong>${x.name}:</strong> ${x.why}${x.url ? ` <a href="${x.url}" target="_blank" rel="noopener">Ver fonte</a>` : ''}</li>`)
    .join('');
  document.getElementById('unconfirmed-note').textContent = `Sem requisito ou valor confirmado, por isso fora dos cartões: ${UNCONFIRMED}.`;
}

function formatEUR(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2
  }).format(value);
}

function fillSelect(id, options, selected) {
  document.getElementById(id).innerHTML = options
    .map(([value, label], i) => `<option value="${value}"${i === selected ? ' selected' : ''}>${label}</option>`)
    .join('');
}

function renderSimOptions() {
  const uni = document.getElementById('sim-uni').value;
  // Em Pádova a tutoria pede matrícula no ano anterior, então o padrão é a 200 ore.
  fillSelect('sim-tutorato', SIM_OPTIONS[uni].tutorato, uni === 'unipd' ? 0 : 1);
  fillSelect('sim-150ore', SIM_OPTIONS[uni].collab, uni === 'unipd' ? 2 : 0);
  updateSimulator();
}

function setUniversity(uni) {
  currentUni = uni;
  document.querySelectorAll('[data-uni-filter]').forEach(b => {
    const on = b.dataset.uniFilter === uni;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', on);
  });
  document.querySelectorAll('[data-uni]').forEach(el => {
    el.hidden = uni !== 'all' && !el.dataset.uni.split(' ').includes(uni);
  });
  document.querySelectorAll('[data-uni-col]').forEach(el => {
    el.classList.toggle('uni-col-active', el.dataset.uniCol === uni);
  });
  renderGantt();
  renderCompetitions();
  if (uni !== 'all') {
    document.getElementById('sim-uni').value = uni;
    renderSimOptions();
  }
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
    <div class="sim-breakdown-row"><span>Tutoria</span><strong>${formatEUR(tutorato)}</strong></div>
    <div class="sim-breakdown-row"><span>Colaboração no campus</span><strong>${formatEUR(ore150)}</strong></div>
    <div class="sim-breakdown-row"><span>Tirocinio / Part-time (${meses}m)</span><strong>${formatEUR(estagioTotal)}</strong></div>
    <div class="sim-breakdown-row"><span>Aulas / Prêmios ocasionais</span><strong>${formatEUR(extra)}</strong></div>
  `;
}

// Event Listeners
document.querySelectorAll('[data-uni-filter]').forEach(btn => {
  btn.addEventListener('click', () => setUniversity(btn.dataset.uniFilter));
});

document.getElementById('sim-uni').addEventListener('change', renderSimOptions);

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

document.querySelectorAll('[data-elig-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-elig-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentEligFilter = btn.dataset.eligFilter;
    renderCompetitions();
  });
});

['sim-tutorato', 'sim-150ore', 'sim-tirocinio', 'sim-tirocinio-valor', 'sim-extra'].forEach(id => {
  document.getElementById(id).addEventListener('input', updateSimulator);
  document.getElementById(id).addEventListener('change', updateSimulator);
});

setUniversity('all');
renderExcluded();
renderSimOptions();
