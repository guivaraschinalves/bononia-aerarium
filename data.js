// Dados do site. Última conferência de requisitos: 25/12/2026.
// verdict: 'pode' | 'cond' | 'verificar'. Os excluídos ficam em EXCLUDED.
// uni: 'unibo' | 'unive' | 'unipd'. Sem esse campo, vale nas três universidades.
// Datas de 2027 a 2030 são projeções a partir da última edição publicada.

const UNIS = {
  unibo: { short: 'Bolonha', name: 'Università di Bologna' },
  unive: { short: 'Veneza', name: "Ca' Foscari Venezia" },
  unipd: { short: 'Pádova', name: 'Università di Padova' }
};

const makeMonths = (startMonth, startYear, count) => {
  const names = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const romans = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  return Array.from({ length: count }, (_, i) => {
    const m = (startMonth - 1 + i) % 12;
    const y = startYear + Math.floor((startMonth - 1 + i) / 12);
    return { label: `${names[m]}/${String(y).slice(2)}`, roman: romans[m] };
  });
};

const MONTHS = {
  ano1: makeMonths(10, 2027, 12),
  ano2: makeMonths(10, 2028, 12),
  pos: makeMonths(10, 2029, 12)
};

// Índices de mês começam em 0 = outubro de cada ciclo.
const YEARLY_CONTESTS = [
  { name: 'Assegni di tutorato (outono)', uni: 'unibo', prize: '€ 1.245 a € 4.980', type: 'campus', verdict: 'cond', start: 0, end: 1, tip: 'Exige matrícula, e bom italiano e inglês na entrevista' },
  { name: '150 ore', uni: 'unibo', prize: '€ 8,50/h, até € 1.275', type: 'campus', verdict: 'cond', start: 0, end: 1, tip: 'Edital 2026/27 fechou em 26/nov; pede italiano A2 de quem é estrangeiro' },
  { name: "Ca' Foscari on the Map", uni: 'unive', prize: '€ 1.676 a € 1.867', type: 'campus', verdict: 'cond', start: 1, end: 1, tip: 'Última edição: prazo em 26/nov; pede inglês B2 ou C1, e italiano só soma pontos' },
  { name: 'Tutorato de Economia (2º semestre)', uni: 'unive', prize: '€ 486,60 por 30h', type: 'campus', verdict: 'cond', start: 1, end: 2, tip: 'Última edição: prazo em 1º/dez; inglês B2 para as disciplinas em inglês' },
  { name: '200 ore', uni: 'unipd', prize: '€ 8,26/h líquidos, até € 1.652', type: 'campus', verdict: 'cond', start: 0, end: 1, tip: 'Abre em julho e fecha em 30/nov; ISEE até € 70 mil' },
  { name: 'Vernon Smith Prize (ECAEF)', prize: '€ 4.000 / 3.000 / 2.000', type: 'concurso', verdict: 'pode', start: 0, end: 1, tip: 'Última edição: prazo em 16/nov' },
  { name: 'Natixis Students Challenge', prize: 'Valor não divulgado', type: 'concurso', verdict: 'pode', start: 1, end: 8, tip: 'Inscrição em novembro; final em Paris em junho' },
  { name: 'Global Case Competition (GCCH)', prize: 'US$ 10 mil / 5 mil / 2 mil', type: 'concurso', verdict: 'cond', start: 1, end: 5, tip: 'Inscrição em novembro; caso e final em fev e mar. Tem taxa' },
  { name: 'Invitalia: Laboratorio Imprenditorialità', prize: '€ 2.000 / 1.500 / 500', type: 'concurso', verdict: 'cond', start: 1, end: 4, tip: 'Última edição: prazo em 11/jan; hackathon em Roma em fevereiro' },
  { name: 'Bocconi AI.conometrics', prize: 'Valor não divulgado', type: 'concurso', verdict: 'pode', start: 2, end: 6, tip: 'Última edição: inscrição até 15/jan; final em Milão em abril' },
  { name: 'Kellogg–Morgan Stanley Sustainable Investing', prize: 'US$ 10 mil / 5 mil / 2,5 mil', type: 'concurso', verdict: 'pode', start: 3, end: 6, tip: 'Inscrição em janeiro; proposta em fevereiro; final em abril' },
  { name: 'St. Gallen Global Ideas Competition', prize: 'CHF 20 mil (3 vencedores)', type: 'concurso', verdict: 'pode', start: 3, end: 4, tip: 'Prazo típico em 1º de fevereiro' },
  { name: 'WU Business Case Challenge', prize: '€ 1.500 por caso', type: 'concurso', verdict: 'cond', start: 5, end: 8, tip: 'Início em março; final em junho' },
  { name: 'IMC Prosperity', prize: 'US$ 50 mil no total', type: 'concurso', verdict: 'pode', start: 5, end: 6, tip: 'A edição de 2026 terminou em 30/abr' },
  { name: 'Start Cup Emilia-Romagna', uni: 'unibo', prize: 'Varia por patrocinador', type: 'concurso', verdict: 'cond', start: 6, end: 7, tip: 'Última edição: prazo em 14/mai' },
  { name: 'Start Cup Padova', uni: 'unipd', prize: '€ 6.000 / 5.000 / 4.000', type: 'concurso', verdict: 'cond', start: 6, end: 8, tip: 'Última edição: de 28/abr a 9/jun; exige querer abrir empresa no Vêneto' },
  { name: 'Startup Day Unibo', uni: 'unibo', prize: 'Alguns aportes de € 2.000', type: 'campus', verdict: 'cond', start: 7, end: 8, tip: 'Evento no fim da primavera italiana' },
  { name: 'Rotman European Trading (RETC)', prize: '€ 4.000 (1ª equipe)', type: 'concurso', verdict: 'cond', start: 8, end: 9, tip: 'Inscrição até 30/jun; prova no fim de julho. Uma equipe por universidade' }
];

