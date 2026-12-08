# Blue Book — guia curto do projeto

App médico de consulta (doenças, CID-10, condutas, prescrições, medicamentos), em português do Brasil.
Guia principal do autor: `BLUEBOOK-GUIA.md` (prevalece; regras contra regressão na Parte 6).
Detalhe técnico (estrutura, build, testes, módulos): `docs/GUIA_TECNICO.md`. Visual: `docs/DESIGN.md`. Publicar: `docs/PUBLICAR.md`.

## Objetivo
Funcionar online e offline, instalável no computador e no celular, com atualização automática, código no
GitHub e publicação gratuita. O conteúdo está pronto e **não muda** sem pedido explícito do autor.

**Pronto quando:** (1) abrir sem internet, buscar um medicamento e ver a ficha completa; (2) uma alteração de
conteúdo aparecer no app instalado após reconectar; (3) app publicado e endereço informado.

## Como o app deve se comportar (decidido pelo autor em 11/11/2026)
- Acesso: login no aparelho (cada pessoa cria o próprio acesso). Uso: público em geral.
- App estático e offline (decidido pelo autor em 18/11/2026): dados clínicos embutidos no app; favoritos, anotações,
  histórico e ajustes só no aparelho (localStorage). Backup por arquivo: menu ⋮ → Exportar / Importar meus dados.
- Sem Firebase, sem banco de dados externo, sem serviço pago e sem login novo sem perguntar antes ao autor.
- Atualização: aviso "Nova versão disponível · Atualizar"; nunca recarrega no meio do uso.

## Decisões técnicas (uma linha cada; o gerente decide e registra aqui)
- Hospedagem: GitHub Pages, publicado pelo GitHub Actions a cada push na `main` → https://vitorlrocha.github.io/bluebook/
- Repositório: `vitorlrocha/bluebook` (público); commits com o e-mail privado do GitHub.
- App: PWA de arquivo único (`dist/index.html`), sem framework e sem dependência externa para o uso clínico.
- Offline e atualização: service worker + `src/atualiza.js`; versão em `package.json`, publicada em `versao.json`.
- Firebase removido a pedido do autor (18/11/2026): saíram `src/nuvem.js`, `firestore.rules`, `.env.exemplo`, a seção
  Sincronização/Excluir conta de Ajustes e as variáveis do build; login e Google voltaram ao comportamento local da v73.
- Login: só no aparelho; o aparelho guarda só o hash da senha (abre sem internet).
- Privacidade (LGPD): página própria `privacidade.html` (política + termos, também offline), link em Ajustes → Sobre e na tela de entrada.
- Prioridade 1 da revisão clínica (17/11/2026): diazepam retal com teto de 20 mg na calculadora (AES 2016 e rótulo FDA, igual ao Plantão); dexametasona IM/EV com teto de 10 mg/dose (documento de origem); captopril e hidrocortisona do Plantão ficam PENDENTE de fonte brasileira.
- Backup no Google Drive: mantido como opcional (pede a permissão do Drive só quando a pessoa liga o backup).
- Medicamentos novos: lote `curadoria/meds-lote-NN.json` escrito a partir da bula ou documento oficial aberto (URL em `fontes`, "Fonte:" nas observações), integrado por `ferramentas/integrar_meds.js` no fim de `seed_meds.json` com `orig` (selo "Literatura · não conferido"); os 1.851 originais não mudam.
- Selo das doenças novas: "Literatura · não conferido"; se a ficha tiver PENDENTE DE VERIFICAÇÃO, prevalece "⚠ Pendente" (mais cauteloso).
- Ampliação do acervo: pipeline mapeador → redator → revisor de fontes → aprovação do autor por lote → integração (`docs/ESTRATEGIA_ACERVO.md`; rascunhos em `curadoria/`).
- Equipe: agentes excluídos a pedido do autor (17/11/2026); o trabalho é feito direto na sessão, com as mesmas verificações antes de publicar.

