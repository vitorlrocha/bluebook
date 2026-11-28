# Revisão clínica — lista de trabalho

Gerado por `node ferramentas/revisao.js` a partir de `PENDENCIAS.md` e `INCONSISTENCIAS.md`. **Não edite à mão**: corrija o dado em `dados/*.json` **com fonte e ano** e rode `npm run relatorios` — o item some da lista sozinho.

**Regra:** nada aqui foi decidido nem alterado. A ferramenta só aponta onde olhar; quem decide o valor certo é a revisão humana com a fonte em mãos. Diferença entre textos pode ser legítima (indicação, via, idade): nesse caso, deixe as duas doses e escreva a indicação de cada uma.

| Prioridade | Itens |
|---|---:|
| Prioridade 1 — pode mostrar dose errada (revisar primeiro) | 0 |
| Prioridade 2 — faixas divergentes e doses a confirmar | 72 |
| Prioridade 3 — completar informação (sem risco de dose) | 49 |
| **Total** | **121** |

Informativo: 34 fichas de associação ficaram sem calculadora pediátrica por decisão de projeto (ver INCONSISTENCIAS.md §3).

## Prioridade 1 — pode mostrar dose errada (revisar primeiro)

## Prioridade 2 — faixas divergentes e doses a confirmar

### PENDENTE DE VERIFICAÇÃO em dose/conduta (72)

Conferir em: bula Anvisa (Bulário Eletrônico) e lista CMED vigente; PCDT/Conitec se for medicamento de alto custo.
Arquivo: `dados/seed_meds.json`

