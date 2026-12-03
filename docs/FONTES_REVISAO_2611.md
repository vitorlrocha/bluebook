# Fontes usadas na revisão de PENDENTES e divergências (26 e 27/11/2026)

Todas foram lidas no documento original (PDF ou rótulo); os scripts em `curadoria/` citam a fonte em cada trecho trocado.

## Diretrizes e manuais brasileiros (Ministério da Saúde e Conitec)

| Fonte | Usada em | Endereço |
|---|---|---|
| Protocolos de Intervenção para o SAMU 192 – Suporte Avançado de Vida, 2ª ed. (2016) | lote 02 (dor, sedação, anafilaxia, choque, lidocaína, antídotos); hidrocortisona na anafilaxia (APed26) | https://www.gov.br/saude/pt-br/composicao/saes/samu-192/publicacoes/protocolo-de-suporte-avancado-de-vida-1.pdf |
| PCDT da Hanseníase (Portaria SCTIE/MS 67/2022) | lote 02 (prednisona na neurite) | https://www.gov.br/conitec/pt-br/midias/protocolos/20220818_pcdt_hanseniase.pdf |
| Manual de Vigilância da Leishmaniose Tegumentar (2017) | lote 02 (forma mucosa) | https://saude.sp.gov.br/resources/cve-centro-de-vigilancia-epidemiologica/areas-de-vigilancia/doencas-de-transmissao-por-vetores-e-zoonoses/doc/leish/manual17_lta_ms.pdf |
| Manual de Recomendações para o Controle da Tuberculose no Brasil, 2ª ed. (2019) | lote 02 (profilaxia do RN) | https://bvsms.saude.gov.br/bvs/publicacoes/manual_recomendacoes_controle_tuberculose_brasil_2_ed.pdf |
| Protocolo de vigilância da infecção latente pelo M. tuberculosis, 2ª ed. (2022) | consulta (sem dose por kg) | https://www.gov.br/aids/pt-br/central-de-conteudo/publicacoes/2022/af_protocolo_vigilancia_iltb_2ed_9jun22_ok_web.pdf |
| Atenção à Saúde do Recém-Nascido, v. 2 e v. 3 (2ª ed., 2014) | lote 02 (antibiótico neonatal, surfactante) | https://bvsms.saude.gov.br/bvs/publicacoes/atencao_saude_recem_nascido_v2.pdf · https://bvsms.saude.gov.br/bvs/publicacoes/atencao_saude_recem_nascido_v3.pdf |
| Cadernos de Atenção Básica nº 28, v. II – Acolhimento à demanda espontânea (2013), Quadro 61 | lote 03 (odontologia) | https://bvsms.saude.gov.br/bvs/publicacoes/acolhimento_demanda_espontanea_queixas_comuns_cab28v2.pdf |
| PCDT da Doença de Chagas (Portaria Conjunta 57/2018) | lote 03 (benznidazol na gestação) | https://www.gov.br/conitec/pt-br/midias/protocolos/pcdt_doenca_de_chagas.pdf |
| Formulário Terapêutico Nacional 2010 (Rename) | lote 04 (32 trechos); consulta na hidrocortisona e na cefotaxima | https://bvsms.saude.gov.br/bvs/publicacoes/formulario_terapeutico_nacional_2010.pdf |
| PCDT da Miastenia Gravis (Portaria Conjunta 11/2022) | lote 05 (prednisona) | https://www.gov.br/conitec/pt-br/midias/protocolos/copy_of_20220530_PORTAL_PCDT_Miastenia_Gravis.pdf |
| PCDT para Atenção Integral às Pessoas com IST (2022) | lote 05 (ácido tricloroacético) | https://www.saude.sp.gov.br/resources/crt/assistencia/pcdt/pcdtists2022.pdf |
| Manual de Normas e Procedimentos para Vacinação (2024) | lote 05 (BCG, hepatite B) | https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/guias-e-manuais/2024/manual-de-normas-e-procedimentos-para-vacinacao.pdf |

## Rótulos FDA (DailyMed, NLM/NIH) — lote 01

| Medicamento | Usado em | setid (DailyMed) |
|---|---|---|
| Doxiciclina injetável (Doxy 100) | tifo epidêmico | 9454f948 |
| Acetato de medroxiprogesterona 150 mg/mL | anticoncepção injetável | 0476eac5 |
| Simeticona | flatulência na gestação | 60b16b10 |
| Piridostigmina (Mestinon) | miastenia na gestação | a851795e |
| Varfarina | prótese valvar | 4f276251 |
| Mupirocina pomada | impetigo do RN | b8e115ce |

Endereço de cada rótulo: `https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=<setid completo>` (o setid completo está no script de cada lote).

## Remissões às fichas do app