// Inscrições feitas no 1º ano para trabalhar durante o 2º.
const NEXT_YEAR_CAMPUS = [
  { name: 'Tutor de curso (para o 2º ano)', uni: 'unipd', prize: '€ 11,45/h líquidos, até 250h', type: 'campus', verdict: 'cond', start: 7, end: 7, tip: 'Última edição: de 5 a 25/mai; italiano adequado, avaliado na entrevista' },
  { name: 'Tutorato informativo (para o 2º ano)', uni: 'unive', prize: 'até € 1.867 por 200h', type: 'campus', verdict: 'cond', start: 7, end: 7, tip: 'Última edição: prazo em 20/mai; pede italiano B2' },
  { name: 'Assegni di tutorato (para o 2º ano)', uni: 'unibo', prize: '€ 1.245 a € 4.980', type: 'campus', verdict: 'cond', start: 9, end: 11, tip: 'Janela principal do ano seguinte, de julho a setembro' },
  { name: '200 ore (para o 2º ano)', uni: 'unipd', prize: '€ 8,26/h líquidos, até € 1.652', type: 'campus', verdict: 'cond', start: 9, end: 11, tip: 'Mesmo edital: abre em julho e segue até 30/nov' },
  { name: 'Tutorato de Economia (para o 2º ano)', uni: 'unive', prize: '€ 486,60 por 30h', type: 'campus', verdict: 'cond', start: 10, end: 11, tip: 'Últimas edições: 26/ago e 4/set; a segunda foi toda em inglês' },
  { name: '150 ore (para o 2º ano)', uni: 'unive', prize: '€ 6,50/h + bônus, até € 1.135', type: 'campus', verdict: 'cond', start: 11, end: 11, tip: 'Última edição: prazo em 30/set; pede italiano B2 certificado' }
];

const GANTT_ITEMS = {
  ano1: [
    { name: 'Bolsa Fondazione Gasbarri', uni: 'unive', prize: '€ 6.300 brutos em 2 anos', type: 'campus', verdict: 'verificar', start: 0, end: 2, tip: 'Só para o 1º ano; edição 2025/26 fechou em 19/dez' },
    ...YEARLY_CONTESTS,
    ...NEXT_YEAR_CAMPUS
  ],
  ano2: [
    ...YEARLY_CONTESTS,
    { name: 'Premio Giannoccolo (DSE Unibo)', uni: 'unibo', prize: '€ 1.500', type: 'tese', verdict: 'pode', start: 9, end: 11, tip: 'Tese já defendida; última edição com prazo em 30/set' },
    { name: 'Premio Antitrust (AGCM)', prize: '€ 3.000 / 2.000 / 1.000', type: 'tese', verdict: 'pode', start: 9, end: 11, tip: 'Última edição: título até 31/jul e envio até 5/out' }
  ],
  pos: [
    { name: 'Premio Antitrust (AGCM), envio final', prize: '€ 3.000 / 2.000 / 1.000', type: 'tese', verdict: 'pode', start: 0, end: 0, tip: 'Última edição: envio até 5/out' },
    { name: 'ANASF Ivo Taddei', prize: '€ 3.000 no total', type: 'tese', verdict: 'cond', start: 0, end: 2, tip: 'Prazo em 31/dez; ISEE até € 40 mil' },
    { name: 'Premio Luca Salvatici (Roma Tre)', prize: '€ 2.000', type: 'tese', verdict: 'pode', start: 0, end: 2, tip: 'Edição atual aceita teses defendidas até 31/dez' },
    { name: 'Quantpedia Awards', prize: 'US$ 3.000 / 1.000 / 500 em dinheiro', type: 'tese', verdict: 'pode', start: 0, end: 2, tip: 'Artigo público no SSRN ou arXiv até 31/dez' },
    { name: 'Iren ESG Challenge', prize: '10 prêmios de € 1.000', type: 'tese', verdict: 'verificar', start: 2, end: 3, tip: 'Última edição: prazo em 23/jan' },
    { name: 'CONAI (economia circular)', prize: '3 prêmios de € 3.000', type: 'tese', verdict: 'verificar', start: 5, end: 7, tip: 'Última edição: prazo em 8/mai' },
    { name: 'ASSIOM FOREX Orazio Ruggeri', prize: '€ 3.500 / € 1.500', type: 'tese', verdict: 'pode', start: 7, end: 8, tip: 'Prazo no início de junho; tese já defendida' },
    { name: 'Generali Welfare Aziendale', prize: '3 prêmios de € 2.000', type: 'tese', verdict: 'pode', start: 8, end: 10, tip: 'Edição atual: prazo em 31/ago; só para tese sobre bem-estar nas empresas' }
  ]
};

