// Prescrições ORIGINAIS da v71 — divergências com a fonte brasileira resolvidas pelo Ministério da Saúde
// (decisão do autor em 03/12/2026: "Sim, usar o MS").
//  - Pré-eclâmpsia/eclâmpsia: crise hipertensiva e manutenção pelo Manual de Gestação de Alto Risco (MS, 2022), Quadros 2 e 3
//    (Rede Brasileira de Estudos de Hipertensão na Gravidez). Labetalol sai: o manual diz que não está disponível no Brasil.
//  - Conjuntivite aguda: colírio da conjuntivite bacteriana pelo CAB 28 v. II (2013), Quadro 62.
// Uso: node curadoria/v71-doses-0312.js  (idempotente)
'use strict';
const path = require('path');
const fs = require('fs');
const L = require(path.join(__dirname, '..', 'ferramentas', 'lib_dados'));
const cfg = L.VARS.find((c) => c.v === 'DISEASES');
const D = L.lerDados(cfg);

const TROCAS = [
  ['Pré-eclâmpsia/eclâmpsia',
    '2) PA ≥160/110 mmHg persistente — nifedipino 10 mg VO (repetir 10-20 mg em 20-30 min; não usar sublingual) ou labetalol 20 mg IV (40 e 80 mg a cada 10 min, máx 300 mg) ou hidralazina 5 mg IV (repetir 5-10 mg a cada 20-30 min, máx 20 mg).',
    '2) PA ≥160/110 mmHg persistente — nifedipino 10 mg VO, repetir 10 mg a cada 20 a 30 min se necessário, máx. 30 mg (não usar sublingual); ou hidralazina 5 mg IV (ampola de 20 mg/mL diluída em 19 mL de água destilada = 1 mg/mL), repetir 5 mg a cada 20 min, máx. 30 mg. Reduzir a PA em 15% a 25% na 1ª hora. Labetalol IV: não disponível no Brasil (Manual de Gestação de Alto Risco, MS 2022).'],
  ['Pré-eclâmpsia/eclâmpsia',
    '3) Manutenção — metildopa 250-500 mg VO 8/8h (máx 3 g/dia)',
    '3) Manutenção — metildopa 750 a 2.000 mg/dia VO em 2 a 4 tomadas (MS 2022)'],
  ['Pré-eclâmpsia/eclâmpsia',
    'crise hipertensiva e manutenção nos Quadros 2 e 3 do manual (ver divergências na revisão de 28/11/2026).',
    'crise hipertensiva (nifedipino, hidralazina) e manutenção (metildopa) pelos Quadros 2 e 3 do manual (decisão do autor, 03/12/2026).'],
  ['Conjuntivite aguda',
    'tobramicina 0,3% 1 gota 4-6x/dia (ou ciprofloxacino 0,3% 1 gota 4-6x/dia; ou moxifloxacino 0,5% 1 gota 3x/dia) por 5-7 dias;',
    'tobramicina 0,3% 1 gota 4 a 5 vezes ao dia (ou ciprofloxacino 0,3% 1 gota 4 a 5 vezes ao dia) por 7 dias (CAB 28, Quadro 62); moxifloxacino 0,5% 1 gota 3x/dia é alternativa internacional;'],
];

let n = 0;
for (const [nome, antigo, novo] of TROCAS) {
  const i = D.findIndex((d) => d.nome === nome);
  if (i < 0 || i >= 3226) throw new Error('registro original não encontrado: ' + nome);
  if (D[i].prescricao.includes(novo)) continue;
  if (!D[i].prescricao.includes(antigo)) throw new Error('trecho não encontrado em ' + nome + ': ' + antigo.slice(0, 50));
  D[i].prescricao = D[i].prescricao.replace(antigo, novo); n++;
}
fs.writeFileSync(path.join(L.RAIZ, 'dados', cfg.arq), L.formatarArquivo(cfg, D), 'utf8');
console.log('OK', n, 'trecho(s) trocado(s) pela dose do MS');
