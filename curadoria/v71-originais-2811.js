// Registros ORIGINAIS da v71 — decisões do autor em 28/11/2026 (revisão das pendências pelos critérios de docs/CRITERIOS_FONTES.md).
// 1) Plantão, sepse: hidrocortisona do choque refratário — mantém 2 mg/kg (máx. 100 mg) e cita o SAMU APed17.
// 2) Doenças raras com "Base: ... (PENDENTE)": conferir dose no FTN/bula e a conduta numa fonte aberta; reescrever a Base.
//    Feito só onde a fonte foi lida; as demais continuam PENDENTES (ver CLAUDE.md).
// Cada doença alterada entra em CORRECOES.DISEASES de ferramentas/testar_build.js.
// Uso: node curadoria/v71-originais-2811.js  (idempotente)
'use strict';
const path = require('path');
const fs = require('fs');
const L = require(path.join(__dirname, '..', 'ferramentas', 'lib_dados'));
const salvar = (cfg, v) => fs.writeFileSync(path.join(L.RAIZ, 'dados', cfg.arq), L.formatarArquivo(cfg, v), 'utf8');
let n = 0;

// 1) Plantão
const cPL = L.VARS.find((c) => c.v === 'PLANTAO'), PL = L.lerDados(cPL);
const it = PL.find((p) => p.id === 'sepse').itens[2];
const velho = 'Dose de estresse: PENDENTE DE VERIFICAÇÃO em fonte brasileira (a diretriz pediátrica da Surviving Sepsis Campaign não define dose).';
const novoPL = 'Dose de estresse: 1 a 2 mg/kg IV em bolus, máx. 100 mg (Protocolos SAMU 192 – Suporte Avançado de Vida, 2ª ed., MS, 2016, APed17 — choque séptico refratário).';
if (!/Hidrocortisona/.test(it[0]) || it[2] !== 2 || it[4] !== 100) throw new Error('item do Plantão mudou: ' + JSON.stringify(it));
if (it[6].includes(velho)) { it[6] = it[6].replace(velho, novoPL); n++; } else if (!it[6].includes(novoPL)) throw new Error('texto do Plantão mudou');
salvar(cPL, PL);

// 2) Doenças raras (originais da v71)
const cD = L.VARS.find((c) => c.v === 'DISEASES'), D = L.lerDados(cD);
const TROCAS = [
  ['Síndrome de Cogan', 'Base: ACR; revisões (PENDENTE DE VERIFICAÇÃO).',
    'Base: sem diretriz brasileira; prednisona na dose usual do FTN 2010 (MS/Rename). Ref. internacional: MSD Manual Profissional, Cogan syndrome (revisão 06/2026) — prednisona 1 mg/kg VO 1 vez ao dia, iniciada o quanto antes e mantida por 2 a 6 meses; colírio de prednisolona 1% na ceratite.'],
  ['Síndrome de Liddle', 'Base: Endocrine Society; SBN (PENDENTE DE VERIFICAÇÃO).',
    'Base: sem diretriz brasileira. Ref. internacional: MSD Manual Profissional, Liddle syndrome (revisão 03/2026, atualizado 10/2026) — amilorida 5 a 10 mg VO 1 vez ao dia (ou triantereno 50 a 150 mg VO 2 vezes ao dia); espironolactona não funciona.'],
  ['Síndrome de Crigler-Najjar', 'Base: EASL; sociedades de pediatria (PENDENTE DE VERIFICAÇÃO).',
    'Base: sem diretriz brasileira. Ref. internacional: Rubaltelli et al., Pediatrics 1994 — fenobarbital 5 mg/kg/dia VO por pelo menos 3 semanas distingue o tipo II (bilirrubina cai) do tipo I (não responde); relatos posteriores mantêm 1 a 2 mg/kg/dia.'],
  ['Síndrome de Cronkhite-Canada', 'Base: relatos e séries de casos (PENDENTE DE VERIFICAÇÃO).',
    'Base: sem diretriz brasileira e sem padrão de tratamento estabelecido. Ref. internacional: série do Peking Union Medical College Hospital (World J Gastroenterol 2014; PMC4064099) — prednisona 1 mg/kg/dia por 2 semanas a 1 mês, com redução depois; recaída ao reduzir, com nova remissão ao retomar.'],
];
for (const [nome, antigo, novo] of TROCAS) {
  const i = D.findIndex((x) => x.nome === nome || x.nome.startsWith(nome + ' '));
  if (i < 0 || i >= 3226) throw new Error('registro original não encontrado: ' + nome);
  const d = D[i];
  if (d.prescricao.includes(novo)) continue;
  if (!d.prescricao.includes(antigo)) throw new Error('trecho não encontrado em ' + nome);
  d.prescricao = d.prescricao.replace(antigo, novo); n++;
}
salvar(cD, D);
console.log('OK', n, 'trecho(s) de registros originais atualizados');