const CATEGORIES = {
  quant: '1. Quant & Trading',
  valuation: '2. Valuation & Portfólio',
  consultoria: '3. Consultoria & Cases',
  economia: '4. Economia Política',
  academico: '5. Acadêmico & Tese',
  inovacao: '6. Inovação & Startups'
};

const VERDICTS = {
  pode: 'Pode participar',
  cond: 'Pode, com condição',
  verificar: 'A confirmar'
};

// cash: false = não paga prêmio em dinheiro, ou o valor não foi divulgado.
// source: 'oficial' = regra lida na fonte organizadora; 'secundaria' = lida em terceiros.
const COMPETITIONS = [
  // 1. Quant & Trading
  {
    title: 'IMC Prosperity', category: 'quant', verdict: 'pode', cash: true,
    skills: 'Python · Trading algorítmico · Probabilidade',
    prize: 'US$ 25 mil / 10 mil / 5 mil / 3,5 mil / 1,5 mil + US$ 5 mil (manual)',
    who: '18 anos ou mais, matrícula universitária comprovada e residência em região aceita (inclui a Itália). A equipe inteira precisa ser elegível.',
    desc: 'Simulação global com algoritmos em Python e decisões manuais de trading. O perfil preferido é de exatas.',
    meta: 'Março a abril · equipe',
    source: 'oficial', url: 'https://prosperity.imc.com/docs/terms-and-conditions.pdf'
  },
  {
    title: 'AI & Social Science Prediction League (DrivenData)', category: 'quant', verdict: 'pode', cash: true, isNew: true,
    skills: 'Avaliação causal · Econometria · IA',
    prize: 'US$ 500 mil no total (US$ 80 mil para o 1º de cada divisão)',
    who: 'Pessoas físicas com 18 anos ou mais, de países sem sanção dos EUA. Não exige ser estudante.',
    desc: 'Prever o resultado de experimentos sociais e econômicos ainda não publicados. A disputa é mundial e aceita qualquer método na divisão aberta.',
    meta: 'Aberta antes do mestrado: envios no fim de jan/2027, 1º prazo em 1º/mar/2027',
    source: 'oficial', url: 'https://www.drivendata.org/competitions/317/ai-social-science-prediction-league/'
  },
  {
    title: 'Quantpedia Awards', category: 'quant', verdict: 'pode', cash: true, isNew: true,
    skills: 'Pesquisa quantitativa · Fatores · Backtest',
    prize: 'US$ 3.000 / 1.000 / 500 em dinheiro, mais licenças e cursos',
    who: 'Pesquisadores, acadêmicos e profissionais. O artigo precisa estar público no SSRN, arXiv ou similar, dentro da janela da edição.',
    desc: 'Boa segunda vida para uma tese sobre estratégias de investimento. O total anunciado de US$ 25 mil é quase todo em produtos.',
    meta: 'Prazo típico: 31 de dezembro',
    source: 'oficial', url: 'https://quantpedia.com/quantpedia-awards-2027/'
  },
  {
    title: 'Rotman European Trading Competition (RETC)', category: 'quant', verdict: 'cond', cash: true,
    skills: 'Liquidez · Volatilidade · Simulador RIT',
    prize: '€ 4.000 / 2.500 / 2.000 / 1.000 / 500 por equipe',
    who: 'Mestrandos podem, mas só há uma equipe por universidade: 4 pessoas, com equilíbrio de gênero. A universidade precisa inscrever o grupo.',
    desc: 'Na Luiss, em Roma. Taxa de € 500 por equipe, com hospedagem incluída.',
    meta: 'Edição 2027: inscrição até 30/jun, prova de 29 a 31/jul',
    source: 'oficial', url: 'https://retc.luiss.it/wp-content/uploads/2026/07/2027_Rotman_European_Trading_Competition_Flyer.pdf'
  },
  {
    title: 'Citadel Securities EMEA Quant Invitational', category: 'quant', verdict: 'verificar', cash: true,
    skills: 'Probabilidade · Estatística · Programação',
    prize: 'Até US$ 10 mil + viagem a Londres',
    who: 'Penúltimo ano do curso, 18 anos ou mais, morando na Europa. Uma página cita graduação (Bachelor), então o mestrado não está garantido.',
    desc: 'Pergunte ao recrutamento antes de investir tempo na preparação.',
    meta: 'Edição 2027: inscrição até 25/fev, evento em abril',
    source: 'oficial', url: 'https://www.citadelsecurities.com/careers/programs-and-events/the-citadel-securities-quant-invitational/apply-emea-quant-invitational/'
  },
  {
    title: 'Kaggle', category: 'quant', verdict: 'verificar', cash: true,
    skills: 'Machine learning · Previsão · Python',
    prize: 'Varia por competição',
    who: 'Cada competição tem regra própria de país e idade. Leia a aba Rules antes de entrar.',
    desc: 'Previsão e otimização o ano todo, sozinho ou em equipe.',
    meta: 'Contínuo · online',
    source: 'oficial', url: 'https://www.kaggle.com/competitions'
  },
  {
    title: 'Numerai', category: 'quant', verdict: 'verificar', cash: true,
    skills: 'Machine learning · Dados financeiros',
    prize: 'Pagamento em cripto (NMR), só para quem aposta',
    who: 'Entrar é livre, mas só recebe quem deposita dinheiro próprio, que pode ser perdido. Regra para residentes na Itália não confirmada.',
    desc: 'Funciona mais como investimento de risco do que como concurso.',
    meta: 'Contínuo · online',
    source: 'oficial', url: 'https://docs.numer.ai/numerai-tournament/staking'
  },
  {
    title: 'Euronext Trading Game', category: 'quant', verdict: 'verificar', cash: false, isNew: true,
    skills: 'Carteira simulada · Mercados europeus',
    prize: 'Curso, sem dinheiro',
    who: 'Universitários na Itália e em outros países europeus. Gratuito.',
    desc: 'Bom treino para as competições que pagam.',
    meta: 'Outubro a abril',
    source: 'secundaria', url: 'https://sifter.finance/competitions'
  },

  // 2. Valuation & Portfólio
  {
    title: 'Kellogg–Morgan Stanley Sustainable Investing Challenge', category: 'valuation', verdict: 'pode', cash: true, isNew: true,
    skills: 'Finanças sustentáveis · Estruturação · Pitch',
    prize: 'US$ 10.000 / 5.000 / 2.500',
    who: 'Matriculados em qualquer pós-graduação de universidade reconhecida no mundo. Equipes de até 4.',
    desc: 'Proposta de instrumento financeiro com impacto. Sem taxa, e os finalistas têm voo e hotel pagos.',
    meta: 'Inscrição em janeiro · proposta de 2 páginas em fevereiro · final em abril',
    source: 'oficial', url: 'https://www.kellogg.northwestern.edu/academics-research/social-impact-sustainability/stanley-challenge'
  },
  {
    title: 'Global Case Competition at Harvard (GCCH)', category: 'valuation', verdict: 'cond', cash: true,
    skills: 'Valuation · M&A · Private equity',
    prize: 'US$ 10.000 / 5.000 / 2.000 (a organização avisa que pode mudar)',
    who: 'Graduação e pós de qualquer país. Exige compra de ingresso, com preço ainda não encontrado.',
    desc: 'Caso de valuation e aquisições. A última edição foi online.',
    meta: 'Inscrição em novembro · final em fevereiro e março',
    source: 'oficial', url: 'https://www.thecasecompetition.org/'
  },
  {
    title: 'Natixis Students Challenge', category: 'valuation', verdict: 'pode', cash: false, isNew: true,
    skills: 'Gestão de ativos · Alocação · Apresentação',
    prize: 'Os 3 primeiros são premiados, valor não divulgado',
    who: 'Mestrandos de universidades do mundo todo, em equipes de 5 a 6 de instituições diferentes.',
    desc: '12 equipes são escolhidas e a final é em Paris.',
    meta: 'Inscrição em novembro · final em junho',
    source: 'oficial', url: 'https://www.im.natixis.com/content/dam/natixis/website/about/newsroom/press-releases/2025/2025-11-04-en-6th-edition-of-the-students-challenge.pdf'
  },
  {
    title: 'CFA Institute Research Challenge', category: 'valuation', verdict: 'cond', cash: false,
    skills: 'Equity research · Valuation · Ética',
    prize: 'Sem dinheiro para o aluno',
    who: 'Equipe de 3 a 5 escolhida pela universidade. Ca\' Foscari estava entre as equipes italianas de 2025. A Unibo já participou pelo curso de Quantitative Finance. Em Pádova só achei registro antigo.',
    desc: 'Vale pelo currículo. A regra italiana não deixa fazer este e o Fund Management Challenge no mesmo ano.',
    meta: 'Seleção no início do ano letivo',
    source: 'oficial', url: 'https://corsi.unibo.it/2cycle/Qfinance/notice-board/cfa-research-challenge-2024-selection-of-participants'
  },
  {
    title: 'CFA Society Italy Fund Management Challenge', category: 'valuation', verdict: 'cond', cash: false,
    skills: 'Gestão de carteira · Risco',
    prize: 'Sem dinheiro para o aluno',
    who: '3 a 5 mestrandos do mesmo departamento, inscritos por um professor. Máximo de 14 equipes.',
    desc: 'Fale cedo com um professor de finanças: sem ele não há inscrição.',
    meta: 'Inscrição em novembro',
    source: 'oficial', url: 'https://www.frm.unifi.it/upload/sub/CFA_Fund_Management/CFASI%20Fund%20Management%20Challenge%202026%20-%20Rules.pdf'
  },

  // 3. Consultoria & Cases
  {
    title: 'WU Business Case Challenge (Viena)', category: 'consultoria', verdict: 'cond', cash: true,
    skills: 'Estratégia · Resolução de casos',
    prize: '€ 1.500 por caso vencedor (2025)',
    who: 'Todas as universidades e áreas, sozinho ou em até 4. Confira idioma e regras de cada caso na abertura.',
    desc: 'Casos reais de empresas parceiras.',
    meta: 'Março a junho',
    source: 'oficial', url: 'https://www.wu.ac.at/en/business-case-challenge/business-case-day-2026'
  },
  {
    title: 'Deloitte Monitor Challenge', category: 'consultoria', verdict: 'cond', cash: false, isNew: true,
    skills: 'Estratégia · Estruturação · Pitch',
    prize: 'Sem dinheiro informado; acesso a recrutadores',
    who: 'Mestrandos na Itália que se formam no ano ou no seguinte. Sozinho ou em equipe de 2 a 4.',
    desc: 'Final na sede da Deloitte em Milão.',
    meta: 'Abril',
    source: 'secundaria', url: 'https://www.careerservice.polimi.it/aziende/news/11ac9831-e68e-4862-87d4-79f22c168f09'
  },

  // 4. Economia Política
  {
    title: 'Vernon Smith Prize (ECAEF)', category: 'economia', verdict: 'pode', cash: true, isNew: true,
    skills: 'Ensaio em inglês · Economia política',
    prize: '€ 4.000 / 3.000 / 2.000',
    who: 'Individual, até 30 anos. O regulamento não restringe país. Pede currículo, data de nascimento e declaração assinada de que não usou IA.',
    desc: 'Ensaio de até 10 páginas. Vencedores precisam ir à cerimônia em Vaduz, Liechtenstein.',
    meta: 'Prazo típico: meados de novembro · anual desde 2008',
    source: 'oficial', url: 'https://ecaef.org/vernon-smith-prize-essay-competition/19-vernon-smith-prize-contest-2026/'
  },
  {
    title: 'St. Gallen Global Ideas Competition', category: 'economia', verdict: 'pode', cash: true,
    skills: 'Ensaio analítico · Macroeconomia · Política',
    prize: 'CHF 20.000 divididos entre 3 vencedores',
    who: 'Matriculado em mestrado ou acima na data do prazo. A edição 2027 aceita nascidos a partir de 1997.',
    desc: 'O antigo concurso de ensaios do St. Gallen Symposium.',
    meta: 'Prazo típico: 1º de fevereiro',
    source: 'oficial', url: 'https://symposium.org/initiatives/global-essay-competition/'
  },
  {
    title: 'Bocconi AI.conometrics Challenge', category: 'economia', verdict: 'pode', cash: true, isNew: true,
    skills: 'Econometria · IA · Pesquisa aplicada',
    prize: 'Prêmio em dinheiro, valor não divulgado',
    who: '3 estudantes da mesma universidade europeia. Mestrado pode, doutorado não.',
    desc: 'Fase online e final em Milão com 10 equipes. Boa para quem gosta de econometria.',
    meta: 'Edição 2027: inscrição até 15/jan, final de 15 a 17/abr',
    source: 'oficial', url: 'https://www.unibocconi.it/en/news/econometrics-meets-ai-new-european-student-challenge-bocconi'
  },
  {
    title: 'Hayek Essay Contest (Mont Pelerin Society)', category: 'economia', verdict: 'cond', cash: false,
    skills: 'Economia de mercado · Teoria liberal',
    prize: 'Bolsa para ir ao congresso. Valor em dinheiro só visto na edição 2022',
    who: 'De 21 a 36 anos. O vencedor precisa apresentar o ensaio no congresso.',
    desc: 'Costuma ocorrer a cada dois anos. A próxima edição provável é 2028.',
    meta: 'Última edição: prazo em 15/mai/2026',
    source: 'oficial', url: 'https://montpelerin.org/hayek-essay-contest/'
  },
  {
    title: 'Berggruen Prize Essay Competition', category: 'economia', verdict: 'verificar', cash: true, isNew: true,
    skills: 'Ensaio filosófico · Escrita em inglês',
    prize: 'Cerca de US$ 50 mil (categoria em inglês)',
    who: 'Aberto, sem limite de estudante encontrado nas fontes. Confira o regulamento da próxima edição.',
    desc: 'Tema de filosofia e concorrência muito alta.',
    meta: 'Última edição: prazo em 17/ago/2026',
    source: 'secundaria', url: 'https://www.noemamag.com/the-2026-berggruen-prize-essay-competition-topic-a-new-axial-age'
  },

  // 5. Acadêmico & Tese
  {
    title: 'Premio Antitrust (AGCM)', category: 'academico', verdict: 'pode', cash: true, isNew: true,
    skills: 'Concorrência · Organização industrial · Consumidor',
    prize: '€ 3.000 / 2.000 / 1.000, com categoria só para economistas',
    who: 'Laurea magistrale com tese em concorrência ou defesa do consumidor, em italiano ou inglês. O edital não pede cidadania nem nota mínima.',
    desc: 'O melhor encaixe para teses sobre mercados e concorrência. Pode render estágio na autoridade antitruste. Envio por PEC, o e-mail certificado italiano.',
    meta: 'Edição 2026: título até 31/jul, envio até 5/out',
    source: 'oficial', url: 'https://www.agcm.it/dotcmsdoc/premio-antitrust/2026/2026-06-09_Bando%20premio%20Antitrust.pdf'
  },
  {
    title: 'Premio Pierpaolo Giannoccolo (DSE Unibo)', category: 'academico', uni: 'unibo', verdict: 'pode', cash: true,
    skills: 'Economia aplicada · Tese',
    prize: '€ 1.500 brutos',
    who: 'Só para formados no LMAEM e no EPELM da Unibo, com nota de 105/110 ou mais e tese já defendida.',
    desc: 'Pouca concorrência: o edital é feito para dois cursos.',
    meta: 'Edição 2026: prazo em 30/set',
    source: 'oficial', url: 'https://bandi.unibo.it/s/dse/bando-di-concorso-per-l-assegnazione-di-un-premio-di-laurea-intitolato-alla-memoria-di-pierpaolo-giannoccolo-per-gli-studenti-del-corso-di-laurea-magistrale-in-applied-economics-and-markets-lmaem/bando'
  },
  {
    title: 'ASSIOM FOREX Orazio Ruggeri', category: 'academico', verdict: 'pode', cash: true,
    skills: 'Mercados financeiros · Econometria aplicada',
    prize: '€ 3.500 / € 1.500',
    who: 'Tese de mestrado sobre mercados financeiros já defendida em universidade italiana, de preferência empírica.',
    desc: 'Quem defende no verão de 2029 concorre na edição de 2030.',
    meta: 'Edição 2026: prazo em 1º/jun',
    source: 'oficial', url: 'https://www.unimib.it/node/38074'
  },
  {
    title: 'Premio Luca Salvatici (Roma Tre)', category: 'academico', verdict: 'pode', cash: true, isNew: true,
    skills: 'Política econômica · Tese',
    prize: '€ 2.000',
    who: 'Formados em qualquer universidade italiana com tese de mestrado em economia, em italiano ou inglês.',
    desc: 'Foco em política econômica.',
    meta: 'Edição atual: teses defendidas de 1º/jan/2025 a 31/dez/2026',
    source: 'oficial', url: 'https://centrorossidoria.uniroma3.it/premio-tesi-in-memoria-di-luca-salvatici/'
  },
  {
    title: 'Bolsa Fondazione Mario Gasbarri', category: 'academico', uni: 'unive', verdict: 'verificar', cash: true, isNew: true,
    skills: 'Economia · Finanças · Mérito acadêmico',
    prize: '5 bolsas de € 6.300 brutos, para os dois anos',
    who: 'Primeiro ano em Economia e Finanza, em Economics, Finance and Sustainability ou em Data Analytics. Pede graduação com 100/110 ou mais e não acumula com a bolsa regional. Falta confirmar como a nota estrangeira é convertida.',
    desc: 'Dá preferência a quem mora fora do Vêneto. Duas das cinco bolsas são só para mulheres.',
    meta: 'Edição 2025/26: prazo em 19/dez. Ainda não achei a de 2026/27',
    source: 'oficial', url: 'https://apps.unive.it/dati/web/attach/borse_studio/24500100/allegato1'
  },
  {
    title: 'ANASF Ivo Taddei', category: 'academico', verdict: 'cond', cash: true, isNew: true,
    skills: 'Consultoria financeira · Poupança · Tese',
    prize: '€ 3.000 no total',
    who: 'Formados há até 24 meses, dentro dos dois anos do curso, em economia ou finanças em universidade italiana, com ISEE (índice de renda familiar) de até € 40 mil.',
    desc: 'Sem o ISEE calculado, não há inscrição.',
    meta: 'Prazo da edição atual: 31/dez/2026',
    source: 'oficial', url: 'https://www.anasf.it/borsa-di-studio-anasf-ivo-taddei'
  },
  {
    title: 'Teses de ESG: Iren e CONAI', category: 'academico', verdict: 'verificar', cash: true, isNew: true,
    skills: 'Sustentabilidade · Economia circular',
    prize: 'Iren: 10 × € 1.000 · CONAI: 3 × € 3.000',
    who: 'Teses de universidades italianas no tema de cada edital. Não li os dois regulamentos completos.',
    desc: 'Só compensam se a tese já tratar do assunto.',
    meta: 'Prazos de 2026: 23/jan e 8/mai',
    source: 'secundaria', url: 'https://www.unibocconi.it/it/studenti-iscritti/agevolazioni/agevolazioni-lauree-triennali-e-giurisprudenza/premi-di-laurea-bandi-esterni'
  },
  {
    title: 'Premio Generali Welfare Aziendale', category: 'academico', verdict: 'pode', cash: true, isNew: true,
    skills: 'Benefícios nas empresas · Previdência · Tese',
    prize: '3 prêmios de € 2.000',
    who: 'O edital aceita italianos e estrangeiros com laurea magistrale em qualquer universidade da Itália e tese sobre bem-estar oferecido por empresas.',
    desc: 'Só compensa se a tese já tratar do assunto. Envio por PEC, o e-mail certificado italiano.',
    meta: 'Edição atual: formados e envio até 31/ago/2027',
    source: 'oficial', url: 'https://apps.unive.it/dati/web/attach/borse_studio/24501390/allegato1'
  },
  {
    title: 'Premio Genovesi (Fondazione Finanza Etica)', category: 'academico', verdict: 'verificar', cash: true, isNew: true,
    skills: 'Finanças éticas · Tese',
    prize: '€ 2.500 + 2 × € 750',
    who: 'Tese no tema de finanças éticas. Requisitos completos ainda não confirmados.',
    desc: 'Mais um prêmio que depende do tema escolhido.',
    meta: 'Edição 2026: prazo em 23/ago',
    source: 'secundaria', url: 'https://www.unitus.it/deim-bando-premio-tesi-di-laurea-2026/'
  },
  {
    title: 'Best Master\'s Thesis in Competition Law (ICLE)', category: 'academico', verdict: 'pode', cash: false, isNew: true,
    skills: 'Concorrência · Competitividade europeia',
    prize: 'Convite para conferência, sem dinheiro informado',
    who: 'Mestrado em direito ou economia em universidade europeia, com tese em inglês.',
    desc: 'A mesma tese pode ir para o Premio Antitrust.',
    meta: 'Edição 2026: prazo em 7/set',
    source: 'oficial', url: 'https://laweconcenter.org/events/call-for-submissions-best-masters-thesis-award-in-european-competition-law-competitiveness/'
  },

  // 6. Inovação & Startups
  {
    title: 'Invitalia: Laboratorio per l\'Imprenditorialità', category: 'inovacao', verdict: 'cond', cash: true, isNew: true,
    skills: 'Plano de negócio · Pitch em italiano',
    prize: '€ 2.000 / 1.500 / 3 × 500 líquidos por equipe',
    who: 'Matriculados em universidade italiana, italianos ou estrangeiros, com menos de 30 anos. Equipe de 3 a 5. A apresentação é em italiano.',
    desc: 'Italiano A2 não basta para o pitch, então junte-se a um colega italiano. A final é um hackathon em Roma, com ajuda de custo.',
    meta: 'Edição 2026/27: prazo em 11/jan/2027',
    source: 'secundaria', url: 'https://www.ticonsiglio.com/laboratorio-imprenditorialita-invitalia-2026-2027-under-30-premi/'
  },
  {
    title: 'Startup Day Unibo', category: 'inovacao', uni: 'unibo', verdict: 'cond', cash: true,
    skills: 'Modelo de negócio · Pitch',
    prize: '13 prêmios em 2026, alguns de € 2.000 para expansão internacional',
    who: 'Equipes empreendedoras de estudantes da Unibo. O dinheiro vai para o projeto. Confira o edital do ano.',
    desc: 'Mais útil para formar equipe e receber mentoria do que como renda.',
    meta: 'Fim da primavera italiana',
    source: 'oficial', url: 'https://magazine.unibo.it/en/articles/startup-day-2026-awards-13-student-entrepreneurial-teams'
  },
  {
    title: 'Start Cup Padova', category: 'inovacao', uni: 'unipd', verdict: 'cond', cash: true, isNew: true,
    skills: 'Startup · Plano de negócio · Pitch',
    prize: '€ 6.000 / 5.000 / 4.000',
    who: 'Equipes de pelo menos 2 pessoas, inclusive de fora da universidade, que queiram abrir empresa com sede no Vêneto.',
    desc: 'Dá para entrar estudando em Veneza também. Os vencedores vão ao prêmio nacional de inovação.',
    meta: 'Edição 2026: de 28/abr a 9/jun, final em 1º/out',
    source: 'oficial', url: 'https://www.unipd.it/startcup-padova'
  },
  {
    title: 'Start Cup Emilia-Romagna', category: 'inovacao', uni: 'unibo', verdict: 'cond', cash: true, isNew: true,
    skills: 'Startup · Pesquisa aplicada',
    prize: 'Varia conforme patrocinadores',
    who: '18 anos ou mais, com metade da equipe ligada a uma universidade da região. O dinheiro só sai se a empresa abrir na região em até 6 meses.',
    desc: 'Só vale para quem quer mesmo abrir empresa.',
    meta: 'Edição 2026: prazo em 14/mai',
    source: 'oficial', url: 'https://www.unipr.it/sites/default/files/2026-04/Bando%20di%20selezione%20per%20l%E2%80%99accesso%20alla%20Start%20Cup%20Emilia-Romagna%20Edizione%202026.pdf'
  }
];