| Feito | Onde | O que conferir |
|:---:|---|---|
| ☐ | Etossuximida — Pediatria | …11/2026): a dose ótima para a maioria das crianças é 20 mg/kg/dia, com início e aumento graduais conforme a bula. Número de tomadas e teto: PENDENTE DE VERIFICAÇÃO. |
| ☐ | Felbamato — Pediatria | …kg/dia em 3 ou 4 tomadas, reduzindo os outros anticonvulsivantes em 20%, e aumento de 15 mg/kg/dia por semana até 45 mg/kg/dia. Teto em mg: PENDENTE DE VERIFICAÇÃO. |
| ☐ | Pacritinibe — Posologia | 200 mg VO 2x/dia (conforme bula). PENDENTE DE VERIFICAÇÃO do esquema vigente no Brasil. |
| ☐ | Momelotinibe — Posologia | 200 mg VO 1x/dia (conforme bula). PENDENTE DE VERIFICAÇÃO do esquema vigente no Brasil. |
| ☐ | Inluntestrante — Posologia | 400 mg VO 1x/dia (conforme bula). PENDENTE DE VERIFICAÇÃO do esquema vigente no Brasil. |
| ☐ | Tiotepa — Posologia | Dose conforme protocolo de condicionamento ou de tratamento (ex.: 5 mg/kg/dia EV em alguns esquemas de TCTH). PENDENTE DE VERIFICAÇÃO — individualizar pelo protocolo institucional. |
| ☐ | Remimazolam — Posologia | …dose inicial EV titulada (ex.: 5 mg em 1 min em adultos, doses suplementares de 2,5 mg conforme resposta). Reduzir em idosos e ASA III-IV. PENDENTE DE VERIFICAÇÃO — seguir a bula vigente. |
| ☐ | Odevixibate — Posologia | 40 mcg/kg VO 1x/dia pela manhã (conforme bula). PENDENTE DE VERIFICAÇÃO do esquema vigente. |
| ☐ | Maralixibate — Posologia | Dose por peso (microgramas/kg), com titulação — PENDENTE DE VERIFICAÇÃO conforme bula vigente. |
| ☐ | Inotersena — Posologia | 284 mg SC 1x/semana (após dose de ataque conforme bula). PENDENTE DE VERIFICAÇÃO do esquema vigente. |
| ☐ | Danicopana — Posologia | Dose fixa VO 3x/dia (conforme bula). PENDENTE DE VERIFICAÇÃO do esquema vigente. |
| ☐ | Fitusirana — Posologia | Esquema SC periódico fixo (ex.: a cada 2 meses) conforme bula. PENDENTE DE VERIFICAÇÃO do esquema vigente. |
| ☐ | Benzoilmetronidazol — Posologia | …uivalente ao metronidazol: crianças 30-40 mg/kg/dia (como benzoilmetronidazol) VO divididos em 2-3 tomas por 5-7 dias; ver bula do produto. PENDENTE DE VERIFICAÇÃO do equivalente por mL. |
| ☐ | Deslanosídeo (lanatosídeo C) — Posologia | Digitalização rápida: 0,8-1,2 mg EV em doses fracionadas; manutenção 0,2-0,4 mg/dia. PENDENTE DE VERIFICAÇÃO — individualizar por função renal e uso prévio de digital. |
| ☐ | Glofitamabe — Posologia | PENDENTE DE VERIFICAÇÃO — esquema de pré-tratamento (obinutuzumabe), escalonamento de dose e pré-medicação conforme bula na… |
| ☐ | Síndrome de Wilkie (compressão duodenal pela artéria mesentérica superior) — Prescrição | …dial em decúbito lateral esquerdo. 2) Nutrição enteral por sonda pós-pilórica. Base: revisões em cirurgia digestiva; CBC; consenso clínico (PENDENTE DE VERIFICAÇÃO de diretriz formal). |
| ☐ | Síndrome de Peutz-Jeghers — Prescrição | 1) Polipectomia endoscópica periódica. 2) Rastreio de neoplasias associadas. Base: NCCN; ESGE/ACG; consenso brasileiro (PENDENTE DE VERIFICAÇÃO do ano). |
| ☐ | Síndrome de Cronkhite-Canada — Prescrição | 1) Prednisona 0,5-1 mg/kg/dia com desmame lento. 2) Suporte nutricional e correção eletrolítica. Base: relatos e séries de casos (PENDENTE DE VERIFICAÇÃO). |
| ☐ | Síndrome de Crigler-Najjar — Prescrição | 1) Fototerapia 10-12 h/dia (tipo I). 2) Fenobarbital 3-5 mg/kg/dia (tipo II). Base: EASL; sociedades de pediatria (PENDENTE DE VERIFICAÇÃO). |
| ☐ | Síndrome de Cogan — Prescrição | 1) Prednisona 1 mg/kg/dia, com desmame. Base: ACR; revisões (PENDENTE DE VERIFICAÇÃO). |
| ☐ | Síndrome de Liddle — Prescrição | 1) Amilorida 5-10 mg/dia. Base: Endocrine Society; SBN (PENDENTE DE VERIFICAÇÃO). |
| ☐ | Síndrome de Usher — Prescrição | Sem medicação específica. Base: revisões; SBO (PENDENTE DE VERIFICAÇÃO). |
| ☐ | Síndrome de Eagle (estiloide alongado) — Prescrição | 1) Paracetamol ou AINE. 2) Estiloidectomia (intra-oral ou externa). Base: revisões em otorrinolaringologia (PENDENTE DE VERIFICAÇÃO). |
| ☐ | Síndrome de Costen (disfunção temporomandibular com sintomas otológicos) — Prescrição | 1) AINE por curto período. 2) Placa oclusal noturna. Base: revisões; consenso odontológico (PENDENTE DE VERIFICAÇÃO). |
| ☐ | Doença de Hailey-Hailey (pênfigo benigno familiar) — Prescrição | 1) Betametasona creme 0,05% 2x/dia por curto período. 2) Doxiciclina 100 mg 12/12h por ciclos. Base: revisões em dermatologia; SBD (PENDENTE DE VERIFICAÇÃO do consenso). |
| ☐ | Doença de Darier (disceratose folicular) — Prescrição | 1) Emoliente e filtro solar. 2) Acitretina 0,25-0,5 mg/kg/dia. Base: revisões em dermatologia; SBD (PENDENTE DE VERIFICAÇÃO). |
| ☐ | Melioidose — Prescrição | …V 8/8h. 2) Sulfametoxazol-trimetoprima 160/800 mg 12/12h por 3-6 meses. Base: Guidelines internacionais de melioidose; Ministério da Saúde (PENDENTE DE VERIFICAÇÃO). |
| ☐ | Sepse na gestação (sepse materna) — Prescrição | …2) Pneumonia bacteriana (esquema citado pelo MS no capítulo de covid-19): ceftriaxona 2 g IV 1 vez ao dia (duração não informada na fonte: PENDENTE DE VERIFICAÇÃO) + azitromicina 500 mg IV ou VO 1 vez ao dia por 5 dias. 3) Influenza suspeita ou confirmada: oselt… |
| ☐ | Covid-19 e influenza na gestação e no puerpério — Prescrição | …divididos em 3 a 4 tomadas, máx. 4 g/dia. 3) Covid moderada/grave, pneumonia bacteriana suspeita: ceftriaxona 2 g IV 1 vez ao dia (duração: PENDENTE DE VERIFICAÇÃO) + azitromicina 500 mg IV ou VO 1 vez ao dia por 5 dias. 4) Tromboprofilaxia (moderada/grave; não u… |
| ☐ | Covid-19 e influenza na gestação e no puerpério — Prescrição | …0 dias; ou metilprednisolona 0,7 a 1,0 mg/kg IV 12/12 h. 6) Antivirais específicos para covid-19 na gestante (ex.: nirmatrelvir/ritonavir): PENDENTE DE VERIFICAÇÃO. Base: Ministério da Saúde, Manual de Gestação de Alto Risco, cap. 27 e 28 (2022); Ministério da Sa… |
| ☐ | Resfriado comum (nasofaringite aguda) — Prescrição | …na ficha Dipirona sódica (Metamizol) deste app. 3) Descongestionante nasal tópico: no máximo 3 dias; não usar em lactentes. Fármaco e dose: PENDENTE DE VERIFICAÇÃO. 4) NÃO prescrever antibiótico, corticoide sistêmico, mucolítico ou vitamina C. Base: Ministério da… |
| ☐ | Urgências odontológicas na APS: pulpite, abscesso periapical e abscesso periodontal — Conduta | …B 28 (2013) associa antimicrobiano à pulpotomia na pulpite irreversível; a indicação de antibiótico sem sinais de infecção disseminada está PENDENTE DE VERIFICAÇÃO em fonte mais recente. |
| ☐ | Urgências odontológicas na APS: pulpite, abscesso periapical e abscesso periodontal — Prescrição | …stolato de eritromicina 1 a 2 g/dia, em tomadas a cada 6 ou 12 h (Quadro 61; conferir em bula Anvisa) (criança 20 a 30 mg/kg/dia). Duração: PENDENTE DE VERIFICAÇÃO (não informada na fonte). 4) Clorexidina 0,12% em bochechos na doença periodontal necrosante e na p… |
| ☐ | Urgências odontológicas na APS: pulpite, abscesso periapical e abscesso periodontal — Prescrição | …mL em bochecho de 30 s, 2 vezes ao dia, após escovação, sem diluir nem engolir — Formulário Terapêutico Nacional 2010, MS/Rename; duração: PENDENTE DE VERIFICAÇÃO). 5) Encaminhar à equipe de saúde bucal para o procedimento definitivo. Base: Ministério da Saúde,… |
| ☐ | Psitacose (ornitose) — Prescrição | …os: doxiciclina 100 mg VO de 12/12 h por 14 a 21 dias. 2) Menores de 7 anos: eritromicina 30 a 40 mg/kg/dia VO, dividida de 6/6 h (duração: PENDENTE DE VERIFICAÇÃO, não definida na fonte). 3) Gestantes: conduta PENDENTE DE VERIFICAÇÃO (a fonte não trata do tratam… |
| ☐ | Psitacose (ornitose) — Prescrição | …anos: eritromicina 30 a 40 mg/kg/dia VO, dividida de 6/6 h (duração: PENDENTE DE VERIFICAÇÃO, não definida na fonte). 3) Gestantes: conduta PENDENTE DE VERIFICAÇÃO (a fonte não trata do tratamento na gestação). Base: Ministério da Saúde, Doenças infecciosas e par… |
| ☐ | Febre por mordedura de rato — Prescrição | …as e depois penicilina VO (doses: ver as fichas Penicilina cristalina (Benzilpenicilina potássica) e Penicilina V deste app; duração total: PENDENTE DE VERIFICAÇÃO, a fonte não traz). 2) Alergia à penicilina: doxiciclina ou estreptomicina (doses: ver as fichas Do… |
| ☐ | Febre por mordedura de rato — Prescrição | …a (doses: ver as fichas Doxiciclina e Estreptomicina deste app). 3) Endocardite: penicilina G IV mais estreptomicina ou gentamicina (doses: PENDENTE DE VERIFICAÇÃO). Base: CDC (EUA), Clinical Overview of Rat Bite Fever (fonte internacional, complemento; sem docum… |
| ☐ | Tifo exantemático epidêmico (Rickettsia prowazekii) — Conduta | …a doxiciclina por exames. Desinfestar pacientes e controlar infestação; precauções em ambientes fechados e aglomerados. Gestantes: conduta PENDENTE DE VERIFICAÇÃO (não tratada na fonte). |
| ☐ | Listeriose — Conduta | …o ACOG, não lido). Recém-nascido e meningite: doses do Formulário Terapêutico Nacional na prescrição. Alergia a beta-lactâmico: alternativa PENDENTE DE VERIFICAÇÃO. Prevenção: orientar gestantes e imunodeprimidos sobre alimentos de risco (conteúdo detalhado não l… |
| ☐ | Listeriose — Prescrição | …(máx. 2 g a cada 4 h); gentamicina 3 mg/kg a cada 12 h até 2 semanas de vida e 2 mg/kg a cada 8 h de 2 semanas a 12 anos. Gestação: esquema PENDENTE DE VERIFICAÇÃO. Base: CDC (EUA), Clinical Overview of Listeria Infection e Clinical Care of Listeria (fonte intern… |
| ☐ | Síndrome do choque tóxico estreptocócico (doença invasiva por estreptococo do grupo A) — Prescrição | …ação do estreptococo do grupo A (doses: ver as fichas Penicilina cristalina (Benzilpenicilina potássica) e Clindamicina deste app; duração: PENDENTE DE VERIFICAÇÃO, as fontes lidas não informam). 2) Antes da confirmação: antibioticoterapia parenteral de amplo esp… |
| ☐ | Síndrome do choque tóxico estreptocócico (doença invasiva por estreptococo do grupo A) — Prescrição | …o espectro guiada pelo Gram (esquema: ver o registro Sepse/choque séptico deste app). 3) IVIG: considerar em casos graves e precoces (dose: PENDENTE DE VERIFICAÇÃO). Base: CDC (EUA), Clinical Guidance for Streptococcal Toxic Shock Syndrome e Type II Necrotizing F… |
| ☐ | Pelagra (deficiência de niacina) — Prescrição | 1) Nicotinamida (vitamina PP) 100 mg VO, 3 vezes ao dia, para crianças e adultos, até a cura completa (número de dias: PENDENTE DE VERIFICAÇÃO). 2) Dieta rica em proteínas. 3) Necessidade diária do adulto: cerca de 15 mg. Base: Médecins Sans… |
| ☐ | Escorbuto (deficiência de vitamina C) — Prescrição | …que a dose ótima não está estabelecida. 4) Prevenção: 50 mg 1 vez ao dia (crianças e adultos), enquanto durar o risco. 5) Menores de 1 mês: PENDENTE DE VERIFICAÇÃO. Base: Médecins Sans Frontières, Essential drugs, ácido ascórbico oral (consulta em 2026), fonte in… |
| ☐ | Cárie dentária (abordagem na atenção primária) — Prescrição | 1) Escovação com dentifrício fluoretado e fio dental, orientados individualmente; frequência e concentração do dentifrício: PENDENTE DE VERIFICAÇÃO (o caderno não detalha). 2) Flúor tópico (bochecho semanal ou diário ou gel trimestral) somente nas… |
| ☐ | Cárie dentária (abordagem na atenção primária) — Prescrição | …detalha). 2) Flúor tópico (bochecho semanal ou diário ou gel trimestral) somente nas situações coletivas de risco descritas; concentrações: PENDENTE DE VERIFICAÇÃO. 3) Aconselhamento dietético: reduzir a frequência de açúcar. 4) Dor odontogênica: analgésico simpl… |
| ☐ | Escoriações e traumatismos superficiais da pele — Tratamento | …do existirem. Em seguida, conduta imunológica conforme o quadro do Ministério da Saúde (ver prescrição). Curativo, analgesia e antibiótico: PENDENTE DE VERIFICAÇÃO (não constam na fonte lida). |
| ☐ | Escoriações e traumatismos superficiais da pele — Prescrição | …; aplicar em grupo muscular diferente do da vacina. 6) Analgésico: fichas Paracetamol e Dipirona sódica (Metamizol) deste app. Antibiótico: PENDENTE DE VERIFICAÇÃO (a fonte não indica). Base: Ministério da Saúde, Manual de Normas e Procedimentos para Vacinação, 2… |
| ☐ | Acidente por himenópteros (abelhas, vespas e formigas): envenenamento e anafilaxia — Prescrição | …: suporte clínico e manejo da rabdomiólise, hemólise e lesão renal aguda conforme a gravidade (sem esquema de hidratação definido na fonte: PENDENTE DE VERIFICAÇÃO). 4) Soroterapia: não disponível. Base: Ministério da Saúde, Guia de Vigilância em Saúde, 6ª ed., v… |
| ☐ | Traumatismo dentoalveolar (concussão, subluxação, luxação, avulsão e fraturas dentárias) — Prescrição | …m clorexidina sem álcool quando indicado. 2) Antibioticoterapia na luxação lateral conforme a condição bucodental (fármaco, dose e duração: PENDENTE DE VERIFICAÇÃO, não descritos para este quadro). 3) Vacina antitetânica conforme situação vacinal. 4) Contenção, r… |
| ☐ | Alveolite pós-exodontia (alveolite seca e supurada) — Prescrição | …x. 8 comprimidos/dia) (Cadernos de Atenção Básica nº 28, v. II, Quadro 61; conferir em bula Anvisa). Antibiótico (fármaco, dose e duração): PENDENTE DE VERIFICAÇÃO (a fonte não o especifica para este quadro; o Quadro 61 lista amoxicilina e estolato de eritromicin… |
| ☐ | Alveolite pós-exodontia (alveolite seca e supurada) — Prescrição | …clorexidina 0,12% ou polvidona iodada no alvéolo, aplicada pelo dentista. 3) Alveolite seca: antibiótico sistêmico segundo a fonte (esquema PENDENTE DE VERIFICAÇÃO). Base: Ministério da Saúde, Cadernos de Atenção Básica nº 28, v. II, cap. 2.21, urgências pós-oper… |
| ☐ | Luxação da articulação temporomandibular e disfunção temporomandibular aguda — Prescrição | …8 comprimidos/dia) (Cadernos de Atenção Básica nº 28, v. II, Quadro 61; conferir em bula Anvisa). Miorrelaxante (fármaco, dose e duração): PENDENTE DE VERIFICAÇÃO, não especificado na fonte. 2) Anti-inflamatório no deslocamento de disco e na disfunção muscular:… |
| ☐ | Queimadura ocular por radiação ultravioleta (fotoceratite) — Prescrição | …ótica, seguida de oclusão do olho (o exemplo da fonte é associação de acetato de retinol, aminoácidos, metionina e cloranfenicol; posologia PENDENTE DE VERIFICAÇÃO). 3) Atropina 1% colírio, 1 gota, se dor muito intensa, antes da oclusão. Base: Ministério da Saúde… |
| ☐ | Efeitos adversos da poliquimioterapia da hanseníase — Prescrição | …a 6 anos 0,5 mg, a cada 4 a 6 h (Formulário Terapêutico Nacional 2010, MS/Rename; abaixo de 2 anos o FTN não traz dose); corticoide (dose): PENDENTE DE VERIFICAÇÃO, não definida na fonte. 2) Anemia discreta pela dapsona: ácido fólico e complexo B (dose: ver a fic… |
| ☐ | Hepatite C na gestação — Prescrição | …1 e 6 meses), conforme o Manual de Normas e Procedimentos para Vacinação (MS, 2024); hepatite A: esquema e disponibilidade para a gestante PENDENTE DE VERIFICAÇÃO. Base: Ministério da Saúde, Manual de Gestação de Alto Risco (SAPS/DEPROS), 2022 (cap. 23.3). |
| ☐ | Doença falciforme e talassemia na gestação — Prescrição | …or via oral durante toda a gestação (doença falciforme). Analgesia na crise: escalonar potência conforme dor (fármacos e doses específicos: PENDENTE DE VERIFICAÇÃO, não constam no capítulo). Não prescrever ferro de rotina nem quelantes de ferro. Base: Ministério… |
| ☐ | Gestação após reprodução assistida — Prescrição | Progesterona micronizada (dose: PENDENTE DE VERIFICAÇÃO, o capítulo cita "doses variadas") até a 12ª semana. Limite de embriões transferidos: Resolução CFM… |
| ☐ | Leiomioma uterino na gestação — Prescrição | Dor por degeneração: anti-inflamatório não esteroidal (fármaco, dose e limite de uso na gestação: PENDENTE DE VERIFICAÇÃO; o capítulo não os detalha; observar restrições gestacionais) e, se refratária, opioide ou analgesi… |
| ☐ | Malformações fetais incompatíveis com a vida — Prescrição | …trículo), guiado por ultrassonografia, exclusivamente por especialista em medicina fetal; a concentração da solução não consta no capítulo (PENDENTE DE VERIFICAÇÃO). Base: Ministério da Saúde, Manual de Gestação de Alto Risco (SAPS/DEPROS), 2022 (cap. 70). |
| ☐ | Distúrbios do magnésio no recém-nascido (hipomagnesemia e hipermagnesemia) — Prescrição | 1) Hipomagnesemia: sulfato de magnésio 50%, 0,1 a 0,2 mL IM (PENDENTE DE VERIFICAÇÃO: a fonte, v. 3, cap. 26.2.1.3, não esclarece se o volume é por dose ou por kg; não prescrever sem c… |
| ☐ | Distúrbios do magnésio no recém-nascido (hipomagnesemia e hipermagnesemia) — Prescrição | …não prescrever sem conferir). Manutenção: 20 mg/kg/dia de sulfato de magnésio 50% VO (a fonte acrescenta "0,2 mL" sem esclarecer a unidade: PENDENTE DE VERIFICAÇÃO). 2) Hipermagnesemia grave/urgência: gluconato de cálcio 10%, 2 mL/kg EV em bolo, com monitorização… |
| ☐ | Infecções musculoesqueléticas neonatais (celulite e fascite necrosante, miosite, artrite séptica e osteomielite) — Prescrição | …ativos; anaeróbios nas formas necrosantes) pelo tempo: artrite séptica 3 semanas; osteomielite 4 a 6 semanas. Fármacos, doses e intervalos: PENDENTE DE VERIFICAÇÃO (a fonte não os especifica; seguir CCIH e o registro de sepse neonatal). 2) Drenagem/desbridamento… |
| ☐ | Necrose gordurosa subcutânea e escleredema neonatal — Prescrição | …dicação. 2) Hipercalcemia associada: restrição de cálcio e vitamina D e/ou corticoide sistêmico; etidronato em casos recalcitrantes (doses: PENDENTE DE VERIFICAÇÃO; a fonte não especifica). 3) Escleredema: suporte e tratamento da doença de base. Base: Ministério… |
| ☐ | Acne neonatal e melanose pustular transitória — Prescrição | 1) Acne leve e melanose: sem medicação, limpeza local. 2) Acne grave: peróxido de benzoíla 2,5% tópico (frequência e tempo: PENDENTE DE VERIFICAÇÃO). Base: Ministério da Saúde, Atenção à Saúde do Recém-Nascido: guia para os profissionais de saúde,… |
| ☐ | Acrodermatite enteropática (deficiência de zinco) — Prescrição | 1) Sulfato de zinco 5 mg/kg/dia, VO, dividido em 2 a 3 tomadas (PENDENTE DE VERIFICAÇÃO: a fonte, Quadro 14, não esclarece se a dose é do sal sulfato de zinco ou de zinco elementar; não p… |
| ☐ | Acrodermatite enteropática (deficiência de zinco) — Prescrição | …larece se a dose é do sal sulfato de zinco ou de zinco elementar; não prescrever sem conferir). 2) Casos graves: cloreto de zinco IV (dose: PENDENTE DE VERIFICAÇÃO). 3) Dosar zinco sérico a cada 6 a 12 meses. Base: Ministério da Saúde, Atenção à Saúde do Recém-Na… |
| ☐ | Constipação, flatulência e cólicas abdominais fisiológicas na gestação — Prescrição | …) Obstipação refratária: supositório de glicerina. 4) Hemorroidas: banho de assento morno; anestésico tópico se necessário (produto e dose: PENDENTE DE VERIFICAÇÃO). Base: Ministério da Saúde, Protocolos da Atenção Básica: Saúde das Mulheres (2016), Quadro 7 (p.… |
| ☐ | Estrias, cloasma gravídico, gengivite e rinite da gestação — Prescrição | …estação; evitar ácido retinoico (contraindicado na gestação e na amamentação). 2) Cloasma: filtro solar, no mínimo 3 vezes ao dia (produto: PENDENTE DE VERIFICAÇÃO); ácido azelaico permitido (concentração e posologia: PENDENTE DE VERIFICAÇÃO). 3) Gengivite: escov… |
| ☐ | Estrias, cloasma gravídico, gengivite e rinite da gestação — Prescrição | …2) Cloasma: filtro solar, no mínimo 3 vezes ao dia (produto: PENDENTE DE VERIFICAÇÃO); ácido azelaico permitido (concentração e posologia: PENDENTE DE VERIFICAÇÃO). 3) Gengivite: escova macia, fio dental, massagem gengival, bochechos com solução antisséptica — o… |
| ☐ | Proctocolite alérgica induzida por proteína alimentar — Prescrição | Sem medicamento. Dieta e fórmula conforme acima; cálcio e vitamina D para a mãe em dieta de exclusão (dose: PENDENTE DE VERIFICAÇÃO, a fonte não especifica). Base: Sociedade Brasileira de Pediatria, Departamento Científico de Gastr… |

