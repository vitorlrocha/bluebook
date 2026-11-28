// Fichas ORIGINAIS da v71 (oncológicos e remédios raros) — decisão do autor em 28/11/2026: "Conferir no rótulo e na CMED".
// Fonte: rótulos FDA no DailyMed (NLM/NIH), lidos nesta revisão (nível E de docs/CRITERIOS_FONTES.md: a bula brasileira
// não estava acessível). A lista CMED não foi baixada nesta rodada: "sem registro" só onde o texto original já dizia isso.
// Ficam PENDENTES: danicopana e inotersena (rótulo baixado veio sem as seções), benzoilmetronidazol, metildigoxina,
// deslanosídeo e somatostatina (sem rótulo FDA; precisam da bula Anvisa).
// Cada ficha alterada entra em CORRECOES.SEED_MEDS de ferramentas/testar_build.js.
// Uso: node curadoria/v71-fichas-2811.js  (idempotente)
'use strict';
const path = require('path');
const fs = require('fs');
const L = require(path.join(__dirname, '..', 'ferramentas', 'lib_dados'));
const cfg = L.VARS.find((c) => c.v === 'SEED_MEDS');
const M = L.lerDados(cfg);
const R = (nome, setid) => `rótulo FDA ${nome}, DailyMed setid ${setid}, conferido em 11/2026; bula brasileira não consultada`;

