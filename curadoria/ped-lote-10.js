// Calculadora pediátrica, lote 10 (08/12/2026; etapa 4 das lacunas). Fonte: Formulário Terapêutico Nacional 2010 (MS/Rename),
// "Esquemas de administração — Crianças" das monografias. Só entram doses em mg/kg com via, frequência e unidade (por dose
// ou por dia) claras no texto; ficaram de fora a ranitidina (retirada do mercado brasileiro), a clofazimina (esquema fixo da
// PQT), o ganciclovir (só em associação), a etionamida e o carbonato de cálcio (texto ambíguo).
// Uso: node curadoria/ped-lote-10.js  (idempotente: acrescenta só o que ainda não existe)
'use strict';
const path = require('path');
const fs = require('fs');
const L = require(path.join(__dirname, '..', 'ferramentas', 'lib_dados'));
const cfg = L.VARS.find((c) => c.v === 'PED_DB');
const P = L.lerDados(cfg);
const REV = 'Conferida em 12/2026 com o Formulário Terapêutico Nacional 2010 (MS/Rename), esquemas de administração para crianças';
const F = 'FTN 2010';
const NOVOS = [
  { k: 'cefalotina', n: 'Cefalotina sódica', v: [{ via: 'EV (infecções por bactérias sensíveis)', d: [80, 160], dd: 100, b: 'dia', f: 4, mxd: 12000, fonte: F, rev: REV,
    ob: 'FTN 2010: 80 a 160 mg/kg/dia EV, divididos a cada 4 a 6 h; dose máxima diária 10 a 12 g.', ap: [] }] },
  { k: 'ciclosporina', n: 'Ciclosporina', nao: ['colirio'], v: [{ via: 'VO (síndrome nefrótica)', d: [6, 6], dd: 6, b: 'dia', f: 2, fonte: F, rev: REV,
    ob: 'FTN 2010: síndrome nefrótica, 6 mg/kg/dia VO em 2 doses; reduzir à menor dose eficaz conforme a função renal. Prescrição pelo especialista; monitorar nível sérico, PA e creatinina.', ap: [] }] },
  { k: 'penicilamina', n: 'Penicilamina', v: [
    { via: 'VO (intoxicação por metais pesados)', d: [20, 40], dd: 30, b: 'dia', f: 3, fonte: F, rev: REV,
      ob: 'FTN 2010: 20 a 40 mg/kg/dia VO em 3 tomadas, 2 h antes ou 3 h depois das refeições, por 1 a 6 meses.', ap: [] },
    { via: 'VO (doença de Wilson)', d: [20, 20], dd: 20, b: 'dia', f: 3, fonte: F, rev: REV,
      ob: 'FTN 2010: doença de Wilson, até 20 mg/kg/dia VO em 3 tomadas, 2 h antes das refeições; dose mínima 500 mg/dia.', ap: [] }] },
  { k: 'piridoxina', n: 'Piridoxina (Vitamina B6)', v: [{ via: 'VO (profilaxia de neurite periférica por fármacos)', d: [1, 2], dd: 1, b: 'dia', f: 1, fonte: F, rev: REV,
    ob: 'FTN 2010: profilaxia da neurite periférica induzida por fármacos (ex.: isoniazida), 1 a 2 mg/kg VO a cada 24 h.', ap: [] }] },
  { k: 'itraconazol', n: 'Itraconazol', v: [
    { via: 'VO (histoplasmose disseminada)', d: [5, 10], dd: 5, b: 'dia', f: 2, fonte: F, rev: REV,
      ob: 'FTN 2010: histoplasmose disseminada, 5 a 10 mg/kg/dia VO divididos a cada 12 h, por 3 meses.', ap: [] },
    { via: 'VO (paracoccidioidomicose)', d: [5, 10], dd: 5, b: 'dia', f: 1, mxd: 400, fonte: F, rev: REV,
      ob: 'FTN 2010: paracoccidioidomicose, 5 a 10 mg/kg/dia VO por 6 a 12 meses; máx. 400 mg/dia; acima de 200 mg, dividir em 2 doses.', ap: [] }] },
];
let n = 0;
for (const e of NOVOS) if (!P.some((x) => x.k === e.k)) { P.push(e); n++; }
fs.writeFileSync(path.join(L.RAIZ, 'dados', cfg.arq), L.formatarArquivo(cfg, P), 'utf8');
console.log('OK', n, 'medicamento(s) novo(s) na calculadora pediátrica; total', P.length);
