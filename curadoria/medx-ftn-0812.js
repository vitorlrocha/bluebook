// Etapa 1 das lacunas (08/12/2026): ajuste renal e hepático pelo Formulário Terapêutico Nacional 2010 (MS/Rename),
// Apêndice C (Fármacos e Hepatopatias) e Apêndice D (Fármacos e Nefropatias). As tabelas foram extraídas do PDF original
// por posição na página (curadoria/fontes/ftn2010-apendices-C-D.json). Só preenche campos vazios do MEDX; formas tópicas,
// oftálmicas e afins ficam de fora (o apêndice trata do uso sistêmico).
// Uso: node curadoria/medx-ftn-0812.js  (idempotente)
'use strict';
const path = require('path');
const fs = require('fs');
const L = require(path.join(__dirname, '..', 'ferramentas', 'lib_dados'));
const cX = L.VARS.find((c) => c.v === 'MEDX'), X = L.lerDados(cX);
const M = L.lerDados(L.VARS.find((c) => c.v === 'SEED_MEDS'));
const T = JSON.parse(fs.readFileSync(path.join(__dirname, 'fontes', 'ftn2010-apendices-C-D.json'), 'utf8'));

const SAL = /^(acetato|cloridrato|dicloridrato|sulfato|besilato|brometo|maleato|fosfato|succinato sodico|succinato|citrato|hemitartarato|tartarato|fumarato|mesilato|isetionato|difosfato|palmitato|metilsulfato|carbonato|gliconato|nitrato|valerato|propionato|dipropionato|enantato|decanoato|cipionato|estolato|estearato|lactato|bromidrato|oxalato|diatrizoato) de /;
const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\(.*?\)/g, ' ')
  .replace(/\b(sodic[oa]|potassic[oa]|monoidratad[oa]|heptaidratad[oa]|di-?hidratad[oa]|de sodio|de potassio|de calcio|de magnesio|de meglumina)\b/g, ' ')
  .replace(/\s+/g, ' ').trim();
const nucleo = (nome) => norm(nome).split(/\s*\+\s*/).map((p) => p.split(/ (?:e|ou) /)[0].trim().replace(SAL, '').trim()).filter(Boolean).sort().join(' + ');
const TOPICO = /creme|pomada|colirio|gel\b|locao|topic|spray|nasal|otolog|vaginal|oftalm|xampu|adesivo|inalat|aerossol|enema|supositorio/;

const indice = {};
for (const m of M) { if (!TOPICO.test(norm(m.nome))) (indice[nucleo(m.nome)] = indice[nucleo(m.nome)] || []).push(m.nome); }
// Nomes do FTN que não casam sozinhos com o nome da ficha (sal ou forma diferente):
const ALIAS = {
  'besilato de anlodipino': ['Anlodipino besilato'], 'maleato de enalapril': ['Enalapril maleato'],
  'valproato de sódio ou ácido valproico': ['Ácido valproico', 'Divalproato de sódio'], 'heparina sódica': ['Heparina não fracionada'],
  'aciclovir aciclovir sódico': ['Aciclovir'], 'fumarato de tenofovir desoproxila': ['Tenofovir (disoproxila)'],
  'cloridrato e fosfato de clindamicina': ['Clindamicina'], 'nitroprusseto de sódio': ['Nitroprussiato de sódio'],
  'gliconato de cálcio': ['Gluconato de cálcio 10%'], 'sulfato ferroso + sulfato ferroso heptaidratado': ['Sulfato ferroso'],
  'palmitato de retinol': ['Vitamina A (retinol)'], 'acetato de betametasona + fosfato dissódico de betametasona': ['Betametasona (injetável)'],
};
let n = 0, casadas = 0; const sem = [];
for (const [campo, chave, rot] of [['hep', 'hep', 'Apêndice C — Fármacos e Hepatopatias'], ['renal', 'ren', 'Apêndice D — Fármacos e Nefropatias']]) {
  for (const row of T[chave]) {
    const ak = Object.keys(ALIAS).find((k) => row.nome === k || row.nome.startsWith(k + ' '));
    const alvo = ak ? ALIAS[ak] : indice[nucleo(row.nome)];
    if (!alvo) { sem.push(campo + ': ' + row.nome); continue; }
    casadas++;
    for (const nome of alvo) {
      const x = X[nome] || (X[nome] = {});
      if (x[campo]) continue;
      x[campo] = row.com.charAt(0).toUpperCase() + row.com.slice(1) + ' (FTN 2010, MS/Rename, ' + rot + ')'; n++;
    }
  }
}
fs.writeFileSync(path.join(L.RAIZ, 'dados', cX.arq), L.formatarArquivo(cX, X), 'utf8');
console.log('OK', n, 'campo(s) preenchido(s);', casadas, 'linhas do FTN casadas;', sem.length, 'sem ficha correspondente');
if (process.argv.includes('--sem')) console.log(sem.join('\n'));
