// Prescrições ORIGINAIS da v71 cuja "Base:" estava no meio da linha e citava fontes internacionais (o relatório não a
// encontrava). Decisão do autor (28/11/2026): "Conferir e citar fonte brasileira; divergências vêm para o autor".
// Aqui: a Base vira linha própria com a fonte brasileira LIDA nesta revisão; as referências do texto original ficam numa
// linha separada, marcadas como não conferidas. Nenhuma dose foi mudada (as divergências estão na lista para o autor).
// Feito: Desnutrição grave (SAM), Pré-eclâmpsia/eclâmpsia, Gravidez ectópica, Hemorragia pós-parto, Conjuntivite aguda.
// Uso: node curadoria/v71-base-2811.js  (idempotente)
'use strict';
const path = require('path');
const fs = require('fs');
const L = require(path.join(__dirname, '..', 'ferramentas', 'lib_dados'));
const cfg = L.VARS.find((c) => c.v === 'DISEASES');
const D = L.lerDados(cfg);
const OUTRAS = 'Outras referências do texto original (não conferidas nesta revisão): ';

const BASES = {
  'Desnutrição grave (SAM)': ['Base: OMS 2013 (Guideline: updates on management of severe acute malnutrition); Manual MS Atendimento à criança com desnutrição grave.',
    'Base: Ministério da Saúde, Manual de Atendimento da Criança com Desnutrição Grave em Nível Hospitalar (2005) — conferidos: glicose 10% 5 mL/kg na hipoglicemia, 15 mL/kg em 1 h no choque, ampicilina 50 mg/kg, vitamina A por idade, ácido fólico 5 mg e depois 1 mg/dia, potássio 3-4 mmol/kg/dia e magnésio 0,4-0,6 mmol/kg/dia.\n' + OUTRAS + 'OMS 2013 (Guideline: updates on management of severe acute malnutrition).'],
  'Pré-eclâmpsia/eclâmpsia': ['Base: FEBRASGO; OMS 2011; ACOG Practice Bulletin 222 (2020).',
    'Base: Ministério da Saúde, Manual de Gestação de Alto Risco (2022), cap. 11 — sulfato de magnésio (Zuspan: 4 g IV em 5-10 min + 1-2 g/h; Pritchard: 4 g IV + 10 g IM) conferido; crise hipertensiva e manutenção nos Quadros 2 e 3 do manual (ver divergências na revisão de 28/11/2026).\n' + OUTRAS + 'FEBRASGO; OMS 2011; ACOG Practice Bulletin 222 (2020).'],
  'Gravidez ectópica': ['Base: ACOG Practice Bulletin 193 (2018); ESHRE 2022; FEBRASGO.',
    'Base: Ministério da Saúde, Manual de Gestação de Alto Risco (2022) — metotrexato 50 mg/m² IM em dose única e imunoglobulina anti-D na paciente Rh negativo conferidos.\n' + OUTRAS + 'ACOG Practice Bulletin 193 (2018); ESHRE 2022; FEBRASGO.'],
  'Hemorragia pós-parto': ['Base: OMS 2017 (recomendações HPP); FEBRASGO; ACOG Practice Bulletin 183 (2017).',
    'Base: OPAS/Ministério da Saúde, Recomendações assistenciais para prevenção, diagnóstico e tratamento da hemorragia obstétrica (2018), resumidas por IFF/Fiocruz, Portal de Boas Práticas, Hemorragia pós-parto (revisão 2025) — conferidos: ocitocina 10 UI IM na profilaxia; ácido tranexâmico 1 g IV em 10 min nas primeiras 3 h, repetido se o sangramento persistir após 30 min; misoprostol 800 mcg sublingual.\n' + OUTRAS + 'OMS 2017 (recomendações HPP); FEBRASGO; ACOG Practice Bulletin 183 (2017).'],
  'Conjuntivite aguda': ['Base: AAO Preferred Practice Pattern 2018/2023; SBP.',
    'Base: Ministério da Saúde, Cadernos de Atenção Básica nº 28, v. II (2013), Quadro 62 — bacteriana: colírio de tobramicina, ofloxacina ou ciprofloxacina 4 a 5 vezes ao dia por 7 dias; alérgica: cromoglicato 2% ou 4% de 8/8 h por 14 dias ou olopatadina 0,1% de 12/12 h.\n' + OUTRAS + 'AAO Preferred Practice Pattern 2018/2023; SBP.'],
};

let n = 0;
for (const [nome, [antigo, novo]] of Object.entries(BASES)) {
  const i = D.findIndex((d) => d.nome === nome);
  if (i < 0 || i >= 3226) throw new Error('registro original não encontrado: ' + nome);
  const p = D[i].prescricao;
  if (p.includes(novo)) continue;
  const k = p.indexOf(' ' + antigo);
  if (k < 0) throw new Error('Base antiga não encontrada em ' + nome);
  D[i].prescricao = p.slice(0, k) + '\n' + novo + p.slice(k + 1 + antigo.length); n++;
}
fs.writeFileSync(path.join(L.RAIZ, 'dados', cfg.arq), L.formatarArquivo(cfg, D), 'utf8');
console.log('OK', n, 'Base(s) reescrita(s)');