Onde nenhuma fonte trazia a dose da indicação, o texto diz "ver a ficha X deste app". A dose fica na ficha do medicamento, e nada foi copiado. Os scripts `pendentes-presc-04.js` e `-05.js` conferem que cada ficha citada existe.

## Aplicação em massa dos critérios (lote 06, 27/11/2026)

| Fonte | Usada em | Endereço |
|---|---|---|
| Lista Nacional de Notificação Compulsória (Portaria GM/MS nº 11.211, de 13/05/2026, Anexo I) | notificação no tifo epidêmico e na febre por mordedura de rato | https://www.in.gov.br/web/dou/-/portaria-gm/ms-n-11.211-de-13-de-maio-de-2026-705371404 |
| Guia para o Uso de Hemocomponentes, 2ª ed. (MS, 2015) | plasma, plaquetas, crioprecipitado e transfusão maciça | https://bvsms.saude.gov.br/bvs/publicacoes/guia_uso_hemocomponentes_2ed.pdf |
| Formulário Terapêutico Nacional 2010 | permetrina, hidrocortisona 1%, minipílula, injetável mensal IM, lidocaína gel | https://bvsms.saude.gov.br/bvs/publicacoes/formulario_terapeutico_nacional_2010.pdf |

## Originais da v71 (28/11/2026)

| Fonte | Usada em | Endereço |
|---|---|---|
| Protocolos SAMU 192 SAV, 2ª ed. (2016), APed17 | hidrocortisona do Plantão na sepse | (mesmo PDF da tabela acima) |
| MSD Manual Profissional, Cogan syndrome (revisão 06/2026) | Síndrome de Cogan (Ref. internacional) | https://www.msdmanuals.com/professional/eye-disorders/corneal-disorders/cogan-syndrome |
| MSD Manual Profissional, Liddle syndrome (revisão 03/2026) | Síndrome de Liddle (Ref. internacional) | https://www.msdmanuals.com/professional/genitourinary-disorders/renal-transport-abnormalities/liddle-syndrome |
| Rubaltelli et al., Pediatrics 1994 | Síndrome de Crigler-Najjar (Ref. internacional) | https://research.unipd.it/bitstream/11577/2472370/1/Rubaltelli%20et%20al%20Pediatrics%201994.pdf |
| Série de casos, World J Gastroenterol 2014 (PMC4064099) | Síndrome de Cronkhite-Canada (Ref. internacional) | https://wjgnet.com/1007-9327/full/v20/i23/7518.htm |
| Rótulos FDA (DailyMed): Vonjo 4b5ab444, Ojjaara 4a672fd1, Inluriyo 5bc172e4, tiotepa b3b21d90, Yondelis 472bd78e, Byfavo 4e1838f2, Veozah cae9f798, Bylvay 0935cd31, Livmarli 64000394, Qfitlia 6dd2f8ac, estavudina 7501de1e, Fruzaqla 186d786e, Columvi 3516e753 | fichas originais oncológicas e raras | https://dailymed.nlm.nih.gov/ |

## Base brasileira em prescrições originais (28/11/2026)

| Fonte | Usada em | Endereço |
|---|---|---|
| Manual de Atendimento da Criança com Desnutrição Grave em Nível Hospitalar (MS, 2005) | Desnutrição grave (SAM) | https://bvsms.saude.gov.br/bvs/publicacoes/manual_desnutricao_criancas.pdf |
| Manual de Gestação de Alto Risco (MS, 2022) | Pré-eclâmpsia/eclâmpsia; gravidez ectópica | https://bvsms.saude.gov.br/bvs/publicacoes/manual_gestacao_alto_risco.pdf |
| IFF/Fiocruz, Portal de Boas Práticas — Hemorragia pós-parto (revisão 2025), com OPAS/MS 2018 | Hemorragia pós-parto | https://portaldeboaspraticas.iff.fiocruz.br/wp-content/uploads/2025/12/HEMORRAGIA_POSPARTO_-REVISADO_2025-2.pdf |
| Cadernos de Atenção Básica nº 28, v. II (2013), Quadro 62 | Conjuntivite aguda | https://bvsms.saude.gov.br/bvs/publicacoes/acolhimento_demanda_espontanea_queixas_comuns_cab28v2.pdf |

## Tipo de receita (03/12/2026)

| Fonte | Usada em | Endereço |
|---|---|---|
| Portaria SVS/MS 344/1998, Anexo I atualizado pela RDC Anvisa nº 1.036/2026 (Lista A2 e adendos; Lista C5) | tramadol, codeína, nalbufina, anabolizantes | https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/controlados/lista-substancias |
| IN Anvisa nº 360/2025 (antimicrobianos e GLP-1 sob a RDC 471/2021) | selo de antimicrobiano e de GLP-1 | https://www.normasbrasil.com.br/norma/instrucao-normativa-360-2025_477175.html |
