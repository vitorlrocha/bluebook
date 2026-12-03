// Prescrições ORIGINAIS da v71 — 7 divergências resolvidas pela fonte brasileira (decisão do autor em 03/12/2026: "Sim, usar o MS").
//  - Cefazolina na profilaxia cirúrgica: 1 g IV (criança 25 mg/kg, máx. 1 g), 30 min antes — FTN 2010.
//  - Metronidazol IV no tratamento: 15 mg/kg de ataque e depois 7,5 mg/kg de 6/6 h no adulto (8/8 h na criança) — FTN 2010.
//    A dose única de profilaxia da apendicite e a via oral da diverticulite não mudam (o FTN não traz esses usos nessa forma).
//  - Dipirona na pancreatite: 1 g IV de 6/6 h, máx. 4 g/dia — FTN 2010.
//  - DPP: cristaloide 1.000 mL, 500 mL em 10 min e o restante em 2 h — Manual de Gestação de Alto Risco (MS, 2022), 5.2.
//  - Mola: critérios de NTG, actinomicina D (indisponível no Brasil) e DIU (contraindicado no seguimento) — MS 2022, 4.5.
// Uso: node curadoria/v71-doses-0312b.js  (idempotente)
'use strict';
const path = require('path');
const fs = require('fs');
const L = require(path.join(__dirname, '..', 'ferramentas', 'lib_dados'));
const cfg = L.VARS.find((c) => c.v === 'DISEASES');
const D = L.lerDados(cfg);
const FTN = 'FTN 2010';
const METRO_AD = `metronidazol IV 15 mg/kg de ataque e depois 7,5 mg/kg de 6/6 h (${FTN})`;
const METRO_CR = `metronidazol IV 15 mg/kg de ataque e depois 7,5 mg/kg de 8/8 h (${FTN})`;

const TROCAS = [
  ['Apendicite aguda', 'Alternativa: cefazolina 2 g (criança 30 mg/kg) + metronidazol', `Alternativa: cefazolina 1 g IV 30 min antes (criança 25 mg/kg, máx. 1 g — ${FTN}) + metronidazol`],
  ['Colecistite aguda', 'ceftriaxona 2 g IV 1x/dia + metronidazol 500 mg IV 8/8h', `ceftriaxona 2 g IV 1x/dia + ${METRO_AD}`],
  ['Colecistite aguda', 'ciprofloxacino 400 mg IV 12/12h + metronidazol 500 mg IV 8/8h (adulto)', `ciprofloxacino 400 mg IV 12/12h + ${METRO_AD} (adulto)`],
  ['Colecistite aguda', 'metronidazol 10 mg/kg/dose 8/8h (máx 500 mg)', METRO_CR],
  ['Obstrução intestinal', 'ceftriaxona 2 g + metronidazol 500 mg IV 8/8h (criança ceftriaxona 50-75 mg/kg/dia + metronidazol 10 mg/kg/dose)',
    `ceftriaxona 2 g + ${METRO_AD} (criança ceftriaxona 50-75 mg/kg/dia + ${METRO_CR})`],
  ['Hérnia inguinal encarcerada', 'cefazolina 2 g IV (criança 30 mg/kg, máx 2 g) 30-60 min antes', `cefazolina 1 g IV (criança 25 mg/kg, máx. 1 g) 30 min antes (${FTN})`],
  ['Hérnia inguinal encarcerada', 'Se ressecção: acrescentar metronidazol 500 mg IV', `Se ressecção: acrescentar ${METRO_AD}`],
  ['Abdome agudo perfurativo', 'ceftriaxona 2 g IV 24/24h + metronidazol 500 mg IV 8/8h', `ceftriaxona 2 g IV 24/24h + ${METRO_AD}`],
  ['Abdome agudo perfurativo', 'ciprofloxacino 400 mg IV 12/12h + metronidazol 500 mg IV 8/8h (adulto)', `ciprofloxacino 400 mg IV 12/12h + ${METRO_AD} (adulto)`],
  ['Pancreatite aguda', 'dipirona 1-2 g IV 6/6h', `dipirona 1 g IV 6/6h (máx. 4 g/dia — ${FTN})`],
  ['Pancreatite aguda', 'ceftriaxona 2 g + metronidazol 500 mg IV 8/8h)', `ceftriaxona 2 g + ${METRO_AD})`],
  ['Pancreatite aguda', 'ceftriaxona 2 g IV e morfina IV titulada (dipirona: ver divergência na revisão de 03/12/2026).', 'ceftriaxona 2 g IV, metronidazol IV, dipirona 1 g IV (máx. 4 g/dia) e morfina IV titulada.'],
  ['Diverticulite aguda', 'ceftriaxona 2 g IV 24/24h + metronidazol 500 mg IV 8/8h', `ceftriaxona 2 g IV 24/24h + ${METRO_AD}`],
  ['Descolamento prematuro de placenta', 'Ringer lactato 1-2 L em bolus', 'cristaloide 1.000 mL, os primeiros 500 mL em 10 min e o restante em 2 h (MS 2022)'],
  ['Descolamento prematuro de placenta', ' (ver divergência da reposição volêmica na revisão de 03/12/2026).', '.'],
  ['Mola hidatiforme', 'DIU só após beta-hCG indetectável.', 'DIU contraindicado durante o seguimento pós-molar (MS 2022).'],
  ['Mola hidatiforme', '(platô em 3 dosagens, aumento >10%, persistência >6 meses ou metástases)',
    '(MS 2022: hCG em platô — variação < 10% — em 4 dosagens ao longo de 3 semanas, nos dias 1, 7, 14 e 21; ou aumento ≥ 10% em 3 dosagens seguidas ao longo de 2 semanas; ou coriocarcinoma na histologia)'],
  ['Mola hidatiforme', ' ou actinomicina D 1,25 mg/m2 IV a cada 2 semanas', ' (actinomicina D: indisponível no Brasil, MS 2022)'],
  ['Mola hidatiforme', ' (ver divergências na revisão de 03/12/2026).', '.'],
];

let n = 0;
for (const [nome, antigo, novo] of TROCAS) {
  const i = D.findIndex((d) => d.nome === nome);
  if (i < 0 || i >= 3226) throw new Error('registro original não encontrado: ' + nome);
  if (D[i].prescricao.includes(novo) && !D[i].prescricao.includes(antigo)) continue;
  if (!D[i].prescricao.includes(antigo)) throw new Error('trecho não encontrado em ' + nome + ': ' + antigo.slice(0, 60));
  D[i].prescricao = D[i].prescricao.replace(antigo, novo); n++;
}
fs.writeFileSync(path.join(L.RAIZ, 'dados', cfg.arq), L.formatarArquivo(cfg, D), 'utf8');
console.log('OK', n, 'trecho(s) trocado(s) pela fonte brasileira');