## Prioridade 3 — completar informação (sem risco de dose)

### PENDENTE DE VERIFICAÇÃO em apresentação/nome comercial/outros (31)

Conferir em: bula Anvisa (Bulário Eletrônico) e lista CMED vigente; PCDT/Conitec se for medicamento de alto custo.
Arquivo: `dados/seed_meds.json`

| Feito | Onde | O que conferir |
|:---:|---|---|
| ☐ | Tiotepa — Apresentações | PENDENTE DE VERIFICAÇÃO (consulte a bula) |
| ☐ | Trabectedina — Apresentações | PENDENTE DE VERIFICAÇÃO (consulte a bula) |
| ☐ | Fezolinetante — Nomes comerciais | PENDENTE DE VERIFICAÇÃO (sem registro na lista CMED 10/2026) |
| ☐ | Fezolinetante — Apresentações | PENDENTE DE VERIFICAÇÃO (consulte a bula) |
| ☐ | Estavudina — Apresentações | PENDENTE DE VERIFICAÇÃO (consulte a bula) |
| ☐ | Benzoilmetronidazol — Apresentações | PENDENTE DE VERIFICAÇÃO (consulte a bula) |
| ☐ | Metildigoxina — Nomes comerciais | PENDENTE DE VERIFICAÇÃO (sem registro na lista CMED 10/2026) |
| ☐ | Metildigoxina — Apresentações | PENDENTE DE VERIFICAÇÃO (consulte a bula) |
| ☐ | Somatostatina — Apresentações | PENDENTE DE VERIFICAÇÃO (consulte a bula) |
| ☐ | Fruquintinibe — Nomes comerciais | PENDENTE DE VERIFICAÇÃO (sem registro na lista CMED 10/2026) |
| ☐ | Fruquintinibe — Apresentações | PENDENTE DE VERIFICAÇÃO (consulte a bula) |
| ☐ | Glofitamabe — Contraindicações | PENDENTE DE VERIFICAÇÃO — consultar a bula. |
| ☐ | Glofitamabe — Gestação | PENDENTE DE VERIFICAÇÃO — risco embriofetal esperado; contracepção durante o tratamento (ver bula). |
| ☐ | Glofitamabe — Lactação | PENDENTE DE VERIFICAÇÃO — consultar a bula. |
| ☐ | Sepse e choque séptico — itens | Dose de estresse: PENDENTE DE VERIFICAÇÃO em fonte brasileira (a diretriz pediátrica da Surviving Sepsis Campaign não define dose). Considera… |
| ☐ | Prednisona — Revisão — via VO (crise de asma, ≥ 2 anos) | ….com). Teto da GINA 2024 na crise de asma, igual ao Plantão (decisão do autor, 26/11/2026). Entre 2 e 5 anos a GINA pode trazer teto menor: PENDENTE DE VERIFICAÇÃO. |
| ☐ | Prednisona — Revisão — via VO (crise de asma, < 2 anos) | ….com). Teto da GINA 2024 na crise de asma, igual ao Plantão (decisão do autor, 26/11/2026). Entre 2 e 5 anos a GINA pode trazer teto menor: PENDENTE DE VERIFICAÇÃO. |
| ☐ | Prednisolona (solução oral) — Revisão — via VO (crise de asma, ≥ 2 anos) | ….com). Teto da GINA 2024 na crise de asma, igual ao Plantão (decisão do autor, 26/11/2026). Entre 2 e 5 anos a GINA pode trazer teto menor: PENDENTE DE VERIFICAÇÃO. |
| ☐ | Prednisolona (solução oral) — Revisão — via VO (crise de asma, < 2 anos) | ….com). Teto da GINA 2024 na crise de asma, igual ao Plantão (decisão do autor, 26/11/2026). Entre 2 e 5 anos a GINA pode trazer teto menor: PENDENTE DE VERIFICAÇÃO. |
| ☐ | Captopril — al — via VO | Não usar esta calculadora para recém-nascidos: a dose inicial é muito menor (ver ficha). Dose inicial pediátrica: PENDENTE DE VERIFICAÇÃO (a tabela da SBP 2019 diverge do valor usado aqui). Titular com PA, potássio e creatinina. |
| ☐ | Metformina — fixo — via VO (DM2, ≥ 10 anos) | Início 500 mg 2x/dia com as refeições; ajustes e dose máxima pediátrica: PENDENTE DE VERIFICAÇÃO. |
| ☐ | Pirimetamina — Observação (calculadora) — via VO (toxoplasmose, criança) | 1 mg/kg/dia dividido em 2 doses iguais. Duração e teto: PENDENTE DE VERIFICAÇÃO. |
| ☐ | Praziquantel — Observação (calculadora) — via VO (esquistossomose) | Esquistossomose: 20 mg/kg 3x no mesmo dia (intervalo de 4-6 h). Clonorquíase/opistorquíase: 25 mg/kg 3x no mesmo dia. Idade mínima: PENDENTE DE VERIFICAÇÃO. |
| ☐ | Levofloxacino — Observação (calculadora) — via VO/EV (antraz inalatório pós-exposição ou peste, ≥ 6 meses) | …2/12 h (máx. 250 mg por dose). Comprimidos só acima de 30 kg. Uso pediátrico por mais de 14 dias não foi estudado. Doses a partir de 50 kg: PENDENTE DE VERIFICAÇÃO. |
| ☐ | Remdesivir — Observação (calculadora) — via EV (≥ 28 dias e 3 a < 40 kg — manutenção) | Ataque 5 mg/kg no 1º dia; depois 2,5 mg/kg 1x/dia. 40 kg ou mais: 200 mg no 1º dia e 100 mg/dia. Entre 1,5 e < 3 kg: PENDENTE DE VERIFICAÇÃO (tabela da bula). |
| ☐ | Metimazol (Tiamazol) — Observação (calculadora) — via VO (hipertireoidismo, criança — início) | Início 0,4 mg/kg/dia dividido em 3 tomadas de 8/8 h. Manutenção: PENDENTE DE VERIFICAÇÃO. Preferido ao propiltiouracil em crianças (risco hepático). Dose máxima em mg: o rótulo não fixa te… |
| ☐ | Pegfilgrastim — fixo — via SC (quimioterapia mielossupressora) | ≥ 45 kg: 6 mg 1x por ciclo. Abaixo de 45 kg: dose por peso — PENDENTE DE VERIFICAÇÃO (tabela da bula). |
| ☐ | Filgrastim peguilado — fixo — via SC (quimioterapia mielossupressora) | ≥ 45 kg: 6 mg 1x por ciclo. Abaixo de 45 kg: dose por peso — PENDENTE DE VERIFICAÇÃO (tabela da bula). |
| ☐ | Tocilizumabe — fixo — via EV/SC (AIJ poliarticular) | EV a cada 4 semanas: < 30 kg 10 mg/kg; ≥ 30 kg 8 mg/kg. SC: < 30 kg 162 mg a cada 3 semanas; ≥ 30 kg: PENDENTE DE VERIFICAÇÃO. |
| ☐ | Tocilizumabe — Observação (calculadora) — via EV/SC (AIJ poliarticular) | AIJ sistêmica (≥ 2 anos) e síndrome de liberação de citocinas: dose PENDENTE DE VERIFICAÇÃO. |
| ☐ | Rabeprazol — fixo — via VO (≥ 12 anos) | DRGE sintomática: 20 mg 1x/dia (duração: PENDENTE DE VERIFICAÇÃO). |

