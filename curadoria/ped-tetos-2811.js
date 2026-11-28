// Calculadora pediátrica — tetos e número de tomadas que o rótulo não fixa (decisão do autor, 28/11/2026: "Tetos da calculadora").
// Regra (docs/CRITERIOS_FONTES.md, seções 3 e 5): quando o rótulo não fixa teto em mg, o texto passa a dizer isso e a regra
// geral "não passar da dose usual do adulto"; quando não fixa o número de tomadas, diz isso e mantém o número usado.
// Não mexe em: teto da GINA de 2 a 5 anos, captopril, metformina, durações, idade mínima, faixas de peso de tabela da bula
// e doses de anticorpos/biológicos — continuam PENDENTES (precisam de fonte específica).
// Uso: node curadoria/ped-tetos-2811.js  (idempotente)
'use strict';
const path = require('path');
const fs = require('fs');
const L = require(path.join(__dirname, '..', 'ferramentas', 'lib_dados'));
const cfg = L.VARS.find((c) => c.v === 'PED_DB');
const P = L.lerDados(cfg);

const TETO = 'o rótulo não fixa teto pediátrico; não passar da dose usual do adulto';
const regras = [
  [/Dose máxima em (mg|mcg): PENDENTE DE VERIFICAÇÃO(?: \([^)]*\))?\./g, (m, u) => `Dose máxima em ${u}: ${TETO}.`],
  [/Teto(?: diário| semanal| em mg| diário em mg)?: PENDENTE DE VERIFICAÇÃO\./g, `Teto: ${TETO}.`],
  [/Número de tomadas: PENDENTE DE VERIFICAÇÃO \(aqui ([^)]*)\)/g, 'Número de tomadas: o rótulo não fixa (aqui $1)'],
  [/número de tomadas: PENDENTE DE VERIFICAÇÃO\)/g, 'número de tomadas: o rótulo não fixa)'],
];

let n = 0;
for (const e of P) {
  for (const v of e.v) {
    if (typeof v.ob !== 'string') continue;
    let s = v.ob;
    for (const [re, novo] of regras) s = s.replace(re, novo);
    if (s !== v.ob) {
      v.ob = s;
      if (!/não fixados pelo rótulo padronizado/.test(v.rev)) v.rev += '. Texto de teto/tomadas não fixados pelo rótulo padronizado em 28/11/2026 (decisão do autor; docs/CRITERIOS_FONTES.md)';
      n++;
    }
  }
}
fs.writeFileSync(path.join(L.RAIZ, 'dados', cfg.arq), L.formatarArquivo(cfg, P), 'utf8');
console.log('OK', n, 'via(s) da calculadora atualizadas');