const EXCLUDED = [
  { name: 'Borse Banca d\'Italia (Stringher, Mortara, Menichella)', why: 'Pedem cidadania italiana ou da UE, salvo casos especiais como familiar de cidadão da UE. O visto de estudo não basta, pela minha leitura do edital.', url: 'https://www.bancaditalia.it/chi-siamo/lavorare-bi/borse-di-studio/stringher-mortara-menichella' },
  { name: 'Premio Rinaldo Panzarini (Pádova)', why: 'Só para quem fez a graduação no mesmo departamento de Pádova.', url: 'https://www.studenti.it/premi-di-laurea-rinaldo-panzarini-opportunita-per-studenti-meritevoli.html' },
  { name: 'WorldQuant International Quant Championship', why: 'As regras de 2026 excluem residentes do Brasil e da Itália.', url: 'https://www.worldquant.com/brain/iqc-guidelines/' },
  { name: 'Fraser Institute Essay Contest', why: 'Só para estudantes no Canadá ou canadenses no exterior.', url: 'https://www.fraserinstitute.org/education-programs/students/essay-contest' },
  { name: 'IEA Monetary Policy Essay Prize', why: 'Só ensino médio e graduação.', url: 'https://iea.org.uk/Monetary-Policy-Essay-Prize/' },
  { name: 'Premio Mario Arcelli', why: 'Só para formados no mestrado da Luiss, em Roma.', url: 'https://www.luiss.it/en/university/bandi/mario-arcelli-degree-prize-2026-edition' },
  { name: 'Citadel Datathon Europa', why: 'Só graduação.', url: 'https://www.citadelsecurities.com/careers/students/datathons/' },
  { name: 'Citadel Central Bank Challenge (Londres)', why: 'A página de 2027 fala em alunos de graduação (Bachelor).', url: 'https://www.citadel.com/careers/programs-and-events/the-fixed-income-macro-central-bank-challenge/apply-london' },
  { name: 'Independent Review Essay Contest', why: 'Só graduação.', url: 'https://www.independent.org/research/independent-review/essay-contest/' },
  { name: 'UniCredit Masterscholarship', why: 'Só para mestrados em escolas parceiras. Bolonha, Veneza e Pádova não aparecem na lista.', url: 'https://inomics.com/post/1556269' },
  { name: 'ECB Young Economist Prize', why: 'Só doutorado.', url: 'https://www.ecb.europa.eu/press/conferences/ecbforum/YE_competition/html/index.en.html' },
  { name: 'BCG Strategy Cup', why: 'Edições na Bélgica e na Europa Central e do Leste. Nenhuma encontrada para a Itália.' },
  { name: 'BNP Paribas Ace Manager', why: 'Sem edição atual. As antigas eram para menores de 26 anos.' }
];