### Prescrição sem a linha "Base:" (referência) (16)

Conferir em: a diretriz que embasou a prescrição (sociedade/ano).
Arquivo: `dados/diseases.json (campo prescricao)`

| Feito | Onde | O que conferir |
|:---:|---|---|
| ☐ | Desnutrição grave (SAM) (Pediatria) | Acrescentar a linha "Base: ..." com a diretriz usada |
| ☐ | Apendicite aguda (Cirurgia Geral) | Acrescentar a linha "Base: ..." com a diretriz usada |
| ☐ | Colecistite aguda (Cirurgia Geral) | Acrescentar a linha "Base: ..." com a diretriz usada |
| ☐ | Obstrução intestinal (Cirurgia Geral) | Acrescentar a linha "Base: ..." com a diretriz usada |
| ☐ | Hérnia inguinal encarcerada (Cirurgia Geral) | Acrescentar a linha "Base: ..." com a diretriz usada |
| ☐ | Abdome agudo perfurativo (Cirurgia Geral) | Acrescentar a linha "Base: ..." com a diretriz usada |
| ☐ | Pancreatite aguda (Cirurgia Geral) | Acrescentar a linha "Base: ..." com a diretriz usada |
| ☐ | Diverticulite aguda (Cirurgia Geral) | Acrescentar a linha "Base: ..." com a diretriz usada |
| ☐ | Pré-eclâmpsia/eclâmpsia (Ginecologia e Obstetrícia) | Acrescentar a linha "Base: ..." com a diretriz usada |
| ☐ | Gravidez ectópica (Ginecologia e Obstetrícia) | Acrescentar a linha "Base: ..." com a diretriz usada |
| ☐ | Hemorragia pós-parto (Ginecologia e Obstetrícia) | Acrescentar a linha "Base: ..." com a diretriz usada |
| ☐ | Descolamento prematuro de placenta (Ginecologia e Obstetrícia) | Acrescentar a linha "Base: ..." com a diretriz usada |
| ☐ | Mola hidatiforme (Ginecologia e Obstetrícia) | Acrescentar a linha "Base: ..." com a diretriz usada |
| ☐ | Politrauma (avaliação inicial) (Urgência e Emergência) | Acrescentar a linha "Base: ..." com a diretriz usada |
| ☐ | Conjuntivite aguda (Pediatria) | Acrescentar a linha "Base: ..." com a diretriz usada |
| ☐ | Impetigo (Pediatria) | Acrescentar a linha "Base: ..." com a diretriz usada |

