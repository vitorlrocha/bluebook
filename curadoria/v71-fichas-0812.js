// Fichas ORIGINAIS da v71 — danicopana e inotersena conferidas no rótulo FDA (etapa 8 das lacunas, 08/12/2026; mesma decisão
// do autor de 28/11/2026, "conferir no rótulo"). Na primeira rodada o DailyMed devolveu rótulos sem as seções.
// Uso: node curadoria/v71-fichas-0812.js  (idempotente)
'use strict';
const path = require('path');
const fs = require('fs');
const L = require(path.join(__dirname, '..', 'ferramentas', 'lib_dados'));
const cfg = L.VARS.find((c) => c.v === 'SEED_MEDS');
const M = L.lerDados(cfg);
const NOVO = {
  'Danicopana': 'Hemoglobinúria paroxística noturna com hemólise extravascular, associada a ravulizumabe ou eculizumabe: 150 mg VO 3 vezes ao dia, com ou sem alimento; pode subir para 200 mg 3 vezes ao dia conforme a resposta. Vacinar contra bactérias encapsuladas (meningococo A, C, W, Y e B; pneumococo) pelo menos 2 semanas antes (rótulo FDA Voydeya, DailyMed setid ab8d1cbd, conferido em 12/2026; bula brasileira não consultada).',
  'Inotersena': '284 mg SC 1 vez por semana, no mesmo dia da semana; não há dose de ataque. Exames antes do início, durante e até 8 semanas após parar (plaquetas, função renal). Contraindicada com plaquetas < 100.000/µL (rótulo FDA Tegsedi, DailyMed setid 8513207e, conferido em 12/2026; bula brasileira não consultada).',
};
let n = 0;
for (const [nome, pos] of Object.entries(NOVO)) {
  const i = M.findIndex((m) => m.nome === nome);
  if (i < 0 || i >= 1851) throw new Error('ficha original não encontrada: ' + nome);
  if (M[i].posologia === pos) continue;
  if (!/PENDENTE/.test(M[i].posologia)) throw new Error('posologia sem PENDENTE: ' + nome);
  M[i].posologia = pos; n++;
}
fs.writeFileSync(path.join(L.RAIZ, 'dados', cfg.arq), L.formatarArquivo(cfg, M), 'utf8');
console.log('OK', n, 'ficha(s) atualizada(s)');