const UNCONFIRMED = 'Accuracy Business Cup, Bain, P&G CEO Challenge, Optiver, Reply, Bloomberg Trading Challenge, desafios SDA Bocconi, prêmios Adam Smith e Law & Economics, ABI, ANIA e Assogestioni';

// Opções do simulador por universidade. Valores das últimas edições publicadas.
const SIM_OPTIONS = {
  unibo: {
    tutorato: [[0, 'Nenhum (€ 0)'], [1245, '100 horas (€ 1.245 brutos)'], [1867.5, '150 horas (€ 1.867,50 brutos)'], [2490, '200 horas (€ 2.490 brutos)'], [4980, '400 horas (€ 4.980 brutos)']],
    collab: [[0, 'Não selecionado (€ 0)'], [1275, '150 ore completas, italiano A2 (€ 1.275)']]
  },
  unive: {
    tutorato: [[0, 'Nenhum (€ 0)'], [486.6, '30 horas (€ 486,60 brutos)'], [973.2, '60 horas (€ 973,20 brutos)'], [1459.8, '90 horas, o máximo (€ 1.459,80 brutos)']],
    collab: [[0, 'Não selecionado (€ 0)'], [1135, '150 ore, italiano B2 (€ 1.135)'], [1676, "Ca' Foscari on the Map, 180h (€ 1.676)"], [1867, "Ca' Foscari on the Map, 200h (€ 1.867)"]]
  },
  unipd: {
    tutorato: [[0, 'Nenhum, comum no 1º ano (€ 0)'], [1145, '100 horas (€ 1.145 líquidos)'], [2862.5, '250 horas, o máximo (€ 2.862,50 líquidos)']],
    collab: [[0, 'Não selecionado (€ 0)'], [1404, '200 ore em salas de estudo (€ 1.404)'], [1652, '200 ore em outros serviços (€ 1.652)']]
  }
};
