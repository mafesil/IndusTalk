/* =========================================================
   GRAMÁTICA · ESPAÑOL — aba de leitura (prévia v18, 2026-12-22)
   65 lições A1→C1 + 5 revisões de nível, explicando como,
   quando e por que usar. Progresso próprio, separado do inglês.
   Gerado por juntar-conteudo-es.py a partir dos conteudo-es-*.json.
   ========================================================= */
const GRAM_ES_KEY="industalk_gramatica_es_v1";
const GRAM_ES_MAPA=[
 {
  "tempo": "Presente",
  "uso": "Rotina e fatos",
  "ex": "Trabajo todos los días.",
  "pt": "Trabalho todos os dias.",
  "licao": "e08"
 },
 {
  "tempo": "Gerúndio e estar + gerúndio",
  "uso": "Acontecendo agora (presente contínuo)",
  "ex": "Estoy trabajando ahora.",
  "pt": "Estou trabalhando agora.",
  "licao": "e29"
 },
 {
  "tempo": "Pretérito indefinido",
  "uso": "Passado concluído com momento definido",
  "ex": "Ayer cambié el sello.",
  "pt": "Ontem troquei o selo.",
  "licao": "e20"
 },
 {
  "tempo": "Pretérito imperfecto",
  "uso": "Hábito e descrição no passado",
  "ex": "Antes la máquina vibraba mucho.",
  "pt": "Antes a máquina vibrava muito.",
  "licao": "e21"
 },
 {
  "tempo": "Pretérito perfecto",
  "uso": "Passado ligado ao presente",
  "ex": "Hoy he revisado el decantador.",
  "pt": "Hoje revisei o decanter.",
  "licao": "e23"
 },
 {
  "tempo": "Pretérito pluscuamperfecto",
  "uso": "O passado do passado",
  "ex": "El rodamiento ya había fallado antes de la alarma.",
  "pt": "O rolamento já tinha falhado antes do alarme.",
  "licao": "e30"
 },
 {
  "tempo": "Futuro próximo (ir a + infinitivo)",
  "uso": "Plano ou intenção próxima",
  "ex": "Vamos a parar el decantador el viernes.",
  "pt": "Vamos parar o decanter na sexta.",
  "licao": "e24"
 },
 {
  "tempo": "Futuro simples",
  "uso": "Futuro: promessa, previsão, probabilidade",
  "ex": "Revisaré el motor mañana.",
  "pt": "Revisarei o motor amanhã.",
  "licao": "e25"
 },
 {
  "tempo": "Futuro perfecto",
  "uso": "Terminado antes de um prazo futuro; suposição sobre o passado (habrá salido)",
  "ex": "Para el viernes habré cambiado el sello.",
  "pt": "Até sexta terei trocado o selo.",
  "licao": "e31"
 },
 {
  "tempo": "Condicional simples",
  "uso": "Hipótese, conselho, cortesia e probabilidade no passado (serían las ocho)",
  "ex": "Me gustaría revisar el informe.",
  "pt": "Eu gostaria de revisar o relatório.",
  "licao": "e26"
 },
 {
  "tempo": "Condicional perfecto",
  "uso": "O que teria acontecido",
  "ex": "Habría cambiado el sello antes.",
  "pt": "Eu teria trocado o selo antes.",
  "licao": "e31"
 },
 {
  "tempo": "Imperativo afirmativo e negativo",
  "uso": "Ordens e instruções (afirmativo na lição do imperativo afirmativo; negativo na do imperativo negativo)",
  "ex": "Apague la máquina, por favor.",
  "pt": "Desligue a máquina, por favor. (usted, formal)",
  "licao": "e27"
 },
 {
  "tempo": "Subjuntivo presente",
  "uso": "Desejo, emoção, dúvida, avaliação, influência, finalidade e tempo futuro (formação na lição do subjuntivo presente; usos nas duas seguintes)",
  "ex": "Quiero que revises el nivel de aceite.",
  "pt": "Quero que você revise o nível do óleo.",
  "licao": "e32"
 },
 {
  "tempo": "Subjuntivo imperfecto",
  "uso": "Hipótese e passado do subjuntivo (formação e si nas condicionais; usos completos na lição do subjuntivo imperfecto)",
  "ex": "Si tuviera tiempo, lo revisaría hoy.",
  "pt": "Se eu tivesse tempo, revisaria hoje.",
  "licao": "e35"
 },
 {
  "tempo": "Subjuntivo perfecto e pluscuamperfecto",
  "uso": "Ação concluída vista do presente (haya hecho) e passado imaginado ou arrependimento (hubiera hecho)",
  "ex": "Espero que hayan terminado la revisión. Ojalá hubiera terminado ayer.",
  "pt": "Espero que tenham terminado a revisão. Tomara que tivesse terminado ontem.",
  "licao": "e45"
 },
 {
  "tempo": "Subjuntivo futuro (reconhecimento)",
  "uso": "Leis, contratos e provérbios; composto hubiere + particípio",
  "ex": "Si fuere necesario, se suspenderá la actividad.",
  "pt": "Se for necessário, a atividade será suspensa.",
  "licao": "e56"
 }
];
const GRAM_ES_NIVEIS=[
 {
  "nivel": "A1",
  "nome": "Iniciante",
  "objetivos": [
   "Apresentar-se e tratar as pessoas com tú e usted",
   "Dizer quem é e de onde é com ser, onde está com estar e que algo existe com hay, e dizer números, hora e data",
   "Descrever equipamentos e pessoas com gênero, número, artigos e adjetivos corretos, inclusive buen, gran, primer, mal e os ordinais de primero a décimo",
   "Falar da rotina no presente, inclusive verbos irregulares e reflexivos",
   "Dizer do que gosta com gustar e indicar posse, distância e lugar",
   "Fazer perguntas básicas e negar"
  ]
 },
 {
  "nivel": "A2",
  "nome": "Básico",
  "objetivos": [
   "Usar preposições, localizar no espaço (detrás de, delante de, encima de, debajo de, al lado de, cerca de, lejos de), guardar regências e escolher por e para sem travar",
   "Usar pronomes de objeto, indefinidos e comparar equipamentos e medições, inclusive cada vez más/menos e cuanto más… más",
   "Contar o que aconteceu combinando indefinido, imperfecto e pretérito perfecto, com hubo × había para existência no passado",
   "Falar de planos, futuro, obrigação e conselhos",
   "Dar instruções no imperativo afirmativo e negativo com pronomes e usar a fórmula que venga para terceiro",
   "Dizer o que está em curso com estar + gerúndio e o resultado com estar + particípio"
  ]
 },
 {
  "nivel": "B1",
  "nome": "Intermediário",
  "objetivos": [
   "Ordenar fatos passados com pluscuamperfecto e dizer o que já estará pronto e o que teria acontecido (habré/habría hecho)",
   "Usar o subjuntivo presente para desejo, dúvida, emoção, avaliação e influência, e em orações de tempo futuro, finalidade, condição e concessão e com ojalá",
   "Formar hipóteses com si",
   "Usar passiva com ser, passiva reflexa, se impessoal e relativos, marcar fase e duração com perífrases (acabar de + infinitivo, llevar + gerúndio) e distinguir ser/estar + adjetivo e verbos de mudança (ponerse, quedarse, volverse)",
   "Relatar o que outra pessoa disse e ligar ideias com conectores (porque, por eso, tan… que, sin embargo, pero × sino)",
   "Evitar falsos amigos e acentuar corretamente"
  ]
 },
 {
  "nivel": "B2",
  "nome": "Pós-intermediário",
  "objetivos": [
   "Usar o subjuntivo imperfecto, perfecto e pluscuamperfecto",
   "Falar de hipóteses passadas e mistas",
   "Usar concessivas, temporais e relativos avançados",
   "Relatar ordens e pedidos",
   "Usar perífrases aspectuais e verbos pronominais com precisão, o se de acidente e a duplicação de objetos",
   "Escrever relatórios com marcadores formais, formar diminutivos e aumentativos, usar a apócope ampliada e recién + particípio, resolver o gênero difícil, reconhecer leísmo e laísmo, avaliar fatos e corrigir impressões com el hecho de que e no es que, e graduar a dúvida com quizás"
  ]
 },
 {
  "nivel": "C1",
  "nome": "Avançado",
  "objetivos": [
   "Reconhecer subjuntivo futuro e fórmulas fixas",
   "Dar ênfase com ordem marcada e orações escindidas",
   "Condensar ideias com orações reduzidas e argumentar com por más que, así + subjuntivo, ni que e de haberlo sabido",
   "Suavizar afirmações e pedidos com modalidade e aplicar a correlação de tempos",
   "Escrever espanhol técnico preciso de manutenção e revisar a ortografia avançada",
   "Reconhecer variedades (voseo, leísmo, léxico regional), usar vosotros na Espanha e ordenar e colocar os pronomes átonos, reconhecendo laísmo/loísmo sem produzi-los"
  ]
 }
];
const GRAM_ES_LICOES=[
 {
  "id": "e01",
  "n": 1,
  "nivel": "A1",
  "titulo": "Pronomes pessoais e tratamento",
  "subtitulo": "Yo, tú, usted, vosotros e ustedes — e quando o sujeito some",
  "objetivo": "Escolher o pronome certo para cada pessoa e para cada grau de formalidade, e entender por que ele costuma ficar de fora da frase.",
  "ideia": [
   "Pronome pessoal sujeito é a palavra que indica quem faz a ação ou de quem se fala: yo (eu), tú (você, informal), él (ele), ella (ela), nosotros/nosotras (nós), vosotros/vosotras (vocês, informal, usado sobretudo na Espanha), ellos/ellas (eles/elas) e ustedes (vocês, forma geral na América Latina e forma formal na Espanha). Para falar com uma pessoa com respeito ou distância — um chefe, um cliente, uma pessoa mais velha que você ainda não conhece — usa-se usted, que equivale a um «o senhor/a senhora» mais leve que o do português: serve também em situações formais comuns, sem soar tão cerimonioso.",
   "Na maioria das frases, o espanhol omite o pronome sujeito, porque a terminação do verbo (a palavra da ação) já mostra quem é a pessoa: «Soy técnico» (Sou técnico) já diz que é «eu». O pronome aparece quando queremos dar ênfase, fazer contraste («Yo reviso el motor y tú revisas la bomba» — Eu reviso o motor e você revisa a bomba), evitar ambiguidade ou responder de forma curta. Repare que usted e ustedes usam o verbo na terceira pessoa (a mesma forma de él/ella e ellos/ellas), embora falem com a pessoa que está na sua frente.",
   "Uma nota de reconhecimento: em partes da América Latina, como a Argentina e o Uruguai, ouve-se vos no lugar de tú, com formas próprias do verbo («vos tenés» em vez de «tú tienes» — você tem). Nesta etapa, basta reconhecer; o tratamento que você vai usar é tú para informal e usted para formal."
  ],
  "quando": {
   "intro": "Use cada pronome conforme a pessoa e a relação que você tem com ela:",
   "sinais": [
    "Falar de si mesmo: yo — «Yo soy de Brasil» (Eu sou do Brasil), embora o yo possa sair: «Soy de Brasil».",
    "Falar com amigo, colega próximo ou criança: tú, o tratamento informal.",
    "Falar com chefe, cliente, autoridade ou pessoa mais velha desconhecida: usted, o tratamento formal.",
    "Falar com um grupo de amigos na Espanha: vosotros (masculino ou misto) ou vosotras (só mulheres).",
    "Falar com um grupo na América Latina, ou com um grupo de forma formal na Espanha: ustedes.",
    "Dar ênfase ou contrastar pessoas: o pronome aparece — «Yo hablo español y ella habla portugués» (Eu falo espanhol e ela fala português).",
    "Evitar confusão entre él, ella e usted, que compartilham a mesma forma do verbo: manter o pronome deixa claro de quem se fala."
   ]
  },
  "como": {
   "formula": "(pronome sujeito) + verbo conjugado para essa pessoa — o pronome entre parênteses costuma ser omitido",
   "linhas": [
    [
     "yo",
     "eu",
     "Yo soy técnico.",
     "Eu sou técnico."
    ],
    [
     "tú",
     "você (informal)",
     "Tú hablas español.",
     "Você fala espanhol."
    ],
    [
     "él / ella / usted",
     "ele / ela / o senhor, a senhora",
     "Usted es el supervisor.",
     "O senhor é o supervisor."
    ],
    [
     "nosotros / nosotras",
     "nós (masculino ou misto / só mulheres)",
     "Nosotros hablamos español.",
     "Nós falamos espanhol."
    ],
    [
     "vosotros / vosotras",
     "vocês (informal, Espanha)",
     "Vosotros habláis español.",
     "Vocês falam espanhol. (Espanha)"
    ],
    [
     "ellos / ellas / ustedes",
     "eles / elas / vocês (geral ou formal)",
     "Ustedes son operadores.",
     "Vocês são operadores."
    ]
   ],
   "notas": [
    "Usted e ustedes combinam com o verbo na terceira pessoa: «usted es», «ustedes son» — nunca com a forma de tú ou de vosotros.",
    "Nosotros, vosotros e ellos mudam para nosotras, vosotras e ellas quando o grupo é formado só por mulheres; grupo misto usa a forma masculina.",
    "Omitir o pronome é o normal, não uma economia: repetir yo em toda frase soa pesado e pode parecer ênfase sem querer.",
    "Tú (com acento) é o pronome «você»; tu (sem acento) é «teu/seu», possessivo que você verá na lição de possessivos.",
    "Você vai aprender vosotros para reconhecer e também usar em contexto da Espanha (grupo informal); no uso geral, o plural é ustedes, válido na América Latina e formal na Espanha."
   ]
  },
  "exemplos": [
   [
    "Yo soy de Brasil.",
    "Eu sou do Brasil."
   ],
   [
    "Tú hablas español muy bien.",
    "Você fala espanhol muito bem."
   ],
   [
    "Ella es profesora.",
    "Ela é professora."
   ],
   [
    "Nosotros hablamos español en la planta.",
    "Nós falamos espanhol na planta (na fábrica)."
   ],
   [
    "Ustedes son bienvenidos.",
    "Vocês são bem-vindos."
   ],
   [
    "Yo soy técnico de mantenimiento.",
    "Eu sou técnico de manutenção."
   ],
   [
    "Usted habla español, ¿verdad?",
    "O senhor fala espanhol, não é?"
   ],
   [
    "Él es mecánico.",
    "Ele é mecânico."
   ],
   [
    "Nosotros somos del equipo de vibración.",
    "Nós somos da equipe de vibração."
   ],
   [
    "Ellos son operadores del decantador.",
    "Eles são operadores do decanter (em espanhol, decantador: a centrífuga decantadora)."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: tú × usted, vosotros × ustedes",
   "texto": "Tú é para proximidade; usted marca respeito ou distância. Vosotros é o plural informal da Espanha; ustedes é o plural usado na América Latina em qualquer situação e, na Espanha, no tratamento formal. Usar ustedes com amigos na América Latina é o normal, não formalidade excessiva.",
   "pares": [
    [
     "Tú eres mi amigo.",
     "Você é meu amigo. (informal)"
    ],
    [
     "Usted es mi jefe.",
     "O senhor é meu chefe. (formal)"
    ],
    [
     "Vosotros sois mis amigos.",
     "Vocês são meus amigos. (Espanha, informal)"
    ],
    [
     "Ustedes son mis amigos.",
     "Vocês são meus amigos. (América Latina, ou formal na Espanha)"
    ]
   ]
  },
  "erros": [
   [
    "Usted eres el supervisor.",
    "Usted es el supervisor.",
    "Usted usa o verbo na terceira pessoa, como él/ella: es, não eres."
   ],
   [
    "Ella es técnico.",
    "Ella es técnica.",
    "A profissão concorda com a pessoa: para uma mulher, técnica."
   ],
   [
    "Nosotras somos técnicos.",
    "Nosotras somos técnicas.",
    "Se o grupo é só de mulheres (nosotras), o adjetivo (a palavra que qualifica: técnicas) também vai para o feminino."
   ]
  ],
  "resumo": [
   "Yo, tú, él/ella/usted, nosotros/nosotras, vosotros/vosotras, ellos/ellas/ustedes são os pronomes sujeito básicos.",
   "Tú é informal; usted é formal e usa o verbo na terceira pessoa.",
   "Vosotros é o plural informal da Espanha; ustedes é o plural geral da América Latina e o formal da Espanha.",
   "O pronome sujeito costuma ser omitido, porque a terminação do verbo já indica a pessoa.",
   "O pronome aparece para ênfase, contraste ou para evitar ambiguidade."
  ],
  "treino": [
   [
    "Complete com o pronome: «___ soy de Brasil» (eu).",
    "«yo». E, na prática, você pode até omitir: «Soy de Brasil» já deixa claro que é «eu», porque soy é a forma de yo."
   ],
   [
    "Você vai falar pela primeira vez com o gerente da planta. Usa tú ou usted?",
    "«usted», porque é uma situação formal, de respeito e distância. Com um colega próximo, aí sim, tú."
   ],
   [
    "Você fala com um grupo de amigos. Que pronome usa na Espanha, e qual usa no México?",
    "«vosotros» na Espanha (informal); «ustedes» no México — como em geral na América Latina —, que lá serve para qualquer grupo."
   ]
  ]
 },
 {
  "id": "e02",
  "n": 2,
  "nivel": "A1",
  "titulo": "Ser: identidade, profissão, origem — e números, horas e datas",
  "subtitulo": "Soy, eres, es, somos, sois, son",
  "objetivo": "Usar o verbo ser para dizer quem você é, o que você faz, de onde vem e de que algo é feito, dizer as horas, os números e as datas, e descrever como algo é por natureza.",
  "ideia": [
   "O verbo ser é o verbo da identidade: ele diz o que uma pessoa ou coisa é, de forma estável ou definidora. Com ele você apresenta nome, profissão e nacionalidade («Soy Matheus», «Soy técnico», «Soy brasileño» — Sou brasileiro), indica origem e material com a preposição de, a palavrinha que liga («Soy de Brasil», «La carcasa es de acero» — A carcaça é de aço) e descreve características que fazem parte da coisa («El motor es grande» — O motor é grande).",
   "Ser também diz as horas: «Es la una» (É uma hora) e «Son las ocho» (São oito horas). Repare que com uma hora usa-se es la una, no singular (uma só), e com as demais, son las + número. E ser indica posse quando vem com de: «La llave es del técnico» (A chave é do técnico), com llave significando «chave» (a ferramenta ou a da porta).",
   "Um detalhe que ajuda muito o brasileiro: diante de profissão depois de ser, em geral não se usa artigo (a palavrinha el/la/un/una) — «Soy técnico de mantenimiento», sem un. O artigo aparece quando a profissão vem qualificada ou identificada, como em «Es un técnico excelente» (É um técnico excelente)."
  ],
  "quando": {
   "intro": "Use ser quando a frase define ou identifica:",
   "sinais": [
    "Nome e identidade: «Soy Matheus», «Ella es Ana».",
    "Profissão e ocupação: «Soy mecánico», «Son operadores».",
    "Origem e nacionalidade: «Soy de Brasil», «Es brasileño».",
    "Material de que algo é feito: «El eje es de acero» (O eixo é de aço; eje = eixo).",
    "Hora: «Es la una», «Son las tres y media» (São três e meia).",
    "Característica estável ou definidora: «El decantador es grande», «La vibración es alta».",
    "Números e data: «Hoy es 5 de mayo» (Hoje é 5 de maio); «Son las ocho y media» (São oito e meia)."
   ]
  },
  "como": {
   "formula": "sujeito + ser conjugado + identidade / profissão / de + origem ou material / característica",
   "linhas": [
    [
     "yo soy",
     "eu sou",
     "Yo soy técnico.",
     "Eu sou técnico."
    ],
    [
     "tú eres",
     "você é (informal)",
     "Tú eres mi amigo.",
     "Você é meu amigo."
    ],
    [
     "él/ella/usted es",
     "ele/ela é; o senhor/a senhora é",
     "Ella es ingeniera.",
     "Ela é engenheira."
    ],
    [
     "nosotros/nosotras somos",
     "nós somos",
     "Somos del equipo de vibración.",
     "Somos da equipe de vibração."
    ],
    [
     "vosotros/vosotras sois",
     "vocês são (Espanha, informal)",
     "Vosotros sois estudiantes.",
     "Vocês são estudantes."
    ],
    [
     "ellos/ellas/ustedes son",
     "eles/elas são; vocês são",
     "Son operadores del decantador.",
     "São operadores do decanter."
    ]
   ],
   "notas": [
    "Profissão depois de ser, em geral, sem artigo: «Soy técnico». Com adjetivo que qualifica, o artigo volta: «Es un técnico excelente».",
    "Origem e material pedem de: «Soy de Brasil», «Es de acero» (É de aço).",
    "Hora: «Es la una» no singular; «Son las dos», «Son las ocho» no plural.",
    "A característica com ser é vista como parte da pessoa ou da coisa, não como estado do momento — esse contraste com estar vem na próxima lição.",
    "Números para a hora e para contar: cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez, once, doce, trece, catorce, quince, dieciséis, diecisiete, dieciocho, diecinueve, veinte, veintiuno, treinta, cuarenta, cincuenta, sesenta, setenta, ochenta, noventa, cien/ciento, mil, un millón. De 21 a 29, uma palavra só: veintiuno, veintidós, veintitrés, veinticuatro, veinticinco, veintiséis, veintisiete, veintiocho, veintinueve (antes de substantivo, o nome da coisa/pessoa, feminino: veintiuna válvulas); de 31 a 99, dezena + y + unidade: treinta y uno, cuarenta y cinco. Centenas: doscientos, trescientos, cuatrocientos, quinientos, seiscientos, setecientos, ochocientos, novecientos (no feminino: doscientas válvulas; o gênero dos substantivos vem na lição de gênero e número — aqui, guarde veintiuna/doscientas como formas prontas antes de palavra feminina). Antes de substantivo masculino singular, uno vira un («un tornillo» — um parafuso). Veintiuno vira veintiún antes de substantivo masculino, no singular ou no plural («veintiún tornillos» — vinte e um parafusos); o mesmo vale para as dezenas com uno: «treinta y un tornillos» (trinta e um parafusos). Ciento vira cien antes de substantivo («cien euros»; mas «ciento veinte»). Data: «el 5 de mayo» (5 de maio), «en 2026» (em 2026). Meses: enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre. Dias da semana: lunes, martes, miércoles, jueves, viernes, sábado, domingo."
   ]
  },
  "exemplos": [
   [
    "Soy Matheus y soy de Brasil.",
    "Sou Matheus e sou do Brasil."
   ],
   [
    "Mi hermana es profesora.",
    "Minha irmã é professora."
   ],
   [
    "El café es de Colombia.",
    "O café é da Colômbia."
   ],
   [
    "Son las ocho de la mañana.",
    "São oito da manhã."
   ],
   [
    "Hoy es 5 de mayo y son las ocho y media.",
    "Hoje é 5 de maio e são oito e meia."
   ],
   [
    "Soy técnico de mantenimiento.",
    "Sou técnico de manutenção."
   ],
   [
    "El eje es de acero.",
    "O eixo é de aço."
   ],
   [
    "La vibración es alta.",
    "A vibração é alta."
   ],
   [
    "El decantador es una máquina grande.",
    "O decanter é uma máquina grande."
   ],
   [
    "Somos del equipo de análisis de vibración.",
    "Somos da equipe de análise de vibração."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: os vários trabalhos de ser",
   "texto": "O mesmo ser serve para identidade, profissão, origem, material e hora. O que muda é o que vem depois: nome ou profissão direto, de + origem/material, ou a hora com la/las. Não traduza palavra por palavra do português: «sou do Brasil» vira «soy de Brasil», sem artigo antes do país neste caso.",
   "pares": [
    [
     "Soy técnico.",
     "Sou técnico. (profissão, sem artigo)"
    ],
    [
     "Soy de Brasil.",
     "Sou do Brasil. (origem, com de)"
    ],
    [
     "La carcasa es de acero.",
     "A carcaça é de aço. (material, com de)"
    ],
    [
     "Son las ocho.",
     "São oito horas. (hora, com las)"
    ]
   ]
  },
  "erros": [
   [
    "Yo es técnico.",
    "Yo soy técnico.",
    "Com yo, a forma de ser é soy; es é a forma de él/ella/usted."
   ],
   [
    "Ella son ingeniera.",
    "Ella es ingeniera.",
    "Ella é singular, então es; son é para ellos/ellas/ustedes."
   ],
   [
    "Son la una.",
    "Es la una.",
    "Uma hora é singular: es la una. Son las vale para as demais horas."
   ]
  ],
  "resumo": [
   "Ser expressa identidade, profissão, origem, material, hora e característica estável.",
   "Formas: soy, eres, es, somos, sois, son.",
   "Profissão depois de ser, em geral, vai sem artigo: «Soy técnico».",
   "Origem e material usam de: «Soy de Brasil», «Es de acero».",
   "Hora e data: «Es la una», «Son las ocho», «Hoy es 5 de mayo»; uno vira un e veintiuno vira veintiún antes de substantivo masculino (una/veintiuna antes de feminino, formas prontas; o gênero vem na lição de gênero e número); ciento vira cien antes de substantivo masculino ou feminino (cien tornillos, cien válvulas)."
  ],
  "treino": [
   [
    "Complete: «Nosotros ___ operadores» (nós somos).",
    "«somos». A sequência é soy, eres, es, somos, sois, son — somos é a forma de nosotros."
   ],
   [
    "Como dizer «Sou técnico de manutenção», sem artigo antes da profissão? E «Sou do Brasil; a carcaça é de aço»?",
    "«Soy técnico de mantenimiento». Depois de ser, a profissão em geral dispensa o artigo un. Origem e material com de: «Soy de Brasil; la carcasa es de acero»."
   ],
   [
    "(a) Que horas são em espanhol: 1h e 8h? (b) Como dizer «Hoje é 5 de maio»? (c) E «21 parafusos» e «200 válvulas» (a centena feminina é forma pronta, da nota dos números)? (d) E «hoje é segunda, 5 de maio»? (e) Como dizer «31 parafusos» e «500 válvulas» (a centena feminina é forma pronta)?",
    "(a) «Es la una» para 1h, no singular, e «Son las ocho» para 8h, no plural. (b) «Hoy es 5 de mayo»: a data se diz com ser e o mês em minúscula. (c) «veintiún tornillos» e «doscientas válvulas»: veintiuno encurta para veintiún antes de substantivo masculino e a centena concorda com o substantivo feminino. (d) «Hoy es lunes, 5 de mayo»: dia da semana e mês em minúscula. (e) «treinta y un tornillos» e «quinientas válvulas»: de 31 a 99, dezena + y + unidade, com un antes de substantivo masculino; quinientos é centena irregular e concorda no feminino (quinientas, forma pronta antes de palavra feminina, como doscientas)."
   ]
  ]
 },
 {
  "id": "e03",
  "n": 3,
  "nivel": "A1",
  "titulo": "Estar: lugar, estado e resultado",
  "subtitulo": "Estoy, estás, está, estamos, estáis, están",
  "objetivo": "Usar estar para dizer onde algo está, como alguém se sente e em que estado ou resultado algo se encontra.",
  "ideia": [
   "Se ser define o que algo é, estar mostra como ou onde algo está num determinado momento. Estar localiza pessoas e coisas («El técnico está en el taller» — O técnico está na oficina mecânica), descreve estados temporários e sensações («Estoy cansado» — Estou cansado; «El café está frío» — O café está frio) e apresenta o resultado de uma ação («La válvula está abierta» — A válvula está aberta; «La máquina está parada» — A máquina está parada).",
   "Alguns adjetivos mudam de sentido conforme o verbo. «Es aburrido» descreve uma pessoa ou coisa chata por natureza; «está aburrido» diz que a pessoa está entediada agora. «Es listo» é «é esperto»; «está listo» é «está pronto». Por isso a escolha entre ser e estar não é só «permanente contra temporário»: é também «característica que define» contra «estado ou resultado em que se encontra».",
   "Para lugar, a regra prática é: pessoas e coisas se localizam com estar. Eventos, porém, costumam se localizar com ser: «La reunión es en la sala» (A reunião é na sala). Nesta etapa, guarde o par: onde está a coisa ou a pessoa, estar; onde acontece o evento, em geral ser."
  ],
  "quando": {
   "intro": "Use estar quando a frase mostra posição, estado ou resultado:",
   "sinais": [
    "Lugar de pessoa ou coisa: «Estoy en casa» (Estou em casa), «El sensor está en el motor».",
    "Estado temporário: «Estoy cansado», «El agua está fría» (A água está fria).",
    "Como alguém se sente: «¿Cómo estás?» (Como você está?), «Está enfermo» (Está doente).",
    "Resultado de uma ação: «La puerta está cerrada» (A porta está fechada), «La máquina está parada».",
    "Estado de funcionamento no momento: «El decantador está en marcha» (O decanter está em funcionamento; en marcha = em funcionamento).",
    "Mês atual: «Estamos en diciembre» (Estamos em dezembro). O tempo do dia se diz com hacer, tema da lição dos irregulares essenciais, mais adiante."
   ]
  },
  "como": {
   "formula": "sujeito + estar conjugado + en + lugar / adjetivo de estado ou resultado",
   "linhas": [
    [
     "yo estoy",
     "eu estou",
     "Estoy en el taller.",
     "Estou na oficina mecânica."
    ],
    [
     "tú estás",
     "você está (informal)",
     "¿Cómo estás?",
     "Como você está?"
    ],
    [
     "él/ella/usted está",
     "ele/ela está; o senhor/a senhora está",
     "La bomba está parada.",
     "A bomba está parada."
    ],
    [
     "nosotros/nosotras estamos",
     "nós estamos",
     "Estamos en la planta.",
     "Estamos na planta."
    ],
    [
     "vosotros/vosotras estáis",
     "vocês estão (Espanha, informal)",
     "Estáis en casa.",
     "Vocês estão em casa."
    ],
    [
     "ellos/ellas/ustedes están",
     "eles/elas estão; vocês estão",
     "Los técnicos están en el área.",
     "Os técnicos estão na área."
    ]
   ],
   "notas": [
    "Lugar de coisa ou pessoa: estar + en. «El rodamiento está en la caja» (O rolamento está na caixa; rodamiento = rolamento).",
    "Resultado com adjetivo: «está abierto/cerrado/parado/listo» (aberto/fechado/parado/pronto) descreve como ficou, não como é por natureza.",
    "Adjetivos como aburrido e listo mudam de sentido: «es aburrido» (é chato) contra «está aburrido» (está entediado); «es listo» (é esperto) contra «está listo» (está pronto).",
    "Evento se localiza em geral com ser: «La reunión es en la sala», mas «Los técnicos están en la sala»."
   ]
  },
  "exemplos": [
   [
    "Estoy en casa.",
    "Estou em casa."
   ],
   [
    "¿Cómo estás hoy?",
    "Como você está hoje?"
   ],
   [
    "El café está frío.",
    "O café está frio."
   ],
   [
    "Mi madre está enferma.",
    "Minha mãe está doente."
   ],
   [
    "La puerta está cerrada.",
    "A porta está fechada."
   ],
   [
    "El técnico está en el taller.",
    "O técnico está na oficina mecânica."
   ],
   [
    "La válvula está abierta.",
    "A válvula está aberta."
   ],
   [
    "El decantador está parado.",
    "O decanter está parado."
   ],
   [
    "El sensor está en el motor.",
    "O sensor está no motor."
   ],
   [
    "Estamos en la planta industrial.",
    "Estamos na planta industrial."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: ser × estar com o mesmo adjetivo",
   "texto": "Com alguns adjetivos, trocar o verbo troca o sentido. Ser apresenta a característica como definidora; estar apresenta o estado do momento ou o resultado. Na manutenção, «la máquina es nueva» (a máquina é nova) é característica; «la máquina está parada» (está parada) é o estado atual.",
   "pares": [
    [
     "Es aburrido.",
     "É chato/chata. (por natureza)"
    ],
    [
     "Está aburrido.",
     "Está entediado/entediada. (agora)"
    ],
    [
     "Es listo.",
     "É esperto/esperta."
    ],
    [
     "Está listo.",
     "Está pronto/pronta."
    ]
   ]
  },
  "erros": [
   [
    "La bomba es en el taller.",
    "La bomba está en el taller.",
    "Lugar de uma coisa se diz com estar, não com ser."
   ],
   [
    "Yo soy cansado.",
    "Yo estoy cansado.",
    "Cansaço é estado do momento: estoy cansado. Ser cansado soaria como «ser cansativo»."
   ],
   [
    "Nosotros estáis en la planta.",
    "Nosotros estamos en la planta.",
    "Estáis é a forma de vosotros; com nosotros usa-se estamos."
   ]
  ],
  "resumo": [
   "Estar expressa lugar, estado temporário, sensação e resultado.",
   "Formas: estoy, estás, está, estamos, estáis, están.",
   "Ser define; estar mostra como ou onde está no momento.",
   "Alguns adjetivos mudam de sentido: «es listo» (esperto) contra «está listo» (pronto).",
   "Evento se localiza em geral com ser; pessoa e coisa, com estar."
  ],
  "treino": [
   [
    "Complete com ser ou estar: «La válvula ___ abierta».",
    "«está». Aberta é o resultado/estado atual da válvula, não a característica que a define."
   ],
   [
    "Complete: «El técnico ___ en el taller» e «El técnico ___ brasileño».",
    "«está en el taller» (lugar) e «es brasileño» (origem/característica definidora)."
   ],
   [
    "Qual a diferença entre «es aburrido» e «está aburrido»? E complete com listo: «É esperto» e «Está pronto».",
    "«es aburrido» = é chato/chata por natureza. «está aburrido» = está entediado/entediada agora. «Es listo» = é esperto; «está listo» = está pronto."
   ]
  ]
 },
 {
  "id": "e04",
  "n": 4,
  "nivel": "A1",
  "titulo": "Hay: existência, e o contraste ser × estar × haber",
  "subtitulo": "Hay un problema, hay dos bombas, no hay aceite",
  "objetivo": "Dizer que algo existe ou não existe com hay, e não confundir existência com identidade (ser) nem com lugar de algo já conhecido (estar).",
  "ideia": [
   "Hay é a forma do verbo haber usada para dizer que algo existe ou está presente num lugar, sem apontar uma coisa específica já conhecida: «Hay un problema» (Há um problema), «Hay dos bombas» (Há duas bombas), «No hay aceite» (Não há óleo; aceite = óleo). Hay não muda: serve para singular e plural. O que muda é o substantivo que vem depois.",
   "O contraste central é este: hay apresenta algo novo ou indefinido («Hay un sensor en el motor» — Há um sensor no motor); estar localiza algo já identificado («El sensor está en el motor» — O sensor está no motor); ser identifica ou define («Es un sensor de vibración» — É um sensor de vibração). Depois de hay, em geral vem artigo indefinido (un/una), número ou substantivo sem artigo — não o artigo definido el/la, porque ainda não estamos falando de uma coisa específica conhecida.",
   "Para perguntar pela existência, usa-se o mesmo hay entre sinais de interrogação: «¿Hay una llave en la caja?» (Há uma chave na caixa?). E a negação é simples: no hay. Guarde também «¿Cuántos hay?» (Quantos há?) como expressão pronta; as perguntas com cuánto serão estudadas na lição de perguntas."
  ],
  "quando": {
   "intro": "Use hay para apresentar existência; ser e estar têm outros trabalhos:",
   "sinais": [
    "Existência de algo indefinido: «Hay un problema en la línea» (Há um problema na linha).",
    "Quantidade existente: «Hay tres técnicos en el área» (Há três técnicos na área).",
    "Substância ou coisa sem contagem: «Hay aceite en el tanque» (Há óleo no tanque).",
    "Ausência: «No hay grasa» (Não há graxa; grasa = graxa).",
    "Pergunta de existência: «¿Hay un rodamiento nuevo?» (Há um rolamento novo?).",
    "Algo já conhecido e localizado: aí é estar — «El rodamiento está en la caja»."
   ]
  },
  "como": {
   "formula": "hay + un/una / número / substantivo sem artigo (+ lugar) · negação: no hay",
   "linhas": [
    [
     "hay un/una",
     "há um/uma",
     "Hay una bomba en el área.",
     "Há uma bomba na área."
    ],
    [
     "hay + número",
     "há + quantidade",
     "Hay dos motores.",
     "Há dois motores."
    ],
    [
     "hay + substância",
     "há + coisa não contável",
     "Hay aceite en el tanque.",
     "Há óleo no tanque."
    ],
    [
     "no hay",
     "não há",
     "No hay tornillos.",
     "Não há parafusos (tornillos = parafusos)."
    ],
    [
     "¿hay...?",
     "há...? / tem...?",
     "¿Hay una llave?",
     "Há uma chave? / Tem uma chave?"
    ]
   ],
   "notas": [
    "Hay é invariável: «hay un problema» e «hay dos problemas». Não existe forma de plural para hay.",
    "Depois de hay, em geral não vai artigo definido: diga «Hay un técnico en el área» (apresentando) ou «El técnico está en el área» (localizando o técnico conhecido).",
    "Com substantivo não contável, hay vai sem artigo: «Hay agua», «Hay grasa», «No hay aceite».",
    "Hay não é «tem» de posse: posse se diz com tener («Tengo una llave» — Tenho uma chave), verbo que vem na lição dos irregulares essenciais."
   ]
  },
  "exemplos": [
   [
    "Hay un libro en la mesa.",
    "Há um livro na mesa."
   ],
   [
    "Hay dos cafés en la cocina.",
    "Há dois cafés na cozinha."
   ],
   [
    "No hay leche en casa.",
    "Não há leite em casa (leche = leite)."
   ],
   [
    "¿Hay una farmacia cerca?",
    "Há uma farmácia perto?"
   ],
   [
    "Hay mucha gente en la calle.",
    "Há muita gente na rua (calle = rua)."
   ],
   [
    "Hay un problema en el decantador.",
    "Há um problema no decanter."
   ],
   [
    "Hay dos bombas en el área.",
    "Há duas bombas na área."
   ],
   [
    "No hay aceite en el tanque.",
    "Não há óleo no tanque."
   ],
   [
    "¿Hay un sensor de vibración?",
    "Há um sensor de vibração?"
   ],
   [
    "Hay una holgura en el eje.",
    "Há uma folga no eixo (holgura = folga)."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: hay × está × es",
   "texto": "Hay apresenta algo que existe, ainda indefinido. Está localiza algo já identificado, com artigo definido. Es identifica o que a coisa é. A mesma cena pode gerar as três frases, cada uma com seu trabalho.",
   "pares": [
    [
     "Hay un sensor en el motor.",
     "Há um sensor no motor. (existência)"
    ],
    [
     "El sensor está en el motor.",
     "O sensor está no motor. (lugar do sensor conhecido)"
    ],
    [
     "Es un sensor de vibración.",
     "É um sensor de vibração. (identidade)"
    ],
    [
     "No hay sensores en la caja.",
     "Não há sensores na caixa. (ausência)"
    ]
   ]
  },
  "erros": [
   [
    "Hayn dos bombas en el área.",
    "Hay dos bombas en el área.",
    "Hay não tem plural: a mesma forma serve para «há uma» e «há duas»."
   ],
   [
    "Hay el técnico en el taller.",
    "El técnico está en el taller. / Hay un técnico en el taller.",
    "Com el (o técnico conhecido), localiza-se com está; com hay, apresenta-se um técnico qualquer: un técnico."
   ],
   [
    "Hay es un sensor en el motor.",
    "Hay un sensor en el motor.",
    "Hay já é o verbo da frase; não se soma es depois dele."
   ]
  ],
  "resumo": [
   "Hay diz que algo existe ou está presente; no hay diz que não existe.",
   "Hay é invariável para singular e plural.",
   "Depois de hay vem un/una, número ou substantivo sem artigo — em geral, não el/la.",
   "Estar localiza o já conhecido; ser identifica; hay apresenta a existência.",
   "Posse não é hay: é tener."
  ],
  "treino": [
   [
    "Complete: «___ dos rodamientos en la caja» (há).",
    "«hay». Mesmo no plural, hay não muda: «Hay dos rodamientos en la caja»."
   ],
   [
    "Escolha: «___ sensor está en el motor» — Hay, El ou Es?",
    "«el»: «El sensor está en el motor», porque é o sensor já conhecido, localizado com está. «Hay» apresentaria um sensor qualquer: «Hay un sensor en el motor»."
   ],
   [
    "Como dizer «Não há graxa no tanque»?",
    "«No hay grasa en el tanque». Negação de existência é no hay, e grasa (graxa) vai sem artigo."
   ]
  ]
 },
 {
  "id": "e05",
  "n": 5,
  "nivel": "A1",
  "titulo": "Gênero e número dos substantivos",
  "subtitulo": "El problema, la mano, el agua fría, las vibraciones",
  "objetivo": "Reconhecer se um substantivo é masculino ou feminino, formar o plural e dominar as exceções mais úteis.",
  "ideia": [
   "Gênero gramatical é a classificação de cada substantivo como masculino ou feminino, e ele comanda o artigo e o adjetivo que acompanham a palavra: «el motor nuevo» (o motor novo), «la bomba nueva» (a bomba nova). A tendência mais útil é: palavras terminadas em -o costumam ser masculinas (el libro, el equipo) e em -a, femininas (la casa, la máquina). Terminações como -ción e -sión são femininas: la vibración, la inspección. Já palavras em -e ou consoante (letra que não é vogal — a, e, i, o, u — como l, m, n, r) precisam ser aprendidas uma a uma: el puente (a ponte), la llave (a chave), el motor, la vibración.",
   "As exceções famosas valem ouro porque aparecem toda hora. São masculinas apesar do -a final muitas palavras de origem grega em -ma: el problema, el sistema, el programa, el clima. São femininas apesar do -o: la mano (a mão), la foto (a foto, forma curta de fotografía) e la moto. Radio, como meio de comunicação, é la radio; como aparelho, é la radio na Espanha e el radio em grande parte da América Latina. El día (o dia) é masculino. E el agua (a água) é feminina — o adjetivo continua feminino, «el agua fría» — mas usa el no singular porque a palavra começa com a tônico (o a inicial com a força da pronúncia: á- em agua); no plural volta o las: «las aguas frías».",
   "O plural se forma, em geral, com -s depois de vogal (libro → libros, casa → casas) e -es depois de consoante (motor → motores, vibración → vibraciones, com perda do acento escrito). Palavras terminadas em -z trocam o z por c antes de -es: luz → luces (luzes), vez → veces (vezes). E algumas palavras frequentes não mudam no plural: la crisis → las crisis (a crise, as crises) e el lunes → los lunes (a segunda-feira, as segundas-feiras); quem marca o plural aí é o artigo."
  ],
  "quando": {
   "intro": "Sinais para prever o gênero e formar o plural:",
   "sinais": [
    "Terminação -o: em geral masculino — el libro, el tornillo (o parafuso).",
    "Terminação -a: em geral feminino — la casa, la válvula.",
    "Terminações -ción/-sión: femininas — la vibración, la medición (a medição).",
    "Palavras em -ma de origem grega: masculinas — el problema, el sistema.",
    "Exceções para memorizar: la mano, la foto, la moto (femininas); radio: la radio (meio de comunicação; aparelho: la radio na Espanha, el radio em grande parte da América Latina); el día (masculino).",
    "Plural, em geral: -s depois de vogal, -es depois de consoante; -z vira -ces. Sem mudança: la crisis → las crisis, el lunes → los lunes."
   ]
  },
  "como": {
   "formula": "artigo + substantivo (+ adjetivo), todos concordando em gênero e número",
   "linhas": [
    [
     "-o masculino",
     "el + palavra em -o",
     "El equipo es nuevo.",
     "O equipamento é novo. (equipo também é «equipe»: el equipo de vibración)"
    ],
    [
     "-a feminino",
     "la + palavra em -a",
     "La máquina es nueva.",
     "A máquina é nova."
    ],
    [
     "-ción feminino",
     "la + palavra em -ción",
     "La vibración es alta.",
     "A vibração é alta."
    ],
    [
     "exceções",
     "el problema / la mano",
     "El problema es serio.",
     "O problema é sério."
    ],
    [
     "el agua fría",
     "feminino com el no singular",
     "El agua está fría.",
     "A água está fria."
    ],
    [
     "plural -s/-es",
     "casas / motores / vibraciones",
     "Los motores son nuevos.",
     "Os motores são novos."
    ]
   ],
   "notas": [
    "El agua é feminino: «el agua fría», «las aguas frías». O el aparece só no singular, diante do a tônico inicial, para evitar o choque de vogais.",
    "O mesmo acontece com outras femininas que começam com a tônico, como el alma (a alma) e el área (a área) — mas o adjetivo continua feminino: «el área pequeña», «toda el área» — o toda e o pequeña mostram o feminino.",
    "No plural de palavras em -ción, o acento escrito some: vibración → vibraciones, inspección → inspecciones.",
    "Aprenda cada substantivo novo já com o artigo: não «vibración», e sim «la vibración»; não «problema», e sim «el problema»."
   ]
  },
  "exemplos": [
   [
    "El día es largo.",
    "O dia é longo."
   ],
   [
    "La mano está fría.",
    "A mão está fria."
   ],
   [
    "Las fotos del motor son nuevas.",
    "As fotos do motor são novas."
   ],
   [
    "El agua está fría.",
    "A água está fria."
   ],
   [
    "La radio local es muy buena.",
    "A rádio local é muito boa."
   ],
   [
    "El problema es serio.",
    "O problema é sério."
   ],
   [
    "La vibración del motor es alta.",
    "A vibração do motor é alta."
   ],
   [
    "Los rodamientos son nuevos.",
    "Os rolamentos são novos."
   ],
   [
    "Las válvulas están abiertas.",
    "As válvulas estão abertas."
   ],
   [
    "El sistema está listo.",
    "O sistema está pronto."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: o gênero que engana o brasileiro",
   "texto": "Algumas palavras trocam de gênero em relação ao português ou à terminação: la radio (a rádio, meio de comunicação; o aparelho é el radio em grande parte da América Latina), la leche (o leite), el puente (a ponte), el árbol (a árvore). E as exceções em -ma e la mano/la foto precisam ser decoradas com o artigo.",
   "pares": [
    [
     "El problema es serio.",
     "O problema é sério. (masculino, apesar do -a)"
    ],
    [
     "La mano está fría.",
     "A mão está fria. (feminino, apesar do -o)"
    ],
    [
     "El agua fría.",
     "A água fria. (feminino com el no singular)"
    ],
    [
     "Las aguas frías.",
     "As águas frias. (no plural, las)"
    ]
   ]
  },
  "erros": [
   [
    "La problema es seria.",
    "El problema es serio.",
    "Problema é masculino em espanhol: el problema, e o adjetivo concorda: serio."
   ],
   [
    "El mano está frío.",
    "La mano está fría.",
    "Mano é feminino: la mano, fría."
   ],
   [
    "El agua está frío.",
    "El agua está fría.",
    "Agua é feminino; o el é só pela pronúncia. O adjetivo fica fría."
   ]
  ],
  "resumo": [
   "Terminação -o tende a masculino; -a, a feminino; -ción/-sión são femininas.",
   "Exceções-chave: el problema, el sistema, el día; la mano, la foto, la moto; radio: la radio (meio de comunicação; aparelho: la radio na Espanha, el radio em grande parte da América Latina).",
   "El agua é feminino: «el agua fría», «las aguas frías».",
   "Plural, em geral, com -s após vogal e -es após consoante; -z vira -ces. Exceções frequentes sem mudança de forma: la crisis → las crisis e el lunes → los lunes.",
   "Memorize cada substantivo junto com o artigo."
  ],
  "treino": [
   [
    "Diga o artigo: ___ problema, ___ mano, ___ vibración.",
    "«el problema» (masculino, palavra em -ma), «la mano» (feminino, exceção) e «la vibración» (feminino, terminação -ción)."
   ],
   [
    "Passe para o plural: «la válvula abierta» e «el motor nuevo».",
    "«Las válvulas abiertas» e «los motores nuevos» — artigo, substantivo e adjetivo mudam juntos."
   ],
   [
    "Complete: «El agua está ___» (fria). E diga «a água fria» com artigo e adjetivo.",
    "«fría». Agua é feminino, apesar do el no singular; por isso o adjetivo vai para o feminino. «El agua fría»: el no singular, adjetivo feminino."
   ]
  ]
 },
 {
  "id": "e06",
  "n": 6,
  "nivel": "A1",
  "titulo": "Artigos definidos e indefinidos, al e del",
  "subtitulo": "El, la, un, una — e quando o artigo some",
  "objetivo": "Escolher entre artigo definido e indefinido, usar as contrações al e del e saber quando não usar artigo.",
  "ideia": [
   "Artigo é a palavrinha que acompanha o substantivo e concorda com ele em gênero e número. O artigo definido (el, la, los, las) aponta algo específico, já conhecido ou único na situação: «El sensor está en el motor» (O sensor está no motor). O artigo indefinido (un, una, unos, unas) apresenta algo novo, um exemplar qualquer: «Hay un sensor en la caja» (Há um sensor na caixa). Unos/unas também podem significar «alguns/algumas» ou «uns» aproximado: «unos tornillos» (uns parafusos).",
   "Duas contrações são obrigatórias: a + el vira al («Voy al taller» — Vou à oficina mecânica) e de + el vira del («Vengo del taller» — Venho da oficina mecânica). Com la, los e las não há contração: a la planta, de las válvulas. E atenção: se el faz parte de um nome próprio, como El Salvador, não se contrai.",
   "O artigo some em alguns casos importantes. Depois de ser, a profissão em geral vai sem artigo: «Soy técnico». Material e origem vêm com de e sem artigo: «Es de acero», «Soy de Brasil». E em generalizações com substantivo não contável ou em expressões como «en casa» (em casa), o espanhol também dispensa o artigo em muitos contextos. Já para falar de algo em geral como categoria conhecida, o definido aparece bastante: «El café es bueno» pode soar como afirmação geral sobre o café."
  ],
  "quando": {
   "intro": "Escolha o artigo conforme o substantivo já é conhecido ou está sendo apresentado:",
   "sinais": [
    "Algo específico ou já mencionado: artigo definido — «El decantador está parado».",
    "Algo novo, um qualquer: artigo indefinido — «Hay un decantador en la planta».",
    "A + el: contração al — «Voy al taller» (Vou à oficina mecânica).",
    "De + el: contração del — «La llave es del técnico» (A chave é do técnico).",
    "Profissão depois de ser: em geral sem artigo — «Soy mecánico».",
    "Material e origem com de: sem artigo — «Es de acero», «Es de Brasil»."
   ]
  },
  "como": {
   "formula": "el/la/los/las (conhecido) · un/una/unos/unas (novo) · a+el = al · de+el = del",
   "linhas": [
    [
     "el / la / los / las",
     "artigo definido",
     "El motor está parado.",
     "O motor está parado."
    ],
    [
     "un / una / unos / unas",
     "artigo indefinido",
     "Hay una bomba nueva.",
     "Há uma bomba nova."
    ],
    [
     "al",
     "a + el",
     "Voy al taller.",
     "Vou à oficina mecânica."
    ],
    [
     "del",
     "de + el",
     "Vengo del taller.",
     "Venho da oficina mecânica."
    ],
    [
     "sem artigo",
     "profissão após ser",
     "Soy técnico de mantenimiento.",
     "Sou técnico de manutenção."
    ],
    [
     "sem artigo",
     "material/origem com de",
     "La carcasa es de acero.",
     "A carcaça é de aço."
    ]
   ],
   "notas": [
    "Al e del só acontecem com el (masculino singular). Com la/los/las, escreva separado: «a la planta», «de los motores».",
    "Unos/unas diante de substantivo contável vale por «alguns/algumas»: «Hay unos tornillos en la caja» (Há uns parafusos na caixa).",
    "Profissão qualificada volta a pedir artigo: «Es un técnico excelente» (É um técnico excelente).",
    "Diante de feminina que começa com a tônico, o indefinido também pode ser un: «un agua fría» (uma água fria), mas o adjetivo continua feminino."
   ]
  },
  "exemplos": [
   [
    "El libro está en la mesa.",
    "O livro está na mesa."
   ],
   [
    "Hay una silla en la cocina.",
    "Há uma cadeira na cozinha (silla = cadeira)."
   ],
   [
    "Voy al mercado.",
    "Vou ao mercado."
   ],
   [
    "Vengo del trabajo.",
    "Venho do trabalho."
   ],
   [
    "Soy estudiante.",
    "Sou estudante."
   ],
   [
    "El sensor de temperatura está en el motor.",
    "O sensor de temperatura está no motor."
   ],
   [
    "Hay un rodamiento nuevo.",
    "Há um rolamento novo."
   ],
   [
    "Voy al taller.",
    "Vou à oficina mecânica."
   ],
   [
    "La llave es del mecánico.",
    "A chave é do mecânico."
   ],
   [
    "El eje de la bomba es de acero.",
    "O eixo da bomba é de aço."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: apresentar × apontar",
   "texto": "Un/una apresenta algo pela primeira vez ou como um exemplar qualquer; el/la aponta algo que o ouvinte já consegue identificar. Por isso «Hay un problema» apresenta, e «El problema es serio» retoma o problema já apresentado.",
   "pares": [
    [
     "Hay un problema en la línea.",
     "Há um problema na linha. (apresentando)"
    ],
    [
     "El problema es serio.",
     "O problema é sério. (já conhecido)"
    ],
    [
     "Voy al taller.",
     "Vou à oficina mecânica. (a + el = al)"
    ],
    [
     "Voy a la planta.",
     "Vou à planta. (a + la, sem contração)"
    ]
   ]
  },
  "erros": [
   [
    "Voy a el taller.",
    "Voy al taller.",
    "A + el se contrai obrigatoriamente: al."
   ],
   [
    "La llave es de el técnico.",
    "La llave es del técnico.",
    "De + el se contrai obrigatoriamente: del."
   ],
   [
    "Unas problemas son serios.",
    "Unos problemas son serios.",
    "Problemas é masculino: unos problemas, serios."
   ]
  ],
  "resumo": [
   "Definido el/la/los/las aponta o conhecido; indefinido un/una/unos/unas apresenta o novo.",
   "A + el = al e de + el = del, só no masculino singular.",
   "Profissão depois de ser, em geral, sem artigo: «Soy técnico».",
   "Material e origem com de vão sem artigo: «Es de acero».",
   "Unos/unas também vale por «alguns/algumas»."
  ],
  "treino": [
   [
    "Complete: «Voy ___ taller» e «Voy ___ planta» (a + artigo).",
    "«Voy al taller» (a + el = al) e «Voy a la planta» (com la não há contração)."
   ],
   [
    "Complete: «Hay ___ problema» e depois «___ problema es serio».",
    "«Hay un problema» (apresentando) e «El problema es serio» (retomando o já conhecido)."
   ],
   [
    "Como dizer «A chave é do técnico»? E «Sou técnico», sem artigo?",
    "«La llave es del técnico». De + el vira del. «Soy técnico»: profissão depois de ser, sem artigo."
   ]
  ]
 },
 {
  "id": "e07",
  "n": 7,
  "nivel": "A1",
  "titulo": "Adjetivos: concordância, posição e apócope",
  "subtitulo": "Un motor nuevo, una bomba nueva, un buen técnico",
  "objetivo": "Fazer o adjetivo concordar com o substantivo, colocá-lo na posição certa e usar buen, gran, primer e mal e os ordinais de primero a décimo.",
  "ideia": [
   "Adjetivo é a palavra que qualifica o substantivo: nuevo (novo), grande, alto, abierto (aberto). Em espanhol, o adjetivo concorda em gênero e número com o substantivo: «el motor nuevo», «la bomba nueva», «los motores nuevos», «las bombas nuevas». Adjetivos em -e em geral não mudam de gênero (grande, pobre: «la casa grande», «el motor grande»); em consoante, muitos também são invariáveis (fácil, azul, feliz), mas há grupos com feminino próprio: -or → -ora (trabajador/trabajadora — trabalhador/trabalhadora), -ón → -ona (dormilón/dormilona — dorminhoco/dorminhoca), -án → -ana, -és → -esa (inglés/inglesa — inglês/inglesa) e gentílicos (palavras de nacionalidade/origem) como español/española (espanhol/espanhola).",
   "A posição normal do adjetivo é depois do substantivo: «una máquina nueva», «un sensor pequeño» (um sensor pequeno). Antes do substantivo, o adjetivo ganha um tom mais subjetivo, de avaliação ou de qualidade já conhecida: «una gran máquina» (uma grande máquina — importante e/ou grande) contra «una máquina grande» (uma máquina grande em tamanho). Alguns mudam de sentido conforme a posição: «un viejo amigo» é um amigo de longa data; «un amigo viejo» é um amigo idoso. «Un pobre hombre» é um coitado; «un hombre pobre» é um homem sem dinheiro.",
   "Apócope é a forma curta que alguns adjetivos assumem antes de substantivo masculino singular: bueno vira buen («un buen técnico»), malo vira mal («un mal día» — um dia ruim), primero vira primer («el primer día» — o primeiro dia) e grande vira gran antes de substantivo singular masculino ou feminino («una gran planta» — uma grande planta, importante e/ou grande em tamanho). Depois do substantivo ou no plural, volta a forma completa: «un técnico bueno», «los primeros días»."
  ],
  "quando": {
   "intro": "Use o adjetivo concordando e na posição que combina com o sentido:",
   "sinais": [
    "Qualidade descritiva comum: adjetivo depois do substantivo — «una bomba nueva».",
    "Avaliação subjetiva ou qualidade conhecida: adjetivo antes — «una gran bomba».",
    "Masculino singular antes do substantivo: buen, mal, primer — «un buen técnico».",
    "Gran antes de substantivo singular masculino ou feminino: «un gran motor», «una gran planta».",
    "Adjetivo em -e (grande) e muitos em consoante (fácil, azul): mesma forma nos dois gêneros; confira os grupos com feminino próprio: trabajadora, española, inglesa.",
    "Sentido que muda com a posição: «un viejo amigo» (de longa data) contra «un amigo viejo» (idoso)."
   ]
  },
  "como": {
   "formula": "artigo + substantivo + adjetivo (concordando) · antes do substantivo: buen/mal/primer/gran",
   "linhas": [
    [
     "masculino singular",
     "el/un + substantivo + adjetivo em -o",
     "El motor nuevo está listo.",
     "O motor novo está pronto."
    ],
    [
     "feminino singular",
     "la/una + substantivo + adjetivo em -a",
     "La bomba nueva está lista.",
     "A bomba nova está pronta."
    ],
    [
     "plural",
     "los/las + substantivo + adjetivo em -s/-es",
     "Los sensores nuevos están listos.",
     "Os sensores novos estão prontos."
    ],
    [
     "buen / mal / primer",
     "antes de substantivo masculino singular",
     "Es un buen técnico.",
     "É um bom técnico."
    ],
    [
     "gran",
     "antes de substantivo singular",
     "Es una gran planta.",
     "É uma grande planta (importante e/ou grande em tamanho)."
    ],
    [
     "ordinais",
     "primero, segundo, tercero, cuarto, quinto, sexto, séptimo, octavo, noveno, décimo",
     "Es el segundo día y el tercer turno.",
     "É o segundo dia e o terceiro turno."
    ]
   ],
   "notas": [
    "O adjetivo concorda com o substantivo, não com quem fala: «la vibración alta», «las vibraciones altas».",
    "Depois do substantivo, bueno e malo voltam à forma completa: «un técnico bueno» também existe, com ênfase um pouco diferente de «un buen técnico».",
    "Gran antes do substantivo tende a destacar importância ou qualidade («un gran técnico»), mas também pode indicar tamanho ou intensidade («una gran casa»); grande depois do substantivo descreve em geral o tamanho físico («una máquina grande»). O contexto decide.",
    "Alguns adjetivos de cor vindos de substantivos, como rosa e naranja, costumam ficar invariáveis quando funcionam como cor: «una camisa rosa» (uma camisa rosa).",
    "Ordinais: primero (1º), segundo, tercero, cuarto, quinto, sexto, séptimo, octavo, noveno, décimo (10º), concordando com o substantivo («la segunda planta»). Primero e tercero encurtam para primer/tercer antes de substantivo masculino singular: «el primer día», «el tercer piso»."
   ]
  },
  "exemplos": [
   [
    "La casa es pequeña.",
    "A casa é pequena."
   ],
   [
    "Es un buen amigo.",
    "É um bom amigo."
   ],
   [
    "Hoy es un mal día.",
    "Hoje é um dia ruim."
   ],
   [
    "Es el primer día de clase.",
    "É o primeiro dia de aula."
   ],
   [
    "Mi abuela es una gran mujer.",
    "Minha avó é uma grande mulher."
   ],
   [
    "El motor nuevo está listo.",
    "O motor novo está pronto."
   ],
   [
    "La vibración axial es alta.",
    "A vibração axial é alta."
   ],
   [
    "Los rodamientos nuevos están en la caja.",
    "Os rolamentos novos estão na caixa."
   ],
   [
    "Es un buen técnico de vibración.",
    "É um bom técnico de vibração."
   ],
   [
    "El decantador grande está parado.",
    "O decanter grande (em tamanho) está parado."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: a posição muda o sentido",
   "texto": "Antes do substantivo, o adjetivo tende a avaliar ou a trazer sentido figurado; depois, descreve de forma mais objetiva. Gran, viejo e pobre são os exemplos clássicos dessa troca.",
   "pares": [
    [
     "Una gran máquina.",
     "Uma grande máquina. (importante e/ou grande)"
    ],
    [
     "Una máquina grande.",
     "Uma máquina grande. (em tamanho)"
    ],
    [
     "Un viejo amigo.",
     "Um amigo de longa data."
    ],
    [
     "Un amigo viejo.",
     "Um amigo idoso."
    ]
   ]
  },
  "erros": [
   [
    "Una casa blanco.",
    "Una casa blanca.",
    "Casa é feminino, então o adjetivo vai para o feminino: blanca."
   ],
   [
    "Es un bueno técnico.",
    "Es un buen técnico.",
    "Antes de substantivo masculino singular, bueno sofre apócope: buen."
   ],
   [
    "Es la primera día.",
    "Es el primer día.",
    "Día é masculino e primero vira primer antes do substantivo: el primer día."
   ]
  ],
  "resumo": [
   "O adjetivo concorda em gênero e número com o substantivo.",
   "A posição comum é depois do substantivo; antes, o tom fica subjetivo ou o sentido muda.",
   "Buen, mal e primer são as formas curtas antes de substantivo masculino singular.",
   "Gran vem antes de substantivo singular, masculino ou feminino, destacando importância e/ou tamanho; o contexto decide.",
   "Adjetivos em -e em geral não mudam entre masculino e feminino; em consoante, confira os grupos com feminino próprio (trabajadora, española, inglesa)."
  ],
  "treino": [
   [
    "Complete: «La bomba ___ está lista» (nova).",
    "«nueva»: «La bomba nueva está lista». O adjetivo concorda com bomba, feminino singular."
   ],
   [
    "Como dizer «um bom técnico» e «o primeiro dia»? E «um mau dia» e «o terceiro turno»? E «o décimo dia»? E diga «o primeiro» sozinho, sem substantivo depois? E diga também «o segundo dia, o quarto turno, a quinta planta, o sexto mês, o sétimo sensor, o oitavo apoio e o nono relatório»?",
    "«Un buen técnico» e «el primer día» — buen e primer são as formas curtas antes de substantivo masculino singular. «Un mal día» (mal, forma curta de malo) e «el tercer turno» (ordinal tercer, forma curta de tercero). «El décimo día»: ordinal de diez. «El primero»: sem substantivo depois, a forma é a plena primero; primer é só a forma curta antes de substantivo masculino singular (el primer día). «El segundo día, el cuarto turno, la quinta planta, el sexto mes, el séptimo sensor, el octavo apoyo y el noveno informe»: a lista completa, de primero a décimo, concorda com o substantivo (la quinta planta)."
   ],
   [
    "Qual a diferença entre «una gran planta» e «una planta grande»?",
    "«Una gran planta» destaca a planta (importante e/ou grande); «una planta grande» descreve o tamanho. As duas podem falar de tamanho; a primeira acrescenta avaliação."
   ]
  ]
 },
 {
  "id": "e08",
  "n": 8,
  "nivel": "A1",
  "titulo": "Presente regular: verbos em -ar, -er e -ir",
  "subtitulo": "Hablo, como, vivo — o presente do dia a dia",
  "objetivo": "Conjugar verbos regulares no presente e usá-lo para hábitos, fatos e rotinas de trabalho.",
  "ideia": [
   "Infinitivo é a forma de dicionário do verbo, terminada em -ar, -er ou -ir: hablar (falar), comer, vivir (morar/viver). Para conjugar um verbo regular no presente, tira-se a terminação do infinitivo — o que sobra é o radical — e acrescentam-se as desinências (terminações) de cada pessoa. Em hablar: habl- + o, as, a, amos, áis, an. Em comer: com- + o, es, e, emos, éis, en. Em vivir: viv- + o, es, e, imos, ís, en. Repare que -er e -ir só se diferenciam em nosotros e vosotros: comemos/vivimos, coméis/vivís.",
   "O presente serve para hábitos e rotinas («Trabajo de lunes a viernes» — Trabalho de segunda a sexta), fatos gerais («El motor funciona con aceite» — O motor funciona com óleo), ações do momento em muitos contextos («Reviso el decantador ahora» — Reviso o decanter agora) e até futuro próximo com marcador de tempo («Mañana viajo» — Amanhã viajo).",
   "Como o pronome sujeito costuma ser omitido, a desinência carrega a informação da pessoa: «reviso» já é «eu reviso», «revisan» é «eles/vocês revisam». Dominar as três tabelas regulares destrava a maioria dos verbos técnicos: revisar, inspeccionar (inspecionar), analizar, registrar, cambiar (trocar/mudar), lubricar, funcionar."
  ],
  "quando": {
   "intro": "Use o presente para o que é habitual, geral ou está valendo agora:",
   "sinais": [
    "Hábito e rotina: «Trabajo en mantenimiento» (Trabalho em manutenção).",
    "Fato geral: «El motor funciona con aceite».",
    "Ação do momento: «Reviso la vibración ahora» (Reviso a vibração agora).",
    "Horário e programação: «El curso termina a las cinco» (O curso termina às cinco).",
    "Futuro próximo com marcador: «Mañana viajo a la planta» (Amanhã viajo para a planta)."
   ]
  },
  "como": {
   "formula": "radical do infinitivo + desinências: -ar (o, as, a, amos, áis, an) · -er (o, es, e, emos, éis, en) · -ir (o, es, e, imos, ís, en)",
   "linhas": [
    [
     "yo",
     "-o nos três grupos",
     "Yo reviso el motor.",
     "Eu reviso o motor."
    ],
    [
     "tú",
     "-as / -es / -es",
     "Tú comes en casa.",
     "Você come em casa."
    ],
    [
     "él/ella/usted",
     "-a / -e / -e",
     "Ella vive cerca.",
     "Ela mora perto."
    ],
    [
     "nosotros/nosotras",
     "-amos / -emos / -imos",
     "Nosotros analizamos la vibración.",
     "Nós analisamos a vibração."
    ],
    [
     "vosotros/vosotras",
     "-áis / -éis / -ís",
     "Vosotros habláis español.",
     "Vocês falam espanhol."
    ],
    [
     "ellos/ellas/ustedes",
     "-an / -en / -en",
     "Ellos registran los datos.",
     "Eles registram os dados."
    ]
   ],
   "notas": [
    "-Er e -ir são quase iguais no presente: mudam só em nosotros (comemos/vivimos) e vosotros (coméis/vivís).",
    "A forma de yo termina em -o nos três grupos regulares: hablo, como, vivo.",
    "Verbos técnicos regulares úteis: revisar, inspeccionar, analizar, registrar, cambiar, lubricar, funcionar, trabajar.",
    "Nem todo verbo é regular: ser, estar, tener e outros essenciais têm formas próprias, vistas na próxima lição; e há verbos com mudança na vogal do radical, logo depois.",
    "Leitura rápida: o h é mudo (hola — olá), ñ soa como o nosso nh (año — ano), na maioria das variedades, ll e y soam parecidos (yeísmo: llave — chave, ya — já); no Rio da Prata soam como o nosso «j» de «já». E, em geral, b/v têm o mesmo som (bien — bem, vaso — copo); o detalhe vem na lição de acentuação e ortografia."
   ]
  },
  "exemplos": [
   [
    "Hablo español con mis amigos.",
    "Falo espanhol com meus amigos."
   ],
   [
    "Como en casa todos los días.",
    "Como em casa todos os dias."
   ],
   [
    "Vivo cerca del trabajo.",
    "Moro perto do trabalho."
   ],
   [
    "Estudiamos español por la noche.",
    "Estudamos espanhol à noite."
   ],
   [
    "Ella escribe mensajes en español.",
    "Ela escreve mensagens em espanhol."
   ],
   [
    "Reviso el decantador cada semana.",
    "Reviso o decanter toda semana."
   ],
   [
    "Analizamos la vibración del motor.",
    "Analisamos a vibração do motor."
   ],
   [
    "El técnico lubrica los rodamientos.",
    "O técnico lubrifica os rolamentos."
   ],
   [
    "Registramos los datos en la planilla.",
    "Registramos os dados na planilha."
   ],
   [
    "La bomba funciona bien.",
    "A bomba funciona bem."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: -er × -ir em nosotros e vosotros",
   "texto": "Comer e vivir parecem iguais em várias pessoas (como/vivo, comes/vives, come/vive, comen/viven), mas se separam em nosotros e vosotros: comemos/vivimos e coméis/vivís. É o detalhe que mais escapa de quem vem do português.",
   "pares": [
    [
     "Nosotros comemos en la planta.",
     "Nós comemos na planta."
    ],
    [
     "Nosotros vivimos cerca.",
     "Nós moramos perto."
    ],
    [
     "Vosotros coméis en casa.",
     "Vocês comem em casa."
    ],
    [
     "Vosotros vivís en la ciudad.",
     "Vocês moram na cidade."
    ]
   ]
  },
  "erros": [
   [
    "Yo hablas español.",
    "Yo hablo español.",
    "Com yo, a desinência regular é -o: hablo. Hablas é a forma de tú."
   ],
   [
    "Nosotros coméis en la planta.",
    "Nosotros comemos en la planta.",
    "Coméis é forma de vosotros; com nosotros usa-se comemos."
   ],
   [
    "Ellos vive cerca.",
    "Ellos viven cerca.",
    "Ellos é plural: viven, com -en."
   ]
  ],
  "resumo": [
   "Presente regular: radical + desinências conforme -ar, -er ou -ir.",
   "-Ar: o, as, a, amos, áis, an. -Er: o, es, e, emos, éis, en. -Ir: o, es, e, imos, ís, en.",
   "O presente cobre hábito, fato geral, momento atual e futuro próximo com marcador.",
   "-Er e -ir só diferem em nosotros e vosotros.",
   "A desinência indica a pessoa, por isso o pronome costuma sair."
  ],
  "treino": [
   [
    "Conjugue revisar (revisar) para yo, nosotros e ellos.",
    "«yo reviso», «nosotros revisamos», «ellos revisan» — verbo em -ar: o, amos, an."
   ],
   [
    "Complete: «Nosotros ___ cerca» (vivir) e «Nosotros ___ en casa» (comer).",
    "«vivimos» e «comemos». É justamente em nosotros que -ir e -er se diferenciam."
   ],
   [
    "Como dizer «Analisamos a vibração toda semana»?",
    "«Analizamos la vibración cada semana». Analizar é regular em -ar: analizamos."
   ]
  ]
 },
 {
  "id": "e09",
  "n": 9,
  "nivel": "A1",
  "titulo": "Presente irregular essencial",
  "subtitulo": "Tengo, vengo, hago, sé, conozco, voy",
  "objetivo": "Dominar os verbos irregulares mais usados no presente, incluindo os padrões em -go e -zco.",
  "ideia": [
   "Verbo irregular é o que não segue inteiramente o padrão regular. No presente, os irregulares essenciais se organizam em famílias. A família do -go tem a forma de yo terminada em -go: tener → tengo (tenho), venir → vengo (venho), salir → salgo (saio), poner → pongo (ponho/coloco), traer → traigo (trago), decir → digo (digo) e oír → oigo (ouço). O restante da conjugação segue em geral o padrão regular, com atenção a tener e venir, que também mudam a vogal: tienes, tiene, tienen; vienes, viene, vienen.",
   "A família do -zco aparece em verbos terminados em -cer/-cir com vogal antes da terminação: conocer → conozco (conheço), parecer → parezco (pareço), producir → produzco (produzo). E o g vira j em yo: proteger → protejo, escoger → escojo; o resto da conjugação segue o padrão regular. E há formas únicas que precisam ser decoradas: ser (soy), estar (estoy), ir → voy, vas, va, vamos, vais, van (vou, você vai...), saber → sé (sei), ver → veo (vejo), dar → doy (dou) e hacer → hago (faço), que também entra no grupo do -go.",
   "Dois pontos merecem atenção especial. Saber é saber um fato ou saber fazer algo («Sé la respuesta» — Sei a resposta; «Sé revisar el motor» — Sei revisar o motor); conocer é conhecer pessoas, lugares e coisas por contato («Conozco al técnico» — Conheço o técnico, com esse a antes da pessoa — o chamado a pessoal, explicado na lição de preposições; «Conozco la planta»). E tener expressa posse, idade e sensações como fome, sede, frio e calor: «Tengo hambre» (Estou com fome, literalmente «tenho fome»), «Tengo treinta años» (Tenho trinta anos)."
  ],
  "quando": {
   "intro": "Use estes irregulares nas situações mais frequentes do dia a dia e do trabalho:",
   "sinais": [
    "Posse, idade e sensações com tener: «Tengo una llave», «Tengo hambre», «Tengo frío»; expressões: tener ganas de (estar a fim de), tener prisa (estar com pressa), tener razón (ter razão), tener cuidado (ter cuidado).",
    "Deslocamento com ir: «Voy al taller» (Vou à oficina mecânica); vir com venir: «Vengo de la planta».",
    "Fazer e dizer: «Hago la inspección», «Digo el valor» (Digo o valor).",
    "Saber fato ou habilidade: «Sé la respuesta»; conhecer pessoa/lugar: «Conozco la planta».",
    "Ver, dar, sair, pôr, trazer, ouvir: veo, doy, salgo, pongo, traigo, oigo.",
    "Yo em -go ou -zco: tengo, salgo, conozco — o sinal de alerta da irregularidade.",
    "Tempo do dia com hacer: hace sol, hace frío, hace calor, hace viento; está nublado; hay niebla (há neblina)."
   ]
  },
  "como": {
   "formula": "famílias: yo em -go (tengo, vengo, salgo, pongo, traigo, digo, oigo, hago) · yo em -zco (conozco, parezco, produzco) · formas únicas (soy, estoy, voy, sé, veo, doy)",
   "linhas": [
    [
     "ir",
     "voy, vas, va, vamos, vais, van",
     "Voy al taller.",
     "Vou à oficina mecânica."
    ],
    [
     "tener",
     "tengo, tienes, tiene, tenemos, tenéis, tienen",
     "Tengo una llave.",
     "Tenho uma chave."
    ],
    [
     "venir",
     "vengo, vienes, viene, venimos, venís, vienen",
     "Vengo del taller.",
     "Venho da oficina mecânica."
    ],
    [
     "salir, poner, traer, hacer, decir, oír",
     "salgo, pongo, traigo, hago, digo, oigo (yo em -go)",
     "Traigo el rodamiento.",
     "Trago o rolamento."
    ],
    [
     "conocer / saber",
     "conozco (yo em -zco) / sé",
     "Conozco la planta.",
     "Conheço a planta."
    ],
    [
     "ver / dar",
     "veo / doy",
     "Veo un problema.",
     "Vejo um problema."
    ]
   ],
   "notas": [
    "Tener e venir mudam também a vogal fora de yo/nosotros/vosotros: tienes, tiene, tienen; vienes, viene, vienen — mas tenemos e venimos são regulares no radical.",
    "Decir: digo, dices, dice, decimos, decís, dicen. Oír: oigo, oyes, oye, oímos, oís, oyen.",
    "Saber + infinitivo é saber fazer: «Sé analizar la vibración» (Sei analisar a vibração).",
    "Tener hambre/sed/frío/calor equivale a «estar com fome/sede/frio/calor» — em espanhol, a sensação se «tem».",
    "Expressões com tener: tener ganas de + infinitivo (estar a fim de: «tengo ganas de salir»), tener prisa (estar com pressa), tener razón (ter razão) e tener cuidado (ter cuidado). O tempo do dia se diz com hacer: hace sol/frío/calor/viento (faz sol/frio/calor/vento); está nublado (está nublado) e hay niebla (há neblina) completam o quadro — não diga «está caliente» para o tempo."
   ]
  },
  "exemplos": [
   [
    "Voy a casa ahora.",
    "Vou para casa agora."
   ],
   [
    "Tengo prisa, pero tienes razón: hace calor hoy.",
    "Estou com pressa, mas você tem razão: faz calor hoje."
   ],
   [
    "Sé la respuesta.",
    "Sei a resposta."
   ],
   [
    "Conozco a María.",
    "Conheço a Maria."
   ],
   [
    "Tengo hambre y sed.",
    "Estou com fome e sede."
   ],
   [
    "Tengo una llave en la caja.",
    "Tenho uma chave na caixa."
   ],
   [
    "Vengo del taller.",
    "Venho da oficina mecânica."
   ],
   [
    "Hago la inspección del decantador.",
    "Faço a inspeção do decanter."
   ],
   [
    "Oigo un ruido en el motor.",
    "Ouço um ruído no motor (ruido = ruído)."
   ],
   [
    "Pongo el sensor en el eje.",
    "Coloco o sensor no eixo."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: saber × conocer, tener para sensações",
   "texto": "Saber guarda fatos e habilidades; conocer guarda contato com pessoas, lugares e coisas. E fome, sede, frio e calor se dizem com tener, não com estar + substantivo.",
   "pares": [
    [
     "Sé dónde está el taller.",
     "Sei onde fica a oficina mecânica. (fato)"
    ],
    [
     "Conozco el taller.",
     "Conheço a oficina mecânica. (contato/lugar)"
    ],
    [
     "Tengo hambre.",
     "Estou com fome."
    ],
    [
     "Tengo frío.",
     "Estou com frio."
    ]
   ]
  },
  "erros": [
   [
    "Yo teno una llave.",
    "Yo tengo una llave.",
    "Tener é irregular em yo: tengo, com -go."
   ],
   [
    "Yo sabo la respuesta.",
    "Yo sé la respuesta.",
    "A forma de yo de saber é sé, com acento."
   ],
   [
    "Yo haco la inspección.",
    "Yo hago la inspección.",
    "Hacer faz hago em yo, também da família do -go."
   ]
  ],
  "resumo": [
   "Família do -go em yo: tengo, vengo, salgo, pongo, traigo, digo, oigo, hago.",
   "Família do -zco: conozco, parezco, produzco; g vira j em protejo, escojo.",
   "Formas únicas: soy, estoy, voy, sé, veo, doy.",
   "Saber é fato/habilidade; conocer é contato com pessoa, lugar ou coisa.",
   "Tener expressa posse, idade e sensações: tengo hambre, tengo frío."
  ],
  "treino": [
   [
    "Complete com yo: «___ una llave» (tener), «___ la inspección» (hacer), «___ la planta» (conocer).",
    "«tengo», «hago» e «conozco» — os três são irregulares em yo: -go, -go e -zco."
   ],
   [
    "Escolha saber ou conocer: «___ la respuesta» e «___ al técnico».",
    "«sé la respuesta» (fato) e «conozco al técnico» (pessoa conhecida por contato; o a antes da pessoa — o chamado a pessoal — será explicado na lição de preposições)."
   ],
   [
    "Como dizer «Estou com fome, vou para casa e faz calor hoje»?",
    "«Tengo hambre, voy a casa y hace calor hoy». Fome se diz com tener, ir faz voy em yo e o tempo do dia usa hacer."
   ]
  ]
 },
 {
  "id": "e10",
  "n": 10,
  "nivel": "A1",
  "titulo": "Mudança vocálica no presente",
  "subtitulo": "Quiero, puedo, pido — a vogal do radical muda",
  "objetivo": "Conjugar verbos com mudança de vogal no radical (e→ie, o→ue, e→i) e os verbos em -uir e -guir.",
  "ideia": [
   "Alguns verbos mudam a vogal do radical quando ela recebe a força da pronúncia, isto é, nas formas de yo, tú, él/ella/usted e ellos/ellas/ustedes. Em nosotros e vosotros, a força cai na terminação e o radical fica intacto — por isso se fala em padrão da «bota» ao desenhar a tabela. São três mudanças principais: e vira ie (querer → quiero, pensar → pienso, empezar → empiezo, cerrar → cierro, preferir → prefiero), o vira ue (poder → puedo, volver → vuelvo, encontrar → encuentro, dormir → duermo) e e vira i (pedir → pido, repetir → repito, servir → sirvo).",
   "Dois grupos vizinhos completam o quadro. Verbos em -uir, como construir e incluir, ganham um y nas formas com a força no radical: construyo, construyes, construye, construyen — mas construimos e construís, sem y. Verbos em -guir, como seguir e distinguir, perdem o u diante de o: sigo, mas sigues, sigue, seguimos, seguís, siguen. Repare que seguir também é do grupo e→i: sigo, sigues, sigue.",
   "Na manutenção, esses verbos aparecem o tempo todo: cerrar la válvula (fechar a válvula), volver al taller (voltar à oficina mecânica), repetir la medición (repetir a medição), seguir el procedimiento (seguir o procedimento), encontrar una holgura (encontrar uma folga). Aprenda cada verbo já com a sua mudança: não basta saber que é «querer», é preciso saber que faz quiero."
  ],
  "quando": {
   "intro": "A mudança aparece nas formas com a força no radical e some em nosotros/vosotros:",
   "sinais": [
    "e→ie: querer, pensar, empezar (começar), cerrar (fechar), preferir — quiero, pienso, empiezo, cierro, prefiero.",
    "o→ue: poder, volver, encontrar, dormir, mover — puedo, vuelvo, encuentro, duermo, muevo.",
    "e→i: pedir, repetir, servir, seguir — pido, repito, sirvo, sigo.",
    "Nosotros e vosotros sem mudança: queremos, podemos, pedimos.",
    "Verbos em -uir com y: construir → construyo; incluir → incluyo.",
    "Verbos em -guir sem u diante de o: seguir → sigo."
   ]
  },
  "como": {
   "formula": "radical com vogal mudada em yo/tú/él/ellos; radical intacto em nosotros/vosotros",
   "linhas": [
    [
     "e→ie",
     "querer: quiero, quieres, quiere, queremos, queréis, quieren",
     "Quiero un café.",
     "Quero um café."
    ],
    [
     "o→ue",
     "poder: puedo, puedes, puede, podemos, podéis, pueden",
     "Puedo revisar el motor.",
     "Posso revisar o motor."
    ],
    [
     "e→i",
     "pedir: pido, pides, pide, pedimos, pedís, piden",
     "Pido la cuenta.",
     "Peço a conta."
    ],
    [
     "-uir",
     "construir: construyo, construyes, construye, construimos, construís, construyen",
     "Construyo una base.",
     "Construo uma base."
    ],
    [
     "-guir",
     "seguir: sigo, sigues, sigue, seguimos, seguís, siguen",
     "Sigo el procedimiento.",
     "Sigo o procedimento."
    ]
   ],
   "notas": [
    "A mudança depende do verbo, não da terminação: pensar muda (pienso), mas hablar não muda (hablo). Aprenda a mudança junto com o verbo.",
    "Empezar e cerrar são e→ie: empiezo, cierro — úteis para «começar o turno» e «fechar a válvula».",
    "Jugar (jogar/brincar) é um caso especial com u→ue: juego. Vale reconhecer.",
    "Preferir e dormir, verbos em -ir com mudança, fazem prefiero e duermo no presente; outras formas deles aparecerão em tempos futuros."
   ]
  },
  "exemplos": [
   [
    "Quiero un café.",
    "Quero um café."
   ],
   [
    "Pienso en mi familia.",
    "Penso na minha família."
   ],
   [
    "Empiezo a las ocho.",
    "Começo às oito."
   ],
   [
    "Puedo ayudar hoy.",
    "Posso ajudar hoje."
   ],
   [
    "Duermo ocho horas.",
    "Durmo oito horas."
   ],
   [
    "Cierro la válvula.",
    "Fecho a válvula."
   ],
   [
    "Encuentro una holgura en el eje.",
    "Encontro uma folga no eixo."
   ],
   [
    "Repito la medición.",
    "Repito a medição."
   ],
   [
    "Sigo el procedimiento de seguridad.",
    "Sigo o procedimento de segurança."
   ],
   [
    "Muevo el sensor con cuidado.",
    "Movo o sensor com cuidado (mover: o→ue)."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: formas com a força no radical × nosotros/vosotros",
   "texto": "O erro clássico é aplicar a mudança em toda a tabela. A vogal só muda onde recebe a força: yo, tú, él e ellos. Em nosotros e vosotros, o radical volta ao normal.",
   "pares": [
    [
     "Yo quiero café.",
     "Eu quero café. (com mudança)"
    ],
    [
     "Nosotros queremos café.",
     "Nós queremos café. (sem mudança)"
    ],
    [
     "Yo puedo revisar el motor.",
     "Eu posso revisar o motor. (com mudança)"
    ],
    [
     "Vosotros podéis revisar el motor.",
     "Vocês podem revisar o motor. (vosotros, Espanha; sem mudança)"
    ]
   ]
  },
  "erros": [
   [
    "Yo quero un café.",
    "Yo quiero un café.",
    "Querer é e→ie nas formas com a força no radical: quiero."
   ],
   [
    "Nosotros puedemos revisar el motor.",
    "Nosotros podemos revisar el motor.",
    "Em nosotros não há mudança vocálica: podemos."
   ],
   [
    "Yo siguo el procedimiento.",
    "Yo sigo el procedimiento.",
    "Seguir perde o u diante de o: sigo, não siguo."
   ]
  ],
  "resumo": [
   "Três mudanças: e→ie (quiero), o→ue (puedo), e→i (pido).",
   "A mudança ocorre em yo, tú, él/ella/usted e ellos/ellas/ustedes.",
   "Nosotros e vosotros mantêm o radical intacto: queremos, podemos, pedimos.",
   "Verbos em -uir ganham y nas formas com a força no radical: construyo.",
   "Verbos em -guir perdem o u diante de o: sigo."
  ],
  "treino": [
   [
    "Conjugue cerrar (fechar) para yo e nosotros. E conjugue pedir para yo.",
    "«yo cierro» (e→ie, com a força no radical) e «nosotros cerramos» (sem mudança). «Yo pido» (e→i)."
   ],
   [
    "Complete: «Yo ___ la medición» (repetir) e «Nosotros ___ la medición».",
    "«repito» e «repetimos»: repetir é e→i, mas só nas formas com a força no radical."
   ],
   [
    "Como dizer «Posso voltar amanhã»? E «Sigo o procedimento e construo a tabela» (yo, seguir/construir)?",
    "«Puedo volver mañana». Poder faz puedo e volver faz vuelvo quando conjugado; depois de puedo, volver fica no infinitivo. «Sigo el procedimiento y construyo la tabla»: seguir faz sigo (-guir perde o u) e construir faz construyo (-uir ganha y)."
   ]
  ]
 },
 {
  "id": "e11",
  "n": 11,
  "nivel": "A1",
  "titulo": "Verbos reflexivos e rotina",
  "subtitulo": "Me levanto, te levantas, se levanta",
  "objetivo": "Usar os pronomes me, te, se, nos, os com verbos de rotina e de cuidado pessoal e de trabalho.",
  "ideia": [
   "Verbo reflexivo é o verbo que vem acompanhado de um pronome que aponta de volta para a própria pessoa: levantarse (levantar-se), llamarse (chamar-se), despertarse (acordar), ducharse (tomar banho), acostarse (deitar-se), sentarse (sentar-se), lavarse (lavar-se), ponerse (pôr em si mesmo uma peça: me pongo los guantes = ponho as luvas). No infinitivo, o pronome vai colado no fim: levantar + se. Ao conjugar, o pronome vai antes do verbo e muda conforme a pessoa: me levanto, te levantas, se levanta, nos levantamos, os levantáis, se levantan.",
   "Muitos verbos de rotina também têm mudança vocálica: despertarse faz me despierto (e→ie), acostarse faz me acuesto (o→ue), sentarse faz me siento. E ponerse segue a família do -go: me pongo los guantes (ponho as luvas; guantes = luvas). O pronome reflexivo não é enfeite: ele muda o sentido. «Levanto la caja» é levantar a caixa; «me levanto» é levantar-se da cama ou da cadeira. «Llamo a Ana» é ligar para a Ana / chamar a Ana (llamar a alguien = ligar para alguém / chamar alguém; o a antes de pessoa determinada é o a pessoal, explicado na lição de preposições); «me llamo Matheus» é meu nome é Matheus.",
   "Na manutenção, o reflexivo aparece também para falar do que acontece com a máquina: «El motor se calienta» (O motor esquenta), «La máquina se para» (A máquina para), «El eje se mueve» (O eixo se move). Nesta etapa, o essencial é a rotina da pessoa e o pronome certo antes do verbo conjugado."
  ],
  "quando": {
   "intro": "Use o reflexivo para ações que a pessoa faz em si mesma ou na sua rotina:",
   "sinais": [
    "Nome: «Me llamo Matheus» (Meu nome é Matheus).",
    "Acordar e levantar: «Me despierto a las cinco», «Me levanto a las cinco y media».",
    "Higiene e preparo: «Me ducho», «Me lavo las manos» (Lavo as mãos).",
    "Vestir equipamento: «Me pongo los guantes» (Ponho as luvas).",
    "Deitar e sentar: «Me acuesto temprano» (Eu me deito cedo; temprano = cedo), «Me siento aquí» (Eu me sento aqui).",
    "Máquina como sujeito: «El motor se calienta» (O motor esquenta)."
   ]
  },
  "como": {
   "formula": "pronome reflexivo (me, te, se, nos, os, se) + verbo conjugado",
   "linhas": [
    [
     "yo me",
     "me + verbo em yo",
     "Me levanto a las cinco.",
     "Eu me levanto às cinco."
    ],
    [
     "tú te",
     "te + verbo em tú",
     "Te despiertas temprano.",
     "Você acorda cedo."
    ],
    [
     "él/ella/usted se",
     "se + verbo em él/ella/usted",
     "Se llama Ana.",
     "Ela se chama Ana."
    ],
    [
     "nosotros/nosotras nos",
     "nos + verbo em nosotros",
     "Nos preparamos para el turno.",
     "Nós nos preparamos para o turno."
    ],
    [
     "vosotros/vosotras os",
     "os + verbo em vosotros",
     "Os levantáis temprano.",
     "Vocês se levantam cedo."
    ],
    [
     "ellos/ellas/ustedes se",
     "se + verbo em ellos/ustedes",
     "Se ponen los guantes.",
     "Eles põem as luvas."
    ]
   ],
   "notas": [
    "O pronome reflexivo concorda com a pessoa: me para yo, te para tú, se para él/ella/usted e ellos/ellas/ustedes, nos para nosotros, os para vosotros.",
    "Despertarse e sentarse são e→ie (me despierto, me siento); acostarse é o→ue (me acuesto); ponerse faz me pongo.",
    "Com parte do corpo, a forma neutra usa o artigo, não o possessivo: «Me lavo las manos» (Lavo as mãos). «Me lavo mis manos» também é possível, com ênfase ou contraste, mas não é a forma rotineira esperada.",
    "Sem o pronome, o sentido muda: «levanto la caja» (levanto a caixa) contra «me levanto» (eu me levanto)."
   ]
  },
  "exemplos": [
   [
    "Me llamo Matheus.",
    "Meu nome é Matheus."
   ],
   [
    "Me despierto a las cinco.",
    "Acordo às cinco."
   ],
   [
    "Me ducho por la mañana.",
    "Tomo banho de manhã."
   ],
   [
    "Me acuesto temprano.",
    "Eu me deito cedo."
   ],
   [
    "Nos sentamos en la sala.",
    "Nós nos sentamos na sala."
   ],
   [
    "Me pongo los guantes de seguridad.",
    "Ponho as luvas de segurança."
   ],
   [
    "Me lavo las manos antes del trabajo.",
    "Lavo as mãos antes do trabalho."
   ],
   [
    "El técnico se prepara para la inspección.",
    "O técnico se prepara para a inspeção."
   ],
   [
    "El motor se calienta mucho.",
    "O motor esquenta muito."
   ],
   [
    "La máquina se para de repente.",
    "A máquina para de repente."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: com e sem o pronome reflexivo",
   "texto": "O mesmo verbo, com ou sem pronome, pode dizer coisas bem diferentes. Com pronome, a ação volta para a pessoa; sem, ela atinge outra coisa ou outra pessoa.",
   "pares": [
    [
     "Levanto la caja.",
     "Levanto a caixa."
    ],
    [
     "Me levanto a las cinco.",
     "Eu me levanto às cinco."
    ],
    [
     "Llamo a Ana.",
     "Ligo para a Ana. (llamar a alguien = ligar para alguém / chamar alguém; a antes de pessoa determinada — o a pessoal, tema da lição de preposições, mais adiante)"
    ],
    [
     "Me llamo Matheus.",
     "Meu nome é Matheus."
    ]
   ]
  },
  "erros": [
   [
    "Yo me levanta a las cinco.",
    "Yo me levanto a las cinco.",
    "O verbo concorda com yo: me levanto. Levanta é forma de él/ella/usted."
   ],
   [
    "Él se levanto temprano.",
    "Él se levanta temprano.",
    "Com él, o verbo vai para a terceira pessoa: se levanta."
   ],
   [
    "Nosotros nos levantáis temprano.",
    "Nosotros nos levantamos temprano.",
    "Levantáis é forma de vosotros; com nosotros, nos levantamos."
   ]
  ],
  "resumo": [
   "Verbo reflexivo leva pronome: me, te, se, nos, os, se, antes do verbo conjugado.",
   "No infinitivo, o pronome vai colado: levantarse, llamarse, ponerse.",
   "Rotina: me despierto, me levanto, me ducho, me acuesto.",
   "Alguns têm mudança vocálica: me despierto, me acuesto, me siento; ponerse faz me pongo.",
   "Com e sem pronome o sentido muda: levanto la caja contra me levanto."
  ],
  "treino": [
   [
    "Complete: «Yo ___ llamo Matheus» e «Ella ___ llama Ana».",
    "«me llamo» e «se llama»: o pronome reflexivo acompanha a pessoa — me para yo, se para ella."
   ],
   [
    "Conjugue despertarse para yo e nosotros. E diga «levanto-me e tomo banho» (yo).",
    "«me despierto» (com mudança e→ie) e «nos despertamos» (sem mudança em nosotros). «Me levanto y me ducho»."
   ],
   [
    "Qual a diferença entre «pongo el sensor» e «me pongo los guantes»?",
    "«Pongo el sensor» = coloco o sensor (em outro lugar). «Me pongo los guantes» = ponho as luvas em mim, visto as luvas."
   ]
  ]
 },
 {
  "id": "e12",
  "n": 12,
  "nivel": "A1",
  "titulo": "Gustar e verbos de construção inversa",
  "subtitulo": "Me gusta el café, me gustan los motores",
  "objetivo": "Dizer do que você gosta, o que dói, o que falta e o que importa, com a construção inversa do espanhol.",
  "ideia": [
   "Construção inversa é o nome que damos a verbos como gustar, em que a frase se monta ao contrário do português. Em «Me gusta el café» (Eu gosto de café), o sujeito gramatical é el café — é o café que «agrada» — e me indica a pessoa a quem ele agrada. Por isso o verbo concorda com a coisa de que se gosta: «Me gusta el café» no singular, «Me gustan los motores» no plural. Com infinitivo, usa-se gusta: «Me gusta trabajar con vibración» (Gosto de trabalhar com vibração).",
   "Os pronomes dessa construção são me, te, le, nos, os, les: me gusta (eu gosto), te gusta (você gosta), le gusta (ele/ela/o senhor/a senhora gosta), nos gusta (nós gostamos), os gusta (vocês gostam, Espanha), les gusta (eles/vocês gostam). Como le e les podem gerar dúvida sobre quem é a pessoa, é comum esclarecer antes: «A ella le gusta el café», «A usted le gusta el café». E para dar ênfase: «A mí me gusta», «A ti te gusta».",
   "A mesma construção serve para outros verbos muito úteis: encantar (adorar, gostar muito), doler (doer, com o→ue: me duele la cabeza — me dói a cabeça; me duelen los pies — me doem os pés), faltar (faltar: falta un tornillo — falta um parafuso; faltan dos tornillos), importar (importar: me importa la seguridad) e interesar (interessar: me interesa la vibración). Em todos, o verbo concorda com a coisa, não com a pessoa."
  ],
  "quando": {
   "intro": "Use a construção inversa para gosto, dor, falta e interesse:",
   "sinais": [
    "Gosto de coisa singular: «Me gusta el café».",
    "Gosto de coisas no plural: «Me gustan los motores».",
    "Gosto de fazer algo: gusta + infinitivo — «Me gusta analizar vibraciones».",
    "Gostar muito: encantar — «Me encanta este trabajo» (Adoro este trabalho).",
    "Dor: doler — «Me duele la espalda» (Me doem as costas; espalda = costas, singular em espanhol — por isso duele, não duelen).",
    "Falta: faltar — «Falta un tornillo» (Falta um parafuso), «Faltan dos tornillos» (Faltam dois parafusos).",
    "Importância e interesse: «Me importa la seguridad», «Me interesa el decantador»."
   ]
  },
  "como": {
   "formula": "(a mí/a ti/a él...) + me/te/le/nos/os/les + gusta/gustan + coisa · o verbo concorda com a coisa",
   "linhas": [
    [
     "me gusta + singular",
     "eu gosto de (uma coisa)",
     "Me gusta el café.",
     "Eu gosto de café."
    ],
    [
     "me gustan + plural",
     "eu gosto de (várias coisas)",
     "Me gustan los motores.",
     "Eu gosto de motores."
    ],
    [
     "le gusta",
     "ele/ela/o senhor gosta",
     "A ella le gusta la música.",
     "Ela gosta de música."
    ],
    [
     "gusta + infinitivo",
     "gostar de fazer",
     "Me gusta trabajar en mantenimiento.",
     "Gosto de trabalhar em manutenção."
    ],
    [
     "duele / duelen",
     "dói / doem",
     "Me duelen los pies.",
     "Me doem os pés."
    ],
    [
     "falta / faltan",
     "falta / faltam",
     "Faltan dos tornillos.",
     "Faltam dois parafusos."
    ]
   ],
   "notas": [
    "Nunca monte a frase como no português: nada de «yo gusto el café». O certo é «me gusta el café», com o verbo concordando com café.",
    "Para esclarecer le/les, acrescente a él, a ella, a usted, a ellos antes: «A usted le gusta el café».",
    "Encantar é mais forte que gustar: «Me encanta» equivale a «adoro».",
    "Doler muda a vogal: duele, duelen — mas a lógica é a mesma: concorda com o que dói.",
    "Com faltar, o pronome de pessoa pode não aparecer quando só se diz o que falta: «Falta un tornillo» (Falta um parafuso); com pessoa afetada, ele aparece: «Me falta un tornillo» (Me falta um parafuso)."
   ]
  },
  "exemplos": [
   [
    "Me gusta el café.",
    "Eu gosto de café."
   ],
   [
    "Me gustan las frutas.",
    "Eu gosto de frutas."
   ],
   [
    "A ella le gusta la música.",
    "Ela gosta de música."
   ],
   [
    "Me encanta viajar.",
    "Adoro viajar."
   ],
   [
    "Me duele la cabeza.",
    "Me dói a cabeça."
   ],
   [
    "Me gusta trabajar con decantadores.",
    "Gosto de trabalhar com decanters."
   ],
   [
    "Me interesa el análisis de vibración.",
    "A análise de vibração me interessa."
   ],
   [
    "Falta un tornillo en la carcasa.",
    "Falta um parafuso na carcaça."
   ],
   [
    "Me importa la seguridad del equipo.",
    "A segurança da equipe é importante para mim."
   ],
   [
    "Nos gustan los motores nuevos.",
    "Nós gostamos dos motores novos."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: o verbo concorda com a coisa",
   "texto": "Gusta ou gustan, duele ou duelen, falta ou faltan: quem decide é a coisa depois do verbo, não a pessoa antes dele. Trocar a coisa de singular para plural troca o verbo, mesmo com a mesma pessoa.",
   "pares": [
    [
     "Me gusta el motor.",
     "Eu gosto do motor."
    ],
    [
     "Me gustan los motores.",
     "Eu gosto dos motores."
    ],
    [
     "Me duele la cabeza.",
     "Me dói a cabeça."
    ],
    [
     "Me duelen los pies.",
     "Me doem os pés."
    ]
   ]
  },
  "erros": [
   [
    "Yo gusto el café. (querendo dizer «eu gosto de café»)",
    "Me gusta el café.",
    "Gustar não se monta como «eu gosto de»: é me gusta, com o verbo concordando com el café."
   ],
   [
    "Me gustan el café.",
    "Me gusta el café.",
    "El café é singular, então gusta; gustan pede plural depois."
   ],
   [
    "Me duele los pies.",
    "Me duelen los pies.",
    "Los pies é plural, então duelen."
   ]
  ],
  "resumo": [
   "Em gustar, o sujeito é a coisa; a pessoa vem em me/te/le/nos/os/les.",
   "Gusta com singular ou infinitivo; gustan com plural.",
   "A mí me gusta e a ella le gusta esclarecem ou enfatizam a pessoa.",
   "Encantar, doler, faltar, importar e interesar seguem a mesma construção.",
   "O verbo concorda com a coisa: duele la cabeza, duelen los pies."
  ],
  "treino": [
   [
    "Complete: «Me ___ los rodamientos» (gustar).",
    "«gustan»: «Me gustan los rodamientos», porque los rodamientos está no plural."
   ],
   [
    "Como dizer «Ela gosta de música», deixando claro que é ela?",
    "«A ella le gusta la música». O a ella esclarece quem é o le."
   ],
   [
    "Complete: «___ dos tornillos» (faltar) e «Me ___ la espalda» (doler). E «A segurança me importa»?",
    "«faltan dos tornillos» (plural) e «me duele la espalda» (singular). O verbo concorda com a coisa. «Me importa la seguridad»: importar segue a construção inversa, como gustar."
   ]
  ]
 },
 {
  "id": "e13",
  "n": 13,
  "nivel": "A1",
  "titulo": "Possessivos, demonstrativos e lugar",
  "subtitulo": "Mi llave, la llave es mía, este/ese/aquel motor, aquí/ahí/allí",
  "objetivo": "Indicar posse, apontar coisas perto, a meia distância e longe (este/ese/aquel; aquí/ahí/allí) e usar para mí/ti/él/ella e conmigo/contigo/consigo, com concordância correta.",
  "ideia": [
   "Possessivo é a palavra que indica de quem algo é. As formas curtas vêm antes do substantivo: mi/mis (meu/minha, meus/minhas), tu/tus (teu/seu), su/sus (dele/dela/do senhor/da senhora/deles/delas), nuestro/nuestra/nuestros/nuestras (nosso) e vuestro/vuestra/vuestros/vuestras (de vocês, Espanha). O ponto crucial: o possessivo concorda com a coisa possuída, não com o dono. «Mis llaves» são minhas chaves porque llaves é plural; «nuestra planta» porque planta é feminino. Mi, tu e su não mudam de gênero, só de número: mi libro, mi casa, mis libros, mis casas.",
   "As formas longas — mío/mía/míos/mías, tuyo/tuya/tuyos/tuyas, suyo/suya/suyos/suyas, nuestro/nuestra/nuestros/nuestras, vuestro/vuestra/vuestros/vuestras — vêm depois do substantivo ou sozinhas com ser: «la llave mía», «La llave es mía» (A chave é minha). Su e suyo são ambíguos, porque podem ser dele, dela, do senhor, da senhora, deles ou delas; para esclarecer, usa-se de + pessoa: «el libro de ella», «la llave del técnico».",
   "Demonstrativo é a palavra que aponta a posição de algo em relação a quem fala: este/esta/estos/estas para o que está perto de mim, ese/esa/esos/esas para o que está perto de você ou a meia distância, e aquel/aquella/aquellos/aquellas para o que está longe dos dois. As formas neutras esto, eso e aquello apontam ideias ou coisas ainda não identificadas: «¿Qué es esto?» (O que é isso?), «Eso es un problema» (Isso é um problema)."
  ],
  "quando": {
   "intro": "Use possessivos para posse e demonstrativos para distância:",
   "sinais": [
    "Posse antes do substantivo: mi llave, tu casa, su motor, nuestra planta.",
    "Posse enfática ou sozinha: «La llave es mía», «el motor mío».",
    "Esclarecer su/suyo: «el libro de ella», «la caja del técnico».",
    "Perto de quem fala: este motor, esta bomba; lugar: aquí (aqui).",
    "Perto do ouvinte ou a meia distância: ese motor, esa bomba; lugar: ahí (aí).",
    "Longe dos dois: aquel motor, aquella planta; lugar: allí (ali, lá).",
    "Coisa ou ideia não identificada: esto, eso, aquello — «¿Qué es esto?»."
   ]
  },
  "como": {
   "formula": "possessivo curto + substantivo (concorda com a coisa) · substantivo + possessivo longo · este/ese/aquel + substantivo · para mí/ti, conmigo/contigo · entre tú y yo, según yo",
   "linhas": [
    [
     "mi / mis",
     "meu/minha, meus/minhas",
     "Mi llave está en la caja.",
     "Minha chave está na caixa."
    ],
    [
     "tu / tus",
     "teu/seu, teus/seus",
     "Tu casa es grande.",
     "Sua casa é grande."
    ],
    [
     "su / sus",
     "dele/dela/do senhor/da senhora/deles/delas",
     "Su motor es nuevo.",
     "O motor dele/dela/do senhor/da senhora/deles/delas é novo."
    ],
    [
     "nuestro/a/os/as",
     "nosso/nossa/nossos/nossas",
     "Nuestra planta es grande.",
     "Nossa planta é grande."
    ],
    [
     "mío/mía/míos/mías, tuyo/tuya, suyo/suya",
     "formas longas, depois ou com ser",
     "La llave es mía.",
     "A chave é minha."
    ],
    [
     "este / ese / aquel",
     "este / esse / aquele",
     "Este motor vibra mucho.",
     "Este motor vibra muito."
    ]
   ],
   "notas": [
    "O possessivo concorda com a coisa possuída: «mis llaves» (plural porque llaves é plural), «nuestra planta» (feminino porque planta é feminino).",
    "Su pode ser dele, dela, do senhor, da senhora, deles ou delas; quando importar, esclareça com de + pessoa: «su llave» contra «la llave de ella».",
    "Esto, eso e aquello são neutros: não acompanham substantivo masculino nem feminino; apontam a coisa ou a ideia em geral.",
    "Este/ese/aquel concordam com o substantivo: esta bomba, esas válvulas, aquellos motores. Lugar segue a mesma distância dos demonstrativos: aquí (aqui, perto de quem fala), ahí (aí, perto do ouvinte ou a meia distância) e allí (ali/lá, longe dos dois): «El sensor está aquí, la bomba ahí y el decantador allí» (O sensor está aqui, a bomba aí e o decanter lá). Na América Latina são frequentes acá/allá, próximos de aquí/allí, mas em geral com ideia de direção ou de área menos precisa (ven acá = vem para cá; por allá = por lá); aquí/allí também se usam na América Latina. Reconheça as variantes acá/allá ao lado de aquí/allí (ahí continua sendo a forma da meia distância).",
    "Depois de preposição, os pronomes são mí (mim) e ti (ti/você): para mí (para mim), para ti (para você). Com con, as formas são especiais: conmigo (comigo), contigo (com você, informal) e consigo (consigo mesmo, para él/ella/usted) — nunca «con mí» nem «con ti»: «¿Vienes conmigo a la planta?» (Você vem comigo à planta?). Nas outras pessoas, a forma depois de preposição é a do sujeito: para él/ella/usted, con nosotros, sin ellos, de ustedes. Exceções com yo/tú: entre tú y yo (entre você e mim) e según tú/según yo (na sua/minha opinião); também excepto/salvo/menos/incluso yo/tú. Nesse sentido, não se diz según mí nem según ti."
   ]
  },
  "exemplos": [
   [
    "Mi casa es pequeña.",
    "Minha casa é pequena."
   ],
   [
    "¿Vienes conmigo a la planta?",
    "Você vem comigo à planta?"
   ],
   [
    "Nuestra familia es grande.",
    "Nossa família é grande."
   ],
   [
    "Este café está frío.",
    "Este café está frio."
   ],
   [
    "¿Qué es esto?",
    "O que é isso?"
   ],
   [
    "Mi llave está en la caja de herramientas.",
    "Minha chave está na caixa de ferramentas (herramientas = ferramentas)."
   ],
   [
    "Nuestro equipo analiza la vibración.",
    "Nossa equipe analisa a vibração."
   ],
   [
    "Este motor vibra mucho.",
    "Este motor vibra muito."
   ],
   [
    "La llave es para él y el informe es para nosotros; entre tú y yo, falta tiempo.",
    "A chave é para ele e o relatório é para nós; entre você e mim, falta tempo."
   ],
   [
    "Aquella casa es grande.",
    "Aquela casa é grande."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: mi × mío, este × esto, su ambíguo",
   "texto": "Mi vem antes do substantivo; mío vem depois ou sozinho com ser. Este acompanha substantivo masculino; esto aponta a coisa sem nomeá-la. E su, sozinho, pode deixar o dono em aberto — esclareça com de + pessoa quando fizer diferença.",
   "pares": [
    [
     "Mi llave está aquí; la llave es mía.",
     "Minha chave está aqui; a chave é minha. (mi antes do substantivo; mía com ser)"
    ],
    [
     "Este motor es nuevo.",
     "Este motor é novo. (com substantivo)"
    ],
    [
     "Esto es un motor.",
     "Isto é um motor. (apontando a coisa)"
    ],
    [
     "Su llave está aquí.",
     "A chave dele, dela, do senhor, da senhora, deles ou delas está aqui. (su ambíguo: esclareça com de + pessoa)"
    ]
   ]
  },
  "erros": [
   [
    "Mi libros están en la mesa.",
    "Mis libros están en la mesa.",
    "Libros é plural, então o possessivo vai para o plural: mis."
   ],
   [
    "Esta libro es nuevo.",
    "Este libro es nuevo.",
    "Libro é masculino: este libro."
   ],
   [
    "El mío libro está aquí.",
    "Mi libro está aquí. / El libro mío está aquí.",
    "Mío não vem antes do substantivo: ou mi libro, ou el libro mío."
   ]
  ],
  "resumo": [
   "Possessivos curtos: mi/mis, tu/tus, su/sus, nuestro/a/os/as, vuestro/a/os/as.",
   "O possessivo concorda com a coisa possuída, não com o dono.",
   "Formas longas mío/mía, tuyo/tuya, suyo/suya, nuestro/nuestra vêm depois do substantivo ou com ser, concordando com a coisa.",
   "Este é perto de mim, ese fica a meia distância, aquel é longe; lugar: aquí, ahí, allí (acá/allá frequentes na América Latina, mais direção/área imprecisa).",
   "Esto, eso e aquello são neutros; depois de preposição: para mí, para ti, para él/ella, con nosotros, conmigo, contigo, consigo; exceções com yo/tú: entre tú y yo, según tú/según yo (opinião), excepto/salvo/menos/incluso yo/tú."
  ],
  "treino": [
   [
    "Complete: «___ llaves están en la caja» (minhas) e «___ planta es grande» (nossa).",
    "«mis llaves» (plural, porque llaves é plural) e «nuestra planta» (feminino, porque planta é feminino)."
   ],
   [
    "Como dizer «A chave é minha» e «este motor»? E «esse motor» (perto de quem ouve), «aquele motor» (longe) e «Vou com você» (informal)? E localize: «aqui, aí, ali», reconheça «para cá / por lá» e diga «aquilo». E diga «O sensor é meu»?",
    "«La llave es mía» (forma longa com ser) e «este motor» (perto de quem fala). «Ese motor» (perto de quem ouve), «aquel motor» (longe dos dois) e «Voy contigo» (con + ti = contigo). «Aquí, ahí, allí»; acá/allá, frequentes na América Latina e mais de direção/área imprecisa (ven acá, por allá), para reconhecer. «Aquello» é o neutro de longe. «El sensor es mío»: mío é a forma longa masculina (a feminina, mía, como em la llave es mía)."
   ],
   [
    "(a) Seu colega diz «su llave» e você não sabe de quem é. Como esclarecer que é dela? (b) Como dizer «para ele» e «para nós»? (c) E como dizer «Você vem comigo» (tú)? (d) E «para mim», «para você» (informal), «consigo» e «o dele/dela» (forma longa)?",
    "(a) «La llave de ella.» Su é ambíguo; de + pessoa esclarece o dono. (b) «para él» e «para nosotros»: nas outras pessoas, depois de preposição usa-se a forma do sujeito. (c) «¿Vienes conmigo?» — com con, a forma é conmigo, nunca «con mí». (d) «para mí», «para ti», «consigo» e «el suyo» (forma longa de su, concordando com a coisa)."
   ]
  ]
 },
 {
  "id": "e14",
  "n": 14,
  "nivel": "A1",
  "titulo": "Perguntas e negação",
  "subtitulo": "¿Qué?, ¿cuál?, ¿dónde?, ¿por qué? — e o no, nada, nadie",
  "objetivo": "Fazer perguntas com as palavras interrogativas essenciais, usar ¿? e ¡! e negar com no, nada e nadie.",
  "ideia": [
   "Pergunta em espanhol se escreve com sinal de abertura ¿ e de fechamento ?: «¿Cómo estás?» (Como você está?). O mesmo vale para a exclamação: «¡Muy bien!» (Muito bem!). As palavras interrogativas levam acento escrito: qué (o que/que, em pergunta), cuál/cuáles (qual/quais), quién/quiénes (quem), dónde (onde), cuándo (quando), cómo (como), cuánto/cuánta/cuántos/cuántas (quanto) e por qué (por que). Cuánto concorda com o substantivo: «¿Cuánto aceite hay?» (Quanto óleo há?), «¿Cuántas válvulas hay?» (Quantas válvulas há?).",
   "A distinção que mais importa é qué contra cuál. Qué pede definição ou explicação, e vem antes de substantivo: «¿Qué es esto?» (O que é isso?), «¿Qué motor es este?» (Que motor é este?). Cuál pede escolha entre opções ou identificação dentro de um conjunto: «¿Cuál es tu nombre?» (Qual é o seu nome?), «¿Cuál es el problema?» (Qual é o problema?). Para responder por qué (por que, pergunta), usa-se porque (porque, resposta), tudo junto e sem acento: «¿Por qué vibra el motor? Porque hay un desequilibrio» (Por que o motor vibra? Porque há um desequilíbrio).",
   "A negação básica é no antes do verbo: «No trabajo hoy» (Não trabalho hoje). Com nada (nada) e nadie (ninguém), o espanhol mantém a negação dupla quando essas palavras vêm depois do verbo: «No veo nada» (Não vejo nada), «No viene nadie» (Não vem ninguém). Se nadie vem antes do verbo, o no sai: «Nadie viene» (Ninguém vem). O português faz o mesmo: «Não vejo nada», «Não vem ninguém» e, com a palavra negativa antes do verbo, sem o «não»: «Ninguém vem» — como o espanhol «Nadie viene»."
  ],
  "quando": {
   "intro": "Cada palavra interrogativa pergunta uma coisa; a negação tem posição fixa:",
   "sinais": [
    "Definição ou explicação: qué — «¿Qué es esto?», «¿Qué hora es?» (Que horas são?).",
    "Escolha ou identificação: cuál/cuáles — «¿Cuál es tu nombre?», «¿Cuáles son los problemas?».",
    "Pessoa: quién/quiénes — «¿Quién es el técnico?», «¿Quiénes son ellos?».",
    "Lugar e tempo: dónde, cuándo — «¿Dónde está la bomba?», «¿Cuándo empieza el turno?».",
    "Modo e quantidade: cómo, cuánto/a/os/as — «¿Cómo estás?», «¿Cuántas válvulas hay?». Exclamação com as mesmas palavras, sem pergunta: «¡Qué bueno!» (Que bom!), «¡Cómo vibra el motor!» (Como o motor vibra!), «¡Cuánto tiempo!» (Quanto tempo!).",
    "Causa: por qué na pergunta, porque na resposta.",
    "Negação: no antes do verbo; no... nada/nadie depois do verbo."
   ]
  },
  "como": {
   "formula": "¿ + (palavra interrogativa acentuada) + ...? — sem palavra interrogativa, pergunta de sim/não: ¿Vienes? ¿Hay una llave? · no + verbo · no + verbo + nada/nadie",
   "linhas": [
    [
     "qué / cuál",
     "o que, que / qual",
     "¿Cuál es el problema?",
     "Qual é o problema?"
    ],
    [
     "quién / quiénes",
     "quem (singular/plural)",
     "¿Quién es el supervisor?",
     "Quem é o supervisor?"
    ],
    [
     "dónde / cuándo",
     "onde / quando",
     "¿Dónde está el sensor?",
     "Onde está o sensor?"
    ],
    [
     "cómo",
     "como",
     "¿Cómo está la máquina?",
     "Como está a máquina?"
    ],
    [
     "cuánto/a/os/as",
     "quanto/quanta/quantos/quantas",
     "¿Cuánto aceite hay?",
     "Quanto óleo há?"
    ],
    [
     "por qué / no... nada",
     "por que / não... nada",
     "No veo nada.",
     "Não vejo nada."
    ]
   ],
   "notas": [
    "Os sinais ¿ e ¡ abrem a pergunta e a exclamação em espanhol escrito; não são opcionais na escrita cuidada.",
    "Qué antes de substantivo pergunta «que»: «¿Qué motor es este?». Cuál, em geral, não vem colado em substantivo; pede a escolha: «¿Cuál es el motor nuevo?».",
    "Cuánto concorda: cuánto aceite, cuánta grasa, cuántos tornillos, cuántas válvulas.",
    "Dupla negação é o normal, como no português: «No veo nada» (Não vejo nada), «No viene nadie» (Não vem ninguém). Com nadie antes do verbo, sai o no: «Nadie viene» (Ninguém vem)."
   ]
  },
  "exemplos": [
   [
    "¿Qué hora es?",
    "Que horas são?"
   ],
   [
    "¿Cuál es tu nombre?",
    "Qual é o seu nome?"
   ],
   [
    "¿Dónde está tu casa?",
    "Onde fica sua casa?"
   ],
   [
    "¿Cuándo empieza la clase?",
    "Quando começa a aula?"
   ],
   [
    "¡Muy bien, gracias!",
    "Muito bem, obrigado!"
   ],
   [
    "¿Dónde está el decantador?",
    "Onde está o decanter?"
   ],
   [
    "¿Cuántas válvulas hay en la línea?",
    "Quantas válvulas há na linha?"
   ],
   [
    "¿Por qué vibra el motor?",
    "Por que o motor vibra?"
   ],
   [
    "No veo nada en la carcasa.",
    "Não vejo nada na carcaça."
   ],
   [
    "No viene nadie al taller hoy.",
    "Não vem ninguém à oficina mecânica hoje."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: qué × cuál, por qué × porque",
   "texto": "Qué define ou acompanha substantivo; cuál escolhe ou identifica dentro de um conjunto — por isso «¿Cuál es tu nombre?» e não uma forma com qué. Por qué, separado e com acento, pergunta; porque, junto e sem acento, responde.",
   "pares": [
    [
     "¿Qué es esto?",
     "O que é isso? (definição)"
    ],
    [
     "¿Cuál es tu nombre?",
     "Qual é o seu nome? (identificação)"
    ],
    [
     "¿Por qué vibra el motor?",
     "Por que o motor vibra? (pergunta)"
    ],
    [
     "Porque hay un desequilibrio.",
     "Porque há um desequilíbrio. (resposta)"
    ]
   ]
  },
  "erros": [
   [
    "Que hora es?",
    "¿Qué hora es?",
    "Faltam o sinal de abertura ¿ e o acento de qué na escrita cuidada."
   ],
   [
    "¿Quién son ellos?",
    "¿Quiénes son ellos?",
    "Com ellos, no plural, usa-se quiénes."
   ],
   [
    "Nadie no viene al taller.",
    "Nadie viene al taller. / No viene nadie al taller.",
    "Com nadie antes do verbo, o no sai; com nadie depois, o no fica."
   ]
  ],
  "resumo": [
   "Perguntas e exclamações abrem com ¿ e ¡ na escrita.",
   "Interrogativas e exclamativas levam acento: qué, cuál, quién, dónde, cuándo, cómo, cuánto, por qué (¡Qué bueno!, ¡Cómo vibra!).",
   "Qué define ou vem antes de substantivo; cuál escolhe ou identifica.",
   "Cuánto concorda com o substantivo: cuántas válvulas, cuánto aceite.",
   "Negação: no antes do verbo e dupla negação normal — no veo nada, no viene nadie."
  ],
  "treino": [
   [
    "Escolha qué ou cuál: «¿___ es tu nombre?» e «¿___ es esto?». E complete: «¿___ está la planta?» (onde) e «¿___ viene el técnico?» (quando). E complete: «¿___ viene?» (quem), «¿___ estás?» (como) e «¿___ vibra?» (por que).",
    "«¿Cuál es tu nombre?» (identificação) e «¿Qué es esto?» (definição). «¿Dónde está la planta?» e «¿Cuándo viene el técnico?»: dónde pergunta lugar e cuándo, tempo, os dois com acento escrito (a tilde do espanhol). «¿Quién viene?», «¿Cómo estás?» e «¿Por qué vibra?»: quién, cómo e por qué também levam acento escrito (a tilde do espanhol)."
   ],
   [
    "Complete: «¿___ válvulas hay?» e «¿___ aceite hay?» (quanto).",
    "«cuántas válvulas» (feminino plural) e «cuánto aceite» (masculino, não contável)."
   ],
   [
    "Como dizer «Não vejo nada» e «Ninguém vem»? (para a segunda, duas formas servem; justifique a sua) E exclame: «Que bom!»",
    "«No veo nada» (dupla negação com nada depois do verbo) e «Nadie viene» (palavra negativa antes do verbo, sem no) ou «No viene nadie» (no antes do verbo e nadie depois). Exclamação: «¡Qué bueno!», com os sinais de abertura e fechamento."
   ]
  ]
 },
 {
  "id": "rev-es-a1",
  "n": 15,
  "nivel": "A1",
  "tipo": "revisao",
  "titulo": "Revisão do A1",
  "subtitulo": "Pronomes, ser, estar, hay, presente e perguntas",
  "objetivo": "Consolidar a base do espanhol: apresentar-se, localizar, descrever, falar da rotina e fazer perguntas.",
  "ideia": [
   "Neste nível você montou a base inteira da frase em espanhol: pronomes e tratamento (tú para proximidade, usted para formalidade), ser para identidade e característica, estar para lugar e estado, hay para existência, gênero e número com as exceções, artigos com al e del, adjetivos que concordam e mudam de sentido conforme a posição.",
   "Você também ganhou o presente: verbos regulares em -ar, -er e -ir, os irregulares essenciais com -go e -zco, a mudança vocálica de quiero/puedo/pido, os reflexivos da rotina, a construção inversa de gustar, possessivos e demonstrativos, e as perguntas com ¿? e a negação com no, nada e nadie. É o suficiente para se apresentar, falar do seu trabalho e perguntar o essencial numa planta."
  ],
  "checklist": [
   "Você já consegue se apresentar com yo, tú e usted, usar ustedes como plural geral e vosotros com grupo informal na Espanha, omitindo o pronome quando o verbo já indica a pessoa.",
   "Você já consegue usar ser para identidade, profissão, origem, material e hora, e estar para lugar, estado, sensação e resultado, distinguindo es listo de está listo.",
   "Você já consegue dizer que algo existe ou não existe com hay e no hay.",
   "Você já consegue usar gênero e número com artigo e adjetivo concordando, incluindo el problema, la mano e el agua fría.",
   "Você já consegue escolher el/la ou un/una e usar as contrações al e del.",
   "Você já consegue fazer o adjetivo concordar, usar buen, mal, primer e gran e os ordinais de primero a décimo.",
   "Você já consegue conjugar verbos regulares no presente, os irregulares essenciais como tengo, voy, sé e conozco e a mudança vocálica em quiero, puedo e pido, sem aplicá-la em nosotros.",
   "Você já consegue falar da sua rotina com verbos reflexivos: me levanto, me ducho, me pongo los guantes.",
   "Você já consegue dizer do que gosta, o que dói e o que falta com me gusta, me duele e falta/faltan.",
   "Você já consegue indicar posse, distância e lugar com mi/mío, su/suyo, este/ese/aquel e aquí/ahí/allí (acá/allá para reconhecer), incluindo esto, eso, aquello, para mí/ti/él/ella, conmigo/contigo/consigo e entre tú y yo.",
   "Você já consegue dizer números (inclusive 21–99 e as centenas), a hora e a data com meses e dias da semana: son las ocho, hoy es 5 de mayo, veintiún tornillos, veintiuna válvulas.",
   "Você já consegue fazer perguntas com qué, cuál, quién, dónde, cuándo, cómo, cuánto e por qué, exclamar com ¡Qué…! e negar com no, nada e nadie."
  ],
  "resumo": [
   "Ser define, estar localiza e mostra estado, hay apresenta existência.",
   "O presente regular segue -ar, -er e -ir; os essenciais irregulares têm -go, -zco ou forma única.",
   "A vogal do radical muda nas formas com a força no radical: quiero, puedo, pido — mas queremos, podemos, pedimos.",
   "Reflexivos levam me/te/se/nos/os; gustar concorda com a coisa: me gusta, me gustan.",
   "Perguntas abrem com ¿, interrogativas levam acento e a dupla negação é o normal."
  ],
  "treino": [
   [
    "Complete: «Yo ___ técnico y ___ en el taller ahora» (ser/estar).",
    "«Yo soy técnico y estoy en el taller ahora». Profissão é identidade (ser); lugar atual é estar."
   ],
   [
    "Escolha: «___ una fuga en la línea» e «___ fuga es seria» (hay/la).",
    "«Hay una fuga en la línea» (apresentando a existência) e «La fuga es seria» (retomando o já conhecido)."
   ],
   [
    "Diga o artigo e o plural: ___ mano, ___ eje.",
    "«la mano → las manos» (mano é feminina, apesar do -o; plural com -s) e «el eje → los ejes» (eje é masculino; plural com -s)."
   ],
   [
    "Complete: «Voy ___ laboratorio» e «Vengo ___ laboratorio».",
    "«Voy al laboratorio» (a + el = al) e «Vengo del laboratorio» (de + el = del)."
   ],
   [
    "Como dizer «um bom supervisor» e «uma grande bomba»?",
    "«Un buen supervisor» (apócope buen) e «una gran bomba» (gran antes do substantivo: importante e/ou grande)."
   ],
   [
    "Conjugue analizar para nosotros e ellos.",
    "«nosotros analizamos», «ellos analizan» — verbo regular em -ar."
   ],
   [
    "Complete com yo: «___ un repuesto» (tener), «___ al taller» (ir), «___ el sector» (conocer).",
    "«tengo», «voy» e «conozco» — irregulares essenciais do presente."
   ],
   [
    "Conjugue querer para yo e nosotros, e poder para yo e nosotros.",
    "«yo quiero», «nosotros queremos»; «yo puedo», «nosotros podemos». A mudança vocálica some em nosotros."
   ],
   [
    "Complete a rotina: «___ despierto a las cinco y ___ pongo los guantes».",
    "«Me despierto a las cinco y me pongo los guantes». Pronome reflexivo me nas duas, e ponerse faz me pongo."
   ],
   [
    "Complete: «Me ___ los motores» (gustar) e «Me ___ los pies» (doler).",
    "«me gustan los motores» e «me duelen los pies» — o verbo concorda com a coisa, no plural."
   ],
   [
    "(a) Complete: «___ herramientas están en la mochila» (minhas) e «___ motor vibra mucho» (este, perto de mim). (b) Complete: «¿Qué es ___?» (isto) e «___ es un problema» (isso); diga «entre você e mim», «hoje é segunda-feira» e «21 válvulas».",
    "(a) «mis herramientas» (plural, concordando com herramientas) e «este motor» (perto de quem fala). (b) «esto» (isto, perto de quem fala); «eso» (isso, perto de quem ouve); «entre tú y yo» (depois de preposição, tú e yo, não mí); «hoy es lunes» (dia da semana em minúscula, com ser); «veintiuna válvulas» (veintiuna antes de feminino)."
   ],
   [
    "Faça a pergunta e negue: «___ está tu casa?» (onde) e «Não ouço nada».",
    "«¿Dónde está tu casa?» (dónde para lugar, com ¿ e acento) e «No oigo nada» (dupla negação normal em espanhol)."
   ]
  ]
 },
 {
  "id": "e15",
  "n": 16,
  "nivel": "A2",
  "titulo": "Preposições essenciais e regências",
  "subtitulo": "a, en, de, con, sin, desde, hasta, hacia — e o verbo que pede cada uma",
  "objetivo": "Ligar palavras com a preposição certa (a, en, de, con, sin, desde, hasta, hacia), localizar com detrás de, delante de, encima de, debajo de, al lado de, cerca de e lejos de, e memorizar as combinações fixas pensar en, soñar con, depender de, acordarse de e llegar a.",
  "ideia": [
   "Preposição é a palavrinha que liga uma ideia à outra: direção, lugar, origem, companhia, falta, ponto de partida e limite. Em espanhol, várias coincidem com o português (con = com, sin = sem, desde = desde), mas duas enganam o brasileiro: a marca direção e destino (Voy a la planta = Vou para a planta), enquanto en marca lugar onde algo está ou acontece (Estoy en la planta = Estou na planta). Trocar uma pela outra muda o sentido: ir a é deslocar-se; estar en é já estar lá.",
   "A segunda metade da lição é a regência: muitos verbos exigem uma preposição fixa depois deles, e ela nem sempre é a do português. Pensar pede en (pienso en ti = penso em você, aqui coincide), soñar pede con nos dois casos (soñar con alguien = sonhar com alguém; sueño con viajar = sonho em viajar), depender e acordarse pedem de, e llegar pede a. Essas combinações se aprendem como bloco, verbo + preposição juntos, do mesmo jeito que você aprendeu gustar com a construção inversa."
  ],
  "quando": {
   "intro": "Use cada preposição conforme a relação que você quer marcar:",
   "sinais": [
    "Direção, destino, hora e pessoa que recebe algo: a — Voy a casa; a las siete; Le doy el informe al jefe (Dou o relatório ao chefe; esse le é o pronome de objeto indireto, tema de uma lição próxima).",
    "Lugar onde algo está, meio de transporte e tempo (mês, estação): en — en la planta, en autobús, en diciembre.",
    "Origem, posse, material e assunto: de — Soy de Brasil; la llave del taller; una pieza de acero; un libro de vibraciones.",
    "Companhia e instrumento: con — con mi hermano; con una llave inglesa (chave ajustável). Falta de algo: sin — sin herramientas.",
    "Ponto de partida no tempo ou no espaço: desde — desde las seis, desde la entrada. Limite final: hasta — hasta las cinco, hasta la puerta.",
    "Direção aproximada, rumo a: hacia — hacia la salida, hacia el norte. Diferente de a, não garante chegada ao destino.",
    "Lugar espacial: detrás de (atrás de), delante de (na frente de), encima de (em cima de), debajo de (embaixo de), al lado de (ao lado de), cerca de (perto de), lejos de (longe de) — El sensor está detrás del motor."
   ]
  },
  "como": {
   "formula": "VERBO / PALAVRA + PREPOSIÇÃO + COMPLEMENTO (o que vem depois e completa o sentido; a preposição faz parte do bloco)",
   "linhas": [
    [
     "a",
     "direção / destino / hora",
     "Voy a la planta a las seis.",
     "Vou para a planta às seis."
    ],
    [
     "en",
     "lugar / transporte / mês",
     "Trabajo en la planta y viajo en autobús.",
     "Trabalho na planta e viajo de ônibus."
    ],
    [
     "de",
     "origem / posse / material",
     "La pieza es de acero y es del decantador.",
     "A peça é de aço e é do decanter."
    ],
    [
     "con / sin",
     "companhia, instrumento / falta",
     "Reviso el motor con el sensor, sin parar la máquina.",
     "Reviso o motor com o sensor, sem parar a máquina."
    ],
    [
     "desde / hasta",
     "começo / limite",
     "El turno es desde las seis hasta las dos.",
     "O turno é das seis até as duas."
    ],
    [
     "hacia",
     "rumo, direção aproximada",
     "Camina hacia la salida, por favor.",
     "Caminhe em direção à saída, por favor. (imperativo de tú, tema da lição do imperativo, mais adiante)"
    ]
   ],
   "notas": [
    "Regências para memorizar como bloco: pensar en (pensar em), soñar con (sonhar com alguém/algo e sonhar em fazer algo — em espanhol, con nos dois casos), depender de (depender de), acordarse de (lembrar-se de), llegar a (chegar a), salir de (sair de), empezar a + infinitivo (começar a) e aprender a + infinitivo (aprender a).",
    "Antes de pessoa determinada que recebe a ação diretamente (o objeto direto, tema da lição de pronomes de objeto, mais adiante), usa-se a pessoal: Veo a Juan (Vejo o Juan), Busco al técnico (Procuro o técnico conhecido). Com pessoa indeterminada, em geral sem a: Busco un técnico (procuro um técnico qualquer). Com coisa, não: Veo la bomba (Vejo a bomba). Depois de tener/hay (posse/existência), normalmente sem a: Tengo dos hermanos (Tenho dois irmãos).",
    "Contrações obrigatórias: a + el = al e de + el = del. Com os outros artigos não há contração: a la, a los, de la, de las.",
    "Desde também aparece com hace para duração que continua: Trabajo aquí desde hace dos años (Trabalho aqui há dois anos). E hasta pode significar até mesmo: Hasta el jefe lo sabe (Até o chefe sabe isso; lo = isso; pronomes de objeto são tema da lição dos pronomes de objeto, mais adiante).",
    "Localizar na planta: detrás de, delante de, encima de, debajo de, al lado de, cerca de e lejos de levam de + o ponto de referência (detrás del motor, al lado de la bomba, cerca de la carcasa); a la izquierda de / a la derecha de (à esquerda/direita de) também. Arriba (em cima) e abajo (embaixo), sozinhos, são advérbios (palavras que indicam lugar, modo ou tempo): El sensor está arriba."
   ]
  },
  "exemplos": [
   [
    "Voy a la casa de mi madre el domingo.",
    "Vou à casa da minha mãe no domingo."
   ],
   [
    "El sensor está detrás del motor, al lado de la bomba y cerca de la carcasa.",
    "O sensor está atrás do motor, ao lado da bomba e perto da carcaça."
   ],
   [
    "Pienso en ti todos los días.",
    "Penso em você todos os dias."
   ],
   [
    "La vibración depende de la velocidad del eje.",
    "A vibração depende da velocidade do eixo."
   ],
   [
    "Sueño con viajar a España algún día.",
    "Sonho em viajar para a Espanha algum dia."
   ],
   [
    "¿Te acuerdas de la última parada del decantador?",
    "Você se lembra da última parada do decanter?"
   ],
   [
    "Llegamos a la estación a las ocho en punto.",
    "Chegamos à estação às oito em ponto."
   ],
   [
    "Trabajo sin guantes solo cuando no hay riesgo.",
    "Trabalho sem luvas só quando não há risco."
   ],
   [
    "La tienda está abierta desde las nueve hasta las seis.",
    "A loja está aberta das nove até as seis."
   ],
   [
    "El aceite va desde el tanque hasta el cojinete.",
    "O óleo vai desde o tanque até o mancal (cojinete = mancal)."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: a (direção) × en (lugar)",
   "texto": "O brasileiro tende a usar en onde o português usa em, mas destino pede a: Voy a la planta (vou para lá) contra Estoy en la planta (já estou lá). Com verbos de movimento, en costuma indicar o meio ou o lugar onde a ação acontece: Viajo en tren (viajo de trem); Corro en el parque (corro dentro do parque, sem destino). Se há um ponto de chegada, em geral é a.",
   "pares": [
    [
     "Voy al taller ahora.",
     "Vou para a oficina mecânica agora."
    ],
    [
     "Estoy en el taller ahora.",
     "Estou na oficina mecânica agora."
    ],
    [
     "Subo a la plataforma con cuidado.",
     "Subo para a plataforma com cuidado."
    ],
    [
     "Trabajo en la plataforma todo el día.",
     "Trabalho na plataforma o dia todo."
    ]
   ]
  },
  "erros": [
   [
    "Voy en la planta mañana.",
    "Voy a la planta mañana.",
    "Destino pede a. En indicaria lugar onde você já está ou o meio de transporte."
   ],
   [
    "Pienso de ti mucho.",
    "Pienso en ti mucho.",
    "Pensar pede en: pensar en alguien/algo (pensar em alguém/algo)."
   ],
   [
    "La vibración depende en la carga.",
    "La vibración depende de la carga.",
    "Depender pede de: depender de algo."
   ]
  ],
  "resumo": [
   "a = direção, destino, hora e pessoa determinada que recebe a ação (a pessoal; indeterminada em geral sem a); en = lugar, transporte e mês.",
   "de = origem, posse, material e assunto; con = com; sin = sem; desde = desde; hasta = até; hacia = rumo a. Lugar espacial: detrás de, delante de, encima de, debajo de, al lado de, cerca de, lejos de.",
   "Regências fixas: pensar en, soñar con, depender de, acordarse de, llegar a, salir de.",
   "Contrações: al (a + el) e del (de + el).",
   "Aprenda verbo + preposição como um bloco único, sem traduzir a preposição isolada."
  ],
  "treino": [
   [
    "Complete com a ou en: «Mañana voy ___ la planta y trabajo ___ el área de decantadores». E complete: «Trabajo ___ guantes ___ las seis ___ las dos y camino ___ la salida» (sem, desde, até, em direção a).",
    "«Mañana voy a la planta y trabajo en el área de decantadores». Voy pede a porque é destino; trabajo pede en porque é o lugar onde a ação acontece. «sin guantes, desde las seis hasta las dos, hacia la salida»: sin é «sem», desde… hasta marca o intervalo e hacia, a direção."
   ],
   [
    "Como se diz «Depende da carga e sonho em viajar» usando depender e soñar? E «Penso no turno e chego à planta às sete»? E «Penso em você, dependo do turno e chego à planta às sete»?",
    "«Depende de la carga y sueño con viajar». Depender pede de e soñar pede con: sonhar com alguém/algo e sonhar em fazer algo levam con em espanhol, nos dois casos. «Pienso en el turno y llego a la planta a las siete»: pensar pede en e llegar pede a. «Pienso en ti, dependo del turno y llego a la planta a las siete»: pensar en, depender de e llegar a, cada um com sua preposição."
   ],
   [
    "(a) Corrija: «¿Te acuerdas la última avería?» (avería = pane). (b) Como dizer «O sensor está atrás do motor, ao lado da bomba»? (c) E «O sensor está na frente do motor, em cima da base, embaixo da carcaça, perto da porta e longe da janela»?",
    "(a) «¿Te acuerdas de la última avería?» Acordarse pede de antes do complemento: acordarse de algo. (b) «El sensor está detrás del motor, al lado de la bomba.» Detrás de e al lado de levam de + o ponto de referência. (c) «El sensor está delante del motor, encima de la base, debajo de la carcasa, cerca de la puerta y lejos de la ventana»."
   ]
  ]
 },
 {
  "id": "e16",
  "n": 17,
  "nivel": "A2",
  "titulo": "Por × para",
  "subtitulo": "Causa, troca e caminho de um lado; finalidade, destinatário e prazo do outro",
  "objetivo": "Escolher entre por e para sem traduzir palavra por palavra: por olha para a causa e o caminho; para olha para o destino e o objetivo.",
  "ideia": [
   "Por e para são o par que mais confunde o brasileiro, porque o português usa por e para de um jeito parecido, mas não igual. Um truque que ajuda na maioria dos casos: por aponta para trás ou para o caminho — a causa (por la lluvia = por causa da chuva), a troca (pagué diez euros por el libro — pagué é pretérito indefinido, o passado de fato concluído, da lição desse tempo), o lugar por onde se passa (por la puerta), o meio (por teléfono). Para aponta para frente — a finalidade (para aprender), o destinatário (para ti), o destino (para Madrid, no sentido de rumo) e o prazo (para el viernes).",
   "Nenhum truque cobre tudo: há expressões fixas que se memorizam (por favor, por la mañana, por fin = finalmente, por supuesto = claro, com certeza) e casos em que as duas cabem com sentidos diferentes. Por isso a pergunta certa diante da dúvida não é «como se traduz por?», e sim «estou falando da causa/caminho ou do objetivo/destino?». Essa pergunta resolve a maior parte das frases do dia a dia e do trabalho."
  ],
  "quando": {
   "intro": "Sinais práticos para decidir:",
   "sinais": [
    "Causa ou motivo (porque, por causa de): por — No salí por la lluvia; Lo hice por ti (por você, por sua causa).",
    "Finalidade, para que serve ou para que se faz: para + infinitivo — Estudio para aprender; Esta llave es para el tornillo.",
    "Destinatário, quem recebe: para — Este informe es para el jefe; un regalo para mi hija.",
    "Troca, preço e equivalência: por — Pagué veinte euros por la herramienta; Cambié mi turno por el tuyo.",
    "Caminho, passagem e meio: por — Pasamos por la entrada; Hablamos por teléfono; por correo (pelo correio); por correo electrónico (por e-mail).",
    "Prazo, data-limite: para — Necesito el repuesto (peça de reposição) para el lunes (Preciso da peça de reposição para segunda). Duração e parte do dia: por — por dos horas; por la mañana/tarde/noche.",
    "Opinião pessoal: para mí (para mim, na minha opinião). Agradecimento e pedido: gracias por, por favor."
   ]
  },
  "como": {
   "formula": "POR = causa / troca / caminho / meio  •  PARA = finalidade / destinatário / destino / prazo",
   "linhas": [
    [
     "por + causa",
     "por causa de",
     "La máquina paró por una fuga de aceite.",
     "A máquina parou por um vazamento de óleo (fuga = vazamento)."
    ],
    [
     "para + infinitivo",
     "finalidade",
     "Paré la máquina para revisar el sello.",
     "Parei a máquina para revisar o selo (sello = selo)."
    ],
    [
     "para + pessoa",
     "destinatário",
     "Este informe es para el supervisor.",
     "Este relatório é para o supervisor."
    ],
    [
     "por + preço/troca",
     "em troca de",
     "Pagué cien euros por el sensor nuevo.",
     "Paguei cem euros pelo sensor novo."
    ],
    [
     "por + caminho/meio",
     "por onde / por meio de",
     "Entramos por la puerta principal.",
     "Entramos pela porta principal."
    ],
    [
     "para + data",
     "prazo",
     "Necesito la pieza para el viernes.",
     "Preciso da peça para sexta-feira."
    ]
   ],
   "notas": [
    "Estar por + infinitivo significa estar a fim de ou prestes a, conforme o contexto: Estoy por salir (Estou para sair / a fim de sair). Estar para + infinitivo também indica algo prestes a acontecer em muitos lugares: Está para llover (Está para chover).",
    "Por também aparece em por ciento (por cento), por ejemplo (por exemplo) e por eso (por isso). São blocos fixos: memorize inteiros.",
    "Com destino geográfico, o verbo manda na preposição: ir/llegar/volver pedem a (Voy a Madrid, Llego a Madrid); salir/partir pedem para (Salgo para Madrid, El tren sale para Valencia). Salir a + lugar é outra coisa: sair para fora ou a uma atividade (salir a la calle, salir a pasear).",
    "Para + infinitivo depois de ser indica função: Este botón es para parar el motor (Este botão é para parar o motor)."
   ]
  },
  "exemplos": [
   [
    "Gracias por tu ayuda con la mudanza.",
    "Obrigado pela sua ajuda com a mudança."
   ],
   [
    "Paramos el decantador por vibración alta.",
    "Paramos o decanter por vibração alta."
   ],
   [
    "Este regalo es para mi madre.",
    "Este presente é para minha mãe."
   ],
   [
    "Uso guantes para proteger las manos.",
    "Uso luvas para proteger as mãos."
   ],
   [
    "Hablamos por teléfono todas las mañanas.",
    "Falamos por telefone todas as manhãs."
   ],
   [
    "El técnico viene por la tarde a revisar la bomba.",
    "O técnico vem à tarde revisar a bomba."
   ],
   [
    "Estudio español para trabajar con clientes de fuera.",
    "Estudo espanhol para trabalhar com clientes de fora."
   ],
   [
    "Cambié el rodamiento por uno nuevo.",
    "Troquei o rolamento por um novo."
   ],
   [
    "Para mí, esta película es muy buena.",
    "Para mim, este filme é muito bom."
   ],
   [
    "Necesitamos el repuesto para mañana, sin falta.",
    "Precisamos da peça de reposição para amanhã, sem falta."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: lo hice por ti × lo hice para ti",
   "texto": "Com pessoa, as duas preposições existem, mas dizem coisas diferentes. Lo hice por ti = fiz por você, por sua causa ou em seu lugar. Lo hice para ti = fiz para você, você é quem recebe o resultado. O mesmo contraste aparece em trabajo por mi familia (trabalho por causa da minha família) e trabajo para una empresa (trabalho para uma empresa, ela me emprega). Antes de escolher, pergunte: causa ou destinatário?",
   "pares": [
    [
     "Lo hice por ti, porque estabas enfermo.",
     "Fiz isso por você, porque você estava doente."
    ],
    [
     "Lo hice para ti, es tu regalo.",
     "Fiz isso para você, é o seu presente."
    ],
    [
     "La parada fue por falta de aceite.",
     "A parada foi por falta de óleo."
    ],
    [
     "La parada fue para cambiar el aceite.",
     "A parada foi para trocar o óleo."
    ]
   ]
  },
  "erros": [
   [
    "Gracias para tu ayuda.",
    "Gracias por tu ayuda.",
    "Agradecimento pede por: gracias por algo."
   ],
   [
    "Salimos para la mañana temprano.",
    "Salimos por la mañana temprano.",
    "Parte do dia pede por: por la mañana, por la tarde, por la noche."
   ],
   [
    "Cambié mi turno para el tuyo. (querendo dizer «troquei meu turno pelo seu»)",
    "Cambié mi turno por el tuyo.",
    "Troca pede por: cambiar algo por otra cosa (trocar algo por outra coisa)."
   ]
  ],
  "resumo": [
   "Por: causa, troca/preço, caminho, meio, duração e parte do dia (por la mañana).",
   "Para: finalidade (para + infinitivo), destinatário, destino e prazo.",
   "Blocos fixos: por favor, gracias por, por ejemplo, por eso, por fin, por supuesto.",
   "Diante da dúvida, pergunte: causa/caminho (por) ou objetivo/destino (para)?"
  ],
  "treino": [
   [
    "Complete com por ou para: «Paramos la línea ___ una fuga y la paramos ___ revisar el sello».",
    "«Paramos la línea por una fuga y la paramos para revisar el sello». O vazamento é a causa (por); revisar é a finalidade (para + infinitivo)."
   ],
   [
    "Como se diz «Preciso do relatório para sexta e obrigado pela ajuda»? E complete com por: «Pagué cien euros ___ el sensor y entré ___ la puerta» (paguei cem euros pelo sensor e entrei pela porta; pagué/entré são passado, tema da lição do pretérito indefinido, mais adiante).",
    "«Necesito el informe para el viernes y gracias por la ayuda». Prazo pede para; agradecimento pede por. «Pagué cien euros por el sensor y entré por la puerta»: por de troca (o preço) e por de caminho (por onde se entra)."
   ],
   [
    "Qual é a diferença entre «Trabajo por mi familia» e «Trabajo para una empresa»?",
    "«Trabajo por mi familia»: a família é o motivo do trabalho (por = causa). «Trabajo para una empresa»: a empresa é quem emprega/recebe o trabalho (para = destinatário)."
   ]
  ]
 },
 {
  "id": "e17",
  "n": 18,
  "nivel": "A2",
  "titulo": "Pronomes de objeto direto e indireto",
  "subtitulo": "lo, la, le, se lo — dizer «eu o vi», «dei para ele» e «dei isso a ele» sem repetir o nome",
  "objetivo": "Substituir nomes já mencionados por pronomes curtos, colocá-los no lugar certo e combinar objeto indireto + direto (se lo di — di é o passado de dar, tema da lição do pretérito indefinido, mais adiante).",
  "ideia": [
   "Objeto direto é quem ou o que recebe a ação diretamente: Veo la bomba (vejo a bomba). Objeto indireto é para quem ou a quem algo se dá, diz ou mostra: Le doy el informe al jefe (dou o relatório ao chefe). Quando o nome já foi mencionado, o espanhol troca o nome por um pronome curto: La veo (eu a vejo), Le doy el informe (dou o relatório a ele/ela). Esses pronomes são átonos, ou seja, sem acento próprio, e grudam no ritmo do verbo.",
   "A posição é o ponto que mais difere do português brasileiro falado. Em geral, o pronome vem antes do verbo conjugado: Lo reviso hoy (Reviso-o hoje / Eu reviso ele hoje). Com infinitivo, ele gruda no fim: Quiero revisarlo (Quero revisá-lo). E quando os dois objetos aparecem juntos, a ordem é indireto + direto, e le/les vira se diante de lo/la/los/las: Se lo doy (Dou-o a ele/ela/você). Não é reflexivo: é só uma troca de forma para evitar le lo."
  ],
  "quando": {
   "intro": "Use os pronomes quando o nome já é conhecido na conversa:",
   "sinais": [
    "Objeto direto masculino: lo (singular) e los (plural) — ¿El motor? Lo reviso hoy.",
    "Objeto direto feminino: la e las — ¿La bomba? La reviso hoy. ¿Las válvulas? Las cierro hoy.",
    "Objeto indireto: le (a ele/ela/você) e les (a eles/elas/vocês) — Le escribo un mensaje; Les doy las llaves.",
    "Para eu (me), você informal/tú (te), nós (nos) e vocês da Espanha/vosotros (os), direto e indireto usam a mesma forma — Me ve (ele me vê); Te doy el libro (dou o livro para você); Nos llaman (ligam para nós).",
    "Antes do verbo conjugado: Lo sé (Eu sei), No la conozco (Não a conheço). A negação no vem antes de tudo: No lo sé.",
    "Grudado no infinitivo: Puedo hacerlo hoy (Posso fazê-lo hoje); Voy a revisarla (Vou revisá-la). Com dois verbos, as duas posições em geral funcionam: Lo quiero revisar / Quiero revisarlo."
   ]
  },
  "como": {
   "formula": "(no) + PRONOME INDIRETO + PRONOME DIRETO + VERBO  •  ou VERBO NO INFINITIVO + PRONOMES GRUDADOS  •  duplicação: le + VERBO + a + pessoa; a mí me lo…",
   "linhas": [
    [
     "lo / los",
     "objeto direto masculino",
     "¿El sensor? Lo cambio hoy.",
     "O sensor? Troco-o hoje."
    ],
    [
     "la / las",
     "objeto direto feminino",
     "¿La manguera? La cambio hoy.",
     "A mangueira (manguera = mangueira)? Troco-a hoje."
    ],
    [
     "le / les",
     "objeto indireto",
     "Le doy el informe al jefe.",
     "Dou o relatório ao chefe."
    ],
    [
     "me / te / nos / os",
     "direto e indireto",
     "¿Me ayudas? Te doy las herramientas.",
     "Você me ajuda? Dou a você as ferramentas."
    ],
    [
     "se lo / se la",
     "le/les + lo/la vira se + lo/la",
     "Se lo explico dos veces.",
     "Explico isso a ele/ela duas vezes."
    ],
    [
     "infinitivo + pronome",
     "grudado no fim",
     "Quiero verlo antes de la parada.",
     "Quero vê-lo antes da parada."
    ]
   ],
   "notas": [
    "A duplicação do indireto é muito frequente, sobretudo na fala: Le doy el informe al jefe (com le e al jefe juntos). Sem o pronome (Doy el informe al jefe) a frase também é correta, mais comum na escrita. A duplicação é obrigatória com pronome tônico (a forma plena, com acento próprio: a mí, a ti, a él — a mí me lo dieron) e quando o complemento vem antes do verbo (Al jefe le doy el informe).",
    "Se em se lo di não é reflexivo e não significa «a si mesmo»: ele substitui le/les porque a combinação le lo não existe no espanhol padrão.",
    "Na Espanha, é comum ouvir le como objeto direto de pessoa masculina (Le vi ayer = Vi ele ontem): é o chamado leísmo, aceito nesse uso pela norma. Para reconhecer basta; ao falar, lo/la funcionam em todo o mundo hispânico.",
    "Com gustar você já viu me/te/le: Me gusta el café. É o mesmo pronome indireto: literalmente, o café agrada a mim."
   ]
  },
  "exemplos": [
   [
    "¿La película? La veo esta noche.",
    "O filme? Eu o vejo esta noite."
   ],
   [
    "¿El rodamiento nuevo? Lo instalamos hoy.",
    "O rolamento novo? Nós o instalamos hoje."
   ],
   [
    "Le escribo un correo a la profesora.",
    "Escrevo um e-mail para a professora."
   ],
   [
    "Les muestro la planta a los visitantes.",
    "Mostro a planta aos visitantes."
   ],
   [
    "No lo conozco, pero conozco a su hermano.",
    "Não o conheço, mas conheço o irmão dele, dela, do senhor, da senhora, deles ou delas. (su ambíguo, como nos possessivos)"
   ],
   [
    "¿La vibración? La medimos cada semana.",
    "A vibração? Nós a medimos toda semana."
   ],
   [
    "Te llamo mañana sin falta.",
    "Ligo para você amanhã sem falta."
   ],
   [
    "Se la entrego al técnico en la entrada.",
    "Entrego-a (a peça) ao técnico na entrada."
   ],
   [
    "Quiero comprarlo, pero es muy caro.",
    "Quero comprá-lo, mas é muito caro."
   ],
   [
    "No nos avisan de la parada programada.",
    "Não nos avisam da parada programada."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: lo (direto) × le (indireto)",
   "texto": "Pergunte ao verbo: quem/o que ele atinge diretamente? Isso é direto e pede lo/la. Para quem/a quem? Isso é indireto e pede le/les. Em Le di el informe, o que eu dei foi el informe (direto, viraria lo: Se lo di); a quem eu dei foi ele/ela (indireto, le). Se o complemento pode virar lo/la, é direto; se responde a «a quem?», é indireto.",
   "pares": [
    [
     "Lo llamo hoy. (a Juan)",
     "Ligo para ele hoje. (chamar alguém = direto)"
    ],
    [
     "Le escribo hoy. (a Juan)",
     "Escrevo para ele hoje. (escrever a alguém = indireto)"
    ],
    [
     "La reviso esta mañana. (la bomba)",
     "Reviso-a esta manhã. (a bomba)"
    ],
    [
     "Le reviso el informe al técnico.",
     "Reviso o relatório do técnico. (o relatório é o direto; le indica de quem — aqui, do técnico)"
    ]
   ]
  },
  "erros": [
   [
    "Le veo en la planta. (la bomba)",
    "La veo en la planta.",
    "Bomba é feminino e objeto direto: la. Le é indireto (a quem), não serve para «vejo a bomba»."
   ],
   [
    "Doy lo al jefe hoy.",
    "Se lo doy al jefe hoy.",
    "O pronome vem antes do verbo conjugado, e le + lo vira se lo: Se lo doy."
   ],
   [
    "Quiero ver lo mañana.",
    "Quiero verlo mañana.",
    "Com infinitivo, o pronome gruda no fim, sem espaço: verlo, revisarla, hacerlo."
   ]
  ],
  "resumo": [
   "Direto: lo, la, los, las. Indireto: le, les. Eu/você/nós: me, te, nos (os para vosotros).",
   "Posição normal: antes do verbo conjugado (Lo reviso); grudado no infinitivo (revisarlo).",
   "Dois pronomes: indireto antes do direto, e le/les vira se: se lo, se la, se los, se las.",
   "Duplicar o indireto (Le doy el informe al jefe) é muito frequente na fala; sem o pronome também é correto, mais comum na escrita. Obrigatório com a mí e com complemento anteposto."
  ],
  "treino": [
   [
    "Substitua o nome pelo pronome: «¿Revisas la bomba? Sí, ___ reviso». E substitua: «Reviso los sensores» → «___ reviso»; «Reviso las válvulas» → «___ reviso»; «Doy la llave a él» → «___ doy la llave»; «Doy las llaves a ellos» → «___ doy las llaves».",
    "«Sí, la reviso». Bomba é feminino singular e objeto direto, então la, antes do verbo. «Los reviso» e «Las reviso» (objeto direto plural: los/las); «Le doy la llave» e «Les doy las llaves» (objeto indireto: le no singular, les no plural)."
   ],
   [
    "Junte os dois pronomes: «Doy el informe al jefe» → «___ ___ doy al jefe». E junte: «Doy la llave al jefe» → «___ ___ doy al jefe».",
    "«Se lo doy al jefe». O indireto le vira se diante do direto lo, e a ordem é indireto + direto. «Se la doy al jefe»: le vira se também diante de la."
   ],
   [
    "Reescreva com o pronome grudado: «Quiero revisar el decantador» usando lo.",
    "«Quiero revisarlo». Com infinitivo, o pronome gruda no fim do verbo, sem espaço."
   ]
  ]
 },
 {
  "id": "e18",
  "n": 19,
  "nivel": "A2",
  "titulo": "Comparativos e superlativos",
  "subtitulo": "más que, tan como, el más…, -ísimo — comparar tamanhos, preços e vibrações",
  "objetivo": "Comparar duas coisas (mais/menos/tão… quanto) e destacar a maior de um grupo (o mais…), incluindo melhor, pior, maior, menor, o superlativo em -ísimo e a progressão/proporção (cada vez más/menos, cuanto más… más).",
  "ideia": [
   "Comparar em espanhol segue um molde claro. Para dizer que algo é mais ou menos que outra coisa: más/menos + adjetivo + que (más grande que). Para dizer que é tão quanto: tan + adjetivo + como (tan grande como). Com substantivo, a palavra é tanto/tanta/tantos/tantas, concordando: Tengo tantos libros como tú. E com verbo, usa-se tanto… como: Trabajo tanto como él. O erro clássico do brasileiro é trocar que por de ou como por que, por influência do português «do que» e «tão… quanto».",
   "O superlativo destaca um elemento dentro de um grupo: el/la/los/las + más/menos + adjetivo + de (el más grande de la planta = o maior da planta). Repare que aqui entra de, não que. Alguns adjetivos têm forma própria: bueno → mejor (melhor), malo → peor (pior), grande → mayor e pequeño → menor em certos usos. E para exagerar sem comparar, o espanhol usa o sufixo -ísimo (a terminação acrescentada ao adjetivo): grandísimo, carísimo, rapidísimo — muito usado na conversa."
  ],
  "quando": {
   "intro": "Escolha o molde conforme o tipo de comparação:",
   "sinais": [
    "Superioridade/inferioridade: más/menos + adjetivo/advérbio + que — más rápido que, menos caro que.",
    "Igualdade com adjetivo ou advérbio: tan + adjetivo/advérbio + como — tan alto como, tan bien como.",
    "Igualdade com substantivo: tanto/tanta/tantos/tantas + substantivo + como — tanta vibración como ayer.",
    "Igualdade com verbo: verbo + tanto como — Gana tanto como yo (Ganha tanto quanto eu).",
    "Superlativo do grupo: el/la más + adjetivo + de — la máquina más nueva de la planta.",
    "Formas próprias: mejor (melhor), peor (pior), mayor (maior/mais velho), menor (menor/mais novo).",
    "Exagero sem comparação: adjetivo + -ísimo/a/os/as — altísimo, buenísimo, lejísimos (muito longe)."
   ]
  },
  "como": {
   "formula": "más/menos + ADJETIVO + que  •  tan + ADJETIVO + como, tanto + SUBSTANTIVO + como  •  el/la más + ADJETIVO + de  •  ADJETIVO + -ísimo  •  cada vez más/menos  •  cuanto más… más",
   "linhas": [
    [
     "más… que",
     "mais… que/do que",
     "Este motor es más potente que el otro.",
     "Este motor é mais potente que o outro."
    ],
    [
     "menos… que",
     "menos… que/do que",
     "Hoy hay menos ruido que ayer.",
     "Hoje há menos ruído que ontem."
    ],
    [
     "tan… como",
     "tão… quanto/como",
     "La bomba es tan vieja como el tanque.",
     "A bomba é tão velha quanto o tanque."
    ],
    [
     "tanto/a… como",
     "tanto/a… quanto (substantivo)",
     "Hay tanta grasa como aceite en el suelo.",
     "Há tanta graxa quanto óleo no chão."
    ],
    [
     "el/la más… de",
     "o/a mais… de (superlativo)",
     "Es el decantador más grande de la planta.",
     "É o maior decanter da planta."
    ],
    [
     "-ísimo",
     "muito, demais (exagero)",
     "El precio es carísimo.",
     "O preço é caríssimo."
    ]
   ],
   "notas": [
    "Melhor e pior não usam más: mejor que, peor que, el mejor, el peor. Dizer más bueno aparece em contextos coloquiais ou com sentido moral («mais bonzinho»), mas para qualidade e desempenho a forma esperada é mejor.",
    "Mayor e menor servem para idade e importância: mi hermano mayor (meu irmão mais velho), un problema menor (um problema menor). Para tamanho físico, más grande/más pequeño são em geral mais naturais: una caja más grande.",
    "Antes de número, a comparação usa de: más de cien personas (mais de cem pessoas), menos de dos horas. Com que seria outro sentido.",
    "Na igualdade, tan não muda; tanto concorda com o substantivo: tanto ruido, tanta vibración, tantos tornillos (parafusos), tantas piezas.",
    "Progressão: cada vez más/menos + adjetivo ou substantivo — cada vez más alto (cada vez mais alto), cada vez menos ruido (cada vez menos ruído). Proporção: cuanto más… más, cuanto menos… menos — Cuanto más vibra, más se calienta (quanto mais vibra, mais esquenta); cuanto menos aceite, peor (quanto menos óleo, pior)."
   ]
  },
  "exemplos": [
   [
    "Mi casa es más pequeña que la tuya.",
    "Minha casa é menor que a sua."
   ],
   [
    "Este decantador gira más rápido que el otro.",
    "Este decanter gira mais rápido que o outro."
   ],
   [
    "Hoy estoy tan cansado como ayer.",
    "Hoje estou tão cansado quanto ontem."
   ],
   [
    "La vibración es menor que la semana pasada.",
    "A vibração é menor que na semana passada."
   ],
   [
    "Es el mejor restaurante de la ciudad.",
    "É o melhor restaurante da cidade."
   ],
   [
    "El rodamiento nuevo es mejor que el viejo.",
    "O rolamento novo é melhor que o velho."
   ],
   [
    "Tengo tantos libros como mi hermana.",
    "Tenho tantos livros quanto minha irmã."
   ],
   [
    "Hay más de cincuenta máquinas en esta planta.",
    "Há mais de cinquenta máquinas nesta planta."
   ],
   [
    "La película es buenísima, me encanta.",
    "O filme é ótimo (buenísimo = muito bom), adoro."
   ],
   [
    "Este sello es el más caro de todos.",
    "Este selo é o mais caro de todos."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: más… que × el más… de",
   "texto": "Comparando duas coisas, entra que: más grande que el otro. Destacando uma dentro do grupo, entra de: el más grande de la planta. O português ajuda aqui («maior que» × «o maior da planta»), mas o brasileiro às vezes mistura os moldes e diz el más grande que. Guarde o par completo: más… que para dois, el más… de para o grupo.",
   "pares": [
    [
     "Este motor es más grande que ese.",
     "Este motor é maior que esse."
    ],
    [
     "Este motor es el más grande de la planta.",
     "Este motor é o maior da planta."
    ],
    [
     "Ana es más alta que Luis.",
     "Ana é mais alta que Luis."
    ],
    [
     "Ana es la más alta de la clase.",
     "Ana é a mais alta da turma."
    ]
   ]
  },
  "erros": [
   [
    "Este sensor es más mejor que el otro.",
    "Este sensor es mejor que el otro.",
    "Mejor já é comparativo; não se coloca más antes dele."
   ],
   [
    "La bomba es tan vieja que el tanque.",
    "La bomba es tan vieja como el tanque.",
    "Igualdade pede tan… como. Tan… que só com consequência (estaba tan cansado que se durmió), tema da lição dos conectores, mais adiante; e que também aparece no comparativo más/menos… que."
   ],
   [
    "Es el decantador más grande que la planta. (querendo dizer «o maior da planta»)",
    "Es el decantador más grande de la planta.",
    "Superlativo de grupo pede de: el más grande de… Que compararia o decanter com a planta inteira."
   ]
  ],
  "resumo": [
   "más/menos + adjetivo + que; tan + adjetivo + como; tanto/a/os/as + substantivo + como.",
   "Superlativo: el/la/los/las más/menos + adjetivo + de (grupo).",
   "Formas próprias: mejor, peor, mayor, menor — sem más antes.",
   "Antes de número: más de / menos de. Exagero: -ísimo/a/os/as concordando.",
   "Progressão e proporção: cada vez más/menos; cuanto más… más, cuanto menos… menos."
  ],
  "treino": [
   [
    "Complete: «Este motor es más potente ___ el otro, pero es el más ruidoso ___ la planta». E complete: «Este motor es ___ ruidoso que el otro» (menos).",
    "«…más potente que el otro, pero es el más ruidoso de la planta». Comparação entre dois pede que; superlativo do grupo pede de. «menos ruidoso que»: menos também compara com que."
   ],
   [
    "Como se diz «Há tanta vibração quanto ontem» usando tanto? E «Estou tão cansado quanto ontem»?",
    "«Hay tanta vibración como ayer». Com substantivo feminino singular, tanto vira tanta, e a igualdade fecha com como. «Estoy tan cansado como ayer»: tan + adjetivo + como."
   ],
   [
    "Corrija: «Esta pieza es más peor que la otra». E como dizer «É o maior motor e é rapidíssimo»? E «É o melhor técnico»? E complete: «La vibración es cada vez ___ alta» (mais) e «Cuanto ___ sube la velocidad, ___ vibra el decantador» (quanto mais… mais). E como dizer «meu irmão mais velho» e «um problema menor»?",
    "«Esta pieza es peor que la otra». Peor já é a forma comparativa de malo; más peor duplica a comparação. «Es el motor más grande y es rapidísimo»: tamanho físico usa el más grande (mayor é idade/importância) e o exagero usa -ísimo: rapidísimo. «Es el mejor técnico»: mejor já é comparativo. «más» e «Cuanto más sube la velocidad, más vibra el decantador»: cada vez más marca a progressão e cuanto más… más, a proporção (o contrário: cada vez menos, cuanto menos… menos). «mi hermano mayor» e «un problema menor»: mayor/menor para idade e importância, sem más antes."
   ]
  ]
 },
 {
  "id": "e19",
  "n": 20,
  "nivel": "A2",
  "titulo": "Indefinidos e quantificadores",
  "subtitulo": "algo, alguien, algún, todo, cada, otro, mismo, cualquier — falar sem nomear exatamente",
  "objetivo": "Dizer alguma coisa, alguém, nenhum, todo, cada, outro, mesmo e qualquer, incluindo a dupla negação (No veo a nadie), muy/mucho, grau com bastante/poco/demasiado, también/tampoco, nunca/jamás, ni…ni, advérbios de frequência (siempre, a menudo, a veces) e un poco de.",
  "ideia": [
   "Indefinido é a palavra que aponta sem identificar: algo (alguma coisa), alguien (alguém), algún día (algum dia). O espanhol organiza esses pares em positivo e negativo: algo × nada, alguien × nadie (ninguém), algún/alguno × ningún/ninguno (nenhum). Você já viu nada e nadie na lição de perguntas e negação; agora eles entram no sistema completo, junto com todo (tudo/todo), cada (cada), otro (outro), mismo (mesmo) e cualquier (qualquer). Quantificador é a palavra que diz a quantidade ou o grau: muy, mucho, bastante, poco, demasiado.",
   "O ponto gramatical central é a negação. Se a palavra negativa vem depois do verbo, a frase precisa do no antes: No veo a nadie (Não vejo ninguém), No tengo nada. Se ela vem antes do verbo, o no some: Nadie viene (Ninguém vem), Nada funciona. O português brasileiro aceita «não vejo ninguém» e também «ninguém vem»; o espanhol segue a mesma lógica, mas não aceita misturar: No nadie vino está errado. Outro detalhe: alguien/nadie levam a pessoal quando são objeto: Busco a alguien, No conozco a nadie."
  ],
  "quando": {
   "intro": "Escolha conforme você afirma, nega ou generaliza:",
   "sinais": [
    "Coisa indefinida: algo (algo, alguma coisa) × nada (nada) — Tengo algo para ti; No tengo nada.",
    "Pessoa indefinida: alguien (alguém) × nadie (ninguém) — Alguien llama; No llama nadie / Nadie llama.",
    "Algum/nenhum antes de substantivo masculino singular: algún, ningún — algún día, ningún problema. Feminino: alguna, ninguna — alguna vez, ninguna pieza. Sozinhos, forma cheia: ¿Alguno funciona? Ninguno funciona.",
    "Totalidade: todo (tudo), todo el día (o dia todo), todos los días (todos os dias), todo el mundo (todo mundo).",
    "Cada, invariável: cada día, cada máquina, cada uno (cada um). Com numeral ou quantificador, o substantivo vai ao plural: cada dos días, cada tres meses, cada pocas semanas.",
    "Outro e mesmo: otro/otra (outro/outra), el mismo/la misma (o mesmo/a mesma), lo mismo (a mesma coisa).",
    "Qualquer: cualquier + substantivo (cualquier día); cualquiera sozinho ou depois do substantivo (uno cualquiera = um qualquer; Elige uno cualquiera = Escolha um qualquer — imperativo de tú, tema da lição do imperativo, mais adiante). Intensidade e concordância: muy + adjetivo, mucho + substantivo (mas mucho mejor, antes de comparativo); grau (o quanto): bastante, poco, demasiado; yo también / yo tampoco; nunca/jamás; ni…ni."
   ]
  },
  "como": {
   "formula": "POSITIVO: algo / alguien / algún  •  NEGATIVO: no + VERBO + nada / nadie / ningún  •  muy + adjetivo / mucho + substantivo  •  también/tampoco  •  cada + singular, cada dos + plural",
   "linhas": [
    [
     "algo / nada",
     "alguma coisa / nada",
     "¿Necesitas algo? No, no necesito nada.",
     "Você precisa de alguma coisa? Não, não preciso de nada."
    ],
    [
     "alguien / nadie",
     "alguém / ninguém",
     "¿Hay alguien aquí? No hay nadie.",
     "Há alguém aqui? Não há ninguém."
    ],
    [
     "algún / ningún",
     "algum / nenhum (+ masc. sing.)",
     "¿Tienes algún repuesto? No tengo ninguno.",
     "Você tem alguma peça de reposição? Não tenho nenhuma."
    ],
    [
     "todo / todos",
     "tudo, todo / todos",
     "Todo está listo; todos los sensores funcionan.",
     "Tudo está pronto; todos os sensores funcionam."
    ],
    [
     "cada",
     "cada (invariável)",
     "Reviso cada máquina cada semana.",
     "Reviso cada máquina toda semana."
    ],
    [
     "otro / mismo / cualquier",
     "outro / mesmo / qualquer",
     "Otro día revisamos el mismo motor; cualquier técnico lo sabe.",
     "Outro dia revisamos o mesmo motor; qualquer técnico sabe disso."
    ]
   ],
   "notas": [
    "Otro não leva un antes: otro día, otra pieza. O português «um outro dia» não se traduz palavra por palavra; «un otro día» não é forma aceita na norma — diga só otro día.",
    "Todo sozinho significa tudo: Todo sale bien. Com artigo, todo el/la + substantivo significa o/a … inteiro(a): todo el turno. No plural, todos los/las: todos los días.",
    "Muito se divide: muy antes de adjetivo ou advérbio («muy bueno», «muy bien») e mucho/a/os/as com substantivo ou verbo («mucho trabajo», «trabaja mucho»); bien é o advérbio (bem) e bueno, o adjetivo (bom). Exceção: antes de comparativo usa-se mucho, não muy: mucho mejor, mucho peor, mucho más/menos.",
    "Também: yo también (eu também) e yo tampoco (eu também não). Nunca e jamás significam nunca — jamás é mais enfático — e seguem a mesma negação: «No viene nunca» / «Nunca viene». E ni… ni é nem… nem: «No hay ni aceite ni grasa».",
    "Frequência: siempre (sempre), a menudo (frequentemente), a veces (às vezes), nunca (nunca) — «A veces la bomba vibra». Quantidade pequena: un poco de + substantivo («un poco de grasa» = um pouco de graxa). Grau (o quanto): bastante concorda em número com o substantivo (bastante grasa, bastantes tornillos = bastante graxa, bastantes parafusos) e poco/poca/pocos/pocas (pouco) e demasiado/a/os/as (demais) concordam como mucho: queda poca grasa, hay demasiada vibración; com adjetivo, demasiado é invariável: demasiado largo. Com verbo, os três são invariáveis: trabaja bastante, duerme poco."
   ]
  },
  "exemplos": [
   [
    "Tengo algo importante que decirte.",
    "Tenho algo importante para te dizer."
   ],
   [
    "Algo suena raro en el motor desde ayer.",
    "Algo soa estranho no motor desde ontem."
   ],
   [
    "Alguien deja la puerta abierta por la noche.",
    "Alguém deixa a porta aberta à noite."
   ],
   [
    "Nadie revisa el nivel de aceite hoy.",
    "Ninguém revisa o nível de óleo hoje."
   ],
   [
    "Es muy bueno, pero hay mucho trabajo.",
    "É muito bom, mas há muito trabalho."
   ],
   [
    "No hay ningún problema con la presión.",
    "Não há nenhum problema com a pressão."
   ],
   [
    "Yo también trabajo de noche; él tampoco duerme bien.",
    "Eu também trabalho de noite; ele também não dorme bem."
   ],
   [
    "Cada decantador tiene su propio panel.",
    "Cada decanter tem seu próprio painel."
   ],
   [
    "Otro día hablamos con calma, ¿vale?",
    "Outro dia conversamos com calma, tá bom?"
   ],
   [
    "El mismo ruido aparece en cualquier velocidad.",
    "O mesmo ruído aparece em qualquer velocidade."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: no + verbo + nadie × nadie + verbo",
   "texto": "A palavra negativa pode ir depois do verbo, com no antes dele (No vino nadie), ou antes do verbo, sem no (Nadie vino). As duas dizem o mesmo. O que não existe é no + nadie antes do verbo, nem frase negativa sem nenhuma marca: Veo a nadie, querendo dizer «não vejo ninguém», está errado. Pense assim: a negação precisa aparecer uma vez antes do verbo — ou o no, ou a própria palavra negativa.",
   "pares": [
    [
     "No conozco a nadie aquí.",
     "Não conheço ninguém aqui."
    ],
    [
     "Nadie me conoce aquí.",
     "Ninguém me conhece aqui."
    ],
    [
     "No tengo nada que hacer hoy.",
     "Não tenho nada para fazer hoje."
    ],
    [
     "Es muy bueno, pero hay mucho trabajo.",
     "É muito bom, mas há muito trabalho. (muy + adjetivo; mucho + substantivo)"
    ]
   ]
  },
  "erros": [
   [
    "No veo alguien en la planta.",
    "No veo a nadie en la planta.",
    "Em frase negativa, alguien vira nadie, com o a pessoal: No veo a nadie."
   ],
   [
    "Cada máquinas tiene su panel.",
    "Cada máquina tiene su panel.",
    "Cada é invariável e, sem numeral, pede substantivo no singular: cada máquina, cada día. Com numeral, o substantivo vai ao plural: cada dos máquinas, cada tres días. E lembre a nuance de otro: ele não leva un antes (otro día, otra vez); «un otro día» não é forma aceita na norma."
   ],
   [
    "Ninguna problema con el motor.",
    "Ningún problema con el motor.",
    "Problema é masculino (el problema): ningún problema."
   ]
  ],
  "resumo": [
   "Pares: algo/nada, alguien/nadie, algún-ningún (alguna/ninguna no feminino).",
   "Negação: No + verbo + nada/nadie, ou Nada/Nadie + verbo, sem no.",
   "Todo = tudo; todo el día = o dia todo; todos los días = todos os dias; todo el mundo = todo mundo.",
   "Cada é invariável (cada máquina; cada dos días, com numeral e plural); otro sem un (otro día); cualquier/cualquiera. Muy + adjetivo, mucho + substantivo e antes de comparativo (mucho mejor); grau: bastante/poco/demasiado; yo también/yo tampoco; nunca/jamás; ni… ni; frequência: siempre, a menudo, a veces; un poco de + substantivo."
  ],
  "treino": [
   [
    "Passe para a negativa: «Veo a alguien en la entrada» (quero dizer que não vejo ninguém). E traduza: «Não vejo nada; tudo está bem».",
    "«No veo a nadie en la entrada». Alguien vira nadie na negação, mantendo o a pessoal, e entra o no antes do verbo. «No veo nada; todo está bien»: nada depois do verbo exige o no antes dele (No veo nada), e todo sozinho é «tudo»."
   ],
   [
    "Complete: «No hay ___ problema y ___ los sensores están bien» (ningún/todos). E complete: «¿Tienes ___ repuesto?» (algum).",
    "«No hay ningún problema y todos los sensores están bien». Problema é masculino, pede ningún; sensores no plural pede todos los. «algún repuesto»: algún antes de substantivo masculino singular."
   ],
   [
    "Como se diz «Qualquer técnico sabe isso, cada máquina tem o mesmo painel»? E «Eu também não»? E «Nunca trabalho aos domingos; nem sábado nem domingo»? E «Jamais trabalho aos domingos»? E «Às vezes a bomba vibra; falta um pouco de graxa»? E complete: «___ día hablamos» (outro, sem un) e traduza «Sempre reviso o nível; com frequência a bomba vibra» usando siempre e a menudo. E traduza: «Tenho algo para você; alguém chama; eu também trabalho de noite».",
    "«Cualquier técnico lo sabe, cada máquina tiene el mismo panel». Cualquier antes do substantivo, cada invariável e el mismo concordando com panel. «Eu também não» é Yo tampoco (yo también = eu também). «Nunca trabajo los domingos; ni sábado ni domingo»: nunca nega o hábito e ni…ni liga as duas negações. «Jamás trabajo los domingos»: jamás é nunca enfático. «A veces la bomba vibra; falta un poco de grasa». «Otro día hablamos»: otro vai sem un (nunca «un otro día» nesse sentido). «Siempre reviso el nivel; a menudo la bomba vibra»: siempre é «sempre» e a menudo, «com frequência». «Tengo algo para ti; alguien llama; yo también trabajo de noche»: algo (alguma coisa), alguien (alguém) e yo también (eu também), os pares positivos de nada, nadie e tampoco."
   ]
  ]
 },
 {
  "id": "e20",
  "n": 21,
  "nivel": "A2",
  "titulo": "Pretérito indefinido",
  "subtitulo": "hablé, comí, fui, tuve, hice — o passado de fato concluído",
  "objetivo": "Contar fatos terminados no passado com data ou momento definido: ontem troquei o rolamento, a máquina parou, fomos à planta.",
  "ideia": [
   "O pretérito indefinido (o passado de fato concluído, equivalente ao nosso «falei, comi, fui») apresenta a ação como um bloco fechado: aconteceu, terminou e ficou para trás. É o tempo de ayer (ontem), anoche (ontem à noite), la semana pasada (semana passada), el año pasado e de datas: En 2020 cambié de trabajo. Quando você conta uma sequência de fatos — Llegué, revisé la máquina y cambié el rodamiento — cada verbo no indefinido empurra a história um passo adiante.",
   "A formação regular tem dois moldes: verbos em -ar de um lado, verbos em -er/-ir do outro, que compartilham as terminações. Os irregulares mais importantes trocam o radical e usam terminações próprias sem acento: tuve, estuve, pude, hice, dije, traje. Ser e ir dividem a mesma forma (fui, fue, fueron), e o contexto diz qual é qual: Fui técnico (fui técnico) contra Fui a la planta (fui à planta). Vale memorizar os irregulares em grupo, porque são justamente os verbos mais usados."
  ],
  "quando": {
   "intro": "Use o indefinido quando o fato está fechado e localizado:",
   "sinais": [
    "Marcadores de tempo fechado: ayer, anoche, la semana pasada, el mes pasado, en 2019, hace dos días (há dois dias).",
    "Fato único e concluído: Ayer cambié el sello; La máquina paró a las tres.",
    "Sequência de ações que fazem a história andar: Llegué, abrí el panel y vi la fuga.",
    "Duração fechada, com começo e fim: Trabajé allí dos años (trabalhei lá dois anos, e acabou).",
    "Fato pontual que interrompe uma situação: De repente, sonó el teléfono (de repente, o telefone tocou).",
    "Existência em fato fechado: hubo — Ayer hubo una parada (ontem houve uma parada). O cenário é había, tema da próxima lição, a do imperfecto."
   ]
  },
  "como": {
   "formula": "-AR: hablé, hablaste, habló, hablamos, hablasteis, hablaron  •  -ER/-IR: comí, comiste, comió, comimos, comisteis, comieron",
   "linhas": [
    [
     "regular -ar",
     "hablar → hablé…",
     "Ayer hablé con el jefe y revisamos el plan.",
     "Ontem falei com o chefe e revisamos o plano."
    ],
    [
     "regular -er/-ir",
     "comer/vivir → comí, viví…",
     "Anoche comí en casa y dormí temprano.",
     "Ontem à noite comi em casa e dormi cedo."
    ],
    [
     "ser / ir",
     "fui, fuiste, fue, fuimos, fuisteis, fueron",
     "Fui a la planta y fue un día largo.",
     "Fui à planta e foi um dia longo."
    ],
    [
     "radical irregular + e/iste/o…",
     "tener→tuve, estar→estuve, poder→pude",
     "Tuve un problema y no pude terminar.",
     "Tive um problema e não pude (não consegui) terminar."
    ],
    [
     "hacer / decir / traer",
     "hice-hizo, dije, traje (ellos: dijeron, trajeron)",
     "Hice el informe y se lo dije al jefe.",
     "Fiz o relatório e disse isso ao chefe."
    ],
    [
     "querer / saber / venir / poner",
     "quise, supe, vine, puse",
     "Quise salir, pero supe la noticia y me quedé.",
     "Quis sair, mas soube da notícia e fiquei."
    ]
   ],
   "notas": [
    "As terminações dos irregulares de radical não levam acento: tuve, tuviste, tuvo, tuvimos, tuvisteis, tuvieron. O mesmo molde vale para estar (estuve), poder (pude), poner (puse), saber (supe), querer (quise), venir (vine), andar (anduve) e caber (cupe).",
    "Verbos em -cir/-ducir e decir/traer fazem ellos com -eron, sem i: dijeron, trajeron, condujeron. Hacer tem él especial: hizo (com z). Dar e ver são curtos e sem acento: di, diste, dio; vi, viste, vio.",
    "Mudança só de ortografia na forma yo, para manter o som: buscar → busqué, llegar → llegué, empezar → empecé. O resto da conjugação é regular.",
    "Só os verbos em -ir com mudança vocálica mudam também na terceira pessoa do indefinido: dormir → durmió, durmieron; pedir → pidió, pidieron; preferir → prefirió. As outras pessoas são regulares: dormí, pedí. Verbos em -ar/-er com ditongação no presente (a vogal vira ditongo, duas vogais na mesma sílaba: e→ie, o→ue) não mudam no indefinido: pensó, cerró, volvió.",
    "Verbos de radical terminado em vogal (leer, oír, caer, construir) trocam o i por y na terceira pessoa: leer → leyó, leyeron; oír → oyó, oyeron; caer → cayó, cayeron; construir → construyó, construyeron. Nas outras pessoas o i fica: leí, leíste, leímos."
   ]
  },
  "exemplos": [
   [
    "Ayer compré pan y volví a casa temprano.",
    "Ontem comprei pão e voltei para casa cedo."
   ],
   [
    "La semana pasada cambiamos el rodamiento del decantador.",
    "Na semana passada trocamos o rolamento do decanter."
   ],
   [
    "Anoche vi una película con mi familia.",
    "Ontem à noite vi um filme com minha família."
   ],
   [
    "El motor paró de repente a las tres de la mañana.",
    "O motor parou de repente às três da manhã."
   ],
   [
    "Fui al mercado y después fui a la casa de Ana.",
    "Fui ao mercado e depois fui à casa da Ana."
   ],
   [
    "Tuvimos una fuga de aceite en la bomba principal.",
    "Tivemos um vazamento de óleo na bomba principal."
   ],
   [
    "Hice la tarea y luego salí a caminar.",
    "Fiz a lição de casa e depois saí para caminhar."
   ],
   [
    "El técnico dijo que el eje estaba dañado.",
    "O técnico disse que o eixo estava danificado."
   ],
   [
    "En 2022 viví seis meses en otra ciudad.",
    "Em 2022 morei seis meses em outra cidade."
   ],
   [
    "Trajeron las herramientas y empezaron la reparación.",
    "Trouxeram as ferramentas e começaram o reparo."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: fui (ser) × fui (ir)",
   "texto": "Ser e ir compartilham todas as formas do indefinido: fui, fuiste, fue, fuimos, fuisteis, fueron. Quem decide é o complemento: se depois vem profissão, característica ou avaliação, é ser (Fue un buen día); se vem destino com a, é ir (Fui a la planta). Na prática, quase nunca há dúvida real, porque o resto da frase entrega o sentido.",
   "pares": [
    [
     "Fui técnico de mantenimiento diez años.",
     "Fui técnico de manutenção por dez anos."
    ],
    [
     "Fui a la planta a las seis.",
     "Fui à planta às seis."
    ],
    [
     "La parada fue larga y difícil.",
     "A parada foi longa e difícil."
    ],
    [
     "La cuadrilla fue al área de decantadores.",
     "A equipe (cuadrilla = equipe de trabalho) foi à área de decanters."
    ]
   ]
  },
  "erros": [
   [
    "Él hació el informe ayer.",
    "Él hizo el informe ayer.",
    "Hacer é irregular: hice, hiciste, hizo. Não existe hació."
   ],
   [
    "Yo buscé las llaves por todas partes.",
    "Yo busqué las llaves por todas partes.",
    "Buscar troca c por qu antes de e para manter o som: busqué."
   ],
   [
    "Ellos dijieron la verdad.",
    "Ellos dijeron la verdad.",
    "Decir faz dijeron, sem i: o mesmo vale para trajeron e condujeron."
   ]
  ],
  "resumo": [
   "Indefinido = fato fechado e localizado: ayer, anoche, la semana pasada, en 2020. Existência fechada: hubo (ayer hubo una parada).",
   "Regulares: -ar (hablé, habló, hablaron) e -er/-ir (comí, comió, comieron).",
   "Irregulares de radical sem acento: tuve, estuve, pude, puse, supe, quise, vine; hice/hizo, dije, traje.",
   "Ser e ir: fui, fue, fueron — o complemento decide o sentido.",
   "Ortografia na forma yo: busqué, llegué, empecé. Só -ir com mudança muda na 3ª pessoa (durmió, pidió); radical terminado em vogal faz leyó, oyó, cayó, construyó."
  ],
  "treino": [
   [
    "Conjugue no indefinido: «Ayer yo ___ (hablar) con el jefe, él ___ (hacer) el informe y ella ___ (leer) el espectro».",
    "«Ayer yo hablé con el jefe, él hizo el informe y ella leyó el espectro». Hablar é regular em -ar (hablé); hacer é irregular (hizo); leer troca i por y na 3ª pessoa (leyó)."
   ],
   [
    "Como se diz «Tivemos um problema e não conseguimos terminar ontem»? E conjugue no indefinido: «eu tive, eu fiz, eu disse».",
    "«Tuvimos un problema y no pudimos terminar ayer». Tener → tuvimos; poder → pudimos, os dois com radical irregular e sem acento. «Tuve, hice, dije»: radicais irregulares, sem acento."
   ],
   [
    "Qual é a diferença entre «Fui técnico» e «Fui a la planta»?",
    "«Fui técnico»: fui é do verbo ser (profissão). «Fui a la planta»: fui é do verbo ir (destino com a). A forma é a mesma; o complemento decide."
   ]
  ]
 },
 {
  "id": "e21",
  "n": 22,
  "nivel": "A2",
  "titulo": "Pretérito imperfecto",
  "subtitulo": "hablaba, comía, era, iba, veía — hábitos e cenário no passado",
  "objetivo": "Descrever como as coisas eram e o cenário em que um fato ocorreu, e dizer que algo houve (hubo) ou havia (había).",
  "ideia": [
   "O pretérito imperfecto (o passado de cenário e hábito, nosso «falava, comia, era») não apresenta a ação como bloco fechado, e sim como pano de fundo: como era a casa, o que você fazia todos os dias, como estava o tempo. Se o indefinido é a foto do fato, o imperfecto é o cenário ao redor da foto. Por isso ele aparece com cuando era niño (quando eu era criança), antes (antes), siempre (sempre), normalmente e cada día no passado.",
   "A boa notícia: só há três verbos irregulares no imperfecto — ser (era), ir (iba) e ver (veía). Haber é regular aqui: había (havia), no molde dos verbos em -er. Todo o resto segue dois moldes regulares, e as formas yo e él/ella são iguais: yo hablaba, él hablaba. O contexto ou o pronome resolve quem é quem. Com verbos de estado como saber, querer e poder, o imperfecto descreve a situação naquele momento: Sabía la respuesta (eu sabia a resposta), Quería salir (eu queria sair)."
  ],
  "quando": {
   "intro": "Use o imperfecto para pintar o passado, não para fechá-lo:",
   "sinais": [
    "Hábito no passado: Cuando era niño, jugaba en la calle; Antes trabajaba de noche.",
    "Descrição de pessoas, lugares e coisas: La casa era grande; El motor hacía un ruido raro.",
    "Idade e hora no passado: Tenía diez años; Eran las ocho cuando salí.",
    "Cenário interrompido por um fato: Dormía cuando sonó el teléfono; Llovía mucho esa noche.",
    "Estado mental ou desejo naquele momento: Sabía el problema; Quería descansar; Podía hacerlo solo.",
    "Marcadores típicos: antes, siempre, normalmente, cada día/semana, a menudo (frequentemente), mientras (enquanto).",
    "Existência no passado: cenário com había (había mucha vibración); fato fechado com hubo (ayer hubo una parada)."
   ]
  },
  "como": {
   "formula": "-AR: hablaba, hablabas, hablaba, hablábamos, hablabais, hablaban  •  -ER/-IR: comía, comías, comía, comíamos, comíais, comían",
   "linhas": [
    [
     "regular -ar",
     "hablar → hablaba…",
     "Antes hablaba con él cada día.",
     "Antes eu falava com ele todos os dias."
    ],
    [
     "regular -er/-ir",
     "comer/vivir → comía, vivía…",
     "De niño vivía en el campo y comía en casa de mi abuela.",
     "Quando criança, eu morava no campo e comia na casa da minha avó."
    ],
    [
     "ser → era",
     "era, eras, era, éramos, erais, eran",
     "La planta era más pequeña antes.",
     "A planta era menor antes."
    ],
    [
     "ir → iba",
     "iba, ibas, iba, íbamos, ibais, iban",
     "Iba al trabajo en autobús cada mañana.",
     "Eu ia ao trabalho de ônibus todas as manhãs."
    ],
    [
     "ver → veía",
     "veía, veías, veía, veíamos, veíais, veían",
     "Desde la ventana veía el mar.",
     "Da janela eu via o mar."
    ],
    [
     "haber → había",
     "havia (existência no passado)",
     "Había mucha vibración en el decantador.",
     "Havia muita vibração no decanter."
    ]
   ],
   "notas": [
    "Só três irregulares: ser (era), ir (iba) e ver (veía). Se você sabe os dois moldes regulares e esses três, sabe o imperfecto inteiro.",
    "Yo e él/ella/usted têm a mesma forma: yo comía = él comía. Quando há risco de confusão, o falante coloca o pronome: Yo comía en casa; él comía fuera.",
    "O acento é parte da forma: comía, vivía, veía, íbamos, éramos. Sem acento, a palavra escrita está errada.",
    "Estar no imperfecto descreve estado ou lugar naquele momento: Estaba cansado; La válvula estaba cerrada. É regular: estaba, estabas, estaba…",
    "Existência em fato fechado: hubo (ontem houve); cenário: había. Ayer hubo una parada; cuando llegué, había mucha vibración (ontem houve uma parada; quando cheguei, havia muita vibração)."
   ]
  },
  "exemplos": [
   [
    "Cuando era niño, jugaba fútbol todos los días.",
    "Quando eu era criança, jogava futebol todos os dias."
   ],
   [
    "Antes, el decantador vibraba mucho más que ahora.",
    "Antes, o decanter vibrava muito mais que agora."
   ],
   [
    "Mi abuela cocinaba muy bien los domingos.",
    "Minha avó cozinhava muito bem aos domingos."
   ],
   [
    "La máquina hacía un ruido extraño por las noches.",
    "A máquina fazia um ruído estranho durante as noites."
   ],
   [
    "Tenía quince años cuando empecé a trabajar.",
    "Eu tinha quinze anos quando comecei a trabalhar."
   ],
   [
    "Eran las seis y todavía no había luz en el taller.",
    "Eram seis horas e ainda não havia luz na oficina mecânica."
   ],
   [
    "Iba a la escuela en bicicleta cada mañana.",
    "Eu ia à escola de bicicleta todas as manhãs."
   ],
   [
    "El aceite estaba sucio y olía mal.",
    "O óleo estava sujo e cheirava mal."
   ],
   [
    "Sabía la respuesta, pero no quería hablar.",
    "Eu sabia a resposta, mas não queria falar."
   ],
   [
    "Ayer hubo una parada; cuando llegué, había mucha vibración.",
    "Ontem houve uma parada; quando cheguei, havia muita vibração."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: era (ser) × estaba (estar) no passado",
   "texto": "O contraste ser × estar continua valendo no passado. Era descreve identidade e característica: La máquina era vieja (a máquina era velha, característica dela). Estaba descreve estado e lugar naquele momento: La máquina estaba parada (estava parada naquele momento), Estaba en el taller. Pergunte: é como a coisa é (era) ou como/onde ela estava então (estaba)?",
   "pares": [
    [
     "El motor era nuevo en esa época.",
     "O motor era novo naquela época."
    ],
    [
     "El motor estaba caliente esa mañana.",
     "O motor estava quente naquela manhã."
    ],
    [
     "Mi jefe era muy exigente.",
     "Meu chefe era muito exigente."
    ],
    [
     "Mi jefe estaba en la planta ese día.",
     "Meu chefe estava na planta naquele dia."
    ]
   ]
  },
  "erros": [
   [
    "Yo comaba en casa de mi abuela.",
    "Yo comía en casa de mi abuela.",
    "Verbos em -er fazem imperfecto em -ía: comía, vivía, tenía. A terminação -aba é só dos verbos em -ar."
   ],
   [
    "Nosotros eramos muy jóvenes.",
    "Nosotros éramos muy jóvenes.",
    "Éramos leva acento, como íbamos e veíamos."
   ],
   [
    "La máquina era rota esa semana.",
    "La máquina estaba rota esa semana.",
    "Rota é estado/resultado naquele momento: estar rota, no passado estaba rota."
   ]
  ],
  "resumo": [
   "Imperfecto = hábito, descrição, idade/hora e cenário no passado.",
   "Regulares: -aba (verbos em -ar) e -ía (verbos em -er/-ir).",
   "Só três irregulares: era (ser), iba (ir), veía (ver); había (haber) é regular.",
   "Yo e él têm a mesma forma; o pronome aparece quando é preciso desfazer a dúvida.",
   "Existência: hubo para o fato fechado (ayer hubo una parada), había para o cenário."
  ],
  "treino": [
   [
    "Conjugue no imperfecto: «Cuando yo ___ (ser) niño, ___ (ir) a la escuela en bicicleta». E conjugue ver no imperfecto (yo).",
    "«Cuando yo era niño, iba a la escuela en bicicleta». Ser e ir são dois dos três irregulares do imperfecto: era e iba. «Yo veía»: ver é um dos três irregulares do imperfecto."
   ],
   [
    "Como se diz «Antes eu trabalhava de noite e dormia de dia»? E «Ontem houve uma parada; quando cheguei, havia muita vibração»?",
    "«Antes trabajaba de noche y dormía de día». Hábito no passado pede imperfecto: trabajaba (-ar) e dormía (-ir). «Ayer hubo una parada; cuando llegué, había mucha vibración»: hubo fecha o fato e había pinta o cenário."
   ],
   [
    "Corrija: «Eran las ocho y la válvula era cerrada».",
    "«Eran las ocho y la válvula estaba cerrada». A hora no passado está certa (eran); válvula fechada é estado/resultado, pede estaba."
   ]
  ]
 },
 {
  "id": "e22",
  "n": 23,
  "nivel": "A2",
  "titulo": "Indefinido × imperfecto",
  "subtitulo": "O contraste central do passado: fato que avança × cenário que envolve",
  "objetivo": "Combinar os dois passados numa mesma história: o imperfecto monta o cenário e o indefinido conta o que aconteceu.",
  "ideia": [
   "Esta é a lição que amarra o passado em espanhol. Numa história, o imperfecto monta o cenário — como era o lugar, o que acontecia habitualmente, o que estava em andamento — e o indefinido conta os fatos que fazem a história andar. Em «Dormía cuando sonó el teléfono», dormir é o cenário aberto e o toque é o fato fechado que o interrompe. Em «Llegué, abrí el panel y vi la fuga», tudo é indefinido porque são fatos em sequência, um depois do outro.",
   "A escolha não depende só do verbo, e sim do que você quer dizer. O mesmo verbo pode ir para os dois lados: Ayer trabajé ocho horas (fato fechado, com duração contada) contra Antes trabajaba de noche (hábito, cenário). Marcadores ajudam — de repente, una vez, ayer empurram para o indefinido; siempre, normalmente, mientras empurram para o imperfecto — mas quem manda é a intenção: fechar o fato ou abrir o cenário. Alguns verbos até mudam de sentido conforme o tempo, como saber: sabía (eu sabia) contra supe (eu soube, descobri)."
  ],
  "quando": {
   "intro": "Pergunte a si mesmo o que a frase faz na história:",
   "sinais": [
    "Fato fechado, com começo e fim, que avança a história: indefinido — Llegué a las seis y revisé la bomba.",
    "Cenário, descrição e hábito ao redor dos fatos: imperfecto — Hacía frío y la planta estaba oscura.",
    "Ação em andamento interrompida por um fato: imperfecto + cuando + indefinido — Revisaba el motor cuando paró la línea.",
    "Sequência de fatos: indefinido atrás de indefinido — Entré, encendí la luz y vi el aceite en el suelo.",
    "Hábito com marcador de rotina no passado: imperfecto — Cada semana medíamos la vibración.",
    "Mudança ou virada pontual: indefinido — De repente, el ruido cambió; Finalmente, encontramos la fuga."
   ]
  },
  "como": {
   "formula": "CENÁRIO/HÁBITO (imperfecto) + FATO QUE ACONTECE (indefinido)",
   "linhas": [
    [
     "cenário + fato",
     "imperfecto cuando indefinido",
     "Dormía cuando sonó la alarma.",
     "Eu dormia quando o alarme tocou."
    ],
    [
     "hábito × fato único",
     "imperfecto × indefinido",
     "Antes revisaba el aceite cada día; ayer no lo revisé.",
     "Antes eu revisava o óleo todos os dias; ontem não revisei."
    ],
    [
     "descrição × ação",
     "imperfecto × indefinido",
     "La planta estaba oscura; encendí las luces.",
     "A planta estava escura; acendi as luzes."
    ],
    [
     "sequência",
     "indefinido + indefinido",
     "Llegué, abrí el panel y encontré la fuga.",
     "Cheguei, abri o painel e encontrei o vazamento."
    ],
    [
     "saber",
     "sabía = sabia × supe = soube/descobri",
     "Sabía el problema, pero supe la causa ayer.",
     "Eu sabia do problema, mas descobri a causa ontem."
    ],
    [
     "conocer",
     "conocía = conhecia × conocí = conheci",
     "Conocía la planta; conocí al jefe en enero.",
     "Eu conhecia a planta; conheci o chefe em janeiro."
    ]
   ],
   "notas": [
    "Outros verbos mudam de nuance: quería (queria, desejo em aberto) contra quise (quis e tentei, em muitos contextos); podía (podia, era capaz) contra pude (pude e consegui, naquela ocasião); tenía (tinha, posse/estado) contra tuve (tive, recebi ou passei por algo: Tuve una avería).",
    "Enquanto duas ações de cenário correm juntas, as duas vão ao imperfecto: Mientras revisaba la bomba, el motor hacía un ruido raro. Se uma delas vira fato pontual, ela muda para o indefinido.",
    "Marcador não é lei: ayer pode aparecer com imperfecto se a frase é cenário («Ayer a esta hora dormía»), e siempre pode aparecer com indefinido num resumo fechado. A intenção manda; o marcador só sugere.",
    "Para contar uma parada ou um turno, o molde típico é: cenário no imperfecto (era de noche, llovía, la máquina vibraba) + fatos no indefinido (paramos, cambiamos, arrancamos)."
   ]
  },
  "exemplos": [
   [
    "Caminaba por la planta cuando sonó la alarma.",
    "Eu caminhava pela planta quando o alarme tocou."
   ],
   [
    "Revisábamos el decantador cuando paró el motor.",
    "Revisávamos o decanter quando o motor parou."
   ],
   [
    "De niño, siempre desayunaba con mi abuela.",
    "Quando criança, eu sempre tomava café da manhã com minha avó."
   ],
   [
    "Ayer desayuné rápido y salí corriendo.",
    "Ontem tomei café rápido e saí correndo."
   ],
   [
    "Hacía sol y los niños jugaban en el parque.",
    "Fazia sol e as crianças brincavam no parque."
   ],
   [
    "El aceite estaba sucio, así que lo cambiamos.",
    "O óleo estava sujo, então trocamos."
   ],
   [
    "Sabía que había una fuga, pero no supe dónde estaba hasta hoy.",
    "Eu sabia que havia um vazamento, mas não descobri onde estava até hoje. (no supe = não descobri naquele momento)"
   ],
   [
    "Conocí a mi esposa en 2015; ya conocía a su hermano.",
    "Conheci minha esposa em 2015; já conhecia o irmão dela."
   ],
   [
    "Mientras comíamos, sonó el teléfono dos veces.",
    "Enquanto comíamos, o telefone tocou duas vezes."
   ],
   [
    "La vibración subía poco a poco y, de repente, la máquina paró.",
    "A vibração subia pouco a pouco e, de repente, a máquina parou."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: trabajé ocho horas × trabajaba de noche",
   "texto": "Duração contada e fechada pede indefinido: Ayer trabajé ocho horas (trabalhei oito horas e acabou). Rotina ou cenário pede imperfecto: Antes trabajaba de noche (era meu horário habitual). O português faz distinção parecida («trabalhei» × «trabalhava»), então confie no seu ouvido: se em português você diria «trabalhava», em espanhol em geral é imperfecto; se diria «trabalhei», é indefinido.",
   "pares": [
    [
     "Ayer trabajé hasta las diez.",
     "Ontem trabalhei até as dez."
    ],
    [
     "Antes trabajaba hasta las diez cada día.",
     "Antes eu trabalhava até as dez todos os dias."
    ],
    [
     "El lunes la máquina paró dos veces.",
     "Na segunda a máquina parou duas vezes."
    ],
    [
     "En esa época la máquina paraba cada semana.",
     "Naquela época a máquina parava toda semana."
    ]
   ]
  },
  "erros": [
   [
    "Mientras revisaba la bomba, de repente se paraba el motor una sola vez.",
    "Mientras revisaba la bomba, de repente se paró el motor.",
    "O fato pontual que interrompe o cenário vai ao indefinido: se paró. Se paraba soaria como hábito repetido."
   ],
   [
    "Siempre iba a la escuela en bicicleta ayer, una sola vez, y nunca más.",
    "Ayer fui a la escuela en bicicleta una sola vez, y nunca más.",
    "Fato único e fechado (ayer, una sola vez) pede indefinido: fui. O hábito repetido pede imperfecto: «Siempre iba a la escuela en bicicleta cuando era niño» é a forma preferida para a rotina; com indefinido («Siempre fui a la escuela en bicicleta cuando era niño»), a frase só cabe como resumo fechado de um período encerrado. E atenção à nuance: «cuando llegué, todos ya dormían» (já estavam dormindo, cenário) e «ya dormieron» (já dormiram, fato) existem os dois — muda o foco, não é erro."
   ],
   [
    "Era las ocho cuando salí de casa.",
    "Eran las ocho cuando salí de casa.",
    "Hora no passado concorda no plural: eran las ocho. Só a una é singular: era la una."
   ]
  ],
  "resumo": [
   "Imperfecto monta o cenário e o hábito; indefinido conta o fato fechado que avança a história.",
   "Molde clássico: imperfecto + cuando + indefinido (Dormía cuando sonó el teléfono).",
   "Saber/conocer mudam de nuance: sabía/conocía (estado) × supe/conocí (descoberta/encontro).",
   "Marcadores sugerem, mas quem decide é a intenção: fechar o fato ou abrir o cenário."
  ],
  "treino": [
   [
    "Complete com dormía ou durmió, no sentido de «já estava dormindo»: «Anoche, cuando llegué, mi hijo ya ___».",
    "«…mi hijo ya dormía». Ele já estava dormindo quando cheguei: cenário em andamento, imperfecto. («Ya durmió» também existe, como fato fechado, «já dormiu»; aqui o foco pedido é o cenário.)"
   ],
   [
    "Conte em espanhol: «Eu revisava o motor quando a linha parou».",
    "«Revisaba el motor cuando paró la línea». Revisar é o cenário (imperfecto); a parada é o fato que interrompe (indefinido)."
   ],
   [
    "Qual é a diferença entre «Sabía la causa» e «Supe la causa ayer»?",
    "«sabía» = eu já sabia (estado, imperfecto). «supe» = eu soube/descobri naquele momento (fato fechado, indefinido)."
   ]
  ]
 },
 {
  "id": "e23",
  "n": 24,
  "nivel": "A2",
  "titulo": "Pretérito perfecto",
  "subtitulo": "he hecho, he visto, ya he terminado — o passado ligado ao presente",
  "objetivo": "Falar do que já aconteceu num período ainda aberto (hoje, esta semana) e de experiências de vida: ¿Has estado en España?",
  "ideia": [
   "O pretérito perfecto (he hablado, he comido) liga o passado ao presente: a ação aconteceu, mas o período ainda não fechou ou o resultado ainda importa agora. É o tempo de hoy (hoje), esta semana, este año, ya (já), todavía no (ainda não), alguna vez (alguma vez) e nunca para experiências: ¿Has viajado en avión alguna vez? Nunca he estado en España. Se o período já fechou com data — ayer, la semana pasada, en 2020 — o tempo certo é o indefinido.",
   "A formação é simples: presente do verbo haber (he, has, ha, hemos, habéis, han) + particípio, que é a forma em -ado/-ido (hablado, comido, vivido). O particípio não muda com gênero nem número depois de haber: Ella ha llegado, Ellos han llegado. Só é preciso memorizar os particípios irregulares mais comuns: hecho (feito), dicho (dito), visto (visto), puesto (posto), vuelto (voltado), abierto (aberto), escrito (escrito), roto (quebrado), muerto (morto) e resuelto (resolvido)."
  ],
  "quando": {
   "intro": "Use o perfecto quando o passado ainda toca o presente:",
   "sinais": [
    "Período ainda aberto: hoy, esta mañana, esta semana, este mes, este año — Hoy he trabajado mucho.",
    "Já / ainda não: Ya he terminado; Todavía no he revisado la bomba (ainda não revisei).",
    "Experiência de vida, sem data: ¿Has estado en España? Nunca he visto un decantador tan grande.",
    "Resultado que importa agora: He perdido las llaves (perdi as chaves e continuo sem elas).",
    "Repetição dentro de período aberto: Esta semana hemos parado dos veces.",
    "Últimamente (ultimamente): Últimamente ha llovido mucho.",
    "Não mais: ya no + presente — Ya no vibra (não vibra mais); Ya no trabajo de noche (não trabalho mais de noite)."
   ]
  },
  "como": {
   "formula": "HABER no presente (he, has, ha, hemos, habéis, han) + PARTICÍPIO (-ado / -ido / irregular)",
   "linhas": [
    [
     "he / has / ha",
     "yo / tú / él-ella-usted",
     "Ya he revisado la bomba; ¿has revisado el motor?",
     "Já revisei a bomba; você já revisou o motor?"
    ],
    [
     "hemos / habéis / han",
     "nosotros / vosotros / ellos-ustedes",
     "Esta semana hemos parado dos veces.",
     "Esta semana paramos duas vezes."
    ],
    [
     "-ado",
     "verbos em -ar: hablado, revisado",
     "He hablado con el jefe esta mañana.",
     "Falei com o chefe esta manhã."
    ],
    [
     "-ido",
     "verbos em -er/-ir: comido, vivido",
     "¿Has comido ya? Todavía no he comido.",
     "Você já comeu? Ainda não comi."
    ],
    [
     "irregulares",
     "hecho, dicho, visto, puesto, vuelto",
     "He hecho el informe y lo he puesto en la mesa.",
     "Fiz o relatório e coloquei na mesa."
    ],
    [
     "irregulares",
     "abierto, escrito, roto, muerto, resuelto",
     "Hemos resuelto el problema de la vibración.",
     "Resolvemos o problema da vibração."
    ]
   ],
   "notas": [
    "Na Espanha, o perfecto é muito usado para hoje e esta semana. Em grande parte da América Latina, o indefinido cobre também esses casos: Hoy llegué tarde, Esta semana paramos dos veces soam naturais por lá. As duas formas são compreendidas em todo o mundo hispânico; saiba produzir o perfecto e reconhecer o uso americano.",
    "O particípio depois de haber não concorda: ha llegado, han llegado, ha roto. A concordância aparece com estar + particípio, que você verá na lição do gerúndio (a forma em -ando/-iendo): La puerta está abierta.",
    "Os pronomes vêm antes de haber: Lo he visto, Se lo he dicho, No lo he hecho todavía. Nunca grudados no particípio.",
    "Outros particípios irregulares úteis: descubierto (descoberto), frito (frito; também freído), impreso (impresso; também imprimido). As duas formas de frito/impreso são aceitas."
   ]
  },
  "exemplos": [
   [
    "Hoy he desayunado muy temprano.",
    "Hoje tomei café da manhã bem cedo."
   ],
   [
    "Ya hemos cambiado el sello del decantador.",
    "Já trocamos o selo do decanter."
   ],
   [
    "¿Has estado alguna vez en España?",
    "Você já esteve alguma vez na Espanha?"
   ],
   [
    "Nunca he visto una vibración tan alta.",
    "Nunca vi uma vibração tão alta."
   ],
   [
    "Todavía no he terminado de leer el libro.",
    "Ainda não terminei de ler o livro."
   ],
   [
    "Esta semana hemos tenido dos paradas cortas.",
    "Esta semana tivemos duas paradas curtas."
   ],
   [
    "He perdido mi teléfono, no lo encuentro.",
    "Perdi meu telefone, não o encontro."
   ],
   [
    "¿Quién ha abierto la válvula de salida?",
    "Quem abriu a válvula de saída?"
   ],
   [
    "Últimamente ha llovido casi todos los días.",
    "Ultimamente tem chovido quase todos os dias."
   ],
   [
    "El técnico ha vuelto con las herramientas.",
    "O técnico voltou com as ferramentas."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: he hecho hoy × hice ayer",
   "texto": "Período aberto ou resultado presente: perfecto (Hoy he hecho el informe). Período fechado com data: indefinido (Ayer hice el informe). O erro típico é misturar os dois e dizer He hecho el informe ayer. Se a frase traz ayer, la semana pasada ou um ano, troque para o indefinido. E lembre a nota regional: na América Latina, Hoy hice el informe também é ouvido e aceito no uso local.",
   "pares": [
    [
     "Hoy he revisado la bomba dos veces.",
     "Hoje revisei a bomba duas vezes."
    ],
    [
     "Ayer revisé la bomba dos veces.",
     "Ontem revisei a bomba duas vezes."
    ],
    [
     "Esta semana hemos parado una vez.",
     "Esta semana paramos uma vez."
    ],
    [
     "La semana pasada paramos una vez.",
     "Na semana passada paramos uma vez."
    ]
   ]
  },
  "erros": [
   [
    "He hacido el informe esta mañana.",
    "He hecho el informe esta mañana.",
    "O particípio de hacer é irregular: hecho. Não existe hacido."
   ],
   [
    "He ido a la planta ayer.",
    "Fui a la planta ayer.",
    "Ayer fecha o período: com data passada usa-se o indefinido, fui."
   ],
   [
    "Yo he visto lo en el taller.",
    "Yo lo he visto en el taller.",
    "O pronome vem antes de haber: lo he visto. Nunca depois do particípio."
   ]
  ],
  "resumo": [
   "Perfecto = haber (he, has, ha, hemos, habéis, han) + particípio (-ado/-ido).",
   "Uso: hoje/esta semana, ya, todavía no (ainda não), ya no (não mais), experiências (alguna vez, nunca) e resultado presente.",
   "Particípios irregulares: hecho, dicho, visto, puesto, vuelto, abierto, escrito, roto, muerto, resuelto.",
   "Com ayer ou data fechada, indefinido. Na América Latina o indefinido também cobre «hoje»."
  ],
  "treino": [
   [
    "Complete no perfecto: «Esta semana nosotros ___ (parar) dos veces y yo ya ___ (hacer) el informe».",
    "«Esta semana nosotros hemos parado dos veces y yo ya he hecho el informe». Hemos + parado; he + hecho, com particípio irregular de hacer."
   ],
   [
    "Como se pergunta «Você já esteve na Espanha alguma vez?» e se responde «Nunca estive»?",
    "«¿Has estado alguna vez en España? — Nunca he estado». Experiência de vida sem data pede perfecto: has estado, he estado."
   ],
   [
    "Corrija: «Todavía no he revisado la bomba ayer». (há duas correções, conforme o sentido; justifique a sua) E como dizer «A bomba não vibra mais»?",
    "«Todavía no he revisado la bomba» (ainda não revisei, até agora) ou «Ayer no revisé la bomba» (ontem não revisei): as duas correções dependem do sentido. Todavía no combina com perfecto; ayer, com indefinido. «La bomba ya no vibra»: ya no + presente é «não mais», o contrário de todavía no (ainda não)."
   ]
  ]
 },
 {
  "id": "e24",
  "n": 25,
  "nivel": "A2",
  "titulo": "Futuro próximo e obrigação",
  "subtitulo": "voy a + infinitivo, tener que, hay que, deber — planos e deveres",
  "objetivo": "Falar de planos imediatos (vou revisar), de obrigação pessoal ou geral (tenho que, é preciso, devo) e de necessidade (necesitar).",
  "ideia": [
   "Para planos e futuro próximo, o espanhol falado usa sobretudo ir a + infinitivo: Voy a revisar la bomba mañana (Vou revisar a bomba amanhã). É o equivalente direto do nosso «vou + infinitivo» e cobre intenção, plano decidido e previsão com sinais presentes: Mira las nubes, va a llover (Olhe as nuvens, vai chover; mira é imperativo de tú, da lição do imperativo). O futuro simples (revisaré) existe e tem seus usos próprios, mas no dia a dia o ir a é a forma mais comum para o que está decidido ou prestes a acontecer.",
   "Para obrigação, há quatro peças com nuances diferentes. Tener que + infinitivo é a obrigação pessoal e concreta: Tengo que salir a las seis. Hay que + infinitivo é impessoal, vale para todo mundo: Hay que usar guantes (É preciso usar luvas). Deber + infinitivo expressa dever moral ou recomendação forte: Debes descansar (Você deve descansar). E necesitar + infinitivo ou substantivo diz do que você precisa: Necesito revisar el eje / Necesito una llave. A negação muda o sentido de um jeito importante: No tienes que venir é «você não precisa vir» (sem obrigação), enquanto No debes venir é «você não deve vir» (proibição ou conselho forte)."
  ],
  "quando": {
   "intro": "Escolha a peça conforme o tipo de futuro ou obrigação:",
   "sinais": [
    "Plano decidido ou intenção: ir a + infinitivo — Voy a estudiar esta noche; Vamos a cambiar el sello.",
    "Previsão com sinais presentes: va a llover; El motor va a parar si sigue así.",
    "Obrigação pessoal e concreta: tener que + infinitivo — Tengo que entregar el informe hoy.",
    "Obrigação geral, impessoal: hay que + infinitivo — Hay que medir la vibración cada semana.",
    "Dever, recomendação forte: deber + infinitivo — Debes usar protección auditiva (proteção auditiva).",
    "Necessidade: necesitar + infinitivo/substantivo — Necesito dormir; Necesitamos un repuesto.",
    "Sem obrigação × proibição: No tienes que pagar (não precisa) × No debes entrar (não deve/não pode entrar)."
   ]
  },
  "como": {
   "formula": "IR A / TENER QUE / HAY QUE / DEBER / NECESITAR + INFINITIVO",
   "linhas": [
    [
     "ir a + infinitivo",
     "plano, futuro próximo",
     "Voy a revisar el decantador mañana.",
     "Vou revisar o decanter amanhã."
    ],
    [
     "tener que + infinitivo",
     "obrigação pessoal",
     "Tengo que salir a las seis en punto.",
     "Tenho que sair às seis em ponto."
    ],
    [
     "hay que + infinitivo",
     "obrigação geral (impessoal)",
     "Hay que usar guantes en esta área.",
     "É preciso usar luvas nesta área."
    ],
    [
     "deber + infinitivo",
     "dever, recomendação",
     "Debes descansar más, estás cansado.",
     "Você deve descansar mais, está cansado."
    ],
    [
     "necesitar + infinitivo",
     "necessidade",
     "Necesito medir la vibración hoy.",
     "Preciso medir a vibração hoje."
    ],
    [
     "no tener que × no deber",
     "não precisa × não deve",
     "No tienes que venir mañana, pero no debes faltar el lunes.",
     "Você não precisa vir amanhã, mas não deve faltar na segunda."
    ]
   ],
   "notas": [
    "O ir se conjuga normalmente (voy, vas, va, vamos, vais, van) e o verbo principal fica no infinitivo: Vamos a parar la máquina. Os pronomes podem ir antes do ir ou grudados no infinitivo: Lo voy a revisar / Voy a revisarlo.",
    "Hay que não muda de forma e não tem sujeito: Hay que trabajar. Para dizer quem tem a obrigação, troque para tener que: Tenemos que trabajar.",
    "Deber também significa dever dinheiro: Le debo diez euros (Devo dez euros a ele). O contexto separa os dois sentidos.",
    "Para perguntar sobre planos: ¿Qué vas a hacer mañana? (O que você vai fazer amanhã?). É a pergunta de futuro mais comum na conversa."
   ]
  },
  "exemplos": [
   [
    "Voy a visitar a mi madre este fin de semana.",
    "Vou visitar minha mãe neste fim de semana."
   ],
   [
    "Vamos a cambiar el rodamiento en la próxima parada.",
    "Vamos trocar o rolamento na próxima parada."
   ],
   [
    "Tengo que estudiar para el examen de mañana.",
    "Tenho que estudar para a prova de amanhã."
   ],
   [
    "Hay que medir la vibración antes de arrancar.",
    "É preciso medir a vibração antes de dar a partida (arrancar = dar a partida)."
   ],
   [
    "Debes beber más agua con este calor.",
    "Você deve beber mais água com este calor."
   ],
   [
    "Necesitamos una manguera nueva para la bomba.",
    "Precisamos de uma mangueira nova para a bomba."
   ],
   [
    "Mira el cielo: va a llover en cualquier momento.",
    "Olhe o céu: vai chover a qualquer momento. (imperativo de tú, tema da lição do imperativo, mais adiante)"
   ],
   [
    "La temperatura sigue subiendo y el motor va a parar.",
    "A temperatura continua subindo e o motor vai parar."
   ],
   [
    "No tienes que pagar nada, es gratis.",
    "Você não precisa pagar nada, é grátis."
   ],
   [
    "No debes tocar el eje con la máquina en marcha.",
    "Você não deve tocar o eixo com a máquina em funcionamento."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: no tienes que × no debes",
   "texto": "Negar a obrigação e proibir são coisas opostas. No tienes que venir tira a obrigação: vir é opcional. No debes venir mantém uma regra contra vir: é proibição ou conselho forte. O mesmo vale para hay que: No hay que pagar (não é preciso pagar) é muito diferente de uma proibição. Antes de negar, pergunte: estou liberando a pessoa ou proibindo a ação?",
   "pares": [
    [
     "No tienes que traer nada a la fiesta.",
     "Você não precisa trazer nada para a festa."
    ],
    [
     "No debes traer bebidas a la planta.",
     "Você não deve trazer bebidas para a planta."
    ],
    [
     "No hay que reservar, hay sitio.",
     "Não é preciso reservar, há lugar."
    ],
    [
     "No debes fumar en esta área.",
     "Você não deve fumar nesta área."
    ]
   ]
  },
  "erros": [
   [
    "Voy a trabajo mañana temprano.",
    "Voy a trabajar mañana temprano.",
    "Depois de ir a vem o infinitivo: voy a trabajar, voy a revisar, voy a salir."
   ],
   [
    "Tengo revisar el motor hoy.",
    "Tengo que revisar el motor hoy.",
    "A obrigação pessoal é tener que + infinitivo; sem o que, a frase quebra."
   ],
   [
    "Hay que tú revisas la bomba.",
    "Hay que revisar la bomba. / Tienes que revisar la bomba.",
    "Hay que é impessoal e pede infinitivo, sem sujeito. Para falar de você, use tienes que."
   ]
  ],
  "resumo": [
   "Plano e futuro próximo: ir a + infinitivo (voy a revisar).",
   "Obrigação pessoal: tener que; geral e impessoal: hay que; dever/recomendação: deber.",
   "Necessidade: necesitar + infinitivo ou substantivo.",
   "No tienes que = não precisa (sem obrigação); no debes = não deve (proibição/conselho forte)."
  ],
  "treino": [
   [
    "Como se diz «Amanhã vamos trocar o selo e é preciso parar a máquina»?",
    "«Mañana vamos a cambiar el sello y hay que parar la máquina». Plano com ir a; obrigação geral e impessoal com hay que."
   ],
   [
    "Qual é a diferença entre «No tienes que venir» e «No debes venir»?",
    "«No tienes que venir» libera: você não precisa vir. «No debes venir» proíbe ou desaconselha fortemente: você não deve vir."
   ],
   [
    "Corrija: «Tengo que reviso el decantador hoy». E diga «Preciso parar a máquina» com necesitar.",
    "«Tengo que revisar el decantador hoy». Depois de tener que, o verbo fica no infinitivo: revisar, não reviso. «Necesito parar la máquina»: necesitar + infinitivo."
   ]
  ]
 },
 {
  "id": "e25",
  "n": 26,
  "nivel": "A2",
  "titulo": "Futuro simples",
  "subtitulo": "hablaré, haré, diré — promessa, previsão e probabilidade no presente",
  "objetivo": "Formar o futuro de uma palavra só e usá-lo para prometer, prever e supor o que provavelmente está acontecendo agora.",
  "ideia": [
   "O futuro simples junta o infinitivo inteiro com terminações acentuadas: hablaré, hablarás, hablará, hablaremos, hablaréis, hablarán. As terminações são as mesmas para -ar, -er e -ir, e quase todas levam acento — só hablaremos não leva. Alguns verbos encurtam o radical: hacer → haré, decir → diré, tener → tendré, venir → vendré, poner → pondré, salir → saldré, poder → podré, querer → querré, saber → sabré, haber → habrá. São os mesmos verbos que você já conhece como irregulares em outros tempos.",
   "Na conversa, o futuro simples aparece menos para planos (aí manda o ir a) e mais em três situações: promessa ou decisão formal (Te llamaré mañana, lo prometo), previsão (Mañana lloverá en el norte) e — o uso que mais surpreende o brasileiro — probabilidade no presente: ¿Dónde estará Juan? Estará en la planta (Onde será que o Juan está? Deve estar na planta). Nesse uso, o futuro não fala de amanhã: fala de uma suposição sobre agora. O mesmo vale para a hora: ¿Qué hora será? Serán las ocho (Que horas serão? Devem ser oito)."
  ],
  "quando": {
   "intro": "Use o futuro simples nestes três terrenos:",
   "sinais": [
    "Promessa e compromisso: Te escribiré cada semana; Lo haré sin falta.",
    "Previsão do tempo e do futuro em geral: Mañana hará sol; El precio subirá.",
    "Probabilidade no presente (suposição sobre agora): Estará cansado; Tendrá unos cuarenta años.",
    "Hora aproximada/suposta: ¿Qué hora será? Serán las tres, más o menos.",
    "Texto formal, contrato e instrução oficial: El técnico revisará la máquina cada mes.",
    "Decisão tomada no momento, com tom de compromisso: Vale, iré yo (Tá bom, eu vou)."
   ]
  },
  "como": {
   "formula": "INFINITIVO + é, ás, á, emos, éis, án (hablaré, comeré, viviré)",
   "linhas": [
    [
     "regular",
     "infinitivo + terminações",
     "Mañana trabajaré hasta tarde.",
     "Amanhã trabalharei até tarde."
    ],
    [
     "hacer / decir",
     "haré, diré",
     "Haré el informe y te diré el resultado.",
     "Farei o relatório e te direi o resultado."
    ],
    [
     "tener / venir / poner / salir",
     "tendré, vendré, pondré, saldré",
     "Vendré temprano y pondré las herramientas aquí.",
     "Virei cedo e colocarei as ferramentas aqui."
    ],
    [
     "poder / querer / saber",
     "podré, querré, sabré",
     "No podré venir, pero sabré la respuesta mañana.",
     "Não poderei vir, mas saberei a resposta amanhã."
    ],
    [
     "haber",
     "habrá (haverá)",
     "Mañana habrá una parada programada.",
     "Amanhã haverá uma parada programada."
    ],
    [
     "probabilidade",
     "suposição sobre agora",
     "¿Dónde estará el jefe? Estará en la planta.",
     "Onde será que está o chefe? Deve estar na planta."
    ]
   ],
   "notas": [
    "As terminações são iguais para os três grupos e levam acento, exceto nosotros: hablaré, hablarás, hablará, hablaremos, hablaréis, hablarán.",
    "Radicais irregulares para memorizar em bloco: har- (hacer), dir- (decir), tendr- (tener), vendr- (venir), pondr- (poner), saldr- (salir), podr- (poder), querr- (querer), sabr- (saber), habr- (haber), cabr- (caber), valdr- (valer).",
    "Plano já decidido na conversa em geral soa mais natural com ir a: Voy a viajar mañana. O futuro simples nesse contexto soa mais formal, escrito ou de promessa: Viajaré mañana, te lo prometo. As duas formas são corretas; muda o tom.",
    "Probabilidade com número: Tendrá unos cincuenta años (Deve ter uns cinquenta anos); Costará unos cien euros (Deve custar uns cem euros)."
   ]
  },
  "exemplos": [
   [
    "Te llamaré mañana por la mañana, lo prometo.",
    "Ligarei para você amanhã de manhã, prometo."
   ],
   [
    "Revisaremos el decantador en la próxima parada.",
    "Revisaremos o decanter na próxima parada."
   ],
   [
    "Mañana hará sol en toda la región.",
    "Amanhã fará sol em toda a região."
   ],
   [
    "La vibración bajará con el rodamiento nuevo.",
    "A vibração baixará com o rolamento novo."
   ],
   [
    "¿Dónde estará el sensor de repuesto? Estará en el almacén.",
    "Onde será que está o sensor de reposição? Deve estar no almoxarifado."
   ],
   [
    "El jefe estará en una reunión ahora.",
    "O chefe deve estar em uma reunião agora."
   ],
   [
    "¿Qué hora será? Serán las ocho, más o menos.",
    "Que horas serão? Devem ser oito, mais ou menos."
   ],
   [
    "Haré todo lo posible por terminar hoy.",
    "Farei tudo o possível para terminar hoje."
   ],
   [
    "No podré revisar la bomba el sábado.",
    "Não poderei revisar a bomba no sábado."
   ],
   [
    "Habrá mucho trabajo en la parada de la semana que viene.",
    "Haverá muito trabalho na parada da semana que vem."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: voy a revisar × revisaré × estará revisando",
   "texto": "Plano decidido e próximo: Voy a revisar la bomba mañana. Promessa, previsão ou tom formal: Revisaré la bomba mañana. E suposição sobre o que está acontecendo agora usa o futuro do verbo estar: Estará revisando la bomba (deve estar revisando a bomba agora) — esse último uso você monta com a forma em -ando/-iendo (revisando, lloviendo) — o gerúndio, tema da lição do gerúndio e estar + gerúndio, mais adiante. A pergunta-chave: falo de plano, de promessa/previsão ou de suposição sobre agora?",
   "pares": [
    [
     "Voy a viajar el viernes, ya tengo el billete.",
     "Vou viajar na sexta, já tenho a passagem (billete = passagem/ingresso)."
    ],
    [
     "Viajaré el viernes, te lo prometo.",
     "Viajarei na sexta, prometo a você."
    ],
    [
     "Mañana lloverá en el norte.",
     "Amanhã choverá no norte. (previsão)"
    ],
    [
     "Estará lloviendo en el norte ahora.",
     "Deve estar chovendo no norte agora. (suposição)"
    ]
   ]
  },
  "erros": [
   [
    "Él tenerá tiempo mañana.",
    "Él tendrá tiempo mañana.",
    "Tener encurta o radical no futuro: tendré, tendrás, tendrá."
   ],
   [
    "Nosotros hablarémos con el jefe.",
    "Nosotros hablaremos con el jefe.",
    "A forma nosotros é a única sem acento: hablaremos, comeremos, viviremos."
   ],
   [
    "Mañana voy a hablaré con él.",
    "Mañana voy a hablar con él. / Mañana hablaré con él.",
    "Ou ir a + infinitivo, ou futuro simples. Os dois juntos quebram a frase."
   ]
  ],
  "resumo": [
   "Futuro simples = infinitivo + é, ás, á, emos, éis, án; acento em tudo, menos nosotros.",
   "Radicais curtos: haré, diré, tendré, vendré, pondré, saldré, podré, querré, sabré, habrá.",
   "Usos: promessa, previsão, texto formal e probabilidade no presente (Estará en la planta).",
   "Plano decidido na conversa em geral prefere ir a + infinitivo."
  ],
  "treino": [
   [
    "Conjugue no futuro simples: «Mañana yo ___ (hacer) el informe y te lo ___ (decir) por teléfono». E conjugue no futuro: «eu falarei, eu terei».",
    "«Mañana yo haré el informe y te lo diré por teléfono». Hacer e decir têm radical curto: har- e dir-, com terminação -é. «Hablaré, tendré»: hablar regular; tener com radical curto tendr-."
   ],
   [
    "Como se diz «Onde será que está o técnico? Deve estar na oficina mecânica»?",
    "«¿Dónde estará el técnico? Estará en el taller». O futuro simples aqui expressa suposição sobre o presente, não sobre amanhã."
   ],
   [
    "Corrija: «Ellos poderán venir mañana».",
    "«Ellos podrán venir mañana». Poder encurta o radical: podr- + -án = podrán."
   ]
  ]
 },
 {
  "id": "e26",
  "n": 27,
  "nivel": "A2",
  "titulo": "Condicional simples",
  "subtitulo": "me gustaría, ¿podrías…?, deberías — desejo educado, conselho e suposição no passado",
  "objetivo": "Pedir com educação, dar conselhos, falar do que você faria e supor o passado (serían las ocho), usando o mesmo radical curto do futuro.",
  "ideia": [
   "O condicional simples (hablaría, comería, viviría) é o tempo do «eu faria, eu gostaria, você poderia». A formação reaproveita o futuro: mesmo radical — incluindo os curtos har-, dir-, tendr-, podr- — com terminações em -ía: hablaría, hablarías, hablaría, hablaríamos, hablaríais, hablarían. Se você sabe o futuro simples, sabe o condicional trocando só a terminação. Repare que yo e él têm a mesma forma, como no imperfecto.",
   "Os usos mais úteis no dia a dia são três. Primeiro, desejo e pedido educados: Me gustaría un café (Eu gostaria de um café), ¿Podrías ayudarme? (Você poderia me ajudar?). Segundo, conselho: Deberías descansar (Você deveria descansar), Yo en tu lugar hablaría con el jefe (Eu, no seu lugar, falaria com o chefe). Terceiro, probabilidade no passado, irmão do uso de suposição do futuro: Serían las ocho cuando llegó (Devem ter sido oito horas quando ele chegou), ¿Dónde estaría el técnico? (Onde será que o técnico estava?). A condição completa com si («se eu tivesse…») vem mais adiante no curso; por enquanto, o condicional já resolve pedidos, conselhos e desejos."
  ],
  "quando": {
   "intro": "Use o condicional para suavizar e supor:",
   "sinais": [
    "Desejo educado: Me gustaría viajar; Nos gustaría ver la planta.",
    "Pedido educado: ¿Podrías cerrar la puerta? ¿Te importaría esperar? (Você se importaria de esperar?)",
    "Conselho: Deberías medir la vibración otra vez; Yo hablaría con el supervisor.",
    "O que você faria numa situação imaginada: Con más tiempo, revisaría todo el decantador.",
    "Probabilidade no passado: Serían las tres cuando paró la máquina; Estaría cansado.",
    "Oferta e convite suave: ¿Querrías un café? (Você aceitaria um café?)"
   ]
  },
  "como": {
   "formula": "RADICAL DO FUTURO (hablar-, har-, tendr-…) + ía, ías, ía, íamos, íais, ían",
   "linhas": [
    [
     "regular",
     "infinitivo + -ía…",
     "Con más dinero, viajaría cada año.",
     "Com mais dinheiro, eu viajaria todo ano."
    ],
    [
     "me gustaría",
     "desejo educado (gustar)",
     "Me gustaría un café, por favor.",
     "Eu gostaria de um café, por favor."
    ],
    [
     "¿podrías…?",
     "pedido educado",
     "¿Podrías revisar esta válvula?",
     "Você poderia revisar esta válvula?"
    ],
    [
     "deberías",
     "conselho",
     "Deberías cambiar el aceite esta semana.",
     "Você deveria trocar o óleo esta semana."
    ],
    [
     "radical curto",
     "haría, diría, tendría, podría",
     "Yo haría lo mismo en tu lugar.",
     "Eu faria o mesmo no seu lugar."
    ],
    [
     "probabilidade passada",
     "suposição sobre o passado",
     "Serían las ocho cuando llegó el técnico.",
     "Devem ter sido oito horas quando o técnico chegou."
    ]
   ],
   "notas": [
    "Me gustaría funciona como o gustar que você já conhece: a coisa desejada é o sujeito. Me gustaría un café (uma coisa), Me gustarían dos cafés (duas coisas, verbo no plural).",
    "¿Podrías…? e ¿Te importaría…? são as fórmulas de pedido educado mais comuns. Para usted, ¿Podría…?; para ustedes, ¿Podrían…?",
    "O condicional de haber é habría: Habría más tiempo con otro técnico (Haveria mais tempo com outro técnico).",
    "Não confunda com o imperfecto: hablaba (eu falava, hábito/cenário) contra hablaría (eu falaria, desejo/conselho/suposição). A diferença é o -r- do infinitivo dentro da forma."
   ]
  },
  "exemplos": [
   [
    "Me gustaría aprender a tocar la guitarra.",
    "Eu gostaria de aprender a tocar violão."
   ],
   [
    "¿Podrías ayudarme con esta caja, por favor?",
    "Você poderia me ajudar com esta caixa, por favor?"
   ],
   [
    "Deberías dormir más, trabajas demasiado.",
    "Você deveria dormir mais, trabalha demais."
   ],
   [
    "Yo en tu lugar mediría la vibración otra vez.",
    "Eu, no seu lugar, mediria a vibração outra vez."
   ],
   [
    "Nos gustaría visitar la planta el viernes.",
    "Gostaríamos de visitar a planta na sexta."
   ],
   [
    "Con un sensor nuevo, el problema desaparecería.",
    "Com um sensor novo, o problema desapareceria."
   ],
   [
    "Serían las diez cuando terminó la parada.",
    "Devem ter sido dez horas quando a parada terminou."
   ],
   [
    "¿Dónde estaría Ana a esa hora?",
    "Onde será que a Ana estava naquela hora?"
   ],
   [
    "Me gustarían dos entradas para el concierto.",
    "Eu gostaria de dois ingressos para o show."
   ],
   [
    "Habría menos averías con un buen mantenimiento.",
    "Haveria menos panes com uma boa manutenção."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: quería × querría, hablaba × hablaría",
   "texto": "O imperfecto (quería, hablaba) olha para o passado real: eu queria, eu falava. O condicional (querría, hablaría) olha para o desejo educado, o conselho ou a suposição: eu gostaria, eu falaria. Na escrita, o sinal é o -r- do infinitivo dentro da palavra: habla-r-ía. E querría é a forma educada de querer em pedidos e ofertas; quería soa como desejo passado ou pedido muito direto em alguns contextos.",
   "pares": [
    [
     "De niño quería ser piloto.",
     "Quando criança, eu queria ser piloto."
    ],
    [
     "Querría un vaso de agua, por favor.",
     "Eu gostaria de um copo de água, por favor."
    ],
    [
     "Antes hablaba con él cada día.",
     "Antes eu falava com ele todos os dias."
    ],
    [
     "Hablaría con él, pero no tengo su número.",
     "Eu falaria com ele, mas não tenho o número dele."
    ]
   ]
  },
  "erros": [
   [
    "Él tenería tiempo con otro turno.",
    "Él tendría tiempo con otro turno.",
    "O condicional usa o radical curto do futuro: tendr- + -ía = tendría."
   ],
   [
    "Me gustaría dos cafés, por favor.",
    "Me gustarían dos cafés, por favor.",
    "Com gustar, o verbo concorda com a coisa desejada: dos cafés → gustarían."
   ],
   [
    "¿Podrías ayudarme ayer?",
    "¿Podrías ayudarme mañana? / ¿Pudiste ayudarme ayer?",
    "O pedido educado com condicional aponta para agora ou para o futuro, não para ayer."
   ]
  ],
  "resumo": [
   "Condicional = radical do futuro + -ía, -ías, -ía, -íamos, -íais, -ían (haría, tendría, podría).",
   "Usos centrais: me gustaría, ¿podrías…?, conselho com deberías e «eu faria».",
   "Probabilidade no passado: Serían las ocho; ¿Dónde estaría?",
   "Imperfecto é passado real (hablaba); condicional é desejo/conselho/suposição (hablaría)."
  ],
  "treino": [
   [
    "Como se pede com educação «Você poderia revisar a bomba?» e «Eu gostaria de um café»?",
    "«¿Podrías revisar la bomba?» e «Me gustaría un café.» Podrías é o condicional de poder; me gustaría, o de gustar com a coisa no singular."
   ],
   [
    "Dê um conselho em espanhol: «Você deveria trocar o óleo esta semana».",
    "«Deberías cambiar el aceite esta semana». Conselho pede o condicional de deber: deberías."
   ],
   [
    "Qual é a diferença entre «Serían las ocho cuando llegó» e «Eran las ocho cuando llegó»?",
    "«Eran las ocho» afirma a hora (eram oito). Serían las ocho supõe a hora (devem ter sido oito), probabilidade no passado com condicional."
   ]
  ]
 },
 {
  "id": "e27",
  "n": 28,
  "nivel": "A2",
  "titulo": "Imperativo afirmativo",
  "subtitulo": "habla, ven, hazlo, siéntate, hable usted — dar ordens, instruções e conselhos",
  "objetivo": "Dar instruções para tú, vosotros, usted e ustedes, propor com nosotros (revisemos) e usar que + subjuntivo (o modo do desejo e da hipótese, estudado depois; aqui, fórmula pronta) para ordem a terceiro, com os pronomes grudados no verbo (dímelo).",
  "ideia": [
   "O imperativo afirmativo é a forma de mandar, instruir e aconselhar: ¡Habla más despacio! (Fale mais devagar!), ¡Revisa la bomba! Para tú, a forma regular é igual à terceira pessoa do presente: habla, come, vive. Oito verbos muito usados têm forma curta própria, que vale memorizar numa frase: Ven, ten, sal, pon, haz, di, sé, ve (venha, tenha/segure, saia, ponha, faça, diga, seja, vá). Para vosotros, troca-se o -r do infinitivo por -d: hablad, comed, vivid. E para usted/ustedes, usa-se outra terminação, com a vogal trocada: hable, coma, viva; hablen, coman, vivan — por enquanto, aprenda essas formas como o molde do tratamento formal.",
   "Os pronomes, no imperativo afirmativo, grudam no fim do verbo e formam uma palavra só: Dímelo (Me diga isso / Me conte isso), Siéntate (Sente-se), Revísala (Revise-a). Como a sílaba tônica continua no mesmo lugar, muitas vezes entra um acento escrito para marcá-la: di + me + lo = dímelo; revisa + la = revísala. Com vosotros e o pronome os, o -d final cai: sentaos (sentem-se), levantaos — a exceção é irse: idos."
  ],
  "quando": {
   "intro": "Escolha a forma conforme quem recebe a instrução:",
   "sinais": [
    "Para tú (informal, uma pessoa): habla, come, vive, revisa, mide, cierra.",
    "Irregulares de tú: ven (venir), ten (tener), sal (salir), pon (poner), haz (hacer), di (decir), sé (ser), ve (ir).",
    "Para vosotros (Espanha, informal plural): hablad, comed, vivid, revisad.",
    "Para usted (formal, uma pessoa): hable, coma, viva, revise, tenga, venga, diga, haga.",
    "Para ustedes (formal ou plural geral): hablen, coman, vivan, revisen, tengan.",
    "Pronomes grudados no fim: dímelo, siéntate, revísala, hágalo (faça-o, usted), siéntense (sentem-se, vocês).",
    "Proposta inclusiva (nosotros): revisemos / vamos a revisar el equipo (vamos revisar o equipamento). Ordem para terceiro: que + subjuntivo — Que venga el técnico (que venha o técnico); Que se mejore (que melhore logo)."
   ]
  },
  "como": {
   "formula": "TÚ: habla / come / vive • VOSOTROS: hablad / comed / vivid • USTED(ES): hable(n) / coma(n) / viva(n) + pronomes grudados",
   "linhas": [
    [
     "tú regular",
     "= él/ella do presente",
     "Revisa la vibración y mide la temperatura.",
     "Revise a vibração e meça a temperatura."
    ],
    [
     "tú irregular",
     "ven, ten, sal, pon, haz, di, sé, ve",
     "Ven aquí, ten cuidado y hazlo despacio.",
     "Venha aqui, tenha cuidado e faça isso devagar."
    ],
    [
     "vosotros",
     "infinitivo sem -r, com -d",
     "Hablad más despacio, por favor.",
     "Falem mais devagar, por favor. (vocês, Espanha)"
    ],
    [
     "usted / ustedes",
     "vogal trocada: hable, coma, viva",
     "Hable con el jefe y revise el informe.",
     "Fale com o chefe e revise o relatório. (formal)"
    ],
    [
     "pronome grudado",
     "verbo + pronome(s), com acento se preciso",
     "Dímelo ahora y siéntate aquí.",
     "Me diga isso agora e sente-se aqui."
    ],
    [
     "reflexivo",
     "siéntate, levántate, siéntense",
     "Levántate temprano y prepárate.",
     "Levante-se cedo e prepare-se."
    ]
   ],
   "notas": [
    "Os verbos com mudança vocálica mantêm a mudança no imperativo de tú: cierra (cerrar), mide (medir), duerme (dormir), sigue (seguir). E os de radical em -go têm forma formal com g: tenga, venga, ponga, salga, diga, haga.",
    "Formas formais irregulares para memorizar: sea (ser), vaya (ir), esté (estar), dé (dar), sepa (saber). No plural: sean, vayan, estén, den, sepan.",
    "O imperativo soa direto; para suavizar, junte por favor ou use as fórmulas do condicional: ¿Podrías revisar la bomba? Em instruções de trabalho e segurança, o imperativo é o normal: Usa guantes, Para la máquina.",
    "Em placas e instruções escritas gerais, também aparece o infinitivo: Empujar (empurre), Tirar (puxe). Reconheça, sem precisar produzir.",
    "Para propor algo incluindo você no grupo, use a forma de nosotros ou vamos a + infinitivo: «Revisemos el equipo» / «Vamos a revisar el equipo» (vamos revisar o equipamento). Para uma ordem dirigida a um terceiro, que + subjuntivo presente (o modo de desejo/hipótese, estudado no B1; aqui basta a fórmula): «Que venga el técnico», «Que se mejore pronto» (que melhore logo)."
   ]
  },
  "exemplos": [
   [
    "Habla más despacio, por favor, no entiendo.",
    "Fale mais devagar, por favor, não entendo."
   ],
   [
    "Revisa el nivel de aceite antes de arrancar.",
    "Revise o nível de óleo antes de dar a partida."
   ],
   [
    "Ven a mi casa el domingo, trae a tu familia.",
    "Venha à minha casa no domingo, traga sua família."
   ],
   [
    "Ten cuidado con el eje, está caliente.",
    "Tenha cuidado com o eixo, está quente."
   ],
   [
    "Siéntate y cuéntame qué pasó.",
    "Sente-se e me conte o que aconteceu."
   ],
   [
    "Para la máquina y llama al supervisor.",
    "Pare a máquina e chame o supervisor."
   ],
   [
    "Revisemos el plan del domingo y vamos a comprar las entradas.",
    "Revisemos o plano de domingo e vamos comprar os ingressos."
   ],
   [
    "Mide la vibración y anota el valor.",
    "Meça a vibração e anote o valor."
   ],
   [
    "Hable más alto, por favor, no le oigo.",
    "Fale mais alto, por favor, não o ouço. (formal)"
   ],
   [
    "Cierren las válvulas y revisen la presión.",
    "Fechem as válvulas e revisem a pressão. (ustedes)"
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: habla (tú) × hable (usted)",
   "texto": "A mesma ordem muda de forma conforme o tratamento. Para um colega próximo: Habla con el jefe. Para o chefe ou um cliente: Hable con el gerente. A vogal final entrega o tratamento: -a/-e para tú (habla, come), vogal trocada para usted (hable, coma). Usar a forma de tú com quem você trata por usted soa como intimidade forçada; na dúvida em ambiente formal, escolha a forma de usted.",
   "pares": [
    [
     "Revisa la bomba, por favor. (tú)",
     "Revise a bomba, por favor. (colega próximo)"
    ],
    [
     "Revise la bomba, por favor. (usted)",
     "Revise a bomba, por favor. (formal)"
    ],
    [
     "Ven aquí un momento. (tú)",
     "Venha aqui um momento."
    ],
    [
     "Venga aquí un momento. (usted)",
     "Venha aqui um momento. (formal)"
    ]
   ]
  },
  "erros": [
   [
    "¡Habla usted con el gerente! (como ordem, para usted)",
    "¡Hable usted con el gerente!",
    "Com usted, a terminação troca a vogal: hable, coma, viva, revise."
   ],
   [
    "¡Dime lo ahora!",
    "¡Dímelo ahora!",
    "Os pronomes grudam no imperativo afirmativo, formando uma palavra só, com acento: dímelo."
   ],
   [
    "¡Siénta te aquí!",
    "¡Siéntate aquí!",
    "O reflexivo te gruda no verbo: siéntate, levántate, prepárate."
   ]
  ],
  "resumo": [
   "Tú: habla, come, vive; irregulares ven, ten, sal, pon, haz, di, sé, ve.",
   "Vosotros: hablad, comed, vivid. Usted/ustedes: hable(n), coma(n), viva(n), tenga(n), venga(n).",
   "Pronomes grudados no fim, com acento quando a sílaba tônica pede: dímelo, revísala, siéntate.",
   "Proposta inclusiva: revisemos / vamos a revisar; ordem para terceiro: fórmula pronta que + subjuntivo (que venga; a formação vem no B1). Para suavizar: por favor ou ¿podrías…?"
  ],
  "treino": [
   [
    "(a) Dê a instrução para tú: «revisar la bomba». (b) E para usted? (c) E para vosotros (Espanha)? (d) E a ordem para terceiro «que venha o técnico» e «que ele se recupere logo»?",
    "(a) tú: «Revisa la bomba». (b) usted: «Revise la bomba». A forma de tú é igual a él/ella do presente; a de usted troca a vogal final. (c) Vosotros: «Revisad la bomba» (-r vira -d). (d) Terceiro: «Que venga el técnico», fórmula com que + subjuntivo. «Que se mejore pronto»: fórmula pronta que + subjuntivo, como que venga."
   ],
   [
    "Junte os pronomes: «Di eso a mí» → «___» (me + lo).",
    "«Dímelo». No imperativo afirmativo, indireto e direto grudam no fim do verbo, nessa ordem, e entra o acento para manter a sílaba tônica."
   ],
   [
    "Como se diz, para ustedes, «Sentem-se e fechem as válvulas»? E a proposta «vamos revisar o equipamento»? (há uma alternativa aceitável; justifique a sua)",
    "«Siéntense y cierren las válvulas». Ustedes usa siéntense (reflexivo grudado) e cierren, com a mudança vocálica de cerrar. A proposta inclusiva é Revisemos el equipo ou Vamos a revisar el equipo."
   ]
  ]
 },
 {
  "id": "e28",
  "n": 29,
  "nivel": "A2",
  "titulo": "Imperativo negativo",
  "subtitulo": "no hables, no digas, no me lo digas — proibir e aconselhar o que não fazer",
  "objetivo": "Formar ordens negativas para tú, vosotros, usted e ustedes, com os pronomes antes do verbo.",
  "ideia": [
   "O imperativo negativo não é simplesmente o afirmativo com no na frente. A forma do verbo muda: para tú, os verbos em -ar terminam em -es e os em -er/-ir terminam em -as — no hables (não fale), no comas (não coma), no vivas (não viva). É a mesma vogal trocada que você viu nas formas formais do imperativo afirmativo: hable usted, no hables tú. Por enquanto, basta aprender o molde: no + forma de vogal trocada. A explicação completa dessa forma vem com o subjuntivo, mais adiante no curso.",
   "A segunda mudança é a posição dos pronomes. No afirmativo eles grudam no fim (dímelo, siéntate); no negativo, vão antes do verbo, logo depois do no: No me lo digas (Não me diga isso), No te sientes (Não se sente), No la revises todavía (Não a revise ainda). Para usted e ustedes, a forma negativa é a mesma do afirmativo, só com o no: No hable, No hablen. E nas placas de proibição geral, o espanhol usa muito no + infinitivo: No fumar (Proibido fumar), No tocar (Não tocar)."
  ],
  "quando": {
   "intro": "Use o molde no + forma de vogal trocada:",
   "sinais": [
    "Tú, verbos em -ar: no hables, no revises, no toques, no cierres (com mudança vocálica).",
    "Tú, verbos em -er/-ir: no comas, no vivas, no midas, no sigas.",
    "Tú irregulares: no tengas, no vengas, no digas, no hagas, no seas, no vayas, no estés, no des, no sepas.",
    "Vosotros: no habléis, no comáis, no viváis, no reviséis.",
    "Usted/ustedes: no hable, no coma, no viva; no hablen, no coman, no vivan (mesma forma do afirmativo).",
    "Pronomes antes do verbo: No me lo digas; No te levantes; No la toques; No se lo des."
   ]
  },
  "como": {
   "formula": "NO + (PRONOMES) + FORMA DE VOGAL TROCADA  •  -ar → -es, -er/-ir → -as (tú)",
   "linhas": [
    [
     "tú -ar",
     "no + -es",
     "No hables tan alto, por favor.",
     "Não fale tão alto, por favor."
    ],
    [
     "tú -er/-ir",
     "no + -as",
     "No comas eso y no vivas con prisa.",
     "Não coma isso e não viva com pressa."
    ],
    [
     "tú irregular",
     "no tengas, no digas, no hagas…",
     "No digas nada y no hagas ruido.",
     "Não diga nada e não faça ruído."
    ],
    [
     "vosotros",
     "no habléis, no comáis, no viváis",
     "No reviséis la máquina sin guantes.",
     "Não revisem a máquina sem luvas. (vocês, Espanha)"
    ],
    [
     "usted / ustedes",
     "no hable / no hablen",
     "No toque el eje, por favor.",
     "Não toque o eixo, por favor. (formal)"
    ],
    [
     "pronome antes",
     "no + pronome + verbo",
     "No me lo digas todavía; no la revises.",
     "Não me diga isso ainda; não a revise."
    ]
   ],
   "notas": [
    "Compare os pares: Habla / No hables; Come / No comas; Di / No digas; Haz / No hagas; Ven / No vengas; Ten / No tengas. O negativo de tú é sempre a forma de vogal trocada.",
    "Os verbos com mudança de ortografia ajustam a escrita: buscar → no busques, llegar → no llegues, empezar → no empieces. O som se mantém, a letra muda.",
    "Em placas e avisos gerais: No fumar, No tocar, No entrar. É proibição para todo mundo, sem tratamento definido.",
    "Para aconselhar sem soar ordem, o espanhol também usa no deberías + infinitivo ou mejor no + infinitivo: Mejor no tocar eso ahora (Melhor não tocar nisso agora).",
    "O negativo da proposta inclusiva é no + forma de nosotros: «No hablemos de eso ahora» (não falemos disso agora); na prática, «vamos a no hablar de eso» também aparece. E a ordem para terceiro no negativo: «Que no venga todavía» (que não venha ainda)."
   ]
  },
  "exemplos": [
   [
    "No hables con la boca llena, por favor.",
    "Não fale de boca cheia, por favor."
   ],
   [
    "No toques el eje con la máquina en marcha.",
    "Não toque o eixo com a máquina em funcionamento."
   ],
   [
    "No llegues tarde a la reunión de mañana.",
    "Não chegue atrasado à reunião de amanhã."
   ],
   [
    "No abras la válvula todavía, espera un momento.",
    "Não abra a válvula ainda, espere um momento."
   ],
   [
    "No te preocupes, todo va a salir bien.",
    "Não se preocupe, tudo vai dar certo."
   ],
   [
    "No revises el decantador sin parar la máquina.",
    "Não revise o decanter sem parar a máquina."
   ],
   [
    "No me lo digas ahora, dímelo mañana.",
    "Não me diga isso agora, me diga amanhã."
   ],
   [
    "No se lo des al técnico todavía.",
    "Não dê isso ao técnico ainda."
   ],
   [
    "No fume en el restaurante, por favor.",
    "Não fume no restaurante, por favor. (formal)"
   ],
   [
    "No cierren la planta sin avisar al supervisor.",
    "Não fechem a planta sem avisar o supervisor. (ustedes)"
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: dímelo × no me lo digas",
   "texto": "A posição do pronome denuncia se a ordem é afirmativa ou negativa. Afirmativa: pronome grudado no fim (Dímelo, Siéntate, Revísala). Negativa: pronome antes do verbo, depois do no (No me lo digas, No te sientes, No la revises). Misturar os moldes — No dímelo ou Me lo di como ordem — quebra a frase. Guarde o par como bloco: dímelo / no me lo digas.",
   "pares": [
    [
     "Dímelo ahora.",
     "Me diga isso agora."
    ],
    [
     "No me lo digas ahora.",
     "Não me diga isso agora."
    ],
    [
     "Siéntate aquí.",
     "Sente-se aqui."
    ],
    [
     "No te sientes ahí.",
     "Não se sente aí."
    ]
   ]
  },
  "erros": [
   [
    "No habla tan alto. (para tú)",
    "No hables tan alto.",
    "O negativo de tú troca a vogal: no hables, no comas, no vivas. Habla é só o afirmativo."
   ],
   [
    "No digas me lo todavía.",
    "No me lo digas todavía.",
    "No negativo, os pronomes vão antes do verbo: no me lo digas."
   ],
   [
    "No te sienta en esa silla. (para tú)",
    "No te sientes en esa silla.",
    "Sentarse no negativo de tú é no te sientes, com o pronome antes do verbo."
   ]
  ],
  "resumo": [
   "Negativo de tú: no hables (-ar → -es), no comas/no vivas (-er/-ir → -as).",
   "Irregulares: no tengas, no vengas, no digas, no hagas, no seas, no vayas, no estés.",
   "Vosotros: no habléis/comáis/viváis. Usted/ustedes: mesma forma do afirmativo com no.",
   "Pronomes antes do verbo: No me lo digas. Negativo inclusivo: no hablemos. Placas gerais: No fumar, No tocar."
  ],
  "treino": [
   [
    "Passe para o negativo (tú): «Habla con el jefe y revisa la bomba».",
    "«No hables con el jefe y no revises la bomba». Verbos em -ar fazem o negativo de tú em -es: no hables, no revises."
   ],
   [
    "Como se diz «Não me diga isso ainda» (tú) usando me lo e decir?",
    "«No me lo digas todavía». No negativo, os pronomes vêm antes do verbo e decir usa a forma no digas."
   ],
   [
    "Dê a proibição formal (usted): «não tocar o eixo». E a proibição para vosotros (Espanha): «não toquem o eixo»? E a proibição para ustedes: «não toquem o eixo»?",
    "«No toque el eje, por favor». Para usted, a forma é a mesma do imperativo afirmativo formal, com o no na frente: no toque. Vosotros: «No toquéis el eje», com no + subjuntivo. «No toquen el eje»: ustedes usa a mesma forma do afirmativo formal no plural, com o no na frente."
   ]
  ]
 },
 {
  "id": "e29",
  "n": 30,
  "nivel": "A2",
  "titulo": "Gerúndio e estar + gerúndio",
  "subtitulo": "estoy revisando, sigue vibrando, está roto — ação em curso × resultado",
  "objetivo": "Dizer o que está acontecendo agora, o que continua acontecendo (seguir + gerúndio) e distinguir processo (está cerrando) de resultado (está cerrado).",
  "ideia": [
   "O gerúndio é a forma em -ando/-iendo (hablando, comiendo, viviendo), equivalente ao nosso «falando, comendo, vivendo». Sozinho, ele mostra o modo ou uma ação simultânea: Llegó corriendo (Chegou correndo). Com estar, forma o presente contínuo: Estoy revisando la bomba (Estou revisando a bomba). O espanhol usa essa forma para o que está em curso neste momento ou num período temporário ao redor de agora: Esta semana estoy trabajando de noche. Para hábitos e verdades gerais, o presente simples continua sendo o normal: Trabajo de noche (é meu horário), El agua hierve a cien grados (a água ferve a cem graus).",
   "O estar pode ir para outros tempos com o mesmo gerúndio: estaba revisando (estava revisando, cenário no passado), estaré revisando (estarei revisando). E seguir/continuar + gerúndio diz que a ação continua: Sigue vibrando (continua vibrando), Continúa lloviendo. No fim da lição entra o parente próximo: estar + particípio, que mostra resultado, não processo: La puerta está cerrada (a porta está fechada, resultado) contra La puerta se está cerrando (a porta está se fechando, processo). O particípio aqui concorda com o sujeito: cerrado, cerrada, cerrados, cerradas."
  ],
  "quando": {
   "intro": "Use o gerúndio para ação em curso e o particípio para resultado:",
   "sinais": [
    "Agora, neste momento: estar + gerúndio — Estoy comiendo; El motor está vibrando mucho.",
    "Período temporário ao redor de agora: Esta semana estoy trabajando de noche.",
    "Cenário em curso no passado: Estaba revisando la bomba cuando paró la línea.",
    "Continuidade: seguir/continuar + gerúndio — Sigue lloviendo; La máquina sigue haciendo ruido.",
    "Modo ou ação simultânea, sem estar: Entró sonriendo; Salió corriendo de la planta.",
    "Resultado já pronto: estar + particípio concordando — La válvula está cerrada; El sello está roto."
   ]
  },
  "como": {
   "formula": "ESTAR + GERÚNDIO (-ando / -iendo) = processo  •  ESTAR + PARTICÍPIO (concorda) = resultado",
   "linhas": [
    [
     "-ando",
     "verbos em -ar: hablando, revisando",
     "Estoy revisando el decantador ahora.",
     "Estou revisando o decanter agora."
    ],
    [
     "-iendo",
     "verbos em -er/-ir: comiendo, viviendo",
     "Estamos comiendo en la cocina.",
     "Estamos comendo na cozinha."
    ],
    [
     "irregulares",
     "leyendo, oyendo, durmiendo, pidiendo, siguiendo, diciendo, trayendo, cayendo, construyendo, yendo",
     "El niño está durmiendo; sigo leyendo el informe.",
     "A criança está dormindo; continuo lendo o relatório."
    ],
    [
     "seguir / continuar",
     "continuidade da ação",
     "La bomba sigue vibrando después del cambio.",
     "A bomba continua vibrando depois da troca."
    ],
    [
     "estar + particípio",
     "resultado, com concordância",
     "La puerta está cerrada y la válvula está abierta.",
     "A porta está fechada e a válvula está aberta."
    ],
    [
     "pronome",
     "antes de estar ou grudado no gerúndio",
     "La estoy revisando. / Estoy revisándola.",
     "Estou revisando-a. (as duas posições funcionam)"
    ]
   ],
   "notas": [
    "Gerúndios irregulares para memorizar: leer → leyendo, oír → oyendo, dormir → durmiendo, pedir → pidiendo, seguir → siguiendo, venir → viniendo, poder → pudiendo, ir → yendo, decir → diciendo, sentir → sintiendo, preferir → prefiriendo, morir → muriendo, traer → trayendo, caer → cayendo, construir → construyendo. São os verbos de mudança vocálica e os de radical terminado em vogal.",
    "Não use estar + gerúndio para hábito nem para verdade geral: Trabajo cada día (não «estoy trabajando cada día» como rotina permanente) e El sol sale por el este. O contínuo marca o temporário e o em curso.",
    "Com seguir/continuar, o gerúndio não muda: Sigo trabajando, Sigue vibrando, Seguimos esperando. O verbo conjugado é seguir/continuar.",
    "Estar + particípio descreve estado resultante: está roto, está cerrado, está abierto, está terminado. O agente (quem fez a ação) normalmente fica fora do foco, mas pode aparecer com por: La ciudad está cercada por las tropas; El informe está firmado por el supervisor. O foco continua sendo como a coisa está agora."
   ]
  },
  "exemplos": [
   [
    "Estoy estudiando español todos los días esta semana.",
    "Estou estudando espanhol todos os dias esta semana."
   ],
   [
    "El decantador está vibrando más de lo normal.",
    "O decanter está vibrando mais que o normal."
   ],
   [
    "¿Qué estás haciendo? Estoy cocinando.",
    "O que você está fazendo? Estou cozinhando."
   ],
   [
    "Estamos midiendo la vibración en los dos cojinetes.",
    "Estamos medindo a vibração nos dois mancais."
   ],
   [
    "Sigue lloviendo desde la mañana.",
    "Continua chovendo desde a manhã."
   ],
   [
    "La temperatura sigue subiendo, hay que parar.",
    "A temperatura continua subindo, é preciso parar."
   ],
   [
    "Entró en la sala sonriendo y saludando a todos.",
    "Entrou na sala sorrindo e cumprimentando todos."
   ],
   [
    "El técnico salió corriendo hacia la bomba.",
    "O técnico saiu correndo em direção à bomba."
   ],
   [
    "La puerta está cerrada, pero la ventana está abierta.",
    "A porta está fechada, mas a janela está aberta."
   ],
   [
    "El sello está roto y hay aceite en el suelo.",
    "O selo está rompido/quebrado e há óleo no chão."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: está cerrando × está cerrada",
   "texto": "Gerúndio é filme: a ação está acontecendo (La puerta se está cerrando = a porta está se fechando agora). Particípio é foto do resultado: La puerta está cerrada (já fechou, está fechada). O mesmo par vale para a máquina: Está parando (está parando, processo) contra Está parada (está parada, resultado). Se você consegue imaginar o movimento, é gerúndio; se só vê o estado final, é particípio concordando.",
   "pares": [
    [
     "La puerta se está cerrando.",
     "A porta está se fechando. (processo)"
    ],
    [
     "La puerta está cerrada.",
     "A porta está fechada. (resultado)"
    ],
    [
     "El motor está parando poco a poco.",
     "O motor está parando pouco a pouco."
    ],
    [
     "El motor está parado desde ayer.",
     "O motor está parado desde ontem."
    ]
   ]
  },
  "erros": [
   [
    "Estoy trabajo en la planta ahora.",
    "Estoy trabajando en la planta ahora.",
    "Depois de estar vem o gerúndio: estoy trabajando, estoy revisando."
   ],
   [
    "Estoy dormiendo en el sofá.",
    "Estoy durmiendo en el sofá.",
    "Dormir tem gerúndio irregular: durmiendo, como pidiendo e siguiendo."
   ],
   [
    "La puerta ya está cerrando, no puedes entrar. (já fechada)",
    "La puerta ya está cerrada, no puedes entrar.",
    "Se a porta já fechou, é resultado: está cerrada, com particípio concordando. Está cerrando seria o processo em curso."
   ]
  ],
  "resumo": [
   "Gerúndio: -ando (verbos em -ar) e -iendo (verbos em -er/-ir); irregulares leyendo, durmiendo, pidiendo, siguiendo, diciendo, trayendo, cayendo, yendo.",
   "Estar + gerúndio = ação em curso agora ou temporária; hábito pede presente simples.",
   "Seguir/continuar + gerúndio = a ação continua: Sigue vibrando.",
   "Estar + particípio concordando = resultado: está cerrada, está roto."
  ],
  "treino": [
   [
    "Como se diz «Estou revisando a bomba e ela continua vibrando»?",
    "«Estoy revisando la bomba y sigue vibrando». Processo agora com estar + gerúndio; continuidade com seguir + gerúndio."
   ],
   [
    "Qual é a diferença entre «La válvula está cerrando» e «La válvula está cerrada»?",
    "«está cerrando» é processo: a válvula está se fechando agora. «está cerrada» é resultado: ela já está fechada. Gerúndio mostra o filme; particípio, a foto final."
   ],
   [
    "Corrija: «El niño está dormiendo y la puerta está cerrado». E diga «A válvula está fechada e o selo está quebrado».",
    "«El niño está durmiendo y la puerta está cerrada». Dormir faz durmiendo; o particípio concorda com puerta, feminino: cerrada. «La válvula está cerrada y el sello está roto»: resultado com estar + particípio concordando; roto é o particípio irregular de romper."
   ]
  ]
 },
 {
  "id": "rev-es-a2",
  "n": 31,
  "nivel": "A2",
  "tipo": "revisao",
  "titulo": "Revisão do A2",
  "subtitulo": "Preposições, pronomes, comparações, os três passados, futuro, condicional, imperativo e gerúndio",
  "objetivo": "Conferir, num só lugar, tudo o que o nível básico ensinou e treinar com frases do dia a dia e da manutenção.",
  "ideia": [
   "Neste nível você saiu do presente e ganhou o passado completo de conversa: o indefinido para o fato fechado, o imperfecto para o cenário e o hábito, e o perfecto para o que ainda toca o presente. Junto vieram as ferramentas de ligação e referência — preposições e suas regências, por × para, pronomes de objeto (lo, la, le, se lo), comparações e indefinidos — que deixam a frase fluir sem repetir nomes.",
   "Você também ganhou o futuro em duas formas (voy a + infinitivo para planos e o futuro simples para promessa, previsão e suposição), o condicional para pedidos educados e conselhos, o imperativo afirmativo e negativo para instruções, e o gerúndio para o que está em curso. A revisão abaixo mistura tudo isso em frases curtas: se você resolve sem consultar as lições, está pronto para o intermediário."
  ],
  "checklist": [
   "Você já consegue usar a, en, de, con, sin, desde, hasta e hacia, localizar com detrás de, delante de, encima de, debajo de, al lado de, cerca de e lejos de, as regências pensar en, soñar con, depender de, acordarse de e llegar a, e usar o a pessoal antes de pessoa determinada como objeto (veo a Juan; busco un técnico, sem a, para um técnico qualquer).",
   "Você já consegue escolher entre por (causa, troca, caminho) e para (finalidade, destinatário, prazo).",
   "Você já consegue substituir nomes por lo, la, los, las, le e les, na posição certa, e combinar se lo, se la.",
   "Você já consegue comparar com más/menos… que, tan… como, tanto… como, mejor, peor e o superlativo el más… de, além do -ísimo, de cada vez más/menos e de cuanto más… más.",
   "Você já consegue usar algo/nada, alguien/nadie, algún/ningún, todo, cada, otro, mismo e cualquier, com a dupla negação correta, muy/mucho, grau com bastante/poco/demasiado, también/tampoco, nunca/jamás, ni…ni, frequência com siempre, a menudo e a veces e quantidade com un poco de.",
   "Você já consegue contar fatos fechados no pretérito indefinido (fui, tuve, hice, dije), descrever hábitos e cenário no pretérito imperfecto (era, iba, veía) e dizer existência no passado com hubo (fato fechado) × había (cenário).",
   "Você já consegue combinar os dois passados numa história: cenário em imperfecto, fato em indefinido.",
   "Você já consegue usar o pretérito perfecto (he hecho, ya, todavía no, ya no, hoy, esta semana) e reconhecer o uso americano do indefinido para «hoje».",
   "Você já consegue falar de planos com ir a + infinitivo e de obrigação com tener que, hay que, deber e necesitar, incluindo no tienes que × no debes.",
   "Você já consegue formar o futuro simples (hablaré, haré, tendré) para promessa, previsão e suposição, e pedir, aconselhar e supor o passado com o condicional: me gustaría, ¿podrías…?, deberías, serían las ocho.",
   "Você já consegue dar instruções no imperativo afirmativo e negativo para tú, vosotros, usted e ustedes, com os pronomes na posição certa, propor com revisemos / vamos a revisar e usar a fórmula pronta de ordem para terceiro (que venga, que se mejore; a formação do subjuntivo vem no B1).",
   "Você já consegue dizer o que está em curso com estar + gerúndio, o que continua com seguir + gerúndio e o resultado com estar + particípio."
  ],
  "resumo": [
   "Passado: indefinido fecha o fato, imperfecto abre o cenário, perfecto liga ao presente.",
   "Ligação e referência: preposições com regência, por × para, pronomes lo/la/le/se lo, comparações e indefinidos.",
   "Futuro e suavidade: voy a para planos, futuro simples para promessa/suposição, condicional para pedidos e conselhos.",
   "Instrução e processo: imperativo afirmativo/negativo e estar + gerúndio contra estar + particípio."
  ],
  "treino": [
   [
    "Complete com a ou en: «Voy ___ la oficina y trabajo ___ el taller». E como dizer «procuro o técnico conhecido»? E localize: «na frente do motor, em cima da base, embaixo da carcaça e longe da porta». E diga «vejo o Juan» (pessoa determinada).",
    "«Voy a la oficina y trabajo en el taller». Destino pede a; lugar onde se trabalha pede en. E «Busco al técnico»: pessoa determinada como objeto leva o a pessoal (al = a + el). «Delante del motor, encima de la base, debajo de la carcasa y lejos de la puerta». «Veo a Juan»: a pessoal antes de pessoa determinada como objeto."
   ],
   [
    "Complete com por ou para: «Cambiamos la correa ___ el desgaste, ___ evitar otra parada».",
    "«Cambiamos la correa por el desgaste, para evitar otra parada». Causa com por; finalidade com para + infinitivo."
   ],
   [
    "Substitua pelos pronomes: «Ayer di la llave al técnico» → «Ayer ___ ___ di al técnico».",
    "«Ayer se la di al técnico». Indireto le vira se diante do direto la, e a ordem é indireto + direto."
   ],
   [
    "Complete a comparação: «Esta bomba es más ruidosa ___ la otra y es la más antigua ___ la planta». E complete a progressão inversa: «La temperatura es cada vez ___ alta» (menos).",
    "«…más ruidosa que la otra y es la más antigua de la planta». Comparação entre dois com que; superlativo do grupo com de. «menos»: cada vez menos é a progressão inversa de cada vez más."
   ],
   [
    "(a) Passe para a negativa: «Vi a alguien en la entrada» (não vi ninguém). (b) Complete com muy/mucho e grau: «La vibración es ___ alta y hay ___ grasa; queda ___ grasa» (muito/muita/pouca). (c) Complete o grau: «Hay ___ grasa y ___ vibración» (bastante/demais).",
    "(a) «No vi a nadie en la entrada.» Alguien vira nadie na negação, com o a pessoal e o no antes do verbo. (b) «La vibración es muy alta y hay mucha grasa; queda poca grasa.» Muy antes de adjetivo, mucho concorda com o substantivo (mucha grasa) e o grau também concorda: poca grasa. (c) «Hay bastante grasa y demasiada vibración»: bastante e demasiado concordam com o substantivo."
   ],
   [
    "(a) Conjugue no indefinido: «Ayer nosotros ___ (revisar) la bomba y el técnico ___ (cambiar) el sello». (b) Como dizer «Ontem houve um vazamento; quando cheguei, havia óleo no chão»?",
    "(a) «Ayer nosotros revisamos la bomba y el técnico cambió el sello.» Revisamos coincide com o presente na forma de nosotros; cambió leva acento por ser a forma de él no indefinido de verbo em -ar (habló, revisó). (b) «Ayer hubo una fuga; cuando llegué, había aceite en el suelo.» Hubo fecha a existência como fato; había monta o cenário."
   ],
   [
    "Conte em espanhol: «Eu dormia quando o alarme tocou».",
    "«Dormía cuando sonó la alarma». Cenário em imperfecto (dormía) interrompido pelo fato em indefinido (sonó)."
   ],
   [
    "Complete no perfecto: «Esta semana ___ (nosotros, cambiar) dos sellos y todavía no ___ (yo, terminar) el informe». E reconheça: um colega mexicano diz «Hoy llegué tarde»: o que ele disse, e como soaria na Espanha?",
    "«Esta semana hemos cambiado dos sellos y todavía no he terminado el informe». Período aberto e todavía no pedem perfecto: hemos cambiado, he terminado. «Hoje cheguei tarde»; na Espanha, em geral, «Hoy he llegado tarde»: no uso americano o indefinido cobre o «hoje», e é para reconhecer."
   ],
   [
    "Como se diz «Na sexta vamos alinhar o motor e é preciso bloquear o equipamento»?",
    "«El viernes vamos a alinear el motor y hay que bloquear el equipo». Plano com ir a; obrigação geral com hay que."
   ],
   [
    "Qual é a diferença entre «No tienes que revisar el motor hoy» e «No debes revisar el motor hoy»?",
    "«No tienes que» diz que não há obrigação (pode revisar se quiser); «no debes» é conselho forte ou proibição: não revise hoje."
   ],
   [
    "Como se diz «Onde será que está o chefe? Deve estar na planta» e «Eu gostaria de um café, você poderia me ajudar?» (tú)",
    "«¿Dónde estará el jefe? Estará en la planta». (suposição com futuro simples) e «Me gustaría un café, ¿podrías ayudarme?» (pedido educado com condicional)."
   ],
   [
    "(a) Dê as instruções para tú: «revisa a bomba» e «não toque o eixo». (b) Diga «estou medindo a temperatura e ela continua subindo». (c) Proponha: «vamos revisar o relatório» (há uma alternativa aceitável; justifique a sua). (d) Dê a ordem para terceiro: «que venha o supervisor».",
    "(a) «Revisa la bomba» e «No toques el eje» (negativo de tú com vogal trocada). (b) «Estoy midiendo la temperatura y sigue subiendo», processo com estar + gerúndio e continuidade com seguir + gerúndio. (c) A proposta inclusiva é «Revisemos el informe» ou «Vamos a revisar el informe». (d) A ordem para terceiro usa a fórmula pronta que + subjuntivo: «Que venga el supervisor» (a formação do subjuntivo vem no B1)."
   ]
  ]
 },
 {
  "id": "e30",
  "n": 32,
  "nivel": "B1",
  "titulo": "Pretérito pluscuamperfecto: había hecho",
  "subtitulo": "O passado do passado",
  "objetivo": "Contar o que já tinha acontecido antes de outro momento do passado.",
  "ideia": [
   "O pluscuamperfecto serve para dar um passo atrás dentro de uma história no passado. Se você já está falando de ontem e quer mencionar algo ainda mais antigo, que já estava pronto ou já tinha acontecido antes daquele momento, é esse o tempo: «Cuando llegué, la película ya había empezado» (Quando cheguei, o filme já tinha começado). Em português, ele corresponde a «tinha feito», «tinha chegado», «já tinha terminado».",
   "A estrutura é fixa e fácil: o verbo haber no pretérito imperfecto (había, habías, había, habíamos, habíais, habían) mais o particípio do verbo principal, que não muda nessa construção: había hecho, habíamos llegado, habían revisado. Os particípios irregulares que você já conhece do pretérito perfecto continuam valendo aqui: hecho, visto, puesto, vuelto, abierto, escrito.",
   "Na manutenção, esse tempo é muito útil em relatórios e relatos de falha, porque quase tudo é uma sequência: primeiro a vibração subiu, depois o alarme disparou, depois você chegou. Para dizer o que já tinha acontecido antes da sua chegada, o pluscuamperfecto organiza a ordem dos fatos sem precisar de explicações longas."
  ],
  "quando": {
   "intro": "Use o pluscuamperfecto quando houver dois momentos no passado e você falar do mais antigo:",
   "sinais": [
    "Dois passados na mesma frase: «Cuando llegué (indefinido), ya había terminado (pluscuamperfecto)».",
    "Com ya («já»): «Ya había comido cuando me llamaste».",
    "Com todavía no («ainda não»): «A las ocho todavía no había llegado el autobús».",
    "Para explicar a causa de algo no passado: «Estaba cansado porque había trabajado toda la noche».",
    "Em relatos com cuando + indefinido, para o fato que veio antes dele."
   ]
  },
  "como": {
   "formula": "haber no imperfecto (había, habías, había, habíamos, habíais, habían) + particípio",
   "linhas": [
    [
     "yo / él / ella / usted",
     "había + particípio",
     "Yo ya había salido.",
     "Eu já tinha saído."
    ],
    [
     "tú",
     "habías + particípio",
     "¿Habías visto esta película?",
     "Você já tinha visto este filme?"
    ],
    [
     "nosotros",
     "habíamos + particípio",
     "Habíamos revisado la bomba.",
     "Tínhamos revisado a bomba."
    ],
    [
     "vosotros",
     "habíais + particípio",
     "Habíais llegado tarde.",
     "Vocês tinham chegado tarde."
    ],
    [
     "ellos / ustedes",
     "habían + particípio",
     "Habían cambiado el rodamiento.",
     "Eles tinham trocado o rolamento."
    ]
   ],
   "notas": [
    "O particípio fica invariável: «Ella había salido», «Ellos habían salido» — quem muda é só o había/habían.",
    "Não confunda había (auxiliar do pluscuamperfecto, o verbo que acompanha o particípio) com había de «había mucha gente» (havia muita gente): são o mesmo verbo haber, mas em funções diferentes.",
    "Na fala, o pluscuamperfecto aparece sobretudo quando a ordem dos fatos poderia ficar confusa; se a ordem já está clara com «antes» ou «después», o indefinido também pode aparecer."
   ]
  },
  "exemplos": [
   [
    "Cuando desperté, mi hermano ya había salido.",
    "Quando acordei, meu irmão já tinha saído."
   ],
   [
    "No quise cenar porque ya había comido en casa de Ana.",
    "Não quis jantar porque já tinha comido na casa da Ana."
   ],
   [
    "Ella estaba triste porque había perdido su celular.",
    "Ela estava triste porque tinha perdido o celular."
   ],
   [
    "Nunca había viajado en avión antes de ese día.",
    "Eu nunca tinha viajado de avião antes daquele dia."
   ],
   [
    "Cuando llegamos al cine, la película ya había empezado.",
    "Quando chegamos ao cinema, o filme já tinha começado."
   ],
   [
    "Cuando llegué a la planta, el decantador ya se había detenido.",
    "Quando cheguei à planta, o decanter já tinha parado."
   ],
   [
    "La vibración había subido mucho antes de la alarma.",
    "A vibração tinha subido muito antes do alarme."
   ],
   [
    "El equipo no arrancó porque alguien había cerrado la válvula.",
    "O equipamento não deu partida porque alguém tinha fechado a válvula."
   ],
   [
    "Ya habíamos cambiado el aceite cuando apareció la fuga.",
    "Já tínhamos trocado o óleo quando apareceu o vazamento."
   ],
   [
    "El rodamiento estaba dañado: había trabajado sin grasa durante semanas.",
    "O rolamento estava danificado: tinha trabalhado sem graxa durante semanas."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: pluscuamperfecto × pretérito perfecto × indefinido",
   "texto": "Os três falam do passado, mas cada um olha para um ponto de referência diferente. O indefinido conta o fato concluído (ayer llegué). O perfecto liga o passado ao presente (hoy he llegado tarde). O pluscuamperfecto liga um passado a outro passado, mais recente (cuando llegué, ya había salido).",
   "pares": [
    [
     "Ayer llegué a las ocho.",
     "Ontem cheguei às oito. (fato concluído: indefinido)"
    ],
    [
     "Hoy he llegado a las ocho.",
     "Hoje cheguei às oito. (ligado a hoje: perfecto)"
    ],
    [
     "Cuando llegué, él ya había salido.",
     "Quando cheguei, ele já tinha saído. (antes de outro passado: pluscuamperfecto)"
    ],
    [
     "Había mucha gente en la sala.",
     "Havia muita gente na sala. (existência, não é pluscuamperfecto)"
    ]
   ]
  },
  "erros": [
   [
    "Cuando llegué, él ya ha salido.",
    "Cuando llegué, él ya había salido.",
    "O ponto de referência é passado (llegué), então o fato anterior pede había + particípio, não ha."
   ],
   [
    "Ella había salidas temprano.",
    "Ella había salido temprano.",
    "O particípio não concorda com o sujeito depois de haber: fica salido para todos."
   ],
   [
    "Cuando volví, ella ya había volvido a casa.",
    "Cuando volví, ella ya había vuelto a casa.",
    "O particípio de volver é irregular: vuelto, o mesmo do pretérito perfecto."
   ]
  ],
  "resumo": [
   "Pluscuamperfecto = había/habías/había/habíamos/habíais/habían + particípio.",
   "Significa «tinha feito»: um passado anterior a outro passado.",
   "O particípio não muda: había hecho, habían hecho.",
   "Aparece muito com ya, todavía no e para explicar causas no passado."
  ],
  "treino": [
   [
    "Complete: «Cuando volví a casa, mi madre ya ___ (cocinar) la cena».",
    "«había cocinado». O jantar ficou pronto antes de outro fato passado (volví), por isso pluscuamperfecto: había + cocinado."
   ],
   [
    "Complete: «El motor no arrancó porque el técnico ___ (cerrar) la válvula de entrada».",
    "«había cerrado». O fechamento da válvula aconteceu antes e explica o fato passado «no arrancó»."
   ],
   [
    "Traduza: «Eles já tinham revisado o decanter quando a vibração subiu».",
    "«Ya habían revisado el decantador cuando subió la vibración». Revisar veio primeiro (habían revisado); a subida da vibração é o fato passado de referência (subió)."
   ]
  ]
 },
 {
  "id": "e31",
  "n": 33,
  "nivel": "B1",
  "titulo": "Futuro perfecto e condicional perfecto",
  "subtitulo": "Habré terminado, habría hecho",
  "objetivo": "Falar do que já estará pronto num momento futuro, supor o que já deve ter acontecido (habrá salido) e dizer o que teria acontecido.",
  "ideia": [
   "O futuro perfecto (habré hecho) olha para um momento do futuro e diz que, até lá, algo já estará concluído: «Mañana a esta hora ya habré terminado el informe» (Amanhã a esta hora já terei terminado o relatório). Ele também serve para supor algo sobre o passado recente: «¿Dónde está Juan? Habrá salido ya» (Deve ter saído já).",
   "O condicional perfecto (habría hecho) é o «teria feito» do português: fala de um passado imaginado, que não aconteceu: «Yo habría llamado antes, pero no tenía tu número» (Eu teria ligado antes, mas não tinha seu número). Ele aparece muito em conselhos e arrependimentos sobre o passado: «Habrías debido descansar más».",
   "Os dois seguem o mesmo molde dos tempos compostos: haber conjugado (habré, habrás, habrá… no futuro; habría, habrías, habría… no condicional) mais o particípio invariável. Se você já sabe o futuro simples e o condicional simples, só falta acrescentar o particípio."
  ],
  "quando": {
   "intro": "Futuro perfecto para «já estará feito até lá» e suposições; condicional perfecto para o passado que não foi:",
   "sinais": [
    "Prazo futuro com ya: «El viernes ya habremos entregado el trabajo».",
    "Suposição sobre algo já ocorrido: «Habrá habido un problema en la carretera».",
    "Passado imaginado: «Habría ido a la fiesta, pero estaba enfermo».",
    "Conselho ou crítica sobre o passado: «No habrías debido decir eso».",
    "Com para + data/hora: «Para las seis habré terminado la revisión»."
   ]
  },
  "como": {
   "formula": "haber no futuro (habré…) ou no condicional (habría…) + particípio",
   "linhas": [
    [
     "yo",
     "habré hecho / habría hecho",
     "Para mañana habré terminado.",
     "Para amanhã terei terminado."
    ],
    [
     "tú",
     "habrás hecho / habrías hecho",
     "¿Qué habrás hecho con las llaves?",
     "O que você deve ter feito com as chaves?"
    ],
    [
     "él / ella / usted",
     "habrá hecho / habría hecho",
     "Ella habría venido con gusto.",
     "Ela teria vindo com prazer."
    ],
    [
     "nosotros",
     "habremos hecho / habríamos hecho",
     "Habremos llegado antes de las diez.",
     "Teremos chegado antes das dez."
    ],
    [
     "vosotros",
     "habréis hecho / habríais hecho",
     "Para el viernes habréis terminado.",
     "Até sexta vocês terão terminado. (Espanha)"
    ],
    [
     "ellos / ustedes",
     "habrán hecho / habrían hecho",
     "Habrán cambiado el sensor, supongo.",
     "Devem ter trocado o sensor, imagino."
    ]
   ],
   "notas": [
    "O particípio continua invariável: «Ella habría venido», «Ellos habrían venido».",
    "A suposição com futuro perfecto equivale a «deve ter + particípio» em português: «Habrá salido» = deve ter saído.",
    "«Haber» aqui é só auxiliar; não confunda com «habrá mucha gente» (haverá muita gente), em que habrá indica existência."
   ]
  },
  "exemplos": [
   [
    "Mañana a esta hora ya habré llegado a Madrid.",
    "Amanhã a esta hora já terei chegado a Madri."
   ],
   [
    "¿No está Ana? Habrá salido a comprar pan.",
    "A Ana não está? Deve ter saído para comprar pão."
   ],
   [
    "Yo habría estudiado medicina, pero preferí la ingeniería.",
    "Eu teria estudado medicina, mas preferi engenharia."
   ],
   [
    "Habrías debido avisarme antes de venir.",
    "Você deveria ter me avisado antes de vir."
   ],
   [
    "Para el lunes habremos terminado la mudanza.",
    "Até segunda-feira teremos terminado a mudança."
   ],
   [
    "Para el viernes habremos cambiado los rodamientos del decantador.",
    "Até sexta-feira teremos trocado os rolamentos do decanter."
   ],
   [
    "La vibración bajó de golpe: habrán apagado la bomba de al lado.",
    "A vibração caiu de repente: devem ter desligado a bomba ao lado."
   ],
   [
    "Con más tiempo, habríamos revisado también el eje.",
    "Com mais tempo, teríamos revisado também o eixo."
   ],
   [
    "Con una revisión del espectro, el técnico habría detectado la falla.",
    "Com uma revisão do espectro, o técnico teria detectado a falha."
   ],
   [
    "A las seis ya habré entregado el informe de vibraciones.",
    "Às seis já terei entregado o relatório de vibrações."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: habré hecho × habría hecho × habré de hacer",
   "texto": "Habré hecho projeta uma conclusão futura ou uma suposição (terei feito / deve ter feito). Habría hecho imagina um passado diferente (teria feito). E habré de + infinitivo é uma forma pouco usada de obrigação futura, que você só precisa reconhecer.",
   "pares": [
    [
     "Mañana habré terminado el informe.",
     "Amanhã terei terminado o relatório. (conclusão futura)"
    ],
    [
     "Habrá terminado ya, porque no contesta.",
     "Deve ter terminado já, porque não responde. (suposição)"
    ],
    [
     "Habría terminado antes con tu ayuda.",
     "Eu teria terminado antes com sua ajuda. (passado imaginado)"
    ],
    [
     "Habré de revisar el equipo mañana.",
     "Terei de revisar o equipamento amanhã. (obrigação futura, pouco usada: reconhecer)"
    ]
   ]
  },
  "erros": [
   [
    "Yo habría terminado mañana a esta hora. (para afirmar o prazo, sem condição)",
    "Yo habré terminado mañana a esta hora.",
    "Para «já estará pronto amanhã», o tempo é o futuro perfecto habré, não o condicional habría. Com condição expressa, habría terminado é possível: Yo habría terminado mañana a esta hora si no hubiera surgido este problema (hubiera + particípio é forma pronta aqui; o subjuntivo pluscuamperfecto vem no B2)."
   ],
   [
    "Ella habría venida a la reunión.",
    "Ella habría venido a la reunión.",
    "Depois de haber, o particípio não concorda: venido para todos."
   ],
   [
    "Habrá mucha gente hecho la fila.",
    "Habrá mucha gente haciendo fila.",
    "Habrá de existência («haverá») não se mistura com particípio desse jeito; para a ação em curso usa-se o gerúndio haciendo."
   ]
  ],
  "resumo": [
   "Futuro perfecto: habré/habrás/habrá/habremos/habréis/habrán + particípio = «terei feito».",
   "Também supõe o passado: «Habrá salido» = deve ter saído.",
   "Condicional perfecto: habría/habrías/habría/habríamos/habríais/habrían + particípio = «teria feito».",
   "Nos dois, o particípio fica invariável."
  ],
  "treino": [
   [
    "Complete: «Para las ocho ya ___ (terminar) la revisión, te llamo después».",
    "«habré terminado». É uma conclusão projetada para um momento futuro (para las ocho): futuro perfecto."
   ],
   [
    "Complete: «Yo ___ (venir) a la cena, pero estaba enfermo».",
    "«habría venido». É um passado imaginado que não aconteceu: condicional perfecto."
   ],
   [
    "Traduza: «Devem ter trocado o sensor, porque a leitura voltou ao normal».",
    "«Habrán cambiado el sensor, porque la lectura volvió a la normalidad». A suposição sobre o passado usa o futuro perfecto habrán cambiado."
   ]
  ]
 },
 {
  "id": "e32",
  "n": 34,
  "nivel": "B1",
  "titulo": "Subjuntivo presente: formação e irregulares",
  "subtitulo": "Hable, coma, viva; sea, vaya, sepa",
  "objetivo": "Formar o subjuntivo presente de verbos regulares e dos irregulares essenciais.",
  "ideia": [
   "O indicativo é o modo dos fatos afirmados (o presente, os passados e o futuro que você já viu). O subjuntivo é o modo do que não é fato garantido: desejos, dúvidas, emoções, pedidos e hipóteses. Em português você já usa esse modo sem perceber («quero que você venha», «talvez ele esteja»). Em espanhol ele é muito frequente e aparece quase sempre depois de que: «Quiero que vengas», «Espero que estés bien». Nesta lição você aprende a forma; os usos vêm nas duas lições seguintes.",
   "A formação regular troca as vogais do presente: verbos em -ar ganham e (hable, hables, hable, hablemos, habléis, hablen) e verbos em -er/-ir ganham a (coma, comas, coma…; viva, vivas, viva…). O ponto de partida prático é a forma yo do presente: tengo → tenga, conozco → conozca, salgo → salga, digo → diga. Quem sabe o presente irregular já sabe quase todo o subjuntivo.",
   "Restam poucos irregulares de verdade, que vale memorizar: ser → sea, ir → vaya, saber → sepa, dar → dé, estar → esté e haber → haya. Também há ajustes de ortografia para manter o som: buscar → busque, llegar → llegue, empezar → empiece."
  ],
  "quando": {
   "intro": "Nesta lição, o foco é reconhecer e formar; os contextos de uso são aprofundados logo depois:",
   "sinais": [
    "Depois de quiero que, espero que, es importante que (desejo e avaliação).",
    "Depois de no creo que (dúvida).",
    "Depois de cuando falando do futuro: «Cuando llegues, avísame».",
    "Em pedidos com que: «Que te mejores pronto».",
    "Com ojalá: «Ojalá llueva mañana»."
   ]
  },
  "como": {
   "formula": "yo do presente sem o -o + vogal trocada (-ar → e; -er/-ir → a)",
   "linhas": [
    [
     "hablar (-ar)",
     "hable, hables, hable, hablemos, habléis, hablen",
     "Espero que hables con él.",
     "Espero que você fale com ele."
    ],
    [
     "comer (-er)",
     "coma, comas, coma, comamos, comáis, coman",
     "Quiero que comas bien.",
     "Quero que você coma bem."
    ],
    [
     "vivir (-ir)",
     "viva, vivas, viva, vivamos, viváis, vivan",
     "Ojalá vivas muchos años.",
     "Tomara que você viva muitos anos."
    ],
    [
     "tener (yo tengo)",
     "tenga, tengas, tenga, tengamos, tengáis, tengan",
     "Es importante que tengas cuidado.",
     "É importante que você tenha cuidado."
    ],
    [
     "ser / ir / saber",
     "sea / vaya / sepa",
     "Espero que sea verdad.",
     "Espero que seja verdade."
    ],
    [
     "dar / estar / haber",
     "dé / esté / haya",
     "Ojalá haya tiempo.",
     "Tomara que haja tempo."
    ]
   ],
   "notas": [
    "Verbos com mudança vocálica mantêm a mudança em parte das formas: pensar → piense, pienses, piense, pensemos, penséis, piensen; dormir → duerma, durmamos; pedir → pida, pidamos. Atenção ao contraste: em -ar/-er, nosotros/vosotros voltam ao radical normal (pensemos, penséis; volvamos); em -ir com mudança, nosotros/vosotros também mudam: durmamos, durmáis; pidamos, pidáis; prefiramos, sintamos.",
    "Ajustes de escrita: c → qu (buscar → busque), g → gu (llegar → llegue), z → c (empezar → empiece), g → j antes de a (proteger → proteja, escoger → escoja; no presente, yo protejo) e a família -zco (conocer → conozca, parecer → parezca, producir → produzca).",
    "A forma dé leva tilde (o acento agudo do espanhol, ´) para se distinguir da preposição de; esté também é acentuada.",
    "É esta a forma que você já usou no imperativo: hable usted, no hables, revisemos e que venga são o subjuntivo presente; só o tú afirmativo (habla) e o vosotros afirmativo (hablad) têm forma própria."
   ]
  },
  "exemplos": [
   [
    "Espero que tengas un buen viaje.",
    "Espero que você tenha uma boa viagem."
   ],
   [
    "Quiero que vengas a cenar el sábado.",
    "Quero que você venha jantar no sábado."
   ],
   [
    "Ojalá haga sol mañana.",
    "Tomara que faça sol amanhã."
   ],
   [
    "Es importante que duermas bien.",
    "É importante que você durma bem."
   ],
   [
    "No creo que sea tan difícil.",
    "Não acho que seja tão difícil."
   ],
   [
    "Quiero que revises la vibración del motor antes del arranque.",
    "Quero que você revise a vibração do motor antes da partida."
   ],
   [
    "Es importante que el decantador trabaje sin vibraciones altas.",
    "É importante que o decanter trabalhe sem vibrações altas."
   ],
   [
    "Espero que el rodamiento nuevo llegue esta semana.",
    "Espero que o rolamento novo chegue esta semana."
   ],
   [
    "No creo que la fuga sea del sello mecánico.",
    "Não acho que o vazamento seja do selo mecânico."
   ],
   [
    "Ojalá haya grasa suficiente para el turno de noche.",
    "Tomara que haja graxa suficiente para o turno da noite."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: presente do indicativo × subjuntivo presente",
   "texto": "O indicativo afirma fatos (él viene = ele vem); o subjuntivo apresenta a ação como desejada, duvidosa ou dependente de outra (quiero que venga = quero que venha). As terminações trocam a vogal, e é isso que marca a diferença na maioria dos verbos.",
   "pares": [
    [
     "Él habla español.",
     "Ele fala espanhol. (fato: indicativo)"
    ],
    [
     "Quiero que él hable español.",
     "Quero que ele fale espanhol. (desejo: subjuntivo)"
    ],
    [
     "Ella tiene tiempo.",
     "Ela tem tempo. (fato)"
    ],
    [
     "Espero que ella tenga tiempo.",
     "Espero que ela tenha tempo. (desejo)"
    ]
   ]
  },
  "erros": [
   [
    "Quiero que tú vienes mañana.",
    "Quiero que tú vengas mañana.",
    "Depois de quiero que, o verbo vai para o subjuntivo: vengas, da forma yo vengo."
   ],
   [
    "Espero que sea verdad y que estás bien.",
    "Espero que sea verdad y que estés bien.",
    "Estar é irregular no subjuntivo: esté, estés, esté."
   ],
   [
    "Ojalá haiga tiempo para todo.",
    "Ojalá haya tiempo para todo.",
    "A forma correta de haber no subjuntivo é haya; haiga é um erro comum que você deve evitar."
   ]
  ],
  "resumo": [
   "-ar troca para e (hable); -er/-ir trocam para a (coma, viva).",
   "Parta do yo do presente: tengo → tenga, conozco → conozca, digo → diga.",
   "Irregulares para memorizar: sea, vaya, sepa, dé, esté, haya.",
   "Ortografia: busque, llegue, empiece mantêm o som do infinitivo."
  ],
  "treino": [
   [
    "Forme o subjuntivo de salir na frase: «Espero que ___ temprano mañana» (tú).",
    "«salgas». O yo do presente é salgo; trocando o -o por -a: salga, salgas."
   ],
   [
    "Complete: «Quiero que usted ___ (ser) puntual y que ___ (estar) tranquilo». E complete (usted): «Espero que usted ___ (ir) bien y que ___ (saber) la respuesta; ojalá ___ (haber) tiempo». E complete: «Espero que usted me ___ el informe hoy» (dar).",
    "«sea» e «esté». Ser e estar são irregulares no subjuntivo: sea e esté (com tilde). «vaya», «sepa» e «haya»: irregulares do subjuntivo presente. «dé»: dar é irregular no subjuntivo (dé, des, dé…), com tilde para não confundir com a preposição de."
   ],
   [
    "Complete: «Es importante que nosotros ___ (llegar) a tiempo a la planta».",
    "«lleguemos». Llegar vira llegue/lleguemos, com gu para manter o som do g antes do e."
   ]
  ]
 },
 {
  "id": "e33",
  "n": 35,
  "nivel": "B1",
  "titulo": "Subjuntivo I: desejo, emoção, dúvida, avaliação e influência",
  "subtitulo": "Quiero que, espero que, es importante que, no creo que",
  "objetivo": "Usar o subjuntivo depois de verbos e expressões de desejo, emoção, dúvida, avaliação e influência.",
  "ideia": [
   "Quando duas pessoas diferentes aparecem na frase e a primeira deseja, pede, duvida ou avalia a ação da segunda, o espanhol usa que + subjuntivo: «Quiero que vengas», «Me alegra que estés aquí», «No creo que sea verdad». A lógica é que a ação depois do que não é um fato afirmado por quem fala: é algo querido, temido ou posto em dúvida.",
   "Se a pessoa é a mesma, em geral não há que nem subjuntivo: usa-se o infinitivo. «Quiero salir» (eu quero sair), mas «Quiero que salgas» (quero que você saia). Essa troca de sujeito é o sinal mais confiável para decidir.",
   "Com verbos de opinião e certeza, o indicativo volta: «Creo que viene», «Es verdad que tiene razón», «Estoy seguro de que llega hoy». Ao negar ou duvidar, o subjuntivo entra: «No creo que venga», «No es verdad que tenga razón», «Dudo que llegue hoy». A diferença entre creo que e no creo que é um dos contrastes mais cobrados e mais úteis do espanhol."
  ],
  "quando": {
   "intro": "Use que + subjuntivo nestes contextos, com sujeitos diferentes:",
   "sinais": [
    "Desejo, pedido e influência: quiero que, espero que, prefiero que, te pido que, te aconsejo que, te prohíbo que, te permito que.",
    "Emoção: me alegra que, me preocupa que, siento que (lamentar), temo que.",
    "Avaliação impessoal: es importante que, es necesario que, es mejor que, es una lástima que.",
    "Dúvida e negação de crença: no creo que, dudo que, no es verdad que, no estoy seguro de que.",
    "Probabilidade duvidosa: es posible que, es probable que (em geral com subjuntivo)."
   ]
  },
  "como": {
   "formula": "expressão de desejo/emoção/dúvida/avaliação/influência + que + subjuntivo",
   "linhas": [
    [
     "quiero / espero que",
     "que + subjuntivo",
     "Espero que llegues bien.",
     "Espero que você chegue bem."
    ],
    [
     "me alegra / me preocupa que",
     "que + subjuntivo",
     "Me preocupa que duermas poco.",
     "Me preocupa que você durma pouco."
    ],
    [
     "es importante / necesario que",
     "que + subjuntivo",
     "Es necesario que revisemos el equipo.",
     "É necessário que revisemos o equipamento."
    ],
    [
     "no creo / dudo que",
     "que + subjuntivo",
     "Dudo que venga hoy.",
     "Duvido que venha hoje."
    ],
    [
     "creo / es verdad que",
     "que + indicativo",
     "Creo que viene hoy.",
     "Acho que vem hoje."
    ],
    [
     "pedir / prohibir / aconsejar que",
     "que + subjuntivo",
     "Te pido que revises la bomba; te aconsejo que descanses.",
     "Peço que você revise a bomba; aconselho você a descansar."
    ]
   ],
   "notas": [
    "Mesmo sujeito, infinitivo: «Espero llegar temprano» (eu espero chegar), «Espero que llegues temprano» (espero que você chegue).",
    "«Siento que» com subjuntivo significa lamentar («Siento que no puedas venir»); com indicativo, sentir/perceber («Siento que algo va mal»).",
    "«Quizás» e «tal vez» aceitam indicativo quando a possibilidade é vista como mais real e subjuntivo quando é mais duvidosa; no nível atual, prefira o subjuntivo com essas palavras."
   ]
  },
  "exemplos": [
   [
    "Quiero que me llames esta noche.",
    "Quero que você me ligue esta noite."
   ],
   [
    "Me alegra que estés mejor de salud.",
    "Fico feliz por você estar melhor de saúde."
   ],
   [
    "Es importante que los niños duerman temprano.",
    "É importante que as crianças durmam cedo."
   ],
   [
    "No creo que el restaurante esté abierto hoy.",
    "Não acho que o restaurante esteja aberto hoje."
   ],
   [
    "Te aconsejo que descanses y te prohíbo que fumes aquí.",
    "Aconselho você a descansar e proíbo você de fumar aqui."
   ],
   [
    "Quiero que midas la vibración antes de parar el decantador.",
    "Quero que você meça a vibração antes de parar o decanter."
   ],
   [
    "Me preocupa que la temperatura del rodamiento siga subiendo.",
    "Me preocupa que a temperatura do rolamento continue subindo."
   ],
   [
    "Es necesario que revisemos el sello mecánico esta semana.",
    "É necessário que revisemos o selo mecânico esta semana."
   ],
   [
    "Dudo que la fuga venga de la bomba; parece del eje.",
    "Duvido que o vazamento venha da bomba; parece do eixo."
   ],
   [
    "Es mejor que apaguemos el equipo antes de abrir la tapa.",
    "É melhor desligarmos o equipamento antes de abrir a tampa."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: creo que × no creo que; quiero × quiero que",
   "texto": "Afirmar uma crença pede indicativo; negar ou duvidar pede subjuntivo. E querer a própria ação usa infinitivo, enquanto querer a ação de outro usa que + subjuntivo.",
   "pares": [
    [
     "Creo que Ana viene mañana.",
     "Acho que a Ana vem amanhã. (crença afirmada: indicativo)"
    ],
    [
     "No creo que Ana venga mañana.",
     "Não acho que a Ana venha amanhã. (crença negada: subjuntivo)"
    ],
    [
     "Quiero salir temprano.",
     "Quero sair cedo. (mesmo sujeito: infinitivo)"
    ],
    [
     "Quiero que salgas temprano.",
     "Quero que você saia cedo. (sujeitos diferentes: subjuntivo)"
    ]
   ]
  },
  "erros": [
   [
    "Quiero que yo salgo temprano.",
    "Quiero salir temprano.",
    "Com o mesmo sujeito, a forma neutra usa o infinitivo, sem que: quiero salir. Com ênfase ou contraste no sujeito, também é possível o subjuntivo: quiero que yo salga temprano, no tú."
   ],
   [
    "No creo que él tiene razón.",
    "No creo que él tenga razón.",
    "Depois de no creo que, o verbo vai para o subjuntivo: tenga."
   ],
   [
    "Es importante que tú descansas bien.",
    "Es importante que tú descanses bien.",
    "Avaliação impessoal (es importante que) pede subjuntivo: descanses."
   ]
  ],
  "resumo": [
   "Desejo, pedido/influência (pedir, prohibir, aconsejar que), emoção, dúvida e avaliação + que + subjuntivo, com sujeitos diferentes.",
   "Mesmo sujeito: infinitivo (quiero salir).",
   "Creo que / es verdad que + indicativo; no creo que / dudo que + subjuntivo.",
   "Es importante/necesario/mejor que + subjuntivo."
  ],
  "treino": [
   [
    "Complete: «Espero que ustedes ___ (llegar) bien a la planta». E complete: «Es importante que nosotros ___ (usar) guantes».",
    "«lleguen». Esperar a ação de outros pede que + subjuntivo, e llegar vira llegue/lleguen. «usemos»: es importante que avalia e pede subjuntivo: usemos."
   ],
   [
    "Escolha e justifique: «Creo que el motor (tiene / tenga) un problema».",
    "«tiene». Creo que afirma uma crença, então o verbo fica no indicativo."
   ],
   [
    "Traduza: «Me preocupa que a vibração continue subindo» e «Peço que você revise a bomba» (tú).",
    "«Me preocupa que la vibración siga subiendo». Emoção (me preocupa que) pede subjuntivo: siga, de seguir. Pedido/influência também: Te pido que revises la bomba."
   ]
  ]
 },
 {
  "id": "e34",
  "n": 36,
  "nivel": "B1",
  "titulo": "Subjuntivo II: quando, finalidade e ojalá",
  "subtitulo": "Cuando, hasta que, antes de que, para que, sin que, aunque, ojalá",
  "objetivo": "Usar o subjuntivo em orações de tempo futuro, finalidade, condição e concessão — oração é cada parte da frase com seu verbo, ligada por conjunções (palavras como cuando, para que e antes de que) — e em desejos com ojalá.",
  "ideia": [
   "Com quando falando de algo que ainda vai acontecer, o espanhol usa subjuntivo, mesmo que o português use futuro do subjuntivo («quando você chegar»): «Cuando llegues, llámame». Se o cuando fala de um hábito ou de um fato passado, volta o indicativo: «Cuando llego a casa, ceno» (hábito), «Cuando llegué, cené» (passado). O mesmo vale para hasta que, en cuanto (assim que) e después de que (depois que) referidos ao futuro — en cuanto e después de que voltam nas temporais avançadas.",
   "Algumas conjunções pedem subjuntivo de forma estável: antes de que (antes que), para que (para que, finalidade), sin que (sem que), a menos que (a menos que), en caso de que (caso) e con tal de que / siempre que (desde que). Nelas, a ação depois do que é projetada, não um fato confirmado: «Te lo explico para que lo entiendas», «Hazlo sin que nadie se entere».",
   "«Aunque» (embora/mesmo que) alterna: com fato conhecido, indicativo («Aunque llueve, salgo» = embora esteja chovendo, saio (fato: em espanhol, indicativo llueve; o português «embora» usa subjuntivo, esteja)); com hipótese, subjuntivo («Aunque llueva, saldré» = mesmo que chova, sairei). E «ojalá» (tomara que) pede subjuntivo: «Ojalá tengas suerte», «Ojalá no llueva»."
  ],
  "quando": {
   "intro": "Subjuntivo nestas conjunções, com atenção ao tempo de referência:",
   "sinais": [
    "Cuando / hasta que / en cuanto + futuro projetado: «Cuando termine, te aviso».",
    "Antes de que: «Llámame antes de que salga el autobús».",
    "Para que (finalidade, sujeitos diferentes): «Habla despacio para que te entienda».",
    "Sin que: «Hazlo sin que nadie se entere».",
    "Hipótese e desejo: aunque + subjuntivo («Aunque sea caro, lo compro») e ojalá + subjuntivo («Ojalá sea verdad»).",
    "Condição com subjuntivo: a menos que, en caso de que, con tal de que, siempre que (desde que) — «No salgo a menos que deje de llover»."
   ]
  },
  "como": {
   "formula": "conjunção + subjuntivo (quando a ação é futura, projetada ou hipotética)",
   "linhas": [
    [
     "cuando + futuro",
     "cuando + subjuntivo presente",
     "Cuando llegues, avísame.",
     "Quando você chegar, me avise."
    ],
    [
     "antes de que",
     "antes de que + subjuntivo",
     "Come algo antes de que salga el autobús.",
     "Coma algo antes de o ônibus sair."
    ],
    [
     "para que",
     "para que + subjuntivo",
     "Te dejo la llave para que entres.",
     "Deixo a chave para você entrar."
    ],
    [
     "aunque (hipótese)",
     "aunque + subjuntivo",
     "Aunque llueva, iremos.",
     "Mesmo que chova, iremos."
    ],
    [
     "ojalá",
     "ojalá + subjuntivo",
     "Ojalá tengas un buen día.",
     "Tomara que você tenha um bom dia."
    ],
    [
     "sin que",
     "sin que + subjuntivo",
     "Entra sin que te vean.",
     "Entre sem que vejam você."
    ]
   ],
   "notas": [
    "Finalidade com o mesmo sujeito usa para + infinitivo: «Estudio para aprender»; com sujeitos diferentes, para que + subjuntivo: «Te lo explico para que aprendas».",
    "Antes de + infinitivo quando o sujeito é o mesmo: «Antes de salir, apaga la luz». Antes de que + subjuntivo também pode aparecer com o mesmo sujeito («antes de que salgas»), mas com o mesmo sujeito o preferido é antes de + infinitivo («antes de salir»).",
    "«Hasta que» com fato passado usa indicativo: «Esperé hasta que llegó».",
    "Condicionais com subjuntivo: a menos que (a menos que: «No salgo a menos que deje de llover»), en caso de que (caso: «En caso de que llueva, quédate»), con tal de que (desde que: «Te ayudo con tal de que me ayudes») e siempre que no sentido de «desde que» («Siempre que llegues temprano, entras»). Todas pedem subjuntivo."
   ]
  },
  "exemplos": [
   [
    "Cuando termines de estudiar, salimos a caminar.",
    "Quando você terminar de estudar, saímos para caminhar."
   ],
   [
    "Te llamo en cuanto llegue al hotel.",
    "Ligo para você assim que eu chegar ao hotel."
   ],
   [
    "Habla más despacio para que te entienda.",
    "Fale mais devagar para que eu entenda você."
   ],
   [
    "No arranques sin que el supervisor lo autorice.",
    "Não dê a partida sem que o supervisor autorize."
   ],
   [
    "Ojalá no haya tráfico en la carretera.",
    "Tomara que não haja trânsito na estrada."
   ],
   [
    "Cuando baje la vibración, volvemos a arrancar el decantador.",
    "Quando a vibração baixar, voltamos a dar a partida no decanter."
   ],
   [
    "No abras la tapa hasta que el tambor se detenga por completo.",
    "Não abra a tampa até que o tambor pare por completo."
   ],
   [
    "No arrancamos a menos que el supervisor lo autorice; en caso de que llueva, cubrimos el motor.",
    "Não damos a partida a menos que o supervisor autorize; caso chova, cobrimos o motor."
   ],
   [
    "Antes de que arranque la bomba, revisa el nivel de aceite.",
    "Antes que a bomba dê a partida, revise o nível de óleo."
   ],
   [
    "Ojalá el viaje dure poco.",
    "Tomara que a viagem dure pouco."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: cuando de hábito/passado × cuando de futuro",
   "texto": "A mesma palavra cuando muda de modo conforme o tempo: hábito e passado são fatos (indicativo); futuro é projeção (subjuntivo).",
   "pares": [
    [
     "Cuando llego a casa, ceno.",
     "Quando chego em casa, janto. (hábito: indicativo)"
    ],
    [
     "Cuando llegué a casa, cené.",
     "Quando cheguei em casa, jantei. (passado: indicativo)"
    ],
    [
     "Cuando llegue a casa, cenaré.",
     "Quando eu chegar a casa, jantarei. (futuro: subjuntivo)"
    ],
    [
     "Aunque está lloviendo, salgo.",
     "Embora esteja chovendo, saio. (fato conhecido: em espanhol, indicativo; o português «embora» usa subjuntivo, esteja)"
    ]
   ]
  },
  "erros": [
   [
    "Cuando llegarás a casa, llámame.",
    "Cuando llegues a casa, llámame.",
    "Depois de cuando referido ao futuro, não se usa o futuro simples: usa-se o subjuntivo presente llegues."
   ],
   [
    "Te lo explico para que tú entiendes.",
    "Te lo explico para que tú entiendas.",
    "Para que pede subjuntivo: entiendas."
   ],
   [
    "Ojalá tienes suerte en el examen.",
    "Ojalá tengas suerte en el examen.",
    "Ojalá pede subjuntivo: tengas."
   ]
  ],
  "resumo": [
   "Cuando/hasta que/en cuanto + subjuntivo quando a ação é futura.",
   "Antes de que, para que, sin que, a menos que, en caso de que, con tal de que e siempre que (desde que) pedem subjuntivo; mesmo sujeito pode usar infinitivo com antes de/para.",
   "Aunque + indicativo para fato conhecido; aunque + subjuntivo para hipótese.",
   "Ojalá + subjuntivo presente expressa desejo sobre o presente/futuro."
  ],
  "treino": [
   [
    "(a) Complete: «Cuando yo ___ (terminar) el turno, te llamo». (b) Complete: «En caso de que ___ (llover), quédate en casa». (c) Complete: «Antes de que ___ (llegar) el jefe, terminamos» e exclame «Tomara que chova amanhã!».",
    "(a) «termine». Cuando referido ao futuro pede subjuntivo presente: termine (yo). (b) «llueva»: en caso de que pede subjuntivo, porque a chuva é hipótese. (c) «llegue»: antes de que pede subjuntivo. Desejo: «¡Ojalá llueva mañana!», ojalá + subjuntivo presente para desejo possível."
   ],
   [
    "Complete: «No arranques el decantador hasta que yo te ___ (avisar)».",
    "«avise». Hasta que com ação futura projetada pede subjuntivo: avise."
   ],
   [
    "(a) Traduza: «Deixo a chave para que você entre» (tú) e «Não dê a partida sem que o supervisor autorize». (b) Traduza: «Te ajudo desde que você me ajude; mesmo que chova, saímos» (tú). (c) Complete a condição: «Siempre que ___ temprano, entras» (llegar, tú).",
    "(a) «Te dejo la llave para que entres». Finalidade com sujeitos diferentes: para que + subjuntivo entres. E sin que + subjuntivo: No arranques sin que el supervisor lo autorice. (b) «Te ayudo con tal de que me ayudes; aunque llueva, salimos»: con tal de que e aunque de hipótese pedem subjuntivo. (c) «llegues»: siempre que de condição («desde que») pede subjuntivo; não confunda com desde que de tempo decorrido, das temporais avançadas."
   ]
  ]
 },
 {
  "id": "e35",
  "n": 37,
  "nivel": "B1",
  "titulo": "Condicionais com si: reais e irreais no presente",
  "subtitulo": "Si tengo…, si tuviera… haría",
  "objetivo": "Formar condicionais reais e irreais de presente e o subjuntivo imperfecto.",
  "ideia": [
   "As frases com si (se) têm dois tipos principais neste nível. Na condicional real, a condição é possível: si + presente do indicativo, e o resultado no presente, futuro ou imperativo: «Si tengo tiempo, te ayudo», «Si llueve mañana, no iremos», «Si vienes, trae el informe». Repare: depois do si real não vai futuro nem condicional. O condicional também pode aparecer no resultado como atenuação (suavização do pedido ou da afirmação) ou hipótese sobre a consequência, mesmo com a condição aberta: «Si tengo tiempo, te ayudaría»; «Si me lo permites, te diría una cosa». Isso não muda a regra da oração com si: depois de si, na condição real, não vai futuro nem condicional.",
   "Na condicional irreal de presente, a condição é imaginada, contrária à realidade de agora: si + subjuntivo imperfecto, e o resultado no condicional simples: «Si tuviera tiempo, te ayudaría» (mas não tenho), «Si yo fuera tú, descansaría». É aqui que entra o subjuntivo imperfecto, cuja formação é o assunto prático desta lição; os outros usos dele vêm mais adiante no curso.",
   "A formação parte da terceira pessoa do plural do pretérito indefinido, trocando -ron por -ra: hablaron → hablara, comieron → comiera, tuvieron → tuviera, fueron → fuera, dijeron → dijera. As terminações são -ra, -ras, -ra, -ramos (com tilde: habláramos), -rais, -ran. Existe também a variante em -se (hablase), comum na Espanha escrita; reconheça-a, mas produza a forma em -ra."
  ],
  "quando": {
   "intro": "Escolha o tipo conforme a condição seja possível ou imaginada:",
   "sinais": [
    "Condição possível: si + presente → presente/futuro/imperativo.",
    "Condição imaginada agora: si + subjuntivo imperfecto → condicional simples.",
    "Conselho clássico: «Si yo fuera tú, …» (se eu fosse você).",
    "Pergunta irreal: «¿Qué harías si tuvieras más tiempo?».",
    "Resultado irreal também pode vir primeiro: «Te ayudaría si tuviera tiempo»."
   ]
  },
  "como": {
   "formula": "si + presente → presente/futuro/imperativo | si + subjuntivo imperfecto → condicional simples",
   "linhas": [
    [
     "real",
     "si + presente, futuro",
     "Si estudias, aprobarás.",
     "Se você estudar, vai passar."
    ],
    [
     "real",
     "si + presente, imperativo",
     "Si vienes, trae pan.",
     "Se você vier, traga pão."
    ],
    [
     "irreal",
     "si + subjuntivo imperfecto, condicional",
     "Si tuviera dinero, viajaría.",
     "Se eu tivesse dinheiro, viajaria."
    ],
    [
     "hablar → hablaron",
     "hablara, hablaras, hablara, habláramos, hablarais, hablaran",
     "Si hablaras más despacio, te entendería.",
     "Se você falasse mais devagar, eu entenderia você."
    ],
    [
     "tener → tuvieron",
     "tuviera, tuvieras, tuviera, tuviéramos, tuvierais, tuvieran",
     "Si tuviéramos tiempo, iríamos.",
     "Se tivéssemos tempo, iríamos."
    ],
    [
     "ser/ir → fueron",
     "fuera, fueras, fuera, fuéramos, fuerais, fueran",
     "Si yo fuera tú, descansaría.",
     "Se eu fosse você, descansaria."
    ]
   ],
   "notas": [
    "Depois de si, não use condicional nem futuro: nada de «si tendría» ou «si vendrás» na condicional padrão.",
    "A forma de nosotros leva tilde: habláramos, tuviéramos, fuéramos.",
    "«Si» sem tilde é o «se» condicional; «sí» com tilde significa «sim» ou «si mesmo»."
   ]
  },
  "exemplos": [
   [
    "Si hace sol mañana, iremos a la playa.",
    "Se fizer sol amanhã, iremos à praia."
   ],
   [
    "Si tienes hambre, hay comida en la cocina.",
    "Se você estiver com fome, há comida na cozinha."
   ],
   [
    "Si yo tuviera un coche, te llevaría al aeropuerto.",
    "Se eu tivesse um carro, levaria você ao aeroporto."
   ],
   [
    "Si viviera cerca, vendría a verte todos los días.",
    "Se eu morasse perto, viria ver você todos os dias."
   ],
   [
    "Si supiera la respuesta, te la diría.",
    "Se eu soubesse a resposta, diria a você."
   ],
   [
    "Si la vibración sube de nuevo, paramos el decantador.",
    "Se a vibração subir de novo, paramos o decanter."
   ],
   [
    "Si el rodamiento estuviera bien, no haría ese ruido.",
    "Se o rolamento estivesse bom, não faria esse ruído."
   ],
   [
    "Si tuviéramos un sensor de repuesto, lo cambiaríamos hoy.",
    "Se tivéssemos um sensor de reposição, trocaríamos hoje."
   ],
   [
    "Si el aceite está negro, hay que cambiarlo.",
    "Se o óleo está preto, é preciso trocá-lo."
   ],
   [
    "Si yo fuera el supervisor, revisaría el eje esta semana.",
    "Se eu fosse o supervisor, revisaria o eixo esta semana."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: si real × si irreal",
   "texto": "A diferença está na realidade da condição: possível (presente do indicativo) ou imaginada (subjuntivo imperfecto). O resultado acompanha: futuro/presente no real, condicional no irreal.",
   "pares": [
    [
     "Si tengo tiempo, te ayudo.",
     "Se eu tiver tempo, ajudo você. (possível)"
    ],
    [
     "Si tuviera tiempo, te ayudaría.",
     "Se eu tivesse tempo, ajudaria você. (imaginado: não tenho)"
    ],
    [
     "Si viene Ana, cenamos juntos.",
     "Se a Ana vier, jantamos juntos. (possível)"
    ],
    [
     "Si viniera Ana, cenaríamos juntos.",
     "Se a Ana viesse, jantaríamos juntos. (improvável/imaginado)"
    ]
   ]
  },
  "erros": [
   [
    "Si tendría tiempo, te ayudaría.",
    "Si tuviera tiempo, te ayudaría.",
    "Depois de si irreal vai o subjuntivo imperfecto tuviera, não o condicional tendría."
   ],
   [
    "Si vendrás mañana, trae el informe.",
    "Si vienes mañana, trae el informe.",
    "Depois de si real vai o presente vienes, mesmo falando do futuro."
   ],
   [
    "Si yo era tú, descansaría.",
    "Si yo fuera tú, descansaría.",
    "Na condicional irreal usa-se fuera (subjuntivo imperfecto de ser), não era."
   ]
  ],
  "resumo": [
   "Real: si + presente → presente, futuro ou imperativo (e condicional no resultado, como atenuação (suavização): Si tengo tiempo, te ayudaría).",
   "Irreal de presente: si + subjuntivo imperfecto → condicional simples.",
   "Subjuntivo imperfecto: ellos do indefinido sem -ron + -ra (hablaron → hablara; em nosotros, tilde na vogal tônica antes de -ramos: habláramos).",
   "Na oração condicional com si (condição), não vão futuro nem condicional; o si que introduz pergunta relatada é outro caso e admite os dois (preguntó si vendría = perguntou se viria; o relato vem mais adiante)."
  ],
  "treino": [
   [
    "Complete: «Si ___ (tener, tú) tiempo mañana, te ayudo con la mudanza».",
    "«tienes». É uma condição possível sobre amanhã: si + presente tienes, resultado no presente."
   ],
   [
    "Complete: «Si yo ___ (ser) tú, hablaría con el jefe hoy».",
    "«fuera». Conselho irreal clássico: si + subjuntivo imperfecto fuera, resultado no condicional hablaría."
   ],
   [
    "Traduza: «Se tivéssemos graxa, lubrificaríamos o rolamento agora».",
    "«Si tuviéramos grasa, lubricaríamos el rodamiento ahora». Condição imaginada: tuviéramos (de tuvieron) + condicional lubricaríamos."
   ]
  ]
 },
 {
  "id": "e36",
  "n": 38,
  "nivel": "B1",
  "titulo": "Voz passiva, passiva reflexa e se impessoal",
  "subtitulo": "Fue construido, se vende, se trabaja",
  "objetivo": "Falar de ações sem destacar quem as faz, com ser + particípio, com a passiva reflexa e com o se impessoal.",
  "ideia": [
   "A voz passiva com ser + particípio destaca o objeto e pode mencionar o agente com por: «La casa fue construida en 1990», «El informe fue revisado por el supervisor». O particípio concorda com o sujeito (construida, revisados) e quem muda de tempo é o ser. Em espanhol do dia a dia, essa passiva aparece mais em textos formais, notícias e relatórios do que na conversa.",
   "Na conversa, quem domina é a passiva com se (em espanhol, pasiva refleja; em português, a passiva sintética/pronominal: vendem-se casas) — neste curso, «passiva reflexa» é o nome curto dessa construção: «Se vende pan», «Se venden casas», «Se revisó el equipo». O verbo concorda com a coisa vendida/revisada, e o agente fica de fora. É a forma natural de placas, avisos e instruções: «Se alquila», «Se busca técnico».",
   "Parente próxima é a construção impessoal com se, usada com verbos intransitivos (que não levam objeto: trabajar, vivir) ou com pessoas precedidas de a: «Aquí se trabaja mucho», «Se vive bien en esta ciudad», «Se busca a un técnico con experiencia». Nesse caso o verbo fica no singular, porque não há sujeito com que concordar."
  ],
  "quando": {
   "intro": "Escolha conforme o registro (o nível de formalidade: conversa × relatório) e conforme haja ou não um objeto-sujeito (a coisa que sofre a ação e com que o verbo concorda):",
   "sinais": [
    "Texto formal/notícia com agente: ser + particípio + por.",
    "Aviso, placa, instrução sem agente: se + verbo concordando com a coisa.",
    "Verbo intransitivo sem sujeito: se + verbo no singular (se trabaja, se vive).",
    "Pessoa como objeto com a: «Se contrata a dos técnicos» (impessoal, singular).",
    "Relatório técnico: passiva com ser para o fato, se para procedimentos gerais."
   ]
  },
  "como": {
   "formula": "ser + particípio (concorda) | se + verbo (concorda com a coisa) | se + verbo em singular (impessoal)",
   "linhas": [
    [
     "passiva com ser",
     "ser + particípio + por + agente",
     "El puente fue construido en 1980.",
     "A ponte foi construída em 1980."
    ],
    [
     "passiva reflexa",
     "se + verbo + coisa",
     "Se venden frutas en el mercado.",
     "Vendem-se frutas no mercado."
    ],
    [
     "passiva reflexa no passado",
     "se + indefinido + coisa",
     "Se revisó el decantador ayer.",
     "Revisou-se o decanter ontem."
    ],
    [
     "impessoal intransitiva",
     "se + verbo em singular",
     "Aquí se trabaja de lunes a viernes.",
     "Aqui se trabalha de segunda a sexta."
    ],
    [
     "impessoal com pessoa",
     "se + verbo em singular + a + pessoa",
     "Se busca a un técnico.",
     "Procura-se um técnico."
    ]
   ],
   "notas": [
    "Na passiva com ser, o particípio concorda em gênero e número: «Las válvulas fueron cambiadas».",
    "Não misture as duas: «Se fue revisado el equipo» está errado; ou «El equipo fue revisado», ou «Se revisó el equipo».",
    "«Se vende» em placa pode aparecer no singular mesmo com várias coisas em alguns lugares, mas a forma cuidada concorda: «Se venden casas»."
   ]
  },
  "exemplos": [
   [
    "La novela fue escrita por una autora chilena.",
    "O romance foi escrito por uma autora chilena."
   ],
   [
    "Se alquilan apartamentos cerca de la universidad.",
    "Alugam-se apartamentos perto da universidade."
   ],
   [
    "En esta ciudad se come muy bien.",
    "Nesta cidade come-se muito bem."
   ],
   [
    "El museo fue inaugurado el año pasado.",
    "O museu foi inaugurado no ano passado."
   ],
   [
    "Se habla español en la recepción.",
    "Fala-se espanhol na recepção."
   ],
   [
    "El decantador fue revisado por el equipo de mantenimiento.",
    "O decanter foi revisado pela equipe de manutenção."
   ],
   [
    "Se cambiaron los rodamientos durante la parada.",
    "Trocaram-se os rolamentos durante a parada."
   ],
   [
    "En esta planta se trabaja con turnos de doce horas.",
    "Nesta planta trabalha-se com turnos de doze horas."
   ],
   [
    "La vibración fue medida con un sensor nuevo.",
    "A vibração foi medida com um sensor novo."
   ],
   [
    "Se busca a un mecánico con experiencia en bombas.",
    "Procura-se um mecânico com experiência em bombas."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: se vende × se venden × se busca a",
   "texto": "Se a coisa é o sujeito, o verbo concorda com ela (se venden casas). Se o objeto é uma pessoa com a, a construção é impessoal e o verbo fica no singular (se busca a un técnico).",
   "pares": [
    [
     "Se vende una casa.",
     "Vende-se uma casa. (singular concorda com casa)"
    ],
    [
     "Se venden dos casas.",
     "Vendem-se duas casas. (plural concorda com casas)"
    ],
    [
     "Se busca a dos técnicos.",
     "Procuram-se dois técnicos. (em espanhol o verbo fica no singular, se busca, porque a construção é impessoal com a + pessoa; o português concorda no plural)"
    ],
    [
     "Aquí se duerme bien.",
     "Aqui dorme-se bem. (intransitivo impessoal)"
    ]
   ]
  },
  "erros": [
   [
    "Se venden pan en la esquina.",
    "Se vende pan en la esquina.",
    "Na passiva reflexa o verbo concorda com a coisa: pan é singular, vende."
   ],
   [
    "La casa fue construido en 1990.",
    "La casa fue construida en 1990.",
    "Na passiva com ser, o particípio concorda com o sujeito: casa → construida."
   ],
   [
    "Se fue revisado el motor ayer.",
    "Se revisó el motor ayer.",
    "Não se misturam passiva reflexa e passiva com ser; com se, o verbo vai direto ao tempo desejado."
   ]
  ],
  "resumo": [
   "Ser + particípio (+ por): formal, particípio concorda com o sujeito.",
   "Se + verbo concordando com a coisa: a passiva do dia a dia (se venden casas).",
   "Se impessoal: verbo no singular com intransitivos e com a + pessoa.",
   "Não combine o se da passiva reflexa com ser + particípio na mesma construção (o se impessoal com ser existe: aquí se es feliz = aqui se é feliz)."
  ],
  "treino": [
   [
    "Complete: «Se ___ (vender) frutas frescas en este mercado».",
    "«venden». Passiva reflexa: o verbo concorda com frutas, no plural."
   ],
   [
    "Transforme: «El supervisor revisó el informe» → passiva com ser.",
    "«El informe fue revisado por el supervisor». O objeto vira sujeito, ser vai ao indefinido (fue) e o agente entra com por."
   ],
   [
    "Traduza: «Nesta planta trabalha-se com turnos de doze horas».",
    "«En esta planta se trabaja con turnos de doce horas». Trabajar é intransitivo aqui: construção impessoal com se e verbo no singular."
   ]
  ]
 },
 {
  "id": "e37",
  "n": 39,
  "nivel": "B1",
  "titulo": "Relativos: que, quien, cuyo, donde, lo que",
  "subtitulo": "Ligar frases sem repetir o nome",
  "objetivo": "Unir orações com relativos e usar preposição + relativo.",
  "ideia": [
   "Os relativos ligam uma frase a um nome anterior, chamado antecedente, sem repeti-lo: «El libro que leí es bueno», «La mujer que vive aquí es médica». O relativo mais usado é que, que serve para pessoas e coisas e funciona como sujeito ou objeto. Em português ele também é «que», então a transferência é quase direta.",
   "Para pessoas, depois de preposição, usa-se quien (plural quienes): «La persona con quien trabajo es amable», «El técnico a quien llamé no contestó». Cuyo (cuya, cuyos, cuyas) indica posse e concorda com a coisa possuída, não com o dono: «El autor cuyo libro leí…», «La empresa cuyos equipos revisamos…». É mais formal e escrito; na conversa, muita gente prefere rodeios com que + su.",
   "Donde retoma lugares («La ciudad donde nací») e lo que retoma uma ideia inteira ou algo não nomeado («No entiendo lo que dices», «Lo que necesito es tiempo»). Com preposições, o artigo pode aparecer: «el tema del que hablamos», «la herramienta con la que trabajo», estrutura muito comum e correta."
  ],
  "quando": {
   "intro": "Escolha o relativo conforme o antecedente: pessoa, coisa, posse, lugar ou ideia:",
   "sinais": [
    "Que: pessoas e coisas, sujeito ou objeto; depois de preposição, com artigo (con la que, del que) ou, com preposições curtas como en/con/a, também sem artigo (la planta en que trabajo).",
    "Quien/quienes: pessoas depois de preposição (con quien, para quien).",
    "Cuyo/cuya/cuyos/cuyas: posse, concordando com o possuído.",
    "Donde: lugares (la planta donde trabajo).",
    "Lo que: ideia inteira ou «o que/aquilo que» sem antecedente nomeado."
   ]
  },
  "como": {
   "formula": "antecedente + relativo + oração",
   "linhas": [
    [
     "que",
     "nome + que + verbo",
     "El coche que compré es rojo.",
     "O carro que comprei é vermelho."
    ],
    [
     "quien / quienes",
     "pessoa + preposição + quien",
     "La amiga con quien viajo es chilena.",
     "A amiga com quem viajo é chilena."
    ],
    [
     "cuyo / cuya",
     "nome + cuyo + coisa possuída",
     "El técnico cuyo informe leí es nuevo.",
     "O técnico cujo relatório li é novo."
    ],
    [
     "donde",
     "lugar + donde + verbo",
     "La ciudad donde vivo es pequeña.",
     "A cidade onde moro é pequena."
    ],
    [
     "lo que",
     "lo que + verbo",
     "Lo que dices es verdad.",
     "O que você diz é verdade."
    ],
    [
     "preposição + artigo + que",
     "del que / con la que / en el que",
     "La herramienta con la que trabajo es nueva.",
     "A ferramenta com a qual trabalho é nova."
    ]
   ],
   "notas": [
    "Sem vírgula, a oração relativa especifica de quem/do que se fala; com vírgulas, ela só acrescenta informação: «Mi hermano, que vive en Madrid, viene mañana».",
    "Cuyo não leva artigo depois: «cuyo libro», não «cuyo el libro».",
    "«El que / la que / los que / las que» também retomam nomes já mencionados: «¿Qué libro quieres? El que está en la mesa».",
    "Lo + adjetivo/particípio nomeia a parte abstrata: lo importante es registrar el valor (o importante é registrar o valor), lo mejor (o melhor), lo difícil que es (o difícil que é). Não diga «el importante es»: o artigo neutro é lo."
   ]
  },
  "exemplos": [
   [
    "La película que vimos anoche fue excelente.",
    "O filme que vimos ontem à noite foi excelente."
   ],
   [
    "El hombre con quien hablé es el director.",
    "O homem com quem falei é o diretor."
   ],
   [
    "La escritora cuyo libro leí vive en México.",
    "A escritora cujo livro li mora no México."
   ],
   [
    "El barrio donde crecí cambió mucho.",
    "O bairro onde cresci mudou muito."
   ],
   [
    "Lo importante es llegar temprano; lo mejor es salir ahora.",
    "O importante é chegar cedo; o melhor é sair agora."
   ],
   [
    "El decantador que revisamos ayer ya trabaja sin vibración alta.",
    "O decanter que revisamos ontem já trabalha sem vibração alta."
   ],
   [
    "El técnico a quien llamé conoce bien esta bomba.",
    "O técnico para quem liguei conhece bem esta bomba."
   ],
   [
    "La planta donde trabajo produce aceite vegetal.",
    "A planta onde trabalho produz óleo vegetal."
   ],
   [
    "Lo que muestra el espectro es un problema de desalineación.",
    "O que o espectro mostra é um problema de desalinhamento."
   ],
   [
    "El sensor con el que medí la vibración es nuevo.",
    "O sensor com o qual medi a vibração é novo."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: que × quien × cuyo × lo que",
   "texto": "Que é o relativo geral. Quien aparece para pessoas depois de preposição. Cuyo marca posse. Lo que não retoma um nome, e sim uma ideia ou algo indefinido.",
   "pares": [
    [
     "La mujer que llegó es mi jefa.",
     "A mulher que chegou é minha chefe. (que sujeito)"
    ],
    [
     "La mujer con quien trabajo es mi jefa.",
     "A mulher com quem trabalho é minha chefe. (preposição + quien)"
    ],
    [
     "La mujer cuyo coche es rojo es mi jefa.",
     "A mulher cujo carro é vermelho é minha chefe. (posse)"
    ],
    [
     "Lo que dijo la jefa es importante.",
     "O que a chefe disse é importante. (ideia inteira)"
    ]
   ]
  },
  "erros": [
   [
    "El libro quien leí es bueno.",
    "El libro que leí es bueno.",
    "Quien é só para pessoas; para coisas usa-se que."
   ],
   [
    "La empresa cuyo equipos revisamos es grande.",
    "La empresa cuyos equipos revisamos es grande.",
    "Cuyo concorda com o possuído: equipos é masculino plural, cuyos."
   ],
   [
    "No entiendo que dices.",
    "No entiendo lo que dices.",
    "Sem antecedente nomeado, «o que» é lo que, com lo."
   ]
  ],
  "resumo": [
   "Que serve para pessoas e coisas e é o relativo mais frequente.",
   "Preposição + quien para pessoas; preposição + artigo + que também é comum.",
   "Cuyo concorda com a coisa possuída e não leva artigo depois.",
   "Donde retoma lugares; lo que retoma ideias inteiras.",
   "Lo + adjetivo: lo importante es…, lo mejor, lo difícil que es (nunca «el importante»)."
  ],
  "treino": [
   [
    "Complete: «La herramienta con ___ trabajo es nueva» (retomando herramienta) (há uma alternativa aceitável; justifique a sua).",
    "«la que». Depois de preposição, retoma-se o nome com artigo + que concordando: con la que. Também é possível con que, sem artigo; con la que é a forma mais frequente."
   ],
   [
    "Complete: «El autor ___ novela leí es colombiano».",
    "«cuya». Posse: cujo/cuja concorda com o possuído, novela (feminino singular): cuya."
   ],
   [
    "(a) Traduza: «O que o espectro mostra é um problema no rolamento». E «A planta onde trabalho é grande»? (b) E «O importante é registrar o valor»? (c) E «O técnico com quem falei é novo»?",
    "(a) «Lo que muestra el espectro es un problema en el rodamiento». Sem nome antecedente, «o que» é lo que. «La planta donde trabajo es grande»: donde retoma o lugar. (b) «Lo importante es registrar el valor»: lo + adjetivo nominaliza. (c) «El técnico con quien hablé es nuevo»: preposição + quien para pessoa."
   ]
  ]
 },
 {
  "id": "e38",
  "n": 40,
  "nivel": "B1",
  "titulo": "Estilo indireto: relatar o que disseram",
  "subtitulo": "Dijo que venía, preguntó si…",
  "objetivo": "Relatar afirmações e perguntas ajustando tempos, pronomes e referências de tempo e lugar.",
  "ideia": [
   "No estilo indireto, você conta com suas palavras o que outra pessoa disse: «Ana dijo que venía mañana» em vez de repetir «Vengo mañana». Quando o verbo de relato está no passado (dijo, preguntó), os tempos da frase relatada costumam dar um passo atrás: o presente vira imperfecto (vengo → venía), o perfecto e o indefinido viram pluscuamperfecto (he llegado / llegué → había llegado), o futuro vira condicional (vendré → vendría) e o ir a + infinitivo vira iba a + infinitivo.",
   "As perguntas relatadas perdem os sinais de interrogação e entram com si, quando a resposta seria sim/não («¿Vienes?» → preguntó si venía), ou com a própria palavra interrogativa, que mantém a tilde («¿Dónde vives?» → preguntó dónde vivía; «¿Qué quieres?» → preguntó qué quería). A ordem volta a ser a de uma afirmação: preguntó dónde vivía, sem inversão.",
   "Também mudam as referências conforme o ponto de vista de quem relata: yo vira él/ella, hoy pode virar aquel día, mañana vira al día siguiente, ayer vira el día anterior e aquí vira allí. Se você relata no mesmo dia e no mesmo lugar, parte dessas referências pode ficar igual: o ajuste depende da distância entre o dito e o relato."
  ],
  "quando": {
   "intro": "Relate com dijo que para afirmações e preguntó si / palavra interrogativa para perguntas:",
   "sinais": [
    "Afirmação relatada: dijo que + tempo ajustado.",
    "Pergunta de sim/não: preguntó si + tempo ajustado, sem ¿?.",
    "Pergunta com qué/dónde/cuándo: mantém a palavra com tilde.",
    "Verbo de relato no presente (dice que): em geral os tempos não mudam.",
    "Pronomes e referências de tempo/lugar se ajustam ao novo ponto de vista."
   ]
  },
  "como": {
   "formula": "dijo que / preguntó si / preguntó qué… + tempo um passo atrás",
   "linhas": [
    [
     "presente → imperfecto",
     "presente: vengo → imperfecto: venía",
     "Dijo que venía al día siguiente.",
     "Disse que vinha no dia seguinte."
    ],
    [
     "perfecto/indefinido → pluscuamperfecto",
     "perfecto/indefinido: he llegado / llegué → pluscuamperfecto: había llegado",
     "Dijo que había llegado temprano.",
     "Disse que tinha chegado cedo."
    ],
    [
     "futuro → condicional",
     "futuro: vendré → condicional: vendría",
     "Dijo que vendría el viernes.",
     "Disse que viria na sexta."
    ],
    [
     "ir a → iba a",
     "ir a: voy a salir → iba a salir",
     "Dijo que iba a salir temprano.",
     "Disse que ia sair cedo."
    ],
    [
     "pergunta sim/não",
     "pergunta sim/não: ¿vienes? → si venía",
     "Preguntó si venía a la cena.",
     "Perguntou se vinha ao jantar."
    ],
    [
     "pergunta com interrogativo (qué, dónde, cuándo)",
     "interrogativo com tilde: ¿dónde vives? → dónde vivía",
     "Preguntó dónde vivía Ana.",
     "Perguntou onde a Ana morava."
    ]
   ],
   "notas": [
    "Com dice que (presente), em geral mantém-se o tempo original: «Dice que viene mañana».",
    "O indefinido relatado também pode ficar no indefinido quando o fato continua claramente situado no passado; o pluscuamperfecto é a correspondência mais segura em exercícios e relatos formais.",
    "Ordens e pedidos relatados têm estrutura própria e ficam para um estudo posterior; aqui o foco são afirmações e perguntas.",
    "Se o fato continua válido no momento do relato, o presente pode se manter: relatado no mesmo dia, «Dijo que viene mañana» e «Dijo que el equipo está parado» (ainda está) são corretos. O recuo é o padrão quando o relato é posterior."
   ]
  },
  "exemplos": [
   [
    "Ana dijo que estaba cansada y que iba a dormir temprano.",
    "A Ana disse que estava cansada e que ia dormir cedo."
   ],
   [
    "Mi madre preguntó si había comido.",
    "Minha mãe perguntou se tinha comido. (sujeito pelo contexto)"
   ],
   [
    "El profesor dijo que el examen sería el lunes.",
    "O professor disse que a prova seria na segunda."
   ],
   [
    "Juan preguntó dónde estaba la estación.",
    "O Juan perguntou onde ficava a estação."
   ],
   [
    "Ella dice que viene mañana a las ocho.",
    "Ela diz que vem amanhã às oito."
   ],
   [
    "El supervisor dijo que la vibración había bajado después del cambio.",
    "O supervisor disse que a vibração tinha baixado depois da troca."
   ],
   [
    "El técnico preguntó si el decantador estaba parado.",
    "O técnico perguntou se o decanter estava parado."
   ],
   [
    "La jefa dijo que revisaría el informe al día siguiente.",
    "A chefe disse que revisaria o relatório no dia seguinte."
   ],
   [
    "Pregunté cuándo llegaría el rodamiento nuevo.",
    "Perguntei quando chegaria o rolamento novo."
   ],
   [
    "El operador dijo que el motor hacía un ruido raro.",
    "O operador disse que o motor fazia um ruído estranho."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: estilo direto × indireto",
   "texto": "No direto, reproduzem-se as palavras com dois pontos e aspas ou travessão, mantendo tempos e pronomes originais. No indireto, integra-se o conteúdo com que/si e ajustam-se tempos e referências.",
   "pares": [
    [
     "Ana dijo: «Estoy cansada».",
     "A Ana disse: «Estou cansada». (direto)"
    ],
    [
     "Ana dijo que estaba cansada.",
     "A Ana disse que estava cansada. (indireto)"
    ],
    [
     "Preguntó: «¿Vienes mañana?»",
     "Perguntou: «Você vem amanhã?» (direto)"
    ],
    [
     "Preguntó si venía al día siguiente.",
     "Perguntou se vinha no dia seguinte. (indireto)"
    ]
   ]
  },
  "erros": [
   [
    "Dijo que viene mañana y que está cansado ayer.",
    "Dijo que vendría al día siguiente y que estaba cansado.",
    "Se o relato é posterior e mañana já passou, os tempos recuam e mañana vira al día siguiente; o erro é está cansado ayer. Se você relata no mesmo dia e ele ainda vem amanhã, Dijo que viene mañana também é correto."
   ],
   [
    "Preguntó que si venía a la cena.",
    "Preguntó si venía a la cena.",
    "Na escrita e no uso cuidado entra só o si, sem que antes. Na conversa você vai ouvir preguntó que si venía; reconheça, mas produza preguntó si venía."
   ],
   [
    "Preguntó donde vivía Ana.",
    "Preguntó dónde vivía Ana.",
    "A palavra interrogativa mantém a tilde no estilo indireto: dónde."
   ]
  ],
  "resumo": [
   "Dijo que + tempo um passo atrás: presente → imperfecto, futuro → condicional.",
   "Perfecto/indefinido relatados viram pluscuamperfecto na correspondência básica.",
   "Pergunta sim/não: preguntó si; com interrogativo, mantém-se qué/dónde/cuándo com tilde.",
   "Pronomes, hoy/mañana/ayer e aquí se ajustam ao ponto de vista do relato."
  ],
  "treino": [
   [
    "Relate dias depois: Ana dijo: «Llegaré mañana».",
    "«Ana dijo que llegaría al día siguiente». Futuro vira condicional (llegaría) e, relatando dias depois, mañana vira al día siguiente (relatando no mesmo dia, também «llegaría mañana»)."
   ],
   [
    "Relate a pergunta: El jefe preguntó: «¿Está listo el informe?» E relate dias depois, de outro lugar: Ana preguntó: «¿Dónde está el sensor? Yo estoy aquí».",
    "«El jefe preguntó si estaba listo el informe». Pergunta de sim/não entra com si e o presente vira imperfecto. «Ana preguntó dónde estaba el sensor y dijo que ella estaba allí»: dónde mantém a tilde, está vira estaba, yo vira ella e aquí vira allí."
   ],
   [
    "Relate: El técnico dijo: «He cambiado el sensor».",
    "«El técnico dijo que había cambiado el sensor». O perfecto relatado vira pluscuamperfecto: había cambiado."
   ]
  ]
 },
 {
  "id": "e39",
  "n": 41,
  "nivel": "B1",
  "titulo": "Perífrases verbais: acabar de, volver a, llevar…",
  "subtitulo": "Começar, terminar, repetir e duração",
  "objetivo": "Expressar começo, fim, repetição, hábito e duração com perífrases verbais.",
  "ideia": [
   "Perífrase verbal é a combinação de um verbo conjugado com infinitivo ou gerúndio que forma um só significado, como ir a + infinitivo e estar + gerúndio, que você já conhece. Neste nível entram as perífrases de fase: acabar de + infinitivo (acabar de fazer, algo recém-terminado), volver a + infinitivo (fazer de novo), dejar de + infinitivo (parar de fazer), ponerse a + infinitivo (pôr-se a fazer, começar de repente) e echar a + infinitivo (começar, muito usado com correr, llorar, reír).",
   "Para duração acumulada até agora, usa-se llevar + gerúndio, geralmente com um período de tempo: «Llevo dos años trabajando aquí» (faz dois anos que trabalho aqui), «Lleva una hora esperando». E para hábito, soler + infinitivo: «Suelo levantarme temprano» (costumo me levantar cedo). Soler é um verbo com mudança vocálica o → ue: suelo, sueles, suele, solemos, soléis, suelen.",
   "Essas perífrases são o tempero da fala natural: em vez de só dizer o fato, você marca se ele acabou de acontecer, se se repetiu, se parou ou há quanto tempo dura. Na manutenção, elas descrevem perfeitamente o comportamento de um equipamento: «La vibración dejó de subir», «El decantador volvió a parar», «Lleva tres días trabajando sin alarma»."
  ],
  "quando": {
   "intro": "Escolha a perífrase pela fase da ação que você quer marcar:",
   "sinais": [
    "Acabar de + infinitivo: ação recém-concluída (acabo de llegar).",
    "Volver a + infinitivo: repetição (volvió a llover).",
    "Dejar de + infinitivo: interrupção de hábito ou ação (dejó de fumar).",
    "Ponerse a / echar a + infinitivo: começo súbito (se puso a llorar, echó a correr).",
    "Llevar + gerúndio + tempo: duração até agora; soler + infinitivo: costume."
   ]
  },
  "como": {
   "formula": "verbo conjugado + a/de + infinitivo | llevar + gerúndio | soler + infinitivo",
   "linhas": [
    [
     "acabar de",
     "acabar de + infinitivo",
     "Acabo de llegar a casa.",
     "Acabei de chegar a casa."
    ],
    [
     "volver a",
     "volver a + infinitivo",
     "Volvió a llover por la tarde.",
     "Voltou a chover à tarde."
    ],
    [
     "dejar de",
     "dejar de + infinitivo",
     "Dejó de fumar hace un año.",
     "Parou de fumar há um ano."
    ],
    [
     "ponerse a / echar a",
     "ponerse a / echar a + infinitivo",
     "Se puso a estudiar en serio; echó a correr hacia la bomba.",
     "Começou a estudar a sério; saiu correndo em direção à bomba."
    ],
    [
     "llevar + gerúndio",
     "llevar + tempo + gerúndio",
     "Llevo dos años viviendo aquí.",
     "Faz dois anos que moro aqui."
    ],
    [
     "soler",
     "soler + infinitivo",
     "Suelo desayunar a las siete.",
     "Costumo tomar café da manhã às sete."
    ]
   ],
   "notas": [
    "Acabar de no passado marca o que tinha acabado de acontecer: «Acababa de salir cuando llamaste».",
    "«Echar a» combina com poucos verbos de movimento ou reação: echar a correr, echar a llorar, echar a reír; para o começo geral, prefira ponerse a ou empezar a.",
    "Com llevar + gerúndio, a pergunta natural é «¿Cuánto tiempo llevas…?» (há quanto tempo você…?)."
   ]
  },
  "exemplos": [
   [
    "Acabo de hablar con mi madre por teléfono.",
    "Acabei de falar com minha mãe por telefone."
   ],
   [
    "El niño echó a correr hacia la puerta cuando sonó el timbre.",
    "O menino saiu correndo em direção à porta quando a campainha tocou."
   ],
   [
    "Dejé de tomar café por la noche.",
    "Parei de tomar café à noite."
   ],
   [
    "Llevo tres meses estudiando español.",
    "Faz três meses que estudo espanhol."
   ],
   [
    "Solemos cenar juntos los domingos.",
    "Costumamos jantar juntos aos domingos."
   ],
   [
    "El decantador volvió a parar durante el turno de noche.",
    "O decanter voltou a parar durante o turno da noite."
   ],
   [
    "La vibración dejó de subir después del ajuste.",
    "A vibração parou de subir depois do ajuste."
   ],
   [
    "Acabamos de cambiar el rodamiento del motor.",
    "Acabamos de trocar o rolamento do motor."
   ],
   [
    "El equipo lleva dos semanas trabajando sin alarma.",
    "O equipamento está há duas semanas trabalhando sem alarme."
   ],
   [
    "El sensor suele fallar cuando sube la temperatura.",
    "O sensor costuma falhar quando a temperatura sobe."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: acabar de × dejar de × ponerse a",
   "texto": "As três falam de fases, mas em pontos opostos: acabar de olha para o que recém terminou, dejar de para o que foi interrompido e ponerse a para o que começou de repente.",
   "pares": [
    [
     "Acabo de comer.",
     "Acabei de comer. (recém-terminado)"
    ],
    [
     "Dejé de comer carne.",
     "Parei de comer carne. (hábito interrompido)"
    ],
    [
     "Me puse a cocinar.",
     "Comecei a cozinhar de repente. (começo súbito)"
    ],
    [
     "Volví a cocinar el domingo.",
     "Voltei a cozinhar no domingo. (repetição)"
    ]
   ]
  },
  "erros": [
   [
    "Acabo llegar a la planta.",
    "Acabo de llegar a la planta.",
    "A perífrase pede a preposição de: acabar de + infinitivo."
   ],
   [
    "Llevo dos años trabajar aquí.",
    "Llevo dos años trabajando aquí.",
    "Llevar de duração combina com gerúndio, não com infinitivo."
   ],
   [
    "Suelo a levantarme temprano.",
    "Suelo levantarme temprano.",
    "Soler vai direto ao infinitivo, sem preposição."
   ]
  ],
  "resumo": [
   "Acabar de: recém-feito; volver a: de novo; dejar de: parar de.",
   "Ponerse a/echar a: começar de repente.",
   "Llevar + gerúndio + tempo: duração até agora.",
   "Soler + infinitivo: costume (suelo, sueles, suele…)."
  ],
  "treino": [
   [
    "Complete: «La bomba ___ (volver) a fallar esta mañana». E diga «Voltei a revisar a bomba» (yo).",
    "«volvió». Repetição no passado: volvió a + infinitivo fallar. «Volví a revisar la bomba»: volver a + infinitivo é fazer de novo."
   ],
   [
    "Complete: «¿Cuánto tiempo ___ (llevar, tú) trabajando en esta planta?»",
    "«llevas». Duração até agora com llevar + gerúndio: llevas trabajando. (Para usted seria «lleva».)"
   ],
   [
    "Traduza: «Acabamos de trocar o selo mecânico» e «Ele saiu correndo» (há uma alternativa aceitável para a segunda). E «Parei de fumar, comecei a estudar e costumo acordar cedo»?",
    "«Acabamos de cambiar el sello mecánico». Ação recém-concluída: acabar de + infinitivo. Começo súbito com echar a: «Echó a correr». (Também vale a forma com gerúndio já vista: «Salió corriendo».) «Dejé de fumar, me puse a estudiar y suelo despertarme temprano»: dejar de (parar de), ponerse a (começar) e soler (costumar)."
   ]
  ]
 },
 {
  "id": "e40",
  "n": 42,
  "nivel": "B1",
  "titulo": "Ser/estar + adjetivo e verbos de mudança",
  "subtitulo": "Listo, aburrido, malo; quedarse, ponerse, volverse, hacerse",
  "objetivo": "Distinguir sentidos de adjetivos com ser/estar e expressar mudanças de estado (ponerse, quedarse, volverse, hacerse, llegar a ser).",
  "ideia": [
   "Alguns adjetivos mudam de sentido conforme o verbo que os acompanha. Ser listo é ser esperto; estar listo é estar pronto. Ser aburrido é ser chato (a pessoa ou a coisa); estar aburrido é estar entediado. Ser malo é ser mau ou de má qualidade; estar malo é estar doente (e, falando de comida, estar estragada). Ser seguro é ser seguro/confiável; estar seguro é estar certo, convencido. Ser verde é ser verde; estar verde é estar imaturo ou não maduro. Ser rico é ser rico; estar rico, falando de comida, é estar gostoso.",
   "A regra geral que você já conhece continua valendo: ser apresenta característica e identidade; estar apresenta estado e resultado. Com esses adjetivos, a troca de verbo troca a leitura, e é justamente aí que o brasileiro tropeça, porque o português usa ser/estar de modo parecido, mas nem sempre com os mesmos sentidos.",
   "Para a mudança em si, o espanhol tem verbos próprios: ponerse + adjetivo para mudança temporária ou emocional (ponerse nervioso, ponerse rojo), quedarse + adjetivo/particípio para o resultado que permanece (quedarse dormido, quedarse sorprendido), volverse + adjetivo para mudança em geral duradoura de caráter (volverse serio), hacerse + nome/adjetivo para profissão, ideologia ou resultado de esforço (hacerse médico, hacerse rico) e llegar a ser para um processo longo com resultado final (llegó a ser director). Quedar, sem o se, significa restar, ficar localizado ou combinar: «Quedan dos tornillos», «La planta queda lejos», «Quedamos a las ocho»."
  ],
  "quando": {
   "intro": "Observe o adjetivo e o tipo de mudança para escolher o verbo:",
   "sinais": [
    "Listo/aburrido/malo/seguro/verde/rico: o sentido depende de ser ou estar.",
    "Ponerse: mudança passageira, emocional ou de cor (se puso nervioso).",
    "Quedarse: resultado que fica (se quedó dormido, se quedó en casa).",
    "Volverse: mudança duradoura de jeito de ser (se volvió serio).",
    "Hacerse/llegar a ser: profissão, ideologia ou processo longo (se hizo ingeniero, llegó a ser jefe)."
   ]
  },
  "como": {
   "formula": "ser/estar + adjetivo | ponerse/quedarse/volverse + adjetivo | hacerse/llegar a ser + nome/adjetivo",
   "linhas": [
    [
     "ser listo / estar listo",
     "esperto / pronto",
     "Es listo y ya está listo para salir.",
     "É esperto e já está pronto para sair."
    ],
    [
     "ser aburrido / estar aburrido",
     "chato / entediado",
     "La película es aburrida y estoy aburrido.",
     "O filme é chato e estou entediado."
    ],
    [
     "ponerse + adjetivo",
     "mudança temporária",
     "Se puso nervioso en la entrevista.",
     "Ficou nervoso na entrevista."
    ],
    [
     "quedarse + adjetivo",
     "resultado que permanece",
     "Se quedó dormido en el sofá.",
     "Pegou no sono no sofá."
    ],
    [
     "volverse + adjetivo",
     "mudança duradoura",
     "Con los años se volvió más serio.",
     "Com os anos, ficou mais sério."
    ],
    [
     "hacerse / llegar a ser",
     "profissão / processo longo",
     "Se hizo técnico y llegó a ser supervisor.",
     "Virou técnico e chegou a ser supervisor."
    ]
   ],
   "notas": [
    "«Estar bueno» falando de comida é estar gostoso; falando de pessoa, em registro coloquial, pode significar estar atraente — use com cuidado.",
    "Quedar sem o se também aparece em «quedar bien/mal» (cair bem/mal, roupa ou atitude) e «quedar en» + infinitivo (combinar de fazer: Quedamos en revisar el lunes = Combinamos de revisar na segunda).",
    "Hacerse também aparece em expressões de tempo e de fingimento: «se hace tarde» (está ficando tarde), «hacerse el dormido» (fingir que dorme)."
   ]
  },
  "exemplos": [
   [
    "Mi hijo es muy listo, pero todavía no está listo para el examen.",
    "Meu filho é muito esperto, mas ainda não está pronto para a prova."
   ],
   [
    "Estoy aburrido; esta película es muy aburrida.",
    "Estou entediado; este filme é muito chato."
   ],
   [
    "Hoy no voy a trabajar porque estoy malo.",
    "Hoje não vou trabalhar porque estou doente."
   ],
   [
    "Se puso rojo cuando le hicieron la pregunta.",
    "Ficou vermelho quando fizeram a pergunta."
   ],
   [
    "Con el tiempo, Ana se hizo una gran cocinera.",
    "Com o tempo, a Ana se tornou uma grande cozinheira."
   ],
   [
    "El equipo ya está listo para arrancar.",
    "O equipamento já está pronto para dar a partida."
   ],
   [
    "Estoy seguro de que la vibración viene del rodamiento.",
    "Estou certo de que a vibração vem do rolamento."
   ],
   [
    "El operador se quedó sorprendido con el ruido del decantador.",
    "O operador ficou surpreso com o ruído do decanter."
   ],
   [
    "Quedan dos sensores de repuesto en el almacén.",
    "Restam dois sensores de reposição no almoxarifado."
   ],
   [
    "Después de años de práctica, llegó a ser especialista en vibraciones.",
    "Depois de anos de prática, chegou a ser especialista em vibrações."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: quedar × quedarse; ponerse × volverse",
   "texto": "Quedar fala de resto, lugar ou combinação; quedarse, de permanecer num estado ou lugar. Ponerse marca mudança passageira; volverse, mudança que fica no caráter.",
   "pares": [
    [
     "Quedan tres tornillos.",
     "Restam três parafusos. (resto)"
    ],
    [
     "Me quedé en casa.",
     "Fiquei em casa. (permanência)"
    ],
    [
     "Se puso nervioso.",
     "Ficou nervoso/nervosa. (passageiro)"
    ],
    [
     "Se volvió una persona nerviosa.",
     "Virou uma pessoa nervosa. (duradouro)"
    ]
   ]
  },
  "erros": [
   [
    "Estoy listo en matemáticas. (querendo dizer «esperto»)",
    "Soy listo en matemáticas.",
    "Esperto em algo é ser listo; estar listo é estar pronto. Estoy listo en matemáticas só valeria como «estou preparado em matemática»."
   ],
   [
    "La película está aburrida y yo soy aburrido hoy. (querendo dizer «o filme é chato e eu estou entediado hoje»)",
    "La película es aburrida y yo estoy aburrido hoy.",
    "Filme chato é ser aburrido; pessoa entediada é estar aburrido."
   ],
   [
    "Se hizo nervioso durante la entrevista.",
    "Se puso nervioso durante la entrevista.",
    "Emoção passageira pede ponerse: se puso nervioso. Hacerse é profissão, ideologia ou esforço (se hizo técnico). E a nuance: se volvió nervioso sugeriria uma mudança mais marcada e duradoura, não o nervosismo da entrevista."
   ]
  ],
  "resumo": [
   "Listo, aburrido, malo, seguro, verde e rico mudam de sentido com ser/estar.",
   "Ponerse: mudança temporária; quedarse: resultado que permanece.",
   "Volverse: mudança em geral duradoura; hacerse: profissão/ideologia/esforço.",
   "Llegar a ser: processo longo; quedar: restar, ficar, combinar."
  ],
  "treino": [
   [
    "Complete: «El informe ya ___ listo; puedes enviarlo» (estar/ser). E complete: «La película es ___ y estoy ___» (aburrido) e «estoy ___» (malo, doente).",
    "«está». Pronto é estar listo; ser listo seria ser esperto. «es aburrida» (chata), «estoy aburrido» (entediado) e «estoy malo» (doente)."
   ],
   [
    "Complete: «Cuando vio el espectro, el técnico se ___ sorprendido» (quedar/ponerse, resultado que fica).",
    "«quedó». O resultado que permanece usa quedarse: se quedó sorprendido."
   ],
   [
    "(a) Traduza: «Ele ficou nervoso na reunião, mas depois se acalmou». E «Com os anos, ficou mais sério e virou supervisor»? (b) E «Depois de anos, chegou a ser supervisor»?",
    "(a) «Se puso nervioso en la reunión, pero después se calmó». Mudança emocional passageira: ponerse nervioso. «Con los años se volvió más serio y se hizo supervisor»: volverse para mudança duradoura e hacerse para cargo/profissão. (b) «Después de años, llegó a ser supervisor»: llegar a ser é processo longo."
   ]
  ]
 },
 {
  "id": "e41",
  "n": 43,
  "nivel": "B1",
  "titulo": "Falsos amigos: palavras que enganam",
  "subtitulo": "Embarazada, oficina, taller, vaso, rato…",
  "objetivo": "Evitar os falsos amigos (falsos cognatos) mais perigosos entre português e espanhol.",
  "ideia": [
   "Falsos amigos são palavras parecidas nos dois idiomas, mas com sentidos diferentes. O caso clássico é embarazada, que significa grávida, não «embaraçada»; embaraçado em espanhol é avergonzado ou incómodo. Exquisito significa delicioso ou refinado, não «esquisito» (que seria raro ou extraño). E constipado, na Espanha, é estar resfriado/congestionado; prisão de ventre se diz estreñimiento, e em parte da América constipado também pode ter esse sentido, por isso o contexto manda.",
   "No trabalho, um par é crítico: oficina em espanhol é escritório, e a oficina mecânica é taller. Dirección pode ser endereço ou direção; apellido é sobrenome; escoba é vassoura; vaso é copo (o vaso sanitário é inodoro e o vaso de planta é maceta). Largo significa comprido/longo, não «largo» de largura, que é ancho. Rato é um momento («un rato» = um tempinho), não o animal, que é ratón ou rata. Borracha é o feminino de borracho, bêbada; a borracha de apagar é goma de borrar. Um alívio: sensible é «sensível» mesmo e «sensato» se diz sensato nos dois idiomas — nem tudo engana, esse par não é falso amigo.",
   "A estratégia é memorizar esses pares como vocabulário fechado e desconfiar de toda palavra «igualzinha» ao português em contexto importante: relatório, segurança e conversa com chefia não são lugar para chutar sentido."
  ],
  "quando": {
   "intro": "Desconfie especialmente nestes contextos:",
   "sinais": [
    "Saúde e corpo: embarazada (grávida), constipado (resfriado na Espanha).",
    "Trabalho e lugares: oficina (escritório), taller (oficina mecânica).",
    "Objetos do dia a dia: vaso (copo), escoba (vassoura), borracha (bêbada).",
    "Tempo e medidas: rato (momento), largo (comprido).",
    "Dados pessoais: apellido (sobrenome), dirección (endereço)."
   ]
  },
  "como": {
   "formula": "palavra espanhola → sentido real (não o parecido em português)",
   "linhas": [
    [
     "embarazada / exquisito",
     "grávida / delicioso, refinado",
     "Está embarazada de tres meses.",
     "Ela está grávida de três meses."
    ],
    [
     "oficina / taller",
     "escritório / oficina mecânica",
     "El coche está en el taller.",
     "O carro está na oficina mecânica."
    ],
    [
     "vaso / escoba",
     "copo / vassoura",
     "¿Quieres un vaso de agua?",
     "Você quer um copo de água?"
    ],
    [
     "rato / largo",
     "momento / comprido, longo",
     "Espera un rato, por favor.",
     "Espere um momento, por favor. (tú)"
    ],
    [
     "apellido / dirección",
     "sobrenome / endereço",
     "¿Cuál es tu apellido?",
     "Qual é o seu sobrenome?"
    ],
    [
     "borracha / sensible / constipado",
     "bêbada / sensível (não é falso amigo) / resfriado",
     "Estoy constipado desde ayer.",
     "Estou resfriado desde ontem. (uso da Espanha)"
    ]
   ],
   "notas": [
    "Para «embaraçado» no sentido de sem graça, use avergonzado ou incómodo; para «esquisito», raro ou extraño.",
    "«Largo» de largura é ancho; «comprido» é largo. Um corredor largo é comprido, não largo.",
    "Em formulários, dirección é endereço e apellido é sobrenome: dois campos que o brasileiro costuma preencher trocado."
   ]
  },
  "exemplos": [
   [
    "Mi hermana está embarazada y el bebé nace en junio.",
    "Minha irmã está grávida e o bebê nasce em junho."
   ],
   [
    "La comida de este restaurante es exquisita.",
    "A comida deste restaurante é deliciosa."
   ],
   [
    "Espera un rato, que ya vuelvo.",
    "Espere um momento, que já volto. (tú)"
   ],
   [
    "¿Me das un vaso de agua, por favor?",
    "Você me dá um copo de água, por favor?"
   ],
   [
    "Necesito tu dirección y tu apellido para el formulario.",
    "Preciso do seu endereço e do seu sobrenome para o formulário."
   ],
   [
    "Dejé el informe en la oficina y bajé al taller.",
    "Deixei o relatório no escritório e desci à oficina mecânica."
   ],
   [
    "El eje es demasiado largo para este decantador.",
    "O eixo é comprido demais para este decanter."
   ],
   [
    "Este sensor es muy sensible a la temperatura.",
    "Este sensor é muito sensível à temperatura."
   ],
   [
    "Barre el polvo con la escoba antes de abrir el equipo.",
    "Varra a poeira com a vassoura antes de abrir o equipamento."
   ],
   [
    "El técnico esperó un rato hasta que bajó la vibración.",
    "O técnico esperou um momento até a vibração baixar."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: os pares que mais geram mal-entendido",
   "texto": "Guarde estes contrastes: o espanhol à esquerda, o sentido real à direita. O português parecido é a armadilha.",
   "pares": [
    [
     "embarazada = grávida",
     "embaraçada = avergonzada / incómoda"
    ],
    [
     "oficina = escritório",
     "oficina mecânica = taller"
    ],
    [
     "vaso = copo",
     "vaso de planta = maceta; vaso sanitário = inodoro"
    ],
    [
     "largo = comprido",
     "largo (largura) = ancho"
    ]
   ]
  },
  "erros": [
   [
    "Estoy embarazada porque llegué tarde a la reunión. (querendo dizer «sem graça»)",
    "Estoy avergonzada porque llegué tarde a la reunión.",
    "Embarazada significa grávida; sem graça é avergonzada ou incómoda."
   ],
   [
    "Llevé el coche a la oficina para cambiar el aceite. (querendo dizer «oficina mecânica»)",
    "Llevé el coche al taller para cambiar el aceite.",
    "Oficina em espanhol é escritório; a oficina mecânica é taller."
   ],
   [
    "El pasillo es muy largo de ancho.",
    "El pasillo es muy ancho.",
    "Largo é comprido; largura se diz ancho."
   ]
  ],
  "resumo": [
   "Embarazada = grávida; exquisito = delicioso; constipado = resfriado (Espanha).",
   "Oficina = escritório; taller = oficina mecânica.",
   "Vaso = copo; escoba = vassoura; borracha = bêbada.",
   "Rato = momento; largo = comprido; apellido = sobrenome; dirección = endereço.",
   "Nem tudo engana: sensible = sensível; sensato = sensato nos dois idiomas."
  ],
  "treino": [
   [
    "Traduza: «O carro está na oficina mecânica». (há uma alternativa aceitável conforme a região; justifique a sua)",
    "«El coche está en el taller» (Espanha); na América Latina, «El carro está en el taller». Oficina em espanhol é escritório; a mecânica é taller."
   ],
   [
    "Complete com o sentido certo: «Está ___ de tres meses y el bebé nace en junio» (embarazada/avergonzada).",
    "«embarazada». Embarazada significa grávida; avergonzada seria sem graça."
   ],
   [
    "Traduza: «Espere um momento, por favor» (há uma alternativa aceitável conforme o tratamento). E peça: «Um copo de água, por favor».",
    "«Espera un rato, por favor» (tú). Para usted: «Espere un rato, por favor». Rato em espanhol é um momento; o animal é ratón. «Un vaso de agua, por favor»: vaso é copo; vaso sanitário é inodoro e vaso de planta, maceta."
   ]
  ]
 },
 {
  "id": "e42",
  "n": 44,
  "nivel": "B1",
  "titulo": "Acentuação, ortografia e letras que enganam",
  "subtitulo": "Tilde diacrítica, hiato, -mente, solo sem tilde e as letras h, b/v, g/j, ll/y, r/rr, ñ",
  "objetivo": "Escrever com a acentuação que muda o sentido ou a gramática e ler as letras que enganam o brasileiro.",
  "ideia": [
   "A tilde diacrítica é o acento que distingue palavras iguais na escrita, mas diferentes no sentido e na função: tú (você) × tu (teu/seu), él (ele) × el (o), mí (mim) × mi (meu/minha), sí (sim; si mesmo) × si (se), más (mais) × mas (mas, pouco usado), qué (o que, em pergunta) × que (que, relativo/conjunção), cómo/cuándo/dónde em perguntas × como/cuando/donde em afirmações. Também entram dé (subjuntivo de dar) × de (preposição) e sé (eu sei / seja) × se (pronome).",
   "Quando a vogal fechada i ou u é a tônica e forma hiato, isto é, sílaba separada da vogal vizinha, ela leva tilde: día, río, baúl, oír, país. É o que marca que se pronuncia dí-a, e não uma sílaba só. Os advérbios em -mente conservam a tilde do adjetivo de origem: fácil → fácilmente, rápido → rápidamente; se o adjetivo não tem tilde, o advérbio também não: lento → lentamente.",
   "Pela norma atual, solo (sozinho ou somente) se escreve em geral sem tilde, e os demonstrativos este, ese, aquel também vão sem tilde, mesmo quando funcionam como pronomes. A recomendação prática é escrever sem tilde nesses casos e deixar o contexto mostrar o sentido."
  ],
  "quando": {
   "intro": "Aplique a tilde nestes casos; nos demais, desconfie do excesso de acentos:",
   "sinais": [
    "Pronomes e palavras de pergunta: tú, él, mí, qué, cómo, cuándo, dónde.",
    "Afirmação e quantidade: sí (sim), más (mais).",
    "Hiato com i/u tônico: día, río, oír, baúl.",
    "Advérbio em -mente vindo de adjetivo com tilde: fácilmente, rápidamente.",
    "Solo e demonstrativos: em geral sem tilde (solo, este, ese, aquel).",
    "Letras que enganam: h mudo (hola, hacer), b/v com o mesmo som (bien, vaso), g/j forte (gente, jefe, girar), ll/y (llave, ya), r/rr (pero × perro), ñ (año)."
   ]
  },
  "como": {
   "formula": "tilde diacrítica distingue função; hiato acentua i/u tônico; -mente conserva a tilde",
   "linhas": [
    [
     "tú / tu; él / el; mí / mi",
     "pronome × possessivo/artigo",
     "Tú y tu hermano venís con él.",
     "Você e seu irmão vêm com ele."
    ],
    [
     "sí / si; más / mas",
     "sim/se; mais/mas",
     "Si quieres más, dime que sí.",
     "Se você quer mais, diga que sim."
    ],
    [
     "qué / que; cómo / como",
     "pergunta × ligação",
     "¿Qué quieres que haga?",
     "O que você quer que eu faça?"
    ],
    [
     "hiato",
     "día, río, baúl, oír",
     "El río está frío hoy.",
     "O rio está frio hoje."
    ],
    [
     "-mente",
     "fácilmente, rápidamente, lentamente",
     "Trabaja rápidamente y bien.",
     "Trabalha rapidamente e bem."
    ],
    [
     "solo / este / ese",
     "sem tilde na norma atual",
     "Este informe lo hice solo.",
     "Este relatório eu fiz sozinho."
    ]
   ],
   "notas": [
    "Palavras oxítonas (com a força na última sílaba; agudas, em espanhol) terminadas em vogal, n ou s levam tilde (café, camión, interés) — salvo -s precedido de consoante (robots, sem tilde); as paroxítonas (força na penúltima sílaba; graves, em espanhol) levam tilde quando não terminam em vogal, n ou s (árbol, lápiz), e também com -s precedido de consoante (bíceps); as proparoxítonas (força na antepenúltima sílaba; esdrújulas, em espanhol) e as que têm a sílaba tônica antes da antepenúltima (sobreesdrújulas) levam tilde sempre (máquina, técnico).",
    "A tilde de qué/cómo/cuándo/dónde aparece também na pergunta indireta: «No sé qué quieres», «Preguntó dónde vivía».",
    "Não acentue por imitação do português: em espanhol é examen, imagen, origen, sem tilde, embora o plural leve: exámenes, imágenes, orígenes.",
    "Letras que enganam o brasileiro: o h é mudo (hola, hacer); b e v têm o mesmo som (bien, vaso); g antes de e/i e o j soam fortes, como um «rr» aspirado (gente, jefe, girar); o c antes de e/i (cena, cielo) e o z (zapato, zorro) soam como s na maior parte da América (seseo) e com distinção em grande parte da Espanha; na maioria das variedades, ll e y soam parecidos (yeísmo: llave, ya); no Rio da Prata soam como o nosso «j» de «já»; r simples é vibrante leve e rr é forte (pero = mas, perro = cachorro; caro × carro); ñ é o nosso «nh» (año = ano; sem o ñ, ano em espanhol é outra palavra, «ânus»); e o u é mudo em que/gue (queso, guerra), mas soa em güe (pingüino).",
    "A conjunção y (e) vira e antes de palavra começada por i-/hi- quando o i é vogal plena, com som de vogal inteira (padres e hijos = pais e filhos; español e inglés); mantém-se y quando o i inicial forma ditongo (duas vogais na mesma sílaba) com a vogal seguinte, com som consonantal (nieve y hielo = neve e gelo; tigre y hiena). A conjunção o (ou) vira u antes de o-/ho- (siete u ocho = sete ou oito; ayer u hoy = ontem ou hoje)."
   ]
  },
  "exemplos": [
   [
    "¿Tú sabes dónde está tu llave?",
    "Você sabe onde está sua chave?"
   ],
   [
    "Él me dijo que sí, que viene mañana.",
    "Ele me disse que sim, que vem amanhã."
   ],
   [
    "Este libro es para mí, no para ti.",
    "Este livro é para mim, não para você."
   ],
   [
    "El día está frío y el río lleva mucha agua.",
    "O dia está frio e o rio leva muita água."
   ],
   [
    "Quiero más café, pero sin azúcar.",
    "Quero mais café, mas sem açúcar."
   ],
   [
    "El técnico revisó el decantador rápidamente.",
    "O técnico revisou o decanter rapidamente."
   ],
   [
    "¿Cómo está la vibración del motor hoy?",
    "Como está a vibração do motor hoje?"
   ],
   [
    "Este sensor mide la temperatura fácilmente.",
    "Este sensor mede a temperatura facilmente."
   ],
   [
    "Si el eje se calienta más, paramos el equipo.",
    "Se o eixo esquentar mais, paramos o equipamento."
   ],
   [
    "El informe lo terminé solo, sin ayuda.",
    "O relatório eu terminei sozinho, sem ajuda."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: com tilde × sem tilde",
   "texto": "A mesma sequência de letras muda de função conforme o acento. Leia o par e repare no papel de cada palavra na frase.",
   "pares": [
    [
     "Tú tienes tu libro.",
     "Você tem seu livro. (tú pronome, tu possessivo)"
    ],
    [
     "Él lee el informe.",
     "Ele lê o relatório. (él pronome, el artigo)"
    ],
    [
     "¿Qué quieres?",
     "O que você quer? (pergunta)"
    ],
    [
     "Quiero que vengas.",
     "Quero que você venha. (conjunção que)"
    ]
   ]
  },
  "erros": [
   [
    "Tu sabes donde está el taller?",
    "¿Tú sabes dónde está el taller?",
    "Tú pronome e dónde de pergunta levam tilde, e a pergunta abre com ¿."
   ],
   [
    "Trabaja rapidamente en la planta.",
    "Trabaja rápidamente en la planta.",
    "O advérbio em -mente conserva a tilde de rápido: rápidamente."
   ],
   [
    "El rio está frio hoy.",
    "El río está frío hoy.",
    "Río e frío têm hiato com i tônico: levam tilde."
   ]
  ],
  "resumo": [
   "Tilde diacrítica: tú/tu, él/el, mí/mi, sí/si, más/mas, qué/que.",
   "Hiato com i/u tônico leva tilde: día, río, oír, baúl.",
   "-mente conserva a tilde do adjetivo: fácilmente, rápidamente.",
   "Solo e demonstrativos, em geral, sem tilde na norma atual.",
   "Letras: h mudo, b/v iguais, g/j fortes, ll/y, pero × perro, ñ = nh, u mudo em que/gue; y vira e (padres e hijos, mas nieve y hielo), o vira u (siete u ocho)."
  ],
  "treino": [
   [
    "Corrija: «Tu quieres mas café?» E leia em voz alta: hola, bien, vaso, gente, jefe, llave, pero, perro, año, cena, zapato, queso, guerra.",
    "«¿Tú quieres más café?» Tú é pronome, más é quantidade, e a pergunta abre com ¿. Na leitura: hola com h mudo (o h não se pronuncia), bien/vaso com b e v de mesmo som, gente/jefe com som forte, llave com o ll soando como o y de ya na maioria das variedades (um som próximo do i consonantal de «ioga»; no Rio da Prata, como o nosso «j» de «já»), pero leve × perro forte, año com som de «nh», cena/zapato com c e z soando como s na maior parte da América (seseo; com distinção em grande parte da Espanha) e queso/guerra com u mudo depois de q/g."
   ],
   [
    "Forme o advérbio: fácil → ___; lento → ___.",
    "«fácilmente» e «lentamente». O -mente conserva a tilde do adjetivo: fácil tem, lento não."
   ],
   [
    "Corrija: «No sé que quieres ni donde está el sensor». E reescreva na forma recomendada pela norma atual: «Sólo quiero un café». E corrija: «El rio está frio».",
    "«No sé qué quieres ni dónde está el sensor». Na pergunta indireta, qué e dónde mantêm a tilde. «Solo quiero un café»: a forma recomendada é solo, sem tilde, mesmo valendo «só»; a tilde (sólo) só se admite quando quem escreve julga que há risco de ambiguidade com solo = «sozinho». «El río está frío»: í tônico junto de vogal aberta leva tilde de hiato (río, frío), como día e baúl."
   ]
  ]
 },
 {
  "id": "e43",
  "n": 45,
  "nivel": "B1",
  "titulo": "Conectores: causa, consequência e contraste",
  "subtitulo": "Porque, como, ya que, por eso, sin embargo, aunque, además, en cambio, pero × sino",
  "objetivo": "Ligar ideias com conectores de causa, consequência, contraste, adição e concessão, e corrigir com pero × sino.",
  "ideia": [
   "Conectores são as palavras que mostram a relação entre duas ideias. Para causa, porque responde ao por qué e vem depois da ideia principal («No salí porque llovía»); como, com sentido causal, abre a frase e apresenta a causa como conhecida («Como llovía, no salí»); ya que também introduz causa conhecida ou evidente («Ya que estás aquí, ayúdame»). Não confunda porque (porque, junto) com por qué (por que, em pergunta) nem com porqué (o motivo, substantivo).",
   "Para consequência, por eso e así que apontam o resultado: «Llovía mucho; por eso no salí», «Estoy cansado, así que me voy a dormir». E a consecutiva mede o grau que gera o resultado: tan + adjetivo + que / tanto que («La vibración subió tanto que paramos el decantador»). Para contraste, sin embargo marca oposição ao esperado («Estudia mucho; sin embargo, saca notas bajas») e en cambio compara duas situações («A mí me gusta el café; a él, en cambio, el té»). Además soma informação («Además, es barato») e aunque introduz concessão, com indicativo para fato e subjuntivo para hipótese, como você já viu.",
   "Em relatório técnico, esses conectores são o que transforma uma lista de fatos em explicação: causa (porque, ya que), consequência (por eso, así que, tan… que), contraste (sin embargo, en cambio), adição (además) e correção (pero × sino). Escolher o conector certo é metade da clareza do texto."
  ],
  "quando": {
   "intro": "Escolha pelo tipo de relação entre as ideias:",
   "sinais": [
    "Causa depois da ideia: porque; causa conhecida: como (em geral no início) e ya que (no início ou depois: No salí, ya que llovía = Não saí, já que chovia).",
    "Consequência: por eso, así que; consecutiva com grau: tan + adjetivo + que, tanto que (estaba tan cansado que se durmió).",
    "Contraste com o esperado: sin embargo; comparação entre dois lados: en cambio (por outro lado).",
    "Adição de argumento: además.",
    "Concessão: aunque + indicativo (fato) ou subjuntivo (hipótese).",
    "Correção depois de negação: sino (No es el sello, sino la correa); com verbo conjugado, sino que; não só… mas também: no solo… sino también."
   ]
  },
  "como": {
   "formula": "causa: porque / como / ya que | consequência: por eso / así que / tan… que | contraste: sin embargo / en cambio | correção: pero × sino",
   "linhas": [
    [
     "porque",
     "ideia + porque + causa",
     "No vine porque estaba enfermo.",
     "Não vim porque estava doente."
    ],
    [
     "como / ya que",
     "causa conhecida + ideia",
     "Como hacía frío, cerré la ventana.",
     "Como fazia frio, fechei a janela."
    ],
    [
     "por eso / así que",
     "causa + consequência",
     "Llovía; por eso nos quedamos en casa.",
     "Chovia; por isso ficamos em casa."
    ],
    [
     "sin embargo",
     "ideia + oposição inesperada",
     "Es caro; sin embargo, lo compré.",
     "É caro; no entanto, comprei."
    ],
    [
     "en cambio",
     "comparação entre dois lados",
     "Yo trabajo de día; él, en cambio, de noche.",
     "Eu trabalho de dia; ele, por outro lado, de noite."
    ],
    [
     "además",
     "adição de informação",
     "Es rápido y, además, barato.",
     "É rápido e, além disso, barato."
    ]
   ],
   "notas": [
    "Porque junto é causa; por qué separado e com tilde é pergunta; porqué junto e com tilde é substantivo («el porqué de la falla»).",
    "Como causal vai em geral no início da frase, e ya que pode vir no início ou depois da ideia principal; como de comparação («tan alto como tú») é outra estrutura.",
    "Sin embargo e en cambio costumam vir entre vírgulas ou depois de ponto e vírgula, marcando a pausa do contraste.",
    "Pero × sino: pero opõe sem negar o anterior («Es caro, pero bueno» = É caro, mas bom); depois de negação, a correção usa sino («No es el sello, sino la correa» = Não é o selo, e sim a correia) e, com verbo conjugado, sino que («No paró por vibración, sino que paró por temperatura» = Não parou por vibração, e sim por temperatura). E «não só… mas também» é no solo… sino también.",
    "Consecutiva: tan + adjetivo + que / tanto que + consequência — «Estaba tan cansado que se durmió» (estava tão cansado que dormiu); «La vibración subió tanto que paramos el decantador» (a vibração subiu tanto que paramos o decanter). Não confundir com tan… como, que é igualdade (tan alto como tú)."
   ]
  },
  "exemplos": [
   [
    "No salí porque estaba lloviendo mucho.",
    "Não saí porque estava chovendo muito."
   ],
   [
    "Como no había autobús, volví caminando.",
    "Como não havia ônibus, voltei caminhando."
   ],
   [
    "Estaba cansado; por eso me acosté temprano.",
    "Estava cansado; por isso deitei cedo."
   ],
   [
    "El restaurante es caro; sin embargo, la comida es excelente.",
    "O restaurante é caro; no entanto, a comida é excelente."
   ],
   [
    "A mí me gusta el invierno; a mi hermano, en cambio, el verano.",
    "Eu gosto do inverno; meu irmão, por outro lado, do verão."
   ],
   [
    "La vibración subió porque el rodamiento estaba dañado.",
    "A vibração subiu porque o rolamento estava danificado."
   ],
   [
    "Ya que el decantador está parado, revisamos también el eje.",
    "Já que o decanter está parado, revisamos também o eixo."
   ],
   [
    "El sensor falló dos veces; así que lo cambiamos.",
    "O sensor falhou duas vezes; então o trocamos."
   ],
   [
    "No era el sello, sino la correa: estaba tan floja que la vibración subió de golpe.",
    "Não era o selo, e sim a correia: estava tão frouxa que a vibração subiu de repente."
   ],
   [
    "Además de medir la vibración, revisé la temperatura del motor.",
    "Além de medir a vibração, revisei a temperatura do motor."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: porque × por qué × porqué; sin embargo × en cambio",
   "texto": "Porque explica, por qué pergunta e porqué nomeia o motivo. Sin embargo opõe ao esperado; en cambio compara dois lados sem necessariamente surpreender.",
   "pares": [
    [
     "No vine porque estaba enfermo.",
     "Não vim porque estava doente. (causa)"
    ],
    [
     "¿Por qué no viniste?",
     "Por que você não veio? (pergunta)"
    ],
    [
     "No entiendo el porqué de la falla.",
     "Não entendo o motivo da falha. (substantivo)"
    ],
    [
     "Estudia mucho; sin embargo, saca notas bajas. Yo duermo poco; él, en cambio, duerme mucho.",
     "Estuda muito; no entanto, tira notas baixas. Eu durmo pouco; ele, por outro lado, dorme muito. (sin embargo: contra o esperado; en cambio: comparação)"
    ]
   ]
  },
  "erros": [
   [
    "¿Porque no viniste ayer?",
    "¿Por qué no viniste ayer?",
    "Na pergunta usa-se por qué, separado e com tilde."
   ],
   [
    "Como estaba cansado porque me acosté temprano.",
    "Como estaba cansado, me acosté temprano.",
    "Como causal já apresenta a causa; não se soma porque na mesma relação."
   ],
   [
    "Sin embargo de que llovía, salí a caminar.",
    "Aunque llovía, salí a caminar.",
    "Sin embargo não introduz oração com de que; a concessão com fato conhecido usa aunque + indicativo."
   ]
  ],
  "resumo": [
   "Causa: porque (depois); causa conhecida: como (em geral no início) e ya que (no início ou depois).",
   "Consequência: por eso, así que; consecutiva com grau: tan + adjetivo + que, tanto que (estaba tan cansado que se durmió).",
   "Contraste: sin embargo (inesperado), en cambio (por outro lado, comparação); adição: además.",
   "Porque explica, por qué pergunta, porqué é o motivo.",
   "Pero opõe sem negar; depois de negação, sino corrige e sino que traz verbo conjugado: no solo… sino también."
  ],
  "treino": [
   [
    "Complete com causa conhecida no início: «___ no hay repuestos, esperamos hasta el lunes» (como/por eso).",
    "«Como». Causa conhecida abrindo a frase pede como; por eso marcaria consequência."
   ],
   [
    "(a) Complete: «Cambiamos el rodamiento; ___, la vibración siguió alta» (sin embargo/además). (b) Corrija: «No es el sello, ___ la correa» (sino/pero). (c) Complete a concessão: «___ llueve, salimos igual» (embora, fato real). (d) Complete: «No solo vibra, ___ también hace ruido» (mas). (e) Complete: «Es caro, ___ bueno» (mas, sem negação antes). (f) E some uma informação: «O sensor é novo e, além disso, preciso». (g) E diga com ya que e en cambio: «Já que não há peça de reposição, esperamos; o decanter 1 vibra pouco; o 2, em compensação, vibra muito».",
    "(a) «sin embargo». O resultado contraria o esperado, então o contraste é sin embargo. (b) «sino»: depois de negação, a correção usa sino, não pero. (c) «Aunque llueve, salimos igual»: aunque + indicativo concede um fato real. (d) «sino también»: no solo… sino también soma depois da negação. (e) «pero»: sem negação antes, o contraste simples é pero; sino só corrige depois de negação (no es el sello, sino la correa). (f) «El sensor es nuevo y, además, preciso»: además soma um argumento novo, sem contraste. (g) «Ya que no hay repuesto, esperamos; el decantador 1 vibra poco; el 2, en cambio, vibra mucho»: ya que apresenta a causa conhecida e en cambio compara dois lados."
   ],
   [
    "Traduza: «A vibração subiu porque o rolamento estava danificado; por isso paramos o decanter».",
    "«La vibración subió porque el rodamiento estaba dañado; por eso paramos el decantador». Porque marca a causa e por eso, a consequência."
   ]
  ]
 },
 {
  "id": "rev-es-b1",
  "n": 46,
  "nivel": "B1",
  "tipo": "revisao",
  "titulo": "Revisão do B1",
  "subtitulo": "Subjuntivo, condicionais, passiva e conectores",
  "objetivo": "Consolidar o B1: tempos compostos, subjuntivo, si, passiva, relativos, estilo indireto, perífrases, mudança, falsos amigos, acentuação e conectores.",
  "ideia": [
   "Este nível deu o salto do fato para a atitude: você aprendeu a marcar o que já tinha acontecido (pluscuamperfecto), o que já estará pronto ou teria acontecido (futuro e condicional perfectos) e, sobretudo, a usar o subjuntivo para desejo, emoção, dúvida, avaliação, tempo futuro e finalidade. Com si, você separou a condição possível da imaginada e aprendeu a formar o subjuntivo imperfecto.",
   "Também entraram as ferramentas de texto e de precisão: passiva e se, relativos, estilo indireto, perífrases de fase e duração, verbos de mudança, falsos amigos, acentuação que muda sentido e conectores de causa, consequência e contraste. A revisão abaixo mistura tudo, como acontece numa conversa ou num relatório de verdade."
  ],
  "checklist": [
   "Você já consegue contar o que já tinha acontecido antes de outro fato passado (había hecho).",
   "Você já consegue dizer o que já estará pronto num prazo futuro, supor o passado (habré hecho) e falar do passado imaginado que não aconteceu (habría hecho).",
   "Você já consegue formar o subjuntivo presente, incluindo sea, vaya, sepa, dé, esté e haya.",
   "Você já consegue usar o subjuntivo com desejo, emoção, dúvida, avaliação e influência (quiero que, no creo que, te pido que).",
   "Você já consegue usar o subjuntivo com cuando de futuro, hasta que, antes de que, para que, sin que, a menos que, en caso de que, con tal de que, siempre que (desde que), aunque de hipótese e ojalá.",
   "Você já consegue montar condicionais reais e irreais de presente e formar o subjuntivo imperfecto (tuviera).",
   "Você já consegue usar a passiva com ser, a passiva reflexa e o se impessoal sem misturá-las.",
   "Você já consegue ligar frases com que, quien, cuyo, donde, lo que e lo importante.",
   "Você já consegue relatar afirmações e perguntas ajustando tempos e referências.",
   "Você já consegue marcar fase e duração com acabar de, volver a, dejar de, ponerse a/echar a, llevar + gerúndio e soler.",
   "Você já consegue distinguir ser/estar + adjetivo (listo, aburrido, malo) e usar ponerse, quedarse, volverse, hacerse e llegar a ser.",
   "Você já consegue evitar os falsos amigos principais, acentuar os casos gramaticais, ler as letras que enganam e ligar ideias com conectores, incluindo pero × sino, no solo… sino también e a consecutiva tan/tanto… que."
  ],
  "resumo": [
   "Tempos compostos: había hecho, habré hecho, habría hecho, com particípio invariável.",
   "Subjuntivo presente depois de desejo, emoção, dúvida, avaliação, cuando futuro e finalidade.",
   "Si real com presente; si irreal com subjuntivo imperfecto + condicional.",
   "Se, relativos, estilo indireto, perífrases, mudança, falsos amigos, tilde e conectores fecham o nível."
  ],
  "treino": [
   [
    "Complete: «Cuando llegué a la planta, el decantador ya ___ (parar)». E diga «já tinha feito» (yo).",
    "«había parado». A parada aconteceu antes de outro fato passado (llegué): pluscuamperfecto. «Ya había hecho»: había + particípio."
   ],
   [
    "Complete: «Para el viernes ya ___ (cambiar, nosotros) los rodamientos». E com condicional perfecto: «Con más tiempo, ___ (revisar, nosotros) el eje ayer».",
    "«habremos cambiado» e «habríamos revisado». Conclusão projetada para um prazo futuro pede futuro perfecto; passado imaginado pede condicional perfecto."
   ],
   [
    "Complete: «Quiero que tú ___ (revisar) la vibración» e «No creo que la fuga ___ (ser) del sello».",
    "«revises» e «sea». Desejo sobre a ação de outra pessoa e crença negada pedem que + subjuntivo."
   ],
   [
    "(a) Complete: «Cuando ___ (bajar) la vibración, arrancamos de nuevo». (b) Complete: «No salgo a menos que ___ (dejar) de llover; en caso de que ___ (llover), me quedo en casa».",
    "(a) «baje». Cuando referido ao futuro pede subjuntivo presente. (b) «deje» e «llueva»: a menos que e en caso de que pedem subjuntivo, porque a condição é projetada, não fato confirmado."
   ],
   [
    "Complete: «Si ___ (tener) un sensor de repuesto, lo cambiaría hoy».",
    "«tuviera». Condição imaginada: si + subjuntivo imperfecto, resultado no condicional."
   ],
   [
    "Complete: «Se ___ (vender) repuestos en esta tienda».",
    "«venden». Passiva reflexa: o verbo concorda com repuestos."
   ],
   [
    "Complete: «La empresa ___ equipos revisamos es de la región».",
    "«cuyos». Posse concordando com o possuído, equipos (masculino plural): cuyos."
   ],
   [
    "Relate dias depois: El supervisor dijo: «Revisaré el informe mañana».",
    "«El supervisor dijo que revisaría el informe al día siguiente». Futuro vira condicional e, relatando dias depois, mañana vira al día siguiente (relatando no mesmo dia, também «revisaría el informe mañana»)."
   ],
   [
    "Complete: «El equipo lleva tres días ___ (trabajar) sin alarma».",
    "«trabajando». Duração até agora com llevar + gerúndio."
   ],
   [
    "Complete: «La bomba ya está ___; puedes arrancar» (listo, com o sentido de pronto).",
    "«lista» com está: estar listo é estar pronto (concorda com la bomba); ser listo seria ser esperto/esperta."
   ],
   [
    "(a) Complete com o conector: «Cambiamos el aceite; ___, la temperatura siguió alta» (sin embargo/además). (b) Corrija com sino: «No es el rodamiento, ___ el eje» (sino/pero). (c) Complete a consecutiva: «La vibración subió ___ que paramos el decantador» (tanto/como).",
    "(a) «sin embargo». O resultado contraria o esperado, então o contraste é sin embargo; además só somaria informação. (b) «sino»: depois de negação, a correção usa sino (com verbo conjugado seria sino que). (c) «tanto»: tanto que marca a consequência; tan… como seria igualdade."
   ],
   [
    "Corrija e complete: «Tu sabes donde está el taller?», e traduza «oficina mecânica» para o espanhol.",
    "«¿Tú sabes dónde está el taller?» Tú e dónde levam tilde, a pergunta abre com ¿, e oficina mecânica em espanhol é taller (oficina é escritório)."
   ]
  ]
 },
 {
  "id": "e44",
  "n": 47,
  "nivel": "B2",
  "titulo": "Subjuntivo imperfecto: usos completos",
  "subtitulo": "como si, ojalá, quisiera e o passado da vontade",
  "objetivo": "Usar o subjuntivo imperfecto para hipóteses irreais no presente, desejos improváveis, cortesia e pedidos relatados no passado.",
  "ideia": [
   "Você já formou o subjuntivo imperfecto (a forma de tuviera, fuera, hablara) ao estudar as condicionais irreais com si. Agora é hora de ver o mapa completo: esse tempo aparece quando a situação é imaginada, improvável ou contrária à realidade de agora, e também quando o verbo principal está no passado e pede subjuntivo (pidió que viniera = pediu que viesse). Pense nele como o parceiro de passado do subjuntivo presente: quiero que vengas vira quiso que vinieras; es importante que lo revises vira era importante que lo revisaras.",
   "Quatro usos merecem atenção especial. Com como si (como se), o subjuntivo imperfecto é a forma esperada: habla como si supiera todo. Com ojalá, ele marca desejo improvável ou contrário ao fato: ¡Ojalá tuviera más tiempo! (mas não tenho). Nas formas de cortesia quisiera e pudiera, ele suaviza o pedido, como o nosso «gostaria». E nas condicionais irreais, si + subjuntivo imperfecto combina com o condicional simples: si tuviera tiempo, iría.",
   "Na formação, a regra continua a mesma: parte-se da terceira pessoa do plural do pretérito indefinido (o passado de fato concluído), tira-se o -ron e acrescenta-se -ra, -ras, -ra, -ramos (com tilde: habláramos), -rais, -ran. Existe também a série em -se (hablase, hablases...), equivalente em geral, mais comum na escrita formal e em parte da Espanha; para produzir, a série em -ra é a escolha segura em qualquer variedade."
  ],
  "quando": {
   "intro": "O subjuntivo imperfecto aparece nestes contextos principais:",
   "sinais": [
    "Hipótese irreal no presente ou futuro: si tuviera dinero, viajaría (se eu tivesse dinheiro, viajaria).",
    "Depois de como si: actúa como si no pasara nada (age como se nada estivesse acontecendo).",
    "Com ojalá para desejo improvável: ¡Ojalá viniera mañana! (tomara que viesse amanhã — acho difícil).",
    "Cortesia com quisiera/pudiera: quisiera hablar con usted (gostaria de falar com o senhor/a senhora).",
    "Verbo principal no passado pedindo subjuntivo: me pidió que lo ayudara; era necesario que salieras temprano. (Pedido ainda válido pode manter o presente: me pidió que lo revise hoy.)",
    "Finalidade, tempo ou concessão referidos ao passado: lo dejé listo para que lo usaras; antes de que llegara el jefe.",
    "Dúvida ou avaliação no passado: no creía que fuera verdad; era una lástima que no vinieras."
   ]
  },
  "como": {
   "formula": "3ª pessoa do plural do indefinido sem -ron + -ra/-ras/-ra/-ramos (com tilde na vogal tônica antes de -ramos: habláramos)/-rais/-ran",
   "linhas": [
    [
     "hablar → hablaron",
     "habla- + -ra",
     "Si hablara español, viajaría más.",
     "Se eu falasse espanhol, viajaria mais."
    ],
    [
     "tener → tuvieron",
     "tuvie- + -ra",
     "¡Ojalá tuviera más tiempo libre!",
     "Tomara que eu tivesse mais tempo livre!"
    ],
    [
     "ser/ir → fueron",
     "fue- + -ra",
     "Me pidió que fuera a su oficina.",
     "Me pediu que fosse ao escritório."
    ],
    [
     "querer → quisieron",
     "quisie- + -ra (cortesia)",
     "Quisiera reservar una mesa para dos.",
     "Gostaria de reservar uma mesa para dois."
    ],
    [
     "dormir → durmieron",
     "durmie- + -ra",
     "Hablaba bajito como si el niño durmiera.",
     "Falava baixinho como se a criança estivesse dormindo."
    ]
   ],
   "notas": [
    "Os irregulares herdam a base do indefinido: tuviera, estuviera, hiciera, dijera, pudiera, supiera, viniera, trajera, diera, viera. Não é preciso decorar outra lista.",
    "A forma de nosotros leva tilde: habláramos, tuviéramos, fuéramos. É um erro comum esquecê-la na escrita.",
    "Ojalá + subjuntivo presente = desejo possível (¡Ojalá venga mañana!); ojalá + subjuntivo imperfecto = desejo improvável ou contrário ao presente. A escolha mostra o quanto você acredita.",
    "Quisiera não é passado: é presente de cortesia, equivalente a «gostaria». O mesmo vale para pudiera em «¿Pudiera ayudarme?» em registros formais de alguns países; no uso geral, ¿Podría ayudarme? é a forma mais comum."
   ]
  },
  "exemplos": [
   [
    "Si tuviera vacaciones, viajaría a la playa.",
    "Se eu tivesse férias, viajaria para a praia."
   ],
   [
    "Habla como si supiera todo, pero no es así.",
    "Fala como se soubesse tudo, mas não é assim."
   ],
   [
    "¡Ojalá viviera más cerca de mi familia!",
    "Tomara que eu morasse mais perto da minha família!"
   ],
   [
    "Salió sin que nadie lo viera.",
    "Saiu sem que ninguém o visse."
   ],
   [
    "Mi madre me pidió que la llamara al llegar.",
    "Minha mãe me pediu que ligasse para ela ao chegar."
   ],
   [
    "Si el rodamiento estuviera dañado, haría más ruido.",
    "Se o rolamento estivesse danificado, faria mais ruído."
   ],
   [
    "El decantador vibra como si estuviera desbalanceado.",
    "O decanter vibra como se estivesse desbalanceado."
   ],
   [
    "Era importante que revisáramos la correa antes del arranque.",
    "Era importante que revisássemos a correia antes da partida."
   ],
   [
    "El supervisor nos pidió que midiéramos la vibración otra vez.",
    "O supervisor nos pediu que medíssemos a vibração outra vez."
   ],
   [
    "¡Ojalá tuviéramos un repuesto en el almacén!",
    "Tomara que tivéssemos uma peça de reposição no almoxarifado!"
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: ojalá venga × ojalá viniera",
   "texto": "As duas frases são corretas; o que muda é a expectativa de quem fala. Com o subjuntivo presente, o desejo é visto como possível. Com o subjuntivo imperfecto, quem fala considera o desejo improvável ou sabe que a realidade é outra. O mesmo contraste vale para si: si viene (se ele vier — possível) × si viniera (se ele viesse — hipótese).",
   "pares": [
    [
     "¡Ojalá venga mañana!",
     "Tomara que venha amanhã! (é possível)"
    ],
    [
     "¡Ojalá viniera mañana!",
     "Tomara que viesse amanhã! (acho difícil)"
    ],
    [
     "Si tengo tiempo, te ayudo.",
     "Se eu tiver tempo, te ajudo. (possível)"
    ],
    [
     "Si tuviera tiempo, te ayudaría.",
     "Se eu tivesse tempo, te ajudaria. (hipótese; hoje não tenho)"
    ]
   ]
  },
  "erros": [
   [
    "Habla como si sabe todo.",
    "Habla como si supiera todo.",
    "Depois de como si, usa-se o subjuntivo imperfecto (ou o pluscuamperfecto para o passado), não o indicativo."
   ],
   [
    "¡Ojalá tendría más tiempo!",
    "¡Ojalá tuviera más tiempo!",
    "Depois de ojalá não entra o condicional; o desejo improvável pede subjuntivo imperfecto."
   ],
   [
    "Me pidió que lo ayudo ayer.",
    "Me pidió que lo ayudara ayer.",
    "O verbo principal está no passado (pidió), então o subjuntivo também vai para o passado: ayudara."
   ]
  ],
  "resumo": [
   "Formação: base da 3ª pessoa do plural do indefinido sem -ron + -ra (hablaron → hablara; tuvieron → tuviera; em nosotros, tilde na vogal tônica antes de -ramos: habláramos, tuviéramos).",
   "Hipótese irreal: si tuviera…, haría…; como si + subjuntivo imperfecto.",
   "Ojalá + subjuntivo imperfecto = desejo improvável; com subjuntivo presente, desejo possível.",
   "Quisiera = «gostaria» (cortesia no presente, não passado).",
   "Verbo principal no passado + subjuntivo → em geral subjuntivo imperfecto: pidió que viniera. Se o pedido continua válido no momento do relato, o subjuntivo presente pode se manter: me pidió que lo revise hoy."
  ],
  "treino": [
   [
    "Complete com a forma adequada: «Si yo ___ (tener) un coche, iría a verte.»",
    "«tuviera». É uma hipótese irreal no presente: si + subjuntivo imperfecto (tuviera) combinando com o condicional iría."
   ],
   [
    "Transforme para o passado: «Te pido que me ayudes» → «Te pedí que me ___.»",
    "«ayudaras». O verbo principal foi para o passado (pedí), então o subjuntivo presente ayudes vira subjuntivo imperfecto ayudaras."
   ],
   [
    "(a) Qual frase mostra que o desejo é improvável: a) ¡Ojalá llueva mañana! b) ¡Ojalá lloviera mañana! (b) E como pedir com cortesia «Eu gostaria de falar com o senhor»? (c) E «Fala como se soubesse tudo»?",
    "(a) «lloviera», opção b. O subjuntivo imperfecto apresenta a chuva como improvável; a outra opção, com subjuntivo presente, trata o desejo como possível. (b) Cortesia: «Quisiera hablar con usted»: quisiera é subjuntivo imperfecto com valor de presente educado. (c) «Habla como si supiera todo»: como si + subjuntivo imperfecto."
   ]
  ]
 },
 {
  "id": "e45",
  "n": 48,
  "nivel": "B2",
  "titulo": "Subjuntivo perfecto e pluscuamperfecto",
  "subtitulo": "haya hecho, hubiera hecho e o arrependimento com ojalá",
  "objetivo": "Falar de ações já concluídas dentro do mundo do subjuntivo: esperança e dúvida sobre o passado recente, e arrependimento pelo que não aconteceu.",
  "ideia": [
   "Os tempos compostos do subjuntivo combinam o verbo haber no subjuntivo com o particípio. O subjuntivo perfecto (haya hecho) olha para uma ação concluída antes de um ponto presente ou futuro: espero que haya llegado bien (espero que tenha chegado bem). O subjuntivo pluscuamperfecto (hubiera hecho) olha para uma ação anterior a um ponto já passado, ou para um passado que não aconteceu: ¡Ojalá hubiera estudiado más! (tomara que eu tivesse estudado mais — não estudei).",
   "A diferença prática é de referência. Se você comenta agora algo que pode já ter acontecido, usa haya + particípio: no creo que haya terminado todavía. Se o arrependimento, a dúvida ou a avaliação se referem a um momento passado, usa hubiera + particípio: lamenté que no hubieras venido (lamentei que você não tivesse vindo). O pluscuamperfecto também aparece depois de como si para um passado imaginado: me miró como si hubiera visto un fantasma.",
   "Os particípios são os mesmos do pretérito perfecto, incluindo os irregulares: hecho, dicho, visto, puesto, abierto, escrito, vuelto, roto, muerto. E, como nos outros tempos compostos, o particípio não concorda com o sujeito: ella haya llegado, ellos hubieran llegado — sempre llegado."
  ],
  "quando": {
   "intro": "Use cada forma conforme o ponto de referência:",
   "sinais": [
    "Esperança, emoção ou dúvida sobre algo já concluído: espero que hayas dormido bien; me alegra que haya venido.",
    "Negação de crença sobre o passado: no creo que haya llegado todavía.",
    "Ação concluída antes de um momento futuro, com cuando e similares: cuando haya terminado, te llamo.",
    "Arrependimento com ojalá: ¡Ojalá hubiera traído el paraguas! (não trouxe).",
    "Avaliação ou emoção no passado sobre fato anterior: era una lástima que no hubieras venido.",
    "Como si + passado imaginado: habla como si hubiera estado allí.",
    "Hipótese irreal no passado com si: si hubiera sabido, habría venido (tema detalhado na próxima lição)."
   ]
  },
  "como": {
   "formula": "haya/hayas/haya/hayamos/hayáis/hayan + particípio · hubiera/hubieras/hubiera/hubiéramos/hubierais/hubieran + particípio",
   "linhas": [
    [
     "subjuntivo perfecto",
     "haya + particípio",
     "Espero que haya llegado el paquete.",
     "Espero que o pacote tenha chegado."
    ],
    [
     "dúvida sobre o passado",
     "no creo que + haya + particípio",
     "No creo que haya terminado el informe.",
     "Não acho que tenha terminado o relatório."
    ],
    [
     "futuro concluído",
     "cuando + haya + particípio",
     "Cuando haya terminado, te llamo.",
     "Quando eu tiver terminado, te ligo."
    ],
    [
     "arrependimento",
     "ojalá + hubiera + particípio",
     "¡Ojalá hubiera dormido más!",
     "Tomara que eu tivesse dormido mais!"
    ],
    [
     "passado do passado",
     "hubiera + particípio",
     "Lamenté que no hubieras venido.",
     "Lamentei que você não tivesse vindo."
    ]
   ],
   "notas": [
    "Também existe a série hubiese (hubiese hecho), equivalente a hubiera hecho, mais frequente na escrita formal. Para produzir, hubiera é a forma geral.",
    "Não confunda había hecho (pluscuamperfecto do indicativo: fato real anterior a outro passado) com hubiera hecho (subjuntivo: hipótese, arrependimento ou subordinação). «Cuando llegué, ya había salido» é fato; «ojalá hubiera salido antes» é desejo não realizado.",
    "Com cuando e referência futura, o subjuntivo perfecto marca que a primeira ação estará concluída: cuando hayas terminado de comer, salimos. O presente do subjuntivo (cuando termines) também é possível, sem enfatizar a conclusão.",
    "O particípio fica invariável nos tempos compostos: «las bombas que haya revisado», nunca «revisadas» depois de haber."
   ]
  },
  "exemplos": [
   [
    "Espero que hayas tenido un buen viaje.",
    "Espero que você tenha tido uma boa viagem."
   ],
   [
    "Me alegra que hayas venido a la fiesta.",
    "Fico feliz por você ter vindo à festa."
   ],
   [
    "No creo que haya llovido anoche.",
    "Não acho que tenha chovido ontem à noite."
   ],
   [
    "¡Ojalá hubiera ahorrado más dinero!",
    "Tomara que eu tivesse economizado mais dinheiro!"
   ],
   [
    "Cuando haya terminado de cenar, te llamo.",
    "Quando eu tiver terminado de jantar, te ligo."
   ],
   [
    "Espero que el técnico haya medido la vibración del decantador.",
    "Espero que o técnico tenha medido a vibração do decanter."
   ],
   [
    "No creo que hayan cambiado el rodamiento todavía.",
    "Não acho que tenham trocado o rolamento ainda."
   ],
   [
    "¡Ojalá hubiéramos detectado la falla antes!",
    "Tomara que tivéssemos detectado a falha antes!"
   ],
   [
    "El supervisor dudaba que hubiéramos terminado la revisión.",
    "O supervisor duvidava que tivéssemos terminado a revisão."
   ],
   [
    "Cuando hayamos ajustado el balanceo, repetiremos la medición.",
    "Quando tivermos ajustado o balanceamento, repetiremos a medição."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: haya hecho × hubiera hecho × había hecho",
   "texto": "As três formas falam de ação anterior, mas com estatutos diferentes. Había hecho apresenta um fato real anterior a outro passado. Haya hecho comenta, a partir do presente, algo que pode já ter acontecido. Hubiera hecho imagina um passado diferente ou subordina a um ponto passado. Trocar uma pela outra muda o sentido, não só o «tempo».",
   "pares": [
    [
     "Cuando llegué, él ya había salido.",
     "Quando cheguei, ele já tinha saído. (fato)"
    ],
    [
     "Espero que ya haya salido de casa.",
     "Espero que já tenha saído de casa. (comentário agora)"
    ],
    [
     "¡Ojalá hubiera salido antes!",
     "Tomara que tivesse saído antes! (não saiu)"
    ]
   ]
  },
  "erros": [
   [
    "Espero que has llegado bien.",
    "Espero que hayas llegado bien.",
    "Esperança sobre algo concluído pede subjuntivo perfecto (hayas llegado), não o indicativo has llegado."
   ],
   [
    "(arrependimento próprio, dito por quem não trouxe) ¡Ojalá haya traído el paraguas ayer!",
    "¡Ojalá hubiera traído el paraguas ayer!",
    "O arrependimento próprio sobre ontem, fato já definido, pede hubiera + particípio. Sem arrependimento, como esperança sobre fato não confirmado, ¡Ojalá haya traído el paraguas ayer! é correto (tomara que tenha trazido)."
   ],
   [
    "No creo que haya venida todavía.",
    "No creo que haya venido todavía.",
    "Depois de haber, o particípio é invariável: venido, sem concordar com o sujeito."
   ]
  ],
  "resumo": [
   "Subjuntivo perfecto: haya + particípio — ação concluída vista do presente/futuro.",
   "Subjuntivo pluscuamperfecto: hubiera + particípio — passado imaginado, arrependimento ou anterior a um ponto passado.",
   "Ojalá hubiera… expressa o que não aconteceu; ojalá haya… mantém a esperança aberta.",
   "Particípio invariável depois de haber; irregulares: hecho, visto, puesto, abierto, escrito."
  ],
  "treino": [
   [
    "Complete: «Espero que el paquete ya ___ (llegar).» E complete a dúvida: «No creo que ___ (llegar) todavía». E diga «espero que tenha feito» e «tomara que tivesse feito».",
    "«haya llegado». É uma esperança, no presente, sobre uma entrega que pode já ter acontecido: subjuntivo perfecto. «haya llegado»: no creo que + subjuntivo perfecto nega a certeza sobre o já ocorrido. «Espero que haya hecho» (esperança aberta) e «ojalá hubiera hecho» (arrependimento)."
   ],
   [
    "Complete com arrependimento: «¡Ojalá ___ (estudiar) más para el examen de ayer!»",
    "«hubiera estudiado». O exame já passou e o desejo é contrário ao fato: subjuntivo pluscuamperfecto."
   ],
   [
    "Complete marcando que a ação estará concluída antes do aviso: «Cuando ___ (terminar, tú) el informe, avísame.» (Há uma alternativa aceitável; justifique a sua.)",
    "«hayas terminado». A ação estará concluída antes do aviso futuro; cuando + subjuntivo perfecto marca essa conclusão prévia. (Também é possível «cuando termines», sem enfatizar a conclusão.)"
   ]
  ]
 },
 {
  "id": "e46",
  "n": 49,
  "nivel": "B2",
  "titulo": "Condicionais irreais no passado e mistas",
  "subtitulo": "si hubiera sabido, habría venido — e de haberlo sabido",
  "objetivo": "Imaginar passados diferentes, resultados no presente e usar a forma curta de haberlo sabido.",
  "ideia": [
   "A condicional irreal no passado descreve um mundo que não aconteceu: si hubiera sabido, habría venido (se eu tivesse sabido, teria vindo). A oração com si leva o subjuntivo pluscuamperfecto (hubiera + particípio) e a oração principal leva o condicional perfecto (habría + particípio). As duas metades falam do passado: a condição não se cumpriu e o resultado também não.",
   "Nas condicionais mistas, os tempos se cruzam. Uma condição passada pode ter resultado no presente: si hubiera estudiado ingeniería, ahora tendría otro trabajo. E uma característica presente pode explicar um resultado passado: si fueras más cuidadoso, no habrías roto la herramienta. O truque é perguntar, para cada metade, «isso é passado ou presente?» e escolher a forma correspondente.",
   "Existe ainda uma forma curta e muito usada, sobretudo na escrita e na fala cuidada: de + infinitivo composto (haber + particípio). De haberlo sabido, habría venido equivale a si lo hubiera sabido, habría venido. Com infinitivo simples, de tener tiempo, iría equivale a uma hipótese de presente/futuro. É uma estrutura útil em relatórios e e-mails formais."
  ],
  "quando": {
   "intro": "Reconheça e monte estes padrões:",
   "sinais": [
    "Passado irreal completo: si hubiera + particípio, habría + particípio.",
    "Condição passada, resultado presente: si hubiera estudiado, ahora tendría…",
    "Característica presente, resultado passado: si fuera más paciente, no habría gritado.",
    "Forma curta: de haberlo sabido, te lo habría dicho.",
    "Hipótese presente com de + infinitivo: de tener tiempo, te ayudaría.",
    "Arrependimento e crítica suave: si me hubieras avisado, te habría ayudado."
   ]
  },
  "como": {
   "formula": "si + hubiera + particípio → habría + particípio · de + haber + particípio → habría + particípio",
   "linhas": [
    [
     "passado irreal",
     "si hubiera hecho…, habría hecho…",
     "Si hubiera salido antes, habría llegado a tiempo.",
     "Se eu tivesse saído antes, teria chegado a tempo."
    ],
    [
     "mista: passado → presente",
     "si hubiera hecho…, tendría…",
     "Si hubiera ahorrado, ahora tendría un coche.",
     "Se eu tivesse economizado, agora teria um carro."
    ],
    [
     "mista: presente → passado",
     "si fuera…, habría hecho…",
     "Si fueras más ordenado, no habrías perdido las llaves.",
     "Se você fosse mais organizado, não teria perdido as chaves."
    ],
    [
     "forma curta",
     "de haber + particípio",
     "De haberlo sabido, habría venido.",
     "Se eu tivesse sabido, teria vindo."
    ],
    [
     "forma curta presente",
     "de + infinitivo",
     "De tener tiempo, te ayudaría.",
     "Se eu tivesse tempo, te ajudaria."
    ]
   ],
   "notas": [
    "Na oração principal, também se ouve hubiera + particípio no lugar de habría + particípio (si hubiera sabido, hubiera venido). É uma variante aceita e frequente; para escrever com segurança, habría é a forma recomendada como padrão geral.",
    "Depois de si, o condicional não entra na norma cuidada: não se diz «si habría sabido». A condição irreal pede sempre subjuntivo (imperfecto para presente, pluscuamperfecto para passado).",
    "O pronome se cola ao infinitivo na forma curta: de haberlo sabido, de haberla revisado. Sem pronome: de haber sabido la verdad…",
    "Em críticas, a estrutura pode soar dura; suavize com o contexto: «Si me hubieras avisado, te habría ayudado con gusto» soa colaborativo, não acusatório."
   ]
  },
  "exemplos": [
   [
    "Si hubiera dormido bien, no estaría tan cansado ahora.",
    "Se eu tivesse dormido bem, não estaria tão cansado agora."
   ],
   [
    "Si hubieras venido a la fiesta, te habrías divertido mucho.",
    "Se você tivesse vindo à festa, teria se divertido muito."
   ],
   [
    "De haberlo sabido, te habría llamado ayer.",
    "Se eu tivesse sabido, teria te ligado ontem."
   ],
   [
    "Si fuera más paciente, no habría discutido con mi hermano.",
    "Se eu fosse mais paciente, não teria discutido com meu irmão."
   ],
   [
    "Si hubiéramos ahorrado, ahora tendríamos una casa propia.",
    "Se tivéssemos economizado, agora teríamos uma casa própria."
   ],
   [
    "Si hubiéramos medido la vibración antes, habríamos detectado el desbalanceo.",
    "Se tivéssemos medido a vibração antes, teríamos detectado o desbalanceamento."
   ],
   [
    "De haber revisado la correa, habríamos evitado la parada.",
    "Se tivéssemos revisado a correia, teríamos evitado a parada."
   ],
   [
    "Si el decantador estuviera bien balanceado, no habría vibrado tanto ayer.",
    "Se o decanter estivesse bem balanceado, não teria vibrado tanto ontem."
   ],
   [
    "Si hubieras lubricado el rodamiento, ahora no haría ese ruido.",
    "Se você tivesse lubrificado o rolamento, agora ele não faria esse ruído."
   ],
   [
    "Si hubieran cambiado el filtro, la presión no habría subido.",
    "Se tivessem trocado o filtro, a pressão não teria subido."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: si hubiera sabido × si supiera",
   "texto": "A escolha depende de quando a condição se situa. Si supiera (subjuntivo imperfecto) imagina o presente: se eu soubesse agora, faria… Si hubiera sabido (pluscuamperfecto) imagina o passado: se eu tivesse sabido então, teria feito… O resultado acompanha: haría para presente, habría hecho para passado — salvo nas mistas, em que cada metade segue seu próprio tempo.",
   "pares": [
    [
     "Si supiera la respuesta, te la diría ahora.",
     "Se eu soubesse a resposta, te diria agora."
    ],
    [
     "Si hubiera sabido la respuesta, te la habría dicho ayer.",
     "Se eu tivesse sabido a resposta, teria te dito ontem."
    ],
    [
     "Si hubiera estudiado, ahora sabría la respuesta.",
     "Se eu tivesse estudado, agora saberia a resposta. (mista)"
    ]
   ]
  },
  "erros": [
   [
    "Si habría sabido, habría venido.",
    "Si hubiera sabido, habría venido.",
    "Depois de si, a condição irreal pede subjuntivo pluscuamperfecto (hubiera sabido), não o condicional habría."
   ],
   [
    "De haberlo sabido ayer, te lo diría ayer.",
    "De haberlo sabido ayer, te lo habría dicho ayer.",
    "Se a condição e o resultado são passados, o resultado pede condicional perfecto (habría dicho), não o condicional simples."
   ],
   [
    "Si hubieras venido, te divertirías mucho ayer.",
    "Si hubieras venido, te habrías divertido mucho ayer.",
    "Com ayer, o resultado também é passado: habrías divertido. Divertirías só caberia com resultado presente ou futuro."
   ]
  ],
  "resumo": [
   "Passado irreal: si hubiera + particípio, habría + particípio.",
   "Mistas: cada metade no seu tempo (passado → presente ou presente → passado).",
   "De haberlo sabido = si lo hubiera sabido; de tener tiempo = si tuviera tiempo.",
   "Depois de si, subjuntivo — o condicional fica na oração principal."
  ],
  "treino": [
   [
    "Complete: «Si me ___ (avisar) antes, te habría ayudado.»",
    "«hubieras avisado». A condição é passada e irreal: si + subjuntivo pluscuamperfecto, combinando com habría ayudado."
   ],
   [
    "Reescreva com a forma curta: «Si lo hubiera sabido, habría venido.»",
    "«De haberlo sabido, habría venido». A estrutura de + haber + particípio substitui a oração com si, com o pronome colado ao infinitivo haber."
   ],
   [
    "Complete a mista: «Si hubiera estudiado medicina, ahora ___ (ser) médico». E complete a mista inversa: «Si fueras más cuidadoso, no ___ (romper) la herramienta ayer».",
    "«sería». A condição é passada (hubiera estudiado), mas o resultado é presente, por isso o condicional simples sería, não habría sido. Na inversa, «habrías roto»: característica presente (fueras, subjuntivo imperfecto) com resultado passado (habrías roto, condicional perfecto)."
   ]
  ]
 },
 {
  "id": "e47",
  "n": 50,
  "nivel": "B2",
  "titulo": "Orações concessivas e temporais avançadas",
  "subtitulo": "aunque, a pesar de que, en cuanto, mientras, según, a medida que",
  "objetivo": "Conceder um obstáculo sem perder a ideia principal e marcar o tempo com precisão.",
  "ideia": [
   "Uma oração concessiva (de concessão) apresenta um obstáculo que não impede a ação principal: aunque llueve, salimos (embora esteja chovendo, saímos). Com aunque, o modo verbal mostra como você vê o obstáculo: indicativo para fato conhecido (aunque llueve — está chovendo mesmo) e subjuntivo para hipótese, futuro ou fato apresentado como irrelevante (aunque llueva, salimos — mesmo que chova). A mesma lógica vale para a pesar de que.",
   "Quando o sujeito é o mesmo, a concessão pode encurtar: a pesar de estar cansado, siguió trabajando; pese a la lluvia, salimos. Pese a e a pesar de vão com substantivo ou infinitivo; a pesar de que e pese a que vão com oração completa. Em relatórios, essas formas são muito úteis para registrar condições adversas sem dramatizar.",
   "Nas temporais avançadas, a regra de ouro continua: referência futura pede subjuntivo (en cuanto llegue, te llamo), passado ou hábito pede indicativo (en cuanto llegó, me llamó; en cuanto llego, te llamo). Mientras marca simultaneidade real ou habitual com indicativo (mientras trabajo, escucho música) e período futuro, projetado ou condição com subjuntivo (mientras dure la parada, no arranques); mientras que marca contraste (yo trabajo, mientras que él descansa), según pode significar «segundo/conforme» e a medida que descreve um processo gradual."
  ],
  "quando": {
   "intro": "Use estas estruturas para conceder e situar no tempo:",
   "sinais": [
    "Aunque + indicativo: obstáculo real e conhecido (aunque es caro, lo compro).",
    "Aunque + subjuntivo: obstáculo hipotético, futuro ou tratado como sem importância (aunque sea caro, lo compro).",
    "A pesar de + infinitivo/substantivo; a pesar de que + oração.",
    "Pese a + substantivo/infinitivo (registro mais formal, comum em relatórios).",
    "En cuanto / tan pronto como / una vez que + subjuntivo para futuro; + indicativo para passado ou hábito. Desde que + indicativo (desde que trabajo aquí = desde que trabalho aqui; desde que llegó el repuesto = desde que a peça chegou); cada vez que + indicativo no hábito/passado e + subjuntivo no futuro (cada vez que llega / cada vez que llegue). Después de que + subjuntivo para futuro; + indicativo para passado ou hábito (después de que llegue el repuesto, cambiaremos la correa; después de que llegó, cambiamos la correa).",
    "Mientras + indicativo: simultaneidade real ou habitual (mientras trabajo, escucho música). Mientras + subjuntivo: período futuro, projetado ou condição (mientras dure la parada, no arranques; mientras estés en la planta, usa guantes). Mientras no + subjuntivo: «enquanto não» (mientras no revise el contrato, no firmo).",
    "Según + indicativo/subjuntivo: «segundo» ou «conforme»; a medida que: processo gradual."
   ]
  },
  "como": {
   "formula": "aunque + indicativo (fato) / subjuntivo (hipótese) · en cuanto + subjuntivo (futuro) · mientras + indicativo (real) / subjuntivo (futuro, condição) · a pesar de/pese a + infinitivo · después de que + subjuntivo (futuro) / indicativo (passado)",
   "linhas": [
    [
     "concessão real",
     "aunque + indicativo",
     "Aunque llueve, voy a salir.",
     "Embora esteja chovendo, vou sair. (fato: em espanhol, indicativo llueve; o português «embora» usa subjuntivo, esteja)"
    ],
    [
     "concessão hipotética",
     "aunque + subjuntivo",
     "Aunque llueva, voy a salir.",
     "Mesmo que chova, vou sair."
    ],
    [
     "concessão curta",
     "a pesar de + infinitivo",
     "A pesar de estar cansado, siguió.",
     "Apesar de estar cansado, continuou."
    ],
    [
     "temporal futura",
     "en cuanto + subjuntivo",
     "En cuanto llegue, te llamo.",
     "Assim que eu chegar, te ligo."
    ],
    [
     "processo gradual",
     "a medida que + indicativo/subjuntivo",
     "A medida que avanzaba el día, hacía más calor.",
     "À medida que o dia avançava, fazia mais calor."
    ],
    [
     "según",
     "según + nome/indicativo; según + subjuntivo (futuro)",
     "Según el pronóstico, lloverá; según avance el día, hará más calor.",
     "Segundo a previsão, vai chover; conforme o dia avançar, fará mais calor."
    ]
   ],
   "notas": [
    "A diferença aunque es / aunque sea nem sempre é «verdade × mentira»: com subjuntivo, você pode reconhecer o fato, mas apresentá-lo como algo que não muda sua decisão (aunque sea difícil, lo intentaré). O contexto decide a leitura.",
    "Mientras que não é temporal: marca contraste entre duas situações. Para tempo simultâneo, use mientras sem que.",
    "Según cambia de sentido conforme a construção: según el informe (segundo o relatório), según me dijeron (segundo me disseram), según avance el trabajo (conforme o trabalho avançar — com subjuntivo para futuro).",
    "Una vez + particípio também é comum: una vez terminada la revisión, arrancamos la máquina (uma vez terminada a revisão, damos a partida na máquina). Com que, o verbo vai conjugado: una vez que terminó la revisión, arrancamos la máquina."
   ]
  },
  "exemplos": [
   [
    "Aunque estoy cansado, voy a terminar el trabajo.",
    "Embora eu esteja cansado, vou terminar o trabalho."
   ],
   [
    "Aunque sea difícil, lo voy a intentar.",
    "Mesmo que seja difícil, vou tentar."
   ],
   [
    "A pesar de la lluvia, fuimos a la playa.",
    "Apesar da chuva, fomos à praia."
   ],
   [
    "En cuanto termine la clase, te llamo.",
    "Assim que a aula terminar, te ligo."
   ],
   [
    "Según el pronóstico, lloverá; según avance el día, hará más calor.",
    "Segundo a previsão, vai chover; conforme o dia avançar, fará mais calor."
   ],
   [
    "Aunque la vibración bajó, seguiremos vigilando el decantador.",
    "Embora a vibração tenha baixado, continuaremos vigiando o decanter."
   ],
   [
    "A pesar de que el rodamiento es nuevo, hace ruido.",
    "Apesar de o rolamento ser novo, ele faz ruído."
   ],
   [
    "Pese a la alta vibración, la máquina siguió operando.",
    "Apesar da alta vibração, a máquina continuou operando."
   ],
   [
    "En cuanto llegue el repuesto, cambiaremos la correa.",
    "Assim que a peça de reposição chegar, trocaremos a correia."
   ],
   [
    "A medida que sube la velocidad, aumenta la vibración.",
    "À medida que a velocidade sobe, a vibração aumenta."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: aunque llueve × aunque llueva",
   "texto": "Com indicativo, você concede um fato que reconhece: está chovendo, e mesmo assim saio. Com subjuntivo, a chuva é hipótese ou algo que não altera a decisão: chova ou não, saio. Em português, «embora chova» e «mesmo que chova» cobrem parte dessa diferença, mas o espanhol a marca só com o modo verbal.",
   "pares": [
    [
     "Aunque llueve, salimos a caminar.",
     "Embora esteja chovendo, saímos para caminhar. (fato: em espanhol, indicativo llueve; o português «embora» usa subjuntivo, esteja)"
    ],
    [
     "Aunque llueva, saldremos a caminar.",
     "Mesmo que chova, sairemos para caminhar. (hipótese)"
    ],
    [
     "Mientras trabajo, no uso el celular.",
     "Enquanto trabalho, não uso o celular. (tempo)"
    ],
    [
     "Yo trabajo de día, mientras que él trabaja de noche.",
     "Eu trabalho de dia, enquanto ele trabalha à noite. (contraste)"
    ]
   ]
  },
  "erros": [
   [
    "En cuanto llegaré a casa, te llamo.",
    "En cuanto llegue a casa, te llamo.",
    "Com referência futura, en cuanto pede subjuntivo (llegue), não o futuro llegaré."
   ],
   [
    "Pese a que estar cansado, siguió trabajando.",
    "Pese a estar cansado, siguió trabajando.",
    "Pese a vai com substantivo ou infinitivo; com oração completa usa-se pese a que + verbo conjugado (pese a que estaba cansado)."
   ],
   [
    "A medida que avanzará el turno, bajará la temperatura.",
    "A medida que avance el turno, bajará la temperatura.",
    "Processo futuro depois de a medida que pede subjuntivo (avance); o futuro fica na oração principal."
   ]
  ],
  "resumo": [
   "Aunque/a pesar de que + indicativo = obstáculo real; + subjuntivo = hipótese ou irrelevante.",
   "A pesar de/pese a + infinitivo ou substantivo; com que, oração completa.",
   "En cuanto (já visto ao lado de cuando de futuro) + subjuntivo para futuro; + indicativo para passado ou hábito. Desde que + indicativo é tempo decorrido (desde que trabajo aquí); não confunda com siempre que + subjuntivo, que é condição («desde que você chegue cedo»: siempre que llegues temprano, entras). Cada vez que segue a mesma lógica de cuando (indicativo no hábito/passado, subjuntivo no futuro), e después de que também: después de que llegue (futuro) × después de que llegó (passado).",
   "Mientras + indicativo = simultaneidade real/habitual; mientras + subjuntivo = período futuro ou condição; mientras que = contraste; según = segundo/conforme (según yo/tú, na minha/sua opinião).",
   "A medida que descreve processo gradual, com subjuntivo se for futuro."
  ],
  "treino": [
   [
    "Complete com a forma que apresenta o preço como algo que não muda a decisão: «Aunque ___ (ser) caro, lo voy a comprar de todas formas.» (há uma alternativa aceitável se o preço já for fato conhecido; justifique a sua)",
    "«sea». O subjuntivo apresenta o preço como algo que não muda a decisão («mesmo que seja caro»). «Es» também seria possível se o preço já fosse conhecido e reconhecido como fato: aunque es caro, lo compro."
   ],
   [
    "Complete: «En cuanto ___ (llegar) el técnico, empezamos la revisión.» E complete: «___ trabajo, escucho música» (enquanto), «___ sube la velocidad, aumenta la vibración» (à medida que), «___ trabajo aquí, uso guantes» (desde que) e «___ llega el técnico, revisa el nivel; ___ llegue mañana, que me avise» (cada vez que). E complete o contraste: «Yo trabajo de día, ___ él trabaja de noche» (enquanto). E complete: «Después de que ___ (llegar) el repuesto, cambiaremos la correa» e «Después de que ___ (llegar) el repuesto ayer, cambiamos la correa».",
    "«llegue». É uma referência futura, e en cuanto pede subjuntivo; o presente empezamos aqui vale como futuro próximo. «Mientras trabajo, escucho música» (simultaneidade real, indicativo); «A medida que sube la velocidad, aumenta la vibración» (processo gradual); «Desde que trabajo aquí, uso guantes» (desde que + indicativo); «Cada vez que llega el técnico, revisa el nivel» (hábito, indicativo) e «cada vez que llegue mañana, que me avise» (futuro, subjuntivo). «mientras que»: contraste entre dois lados, não simultaneidade. «llegue» e «llegó»: después de que referido ao futuro pede subjuntivo (llegue); no passado, indicativo (llegó)."
   ],
   [
    "(a) Complete: «___ estar enfermo, fue a trabajar» (apesar de; há uma alternativa aceitável; justifique a sua). (b) Complete com según: «___ el informe, la vibración bajó; ___ avance el trabajo, mediremos». (c) Complete produzindo a oração: «A pesar de que el rodamiento es nuevo, ___» (faz ruído).",
    "(a) «a pesar de»: com infinitivo (estar) usa-se a pesar de ou pese a, sem que; a pesar de que exigiria verbo conjugado. (b) «según» nas duas: según el informe (segundo) e según avance (conforme avançar, com subjuntivo de futuro). (c) «hace ruido»: a pesar de que + oração com verbo conjugado (indicativo, fato real); sem que, seria a pesar de + infinitivo."
   ]
  ]
 },
 {
  "id": "e48",
  "n": 51,
  "nivel": "B2",
  "titulo": "Relativos avançados e subjuntivo em oração relativa",
  "subtitulo": "busco a alguien que sepa, dondequiera, quienquiera, lo cual",
  "objetivo": "Descrever pessoas e coisas que você procura, nega ou ainda não conhece — e ligar ideias com lo cual, usando dondequiera/quienquiera e cuyo.",
  "ideia": [
   "Uma oração relativa descreve um antecedente, a palavra a que o relativo se refere: el técnico que vino ayer. A novidade deste nível é o modo verbal dentro dela. Se o antecedente existe e é conhecido, usa-se o indicativo: conozco a un técnico que sabe de vibración. Se você procura algo que talvez não exista, ou nega a existência, usa-se o subjuntivo: busco a un técnico que sepa de vibración; no hay nadie que sepa hacerlo.",
   "A pergunta com ¿hay…? também costuma pedir subjuntivo, porque a existência está em aberto: ¿Hay alguien que pueda ayudarme? Já nas relativas explicativas, que apenas acrescentam informação sobre algo já identificado, o indicativo é o normal: mi hermano, que vive en Madrid, viene mañana.",
   "Completam o quadro as formas compostas dondequiera que (onde quer que), quienquiera que (quem quer que) e cualquiera que (qualquer que), sempre com subjuntivo, e os relativos com artigo el cual/la cual/lo cual, úteis depois de preposições longas e para retomar uma ideia inteira: el nivel bajó, lo cual es una buena señal (o nível baixou, o que é um bom sinal)."
  ],
  "quando": {
   "intro": "Escolha o modo conforme a existência do antecedente:",
   "sinais": [
    "Antecedente conhecido e real → indicativo: tengo un amigo que habla español.",
    "Antecedente procurado ou incerto → subjuntivo: busco una casa que tenga jardín.",
    "Existência negada → subjuntivo: no hay nada que me preocupe.",
    "Pergunta sobre existência → em geral subjuntivo: ¿hay alguien que sepa esto?",
    "Dondequiera que / quienquiera que / cualquiera que + subjuntivo: dondequiera que vayas…",
    "Lo cual retoma a frase anterior inteira; el cual/la cual depois de preposição: la herramienta con la cual trabajo.",
    "Cuyo/cuya (cujo/cuja), como você já viu nos relativos, concorda com a coisa possuída: el técnico cuyo informe leí."
   ]
  },
  "como": {
   "formula": "busco/no hay/¿hay…? + que + subjuntivo · conozco/tengo + que + indicativo · dondequiera que + subjuntivo",
   "linhas": [
    [
     "procurado",
     "busco + que + subjuntivo",
     "Busco un hotel que tenga piscina.",
     "Procuro um hotel que tenha piscina."
    ],
    [
     "conhecido",
     "conozco + que + indicativo",
     "Conozco un hotel que tiene piscina.",
     "Conheço um hotel que tem piscina."
    ],
    [
     "negado",
     "no hay nadie que + subjuntivo",
     "No hay nadie que lo sepa.",
     "Não há ninguém que saiba disso."
    ],
    [
     "indefinido",
     "dondequiera que + subjuntivo",
     "Dondequiera que vayas, llámame.",
     "Onde quer que você vá, me ligue."
    ],
    [
     "ideia inteira",
     "lo cual + indicativo",
     "Llegó tarde, lo cual me molestó.",
     "Chegou atrasado, o que me incomodou."
    ]
   ],
   "notas": [
    "A diferença busco que sepa × busco que sabe: com indicativo, você sugere que a pessoa existe e é identificável; com subjuntivo, qualquer pessoa com aquela qualidade serve. Para procurar em geral, o subjuntivo é a escolha esperada.",
    "Depois de preposições curtas, o comum é el que/la que: la máquina con la que trabajo. El cual/la cual aparece mais na escrita formal e depois de preposições compostas: gracias a lo cual, a pesar de lo cual.",
    "Quienquiera que sea (seja quem for) e sea como sea são fórmulas fixas muito usadas; aprenda-as como blocos (sea como sea volta nas fórmulas fixas do nível avançado).",
    "Cuyo equivale ao nosso «cujo/cuja» e marca posse: «El decantador, cuyo rodamiento cambiamos, ya funciona» — cujo concorda com rodamiento (masculino singular), não com decantador."
   ]
  },
  "exemplos": [
   [
    "Busco a alguien que sepa cocinar comida mexicana.",
    "Procuro alguém que saiba cozinhar comida mexicana."
   ],
   [
    "Conozco a una profesora que enseña muy bien.",
    "Conheço uma professora que ensina muito bem."
   ],
   [
    "No hay nada que me guste más que el café.",
    "Não há nada de que eu goste mais do que café."
   ],
   [
    "Dondequiera que estés, te voy a encontrar.",
    "Onde quer que você esteja, vou te encontrar."
   ],
   [
    "Quienquiera que llame, dile que no estoy.",
    "Quem quer que ligue, diga que não estou."
   ],
   [
    "Buscamos un sensor que mida vibración en tres ejes.",
    "Procuramos um sensor que meça vibração em três eixos."
   ],
   [
    "No hay ningún repuesto que sirva para este decantador.",
    "Não há nenhuma peça de reposição que sirva para este decanter."
   ],
   [
    "La vibración bajó a 2 mm/s, lo cual confirma el diagnóstico.",
    "A vibração baixou para 2 mm/s, o que confirma o diagnóstico."
   ],
   [
    "Necesito un técnico que conozca este tipo de rodamiento.",
    "Preciso de um técnico que conheça este tipo de rolamento."
   ],
   [
    "El equipo, cuyo motor revisamos ayer, ya está operando.",
    "O equipamento, cujo motor revisamos ontem, já está operando."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: que sabe × que sepa",
   "texto": "O modo dentro da relativa conta se o antecedente é real para quem fala. Conozco a alguien que sabe: a pessoa existe. Busco a alguien que sepa: procuro quem quer que saiba, talvez nem exista. É um dos usos do subjuntivo que mais diferencia o nível B2, porque não depende de uma palavra-gatilho, e sim do sentido.",
   "pares": [
    [
     "Tengo un vecino que sabe de coches.",
     "Tenho um vizinho que entende de carros. (existe)"
    ],
    [
     "Busco un vecino que sepa de coches.",
     "Procuro um vizinho que entenda de carros. (não sei se existe)"
    ],
    [
     "Hay un taller que abre los domingos.",
     "Há uma oficina mecânica que abre aos domingos. (afirmo que existe)"
    ],
    [
     "¿Hay un taller que abra los domingos?",
     "Há alguma oficina mecânica que abra aos domingos? (pergunto se existe)"
    ]
   ]
  },
  "erros": [
   [
    "No hay nadie que sabe hacerlo.",
    "No hay nadie que sepa hacerlo.",
    "Com a existência negada (no hay nadie), a relativa pede subjuntivo: sepa."
   ],
   [
    "Dondequiera vas, te acompaño.",
    "Dondequiera que vayas, te acompaño.",
    "Dondequiera exige que + subjuntivo: dondequiera que vayas."
   ],
   [
    "La máquina, el que revisamos ayer, ya funciona.",
    "La máquina, la que revisamos ayer, ya funciona.",
    "O relativo concorda com o antecedente: máquina é feminino, logo la que."
   ]
  ],
  "resumo": [
   "Antecedente real e conhecido → indicativo; procurado, negado ou incerto → subjuntivo.",
   "Busco/necesito/¿hay…? + que + subjuntivo é o padrão para procurar em geral.",
   "Dondequiera que, quienquiera que, cualquiera que + subjuntivo.",
   "Lo cual retoma a ideia anterior; el cual/la cual, formal, depois de preposição.",
   "Cuyo concorda com a coisa possuída, não com o possuidor."
  ],
  "treino": [
   [
    "Complete: «Busco un apartamento que ___ (tener) dos habitaciones.»",
    "«tenga». Você procura algo que talvez exista, sem antecedente identificado: subjuntivo na relativa."
   ],
   [
    "Complete: «Conozco un apartamento que ___ (tener) dos habitaciones y está libre.»",
    "«tiene». O apartamento é conhecido e real para quem fala, por isso o indicativo."
   ],
   [
    "(a) Complete: «No hay nadie en la planta que ___ (saber) operar este decantador.» E complete: «Llegó tarde, ___ me molestó» (o que) e «___ que vayas, llámame» (onde quer que). (b) E «Quem quer que ligue, diga que não estou; o equipamento, cujo motor revisamos, já opera» (tú)?",
    "(a) «sepa». A existência é negada (no hay nadie), e a relativa pede subjuntivo. «lo cual me molestó»: lo cual retoma a ideia inteira. «Dondequiera que vayas, llámame»: dondequiera que + subjuntivo. (b) «Quienquiera que llame, dile que no estoy; el equipo, cuyo motor revisamos, ya opera»: quienquiera que pede subjuntivo (llame) e cuyo concorda com a coisa possuída, motor (masculino singular)."
   ]
  ]
 },
 {
  "id": "e49",
  "n": 52,
  "nivel": "B2",
  "titulo": "Valores de se e pronomes avançados",
  "subtitulo": "se me cayó, duplicação do objeto e leísmo para reconhecer",
  "objetivo": "Entender os vários trabalhos do se, duplicar objetos como um falante nativo e reconhecer o leísmo e o laísmo sem precisar produzi-los.",
  "ideia": [
   "O se é a palavrinha mais trabalhadora do espanhol. Você já viu o reflexivo (se levanta), a passiva reflexa (se venden repuestos) e o impessoal (se trabaja mucho aquí). Valores novos entram no mapa: o recíproco, em que duas ou mais pessoas fazem a ação uma à outra (se saludan = se cumprimentam), e o pronominal, em que o se muda o sentido do verbo (irse = ir embora; dormirse = pegar no sono). Neste nível entra um uso muito expressivo: o se de acidente, que apresenta o fato como involuntário e tira a culpa de quem fala: se me cayó el vaso (o copo caiu da minha mão), se me rompió la correa (a correia arrebentou comigo). A estrutura é se + pronome de objeto indireto + verbo concordando com a coisa: se me olvidaron las llaves.",
   "Outro traço do espanhol natural é a duplicação do objeto. Ela é obrigatória com pronome tônico, a forma plena (a mí me lo dieron ayer) e com objeto direto anteposto como tema, isto é, como aquilo de que já se fala: ese rodamiento lo cambié ayer. No foco contrastivo, sem tema separado por vírgula, a anteposição pode vir sem pronome: El informe entregué yo ayer, no la factura. Com objeto indireto nomeado, ela é frequente na fala, mas opcional: le entregué el informe al supervisor e entregué el informe al supervisor estão os dois corretos — sem o pronome, a frase soa mais de escrita.",
   "Por fim, uma nota de reconhecimento: na Espanha, é comum e aceito pela norma usar le no lugar de lo para objeto direto masculino singular de pessoa: le vi ayer (vi ele ontem), em vez de lo vi. Isso se chama leísmo. Você não precisa produzi-lo — lo/los é sempre seguro —, mas precisa reconhecê-lo ao ouvir espanhóis. Já o laísmo (la dije por le dije) não é aceito pela norma; reconheça e evite."
  ],
  "quando": {
   "intro": "Identifique o valor do se e duplique quando for preciso:",
   "sinais": [
    "Reflexivo/recíproco: se peina (se penteia); se escriben cartas (escrevem cartas um ao outro).",
    "Pronominal (muda o sentido): irse (ir embora), dormirse (pegar no sono), quedarse (ficar).",
    "Passiva reflexa: se venden repuestos; se revisó la máquina.",
    "Impessoal: se dice que…; aquí se trabaja de noche.",
    "Acidente/involuntário: se me cayó, se le rompió, se nos olvidó.",
    "Duplicação do indireto: le di el informe al jefe; a ti te lo expliqué.",
    "Duplicação do direto anteposto como tema: el informe, ya lo entregué. (Foco contrastivo, sem vírgula de tema: El informe entregué yo ayer, no la factura.)"
   ]
  },
  "como": {
   "formula": "se me/le/nos + verbo (concorda com a coisa) · le + verbo + a + pessoa · objeto anteposto como tema + lo/la",
   "linhas": [
    [
     "acidente",
     "se me + verbo",
     "Se me cayó el celular al agua.",
     "O celular caiu da minha mão na água."
    ],
    [
     "acidente",
     "se le + verbo",
     "Se le rompió la correa en plena operación.",
     "A correia arrebentou com ele/ela em plena operação."
    ],
    [
     "duplicação indireta",
     "le + verbo + a + nome",
     "Le entregué el informe al supervisor.",
     "Entreguei o relatório ao supervisor."
    ],
    [
     "duplicação direta",
     "objeto + lo + verbo",
     "Ese rodamiento lo cambié ayer.",
     "Esse rolamento eu troquei ontem."
    ],
    [
     "passiva reflexa",
     "se + verbo concordando",
     "Se venden repuestos originales.",
     "Vendem-se peças de reposição originais."
    ]
   ],
   "notas": [
    "No se de acidente, o verbo concorda com a coisa, não com a pessoa: se me olvidaron las llaves (plural), se me olvidó la llave (singular). A pessoa entra como objeto indireto: me, te, le, nos, les.",
    "Comparado a «rompí la correa» (eu arrebentei a correia — assumo a culpa), «se me rompió la correa» apresenta o fato como acidente. Em manutenção, a escolha muda o tom do relato; use com honestidade, não como desculpa automática.",
    "A duplicação do indireto com nome próprio ou definido é o uso geral: le dije a María, les escribí a mis padres. Omitir o pronome é menos frequente na fala; na escrita, dije a María é plenamente normal.",
    "Leísmo: só é aceito pela norma para pessoa masculina singular (le vi). Para coisas, o esperado é lo: el sensor lo cambié, não «le cambié». Produzir sempre lo/la/los/las nunca é erro."
   ]
  },
  "exemplos": [
   [
    "Se me olvidaron las llaves en casa.",
    "Esqueci as chaves em casa (sem querer)."
   ],
   [
    "A mi hermana le encanta el café.",
    "Minha irmã adora café."
   ],
   [
    "Ese libro lo leí el año pasado.",
    "Esse livro, eu o li no ano passado."
   ],
   [
    "Se dice que va a llover mañana.",
    "Dizem que vai chover amanhã."
   ],
   [
    "Los dos hermanos se escriben cada semana.",
    "Os dois irmãos se escrevem toda semana."
   ],
   [
    "Se nos rompió una correa durante la prueba.",
    "Uma correia arrebentou conosco durante o teste."
   ],
   [
    "Le entregué el informe de vibración al supervisor.",
    "Entreguei o relatório de vibração ao supervisor."
   ],
   [
    "Ese decantador lo revisamos el lunes pasado.",
    "Esse decanter, nós o revisamos na segunda-feira passada."
   ],
   [
    "Se revisaron todos los rodamientos del equipo.",
    "Foram revisados todos os rolamentos do equipamento."
   ],
   [
    "A los técnicos les expliqué el procedimiento nuevo.",
    "Expliquei o procedimento novo aos técnicos."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: lo rompí × se rompió × se me rompió",
   "texto": "Três maneiras de contar o mesmo fato, com graus diferentes de responsabilidade. Lo rompí: eu quebrei, assumo. Se rompió: quebrou, sem mencionar ninguém. Se me rompió: quebrou comigo, foi acidente. O espanhol usa muito essas gradações, e entendê-las ajuda a ler o tom de um relato — inclusive o seu, no relatório.",
   "pares": [
    [
     "Rompí el vaso sin querer.",
     "Quebrei o copo sem querer. (assumo)"
    ],
    [
     "El vaso se rompió.",
     "O copo quebrou. (sem responsável)"
    ],
    [
     "Se me rompió el vaso.",
     "O copo quebrou na minha mão. (acidente comigo)"
    ]
   ]
  },
  "erros": [
   [
    "Le lo di ayer a María.",
    "Se lo di ayer a María.",
    "Quando le/les se junta a lo/la/los/las, o indireto vira se: se lo di, nunca «le lo di»."
   ],
   [
    "Ese sensor le cambié ayer.",
    "Ese sensor lo cambié ayer.",
    "O leísmo aceito é só para pessoa masculina singular; para coisas, o objeto direto é lo. Além disso, o objeto anteposto pede duplicação com lo."
   ],
   [
    "Se me olvidó las llaves.",
    "Se me olvidaron las llaves.",
    "No se de acidente, o verbo concorda com a coisa esquecida: las llaves → olvidaron."
   ]
  ],
  "resumo": [
   "Se: reflexivo, recíproco, pronominal, passiva reflexa, impessoal e de acidente (se me cayó).",
   "No acidente, o verbo concorda com a coisa; a pessoa é objeto indireto.",
   "Duplique o indireto na fala (le di el informe al jefe; sem pronome também é correto, mais comum na escrita), o direto anteposto como tema (el informe, ya lo entregué) e o objeto com a mí.",
   "Leísmo (le vi, pessoa masculina) é para reconhecer; produzir lo/los é sempre seguro."
  ],
  "treino": [
   [
    "Reescreva como acidente: «Olvidé las llaves en casa.»",
    "«Se me olvidaron las llaves en casa». A estrutura se + me + verbo no plural (concordando com llaves) apresenta o esquecimento como involuntário."
   ],
   [
    "Complete com duplicação: «___ entregué el informe al supervisor ayer.» (sem o pronome também é correto na escrita; aqui treine a duplicação)",
    "«le». O objeto indireto com nome (al supervisor) se duplica com o pronome le antes do verbo, como é frequente na fala; sem o le também seria correto, mais comum na escrita."
   ],
   [
    "(a) Complete: «Esa correa ___ cambiamos la semana pasada.» E um espanhol diz «Le vi ayer» querendo dizer «Vi ele ontem»: o que é isso e como você produz? (b) Um espanhol diz «La dije que viniera» (disse a ela): reconheça e produza.",
    "(a) «la». O objeto direto anteposto (esa correa, feminino) exige a duplicação com la. É leísmo de pessoa masculina, aceito nesse uso e comum na Espanha, para reconhecer; produza «Lo vi ayer», seguro em todo o mundo hispânico. (b) É laísmo, para reconhecer; produza «Le dije que viniera»."
   ]
  ]
 },
 {
  "id": "e50",
  "n": 53,
  "nivel": "B2",
  "titulo": "Estilo indireto avançado",
  "subtitulo": "ordens relatadas, verbos de relato e mudanças de lugar e tempo",
  "objetivo": "Relatar pedidos, ordens, sugestões, promessas e advertências com o verbo certo e os ajustes de perspectiva.",
  "ideia": [
   "Você já relata informações: dijo que venía. O passo avançado é relatar ordens e pedidos, que entram com que + subjuntivo: me pidió que cerrara la puerta. Repare no contraste: me dijo que cerraba la puerta é informação (disse que estava fechando); me dijo que cerrara la puerta é ordem (disse para eu fechar). O modo verbal carrega a diferença.",
   "Os verbos de relato dão precisão ao que foi dito: afirmar, asegurar (garantir), negar, reconocer/admitir, proponer, sugerir, recomendar, advertir, insistir en que, prometer, ofrecerse a, negarse a, disculparse por. Cada um tem sua construção: sugerir/recomendar + que + subjuntivo ou infinitivo; prometer/negarse a/ofrecerse a + infinitivo; insistir en que + subjuntivo (pedido) ou indicativo (afirmação mantida); disculparse por + infinitivo. Num relatório, escolher o verbo certo evita exagero e ambiguidade.",
   "Ao relatar, a perspectiva muda: aquí vira allí, hoy vira ese día, mañana vira al día siguiente, ayer vira el día anterior, ahora vira entonces, este vira ese, venir pode virar ir e traer pode virar llevar. Esses ajustes dependem da distância entre o relato e o fato: se você relata no mesmo dia e lugar, parte das referências pode se manter. O princípio é o ouvinte entender de onde e de quando se fala."
  ],
  "quando": {
   "intro": "Monte o relato conforme o que foi dito — ordem, informação, sugestão ou promessa:",
   "sinais": [
    "Ordem/pedido relatado: me pidió que + subjuntivo (no passado, subjuntivo imperfecto).",
    "Informação relatada: me dijo que + indicativo (com recuo de tempo se o relato é passado).",
    "Sugestão/recomendação: sugirió que revisáramos; recomendó revisar.",
    "Promessa/recusa/oferecimento: prometió terminar; se negó a firmar; se ofreció a ayudar.",
    "Insistência: insistió en que lo revisáramos otra vez (pedido); insistió en que era verdad (afirmação mantida).",
    "Advertência: nos advirtió que la presión estaba subiendo (informação) / que no tocáramos la válvula (ordem).",
    "Pergunta relatada: preguntó si veníamos; preguntó dónde estaba la herramienta."
   ]
  },
  "como": {
   "formula": "pedir/decir (ordem) + que + subjuntivo · decir (informação) + que + indicativo · prometer/negarse a + infinitivo",
   "linhas": [
    [
     "ordem relatada",
     "pidió que + subjuntivo imperfecto",
     "Me pidió que cerrara la ventana.",
     "Me pediu que fechasse a janela."
    ],
    [
     "informação relatada",
     "dijo que + indicativo",
     "Me dijo que cerraba la ventana.",
     "Me disse que estava fechando a janela."
    ],
    [
     "sugestão",
     "sugirió que + subjuntivo",
     "Sugirió que saliéramos temprano.",
     "Sugeriu que saíssemos cedo."
    ],
    [
     "promessa",
     "prometió + infinitivo",
     "Prometió llamarme al día siguiente.",
     "Prometeu me ligar no dia seguinte."
    ],
    [
     "pergunta relatada",
     "preguntó si + indicativo",
     "Preguntó si vendríamos el lunes.",
     "Perguntou se viríamos na segunda-feira."
    ]
   ],
   "notas": [
    "Se o pedido ainda está válido no momento do relato, o subjuntivo presente pode se manter: me pidió que lo ayude mañana (ainda vou ajudar). Com subjuntivo imperfecto (ayudara), o relato soa mais distante e fechado. As duas leituras existem; escolha conforme a situação.",
    "Advertir admite as duas construções: advirtió que había peligro (avisou que havia perigo) e advirtió que no entráramos (advertiu que não entrássemos). O modo mostra se é informação ou proibição.",
    "Negar que pede subjuntivo quando se nega o fato: negó que hubiera tocado la máquina (negou que tivesse tocado na máquina).",
    "Nas mudanças de tempo, cuidado com o recuo: «mañana» dito ontem vira «al día siguiente» ou «ese día» conforme o ponto de referência do relato; o importante é não gerar ambiguidade para quem lê.",
    "Insistir en que segue o desenho de decir: pedido com subjuntivo (insistió en que lo revisáramos) e afirmação mantida com indicativo (insistió en que era verdad, insistió en que no lo sabía)."
   ]
  },
  "exemplos": [
   [
    "Mi hermana me pidió que la llamara al salir.",
    "Minha irmã me pediu que eu ligasse para ela ao sair."
   ],
   [
    "El médico me recomendó que descansara unos días.",
    "O médico me recomendou que descansasse alguns dias."
   ],
   [
    "Prometió venir al día siguiente, pero no vino.",
    "Prometeu vir no dia seguinte, mas não veio."
   ],
   [
    "Se disculpó por llegar tarde a la reunión.",
    "Se desculpou por chegar atrasado à reunião."
   ],
   [
    "Me preguntó si quería un café.",
    "Me perguntou se eu queria um café."
   ],
   [
    "El jefe de turno nos pidió que revisáramos el sello otra vez.",
    "O chefe de turno nos pediu que revisássemos o selo outra vez."
   ],
   [
    "El técnico aseguró que el decantador estaba balanceado.",
    "O técnico garantiu que o decanter estava balanceado."
   ],
   [
    "Insistió en que revisáramos el rodamiento antes del arranque.",
    "Insistiu em que revisássemos o rolamento antes da partida."
   ],
   [
    "Nos advirtió que no tocáramos la válvula con la máquina en marcha.",
    "Nos advertiu que não tocássemos na válvula com a máquina em funcionamento."
   ],
   [
    "Negó que hubiera cambiado la correa sin autorización.",
    "Negou que tivesse trocado a correia sem autorização."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: dijo que venía × dijo que viniera",
   "texto": "O mesmo verbo decir muda de função conforme o modo. Com indicativo, relata uma informação: dijo que venía (disse que vinha). Com subjuntivo, relata uma ordem ou pedido: dijo que viniera (disse para vir). Em português, precisamos trocar a construção («disse que vinha» × «mandou vir»); em espanhol, o modo verbal faz o trabalho.",
   "pares": [
    [
     "Me dijo que venía a las tres.",
     "Me disse que vinha às três. (informação)"
    ],
    [
     "Me dijo que viniera a las tres.",
     "Me disse para vir às três. (ordem)"
    ],
    [
     "Me pidió que lo ayudara.",
     "Me pediu que o ajudasse. (pedido)"
    ],
    [
     "Me aseguró que todo estaba bien.",
     "Me garantiu que estava tudo bem. (informação)"
    ]
   ]
  },
  "erros": [
   [
    "Me pidió que cierro la puerta.",
    "Me pidió que cerrara la puerta.",
    "Pedido relatado no passado pede que + subjuntivo imperfecto (cerrara), não o presente do indicativo."
   ],
   [
    "Me preguntó que si vendría el lunes.",
    "Me preguntó si vendría el lunes.",
    "Na escrita e no uso cuidado, a pergunta indireta de sim/não entra só com si. Na conversa você vai ouvir me preguntó que si vendría; reconheça, mas produza me preguntó si vendría."
   ],
   [
    "Sugirió que revisamos el equipo ese mismo día, pero ya era tarde.",
    "Sugirió que revisáramos el equipo ese mismo día, pero ya era tarde.",
    "Sugerir pede que + subjuntivo; com o relato no passado e o dia já encerrado, revisáramos."
   ]
  ],
  "resumo": [
   "Ordem/pedido relatado: que + subjuntivo; informação relatada: que + indicativo.",
   "Verbos de relato precisos: asegurar, negar, sugerir, insistir en que, negarse a, disculparse por.",
   "Prometer, ofrecerse a e negarse a vão com infinitivo.",
   "Ajuste lugar e tempo à perspectiva: aquí→allí, hoy→ese día, mañana→al día siguiente."
  ],
  "treino": [
   [
    "Relate a ordem: «Cierra la válvula», me dijo el supervisor.",
    "«El supervisor me dijo que cerrara la válvula». A ordem relatada entra com que + subjuntivo imperfecto, porque o relato está no passado."
   ],
   [
    "Relate a informação: «La presión está subiendo», aseguró el técnico.",
    "«El técnico aseguró que la presión estaba subiendo». Informação relatada: que + indicativo, com recuo de está para estaba."
   ],
   [
    "Complete: «Se negó ___ firmar el informe sin revisar los datos.» E relate: «Te llamaré mañana», prometió; «No toques el eje», advirtió. E relate a sugestão que ele fez ao seu grupo: «Revisad el sello», nos sugirió el supervisor.",
    "«a». Negarse rege a preposição a + infinitivo: se negó a firmar. «Prometió llamarme al día siguiente» (promessa com infinitivo) e «Advirtió que no tocara el eje» (advertência como ordem relatada, que + subjuntivo imperfecto). «Nos sugirió que revisáramos el sello»: sugestão relatada é sugerir que + subjuntivo imperfecto no relato passado; como você fazia parte do grupo (nos), revisad vira revisáramos, de nosotros."
   ]
  ]
 },
 {
  "id": "e51",
  "n": 54,
  "nivel": "B2",
  "titulo": "Perífrases aspectuais avançadas",
  "subtitulo": "andar/venir/ir + gerúndio, tener + particípio, estar por/para, deber de",
  "objetivo": "Dizer como a ação se desenvolve: aos poucos, desde antes, já acumulada ou prestes a acontecer, e distinguir deber (obrigação) de deber de (suposição).",
  "ideia": [
   "Uma perífrase verbal é a combinação de um verbo auxiliar com infinitivo, gerúndio ou particípio que forma um único sentido: ir a salir, estar trabajando, acabar de llegar. As deste nível são aspectuais: mostram a fase ou o desenho da ação (progresso, trajetória, resultado acumulado), não só o tempo. Neste nível, três auxiliares com gerúndio desenham trajetórias diferentes. Ir + gerúndio mostra progresso gradual: la vibración va bajando (vai baixando aos poucos). Venir + gerúndio olha para trás: el equipo viene fallando desde enero (vem falhando desde janeiro). Andar + gerúndio sugere ação dispersa ou repetida, às vezes com leve crítica: anda buscando problemas.",
   "Tener + particípio apresenta um resultado acumulado pelo sujeito, e o particípio concorda com o objeto: tengo revisadas tres bombas (já tenho três bombas revisadas). É muito útil em relatórios de turno para mostrar o que já está feito. Já estar por + infinitivo e estar para + infinitivo indicam iminência: el tren está por salir / está para salir (o trem está para sair). Em algumas regiões, estar por + infinitivo também pode significar «ainda por fazer» (esto está por revisar); o contexto e a variedade local decidem, então em texto formal prefira a forma sem ambiguidade para o seu leitor.",
   "Por fim, um par que muda o sentido: deber + infinitivo expressa obrigação (debes entregar el informe hoy) e deber de + infinitivo expressa suposição (debe de estar cansado = deve estar cansado, provavelmente). No uso real, deber sem de também aparece com valor de suposição, mas manter a distinção deixa sua escrita mais precisa, sobretudo em relatórios."
  ],
  "quando": {
   "intro": "Escolha a perífrase pelo desenho da ação:",
   "sinais": [
    "Progresso gradual: va mejorando, va bajando la vibración.",
    "Trajetória desde antes até agora: viene fallando desde enero; viene subiendo la temperatura.",
    "Ação dispersa/repetida: anda diciendo eso por ahí; ando buscando las llaves.",
    "Resultado acumulado: tengo leídas dos páginas; ya tengo revisadas tres bombas.",
    "Iminência: está por salir / está para salir; estoy para terminar; forma clara e sem ambiguidade: está a punto de salir.",
    "Obrigação: debes usar guantes (luvas). Suposição: debe de ser tarde.",
    "Continuidade já conhecida: sigue trabajando, lleva dos horas esperando (revisão)."
   ]
  },
  "como": {
   "formula": "ir/venir/andar + gerúndio · tener + particípio (concorda) · estar por/para/a punto de + infinitivo · deber (obrigação) × deber de (suposição)",
   "linhas": [
    [
     "gradual",
     "ir + gerúndio",
     "El niño va aprendiendo a leer.",
     "A criança vai aprendendo a ler."
    ],
    [
     "desde antes",
     "venir + gerúndio",
     "Viene lloviendo desde el lunes.",
     "Vem chovendo desde segunda-feira."
    ],
    [
     "disperso",
     "andar + gerúndio",
     "Anda buscando trabajo por la ciudad.",
     "Anda procurando trabalho pela cidade."
    ],
    [
     "acumulado",
     "tener + particípio",
     "Tengo revisadas tres bombas.",
     "Já tenho três bombas revisadas."
    ],
    [
     "suposição",
     "deber de + infinitivo",
     "Debe de estar en casa ya.",
     "Já deve estar em casa (provavelmente)."
    ],
    [
     "iminência",
     "estar por/para + infinitivo; estar a punto de + infinitivo",
     "El tren está por salir; la máquina está a punto de arrancar.",
     "O trem está para sair; a máquina está prestes a dar a partida."
    ]
   ],
   "notas": [
    "Ir + gerúndio não é futuro: «va bajando» descreve um processo em curso, não «vai baixar». Para futuro próximo, ir a + infinitivo.",
    "Venir + gerúndio costuma vir acompanhado de desde ou de um período: viene trabajando en esto desde marzo. Sem esse marco também é correto (el equipo viene fallando), só não explicita desde quando.",
    "Em tener + particípio, a concordância é obrigatória: tengo revisado el informe, tengo revisada la máquina, tengo revisadas las bombas. É o oposto do particípio invariável depois de haber.",
    "Estar para também pode indicar disposição: no estoy para bromas (não estou para brincadeiras). Reconheça pelo contexto; produza as formas claras.",
    "Estar por + infinitivo também pode ser «estar a fim de», conforme a região, como você viu em por × para: estoy por salir pode ser «estou para sair» ou «estou a fim de sair». Para iminência sem ambiguidade, sobretudo em texto formal e de segurança, prefira estar a punto de + infinitivo: la máquina está a punto de arrancar."
   ]
  },
  "exemplos": [
   [
    "Poco a poco, voy aprendiendo español.",
    "Aos poucos, vou aprendendo espanhol."
   ],
   [
    "Viene haciendo frío desde la semana pasada.",
    "Vem fazendo frio desde a semana passada."
   ],
   [
    "Anda diciendo que se va a mudar de ciudad.",
    "Anda dizendo que vai se mudar de cidade."
   ],
   [
    "Ya tengo leído medio libro.",
    "Já tenho meio livro lido."
   ],
   [
    "El autobús está por salir, apúrate.",
    "O ônibus está para sair, apresse-se."
   ],
   [
    "La vibración del decantador va bajando después del balanceo.",
    "A vibração do decanter vai baixando depois do balanceamento."
   ],
   [
    "Este rodamiento viene haciendo ruido desde la última parada.",
    "Este rolamento vem fazendo ruído desde a última parada."
   ],
   [
    "Ya tengo medidas las vibraciones de los cuatro apoyos.",
    "Já tenho medidas as vibrações dos quatro apoios."
   ],
   [
    "La máquina está para arrancar; aléjense de la correa.",
    "A máquina está para dar a partida; se afastem da correia."
   ],
   [
    "Debe de haber un problema de alineación en el eje.",
    "Deve haver um problema de alinhamento no eixo (provavelmente)."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: va bajando × viene bajando × anda bajando; deber × deber de",
   "texto": "As três falam de processo, com câmeras diferentes. Va bajando: progresso gradual, olhando para a frente. Viene bajando: trajetória que já vem de antes e continua. Andar + gerúndio combina mais com ações de pessoa e tom disperso (anda buscando, anda diciendo); com fenômenos físicos, ir e venir são as escolhas naturais. E deber sem de é obrigação; deber de, suposição.",
   "pares": [
    [
     "La temperatura va subiendo.",
     "A temperatura vai subindo (aos poucos)."
    ],
    [
     "La temperatura viene subiendo desde ayer.",
     "A temperatura vem subindo desde ontem."
    ],
    [
     "Anda revisando los sensores de la planta.",
     "Anda revisando os sensores da planta. (ação dispersa, de um lado para outro)"
    ],
    [
     "Debes entregar el informe hoy; debe de estar listo.",
     "Você deve entregar o relatório hoje; ele deve estar pronto. (deber: obrigação; deber de: suposição)"
    ]
   ]
  },
  "erros": [
   [
    "Tengo revisado las bombas del sector.",
    "Tengo revisadas las bombas del sector.",
    "Em tener + particípio, o particípio concorda com o objeto: las bombas → revisadas."
   ],
   [
    "Va de mejorando poco a poco.",
    "Va mejorando poco a poco.",
    "A perífrase é ir + gerúndio, sem preposição: va mejorando."
   ],
   [
    "Viene de fallar desde enero.",
    "Viene fallando desde enero.",
    "Trajetória desde antes até agora é venir + gerúndio: viene fallando desde enero. E lembre a nuance de deber: obrigação é deber sem de (debes usar guantes); deber de é suposição (debe de estar cansado) e, com valor de obrigação, pode gerar ambiguidade."
   ]
  ],
  "resumo": [
   "Ir + gerúndio: progresso gradual. Venir + gerúndio: desde antes até agora. Andar + gerúndio: ação dispersa.",
   "Tener + particípio: resultado acumulado, com concordância (tengo revisadas tres bombas).",
   "Estar por/para + infinitivo: iminência (está para salir); estar a punto de é a forma clara e recomendada no formal (está a punto de arrancar).",
   "Deber + infinitivo = obrigação; deber de + infinitivo = suposição."
  ],
  "treino": [
   [
    "Complete: «La vibración ___ bajando poco a poco desde el ajuste.» (trajetória desde antes) (Há uma alternativa aceitável; justifique a sua.) E complete: «___ diciendo que va a cambiar de turno» (andar). E complete o progresso sem foco no «desde»: «La vibración ___ bajando» (ir).",
    "«viene». Venir + gerúndio olha para a trajetória que já vem ocorrendo desde o ajuste; va bajando também descreveria o progresso, mas sem o foco no «desde». «Anda diciendo»: andar + gerúndio é ação dispersa, repetida. «va bajando»: ir + gerúndio descreve o progresso em curso; venir + gerúndio olha para a trajetória desde antes."
   ],
   [
    "Complete: «Ya tengo ___ (revisar) las cuatro bombas del sector.»",
    "«revisadas». Em tener + particípio, o particípio concorda com o objeto feminino plural las bombas."
   ],
   [
    "Complete com suposição: «No contesta el teléfono; ___ de estar ocupado.» E com iminência clara: «La máquina está ___ ___ de arrancar». E «A máquina está para dar a partida» com estar por? E com obrigação: «Você deve fechar a válvula» (deber, sem de); e «O trem está para sair» com estar para.",
    "«debe». Deber de + infinitivo expressa probabilidade («deve estar ocupado»), não obrigação. E a punto de marca iminência sem ambiguidade: está a punto de arrancar. «La máquina está por arrancar» também marca iminência; no formal, estar a punto de é a forma sem ambiguidade regional. «Debes cerrar la válvula»: obrigação é deber sem de. «El tren está para salir»: estar para também marca iminência, como estar por; sem ambiguidade regional, estar a punto de."
   ]
  ]
 },
 {
  "id": "e52",
  "n": 55,
  "nivel": "B2",
  "titulo": "Verbos pronominais e regências avançadas",
  "subtitulo": "ir/irse, acordarse de, fijarse en, contar con, insistir en",
  "objetivo": "Distinguir o se que muda o sentido do verbo e guardar a preposição que cada verbo exige.",
  "ideia": [
   "Alguns verbos mudam de sentido quando ganham o pronome reflexivo. Ir é deslocar-se (voy a la planta); irse é ir embora, partir (me voy de la planta). Acordar é combinar, decidir em conjunto (acordamos reunirnos el lunes); acordarse de é lembrar-se (me acuerdo del turno). Parecer é parecer (parece cansado); parecerse a é parecer-se com, ser semelhante a (se parece a su padre). Fijar é fixar, estabelecer (fijar una fecha); fijarse en é prestar atenção, reparar em (fíjate en el detalle). Ocupar é ocupar espaço ou cargo; ocuparse de é encarregar-se de (me ocupo de la revisión).",
   "A regência é a preposição que um verbo exige — e ela nem sempre coincide com o português. Soñar con, depender de e acordarse de você já guardou nas regências essenciais; aqui entram contar con (contar com), insistir en (insistir em), tardar en (demorar para), confiar en (confiar em), consistir en, tratar de (tentar), acabar por (acabar por), casarse con, enamorarse de. Aprender o verbo já com sua preposição, como um bloco, evita a tradução palavra por palavra.",
   "Dois pares merecem cuidado extra. Pensar en é pensar em algo ou alguém (pienso en ti; pienso en cambiar de trabajo); pensar de pede opinião (¿qué piensas de esta idea?). E negar é negar um fato (negó la acusación), enquanto negarse a é recusar-se a fazer algo (se negó a firmar). O pronome e a preposição, juntos, definem o sentido."
  ],
  "quando": {
   "intro": "Guarde cada verbo com seu pronome e sua preposição:",
   "sinais": [
    "Ir (a um lugar) × irse (ir embora, partir): voy a casa / me voy de casa.",
    "Acordar (combinar) × acordarse de (lembrar-se).",
    "Parecer (parecer) × parecerse a (ser semelhante a).",
    "Fijar (fixar, estabelecer) × fijarse en (reparar em).",
    "Ocupar (espaço/cargo) × ocuparse de (encarregar-se de).",
    "Regências frequentes: contar con, insistir en, tardar en, confiar en, depender de, soñar con.",
    "Decidir (decidir) × decidirse a (decidir-se a fazer); empeñarse en (empenhar-se em)."
   ]
  },
  "como": {
   "formula": "verbo + se muda o sentido · verbo + preposição fixa (contar con, insistir en, tardar en)",
   "linhas": [
    [
     "ir × irse",
     "voy a / me voy de",
     "Voy a la planta; me voy a las seis.",
     "Vou à planta; vou embora às seis."
    ],
    [
     "acordarse de",
     "me acuerdo de + nome/infinitivo",
     "¿Te acuerdas de cerrar la válvula?",
     "Você se lembra de fechar a válvula?"
    ],
    [
     "fijarse en",
     "fíjate en + nome",
     "Fíjate en el nivel de aceite.",
     "Preste atenção no nível do óleo."
    ],
    [
     "ocuparse de",
     "me ocupo de + nome/infinitivo",
     "Me ocupo de revisar el decantador.",
     "Eu me encarrego de revisar o decanter."
    ],
    [
     "insistir en",
     "insistió en + infinitivo/que",
     "Insistió en repetir la medición.",
     "Insistiu em repetir a medição."
    ]
   ],
   "notas": [
    "Acordarse de e recordar são sinônimos, mas na norma geral culta se constroem diferente: recuerdo el turno = me acuerdo del turno. Para produzir, não misture as construções («me recuerdo del turno»); só reconheça que recordarse de aparece em algumas regiões, sobretudo na América Central.",
    "Tardar en + infinitivo mede a demora para fazer algo: tardó en llegar (demorou para chegar). Para duração, tardar + tempo: el viaje tarda dos horas.",
    "Contar con alguém é contar com a pessoa; contar con algo também pode ser «dispor de»: la planta cuenta con dos decantadores (a planta dispõe de dois decanters).",
    "Parecerse a leva a, não con: se parece a su madre. E fijarse en leva en, não de: fíjate en esto."
   ]
  },
  "exemplos": [
   [
    "Me voy de la fiesta a las once.",
    "Vou embora da festa às onze."
   ],
   [
    "¿Te acuerdas de mi cumpleaños?",
    "Você se lembra do meu aniversário?"
   ],
   [
    "Mi hija se parece mucho a su madre.",
    "Minha filha se parece muito com a mãe dela."
   ],
   [
    "Fíjate en el precio antes de comprar.",
    "Preste atenção no preço antes de comprar."
   ],
   [
    "Cuento contigo para el sábado.",
    "Conto com você para sábado."
   ],
   [
    "Acordamos medir la vibración cada semana.",
    "Combinamos medir a vibração toda semana."
   ],
   [
    "¿Te acuerdas de lubricar el rodamiento?",
    "Você se lembra de lubrificar o rolamento?"
   ],
   [
    "Me ocupo de la revisión del decantador esta semana.",
    "Eu me encarrego da revisão do decanter esta semana."
   ],
   [
    "El técnico tardó en llegar por el tráfico.",
    "O técnico demorou para chegar por causa do trânsito."
   ],
   [
    "Insistió en cambiar la correa antes del arranque.",
    "Insistiu em trocar a correia antes da partida."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: acordar × acordarse de",
   "texto": "Sem pronome, acordar é decidir em conjunto: acordamos el precio (combinamos o preço). Com pronome e de, é memória: me acuerdo del precio (eu me lembro do preço). O mesmo desenho aparece em fijar/fijarse en e ocupar/ocuparse de: o se desloca o sentido do objeto externo para a atenção ou a responsabilidade do sujeito.",
   "pares": [
    [
     "Acordamos reunirnos el lunes.",
     "Combinamos nos reunir na segunda-feira."
    ],
    [
     "Me acuerdo de la reunión del lunes.",
     "Eu me lembro da reunião de segunda-feira."
    ],
    [
     "Fijamos la fecha de la parada.",
     "Fixamos a data da parada."
    ],
    [
     "Fíjate en la fecha de la parada.",
     "Preste atenção na data da parada."
    ]
   ]
  },
  "erros": [
   [
    "Me acuerdo el turno de mañana.",
    "Me acuerdo del turno de mañana.",
    "Acordarse exige a preposição de: acordarse de algo. Sem pronome, use recordar: recuerdo el turno."
   ],
   [
    "Se parece con su padre.",
    "Se parece a su padre.",
    "Parecerse rege a preposição a, não con, apesar do português «parecer-se com»."
   ],
   [
    "Insistió de revisar el equipo.",
    "Insistió en revisar el equipo.",
    "Insistir rege en + infinitivo (ou en que + subjuntivo), não de."
   ]
  ],
  "resumo": [
   "O se muda o sentido: ir/irse, acordar/acordarse de, fijar/fijarse en, ocupar/ocuparse de.",
   "Parecerse a, acordarse de, fijarse en, ocuparse de: pronome e preposição andam juntos.",
   "Regências para guardar em bloco: contar con, insistir en, tardar en, confiar en, soñar con, depender de.",
   "Pensar en (pensar em) × pensar de (opinar sobre)."
  ],
  "treino": [
   [
    "Complete: «¿Te ___ de cerrar la válvula antes de salir?» (lembrar-se) E complete: «Mi hijo ya ___ fue a casa» (ir embora) e «Se ___ a su padre» (parecer-se).",
    "«acuerdas». Lembrar-se é acordarse de; a preposição de já está na frase, falta o verbo pronominal conjugado. «se fue»: irse é ir embora, com se. «Se parece a su padre»: parecerse a, com a."
   ],
   [
    "Complete: «Cuento ___ tu ayuda para la parada del sábado.»",
    "«con». Contar rege con: contar con alguien/algo, como o português «contar com»."
   ],
   [
    "Complete: «Fíjate ___ el nivel de vibración antes de arrancar.» E complete: «Insisto ___ revisar el sello hoy».",
    "«en». Fijarse rege en: fijarse en algo é reparar em algo, prestar atenção. «Insisto en revisar el sello hoy»: insistir rege en, como na lista de regências."
   ]
  ]
 },
 {
  "id": "e53",
  "n": 56,
  "nivel": "B2",
  "titulo": "Formação de palavras",
  "subtitulo": "diminutivos, aumentativos, apócope e gênero difícil",
  "objetivo": "Formar diminutivos e aumentativos, usar a apócope e resolver o gênero difícil.",
  "ideia": [
   "O diminutivo mais geral é -ito/-ita: casa → casita, perro → perrito, poco → poquito. Mas ele nem sempre indica tamanho: em cafecito, momentito ou ahorita, o diminutivo suaviza, aproxima e mostra carinho — é um recurso social muito vivo, sobretudo na América Latina. Depois de algumas terminações entram -cito/-cita ou -ecito/-ecita: café → cafecito, flor → florecita, pie → piececito, pez → pececito. E há ajustes de ortografia: chico → chiquito, agua → agüita.",
   "Os aumentativos principais são -ón/-ona (sillón = poltrona, cajón = gaveta — muitas vezes já palavras prontas, com sentido próprio), -ote/-ota (grandote) e -azo, que além de aumentativo indica golpe: martillazo (martelada), pelotazo (bolada), e também algo impressionante: partidazo (jogaço). O sufixo -ucho traz tom pejorativo: casucha (casinha pobre, barraco). Em contexto técnico, diminutivos e aumentativos aparecem pouco no relatório, mas muito na conversa da oficina mecânica.",
   "A apócope é o encurtamento da palavra antes do substantivo: buen día, mal tiempo, gran problema, primer turno, tercer piso, algún día, ningún problema, cien mil, san Pablo. Grande vira gran antes de substantivo dos dois gêneros (gran casa, gran problema) e mantém o sentido de «grande/importante»; depois do substantivo, grande é tamanho: una casa grande. Recién + particípio significa «recém-»: recién llegado, recién revisado. E o gênero difícil se resolve decorando os casos frequentes: el problema, el mapa, el día, la mano, la foto, la moto, el agua fría (feminino com artigo el por começar com a tônico), la sal, el calor, la labor, el análisis, la crisis, la corriente, el puente. E os que não mudam com a pessoa: la persona, la víctima (sempre femininos); el personaje (sempre masculino); el/la testigo, el/la estudiante (o artigo marca a pessoa)."
  ],
  "quando": {
   "intro": "Reconheça e forme:",
   "sinais": [
    "Diminutivo -ito/-ita: casita, perrito, poquito; -cito/-ecito (e os femininos -cita/-ecita) após vogal tônica e algumas terminações: cafecito, florecita, piececito.",
    "Valor afetivo/atenuante: un momentito (um momentinho), ahorita (agorinha; conforme a região, «daqui a pouco» ou «agora mesmo»), despacito (devagarinho).",
    "Aumentativo -ón/-ote: sillón (poltrona), grandote; -azo: golpe (martillazo) ou algo grande (partidazo).",
    "Apócope antes do substantivo: buen, mal, gran, primer, tercer, algún, ningún, cien, san.",
    "Recién + particípio: recién llegado, equipo recién revisado.",
    "Gênero difícil: el problema, la mano, el agua fría, la foto, el día, la corriente, el análisis.",
    "Também apocopam un/veintiún (un tornillo, veintiún tornillos), tan antes de adjetivo/advérbio (tan alto como), cualquier antes de substantivo (cualquier día) e cuán em pergunta/exclamação antes de adjetivo/advérbio (¿cuán alta es la vibración? — registro formal; no dia a dia, ¿qué tan alta es la vibración?)."
   ]
  },
  "como": {
   "formula": "palavra + -ito/-cito/-ecito (diminutivo) · palavra + -azo/-ón (aumentativo/golpe) · buen/gran/primer + substantivo · recién + particípio",
   "linhas": [
    [
     "diminutivo",
     "-ito/-ita, -cito/-ecito",
     "¿Quieres un cafecito?",
     "Quer um cafezinho?"
    ],
    [
     "atenuação",
     "-ito social",
     "Espérame un momentito, por favor.",
     "Me espere um momentinho, por favor."
    ],
    [
     "golpe",
     "-azo",
     "Se dio un martillazo en el dedo.",
     "Deu uma martelada no dedo."
    ],
    [
     "apócope",
     "gran + substantivo",
     "Es un gran problema para la planta.",
     "É um grande problema para a planta."
    ],
    [
     "gênero difícil",
     "el agua + adjetivo feminino",
     "El agua está fría.",
     "A água está fria."
    ]
   ],
   "notas": [
    "El agua, el águila, el aula: substantivos femininos que começam com a- ou ha- tônico levam el no singular, mas o adjetivo continua feminino (el agua fría, las aguas frías). Não é mudança de gênero.",
    "San apocopa santo antes de nome próprio masculino (san Pedro, san Pablo), com exceções consagradas: santo Tomás, santo Domingo, santo Toribio.",
    "Algún/ningún apocopam antes de substantivo masculino singular: algún día, ningún problema. Antes de feminino: alguna casa, ninguna duda.",
    "O diminutivo muda o gênero conforme a palavra base: el café → el cafecito; la casa → la casita. E -illo/-illa (casilla = casinha, cabine; ventanilla = janelinha, guichê) é diminutivo frequente na Espanha, muitas vezes já palavras prontas, com sentido próprio."
   ]
  },
  "exemplos": [
   [
    "¿Te preparo un cafecito?",
    "Preparo um cafezinho para você?"
   ],
   [
    "Espera un momentito, ya vuelvo.",
    "Espere um momentinho, já volto."
   ],
   [
    "Viven en una casita cerca del río.",
    "Eles moram numa casinha perto do rio."
   ],
   [
    "Fue un partidazo, ganamos 3 a 2.",
    "Foi um jogaço, ganhamos de 3 a 2."
   ],
   [
    "Es un buen día para salir a caminar.",
    "É um bom dia para sair para caminhar."
   ],
   [
    "El decantador recién revisado ya está en operación.",
    "O decanter recém-revisado já está em operação."
   ],
   [
    "Se dio un martillazo al ajustar la correa.",
    "Deu uma martelada ao ajustar a correia."
   ],
   [
    "La corriente del motor subió durante el arranque.",
    "A corrente do motor subiu durante a partida."
   ],
   [
    "El análisis de vibración confirmó el desbalanceo.",
    "A análise de vibração confirmou o desbalanceamento."
   ],
   [
    "Es el primer turno después de la parada.",
    "É o primeiro turno depois da parada."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: gran × grande",
   "texto": "Na lição de adjetivos você viu gran como importância e grande depois do substantivo como tamanho; refinando: antes do substantivo, grande apocopa para gran e pode significar «grande» em importância ou tamanho, conforme o contexto: un gran técnico (um grande técnico), una gran casa. Depois do substantivo, grande descreve tamanho físico: un técnico grande (um técnico corpulento), una casa grande. A posição muda a leitura, como em português com «um grande homem» × «um homem grande».",
   "pares": [
    [
     "Es un gran técnico.",
     "É um grande técnico. (qualidade)"
    ],
    [
     "Es un técnico grande.",
     "É um técnico grande. (tamanho)"
    ],
    [
     "El agua fría está en la jarra.",
     "A água fria está na jarra (jarra = jarro). (artigo el, adjetivo feminino)"
    ],
    [
     "Las aguas del río están frías.",
     "As águas do rio estão frias. (plural com las)"
    ]
   ]
  },
  "erros": [
   [
    "La problema es la vibración.",
    "El problema es la vibración.",
    "Problema é masculino, como as palavras gregas em -ma: el problema, el sistema, el tema."
   ],
   [
    "Se lavó el mano antes de comer.",
    "Se lavó la mano antes de comer.",
    "Mano é feminino, apesar de terminar em -o: la mano, las manos."
   ],
   [
    "Quiero una cafecita, por favor.",
    "Quiero un cafecito, por favor.",
    "Café é masculino e o diminutivo mantém o gênero: un cafecito."
   ]
  ],
  "resumo": [
   "Diminutivo -ito/-cito/-ecito: tamanho, carinho e atenuação (cafecito, momentito, florecita).",
   "Aumentativo -ón/-ote; -azo indica golpe ou algo impressionante (martillazo, partidazo).",
   "Apócope antes do substantivo: buen, mal, gran, primer, algún, ningún, cien, san.",
   "Recién + particípio = recém-; gênero difícil se decora: el problema, la mano, el agua fría.",
   "Também apocopam un/veintiún, tan, cualquier e cuán (este, formal); antes de substantivo usa-se cualquier, não cualquiera."
  ],
  "treino": [
   [
    "Forme o diminutivo com valor de cortesia: «¿Quieres un ___ (café)?»",
    "«cafecito». Café leva -cito por terminar em vogal tônica, e mantém o masculino: un cafecito."
   ],
   [
    "Complete: «El equipo ___ revisado ya está en operación» (recém-) e «___ Pedro y ___ Tomás» (san/santo).",
    "«recién revisado; san Pedro, santo Tomás». Recién + particípio é «recém-», e santo apocopa para san antes de nome próprio masculino, com exceções consagradas como santo Tomás."
   ],
   [
    "(a) Complete: «Es un ___ técnico, el mejor de la planta.» (grande, qualidade) (b) Diga o artigo: ___ sal, ___ calor, ___ análisis, ___ corriente. (c) Forme o aumentativo que já é palavra pronta, com sentido próprio: silla → ___ (poltrona). (d) Reconheça: «¿Cuán alta es la vibración?» (quão alta é a vibração, formal). (e) E «21 parafusos» com apócope? (f) Diga o artigo: ___ persona, ___ personaje, ___ testigo (ela).",
    "(a) «gran». Antes do substantivo e com sentido de qualidade, grande apocopa para gran: un gran técnico. (b) «la sal, el calor, el análisis, la corriente» — gênero difícil se decora com o artigo. (c) «sillón»: o -ón aqui já é palavra pronta (poltrona), como cajón (gaveta). (d) «Cuán alta»: cuán é a apócope formal de cuánto antes de adjetivo, para reconhecer. (e) «Veintiún tornillos»: veintiuno apocopa antes de substantivo masculino. (f) «la persona, el personaje, la testigo»: persona sempre feminino, personaje sempre masculino, testigo pelo artigo."
   ]
  ]
 },
 {
  "id": "e54",
  "n": 57,
  "nivel": "B2",
  "titulo": "Marcadores do discurso e registro",
  "subtitulo": "en primer lugar, por consiguiente, no obstante — e o relatório formal",
  "objetivo": "Organizar ideias, concluir com lógica, usar as preposições do relatório e escrever relatórios e e-mails no registro certo.",
  "ideia": [
   "Marcadores do discurso são as placas de sinalização do texto: dizem ao leitor se você está ordenando (en primer lugar, en segundo lugar, por último), acrescentando (además, asimismo = igualmente/também), contrastando (en cambio, sin embargo, no obstante), concluindo (por consiguiente, por lo tanto, en consecuencia) ou resumindo (en resumen, en definitiva, en conclusión). Outros ajustam a precisão: de hecho (de fato), en realidad (na verdade), es decir (ou seja), en cuanto a (quanto a), respecto a (a respeito de).",
   "No relatório formal de manutenção, esses marcadores trabalham junto com três hábitos de registro: impessoalidade (se observó, se recomienda, se detectó), precisão nos dados (valores, unidades, datas, horários) e verbos de constatação (cabe destacar, cabe señalar = cabe assinalar, se concluye que). Evite coloquialismos e diminutivos no texto técnico; reserve o tom próximo para a conversa. Em e-mails formais, as fórmulas são Estimado señor / Estimada señora, le escribo para…, quedo a su disposición e Atentamente.",
   "A pontuação acompanha o marcador: sin embargo, no obstante e por consiguiente costumam vir entre vírgulas ou depois de ponto e vírgula quando ligam orações: la vibración bajó; sin embargo, seguiremos vigilando. En cuanto a e respecto a introduzem o tema e pedem substantivo ou infinitivo: en cuanto a la correa, se recomienda cambiarla."
  ],
  "quando": {
   "intro": "Use cada marcador para a sua função:",
   "sinais": [
    "Ordenar: en primer lugar, en segundo lugar, por último, finalmente.",
    "Acrescentar: además, asimismo (= igualmente/também), también, cabe destacar/cabe señalar que…",
    "Contrastar: sin embargo, no obstante, en cambio, por el contrario.",
    "Concluir por lógica: por consiguiente, por lo tanto, en consecuencia, de ahí que + subjuntivo (= daí que).",
    "Resumir/fechar: en resumen, en definitiva, en conclusión.",
    "Precisar: de hecho, en realidad, es decir, por ejemplo.",
    "Introduzir tema: en cuanto a, respecto a, con relación a. Preposições do relatório: tras, durante, mediante, ante, bajo, contra, entre, sobre, a partir de."
   ]
  },
  "como": {
   "formula": "marcador + vírgula + oração · se observó/se recomienda + dado preciso",
   "linhas": [
    [
     "ordem",
     "en primer lugar…",
     "En primer lugar, revisamos el rodamiento.",
     "Em primeiro lugar, revisamos o rolamento."
    ],
    [
     "contraste",
     "sin embargo / no obstante",
     "La vibración bajó; sin embargo, seguiremos vigilando.",
     "A vibração baixou; no entanto, continuaremos vigiando."
    ],
    [
     "conclusão lógica",
     "por consiguiente",
     "No hay repuesto; por consiguiente, la parada se extenderá.",
     "Não há peça de reposição; por conseguinte, a parada se estenderá."
    ],
    [
     "impessoal formal",
     "se observó / se recomienda",
     "Se observó un aumento de temperatura.",
     "Observou-se um aumento de temperatura."
    ],
    [
     "tema",
     "en cuanto a + substantivo",
     "En cuanto a la correa, se recomienda cambiarla.",
     "Quanto à correia, recomenda-se trocá-la."
    ],
    [
     "preposições do relatório",
     "tras / durante / mediante / ante / bajo / contra / entre / sobre / a partir de",
     "Tras la alineación, la amplitud bajó; se midió mediante un sensor.",
     "Após o alinhamento, a amplitude baixou; mediu-se por meio de um sensor."
    ]
   ],
   "notas": [
    "Sin embargo e no obstante são quase sinônimos; no obstante soa um pouco mais formal e escrito. En cambio (por outro lado) contrasta duas situações paralelas: el decantador 1 vibra poco; en cambio, el 2 vibra mucho.",
    "De hecho reforça ou corrige com um fato: no es nuevo; de hecho, tiene diez años. En realidad corrige uma impressão: parece caro, pero en realidad es barato.",
    "En definitiva fecha com a ideia essencial depois de ponderar; en resumen apenas condensa o que foi dito. Não são intercambiáveis em todos os contextos.",
    "No relatório, prefira se detectó/se observó a «yo detecté» quando o foco é o fato, e assine com nome, cargo e data. A impessoalidade não apaga a responsabilidade: ela organiza a informação.",
    "Preposições formais do relatório: tras (após/depois de: tras la puesta en marcha = após a colocação em operação), durante (durante), mediante (por meio de: mediante un sensor), ante (diante de: ante la duda = diante da dúvida), bajo (sob: bajo carga), contra (contra: la vibración actuaba contra el apoyo = a vibração atuava contra o apoio), entre (entre), sobre (sobre) e a partir de (a partir de). São as que aparecem nos exemplos técnicos sem tradução palavra por palavra."
   ]
  },
  "exemplos": [
   [
    "En primer lugar, quiero agradecer su ayuda.",
    "Em primeiro lugar, quero agradecer sua ajuda."
   ],
   [
    "No estudió; por lo tanto, no aprobó el examen.",
    "Não estudou; portanto, não passou no exame."
   ],
   [
    "En cuanto a la cena, se recomienda reservar.",
    "Quanto ao jantar, recomenda-se reservar."
   ],
   [
    "Estaba cansado; no obstante, salió a caminar.",
    "Estava cansado; no entanto, saiu para caminhar."
   ],
   [
    "Cabe destacar que la tienda cierra los domingos; cabe señalar que abre los sábados.",
    "Cabe destacar que a loja fecha aos domingos; cabe assinalar que abre aos sábados."
   ],
   [
    "La vibración subió de golpe; de ahí que se programara una inspección.",
    "A vibração subiu de repente; daí que se programasse uma inspeção. (de ahí que pede subjuntivo)"
   ],
   [
    "Bajo carga, la vibración subió; entre los dos apoyos, el 2 vibra más.",
    "Sob carga, a vibração subiu; entre os dois apoios, o 2 vibra mais."
   ],
   [
    "A partir de hoy, se medirá sobre la carcasa durante el arranque, con el sensor contra el apoyo 2.",
    "A partir de hoje, a medição será feita sobre a carcaça durante a partida, com o sensor encostado no apoio 2 (contra el apoyo)."
   ],
   [
    "Se detectó un aumento de vibración en el apoyo 2; por consiguiente, se programó una inspección.",
    "Detectou-se um aumento de vibração no apoio 2; por conseguinte, programou-se uma inspeção."
   ],
   [
    "En definitiva, ante la duda, el equipo puede seguir operando con vigilancia semanal.",
    "Em suma, diante da dúvida, o equipamento pode continuar operando com vigilância semanal."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: sin embargo × en cambio",
   "texto": "Sin embargo opõe uma ideia à expectativa criada pela anterior: es caro; sin embargo, lo compré. En cambio contrasta dois elementos em paralelo: a mí me gusta el café; en cambio, a ella le gusta el té. Trocar um pelo outro nem sempre gera erro gramatical, mas muda a relação lógica que o leitor entende.",
   "pares": [
    [
     "Estaba cansado; sin embargo, siguió trabajando.",
     "Estava cansado; no entanto, continuou trabalhando."
    ],
    [
     "El motor 1 está bien; en cambio, el motor 2 vibra mucho.",
     "O motor 1 está bem; por outro lado, o motor 2 vibra muito."
    ],
    [
     "No vino; de hecho, ni siquiera llamó.",
     "Não veio; de fato, nem sequer ligou."
    ]
   ]
  },
  "erros": [
   [
    "En primer lugar de todo, revisamos el equipo.",
    "En primer lugar, revisamos el equipo.",
    "A fórmula é en primer lugar, sem de todo; o «de todo» é tradução literal (calque) do português «antes de tudo»."
   ],
   [
    "Respecto de a la vibración, no hay cambios.",
    "Respecto a la vibración, no hay cambios.",
    "Respecto a (ou respecto de) leva uma só preposição: respecto a la vibración."
   ],
   [
    "Por consiguiente de eso, paramos la máquina.",
    "Por consiguiente, paramos la máquina.",
    "Por consiguiente já traz a conclusão; não leva de eso depois. Para «em consequência disso», use en consecuencia."
   ]
  ],
  "resumo": [
   "Ordenar: en primer lugar…; acrescentar: además; contrastar: sin embargo, no obstante, en cambio.",
   "Concluir: por consiguiente, por lo tanto, de ahí que + subjuntivo (= daí que); resumir: en resumen, en definitiva.",
   "Precisar: de hecho, en realidad, es decir; tema: en cuanto a, respecto a.",
   "Relatório formal: impessoalidade (se observó), dados precisos, sem coloquialismos e com as preposições do relatório (tras, durante, mediante, ante, bajo, contra, entre, sobre, a partir de)."
  ],
  "treino": [
   [
    "Complete com contraste formal: «La vibración bajó; ___, seguiremos vigilando el equipo.» (Há uma alternativa aceitável; justifique a sua.)",
    "«sin embargo» (ou «no obstante»). O marcador opõe a boa notícia à decisão de continuar vigiando; no obstante daria o mesmo sentido, um pouco mais formal."
   ],
   [
    "Complete com de ahí que + subjuntivo: «No hay repuesto en el almacén; ___ la parada se ___ (extender) un día.» (por consiguiente/por lo tanto também servem, com indicativo; justifique a sua)",
    "«de ahí que la parada se extienda un día». De ahí que pede subjuntivo, porque apresenta a consequência como resultado que se impõe. Com por consiguiente ou por lo tanto, a conclusão vai ao indicativo: la parada se extenderá un día."
   ],
   [
    "Reescreva em registro formal: (a) «Yo observé un aumento de temperatura en el apoyo» (comece com cabe señalar); (b) «Depois do alinhamento, medimos de novo, com o sensor encostado no apoio» (use tras e contra). (c) E «Mediu-se por meio de um sensor»? (d) E comece com cabe destacar: «a vibração baixou». (e) E «a partir de hoje, medimos de novo». (f) Abra e feche um e-mail formal ao supervisor. (g) Complete com ante, bajo, entre, sobre e durante: «___ la duda, se midió ___ carga, ___ los dos apoyos, ___ la carcasa, ___ el arranque». (h) E abra a lista do relatório: «Em primeiro lugar, medimos a vibração».",
    "(a) «Cabe señalar que se observó un aumento de temperatura en el apoyo». Cabe señalar e a passiva reflexa com se colocam o fato no centro, como pede o relatório. (b) «Tras la alineación, medimos de nuevo, con el sensor contra el apoyo». Tras é a preposição formal «após»; contra, «encostado em». (c) «Se midió mediante un sensor»: mediante é «por meio de» formal. (d) «Cabe destacar que la vibración bajó». (e) «A partir de hoy, medimos de nuevo». (f) «Estimado supervisor: … Quedo a su disposición. Atentamente, …» (g) «Ante la duda, se midió bajo carga, entre los dos apoyos, sobre la carcasa, durante el arranque»: ante (diante de), bajo (sob), entre (entre), sobre (sobre) e durante (durante). (h) «En primer lugar, medimos la vibración»: en primer lugar ordena os pontos do texto (en segundo lugar, por último)."
   ]
  ]
 },
 {
  "id": "e55",
  "n": 58,
  "nivel": "B2",
  "titulo": "Subjuntivo em orações substantivas avançadas",
  "subtitulo": "el hecho de que, no es que, que yo sepa, quizás",
  "objetivo": "Avaliar fatos, corrigir impressões e graduar a dúvida com precisão — quizás/tal vez, que você já viu na nota do subjuntivo de dúvida, agora graduam a dúvida.",
  "ideia": [
   "Uma oração substantiva funciona como um substantivo dentro da frase: que vengas me alegra. Neste nível, três estruturas refinam o uso. El hecho de que (o fato de que) apresenta um fato para avaliação e, na maioria dos casos, pede subjuntivo: el hecho de que no haya repuesto es un problema. No es que + subjuntivo corrige uma impressão, e es que + indicativo dá a explicação real: no es que no quiera ir, es que no puedo. E que yo sepa (que eu saiba) é uma fórmula fixa de cautela: que yo sepa, no hay parada programada.",
   "Para graduar a dúvida, quizás, tal vez e acaso combinam com subjuntivo quando a incerteza é maior (quizás venga mañana) e podem vir com indicativo quando a possibilidade é apresentada como mais próxima (quizás viene mañana). Puede que pede sempre subjuntivo: puede que llueva. Já probablemente admite os dois: probablemente vendrá (mais seguro) ou probablemente venga. Es probable que pede subjuntivo; no cabe duda de que e está claro que pedem indicativo, porque afirmam certeza.",
   "Também entram verbos de negação e admissão com nuance: negar que + subjuntivo nega o fato (niega que lo haya hecho); admitir que costuma ir com indicativo quando se reconhece um fato (admite que se equivocó). E temer que / alegrarse de que seguem a lógica da emoção: temo que sea tarde; me alegra que hayas venido."
  ],
  "quando": {
   "intro": "Reconheça o gatilho e o modo que ele pede:",
   "sinais": [
    "El hecho de que + subjuntivo (avaliação do fato): es preocupante el hecho de que vibre tanto.",
    "No es que + subjuntivo, es que + indicativo: no es que no quiera, es que no puedo.",
    "Que yo sepa / que sepamos: fórmula de cautela com subjuntivo.",
    "Quizás/tal vez/acaso + subjuntivo (dúvida maior) ou indicativo (possibilidade mais próxima).",
    "Puede que + subjuntivo, sempre: puede que venga el técnico hoy.",
    "Es probable que + subjuntivo; probablemente + indicativo ou subjuntivo.",
    "Certeza: no cabe duda de que / está claro que + indicativo."
   ]
  },
  "como": {
   "formula": "el hecho de que + subjuntivo · no es que + subjuntivo, es que + indicativo · puede que + subjuntivo",
   "linhas": [
    [
     "fato avaliado",
     "el hecho de que + subjuntivo",
     "El hecho de que no haya repuesto es un problema.",
     "O fato de não haver peça de reposição é um problema."
    ],
    [
     "correção",
     "no es que + subj., es que + ind.",
     "No es que no quiera, es que no puedo.",
     "Não é que eu não queira, é que não posso."
    ],
    [
     "cautela",
     "que yo sepa",
     "Que yo sepa, no hay examen mañana.",
     "Que eu saiba, não há prova amanhã."
    ],
    [
     "dúvida",
     "quizás + subjuntivo",
     "Quizás venga mañana.",
     "Talvez venha amanhã."
    ],
    [
     "possibilidade",
     "puede que + subjuntivo",
     "Puede que llueva esta tarde.",
     "Pode ser que chova esta tarde."
    ]
   ],
   "notas": [
    "Com el hecho de que, o indicativo pode aparecer quando o fato é apresentado como conhecido e sem avaliação: el hecho de que la máquina es vieja… Na dúvida, sobretudo ao avaliar (es grave, es preocupante), o subjuntivo é a escolha segura.",
    "Acaso é mais formal ou literário que quizás/tal vez, e também aparece em perguntas de surpresa: ¿Acaso no lo sabías? (Por acaso você não sabia?).",
    "Quizás venga × quizás viene: as duas são corretas; o subjuntivo soa mais incerto, o indicativo apresenta a vinda como possibilidade mais concreta. Em prova ou relatório, o subjuntivo é a forma esperada depois de quizás.",
    "Que yo sepa é a forma consagrada da fórmula; a pessoa pode variar (que él sepa, que sepamos), mas é que yo sepa que você vai ouvir e usar."
   ]
  },
  "exemplos": [
   [
    "No es que no quiera salir, es que estoy cansado.",
    "Não é que eu não queira sair, é que estou cansado."
   ],
   [
    "Que yo sepa, la tienda abre los domingos.",
    "Que eu saiba, a loja abre aos domingos."
   ],
   [
    "Quizás viajemos en diciembre.",
    "Talvez viajemos em dezembro."
   ],
   [
    "Puede que mi hermano venga a cenar.",
    "Pode ser que meu irmão venha jantar."
   ],
   [
    "Es probable que llueva mañana.",
    "É provável que chova amanhã."
   ],
   [
    "El hecho de que la vibración haya subido exige una inspección.",
    "O fato de a vibração ter subido exige uma inspeção."
   ],
   [
    "No es que el decantador esté dañado, es que necesita balanceo.",
    "Não é que o decanter esteja danificado, é que ele precisa de balanceamento."
   ],
   [
    "Que yo sepa, no hay parada programada para esta semana.",
    "Que eu saiba, não há parada programada para esta semana."
   ],
   [
    "Quizás el rodamiento esté desgastado.",
    "Talvez o rolamento esteja desgastado."
   ],
   [
    "No cabe duda de que el nivel bajó después del ajuste.",
    "Não há dúvida de que o nível baixou depois do ajuste."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: quizás venga × quizás viene",
   "texto": "O modo depois de quizás gradua a sua aposta. Com subjuntivo (venga), você marca incerteza; com indicativo (viene), apresenta a possibilidade como mais próxima ou provável. O português «talvez venha» usa só o subjuntivo, então o brasileiro tende a estranhar quizás viene — mas ele é uso real e correto, com nuance diferente.",
   "pares": [
    [
     "Quizás venga mañana, no estoy seguro.",
     "Talvez venha amanhã, não tenho certeza."
    ],
    [
     "Quizás viene mañana; suele venir los viernes.",
     "Talvez venha amanhã; costuma vir às sextas. (possibilidade concreta)"
    ],
    [
     "Puede que venga mañana.",
     "Pode ser que venha amanhã. (sempre subjuntivo)"
    ]
   ]
  },
  "erros": [
   [
    "No es que no quiero ir, es que no puedo.",
    "No es que no quiera ir, es que no puedo.",
    "No es que pede subjuntivo (quiera); a explicação real depois de es que vai no indicativo (puedo)."
   ],
   [
    "Puede que viene el técnico hoy.",
    "Puede que venga el técnico hoy.",
    "Puede que exige subjuntivo: puede que venga."
   ],
   [
    "Que yo sé, no hay repuesto en el almacén.",
    "Que yo sepa, no hay repuesto en el almacén.",
    "A fórmula de cautela é que yo sepa, com subjuntivo, não que yo sé."
   ]
  ],
  "resumo": [
   "El hecho de que + subjuntivo avalia um fato; no es que + subjuntivo corrige, es que + indicativo explica.",
   "Que yo sepa é a forma consagrada da fórmula de cautela; a pessoa pode variar (que él sepa).",
   "Quizás/tal vez + subjuntivo marca dúvida; com indicativo, possibilidade mais próxima.",
   "Puede que e es probable que pedem subjuntivo; certeza (no cabe duda de que) pede indicativo."
  ],
  "treino": [
   [
    "Complete: «No es que no ___ (querer) ayudarte, es que hoy no puedo.»",
    "«quiera». No es que pede subjuntivo para a impressão corrigida; a explicação real (no puedo) fica no indicativo."
   ],
   [
    "Complete: «___ que el técnico llegue esta tarde.» (pode ser que)",
    "«puede». A estrutura é puede que + subjuntivo (llegue); puede sozinho, sem que, não completa a frase."
   ],
   [
    "Complete com cautela: «Que yo ___, no hay parada esta semana.» E complete: «El hecho de que no ___ (haber) repuesto es un problema» e «___ venga mañana» (talvez). E com tal vez: «talvez venha amanhã»; e reconheça o formal: «¿Acaso no lo sabías?»",
    "«sepa». É a fórmula fixa que yo sepa, com subjuntivo presente de saber. «haya»: el hecho de que avalia o fato e pede subjuntivo. «Quizás venga mañana»: quizás + subjuntivo gradua a dúvida. «Tal vez venga mañana», com o mesmo desenho de quizás. «¿Acaso no lo sabías?» é «Por acaso você não sabia?», acaso formal/de surpresa, para reconhecer."
   ]
  ]
 },
 {
  "id": "rev-es-b2",
  "n": 59,
  "nivel": "B2",
  "tipo": "revisao",
  "titulo": "Revisão do B2",
  "subtitulo": "Hipóteses, relatos, concessões e registro formal",
  "objetivo": "Conferir se você já usa as estruturas do B2 com segurança antes de avançar ao C1.",
  "ideia": [
   "O B2 é o nível em que o espanhol deixa de ser só correto e passa a ser preciso: você imagina passados diferentes (si hubiera sabido, habría venido), concede obstáculos sem perder a ideia (aunque sea difícil), relata ordens e promessas com o verbo certo (me pidió que lo revisara) e escreve um relatório com marcadores e impessoalidade (se observó; por consiguiente).",
   "Use esta revisão como um teste honesto: leia o checklist e responda ao treino sem consultar as lições. Onde você hesitar entre indicativo e subjuntivo, volte ao tema correspondente — quase sempre a pergunta é a mesma: isso é fato, hipótese, desejo ou avaliação?"
  ],
  "checklist": [
   "Você já consegue usar o subjuntivo imperfecto com si, como si, ojalá e quisiera.",
   "Você já consegue distinguir haya hecho (esperança aberta) de hubiera hecho (arrependimento).",
   "Você já consegue montar condicionais irreais no passado e mistas, incluindo de haberlo sabido.",
   "Você já consegue conceder com aunque/a pesar de que escolhendo o modo pelo sentido.",
   "Você já consegue usar en cuanto, después de que, mientras/mientras que, según, a medida que, desde que e cada vez que.",
   "Você já consegue pedir algo que talvez não exista com relativa no subjuntivo (busco a alguien que sepa), usar dondequiera/quienquiera e retomar com cuyo/lo cual.",
   "Você já consegue usar se me cayó, duplicar objetos e reconhecer o leísmo e o laísmo ao ouvir.",
   "Você já consegue relatar ordens, sugestões e promessas com verbos de relato precisos.",
   "Você já consegue usar ir/venir/andar + gerúndio, tener + particípio, marcar iminência com estar a punto de e estar por/para e distinguir deber (obrigação) de deber de (suposição).",
   "Você já consegue usar verbos pronominais com sua preposição (acordarse de, fijarse en, contar con).",
   "Você já consegue formar diminutivos e aumentativos, usar a apócope ampliada (un/veintiún, tan, cualquier; cuán formal, para reconhecer) e recién + particípio, e resolver o gênero difícil (la sal, el calor, el análisis, la corriente).",
   "Você já consegue organizar um texto formal com marcadores (incluindo de ahí que + subjuntivo e cabe señalar/destacar), usar as preposições do relatório (tras, durante, mediante, ante, bajo, contra, entre, sobre, a partir de) e usar el hecho de que, no es que e quizás/tal vez (acaso, para reconhecer)."
  ],
  "resumo": [
   "Hipótese: si tuviera… haría; si hubiera tenido… habría hecho; mistas misturam os tempos.",
   "Fato × hipótese decide o modo: aunque llueve/llueva, que sabe/sepa, quizás viene/venga.",
   "Relato preciso: pidió que + subjuntivo, dijo que + indicativo, prometió + infinitivo.",
   "Registro formal: marcadores, impessoalidade com se e dados precisos.",
   "Pronomes naturais: duplicação do objeto e se de acidente (se me rompió)."
  ],
  "treino": [
   [
    "Complete: «Si ___ (tener) más tiempo, te ayudaría.»",
    "«tuviera». Hipótese irreal no presente: si + subjuntivo imperfecto combinando com o condicional ayudaría."
   ],
   [
    "Complete com arrependimento: «¡Ojalá ___ (traer) el paraguas ayer!»",
    "«hubiera traído». O fato já se definiu ontem e o desejo é contrário à realidade: subjuntivo pluscuamperfecto."
   ],
   [
    "Complete: «Si hubieras avisado, te ___ (ayudar) ayer.»",
    "«habría ayudado». Condição e resultado passados e irreais: si hubiera… + condicional perfecto."
   ],
   [
    "Complete: «En cuanto ___ (llegar) el repuesto, cambiamos la correa.»",
    "«llegue». Referência futura depois de en cuanto pede subjuntivo."
   ],
   [
    "Complete: «Busco un sensor que ___ (medir) en tres ejes.»",
    "«mida». O antecedente é procurado e incerto: relativa no subjuntivo."
   ],
   [
    "Reescreva como acidente: «Rompí la correa durante la prueba.» E reescreva em espanhol, como acidente: «O parafuso caiu da minha mão».",
    "«Se me rompió la correa durante la prueba». O se de acidente apresenta o fato como involuntário. «Se me cayó el tornillo»: se de acidente com me, concordando com el tornillo."
   ],
   [
    "Relate a ordem: «Revisa el rodamiento», me pidió el supervisor.",
    "«El supervisor me pidió que revisara el rodamiento». Pedido relatado: que + subjuntivo imperfecto."
   ],
   [
    "Complete: «Ya tengo ___ (medir) las vibraciones de los cuatro apoyos.»",
    "«medidas». Tener + particípio concorda com o objeto feminino plural las vibraciones."
   ],
   [
    "Complete: «¿Te acuerdas ___ cerrar la válvula?»",
    "«de». Acordarse rege de: acordarse de + infinitivo."
   ],
   [
    "(a) Forme o diminutivo de cortesia: «¿Quieres un ___ (pan)?» (b) Forme o aumentativo de golpe: «Se dio un ___ (martillo) en el dedo». (c) Complete: «___ día» (qualquer), «recién ___» (recém-chegado) e «tão alto quanto».",
    "(a) «panecito»: pan, palavra de uma sílaba terminada em consoante, leva -ecito no diminutivo de cortesia (como flor → florecita; café levaria -cito: cafecito). (b) «martillazo»: -azo indica o golpe. (c) «cualquier día» (qualquer dia: cualquier antes de substantivo), «recién llegado» (recém-chegado: recién + particípio) e «tan alto como» (tão alto quanto: tan antes de adjetivo)."
   ],
   [
    "(a) Complete com o marcador: «Se detectó un aumento de vibración; ___, se programó una inspección» (por consiguiente/además). (b) Complete com a preposição do relatório: «___ la puesta en marcha, la amplitud bajó» (tras/para). (c) Complete a conclusão com subjuntivo: «La temperatura subió de golpe; de ahí que se ___ el apoyo» (revisar).",
    "(a) «por consiguiente»: conclusão lógica depois do achado. (b) «tras»: «após» formal do relatório (tras la puesta en marcha). (c) «revisara»: de ahí que pede subjuntivo."
   ],
   [
    "Complete: «No es que no ___ (saber) la respuesta, es que no la recuerdo.»",
    "«sepa». No es que pede subjuntivo; a explicação real fica no indicativo."
   ]
  ]
 },
 {
  "id": "e56",
  "n": 60,
  "nivel": "C1",
  "titulo": "Subjuntivo futuro e fórmulas fixas: fuere, sea como sea",
  "subtitulo": "Reconhecer a forma antiga dos textos legais e provérbios — e usar as fórmulas vivas com subjuntivo presente",
  "objetivo": "Reconhecer o subjuntivo futuro (fuere, hablare; composto hubiere + particípio) em leis, contratos e provérbios, sem precisar produzi-lo, e usar fórmulas como sea como sea e pase lo que pase.",
  "ideia": [
   "O subjuntivo futuro é um tempo que praticamente saiu da conversa. Ele sobrevive em textos jurídicos, administrativos e em provérbios: «Si fuere necesario, se suspenderá la actividad» (se for necessário...). Para o brasileiro ele é transparente, porque lembra o nosso futuro do subjuntivo (se eu for, quando ele falar), mas atenção: em espanhol atual ninguém fala assim no dia a dia. No lugar dele usa-se o subjuntivo presente ou o indicativo: «Si es necesario...», «cuando llegue...». Por isso, aqui o objetivo é só reconhecer.",
   "Viva e muito usada é outra família: as fórmulas reduplicativas, em que o mesmo verbo se repete no subjuntivo presente para dizer «seja o que for, aconteça o que acontecer»: sea lo que sea, pase lo que pase, diga lo que diga, cueste lo que cueste. Elas expressam concessão total: o resultado não muda a decisão. E há fórmulas fixas com o tempo antigo cristalizado, como sea como fuere (seja como for) e o provérbio «Donde fueres, haz lo que vieres» (onde fores, faze o que vires — adapte-se ao lugar)."
  ],
  "quando": {
   "intro": "Reconheça o subjuntivo futuro ao ler norma, contrato ou provérbio; produza as fórmulas com subjuntivo presente na conversa e no relatório:",
   "sinais": [
    "Si fuere necesario... = Se for necessário... (texto legal)",
    "Quien incumpliere la norma... = Quem descumprir a norma... (incumplir = descumprir)",
    "Sea como sea, lo terminamos hoy. = Seja como for, terminamos hoje.",
    "Pase lo que pase, avísame. = Aconteça o que acontecer, me avise.",
    "Cueste lo que cueste. = Custe o que custar.",
    "Donde fueres, haz lo que vieres. = Onde fores, faze o que vires. (provérbio)"
   ]
  },
  "como": {
   "formula": "SUBJUNTIVO FUTURO (reconhecimento): radical da 3ª pessoa do plural do indefinido sem -ron (habla-, tuvie-, fue-) + -re, -res, -re, -remos (em nosotros, tilde na vogal tônica antes de -remos: habláremos, tuviéremos, fuéremos), -reis, -ren: hablare, tuviere, fuere · FÓRMULA VIVA: verbo no subjuntivo presente + lo que / como / cual / quien / donde + mesmo verbo no subjuntivo presente — pase lo que pase, sea como sea, sea cual sea + nome no singular, venga quien venga (plural: sean cuales sean, vengan quienes vengan)",
   "linhas": [
    [
     "Formação (reconhecer)",
     "hablaron → habla- + -re: hablare, hablares, hablare...",
     "Si hablare con el cliente, que quede registrado.",
     "Se falar com o cliente, que fique registrado. (formal antigo)"
    ],
    [
     "Ser / ir (reconhecer)",
     "fueron → fue- + -re: fuere, fueres, fuere, fueren",
     "Donde fueres, haz lo que vieres.",
     "Onde fores, faze o que vires."
    ],
    [
     "Fórmula com lo que",
     "pase lo que pase / diga lo que diga",
     "Diga lo que diga, no cambies el plan.",
     "Diga o que disser, não mude o plano."
    ],
    [
     "Fórmula com como / cual",
     "sea como sea / sea cual sea + nome no singular (plural: sean cuales sean)",
     "Sea cual sea el resultado, lo informaremos.",
     "Seja qual for o resultado, informaremos."
    ],
    [
     "Equivalente atual",
     "si + indicativo / cuando + subjuntivo presente",
     "Si es necesario, paramos la línea.",
     "Se for necessário, paramos a linha."
    ]
   ],
   "notas": [
    "Não produza fuere na conversa: soa a documento antigo. Diga si es necesario, cuando llegue, quien incumpla.",
    "Na fórmula viva, os dois verbos ficam no subjuntivo presente: pase lo que pase. Não misture com futuro do indicativo.",
    "Sea como fuere é fórmula fixa consagrada; na conversa, sea como sea diz o mesmo.",
    "O subjuntivo futuro também aparece depois de donde, quien, cuando em textos legais com sentido de hipótese futura: «quien lo hiciere» = quem o fizer.",
    "Em norma antiga também aparece a forma composta hubiere + particípio (quien hubiere incurrido = quem tiver incorrido); reconheça-a como o passado desse tempo, sem produzir."
   ]
  },
  "exemplos": [
   [
    "Sea como sea, mañana salimos temprano.",
    "Seja como for, amanhã saímos cedo."
   ],
   [
    "Pase lo que pase, cuenta conmigo.",
    "Aconteça o que acontecer, conte comigo."
   ],
   [
    "Diga lo que diga mi hermano, yo ya decidí.",
    "Diga o que meu irmão disser, eu já decidi."
   ],
   [
    "Cueste lo que cueste, quiero terminar el curso.",
    "Custe o que custar, quero terminar o curso."
   ],
   [
    "Venga quien venga, la cena es a las ocho.",
    "Venha quem vier, o jantar é às oito."
   ],
   [
    "Sea cual sea la causa, hay que registrar la vibración.",
    "Seja qual for a causa, é preciso registrar a vibração."
   ],
   [
    "Pase lo que pase con el decantador, no lo arranque sin autorización.",
    "Aconteça o que acontecer com o decanter, não dê a partida nele sem autorização."
   ],
   [
    "Si fuere necesario detener el equipo, se avisará al supervisor.",
    "Se for necessário parar o equipamento, o supervisor será avisado. (texto de norma)"
   ],
   [
    "Quien incumpliere el procedimiento de bloqueo será sancionado.",
    "Quem descumprir o procedimento de bloqueio será punido. (texto de norma)"
   ],
   [
    "Diga lo que diga el espectro, primero revisamos la base.",
    "Diga o que o espectro disser, primeiro revisamos a base."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: fuere (reconhecer) × sea como sea (usar)",
   "texto": "O tempo antigo aparece em papel oficial; a fórmula com subjuntivo presente é a que você fala. Não tente «modernizar» o provérbio nem «envelhecer» a conversa.",
   "pares": [
    [
     "Si fuere necesario... (norma escrita)",
     "Se for necessário..."
    ],
    [
     "Si es necesario, paramos. (conversa atual)",
     "Se for necessário, paramos."
    ],
    [
     "Sea como fuere, seguimos. (fórmula fixa formal)",
     "Seja como for, seguimos."
    ],
    [
     "Sea como sea, seguimos. (uso geral)",
     "Seja como for, seguimos."
    ]
   ]
  },
  "erros": [
   [
    "Si hablaría con el cliente, avísame.",
    "Si hablas con el cliente, avísame. / Si hablares con el cliente... (só em texto legal)",
    "Na oração com si de condição real não entra condicional; na conversa usa-se indicativo, e o subjuntivo futuro fica restrito ao texto formal."
   ],
   [
    "Pase lo que pasará, cuenta conmigo.",
    "Pase lo que pase, cuenta conmigo.",
    "Na fórmula reduplicativa o segundo verbo também vai ao subjuntivo presente, não ao futuro."
   ],
   [
    "Sea cual es el resultado, lo informaremos.",
    "Sea cual sea el resultado, lo informaremos.",
    "A fórmula é sea cual sea (com nome no singular); com es a construção quebra."
   ]
  ],
  "resumo": [
   "Subjuntivo futuro (fuere, hablare): só reconhecer, em leis, contratos e provérbios.",
   "Na conversa, o equivalente é si + indicativo ou cuando/quien + subjuntivo presente.",
   "Fórmulas vivas: sea como sea, pase lo que pase, diga lo que diga, cueste lo que cueste.",
   "Sea cual sea + nome no singular = seja qual for... (no plural: sean cuales sean + nome no plural, como em sean cuales sean las causas); venga quien venga = venha quem vier (no plural: vengan quienes vengan)."
  ],
  "treino": [
   [
    "Complete a fórmula: «____ lo que ____, no arranques el decantador sin permiso» (pasar).",
    "«Pase lo que pase, no arranques el decantador sin permiso». Os dois verbos ficam no subjuntivo presente; é a fórmula de concessão total."
   ],
   [
    "Você lê numa norma: «Quien incumpliere el procedimiento será sancionado». Como diria isso na conversa? (há uma alternativa aceitável; justifique a sua) E «Quien hubiere incurrido en falta será sancionado»: o que é hubiere e como diria na conversa?",
    "«Quien incumpla el procedimiento será sancionado» (também vale o presente genérico: «Quien incumple el procedimiento será sancionado»). Incumpliere é subjuntivo futuro, só de texto legal; na fala usa-se o subjuntivo presente incumpla ou o presente genérico incumple. Hubiere + particípio é o subjuntivo futuro composto, só de texto legal; na conversa, «Quien haya incurrido en falta será sancionado»."
   ],
   [
    "Traduza: «Seja qual for a causa da vibração, registramos tudo». E traduza «Seja como for, registramos tudo».",
    "«Sea cual sea la causa de la vibración, lo registramos todo». A fórmula sea cual sea pede subjuntivo presente dos dois lados. «Sea como sea, lo registramos todo»."
   ]
  ]
 },
 {
  "id": "e57",
  "n": 61,
  "nivel": "C1",
  "titulo": "Ordem marcada e ênfase: lo que pasa es que, fue Juan quien...",
  "subtitulo": "Colocar na frente o que importa e destacar quem fez, quando ou onde",
  "objetivo": "Topicalizar um elemento com o pronome que o retoma e usar orações escindidas (lo que pasa es que, fue el técnico quien lo detectó) para destacar uma parte da frase.",
  "ideia": [
   "A ordem neutra do espanhol é parecida com a do português, mas ele move peças com muita liberdade para dar ênfase. A topicalização retoma a duplicação do objeto anteposto que você já viu nos valores de se: traz para a frente aquilo de que se fala e retoma esse elemento com um pronome átono (o pronome fraco lo/la/le) junto ao verbo: «El informe, ya lo entregué» (o relatório, já o entreguei). Na topicalização, sem o pronome de retomada a frase fica quebrada: «El informe, ya entregué» não fecha; o certo é «El informe, ya lo entregué». Isso não se confunde com o foco contrastivo sem vírgula de tema: El informe entregué yo ayer, no la factura. Com pessoa definida usa-se a + pronome: «A la supervisora la vi ayer».",
   "A outra ferramenta é a oração escindida: ser + elemento destacado + quien/que/cuando/donde. «Fue Juan quien lo hizo» destaca o autor; «Fue ayer cuando subió la vibración» destaca o momento. E a escindida com lo que serve para explicar e justificar: «Lo que pasa es que no hay repuesto» (o que acontece é que não há peça de reposição). É a frase perfeita para dar uma má notícia com calma."
  ],
  "quando": {
   "intro": "Use quando quiser destacar um elemento, corrigir uma suposição ou justificar um atraso sem soar brusco:",
   "sinais": [
    "El informe, ya lo entregué. = O relatório, já o entreguei.",
    "A Juan lo vi ayer. = O Juan, eu o vi ontem.",
    "Lo que pasa es que no hay repuesto. = O que acontece é que não há peça de reposição.",
    "Lo que necesito es tiempo. = O que eu preciso é de tempo.",
    "Fue el técnico quien lo detectó. = Foi o técnico quem detectou.",
    "Fue en la parada cuando apareció la fisura. = Foi durante a parada que apareceu a trinca. (fisura = trinca)",
    "Fue así como detectamos la fisura. = Foi assim que detectamos a trinca. (escindida de modo, com como)"
   ]
  },
  "como": {
   "formula": "TOPICALIZAÇÃO: elemento na frente + pronome átono (lo/la/le) + verbo · ESCINDIDA: ser + destaque + quien (pessoa) / cuando (tempo) / donde (lugar) / como (modo) · LO QUE + verbo + ES QUE / ES + nome/infinitivo",
   "linhas": [
    [
     "Topicalização de objeto",
     "objeto, + lo/la/los/las + verbo",
     "La muestra, ya la analicé.",
     "A amostra, já a analisei."
    ],
    [
     "Topicalização de pessoa",
     "a + pessoa + lo/la + verbo",
     "A la supervisora la vi en la planta.",
     "A supervisora, eu a vi na planta."
    ],
    [
     "Escindida de pessoa",
     "fue/es + pessoa + quien + verbo",
     "Fue María quien firmó el permiso.",
     "Foi a Maria quem assinou a permissão."
    ],
    [
     "Escindida de tempo/lugar",
     "fue + tempo/lugar + cuando/donde",
     "Fue el lunes cuando empezó el ruido.",
     "Foi na segunda que o ruído começou."
    ],
    [
     "Lo que pasa es que",
     "lo que pasa es que + explicação",
     "Lo que pasa es que el proveedor se atrasó.",
     "O que acontece é que o fornecedor atrasou."
    ],
    [
     "Lo que necesito es...",
     "lo que + verbo + es + nome/infinitivo/que + subjuntivo",
     "Lo que necesito es que revises el eje.",
     "O que eu preciso é que você revise o eixo."
    ]
   ],
   "notas": [
    "Na topicalização de objeto definido, o pronome que retoma é obrigatório: El informe, ya lo entregué.",
    "O verbo ser da escindida concorda em tempo com o fato: Fue Juan quien lo hizo (passado), Es Juan quien lo hace (presente).",
    "Depois de lo que necesito es pode vir nome, infinitivo (es dormir) ou que + subjuntivo quando o sujeito muda (es que duermas).",
    "«Es que...» sozinho também justifica: No puedo, es que estoy de turno (estou de turno)."
   ]
  },
  "exemplos": [
   [
    "El café, lo tomo sin azúcar.",
    "O café, eu o tomo sem açúcar."
   ],
   [
    "A mi hermano lo llamo los domingos.",
    "Meu irmão, ligo para ele aos domingos."
   ],
   [
    "Lo que pasa es que no tengo tiempo hoy.",
    "O que acontece é que hoje não tenho tempo."
   ],
   [
    "Fue Ana quien me avisó del cambio.",
    "Foi a Ana quem me avisou da mudança."
   ],
   [
    "Lo que más me preocupa es el examen de mañana.",
    "O que mais me preocupa é o exame de amanhã."
   ],
   [
    "Fue así como detectamos la fisura.",
    "Foi assim que detectamos a trinca."
   ],
   [
    "El espectro, ya lo guardé en la carpeta del equipo.",
    "O espectro, já o guardei na pasta do equipamento."
   ],
   [
    "Lo que pasa es que la holgura supera el límite.",
    "O que acontece é que a folga supera o limite."
   ],
   [
    "Fue el analista quien detectó el pico en el espectro.",
    "Foi o analista quem detectou o pico no espectro."
   ],
   [
    "Fue durante el arranque cuando la vibración se disparó.",
    "Foi durante a partida que a vibração disparou. (arranque = partida)"
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: destacar sem quebrar a frase",
   "texto": "Topicalizar pede pronome de retomada; escindir pede ser + quien/cuando/donde. As duas destacam, mas a escindida contrasta com uma suposição anterior («não foi o Pedro, foi o Juan»).",
   "pares": [
    [
     "Ya entregué el informe. (neutro)",
     "Já entreguei o relatório."
    ],
    [
     "El informe, ya lo entregué. (tema na frente)",
     "O relatório, já o entreguei."
    ],
    [
     "Juan lo hizo. (neutro)",
     "O Juan fez isso."
    ],
    [
     "Fue Juan quien lo hizo. (contraste: foi ele, não outro)",
     "Foi o Juan quem fez isso."
    ]
   ]
  },
  "erros": [
   [
    "El informe, ya entregué ayer.",
    "El informe, ya lo entregué ayer.",
    "Na topicalização, o objeto definido trazido para a frente precisa ser retomado pelo pronome lo junto ao verbo."
   ],
   [
    "A la supervisora le vi ayer en la planta.",
    "A la supervisora la vi ayer en la planta.",
    "Para objeto direto feminino usa-se la; le nesse lugar é erro (o leísmo aceito é só para pessoa masculina)."
   ],
   [
    "Lo que pasa es de que no hay repuesto.",
    "Lo que pasa es que no hay repuesto.",
    "Depois de es vem que direto; es de que é construção incorreta."
   ]
  ],
  "resumo": [
   "Topicalização: elemento na frente + pronome que o retoma (El informe, ya lo entregué).",
   "Escindida: ser + destaque + quien/cuando/donde/como (Fue ayer cuando... = foi ontem que...).",
   "Lo que pasa es que... justifica; lo que necesito es + nome, infinitivo ou que + subjuntivo.",
   "Es que... sozinho também serve de justificativa suave."
  ],
  "treino": [
   [
    "Reescreva destacando «la muestra»: «Ya analicé la muestra».",
    "«La muestra, ya la analicé». O objeto vem para a frente e o pronome la o retoma junto ao verbo."
   ],
   [
    "(a) Complete: «Fue el técnico ____ detectó la fisura» (quem; há uma alternativa aceitável; justifique a sua). (b) E destaque a pessoa: «Foi o Juan quem detectou». (c) E destaque o momento e o lugar: «Foi na segunda que o ruído começou» e «Foi na planta onde detectamos a trinca».",
    "(a) «Fue el técnico quien detectó la fisura» (também vale «el que»: Fue el técnico el que detectó la fisura). Destaque de pessoa usa quien depois de ser; el que também é escindida correta. (b) «Fue Juan quien lo detectó»: escindida de pessoa com quien. (c) «Fue el lunes cuando empezó el ruido» e «Fue en la planta donde detectamos la fisura»: escindida de tempo com cuando e de lugar com donde, depois de ser."
   ],
   [
    "Traduza justificando: «O que acontece é que o decanter está sem peça de reposição».",
    "«Lo que pasa es que el decantador está sin repuesto». Lo que pasa es que introduz a explicação com suavidade."
   ]
  ]
 },
 {
  "id": "e58",
  "n": 62,
  "nivel": "C1",
  "titulo": "Orações reduzidas: al llegar, terminada la inspección",
  "subtitulo": "Encurtar frases com gerúndio, particípio e infinitivo, como nos relatórios",
  "objetivo": "Reduzir orações com gerúndio, particípio e infinitivo (al llegar, una vez revisado el equipo, antes de salir), mantendo o sujeito sob controle.",
  "ideia": [
   "Relatório bom é relatório enxuto, e o espanhol encurta orações o tempo todo. Em vez de «Cuando llegué a la planta, revisé el tablero» (Quando cheguei à planta, revisei o painel — tablero = painel), diz-se «Al llegar a la planta, revisé el tablero» (ao chegar à planta, revisei o painel). Em vez de «Cuando la inspección terminó, arrancamos», diz-se «Terminada la inspección, arrancamos». Essas são as orações reduzidas: o verbo conjugado vira gerúndio, particípio ou infinitivo, e a relação (tempo, causa, condição) se entende pelo contexto.",
   "A regra de ouro é o sujeito: em geral, quem faz a ação reduzida é o sujeito da oração principal. «Revisando el motor, encontré una fuga» (revisando o motor, encontrei um vazamento) — quem revisa e quem encontra sou eu. Se o sujeito muda, a redução quebra ou fica ambígua, e é melhor manter a oração completa. A exceção elegante é a construção absoluta com particípio, que traz o próprio sujeito: «Terminada la inspección, el decantador volvió a operar» — aí quem «termina» é a inspeção, e está dito."
  ],
  "quando": {
   "intro": "Use para comprimir tempo, causa e condição em textos e falas formais, sobretudo quando o sujeito é o mesmo:",
   "sinais": [
    "Al llegar a casa, cenamos. = Ao chegar a casa, jantamos.",
    "Antes de salir, apaga la luz. = Antes de sair, apague a luz.",
    "Terminada la inspección, arrancamos. = Terminada a inspeção, damos a partida na máquina.",
    "Una vez revisado el equipo, se firmó el permiso. = Uma vez revisado o equipamento, assinou-se a permissão.",
    "De haberlo sabido, habría venido. = Se eu tivesse sabido, teria vindo.",
    "Sin decir nada, se fue. = Sem dizer nada, foi embora."
   ]
  },
  "como": {
   "formula": "AL + INFINITIVO (ao...) · ANTES/DESPUÉS DE + INFINITIVO · PARTICÍPIO + SUJEITO (absoluta) · GERÚNDIO (tempo/causa, mesmo sujeito) · DE + INFINITIVO (condição)",
   "linhas": [
    [
     "Ao + infinitivo",
     "al + infinitivo, oração principal",
     "Al abrir la carcasa, vimos el desgaste.",
     "Ao abrir a carcaça, vimos o desgaste."
    ],
    [
     "Antes/depois de",
     "antes de / después de + infinitivo",
     "Después de medir, registramos los valores.",
     "Depois de medir, registramos os valores."
    ],
    [
     "Absoluta com particípio",
     "particípio concordado + sujeito, principal",
     "Reparado el sello, cesó la fuga.",
     "Reparado o selo, cessou o vazamento."
    ],
    [
     "Gerúndio de causa/tempo",
     "gerúndio..., principal (mesmo sujeito)",
     "Trabajando de noche, duermo de día.",
     "Trabalhando à noite, durmo de dia."
    ],
    [
     "Condição reduzida",
     "de + infinitivo (composto para passado)",
     "De saberlo, te avisaría.",
     "Se eu soubesse, te avisaria."
    ]
   ],
   "notas": [
    "O particípio da construção absoluta concorda com o seu sujeito: terminada la inspección, reparados los rodamientos (rolamentos).",
    "Al + infinitivo equivale a cuando + verbo conjugado, com o mesmo sujeito nas duas partes (ou com o sujeito da reduzida incluído no da principal: Al llegar a casa, cenamos = Ao chegar a casa, jantamos).",
    "Antes de que pede subjuntivo com sujeito diferente: antes de que salga el sol; antes de salir, com sujeito igual.",
    "Evite gerúndio solto com sujeito trocado: ele cria frases em que parece que a máquina revisa o técnico."
   ]
  },
  "exemplos": [
   [
    "Al llegar a casa, preparo la cena.",
    "Ao chegar a casa, preparo o jantar."
   ],
   [
    "Antes de dormir, leo un poco.",
    "Antes de dormir, leio um pouco."
   ],
   [
    "Sin decir nada, mi hijo se fue a su cuarto.",
    "Sem dizer nada, meu filho foi para o quarto dele."
   ],
   [
    "Viendo la lluvia, decidimos quedarnos.",
    "Vendo a chuva, decidimos ficar."
   ],
   [
    "Una vez terminada la mudanza, descansamos.",
    "Uma vez terminada a mudança, descansamos."
   ],
   [
    "Al medir la vibración, detectamos un pico anormal.",
    "Ao medir a vibração, detectamos um pico anormal."
   ],
   [
    "Terminada la inspección, el decantador volvió a operar.",
    "Terminada a inspeção, o decanter voltou a operar."
   ],
   [
    "Una vez alineado el conjunto, la amplitud bajó.",
    "Uma vez alinhado o conjunto, a amplitude caiu."
   ],
   [
    "De haber revisado el sello, habríamos evitado la fuga.",
    "Se tivéssemos revisado o selo, teríamos evitado o vazamento."
   ],
   [
    "Después de balancear el rotor, repetimos la medición.",
    "Depois de balancear o rotor, repetimos a medição."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: reduzida × oração completa",
   "texto": "Reduza quando o sujeito é o mesmo ou quando a absoluta nomeia o sujeito dela. Se cada ação tem um dono diferente e isso importa, a oração completa é mais clara.",
   "pares": [
    [
     "Cuando llegué, cenamos. (sujeitos diferentes: eu / nós)",
     "Quando cheguei, jantamos."
    ],
    [
     "Al llegar a casa, cenamos. (aqui o sujeito da reduzida está incluído no nós da principal; é a exceção tolerada)",
     "Ao chegar a casa, jantamos."
    ],
    [
     "Antes de que salga el técnico, firma el permiso. (sujeito muda: subjuntivo)",
     "Antes que o técnico saia, assine a permissão."
    ],
    [
     "Antes de salir, firma el permiso. (mesmo sujeito: infinitivo)",
     "Antes de sair, assine a permissão."
    ]
   ]
  },
  "erros": [
   [
    "Al llegué a la planta, revisé el tablero.",
    "Al llegar a la planta, revisé el tablero.",
    "Depois de al vem infinitivo, não verbo conjugado."
   ],
   [
    "Revisando el motor, la vibración bajó de golpe.",
    "Al revisar el motor, noté que la vibración bajó de golpe.",
    "No gerúndio solto, quem revisa seria «a vibração»; o sujeito da reduzida precisa ser o da principal."
   ],
   [
    "Antes de que salir, apaga las luces.",
    "Antes de salir, apaga las luces. / Antes de que salgas, apaga las luces.",
    "Antes de que pede subjuntivo; com o mesmo sujeito, usa-se antes de + infinitivo."
   ]
  ],
  "resumo": [
   "Al + infinitivo = ao fazer; antes/después de + infinitivo com o mesmo sujeito.",
   "Absoluta: particípio concordado + sujeito próprio (terminada la inspección...).",
   "Gerúndio reduz tempo/causa e pede o mesmo sujeito da oração principal.",
   "De + infinitivo expressa condição; de haber + particípio, condição passada não realizada."
  ],
  "treino": [
   [
    "Reduza: «Cuando abrimos la carcasa, vimos el desgaste». E reduza com gerúndio: «Como no tenía tiempo, salí temprano». E reduza: «Cuando llego a casa, ceno» (ao chegar). E reduza (tú): «Antes de dar a partida, revise o nível» (antes de + infinitivo).",
    "«Al abrir la carcasa, vimos el desgaste». Al + infinitivo substitui cuando + verbo conjugado com o mesmo sujeito. «No teniendo tiempo, salí temprano»: o gerúndio reduz a causa com o mesmo sujeito. «Al llegar a casa, ceno»: al + infinitivo, mesmo sujeito. «Antes de arrancar, revisa el nivel»: antes de + infinitivo com o mesmo sujeito nas duas partes; com sujeito diferente seria antes de que + subjuntivo."
   ],
   [
    "Complete concordando: «____ la alineación, medimos de nuevo» (terminar).",
    "«Terminada la alineación, medimos de nuevo». O particípio da absoluta concorda com la alineación, feminino singular."
   ],
   [
    "Traduza: «Uma vez revisado o selo, damos a partida no decanter».",
    "«Una vez revisado el sello, arrancamos el decantador». Una vez + particípio concordado resume «depois que foi revisado»."
   ]
  ]
 },
 {
  "id": "e59",
  "n": 63,
  "nivel": "C1",
  "titulo": "Modalidade e atenuação: puede que, parece que, ¿podría...?",
  "subtitulo": "Suavizar pedidos e afirmações sem perder precisão",
  "objetivo": "Graduar certeza e cortesia com puede que, es probable que, parece que, se ve que, resulta que, todo apunta a que e pedidos suaves com ¿podría...? e quisiera.",
  "ideia": [
   "Nem tudo é certeza, e o espanhol tem uma escala fina para dizer o quanto você afirma. Modalidade é essa graduação do quanto você afirma: fato, probabilidade, dúvida. Você já viu puede que e es probable que ao graduar a dúvida; aqui eles entram na escala completa de certeza e cortesia, junto com quisiera e deber de, que você também já conhece. No topo, o fato: «La vibración subió». Um degrau abaixo, a probabilidade forte: «Todo apunta a que el rodamiento está dañado» (tudo indica que o rolamento está danificado). Depois, «es probable que esté dañado» e «puede que esté dañado», já com subjuntivo porque há dúvida. E «parece que» apresenta impressão: «Parece que va a llover». Escolher o degrau certo é o que separa um relatório confiável de um chute.",
   "A mesma escala serve para a cortesia, a atenuação: em vez de ordenar, pergunta-se pela possibilidade. «¿Podría revisar el informe?» soa muito melhor que o imperativo seco; «Quisiera pedir un favor» e «¿Le importaría esperar un momento?» (o senhor/a senhora se importaria de esperar...?) abrem portas. No trabalho, atenuar não é fraqueza: é como se pede sem criar atrito — e como se registra uma hipótese sem vendê-la como fato."
  ],
  "quando": {
   "intro": "Use para hipóteses em relatório, diagnósticos em aberto e pedidos a superiores, clientes e colegas:",
   "sinais": [
    "Puede que llueva. = Pode ser que chova.",
    "Es probable que venga mañana. = É provável que venha amanhã.",
    "Parece que va a llover. = Parece que vai chover.",
    "Todo apunta a que el sello falló. = Tudo indica que o selo falhou.",
    "¿Podría ayudarme un momento? = O senhor poderia me ajudar um momento?",
    "Quisiera hablar con el supervisor. = Eu gostaria de falar com o supervisor.",
    "Indício que se impõe: resulta que / se ve que + indicativo = acontece que / vê-se que — «Resulta que la causa era la holgura»."
   ]
  },
  "como": {
   "formula": "DUVIDA: puede que / es probable que / es posible que + SUBJUNTIVO · IMPRESSÃO: parece que / se ve que / resulta que + INDICATIVO · no parece que + SUBJUNTIVO · PEDIDO SUAVE: ¿podría + infinitivo? / quisiera + infinitivo / ¿le importaría + infinitivo?",
   "linhas": [
    [
     "Possibilidade",
     "puede que / puede ser que + subjuntivo",
     "Puede que el repuesto llegue el viernes.",
     "Pode ser que a peça chegue na sexta."
    ],
    [
     "Probabilidade",
     "es probable/posible que + subjuntivo",
     "Es probable que la causa sea la holgura.",
     "É provável que a causa seja a folga."
    ],
    [
     "Impressão",
     "parece que / se ve que / resulta que + indicativo",
     "Se ve que el equipo trabajó sobrecargado.",
     "Vê-se que o equipamento trabalhou sobrecarregado."
    ],
    [
     "Indício forte",
     "todo apunta a que + indicativo",
     "Todo apunta a que hubo desalineación.",
     "Tudo indica que houve desalinhamento."
    ],
    [
     "Pedido atenuado",
     "¿podría...? / ¿le importaría...? / quisiera...",
     "¿Le importaría firmar el permiso?",
     "O senhor se importaria de assinar a permissão?"
    ],
    [
     "Probabilidade com deber de",
     "deber de + infinitivo (suposição)",
     "Deben de ser las tres.",
     "Devem ser três horas."
    ]
   ],
   "notas": [
    "Depois de puede que, es probable que e es posible que, o verbo vai ao subjuntivo: puede que venga.",
    "Parece que, se ve que e resulta que levam indicativo, porque apresentam o que se percebe ou o que se impõe como conclusão, mesmo se a impressão for falsa: parece que es de día, pero no lo es. Já parece como si pede subjuntivo imperfecto: parece como si estuviera cansado / como si fuera de día. Na negação, o modo muda: no parece que sea grave, no me parece que haya repuesto (subjuntivo).",
    "Deber + infinitivo é obrigação (debes parar); deber de + infinitivo é suposição (debe de estar en casa). Na fala real os dois se misturam, mas no relatório vale manter a distinção.",
    "Quería preguntarle... (imperfecto de cortesia) também suaviza: soa menos direto que quiero preguntarle."
   ]
  },
  "exemplos": [
   [
    "Puede que mañana llueva.",
    "Pode ser que amanhã chova."
   ],
   [
    "No parece que sea grave, pero parece que va a llover.",
    "Não parece que seja grave, mas parece que vai chover."
   ],
   [
    "¿Podrías cerrar la ventana, por favor?",
    "Você poderia fechar a janela, por favor?"
   ],
   [
    "Quisiera reservar una mesa para dos.",
    "Eu gostaria de reservar uma mesa para dois."
   ],
   [
    "Resulta que la causa era la holgura.",
    "Acontece que a causa era a folga. (resulta que = acontece que / o fato é que)"
   ],
   [
    "Puede que el pico venga del desbalanceo.",
    "Pode ser que o pico venha do desbalanceamento."
   ],
   [
    "Todo apunta a que el rodamiento está dañado.",
    "Tudo indica que o rolamento está danificado."
   ],
   [
    "¿Podría revisar el espectro cuando tenga un momento?",
    "O senhor poderia revisar o espectro quando tiver um momento?"
   ],
   [
    "Se ve que la base estuvo floja durante semanas.",
    "Vê-se que a base esteve solta durante semanas. (floja = solta)"
   ],
   [
    "Es posible que el tren llegue tarde.",
    "É possível que o trem chegue atrasado."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: deber × deber de; parece que × parece como si",
   "texto": "Um par é obrigação contra suposição; o outro é impressão percebida contra comparação irreal. O modo do verbo seguinte entrega a diferença.",
   "pares": [
    [
     "Debes detener el equipo ahora. (obrigação)",
     "Você deve parar o equipamento agora."
    ],
    [
     "El equipo debe de estar detenido. (suposição)",
     "O equipamento deve estar parado."
    ],
    [
     "Parece que está cansado. (impressão)",
     "Parece que está cansado."
    ],
    [
     "Parece como si estuviera enfermo. (comparação irreal)",
     "Parece como se estivesse doente."
    ]
   ]
  },
  "erros": [
   [
    "Es probable que viene mañana el repuesto.",
    "Es probable que venga mañana el repuesto.",
    "Es probable que expressa dúvida, e o verbo seguinte vai ao subjuntivo."
   ],
   [
    "¿Podrías de ayudarme con el informe?",
    "¿Podrías ayudarme con el informe?",
    "Poder não leva de antes do infinitivo."
   ],
   [
    "Parece como si está cansado.",
    "Parece como si estuviera cansado.",
    "Como si pede subjuntivo imperfecto, porque a comparação é irreal."
   ]
  ],
  "resumo": [
   "Dúvida (puede que, es probable que) + subjuntivo; impressão e indício (parece que, se ve que, resulta que) + indicativo, mas no parece que + subjuntivo.",
   "Todo apunta a que... registra indício forte sem afirmar certeza absoluta.",
   "Pedidos suaves: ¿podría...?, quisiera..., ¿le importaría...?, quería preguntarle...",
   "Deber = obrigação; deber de = suposição, distinção útil no relatório."
  ],
  "treino": [
   [
    "Complete: «Puede que el repuesto ____ el viernes» (llegar).",
    "«Puede que el repuesto llegue el viernes». Depois de puede que, subjuntivo presente: llegue."
   ],
   [
    "Transforme em pedido suave para o supervisor: «Revise el espectro» (há uma alternativa aceitável; justifique a sua).",
    "«¿Podría revisar el espectro, por favor?» O condicional de poder atenua a ordem sem mudar o conteúdo. (Também vale: ¿Le importaría revisar el espectro?)"
   ],
   [
    "(a) Traduza graduando a certeza: «Tudo indica que a causa é a folga» e «Não parece que seja grave». E «É provável que chova» e o pedido suave «Eu gostaria de revisar o espectro». (b) E «Vê-se que a base esteve solta; acontece que a causa era a folga»? (c) Traduza afirmando: «Parece que vai chover».",
    "(a) «Todo apunta a que la causa es la holgura». Todo apunta a que apresenta indício forte, sem vender a hipótese como fato fechado. E na negação o modo muda: No parece que sea grave. «Es probable que llueva»: es probable que + subjuntivo. Pedido suave: «Quisiera revisar el espectro». (b) «Se ve que la base estuvo floja; resulta que la causa era la holgura»: impressão e indício com indicativo. (c) «Parece que va a llover»: parece que afirmativo leva indicativo (va); é na negação que o modo muda (no parece que sea grave)."
   ]
  ]
 },
 {
  "id": "e60",
  "n": 64,
  "nivel": "C1",
  "titulo": "Condicionais e concessivas retóricas: por más que, ni que, así + subjuntivo",
  "subtitulo": "Argumentar: mesmo assim, nem que, se eu soubesse...",
  "objetivo": "Usar por más que, así + subjuntivo, ni que e de haberlo sabido para argumentar com força em conversa e relatório.",
  "ideia": [
   "Conceder para argumentar é movimento de quem domina a língua: você reconhece o obstáculo e mantém a posição. «Por más que lo intento, no baja la vibración» (por mais que eu tente — fato repetido, indicativo intento em espanhol —, a vibração não cai). Com indicativo, por más que fala de fato repetido; com subjuntivo, de esforço hipotético ou futuro: «Por más que lo intentes, no lo convencerás». A escolha do modo muda o ângulo, não a ideia central.",
   "Outras peças do mesmo jogo: así + subjuntivo concede em tom decidido («Así llueva, saldremos» = mesmo que chova, sairemos); ni que + subjuntivo rejeita uma suposição absurda («¡Ni que fueras el jefe!» = nem que você fosse o chefe!; com subjuntivo presente, hipótese futura: «Ni que me lo pidan de rodillas, no lo haré» = nem que me peçam de joelhos, não farei); e de haber + particípio, a forma curta que você já viu nas condicionais irreais no passado e nas orações reduzidas, resume a condição passada não realizada («De haberlo sabido, habría parado el equipo»). São formas curtas, expressivas e muito frequentes na fala real."
  ],
  "quando": {
   "intro": "Use ao defender uma decisão, relatar esforço sem resultado ou lamentar uma informação que faltou:",
   "sinais": [
    "Por más que lo intento, no sale. = Por mais que eu tente, não sai. (fato repetido: em espanhol, indicativo intento)",
    "Así llueva, saldremos. = Mesmo que chova, sairemos.",
    "¡Ni que fueras el jefe! = Nem que você fosse o chefe!",
    "De haberlo sabido, habría venido. = Se eu tivesse sabido, teria vindo.",
    "Aun sabiéndolo, siguió. = Mesmo sabendo, continuou.",
    "Y eso que te avisé. = E olha que eu te avisei."
   ]
  },
  "como": {
   "formula": "POR MÁS QUE + indicativo (fato) / subjuntivo (hipótese) · ASÍ + SUBJUNTIVO (mesmo que) · NI QUE + SUBJUNTIVO (imperfecto: rejeição irônica; presente: hipótese futura) · DE HABER + PARTICÍPIO, condicional perfecto",
   "linhas": [
    [
     "Esforço sem resultado",
     "por más/mucho que + indicativo ou subjuntivo",
     "Por más que ajustamos, el pico persiste.",
     "Por mais que ajustemos, o pico persiste. (fato repetido: em espanhol, indicativo ajustamos)"
    ],
    [
     "Concessão decidida",
     "así + subjuntivo presente, principal",
     "Así cueste el doble, lo haremos bien.",
     "Mesmo que custe o dobro, faremos bem feito."
    ],
    [
     "Rejeição irônica",
     "ni que + subjuntivo (imperfecto: rejeição irônica; presente: hipótese futura)",
     "¡Ni que tuviéramos todo el día!",
     "Nem que tivéssemos o dia todo!"
    ],
    [
     "Condição passada resumida",
     "de haber + particípio, habría + particípio",
     "De haber medido antes, lo habríamos visto.",
     "Se tivéssemos medido antes, teríamos visto."
    ],
    [
     "Mesmo + gerúndio",
     "aun + gerúndio",
     "Aun conociendo el riesgo, arrancó el equipo.",
     "Mesmo conhecendo o risco, deu a partida no equipamento."
    ]
   ],
   "notas": [
    "Así + subjuntivo é concessão (mesmo que); así que é consequência (portanto). Não troque os dois.",
    "Ni que pede subjuntivo: imperfecto para a suposição irreal presente, em tom irônico (ni que fueras, ni que tuviéramos), e presente para hipótese futura (ni que me lo pidan de rodillas = nem que me peçam de joelhos).",
    "De haberlo sabido equivale a si lo hubiera sabido; a forma reduzida soa mais formal e enxuta.",
    "Aun sem tilde é «mesmo/inclusive» (aun sabiéndolo); aún com tilde é «ainda» (aún no llegó)."
   ]
  },
  "exemplos": [
   [
    "Por más que estudio, no memorizo los verbos.",
    "Por mais que eu estude, não memorizo os verbos. (fato repetido: em espanhol, indicativo estudio; o português «por mais que» usa subjuntivo, estude)"
   ],
   [
    "Así haga frío, salgo a caminar.",
    "Mesmo que faça frio, saio para caminhar."
   ],
   [
    "¡Ni que fueras millonario!",
    "Nem que você fosse milionário!"
   ],
   [
    "De haberlo sabido, no habría salido tan tarde.",
    "Se eu tivesse sabido, não teria saído tão tarde."
   ],
   [
    "Aun estando cansado, terminó la tarea.",
    "Mesmo estando cansado, terminou a tarefa."
   ],
   [
    "Por más que balanceamos el rotor, el pico sigue ahí.",
    "Por mais que balanceemos o rotor, o pico continua lá. (fato repetido: em espanhol, indicativo balanceamos)"
   ],
   [
    "Así suba la vibración, no paramos sin autorización.",
    "Mesmo que a vibração suba, não paramos sem autorização."
   ],
   [
    "De haber revisado la base, habríamos encontrado los pernos flojos.",
    "Se tivéssemos revisado a base, teríamos encontrado os parafusos soltos. (pernos = parafusos prisioneiros; flojos = soltos)"
   ],
   [
    "¡Ni que el decantador se reparara solo!",
    "Nem que o decanter se consertasse sozinho!"
   ],
   [
    "Por mucho que aprietes, esa holgura no desaparece.",
    "Por mais que você aperte, essa folga não desaparece."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: así (mesmo que) × así que (portanto)",
   "texto": "Uma palavrinha muda a lógica inteira: concessão contra consequência. O subjuntivo depois de así é o sinal da concessão.",
   "pares": [
    [
     "Así llueva, iremos. (mesmo que chova)",
     "Mesmo que chova, iremos."
    ],
    [
     "Está lloviendo, así que no iremos. (portanto)",
     "Está chovendo, portanto não iremos."
    ],
    [
     "Si lo hubiera sabido, habría parado.",
     "Se eu tivesse sabido, teria parado."
    ],
    [
     "De haberlo sabido, habría parado. (forma reduzida)",
     "Se eu tivesse sabido, teria parado."
    ]
   ]
  },
  "erros": [
   [
    "Ni que eres el jefe para dar órdenes.",
    "¡Ni que fueras el jefe para dar órdenes!",
    "Ni que rejeita uma suposição irreal e pede subjuntivo imperfecto: fueras."
   ],
   [
    "Así que llueva, saldremos igual. (querendo dizer «mesmo que chova»)",
    "Así llueva, saldremos igual.",
    "Concessão é así + subjuntivo; así que significa «portanto» e inverte a lógica."
   ],
   [
    "De habría sabido, no habría venido.",
    "De haberlo sabido, no habría venido.",
    "A condição reduzida é de haber + particípio; o condicional fica na oração principal."
   ]
  ],
  "resumo": [
   "Por más/mucho que: indicativo para fato, subjuntivo para hipótese ou futuro.",
   "Así + subjuntivo = mesmo que; así que = portanto.",
   "Ni que + subjuntivo rejeita suposição absurda: imperfecto em tom irônico (ni que fueras), presente para hipótese futura.",
   "De haber + particípio resume si hubiera + particípio; aun + gerúndio = mesmo fazendo."
  ],
  "treino": [
   [
    "Complete: «Por más que lo ____, la vibración no baja» (intentar, fato repetido de quem fala). E complete: «Así ___ (subir) la vibración, no paramos sin autorización» (mesmo que). E traduza «Se eu tivesse sabido, teria avisado».",
    "«Por más que lo intento, la vibración no baja». Como é fato real e repetido, indicativo; com subjuntivo (intente) soaria hipótese. «suba»: así + subjuntivo presente concede uma hipótese futura, «mesmo que suba». «De haberlo sabido, habría avisado»: de haber + particípio."
   ],
   [
    "Complete a rejeição: «¡Ni que ____ todo el día!» (tener, nós). E complete a hipótese futura: «Ni que me lo ___ de rodillas, no lo haré» (pedir, eles).",
    "«¡Ni que tuviéramos todo el día!» Ni que pede subjuntivo imperfecto: tuviéramos. «pidan»: ni que + subjuntivo presente para hipótese futura (nem que me peçam de joelhos); com imperfecto, a rejeição é de fato irreal presente."
   ],
   [
    "Reescreva reduzindo: «Si hubiéramos medido antes, lo habríamos visto».",
    "«De haber medido antes, lo habríamos visto». De haber + particípio substitui a condição passada completa."
   ]
  ]
 },
 {
  "id": "e61",
  "n": 65,
  "nivel": "C1",
  "titulo": "Correlação de tempos avançada: a sequência dos modos",
  "subtitulo": "Combinar o tempo da oração principal com o do subjuntivo subordinado",
  "objetivo": "Escolher entre subjuntivo presente, perfecto, imperfecto e pluscuamperfecto a partir do tempo da oração principal, inclusive na atração modal.",
  "ideia": [
   "Você já conhece cada tempo do subjuntivo; agora é a engrenagem que os liga: a correlação de tempos. A lógica é de distância. Se a oração principal está no presente, no futuro ou no imperativo, o subjuntivo subordinado fica «perto»: presente para fato simultâneo ou futuro (quiero que vengas), perfecto para fato já concluído (me alegra que hayas venido). Se a principal está no passado ou no condicional, o subjuntivo recua um passo: imperfecto (quería que vinieras) e pluscuamperfecto para o que já tinha acontecido (me alegró que hubieras venido).",
   "Há ajustes finos. O pretérito perfecto como principal costuma pedir subjuntivo presente, porque o fato ainda ecoa no agora: «Me ha pedido que lo revise hoy». E existe a atração modal: um subjuntivo «contagia» a oração seguinte, que também vai ao subjuntivo mesmo descrevendo fato: «Busco a alguien que sepa y que pueda empezar mañana»; «Quería que viniera quien pudiera». Entender a engrenagem evita o erro clássico de misturar presente com passado na mesma frase."
  ],
  "quando": {
   "intro": "Consulte esta lógica sempre que montar frase com que, cuando, aunque ou relativo e travar na escolha do tempo:",
   "sinais": [
    "Quiero que vengas mañana. = Quero que você venha amanhã.",
    "Quería que vinieras ayer. = Eu queria que você viesse ontem.",
    "Me alegra que hayas venido. = Fico feliz por você ter vindo.",
    "Me alegró que hubieras venido. = Fiquei feliz por você ter vindo.",
    "Me ha pedido que lo revise hoy. = Me pediu que eu revise hoje. (perfecto como principal: o fato ainda ecoa no agora)",
    "Busco a alguien que sepa y que pueda empezar ya. = Procuro alguém que saiba e que possa começar já."
   ]
  },
  "como": {
   "formula": "PRINCIPAL presente/futuro/imperativo → subjuntivo PRESENTE (simultâneo/futuro) ou PERFECTO (concluído) · PRINCIPAL passado/condicional → subjuntivo IMPERFECTO ou PLUSCUAMPERFECTO (concluído antes; pedido ainda válido pode manter o PRESENTE: me pidió que lo revise hoy)",
   "linhas": [
    [
     "Principal no presente",
     "quiero que + subjuntivo presente",
     "Quiero que revises el espectro hoy.",
     "Quero que você revise o espectro hoje."
    ],
    [
     "Fato concluído, principal presente",
     "me alegra que + subjuntivo perfecto",
     "Me alegra que hayas terminado la inspección.",
     "Fico feliz por você ter terminado a inspeção."
    ],
    [
     "Principal no passado",
     "quería/pidió que + subjuntivo imperfecto",
     "El supervisor pidió que paráramos el equipo.",
     "O supervisor pediu que parássemos o equipamento."
    ],
    [
     "Concluído antes, principal passado",
     "me alegró que + subjuntivo pluscuamperfecto",
     "Me alegró que hubieras detectado la fuga.",
     "Fiquei feliz por você ter detectado o vazamento."
    ],
    [
     "Principal no condicional",
     "me gustaría que + subjuntivo imperfecto",
     "Me gustaría que vinieras a la parada.",
     "Eu gostaria que você viesse à parada."
    ],
    [
     "Perfecto como principal",
     "me ha pedido que + subjuntivo presente",
     "Me ha pedido que mida de nuevo.",
     "Me pediu que eu meça de novo."
    ]
   ],
   "notas": [
    "A pergunta-chave é dupla: a principal está perto (presente) ou longe (passado/condicional)? E o fato subordinado já concluiu ou não?",
    "Com cuando falando de futuro, subjuntivo presente: cuando llegue el repuesto; narrando passado, indicativo: cuando llegó el repuesto.",
    "No estilo indireto, se o fato continua verdade, o presente pode se manter: Dijo que el equipo está parado (ainda está).",
    "Atração modal: depois de um subjuntivo, a oração encaixada tende a ir também ao subjuntivo: quería que viniera quien pudiera.",
    "Exceção do pedido ainda válido: com principal no passado, se a ação subordinada ainda está por cumprir, o subjuntivo presente pode se manter — me pidió que lo ayude mañana (ainda vou ajudar), me pidió que lo revise hoy. Com subjuntivo imperfecto (ayudara, revisara), o relato soa fechado e distante."
   ]
  },
  "exemplos": [
   [
    "Quiero que me llames cuando llegues.",
    "Quero que você me ligue quando chegar."
   ],
   [
    "Me alegra que hayas aprobado el examen.",
    "Fico feliz por você ter passado no exame."
   ],
   [
    "Mi madre quería que estudiara medicina.",
    "Minha mãe queria que eu estudasse medicina."
   ],
   [
    "Me gustaría que vinieras el domingo.",
    "Eu gostaria que você viesse no domingo."
   ],
   [
    "Te llamaré en cuanto sepa algo.",
    "Te ligo assim que eu souber de algo."
   ],
   [
    "Quiero que midas la vibración antes del arranque.",
    "Quero que você meça a vibração antes da partida."
   ],
   [
    "El supervisor pidió que paráramos el decantador.",
    "O supervisor pediu que parássemos o decanter."
   ],
   [
    "Me ha pedido que repita la medición esta tarde.",
    "Me pediu que eu repita a medição esta tarde."
   ],
   [
    "Era importante que el sello hubiera quedado bien asentado.",
    "Era importante que o selo tivesse ficado bem assentado."
   ],
   [
    "Buscamos un técnico que conozca decantadores y que pueda viajar.",
    "Procuramos um técnico que conheça decanters e que possa viajar."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: perto × longe: o mesmo pedido em dois tempos",
   "texto": "Compare o par: só o tempo da principal muda, e o subjuntivo recua junto. É a correlação em ação.",
   "pares": [
    [
     "Quiero que lo revises hoy.",
     "Quero que você revise isso hoje."
    ],
    [
     "Quería que lo revisaras ayer.",
     "Eu queria que você revisasse isso ontem."
    ],
    [
     "Me alegra que hayas venido.",
     "Fico feliz por você ter vindo."
    ],
    [
     "Me alegró que hubieras venido.",
     "Fiquei feliz por você ter vindo."
    ]
   ]
  },
  "erros": [
   [
    "Ayer el supervisor me pidió que lo reviso hoy.",
    "Ayer el supervisor me pidió que lo revisara hoy (relato fechado) ou que lo revise hoy (o pedido continua válido para hoje).",
    "Principal no passado pede em geral subjuntivo imperfecto: revisara. Se a ação ainda está por cumprir, o subjuntivo presente se mantém: me pidió que lo revise hoy. O que não cabe é o indicativo reviso."
   ],
   [
    "Quiero que vinieras mañana a la planta.",
    "Quiero que vengas mañana a la planta.",
    "Principal no presente com fato futuro pede subjuntivo presente: vengas."
   ],
   [
    "Me gustaría que vienes conmigo el domingo.",
    "Me gustaría que vinieras conmigo el domingo.",
    "Depois de condicional de desejo (me gustaría que), o subjuntivo é o imperfecto: vinieras."
   ]
  ],
  "resumo": [
   "Principal perto (presente/futuro/imperativo) → subjuntivo presente ou perfecto.",
   "Principal longe (passado/condicional) → subjuntivo imperfecto ou pluscuamperfecto; pedido ainda válido pode manter o subjuntivo presente (me pidió que lo revise hoy).",
   "Pretérito perfecto como principal costuma pedir subjuntivo presente (me ha pedido que lo revise).",
   "Atração modal: um subjuntivo puxa o seguinte (que sepa y que pueda)."
  ],
  "treino": [
   [
    "Complete: «Ayer me pidió que ____ la medición» (repetir, eu) (há uma alternativa aceitável; justifique a sua). E complete: «Me gustaría que ___ a la parada» (venir, tú).",
    "«Ayer me pidió que repitiera la medición». Principal no passado pede em geral subjuntivo imperfecto: repitiera; se o pedido continua válido, repita também é possível. «vinieras»: principal no condicional (me gustaría) pede subjuntivo imperfecto, como o principal no passado."
   ],
   [
    "Complete: «Me alegra que ya ____ el informe» (entregar, tú). E complete: «Me alegró que ya ___ (entregar, tú) el informe».",
    "«Me alegra que ya hayas entregado el informe». Principal no presente e fato concluído: subjuntivo perfecto hayas entregado. «hubieras entregado»: principal no passado e fato já concluído pede subjuntivo pluscuamperfecto."
   ],
   [
    "Complete com atração modal: «Quería que viniera quien ___ (poder)».",
    "«pudiera». O segundo subjuntivo acompanha o primeiro: depois de quería que viniera, a oração encaixada também vai ao subjuntivo imperfecto."
   ]
  ]
 },
 {
  "id": "e62",
  "n": 66,
  "nivel": "C1",
  "titulo": "Espanhol técnico e relatório de manutenção",
  "subtitulo": "Nominalização, impessoalidade, precisão e falsos amigos da área",
  "objetivo": "Escrever achado, causa provável e recomendação em espanhol técnico, com nominalização e impessoalidade, evitando os falsos amigos da planta.",
  "ideia": [
   "O relatório técnico em espanhol tem um estilo próprio: frases enxutas, verbos virando nomes (nominalização) e pouca primeira pessoa. Em vez de «Inspeccionamos el decantador y vimos que vibraba mucho», escreve-se «Se realizó la inspección del decantador y se detectó un aumento de la vibración». A passiva reflexa com se e o se impessoal tiram o foco de quem fez e colocam no fato — exatamente o que um relatório pede. A estrutura clássica é: hallazgo (achado), causa probable, recomendación e plazo (prazo).",
   "A precisão mora nos detalhes: unidade com símbolo (7,1 mm/s RMS), valor com vírgula decimal em muitos países, e o vocabulário certo da área — rodamiento (rolamento), sello mecánico, eje (eixo), carcasa (carcaça), holgura (folga), pernos (parafusos prisioneiros), puesta en marcha (colocação em operação), parada programada. E atenção aos falsos amigos técnicos: actual é «atual», eventualmente é «possivelmente» (não «no fim»), taller é a oficina mecânica e oficina é o escritório; carpeta é «pasta», não carpete."
  ],
  "quando": {
   "intro": "Use em relatório de inspeção, ordem de serviço, e-mail para fornecedor e registro de parada:",
   "sinais": [
    "Se realizó la inspección del equipo. = Realizou-se a inspeção do equipamento.",
    "Se detectó un aumento de la vibración. = Detectou-se um aumento da vibração.",
    "Hallazgo: holgura excesiva en el rodamiento. = Achado: folga excessiva no rolamento.",
    "Se recomienda reemplazar el sello. = Recomenda-se substituir o selo.",
    "El equipo quedó fuera de servicio. = O equipamento ficou fora de serviço.",
    "La vibración actual es de 7,1 mm/s. = A vibração atual é de 7,1 mm/s."
   ]
  },
  "como": {
   "formula": "PASSIVA REFLEXA / SE IMPESSOAL + NOMINALIZAÇÃO (inspección, medición, reemplazo) · HALLAZGO → CAUSA PROBABLE → RECOMENDACIÓN → PLAZO · VALOR + UNIDADE (mm/s, °C, bar)",
   "linhas": [
    [
     "Impessoalidade",
     "se + verbo na 3ª pessoa",
     "Se midió la vibración en tres puntos.",
     "Mediu-se a vibração em três pontos."
    ],
    [
     "Nominalização",
     "verbo → nome: inspeccionar → inspección",
     "La medición se repitió tras la alineación.",
     "A medição foi repetida após o alinhamento."
    ],
    [
     "Achado",
     "hallazgo: + descrição precisa",
     "Hallazgo: desgaste en la pista del rodamiento.",
     "Achado: desgaste na pista do rolamento."
    ],
    [
     "Recomendação",
     "se recomienda + infinitivo",
     "Se recomienda balancear el rotor en la próxima parada.",
     "Recomenda-se balancear o rotor na próxima parada."
    ],
    [
     "Precisão",
     "valor + unidade + condição",
     "Amplitud de 7,1 mm/s RMS a plena carga.",
     "Amplitude de 7,1 mm/s RMS em plena carga."
    ],
    [
     "Prazo",
     "plazo / antes de / en la próxima parada",
     "Reemplazo del sello en un plazo de 15 días.",
     "Substituição do selo em um prazo de 15 dias."
    ]
   ],
   "notas": [
    "Actual = atual; actualmente = atualmente. Para «real, de fato», use real ou efectivo.",
    "Eventualmente = possivelmente, por acaso; não significa «no fim das contas» (eso é al final / finalmente).",
    "Taller é onde se conserta (oficina mecânica); oficina é o escritório. Carpeta é a pasta dos documentos.",
    "No relatório, prefira se realizó, se detectó, se recomienda a «hicimos, vimos, recomendamos» quando o foco é o fato, não a equipe. E tras, nos exemplos, é a preposição formal «após/depois de»: tras la puesta en marcha."
   ]
  },
  "exemplos": [
   [
    "Se realizó la limpieza de la casa el sábado.",
    "Realizou-se a limpeza da casa no sábado."
   ],
   [
    "La carpeta con los documentos está en la oficina.",
    "A pasta com os documentos está no escritório."
   ],
   [
    "Actualmente vivo cerca de la playa.",
    "Atualmente moro perto da praia."
   ],
   [
    "Eventualmente, si llueve, cancelamos el paseo.",
    "Possivelmente, se chover, cancelamos o passeio."
   ],
   [
    "Se recomienda reservar con anticipación.",
    "Recomenda-se reservar com antecedência."
   ],
   [
    "Se realizó la inspección del decantador y se detectó holgura en el rodamiento.",
    "Realizou-se a inspeção do decanter e detectou-se folga no rolamento."
   ],
   [
    "Hallazgo: la vibración actual supera el límite de alarma.",
    "Achado: a vibração atual supera o limite de alarme."
   ],
   [
    "Causa probable: desalineación entre motor y reductor.",
    "Causa provável: desalinhamento entre motor e redutor."
   ],
   [
    "Se recomienda reemplazar el sello mecánico en la próxima parada programada.",
    "Recomenda-se substituir o selo mecânico na próxima parada programada."
   ],
   [
    "Tras la puesta en marcha, la amplitud bajó a 2,3 mm/s RMS.",
    "Após a colocação em operação, a amplitude caiu para 2,3 mm/s RMS."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: falsos amigos que custam caro na planta",
   "texto": "Quatro trocas clássicas do brasileiro. Decore pelo contexto da frase, não pela semelhança com o português.",
   "pares": [
    [
     "La vibración actual es alta. (atual)",
     "A vibração atual é alta."
    ],
    [
     "Eventualmente habrá que parar. (possivelmente)",
     "Possivelmente será preciso parar."
    ],
    [
     "El equipo está en el taller. (oficina mecânica)",
     "O equipamento está na oficina mecânica."
    ],
    [
     "El informe está en la oficina. (escritório)",
     "O relatório está no escritório."
    ]
   ]
  },
  "erros": [
   [
    "Se realizaron la inspección del decantador.",
    "Se realizó la inspección del decantador.",
    "É passiva reflexa: o verbo concorda com o sujeito paciente (a coisa que sofre a ação: la inspección), singular: se realizó. (No se impessoal, sem sujeito, o verbo fica no singular: se trabaja de noche.)"
   ],
   [
    "El vibración subió después del arranque.",
    "La vibración subió después del arranque.",
    "Vibración é feminino em espanhol: la vibración."
   ],
   [
    "El equipo está parado desde hace tres días atrás.",
    "El equipo está parado desde hace tres días.",
    "Desde hace já marca o tempo decorrido; atrás sobra e quebra a construção."
   ]
  ],
  "resumo": [
   "Estilo do relatório: passiva reflexa, se impessoal e nominalização (se realizó la inspección).",
   "Estrutura: hallazgo, causa probable, recomendación e plazo, com valor e unidade.",
   "Vocabulário: rodamiento, sello, eje, carcasa, holgura, pernos, puesta en marcha.",
   "Falsos amigos: actual = atual, eventualmente = possivelmente, taller × oficina, carpeta = pasta."
  ],
  "treino": [
   [
    "Passe para o estilo impessoal/passiva reflexa: «Inspeccionamos el decantador ayer» (há uma alternativa aceitável; justifique a sua).",
    "«Se inspeccionó el decantador ayer». (Também: Se realizó la inspección del decantador ayer.) A passiva reflexa tira o foco da equipe e põe no fato, com o verbo concordando com o sujeito paciente (la inspección, el decantador)."
   ],
   [
    "(a) Traduza o achado: «Achado: folga excessiva no rolamento; recomenda-se a substituição». (b) E «Causa provável: desalinhamento; substituição em um prazo de 15 dias»?",
    "(a) «Hallazgo: holgura excesiva en el rodamiento; se recomienda el reemplazo». Holgura é folga e reemplazo, substituição. (b) «Causa probable: desalineación; reemplazo en un plazo de 15 días»: plazo é o prazo, e a frase de relatório dispensa o verbo."
   ],
   [
    "(a) O que significa «Eventualmente habrá que detener el equipo»? (b) E «a vibração atual» e «o equipamento está na oficina mecânica, não no escritório»?",
    "(a) «Possivelmente será preciso parar o equipamento». Eventualmente é possibilidade, não «no fim das contas». (b) «La vibración actual» (actual = atual) e «el equipo está en el taller, no en la oficina» (taller × oficina)."
   ]
  ]
 },
 {
  "id": "e63",
  "n": 67,
  "nivel": "C1",
  "titulo": "Variedades do espanhol: voseo, ustedes, léxico regional",
  "subtitulo": "Entender do México à Argentina sem travar — e falar um espanhol neutro",
  "objetivo": "Reconhecer voseo, leísmo, o perfecto peninsular e o léxico regional, usar vosotros na Espanha e manter a produção neutra com ustedes como plural geral.",
  "ideia": [
   "O espanhol é uma língua só com muitos sotaques e alguns sistemas diferentes. O mais visível é o tratamento: na Espanha, vosotros para o grupo informal — forma que você aprendeu para reconhecer e usar nesse contexto —; na América Latina, ustedes para qualquer grupo, formal ou não, e é o plural geral da sua produção neutra. No Rio da Prata e em outras regiões, o tú vira vos, com verbos próprios — o voseo: vos tenés, vos querés, vos sos, e imperativo vení, mirá. Você não precisa produzir voseo; precisa reconhecê-lo para não travar ouvindo um argentino ou uruguaio.",
   "No léxico, cada região nomeia o cotidiano do seu jeito: coche na Espanha, carro ou auto na América; ordenador contra computadora; móvil contra celular; zumo contra jugo; patata (Espanha) contra papa (América), os dois = batata. Na gramática, a Espanha usa muito o pretérito perfecto para o passado recente («¿Ya has comido?»), enquanto grande parte da América prefere o indefinido («¿Ya comiste?»). E o leísmo — usar le como objeto direto de pessoa masculina («le vi ayer») — é aceito na Espanha, mas fora dela o geral é lo. A estratégia: entenda tudo, produza o neutro."
  ],
  "quando": {
   "intro": "Use este mapa ao ouvir colegas, fornecedores e vídeos de países diferentes, sem tentar imitar cada variedade:",
   "sinais": [
    "¿Ya comiste? (América) / ¿Ya has comido? (Espanha) = Você já comeu?",
    "Vos tenés razón. = Você tem razão. (voseo, Rio da Prata)",
    "¿Ustedes vienen mañana? = Vocês vêm amanhã? (América Latina)",
    "¿Vosotros venís mañana? = Vocês vêm amanhã? (Espanha)",
    "El carro / el coche está en el taller. = O carro está na oficina mecânica.",
    "Mi celular / mi móvil no tiene señal. = Meu celular está sem sinal."
   ]
  },
  "como": {
   "formula": "PRODUZA: tú/usted + ustedes (plural geral), vosotros + tenéis em contexto da Espanha, léxico neutro · RECONHEÇA: vos + tenés/querés/sos, leísmo (le vi), perfecto peninsular, léxico regional",
   "linhas": [
    [
     "Grupo: América × Espanha",
     "ustedes tienen / vosotros tenéis",
     "¿Ustedes tienen el informe? — ¿Vosotros tenéis el informe?",
     "Vocês têm o relatório?"
    ],
    [
     "Voseo (reconhecer)",
     "vos tenés, querés, sos; imperativo vení",
     "Vos querés café, ¿no?",
     "Você quer café, né?"
    ],
    [
     "Passado recente",
     "¿Ya comiste? / ¿Ya has comido?",
     "¿Ya revisaste el equipo? — ¿Ya has revisado el equipo?",
     "Você já revisou o equipamento?"
    ],
    [
     "Léxico do dia a dia",
     "carro/coche, celular/móvil, jugo/zumo",
     "Pide un jugo — Pide un zumo.",
     "Peça um suco. (imperativo de tú)"
    ],
    [
     "Leísmo (reconhecer)",
     "le vi ayer = lo vi ayer (pessoa masculina)",
     "Le llamé ayer. (Espanha) / Lo llamé ayer. (geral)",
     "Liguei para ele ontem."
    ]
   ],
   "notas": [
    "Não misture sistemas: ustedes pede verbo de terceira pessoa (ustedes tienen), vosotros pede -éis/-áis (vosotros tenéis).",
    "O voseo muda também o imperativo: vení, mirá, escuchá. Ouvindo isso, é só um «você» rio-platense.",
    "Camión na Espanha é caminhão; no México, também é o ônibus urbano. Contexto manda.",
    "Na pronúncia, a maior parte da América pronuncia o c antes de e/i e o z como s (seseo); em grande parte da Espanha há distinção. As duas se entendem sem problema."
   ]
  },
  "exemplos": [
   [
    "¿Ya comiste? Te guardé un plato.",
    "Você já comeu? Guardei um prato para você. (uso americano)"
   ],
   [
    "Vos tenés que probar este jugo.",
    "Você tem que provar este suco. (voseo)"
   ],
   [
    "¿Ustedes vienen a cenar el sábado?",
    "Vocês vêm jantar no sábado?"
   ],
   [
    "Mi computadora es nueva; la de la oficina, no.",
    "Meu computador é novo; o do escritório, não."
   ],
   [
    "Pide un zumo de naranja, por favor.",
    "Peça um suco de laranja, por favor. (Espanha)"
   ],
   [
    "¿Ya revisaste la vibración del decantador?",
    "Você já revisou a vibração do decanter? (uso americano)"
   ],
   [
    "Vos querés que midamos de nuevo, ¿no?",
    "Você quer que meçamos de novo, né? (voseo)"
   ],
   [
    "¿Ustedes tienen el espectro de la semana pasada?",
    "Vocês têm o espectro da semana passada?"
   ],
   [
    "El ordenador de la sala de control está lento.",
    "O computador da sala de controle está lento. (Espanha)"
   ],
   [
    "Lo llamé ayer para confirmar la parada.",
    "Liguei para ele ontem para confirmar a parada. (forma geral)"
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: mesma ideia, outro mapa",
   "texto": "Pares para reconhecer na hora. Na sua fala, fique com a forma neutra ou a da região onde você trabalha.",
   "pares": [
    [
     "¿Ya has comido? (Espanha)",
     "Você já comeu?"
    ],
    [
     "¿Ya comiste? (América Latina)",
     "Você já comeu?"
    ],
    [
     "El coche está en el taller. (Espanha)",
     "O carro está na oficina mecânica."
    ],
    [
     "El carro está en el taller. (América Latina)",
     "O carro está na oficina mecânica."
    ]
   ]
  },
  "erros": [
   [
    "Ustedes tenéis el informe de ayer.",
    "Ustedes tienen el informe de ayer. / Vosotros tenéis el informe de ayer.",
    "Ustedes conjuga como terceira pessoa do plural; tenéis é a forma de vosotros. Não misture os sistemas."
   ],
   [
    "Vosotros tienen que venir mañana.",
    "Vosotros tenéis que venir mañana. / Ustedes tienen que venir mañana.",
    "Com vosotros, o verbo leva a terminação -éis; tienen combina com ustedes."
   ],
   [
    "A ella le vi ayer en la planta.",
    "A ella la vi ayer en la planta.",
    "Objeto direto feminino é la; o leísmo aceito vale só para pessoa masculina, e mesmo assim é regional."
   ]
  ],
  "resumo": [
   "Ustedes é o plural geral (América e formal na Espanha); vosotros, informal na Espanha, para reconhecer e usar nesse contexto — sem misturar conjugações.",
   "Voseo (vos tenés, querés, sos, vení): reconhecer, não precisa produzir.",
   "Passado recente: perfecto muito usado na Espanha, indefinido preferido em grande parte da América.",
   "Léxico regional (carro/coche, celular/móvil, computadora/ordenador): entenda tudo, produza o neutro."
  ],
  "treino": [
   [
    "Um colega argentino diz: «Vos querés que lo revise hoy?». O que ele perguntou?",
    "«Você quer que eu revise hoje?» Querés é a forma de vos para querer; é o voseo rio-platense."
   ],
   [
    "Corrija misturando o mínimo: «Ustedes tenéis que firmar el permiso» (há uma alternativa aceitável; justifique a sua).",
    "«Ustedes tienen que firmar el permiso». Ustedes pede verbo de terceira pessoa do plural. (Na Espanha, informal: Vosotros tenéis que firmar el permiso.)"
   ],
   [
    "Como um espanhol diria «Meu celular está sem sinal»? E um espanhol diz «Le vi ayer» e «Hoy he llegado tarde»: o que reconhecer nos dois?",
    "«Mi móvil no tiene señal». Na Espanha, celular é móvil; na América, celular. «Le vi» é leísmo de pessoa masculina (produza «Lo vi»); «hoy he llegado» é o perfecto peninsular para hoje — na América, «hoy llegué» também é o uso geral."
   ]
  ]
 },
 {
  "id": "e64",
  "n": 68,
  "nivel": "C1",
  "titulo": "Ortografia e pontuação avançadas",
  "subtitulo": "Tilde nos casos especiais, maiúsculas, siglas, números, comillas e raya",
  "objetivo": "Escrever relatório e e-mail com ortografia cuidada: tilde de hiato, minúsculas em dias e idiomas, símbolos de unidade, siglas sem pontos, aun × aún, comillas « » e raya de diálogo.",
  "ideia": [
   "No nível avançado, a ortografia vira cartão de visita. Três pontos pegam o brasileiro, retomando o que você já viu na acentuação: a tilde de hiato, que marca vogal fechada tônica separada da vizinha (raíz, país, baúl, oído); os monossílabos, palavras de uma sílaba só, que não levam tilde (fue, dio, vio, ti — «para ti», sem tilde); e as minúsculas de dias, meses e idiomas: em espanhol vão em minúscula (el lunes, en enero, estudio español).",
   "Na pontuação, o espanhol abre pergunta e exclamação (¿...? ¡...!), prefere as comillas angulares « » para citações, e usa a raya (—) para o diálogo e para incisos, trechos intercalados na frase. Números: em muitos países a vírgula é o separador decimal (7,1 mm/s) e o ponto ou espaço separa milhares; símbolos de unidade não levam ponto nem plural (mm/s, °C, kW, bar). Siglas vão em maiúsculas sem pontos (OT = ordem de serviço, de orden de trabajo; EPP = equipamento de proteção pessoal, de equipo de protección personal — em português, o equivalente usual é EPI, equipamento de proteção individual); e solo e os demonstrativos, como já visto na acentuação, pela norma atual em geral não levam tilde (solo quiero agua; este equipo), embora a forma com tilde ainda apareça em textos antigos e possa surgir para desfazer ambiguidade."
  ],
  "quando": {
   "intro": "Use ao revisar relatório, e-mail e ordem de serviço antes de enviar — é a última passada de qualidade:",
   "sinais": [
    "El lunes estudio español. = Na segunda estudo espanhol. (minúsculas)",
    "Esto es para ti. = Isto é para você. (ti sem tilde)",
    "La raíz del problema es la holgura. = A raiz do problema é a folga.",
    "«Se recomienda parar el equipo», dice el informe. = «Recomenda-se parar o equipamento», diz o relatório.",
    "—No arranques todavía —dijo el supervisor. = —Não dê a partida ainda —disse o supervisor.",
    "La vibración fue de 7,1 mm/s. = A vibração foi de 7,1 mm/s."
   ]
  },
  "como": {
   "formula": "HIATO: í/ú tônico leva tilde (raíz, país) · MONOSSÍLABOS sem tilde: fue, dio, ti · MINÚSCULA: lunes, enero, español · « » citação · — diálogo/inciso · 7,1 mm/s · SIGLAS sem pontos (EPP, OT) · aun (mesmo) × aún (ainda)",
   "linhas": [
    [
     "Tilde de hiato",
     "í/ú tônico junto de vogal aberta",
     "El oído detectó el ruido antes que el sensor.",
     "O ouvido detectou o ruído antes do sensor."
    ],
    [
     "Sem tilde",
     "fue, dio, vio, ti, solo, este",
     "Se lo di a ti, no a él.",
     "Dei para você, não para ele."
    ],
    [
     "Maiúsculas",
     "nomes próprios sim; dias/meses/idiomas não",
     "En enero viajamos a México.",
     "Em janeiro viajamos ao México."
    ],
    [
     "Comillas e raya",
     "«cita» / —diálogo—",
     "«No arrancar sin permiso», advierte el cartel.",
     "«Não dar a partida sem permissão», adverte o cartaz."
    ],
    [
     "Números e unidades",
     "vírgula decimal; símbolo sem ponto/plural",
     "Temperatura de 85 °C y presión de 6 bar.",
     "Temperatura de 85 °C e pressão de 6 bar."
    ],
    [
     "Aun × aún",
     "aun = mesmo/inclusive; aún = ainda",
     "Aun así, aún no arrancamos.",
     "Mesmo assim, ainda não demos a partida."
    ]
   ],
   "notas": [
    "Mas sem tilde é «mas/porém» (formal e raro); más com tilde é «mais». No dia a dia, pero resolve.",
    "Advérbios em -mente, como você já viu, conservam a tilde do adjetivo: fácilmente, rápidamente.",
    "Siglas: maiúsculas e sem pontos (EPP = equipamento de proteção pessoal — em português, EPI; OT = ordem de serviço). O plural da sigla não leva s: los EPP (os equipamentos de proteção pessoal).",
    "Reticências são três pontos (...), e a pergunta longa pode abrir o ¿ só onde começa a pergunta: Si vienes mañana, ¿traes el informe?"
   ]
  },
  "exemplos": [
   [
    "El lunes empiezo el curso de español.",
    "Na segunda começo o curso de espanhol."
   ],
   [
    "Esto es para ti, no para tu hermano.",
    "Isto é para você, não para seu irmão."
   ],
   [
    "«Vuelvo enseguida», dijo Ana.",
    "«Volto já», disse a Ana. (enseguida = já, em seguida)"
   ],
   [
    "—¿Vienes mañana? —preguntó Luis.",
    "—Você vem amanhã? —perguntou o Luis."
   ],
   [
    "Solo quiero un vaso de agua.",
    "Só quero um copo de água."
   ],
   [
    "La raíz del problema es la desalineación.",
    "A raiz do problema é o desalinhamento."
   ],
   [
    "«No arrancar sin permiso de trabajo», advierte el procedimiento.",
    "«Não dar a partida sem permissão de trabalho», adverte o procedimento."
   ],
   [
    "La amplitud llegó a 11,2 mm/s RMS.",
    "A amplitude chegou a 11,2 mm/s RMS."
   ],
   [
    "Aun con la base floja, aún no había alarma.",
    "Mesmo com a base solta, ainda não havia alarme."
   ],
   [
    "El informe de enero ya está en la carpeta.",
    "O relatório de janeiro já está na pasta."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: solo, este, mas/más, aun/aún",
   "texto": "Quatro pares em que a tilde — ou a ausência dele — muda a leitura. Pela norma atual, solo e demonstrativos em geral não levam tilde.",
   "pares": [
    [
     "Solo quiero agua. Estoy solo en la planta.",
     "Só quero água. Estou sozinho na planta. (solo sem tilde: só e sozinho)"
    ],
    [
     "Este equipo es nuevo.",
     "Este equipamento é novo. (este demonstrativo, sem tilde)"
    ],
    [
     "Quiero más tiempo, mas no puedo esperar.",
     "Quero mais tempo, mas não posso esperar. (más: mais; mas: mas/porém, formal)"
    ],
    [
     "Aun así, aún no arrancamos.",
     "Mesmo assim, ainda não demos a partida. (aun: mesmo; aún: ainda)"
    ]
   ]
  },
  "erros": [
   [
    "El Lunes estudio Español en la oficina.",
    "El lunes estudio español en la oficina.",
    "Dias da semana e idiomas vão em minúscula em espanhol."
   ],
   [
    "Se lo di a tí ayer.",
    "Se lo di a ti ayer.",
    "Ti é monossílabo e não leva tilde; a tilde diacrítica é de mí, sí, tú."
   ],
   [
    "¿Como estas?",
    "¿Cómo estás?",
    "Cómo de pergunta e estás levam tilde; sem eles, a frase escrita fica errada."
   ]
  ],
  "resumo": [
   "Hiato com í/ú tônico leva tilde (raíz, país, oído); fue, dio, ti não levam.",
   "Dias, meses e idiomas em minúscula: el lunes, en enero, español.",
   "Citação com « », diálogo com raya —, pergunta com ¿...? e exclamação com ¡...!.",
   "Vírgula decimal e símbolo sem ponto nem plural: 7,1 mm/s, 85 °C; aun = mesmo, aún = ainda."
  ],
  "treino": [
   [
    "Corrija a ortografia: «El Martes reviso el informe en Español».",
    "«El martes reviso el informe en español». Dia da semana e idioma em minúscula."
   ],
   [
    "Complete com aun ou aún: «____ no llegó el repuesto, ____ así seguimos trabajando».",
    "«Aún no llegó el repuesto, aun así seguimos trabajando». Aún com tilde é «ainda»; aun sem tilde, «mesmo»."
   ],
   [
    "(a) Reescreva a citação no padrão espanhol: 'No arrancar sin permiso', dice el cartel. E como fica o plural da sigla EPP, corrija «la raiz del problema» e reescreva o diálogo: -Vienes mañana? -preguntó Ana. (b) Corrija o tí e passe o decimal para o padrão adotado no curso: «Esto es para tí; la vibración fue de 7.1 mm/s». (c) Corrija os símbolos: «La vibración fue de 7,1 mm./s. y la temperatura, de 85 °C.»",
    "(a) «No arrancar sin permiso», dice el cartel. A citação preferida em espanhol usa comillas angulares « ». «Los EPP y la raíz del problema»: sigla sem s de plural e raíz com tilde de hiato. Diálogo com raya: «—¿Vienes mañana? —preguntó Ana». (b) «Esto es para ti; la vibración fue de 7,1 mm/s»: ti sem tilde; a vírgula é o separador decimal adotado no curso (em variedades como a mexicana, o ponto de 7.1 também se usa). (c) «La vibración fue de 7,1 mm/s y la temperatura, de 85 °C»: símbolo de unidade não leva ponto nem plural (mm/s, °C)."
   ]
  ]
 },
 {
  "id": "e65",
  "n": 69,
  "nivel": "C1",
  "titulo": "Pronomes átonos em profundidade: se lo di, dímelo, se me cayó",
  "subtitulo": "Ordem, ênclise (pronome colado depois do verbo), duplicação e o dativo de interesse",
  "objetivo": "Dominar a ordem e a colocação dos pronomes átonos, a duplicação do objeto e o dativo de interesse (se me cayó), incluindo decídmelo e está explicándomelo.",
  "ideia": [
   "Os pronomes átonos — os fracos me, te, se, le, lo, la — têm uma ordem fixa quando se combinam, a mesma que você já montou nos pronomes de objeto e nos valores de se, aqui completa: primeiro se, depois te/os, depois me/nos, depois le/les (que vira se diante de lo/la) e por último lo/la/los/las. Por isso «se me cayó» (nunca «me se cayó») e «se lo di» (dei-o a ele/ela/você) e não o contrário. Como se lo esconde quem recebe, a frase costuma esclarecer: «Se lo di a ella». E o objeto indireto tende a ser duplicado: «Le entregué el informe al supervisor» — le e al supervisor dizem a mesma coisa, e soa natural.",
   "A colocação segue o verbo: antes do verbo conjugado, a próclise (lo revisé, no me lo digas), e colado depois de infinitivo, gerúndio e imperativo afirmativo, a ênclise (revisarlo, revisándolo, revísalo), com tilde quando a palavra cresce (dímelo, está explicándomelo). Com perífrase, há duas casas válidas: «Lo quiero ver» ou «Quiero verlo». Por fim, o dativo de interesse, o do se de acidente que você já viu, acrescenta quem é afetado: «Se me cayó el vaso» não é só «o copo caiu», é «caiu da minha mão, sem querer» — o me carrega o acidente e o lamento."
  ],
  "quando": {
   "intro": "Use em toda frase com objeto já conhecido — é a engrenagem mais frequente do espanhol falado:",
   "sinais": [
    "Se lo di ayer. = Dei-o a ele/ela ontem.",
    "Dímelo ahora. = Me diga isso agora.",
    "No me lo digas. = Não me diga isso.",
    "Quiero verlo. / Lo quiero ver. = Quero vê-lo.",
    "Se me cayó el vaso. = O copo caiu da minha mão (sem querer).",
    "Le entregué el informe al supervisor. = Entreguei o relatório ao supervisor."
   ]
  },
  "como": {
   "formula": "ORDEM: se + te/os + me/nos + le/les (→ se diante de lo/la) + lo/la/los/las — se me cayó, se lo di, te lo explico · ANTES do conjugado; COLADO em infinitivo, gerúndio e imperativo afirmativo",
   "linhas": [
    [
     "Combinação",
     "se + lo/la: se lo di",
     "Se la entregué a la supervisora.",
     "Entreguei-a à supervisora."
    ],
    [
     "Ênclise (pronome colado depois do verbo) no imperativo",
     "verbo + pronomes, com a tilde se preciso",
     "Explícamelo otra vez, por favor.",
     "Me explique isso outra vez, por favor."
    ],
    [
     "Próclise (pronome antes do verbo) na negação",
     "no + pronomes + verbo",
     "No se lo digas todavía.",
     "Não diga isso a ele/ela ainda."
    ],
    [
     "Duas casas na perífrase",
     "lo quiero ver / quiero verlo",
     "Lo estamos revisando. / Estamos revisándolo.",
     "Estamos revisando isso."
    ],
    [
     "Duplicação do indireto",
     "le + verbo + a + pessoa",
     "Le di las llaves al técnico.",
     "Dei as chaves ao técnico."
    ],
    [
     "Dativo de interesse",
     "se me/te/le + verbo de acidente",
     "Se nos paró el decantador de madrugada.",
     "O decanter parou conosco de madrugada. (nos = fomos afetados)"
    ]
   ],
   "notas": [
    "Le/les vira se diante de lo/la/los/las: se lo di, e não «le lo di».",
    "Ao colar pronomes, ajuste a tilde para manter a sílaba tônica: di → dímelo; revisando → revisándolo.",
    "Se lo é ambíguo (a ele, a ela, a você); esclareça com a él, a ella, a usted quando importar.",
    "Na topicalização, o pronome é obrigatório: El informe, ya lo entregué — como você viu ao destacar elementos.",
    "Aprofundamento: no imperativo de vosotros com pronomes, decídmelo (me digam isso) mantém a tilde e sentaos (sentem-se) perde o -d final diante de os. Na perífrase estar + gerúndio, os pronomes colam no gerúndio: está explicándomelo. (Gerúndio composto é outra forma: habiendo explicado = tendo explicado, habiéndomelo explicado = tendo-me explicado isso.) Laísmo (la dije por le dije) e loísmo (lo dije por le dije) são para reconhecer, não produzir. E na fala coloquial ouve-se a duplicação do direto não anteposto («lo vi a Juan ayer»); no uso cuidado, prefira «vi a Juan ayer» ou a topicalização com pronome."
   ]
  },
  "exemplos": [
   [
    "Se lo di a mi hermana ayer.",
    "Dei-o à minha irmã ontem."
   ],
   [
    "Dímelo sin miedo, por favor.",
    "Me diga isso sem medo, por favor."
   ],
   [
    "No me lo digas ahora, estoy revisando el decantador.",
    "Não me diga isso agora, estou revisando o decanter."
   ],
   [
    "Se me cayó el celular en la calle.",
    "O celular caiu da minha mão na rua."
   ],
   [
    "Decídmelo ahora y sentaos aquí.",
    "Me digam isso agora e sentem-se aqui (vocês, Espanha)."
   ],
   [
    "Se te cayó el sensor; te lo explico ahora.",
    "O sensor caiu da sua mão; explico isso a você agora."
   ],
   [
    "Está explicándomelo con el espectro en la mano.",
    "Está me explicando isso com o espectro na mão."
   ],
   [
    "No se lo digas a mi hermano todavía.",
    "Não diga isso ao meu irmão ainda."
   ],
   [
    "Se nos paró el decantador durante la noche.",
    "O decanter parou conosco durante a noite."
   ],
   [
    "Le pasé los valores al analista por correo.",
    "Passei os valores ao analista por e-mail."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda: se cayó × se me cayó; lo quiero ver × quiero verlo",
   "texto": "Um par muda o sentido (acidente que me afeta); o outro é só escolha de colocação, as duas corretas.",
   "pares": [
    [
     "Se cayó el vaso. (o copo caiu)",
     "O copo caiu."
    ],
    [
     "Se me cayó el vaso. (caiu da minha mão, sem querer)",
     "O copo caiu da minha mão."
    ],
    [
     "Lo quiero revisar hoy.",
     "Quero revisar isso hoje."
    ],
    [
     "Quiero revisarlo hoy.",
     "Quero revisar isso hoje."
    ]
   ]
  },
  "erros": [
   [
    "Lo se di ayer al supervisor.",
    "Se lo di ayer al supervisor.",
    "A ordem é fixa: primeiro se (que substitui le), depois lo."
   ],
   [
    "No dímelo ahora.",
    "No me lo digas ahora.",
    "No imperativo negativo os pronomes vão antes do verbo, e o verbo vai ao subjuntivo: no me lo digas."
   ],
   [
    "Quiero lo ver mañana.",
    "Quiero verlo mañana. / Lo quiero ver mañana.",
    "Com infinitivo, o pronome cola depois (verlo) ou sobe para antes do conjugado (lo quiero ver); no meio, não."
   ]
  ],
  "resumo": [
   "Ordem fixa: se + te/os + me/nos + le/les (virando se) + lo/la/los/las — se me cayó, se lo di, te lo explico.",
   "Antes do verbo conjugado; colado em infinitivo, gerúndio e imperativo afirmativo, com a tilde se preciso.",
   "Na perífrase, duas casas válidas: lo quiero ver ou quiero verlo.",
   "Duplicação do indireto (le di... al técnico), dativo de interesse (se me cayó, se te cayó) e aprofundamento: decídmelo, os lo explico, está explicándomelo; laísmo/loísmo só para reconhecer."
  ],
  "treino": [
   [
    "Substitua os objetos por pronomes: «Entregué el informe al supervisor». E diga «dei isso a ela» e «o sensor caiu da sua mão» (te).",
    "«se lo entregué» (al supervisor). El informe vira lo; al supervisor vira le, que diante de lo se transforma em se: se lo. «Se lo di a ella» e «se te cayó el sensor»: ordem se + te/os + me/nos + le + lo."
   ],
   [
    "(a) Passe para o imperativo negativo: «Dímelo ahora». E passe «Decid eso a mí» para o imperativo de vosotros e diga onde vão os pronomes em «está explicándomelo» (há uma alternativa aceitável de colocação; justifique a sua). (b) E diga «eu te explico isso agora» com os dois pronomes.",
    "(a) «No me lo digas ahora». Na negação, pronomes antes do verbo e verbo no subjuntivo: no me lo digas. «Decídmelo»: vosotros mantém o -d diante de me lo, com tilde. Em está explicándomelo, os pronomes grudam no gerúndio (também vale me lo está explicando). (b) «Te lo explico ahora»: te antes de lo."
   ],
   [
    "(a) Traduza com o dativo de interesse: «A chave caiu da minha mão». E um espanhol diz «La dije que viniera» querendo dizer «disse a ela»: como você produz? (b) E «Lo dije que viniera» (disse a ele)?",
    "(a) «Se me cayó la llave». O me marca que o acidente me afetou, sem intenção. E «la dije» é laísmo, para reconhecer; produza Le dije que viniera. (b) É loísmo, para reconhecer; produza «Le dije que viniera»."
   ]
  ]
 },
 {
  "id": "rev-es-c1",
  "n": 70,
  "nivel": "C1",
  "tipo": "revisao",
  "titulo": "Revisão do C1: precisão, ênfase e variedades",
  "subtitulo": "Fechar o percurso: argumentar, atenuar, relatar e entender qualquer variedade",
  "objetivo": "Conferir, em um só lugar, o nível avançado: fórmulas fixas, ênfase, orações reduzidas, modalidade, condicionais e concessivas retóricas, correlação de tempos, espanhol técnico, variedades, ortografia e pronomes átonos.",
  "ideia": [
   "O C1 não é uma lista nova de tempos: é o uso fino de tudo o que veio antes. Você destaca o que importa (lo que pasa es que, fue el técnico quien...), encurta com elegância (terminada la inspección), gradua a certeza (puede que, todo apunta a que), argumenta concedendo (por más que, así llueva) e mantém a correlação dos modos sem tropeçar. É o espanhol de quem relata, negocia e decide.",
   "Ao mesmo tempo, você reconhece o que não precisa produzir: o subjuntivo futuro dos textos legais, o voseo rio-platense e o leísmo; e usa vosotros quando o contexto é a Espanha. E escreve com o cuidado de quem assina: « », raya, vírgula decimal, minúsculas em lunes e español. Se os treinos abaixo saírem com naturalidade, o percurso inteiro — do ser/estar ao se me cayó — está consolidado."
  ],
  "checklist": [
   "Você já consegue usar fórmulas como sea como sea, pase lo que pase e sea cual sea, e reconhecer o subjuntivo futuro (fuere; composto hubiere + particípio) em textos legais e provérbios.",
   "Você já consegue topicalizar com pronome de retomada (El informe, ya lo entregué) e destacar com escindidas (fue Juan quien..., lo que pasa es que...).",
   "Você já consegue reduzir orações com al + infinitivo, gerúndio e construções absolutas (terminada la inspección), controlando o sujeito.",
   "Você já consegue graduar certeza e cortesia: puede que, es probable que, parece que, se ve que, resulta que, todo apunta a que, ¿podría...?, quisiera...",
   "Você já consegue argumentar com por más que, así + subjuntivo, ni que + subjuntivo (imperfecto/presente) e de haberlo sabido.",
   "Você já consegue aplicar a correlação de tempos: principal presente pede subjuntivo presente/perfecto; principal passado ou condicional pede imperfecto/pluscuamperfecto (pedido ainda válido pode manter o presente: me pidió que lo revise hoy), inclusive a atração modal (quería que viniera quien pudiera).",
   "Você já consegue escrever achado, causa provável e recomendação com passiva reflexa, se impessoal e nominalização, evitando actual, eventualmente e taller/oficina como falsos amigos.",
   "Você já consegue reconhecer voseo e leísmo, o perfecto peninsular e o léxico regional, e usar vosotros em contexto da Espanha, produzindo um espanhol neutro com ustedes como plural geral.",
   "Você já consegue revisar ortografia avançada: hiato com tilde, ti sem tilde, lunes/español em minúscula, siglas sem pontos nem s no plural (los EPP), símbolos de unidade sem ponto nem plural (mm/s, °C), aun × aún, « », raya e 7,1 mm/s (vírgula decimal do padrão do curso).",
   "Você já consegue ordenar e colocar pronomes átonos (se lo di, dímelo, no me lo digas, se te cayó, te lo explico), duplicar o indireto e usar o dativo de interesse (se me cayó), incluindo decídmelo, está explicándomelo e reconhecer laísmo/loísmo sem produzi-los."
  ],
  "resumo": [
   "Ênfase e redução: topicalização com pronome, escindidas com lo que e ser, absolutas com particípio.",
   "Modalidade fina: dúvida com subjuntivo, impressão com indicativo, pedidos atenuados com condicional.",
   "Argumentação: por más que, así + subjuntivo, ni que, de haber + particípio.",
   "Correlação: o tempo da principal comanda o subjuntivo subordinado; atração modal contagia a oração seguinte.",
   "Reconhecer sem produzir: subjuntivo futuro, voseo e leísmo; usar vosotros na Espanha e produzir o neutro com precisão técnica."
  ],
  "treino": [
   [
    "Complete a fórmula: «____ cual ____ el motivo, lo registraremos» (ser).",
    "«Sea cual sea el motivo, lo registraremos». A fórmula reduplicativa pede subjuntivo presente dos dois lados."
   ],
   [
    "Reescreva destacando «el espectro»: «Ya guardé el espectro».",
    "«El espectro, ya lo guardé». Na topicalização, o pronome lo retoma o objeto trazido para a frente."
   ],
   [
    "Reduza a oração: «Cuando terminamos la inspección, arrancamos el decantador».",
    "«Terminada la inspección, arrancamos el decantador». A construção absoluta com particípio concordado resume a temporal."
   ],
   [
    "Complete graduando a dúvida: «Es probable que la causa ____ la holgura» (ser).",
    "«Es probable que la causa sea la holgura». Depois de es probable que, subjuntivo: sea."
   ],
   [
    "Complete com por más que: «Por más que ____ la base (revisar, eu, fato repetido), la vibración no baja».",
    "«Por más que reviso la base, la vibración no baja». Fato repetido pede indicativo (reviso); com subjuntivo (revise) soaria esforço hipotético."
   ],
   [
    "Complete respeitando a correlação: «Ayer el supervisor pidió que ____ el equipo» (parar, nós).",
    "«Ayer el supervisor pidió que paráramos el equipo». Principal no passado pede subjuntivo imperfecto: paráramos."
   ],
   [
    "Passe para o estilo de relatório impessoal: «Detectamos un aumento de la vibración».",
    "«Se detectó un aumento de la vibración». A passiva reflexa com se põe o fato no centro, sem apontar a equipe."
   ],
   [
    "Um colega uruguaio diz: «Vos tenés el informe, ¿no?». O que ele disse, em espanhol neutro?",
    "«Tú tienes el informe, ¿no?» Tenés é a forma de vos no voseo rio-platense; reconhece-se, sem precisar produzir."
   ],
   [
    "Corrija a ortografia: «El Viernes reviso el manual en Portugués».",
    "«El viernes reviso el manual en portugués». Dia da semana e idioma em minúscula em espanhol."
   ],
   [
    "Complete com os pronomes de vosotros: «____ ____ explico ahora» (os + lo) e passe «contad eso a mí» para o imperativo.",
    "«Os lo explico ahora; contádmelo». Com vosotros, os vem antes de lo na ordem dos átonos, e no imperativo os dois pronomes colam no verbo com tilde: contádmelo."
   ],
   [
    "Complete a rejeição: «¡Ni que ____ el jefe!» (ser, tú).",
    "«¡Ni que fueras el jefe!» Ni que + subjuntivo imperfecto rejeita a suposição absurda."
   ],
   [
    "Você lê numa norma: «Quien no usare el EPP será retirado del área». Como diria isso na conversa? E reconheça: «Si fuere necesario, se avisará».",
    "«Quien no use el EPP será retirado del área». Usare é subjuntivo futuro de usar, só de texto legal; na fala usa-se o subjuntivo presente use. Fuere é subjuntivo futuro de ser, só de texto legal; na conversa, «si es necesario»."
   ]
  ]
 }
];
