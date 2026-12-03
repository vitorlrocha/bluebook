// Prescrições ORIGINAIS da v71 — Base brasileira nas 11 que faltavam (decisão do autor: "Conferir e citar fonte").
// A "Base:" vira linha própria com o que foi LIDO nesta revisão; as referências do texto original ficam marcadas como não
// conferidas. Nenhuma dose foi mudada: as divergências com a fonte brasileira estão listadas para o autor (CLAUDE.md).
// Fontes: FTN 2010 (MS/Rename); Protocolos SAMU 192 SAV 2016 (AT4, AC37); CAB 28 v. II (2013, impetigo);
// Manual de Gestação de Alto Risco (MS, 2022), DPP (5.2) e doença trofoblástica (4.5).
// Uso: node curadoria/v71-base-0312.js  (idempotente)
'use strict';
const path = require('path');
const fs = require('fs');
const L = require(path.join(__dirname, '..', 'ferramentas', 'lib_dados'));
const cfg = L.VARS.find((c) => c.v === 'DISEASES');
const D = L.lerDados(cfg);
const OUTRAS = 'Outras referências do texto original (não conferidas nesta revisão): ';
const CIR = 'Base: sem diretriz brasileira específica; doses conferidas no Formulário Terapêutico Nacional 2010 (MS/Rename): ';

const BASES = {
  'Apendicite aguda': ['Base: WSES Jerusalem Guidelines 2020; SBCP/CBC (prática clínica).',
    CIR + 'ceftriaxona 1 a 2 g IV, ciprofloxacino 400 mg IV de 12/12 h e dipirona 1 g IV (máx. 4 g/dia).'],
  'Colecistite aguda': ['Base: Tokyo Guidelines 2018; WSES 2020.',
    CIR + 'ceftriaxona 2 g IV 1 vez ao dia, ciprofloxacino 400 mg IV de 12/12 h e dipirona 1 g IV.'],
  'Obstrução intestinal': ['Base: WSES 2017 (obstrução por aderências), prática clínica.',
    CIR + 'ceftriaxona 2 g IV, dipirona 1 g IV, morfina IV em doses tituladas (FTN: 2,5 a 5 mg IV lento) e cloreto de potássio até 10 mEq/h em veia periférica (FTN: 5 a 10 mEq/h, máx. 40 mEq/h).'],
  'Hérnia inguinal encarcerada': ['Base: HerniaSurge Guidelines 2018; WSES (hérnia encarcerada) 2017.',
    CIR + 'dipirona 1 g IV, morfina IV titulada e clindamicina 900 mg IV (FTN: 0,6 a 2,7 g/dia).'],
  'Abdome agudo perfurativo': ['Base: WSES intra-abdominal infections 2017; Surviving Sepsis Campaign 2021; SIS 2017.',
    CIR + 'ceftriaxona 2 g IV 1 vez ao dia, ciprofloxacino 400 mg IV de 12/12 h, dipirona 1 g IV e morfina IV titulada.'],
  'Pancreatite aguda': ['Base: ACG Guideline 2024; IAP/APA 2013; AGA 2018; Atlanta revisado 2012.',
    CIR + 'ceftriaxona 2 g IV e morfina IV titulada (dipirona: ver divergência na revisão de 03/12/2026).'],
  'Diverticulite aguda': ['Base: WSES 2020; ASCRS 2020; AGA 2021.',
    CIR + 'ceftriaxona 2 g IV 1 vez ao dia, ciprofloxacino 500 mg VO de 12/12 h, sulfametoxazol-trimetoprima 800/160 mg de 12/12 h e dipirona 1 g.'],
  'Politrauma (avaliação inicial)': ['Base: ATLS 10ª ed. (ACS-COT); CRASH-2; Diretriz europeia de trauma 2023.',
    'Base: Ministério da Saúde, Protocolos de Intervenção para o SAMU 192 – Suporte Avançado de Vida, 2ª ed. (2016) — AT4: cristaloide isotônico aquecido, de preferência ringer lactato, com PAS > 80 mmHg (> 90 mmHg no TCE); AC37: analgesia com fentanil ou morfina IV lenta. Ácido tranexâmico, transfusão maciça e fraturas expostas seguem as referências internacionais abaixo.'],
  'Impetigo': ['Base: IDSA 2014 (infecções de pele e partes moles); SBP/SBD.',
    'Base: Ministério da Saúde, Cadernos de Atenção Básica nº 28, v. II (2013), impetigo — mupirocina 3 vezes ao dia após remover as crostas; cefalexina 250 a 500 mg 4 vezes ao dia no adulto e 25 a 50 mg/kg/dia na criança, por 7 dias (preferida se suspeita de estafilococo).'],
  'Descolamento prematuro de placenta': ['Base: FEBRASGO; ACOG; RCOG Green-top 63 (hemorragia anteparto).',
    'Base: Ministério da Saúde, Manual de Gestação de Alto Risco (2022), item 5.2 — reserva de 4 unidades de concentrado de hemácias nos quadros exuberantes; diurese > 30 mL/h; amniotomia; cesárea se feto vivo (IG ≥ 24-26 semanas) com sofrimento e parto previsto para mais de 20 min; via vaginal no óbito fetal com mãe estável (ver divergência da reposição volêmica na revisão de 03/12/2026).'],
  'Mola hidatiforme': ['Base: FIGO 2018; ACOG Practice Bulletin 53 (2004, histórico); ESMO 2013; FEBRASGO.',
    'Base: Ministério da Saúde, Manual de Gestação de Alto Risco (2022), item 4.5 — aspiração a vácuo (manual ou elétrica) com ocitocina iniciada na introdução da cânula; hCG semanal ou quinzenal e, após 3 valores normais (< 5 mUI/mL), mensal; histerectomia com mola in situ se > 40 anos com prole constituída (ver divergências na revisão de 03/12/2026).'],
};

let n = 0;
for (const [nome, [antigo, novo]] of Object.entries(BASES)) {
  const i = D.findIndex((d) => d.nome === nome);
  if (i < 0 || i >= 3226) throw new Error('registro original não encontrado: ' + nome);
  const p = D[i].prescricao;
  if (p.includes(novo)) continue;
  const k = p.indexOf(' ' + antigo);
  if (k < 0) throw new Error('Base antiga não encontrada em ' + nome);
  const orig = antigo.replace(/^Base: /, '');
  D[i].prescricao = p.slice(0, k) + '\n' + novo + '\n' + OUTRAS + orig + p.slice(k + 1 + antigo.length); n++;
}
fs.writeFileSync(path.join(L.RAIZ, 'dados', cfg.arq), L.formatarArquivo(cfg, D), 'utf8');
console.log('OK', n, 'Base(s) reescrita(s)');
