// Escores clínicos — lote 02 (etapa 5 das lacunas), 08/12/2026.
// Cada escore traz a referência publicada de onde vêm os itens, os pontos e a interpretação. Só acrescenta no fim.
// Uso: node curadoria/escores-lote-02.js
'use strict';
const path = require('path');
const fs = require('fs');
const L = require(path.join(__dirname, '..', 'ferramentas', 'lib_dados'));
const cfg = L.VARS.find((c) => c.v === 'SCORES');
const S = L.lerDados(cfg);
const fn = (f) => ({ $fn: [f.toString()] });
const P = (id, label, pts) => ({ id, label, pts: pts || 1 });
const O = (id, label, opts) => ({ id, label, opts });
const UE = 'Urgência e Emergência', CM = 'Clínica Médica', CG = 'Cirurgia Geral', GO = 'Ginecologia e Obstetrícia', GER = 'Geriatria e Cuidados Paliativos';

const NOVOS = [
  { id: 'asa', nome: 'ASA (estado físico pré-anestésico)', areas: [CM, CG], especialidade: 'Cirurgia Geral',
    desc: 'Classifica o estado físico do paciente antes da anestesia.',
    fields: [O('c', 'Classe', [['ASA I — saudável', 1], ['ASA II — doença sistêmica leve', 2], ['ASA III — doença sistêmica grave', 3],
      ['ASA IV — doença sistêmica grave, ameaça constante à vida', 4], ['ASA V — moribundo, não sobrevive sem a cirurgia', 5], ['ASA VI — morte encefálica, doador de órgãos', 6]])],
    min: 1, max: 6,
    interp: fn(function (s) {
      if (s <= 2) return { nivel: 'ok', t: 'ASA ' + ['I', 'II'][s - 1], c: 'Risco anestésico baixo. Acrescentar "E" se a cirurgia for de emergência.' };
      if (s === 3) return { nivel: 'warn', t: 'ASA III', c: 'Doença sistêmica grave: otimizar antes da cirurgia eletiva. "E" se emergência.' };
      return { nivel: 'bad', t: 'ASA ' + ['IV', 'V', 'VI'][s - 4], c: 'Risco anestésico alto. "E" se emergência.' };
    }),
    ref: 'American Society of Anesthesiologists. ASA Physical Status Classification System (atualização de 2020).' },
  { id: 'ecog', nome: 'ECOG (capacidade funcional)', areas: [CM], especialidade: 'Hematologia e Oncologia',
    desc: 'Descreve a capacidade funcional, usada sobretudo em oncologia.',
    fields: [O('c', 'Situação do paciente', [['0 — Totalmente ativo, sem restrição', 0], ['1 — Restrito para esforço intenso, faz trabalho leve', 1],
      ['2 — Cuida de si, não trabalha; fora do leito > 50% do tempo acordado', 2], ['3 — Cuidado próprio limitado; no leito ou cadeira > 50% do tempo acordado', 3],
      ['4 — Totalmente incapaz; restrito ao leito ou cadeira', 4], ['5 — Óbito', 5]])],
    min: 0, max: 5,
    interp: fn(function (s) {
      if (s <= 1) return { nivel: 'ok', t: 'ECOG ' + s, c: 'Boa capacidade funcional.' };
      if (s === 2) return { nivel: 'warn', t: 'ECOG 2', c: 'Capacidade funcional reduzida.' };
      return { nivel: 'bad', t: 'ECOG ' + s, c: 'Capacidade funcional muito comprometida.' };
    }),
    ref: 'Oken MM et al. Am J Clin Oncol 1982;5:649-55.' },
  { id: 'karnofsky', nome: 'Karnofsky (capacidade funcional)', areas: [CM, GER], especialidade: 'Hematologia e Oncologia',
    desc: 'Escala de 0 a 100 da capacidade funcional.',
    fields: [O('c', 'Situação do paciente', [['100 — Normal, sem queixas', 100], ['90 — Atividade normal, sinais ou sintomas mínimos', 90], ['80 — Atividade normal com esforço', 80],
      ['70 — Cuida de si, incapaz de atividade normal ou trabalho', 70], ['60 — Precisa de ajuda ocasional', 60], ['50 — Precisa de ajuda considerável e cuidados médicos frequentes', 50],
      ['40 — Incapacitado, precisa de cuidados especiais', 40], ['30 — Gravemente incapacitado, internação indicada', 30], ['20 — Muito doente, tratamento de suporte ativo', 20],
      ['10 — Moribundo', 10], ['0 — Óbito', 0]])],
    min: 0, max: 100,
    interp: fn(function (s) {
      if (s >= 80) return { nivel: 'ok', t: 'Karnofsky ' + s, c: 'Capaz de atividade normal.' };
      if (s >= 50) return { nivel: 'warn', t: 'Karnofsky ' + s, c: 'Incapaz de trabalhar; cuida de si em grau variável.' };
      return { nivel: 'bad', t: 'Karnofsky ' + s, c: 'Incapaz de cuidar de si.' };
    }),
    ref: 'Karnofsky DA, Burchenal JH. The clinical evaluation of chemotherapeutic agents in cancer. In: MacLeod CM (ed.). Evaluation of Chemotherapeutic Agents. Columbia Univ Press, 1949:191-205.' },
  { id: 'cfs', nome: 'Escala Clínica de Fragilidade (CFS)', areas: [CM, GER], especialidade: 'Geriatria e Cuidados Paliativos',
    desc: 'Classifica o grau de fragilidade do idoso com base na funcionalidade.',
    fields: [O('c', 'Situação do paciente', [['1 — Muito em forma', 1], ['2 — Em forma', 2], ['3 — Lidando bem (problemas controlados)', 3], ['4 — Vulnerável', 4],
      ['5 — Levemente frágil', 5], ['6 — Moderadamente frágil', 6], ['7 — Gravemente frágil', 7], ['8 — Muito gravemente frágil', 8], ['9 — Doente terminal', 9]])],
    min: 1, max: 9,
    interp: fn(function (s) {
      if (s <= 3) return { nivel: 'ok', t: 'CFS ' + s + ' — não frágil', c: 'Sem fragilidade.' };
      if (s === 4) return { nivel: 'warn', t: 'CFS 4 — vulnerável', c: 'Sem dependência, mas sintomas limitam atividades.' };
      return { nivel: 'bad', t: 'CFS ' + s + ' — frágil', c: 'Fragilidade: considerar na decisão terapêutica e no planejamento de cuidados.' };
    }),
    ref: 'Rockwood K et al. CMAJ 2005;173:489-95.' },
  { id: 'ramsay', nome: 'Ramsay (nível de sedação)', areas: [UE], especialidade: 'Urgência e Emergência',
    desc: 'Avalia o nível de sedação em pacientes sedados.',
    fields: [O('c', 'Resposta do paciente', [['1 — Ansioso, agitado ou inquieto', 1], ['2 — Cooperativo, orientado e tranquilo', 2], ['3 — Responde só a comandos', 3],
      ['4 — Dormindo, resposta rápida a toque glabelar ou som alto', 4], ['5 — Dormindo, resposta lenta a toque glabelar ou som alto', 5], ['6 — Sem resposta', 6]])],
    min: 1, max: 6,
    interp: fn(function (s) {
      if (s === 1) return { nivel: 'warn', t: 'Ramsay 1', c: 'Sedação insuficiente.' };
      if (s <= 4) return { nivel: 'ok', t: 'Ramsay ' + s, c: 'Sedação leve a moderada.' };
      return { nivel: 'bad', t: 'Ramsay ' + s, c: 'Sedação profunda.' };
    }),
    ref: 'Ramsay MA et al. Br Med J 1974;2:656-9.' },
  { id: 'aldrete', nome: 'Aldrete modificado (recuperação pós-anestésica)', areas: [CG], especialidade: 'Cirurgia Geral',
    desc: 'Avalia a recuperação na sala de recuperação pós-anestésica.',
    fields: [O('a', 'Atividade', [['Move os 4 membros', 2], ['Move 2 membros', 1], ['Não move os membros', 0]]),
      O('r', 'Respiração', [['Respira fundo e tosse', 2], ['Dispneia ou respiração limitada', 1], ['Apneia', 0]]),
      O('c', 'Circulação (PA em relação à pré-anestésica)', [['± 20% do nível pré-anestésico', 2], ['± 20 a 49%', 1], ['± 50% ou mais', 0]]),
      O('k', 'Consciência', [['Totalmente acordado', 2], ['Desperta ao chamado', 1], ['Não responde', 0]]),
      O('s', 'Saturação de O₂', [['> 92% em ar ambiente', 2], ['Precisa de O₂ para manter > 90%', 1], ['< 90% mesmo com O₂', 0]])],
    max: 10,
    interp: fn(function (s) {
      if (s >= 9) return { nivel: 'ok', t: 'Aldrete ' + s, c: 'Critério de alta da recuperação pós-anestésica (≥ 9).' };
      return { nivel: 'warn', t: 'Aldrete ' + s, c: 'Manter em observação até atingir ≥ 9.' };
    }),
    ref: 'Aldrete JA. J Clin Anesth 1995;7:89-91.' },
  { id: '4at', nome: '4AT (rastreio de delirium)', areas: [CM, GER], especialidade: 'Geriatria e Cuidados Paliativos',
    desc: 'Rastreio rápido de delirium e déficit cognitivo.',
    fields: [O('a', 'Alerta', [['Normal ou levemente sonolento < 10 s após acordar', 0], ['Claramente alterado', 4]]),
      O('m', 'AMT4 (idade, data de nascimento, local, ano atual)', [['Nenhum erro', 0], ['1 erro', 1], ['2 ou mais erros ou impossível testar', 2]]),
      O('t', 'Atenção (meses do ano em ordem inversa)', [['7 meses ou mais corretos', 0], ['Começa, mas < 7 meses ou recusa', 1], ['Impossível testar', 2]]),
      O('c', 'Mudança aguda ou curso flutuante', [['Não', 0], ['Sim', 4]])],
    max: 12,
    interp: fn(function (s) {
      if (s === 0) return { nivel: 'ok', t: '4AT 0', c: 'Delirium ou déficit cognitivo grave improváveis.' };
      if (s <= 3) return { nivel: 'warn', t: '4AT ' + s, c: 'Possível déficit cognitivo.' };
      return { nivel: 'bad', t: '4AT ' + s, c: 'Possível delirium (± déficit cognitivo): avaliar clinicamente.' };
    }),
    ref: 'Bellelli G et al. Age Ageing 2014;43:496-502.' },
  { id: 'minicog', nome: 'Mini-Cog (rastreio cognitivo)', areas: [CM, GER], especialidade: 'Geriatria e Cuidados Paliativos',
    desc: 'Rastreio cognitivo com evocação de 3 palavras e desenho do relógio.',
    fields: [O('p', 'Palavras evocadas (de 3)', [['0', 0], ['1', 1], ['2', 2], ['3', 3]]), O('r', 'Desenho do relógio', [['Anormal', 0], ['Normal', 2]])],
    max: 5,
    interp: fn(function (s) {
      if (s >= 3) return { nivel: 'ok', t: 'Mini-Cog ' + s, c: 'Rastreio negativo para comprometimento cognitivo.' };
      return { nivel: 'warn', t: 'Mini-Cog ' + s, c: 'Rastreio positivo: avaliação cognitiva completa.' };
    }),
    ref: 'Borson S et al. Int J Geriatr Psychiatry 2000;15:1021-7.' },
  { id: 'charlson', nome: 'Índice de comorbidade de Charlson', areas: [CM], especialidade: 'Geriatria e Cuidados Paliativos',
    desc: 'Soma o peso das comorbidades para estimar o risco de morte.',
    fields: [P('a', 'Infarto do miocárdio prévio'), P('b', 'Insuficiência cardíaca'), P('c', 'Doença vascular periférica'), P('d', 'Doença cerebrovascular'),
      P('e', 'Demência'), P('f', 'Doença pulmonar crônica'), P('g', 'Doença do tecido conjuntivo'), P('h', 'Úlcera péptica'), P('i', 'Doença hepática leve'),
      P('j', 'Diabetes sem lesão de órgão-alvo'), P('k', 'Hemiplegia', 2), P('l', 'Doença renal moderada ou grave', 2), P('m', 'Diabetes com lesão de órgão-alvo', 2),
      P('n', 'Tumor sólido (sem metástase)', 2), P('o', 'Leucemia', 2), P('p', 'Linfoma', 2), P('q', 'Doença hepática moderada ou grave', 3),
      P('r', 'Tumor sólido metastático', 6), P('s', 'Aids', 6)],
    max: 37,
    interp: fn(function (s) {
      if (s === 0) return { nivel: 'ok', t: 'Charlson 0', c: 'Sem comorbidade pontuada.' };
      if (s <= 2) return { nivel: 'warn', t: 'Charlson ' + s, c: 'Comorbidade leve a moderada.' };
      return { nivel: 'bad', t: 'Charlson ' + s, c: 'Carga de comorbidade alta: maior risco de morte em 1 ano na coorte original.' };
    }),
    ref: 'Charlson ME et al. J Chronic Dis 1987;40:373-83.' },
  { id: 'nrs2002', nome: 'NRS-2002 (risco nutricional)', areas: [CM, CG], especialidade: 'Gastroenterologia e Hepatologia',
    desc: 'Rastreio de risco nutricional em pacientes internados.',
    fields: [O('n', 'Estado nutricional prejudicado', [['Ausente', 0], ['Leve: perda > 5% em 3 meses ou ingestão 50-75% da necessidade', 1],
      ['Moderado: perda > 5% em 2 meses, IMC 18,5-20,5 ou ingestão 25-50%', 2], ['Grave: perda > 5% em 1 mês, IMC < 18,5 ou ingestão < 25%', 3]]),
      O('g', 'Gravidade da doença', [['Ausente', 0], ['Leve (fratura de quadril, crônico com complicação, DPOC, hemodiálise, diabetes, câncer)', 1],
      ['Moderada (cirurgia abdominal maior, AVC, pneumonia grave, neoplasia hematológica)', 2], ['Grave (TCE, transplante de medula, UTI com APACHE > 10)', 3]]),
      P('i', 'Idade ≥ 70 anos')],
    max: 7,
    interp: fn(function (s) {
      if (s >= 3) return { nivel: 'bad', t: 'NRS-2002 ' + s, c: 'Em risco nutricional: iniciar plano de terapia nutricional.' };
      return { nivel: 'ok', t: 'NRS-2002 ' + s, c: 'Sem risco no momento: reavaliar semanalmente.' };
    }),
    ref: 'Kondrup J et al. Clin Nutr 2003;22:321-36.' },
  { id: 'sfsr', nome: 'Regra de síncope de São Francisco', areas: [UE, CM], especialidade: 'Cardiologia',
    desc: 'Identifica síncope com risco de desfecho grave em 7 dias.',
    fields: [P('c', 'História de insuficiência cardíaca'), P('h', 'Hematócrito < 30%'), P('e', 'ECG alterado (não sinusal ou alteração nova)'),
      P('s', 'Dispneia'), P('p', 'PA sistólica < 90 mmHg na triagem')],
    max: 5,
    interp: fn(function (s) {
      if (s === 0) return { nivel: 'ok', t: 'Nenhum critério', c: 'Baixo risco de desfecho grave em 7 dias.' };
      return { nivel: 'bad', t: s + ' critério(s)', c: 'Alto risco: investigar e considerar internação.' };
    }),
    ref: 'Quinn JV et al. Ann Emerg Med 2004;43:224-32.' },
  { id: 'boey', nome: 'Boey (úlcera péptica perfurada)', areas: [CG, UE], especialidade: 'Cirurgia Geral',
    desc: 'Estima a mortalidade na úlcera péptica perfurada.',
    fields: [P('c', 'Doença clínica grave associada'), P('s', 'Choque na admissão (PAS < 100 mmHg)'), P('t', 'Perfuração há mais de 24 horas')],
    max: 3,
    interp: fn(function (s) {
      if (s === 0) return { nivel: 'ok', t: 'Boey 0', c: 'Menor mortalidade na série original.' };
      if (s === 1) return { nivel: 'warn', t: 'Boey 1', c: 'Mortalidade intermediária.' };
      return { nivel: 'bad', t: 'Boey ' + s, c: 'Mortalidade alta na série original.' };
    }),
    ref: 'Boey J et al. Ann Surg 1987;205:22-6.' },
  { id: 'mpi', nome: 'Índice de peritonite de Mannheim', areas: [CG], especialidade: 'Cirurgia Geral',
    desc: 'Estima a mortalidade na peritonite.',
    fields: [P('a', 'Idade > 50 anos', 5), P('f', 'Sexo feminino', 5), P('o', 'Falência orgânica', 7), P('m', 'Neoplasia maligna', 4),
      P('d', 'Evolução pré-operatória > 24 horas', 4), P('n', 'Origem não colônica da sepse', 4), P('g', 'Peritonite generalizada (difusa)', 6),
      O('e', 'Exsudato', [['Claro', 0], ['Turvo ou purulento', 6], ['Fecal', 12]])],
    max: 47,
    interp: fn(function (s) {
      if (s <= 20) return { nivel: 'ok', t: 'MPI ' + s, c: 'Menor mortalidade.' };
      if (s <= 29) return { nivel: 'warn', t: 'MPI ' + s, c: 'Mortalidade intermediária.' };
      return { nivel: 'bad', t: 'MPI ' + s, c: 'Mortalidade alta.' };
    }),
    ref: 'Linder MM et al. Chirurg 1987;58:84-92.' },
  { id: 'fisher', nome: 'Fisher (hemorragia subaracnóidea na TC)', areas: [UE], especialidade: 'Neurologia',
    desc: 'Classifica o sangue na TC e o risco de vasoespasmo.',
    fields: [O('c', 'Achado na tomografia', [['1 — Sem sangue detectado', 1], ['2 — Sangue difuso, camadas < 1 mm', 2],
      ['3 — Coágulo localizado ou camada ≥ 1 mm', 3], ['4 — Hemorragia intracerebral ou intraventricular, com ou sem sangue difuso', 4]])],
    min: 1, max: 4,
    interp: fn(function (s) {
      if (s === 3) return { nivel: 'bad', t: 'Fisher 3', c: 'Maior risco de vasoespasmo na série original.' };
      return { nivel: s === 1 ? 'ok' : 'warn', t: 'Fisher ' + s, c: s === 4 ? 'Sangue intraparenquimatoso ou intraventricular.' : 'Menor risco de vasoespasmo.' };
    }),
    ref: 'Fisher CM et al. Neurosurgery 1980;6:1-9.' },
  { id: 'pbf', nome: 'Perfil biofísico fetal (Manning)', areas: [GO], especialidade: 'Ginecologia e Obstetrícia',
    desc: 'Avalia a vitalidade fetal com cardiotocografia e ultrassonografia.',
    fields: [P('c', 'Cardiotocografia reativa', 2), P('r', 'Movimentos respiratórios fetais', 2), P('m', 'Movimentos corporais fetais', 2),
      P('t', 'Tônus fetal', 2), P('l', 'Líquido amniótico normal (bolsão ≥ 2 cm)', 2)],
    max: 10,
    interp: fn(function (s) {
      if (s >= 8) return { nivel: 'ok', t: 'PBF ' + s, c: 'Normal (com líquido normal).' };
      if (s === 6) return { nivel: 'warn', t: 'PBF 6', c: 'Duvidoso: repetir ou avaliar resolução conforme a idade gestacional.' };
      return { nivel: 'bad', t: 'PBF ' + s, c: 'Alterado: considerar resolução da gestação.' };
    }),
    ref: 'Manning FA et al. Am J Obstet Gynecol 1980;136:787-95.' },
];

let n = 0;
for (const e of NOVOS) {
  if (!e.ref || !e.interp) throw new Error('sem referência: ' + e.id);
  if (S.some((x) => x.id === e.id)) { console.log('já existe, pulado:', e.id); continue; }
  S.push(e); n++;
}
fs.writeFileSync(path.join(L.RAIZ, 'dados', cfg.arq), L.formatarArquivo(cfg, S), 'utf8');
console.log('OK', n, 'escore(s) novos; total', S.length);