## Regras que não podem ser quebradas
- Nunca inventar doses, códigos CID ou referências; na dúvida, "PENDENTE DE VERIFICAÇÃO". Não alterar `dados/` sem pedido do autor.
- Fontes e doses seguem `docs/CRITERIOS_FONTES.md` (decisão do autor, 27/11/2026): brasileira primeiro (MS/Conitec → sociedades → bula Anvisa), internacional como 2ª opção (`Ref. internacional:`, para a futura edição EUA); dose-base que faça sentido para a doença, sem transferir entre profilaxia/tratamento, SNC/endocardite, RN/criança/adulto, gestação; aplicar em massa, por fonte.
- Nenhuma mudança visual pode esconder ou remover uma função existente sem aviso explícito ao autor
  (conferido por `testes/regressao_funcoes.ambos.spec.js`, no computador a 1366 px e no celular a 390 px).
- Não recriar botões de editar, excluir ou novo medicamento. Não usar marca, texto ou layout de outros apps.
- Nunca enviar senhas ou chaves secretas ao GitHub. Ficar sempre em planos gratuitos. Não apagar conteúdo nem dados.
- Não afirmar que algo passou sem executar o teste.

## Verificações antes de publicar
`node ferramentas/build.js` · `node ferramentas/checar_sintaxe.js` · `py ferramentas/validar_cid.py` (imprime `[]`) ·
`node ferramentas/testar_build.js` · `npm run relatorios:checar` · `npx playwright test` (computador, celular, iPhone).
O git fica em `%LOCALAPPDATA%\GitHubDesktop\app-*\resources\app\git\cmd\git.exe`.

## Testes sem travar o computador (decidido pelo autor em 17/11/2026)
- Pasta do projeto: `C:\Users\vlprl\Projetos\bluebook` (fora do OneDrive: a sincronização de `node_modules` e das
  gravações dos testes, somada a muitos navegadores, deixava o processador em 100%).
- No máximo 2 navegadores em paralelo no computador (`workers: 2` no `playwright.config.js`; no GitHub fica o padrão).
- Rodar só os testes ligados ao que mudou; a bateria completa só antes de publicar. Projeto `iphone` (WebKit) só quando necessário.
- Gravações (trace) só das falhas (`retain-on-failure`); sem vídeo.
- Ao terminar qualquer tarefa, encerrar tudo o que foi aberto: testes, `servir.js` e navegadores.
- Não usar agentes (subagentes) sem pedido do autor.

## Estado atual (18/11/2026)
- No ar: versão 0.106.0 — offline, instalável, atualização automática com aviso, login local, Google e backup no Drive,
  busca única em todo o app, acervo ampliado, doses pediátricas conferidas com bulas, política de privacidade.
- Pendente do autor: revisão clínica (`REVISAO_CLINICA.md`, propostas em `docs/PROPOSTAS_P1.md`), teste num iPhone real.
- Acervo ampliado (13/11/2026): +149 doenças dos lotes 01–17 revisados (campo `orig`), integradas por `ferramentas/integrar_lote.js`.
- Calculadora pediátrica (17/11/2026): 96 de 97 vias com conferência registrada (`rev`); 11 corrigidas com bula
  (cefaclor, bromoprida gotas/injetável, hioscina, cetoprofeno injetável sem dose pediátrica, dexclorfeniramina por idade,
  domperidona, pirvínio, racecadotrila, espironolactona). Falta captopril (fonte primária não aberta).
