// Etapa 3 das lacunas (08/12/2026): interações específicas por par de medicamentos, da seção "Interações de medicamentos" das
// monografias do Formulário Terapêutico Nacional 2010 (MS/Rename), extraídas do PDF (curadoria/fontes/ftn2010-interacoes.json).
// Grava MEDX.int = { fonte, l: [{ n: [nomes normalizados do outro fármaco], e: efeito }] } nas fichas sistêmicas correspondentes.
// A aba Prescrição cruza esses pares além das regras por classe (src/app.js, rxAnalysis).
// Uso: node curadoria/medx-interacoes-0812.js  (idempotente)
'use strict';
const path = require('path');
const fs = require('fs');
const L = require(path.join(__dirname, '..', 'ferramentas', 'lib_dados'));
const cX = L.VARS.find((c) => c.v === 'MEDX'), X = L.lerDados(cX);
const M = L.lerDados(L.VARS.find((c) => c.v === 'SEED_MEDS'));
const T = JSON.parse(fs.readFileSync(path.join(__dirname, 'fontes', 'ftn2010-interacoes.json'), 'utf8'));
const FONTE = 'FTN 2010, MS/Rename — interações de medicamentos';

const SAL = /^(acetato|cloridrato|dicloridrato|sulfato|besilato|brometo|maleato|fosfato|succinato sodico|succinato|citrato|hemitartarato|tartarato|fumarato|mesilato|isetionato|difosfato|palmitato|metilsulfato|carbonato|gliconato|nitrato|valerato|propionato|dipropionato|enantato|decanoato|cipionato|estolato|estearato|lactato|bromidrato|oxalato|diatrizoato) de /;
const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\(.*?\)/g, ' ')
  .replace(/\b(sodic[oa]|potassic[oa]|monoidratad[oa]|heptaidratad[oa]|di-?hidratad[oa]|de sodio|de potassio|de calcio|de magnesio|de meglumina)\b/g, ' ')
  .replace(/\s+/g, ' ').trim();
const nucleo = (nome) => norm(nome).split(/\s*\+\s*/).map((p) => p.split(/ (?:e|ou) /)[0].trim().replace(SAL, '').trim()).filter(Boolean).sort().join(' + ');
const TOPICO = /creme|pomada|colirio|gel\b|locao|topic|spray|nasal|otolog|vaginal|oftalm|xampu|adesivo|inalat|aerossol|enema|supositorio/;
const ALIAS = { 'besilato de anlodipino': ['Anlodipino besilato'], 'maleato de enalapril': ['Enalapril maleato'],
  'heparina sódica': ['Heparina não fracionada'], 'fumarato de tenofovir desoproxila': ['Tenofovir (disoproxila)'] };

const indice = {};
for (const m of M) if (!TOPICO.test(norm(m.nome))) (indice[nucleo(m.nome)] = indice[nucleo(m.nome)] || []).push(m.nome);
let n = 0; const sem = [];
for (const [tit, lista] of Object.entries(T)) {
  const alvo = ALIAS[tit] || indice[nucleo(tit)];
  if (!alvo) { sem.push(tit); continue; }
  const l = lista.map((x) => ({ n: x.n, e: x.e.charAt(0).toUpperCase() + x.e.slice(1) }));
  for (const nome of alvo) {
    const x = X[nome] || (X[nome] = {});
    if (x.int) continue;
    x.int = { fonte: FONTE, l }; n++;
  }
}
fs.writeFileSync(path.join(L.RAIZ, 'dados', cX.arq), L.formatarArquivo(cX, X), 'utf8');
console.log('OK', n, 'ficha(s) com interações por par;', sem.length, 'monografias sem ficha correspondente');