### Calculadora pediátrica sem ficha de medicamento (2)

Conferir em: decidir: criar a ficha (com fonte) ou manter só como protocolo de referência.
Arquivo: `dados/ped_db.json e dados/seed_meds.json`

| Feito | Onde | O que conferir |
|:---:|---|---|
| ☐ | Dimenidrato | Existe na calculadora, mas não há ficha com esse nome |
| ☐ | Pirvínio | Existe na calculadora, mas não há ficha com esse nome |

## Conferidas pelo autor — diferença esperada (22)

Não contam nas prioridades. Lista em `ferramentas/revisao_conferidas.json`; se o dado mudar, o item volta para a prioridade de origem.

| Feito | Onde | Diferença | Por que é esperada | Data |
|:---:|---|---|---|---|
| ☑ | Captopril | Ficha (Pediatria): 0,01-0,05 mg/kg/dose · Calculadora: VO 0,3-0,5 mg/kg/dose | Faixas de idades diferentes: a ficha cita o recém-nascido; a calculadora é da criança (SBP 2019). | 26/11/2026 |
| ☑ | Metilprednisolona (succinato) | Ficha (Pediatria): 15-30 mg/kg/dia · Calculadora: EV/IM (asma grave, NHLBI) 1-2 mg/kg/dia | Indicações diferentes: a ficha cita a pulsoterapia; a calculadora é da asma grave (e cita a pulsoterapia no texto). | 26/11/2026 |
| ☑ | Bradicardia e taquiarritmias — Adenosina — 2ª dose (EV rápido + flush SF) | Plantão: 0,2 mg/kg/dose · máx. 12 mg · Calculadora: EV (TSV, < 50 kg) 0,05-0,1 mg/kg/dose (dose fora da faixa) | O Plantão segue o PALS (2ª dose 0,2 mg/kg); a calculadora segue o rótulo FDA (aumentos de 0,05-0,1 mg/kg). | 26/11/2026 |
| ☑ | Crise convulsiva / estado de mal epiléptico — Midazolam (sem acesso venoso) (IM) | Plantão: 0,2 mg/kg/dose · máx. 10 mg · Calculadora: IM (sedação, 1 a 15 anos) 0,05-0,15 mg/kg/dose · máx. 10 mg (dose fora da faixa) | Indicações diferentes: convulsão (AES 2016) no Plantão; sedação (bula) na calculadora. | 26/11/2026 |
| ☑ | Sepse e choque séptico — Hidrocortisona (choque refratário a catecolaminas) (EV) | Plantão: 2 mg/kg/dose · máx. 100 mg · Calculadora: EV/IM 5-10 mg/kg/dose · máx. 250 mg (dose fora da faixa) | Indicações diferentes: choque/insuficiência adrenal no Plantão (a calculadora traz 2-3 mg/kg, máx. 100 mg, no texto da crise adrenal); a faixa numérica da calculadora é da anafilaxia (SAMU APed26, desde 27/11/2026). | 26/11/2026 |
| ☑ | Intubação em sequência rápida — Rocurônio (EV) | Plantão: 1 mg/kg/dose · máx. 100 mg · Calculadora: EV (intubação) 0,45-0,6 mg/kg/dose (dose fora da faixa) | O Plantão segue o PALS para sequência rápida (0,6-1,2 mg/kg); o rótulo FDA traz só a intubação eletiva e não recomenda sequência rápida em pediatria. | 26/11/2026 |
| ☑ | Intubação em sequência rápida — Succinilcolina (EV) | Plantão: 1,5 mg/kg/dose · máx. 150 mg · Calculadora: EV (lactente e criança pequena) 2 mg/kg/dose; EV (criança maior e adolescente) 1 mg/kg/dose (dose fora da faixa) | Diretrizes diferentes: o Plantão (PALS) usa 1,5 mg/kg e cita 2 mg/kg no lactente; a calculadora segue o rótulo FDA por idade. | 26/11/2026 |
| ☑ | Dipirona sódica (Metamizol) | faixa da ficha sai da faixa da calculadora — Ficha: 10-25 mg/kg/dose · Calculadora: VO 10-12 mg/kg/dose; IM/EV 15-25 mg/kg/dose | Vias diferentes: a ficha junta VO e EV (10-25); a calculadora separa VO 10-12 e IM/EV 15-25. | 26/11/2026 |
| ☑ | Naproxeno | faixa da ficha sai da faixa da calculadora — Ficha: 10-15 mg/kg/dia · Calculadora: VO (artrite idiopática juvenil, > 2 anos) 10 mg/kg/dia | A calculadora (10 mg/kg/dia, teto 15 mg/kg/dia) está dentro da faixa da ficha. | 26/11/2026 |
| ☑ | Metimazol (Tiamazol) | faixa da ficha sai da faixa da calculadora — Ficha: 0,2-0,5 mg/kg/dia · Calculadora: VO (hipertireoidismo, criança — início) 0,4 mg/kg/dia | A dose inicial da calculadora (0,4 mg/kg/dia) está dentro da faixa da ficha. | 26/11/2026 |
| ☑ | Cefuroxima | faixa da ficha sai da faixa da calculadora — Ficha: 30 mg/kg/dia; 75-150 mg/kg/dia · Calculadora: VO 20-30 mg/kg/dia; EV/IM (> 3 meses) 50-100 mg/kg/dia | A ficha cita 150 mg/kg/dia, que o rótulo reserva para osso e articulação (já no texto da calculadora). | 26/11/2026 |
| ☑ | Gentamicina | faixa da ficha sai da faixa da calculadora — Ficha: 4-5 mg/kg/dia; 5-7,5 mg/kg/dia · Calculadora: EV/IM 5-7,5 mg/kg/dia | Idades diferentes: a ficha cita o recém-nascido (4-5 mg/kg/dia); a calculadora é da criança. | 26/11/2026 |
| ☑ | Levofloxacino | faixa da ficha sai da faixa da calculadora — Ficha: 5-10 mg/kg/dose · Calculadora: VO/EV (antraz inalatório pós-exposição ou peste, ≥ 6 meses) 8 mg/kg/dose | Indicações diferentes: a ficha cita tuberculose MDR e casos selecionados; a calculadora é do rótulo FDA (antraz e peste). | 26/11/2026 |
| ☑ | Oxcarbazepina | faixa da ficha sai da faixa da calculadora — Ficha: 8-10 mg/kg/dia; 60 mg/kg/dia · Calculadora: VO (adjuvante, 2 a 16 anos) 8-10 mg/kg/dia | Os 60 mg/kg/dia da ficha valem só de 2 a < 4 anos, como no rótulo FDA (texto da calculadora). | 26/11/2026 |
| ☑ | Benznidazol | faixa da ficha sai da faixa da calculadora — Ficha: 5-8 mg/kg/dia; 5-10 mg/kg/dia · Calculadora: VO (Chagas, 2 a 12 anos) 5-8 mg/kg/dia | A ficha registra o valor antigo sem fonte (5-10) ao lado do rótulo FDA (5-8), que é o usado na calculadora. | 26/11/2026 |
| ☑ | Infecção do trato urinário na infância — Cefalexina | Prescrição: "cefalexina 10 mg/kg/dia." · Calculadora: VO 25-100 mg/kg/dia | Dose de profilaxia (10 mg/kg/dia), não de tratamento. | 26/11/2026 |
| ☑ | Infecção do trato urinário na infância — Nitrofurantoína | Prescrição: "nitrofurantoína 1-2 mg/kg/dia" · Calculadora: VO 5-7 mg/kg/dia | Dose de profilaxia (1-2 mg/kg/dia), não de tratamento. | 26/11/2026 |
| ☑ | Febre sem sinais de localização (lactente) — Cefotaxima | Prescrição: "cefotaxima 200-300 mg/kg/dia 6/6 h" · Calculadora: EV/IM (1 mês a 12 anos, < 50 kg) 50-180 mg/kg/dia | Dose de meningite, acima da faixa geral do rótulo FDA usada na calculadora; sem fonte brasileira com dose de meningite (o FTN 2010 só traz 50 mg/kg/dose por idade e peso no RN). Decisão do autor. | 27/11/2026 |
| ☑ | Refluxo vesicoureteral — Cefalexina | Prescrição: "Cefalexina 10 mg/kg/dia à noite" · Calculadora: VO 25-100 mg/kg/dia | Dose de profilaxia (10 mg/kg/dia à noite), não de tratamento. | 26/11/2026 |
| ☑ | Hidronefrose antenatal — Amoxicilina | Prescrição: "Amoxicilina 10 mg/kg/dia profilática em casos selecionados." · Calculadora: VO 25-90 mg/kg/dia | Dose de profilaxia (10 mg/kg/dia), não de tratamento. | 26/11/2026 |
| ☑ | Infecção relacionada à assistência em unidade neonatal e prevenção de infecção hospitalar — Ampicilina | Prescrição: "ampicilina 200 mg/kg/dia com gentamicina 5 mg/kg/dia" · Calculadora: EV 50-200 mg/kg/dia; EV (meningite) 300-400 mg/kg/dia | Dose neonatal do guia Atenção à Saúde do RN (MS 2014, v. 2 cap. 14.2.1); a calculadora é da criança. | 27/11/2026 |
| ☑ | Infecção relacionada à assistência em unidade neonatal e prevenção de infecção hospitalar — Amicacina | Prescrição: "amicacina 20 mg/kg/dia quando a unidade tiver resistência à gentamicina" · Calculadora: EV/IM 15 mg/kg/dia | Dose neonatal do guia Atenção à Saúde do RN (MS 2014, v. 2 cap. 14.2.1); a calculadora é da criança. | 27/11/2026 |