- Prioridade 3 (calculadora pediátrica dos mais usados), lote 01 (18/11/2026): +4 medicamentos (midazolam, levetiracetam,
  cetirizina, penicilina V) em `curadoria/ped-lote-01.js`, cada um com bula/resumo oficial. Lote 02: +4 (cefadroxila,
  fentanil, cetamina, naloxona) por rótulo FDA/DailyMed em `curadoria/ped-lote-02.js`; campo `nao` exclui formas com o mesmo
  começo de nome (adesivo de fentanil, escetamina). Lote 03: +5 (ceftazidima, amicacina, piperacilina-tazobactam,
  eritromicina, flumazenil) por rótulo FDA. Lote 04: +6 (cefepima, cefotaxima, montelucaste, oxcarbazepina, topiramato,
  valaciclovir) e via EV da cefuroxima. Concentrações após reconstituir só quando o rótulo traz. Lote 05: +3 (linezolida, esomeprazol por
  peso/idade, budesonida nebulização). Lote 06 (lote grande, 18 inclusões): enalapril, acetazolamida,
  griseofulvina, clobazam, pantoprazol EV, ciprofloxacino, difenidramina, levocetirizina, levotiroxina, loperamida, sertralina,
  anlodipino, fitomenadiona, metilfenidato, fluticasona nasal, digoxina, imipenem-cilastatina e fenitoína oral. Lotes 07 (61) e 08 (20), rótulos FDA do DailyMed com setid no campo rev: antirretrovirais, anticonvulsivantes, psiquiatria, bloqueadores neuromusculares, surfactantes, anti-hipertensivos, antiparasitários e outros; teto ausente no rótulo = PENDENTE. Lote 09 (65): biológicos, antifúngicos, anticonvulsivantes raros, estatinas, bloqueadores neuromusculares e outros; intervalo semanal ou maior fica como texto fixo. PED_DB com 262.
