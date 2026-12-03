// Tarja das fichas ORIGINAIS com enquadramento ambíguo ou desatualizado na Portaria SVS/MS 344/1998 — conferido no Anexo I
// atualizado pela RDC Anvisa nº 1.036/2026 (lista vigente na página da Anvisa em 12/2026). Decisão do autor em 03/12/2026:
// "corrija tudo que você acha necessário". Cada ficha alterada entra em CORRECOES.SEED_MEDS de ferramentas/testar_build.js.
// Uso: node curadoria/tarjas-344-0312.js  (idempotente)
'use strict';
const path = require('path');
const fs = require('fs');
const L = require(path.join(__dirname, '..', 'ferramentas', 'lib_dados'));
const cfg = L.VARS.find((c) => c.v === 'SEED_MEDS');
const M = L.lerDados(cfg);

const RDC = 'Portaria 344/98, RDC Anvisa 1.036/2026';
const B1 = `Tarja preta (controlado — Lista B1, Notificação de Receita B, azul; ${RDC})`;
const TRAM = `Tarja vermelha (retenção de receita — Lista A2, adendo 3: Receita de Controle Especial em 2 vias até 100 mg de tramadol por unidade; acima disso, Notificação de Receita A; ${RDC})`;
const FORA = `Tarja vermelha (não consta nas listas de controle especial da ${RDC})`;

const NOVO = {
  'Tramadol': TRAM,
  'Tramadol + Paracetamol': TRAM,
  'Tramadol + Dexcetoprofeno': TRAM,
  'Nalbufina': `Tarja vermelha (retenção de receita — Lista A2, adendo 5: Receita de Controle Especial em 2 vias até 10 mg de nalbufina por unidade; acima disso, Notificação de Receita A; ${RDC})`,
  'Propofol': `Tarja vermelha (uso hospitalar; Lista C1, Receita de Controle Especial em 2 vias; ${RDC})`,
  'Lemborexanto': B1,
  'Lemborexante': B1,
  'Estazolam': B1,
  'Cloridrato de flurazepam': B1,
  'Remimazolam': B1,
  'Escetamina intranasal': B1,
  'Nandrolona (decanoato)': `Tarja vermelha (retenção de receita — Lista C5, anabolizantes, Receita de Controle Especial em 2 vias; ${RDC})`,
  'Suvorexanto': FORA,
  'Daridorexanto': FORA,
  'Zuranolona': FORA,
};

let n = 0;
for (const [nome, tarja] of Object.entries(NOVO)) {
  const i = M.findIndex((m) => m.nome === nome);
  if (i < 0 || i >= 1851) throw new Error('ficha original não encontrada: ' + nome);
  if (M[i].tarja === tarja) continue;
  M[i].tarja = tarja; n++;
}
fs.writeFileSync(path.join(L.RAIZ, 'dados', cfg.arq), L.formatarArquivo(cfg, M), 'utf8');
console.log('OK', n, 'tarja(s) corrigida(s)');

// Segunda rodada (03/12/2026): cruzamento de TODAS as fichas com as listas da RDC 1.036/2026, respeitando os adendos
// (C1 adendos 2 e 7, B1 adendo 16 e C2 adendo 2 dispensam a retenção de loperamida, benzidamina em várias formas,
// carisoprodol e retinoides tópicos — essas fichas ficam como estão, exceto a loperamida, que exige prescrição).
{
  const M2 = L.lerDados(cfg); let m = 0;
  const C1 = (hosp) => `Tarja vermelha (${hosp ? 'uso hospitalar; ' : 'retenção de receita — '}Lista C1, Receita de Controle Especial em 2 vias; ${RDC})`;
  const MAIS = {
    'Loperamida': `Tarja vermelha (venda sob prescrição médica sem retenção de receita — Lista C1, adendo 2; ${RDC})`,
    'Acitretina': `Tarja vermelha (retenção de receita — Lista C2, retinoides sistêmicos; ${RDC})`,
    'Fenfluramina': `Tarja preta (controlado — Lista A3, Notificação de Receita A, amarela; ${RDC})`,
    'Mesterolona': `Tarja vermelha (retenção de receita — Lista C5, anabolizantes, Receita de Controle Especial em 2 vias; ${RDC})`,
    'Secnidazol': 'Tarja vermelha (não consta na lista de antimicrobianos de receita retida da IN Anvisa 360/2025)',
    'Tinidazol': 'Tarja vermelha (não consta na lista de antimicrobianos de receita retida da IN Anvisa 360/2025)',
  };
  for (const nome of ['Celecoxibe', 'Etoricoxibe', 'Naloxona', 'Flumazenil', 'Etomidato', 'Naltrexona', 'Leflunomida', 'Dissulfiram',
    'Ciclopentolato', 'Ribavirina', 'Molnupiravir', 'Miltefosina', 'Cenobamato', 'Estiripentol', 'Levodopa + Carbidopa + Entacapona',
    'Teriflunomida', 'Proximetacaína (colírio)', 'Metilnaltrexona', 'Disopiramida', 'Bupropiona + Naltrexona', 'Dextrometorfano + Bupropiona',
    'Amissulprida', 'Cloridrato de oxibuprocaína', 'Vilazodona']) MAIS[nome] = C1(false);
  for (const nome of ['Dexmedetomidina', 'Parecoxibe', 'Sevoflurano', 'Isoflurano', 'Desflurano', 'Mavacanteno', 'Deutetrabenazina']) MAIS[nome] = C1(true);
  for (const [nome, tarja] of Object.entries(MAIS)) {
    const i = M2.findIndex((x) => x.nome === nome);
    if (i < 0 || i >= 1851) throw new Error('ficha original não encontrada: ' + nome);
    if (M2[i].tarja !== tarja) { M2[i].tarja = tarja; m++; }
  }
  fs.writeFileSync(path.join(L.RAIZ, 'dados', cfg.arq), L.formatarArquivo(cfg, M2), 'utf8');
  console.log('OK', m, 'tarja(s) corrigida(s) na segunda rodada');
}