const NOVO = {
  'Pacritinibe': { posologia: `200 mg VO 2 vezes ao dia, com ou sem alimento; engolir a cápsula inteira (${R('Vonjo', '4b5ab444')}).` },
  'Momelotinibe': { posologia: `200 mg VO 1 vez ao dia, com ou sem alimento; insuficiência hepática grave (Child-Pugh C): iniciar com 150 mg 1 vez ao dia (${R('Ojjaara', '4a672fd1')}).` },
  'Inluntestrante': { posologia: `400 mg VO 1 vez ao dia, em jejum (2 h antes ou 1 h depois de comer), em pacientes com mutação de ESR1; insuficiência hepática moderada ou grave: 200 mg 1 vez ao dia (${R('Inluriyo', '5bc172e4')}).` },
  'Tiotepa': {
    apresentacoes: 'Pó liofilizado para solução injetável, frasco-ampola de 15 mg (rótulo FDA; apresentação no Brasil: conferir na bula Anvisa).',
    posologia: `Talassemia beta classe 3 (criança, condicionamento para TCTH alogênico): 5 mg/kg EV 2 vezes, com cerca de 12 h de intervalo, no dia −6, com bussulfano e ciclofosfamida em altas doses. Adenocarcinoma de mama ou ovário: 0,3 a 0,4 mg/kg EV. Derrames malignos: 0,6 a 0,8 mg/kg intracavitário. Carcinoma papilífero superficial de bexiga: 60 mg em 30 a 60 mL de SF por cateter vesical (${R('tiotepa', 'b3b21d90')}). Outros esquemas: protocolo institucional.`,
  },
  'Trabectedina': { apresentacoes: 'Pó liofilizado para solução injetável, frasco-ampola de 1 mg (rótulo FDA Yondelis, DailyMed setid 472bd78e; apresentação no Brasil: conferir na bula Anvisa).' },
  'Remimazolam': { posologia: `Sedação em procedimentos, adulto: 5 mg EV em 1 min; doses suplementares de 2,5 mg EV em 15 s, com pelo menos 2 min entre elas. ASA III-IV: 2,5 a 5 mg em 1 min e suplementos de 1,25 a 2,5 mg. Titular pelo efeito, com monitoração respiratória contínua (${R('Byfavo', '4e1838f2')}).` },
  'Fezolinetante': {
    referencias: 'Sem registro no Brasil (lista CMED 10/2026). Nos EUA: Veozah.',
    apresentacoes: 'Comprimido revestido de 45 mg (rótulo FDA Veozah, DailyMed setid cae9f798).',
  },
  'Odevixibate': { posologia: `Colestase intra-hepática familiar progressiva (≥ 3 meses): 40 mcg/kg VO 1 vez ao dia pela manhã, com refeição; sem melhora do prurido em 3 meses, subir de 40 em 40 mcg/kg até 120 mcg/kg/dia (máx. 6 mg/dia). Síndrome de Alagille (≥ 12 meses): 120 mcg/kg VO 1 vez ao dia (${R('Bylvay', '0935cd31')}).` },
  'Maralixibate': { posologia: `Síndrome de Alagille: iniciar com 190 mcg/kg VO 1 vez ao dia, 30 min antes da refeição da manhã, e subir para 380 mcg/kg/dia após 1 semana, se tolerado (máx. 28,5 mg/dia na solução e 30 mg/dia nos comprimidos). Colestase intra-hepática familiar progressiva: iniciar com 285 mcg/kg 1 vez ao dia e subir até 570 mcg/kg 2 vezes ao dia. Solução de 9,5 mg/mL para Alagille e de 19 mg/mL para PFIC; comprimidos a partir de 25 kg (${R('Livmarli', '64000394')}).` },
  'Fitusirana': { posologia: `Início: 50 mg SC a cada 2 meses; não iniciar se a atividade de antitrombina for < 60%; ajustar dose e intervalo para manter a antitrombina entre 15% e 35%, sob supervisão de especialista em hemofilia (${R('Qfitlia', '6dd2f8ac')}).` },
  'Estavudina': { apresentacoes: 'Cápsulas de 15, 20, 30 e 40 mg (rótulo FDA, DailyMed setid 7501de1e; uso restrito e em desuso; apresentação no Brasil: conferir na bula Anvisa).' },
  'Fruquintinibe': {
    referencias: 'Sem registro no Brasil (lista CMED 10/2026). Nos EUA: Fruzaqla.',
    apresentacoes: 'Cápsulas de 1 mg e 5 mg (rótulo FDA Fruzaqla, DailyMed setid 186d786e).',
  },
  'Glofitamabe': {
    posologia: `Só por infusão EV, em local preparado para síndrome de liberação de citocinas. Pré-tratamento: obinutuzumabe 1.000 mg EV 7 dias antes (ciclo 1, dia 1). Ciclo de 21 dias: 2,5 mg no dia 8 e 10 mg no dia 15 do ciclo 1 (escalonamento); 30 mg no dia 1 dos ciclos 2 a 12. Internar para a dose de 2,5 mg. Pré-medicação conforme o rótulo (${R('Columvi', '3516e753')}).`,
    contraindicacoes: 'Nenhuma contraindicação no rótulo FDA (Columvi).',
    interacoes: 'A liberação de citocinas pode suprimir enzimas CYP e aumentar a exposição de substratos de janela estreita, sobretudo após a 1ª dose (ciclo 1, dia 8), até 14 dias após a 1ª dose de 30 mg e durante e após a síndrome de liberação de citocinas: monitorar toxicidade ou níveis (rótulo FDA Columvi).',
    gestacao: 'Pode causar dano fetal (ativação de linfócitos T e depleção de linfócitos B). Confirmar que não há gestação antes de iniciar; contracepção eficaz durante o tratamento e por 1 mês após a última dose (rótulo FDA Columvi).',
    lactacao: 'Não amamentar durante o tratamento e por 1 mês após a última dose (rótulo FDA Columvi).',
  },
};

let n = 0;
for (const [nome, campos] of Object.entries(NOVO)) {
  const i = M.findIndex((x) => x.nome === nome);
  if (i < 0 || i >= 1851) throw new Error('ficha original não encontrada: ' + nome);
  for (const [campo, valor] of Object.entries(campos)) {
    const atual = typeof M[i][campo] === 'string' ? M[i][campo] : JSON.stringify(M[i][campo]);
    if (atual === valor) continue;
    if (!/PENDENTE/.test(atual)) throw new Error('campo sem PENDENTE (não sobrescrever): ' + nome + '.' + campo);
    M[i][campo] = valor; n++;
  }
}
fs.writeFileSync(path.join(L.RAIZ, 'dados', cfg.arq), L.formatarArquivo(cfg, M), 'utf8');
console.log('OK', n, 'campo(s) de fichas originais atualizados');
