// Procedimentos — lote 01 (etapa 7 das lacunas, 08/12/2026): passo a passo, na seção Fluxogramas (grupo "Procedimentos"),
// escrito a partir dos Protocolos de Intervenção para o SAMU 192 – Suporte Avançado de Vida, 2ª ed. (MS, 2016), lidos no PDF:
// AP5 (cricotireoidostomia cirúrgica), AP11 (punção de descompressão), AP19 (torniquete) e AP22 (punção intraóssea).
// Só acrescenta no fim. Uso: node curadoria/procedimentos-lote-01.js
'use strict';
const path = require('path');
const fs = require('fs');
const L = require(path.join(__dirname, '..', 'ferramentas', 'lib_dados'));
const cfg = L.VARS.find((c) => c.v === 'FLUX');
const F = L.lerDados(cfg);
const SAMU = 'Protocolos de Intervenção para o SAMU 192 – Suporte Avançado de Vida, 2ª ed., MS, 2016';
const NOVOS = [
  { id: 'p-crico', nome: 'Cricotireoidostomia cirúrgica', grupo: 'Procedimentos', fonte: SAMU + ' (AP5)', s: [
    ['1. Indicação', 'Resgate da via aérea quando ventilação e oxigenação não são obtidas por outros métodos (falharam, não estão disponíveis ou são contraindicados), como no trauma facial extenso. Técnica de escolha para via aérea cirúrgica no adulto; contraindicada em menores de 12 anos.'],
    ['2. Preparo', 'Paciente em decúbito dorsal. Localizar a membrana cricotireóidea. Antissepsia; botão anestésico se o paciente estiver consciente. Material: bisturi, pinça de Kelly, cânula endotraqueal ou de traqueostomia nº 5 ou 6 testada, bolsa-valva e O₂.'],
    ['3. Incisão', 'Fixar a laringe entre o polegar e o dedo médio e usar o indicador como referência. Incisão transversal de cerca de 1,5 cm na pele e na membrana. Se o referencial não for claro: incisão vertical de cerca de 2 cm na linha média, palpar a membrana e incisá-la na horizontal (≥ 1 cm), o mais inferior possível.'],
    ['4. Inserção', 'Dilatar com instrumento rombo (Kelly ou cabo do bisturi) girando 360°. Introduzir a cânula, insuflar o balonete e conectar à bolsa-valva.'],
    ['5. Confirmação e fixação', 'Ventilar e confirmar a posição (ausculta epigástrica e torácica bilateral, expansão, capnografia se disponível). Fixar e registrar horário e tipo de dispositivo.'],
  ] },
  { id: 'p-descomp', nome: 'Punção de descompressão (pneumotórax hipertensivo)', grupo: 'Procedimentos', fonte: SAMU + ' (AP11)', s: [
    ['1. Indicação', 'Suspeita de pneumotórax hipertensivo com comprometimento hemodinâmico ou respiratório.'],
    ['2. Local', 'Confirmar o lado pela ausculta. 2º ou 3º espaço intercostal na linha hemiclavicular do lado afetado.'],
    ['3. Técnica', 'Antissepsia e, se possível, anestesia local. Fixar a pele com a mão não dominante. Introduzir cateter venoso calibroso acoplado a seringa (vazia ou com soro) na borda superior da costela inferior.'],
    ['4. Após a punção', 'Confirmada a entrada na cavidade, manter o cateter e retirar a agulha. Fixar sem dobrar. Reavaliar e encaminhar para drenagem torácica definitiva.'],
  ] },
  { id: 'p-torniquete', nome: 'Torniquete (hemorragia de extremidade)', grupo: 'Procedimentos', fonte: SAMU + ' (AP19)', s: [
    ['1. Indicação', 'Hemorragia grave de extremidade que não para com compressão direta, ou situação em que a compressão não é possível.'],
    ['2. Aplicação', 'Expor o ferimento (cortar as vestes se preciso) e checar pulso e perfusão distal. Colocar o dispositivo imediatamente acima do ferimento. Usar torniquete comercial, esfigmomanômetro insuflado ou faixa com pelo menos 10 cm de largura.'],
    ['3. Compressão', 'Apertar até o sangramento parar por completo.'],
    ['4. Depois', 'Registrar a hora de início (também à vista, no paciente). Manter o ferimento coberto e o membro sob observação contínua. Não remover objetos encravados. Tratar a dor (ver Plantão: analgesia).'],
  ] },
  { id: 'p-io', nome: 'Punção intraóssea', grupo: 'Procedimentos', fonte: SAMU + ' (AP22)', s: [
    ['1. Indicação', 'Acesso vascular de emergência quando o venoso periférico não é obtido (ex.: após 2 tentativas no choque ou na parada).'],
    ['2. Preparo', 'Escolher o sítio conforme a idade, o dispositivo (manual ou automático) e o paciente. Posicionar e fazer antissepsia.'],
    ['3. Inserção', 'Introduzir a agulha a 90° com o plano ósseo. Segurar a base do conjunto e retirar o mandril.'],
    ['4. Confirmação', 'Aspirar medula óssea e infundir 5 mL de soro para lavar e testar. Verificar edema no local ou no lado oposto (transfixação): se houver, retirar e trocar de sítio.'],
    ['5. Fixação', 'Estabilizar a base com esparadrapo ou dispositivo próprio, conectar o equipo e registrar o procedimento.'],
  ] },
];
let n = 0;
for (const e of NOVOS) {
  if (!e.fonte) throw new Error('sem fonte');
  e.s.push(['Fonte', e.fonte]);
  const i = F.findIndex((x) => x.id === e.id);
  if (i < 0) { F.push(e); n++; } else F[i] = e;
}
fs.writeFileSync(path.join(L.RAIZ, 'dados', cfg.arq), L.formatarArquivo(cfg, F), 'utf8');
console.log('OK', n, 'procedimento(s) novo(s); fluxogramas', F.length);
