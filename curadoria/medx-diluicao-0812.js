// Etapa 2 das lacunas (08/12/2026): diluição, reconstituição, compatibilidade e estabilidade de injetáveis pelo Formulário
// Terapêutico Nacional 2010 (MS/Rename), seção "Aspectos farmacêuticos" e "Administração" das monografias de produtos
// injetáveis (extraídas do PDF: curadoria/fontes/ftn2010-diluicao.json). Grava o campo MEDX.dil só em fichas com forma
// injetável e só se estiver vazio.
// Uso: node curadoria/medx-diluicao-0812.js  (idempotente)
'use strict';
const path = require('path');
const fs = require('fs');
const L = require(path.join(__dirname, '..', 'ferramentas', 'lib_dados'));
const cX = L.VARS.find((c) => c.v === 'MEDX'), X = L.lerDados(cX);
const M = L.lerDados(L.VARS.find((c) => c.v === 'SEED_MEDS'));
const T = JSON.parse(fs.readFileSync(path.join(__dirname, 'fontes', 'ftn2010-diluicao.json'), 'utf8'));

const SAL = /^(acetato|cloridrato|dicloridrato|sulfato|besilato|brometo|maleato|fosfato|succinato sodico|succinato|citrato|hemitartarato|tartarato|fumarato|mesilato|isetionato|difosfato|palmitato|metilsulfato|carbonato|gliconato|nitrato|valerato|propionato|dipropionato|enantato|decanoato|cipionato|estolato|estearato|lactato|bromidrato|oxalato|diatrizoato) de /;
const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\(.*?\)/g, ' ')
  .replace(/\b(sodic[oa]|potassic[oa]|monoidratad[oa]|heptaidratad[oa]|di-?hidratad[oa]|de sodio|de potassio|de calcio|de magnesio|de meglumina)\b/g, ' ')
  .replace(/\s+/g, ' ').trim();
const nucleo = (nome) => norm(nome).split(/\s*\+\s*/).map((p) => p.split(/ (?:e|ou) /)[0].trim().replace(SAL, '').trim()).filter(Boolean).sort().join(' + ');
const INJ = /injet|ampola|frasco|EV\b|IV\b|IM\b|intraven|intramusc|infus/i;
const ALIAS = { 'heparina sódica': ['Heparina não fracionada'], 'gliconato de cálcio': ['Gluconato de cálcio 10%'], 'nitroprusseto de sódio': ['Nitroprussiato de sódio'] };

const indice = {};
for (const m of M) if (INJ.test((m.via || '') + ' ' + (m.apresentacoes || '') + ' ' + m.nome)) (indice[nucleo(m.nome)] = indice[nucleo(m.nome)] || []).push(m.nome);
let n = 0; const sem = [];
for (const row of T) {
  const alvo = ALIAS[row.nome] || indice[nucleo(row.nome)];
  if (!alvo) { sem.push(row.nome); continue; }
  for (const nome of alvo) {
    const x = X[nome] || (X[nome] = {});
    if (x.dil) continue;
    x.dil = row.dil + ' (FTN 2010, MS/Rename — aspectos farmacêuticos; conferir também a bula do produto usado)'; n++;
  }
}
fs.writeFileSync(path.join(L.RAIZ, 'dados', cX.arq), L.formatarArquivo(cX, X), 'utf8');
console.log('OK', n, 'ficha(s) com diluição;', sem.length, 'monografias sem ficha injetável correspondente');
if (process.argv.includes('--sem')) console.log(sem.join(' | '));
