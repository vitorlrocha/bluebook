// Plantão — lote 01 (etapa 6 das lacunas, 08/12/2026). Protocolos pediátricos novos com as doses por kg dos Protocolos de
// Intervenção para o SAMU 192 – Suporte Avançado de Vida, 2ª ed. (MS, 2016), lidas no PDF original: APed19 (laringotraqueíte),
// APed28 (vômitos), APed30 (manejo da dor) e APed31 (sedação e antídotos). Só acrescenta no fim.
// Item: [nome, via, dose por kg (ou null), unidade, dose máxima, concentração por mL (0 = sem cálculo de volume), observação,
//        dose mínima, faixas fixas por peso [[peso até, dose]]].
// Uso: node curadoria/plantao-lote-01.js
'use strict';
const path = require('path');
const fs = require('fs');
const L = require(path.join(__dirname, '..', 'ferramentas', 'lib_dados'));
const cfg = L.VARS.find((c) => c.v === 'PLANTAO');
const PL = L.lerDados(cfg);
const SAMU = 'Protocolos de Intervenção para o SAMU 192 – Suporte Avançado de Vida, 2ª ed., MS, 2016';

const NOVOS = [
  { id: 'crupe', nome: 'Laringotraqueíte aguda (crupe)', grupo: 'Emergências clínicas', fonte: SAMU + ' (APed19)', itens: [
    ['Dexametasona (sintomas leves)', 'IM', 0.3, 'mg', 10, 4, 'Dose única. Apresentação 4 mg/mL (0,075 mL/kg).'],
    ['Dexametasona (moderado/grave ou manipulação prévia da via aérea)', 'IM', 0.6, 'mg', 10, 4, 'Dose única (0,15 mL/kg).'],
    ['Epinefrina 1:1.000 (moderado/grave)', 'Nebulização', null, 'mL', 0, 0, '5 mL (5 ampolas) sem diluir. Efeito rebote em 2-4 h: observar por pelo menos 4 h; pode repetir. Cautela na obstrução da via de saída do VE (ex.: tetralogia de Fallot).', 0, [[9999, 5]]],
  ] },
  { id: 'vomito', nome: 'Vômitos incoercíveis na criança', grupo: 'Emergências clínicas', fonte: SAMU + ' (APed28)', itens: [
    ['Cristaloide (desidratação)', 'EV em 1 h', 50, 'mL', 0, 0, 'Repetir se persistirem sinais de desidratação. No choque: 20 mL/kg em 5-20 min, repetir enquanto houver choque.'],
    ['Ondansetrona', 'EV lento (2-5 min)', 0.1, 'mg', 4, 2, 'Até 40 kg: 0,1 mg/kg; acima de 40 kg: 4 mg. Apresentação 2 mg/mL.'],
    ['Dimenidrinato (apresentação para uso EV)', 'EV lento (2-5 min)', 1, 'mg', 30, 3, 'Máx. 30 mg (1 ampola de 10 mL).'],
  ] },
  { id: 'dor', nome: 'Analgesia na criança (dor aguda)', grupo: 'Emergências clínicas', fonte: SAMU + ' (APed30)', itens: [
    ['Dipirona', 'EV/IM ou VO', 15, 'mg', 1000, 500, '10-15 mg/kg/dose de 6/6 h. VO: 0,5 gota/kg (gota = 25 mg).'],
    ['Paracetamol', 'VO', 15, 'mg', 0, 200, '10-15 mg/kg/dose de 4/4 ou 6/6 h; não passar de 75 mg/kg/dia. Gotas 200 mg/mL (1 gota/kg).'],
    ['Ibuprofeno', 'VO', 10, 'mg', 200, 50, '5-10 mg/kg/dose de 6/6 ou 8/8 h; máx. 200 mg/dose. Solução 50 mg/mL.'],
    ['Cetorolaco', 'EV/IM', 0.5, 'mg', 30, 30, '0,2-1 mg/kg/dose de 6/6 h; máx. 30 mg/dose. EV em no mínimo 15 s.'],
    ['Tramadol (dor moderada)', 'EV/IM', 1, 'mg', 100, 50, '1 mg/kg/dose de 6/6 h; EV diluído em 20-30 min.'],
    ['Morfina (dor intensa)', 'EV/IM', 0.1, 'mg', 10, 10, '0,1-0,15 mg/kg/dose de 2/2 ou 4/4 h. Antídoto: naloxona.'],
    ['Fentanil (dor intensa)', 'EV lento (≥ 1 min)', 1, 'mcg', 100, 50, '1-2 mcg/kg/dose de 2/2 h. Infusão rápida pode causar rigidez torácica.'],
  ] },
  { id: 'sedacao', nome: 'Sedação na criança e antídotos', grupo: 'Emergências clínicas', fonte: SAMU + ' (APed31)', itens: [
    ['Midazolam', 'EV/IO/IM', 0.2, 'mg', 10, 5, '0,2-0,3 mg/kg/dose; intranasal 0,4-0,5 mg/kg. Contraindicado na instabilidade hemodinâmica. Infundir lentamente.'],
    ['Diazepam (não é 1ª escolha)', 'EV', 0.1, 'mg', 10, 5, '0,1-0,3 mg/kg/dose; sedação prolongada.'],
    ['Etomidato (sequência rápida, trauma)', 'EV', 0.3, 'mg', 10, 2, '0,2-0,4 mg/kg; ampola 2 mg/mL. Não usar na suspeita de choque séptico.'],
    ['Fentanil', 'EV lento', 1, 'mcg', 100, 50, '1-2 mcg/kg/dose, infusão lenta de 1 mcg/kg/min.'],
    ['Naloxona (overdose de opioide)', 'EV/IO/IM/SC', 0.01, 'mg', 0, 0.4, 'Reversão após uso terapêutico: 0,005-0,01 mg/kg a cada 2-3 min. Overdose: 0,01 mg/kg e depois 0,1 mg/kg se não houver resposta. Ampola 0,4 mg/mL.'],
    ['Flumazenil (benzodiazepínico)', 'EV em 15 s', 0.01, 'mg', 0.2, 0.1, '0,01-0,02 mg/kg/dose (máx. 0,2 mg); repetir 0,01 mg/kg a cada 60 s até 0,05 mg/kg ou 1 mg no total. Cuidado em epilépticos.'],
  ] },
];
let n = 0;
for (const e of NOVOS) { if (!e.fonte) throw new Error('sem fonte: ' + e.id); if (!PL.some((x) => x.id === e.id)) { PL.push(e); n++; } }
fs.writeFileSync(path.join(L.RAIZ, 'dados', cfg.arq), L.formatarArquivo(cfg, PL), 'utf8');
console.log('OK', n, 'protocolo(s) novo(s) no Plantão; total', PL.length);