- Prioridade 4 (calculadoras clínicas), lote 01 (25/11/2026, curadoria/calcs-lote-01.js): +23 fórmulas com referência (Schwartz, Holliday-Segar, Parkland/ATLS, Ganzoni, Adrogué-Madias, PAM, FENa/FEUr, gradiente A-a, Winter, Friedewald, FIB-4, HOMA-IR, VIG, idade corrigida, peso ajustado, ClCr 24 h, IPR, Light, Mentzer, glicemia média pela HbA1c, saturação da transferrina, delta gap, fenitoína corrigida). CALCS com 39. testar_build aceita calculadoras novas só no fim e com fórmula e referência; testes/regressao.spec.js ignora as novas ao comparar com a v71. Teste: testes/formulas.spec.js.
- Prioridade 4, escores lote 01 (25/11/2026, curadoria/escores-lote-01.js): +20 escores com referência (RCRI, STOP-Bang, Rockall, AIMS65, Ranson, sPESI, Khorana, ICH, RASS, Rankin modificada, Killip, mMRC, SIRS, NEXUS, PRAM, FLACC, NIPS, Capurro somático, PAS de Samuel, CIWA-Ar). SCORES com 60. testar_build e a regressão contra a v71 tratam escores novos como as calculadoras novas. Teste: testes/escores_novos.spec.js.
- Revisão clínica P1 (26/11/2026, curadoria/revisao-p1-2611.js, decisões do autor): campo Pediatria de Etossuximida, Rufinamida, Estiripentol, Felbamato e Sulfadiazina (oral) era texto de outro remédio → trocado pelo rótulo FDA (CORRECOES em testar_build); hidroxizina com teto por idade (< 6 anos 50 mg/dia); prednisolona/prednisona na asma com teto GINA 40 mg (< 2 anos 20 mg); 11 formas tópicas (colírio, creme, gel, pomada, loção) deixaram de herdar a dose sistêmica (campo nao). 7 diferenças esperadas ficam em ferramentas/revisao_conferidas.json (saem da prioridade; voltam se o dado mudar). Prioridade 1 = 0.
- Revisão P2 de faixas (26/11/2026, curadoria/revisao-p2-2611.js): campo Pediatria de Oxcarbazepina, Nifurtimox, Benznidazol, Domperidona, Cetoprofeno, Clorpromazina e Lincomicina trocado pela bula/rótulo (alertas não relacionados a dose mantidos); ampicilina ganhou via "EV (meningite)" 300-400 mg/kg/dia (máx. 12 g). Mais 12 diferenças esperadas em revisao_conferidas.json (19 no total). Faltam fonte: hidrocortisona na anafilaxia (ficha 2-4 × calculadora 4-8 mg/kg) e cefotaxima 200-300 mg/kg/dia na febre sem sinais.
- PENDENTES de dose nas prescrições (26/11/2026, curadoria/pendentes-presc-01.js): 6 resolvidos com rótulo FDA da mesma indicação (doxiciclina EV no tifo, via IM da medroxiprogesterona, via oral da dimeticona, piridostigmina na miastenia, varfarina inicial, mupirocina no impetigo do RN). A maioria dos restantes é "a fonte da doença não traz a dose" e precisa de diretriz brasileira específica. Sem fonte pediátrica ainda: morfina, sulfato de magnésio.
- PENDENTES nas prescrições, lote 02 (26/11/2026, curadoria/pendentes-presc-02.js): 16 trechos resolvidos com diretriz brasileira lida no PDF — SAMU 192 SAV 2ª ed. 2016 (AC7, AC10, AC37, AT4, APed26, APed30, APed31, ATox 3, 4, 7, 8, 11), PCDT Hanseníase 2022 (10.1.2), Manual LT 2017 (6.2.5), Manual TB 2019 (8.2, 8.6) e Atenção à Saúde do RN 2014 (v. 2 cap. 14.2.1; v. 3 cap. 23.5). Novas diferenças esperadas no relatório: ampicilina e amicacina neonatais (dose do RN, não da criança), ainda não marcadas como conferidas.
- PENDENTES nas prescrições, lote 03 (27/11/2026, curadoria/pendentes-presc-03.js): analgésico e anti-inflamatório de 5 fichas odontológicas pelo Quadro 61 do CAB 28 v. II (2013), sem escolher antibiótico, miorrelaxante ou gel onde a fonte não especifica; benznidazol na gestação pelo PCDT de Chagas 2018. Ampicilina e amicacina neonatais marcadas como conferidas (21 em revisao_conferidas.json).
- PENDENTES nas prescrições, lote 04 (27/11/2026, curadoria/pendentes-presc-04.js; decisão do autor "1 + 2"): 32 trechos. Dose do Formulário Terapêutico Nacional 2010 (MS/Rename) quando a monografia traz a mesma indicação ou a classe já citada (ampicilina/gentamicina na listeriose, glicose 50%, misoprostol, nistatina, ibuprofeno, sulfato ferroso, salbutamol, dexclorfeniramina/loratadina, clorexidina 0,12%, omeprazol); senão, remissão à ficha do app ("ver a ficha X deste app"), sem copiar dose. O script confere que cada ficha citada existe.
- PENDENTES nas prescrições, lote 05 (27/11/2026, curadoria/pendentes-presc-05.js): 9 trechos — prednisona na miastenia (PCDT MG 2022), ácido tricloroacético 80-90% no condiloma na gestação (PCDT IST 2022), BCG 0,1 mL ID e hepatite B 0-1-6 meses (Manual de Vacinação 2024), remissões às fichas na sepse materna e na hipermagnesemia do RN e ao registro Desnutrição grave (SAM). P2 = 117; o restante é quase todo exame sem periodicidade, notificação, conduta de especialista ou escolha de fármaco que a fonte não faz.
- Revisão P2 de faixas (27/11/2026, curadoria/revisao-p2-2711.js, decisão do autor): hidrocortisona injetável na anafilaxia pediátrica — ficha e calculadora pelo SAMU SAV 2016 APed26 (5-10 mg/kg/dose, máx. 250 mg; faixa FDA/AAP 4-8 vira observação); 'Hidrocortisona (injetável)' entrou em CORRECOES.SEED_MEDS. Cefotaxima 200-300 mg/kg/dia na meningite do RN marcada como conferida (22 em revisao_conferidas.json). Lista de todas as fontes da revisão: docs/FONTES_REVISAO_2611.md.
- Aplicação em massa dos critérios (27/11/2026, curadoria/pendentes-presc-06.js): 59 campos ou trechos das doenças de lote — textos-padrão de exames, notificação (Portaria GM/MS 11.211/2026) e conduta de especialista; doses do Guia de Hemocomponentes (MS 2015) e do FTN 2010 (permetrina, hidrocortisona 1%, minipílula, injetável mensal IM, lidocaína gel); remissões a fichas e registros. Total de pendências: 221 → 163. Restam as exceções da seção 3 e os registros originais da v71 (decisão do autor).
- Tetos da calculadora (28/11/2026, curadoria/ped-tetos-2811.js, decisão do autor): 41 vias com "Dose máxima/Teto: PENDENTE" ou "Número de tomadas: PENDENTE" passaram ao texto-padrão ("o rótulo não fixa teto pediátrico; não passar da dose usual do adulto"). Ficam 16 PENDENTES específicos (GINA 2-5 anos, captopril, metformina, durações, tabelas de peso, biológicos). Total 163 → 121.
- Originais da v71 (28/11/2026, curadoria/v71-originais-2811.js, decisões do autor): hidrocortisona do Plantão na sepse cita o SAMU APed17 (1-2 mg/kg, máx. 100 mg; dose de 2 mg/kg mantida); Base conferida e reescrita em Cogan, Liddle, Crigler-Najjar e Cronkhite-Canada (CORRECOES.DISEASES). Ainda a fazer, já aprovado pelo autor: as outras 8 doenças raras (fontes NCBI bloqueadas por verificação de navegador; SMX-TMP da melioidose parece abaixo do esquema internacional → decisão do autor), os 30 campos de fichas oncológicas/raras (rótulo + CMED) e as 16 prescrições sem Base (conferir com fonte brasileira).
- Fichas originais da v71 (28/11/2026, curadoria/v71-fichas-2811.js, decisão do autor): 20 campos de 13 fichas oncológicas e raras conferidos no rótulo FDA (DailyMed), com a nota "bula brasileira não consultada" (CORRECOES.SEED_MEDS). Ficam pendentes danicopana, inotersena, benzoilmetronidazol, metildigoxina, deslanosídeo e somatostatina (precisam da bula Anvisa ou de rótulo completo). Total 116 → 97.
- Base brasileira em 5 prescrições originais (28/11/2026, curadoria/v71-base-2811.js, decisão do autor): a "Base:" estava no meio da linha e só citava fonte internacional. Desnutrição grave (Manual MS 2005), pré-eclâmpsia e gravidez ectópica (Manual de Gestação de Alto Risco 2022), hemorragia pós-parto (OPAS/MS 2018 e IFF/Fiocruz 2025) e conjuntivite (CAB 28, Quadro 62); as referências originais ficam marcadas como não conferidas. Nenhuma dose mudou; divergências com a fonte brasileira aguardam o autor (hidralazina, nifedipino, labetalol e metildopa na pré-eclâmpsia; frequência e duração do colírio na conjuntivite). Faltam 11 (cirurgia geral, politrauma, impetigo, DPP, mola). O teste de regressão de busca desconsidera as fichas e doenças das listas CORRECOES.
- Divergências resolvidas pelo MS (03/12/2026, curadoria/v71-doses-0312.js, decisão do autor): pré-eclâmpsia — nifedipino 10 mg a cada 20-30 min (máx. 30 mg), hidralazina 5 mg a cada 20 min (máx. 30 mg), labetalol retirado (indisponível no Brasil), metildopa 750-2.000 mg/dia; conjuntivite bacteriana — colírio 4-5 vezes ao dia por 7 dias (CAB 28).
- Base brasileira nas 11 prescrições originais restantes (03/12/2026, curadoria/v71-base-0312.js): cirurgia geral (doses do FTN 2010), politrauma (SAMU AT4/AC37), impetigo (CAB 28), DPP e mola (Gestação de Alto Risco 2022). Nenhuma dose mudou. Divergências para o autor: cefazolina 2 g (FTN 1 g); metronidazol 500 mg 8/8 h (FTN 7,5 mg/kg 6/6 h); dipirona 1-2 g na pancreatite (FTN até 1 g/dose); DPP — 1-2 L em bolus (MS: 1.000 mL, 500 mL em 10 min e o resto em 2 h); mola — critério de NTG (3 vs 4 dosagens em platô), actinomicina D (indisponível no Brasil) e DIU (MS: contraindicado no seguimento). Zero prescrições sem Base.
- Tipo de receita na ficha (03/12/2026, pedido do autor): selo "Receita: ..." calculado em src/app.js (tipoReceita) a partir da lista da Portaria 344/98 já escrita no campo tarja (A, B, B2, C2, C3, RCE para C1/C5) e da IN Anvisa 360/2025 (antimicrobianos: 2 vias retida, 10 dias; GLP-1: 90 dias); MIP, hospitalar e receita simples; tramadol, codeína e nandrolona sem lista explícita mostram "Conferir enquadramento". Também entra no Copiar resumo. Teste: testes/receita.spec.js. Os snapshots visuais (visual.ambos) já estavam desatualizados antes desta mudança (9 falhas pré-existentes).
- 7 divergências pela fonte brasileira (03/12/2026, curadoria/v71-doses-0312b.js, decisão do autor): cefazolina profilática 1 g (criança 25 mg/kg, máx. 1 g), metronidazol IV 15 mg/kg + 7,5 mg/kg de 6/6 h (criança 8/8 h) e dipirona 1 g na pancreatite (FTN 2010); DPP 1.000 mL (500 mL em 10 min); mola — critérios de NTG do MS, actinomicina D indisponível, DIU contraindicado no seguimento (MS 2022).
- Tipo de receita conferido na Portaria 344/98 atualizada pela RDC Anvisa 1.036/2026 (03/12/2026): tramadol, codeína e nalbufina mostram RCE em 2 vias até 100 mg (nalbufina 10 mg) por unidade e Notificação A acima disso (Lista A2, adendos 2, 3 e 5); nandrolona, testosterona, mesterolona e afins são Lista C5 (RCE). A tarja antiga dessas fichas não foi mudada, só o selo de receita.
- Tarjas cruzadas com a Portaria 344/RDC 1.036/2026 (03/12/2026, curadoria/tarjas-344-0312.js, "corrija tudo que achar necessário"): 54 fichas originais corrigidas — tramadol/nalbufina (A2, adendos: RCE até 100/10 mg), B1 sem lista na tarja, C1 (coxibes, naltrexona, anestésicos halogenados e colírios anestésicos, vilazodona etc.), C2 (acitretina), A3 (fenfluramina), C5 (nandrolona, mesterolona), loperamida (C1, adendo 2: prescrição sem retenção), secnidazol/tinidazol (fora da IN 360) e orexínicos/zuranolona (fora das listas). Adendos que dispensam retenção respeitados (retinoides tópicos, carisoprodol, benzidamina). Selo novo: "Receita simples (sem retenção)".
- Lacunas, etapa 1 (08/12/2026, curadoria/medx-ftn-0812.js): ajuste renal e hepático pelo FTN 2010, Apêndices C e D (extraídos do PDF por posição: curadoria/fontes/ftn2010-apendices-C-D.json); 134 campos em 104 fichas novas no MEDX (74 → 178), só campos vazios, formas tópicas fora. testar_build aceita campos novos no MEDX só com fonte e sem mudar os da v71. Projeto agora em E:Projetosbluebook. Próximas etapas pedidas pelo autor (sem receita impressa): diluição de injetáveis, interação entre 2 remédios, calculadora pediátrica, calculadoras/escores, seções pequenas, procedimentos/imagens, pendências; economizar créditos.
- Lacunas, etapa 2 (08/12/2026, curadoria/medx-diluicao-0812.js): diluição, reconstituição, compatibilidade e estabilidade de injetáveis pelo FTN 2010 ("Aspectos farmacêuticos" e "Administração" de 92 monografias injetáveis; curadoria/fontes/ftn2010-diluicao.json) no campo MEDX.dil de 74 fichas injetáveis; aparece no quadro "Mecanismo, ajustes e segurança" da ficha.
- Contagens: 3.375 doenças (3.226 originais + 149 novas) · 1.856 medicamentos (1.851 originais + 5 novos) · CID-10 com 2.045 categorias e 12.451 subcategorias.
