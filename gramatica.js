/* =========================================================
   GRAMÁTICA · INGLÊS — aba de leitura (prévia v24, 2026-12-21)
   68 lições A1→C1 + 5 revisões de nível, explicando como,
   quando e por que usar. Progresso próprio, sem tocar nas
   chaves existentes. A gramática do espanhol fica como
   fase seguinte. Gerado por juntar-conteudo-v24.py.
   ========================================================= */
const GRAM_KEY="industalk_gramatica_en_v1";
const GRAM_MAPA=[
 {tempo:"Presente simples · Simple Present",uso:"Rotina e fatos",ex:"I work every day.",pt:"Eu trabalho todos os dias.",licao:"g04"},
 {tempo:"Presente contínuo · Present Continuous",uso:"Acontecendo agora; plano marcado (completo no item 30)",ex:"I am working now.",pt:"Estou trabalhando agora.",licao:"g07"},
 {tempo:"Presente perfeito · Present Perfect",uso:"Experiência ou conexão com o presente",ex:"I have worked here for years.",pt:"Trabalho aqui há anos.",licao:"g13"},
 {tempo:"Presente perfeito contínuo · Present Perfect Continuous",uso:"Começou no passado e continua até agora",ex:"I have been monitoring the vibration since Monday.",pt:"Venho monitorando a vibração desde segunda-feira.",licao:"g36"},
 {tempo:"Passado simples · Simple Past",uso:"Passado terminado",ex:"I worked yesterday.",pt:"Trabalhei ontem.",licao:"g08"},
 {tempo:"Passado contínuo · Past Continuous",uso:"Ação em andamento no passado",ex:"The machine was running.",pt:"A máquina estava funcionando.",licao:"g09"},
 {tempo:"Passado perfeito · Past Perfect",uso:"O passado do passado",ex:"The bearing had failed before the alarm.",pt:"O rolamento já tinha falhado antes do alarme.",licao:"g37"},
 {tempo:"Passado perfeito contínuo · Past Perfect Continuous",uso:"Duração até um momento do passado",ex:"The bearing had been vibrating for three hours.",pt:"Até aquele momento, o rolamento já vinha vibrando havia três horas.",licao:"g43"},
 {tempo:"Futuro com going to · Going to",uso:"Intenção ou plano já decidido; previsão com sinal visível",ex:"We are going to stop the decanter on Friday.",pt:"Vamos parar o decanter na sexta.",licao:"g10"},
 {tempo:"Futuro com will · Simple Future",uso:"Futuro: decisão, promessa, previsão",ex:"I will check the motor.",pt:"Vou verificar o motor.",licao:"g10"},
 {tempo:"Futuro contínuo · Future Continuous",uso:"Ação em andamento num momento do futuro",ex:"At six tomorrow, I will be traveling to the plant.",pt:"Amanhã às seis, estarei viajando para a planta.",licao:"g44"},
 {tempo:"Futuro perfeito · Future Perfect",uso:"Terminado antes de um prazo futuro",ex:"By Friday, we will have changed the seal.",pt:"Até sexta-feira, teremos trocado o selo.",licao:"g44"},
 {tempo:"Futuro perfeito contínuo · Future Perfect Continuous",uso:"Duração até um ponto do futuro",ex:"By June, I will have been working here for ten years.",pt:"Até junho, fará dez anos que trabalho aqui.",licao:"g44"}
];
const GRAM_NIVEIS=[
 {nivel:"A1",nome:"Iniciante",objetivos:["Apresentar-se", "Falar sobre sua profissão", "Descrever sua rotina", "Fazer perguntas básicas", "Descrever equipamentos e problemas", "Pedir coisas e dar instruções simples"]},
 {nivel:"A2",nome:"Básico",objetivos:["Contar o que aconteceu no trabalho", "Explicar uma falha mecânica", "Falar sobre planos", "Pedir informações com perguntas de sujeito e objeto", "Dar orientações com modais (can, could, should, must: conseguir/poder, pedir com educação, aconselhar e dever)", "Falar de hábitos do passado e de experiências", "Comparar equipamentos e medições"]},
 {nivel:"B1",nome:"Intermediário",objetivos:["Falar da sua experiência, de duração até agora e do que já tinha acontecido antes", "Deduzir causas e aconselhar (must = deve ser, can’t = não pode ser, should = deveria)", "Perguntar com educação e confirmar informações", "Explicar condições e consequências", "Entender relatórios e manuais", "Ligar ideias com clareza", "Contar o que outra pessoa disse"]},
 {nivel:"B2",nome:"Pós-intermediário",objetivos:["Narrar uma falha com a ordem certa dos fatos", "Falar de prazos e do que estará pronto", "Explicar arrependimentos e hipóteses no passado", "Escrever relatório com voz passiva e conectivos de contraste", "Relatar perguntas e ordens e separar defining (definidora) de non-defining (explicativa)"]},
 {nivel:"C1",nome:"Avançado",objetivos:["Escrever e-mail e relatório formais com precisão", "Enfatizar o ponto certo da frase", "Falar com cautela sobre causas prováveis (hedging, linguagem cautelosa)", "Variar a estrutura conforme o contexto: planta, e-mail ou relatório", "Ligar frases e parágrafos com coesão (ligação entre as partes do texto), como texto profissional"]}
];
const GRAM_LICOES=[
 {
  "como": {
   "formula": "SUJEITO + VERBO + OBJETO / POSSESSIVO + NOME",
   "linhas": [
    [
     "Sujeito",
     "I / you / he / she / it / we / they + verbo",
     "She checks the pump.",
     "Ela verifica a bomba."
    ],
    [
     "Objeto",
     "verbo + me / you / him / her / it / us / them",
     "I help him every shift.",
     "Eu o ajudo em todo turno."
    ],
    [
     "Possessivo",
     "my / your / his / her / its / our / their + nome",
     "Their plant is very big.",
     "A planta deles é muito grande."
    ]
   ],
   "notas": [
    "It é o pronome da máquina: The decanter is new. It works well. Não use he para motor, bomba ou rolamento.",
    "His é dele e her é dela. Olhe para o dono da coisa, nunca para o gênero da palavra em português.",
    "Depois de preposição também vai objeto: with me, for her, near us, without them. Nunca with I."
   ]
  },
  "confunde": {
   "pares": [
    [
     "Carlos has a car. His car is blue.",
     "Carlos tem um carro. O carro dele é azul."
    ],
    [
     "The pump is new. Its seal is strong.",
     "A bomba é nova. O selo dela é forte."
    ]
   ],
   "texto": "His, her e its parecem iguais porque todos mostram posse, mas cada um aponta para um dono diferente. His aponta para um homem, her aponta para uma mulher e its aponta para uma máquina ou coisa. O erro clássico é pensar no gênero da coisa em português: a bomba é feminina, então o brasileiro quer dizer her pump, mas, para falar da bomba sem dono, o certo é simplesmente the pump; its aparece antes do nome da parte ou da coisa dela, como em its seal, o selo dela. Se a bomba é do Carlos, é his pump. Se é da Ana, é her pump. A pergunta certa não é “a coisa é masculina ou feminina?”, e sim “quem é o dono?”.",
   "titulo": "Não confunda com: his, her e its"
  },
  "erros": [
   [
    "Works in the plant every day.",
    "I work in the plant every day.",
    "Em inglês o sujeito não pode sumir numa afirmação. Coloque o I antes do verbo: I work."
   ],
   [
    "The motor is big. He is very noisy.",
    "The motor is big. It is very noisy.",
    "Máquina e coisa usam it, não he nem she."
   ],
   [
    "Maria is here. His bag is on the table.",
    "Maria is here. Her bag is on the table.",
    "Maria é mulher, então o possessivo é her, que significa dela."
   ]
  ],
  "exemplos": [
   [
    "I live near the plant.",
    "Eu moro perto da planta."
   ],
   [
    "You speak English very well.",
    "Você fala inglês muito bem."
   ],
   [
    "She is my sister and I call her every week.",
    "Ela é minha irmã e eu ligo para ela toda semana."
   ],
   [
    "We go to work by bus.",
    "Nós vamos para o trabalho de ônibus."
   ],
   [
    "They are at home now.",
    "Eles estão em casa agora."
   ],
   [
    "The motor is hot. It needs a rest.",
    "O motor está quente. Ele precisa de uma pausa."
   ],
   [
    "He checks the bearing and cleans it.",
    "Ele verifica o rolamento e o limpa."
   ],
   [
    "Our team measures the vibration every Monday.",
    "Nossa equipe mede a vibração toda segunda-feira."
   ],
   [
    "The decanter is old, but its motor is new.",
    "O decanter é antigo, mas o motor dele é novo."
   ],
   [
    "Please give the report to them.",
    "Por favor, entregue o relatório para eles."
   ]
  ],
  "id": "g01",
  "ideia": [
   "Pronome é uma palavra curta que entra no lugar do nome. Em vez de repetir “o técnico, o técnico, o técnico”, você diz he. Em vez de repetir “o motor, o motor”, você diz it. Isso deixa a frase leve e natural. Em inglês o sujeito quase nunca pode faltar: a frase precisa mostrar quem faz a ação. Em português, dizemos “trabalho todo dia” e o eu fica escondido no verbo. Em inglês não: I work every day. Sem o I, a frase fica quebrada. Por isso a primeira regra é simples: antes do verbo, quase sempre tem um sujeito visível, nome ou pronome.",
   "Nesta lição são três grupos, e cada um tem um lugar fixo na frase. O sujeito vem antes do verbo: I, you, he, she, it, we, they. O objeto vem depois do verbo ou depois de preposição: me, you, him, her, it, us, them. O possessivo vem antes de um nome e mostra de quem é: my, your, his, her, its, our, their. Repare que you e it não mudam nos dois primeiros grupos, o que facilita. O ponto que mais confunde brasileiro é his e her: his é dele, her é dela, e quem manda é o dono, não a coisa. His machine é a máquina dele; her machine é a máquina dela, mesmo que máquina em português seja palavra feminina."
  ],
  "n": 1,
  "nivel": "A1",
  "objetivo": "Depois desta lição você vai trocar nomes por pronomes com segurança, falar de pessoas e de máquinas sem travar e não confundir his com her.",
  "quando": {
   "intro": "Use um sujeito visível, nome ou pronome, nas afirmações e perguntas comuns: I work, Ana works, mesmo quando em português você esconderia o sujeito. No imperativo, o you normalmente some: Check the oil. Use it para máquina, equipamento, coisa, animal sem nome e também para tempo e clima. Use you tanto para você no singular quanto para vocês no plural, porque o inglês usa a mesma palavra nos dois casos.",
   "sinais": [
    "I = eu, antes do verbo",
    "he = ele, she = ela, para pessoas",
    "it = ele ou ela para máquina e coisa",
    "we = nós, they = eles ou elas",
    "you = você ou vocês, sempre igual"
   ]
  },
  "resumo": [
   "Sujeito antes do verbo: I, you, he, she, it, we, they.",
   "Objeto depois do verbo ou de preposição: me, you, him, her, it, us, them (with me, for her).",
   "Possessivo antes do nome: my, your, his, her, its, our, their.",
   "Máquina e coisa são it; o dono manda em his e her.",
   "You serve para você e para vocês, sem mudar nada."
  ],
  "subtitulo": "Quem faz a ação, quem recebe a ação e de quem é a coisa, sem repetir o nome toda hora.",
  "titulo": "Pronomes pessoais: I, you, he, she, it, we, they",
  "treino": [
   [
    "Complete: ___ check the vibration every week. (nós)",
    "We check the vibration every week. We significa nós e vem antes do verbo."
   ],
   [
    "Escolha: The decanter is old. (He / It) works slowly.",
    "It works slowly. Decanter é máquina, então o pronome é it."
   ],
   [
    "Complete: Ana has a new tool. ___ tool is in her bag. (dela)",
    "Her tool is in her bag. Her mostra que a ferramenta é dela, da Ana."
   ]
  ]
 },
 {
  "como": {
   "formula": "SUJEITO + AM / IS / ARE + RESTO DA FRASE",
   "linhas": [
    [
     "Afirmativa",
     "sujeito + am/is/are + resto",
     "The pump is ready.",
     "A bomba está pronta."
    ],
    [
     "Negativa",
     "sujeito + am/is/are + not + resto",
     "The pump is not ready.",
     "A bomba não está pronta."
    ],
    [
     "Pergunta",
     "Am/Is/Are + sujeito + resto?",
     "Is the pump ready?",
     "A bomba está pronta?"
    ]
   ],
   "notas": [
    "Na negativa, o not vem depois do to be: is not, are not, am not. Contrações comuns: isn’t, aren’t, I’m not.",
    "Na pergunta, o to be vai para a frente do sujeito. Não use do com to be: nunca Do you are a technician?",
    "Resposta curta repete o to be: Yes, I am. No, it isn’t. Yes, they are. Não responda só “yes” ou “no” no trabalho."
   ]
  },
  "confunde": {
   "pares": [
    [
     "I am forty years old.",
     "Eu tenho quarenta anos."
    ],
    [
     "The machine has a problem.",
     "A máquina está com um problema."
    ]
   ],
   "texto": "Em português, idade usa ter: eu tenho quarenta anos. Em inglês, idade usa to be: I am forty years old. Have em inglês é ter: posse de verdade em I have a tool, e também o problema que a coisa tem, em The motor has a problem. Outro erro comum é traduzir “a máquina está com problema” palavra por palavra e dizer The machine is with problem, que não existe em inglês. O natural é The machine has a problem ou There is a problem with the machine (there is: item 6). Pense assim: estado e idade pedem to be; posse e problema que a coisa “tem” pedem have ou has.",
   "titulo": "Não confunda com: to be e have"
  },
  "erros": [
   [
    "I have forty years.",
    "I am forty years old.",
    "Idade em inglês usa to be, não have. A estrutura é am/is/are + número + years old."
   ],
   [
    "The machine is with problem.",
    "The machine has a problem.",
    "Não traduza “está com” ao pé da letra. Problema que a máquina tem usa has."
   ],
   [
    "Do you are a technician?",
    "Are you a technician?",
    "Com to be, a pergunta inverte o verbo e o sujeito. Nunca use do junto com are."
   ]
  ],
  "exemplos": [
   [
    "I am a vibration technician.",
    "Eu sou técnico de vibração."
   ],
   [
    "She is forty years old.",
    "Ela tem quarenta anos."
   ],
   [
    "We are at home today.",
    "Nós estamos em casa hoje."
   ],
   [
    "Are you tired after the shift?",
    "Você está cansado depois do turno?"
   ],
   [
    "They are not late. They are early.",
    "Eles não estão atrasados. Eles estão adiantados."
   ],
   [
    "The motor is hot and noisy.",
    "O motor está quente e barulhento."
   ],
   [
    "The bearing is damaged.",
    "O rolamento está danificado."
   ],
   [
    "Is the decanter ready for the test?",
    "O decanter está pronto para o teste?"
   ],
   [
    "The oil is clean and the seal is new.",
    "O óleo está limpo e o selo é novo."
   ],
   [
    "I am in the plant, near the pump.",
    "Eu estou na planta, perto da bomba."
   ]
  ],
  "id": "g02",
  "ideia": [
   "Em português existem dois verbos: ser, em geral para o que define a pessoa ou a coisa, e estar, em geral para estado do momento e lugar. Em inglês existe um só: to be. I am a technician pode ser “eu sou técnico” e I am tired é “eu estou cansado”. O verbo é o mesmo; quem mostra a diferença é o resto da frase. Isso parece confuso no começo, mas na prática simplifica: você só precisa escolher entre am, is e are conforme o sujeito. I usa am, he, she e it usam is, e you, we e they usam are.",
   "O to be também resolve coisas que em português usam outro verbo. Idade em inglês usa to be, não have: I am forty years old, nunca I have forty years. Estado da máquina também: The motor is hot, The bearing is damaged, The pump is off. E localização: The decanter is in the plant, We are at work. Na fala do dia a dia, as contrações são o normal: I am vira I’m, he is vira he’s, they are vira they’re. Aprenda a forma cheia para entender a estrutura e use a contração para soar natural."
  ],
  "n": 2,
  "nivel": "A1",
  "objetivo": "Depois desta lição você vai se apresentar, falar idade e profissão, descrever o estado do motor e fazer perguntas e negativas sem usar do.",
  "quando": {
   "intro": "Use to be para identidade, profissão, idade, característica, estado passageiro e localização. Se em português a frase usa sou, é, são, estou, está ou estão, em inglês quase certamente é am, is ou are. Ele também serve para falar do estado do equipamento antes de qualquer ação: quente, frio, ligado, desligado, quebrado ou pronto. Apresentação: My name is Matheus. I am from Brazil. I am a vibration technician. = Meu nome é Matheus. Sou do Brasil. Sou técnico de vibração.",
   "sinais": [
    "I am = eu sou ou eu estou",
    "he, she, it is = ele ou ela é ou está",
    "you are = você é/está ou vocês são/estão; we are = nós somos/estamos; they are = eles/elas são/estão",
    "idade: I am forty years old",
    "estado da máquina: The motor is hot"
   ]
  },
  "resumo": [
   "I am, he/she/it is, you/we/they are: ser e estar num verbo só.",
   "Negativa: to be + not. Pergunta: to be na frente do sujeito.",
   "Idade usa to be: I am forty years old, nunca I have.",
   "Estado da máquina: The motor is hot, The seal is damaged.",
   "Contrações I’m, he’s, they’re são o normal na fala."
  ],
  "subtitulo": "Ser e estar num verbo só, para dizer quem você é, como a máquina está e onde as coisas ficam.",
  "titulo": "Verbo to be: am, is, are",
  "treino": [
   [
    "Complete: The bearing ___ damaged. (is / are)",
    "The bearing is damaged. Bearing é uma coisa só, então usa is, como it."
   ],
   [
    "Monte a pergunta: you / a technician / are",
    "Are you a technician? O are vai para a frente do you na pergunta."
   ],
   [
    "Corrija: I have thirty-five years.",
    "I am thirty-five years old. Idade em inglês usa to be, não have."
   ]
  ]
 },
 {
  "como": {
   "formula": "A / AN + NOME NOVO · THE + NOME CONHECIDO",
   "linhas": [
    [
     "Coisa nova (a/an)",
     "a/an + nome singular novo",
     "I need a new seal.",
     "Eu preciso de um selo novo."
    ],
    [
     "Coisa conhecida (the)",
     "the + nome conhecido",
     "The seal is on the table.",
     "O selo está sobre a mesa."
    ],
    [
     "Pergunta",
     "Where is the + nome conhecido?",
     "Where is the decanter?",
     "Onde fica o decanter?"
    ]
   ],
   "notas": [
    "Profissão leva a ou an: I am a technician, She is an engineer. Nunca I am technician.",
    "The serve para singular e plural: the motor, the motors. A e an só servem para singular.",
    "Coisa em geral, sem the: I like music, Oil is important. The oil quando é aquele óleo específico; the também nomeia a classe: The decanter is a type of centrifuge."
   ]
  },
  "confunde": {
   "pares": [
    [
     "Oil is important for the motor.",
     "Óleo é importante para o motor, em geral."
    ],
    [
     "The oil in this motor is dirty.",
     "O óleo deste motor está sujo, um óleo específico."
    ]
   ],
   "texto": "Em português, dizemos “a vibração é importante”, “o óleo é caro” e “eu gosto da música”, sempre com artigo. Em inglês, conceito geral não leva the: Vibration is important, Oil is expensive, I like music. Neste contraste, o the entra quando é uma coisa específica e conhecida dos dois: The vibration in this motor is high, The oil in the tank is dirty. (Com singular contável nomeando a classe, the também aparece: The decanter is a type of centrifuge. = O decanter é um tipo de centrífuga.) Antes de colocar the, pergunte: estou falando de um caso específico ou da ideia em geral? Se for ideia geral, tire o artigo. Esse é o erro número um do brasileiro com artigos.",
   "titulo": "Não confunda com: the em tudo, como no português"
  },
  "erros": [
   [
    "I am technician.",
    "I am a technician.",
    "Profissão no singular leva a ou an antes do nome da profissão."
   ],
   [
    "The vibration is important in every plant.",
    "Vibration is important in every plant.",
    "Falando de vibração como conceito geral, sem uma vibração específica em mente, não leva the. Tire o artigo."
   ],
   [
    "This is an university.",
    "This is a university.",
    "University tem som de “iu”, som de consoante, então o artigo é a, não an."
   ]
  ],
  "exemplos": [
   [
    "I have a car and a house.",
    "Eu tenho um carro e uma casa."
   ],
   [
    "She is an engineer at a big plant.",
    "Ela é engenheira em uma planta grande."
   ],
   [
    "We wait for an hour every day.",
    "Nós esperamos por uma hora todo dia."
   ],
   [
    "The sun is hot today.",
    "O sol está quente hoje."
   ],
   [
    "I study at a university near my house.",
    "Eu estudo em uma universidade perto da minha casa."
   ],
   [
    "There is a problem with the motor.",
    "Há um problema com o motor."
   ],
   [
    "The pump vibration is high.",
    "A vibração da bomba está alta."
   ],
   [
    "He needs an alignment tool for the decanter.",
    "Ele precisa de uma ferramenta de alinhamento para o decanter."
   ],
   [
    "Check the oil temperature now.",
    "Verifique a temperatura do óleo agora."
   ],
   [
    "A bearing can be small, but the bearing in this motor is big.",
    "Um rolamento pode ser pequeno, mas o rolamento deste motor é grande."
   ]
  ],
  "id": "g03",
  "ideia": [
   "Artigo é a palavrinha antes do nome que mostra se a coisa é qualquer uma ou uma coisa específica. A e an significam um ou uma: coisa nova na conversa, uma entre várias. The significa o, a, os, as: coisa já conhecida, já citada ou única naquele lugar. Imagine que você chega na planta e diz I see a pump: é uma bomba qualquer, primeira vez que ela aparece. Depois você continua: The pump is noisy. Agora é aquela bomba, a que já foi citada. Essa troca de a para the é o coração do assunto e aparece em quase toda conversa técnica.",
   "Entre a e an, quem manda é o som da palavra seguinte, não a letra escrita. An vem antes de som de vogal: an hour, an old motor, an alignment problem. A vem antes de som de consoante: a pump, a university, a one-hour test. University começa com a letra u, mas o som é “iu”, som de consoante, por isso a university. Hour começa com h mudo e som de vogal, por isso an hour. E atenção: em inglês muita coisa não leva artigo nenhum, principalmente coisas em geral e nomes de matéria ou conceito, como vibration, oil e water em frases gerais. O português coloca o e a em quase tudo; o inglês, não."
  ],
  "n": 3,
  "nivel": "A1",
  "objetivo": "Depois desta lição você vai escolher entre a, an, the e nenhum artigo, sem colocar the em tudo como faz o português.",
  "quando": {
   "intro": "Use a ou an na primeira vez que a coisa aparece, ou quando é uma entre várias, sempre com nome no singular que dá para contar. Use the quando os dois já sabem de qual coisa estão falando, quando ela já foi citada ou quando é única naquele contexto, como the sun ou the main motor da planta. Não use artigo para falar de coisas em geral, no plural ou como conceito.",
   "sinais": [
    "a pump = uma bomba qualquer, primeira vez",
    "the pump = a bomba já conhecida ou citada",
    "an hour, an old seal = som de vogal pede an",
    "a university = som de “iu” pede a",
    "sem artigo: Vibration is a problem in general (em geral)"
   ]
  },
  "resumo": [
   "A e an são um ou uma: coisa nova, singular, uma entre várias.",
   "The é o ou a: coisa conhecida, já citada ou única no lugar.",
   "An pelo som de vogal: an hour. A pelo som de consoante: a university.",
   "Profissão leva artigo: I am a technician.",
   "Conceito geral não leva the: Vibration is important."
  ],
  "subtitulo": "Um, uma, o e a em inglês: quando a coisa é nova na conversa e quando já é conhecida.",
  "titulo": "Artigos a, an e the",
  "treino": [
   [
    "Complete: He is ___ engineer. (a / an)",
    "He is an engineer. Engineer começa com som de vogal, então o artigo é an."
   ],
   [
    "Escolha: I see a pump. (A / The) pump is noisy.",
    "The pump is noisy. A bomba já foi citada, então agora ela é conhecida e leva the."
   ],
   [
    "Corrija, falando de óleo em geral, sem um óleo específico: The oil is important in every motor.",
    "Oil is important in every motor. Óleo em geral não leva the."
   ]
  ]
 },
 {
  "como": {
   "formula": "SUJEITO + VERBO (COM -S EM HE/SHE/IT) + RESTO",
   "linhas": [
    [
     "Afirmativa",
     "I/you/we/they + verbo",
     "I work every day.",
     "Eu trabalho todo dia."
    ],
    [
     "Afirmativa",
     "he/she/it + verbo com -s",
     "She works every day.",
     "Ela trabalha todo dia."
    ],
    [
     "Afirmativa",
     "sujeito + advérbio + verbo",
     "We always check the oil.",
     "Nós sempre verificamos o óleo."
    ]
   ],
   "notas": [
    "Termina em -ch, -sh, -s, -x ou -z: ganha -es. Watch, watches; fix, fixes; buzz, buzzes. Go e do também ganham -es: goes, does. Consoante + y vira -ies: try, tries. Sometimes também pode abrir ou fechar a frase: Sometimes we work on Saturdays.",
    "Have é irregular: has. Go e do seguem a regra do -es: goes, does. The motor has a problem. He goes to the plant. She does the inspection.",
    "Advérbio de frequência vem antes do verbo: I always check. Mas depois do to be: He is always late."
   ]
  },
  "confunde": {
   "pares": [
    [
     "I check the motor every Monday.",
     "Eu verifico o motor toda segunda-feira, é rotina."
    ],
    [
     "She checks the motor every Monday.",
     "Ela verifica o motor toda segunda-feira, com -s no verbo."
    ]
   ],
   "texto": "O presente simples fala do normal, não do momento. I work in the plant significa que esse é o seu trabalho, a sua rotina, mesmo que agora você esteja em casa. Para a ação acontecendo neste instante, o inglês usa outra estrutura, com -ing, que você vai ver no item 15. O erro comum é usar o presente simples para tudo, ou esquecer o -s de he, she e it porque em português a marca do verbo é outra. Guarde a imagem: presente simples é a foto da rotina, repetida toda semana, e o -s aparece sempre que o sujeito é ele, ela ou a máquina.",
   "titulo": "Não confunda com: presente simples e ação de agora"
  },
  "erros": [
   [
    "He work every day.",
    "He works every day.",
    "Com he, she e it o verbo ganha -s. He works, she works, it works."
   ],
   [
    "The motor have a problem.",
    "The motor has a problem.",
    "Have com he, she e it vira has. É a exceção do grupo: go e do só ganham -es."
   ],
   [
    "I check always the oil.",
    "I always check the oil.",
    "Always vem antes do verbo principal, não depois dele."
   ]
  ],
  "exemplos": [
   [
    "I wake up at five every day.",
    "Eu acordo às cinco todo dia."
   ],
   [
    "She works in a big plant.",
    "Ela trabalha em uma planta grande."
   ],
   [
    "We usually have lunch at home.",
    "Nós geralmente almoçamos em casa."
   ],
   [
    "He watches TV after dinner.",
    "Ele assiste à televisão depois do jantar."
   ],
   [
    "They never work on Sundays.",
    "Eles nunca trabalham aos domingos."
   ],
   [
    "I check the vibration every week.",
    "Eu verifico a vibração toda semana."
   ],
   [
    "The decanter works twenty-four hours a day.",
    "O decanter trabalha vinte e quatro horas por dia."
   ],
   [
    "He tries to align the motor with care.",
    "Ele tenta alinhar o motor com cuidado."
   ],
   [
    "The pump has a new seal, and he goes to the plant every day.",
    "A bomba tem um selo novo, e ele vai para a planta todo dia."
   ],
   [
    "Our team often measures the temperature of the bearing.",
    "Nossa equipe frequentemente mede a temperatura do rolamento."
   ]
  ],
  "id": "g04",
  "ideia": [
   "O presente simples é o tempo da rotina, do hábito e do fato que é sempre verdade. I work every day (eu trabalho todo dia), The sun rises in the east (o sol nasce no leste), Water boils at one hundred degrees Celsius (a água ferve a cem graus Celsius). Ele não fala do que está acontecendo agora neste segundo; ele fala do que acontece normalmente, sempre ou com frequência. Na manutenção, esse é o tempo mais usado de todos: I check the vibration every week, The decanter works twenty-four hours a day, We change the oil every month. Se a frase tem cara de rotina ou de regra, é presente simples.",
   "A forma é simples, com um único detalhe que entrega o brasileiro: com he, she e it, o verbo ganha -s no final. I work, you work, we work, they work, mas he works, she works, it works. Esse -s não é plural; é a marca da terceira pessoa. A escrita muda um pouco conforme o final do verbo: watch vira watches, try vira tries, e have é o irregular do grupo: have vira has (go e do só seguem a regra do -es: goes, does). Advérbios de frequência como always (sempre), usually (geralmente), often (frequentemente), sometimes (às vezes) e never (nunca) mostram quantas vezes a coisa acontece e ficam normalmente antes do verbo principal."
  ],
  "n": 4,
  "nivel": "A1",
  "objetivo": "Depois desta lição você vai falar da sua rotina e da rotina de manutenção, com o -s certo em he, she e it.",
  "quando": {
   "intro": "Use o presente simples para rotina, horário fixo, fato geral e comportamento normal da máquina. Palavras como every day, every week, always, usually e never são sinais fortes desse tempo. Se a ação é um costume ou uma regra do trabalho, e não algo acontecendo só agora, escolha o presente simples.",
   "sinais": [
    "every day, every week, every shift",
    "always, usually, often, sometimes, never",
    "rotina: I check the vibration every week",
    "fato: The motor needs oil to work",
    "horário: The shift starts at six"
   ]
  },
  "resumo": [
   "Presente simples é rotina, hábito e fato sempre verdade.",
   "He, she e it pedem verbo com -s: works, checks, measures.",
   "Watch vira watches, try vira tries, have vira has, go vira goes.",
   "Always, usually, often e never vêm normalmente antes do verbo comum; sometimes também pode abrir ou fechar a frase: Sometimes we work on Saturdays. = Às vezes trabalhamos aos sábados.",
   "Rotina de manutenção: I check the vibration every week."
  ],
  "subtitulo": "O tempo de todo dia: o que você faz sempre, o que é verdade e como a máquina se comporta.",
  "titulo": "Presente simples · Simple Present: rotina e fatos",
  "treino": [
   [
    "Complete: She ___ the temperature every shift. (check)",
    "She checks the temperature every shift. Com she, o verbo ganha -s: checks."
   ],
   [
    "Escolha: The decanter (work / works) all day.",
    "The decanter works all day. Decanter é it, então o verbo leva -s."
   ],
   [
    "Coloque always logo antes do verbo: We check the seal.",
    "We always check the seal. O advérbio de frequência vem antes do verbo."
   ]
  ]
 },
 {
  "como": {
   "formula": "DO / DOES + SUJEITO + VERBO SEM -S?",
   "linhas": [
    [
     "Pergunta",
     "Do/Does + sujeito + verbo?",
     "Does the pump work well?",
     "A bomba funciona bem?"
    ],
    [
     "Negativa",
     "sujeito + don’t/doesn’t + verbo",
     "The pump doesn’t work well.",
     "A bomba não funciona bem."
    ],
    [
     "Resposta curta",
     "Yes/No + sujeito + do/does(n’t)",
     "Yes, it does. No, it doesn’t.",
     "Sim, funciona. Não, não funciona."
    ]
   ],
   "notas": [
    "Depois de does e doesn’t, o verbo perde o -s: Does he work? He doesn’t work. Nunca Does he works?",
    "Palavra de pergunta vem primeiro: What do you do? Where does she work? When does the shift start? = Quando o turno começa?",
    "Do também é verbo principal e significa fazer: do the inspection, do a test. Não confunda com o auxiliar."
   ]
  },
  "confunde": {
   "pares": [
    [
     "You do the inspection every week.",
     "Você faz a inspeção toda semana."
    ],
    [
     "Do you do the inspection every week?",
     "Você faz a inspeção toda semana?"
    ]
   ],
   "texto": "A palavra do aparece duas vezes na mesma frase e isso assusta no começo: Do you do the inspection every week? O primeiro do só monta a pergunta e não se traduz. O segundo do é o verbo de verdade e significa fazer. O mesmo acontece com does: Does she do the alignment test? O does monta a pergunta para she, e o do depois dela continua sendo o verbo fazer, sem -s. Se você tirar o auxiliar, a frase afirmativa fica You do the inspection every week. Guarde assim: auxiliar pergunta ou nega; verbo principal mostra a ação.",
   "titulo": "Não confunda com: do auxiliar e do verbo principal"
  },
  "erros": [
   [
    "Does he works here?",
    "Does he work here?",
    "Depois de does o verbo volta ao básico, sem -s. O -s já está no does."
   ],
   [
    "He don’t check the oil.",
    "He doesn’t check the oil.",
    "Com he, she e it a negativa é doesn’t, não don’t."
   ],
   [
    "Work you here?",
    "Do you work here?",
    "Na pergunta neutra de rotina, o auxiliar do vem na frente do sujeito: Do you work here? (Na conversa, You work here? também aparece para confirmar, com entonação de pergunta.)"
   ]
  ],
  "exemplos": [
   [
    "Do you live near the plant?",
    "Você mora perto da planta?"
   ],
   [
    "Does she work on Saturdays?",
    "Ela trabalha aos sábados?"
   ],
   [
    "I don’t speak Spanish very well.",
    "Eu não falo espanhol muito bem."
   ],
   [
    "What do you do every morning?",
    "O que você faz toda manhã?"
   ],
   [
    "He doesn’t watch TV at night.",
    "Ele não assiste à televisão à noite."
   ],
   [
    "Do you check the vibration every week?",
    "Você verifica a vibração toda semana?"
   ],
   [
    "Does the decanter work twenty-four hours a day?",
    "O decanter trabalha vinte e quatro horas por dia?"
   ],
   [
    "The motor doesn’t start in the morning.",
    "O motor não liga de manhã."
   ],
   [
    "How often do you change the oil?",
    "Com que frequência você troca o óleo?"
   ],
   [
    "Where does he do the inspection?",
    "Onde ele faz a inspeção?"
   ]
  ],
  "id": "g05",
  "ideia": [
   "No presente simples, pergunta e negativa precisam de um ajudante: do ou does. Esse ajudante carrega a pergunta ou a negação, e o verbo principal volta para a forma base, sem -s e sem mudança. Does he work here? He does not work here. Repare que o -s some do work porque ele já está no does. É como se só um verbo da frase pudesse carregar a marca da terceira pessoa, e quem carrega é o auxiliar. Entender isso resolve metade dos erros de pergunta em inglês.",
   "A escolha é pelo sujeito: I, you, we e they usam do; he, she e it usam does. Na negativa, do not vira don’t e does not vira doesn’t, que é o jeito normal de falar. A resposta curta repete o auxiliar: Yes, I do. No, he doesn’t. E atenção para não confundir os dois papéis da palavra do: em Do you do the inspection?, o primeiro do é o auxiliar da pergunta e o segundo do é o verbo principal, que significa fazer. A frase está certa e é comum no trabalho: do the inspection, do the test, do the alignment check."
  ],
  "n": 5,
  "nivel": "A1",
  "objetivo": "Depois desta lição você vai fazer perguntas de rotina, negar com don’t e doesn’t e responder curto do jeito certo.",
  "quando": {
   "intro": "Use do e does para perguntar e negar ações de rotina no presente simples com verbo comum. To be, modal (can, item 19) e have got (item 12) têm molde próprio, sem do. Perguntas com what (o quê), where (onde), when (quando) e how often (com que frequência) também usam do ou does depois da palavra de pergunta. Para saber a frequência de uma tarefa de manutenção, how often é a pergunta certa: How often do you check the vibration?",
   "sinais": [
    "Do you work here? = Você trabalha aqui?",
    "Does it work well? = Ele funciona bem?",
    "I don’t know = Eu não sei",
    "He doesn’t check the oil = Ele não verifica o óleo",
    "How often do you...? = Com que frequência você...?"
   ]
  },
  "resumo": [
   "Do para I, you, we, they. Does para he, she, it.",
   "Depois de does e doesn’t, o verbo fica sem -s.",
   "Negativa falada: don’t e doesn’t, antes do verbo principal.",
   "Resposta curta repete o auxiliar: Yes, I do. No, he doesn’t.",
   "Do verbo principal significa fazer: do the inspection."
  ],
  "subtitulo": "Como perguntar e negar no presente simples sem bagunçar o verbo principal.",
  "titulo": "Auxiliares do e does: perguntas e negativas",
  "treino": [
   [
    "Monte a pergunta: does / the pump / work well",
    "Does the pump work well? Does vem primeiro e work fica sem -s."
   ],
   [
    "Complete a negativa: She ___ check the temperature. (don’t / doesn’t)",
    "She doesn’t check the temperature. Com she, a negativa é doesn’t."
   ],
   [
    "Responda curto e negativo: Do you work on Sundays?",
    "No, I don’t. A resposta curta repete o auxiliar do com not: don’t."
   ]
  ]
 },
 {
  "como": {
   "formula": "THERE IS + COISA NO SINGULAR / THERE ARE + COISAS NO PLURAL",
   "linhas": [
    [
     "Afirmativa",
     "There is + singular / There are + plural",
     "There is a problem with the motor.",
     "Há um problema com o motor."
    ],
    [
     "Negativa",
     "There is not / There are not + coisa",
     "There are not any spare parts here.",
     "Não há peças sobressalentes aqui."
    ],
    [
     "Pergunta",
     "Is there + singular? / Are there + plural?",
     "Is there any oil in the tank?",
     "Há óleo no tanque?"
    ]
   ],
   "notas": [
    "Na fala, there is vira there’s e as negativas encurtam: there isn’t, there aren’t. A afirmativa there are quase nunca encurta na escrita (there’re é raro).",
    "Some e any: use some na afirmativa, como em There is some oil. Use any na pergunta e na negativa, como em Is there any oil? e There is not any oil.",
    "Passado (prévia; retomada no item 17): there was, havia no singular, e there were, havia no plural. Exemplo: There was a leak yesterday.",
    "Na pergunta, o be vai antes do there: Is there a seal? Resposta curta: Yes, there is ou No, there is not."
   ]
  },
  "confunde": {
   "pares": [
    [
     "There is a problem in the plant.",
     "Há um problema na planta."
    ],
    [
     "The plant has a problem today.",
     "A planta tem um problema hoje."
    ]
   ],
   "texto": "Have significa ter como posse ou característica: I have a car, eu tenho um carro; the motor has a problem, o motor tem um problema, ou seja, o problema é dele. Já there is apresenta a existência: There is a problem, há um problema, sem dizer de quem ele é. Em português, tem cobre os dois sentidos, e é aí que o brasileiro erra. Se você quer só avisar que o problema existe, use there is. Se você fala do dono da coisa, use have ou has.",
   "titulo": "Não confunda com: have, que é ter como posse"
  },
  "erros": [
   [
    "Have a problem in the machine.",
    "There is a problem in the machine.",
    "Há não é have. Have é posse. Para dizer que o problema existe, use there is."
   ],
   [
    "There is two motors in the room.",
    "There are two motors in the room.",
    "Dois motores é plural, então o verbo também vai para o plural: there are."
   ],
   [
    "There is not some oil in the tank.",
    "There is not any oil in the tank.",
    "Nesta frase, de quantidade, a negativa usa any, e não some: There is not any oil."
   ]
  ],
  "exemplos": [
   [
    "There is a problem with my car.",
    "Há um problema com o meu carro."
   ],
   [
    "There are two dogs in the street.",
    "Há dois cachorros na rua."
   ],
   [
    "Is there a bank near here?",
    "Há um banco perto daqui?"
   ],
   [
    "There is some coffee in the kitchen.",
    "Há um pouco de café na cozinha."
   ],
   [
    "There are not any chairs in this room.",
    "Não há cadeiras nesta sala."
   ],
   [
    "There is a problem with the decanter.",
    "Há um problema com o decanter."
   ],
   [
    "There are three pumps in this area.",
    "Há três bombas nesta área."
   ],
   [
    "Is there any vibration in the motor?",
    "Há vibração no motor?"
   ],
   [
    "There was a leak in the seal yesterday.",
    "Havia um vazamento no selo ontem."
   ],
   [
    "There are not any spare bearings in the plant.",
    "Não há rolamentos sobressalentes na planta."
   ]
  ],
  "id": "g06",
  "ideia": [
   "Em português você diz: há um problema, existe uma bomba sobressalente, tem gente na oficina. Em inglês, essa ideia não usa o verbo have, que significa ter como posse. O inglês usa there is para uma coisa só e there are para duas ou mais coisas. A palavra there, aqui, não significa lá; ela só abre a estrutura que apresenta algo que existe.",
   "A diferença principal é o número. Se depois vem uma coisa só, ou algo que não se conta, use there is: there is a motor, there is oil, there is time. Se depois vem plural, use there are: there are two motors, there are many people. No passado, a mesma ideia vira there was para singular e there were para plural: ontem havia um vazamento, havia três técnicos. A lógica não muda, só o tempo. Na negativa e na pergunta, entram some (algum, alguns, um pouco de) e any (algum, nenhum, conforme a frase): some nas afirmativas e em oferta ou pedido, e any nas perguntas comuns e nas negativas, como em Is there any oil? e There is not any oil."
  ],
  "n": 6,
  "nivel": "A1",
  "objetivo": "Você vai conseguir dizer que há um problema, uma peça, uma pessoa ou várias coisas num lugar, e também negar e perguntar.",
  "quando": {
   "intro": "Use there is e there are quando você apresenta algo pela primeira vez, diz o que existe num lugar ou avisa que algo está presente. Serve para descrever um lugar e alertar sobre um problema.",
   "sinais": [
    "quando em português você diria há, existe ou tem, no sentido de existir",
    "para apresentar uma coisa nova: There is a new pump here",
    "para dizer o que tem num lugar: There are tools in the box",
    "para perguntar se existe algo: Is there a spare seal?",
    "com some em frase afirmativa e any em pergunta ou negativa"
   ]
  },
  "resumo": [
   "There is é há ou existe, para uma coisa só ou incontável: there is a pump, there is oil.",
   "There are é há ou existem, para duas ou mais coisas.",
   "Na pergunta, inverta: Is there? Are there?",
   "Em geral, some na afirmativa e em oferta ou pedido; any na pergunta comum e na negativa.",
   "No passado: there was no singular, there were no plural."
  ],
  "subtitulo": "Para dizer que alguma coisa existe ou está num lugar.",
  "titulo": "There is / There are: existe, há, tem",
  "treino": [
   [
    "Complete: ___ ___ a high temperature in the bearing. Use a forma de há para singular.",
    "There is. Depois vem a high temperature, uma coisa só no singular, então there is a high temperature, há uma temperatura alta."
   ],
   [
    "Escolha: There is / There are five tools in the box.",
    "There are. Five tools é plural, então o verbo vai para o plural."
   ],
   [
    "Complete a pergunta: Are there ___ spare seals for the pump? Use some ou any.",
    "Any. Em pergunta comum usamos any: Are there any spare seals?"
   ]
  ]
 },
 {
  "id": "g21",
  "n": 7,
  "nivel": "A1",
  "titulo": "Demonstrativos: this, that, these, those",
  "subtitulo": "Apontar para o que está perto e para o que está longe, no singular e no plural.",
  "objetivo": "Depois desta lição você vai apontar para ferramentas, peças e pessoas dizendo se estão perto ou longe de você, sem confundir singular com plural.",
  "ideia": [
   "Demonstrativo é a palavra que você usa quando aponta para alguma coisa: “este”, “esse”, “aquele”, “estes”, “aqueles”. Em português são três distâncias, mas em inglês são só duas: perto de quem fala e longe de quem fala. Perto, no singular, é this: this pump, esta bomba aqui do meu lado. Longe, no singular, é that: that pump, aquela bomba lá longe. No plural, perto é these: these pumps, estas bombas aqui. Longe é those: those pumps, aquelas bombas lá. These soa como “dhiz” e those como “dhouz”; treine os dois devagar.",
   "Os demonstrativos trabalham de dois jeitos. O primeiro é antes de um nome: this motor, that bearing, these tools, those reports. Nesse caso, o nome tem que combinar: this e that pedem nome no singular, these e those pedem nome no plural. O segundo jeito é sozinho, como sujeito da frase: This is my wrench. That is the decanter. These are new. Those are old. Aqui quem manda é o verbo: this e that usam is, these e those usam are. E junto com isso vem a revisão dos possessivos: my, your, his, her, its, our, their. Eles também vêm antes do nome e mostram o dono: my tool, her report, their plant. Demonstrativo mostra onde a coisa está; possessivo mostra de quem ela é. Os dois nunca aparecem juntos antes do mesmo nome: não diga this my tool. Escolha um: this tool ou my tool."
  ],
  "quando": {
   "intro": "Use this e these para o que você pode tocar ou está do seu lado, e that e those para o que está do outro lado da sala, da planta ou do pátio. Também servem para apresentar pessoas e coisas: This is Ana. This is the new sensor. No telefone: Hello, this is Matheus.",
   "sinais": [
    "this + nome singular = este/esta, perto",
    "that + nome singular = aquele/aquela, longe",
    "these + nome plural = estes/estas, perto",
    "those + nome plural = aqueles/aquelas, longe",
    "my/your/his/her/its/our/their + nome = de quem é"
   ]
  },
  "como": {
   "formula": "THIS / THAT + NOME SINGULAR  •  THESE / THOSE + NOME PLURAL",
   "linhas": [
    [
     "Perto, singular",
     "this + nome singular + is",
     "This bearing is new.",
     "Este rolamento é novo."
    ],
    [
     "Longe, singular",
     "that + nome singular + is",
     "That decanter is old.",
     "Aquele decanter é antigo."
    ],
    [
     "Perto, plural",
     "these + nome plural + are",
     "These tools are new.",
     "Estas ferramentas são novas."
    ],
    [
     "Longe, plural",
     "those + nome plural + are",
     "Those motors are noisy.",
     "Aqueles motores são barulhentos."
    ]
   ],
   "notas": [
    "Antes do nome, o demonstrativo substitui o the: diga this pump, nunca the this pump.",
    "Sozinho, ele vira sujeito: This is my house. These are my children.",
    "Possessivo também vai antes do nome e não muda com o plural: my tool, my tools; their machine, their machines."
   ]
  },
  "exemplos": [
   [
    "This is my brother. He works in the plant.",
    "Este é meu irmão. Ele trabalha na planta."
   ],
   [
    "That house is big and beautiful.",
    "Aquela casa é grande e bonita."
   ],
   [
    "These shoes are new and comfortable.",
    "Estes sapatos são novos e confortáveis."
   ],
   [
    "Those people are waiting for the bus.",
    "Aquelas pessoas estão esperando o ônibus."
   ],
   [
    "This motor is hot. Turn it off, please.",
    "Este motor está quente. Desligue-o, por favor."
   ],
   [
    "That pump over there makes a strange noise.",
    "Aquela bomba lá longe faz um barulho estranho."
   ],
   [
    "These readings are normal for this bearing.",
    "Estas leituras são normais para este rolamento."
   ],
   [
    "Those seals are damaged. Replace them today.",
    "Aqueles selos estão danificados. Troque-os hoje."
   ],
   [
    "Is this your report or her report?",
    "Este é o seu relatório ou o relatório dela?"
   ],
   [
    "Our decanter is here, and their decanter is in the other plant.",
    "Nosso decanter está aqui, e o decanter deles está na outra planta."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: this/that e os possessivos",
   "texto": "O erro mais comum é misturar os dois sistemas: this my tool, that your report. Em inglês, antes do nome, demonstrativo e possessivo ocupam o mesmo lugar e não aparecem juntos: ou o demonstrativo, que mostra a distância, ou o possessivo, que mostra o dono (adjetivos podem vir depois: this new tool, my new tool). Se você quer dizer os dois, separe: This tool is mine, esta ferramenta é minha. Outro cuidado: his e her olham para o dono, não para a coisa. Her pump é a bomba dela; his pump é a bomba dele. E its é da máquina: The decanter is old, but its motor is new. Não confunda its, sem apóstrofo, que é possessivo, com it’s, com apóstrofo, que é it is.",
   "pares": [
    [
     "This is her wrench. That wrench is new.",
     "Esta é a chave dela. Aquela chave é nova."
    ],
    [
     "The motor is new. Its vibration is low.",
     "O motor é novo. A vibração dele é baixa."
    ]
   ]
  },
  "erros": [
   [
    "This tools are new.",
    "These tools are new.",
    "Tools está no plural, então o demonstrativo perto é these, e o verbo é are."
   ],
   [
    "That are my friends over there.",
    "Those are my friends over there.",
    "Friends é plural e over there mostra distância, então use those com are. That é só para singular."
   ],
   [
    "This my tool is new.",
    "This tool is new. (Ou: My tool is new.)",
    "Demonstrativo e possessivo ocupam o mesmo lugar antes do nome: escolha um."
   ]
  ],
  "resumo": [
   "Perto: this (singular) e these (plural).",
   "Longe: that (singular) e those (plural).",
   "This e that usam is; these e those usam are.",
   "Possessivos my, your, his, her, its, our, their vêm antes do nome e mostram o dono.",
   "Nunca junte demonstrativo e possessivo antes do mesmo nome: this tool ou my tool."
  ],
  "treino": [
   [
    "Complete: ___ is my sister. (esta, perto de você)",
    "This is my sister. This apresenta uma pessoa perto de quem fala, no singular."
   ],
   [
    "Escolha: (That / Those) bearings are damaged.",
    "Those bearings are damaged. Bearings é plural, então o demonstrativo é those."
   ],
   [
    "Corrija: That your report is on the table.",
    "That report is on the table. (Ou: Your report is on the table.) Antes do nome vai demonstrativo ou possessivo, não os dois."
   ]
  ]
 },
 {
  "id": "g22",
  "n": 8,
  "nivel": "A1",
  "titulo": "Plural, contáveis e incontáveis: some, any, much, many",
  "subtitulo": "Contar peças e parafusos é uma coisa; medir óleo, água e tempo é outra.",
  "objetivo": "Depois desta lição você vai formar o plural certo, separar o que se conta do que se mede e usar some, any, much, many e a lot of (muito/muitos/muitas) sem travar.",
  "ideia": [
   "A maioria dos nomes faz plural com -s: pump, pumps; motor, motors; tool, tools. Se a palavra termina em som de chiado, como s, x, z, ch ou sh, o plural ganha -es: box, boxes; wrench, wrenches; bus, buses. Se termina em consoante + y, o y vira i e entra -es: city, cities; factory, factories. Mas se antes do y tem vogal, é só -s: day, days; key, keys. E alguns plurais são irregulares e precisam ser decorados: man, men; woman, women; child, children; tooth, teeth; foot, feet; person, people. Na manutenção: tooth vira teeth (dentes da engrenagem) e person vira people (pessoas).",
   "A segunda divisão é entre contáveis e incontáveis. Contável é o que você conta um por um: one bearing, two bearings, three seals. Incontável é o que você mede, mas não conta direto: water, oil, grease, information, equipment, work, time. Não existe “two oils” no sentido de óleo em geral, nem “informations”. Para incontável, conte a embalagem ou a medida: two liters of oil, a piece of information. Essa divisão manda nas palavrinhas de quantidade: many vai com contável no plural, much vai com incontável, e a lot of serve para os dois. Some aparece em frases afirmativas e any em perguntas e negativas, com uma exceção importante que você vai ver nas notas."
  ],
  "quando": {
   "intro": "Use many para perguntar ou falar de coisas contáveis no plural e much para incontáveis. Na afirmativa do dia a dia, a lot of soa mais natural que much. Some é o “algum/alguns/um pouco de” da afirmativa; any é o da pergunta e da negativa. E no + nome diz nenhum ou nada de: no oil, no spare parts, no problem.",
   "sinais": [
    "many + plural contável: many pumps",
    "much + incontável: much oil",
    "a lot of + os dois: a lot of people, a lot of water",
    "some em afirmativa: I have some tools",
    "any em pergunta e negativa: Do you have any grease?",
    "no + nome = nenhum/nada de: no oil, no spare parts"
   ]
  },
  "como": {
   "formula": "MANY + PLURAL  •  MUCH + INCONTÁVEL  •  A LOT OF + OS DOIS",
   "linhas": [
    [
     "Afirmativa",
     "some / a lot of + nome",
     "We have some spare seals.",
     "Nós temos alguns selos sobressalentes."
    ],
    [
     "Negativa",
     "not + any / not much / not many",
     "There isn’t any grease here.",
     "Não há graxa nenhuma aqui."
    ],
    [
     "Pergunta",
     "How many + plural? / How much + incontável?",
     "How many bearings do you need?",
     "De quantos rolamentos você precisa?"
    ],
    [
     "Quantidade grande",
     "a lot of + plural ou incontável",
     "There is a lot of oil in the tank.",
     "Há muito óleo no tanque."
    ],
    [
     "Nenhum (no)",
     "no + nome contável ou incontável",
     "There is no oil in the tank.",
     "Não há óleo nenhum no tanque."
    ]
   ],
   "notas": [
    "Some também aparece em pergunta de oferta ou pedido: Would you like some coffee? Can I have some water?",
    "Much em afirmativa soa formal ou antigo: prefira a lot of. Mas much é normal em pergunta e negativa: How much time? Not much.",
    "Equipment (equipamento), information (informação), advice (conselho) e work (trabalho) são incontáveis: nunca equipments nem informations.",
    "No + nome e not any dizem o mesmo: There is no oil = There isn’t any oil. Não junte os dois: nunca There isn’t no oil. None (prévia; a fundo no item 22) significa nenhum/nenhuma e anda sozinho ou com of + grupo: None of the seals fits. = Nenhum dos selos serve."
   ]
  },
  "exemplos": [
   [
    "I have two brothers and one sister.",
    "Eu tenho dois irmãos e uma irmã."
   ],
   [
    "There are many people in the supermarket today.",
    "Há muitas pessoas no supermercado hoje."
   ],
   [
    "Would you like some coffee?",
    "Você gostaria de um pouco de café?"
   ],
   [
    "We don’t have any milk at home.",
    "Nós não temos leite nenhum em casa."
   ],
   [
    "How much water do you drink every day?",
    "Quanta água você bebe todo dia?"
   ],
   [
    "The plant has a lot of pumps and motors.",
    "A planta tem muitas bombas e motores."
   ],
   [
    "How many bolts do we need for this flange?",
    "De quantos parafusos precisamos para este flange?"
   ],
   [
    "There isn’t much vibration in this bearing.",
    "Não há muita vibração neste rolamento."
   ],
   [
    "Do you have any spare parts for the decanter?",
    "Você tem alguma peça sobressalente para o decanter?"
   ],
   [
    "I need some information about this equipment.",
    "Eu preciso de alguma informação sobre este equipamento."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: much e many",
   "texto": "Em português, “muito” serve para tudo: muito óleo, muitas bombas. Em inglês você precisa olhar para o nome antes de escolher. Se dá para contar e está no plural, é many: many pumps, many people, many days. Se é massa, líquido ou ideia que não se conta, é much: much oil, much time, much work. O teste rápido é perguntar “quantos?” ou “quanto?”: quantos rolamentos pede many; quanto óleo pede much. E quando a frase é afirmativa e você quer soar natural, troque os dois por a lot of, que aceita plural contável e incontável: a lot of pumps, a lot of oil.",
   "pares": [
    [
     "How many seals are in the box?",
     "Quantos selos há na caixa?"
    ],
    [
     "How much grease is in the bearing?",
     "Quanta graxa há no rolamento?"
    ]
   ]
  },
  "erros": [
   [
    "I have many informations.",
    "I have a lot of information.",
    "Information é incontável: não tem plural e não aceita many. Use a lot of ou some."
   ],
   [
    "How much bearings do you need?",
    "How many bearings do you need?",
    "Bearings se conta e está no plural, então a pergunta é how many."
   ],
   [
    "There isn’t some oil in the tank.",
    "There isn’t any oil in the tank.",
    "Na negativa, o normal é any. Some fica para a afirmativa e para oferta ou pedido."
   ]
  ],
  "resumo": [
   "Plural comum com -s; -es depois de s, x, z, ch, sh; consoante + y vira -ies.",
   "Irregulares para decorar: men, women, children, teeth, feet, people.",
   "Many com contável no plural; much com incontável; a lot of (muito/muitos/muitas) com os dois.",
   "Em geral, some na afirmativa; any na pergunta e na negativa.",
   "No + nome é nenhum/nada de: no oil, no spare parts. Some em pergunta de oferta ou pedido: Would you like some coffee?"
  ],
  "treino": [
   [
    "Complete: How ___ motors are in the plant? (many / much)",
    "How many motors are in the plant? Motors se conta e está no plural, então é many."
   ],
   [
    "Complete: There isn’t ___ grease in the bearing. (some / any)",
    "There isn’t any grease in the bearing. Frase negativa pede any."
   ],
   [
    "Corrija: I need two informations about the decanter.",
    "I need two pieces of information about the decanter. Information é incontável: conte com pieces of, sem plural em information."
   ]
  ]
 },
 {
  "id": "g23",
  "n": 9,
  "nivel": "A1",
  "titulo": "Perguntas com WH: what, where, when, who, why, how",
  "subtitulo": "As palavras que abrem qualquer pergunta: o quê, onde, quando, quem, por que e como.",
  "objetivo": "Depois desta lição você vai montar perguntas completas sobre pessoas, lugares, horários, preços e motivos, na ordem certa do inglês.",
  "ideia": [
   "Pergunta de sim ou não começa com verbo: Is the pump ready? Do you work here? Mas quando você quer uma informação de verdade, a pergunta começa com uma palavra WH: what (o quê), where (onde), when (quando), who (quem), why (por que), whose (de quem) e how (como). Depois da palavra WH vem o auxiliar ou o verbo to be, depois o sujeito e depois o resto: Where is the decanter? What do you do? When does the shift start? = Quando o turno começa? Essa é a ordem normal quando who/what não é o sujeito e é o que mais diferencia o inglês do português, onde dizemos “onde fica o decanter?” sem inverter nada. Em inglês, se você esquecer a inversão, a frase soa errada na hora: Where the decanter is? não funciona como pergunta normal.",
   "O how é o mais flexível de todos, porque ele combina com outras palavras e cria perguntas novas. How old pergunta idade: How old are you? How much pergunta preço ou quantidade incontável: How much is this sensor? How many pergunta quantidade contável: How many pumps are there? How often pergunta frequência: How often do you check the vibration? E what também combina: What time is it? What color is the motor? (De que cor é o motor?) What kind of oil do you use? (Que tipo de óleo você usa?) Repare que depois de how much e how many o nome vem colado: how many bearings, how much oil. Decorar essas combinações como blocos prontos acelera muito a conversa no trabalho."
  ],
  "quando": {
   "intro": "Use what para coisas e ações, where para lugar, when para tempo, who para pessoa, why para motivo, whose para dono e how para modo, idade, preço e quantidade. A resposta de why quase sempre começa com because, porque.",
   "sinais": [
    "what = o quê / qual",
    "where = onde, when = quando",
    "who = quem, whose = de quem",
    "why = por que → because = porque",
    "how old / how much / how many / how often"
   ]
  },
  "como": {
   "formula": "PALAVRA WH + AUXILIAR/TO BE + SUJEITO + RESTO?",
   "linhas": [
    [
     "Com to be",
     "WH + am/is/are + sujeito",
     "Where is the workshop?",
     "Onde fica a oficina?"
    ],
    [
     "Com do/does",
     "WH + do/does + sujeito + verbo",
     "What do you check first?",
     "O que você verifica primeiro?"
    ],
    [
     "Com can (prévia; can a fundo no item 19)",
     "WH + can + sujeito + verbo",
     "When can we stop the decanter?",
     "Quando podemos parar o decanter?"
    ],
    [
     "Quantidade",
     "How many/much + nome + auxiliar",
     "How much oil does it use?",
     "Quanto óleo ele usa?"
    ]
   ],
   "notas": [
    "O verbo principal volta à forma base depois de does: What does he do? Nunca What does he does?",
    "Whose pergunta o dono e vem antes do nome: Whose tool is this? A resposta usa possessivo: It’s mine (é meu/minha), It’s hers (é dela) (prévia; possessivos absolutos a fundo no item 26).",
    "What time pergunta a hora exata: What time does the shift start? At six."
   ]
  },
  "exemplos": [
   [
    "What is your name and where are you from?",
    "Qual é o seu nome e de onde você é?"
   ],
   [
    "When is your birthday?",
    "Quando é o seu aniversário?"
   ],
   [
    "Who is that man near the door?",
    "Quem é aquele homem perto da porta?"
   ],
   [
    "Why are you tired today? Because I worked all night.",
    "Por que você está cansado hoje? Porque trabalhei a noite toda."
   ],
   [
    "How old is your daughter?",
    "Quantos anos tem a sua filha?"
   ],
   [
    "What time does the bus leave?",
    "A que horas o ônibus sai?"
   ],
   [
    "Where do you keep the spare bearings?",
    "Onde você guarda os rolamentos sobressalentes?"
   ],
   [
    "How many people work in this plant?",
    "Quantas pessoas trabalham nesta planta?"
   ],
   [
    "Whose report is this? It’s her report.",
    "De quem é este relatório? É o relatório dela."
   ],
   [
    "Why is the vibration high? Because the bearing is damaged.",
    "Por que a vibração está alta? Porque o rolamento está danificado."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: what e which, who e whose",
   "texto": "What e which os dois podem ser “qual”, mas which é para escolher entre opções que você já conhece: Which pump is yours, this one or that one? What é aberto, sem lista: What is your job? Na prática do dia a dia, what resolve quase tudo. Já who e whose são diferentes no som e no sentido: who pergunta quem é a pessoa, Who is he?; whose pergunta de quem é a coisa, Whose wrench is this? Se a resposta é um nome de pessoa, era who. Se a resposta é mine, his, hers ou o nome do dono, era whose.",
   "pares": [
    [
     "Who is the new supervisor?",
     "Quem é o novo supervisor?"
    ],
    [
     "Whose helmet is on the table?",
     "De quem é o capacete sobre a mesa?"
    ]
   ]
  },
  "erros": [
   [
    "Where you work?",
    "Where do you work?",
    "Pergunta com WH precisa do auxiliar do antes do sujeito: Where do you work?"
   ],
   [
    "How many years have you?",
    "How old are you?",
    "Para idade, a forma natural é how old com to be: How old are you? (How many years do you have? é gramatical, mas soa como pergunta literal por quantidade de anos, não por idade.)"
   ],
   [
    "Why the motor is hot?",
    "Why is the motor hot?",
    "Depois do why, o verbo to be vem antes do sujeito: Why is the motor hot?"
   ]
  ],
  "resumo": [
   "Ordem normal: palavra WH + auxiliar/to be + sujeito + resto. (Se who/what — ou how many + nome — é o sujeito, sem auxiliar: Who checks the oil? How many people work here?).",
   "What o quê, where onde, when quando, who quem, why por que, whose de quem.",
   "How old idade, how much preço/incontável, how many contável, how often frequência.",
   "What time pergunta a hora; a resposta de why quase sempre começa com because.",
   "Depois de does, o verbo fica na forma base, sem -s."
  ],
  "treino": [
   [
    "Monte a pergunta: where / the spare parts / are",
    "Where are the spare parts? Depois do where vem o are e depois o sujeito."
   ],
   [
    "Complete: ___ helmet is this? (de quem)",
    "Whose helmet is this? Whose vem antes do nome e pergunta o dono da coisa."
   ],
   [
    "Monte a pergunta: how often / you / check the oil",
    "How often do you check the oil? How often pede o auxiliar do antes do sujeito."
   ]
  ]
 },
 {
  "id": "g24",
  "n": 10,
  "nivel": "A1",
  "titulo": "Imperativo, let’s e pedidos educados",
  "subtitulo": "Dar ordens, fazer convites e pedir as coisas sem soar grosseiro.",
  "objetivo": "Depois desta lição você vai dar instruções claras, convidar alguém para fazer algo junto e pedir favores com educação, no nível certo para cada situação.",
  "ideia": [
   "O imperativo é a forma das ordens, instruções e avisos: Close the door. Check the oil level. Stop the machine. Ele é simples porque usa só o verbo na forma base, sem sujeito: o you fica escondido, mas todo mundo entende que a ordem é para quem está ouvindo. Na negativa, entra o don’t na frente: Don’t touch the hot motor. Don’t run in the plant. É a linguagem dos manuais, das placas de segurança e das instruções de trabalho, então você vai ler imperativo o tempo todo: Wear gloves. Keep the area clean. Turn off the power before maintenance. Sozinho, o imperativo pode soar seco ou grosseiro com pessoas, e é aí que entra o please, no começo ou no fim da frase: Please wait here. Open the valve, please.",
   "Para convidar alguém a fazer algo junto com você, use let’s, que é let us contraído: Let’s check the vibration now. Let’s have lunch. Na negativa, let’s not: Let’s not stop the decanter today. Já para pedir algo para você mesmo, o inglês tem uma escada de educação. Can I...? é direto e normal entre colegas: Can I use your wrench? Could I...? é um degrau mais educado: Could I use your phone? E would like é a forma educada de querer: I would like some water, que na fala vira I’d like. Para oferecer, Would you like...? é o padrão: Would you like some coffee? Repare: would like pede nome ou verbo com to: I’d like a coffee. I’d like to check the bearing."
  ],
  "quando": {
   "intro": "Use o imperativo para instruções, segurança e pedidos rápidos com please. Use let’s para proposta em grupo, incluindo você. Use can I para pedido normal, could I para pedido mais educado e would like para querer e oferecer com educação.",
   "sinais": [
    "Verbo base = ordem/instrução: Stop. Check the level.",
    "Don’t + verbo = proibição: Don’t touch it.",
    "Let’s + verbo = vamos fazer juntos",
    "Can I / Could I + verbo? = posso...?",
    "I’d like + nome / to + verbo = eu gostaria"
   ]
  },
  "como": {
   "formula": "VERBO BASE (+ PLEASE)  •  LET’S + VERBO  •  CAN/COULD I + VERBO?",
   "linhas": [
    [
     "Ordem/instrução",
     "verbo base + resto",
     "Check the temperature every hour.",
     "Verifique a temperatura toda hora."
    ],
    [
     "Proibição",
     "don’t + verbo base",
     "Don’t open the valve now.",
     "Não abra a válvula agora."
    ],
    [
     "Convite",
     "let’s + verbo base",
     "Let’s measure the vibration together.",
     "Vamos medir a vibração juntos."
    ],
    [
     "Pedido educado",
     "could I + verbo / I’d like + nome",
     "Could I borrow your wrench, please?",
     "Você poderia me emprestar sua chave, por favor?"
    ]
   ],
   "notas": [
    "Please no fim da frase amacia a ordem: Wait a minute, please. Com please no começo, normalmente não vai vírgula: Please wait here.",
    "Would like nunca vai com verbo direto: I’d like to go, nunca I’d like go. E a contração é I’d, não I’would.",
    "Para pedir que outra pessoa faça algo, could you é mais educado que can you: Could you help me with this motor?"
   ]
  },
  "exemplos": [
   [
    "Please sit down and wait a moment.",
    "Por favor, sente-se e espere um momento."
   ],
   [
    "Don’t run near the machines.",
    "Não corra perto das máquinas."
   ],
   [
    "Let’s go to the supermarket together.",
    "Vamos ao supermercado juntos."
   ],
   [
    "Can I have a glass of water, please?",
    "Posso pedir um copo de água, por favor?"
   ],
   [
    "I’d like a coffee with milk, please.",
    "Eu gostaria de um café com leite, por favor."
   ],
   [
    "Turn off the motor before you open the cover.",
    "Desligue o motor antes de abrir a tampa."
   ],
   [
    "Let’s check the alignment before the test.",
    "Vamos verificar o alinhamento antes do teste."
   ],
   [
    "Could you pass me the torque wrench?",
    "Você poderia me passar a chave de torque?"
   ],
   [
    "Don’t start the decanter without oil.",
    "Não ligue o decanter sem óleo."
   ],
   [
    "I’d like to see the vibration report, please.",
    "Eu gostaria de ver o relatório de vibração, por favor."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: let’s e let me",
   "texto": "Let’s inclui quem fala e quem ouve: Let’s start, vamos começar, nós dois. Let me é só você pedindo licença para fazer algo: Let me check the bearing, deixa eu verificar o rolamento. Trocar os dois muda o sentido da frase inteira. Outro cuidado é com would like e like: I like coffee é gosto de café em geral; I’d like a coffee é quero um café agora, neste momento. No restaurante e no trabalho, para dizer o que você quer com educação, would like é a escolha segura. Dizer I want a coffee não está errado na gramática, mas soa exigente; I’d like resolve com educação.",
   "pares": [
    [
     "Let’s stop the pump and check the seal.",
     "Vamos parar a bomba e verificar o selo."
    ],
    [
     "Let me stop the pump first.",
     "Deixa eu parar a bomba primeiro."
    ]
   ]
  },
  "erros": [
   [
    "You don’t touch the motor!",
    "Don’t touch the motor!",
    "Na proibição neutra, o imperativo negativo começa com don’t, sem o you na frente (com you, soa enfático e confrontativo)."
   ],
   [
    "Let’s to check the oil.",
    "Let’s check the oil.",
    "Depois de let’s, o verbo vai direto na forma base, sem to."
   ],
   [
    "I would like check the report.",
    "I’d like to check the report.",
    "Would like pede to antes do verbo: I’d like to check."
   ]
  ],
  "resumo": [
   "Imperativo é só o verbo base, sem sujeito: Check the level.",
   "Negativa com don’t: Don’t touch it. Please amacia a ordem.",
   "Let’s + verbo convida o grupo, incluindo você.",
   "Can I é pedido normal; could I é mais educado.",
   "I’d like + nome ou to + verbo é o querer educado; Would you like...? oferece."
  ],
  "treino": [
   [
    "Transforme em proibição: Touch the hot pipe.",
    "Don’t touch the hot pipe. A proibição usa don’t + verbo base."
   ],
   [
    "Complete o convite: ___ measure the vibration together. (vamos)",
    "Let’s measure the vibration together. Let’s propõe fazer junto."
   ],
   [
    "Peça com educação, usando would like: I want some water.",
    "I’d like some water, please. (Também vale a forma cheia: I would like some water, please.) Would like é a forma educada de querer."
   ]
  ]
 },
 {
  "id": "g25",
  "n": 11,
  "nivel": "A1",
  "titulo": "Advérbios de frequência e ordem das palavras",
  "subtitulo": "Always, usually, sometimes, never: dizer com que frequência e montar a frase na ordem certa.",
  "objetivo": "Depois desta lição você vai dizer com que frequência faz as coisas e montar frases completas na ordem natural do inglês, sem traduzir palavra por palavra.",
  "ideia": [
   "Advérbio de frequência responde à pergunta “com que frequência?”: always (sempre, 100%), usually (geralmente), often (frequentemente), sometimes (às vezes), rarely (raramente) e never (nunca, 0%). A posição deles é o que mais confunde, porque é diferente do português. Com verbo comum, o advérbio vem antes do verbo: I always check the oil. She usually arrives early. Com o verbo to be, ele vem depois: He is always late. The motor is never quiet. Guarde a regra assim: antes do verbo comum, depois do to be. Sometimes é mais livre e pode abrir a frase: Sometimes we work on Saturdays. = Às vezes trabalhamos aos sábados. E never já é negativo sozinho: I never work on Sundays, sem don’t junto.",
   "Além dos advérbios, existem as expressões de frequência: every day, every week, once a week (uma vez por semana), twice a month (duas vezes por mês), three times a year. Essas vão normalmente no fim da frase: We measure the vibration twice a month. E isso liga com a ordem geral da frase em inglês, que é bem rígida: sujeito + verbo + objeto + lugar + tempo. I check the bearing in the plant every Monday. Primeiro quem, depois a ação, depois o quê, depois onde e por último quando. Em português a gente mistura tudo e continua certo; em inglês, trocar a ordem deixa a frase estranha ou errada. Lugar antes de tempo é a parte que brasileiro mais inverte."
  ],
  "quando": {
   "intro": "Use os advérbios para rotina e hábito, junto com o presente simples. Use every day, once/twice a week e expressões parecidas no fim da frase para deixar a frequência exata, como em plano de manutenção.",
   "sinais": [
    "always 100% → usually → often → sometimes → rarely → never 0%",
    "antes do verbo comum: I often check...",
    "depois do to be: She is often late",
    "every day / once a week / twice a month no fim",
    "ordem: sujeito + verbo + objeto + lugar + tempo"
   ]
  },
  "como": {
   "formula": "SUJEITO + ADVÉRBIO + VERBO + OBJETO + LUGAR + TEMPO",
   "linhas": [
    [
     "Com verbo comum",
     "sujeito + advérbio + verbo",
     "We usually start at six.",
     "Nós geralmente começamos às seis."
    ],
    [
     "Com to be",
     "sujeito + am/is/are + advérbio",
     "He is always on time.",
     "Ele é sempre pontual."
    ],
    [
     "Frequência exata",
     "frase completa + once/twice a week",
     "I check the decanter twice a week.",
     "Eu verifico o decanter duas vezes por semana."
    ],
    [
     "Ordem completa",
     "sujeito + verbo + objeto + lugar + tempo",
     "She reads the report in the office every morning.",
     "Ela lê o relatório no escritório toda manhã."
    ]
   ],
   "notas": [
    "Never não combina com don’t: diga I never smoke, nunca I don’t never smoke.",
    "Every day separado é “todo dia”; everyday junto é adjetivo, como em everyday clothes, roupa do dia a dia.",
    "Sometimes pode ir no começo, no meio ou no fim: Sometimes I walk to work. I walk to work sometimes. Often e usually também podem fechar frase curta: I check the oil often."
   ]
  },
  "exemplos": [
   [
    "I always have breakfast at home.",
    "Eu sempre tomo café da manhã em casa."
   ],
   [
    "She usually goes to work by bus.",
    "Ela geralmente vai para o trabalho de ônibus."
   ],
   [
    "We sometimes watch TV at night.",
    "Nós às vezes assistimos à TV à noite."
   ],
   [
    "He is never late for school.",
    "Ele nunca chega atrasado à escola."
   ],
   [
    "My children play soccer every Saturday.",
    "Meus filhos jogam futebol todo sábado."
   ],
   [
    "We measure the vibration once a month.",
    "Nós medimos a vibração uma vez por mês."
   ],
   [
    "The technician always wears gloves and glasses.",
    "O técnico sempre usa luvas e óculos."
   ],
   [
    "This pump often makes a strange noise.",
    "Esta bomba frequentemente faz um barulho estranho."
   ],
   [
    "They rarely stop the decanter on weekends.",
    "Eles raramente param o decanter nos fins de semana."
   ],
   [
    "I check the oil level in the plant every morning.",
    "Eu verifico o nível de óleo na planta toda manhã."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: a posição do advérbio",
   "texto": "Em português, “eu verifico sempre o óleo” e “eu sempre verifico o óleo” funcionam os dois. Em inglês, com verbo comum, o advérbio de frequência fica antes do verbo: I always check the oil. Colocar depois do objeto, I check the oil always, é incomum e enfático; o normal é antes do verbo. A exceção é o to be, onde o advérbio vem depois: The bearing is always hot. A ordem mais comum é lugar antes de tempo: I check the pump in the plant every day. Tempo antes de lugar também aparece, principalmente com expressões curtas: I check the pump every day in the plant.",
   "pares": [
    [
     "She is usually in the office at eight.",
     "Ela geralmente está no escritório às oito."
    ],
    [
     "She usually arrives at the office at eight.",
     "Ela geralmente chega ao escritório às oito."
    ]
   ]
  },
  "erros": [
   [
    "I check always the oil level.",
    "I always check the oil level.",
    "Com verbo comum, o advérbio vem antes do verbo: always check."
   ],
   [
    "He always is late. (sem ênfase no is)",
    "He is always late.",
    "Com to be, o advérbio vem depois: is always."
   ],
   [
    "I don’t never work on Sundays.",
    "I never work on Sundays.",
    "Never já nega a frase sozinho; não use don’t junto com ele."
   ]
  ],
  "resumo": [
   "Always, usually, often, sometimes, rarely, never: do sempre ao nunca.",
   "Antes do verbo comum; depois do to be. Sometimes pode abrir, ficar no meio ou fechar a frase, e often/usually também podem fechar frase curta: I check the oil often.",
   "Every day e once/twice a week vão normalmente no fim da frase.",
   "Ordem da frase: sujeito + verbo + objeto + lugar + tempo.",
   "Ordem mais comum: lugar antes de tempo: in the plant every day."
  ],
  "treino": [
   [
    "Coloque o advérbio: I check the bearing. (always)",
    "I always check the bearing. Com verbo comum, always vem antes do verbo."
   ],
   [
    "Coloque o advérbio: The motor is hot. (usually)",
    "The motor is usually hot. Com to be, usually vem depois do is."
   ],
   [
    "Ordene: every Monday / in the plant / we / the vibration / measure",
    "We measure the vibration in the plant every Monday. Sujeito, verbo, objeto, lugar e tempo."
   ]
  ]
 },
 {
  "id": "g26",
  "n": 12,
  "nivel": "A1",
  "titulo": "Adjetivos, have/have got e o possessivo com ’s",
  "subtitulo": "Descrever máquinas e pessoas, falar do que você tem e dizer de quem é cada coisa.",
  "objetivo": "Depois desta lição você vai descrever equipamentos com adjetivos na posição certa, usar have e have got e montar o possessivo com apóstrofo s.",
  "ideia": [
   "Adjetivo é a palavra que descreve: big, small, hot, noisy, new, damaged. Em português ele costuma vir depois do nome: motor grande, bomba nova. Em inglês é o contrário: o adjetivo vem antes do nome: big motor, new pump, damaged bearing. E ele nunca muda para o plural: two big motors, nunca bigs motors. Quando vários adjetivos aparecem juntos, existe uma ordem natural que o nativo segue sem pensar: opinião, tamanho, idade, forma, cor, origem, material e tipo. A nice big old red Brazilian machine soa certo; a red big nice machine soa estranho. Você não precisa decorar a lista inteira agora: no dia a dia, dois adjetivos já resolvem quase tudo, e o mais importante é não colocar o adjetivo depois do nome.",
   "Para falar de posse, o inglês tem have e have got, que significam a mesma coisa: I have a car. I’ve got a car. Have got é muito comum na fala, principalmente no inglês britânico, e forma pergunta e negativa sem do: Have you got a wrench? I haven’t got time. Já have usa do: Do you have a wrench? I don’t have time. Os dois estão certos; escolha um e seja consistente. Cuidado: neste uso de posse e estado, have got não serve para falar de ação ou rotina: I have lunch, nunca I’ve got lunch no sentido de almoçar. Atenção a outra estrutura: have got to + verbo é obrigação (prévia; obrigação a fundo nos itens 19 e 45; a forma have got to volta em nota no item 45): I’ve got to check the seal, tenho que verificar o selo. E para dizer de quem é uma coisa, usa-se o ’s depois do dono: the supervisor’s report, Ana’s tool, the decanter’s motor. Se o dono já termina em s no plural, vai só o apóstrofo: the technicians' room."
  ],
  "quando": {
   "intro": "Use adjetivo antes do nome para descrever e depois do to be para afirmar: The motor is big. Use have ou have got para posse, família e características: She has two children. Use o ’s para dono pessoa, animal e também máquina e empresa no uso comum.",
   "sinais": [
    "adjetivo + nome: a new pump, hot oil",
    "ordem (resumida): opinião, tamanho, idade, forma, cor, origem, material, tipo",
    "have / has + nome: He has a car",
    "have got / has got na fala: I’ve got a car",
    "dono + ’s + coisa: Ana’s tool, the motor’s noise"
   ]
  },
  "como": {
   "formula": "ADJETIVO + NOME  •  SUJEITO + HAVE/HAS (GOT) + NOME  •  DONO + 'S + COISA",
   "linhas": [
    [
     "Descrição",
     "adjetivo(s) + nome",
     "It is a big old motor.",
     "É um motor grande e antigo."
    ],
    [
     "Posse com have",
     "sujeito + have/has + nome",
     "She has two spare bearings.",
     "Ela tem dois rolamentos sobressalentes."
    ],
    [
     "Posse com have got",
     "sujeito + have/has got + nome",
     "We’ve got a problem with the seal.",
     "Nós temos um problema com o selo."
    ],
    [
     "Possessivo ’s",
     "dono + ’s + coisa",
     "The supervisor’s office is upstairs.",
     "O escritório do supervisor fica no andar de cima."
    ]
   ],
   "notas": [
    "Adjetivo não tem plural nem gênero: a red pump, two red pumps. Nunca reds pumps.",
    "He, she e it usam has: The decanter has a new motor. I, you, we e they usam have.",
    "Não confunda o ’s de posse com o ’s de is: Ana’s tool é a ferramenta da Ana; Ana’s here é Ana está aqui."
   ]
  },
  "exemplos": [
   [
    "My house is small but comfortable.",
    "Minha casa é pequena, mas confortável."
   ],
   [
    "She has a beautiful red car.",
    "Ela tem um carro vermelho bonito."
   ],
   [
    "I’ve got two children and a dog.",
    "Eu tenho dois filhos e um cachorro."
   ],
   [
    "My mother’s name is Maria.",
    "O nome da minha mãe é Maria."
   ],
   [
    "This is a new high-speed motor.",
    "Este é um motor novo de alta velocidade."
   ],
   [
    "The decanter’s vibration is high today.",
    "A vibração do decanter está alta hoje."
   ],
   [
    "Have you got a torque wrench?",
    "Você tem uma chave de torque?"
   ],
   [
    "The bearing has a damaged seal.",
    "O rolamento tem um selo danificado."
   ],
   [
    "That is the technician’s helmet.",
    "Aquele é o capacete do técnico."
   ],
   [
    "We’ve got a lot of work this week.",
    "Nós temos muito trabalho esta semana."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: have e have got",
   "texto": "Have e have got dizem a mesma coisa para posse, mas montam a pergunta de jeitos diferentes. Com have, entra o do: Do you have a spare seal? Com have got, o have vai para a frente: Have you got a spare seal? Misturar os dois, Do you have got...?, está errado. Outro limite: have got só serve para posse e estado presente. Para rotina e ação, é have sozinho: I have breakfast at six. We have a meeting on Mondays. E no passado, o got desaparece: I had a car, nunca I had got a car no sentido simples de posse passada.",
   "pares": [
    [
     "Do you have a spare bearing?",
     "Você tem um rolamento sobressalente?"
    ],
    [
     "Have you got a spare bearing?",
     "Você tem um rolamento sobressalente?"
    ]
   ]
  },
  "erros": [
   [
    "The motor big is noisy.",
    "The big motor is noisy.",
    "O adjetivo vem antes do nome: big motor, não motor big."
   ],
   [
    "She have a new tool.",
    "She has a new tool.",
    "Com she, he e it, o have vira has."
   ],
   [
    "This is report of the supervisor.",
    "This is the supervisor’s report.",
    "Para dizer de quem é, o dono vem antes da coisa com ’s: the supervisor’s report. (Supervisor report, sem ’s, existe como nome do tipo de documento, como vibration report; não é a forma de dizer o relatório dele. E a report of the supervisor’s, com a, é outra estrutura: um dos relatórios dele.)"
   ]
  ],
  "resumo": [
   "Adjetivo antes do nome e sem plural: two big motors.",
   "Ordem natural: opinião, tamanho, idade, forma, cor, origem, material, tipo.",
   "Have e have got significam ter; has para he, she e it.",
   "Pergunta: Do you have...? ou Have you got...?, nunca os dois juntos.",
   "Dono + ’s + coisa: Ana’s tool, the decanter’s motor."
  ],
  "treino": [
   [
    "Ordene: motor / big / a / old",
    "A big old motor. Tamanho vem antes de idade, e os dois antes do nome."
   ],
   [
    "Complete: The pump ___ a new seal. (have / has)",
    "The pump has a new seal. Pump é it, então o verbo é has."
   ],
   [
    "Monte o possessivo: the tool of Carlos",
    "Carlos’s tool (também se escreve Carlos’ tool). Dono + ’s + coisa: a ferramenta do Carlos."
   ]
  ]
 },
 {
  "id": "g27",
  "n": 13,
  "nivel": "A1",
  "titulo": "Preposições básicas de lugar e tempo",
  "subtitulo": "In, on, at, under, behind: dizer onde as coisas estão e quando as coisas acontecem.",
  "objetivo": "Depois desta lição você vai localizar ferramentas, máquinas e pessoas e falar de horários, dias e períodos sem trocar in, on e at.",
  "ideia": [
   "Preposição de lugar mostra a posição de uma coisa em relação a outra. As básicas são: in (dentro), on (sobre, em cima de uma superfície), at (em um ponto), under (embaixo), behind (atrás), in front of (na frente de), next to (ao lado de), between (entre dois), near (perto) e above (acima, sem tocar). The wrench is in the box. The report is on the table. The sensor is under the motor. The pump is next to the decanter. Repare que várias são blocos fixos: in front of e next to andam sempre juntos, não separe. E at aparece em pontos e lugares como função: at the door, at work, at home, at the plant quando você fala do local como ponto de referência.",
   "As mesmas in, on e at organizam o tempo, e a lógica é do maior para o menor. In vai com períodos longos: in the morning, in June, in 2026, in summer. On vai com dias e datas: on Monday, on my birthday, on December 21st. At vai com hora exata e momentos pontuais: at six, at noon, at night, at the weekend no inglês britânico. Guarde a escada: in para o período, on para o dia, at para a hora. E from...to marca começo e fim: from Monday to Friday, from six to two, o turno das seis às duas. Com today (hoje), tomorrow (amanhã), tonight (hoje à noite) e yesterday (ontem) como marco de tempo, não use in, on nem at: See you tomorrow, nunca in tomorrow. (By tomorrow, até amanhã como prazo, e until tomorrow, até amanhã como duração, existem)."
  ],
  "quando": {
   "intro": "Use in para dentro e períodos, on para superfície e dias, at para ponto e hora. Use under, behind, next to e between para posição exata na planta, e from...to para turno, horário de funcionamento e período de trabalho.",
   "sinais": [
    "in the box / in the morning / in June",
    "on the table / on Monday / on December 21st",
    "at the door / at six / at night",
    "under, behind, next to, between, in front of",
    "from six to two = das seis às duas"
   ]
  },
  "como": {
   "formula": "IN + PERÍODO  •  ON + DIA  •  AT + HORA/PONTO",
   "linhas": [
    [
     "Lugar",
     "in/on/at/under/next to + lugar",
     "The tools are in the box, next to the motor.",
     "As ferramentas estão na caixa, ao lado do motor."
    ],
    [
     "Período",
     "in + morning/month/year",
     "We check the plant in the morning.",
     "Nós verificamos a planta de manhã."
    ],
    [
     "Dia",
     "on + dia da semana/data",
     "The meeting is on Friday.",
     "A reunião é na sexta-feira."
    ],
    [
     "Hora",
     "at + hora / from...to",
     "The shift is from six to two.",
     "O turno é das seis às duas."
    ]
   ],
   "notas": [
    "At home, at work e at school não levam the: I am at work, nunca at the work nesse sentido.",
    "In the morning, in the afternoon e in the evening, mas at night. Essa é exceção decorada.",
    "Between liga itens separados, dois ou mais: between the pump and the decanter; choose between three seals = escolha entre três selos. Among é o meio de um grupo sem separar os itens: The sensor is among the pumps. = O sensor está entre as bombas."
   ]
  },
  "exemplos": [
   [
    "My keys are on the table, next to the phone.",
    "Minhas chaves estão sobre a mesa, ao lado do telefone."
   ],
   [
    "We have lunch at noon every day.",
    "Nós almoçamos ao meio-dia todo dia."
   ],
   [
    "Her birthday is in June.",
    "O aniversário dela é em junho."
   ],
   [
    "The children are at school in the morning.",
    "As crianças estão na escola de manhã."
   ],
   [
    "See you on Monday at eight.",
    "Vejo você na segunda-feira às oito."
   ],
   [
    "The sensor is under the motor, behind the cover.",
    "O sensor está embaixo do motor, atrás da tampa."
   ],
   [
    "There is a leak between the pump and the valve.",
    "Há um vazamento entre a bomba e a válvula."
   ],
   [
    "The decanter works from Monday to Saturday.",
    "O decanter funciona de segunda a sábado."
   ],
   [
    "Put the report in the drawer, please.",
    "Coloque o relatório na gaveta, por favor."
   ],
   [
    "The vibration is high at night and low in the morning.",
    "A vibração fica alta à noite e baixa de manhã."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: in, on e at no tempo",
   "texto": "O erro clássico é usar in para tudo, copiando o “em” do português: in Monday, in six o’clock. Em inglês, cada tamanho de tempo tem sua preposição. Pense num zoom: in é a foto aberta, o mês, o ano, a parte do dia. On é o dia marcado no calendário. At é o ponteiro do relógio. In December, on December 21st, at six. Se você decorar essa escada, resolve quase todas as frases de horário e agenda. E lembre que today, tomorrow, tonight e yesterday andam sozinhos, sem in/on/at: We stop the machine tomorrow.",
   "pares": [
    [
     "The test is on Friday.",
     "O teste é na sexta-feira."
    ],
    [
     "The test is at nine on Friday.",
     "O teste é às nove da sexta-feira."
    ]
   ]
  },
  "erros": [
   [
    "The meeting is in Monday.",
    "The meeting is on Monday.",
    "Dia da semana pede on: on Monday, on Friday."
   ],
   [
    "I start work at the morning.",
    "I start work in the morning.",
    "Parte do dia pede in: in the morning. At é para hora exata."
   ],
   [
    "The wrench is in the table.",
    "The wrench is on the table.",
    "Sobre uma superfície é on. In seria dentro da mesa."
   ]
  ],
  "resumo": [
   "Lugar: in dentro, on sobre, at ponto, under embaixo, next to ao lado.",
   "Tempo: in período, on dia, at hora.",
   "In the morning, mas at night; at home e at work sem the.",
   "From...to marca começo e fim: from six to two.",
   "Today, tomorrow e yesterday não levam in/on/at."
  ],
  "treino": [
   [
    "Complete: The shift starts ___ six. (in / on / at)",
    "The shift starts at six. Hora exata pede at."
   ],
   [
    "Complete: We measure the vibration ___ Mondays.",
    "We measure the vibration on Mondays. Dia da semana pede on."
   ],
   [
    "Complete: The spare seal is ___ the box, ___ the shelf. (dentro / sobre)",
    "The spare seal is in the box, on the shelf. In para dentro, on para sobre a superfície."
   ]
  ]
 },
 {
  "checklist": [
   "Você já consegue usar I, you, he, she, it, we e they antes do verbo, e me, you, him, her, it, us e them depois dele.",
   "Você já consegue usar am, is e are para profissão, idade, estado e lugar, inclusive contrações, negativa, pergunta e resposta curta, e apresentar-se com My name is… / I am from…, inclusive The motor is hot.",
   "Você já consegue escolher a, an, the ou nenhum artigo, sem colocar the em conceito geral, e reconhecer the nomeando a classe (The decanter is a type of centrifuge).",
   "Você já consegue falar da rotina no presente simples, com -s em he, she e it: She checks the oil.",
   "Você já consegue perguntar e negar com do e does, sem -s depois deles: Does it work? It doesn’t.",
   "Você já consegue usar there is e there are, this e these, that e those, e os possessivos my, your, his, her, its, our e their.",
   "Você já consegue fazer plural, usar some e any, escolher much para incontável e many para contável, e usar a lot of e no + nome (nenhum).",
   "Você já consegue perguntar com what, where, when, who, how, how old, how much, how many e how often, e reconhecer which para escolha entre opções.",
   "Você já consegue dar instrução no imperativo, convidar com let’s, pedir com can I, could I e would like, e reconhecer let me para pedir licença.",
   "Você já consegue usar always, usually, often, sometimes, rarely e never no lugar certo, once/twice a week no fim, a ordem sujeito + verbo + objeto + lugar + tempo, e adjetivo antes do nome, na ordem certa dos adjetivos, e reconhecer everyday (do dia a dia) × every day (todo dia).",
   "Você já consegue usar have e have got (pergunta com do ou com have na frente), o ’s de posse e in, on, at de lugar e tempo.",
   "Você já consegue perguntar why e whose, fazer plurais irregulares como men, children e teeth, e usar under, behind, next to, between, in front of e from...to para posição e intervalo, e reconhecer near, above e among."
  ],
  "id": "rev-a1",
  "ideia": [
   "Esta revisão junta os pontos-chave do A1 num lugar só. Primeiro leia o checklist (lista de conferência) com calma e marque mentalmente o que já sai sem pensar e o que ainda trava. Depois faça o teste sem olhar as respostas: são 12 perguntas que misturam completar, escolher, corrigir e montar frase, do mesmo jeito que os temas aparecem misturados numa conversa de verdade. Se errar uma pergunta, volte à lição daquele tema, releia o resumo dela e refaça só aquela pergunta no dia seguinte. Nas linhas do checklist com vários assuntos, confira assunto por assunto: só marque a linha inteira quando todos saírem sem travar.",
   "Não tente decorar a resposta; tente enxergar o molde. Quase todo o A1 é molde fixo: sujeito mais verbo, do ou does na pergunta, a ou an para coisa nova, the para coisa conhecida. Quando o molde fica automático, você ganha tempo para pensar no vocabulário da manutenção, que é onde a conversa de verdade acontece. Faça a revisão em voz alta, como se estivesse falando com um colega na planta."
  ],
  "nivel": "A1",
  "objetivo": "Depois desta revisão você vai conferir, num teste só, uma amostra dos pontos-chave do A1: apresentar-se, falar da rotina, perguntar e descrever a planta.",
  "resumo": [
   "Na afirmação, sujeito visível: I work, she checks, it works, com -s em he, she e it. No imperativo, o sujeito some: Check the level.",
   "Pergunta e negativa de rotina usam do ou does, e o verbo volta à forma base.",
   "A ou an para coisa nova, the para conhecida, nada para conceito geral.",
   "There is para um ou incontável, there are para vários; much incontável, many contável.",
   "Always depois do to be e antes do verbo comum; adjetivo antes do nome."
  ],
  "subtitulo": "Pronomes, to be, presente simples, perguntas e as bases para falar de você e da máquina.",
  "tipo": "revisao",
  "titulo": "Revisão e teste do nível A1",
  "treino": [
   [
    "Complete com pronomes: Maria is my sister. ___ is a technician and I call ___ every week.",
    "She is a technician and I call her every week. She é sujeito, antes do verbo; her é objeto, depois de call."
   ],
   [
    "Complete com a, an ou the: He is ___ engineer. I see ___ pump near him. ___ pump is noisy.",
    "He is an engineer. I see a pump near him. The pump is noisy. An pelo som de vogal, a para coisa nova e the para a bomba já citada."
   ],
   [
    "Complete no presente simples: She ___ (check) the vibration every Monday, and they ___ (work) at night.",
    "She checks the vibration every Monday, and they work at night. Com she o verbo ganha -s; com they, fica na forma base."
   ],
   [
    "Monte a pergunta e a negativa: The decanter works on Sundays.",
    "Does the decanter work on Sundays? The decanter doesn’t work on Sundays. Does e doesn’t pedem o verbo sem -s: work."
   ],
   [
    "Complete com there is/are: ___ two bearings in the box. ___ there any oil in the tank?",
    "There are two bearings in the box. Is there any oil in the tank? Plural pede are; pergunta com any pede Is there."
   ],
   [
    "Escolha: (These / That) tools here are new, and (these / that) motor over there is old.",
    "These tools here are new, and that motor over there is old. These é plural e perto; that é singular e longe."
   ],
   [
    "Complete com much, many ou some: How ___ oil do we need? How ___ bearings are there? I need ___ new seals.",
    "How much oil do we need? How many bearings are there? I need some new seals. Oil é incontável, bearings é contável e some entra na afirmativa."
   ],
   [
    "Monte a pergunta para a resposta Every week: ___ do you check the vibration?",
    "How often do you check the vibration? How often pergunta frequência, e a resposta é every week."
   ],
   [
    "Complete: ___ check the seal together. I ___ like a coffee, please. (convite e pedido educado com would)",
    "Let’s check the seal together. I would like a coffee, please. (Também vale a contração: I’d like a coffee, please.) Let’s convida para fazer junto; would like pede com educação."
   ],
   [
    "Coloque always no lugar certo: He is late. / We check the oil.",
    "He is always late. We always check the oil. Always vem depois do to be e antes do verbo principal."
   ],
   [
    "Complete: ___ you got a wrench? This is Carlos___ tool, and the motor has got a ___ seal. (new)",
    "Have you got a wrench? This is Carlos’s tool (também se escreve Carlos’ tool), and the motor has got a new seal. Have got pergunta posse, ’s mostra dono e o adjetivo new vem antes de seal."
   ],
   [
    "Complete com in, on ou at: The inspection is ___ Monday ___ six o’clock, and the analyzer (analisador) is ___ the table.",
    "The inspection is on Monday at six o’clock, and the analyzer is on the table. Dia pede on, hora pede at e superfície pede on."
   ]
  ],
  "n": 14
 },
 {
  "como": {
   "formula": "SUJEITO + AM / IS / ARE + VERBO-ING",
   "linhas": [
    [
     "Afirmativa",
     "am / is / are + verbo-ing",
     "I am working now.",
     "Eu estou trabalhando agora."
    ],
    [
     "Negativa",
     "am / is / are + not + verbo-ing",
     "The pump is not running now.",
     "A bomba não está funcionando agora."
    ],
    [
     "Pergunta",
     "Am / Is / Are + sujeito + verbo-ing?",
     "Are you checking the vibration?",
     "Você está verificando a vibração?"
    ]
   ],
   "notas": [
    "Regras do ing: na maioria dos verbos, só acrescente ing, como work, working e check, checking. Se o verbo termina em e mudo, tire o e: make vira making, take vira taking. Se termina em consoante, vogal e consoante, com sílaba forte no fim, dobre a última letra, exceto w, x e y: run vira running, stop vira stopping; mas snow vira snowing, fix vira fixing, play vira playing.",
    "Caso especial: verbo terminado em ie troca o ie por y antes do ing: lie vira lying, die vira dying. Verbo terminado em ee mantém as letras: see vira seeing. Essas regrinhas aparecem muito na escrita de relatórios e mensagens.",
    "Verbos sem contínuo: know (saber/conhecer), want (querer), need (precisar), like (gostar), love (amar), understand (entender) e believe (acreditar) descrevem estado, não ação. Diga I know the problem, eu conheço o problema, e I want a new bearing, eu quero um rolamento novo. Não coloque ing nesses verbos no uso comum.",
    "Resposta curta na pergunta: Are you working? Yes, I am. Is the decanter running? No, it is not. Na fala, as formas curtas são muito comuns: I am vira I’m, is not vira isn’t e are not vira aren’t."
   ]
  },
  "confunde": {
   "pares": [
    [
     "I check the motors every Monday.",
     "Eu verifico os motores toda segunda-feira."
    ],
    [
     "I am checking the motor now.",
     "Eu estou verificando o motor agora."
    ]
   ],
   "texto": "Presente simples fala de rotina, hábito e fato geral: I work every day, eu trabalho todos os dias; the pump runs at night, a bomba funciona à noite. Presente contínuo fala do momento ou de plano combinado: I am working now, estou trabalhando agora. A pergunta que decide é simples: isso acontece sempre ou está acontecendo agora? Se for sempre, simples. Se for agora, contínuo. Misturar os dois muda o sentido da frase.",
   "titulo": "Não confunda com: presente simples, que é rotina"
  },
  "erros": [
   [
    "I working now.",
    "I am working now.",
    "Falta o verbo be. O contínuo precisa de am, is ou are antes do verbo com ing."
   ],
   [
    "The machine is runing fast.",
    "The machine is running fast.",
    "Run dobra o n antes do ing: running. Sem dobrar, a escrita fica errada."
   ],
   [
    "I am needing a new seal.",
    "I need a new seal.",
    "Need é verbo de estado e não usa contínuo no uso comum. Use o presente simples."
   ]
  ],
  "exemplos": [
   [
    "I am cooking dinner now.",
    "Eu estou fazendo o jantar agora."
   ],
   [
    "She is talking on the phone.",
    "Ela está falando ao telefone."
   ],
   [
    "We are traveling tomorrow morning.",
    "Nós vamos viajar amanhã de manhã."
   ],
   [
    "Look! The children are playing outside.",
    "Olhe! As crianças estão brincando lá fora."
   ],
   [
    "I am not working today.",
    "Eu não estou trabalhando hoje."
   ],
   [
    "The motor is vibrating a lot now.",
    "O motor está vibrando muito agora."
   ],
   [
    "I am checking the bearing temperature.",
    "Eu estou verificando a temperatura do rolamento."
   ],
   [
    "The decanter is running at full speed.",
    "O decanter está rodando em velocidade máxima."
   ],
   [
    "We are stopping the plant tomorrow for maintenance.",
    "Nós vamos parar a planta amanhã para manutenção."
   ],
   [
    "Are you measuring the vibration now?",
    "Você está medindo a vibração agora?"
   ]
  ],
  "id": "g07",
  "ideia": [
   "O presente contínuo mostra uma ação em andamento, como uma foto do momento: I am working now, eu estou trabalhando agora. Em português, você usa estar mais gerúndio, estou trabalhando, está vibrando. Em inglês, a receita é parecida: o verbo be no presente, am, is ou are, mais o verbo principal com ing no final. Sem o be, a frase fica quebrada. O ing sozinho não faz o tempo verbal; quem marca o presente é o am, is ou are.",
   "Essa estrutura também serve para planos próximos que já estão combinados, com hora ou compromisso marcado: We are stopping the plant tomorrow, nós vamos parar a planta amanhã, já está decidido. Não é uma ideia solta, é um plano fechado. Ao mesmo tempo, nem todo verbo aceita o contínuo. Verbos de estado, como know, saber, want, querer, need, precisar, e like, gostar, normalmente ficam no presente simples, porque não são ações em andamento. Você diz I need a new seal, e não uma forma contínua de need."
  ],
  "n": 15,
  "nivel": "A2",
  "objetivo": "Você vai conseguir dizer o que você e outras pessoas estão fazendo agora, o que a máquina está fazendo neste momento e também falar de planos próximos já combinados, como uma parada marcada para amanhã (introdução; o contraste completo com going to e will vem no item 30).",
  "quando": {
   "intro": "Use o presente contínuo para ação acontecendo agora, ação temporária desta semana e plano próximo já combinado. Palavras como now, right now, today e at the moment são sinais fortes. Se a ação é rotina de sempre, aí não é contínuo, é presente simples, como você viu na lição 4.",
   "sinais": [
    "now, right now e at the moment: acontecendo agora",
    "today e this week para situação temporária",
    "tomorrow e tonight para plano já combinado",
    "look (olhe) e listen (escute), chamando atenção para o momento",
    "para descrever a máquina neste instante: The motor is vibrating"
   ]
  },
  "resumo": [
   "Contínuo é am, is ou are mais verbo com ing.",
   "Serve para agora, situação temporária e plano combinado.",
   "Make vira making, run vira running, lie vira lying.",
   "Know, want e need, no uso comum, ficam no presente simples.",
   "Rotina é presente simples; momento é contínuo."
  ],
  "subtitulo": "Para o que está acontecendo neste momento e para planos já combinados.",
  "titulo": "Presente contínuo · Present Continuous: acontecendo agora",
  "treino": [
   [
    "Complete: The pump ___ running now. Use am, is ou are.",
    "Is. Pump é singular, como he, she ou it, então the pump is running."
   ],
   [
    "Escolha a forma certa: I am make / making a report now.",
    "Making. Make perde o e mudo antes do ing: making."
   ],
   [
    "Qual frase fala de rotina: I work at night ou I am working now?",
    "I work at night. Rotina usa presente simples; a outra frase fala deste momento."
   ]
  ]
 },
 {
  "como": {
   "formula": "SUJEITO + VERBO NO PASSADO / DID + SUJEITO + VERBO BASE?",
   "linhas": [
    [
     "Afirmativa",
     "sujeito + verbo no passado",
     "I worked yesterday.",
     "Eu trabalhei ontem."
    ],
    [
     "Negativa",
     "sujeito + did not + verbo base",
     "We did not stop the plant.",
     "Nós não paramos a planta."
    ],
    [
     "Pergunta",
     "Did + sujeito + verbo base?",
     "Did you change the oil?",
     "Você trocou o óleo?"
    ]
   ],
   "notas": [
    "Regras do ed: na maioria, acrescente ed, como worked e checked. Se termina em e, acrescente só d: change vira changed. Se termina em consoante mais y, o y vira i: try vira tried, study vira studied. Se termina em consoante, vogal e consoante com sílaba forte, dobre a última letra, exceto w, x e y: stop vira stopped; mas snow vira snowed, fix vira fixed, play vira played.",
    "Irregulares essenciais, presente e passado: go e went, ir e foi/fui (went serve para todas as pessoas); see e saw, ver e viu/vi (saw também não muda); take e took, pegar ou levar; break e broke, quebrar; buy e bought, comprar; think e thought, pensar ou achar; give e gave, dar; find e found, encontrar; ring e rang, tocar (o alarme tocou: the alarm rang). Decore esses pares, porque eles aparecem toda hora.",
    "Com did, o verbo volta à base: Did you went está errado; o certo é Did you go? O mesmo na negativa: I did not went está errado; o certo é I did not go. O did já carrega o passado, então o verbo principal fica normal.",
    "Pronúncia do ed: depois de som de t ou d, ouve-se um id curto, como wanted e needed. Nos outros casos, o ed soa como t ou d rápido, como worked e checked. Não pronuncie cada ed como uma sílaba separada em todos os verbos."
   ]
  },
  "confunde": {
   "pares": [
    [
     "We check the decanter every shift.",
     "Nós verificamos o decanter em todo turno, é rotina."
    ],
    [
     "We checked the decanter last shift.",
     "Nós verificamos o decanter no turno passado, já acabou."
    ]
   ],
   "texto": "Presente simples fala do que acontece sempre ou em geral: I work at night, eu trabalho à noite. Passado simples fala de um fato fechado, com tempo definido: I worked last night, eu trabalhei ontem à noite. A palavra de tempo decide: every day e usually pedem presente; yesterday e last week pedem passado. Se você troca o tempo, a pessoa entende outro momento da história, e num relato de falha isso gera confusão séria.",
   "titulo": "Não confunda com: presente simples, que é rotina de hoje"
  },
  "erros": [
   [
    "Did you checked the motor?",
    "Did you check the motor?",
    "Depois de did, o verbo volta à forma base: check, e não checked."
   ],
   [
    "I did not went to the plant.",
    "I did not go to the plant.",
    "Com did not, use a base go. Went só aparece sem o auxiliar did."
   ],
   [
    "The pump stoped at midnight.",
    "The pump stopped at midnight.",
    "Stop dobra o p antes do ed: stopped. É a mesma regra de run e running."
   ]
  ],
  "exemplos": [
   [
    "I visited my family last weekend.",
    "Eu visitei minha família no fim de semana passado."
   ],
   [
    "She bought a new phone yesterday.",
    "Ela comprou um celular novo ontem."
   ],
   [
    "We went to the beach two days ago.",
    "Nós fomos à praia há dois dias."
   ],
   [
    "He did not call me last night.",
    "Ele não me ligou ontem à noite."
   ],
   [
    "Did you see the game yesterday?",
    "Você viu o jogo ontem?"
   ],
   [
    "The bearing failed last night.",
    "O rolamento falhou ontem à noite."
   ],
   [
    "We changed the seal and checked the alignment.",
    "Nós trocamos o selo e verificamos o alinhamento."
   ],
   [
    "The vibration increased after the shutdown.",
    "A vibração aumentou depois da parada."
   ],
   [
    "I found oil under the pump this morning.",
    "Eu encontrei óleo embaixo da bomba esta manhã."
   ],
   [
    "Did the motor stop during the night shift?",
    "O motor parou durante o turno da noite?"
   ]
  ],
  "id": "g08",
  "ideia": [
   "O passado simples conta uma ação que começou e terminou no passado, num momento definido ou entendido: I worked yesterday, eu trabalhei ontem. Não importa se foi ontem ou há dez anos; se acabou num momento fechado, dito ou entendido como referência da história, é passado simples. Em português, ele corresponde a trabalhei, quebrou, troquei, verifiquei. É o tempo de relatar: o rolamento falhou, nós trocamos o selo, a vibração aumentou.",
   "A formação tem dois grupos. Os verbos regulares ganham ed no final: work vira worked, check vira checked. Os irregulares mudam de forma e precisam ser memorizados: go vira went, see vira saw. A boa notícia é a pergunta e a negativa: entra o auxiliar did, e o verbo principal volta para a forma base. Você diz Did you check the motor? e I did not check the motor. O passado fica marcado no did, então o verbo principal não muda."
  ],
  "n": 16,
  "nivel": "A2",
  "objetivo": "Você vai conseguir contar o que aconteceu ontem, na semana passada ou no turno anterior, relatar uma falha e fazer perguntas sobre o passado. É o tempo principal dos relatos de manutenção.",
  "quando": {
   "intro": "Use o passado simples para ação terminada com tempo definido, dito ou entendido pelo contexto. Palavras como yesterday, last night, last week e ago são os sinais mais claros. Se a ação ainda está ligada ao presente ou não tem tempo definido, outro tempo pode ser o certo, mas para relatar falha com hora e dia, é este.",
   "sinais": [
    "yesterday: ontem",
    "last night, last week, last month: noite passada, semana passada, mês passado",
    "two days ago: há dois dias",
    "em relato de falha: The bearing failed last night",
    "para contar uma sequência de fatos que já acabou"
   ]
  },
  "resumo": [
   "Passado simples é ação terminada, com tempo definido.",
   "Regular ganha ed: worked, checked, stopped, tried.",
   "Irregular muda: went, saw, took, broke, bought.",
   "Pergunta e negativa usam did mais verbo base.",
   "Yesterday, last night e ago são os sinais clássicos."
  ],
  "subtitulo": "Para contar o que aconteceu e já acabou, com tempo definido.",
  "titulo": "Passado simples · Simple Past: ação terminada",
  "treino": [
   [
    "Complete: The seal ___ yesterday. Use o passado de break.",
    "Broke. Break é irregular: break no presente, broke no passado."
   ],
   [
    "Escolha: Did you change / changed the oil?",
    "Change. Depois de did, o verbo fica na forma base."
   ],
   [
    "Complete: We ___ the plant last week. Use o passado de stop.",
    "Stopped. Stop dobra o p antes do ed: stopped."
   ]
  ]
 },
 {
  "como": {
   "formula": "WAS / WERE + VERBO-ING = ESTAVA FAZENDO",
   "linhas": [
    [
     "Afirmativa",
     "was / were + verbo-ing",
     "The machine was running.",
     "A máquina estava funcionando."
    ],
    [
     "Negativa",
     "was / were + not + verbo-ing",
     "The pump was not working well.",
     "A bomba não estava funcionando bem."
    ],
    [
     "Pergunta",
     "Was / Were + sujeito + verbo-ing?",
     "Were you checking the vibration?",
     "Você estava verificando a vibração?"
    ]
   ],
   "notas": [
    "Escolha do was e were: was com I, he, she e it; were com you, we e they. You sempre usa were, mesmo falando de uma pessoa só: You were right, você estava certo. Na negativa, was not vira wasn’t e were not vira weren’t, formas curtas muito usadas na fala.",
    "Combinação clássica: ação longa no passado contínuo mais when mais ação curta no passado simples. Exemplo: I was measuring the vibration when the bearing failed. Eu estava medindo a vibração quando o rolamento falhou. Trocar a ordem também funciona: When the bearing failed, I was measuring the vibration.",
    "While significa enquanto e acompanha a ação longa: While we were cleaning the decanter, the temperature increased. Enquanto limpávamos o decanter, a temperatura aumentou. When pode acompanhar a ação curta ou a longa, mas while aparece principalmente com a ação em andamento (também pode vir com passado simples: while I worked there).",
    "As regras do ing são as mesmas do presente contínuo: make vira making, run vira running, stop vira stopping. O que muda é só o be: am, is e are no presente; was e were no passado.",
    "Com there: there was (singular) e there were (plural) dizem havia: There was a leak yesterday. = Havia um vazamento ontem. There were three technicians here. = Havia três técnicos aqui."
   ]
  },
  "confunde": {
   "pares": [
    [
     "The alarm went off at midnight.",
     "O alarme disparou à meia-noite."
    ],
    [
     "I was sleeping when the alarm went off.",
     "Eu estava dormindo quando o alarme disparou."
    ]
   ],
   "texto": "Passado simples mostra o fato inteiro, fechado: The motor stopped, o motor parou. Passado contínuo mostra a ação em andamento, sem mostrar o fim: The motor was stopping, o motor estava parando, no meio do processo. Num relato, os dois trabalham juntos: o contínuo monta a cena e o simples traz o acontecimento que interrompe. Se você usa só passado simples, perde a ideia de que algo já estava acontecendo antes do problema.",
   "titulo": "Não confunda com: passado simples, que é fato fechado"
  },
  "erros": [
   [
    "The motors was running fast.",
    "The motors were running fast.",
    "Motors é plural, então use were. Was é para I, he, she e it; motors é plural e pede were."
   ],
   [
    "I was check the motor when he called.",
    "I was checking the motor when he called.",
    "Depois de was, o verbo precisa do ing: was checking, estava verificando."
   ],
   [
    "You was in the plant yesterday.",
    "You were in the plant yesterday.",
    "You sempre usa were no passado, mesmo sendo uma pessoa só."
   ]
  ],
  "exemplos": [
   [
    "I was tired after the long trip.",
    "Eu estava cansado depois da viagem longa."
   ],
   [
    "They were at home last night.",
    "Eles estavam em casa ontem à noite."
   ],
   [
    "She was cooking when I arrived.",
    "Ela estava cozinhando quando eu cheguei."
   ],
   [
    "We were watching TV at nine.",
    "Nós estávamos assistindo à TV às nove horas."
   ],
   [
    "Was he sleeping this morning?",
    "Ele estava dormindo esta manhã?"
   ],
   [
    "The machine was running at high speed.",
    "A máquina estava funcionando em alta velocidade."
   ],
   [
    "I was checking the motor when the alarm went off.",
    "Eu estava verificando o motor quando o alarme disparou."
   ],
   [
    "The bearing temperature was increasing during the shift.",
    "A temperatura do rolamento estava aumentando durante o turno."
   ],
   [
    "While we were changing the seal, oil was leaking.",
    "Enquanto trocávamos o selo, o óleo estava vazando."
   ],
   [
    "Were you measuring the vibration at that moment?",
    "Você estava medindo a vibração naquele momento?"
   ]
  ],
  "id": "g09",
  "ideia": [
   "Was e were são o passado do verbo be. Was serve para I, he, she e it: I was tired, eu estava cansado; the motor was hot, o motor estava quente. Were serve para you, we e they: we were at the plant, nós estávamos na planta. Em português, eles cobrem era, estava, eram e estavam, dependendo da frase. Sozinhos, eles já fazem frase completa, sem outro verbo.",
   "Juntando was ou were com verbo com ing, nasce o passado contínuo: The machine was running, a máquina estava funcionando. Ele mostra uma ação em andamento num momento do passado, como um filme rodando. O uso mais importante é a combinação clássica: a ação longa em andamento é interrompida por uma ação curta no passado simples. I was checking the motor when the alarm went off: eu estava verificando o motor quando o alarme disparou. A ação longa usa contínuo, a interrupção usa passado simples."
  ],
  "n": 17,
  "nivel": "A2",
  "objetivo": "Você vai conseguir dizer como as coisas estavam no passado e contar o que estava acontecendo quando algo interrompeu, como um alarme durante uma inspeção. É essencial para relatar falha com contexto.",
  "quando": {
   "intro": "Use was e were para estado, lugar e descrição no passado. Use o passado contínuo para ação em andamento num momento do passado, principalmente quando outra ação curta interrompe ou quando você descreve a cena de um relato. A palavra when costuma ligar as duas ações.",
   "sinais": [
    "para estado no passado: The oil was dirty",
    "para lugar no passado: We were in the plant",
    "ação em andamento: The decanter was running",
    "interrupção com when: when the alarm went off",
    "duas ações ao mesmo tempo: while I was working"
   ]
  },
  "resumo": [
   "Was é passado de be para I, he, she e it.",
   "Were é passado de be para you, we e they.",
   "Was ou were mais ing é estava fazendo.",
   "Ação longa no contínuo, interrupção no passado simples.",
   "When liga a interrupção; while acompanha principalmente a ação longa."
  ],
  "subtitulo": "Para o que estava acontecendo num momento do passado.",
  "titulo": "Passado contínuo · Past Continuous: was e were + -ing",
  "treino": [
   [
    "Complete: The decanter ___ running all night. Use was ou were.",
    "Was. Decanter é singular, como it, então was running."
   ],
   [
    "Complete: I was checking the pump when the alarm ___. Use o passado de go off.",
    "Went off. A interrupção curta usa passado simples: when the alarm went off."
   ],
   [
    "Escolha: We was / were in the plant last night.",
    "Were. We sempre usa were no passado do verbo be."
   ]
  ]
 },
 {
  "como": {
   "formula": "WILL + VERBO BASE / AM-IS-ARE + GOING TO + VERBO BASE",
   "linhas": [
    [
     "Afirmativa",
     "will + verbo / be going to + verbo",
     "I will check the motor.",
     "Eu vou verificar o motor."
    ],
    [
     "Negativa",
     "will not / be not going to + verbo",
     "The plant will not stop today.",
     "A planta não vai parar hoje."
    ],
    [
     "Pergunta",
     "Will + sujeito + verbo? / Be + sujeito + going to + verbo?",
     "Are we going to change the seal?",
     "Nós vamos trocar o selo?"
    ]
   ],
   "notas": [
    "Will não muda com a pessoa. Depois dele, verbo base, sem to e sem s: I will check. Na fala, will costuma encurtar junto ao sujeito: I’ll, we’ll, she’ll.",
    "Negativas: will not vira won’t: It won’t work. Com going to, a negativa fica no be: It is not going to work.",
    "Going to precisa do verbo be combinando com o sujeito: I am going to, he is going to, we are going to.",
    "Perguntas: Will you help me? é pedido na hora. Are you going to help me? pergunta sobre plano já existente. Existência em outros tempos: There will be a shutdown on Friday (haverá uma parada na sexta); There has been a leak this week (houve um vazamento esta semana) (prévia; presente perfeito · Present Perfect a fundo nos itens 29 e 32)."
   ]
  },
  "confunde": {
   "pares": [
    [
     "The seal is leaking. I will change it now.",
     "O selo está vazando. Eu vou trocá-lo agora."
    ],
    [
     "We are going to change the seal during the shutdown.",
     "Nós vamos trocar o selo durante a parada."
    ]
   ],
   "texto": "A diferença é o momento da decisão e a presença de sinal. Se alguém pede ajuda e você decide na hora, diga I will help you. Se a parada já está no cronograma, diga We are going to stop the plant on Sunday. Previsão por opinião usa will: I think it will rain. Previsão com prova visível usa going to: a nuvem preta, a vibração alta, a temperatura subindo. Escolher bem mostra se é decisão nova, plano fechado ou aviso com evidência.",
   "titulo": "Não confunda com: will e going to entre si"
  },
  "erros": [
   [
    "I will to check the motor.",
    "I will check the motor.",
    "Depois de will não entra to. Will mais verbo base, direto."
   ],
   [
    "We going to stop the plant tomorrow.",
    "We are going to stop the plant tomorrow.",
    "Going to precisa do be antes: we are going to. Sem o are, a frase quebra."
   ],
   [
    "She will checks the vibration.",
    "She will check the vibration.",
    "Depois de will, o verbo não ganha s. A forma é sempre a base: check."
   ]
  ],
  "exemplos": [
   [
    "I will call you tonight.",
    "Eu vou ligar para você hoje à noite."
   ],
   [
    "She is going to study English this year.",
    "Ela vai estudar inglês este ano."
   ],
   [
    "It will rain tomorrow, I think.",
    "Vai chover amanhã, eu acho."
   ],
   [
    "Look at those clouds! It is going to rain.",
    "Olhe aquelas nuvens! Vai chover."
   ],
   [
    "We are going to visit my parents on Sunday.",
    "Nós vamos visitar meus pais no domingo."
   ],
   [
    "I will check the motor right now.",
    "Eu vou verificar o motor agora mesmo."
   ],
   [
    "We are going to stop the decanter on Sunday for the shutdown.",
    "Nós vamos parar o decanter no domingo para a parada."
   ],
   [
    "The vibration is very high. The bearing is going to fail.",
    "A vibração está muito alta. O rolamento vai falhar."
   ],
   [
    "I won’t start the pump without oil.",
    "Eu não vou ligar a bomba sem óleo."
   ],
   [
    "Will you help me with the alignment?",
    "Você me ajuda com o alinhamento?"
   ]
  ],
  "id": "g10",
  "ideia": [
   "O inglês tem duas formas principais de futuro, e cada uma passa uma ideia diferente. Will é a decisão tomada na hora da conversa, a promessa e a previsão sem prova na frente dos olhos: I will check the motor, eu vou verificar o motor, decidido agora. É também a forma de oferecer ajuda: I will help you.",
   "Going to é o plano ou a intenção já decididos antes da conversa, com ou sem hora marcada (o compromisso com hora e pessoa volta no item 30), e também a previsão com sinal visível: We are going to stop the plant on Sunday, nós vamos parar a planta no domingo, já está programado. Com céu carregado: It is going to rain. Na planta, vibração subindo é sinal visível: The bearing is going to fail."
  ],
  "n": 18,
  "nivel": "A2",
  "objetivo": "Você vai conseguir oferecer ajuda na hora, prometer uma ação, prever um problema e falar de planos já decididos, como uma parada programada.",
  "quando": {
   "intro": "Use will para decisão na hora, promessa, oferta de ajuda e previsão por opinião. Use going to para plano já decidido e previsão com sinal visível. Essa diferença deixa sua fala mais clara.",
   "sinais": [
    "decisão na hora: I will check it now",
    "promessa: I will send the report today",
    "oferta de ajuda: I will help you with that",
    "plano já decidido: We are going to travel in July",
    "previsão com sinal: Look at the vibration. It is going to fail"
   ]
  },
  "resumo": [
   "Will é a escolha típica para decisão na hora, promessa e oferta de ajuda.",
   "Going to é a escolha típica para plano já decidido e previsão com sinal visível. Na prática, as fronteiras são flexíveis.",
   "Depois de will, verbo base sem to e sem s.",
   "Going to precisa de am, is ou are antes.",
   "Negativas: won’t e is not going to."
  ],
  "subtitulo": "Para decidir na hora, prometer, prever e falar de planos.",
  "titulo": "Futuro com going to · Going to e futuro com will · Simple Future",
  "treino": [
   [
    "Alguém diz que a bomba está pesada. Você decide ajudar na hora: I ___ help you. Use will ou going to.",
    "Will. Decisão tomada na hora da conversa e oferta de ajuda pedem will."
   ],
   [
    "Complete o plano programado: We ___ going to stop the plant on Sunday.",
    "Are. We combina com are: we are going to stop, plano já decidido."
   ],
   [
    "A temperatura está subindo rápido e você vê o sinal. Complete: The bearing is ___ to fail.",
    "Going. Previsão com sinal visível usa going to: is going to fail."
   ]
  ]
 },
 {
  "como": {
   "formula": "SUJEITO + MODAL + VERBO BASE + RESTO",
   "linhas": [
    [
     "Afirmativa",
     "sujeito + modal + verbo base",
     "You must wear gloves in this area.",
     "Você deve usar luvas nesta área."
    ],
    [
     "Negativa",
     "sujeito + modal + not + verbo base",
     "You mustn’t open the guard while it is running.",
     "Você não pode abrir a proteção enquanto a máquina estiver girando."
    ],
    [
     "Pergunta",
     "modal + sujeito + verbo base + resto",
     "Could you check the vibration, please?",
     "Você poderia verificar a vibração, por favor?"
    ]
   ],
   "notas": [
    "O verbo logo depois do modal fica na forma base: sem to e sem s na terceira pessoa. Para ação em andamento, entra be + -ing: It must be running. = Deve estar funcionando (dedução, a fundo no item 42). Dizemos he can fix it, e nunca he cans ou he can to fix.",
    "Na pergunta, o modal vai para a frente e não usamos do. Dizemos Can you help me?, e nunca Do you can help me? O mesmo vale para Should we stop? e Must I sign?",
    "Mustn’t significa proibido, é regra de segurança. Don’t have to significa não precisa, é falta de necessidade. Essa diferença muda tudo: um proíbe, o outro libera. Have to muda com o sujeito e com o tempo: he has to, I had to yesterday. May e might falam de possibilidade: it may rain, the seal might leak."
   ]
  },
  "confunde": {
   "pares": [
    [
     "You mustn’t start the pump without oil.",
     "Você não pode ligar a bomba sem óleo."
    ],
    [
     "You don’t have to start the pump now.",
     "Você não precisa ligar a bomba agora."
    ]
   ],
   "texto": "Mustn’t é proibição: a ação não pode acontecer, geralmente por segurança ou regra. Don’t have to é ausência de obrigação: a ação não é necessária, mas não é proibida. Se o chefe diz you mustn’t touch the motor, pare e não toque. Se ele diz you don’t have to touch the motor, você simplesmente não precisa mexer nele. Trocar um pelo outro em uma planta pode criar risco ou confusão séria.",
   "titulo": "Não confunda com: mustn’t e don’t have to"
  },
  "erros": [
   [
    "He can to fix the motor.",
    "He can fix the motor.",
    "Depois de modal, o verbo fica na forma base, sem to."
   ],
   [
    "Do you can help me with this alignment?",
    "Can you help me with this alignment?",
    "Na pergunta com modal, não usamos do; o modal vai para a frente."
   ],
   [
    "She musts wear a helmet.",
    "She must wear a helmet.",
    "Modal não recebe s na terceira pessoa, e o verbo depois dele também fica na forma base."
   ]
  ],
  "exemplos": [
   [
    "I can speak a little English now.",
    "Eu consigo falar um pouco de inglês agora."
   ],
   [
    "Could you open the window, please?",
    "Você poderia abrir a janela, por favor?"
   ],
   [
    "You should rest before the night shift.",
    "Você deveria descansar antes do turno da noite."
   ],
   [
    "I have to leave early today.",
    "Eu tenho que sair cedo hoje."
   ],
   [
    "It might rain this afternoon.",
    "Talvez chova esta tarde."
   ],
   [
    "You must wear gloves and safety glasses here.",
    "Você deve usar luvas e óculos de segurança aqui."
   ],
   [
    "You mustn’t open the guard while the decanter is running.",
    "Você não pode abrir a proteção enquanto o decanter estiver girando."
   ],
   [
    "Can you check the bearing temperature?",
    "Você pode verificar a temperatura do rolamento?"
   ],
   [
    "We should change the oil this week.",
    "Nós deveríamos trocar o óleo esta semana."
   ],
   [
    "The pump may lose pressure if the seal is damaged.",
    "A bomba pode perder pressão se o selo estiver danificado."
   ]
  ],
  "id": "g11",
  "ideia": [
   "Os verbos modais não dizem só o que acontece. Eles mostram a sua posição diante da ação: se você consegue fazer, se pode fazer, se é uma boa ideia fazer ou se é obrigatório fazer. Can fala de habilidade ou permissão. Could é a forma mais educada de pedir: Could you help me? (Could também fala de habilidade no passado: When I was young, I could run fast, quando eu era jovem, eu conseguia correr rápido.) Should dá conselho, mostra o caminho certo sem mandar. Must mostra obrigação forte, regra que não dá para negociar, muito comum em segurança do trabalho.",
   "Em português, você usa palavras separadas: eu posso, você poderia, você deveria, você deve ou tem que. Em inglês, o modal faz esse trabalho e o verbo principal fica sempre na forma base, sem mudança. É por isso que a estrutura é tão simples e tão útil: você troca só o modal e muda o sentido inteiro da frase, sem conjugar o verbo principal e sem pensar na terceira pessoa. Também entram aqui have to, para obrigação do dia a dia e de rotina (must também aparece em regra escrita e de segurança), e may e might, para possibilidade, quando algo talvez aconteça. Você não precisa dominar todos de uma vez. Comece por can, could, should e must, que resolvem quase tudo no dia a dia e na planta."
  ],
  "n": 19,
  "nivel": "A2",
  "objetivo": "Depois desta lição você vai conseguir falar de habilidade, pedir ajuda sem soar grosseiro, dar conselho e entender ordens de segurança no trabalho.",
  "quando": {
   "intro": "Use can para habilidade e permissão, could para pedido educado, should para conselho e must para obrigação forte e segurança. Use have to para obrigação do dia a dia e de rotina, e may ou might quando você não tem certeza e fala de possibilidade.",
   "sinais": [
    "can: habilidade ou permissão",
    "could you: pedido educado",
    "should: conselho e recomendação",
    "must: regra e segurança",
    "have to: obrigação do dia a dia (regra, horário); may ou might: talvez"
   ]
  },
  "resumo": [
   "Can é habilidade e permissão; could é pedido educado e também habilidade no passado.",
   "Should é conselho; must é obrigação forte e segurança.",
   "Modal mais verbo base: sem to e sem s. Ação em andamento: must be running = deve estar funcionando.",
   "Pergunta sem do: o modal vai para a frente.",
   "Mustn’t é proibido; don’t have to é não precisa."
  ],
  "subtitulo": "Dizer o que você consegue, pedir com educação, aconselhar e falar de obrigação.",
  "titulo": "Verbos modais: can, could, should, must",
  "treino": [
   [
    "Complete: You ___ wear gloves in this area. É regra de segurança. Opções: should, must, might.",
    "Resposta: must. É obrigação forte e regra de segurança, não só conselho nem possibilidade."
   ],
   [
    "Escolha a frase certa: Could you check the seal? ou Do you could check the seal?",
    "Resposta: Could you check the seal? Na pergunta, o modal vai para a frente e não usamos do."
   ],
   [
    "Complete: We ___ stop the machine today; it is not necessary. Opções: mustn’t, don’t have to.",
    "Resposta: don’t have to. Significa não precisa; mustn’t significaria proibido parar, que é o sentido contrário."
   ]
  ]
 },
 {
  "como": {
   "formula": "PREPOSIÇÃO + LUGAR, TEMPO OU DESTINO",
   "linhas": [
    [
     "Afirmativa",
     "sujeito + verbo + preposição + lugar ou tempo",
     "The shift starts at 7 on Monday.",
     "O turno começa às 7 na segunda-feira."
    ],
    [
     "Negativa",
     "sujeito + verbo negativo + preposição + resto",
     "The oil is not in the tank.",
     "O óleo não está no tanque."
    ],
    [
     "Pergunta",
     "pergunta + preposição + resto",
     "Is the wrench on the table?",
     "A chave está sobre a mesa?"
    ],
    [
     "Movimento",
     "across / through / along / into / out of",
     "The pipe goes across the plant and through the wall.",
     "O tubo atravessa a planta e passa pela parede."
    ]
   ],
   "notas": [
    "Tempo segue do menor para o maior: at 7 para a hora, on Monday para o dia, in June para o mês e in 2020 para o ano. Decore como blocos: at night, mas in the morning, in the afternoon e in the evening.",
    "Lugar segue o mesmo desenho: at the plant é o ponto no mapa, on the table é sobre a superfície, in the tank é dentro do espaço. Pense em ponto, superfície e caixa.",
    "To é movimento para um destino: go to the plant, send it to the supplier. For é finalidade ou pessoa que recebe: oil for the motor, a report for the manager. By mostra meio, agente ou prazo: by hand, by the night team, by Friday. With mostra companhia ou ferramenta: with a wrench. From mostra origem: from the supplier, from Brazil."
   ]
  },
  "confunde": {
   "pares": [
    [
     "Send the report to the manager.",
     "Envie o relatório para o gerente."
    ],
    [
     "This report is for the manager.",
     "Este relatório é para o gerente."
    ]
   ],
   "texto": "To e for viram para em português, mas em inglês eles separam duas ideias. To aponta direção e destino: você vai para um lugar ou entrega algo para uma pessoa. For aponta finalidade e benefício: algo serve para um uso ou é destinado a alguém. Você go to the plant, mas buy oil for the motor. Se trocar, a frase soa errada para quem ouve, mesmo quando dá para entender.",
   "titulo": "Não confunda com: to e for"
  },
  "erros": [
   [
    "The vibration depends of the alignment.",
    "The vibration depends on the alignment.",
    "Depender de é depend on (em texto formal também depend upon); nunca depends of."
   ],
   [
    "I arrive in the plant at 7.",
    "I arrive at the plant at 7.",
    "Para um ponto ou local específico, arrive at: arrive at the plant. Para cidade, país ou área grande, arrive in: arrive in Cuiabá. (Estar/trabalhar dentro da planta é in the plant: I work in the plant.)"
   ],
   [
    "We work in Monday morning.",
    "We work on Monday morning.",
    "Dia da semana pede on, mesmo com morning, afternoon ou night depois."
   ]
  ],
  "exemplos": [
   [
    "I wake up at 6 every day.",
    "Eu acordo às 6 todos os dias."
   ],
   [
    "We have English class on Tuesday.",
    "Nós temos aula de inglês na terça-feira."
   ],
   [
    "Wait for me at the gate until I finish the inspection.",
    "Espere por mim no portão até eu terminar a inspeção."
   ],
   [
    "She goes to work by bus.",
    "Ela vai para o trabalho de ônibus."
   ],
   [
    "This gift is for you.",
    "Este presente é para você."
   ],
   [
    "The team is at the plant now.",
    "A equipe está na planta agora."
   ],
   [
    "The wrench is on the table next to the motor.",
    "A chave está sobre a mesa, ao lado do motor."
   ],
   [
    "There is too much oil in the tank.",
    "Há óleo demais no tanque."
   ],
   [
    "He is on duty tonight and works at night.",
    "Ele está de plantão esta noite e trabalha à noite."
   ],
   [
    "Remove the seal by hand, without any tool.",
    "Remova o selo à mão, sem ferramenta nenhuma."
   ]
  ],
  "id": "g12",
  "ideia": [
   "Preposição é palavra pequena com trabalho grande: ela liga uma coisa à outra e mostra a relação entre elas. In, on e at organizam lugar e tempo. To mostra direção e destino. For mostra finalidade e beneficiário, ou seja, para que e para quem. By, with e from completam o quadro: meio ou prazo, companhia ou ferramenta, e origem. Sem essas palavras, a frase até existe, mas perde o sentido exato.",
   "Em português, em, no, na, a, para e por cobrem quase tudo, e por isso o brasileiro tende a traduzir palavra por palavra. Em inglês, cada preposição tem um desenho próprio: in é dentro de um espaço ou período maior, on é sobre uma superfície ou em um dia, at é um ponto exato. Quando você enxerga esse desenho, para de decorar lista e começa a escolher com lógica. No trabalho, essas palavras aparecem em expressões fixas que você vai ouvir todo dia: on duty (de plantão), at night (à noite), by hand (à mão), with a wrench (com uma chave), from the supplier (do fornecedor). Aprenda a expressão inteira, como um bloco, e você acerta sem pensar na regra."
  ],
  "n": 20,
  "nivel": "A2",
  "objetivo": "Depois desta lição você vai conseguir dizer onde as coisas estão, quando algo acontece, para onde vai e para que serve, sem trocar as preposições mais comuns.",
  "quando": {
   "intro": "Use at para ponto exato de tempo e lugar, on para dias e superfícies, e in para períodos e espaços fechados ou maiores. Use to para direção, for para finalidade, by para meio, agente ou prazo, with para companhia ou ferramenta e from para origem.",
   "sinais": [
    "at 7, at night, at the plant: ponto exato",
    "on Monday, on the table: dia e superfície",
    "in June, in the tank: período e dentro",
    "to the plant: direção e destino; for the motor: finalidade; by hand (à mão), with a wrench (com uma chave), from the supplier (do fornecedor)",
    "movimento: across = atravessando (across the plant), through = através de, por dentro (through the pipe), along = ao longo de (along the line), past = passando por (past the pump), into = para dentro de (into the tank), out of = para fora de (out of the area); until = até (tempo)"
   ]
  },
  "resumo": [
   "At é ponto exato: at 7, at the plant, at night.",
   "On é dia e superfície: on Monday, on the table.",
   "In é período e dentro: in June, in the tank.",
   "To é direção; for é finalidade e beneficiário.",
   "Movimento: across, through, along, past, into, out of. Until marca até quando."
  ],
  "subtitulo": "Colocar cada coisa no lugar, no tempo e na direção certa.",
  "titulo": "Preposições: lugar, tempo, direção e movimento",
  "treino": [
   [
    "Complete: The meeting is ___ Monday ___ 7. Opções: in, on, at.",
    "Resposta: on Monday at 7. Dia pede on e hora exata pede at."
   ],
   [
    "Complete: The oil is ___ the tank and the wrench is ___ the table.",
    "Resposta: in the tank, on the table. Dentro pede in; sobre a superfície pede on."
   ],
   [
    "Escolha a certa: It depends of the load ou It depends on the load?",
    "Resposta: It depends on the load. O par normal é depend on (no formal, depend upon), nunca depend of."
   ]
  ]
 },
 {
  "id": "g28",
  "n": 21,
  "nivel": "A2",
  "titulo": "Quantificadores: too, enough, a few, a little",
  "subtitulo": "Dizer se é demais, se é suficiente ou se ainda falta um pouco.",
  "objetivo": "Depois desta lição você vai dizer que algo é demais, que já é suficiente ou que resta só um pouco, com a palavra certa para contável e incontável.",
  "ideia": [
   "Quantificador é a palavra que mede a quantidade sem dar o número exato. Você já conhece some, any, much, many e a lot of. Agora entram os que falam de limite. Too significa demais, acima do limite bom, e quase sempre traz um problema: The motor is too hot. There is too much vibration. Repare na montagem: too + adjetivo (too hot), too + adjetivo + to + verbo (The oil is too hot to touch. = O óleo está quente demais para tocar), too much + incontável (too much oil), too many + plural contável (too many bolts). Já enough significa suficiente, o bastante, e tem uma posição curiosa: antes do nome, enough oil, enough time; mas depois do adjetivo, hot enough, big enough. The tank is big enough. We have enough grease. Essa troca de posição é o ponto que mais cai em erro.",
   "Para quantidades pequenas, a divisão contável/incontável volta a mandar. A few vai com plural contável e significa alguns, um número pequeno mas positivo: a few spare seals, a few minutes. A little vai com incontável: a little oil, a little time. Sem o a, o sentido fica negativo: few people é poucas pessoas (menos do que o esperado); little time, pouco tempo. Lots of e plenty of significam muito, de sobra, e servem para os dois tipos: lots of pumps, plenty of water. Para escassez, not much (incontável) e not many (plural): There isn’t much oil left. There aren’t many bolts in the box. = Não resta muito óleo. Não há muitos parafusos na caixa."
  ],
  "quando": {
   "intro": "Use too quando passar do limite e virar problema, enough quando atingir o necessário, a few e a little para um pouco positivo, lots of e plenty of para abundância e not much/not many para escassez.",
   "sinais": [
    "too + adjetivo: too hot, too noisy",
    "too much + incontável / too many + plural",
    "enough + nome, mas adjetivo + enough",
    "a few + plural / a little + incontável",
    "lots of / plenty of = muito, de sobra"
   ]
  },
  "como": {
   "formula": "TOO + ADJETIVO  •  ENOUGH + NOME  •  ADJETIVO + ENOUGH",
   "linhas": [
    [
     "Demais",
     "too + adjetivo / too much/many + nome",
     "The vibration is too high.",
     "A vibração está alta demais."
    ],
    [
     "Suficiente",
     "enough + nome / adjetivo + enough",
     "We have enough oil for today.",
     "Nós temos óleo suficiente para hoje."
    ],
    [
     "Um pouco",
     "a few + plural / a little + incontável",
     "I need a few minutes.",
     "Eu preciso de alguns minutos."
    ],
    [
     "De sobra",
     "lots of / plenty of + nome",
     "There is plenty of water in the tank.",
     "Há água de sobra no tanque."
    ]
   ],
   "notas": [
    "Too também significa “também” no fim da frase: I work here too. O sentido vem da posição.",
    "Enough depois do adjetivo é regra fixa: big enough, fast enough. Nunca enough big.",
    "Few e little sem a são negativos: few spare parts é poucas peças, menos do que o esperado. Com a, é alguns, e está tudo bem.",
    "Resultado com so e such (tão… que): so + adjetivo + that — The oil was so hot that we stopped the pump. = O óleo estava tão quente que paramos a bomba. Such a/an + adjetivo + nome + that — It was such a strong vibration that the alarm rang. = Foi uma vibração tão forte que o alarme tocou."
   ]
  },
  "exemplos": [
   [
    "This coffee is too hot. Wait a minute.",
    "Este café está quente demais. Espere um minuto."
   ],
   [
    "We have enough money for the trip.",
    "Nós temos dinheiro suficiente para a viagem."
   ],
   [
    "The vibration was so high that we stopped the decanter.",
    "A vibração estava tão alta que paramos o decanter."
   ],
   [
    "I need a little help with this box.",
    "Eu preciso de um pouco de ajuda com esta caixa."
   ],
   [
    "There is plenty of food for everybody.",
    "Há comida de sobra para todo mundo."
   ],
   [
    "The motor is too noisy. Check the bearing.",
    "O motor está barulhento demais. Verifique o rolamento."
   ],
   [
    "There isn’t much grease in this bearing.",
    "Não há muita graxa neste rolamento."
   ],
   [
    "We have a few spare seals in the workshop.",
    "Nós temos alguns selos sobressalentes na oficina."
   ],
   [
    "Is the tank big enough for the test?",
    "O tanque é grande o suficiente para o teste?"
   ],
   [
    "There are too many alarms on this panel.",
    "Há alarmes demais neste painel."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: too e very",
   "texto": "Very e too os dois aumentam a força do adjetivo, mas só too passa do limite e cria problema. The motor is very hot quer dizer que ele está muito quente, um fato. The motor is too hot quer dizer que está quente demais, além do aceitável, e algo precisa ser feito. Na manutenção essa diferença é séria: very high vibration é uma observação; too high é um alarme. Outro par que confunde é a few e a little: a few conta itens, a few bolts; a little mede massa, a little grease. Se você consegue contar um por um, é a few.",
   "pares": [
    [
     "The decanter is very old, but it works well.",
     "O decanter é muito antigo, mas funciona bem."
    ],
    [
     "The decanter is too old for this process.",
     "O decanter é antigo demais para este processo."
    ]
   ]
  },
  "erros": [
   [
    "We have oil enough for today.",
    "We have enough oil for today.",
    "No padrão atual, antes de nome enough vem primeiro: enough oil, enough time. (Oil enough soa arcaico.)"
   ],
   [
    "There are a little bolts in the box.",
    "There are a few bolts in the box.",
    "Bolts se conta, então é a few. A little é para incontável, como oil."
   ],
   [
    "The vibration is too much high.",
    "The vibration is too high.",
    "Antes de adjetivo é só too. Too much vai antes de nome incontável: too much vibration."
   ]
  ],
  "resumo": [
   "Too é demais e indica problema: too hot, too much oil, too many bolts.",
   "Enough antes do nome e depois do adjetivo: enough oil, big enough.",
   "A few com contável plural; a little com incontável.",
   "Few e little sem a são poucos/pouco, com sentido negativo: menos do que o esperado.",
   "Lots of e plenty of servem para contável e incontável. So/such… that: tão… que. The oil was so hot that we stopped the pump."
  ],
  "treino": [
   [
    "Complete: There is too ___ vibration in this pump. (much / many)",
    "There is too much vibration in this pump. Vibration é incontável, então too much."
   ],
   [
    "Ordene: enough / the room / big / is",
    "The room is big enough. Enough vem depois do adjetivo big."
   ],
   [
    "Complete: I need a ___ minutes to finish. (few / little)",
    "I need a few minutes to finish. Minutes se conta, então a few."
   ]
  ]
 },
 {
  "id": "g67",
  "n": 22,
  "nivel": "A2",
  "titulo": "Pronomes indefinidos: someone, anyone, nobody, anything, nothing, another",
  "subtitulo": "Alguém, algo, ninguém, nada e outro, sem dupla negação.",
  "objetivo": "Depois desta lição você vai falar de alguém, algo, ninguém e nada, e pedir outro selo sem montar a frase no padrão do português.",
  "ideia": [
   "Você já viu some e any antes de nomes, como some oil e any bolts. Agora essas ideias viram palavras inteiras para pessoa, coisa e lugar sem identificação exata. Pessoa: someone/somebody, alguém; anyone/anybody, alguém na pergunta, qualquer pessoa na afirmativa, ninguém depois de not; no one/nobody, ninguém; everyone/everybody, todo mundo. Coisa: something, algo; anything, algo na pergunta, qualquer coisa na afirmativa, nada depois de not; nothing, nada; everything, tudo. Lugar: somewhere, em algum lugar; anywhere, em algum lugar na pergunta, em qualquer lugar na afirmativa, em lugar nenhum depois de not; nowhere, em lugar nenhum; everywhere, em todo lugar. -body e -one têm o mesmo sentido; no one se escreve separado.",
   "A lógica é a mesma de some e any. Em geral, some- aparece na afirmativa: Someone called. I need something. Any- aparece na pergunta comum e na frase com not: Did anyone call? I didn’t see anything. Mas numa oferta ou pedido em que você espera um “sim”, some- volta: Would you like something to drink? Could you bring me something from the workshop? Já no-, nothing e nobody carregam a negação sozinhos, por isso não levam not junto no inglês padrão: I saw nobody, e não I didn’t see nobody. Another vem, em geral, antes de nome singular contável, “outro” ou “mais um”: another seal. Com número ou quantidade, também vem antes de plural: another two seals, mais dois selos. Other vem antes de plural: other pumps; others fica sozinho, “outros” ou “os outros”: The others are outside. The other aponta o segundo de dois: one pump is running, the other is stopped. Several é vários + plural contável: several bearings. None of é nenhum de um grupo: none of the motors is running é a forma cuidada, com singular; are também aparece na fala comum."
  ],
  "quando": {
   "intro": "Use essas palavras quando a identidade exata não importa, e another/other ao trocar, acrescentar ou separar itens de um grupo.",
   "sinais": [
    "pessoa não identificada: someone, anyone, nobody",
    "coisa não identificada: something, anything, nothing",
    "lugar não específico: somewhere, anywhere, nowhere",
    "todos, tudo, todo lugar: everyone, everything, everywhere",
    "outro ou mais um: another, other, others"
   ]
  },
  "como": {
   "formula": "SOME- NA AFIRMATIVA  •  ANY- NA PERGUNTA E COM NOT  •  NO- SEM NOT",
   "linhas": [
    [
     "Afirmativa",
     "someone / something / somewhere",
     "Someone left a wrench here.",
     "Alguém deixou uma chave aqui."
    ],
    [
     "Pergunta ou negativa",
     "anyone / anything / anywhere",
     "Is anyone in the plant?",
     "Tem alguém na planta?"
    ],
    [
     "Negativa com no-",
     "no one / nothing / nowhere, sem not",
     "Nothing is leaking now.",
     "Nada está vazando agora."
    ],
    [
     "Outro",
     "another + singular / other + plural / others",
     "We need another seal for this pump.",
     "Precisamos de outro selo para esta bomba."
    ]
   ],
   "notas": [
    "Everyone, everybody, everything, nothing e someone levam verbo no singular: Everyone is here. Everything was ready.",
    "Any- na afirmativa comum significa qualquer: Anyone can do this test, qualquer pessoa pode fazer este teste.",
    "Adjetivo vem depois dessas palavras: something new, algo novo; nothing serious, nada sério."
   ]
  },
  "exemplos": [
   [
    "Someone is waiting at the door.",
    "Alguém está esperando na porta."
   ],
   [
    "Would you like something to drink?",
    "Você gostaria de algo para beber?"
   ],
   [
    "Did you buy anything at the market?",
    "Você comprou alguma coisa no mercado?"
   ],
   [
    "Nobody called me yesterday.",
    "Ninguém me ligou ontem."
   ],
   [
    "Everything is ready for the trip.",
    "Tudo está pronto para a viagem."
   ],
   [
    "Something is wrong with the decanter. The vibration is too high.",
    "Algo está errado com o decanter. A vibração está alta demais."
   ],
   [
    "We didn’t find anything inside the housing.",
    "Não encontramos nada dentro da carcaça."
   ],
   [
    "No one checked this bearing last week.",
    "Ninguém verificou este rolamento na semana passada."
   ],
   [
    "This seal is damaged. We need another seal.",
    "Este selo está danificado. Precisamos de outro selo."
   ],
   [
    "Several motors are hot, but none of them is above the limit.",
    "Vários motores estão quentes, mas nenhum deles está acima do limite."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: anybody e nobody na negativa",
   "texto": "Em português, “Não vi ninguém” junta não + ninguém. Em inglês padrão, escolha só um caminho: ou a negação fica no verbo, com any-, I didn’t see anybody; ou fica na palavra indefinida, com no-, I saw nobody. Os dois dizem a mesma coisa. Juntar os dois, I didn’t see nobody, é a dupla negação a evitar na fala cuidada e na escrita. O mesmo vale para coisa: I didn’t find anything ou I found nothing.",
   "pares": [
    [
     "There was nothing inside the bowl.",
     "Não havia nada dentro do tambor."
    ],
    [
     "We didn’t find anything inside the bowl.",
     "Não encontramos nada dentro do tambor."
    ]
   ]
  },
  "erros": [
   [
    "I didn’t see nobody in the plant.",
    "I didn’t see anybody in the plant.",
    "Dupla negação: com didn’t, use anybody. Sem didn’t, a frase fica I saw nobody."
   ],
   [
    "We need another pumps for this area.",
    "We need another pump for this area.",
    "Sem número ou quantidade, another pede nome singular contável: another pump. Com número, também vem antes de plural: another two pumps, mais duas bombas. Sem número e no plural, use other pumps."
   ],
   [
    "Everyone are in the meeting room.",
    "Everyone is in the meeting room.",
    "Everyone fala de muita gente, mas a gramática trata como singular: everyone is."
   ]
  ],
  "resumo": [
   "Some- na afirmativa e em oferta ou pedido; any- na pergunta comum e com not.",
   "No one, nobody, nothing e nowhere já são negativos: sem not junto, no inglês padrão.",
   "Everyone, everything, nothing e someone levam verbo no singular.",
   "Another + singular (another two seals = mais dois selos); other + plural; others sozinho; the other é o segundo de dois.",
   "Several + plural contável é vários; none of the motors is é a forma cuidada."
  ],
  "treino": [
   [
    "Complete com anyone ou nobody: I didn’t see ___ in the workshop.",
    "I didn’t see anyone in the workshop. Com didn’t, a palavra é anyone; nobody pediria frase sem not."
   ],
   [
    "Complete com another ou other: This seal is old. We need ___ seal.",
    "We need another seal. Another vem, em geral, antes de nome singular contável, como seal."
   ],
   [
    "Escolha o verbo: Everyone (is / are) in the meeting room now.",
    "Everyone is in the meeting room now. Everyone leva verbo no singular."
   ]
  ]
 },
 {
  "como": {
   "formula": "ADJETIVO + ER + THAN OU MORE + ADJETIVO + THAN",
   "linhas": [
    [
     "Afirmativa",
     "sujeito + verbo + comparativo + than + resto",
     "This motor is more powerful than the old one.",
     "Este motor é mais potente que o antigo."
    ],
    [
     "Negativa",
     "sujeito + verbo + not as + adjetivo + as + resto",
     "This pump is not as noisy as that one.",
     "Esta bomba não é tão barulhenta quanto aquela."
    ],
    [
     "Pergunta",
     "verbo + sujeito + comparativo + than + resto",
     "Is this bearing hotter than the other one?",
     "Este rolamento está mais quente que o outro?"
    ]
   ],
   "notas": [
    "Adjetivo curto ganha er e est: big vira bigger e the biggest, com a última letra dobrada. Easy vira easier e the easiest, trocando o y por i.",
    "Adjetivo longo usa more e most: more powerful, the most powerful. Nunca junte os dois sistemas: more bigger e more big estão errados.",
    "Irregulares que você precisa decorar: good, better, the best. Bad, worse, the worst. Eles aparecem todo dia em relatório e conversa. Superlativo quase sempre vem com the: the hottest bearing, the worst vibration. Comparativo quase sempre vem com than quando o outro lado aparece na frase.",
    "Para intensificar o comparativo, use much, far ou a lot antes dele: much hotter, far noisier — nunca very hotter. E a estrutura the + comparativo, the + comparativo liga duas mudanças: The higher the temperature, the lower the viscosity. = Quanto maior a temperatura, menor a viscosidade.",
    "Menos: less + incontável ou adjetivo (less vibration = menos vibração, less noisy = menos barulhento), fewer + plural contável (fewer alarms = menos alarmes), the least = o menos de todos."
   ]
  },
  "confunde": {
   "pares": [
    [
     "This pump is noisier than that one.",
     "Esta bomba é mais barulhenta que aquela."
    ],
    [
     "This pump is the noisiest one in the plant.",
     "Esta bomba é a mais barulhenta da planta."
    ]
   ],
   "texto": "O comparativo compara duas coisas e pede than: this motor is bigger than that one. O superlativo destaca uma dentro de um grupo e pede the: this is the biggest motor in the plant. Superlativo não combina com than. E comparativo com the só aparece em casos como the bigger of the two, o maior dos dois; no uso comum de comparar, é comparativo mais than. Pergunte sempre: estou comparando dois ou destacando um entre vários? A resposta escolhe a forma.",
   "titulo": "Não confunda com: comparativo e superlativo"
  },
  "erros": [
   [
    "This motor is more better than the old one.",
    "This motor is better than the old one.",
    "Better já é comparativo de good; more better junta dois sistemas e está errado."
   ],
   [
    "The new bearing is more big than the old one.",
    "The new bearing is bigger than the old one.",
    "Big é adjetivo curto e ganha er: bigger, sem more antes."
   ],
   [
    "This is the most hottest bearing on the line.",
    "This is the hottest bearing on the line.",
    "Hot é curto e vira hottest; most hottest mistura as duas formas."
   ]
  ],
  "exemplos": [
   [
    "My house is bigger than her house.",
    "Minha casa é maior que a dela."
   ],
   [
    "Today is hotter than yesterday.",
    "Hoje está mais quente que ontem."
   ],
   [
    "This book is easier than that one.",
    "Este livro é mais fácil que aquele."
   ],
   [
    "She is the best student in the class.",
    "Ela é a melhor aluna da turma."
   ],
   [
    "The higher the vibration, the sooner the bearing fails.",
    "Quanto maior a vibração, mais cedo o rolamento falha."
   ],
   [
    "This motor is more powerful than the old one.",
    "Este motor é mais potente que o antigo."
   ],
   [
    "The vibration is higher than it was last week.",
    "A vibração está mais alta do que estava na semana passada."
   ],
   [
    "This bearing is the hottest one on the line.",
    "Este rolamento é o mais quente da linha."
   ],
   [
    "The new decanter is quieter than the old machine.",
    "O decanter novo é mais silencioso que a máquina antiga."
   ],
   [
    "The seal temperature is as high as the oil temperature.",
    "A temperatura do selo está tão alta quanto a do óleo."
   ]
  ],
  "id": "g14",
  "ideia": [
   "Comparar é parte do trabalho de manutenção: esta máquina vibra mais que aquela, este rolamento está mais quente, aquele motor é o mais potente da planta. O comparativo coloca duas coisas lado a lado. O superlativo coloca uma coisa no topo ou no fundo de um grupo inteiro. Sem essas formas, você até aponta e gesticula, mas não consegue relatar um diagnóstico com clareza.",
   "Em português, você usa mais e o mais para quase tudo: mais potente, o mais quente (e maior, para grande). Em inglês, a palavra muda de forma conforme o tamanho do adjetivo. Adjetivo de uma sílaba ganha er e est no final (big, bigger; hot, hottest), e o de duas sílabas terminado em y também (easy, easier; noisy, noisier). Adjetivo longo, de três sílabas ou mais, usa more e most antes dele (more powerful, the most powerful). Entender essa divisão simples evita o erro mais comum do brasileiro, que é juntar os dois sistemas na mesma frase. A palavra than faz a ligação da comparação, como o que ou do que em português. E a estrutura as + adjetivo + as diz que duas coisas são iguais naquele ponto: as hot as, tão quente quanto. Adjetivo de duas sílabas sem y, como quiet e simple, aceita os dois jeitos: quieter ou more quiet; na dúvida, more é sempre seguro."
  ],
  "n": 23,
  "nivel": "A2",
  "objetivo": "Depois desta lição você vai conseguir dizer que algo é maior, mais quente, mais barulhento ou o pior de todos, comparando com segurança.",
  "quando": {
   "intro": "Use o comparativo com than para comparar duas coisas e o superlativo com the para destacar uma dentro de um grupo. Use as mais adjetivo mais as para dizer que duas coisas são iguais, e not as para dizer que uma não alcança a outra.",
   "sinais": [
    "bigger than: maior que",
    "more powerful than: mais potente que",
    "the hottest: o mais quente",
    "the worst: o pior de todos",
    "as hot as: tão quente quanto; not as noisy as: não tão barulhento quanto"
   ]
  },
  "resumo": [
   "Comparativo compara dois; than aparece quando o outro lado é dito na frase.",
   "Superlativo destaca um do grupo e normalmente usa the.",
   "Curto ganha er e est; longo usa more e most.",
   "Big vira bigger; easy vira easier.",
   "Good, better, best; bad, worse, worst. Much/far intensificam: much hotter."
  ],
  "subtitulo": "Comparar máquinas, vibração, temperatura e ruído com precisão.",
  "titulo": "Comparativos e superlativos",
  "treino": [
   [
    "Complete: This motor is ___ powerful than the old one. Opções: more, most, powerfuller.",
    "Resposta: more. Powerful é adjetivo longo, então o comparativo usa more mais adjetivo mais than."
   ],
   [
    "Complete: The vibration is ___ than last week. Opções: higher, highest, more high.",
    "Resposta: higher. Comparando dois momentos com than, usamos o comparativo higher."
   ],
   [
    "Escolha a certa: This is the worst bearing ou This is the more worse bearing?",
    "Resposta: This is the worst bearing. Bad vira worse no comparativo e the worst no superlativo."
   ]
  ]
 },
 {
  "id": "g29",
  "n": 24,
  "nivel": "A2",
  "titulo": "Advérbios de modo e comparação: carefully, faster, best",
  "subtitulo": "Dizer como a ação é feita e comparar quem faz melhor, mais rápido ou com mais cuidado.",
  "objetivo": "Depois desta lição você vai transformar adjetivos em advérbios, usar as formas irregulares certas e comparar modos de trabalhar.",
  "ideia": [
   "Advérbio de modo responde à pergunta “como?”: How does he work? Carefully, com cuidado. A maioria nasce do adjetivo com -ly no fim: careful (cuidadoso) vira carefully, slow (lento/devagar) vira slowly, quiet (silencioso) vira quietly, quick (rápido) vira quickly. Se o adjetivo termina em consoante + y, o y vira i: easy, easily; happy, happily. Se termina em -le, o e cai: gentle, gently. A posição mais comum é depois do verbo ou do objeto: He checks the bearing carefully. She drives slowly. Também pode vir antes do verbo: She carefully checks the bearing. Evite o advérbio entre o verbo e o objeto, sobretudo objeto curto: He checks the bearing carefully, não He checks carefully the bearing. (Com objeto muito longo, em texto formal, essa ordem aparece.) E alguns advérbios são irregulares e precisam ser decorados: good vira well, fast continua fast, hard continua hard, late continua late e early continua early.",
   "Para comparar advérbios, a lógica é a mesma dos adjetivos, que você já viu: curto ganha -er, forma com -ly usa more. Advérbio curto ganha -er e -est: fast, faster, the fastest; hard, harder, the hardest. Advérbio com -ly usa more e most: more carefully, the most carefully. E os irregulares têm formas próprias: well, better, the best; badly, worse, the worst. He works better than me. She checks the machine more carefully than anyone else on the team. Repare que a comparação usa than, que significa “do que”: faster than, better than. E o superlativo de advérbio muitas vezes leva the na frente (the fastest, the best), mas também aparece sem the: works best. Cuidado com hard e hardly: hard é com força ou com dedicação, work hard; hardly é quase não, I hardly sleep. São palavras diferentes com sentidos opostos."
  ],
  "quando": {
   "intro": "Use o advérbio de modo para descrever como alguém trabalha, dirige, fala ou verifica uma máquina. Use o comparativo para comparar duas pessoas ou máquinas e o superlativo para o melhor ou pior de um grupo.",
   "sinais": [
    "adjetivo + -ly: careful → carefully",
    "good → well, fast → fast, hard → hard",
    "curto + -er: faster, harder",
    "-ly com more: more slowly, more carefully",
    "well → better → the best"
   ]
  },
  "como": {
   "formula": "VERBO + OBJETO + ADVÉRBIO  •  MORE + ADVÉRBIO + THAN",
   "linhas": [
    [
     "Modo",
     "verbo + objeto + advérbio -ly",
     "Check the seal carefully.",
     "Verifique o selo com cuidado."
    ],
    [
     "Comparativo curto",
     "advérbio + -er + than",
     "This pump runs faster than that one.",
     "Esta bomba funciona mais rápido que aquela."
    ],
    [
     "Comparativo longo",
     "more + advérbio + than",
     "She works more carefully than him.",
     "Ela trabalha com mais cuidado que ele."
    ],
    [
     "Superlativo",
     "the + -est / the most + advérbio",
     "He checks the decanter the most carefully.",
     "Ele verifica o decanter com o maior cuidado."
    ]
   ],
   "notas": [
    "Good é adjetivo e well é advérbio: He is a good technician. He works well. Nunca He works good no inglês correto.",
    "Hardly não é o advérbio de hard: work hard é trabalhar duro; hardly work é quase não trabalhar.",
    "Late e lately também diferem: arrive late é chegar atrasado; lately é ultimamente."
   ]
  },
  "exemplos": [
   [
    "Please speak slowly. I am learning English.",
    "Por favor, fale devagar. Estou aprendendo inglês."
   ],
   [
    "She drives carefully in the rain.",
    "Ela dirige com cuidado na chuva."
   ],
   [
    "My brother runs faster than me.",
    "Meu irmão corre mais rápido que eu."
   ],
   [
    "He speaks English very well.",
    "Ele fala inglês muito bem."
   ],
   [
    "They work hard every day.",
    "Eles trabalham duro todo dia."
   ],
   [
    "Tighten the bolts slowly and evenly.",
    "Aperte os parafusos devagar e de forma uniforme."
   ],
   [
    "This motor runs more quietly than the old one.",
    "Este motor funciona mais silenciosamente que o antigo."
   ],
   [
    "Ana measures the vibration better than anyone.",
    "Ana mede a vibração melhor que qualquer outra pessoa."
   ],
   [
    "The decanter works best with clean oil.",
    "O decanter funciona da melhor forma com óleo limpo."
   ],
   [
    "Check the alignment carefully before the test.",
    "Verifique o alinhamento com cuidado antes do teste."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: good e well, hard e hardly",
   "texto": "Good descreve uma coisa ou pessoa: a good motor, a good technician. Well descreve como a ação é feita: The motor works well. He checks well. Trocar os dois é um dos erros mais ouvidos de brasileiro: He works good. Outro par perigoso é hard e hardly. Work hard é trabalhar com esforço, um elogio. Hardly work é quase não trabalhar, uma crítica. A mesma armadilha existe com late e lately, near (perto) e nearly (quase). A regra prática: se a palavra termina em -ly mas o sentido não é “de modo”, desconfie e confira, porque alguns desses pares mudaram de significado com o tempo.",
   "pares": [
    [
     "She is a good technician.",
     "Ela é uma boa técnica."
    ],
    [
     "She checks the machines well.",
     "Ela verifica as máquinas bem."
    ]
   ]
  },
  "erros": [
   [
    "He works very good.",
    "He works very well.",
    "Depois do verbo, quem descreve a ação é o advérbio well, não o adjetivo good."
   ],
   [
    "She checks carefully the bearing.",
    "She checks the bearing carefully.",
    "Com objeto curto, o advérbio não separa o verbo do objeto: checks the bearing carefully."
   ],
   [
    "This pump runs more fast than that one.",
    "This pump runs faster than that one.",
    "Fast é curto: o comparativo é faster, sem more."
   ]
  ],
  "resumo": [
   "Advérbio de modo geralmente é adjetivo + -ly: slowly, carefully.",
   "Irregulares: good vira well; fast, hard, late e early não mudam.",
   "Posição mais comum: depois do verbo e do objeto: She checks the bearing carefully. Também pode vir antes do verbo: She carefully checks the bearing. Não separe o verbo de um objeto curto (com objeto muito longo, em texto formal, essa ordem aparece).",
   "Curto compara com -er; -ly compara com more; superlativo de advérbio muitas vezes leva the, mas também aparece sem: works best.",
   "Hard é com esforço; hardly é quase não. Cuidado com o par."
  ],
  "treino": [
   [
    "Transforme: She is careful. She works ___.",
    "She works carefully. O adjetivo careful vira o advérbio carefully depois do verbo."
   ],
   [
    "Complete: He speaks English better ___ me. (then / than)",
    "He speaks English better than me. Comparação usa than, que significa do que."
   ],
   [
    "Corrija: The decanter works good with clean oil.",
    "The decanter works well with clean oil. Depois do verbo works, o certo é well."
   ]
  ]
 },
 {
  "id": "g30",
  "n": 25,
  "nivel": "A2",
  "titulo": "Used to: o que era hábito e não é mais",
  "subtitulo": "O passado que ficou para trás: costumes e estados que mudaram.",
  "objetivo": "Depois desta lição você vai contar o que você fazia antigamente e não faz mais, e como as coisas eram antes na planta e na vida.",
  "ideia": [
   "Used to é a estrutura para falar de hábito ou estado do passado que não existe mais. I used to smoke significa eu fumava antigamente, e hoje não fumo. The plant used to be small significa a planta era pequena, e hoje cresceu. A força do used to está nesse contraste com o presente: quando você usa, quem ouve entende que aquilo acabou. Ele combina muito com but now: We used to check the vibration once a year, but now we check it every month. A montagem: sujeito + used to + verbo base, igual para todos os sujeitos. Também funciona com estado: There used to be a workshop here, antes havia uma oficina aqui.",
   "Na negativa e na pergunta, o did entra e o used perde o d, virando use to: I didn’t use to work at night. Did you use to live here? Na escrita, com did é use sem d. Resposta curta: Yes, I did. No, I didn’t. Cuidado: used to só fala do passado. Para hábito de hoje, use o presente simples com advérbio: I usually check the oil in the morning. E não confunda com be used to, que significa estar acostumado: I am used to the noise. O contraste completo está no Confunde abaixo."
  ],
  "quando": {
   "intro": "Use used to para rotina antiga, costume que acabou e estado que mudou: onde você morava, como a planta era, o que a equipe fazia antes. Se a coisa ainda acontece hoje, o normal é o presente simples: used to sugere que o hábito acabou.",
   "sinais": [
    "used to + verbo base = fazia/era antigamente",
    "contraste com hoje: but now...",
    "negativa: didn’t use to + verbo",
    "pergunta: Did you use to...?",
    "estado também: There used to be..."
   ]
  },
  "como": {
   "formula": "SUJEITO + USED TO + VERBO BASE",
   "linhas": [
    [
     "Afirmativa",
     "sujeito + used to + verbo",
     "I used to work at night.",
     "Eu trabalhava à noite antigamente."
    ],
    [
     "Negativa",
     "sujeito + didn’t use to + verbo",
     "She didn’t use to drive.",
     "Ela não dirigia antigamente."
    ],
    [
     "Pergunta",
     "Did + sujeito + use to + verbo?",
     "Did you use to live here?",
     "Você morava aqui antigamente?"
    ],
    [
     "Estado passado",
     "there used to be / sujeito + used to be",
     "There used to be a pump here.",
     "Antes havia uma bomba aqui."
    ]
   ],
   "notas": [
    "Depois de did e didn’t, escreva use to, sem d: Did you use to...? A pronúncia continua quase igual.",
    "Used to não tem forma de presente nem de futuro. Hábito de hoje é presente simples: I usually wake up early.",
    "Não confunda com be used to, estar acostumado: I am used to the heat. E get used to é acostumar-se, processo: I am getting used to the night shift, estou me acostumando com o turno da noite. São estruturas diferentes."
   ]
  },
  "exemplos": [
   [
    "I used to play soccer every weekend.",
    "Eu jogava futebol todo fim de semana antigamente."
   ],
   [
    "She used to live in a small town.",
    "Ela morava em uma cidade pequena antigamente."
   ],
   [
    "We didn’t use to have a car.",
    "Nós não tínhamos carro antigamente."
   ],
   [
    "Did you use to study English at school?",
    "Você estudava inglês na escola antigamente?"
   ],
   [
    "There used to be a park near my house.",
    "Antes havia um parque perto da minha casa."
   ],
   [
    "The decanter used to vibrate a lot, but now it is stable.",
    "O decanter vibrava muito antigamente, mas agora está estável."
   ],
   [
    "We used to check the bearings once a year.",
    "Nós verificávamos os rolamentos uma vez por ano antigamente."
   ],
   [
    "This motor used to be very noisy.",
    "Este motor era muito barulhento antigamente."
   ],
   [
    "He didn’t use to wear gloves, but now he always does.",
    "Ele não usava luvas antigamente, mas agora sempre usa."
   ],
   [
    "The plant used to stop every month for maintenance.",
    "A planta parava todo mês para manutenção antigamente."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: used to e be used to",
   "texto": "Used to + verbo fala do passado que acabou: I used to work at night, eu trabalhava à noite e não trabalho mais. Be used to + nome ou verbo com -ing fala de estar acostumado (I am/was used to...): I am used to the noise, estou acostumado com o barulho. I am used to working at night, estou acostumado a trabalhar à noite. As duas estruturas parecem iguais, mas uma olha para trás e a outra descreve o presente. O teste é trocar por “antigamente”: se a frase aceita antigamente, é used to. Se aceita “acostumado”, é be used to. Hábito passado também aceita would + verbo para ação repetida: We would check the oil every morning. = Verificávamos o óleo toda manhã. Would não serve para estado: The plant used to be small, nunca would be nesse sentido.",
   "pares": [
    [
     "I used to work at night.",
     "Eu trabalhava à noite antigamente."
    ],
    [
     "I am used to working at night.",
     "Eu estou acostumado a trabalhar à noite."
    ]
   ]
  },
  "erros": [
   [
    "I use to work at night when I was young.",
    "I used to work at night when I was young.",
    "Na afirmativa do passado é used to, com d. Use to sem d só depois de did."
   ],
   [
    "Did you used to live here?",
    "Did you use to live here?",
    "Com did na pergunta, o used perde o d: Did you use to...?"
   ],
   [
    "I used to check the oil every day, and I still do.",
    "I checked the oil every day in the past, and I still do.",
    "A frase é gramatical, mas used to sugere que o hábito acabou, e o still do contradiz isso. Se continua hoje, diga o passado e a continuidade sem used to: I checked the oil every day in the past, and I still do."
   ]
  ],
  "resumo": [
   "Used to + verbo base: hábito ou estado do passado que não existe mais.",
   "Vale para todos os sujeitos e combina com but now.",
   "Negativa e pergunta com did: didn’t use to, Did you use to...?",
   "Hábito de hoje é presente simples com usually, always.",
   "Be used to é estar acostumado; não misture os dois."
  ],
  "treino": [
   [
    "Monte a frase: she / used to / live in Cuiabá",
    "She used to live in Cuiabá. Used to + verbo base mostra o passado que mudou."
   ],
   [
    "Transforme em pergunta: You used to work here.",
    "Did you use to work here? Com did, o used vira use, sem d."
   ],
   [
    "Escolha: I (used to / am used to) the noise in the plant.",
    "I am used to the noise in the plant. Estar acostumado é be used to, no presente."
   ]
  ]
 },
 {
  "id": "g31",
  "n": 26,
  "nivel": "A2",
  "titulo": "Pronomes objeto, possessivos absolutos e reflexivos",
  "subtitulo": "Mine, yours, myself, each other: falar de posse e de si mesmo sem repetir nomes.",
  "objetivo": "Depois desta lição você vai dizer que algo é seu sem repetir o nome, falar de você mesmo com reflexivo e usar each other para ação mútua.",
  "ideia": [
   "Você já conhece os possessivos que vêm antes do nome: my tool, your report, her helmet. Agora entram os possessivos absolutos, que andam sozinhos, sem nome depois: mine (meu), yours (seu), his (dele), hers (dela), ours (nosso), theirs (deles). This wrench is mine. Is this report yours? The blue helmet is hers. Repare que his não muda, mas os outros ganham um s no fim: my vira mine, your vira yours, her vira hers, our vira ours, their vira theirs. E its quase nunca aparece sozinho. A regra de ouro é: se tem nome depois, use my, your, her. Se não tem nome depois, use mine, yours, hers. Nunca diga This is my sozinho, nem This is mine tool.",
   "Os reflexivos são myself (eu mesmo), yourself (você mesmo), himself (ele mesmo), herself (ela mesma), itself (ele/ela mesmo, para máquina ou coisa), ourselves (nós mesmos), yourselves (vocês mesmos) e themselves (eles/elas mesmos). Eles aparecem quando quem faz e quem recebe a ação é a mesma pessoa: I hurt myself. She checks herself in the mirror. = Ela se olha no espelho. Também servem para dar ênfase, com sentido de “eu mesmo”: I fixed the pump myself. E depois de by, significam sozinho, sem ajuda: He repaired the decanter by himself. Já each other é para ação mútua entre duas ou mais pessoas: Ana and Carlos help each other, eles se ajudam um ao outro. Não confunda: themselves é cada um a si mesmo; each other é um ao outro. Junto disso, revise os pronomes objeto, me, you, him, her, it, us, them, que vêm depois do verbo e de preposição: Give it to me. Talk to her."
  ],
  "quando": {
   "intro": "Use mine, yours, hers e os outros quando o nome já foi dito ou está claro. Use reflexivo quando a ação volta para a própria pessoa ou para enfatizar quem fez. Use each other quando a ação vai e volta entre pessoas.",
   "sinais": [
    "my + nome, mas mine sozinho",
    "yours, his, hers, ours, theirs",
    "myself, yourself, himself, herself",
    "by myself = sozinho, sem ajuda",
    "each other = um ao outro"
   ]
  },
  "como": {
   "formula": "NOME + IS + MINE/YOURS/HERS  •  SUJEITO + VERBO + MYSELF",
   "linhas": [
    [
     "Posse sozinha",
     "this/that + is + mine/yours/hers",
     "This helmet is mine.",
     "Este capacete é meu."
    ],
    [
     "Reflexivo",
     "sujeito + verbo + myself/himself",
     "He cut himself with the tool.",
     "Ele se cortou com a ferramenta."
    ],
    [
     "Ênfase",
     "frase completa + myself/himself",
     "I measured the vibration myself.",
     "Eu mesmo medi a vibração."
    ],
    [
     "Ação mútua",
     "sujeito plural + verbo + each other",
     "The technicians help each other.",
     "Os técnicos se ajudam um ao outro."
    ]
   ],
   "notas": [
    "Yourself é para uma pessoa e yourselves para várias: Help yourself. (Sirva-se.) Help yourselves. (Sirvam-se.)",
    "Itself aparece com máquina: The decanter stops by itself when the vibration is high.",
    "Depois de preposição vai objeto, não sujeito: with me, for them, near her. Nunca with I."
   ]
  },
  "exemplos": [
   [
    "This book is mine and that one is yours.",
    "Este livro é meu e aquele é seu."
   ],
   [
    "Our house is small. Theirs is big.",
    "Nossa casa é pequena. A deles é grande."
   ],
   [
    "I taught myself English with videos.",
    "Eu aprendi inglês sozinho, com vídeos."
   ],
   [
    "Be careful! Don’t hurt yourself.",
    "Cuidado! Não se machuque."
   ],
   [
    "My sister and I call each other every week.",
    "Minha irmã e eu ligamos um para o outro toda semana."
   ],
   [
    "This wrench is mine. Hers is in the box.",
    "Esta chave é minha. A dela está na caixa."
   ],
   [
    "He fixed the motor by himself.",
    "Ele consertou o motor sozinho."
   ],
   [
    "The machine turns itself off when it is too hot.",
    "A máquina se desliga sozinha quando está quente demais."
   ],
   [
    "We checked the alignment ourselves.",
    "Nós mesmos verificamos o alinhamento."
   ],
   [
    "Ana and the supervisor respect each other.",
    "Ana e o supervisor se respeitam mutuamente."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: hers, herself e each other",
   "texto": "Her, hers e herself parecem a mesma palavra, mas cada uma tem um lugar. Her vem antes do nome: her tool. Hers anda sozinho: The tool is hers. Herself é reflexivo: She hurt herself. Se você trocar, a frase quebra. Outro par que confunde é themselves e each other. They look at themselves é cada um olhando para si mesmo, no espelho. They look at each other é um olhando para o outro. Na equipe de manutenção, o mais usado é each other: We help each other during the shutdown, nós nos ajudamos durante a parada.",
   "pares": [
    [
     "The blue helmet is hers.",
     "O capacete azul é dela."
    ],
    [
     "She bought the helmet herself.",
     "Ela mesma comprou o capacete."
    ]
   ]
  },
  "erros": [
   [
    "This tool is my.",
    "This tool is mine.",
    "Sem nome depois, o possessivo é mine. My precisa de um nome: my tool."
   ],
   [
    "I fixed the pump by me.",
    "I fixed the pump by myself.",
    "Sozinho, sem ajuda, é by myself, com reflexivo."
   ],
   [
    "Ana and Carlos help themselves every day.",
    "Ana and Carlos help each other every day.",
    "A frase é gramatical, mas significa cada um a si mesmo. Para ajuda mútua, um ao outro, é each other: Ana and Carlos help each other every day."
   ]
  ],
  "resumo": [
   "Com nome depois: my, your, her. Sozinho: mine, yours, hers.",
   "His não muda; its quase nunca anda sozinho.",
   "Reflexivos: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.",
   "By myself significa sozinho, sem ajuda; reflexivo no fim dá ênfase.",
   "Each other é ação mútua; objeto depois do verbo ou de preposição: give it to me, talk to her."
  ],
  "treino": [
   [
    "Complete: This report is ___. (meu, sem nome depois)",
    "This report is mine. Sem nome depois do possessivo, usa-se mine."
   ],
   [
    "Complete: He repaired the decanter by ___. (sozinho)",
    "He repaired the decanter by himself. By + reflexivo significa sem ajuda."
   ],
   [
    "Escolha (respeito mútuo, um ao outro): The two teams respect (themselves / each other).",
    "The two teams respect each other. Respeito mútuo, um ao outro, é each other."
   ]
  ]
 },
 {
  "id": "g32",
  "n": 27,
  "nivel": "A2",
  "titulo": "Perguntas de sujeito e de objeto",
  "subtitulo": "Who called you? ou Who did you call? A resposta muda conforme quem faz a ação.",
  "objetivo": "Depois desta lição você vai saber quando a pergunta com who e what dispensa o auxiliar e como terminar perguntas com preposição do jeito natural.",
  "ideia": [
   "Na maioria das perguntas com WH, entra um auxiliar: What do you do? Where does he work? Mas existe um caso especial: quando who ou what é o sujeito da frase, ou seja, quem faz a ação, não entra do nem does, e o verbo fica na forma normal, com -s se for o caso. Who called you? Quem ligou para você? Who checks the vibration here? Quem verifica a vibração aqui? What happened? O que aconteceu? Repare que a ordem fica igual à da afirmativa: who + verbo + resto. É como se o who ocupasse o lugar do sujeito que sumiu. Somebody called you vira Who called you?, trocando só o sujeito pela palavra de pergunta.",
   "Quando who ou what é o objeto, ou seja, quem recebe a ação, a pergunta volta ao padrão com auxiliar: Who did you call? Para quem você ligou? What did you check? O que você verificou? A diferença entre Who called you e Who did you call é total: na primeira, alguém ligou para você; na segunda, você ligou para alguém. O teste é responder mentalmente: se a resposta é o sujeito, He called me, a pergunta é sem auxiliar. Se a resposta é o objeto, I called him, a pergunta leva did. Junto disso vem outro hábito natural do inglês: a preposição fica no fim da pergunta. What are you looking at? Who do you work with? Where does this pipe come from? Não tente jogar a preposição para a frente no dia a dia; o fim da frase é o lugar dela."
  ],
  "quando": {
   "intro": "Use a pergunta sem do/does/did quando who ou what faz a ação: Who broke the seal? (Com be/modal, o auxiliar fica: Who is calling?) Use com do, does ou did quando who ou what recebe a ação: What did you break? E deixe a preposição no fim: Who are you talking to?",
   "sinais": [
    "Who + verbo: Who called you? (sujeito)",
    "Who + did + sujeito + verbo: Who did you call? (objeto)",
    "What happened? = O que aconteceu?",
    "preposição no fim: What are you looking at?",
    "Who...with? (com quem?) / Where...from? (de onde?) / What...for? (para que?)"
   ]
  },
  "como": {
   "formula": "WHO/WHAT + VERBO (SUJEITO)  •  WHO/WHAT + DID + SUJEITO + VERBO (OBJETO)",
   "linhas": [
    [
     "Pergunta de sujeito",
     "who/what + verbo + resto",
     "Who stopped the decanter?",
     "Quem parou o decanter?"
    ],
    [
     "Pergunta de objeto",
     "who/what + did + sujeito + verbo",
     "Who did you see in the plant?",
     "Quem você viu na planta?"
    ],
    [
     "Preposição no fim",
     "what/who + auxiliar + sujeito + verbo + preposição",
     "What are you waiting for?",
     "O que você está esperando?"
    ],
    [
     "Origem e companhia",
     "where...from / who...with",
     "Who do you work with?",
     "Com quem você trabalha?"
    ]
   ],
   "notas": [
    "Na pergunta de sujeito no presente, o verbo leva -s: Who checks the oil? É como he ou she.",
    "What happened é bloco fixo para perguntar o que houve. Nunca What did happen na pergunta normal.",
    "A forma com preposição na frente, With whom do you work? (com quem você trabalha?), existe, mas é formal e rara na conversa (whom formal a fundo no item 55)."
   ]
  },
  "exemplos": [
   [
    "Who called you last night?",
    "Quem ligou para você ontem à noite?"
   ],
   [
    "Who did you call last night?",
    "Para quem você ligou ontem à noite?"
   ],
   [
    "What happened to the motor?",
    "O que aconteceu com o motor?"
   ],
   [
    "Who teaches English at your school?",
    "Quem ensina inglês na sua escola?"
   ],
   [
    "What are you looking at?",
    "O que você está olhando?"
   ],
   [
    "Who do you live with?",
    "Com quem você mora?"
   ],
   [
    "Who broke this seal?",
    "Quem quebrou este selo?"
   ],
   [
    "What did you break yesterday?",
    "O que você quebrou ontem?"
   ],
   [
    "Where does this noise come from?",
    "De onde vem este barulho?"
   ],
   [
    "Who measures the vibration on Mondays?",
    "Quem mede a vibração às segundas-feiras?"
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: Who called e Who did you call",
   "texto": "As duas perguntas usam who e call, mas perguntam coisas opostas. Who called you? pergunta quem fez a ligação, e a resposta é uma pessoa: Ana called me. Who did you call? pergunta para quem você ligou, e a resposta é a pessoa que recebeu: I called Ana. O sinal visual é o did: se tem did, o sujeito já apareceu na frase, you, então o who só pode ser o objeto. Se não tem auxiliar, o who é o próprio sujeito. Esse mesmo raciocínio vale para what: What broke the window? pergunta o que causou a quebra; What did you break? pergunta o que você quebrou.",
   "pares": [
    [
     "Who helped you with the motor?",
     "Quem ajudou você com o motor?"
    ],
    [
     "Who did you help with the motor?",
     "Quem você ajudou com o motor?"
    ]
   ]
  },
  "erros": [
   [
    "Who did call you yesterday?",
    "Who called you yesterday?",
    "Na pergunta neutra, se who é o sujeito, não entra did: Who called you? (Who did call you? é enfático.)"
   ],
   [
    "Who checks the oil does he?",
    "Who checks the oil?",
    "Pergunta de sujeito segue a ordem da afirmativa, sem auxiliar no fim."
   ],
   [
    "What are you looking?",
    "What are you looking at?",
    "Look at é um bloco: a preposição at fica no fim da pergunta."
   ]
  ],
  "resumo": [
   "Who/what sujeito com verbo comum: sem do/does/did, verbo normal (Who called you?). Com be/modal, o auxiliar fica: Who is calling?",
   "Who/what objeto: com do/does/did. Who did you call?",
   "O teste é a resposta: sujeito dispensa auxiliar, objeto pede.",
   "Preposição fica no fim: What are you looking at? Who do you work with, com quem você trabalha.",
   "What happened é a pergunta fixa para o que aconteceu."
  ],
  "treino": [
   [
    "Monte a pergunta de sujeito: who / break / the seal (passado)",
    "Who broke the seal? Who é o sujeito, então o verbo vai direto no passado, sem did."
   ],
   [
    "Monte a pergunta de objeto: what / you / check / yesterday",
    "What did you check yesterday? What é o objeto, então entra o did antes do sujeito."
   ],
   [
    "Complete com to: Who are you talking ___?",
    "Who are you talking to? A preposição to fica no fim da pergunta."
   ]
  ]
 },
 {
  "id": "g33",
  "n": 28,
  "nivel": "A2",
  "titulo": "Conjunções: and, but, or, because, so, then, when, before, after, as soon as",
  "subtitulo": "Ligar frases curtas e falar de forma fluente, sem repetir o sujeito toda hora.",
  "objetivo": "Depois desta lição você vai ligar ideias com as conjunções certas, explicar motivos e resultados e montar frases mais longas e naturais.",
  "ideia": [
   "Conjunção é a palavra que costura duas ideias. As básicas são and (e), but (mas), or (ou), because (porque) e so (então, por isso); then (depois, em seguida) é advérbio de sequência. Cada uma tem um trabalho: and soma, but contrasta, or oferece escolha, because explica o motivo e so mostra o resultado. The motor is old, but it works well. The vibration was high, so we stopped the decanter. Repare na vírgula antes de but e so ligando frases completas. E because e so não andam juntos. Ou você diz We stopped because the vibration was high, ou The vibration was high, so we stopped. Os dois juntos, because...so, é erro típico de quem traduz do português.",
   "As conjunções de tempo são when (quando), before (antes de) e after (depois de). Elas mostram a ordem das ações: Call me when you arrive. Wash your hands before you eat. We checked the seal after we stopped the pump. Nessas frases, o futuro depois de when, before e after fica no presente: when you arrive, nunca when you will arrive. Outro recurso: não repetir o sujeito quando ele é o mesmo: He opened the cover and checked the bearing. She cleaned the sensor, measured the vibration and wrote the report. O sujeito aparece uma vez e os verbos seguem em fila, com vírgula e and no último."
  ],
  "quando": {
   "intro": "Use and para somar, but para contraste, or para escolha e pergunta de opção, because para motivo, so para resultado, then para sequência e when, before, after e as soon as para ordem no tempo.",
   "sinais": [
    "and soma, but contrasta, or escolhe",
    "because = motivo, so = resultado",
    "then = depois, em seguida",
    "when / before / after / as soon as + presente (as soon as = assim que)",
    "mesmo sujeito: verbo, verbo and verbo"
   ]
  },
  "como": {
   "formula": "FRASE + AND/BUT/SO + FRASE  •  FRASE + BECAUSE + MOTIVO",
   "linhas": [
    [
     "Contraste e resultado",
     "frase, but/so + frase",
     "The oil was dirty, so we changed it.",
     "O óleo estava sujo, então nós trocamos."
    ],
    [
     "Motivo",
     "frase + because + frase",
     "We stopped because the vibration was high.",
     "Nós paramos porque a vibração estava alta."
    ],
    [
     "Tempo",
     "when/before/after/as soon as + sujeito + verbo",
     "Call me when the test finishes.",
     "Ligue para mim quando o teste terminar."
    ],
    [
     "Sem repetir sujeito",
     "sujeito + verbo, verbo and verbo",
     "He opened, cleaned and checked the pump.",
     "Ele abriu, limpou e verificou a bomba."
    ]
   ],
   "notas": [
    "Because pode abrir a frase: Because it was raining, we stayed home. Nesse caso, vai vírgula no meio.",
    "Or em pergunta oferece opções: Do you want coffee or tea? A entonação sobe na primeira opção e desce na segunda.",
    "Then mostra sequência de passos: First stop the motor, then open the cover. Muito usado em procedimento."
   ]
  },
  "exemplos": [
   [
    "I like coffee, but I don’t like tea.",
    "Eu gosto de café, mas não gosto de chá."
   ],
   [
    "Do you want to go by bus or by car?",
    "Você quer ir de ônibus ou de carro?"
   ],
   [
    "She was tired because she worked all night.",
    "Ela estava cansada porque trabalhou a noite toda."
   ],
   [
    "As soon as the temperature drops, restart the pump.",
    "Assim que a temperatura cair, religue a bomba."
   ],
   [
    "Wash your hands before you eat.",
    "Lave as mãos antes de comer."
   ],
   [
    "The bearing was hot, so we stopped the motor.",
    "O rolamento estava quente, então paramos o motor."
   ],
   [
    "Check the oil level and then start the pump.",
    "Verifique o nível de óleo e depois ligue a bomba."
   ],
   [
    "When the vibration is high, we inspect the decanter.",
    "Quando a vibração está alta, nós inspecionamos o decanter."
   ],
   [
    "He removed the cover, cleaned the seal and measured the gap.",
    "Ele removeu a tampa, limpou o selo e mediu a folga."
   ],
   [
    "We changed the filter after we drained the oil.",
    "Nós trocamos o filtro depois que drenamos o óleo."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: because e so",
   "texto": "Because e so ligam motivo e resultado, mas em direções opostas. Because vem antes do motivo: We stopped the machine because the vibration was high. So vem antes do resultado: The vibration was high, so we stopped the machine. O erro é usar os dois na mesma frase, copiando o “porque... então” do português: Because the vibration was high, so we stopped. Em inglês, escolha um caminho só. Outro cuidado: so também significa “tão” antes de adjetivo, so hot, tão quente, e aparece em so that com sentido de finalidade (prévia; a fundo no item 46).",
   "pares": [
    [
     "We changed the seal because it was damaged.",
     "Nós trocamos o selo porque ele estava danificado."
    ],
    [
     "The seal was damaged, so we changed it.",
     "O selo estava danificado, então nós trocamos."
    ]
   ]
  },
  "erros": [
   [
    "Because the oil was dirty, so we changed it.",
    "Because the oil was dirty, we changed it.",
    "Because e so não andam juntos. Escolha o motivo com because ou o resultado com so."
   ],
   [
    "Call me when you will arrive.",
    "Call me when you arrive.",
    "Na oração de tempo com when, before e after, o futuro fica no presente: when you arrive. (When de pergunta indireta é outra estrutura: I don’t know when he will arrive.)"
   ],
   [
    "He opened the cover, he checked the bearing, he cleaned it.",
    "He opened the cover, checked the bearing and cleaned it.",
    "Frases completas ligadas só por vírgula ficam erradas; com o mesmo sujeito, o he pode sumir depois da primeira ação. Ligue os verbos com vírgula e and."
   ]
  ],
  "resumo": [
   "And soma, but contrasta, or escolhe, then mostra sequência.",
   "Because traz o motivo; so traz o resultado. Não use os dois para a mesma relação: escolha um caminho só.",
   "When, before, after e as soon as (assim que) ligam ações no tempo; falando do futuro, o verbo depois deles fica no presente: when you arrive, as soon as it drops.",
   "Mesmo sujeito pode não se repetir: verbo, verbo and verbo.",
   "Normalmente vírgula antes de but e so ligando frases completas; em frases bem curtas ela pode cair."
  ],
  "treino": [
   [
    "Ligue com resultado: The vibration was high. We stopped the decanter.",
    "The vibration was high, so we stopped the decanter. So introduz o resultado."
   ],
   [
    "Complete: Text me (mande mensagem para mim) when you ___ home. (arrive / will arrive)",
    "Text me when you arrive home. Depois de when, usa-se o presente."
   ],
   [
    "Junte sem repetir: She cleaned the sensor. She measured the vibration.",
    "She cleaned the sensor and measured the vibration. O sujeito aparece uma vez só."
   ]
  ]
 },
 {
  "id": "g34",
  "n": 29,
  "nivel": "A2",
  "titulo": "Presente perfeito · Present Perfect: experiência de vida com ever e never",
  "subtitulo": "Have you ever...? Falar do que você já fez na vida, sem dizer quando.",
  "objetivo": "Depois desta lição você vai perguntar e responder sobre experiências de vida e usar just, already e yet nas situações certas.",
  "ideia": [
   "O Present Perfect liga o passado com o presente. A montagem é have ou has + particípio do verbo (a terceira forma: work–worked–worked, see–saw–seen): I have visited, she has worked, we have seen. O particípio regular é igual ao passado, com -ed: worked, checked. Os irregulares precisam ser decorados aos poucos: see, saw, seen; do, did, done; be, was, been; go, went, gone. O foco aqui é um uso só: experiência de vida. Have you ever worked with a decanter? Você já trabalhou com um decanter alguma vez na vida? A resposta não diz quando: importa a experiência até hoje, não a data. Se você disser a data, o tempo muda para o passado simples: I worked with a decanter in 2020.",
   "As palavras parceiras dessa estrutura são ever, never, just, already e yet. Ever é “alguma vez” e aparece sobretudo em perguntas: Have you ever been to São Paulo? Never é “nunca” e já nega a frase sozinho: I have never flown. = Eu nunca voei. Just é “acabar de”: I have just finished the report. Already é “já”, em afirmativa: We have already checked the bearing. Yet é “já” na pergunta e “ainda não” na negativa, e vai no fim da frase: Have you finished yet? (Você já terminou?) I haven’t finished yet. (Ainda não terminei.) Repare nas posições: ever, never e just ficam entre o have e o particípio; already fica normalmente aí também (I have already finished) e pode fechar a frase (Have you finished already?); yet fica normalmente no fim. E lembre: com data ou momento fechado no passado, yesterday, last week, in 2019, o Present Perfect sai e entra o passado simples."
  ],
  "quando": {
   "intro": "Use o Present Perfect para experiência de vida sem data, para o que acabou de acontecer com just e para o que já foi feito ou ainda não foi feito com already e yet. Com data fechada, use o passado simples.",
   "sinais": [
    "have/has + particípio: I have seen, she has done",
    "ever em pergunta: Have you ever...?",
    "never = nunca, sem don’t junto",
    "just = acabar de, already = já",
    "yet no fim: Have you finished yet?"
   ]
  },
  "como": {
   "formula": "SUJEITO + HAVE/HAS + (EVER/NEVER/JUST/ALREADY) + PARTICÍPIO",
   "linhas": [
    [
     "Pergunta de experiência",
     "Have/Has + sujeito + ever + particípio?",
     "Have you ever measured vibration?",
     "Você já mediu vibração alguma vez?"
    ],
    [
     "Afirmativa",
     "sujeito + have/has + particípio",
     "I have worked with a decanter.",
     "Eu já trabalhei com um decanter."
    ],
    [
     "Negativa com never/yet",
     "sujeito + have/has never + particípio / haven’t + particípio + yet",
     "We haven’t checked the seal yet.",
     "Nós ainda não verificamos o selo."
    ],
    [
     "Acabar de / já",
     "sujeito + have/has + just/already + particípio",
     "She has just finished the report.",
     "Ela acabou de terminar o relatório."
    ]
   ],
   "notas": [
    "Resposta curta: Yes, I have. No, I haven’t. No, never também funciona para experiência.",
    "Been e gone são diferentes: She has been to the plant é ela foi e voltou; She has gone to the plant é ela foi e ainda está lá.",
    "Yet em pergunta quer saber se já aconteceu; em negativa diz que ainda não. Already no fim da pergunta costuma mostrar surpresa ou impaciência: Have you finished already? Na posição média, a pergunta é neutra: Have you already finished?"
   ]
  },
  "exemplos": [
   [
    "Have you ever been to the beach in winter?",
    "Você já foi à praia no inverno alguma vez?"
   ],
   [
    "I have never eaten sushi.",
    "Eu nunca comi sushi."
   ],
   [
    "She has just arrived home.",
    "Ela acabou de chegar em casa."
   ],
   [
    "We have already bought the tickets.",
    "Nós já compramos as passagens."
   ],
   [
    "Have you finished your homework yet?",
    "Você já terminou sua lição de casa?"
   ],
   [
    "Have you ever worked with a decanter?",
    "Você já trabalhou com um decanter alguma vez?"
   ],
   [
    "I have never seen vibration this high.",
    "Eu nunca vi uma vibração tão alta."
   ],
   [
    "The team has just stopped the motor.",
    "A equipe acabou de parar o motor."
   ],
   [
    "We have already changed the seal twice.",
    "Nós já trocamos o selo duas vezes."
   ],
   [
    "Has the supervisor read the report yet?",
    "O supervisor já leu o relatório?"
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: Present Perfect e passado simples",
   "texto": "A diferença é a data. Se o momento está fechado e dito na frase, yesterday, last night, in 2019, two days ago, o verbo vai para o passado simples: I checked the bearing yesterday. Se não há data e o que importa é a experiência ou o resultado até agora, é presente perfeito (Present Perfect): I have checked this bearing many times. O erro clássico do brasileiro é misturar os dois: I have checked it yesterday. Em inglês, yesterday sozinho, como data fechada, não combina com have: I checked it yesterday. Mas since yesterday combina (prévia; for/since a fundo no item 32), porque marca o início até agora: I have worked here since yesterday. Pense assim: presente perfeito (Present Perfect) é a foto da sua vida até hoje; passado simples é uma página com data no diário.",
   "pares": [
    [
     "I have visited this plant three times.",
     "Eu já visitei esta planta três vezes (até hoje)."
    ],
    [
     "I visited this plant last year.",
     "Eu visitei esta planta no ano passado."
    ]
   ]
  },
  "erros": [
   [
    "I have checked the bearing yesterday.",
    "I checked the bearing yesterday.",
    "Yesterday é data fechada e pede passado simples, sem have."
   ],
   [
    "Have you ever went to São Paulo?",
    "Have you ever been to São Paulo?",
    "Depois de have vai o particípio: been, não went, que é passado simples."
   ],
   [
    "I haven’t never worked at night.",
    "I have never worked at night.",
    "Never já nega a frase. Não use haven’t junto com never."
   ]
  ],
  "resumo": [
   "Presente perfeito (Present Perfect) é have/has + particípio e liga passado e presente.",
   "Experiência de vida usa ever na pergunta e never na resposta negativa.",
   "Just é acabar de; already é já; yet vai normalmente no fim da frase.",
   "Com data fechada, yesterday ou last week, use o passado simples.",
   "Been é foi e voltou; gone é foi e ainda está lá."
  ],
  "treino": [
   [
    "Monte a pergunta: you / ever / work / with a decanter",
    "Have you ever worked with a decanter? Have + sujeito + ever + particípio worked."
   ],
   [
    "Complete: I have ___ finished the report. (acabei de)",
    "I have just finished the report. Just fica entre have e o particípio."
   ],
   [
    "Corrija: She has changed the seal last week.",
    "She changed the seal last week. Last week é data fechada e pede passado simples."
   ]
  ]
 },
 {
  "id": "g35",
  "n": 30,
  "nivel": "A2",
  "titulo": "Presente contínuo · Present Continuous: planos marcados",
  "subtitulo": "I’m meeting the supervisor tomorrow: o futuro que já está na agenda.",
  "objetivo": "Depois desta lição você vai falar de compromissos já marcados e escolher entre presente contínuo, going to e will conforme o tipo de futuro.",
  "ideia": [
   "O presente contínuo, am/is/are + verbo com -ing, não fala só do agora. Com uma palavra de tempo futuro na frase, ele vira o futuro dos planos já marcados: I’m meeting the supervisor tomorrow. We’re stopping the decanter on Friday. She is flying to São Paulo next week. A ideia é que o compromisso já existe: horário combinado, pessoa avisada, passagem comprada ou parada programada. Por isso ele é perfeito para agenda de trabalho: reunião marcada, manutenção programada, viagem confirmada. A palavra de tempo (tomorrow, tonight, next week) deixa o plano claro; sem ela, o contexto decide se é agora ou plano futuro.",
   "Esse é o terceiro futuro que você conhece, e cada um tem seu território. O presente contínuo é o plano marcado com outras pessoas ou com hora certa. Going to é a intenção ou o plano decidido, sem ênfase na marcação, e também a previsão com sinal visível: Look at the vibration. The bearing is going to fail. Will é a decisão tomada na hora de falar, a oferta, a promessa e a previsão de opinião: I’ll help you with that. I think it will rain. Na prática, as fronteiras são flexíveis e going to cobre muita coisa, mas o presente contínuo soa mais firme e organizado: I’m checking the decanter with Ana tomorrow at eight passa a ideia de que está tudo combinado."
  ],
  "quando": {
   "intro": "Use o presente contínuo para compromisso com data, hora ou outra pessoa envolvida. Use going to para intenção e previsão com evidência. Use will para decisão do momento, oferta, promessa e opinião sobre o futuro.",
   "sinais": [
    "am/is/are + -ing + tomorrow/tonight/next week",
    "plano marcado: I’m meeting Ana at eight",
    "going to: intenção e previsão com sinal",
    "will: decisão na hora, oferta e promessa",
    "palavra de tempo deixa o plano futuro claro"
   ]
  },
  "como": {
   "formula": "SUJEITO + AM/IS/ARE + VERBO-ING + TEMPO FUTURO",
   "linhas": [
    [
     "Plano marcado",
     "sujeito + am/is/are + -ing + tempo",
     "We’re stopping the decanter on Friday.",
     "Nós vamos parar o decanter na sexta-feira."
    ],
    [
     "Intenção",
     "sujeito + am/is/are going to + verbo",
     "I’m going to study English tonight.",
     "Eu vou estudar inglês hoje à noite."
    ],
    [
     "Decisão na hora",
     "sujeito + will + verbo",
     "I’ll check the oil for you.",
     "Eu verifico o óleo para você."
    ],
    [
     "Pergunta de agenda",
     "What + am/is/are + sujeito + -ing + tempo?",
     "What are you doing tomorrow?",
     "O que você vai fazer amanhã?"
    ]
   ],
   "notas": [
    "Futuro no passado: was going to mostra plano que mudou: We were going to stop on Friday, but the part did not arrive. = Íamos parar na sexta, mas a peça não chegou.",
    "What are you doing tonight? é a pergunta clássica de agenda e convite. A resposta usa o mesmo tempo: I’m working tonight.",
    "Verbos de estado normalmente não entram no presente contínuo no uso comum: I am knowing está errado. Para saber, querer e gostar, use a forma simples.",
    "Will contrai para ’ll na fala: I’ll, we’ll, she’ll. A negativa é won’t: The motor won’t start."
   ]
  },
  "exemplos": [
   [
    "I’m meeting my friends tonight.",
    "Eu vou me encontrar com meus amigos hoje à noite."
   ],
   [
    "She is flying to Rio next week.",
    "Ela vai voar para o Rio na semana que vem."
   ],
   [
    "What are you doing tomorrow?",
    "O que você vai fazer amanhã?"
   ],
   [
    "We’re having lunch with my parents on Sunday.",
    "Nós vamos almoçar com meus pais no domingo."
   ],
   [
    "I’ll help you with those bags.",
    "Eu ajudo você com essas sacolas."
   ],
   [
    "I’m meeting the supervisor tomorrow at eight.",
    "Eu vou me reunir com o supervisor amanhã às oito."
   ],
   [
    "We’re stopping the decanter on Friday for maintenance.",
    "Nós vamos parar o decanter na sexta-feira para manutenção."
   ],
   [
    "The vibration is rising. The bearing is going to fail.",
    "A vibração está subindo. O rolamento vai falhar."
   ],
   [
    "Ana is checking the alignment with me tomorrow.",
    "Ana vai verificar o alinhamento comigo amanhã."
   ],
   [
    "I’ll send you the report after the test.",
    "Eu envio o relatório para você depois do teste."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: going to, will e plano marcado",
   "texto": "Os três futuros falam do que vem depois, mas contam histórias diferentes. I’m meeting the supervisor tomorrow diz que a reunião já está marcada. I’m going to meet the supervisor diz que você decidiu e pretende, talvez ainda sem hora fechada. I’ll meet the supervisor, dito de repente, soa como decisão tomada agora ou promessa. Will também aparece em plano marcado, com tom de compromisso: I will meet Ana tomorrow at eight. Para compromisso com hora e pessoa, o presente contínuo é a escolha típica de agenda.",
   "pares": [
    [
     "I’m checking the pump with Carlos tomorrow.",
     "Eu vou verificar a bomba com o Carlos amanhã."
    ],
    [
     "I’ll check the pump for you right now.",
     "Eu verifico a bomba para você agora mesmo."
    ]
   ]
  },
  "erros": [
   [
    "I meeting the supervisor tomorrow at eight.",
    "I’m meeting the supervisor tomorrow at eight.",
    "Compromisso marcado usa presente contínuo: I’m meeting, com am/is/are antes do verbo com -ing."
   ],
   [
    "I will to check the bearing tomorrow.",
    "I’ll check the bearing tomorrow.",
    "Depois de will, o verbo vai direto na forma base, sem to."
   ],
   [
    "She is go to travel next week.",
    "She is going to travel next week.",
    "Going to pede o verbo com -ing: is going to, nunca is go to."
   ]
  ],
  "resumo": [
   "Presente contínuo (Present Continuous) + tempo futuro é plano já marcado.",
   "Going to é intenção decidida e previsão com sinal visível.",
   "Will é decisão do momento, oferta, promessa e opinião.",
   "Sem palavra de tempo, o contexto decide se é agora ou plano futuro. Futuro no passado: was going to mostra plano que mudou: We were going to stop on Friday, but the part did not arrive. = Íamos parar na sexta, mas a peça não chegou.",
   "What are you doing tonight? pergunta a agenda da pessoa."
  ],
  "treino": [
   [
    "Monte o plano marcado: we / stop the decanter / on Friday",
    "We’re stopping the decanter on Friday. Parada programada usa presente contínuo com tempo futuro."
   ],
   [
    "Escolha: Listen to that noise! The bearing (will / is going to) fail.",
    "The bearing is going to fail. Previsão com sinal visível pede going to."
   ],
   [
    "Responda à oferta: The box is heavy. (ofereça ajuda com will)",
    "I’ll help you with the box. Oferta decidida na hora usa will, contraído para I’ll."
   ]
  ]
 },
 {
  "checklist": [
   "Você já consegue separar presente contínuo de agora e presente simples de rotina, com as regras de escrita do -ing e verbos de estado sem contínuo.",
   "Você já consegue contar o passado simples, com as regras de escrita do -ed e irregulares como found, went e took.",
   "Você já consegue usar was e were com passado contínuo para a ação interrompida: While I was measuring, the alarm rang.",
   "Você já consegue escolher will para decisão do momento, going to para plano e previsão com sinal, presente contínuo para compromisso marcado, e reconhecer was going to para plano que mudou.",
   "Você já consegue usar can, could (pedido e habilidade no passado), must, mustn’t, have to, don’t have to, should, may e might, e preposições de lugar, tempo e movimento (in/on/at, to/for/by/with/from, across/through, until), depend on, e reconhecer along/into/out of, arrive at (ponto/local) × arrive in (cidade/país) e past (passando por).",
   "Você já consegue ligar ideias com and, but, or, because, so, then, when, while, before, after e as soon as, sem repetir o sujeito quando ele é o mesmo.",
   "Você já consegue usar too (inclusive too hot to touch), enough, a few, a little, few/little sem a, lots of, plenty of, not much/not many e so...that, e reconhecer such...that (nota) e too = também no fim da frase, sem trocar contável com incontável, e usar someone/anyone/no one, something/anything/nothing, somewhere/anywhere/nowhere, everyone/everything/everywhere, another, other, others, the other, several e none of, sem dupla negação.",
   "Você já consegue comparar com comparativos e superlativos, as...as, not as...as, reconhecer less, fewer e the...the (nota), e formar advérbios de modo: bigger than, the most powerful, carefully, well, fast, hard/hardly, e reconhecer late/lately (nota) e near (perto) × nearly (quase).",
   "Você já consegue falar de hábito antigo com used to, negar com didn’t use to, separar be used to (estar acostumado) e reconhecer would de hábito passado e get used to.",
   "Você já consegue usar pronomes objeto, possessivos absolutos como mine e yours, reflexivos como myself e each other.",
   "Você já consegue separar Who called you? de Who did you call?, e deixar a preposição no fim da pergunta.",
   "Você já consegue usar o presente perfeito inicial (Present Perfect) com ever, never, just, already e yet, e reconhecer been × gone."
  ],
  "id": "rev-a2",
  "ideia": [
   "O A2 é o nível de contar história e fazer plano: o que aconteceu no turno, o que estava acontecendo quando o alarme tocou, o que você vai fazer amanhã. Leia o checklist e seja honesto com cada item. Depois faça as 12 perguntas sem consultar nada, falando as respostas em voz alta. As perguntas misturam os temas de propósito, porque na conversa ninguém avisa “agora é passado simples”. Nas linhas do checklist com vários assuntos, confira assunto por assunto: só marque a linha inteira quando todos saírem sem travar.",
   "Se um tema travar, não recomece o nível inteiro. Volte só à lição daquele ponto, releia o resumo e monte três frases suas sobre a planta com aquele molde. É assim que a revisão vira aprendizado: erro apontado, molde revisto, frase própria. Refaça o teste uma semana depois e compare os erros."
  ],
  "nivel": "A2",
  "objetivo": "Depois desta revisão você vai conferir se já conta o passado, planeja o futuro e usa os modais básicos sem travar.",
  "resumo": [
   "Agora é -ing, rotina é presente simples; passado conta o fato, contínuo mostra o fundo.",
   "Will decide agora, going to planeja ou prevê, presente contínuo marca compromisso.",
   "Must obriga, mustn’t proíbe, should aconselha, can mostra capacidade ou permissão.",
   "Too é demais, enough é o bastante, a few contável, a little incontável.",
   "Presente perfeito (Present Perfect) inicial: ever, never, just, already e yet, sem data fechada."
  ],
  "subtitulo": "Passado, futuro, modais e presente perfeito (Present Perfect) inicial para contar o que houve no turno.",
  "tipo": "revisao",
  "titulo": "Revisão e teste do nível A2",
  "treino": [
   [
    "Complete: Look! The decanter ___ (vibrate) now, but it normally ___ (run) smoothly.",
    "The decanter is vibrating now, but it normally runs smoothly. Now pede presente contínuo; normally pede presente simples com -s."
   ],
   [
    "Complete no passado: Yesterday we ___ (find) a leak and ___ (change) the seal.",
    "Yesterday we found a leak and changed the seal. Find é irregular, found; change é regular, changed."
   ],
   [
    "Complete: While I ___ (measure) the vibration, the alarm ___ (ring).",
    "While I was measuring the vibration, the alarm rang. A ação longa em andamento fica no passado contínuo; a interrupção, no passado simples."
   ],
   [
    "Escolha o futuro ensinado para cada caso: a) O telefone está tocando: I ___ (answer) it. b) Olhe as nuvens: It ___ (rain). c) Já combinei: I ___ (meet) the supervisor at seven tomorrow.",
    "I’ll answer it. It’s going to rain. I’m meeting the supervisor at seven tomorrow. Decisão do momento pede will, previsão com sinal pede going to e compromisso marcado pede presente contínuo."
   ],
   [
    "Complete com must ou mustn’t: You ___ wear ear protection (proteção auricular) here. You ___ smoke near the oil.",
    "You must wear ear protection here. You mustn’t smoke near the oil. Must é obrigação; mustn’t é proibição."
   ],
   [
    "Complete: Wait ___ me ___ the gate ___ I finish the inspection. (for, at, until) Ligue com resultado: The vibration was high. We stopped the decanter. (so)",
    "Wait for me at the gate until I finish the inspection. Wait pede for, lugar pontual pede at e until liga o tempo de espera. The vibration was high, so we stopped the decanter. So introduz o resultado; because introduziria o motivo."
   ],
   [
    "Complete com too, enough, few ou little: The oil is ___ hot to touch. The box isn’t big ___. I need a ___ minutes and a ___ oil. ___ left a wrench here, but I didn’t find ___ inside the housing; we need ___ seal. (someone / anything / another)",
    "The oil is too hot to touch. The box isn’t big enough. I need a few minutes and a little oil. Too é demais, enough é suficiente, few é contável e little é incontável. Someone left a wrench here, but I didn’t find anything inside the housing; we need another seal. Someone na afirmativa, anything com didn’t e another + singular."
   ],
   [
    "Complete: This motor is ___ (powerful) than the old one, and he aligned it ___ (careful).",
    "more powerful; carefully. Adjetivo longo usa more; careful vira carefully."
   ],
   [
    "Complete com used to: Before, I ___ (work) the night shift, but now I work days.",
    "Before, I used to work the night shift, but now I work days. Used to mostra hábito antigo que acabou."
   ],
   [
    "Complete: This analyzer is ___ (mine / my). Give it to ___ (me / I). I checked the motor by ___ (myself / me).",
    "This analyzer is mine. Give it to me. I checked the motor by myself. Mine dispensa nome depois, me é objeto e by myself é sozinho."
   ],
   [
    "Monte as duas perguntas: a) Quem ligou para você? b) Para quem você ligou?",
    "Who called you? Who did you call? Na pergunta de sujeito não há did; na de objeto, o did aparece e o verbo fica na base."
   ],
   [
    "Complete com ever, never, just ou yet: Have you ___ checked a decanter? No, I have ___ checked one. I have ___ finished the route, but I haven’t sent the report ___.",
    "Have you ever checked a decanter? No, I have never checked one. (Também vale: No, I haven’t.) I have just finished the route, but I haven’t sent the report yet. Ever pergunta experiência, never nega, just é agora mesmo e yet fecha a negativa."
   ]
  ],
  "n": 31
 },
 {
  "como": {
   "formula": "SUJEITO + HAVE OU HAS + PARTICÍPIO + RESTO",
   "linhas": [
    [
     "Afirmativa",
     "sujeito + have ou has + particípio",
     "I have worked here for years.",
     "Eu trabalho aqui há anos."
    ],
    [
     "Negativa",
     "sujeito + have ou has + not + particípio",
     "We haven’t changed the seal yet.",
     "Nós ainda não trocamos o selo."
    ],
    [
     "Pergunta",
     "have ou has + sujeito + particípio + resto",
     "Have you ever seen this vibration before?",
     "Você já viu esta vibração antes?"
    ]
   ],
   "notas": [
    "Have vai com I, you, we e they. Has vai com he, she e it. O particípio não muda: he has done, she has seen, it has broken.",
    "For mede a duração: for two hours, for years. Since marca o começo: since Monday, since 2020. Os dois ligam o passado ao agora.",
    "Existência no presente perfeito (Present Perfect): There has been a leak this week. = Houve um vazamento esta semana.",
    "Particípios irregulares que você vai usar muito, com a forma base: be–been, see–seen, do–done, break–broken, take–taken, give–given, find–found e write–written. Aprenda cada um junto com o verbo, como uma peça só. Yet fica normalmente no fim da frase em pergunta e negação: Have you finished yet? I haven’t finished yet. Também pode vir antes do particípio: I haven’t yet finished. Already fica normalmente no meio: I have already finished (também pode ir no fim: I have finished already)."
   ]
  },
  "confunde": {
   "pares": [
    [
     "I changed the bearing last week.",
     "Eu troquei o rolamento na semana passada."
    ],
    [
     "I have changed the bearing three times.",
     "Eu já troquei o rolamento três vezes."
    ]
   ],
   "texto": "O passado simples fecha a ação em um tempo definido e terminado: yesterday, last week, in 2020. O Present Perfect deixa a porta aberta para o agora: experiência, resultado ou período que continua. Por isso dizemos I changed the seal yesterday, com data, mas I have changed the seal, sem data e com resultado agora. Se a frase tem quando exato e terminado, o Present Perfect sai de cena.",
   "titulo": "Não confunda com: passado simples"
  },
  "erros": [
   [
    "I have changed the oil yesterday.",
    "I changed the oil yesterday.",
    "Yesterday é tempo definido e terminado, então pede passado simples, sem have."
   ],
   [
    "She have seen this problem before.",
    "She has seen this problem before.",
    "Com she, usamos has, e não have."
   ],
   [
    "We work here since 2020.",
    "We have worked here since 2020.",
    "Since ligando passado e agora pede Present Perfect, não presente simples."
   ]
  ],
  "exemplos": [
   [
    "I have lived in this city for ten years.",
    "Eu moro nesta cidade há dez anos."
   ],
   [
    "Have you ever traveled by plane?",
    "Você já viajou de avião alguma vez?"
   ],
   [
    "She has never eaten sushi.",
    "Ela nunca comeu sushi."
   ],
   [
    "We have just arrived home.",
    "Nós acabamos de chegar em casa."
   ],
   [
    "He has already finished his homework.",
    "Ele já terminou a lição de casa."
   ],
   [
    "I have worked here for years.",
    "Eu trabalho aqui há anos."
   ],
   [
    "The bearing has broken, so the motor is stopped now.",
    "O rolamento quebrou, então o motor está parado agora."
   ],
   [
    "We have checked the alignment three times since the shutdown.",
    "Nós já verificamos o alinhamento três vezes desde a parada."
   ],
   [
    "Have you taken the vibration readings yet?",
    "Você já coletou as leituras de vibração?"
   ],
   [
    "The team has found oil in the decanter bowl.",
    "A equipe encontrou óleo no tambor do decanter."
   ]
  ],
  "id": "g13",
  "ideia": [
   "O Present Perfect existe para ligar passado e presente na mesma frase. Ele não conta uma história fechada com data; ele mostra experiência de vida, uma ação passada cujo resultado importa agora, ou um período que começou antes e ainda não acabou. Quando você diz I have worked here for years, você não está falando de um dia específico. Você está dizendo que começou no passado e continua aqui, agora.",
   "Em português, resolvemos isso com já, nunca, ainda, faz tempo ou com o presente mesmo: trabalho aqui há anos, já vi isso, ainda não terminei. Em inglês, essa ligação tem forma própria: have ou has mais o particípio do verbo. É uma das estruturas que mais separa quem só traduz de quem realmente pensa em inglês, porque ela muda o foco da data para o resultado. As palavras ever, never, already, yet e just são as companheiras naturais dessa estrutura. Ever pergunta experiência, never nega experiência, already diz que já aconteceu, yet aparece em pergunta e negação para ainda, e just mostra que acabou de acontecer."
  ],
  "n": 32,
  "nivel": "B1",
  "objetivo": "Depois desta lição você vai conseguir falar da sua experiência, de serviços já feitos e de situações que começaram no passado e continuam até hoje.",
  "quando": {
   "intro": "Use o Present Perfect para experiência sem data, para ação passada com efeito visível agora e para período que ainda não terminou. Se você sabe e diz quando aconteceu, com yesterday ou last week, use o passado simples.",
   "sinais": [
    "ever e never: experiência de vida",
    "already: já aconteceu",
    "yet: já na pergunta, ainda não na negativa",
    "just: acabou de acontecer",
    "for e since: duração até agora; resultado agora: a máquina parou"
   ]
  },
  "resumo": [
   "Have ou has mais particípio liga passado e agora.",
   "Serve para experiência, resultado agora e período aberto.",
   "Ever, never, already, yet e just são sinais típicos.",
   "For mede duração; since marca o começo.",
   "Com yesterday ou last week, use passado simples."
  ],
  "subtitulo": "Ligar o passado com o agora: experiência, resultado e tempo que continua.",
  "titulo": "Presente perfeito · Present Perfect: have e has mais particípio",
  "treino": [
   [
    "Complete: I ___ worked here for years. Opções: have, has, did.",
    "Resposta: have. Com I usamos have, e for years mostra período que continua até agora."
   ],
   [
    "Escolha a certa: We have checked the pump yesterday ou We checked the pump yesterday?",
    "Resposta: We checked the pump yesterday. Yesterday é tempo definido e pede passado simples."
   ],
   [
    "Complete, com sentido de ainda: Have you finished the readings ___? Opções: already, yet, since.",
    "Resposta: yet. Em pergunta com sentido de ainda, yet vai no fim da frase."
   ]
  ]
 },
 {
  "como": {
   "formula": "IF + CONDIÇÃO, RESULTADO",
   "linhas": [
    [
     "Afirmativa",
     "if + presente, sujeito + will + verbo base",
     "If the vibration increases, we will stop the machine.",
     "Se a vibração aumentar, nós vamos parar a máquina."
    ],
    [
     "Negativa",
     "unless + presente, sujeito + will + verbo base",
     "Unless the temperature drops, we will stop the pump.",
     "Se a temperatura não cair, nós vamos parar a bomba."
    ],
    [
     "Pergunta",
     "what + will ou would + sujeito + verbo + if + condição",
     "What would you do if the seal leaked?",
     "O que você faria se o selo vazasse?"
    ]
   ],
   "notas": [
    "Tipo 0 é fato e regra: if you heat water, it boils. Os dois lados ficam no presente porque o resultado sempre acontece.",
    "Tipo 1 é possibilidade real: if mais presente de um lado, will mais verbo base do outro. Para marcar só o futuro, não coloque will logo depois do if nesse tipo. Will ali pode aparecer com sentido de disposição/querer: If you will wait here, I will check it, se você puder esperar aqui, eu verifico.",
    "Tipo 2 é hipótese: if mais passado, would mais verbo base. If I had time, I would check it. Não é passado de verdade; é imaginação ou desejo. Tipo 3 imagina outro passado: if we had changed the bearing, the motor wouldn’t have failed. Ele serve para arrependimento e lição aprendida depois de uma falha."
   ]
  },
  "confunde": {
   "pares": [
    [
     "If the temperature rises, we will stop the decanter.",
     "Se a temperatura subir, nós vamos parar o decanter."
    ],
    [
     "If the temperature rose, we would stop the decanter.",
     "Se a temperatura subisse, nós pararíamos o decanter."
    ]
   ],
   "texto": "O tipo 1 fala de possibilidade real: a vibração pode subir e nós vamos parar a máquina. O tipo 2 fala de hipótese distante: se eu tivesse tempo, eu verificaria, mas na realidade não tenho. A diferença está na fórmula: presente com will no tipo 1, passado com would no tipo 2. Trocar will por would muda a certeza da frase e pode confundir uma instrução de operação.",
   "titulo": "Não confunda com: tipo 1 e tipo 2"
  },
  "erros": [
   [
    "If the vibration will increase, we will stop the machine.",
    "If the vibration increases, we will stop the machine.",
    "No tipo 1, depois do if usamos presente simples; o will fica só no resultado."
   ],
   [
    "If I would have time, I would check the pump.",
    "If I had time, I would check the pump.",
    "No tipo 2, depois do if usamos passado simples; o would fica só no resultado."
   ],
   [
    "Unless you don’t change the seal, it will leak.",
    "Unless you change the seal, it will leak.",
    "Neste aviso, unless já significa se não; o don’t extra inverteria o sentido. (Unless com negativa existe em outros sentidos: Unless you don’t want to go...)."
   ]
  ],
  "exemplos": [
   [
    "If you heat water, it boils.",
    "Se você aquecer a água, ela ferve."
   ],
   [
    "If it rains tomorrow, we will stay at home.",
    "Se chover amanhã, nós vamos ficar em casa."
   ],
   [
    "If I had more money, I would travel more.",
    "Se eu tivesse mais dinheiro, eu viajaria mais."
   ],
   [
    "Unless you hurry, you will miss the bus.",
    "Se você não se apressar, vai perder o ônibus."
   ],
   [
    "What would you do if you won a prize?",
    "O que você faria se ganhasse um prêmio?"
   ],
   [
    "If the vibration increases, we will stop the machine.",
    "Se a vibração aumentar, nós vamos parar a máquina."
   ],
   [
    "If the oil level drops, the alarm sounds.",
    "Se o nível do óleo cair, o alarme toca."
   ],
   [
    "If I had time, I would check the alignment today.",
    "Se eu tivesse tempo, eu verificaria o alinhamento hoje."
   ],
   [
    "If we had changed the bearing, the motor wouldn’t have failed.",
    "Se tivéssemos trocado o rolamento, o motor não teria falhado."
   ],
   [
    "Unless we replace the seal, the pump will leak again.",
    "Se não trocarmos o selo, a bomba vai vazar de novo."
   ]
  ],
  "id": "g15",
  "ideia": [
   "A condicional liga uma condição a um resultado: se isto acontecer, aquilo acontece. Ela é a estrutura do raciocínio de manutenção, porque você vive testando cenários: se a temperatura subir, a gente para; se eu tivesse tempo, eu verificaria; se tivéssemos trocado o rolamento, o motor não teria falhado. Cada tipo de condicional mostra o quanto aquela situação é real, possível ou só imaginada.",
   "Em português, o se faz quase todo o trabalho e o verbo muda de forma: se subir, se tivesse, se tivesse trocado. Em inglês, a lógica é parecida, mas cada tipo tem uma fórmula fixa de tempos verbais. Quando você aprende as fórmulas, para de traduzir palavra por palavra e escolhe o tipo pelo sentido: fato, possibilidade real, hipótese ou arrependimento do passado. A palavra unless significa se não e encurta a frase: unless the vibration drops, we will stop. Ela é muito usada em instrução de operação e vale aprender junto com o if."
  ],
  "n": 33,
  "nivel": "B1",
  "objetivo": "Depois desta lição você vai conseguir explicar o que acontece se a vibração subir e o que você faria com mais tempo. A condicional 3, do passado imaginado, vem no item 50 (B2).",
  "quando": {
   "intro": "Use o tipo 0 para fato e regra que sempre se repete, o tipo 1 para possibilidade real no futuro, o tipo 2 para hipótese ou desejo distante da realidade. O tipo 3, do passado imaginado, aparece aqui só como prévia e é ensinado a fundo no item 50 (B2). Unless entra no lugar de if not.",
   "sinais": [
    "if mais presente, presente: fato e regra",
    "if mais presente, will: possibilidade real",
    "if mais passado, would: hipótese",
    "if mais had mais particípio, would have mais particípio: passado imaginado",
    "unless: se não; if I were you: se eu fosse você, para conselho (no hipotético formal, o be vira were para todas as pessoas: if I were, if he were; na fala informal ouve-se if I was, e em condição real do passado é was: If I was late yesterday, sorry (se eu me atrasei ontem, desculpe))"
   ]
  },
  "resumo": [
   "Tipo 0: fato e regra, presente dos dois lados.",
   "Tipo 1: if mais presente, will no resultado.",
   "Tipo 2: if mais passado, would no resultado.",
   "Tipo 3 (prévia do item 50): passado imaginado com would have.",
   "Unless significa se não; no aviso comum, não some outro not (unless you check, não unless you don’t check)."
  ],
  "subtitulo": "Falar de regras, possibilidades reais e situações imaginadas.",
  "titulo": "Condicionais: if, will e would",
  "treino": [
   [
    "Complete: If the vibration increases, we ___ stop the machine. Opções: will, would, would have.",
    "Resposta: will. É possibilidade real, tipo 1: if mais presente e will no resultado."
   ],
   [
    "Complete: If I ___ time, I would check the alignment. Opções: have, had, will have.",
    "Resposta: had. É hipótese, tipo 2: if mais passado e would no resultado."
   ],
   [
    "Escolha a certa: If the oil will drop, the alarm sounds ou If the oil drops, the alarm sounds?",
    "Resposta: If the oil drops, the alarm sounds. Depois do if não usamos will; é regra, tipo 0."
   ]
  ]
 },
 {
  "como": {
   "formula": "SUJEITO + BE NO TEMPO CERTO + PARTICÍPIO + RESTO",
   "linhas": [
    [
     "Afirmativa",
     "sujeito + is/was/will be/has been + particípio",
     "The bearing was replaced yesterday.",
     "O rolamento foi trocado ontem."
    ],
    [
     "Negativa",
     "sujeito + be + not + particípio",
     "The pump was not repaired last week.",
     "A bomba não foi consertada na semana passada."
    ],
    [
     "Pergunta",
     "be + sujeito + particípio + ?",
     "Was the motor tested after the shutdown?",
     "O motor foi testado depois da parada?"
    ]
   ],
   "notas": [
    "O tempo fica só no be: is checked (presente), was replaced (passado), will be tested (futuro), has been repaired (já foi consertado, com resultado agora).",
    "O particípio é a terceira forma do verbo: check, checked, checked; replace, replaced, replaced; make, made, made; write, wrote, written.",
    "Use by + agente só quando essa informação importa: The report was written by the supervisor. Sem importância, corte o by e a frase fica mais limpa."
   ]
  },
  "confunde": {
   "pares": [
    [
     "The technician replaced the bearing yesterday.",
     "O técnico trocou o rolamento ontem."
    ],
    [
     "The bearing was replaced yesterday.",
     "O rolamento foi trocado ontem."
    ]
   ],
   "texto": "Na ativa, o sujeito faz a ação: The technician replaced the bearing. Na passiva, o sujeito recebe a ação: The bearing was replaced. Outra confusão comum é com adjetivo depois de be: The door is closed pode descrever o estado da porta agora, como adjetivo, e não necessariamente a ação de alguém fechando. O contexto decide. Se há um momento da ação, como yesterday ou last night, é passiva de ação. Se só descreve como a coisa está, funciona como estado.",
   "titulo": "Não confunda com: voz ativa e adjetivo"
  },
  "erros": [
   [
    "The bearing was replace yesterday.",
    "The bearing was replaced yesterday.",
    "Depois de was, use o particípio replaced, não a forma base replace."
   ],
   [
    "The motor is check every day.",
    "The motor is checked every day.",
    "Falta o particípio: is mais checked, com ed no final."
   ],
   [
    "The report was wrote by me.",
    "The report was written by me.",
    "Write é irregular: write, wrote, written. Na passiva entra written."
   ]
  ],
  "exemplos": [
   [
    "English is spoken in many countries.",
    "Inglês é falado em muitos países."
   ],
   [
    "Dinner is served at seven in this hotel.",
    "O jantar é servido às sete neste hotel."
   ],
   [
    "My car was repaired last Friday.",
    "Meu carro foi consertado na sexta-feira passada."
   ],
   [
    "The tickets will be sent tomorrow.",
    "Os ingressos serão enviados amanhã."
   ],
   [
    "The house has been cleaned for the visit.",
    "A casa já foi limpa para a visita."
   ],
   [
    "The oil temperature is checked every shift.",
    "A temperatura do óleo é verificada a cada turno."
   ],
   [
    "The bearing was replaced during the shutdown.",
    "O rolamento foi trocado durante a parada."
   ],
   [
    "The decanter will be tested before the start-up.",
    "O decanter será testado antes da partida."
   ],
   [
    "The seal has been replaced and the leak has stopped.",
    "O selo já foi trocado e o vazamento parou."
   ],
   [
    "The vibration report was written by the technician.",
    "O relatório de vibração foi escrito pelo técnico."
   ]
  ],
  "id": "g16",
  "ideia": [
   "Na voz ativa, quem faz a ação vem primeiro: o técnico trocou o rolamento. Na voz passiva, o foco muda para a coisa que recebeu a ação: o rolamento foi trocado. Isso existe porque, em muitos momentos, quem fez não importa, não se sabe, ou é óbvio. Num relatório de manutenção, o importante é o estado da máquina, não o nome de quem apertou o parafuso. Por isso a passiva aparece tanto em manual, relatório, aviso e notícia.",
   "Em português acontece a mesma coisa: dizemos “o óleo foi trocado” e “a porta foi fechada”. A diferença é que em inglês a estrutura central é sempre a mesma e bem visível: uma forma do verbo be mais o particípio do verbo principal. Na fala também existe get + particípio, sobretudo para algo ruim que aconteceu: The seal got damaged, o selo foi danificado. A forma com be é a segura para escrever e para o relatório. O tempo verbal fica no be: is, was, will be, has been. O particípio não muda. Se você dominar essa peça fixa, consegue montar a passiva em qualquer tempo sem decorar uma estrutura nova para cada um."
  ],
  "n": 34,
  "nivel": "B1",
  "objetivo": "Você vai conseguir escrever e entender frases de relatório e de manual, como dizer que um rolamento foi trocado, que o óleo é verificado todo dia e que a máquina será testada amanhã.",
  "quando": {
   "intro": "Use a passiva quando quem fez a ação não importa, não é conhecido ou não deve ser o centro da frase. É a linguagem típica de relatório, manual, placa de aviso e descrição de processo na planta. Se o agente importa de verdade, ele pode aparecer no final com by, mas isso é exceção, não regra.",
   "sinais": [
    "Relatório e manual: The oil is checked every day. = O óleo é verificado todo dia.",
    "Quem fez é desconhecido: My bike was stolen. = Minha bicicleta foi roubada.",
    "Quem fez é óbvio: The decanter was stopped for cleaning. = O decanter foi parado para limpeza.",
    "Resultado mais importante que a pessoa: The problem has been solved. = O problema já foi resolvido (resultado agora).",
    "Agente com by só quando importa: replaced by the team = trocado pela equipe"
   ]
  },
  "resumo": [
   "Passiva central é be mais particípio, sempre nessa ordem: is checked, was replaced. Na fala, get + particípio também aparece, sobretudo para algo ruim: The seal got damaged.",
   "O tempo verbal fica no be: is, was, will be, has been.",
   "Use quando quem fez não importa ou não se sabe.",
   "É a forma natural de relatório, manual e aviso.",
   "By mais agente só quando essa pessoa importa."
  ],
  "subtitulo": "Falar do que foi feito sem precisar dizer quem fez.",
  "titulo": "Voz passiva · Passive Voice",
  "treino": [
   [
    "Complete: The pump ___ repaired last week. (was / is / will)",
    "Resposta: was. Last week é passado, então was mais repaired."
   ],
   [
    "Complete, falando da rotina de hoje: The oil ___ checked every shift. (is / was / be)",
    "Resposta: is. É rotina no presente: is checked."
   ],
   [
    "Escolha a certa: a) The seal was change. b) The seal was changed.",
    "Resposta: b. Depois de was, o verbo vai para o particípio changed."
   ]
  ]
 },
 {
  "como": {
   "formula": "NOME + WHO / WHICH / THAT + RESTO DA FRASE",
   "linhas": [
    [
     "Afirmativa",
     "pessoa + who + verbo",
     "The man who called you is my brother.",
     "O homem que ligou para você é meu irmão."
    ],
    [
     "Exemplo",
     "coisa + which/that + sujeito + verbo",
     "The part that we ordered has not arrived.",
     "A peça que pedimos ainda não chegou."
    ],
    [
     "Pergunta",
     "who/which dentro da pergunta maior",
     "Do you know the woman who works at night?",
     "Você conhece a mulher que trabalha à noite?"
    ]
   ],
   "notas": [
    "Who é para pessoa, which é para coisa e that serve para os dois, principalmente na conversa. Sem vírgula, identificando qual é, that é muito comum também em texto formal; com vírgulas, comentário extra, usa-se which (nunca that).",
    "Dá para omitir that, which ou who quando ele é objeto da frase e não há vírgulas: The part we ordered arrived. Com vírgulas, comentário extra, não dá para omitir: The pump, which is ten years old, still works well. Não dá para omitir quando ele é o sujeito: the sensor which failed, porque failed precisa de sujeito.",
    "Vírgulas mudam o sentido de forma simples: sem vírgula, a informação identifica qual é; com vírgulas, é só um comentário extra sobre algo já identificado."
   ]
  },
  "confunde": {
   "pares": [
    [
     "Who measured the vibration this morning?",
     "Quem mediu a vibração esta manhã?"
    ],
    [
     "The technician who measured the vibration is here.",
     "O técnico que mediu a vibração está aqui."
    ]
   ],
   "texto": "Who também aparece em pergunta direta: Who measured the vibration? Nesse caso ele abre a pergunta e não cola duas frases. Já o who relativo vem depois de um nome: the technician who measured the vibration. O mesmo vale para that, que tem outros trabalhos em inglês. O teste prático é olhar o que vem antes: se há um nome logo antes e uma informação colada nele, é pronome relativo. Se a palavra abre a frase perguntando, é pergunta.",
   "titulo": "Não confunda com: who de pergunta e that de outra função"
  },
  "erros": [
   [
    "The sensor who failed was replaced.",
    "The sensor which failed was replaced.",
    "Sensor é coisa, então which ou that, não who."
   ],
   [
    "The man which called you is outside.",
    "The man who called you is outside.",
    "Man é pessoa, então who, não which."
   ],
   [
    "The part that we ordered it arrived today.",
    "The part that we ordered arrived today.",
    "Não repita o objeto com it: that já faz esse papel na frase."
   ]
  ],
  "exemplos": [
   [
    "The woman who lives next door is a nurse.",
    "A mulher que mora ao lado é enfermeira."
   ],
   [
    "I bought a phone that takes good photos.",
    "Comprei um celular que tira boas fotos."
   ],
   [
    "I remember the day when the bearing failed.",
    "Eu me lembro do dia em que o rolamento falhou."
   ],
   [
    "The operator whose shift starts at six is here.",
    "O operador cujo turno começa às seis está aqui."
   ],
   [
    "This is the plant where we test the decanters.",
    "Esta é a planta onde testamos os decanters."
   ],
   [
    "The technician who measured the vibration wrote the report.",
    "O técnico que mediu a vibração escreveu o relatório."
   ],
   [
    "The sensor which failed was on the decanter.",
    "O sensor que falhou estava no decanter."
   ],
   [
    "The bearing that we replaced was very hot.",
    "O rolamento que trocamos estava muito quente."
   ],
   [
    "The pump, which is ten years old, still works well.",
    "A bomba, que tem dez anos, ainda funciona bem."
   ],
   [
    "We need a seal that fits this shaft.",
    "Precisamos de um selo que encaixe neste eixo."
   ]
  ],
  "id": "g17",
  "ideia": [
   "Sem pronome relativo, você fala em frases curtas e repetidas: O técnico chegou. O técnico mediu a vibração. Com who, as duas viram uma só: o técnico que mediu a vibração chegou. A ideia central é colar uma informação extra logo depois do nome, para identificar de quem ou de quê você está falando. Isso deixa a fala mais natural e o relatório mais claro, principalmente quando há vários motores, sensores e pessoas na mesma planta.",
   "Em português usamos que para quase tudo: a pessoa que, a peça que, o lugar que. Em inglês há uma divisão simples: who para pessoa, which para coisa e that para os dois, muito comum na conversa e também em texto formal, desde que sem vírgulas. Whose mostra posse e vem sempre antes de um nome: the technician whose report arrived, o técnico cujo relatório chegou; the operator whose shift starts at six, o operador cujo turno começa às seis. Não é uma estrutura de enfeite: ela resolve o problema prático de dizer exatamente qual pessoa ou qual peça, entre várias possíveis. Para lugar, o relativo é where: the plant where I work, a planta onde eu trabalho. Para tempo, é when: the day when the bearing failed, o dia em que o rolamento falhou. Where e when já trazem a preposição dentro deles: não diga the plant where I work in."
  ],
  "n": 35,
  "nivel": "B1",
  "objetivo": "Você vai conseguir descrever pessoas, peças e equipamentos com uma frase só, como o técnico que mediu a vibração ou o sensor que falhou, sem repetir o nome toda vez.",
  "quando": {
   "intro": "Use who, which ou that logo depois de um nome, para acrescentar a informação que identifica esse nome. É muito comum ao descrever uma peça pelo que ela faz, uma pessoa pelo trabalho dela ou um equipamento pelo problema que apresentou. Se a informação é só um comentário extra, ela vem entre vírgulas.",
   "sinais": [
    "Identificar uma pessoa: the technician who measured the vibration",
    "Identificar uma coisa: the sensor which failed yesterday",
    "Para os dois: the part that we ordered",
    "Posse com whose: the operator whose shift starts at six",
    "Lugar e tempo: the plant where I work; the day when it failed = a planta onde trabalho; o dia em que falhou"
   ]
  },
  "resumo": [
   "Who é para pessoa e which é para coisa.",
   "That serve para os dois, na conversa e em texto formal sem vírgulas.",
   "Whose é posse, where é lugar e when é tempo: the plant where I work.",
   "Sem vírgula identifica; com vírgula é comentário extra.",
   "Quando é objeto, dá para omitir: the part we ordered."
  ],
  "subtitulo": "Ligar duas frases sem repetir a mesma palavra.",
  "titulo": "Pronomes relativos: who, which, that, whose, where, when",
  "treino": [
   [
    "Complete: The technician ___ checked the motor is here. (who / which)",
    "Resposta: who, porque technician é pessoa."
   ],
   [
    "Complete: The seal ___ we bought does not fit. (that / who)",
    "Resposta: that, porque seal é coisa; também daria para omitir."
   ],
   [
    "Complete com where ou when: This is the workshop ___ we repair the pumps. I remember the night ___ the alarm rang.",
    "where; when. Where marca o lugar, when marca o tempo."
   ]
  ]
 },
 {
  "como": {
   "formula": "PREPOSIÇÃO + VERBO-ING / TO + VERBO PARA FINALIDADE",
   "linhas": [
    [
     "Afirmativa",
     "verbo + ing ou verbo + to + verbo",
     "We finished checking the alignment.",
     "Terminamos de verificar o alinhamento."
    ],
    [
     "Negativa",
     "do not want/need + to + verbo",
     "I do not want to work tonight.",
     "Não quero trabalhar hoje à noite."
    ],
    [
     "Pergunta",
     "Do you want/need + to + verbo + ?",
     "Do you need to replace this seal?",
     "Você precisa trocar este selo?"
    ]
   ],
   "notas": [
    "No molde did nothing but/except, o verbo fica na forma base, sem -ing: He did nothing but wait. = Ele não fez nada além de esperar. Fora desse molde, except é preposição e aceita nome ou -ing: everything except singing, tudo, exceto cantar. E about to + verbo é prestes a: I am about to start the pump. = Estou prestes a ligar a bomba.",
    "Depois de preposição comum, verbo com ing: before starting, after stopping, without asking, good at measuring, interested in learning. Atenção: o to de want to check não é preposição, é a marca do infinitivo; já em look forward to (aguardar com expectativa, estar ansioso por), o to é preposição e pede ing: I look forward to checking it. = Estou ansioso para verificar isso.",
    "Stop muda de sentido: stop to check é parar para verificar; stop checking é parar de verificar. A forma muda a história inteira.",
    "Want e need pedem to e não aceitam that com outra pessoa: I want you to check the motor, e não a forma com that."
   ]
  },
  "confunde": {
   "pares": [
    [
     "I stopped to check the temperature.",
     "Parei para verificar a temperatura."
    ],
    [
     "I stopped checking the temperature at noon.",
     "Parei de verificar a temperatura ao meio-dia."
    ]
   ],
   "texto": "As duas frases parecem iguais, mas dizem coisas opostas. Stop to check significa parar uma coisa para fazer outra: você estava andando e parou para verificar. Stop checking significa encerrar a própria verificação: você estava verificando e parou de verificar. O mesmo cuidado vale para remember: remember to check é lembrar de verificar (antes de fazer); remember checking é lembrar de ter verificado (depois de fazer) (prévia; a fundo no item 69), mas no trabalho o par mais importante é stop. Antes de falar, pergunte: parei para fazer ou parei de fazer? A resposta escolhe a forma.",
   "titulo": "Não confunda com: stop to check e stop checking"
  },
  "erros": [
   [
    "I want that you check the motor.",
    "I want you to check the motor.",
    "Want pede pessoa mais to mais verbo, sem that no meio."
   ],
   [
    "Before to start, check the oil level.",
    "Before starting, check the oil level.",
    "Depois de before, que é preposição, o verbo leva ing."
   ],
   [
    "We finished to measure the vibration.",
    "We finished measuring the vibration.",
    "Finish pede ing: finish measuring, finish cleaning, finish working."
   ]
  ],
  "exemplos": [
   [
    "I enjoy listening to music in the car.",
    "Eu gosto de ouvir música no carro."
   ],
   [
    "She decided to study English every day.",
    "Ela decidiu estudar inglês todos os dias."
   ],
   [
    "Thank you for helping me with the bags.",
    "Obrigado por me ajudar com as sacolas."
   ],
   [
    "We need to buy food for the weekend.",
    "Precisamos comprar comida para o fim de semana."
   ],
   [
    "Reading before bed helps me sleep.",
    "Ler antes de dormir me ajuda a dormir."
   ],
   [
    "Check the oil before starting the decanter.",
    "Verifique o óleo antes de ligar o decanter."
   ],
   [
    "He is good at measuring vibration on motors.",
    "Ele é bom em medir vibração em motores."
   ],
   [
    "We stopped the pump to check the seal.",
    "Paramos a bomba para verificar o selo."
   ],
   [
    "Avoid touching the shaft while it is turning.",
    "Evite tocar no eixo enquanto ele está girando."
   ],
   [
    "They plan to replace the bearing during the shutdown.",
    "Eles planejam trocar o rolamento durante a parada."
   ]
  ],
  "id": "g18",
  "ideia": [
   "Em inglês, um verbo pode virar quase um nome com ing: working, measuring, checking. Atenção: esse gerúndio do inglês não é o gerúndio português em -ndo (trabalhando); aqui o verbo com -ing funciona como nome, o ato de trabalhar. Assim ele pode ser sujeito da frase, como em medir a vibração leva tempo, e pode vir depois de preposição: before starting, after cleaning, good at measuring. A outra forma, to mais verbo, aponta para um objetivo ou uma intenção: I stopped to check the oil, parei para verificar o óleo. Uma forma trata a ação como coisa; a outra aponta para a finalidade.",
   "O português usa o infinitivo em muitos lugares onde o inglês pede ing, e é aí que o brasileiro tropeça: antes de começar vira before starting, não before to start. Além disso, alguns verbos pedem ing depois deles e outros pedem to, e isso se aprende em blocos curtos de uso real. Não tente traduzir palavra por palavra; aprenda a combinação pronta, como finish checking e want to check, do mesmo jeito que você aprende o nome de uma peça."
  ],
  "n": 36,
  "nivel": "B1",
  "objetivo": "Você vai conseguir dizer antes de ligar a máquina, para verificar o óleo e terminei de medir, escolhendo entre working e to work sem travar no meio da frase.",
  "quando": {
   "intro": "Use ing depois de preposição, como sujeito da frase e depois de verbos como finish (terminar), avoid (evitar), keep (continuar) e enjoy (gostar de). Use to mais verbo para finalidade, depois de want (querer), need (precisar, com pessoa: I need to...), decide (decidir) e plan (planejar), e depois de adjetivo como easy ou important: It is easy to check, é fácil verificar; It is important to stop, é importante parar. Na dúvida, pergunte se a ideia é finalidade: se for para fazer algo, é to.",
   "sinais": [
    "Depois de preposição: before starting the decanter",
    "Finalidade: I stopped to check the oil level.",
    "Verbos com ing: finish measuring, avoid touching",
    "Verbos com to: want to rest, need to replace",
    "Stop to check (parar para) × stop checking (parar de)"
   ]
  },
  "resumo": [
   "Depois de preposição comum, verbo com ing: before starting. Moldes fixos à parte: did nothing but/except + forma base (nothing but wait = nada além de esperar) e about to + verbo (about to start = prestes a começar).",
   "To mais verbo mostra finalidade: para verificar.",
   "Finish, avoid, keep e enjoy pedem ing.",
   "Want, decide e plan pedem to. Need, com pessoa, pede to: I need to replace the seal. Coisa que precisa ser feita: needs + -ing, The seal needs replacing = O selo precisa ser trocado — prévia; a fundo no item 53.",
   "Stop to check é diferente de stop checking."
  ],
  "subtitulo": "Quando usar verbo com ing e quando usar to mais verbo.",
  "titulo": "Gerúndio e infinitivo: working e to work",
  "treino": [
   [
    "Complete: Check the level before ___ the pump. (starting / to start)",
    "Resposta: starting, porque depois de before vem ing."
   ],
   [
    "Complete: We stopped ___ the seal. (to check / checking), com sentido de finalidade.",
    "Resposta: to check. Paramos para verificar, então finalidade com to."
   ],
   [
    "Escolha a certa: a) I want that he helps. b) I want him to help.",
    "Resposta: b. Want pede pessoa mais to mais verbo."
   ]
  ]
 },
 {
  "como": {
   "formula": "VERBO + PARTÍCULA (ON / OFF / UP / OUT / DOWN)",
   "linhas": [
    [
     "Afirmativa",
     "verbo + partícula + objeto",
     "Please turn off the decanter now.",
     "Por favor, desligue o decanter agora."
    ],
    [
     "Negativa",
     "do not + verbo + partícula + objeto",
     "Do not take off your gloves here.",
     "Não tire suas luvas aqui."
    ],
    [
     "Pergunta",
     "Can you + verbo + partícula + objeto + ?",
     "Can you find out why the oil temperature is rising?",
     "Você pode descobrir por que a temperatura do óleo está subindo?"
    ]
   ],
   "notas": [
    "Nos separáveis, o objeto pode ir no meio: turn the motor off ou turn off the motor. Com pronome, ele vai sempre no meio: turn it off, nunca a forma com it no final.",
    "Nos inseparáveis, a partícula fica colada ao verbo: look for the key, look at the gauge (olhe para o medidor). Não separe look for nem look at com o objeto no meio.",
    "Aprenda por situação e com uma frase sua de verdade: ao desligar a bomba, diga turn it off; ao chegar, I came back. Uso real fixa melhor que lista."
   ]
  },
  "confunde": {
   "pares": [
    [
     "I am looking for the vibration sensor.",
     "Estou procurando o sensor de vibração."
    ],
    [
     "Look at the vibration sensor on the motor.",
     "Olhe para o sensor de vibração no motor."
    ]
   ],
   "texto": "Look for é procurar algo que você ainda não achou: I am looking for my wrench. Look at é olhar para algo que já está na sua frente: Look at the temperature gauge. = Olhe para o medidor de temperatura. Trocar os dois muda o pedido inteiro. Check out pode significar verificar com cuidado em conversa informal, mas também tem outros sentidos, como sair do hotel. No relatório, prefira check ou inspect, que são claros e profissionais. Na dúvida entre um phrasal verb novo e um verbo simples que você domina, use o simples e seja entendido.",
   "titulo": "Não confunda com: look for, look at e check out"
  },
  "erros": [
   [
    "Please turn off it now.",
    "Please turn it off now.",
    "Com pronome it, ele vai no meio: turn it off."
   ],
   [
    "The decanter broke downed last night.",
    "The decanter broke down last night.",
    "O passado fica no verbo break, que vira broke; down não muda."
   ],
   [
    "I am looking the manual for the pump.",
    "I am looking for the manual for the pump.",
    "Procurar é look for; sem o for, a frase fica incompleta."
   ]
  ],
  "exemplos": [
   [
    "I get up at five every day.",
    "Eu levanto às cinco todos os dias."
   ],
   [
    "Please put on your jacket. It is cold.",
    "Por favor, vista sua jaqueta. Está frio."
   ],
   [
    "She took off her shoes at the door.",
    "Ela tirou os sapatos na porta."
   ],
   [
    "We need to find out his new address.",
    "Precisamos descobrir o novo endereço dele."
   ],
   [
    "I will come back home after lunch.",
    "Vou voltar para casa depois do almoço."
   ],
   [
    "Turn on the motor and listen to the bearing.",
    "Ligue o motor e escute o rolamento."
   ],
   [
    "The pump broke down during the night shift.",
    "A bomba quebrou durante o turno da noite."
   ],
   [
    "We carried out an inspection of the decanter.",
    "Realizamos uma inspeção do decanter."
   ],
   [
    "Look for the manual before you set up the sensor.",
    "Procure o manual antes de montar o sensor."
   ],
   [
    "He pointed out a crack in the seal housing.",
    "Ele apontou uma trinca na carcaça do selo."
   ]
  ],
  "id": "g19",
  "ideia": [
   "Um phrasal verb é um verbo comum junto de uma partícula pequena como on, off, up, out ou down, e a combinação ganha um sentido novo. Turn sozinho é virar; turn off é desligar. Break é quebrar; break down, falando de máquina, é parar de funcionar, quebrar no sentido de pane. Não dá para adivinhar tudo pela tradução das partes, por isso esses verbos se aprendem como uma peça inteira, ligada a uma situação real da sua rotina.",
   "Eles existem porque o inglês falado prefere essas combinações curtas e concretas ao verbo formal de origem latina. No manual pode aparecer carry out an inspection, realizar uma inspeção; na conversa, o colega diz check the motor ou look at this, olhe isto. Para você, o caminho prático é estudar por blocos de situação: ligar e desligar, procurar e descobrir, vestir e tirar, máquina que para e trabalho que começa. Poucos verbos bem dominados valem mais que uma lista enorme decorada."
  ],
  "n": 37,
  "nivel": "B1",
  "objetivo": "Você vai conseguir usar com segurança os phrasal verbs mais comuns do trabalho e do dia a dia, como turn off (desligar), find out (descobrir), break down (parar de funcionar) e carry out (realizar), colocando o objeto no lugar certo.",
  "quando": {
   "intro": "Use phrasal verbs na conversa do dia a dia, nas instruções de trabalho e ao falar de máquina que liga, desliga, para ou é montada. Alguns também aparecem em relatório, como carry out e point out (apontar), que são mais formais. O segredo é reconhecer a combinação inteira, e não traduzir palavra por palavra.",
   "sinais": [
    "Ligar e desligar: turn on the motor, turn off the pump",
    "Procurar e descobrir: look for the tool, find out the cause",
    "Máquina e trabalho: break down (parar de funcionar), set up (montar), carry out (realizar)",
    "Rotina: get up (levantar-se), wake up (acordar), put on (vestir), take off (tirar), come back (voltar)",
    "Com pronome, no meio: turn it off"
   ]
  },
  "resumo": [
   "Phrasal verb é uma peça inteira, com sentido novo.",
   "Turn on liga e turn off desliga equipamento.",
   "Nos separáveis, com pronome, ele vai no meio: turn it off. Nos inseparáveis, depois da partícula: look for it.",
   "Look for procura; look at olha para algo visível.",
   "Estude por blocos de situação da sua rotina."
  ],
  "subtitulo": "Verbo mais partícula, com sentido novo e muito usado.",
  "titulo": "Phrasal verbs: verbo + partícula",
  "treino": [
   [
    "Complete: Please turn ___ the pump before cleaning it. (off / on)",
    "Resposta: off. Desligar equipamento é turn off."
   ],
   [
    "Escolha a certa: a) Turn off it. b) Turn it off.",
    "Resposta: b. O pronome it vai entre o verbo e a partícula."
   ],
   [
    "Complete: The motor ___ down during the shift. (broke / breaked)",
    "Resposta: broke. O passado de break é broke; down fica igual."
   ]
  ]
 },
 {
  "como": {
   "formula": "CAUSA COM BECAUSE / CONSEQUÊNCIA COM SO OU THEREFORE / CONTRASTE COM ALTHOUGH OU HOWEVER",
   "linhas": [
    [
     "Afirmativa",
     "frase + because + causa",
     "We stopped the decanter because the vibration was high.",
     "Paramos o decanter porque a vibração estava alta."
    ],
    [
     "Contraste",
     "although + frase, + frase principal",
     "Although the seal was new, it did not stop the leak.",
     "Embora o selo fosse novo, ele não parou o vazamento."
    ],
    [
     "Pergunta",
     "Why + pergunta? Because + resposta",
     "Why did you stop the pump? Because the bearing was hot.",
     "Por que você parou a bomba? Porque o rolamento estava quente."
    ]
   ],
   "notas": [
    "However geralmente começa frase nova, com vírgula depois: The temperature was high. However, the motor kept running. Também pode vir no meio, entre vírgulas.",
    "Although já traz o contraste, então não use but na mesma frase. Escolha um só: Although it was hot, we continued, ou It was hot, but we continued.",
    "Because pede uma frase completa depois; because of pede um nome: because the oil was low, mas because of the low oil level."
   ]
  },
  "confunde": {
   "pares": [
    [
     "We stopped because the temperature was high.",
     "Paramos porque a temperatura estava alta."
    ],
    [
     "We stopped because of the high temperature.",
     "Paramos por causa da temperatura alta."
    ]
   ],
   "texto": "Os dois falam de causa, mas pedem continuações diferentes. Because vem antes de uma frase completa, com sujeito e verbo: because the oil was low. Because of vem antes de um nome ou de verbo com ing: because of the low oil, because of the shutdown. Se depois da causa há um verbo conjugado, use because. Se há só um nome, use because of. Esse teste simples resolve quase todos os casos no relatório e na conversa.",
   "titulo": "Não confunda com: because e because of"
  },
  "erros": [
   [
    "Although it was hot, but we continued.",
    "Although it was hot, we continued.",
    "Although já mostra contraste; o but a mais deve sair."
   ],
   [
    "We stopped because of the oil was low.",
    "We stopped because the oil was low.",
    "Depois vem frase completa, então because, sem of."
   ],
   [
    "The vibration was high, however we continued the test.",
    "The vibration was high. However, we continued the test.",
    "However pede pausa forte antes e vírgula depois dele."
   ]
  ],
  "exemplos": [
   [
    "I stayed home because I was tired.",
    "Fiquei em casa porque estava cansado."
   ],
   [
    "It was raining, so we took a taxi.",
    "Estava chovendo, então pegamos um táxi."
   ],
   [
    "Although the food was simple, it was delicious.",
    "Embora a comida fosse simples, estava deliciosa."
   ],
   [
    "The hotel was expensive. However, the room was excellent.",
    "O hotel era caro. No entanto, o quarto era excelente."
   ],
   [
    "First wash your hands, then eat lunch.",
    "Primeiro lave as mãos, depois almoce."
   ],
   [
    "The bearing was hot because the oil level was low.",
    "O rolamento estava quente porque o nível de óleo estava baixo."
   ],
   [
    "The vibration increased; therefore, we stopped the decanter.",
    "A vibração aumentou; portanto, paramos o decanter."
   ],
   [
    "Although the alignment was correct, the pump still vibrated.",
    "Embora o alinhamento estivesse correto, a bomba ainda vibrava."
   ],
   [
    "First isolate the motor, then remove the seal, and finally clean the housing.",
    "Primeiro isole o motor, depois remova o selo e, finalmente, limpe a carcaça."
   ],
   [
    "The report was late because of the shutdown.",
    "O relatório atrasou por causa da parada."
   ]
  ],
  "id": "g20",
  "ideia": [
   "Frases soltas contam os fatos, mas não mostram a relação entre eles. Conectivo é a palavra que mostra essa relação: isto aconteceu porque aquilo aconteceu; isto aconteceu, portanto aquilo vem depois; apesar disto, aquilo continuou. Num relatório de vibração, essa ligação é o coração do texto: a temperatura subiu porque o óleo estava baixo, portanto paramos a máquina. Sem conectivo, o leitor precisa adivinhar a lógica; com conectivo, a lógica fica visível.",
   "Em português você já faz isso com porque, então, embora, porém e portanto. A boa notícia é que a lógica é a mesma; o que muda é a posição e a pontuação de cada palavra em inglês. Because cola a causa na mesma frase. Although abre a frase de contraste e dispensa o but. However é mais formal, começa frase nova ou vem entre vírgulas. Therefore mostra consequência em texto escrito, enquanto so faz o mesmo trabalho na conversa. Aprender o lugar de cada um evita o erro mais comum do brasileiro, que é usar dois conectivos para uma relação só."
  ],
  "n": 38,
  "nivel": "B1",
  "objetivo": "Você vai conseguir ligar ideias em conversa e em relatório: explicar a causa com because, a consequência com so e therefore, o contraste com although e however, e a ordem de um procedimento com first, then e finally.",
  "quando": {
   "intro": "Use because para causa, so e therefore para consequência, although, but e however para contraste, e first, then e finally para a ordem de um procedimento. Em conversa, prefira because, so e but. Em relatório, however e therefore deixam o texto mais profissional. Uma relação pede um conectivo só.",
   "sinais": [
    "Causa: The motor stopped because it was hot.",
    "Consequência: The oil was low, so we stopped the pump.",
    "Contraste: Although it was hot, we continued the test.",
    "Ordem: First check the oil. Then start the motor. Finally, record the temperature.",
    "Consequência formal: therefore"
   ]
  },
  "resumo": [
   "Because mostra a causa, com frase completa depois.",
   "So e therefore mostram a consequência.",
   "Although dispensa o but na mesma frase.",
   "However geralmente começa frase nova, com vírgula depois; também pode vir no meio, entre vírgulas.",
   "First, then e finally mostram a ordem dos passos."
  ],
  "subtitulo": "Ligar causa, consequência, contraste e ordem dos passos.",
  "titulo": "Conectivos: although, however, because, therefore",
  "treino": [
   [
    "Complete: We stopped the pump ___ the seal was leaking. (because / because of)",
    "Resposta: because, pois depois vem frase completa com verbo."
   ],
   [
    "Escolha a certa: a) Although it rained, but we went. b) Although it rained, we went.",
    "Resposta: b. Um conectivo de contraste basta na frase."
   ],
   [
    "Complete a ordem: ___ check the oil, then start the motor. (First / Finally)",
    "Resposta: First. Finally fecha a sequência, não abre."
   ]
  ]
 },
 {
  "como": {
   "formula": "SUJEITO + HAVE/HAS + BEEN + VERBO-ING + FOR/SINCE",
   "linhas": [
    [
     "Afirmativa",
     "have/has been + verbo-ing",
     "The decanter has been running for ten hours.",
     "O decanter está rodando há dez horas."
    ],
    [
     "Negativa",
     "haven’t/hasn’t been + verbo-ing",
     "I haven’t been sleeping well lately.",
     "Eu não tenho dormido bem ultimamente."
    ],
    [
     "Pergunta",
     "Have/Has + sujeito + been + verbo-ing?",
     "How long have you been working here?",
     "Há quanto tempo você trabalha aqui?"
    ],
    [
     "Resposta curta",
     "Yes/No + sujeito + have/has(n’t)",
     "Yes, it has. No, it hasn’t.",
     "Sim. Não. (repita o auxiliar have/has)"
    ]
   ],
   "notas": [
    "Been é fixo: have been, has been. Nunca have being nem has be.",
    "Verbos de estado como know (saber/conhecer), believe (acreditar) e own (possuir) normalmente não usam a forma contínua: I have known him for years, nunca I have been knowing him no uso comum.",
    "Na fala, have been vira ’ve been e has been vira ’s been: I’ve been waiting, She’s been working."
   ]
  },
  "confunde": {
   "pares": [
    [
     "I have checked five motors today.",
     "Eu já verifiquei cinco motores hoje."
    ],
    [
     "I have been checking motors all morning.",
     "Venho verificando motores a manhã toda. Duração e atividade."
    ]
   ],
   "texto": "Os dois ligam passado e presente, mas o foco muda. O simples olha para o resultado ou para a quantidade: I have read three reports today, já li três relatórios, o número importa. A forma contínua olha para a duração e para a atividade: I have been reading reports all morning, passei a manhã lendo, o tempo importa. Com ação longa, os dois podem estar certos: I have worked here for ten years e I have been working here for ten years são quase iguais. Mas com quantidade fechada, só o simples funciona: I have checked five motors, nunca I have been checking five motors para dizer que terminei os cinco. E com estado, só o simples: I have known Ana since 2020.",
   "titulo": "Não confunda com: Present Perfect simples"
  },
  "erros": [
   [
    "I am working here since 2020.",
    "I have been working here since 2020.",
    "Desde um ponto no passado até agora pede have been + -ing, não o presente com am."
   ],
   [
    "She has been knowing the supervisor for years.",
    "She has known the supervisor for years.",
    "Know é verbo de estado e normalmente não usa a forma contínua. Use o presente perfeito simples (Present Perfect)."
   ],
   [
    "We have been waiting since two hours.",
    "We have been waiting for two hours.",
    "For vem antes de período, two hours. Since vem antes de momento, since two o’clock."
   ]
  ],
  "exemplos": [
   [
    "I have been studying English for two years.",
    "Eu estudo inglês há dois anos."
   ],
   [
    "It has been raining since this morning.",
    "Está chovendo desde esta manhã."
   ],
   [
    "She has been waiting for the bus for twenty minutes.",
    "Ela está esperando o ônibus há vinte minutos."
   ],
   [
    "We have been living in this house since 2019.",
    "Nós moramos nesta casa desde 2019."
   ],
   [
    "He is tired because he has been working all night.",
    "Ele está cansado porque vem trabalhando a noite toda."
   ],
   [
    "The motor has been vibrating since the start of the shift.",
    "O motor está vibrando desde o início do turno."
   ],
   [
    "We have been measuring the vibration for three hours.",
    "Nós estamos medindo a vibração há três horas."
   ],
   [
    "The bearing has been making a strange noise since yesterday.",
    "O rolamento está fazendo um ruído estranho desde ontem."
   ],
   [
    "How long has the decanter been running without a stop?",
    "Há quanto tempo o decanter está rodando sem parar?"
   ],
   [
    "They have been monitoring the alignment since Monday.",
    "Eles vêm monitorando o alinhamento desde segunda-feira."
   ]
  ],
  "id": "g36",
  "ideia": [
   "Imagine o motor vibrando desde as seis da manhã e agora são duas da tarde. A vibração começou no passado, continuou o tempo todo e o problema ainda está na sua frente. Em português você diz: O motor está vibrando desde as seis da manhã. Em inglês, a frase natural é: The motor has been vibrating since six in the morning. Esse é o Present Perfect Continuous. Ele junta três ideias numa frase só: começou antes, durou um tempo e tem ligação com agora. É uma ponte entre passado e presente, com foco na duração.",
   "A estrutura é sempre have ou has + been + verbo com -ing. I have been working, she has been checking, the decanter has been running. O been nunca muda. Para dizer a duração, use for com um período: for two hours, for three days, for a long time. Para dizer o ponto de início, use since com um momento: since Monday, since six o’clock, since 2020. A diferença para o Present Perfect simples é de foco. I have checked the motor mostra o resultado: já verifiquei, está feito. I have been checking the motor mostra o processo e a duração: venho verificando, estou nisso há um tempo. Se o resultado final importa mais, use o simples. Se o tempo gasto importa mais, use a forma contínua (Present Perfect Continuous)."
  ],
  "n": 39,
  "nivel": "B1",
  "objetivo": "Depois desta lição você vai dizer há quanto tempo algo vem acontecendo, usando have/has been + verbo com -ing, for e since, e vai saber quando preferir o Present Perfect simples.",
  "quando": {
   "intro": "Use o Present Perfect Continuous quando a ação começou no passado e continua agora, ou acabou de parar mas deixou um sinal visível no presente. A pergunta clássica é How long have you been...?, que significa Há quanto tempo você vem...? Se a resposta é uma duração com for ou um início com since, esse tempo é o candidato natural.",
   "sinais": [
    "for + período: for two hours, for a week",
    "since + início: since Monday, since 6 a.m.",
    "How long have you been waiting?",
    "ação contínua até agora: It has been raining all day",
    "sinal agora: Your hands are dirty. Have you been fixing the pump? = Suas mãos estão sujas. Você vem consertando a bomba?"
   ]
  },
  "resumo": [
   "Estrutura: have/has been + verbo com -ing. Been nunca muda.",
   "For + período: for two hours. Since + início: since Monday.",
   "Foco na duração e no processo, não no resultado final.",
   "How long have you been...? pergunta há quanto tempo.",
   "Estado, no uso comum, não usa a forma contínua: I have known him for years."
  ],
  "subtitulo": "A ação começou no passado, durou um tempo e ainda importa agora: a duração até este momento.",
  "titulo": "Presente perfeito contínuo · Present Perfect Continuous: have been + -ing",
  "treino": [
   [
    "Complete: The pump ___ running since six. (has been / is)",
    "The pump has been running since six. Since marca o início no passado e a ação continua, então precisa de has been + -ing."
   ],
   [
    "Escolha, dizendo que os cinco já estão prontos: I have (checked / been checking) five motors today.",
    "I have checked five motors today. Quantidade fechada e resultado pedem o Present Perfect simples."
   ],
   [
    "Corrija: He has been working here since three years.",
    "He has been working here for three years. Three years é período, então usa for, não since."
   ]
  ]
 },
 {
  "como": {
   "formula": "SUJEITO + HAD + PARTICÍPIO PASSADO",
   "linhas": [
    [
     "Afirmativa",
     "sujeito + had + particípio",
     "The team had finished the inspection.",
     "A equipe já tinha terminado a inspeção."
    ],
    [
     "Negativa",
     "sujeito + hadn’t + particípio",
     "We hadn’t seen that fault before.",
     "Nós não tínhamos visto aquela falha antes."
    ],
    [
     "Pergunta",
     "Had + sujeito + particípio?",
     "Had you checked the oil before the test?",
     "Você tinha verificado o óleo antes do teste?"
    ],
    [
     "Resposta curta",
     "Yes/No + sujeito + had(n’t)",
     "Yes, I had. No, I hadn’t.",
     "Sim, tinha. Não, não tinha."
    ]
   ],
   "notas": [
    "Particípio é a terceira forma: check-checked-checked, see-saw-seen, break-broke-broken, do-did-done.",
    "Had serve para todos: I had, he had, we had. Não existe has no Past Perfect.",
    "Already e just ficam entre had e o particípio: had already stopped, had just left."
   ]
  },
  "confunde": {
   "pares": [
    [
     "We checked the oil and then started the motor.",
     "Verificamos o óleo e depois ligamos o motor. Ordem natural, passado simples."
    ],
    [
     "When we started the motor, we had already checked the oil.",
     "Quando ligamos o motor, já tínhamos verificado o óleo. Volta no tempo, Past Perfect."
    ]
   ],
   "texto": "Se você conta as ações na ordem em que aconteceram, o passado simples resolve: We checked the oil, then we started the motor. Verificamos, depois ligamos. O problema aparece quando você inverte a ordem na frase: When we started the motor, we checked the oil pode soar como se a verificação viesse depois ou ao mesmo tempo. Para deixar claro que a verificação foi antes, diga: When we started the motor, we had already checked the oil. Pense numa linha do tempo com dois pontos no passado. O ponto mais perto de agora é a referência, em passado simples. O ponto mais longe, anterior, é o Past Perfect. Se só há um ponto no passado, é passado simples: Yesterday the motor stopped, nunca Yesterday the motor had stopped sozinho, sem referência.",
   "titulo": "Não confunda com: passado simples para tudo"
  },
  "erros": [
   [
    "When I arrived, the motor had already stop.",
    "When I arrived, the motor had already stopped.",
    "Depois de had vai o particípio stopped. A parada foi antes da chegada; na forma cuidada, essa anterioridade usa had + particípio. (Com already, o passado simples também aparece na conversa: When I arrived, the motor already stopped.)"
   ],
   [
    "She had went home before the meeting.",
    "She had gone home before the meeting.",
    "Depois de had vai o particípio gone, não o passado went."
   ],
   [
    "Yesterday I had checked the pump.",
    "Yesterday I checked the pump.",
    "Sem referência a outro momento passado, o normal é o passado simples."
   ]
  ],
  "exemplos": [
   [
    "When I got home, my wife had already cooked dinner.",
    "Quando cheguei em casa, minha esposa já tinha feito o jantar."
   ],
   [
    "She was tired because she had worked all day.",
    "Ela estava cansada porque tinha trabalhado o dia todo."
   ],
   [
    "We had never visited that city before.",
    "Nós nunca tínhamos visitado aquela cidade antes."
   ],
   [
    "By the time the film started, we had bought popcorn.",
    "Quando o filme começou, nós já tínhamos comprado pipoca."
   ],
   [
    "He told me he had lost his keys the day before.",
    "Ele me disse que tinha perdido as chaves no dia anterior."
   ],
   [
    "When we arrived, the decanter had already stopped.",
    "Quando chegamos, o decanter já tinha parado."
   ],
   [
    "The bearing failed because nobody had checked the lubrication.",
    "O rolamento falhou porque ninguém tinha verificado a lubrificação."
   ],
   [
    "By the time the supervisor called, we had measured the vibration twice.",
    "Quando o supervisor ligou, nós já tínhamos medido a vibração duas vezes."
   ],
   [
    "Had you noticed the noise before the shutdown?",
    "Você tinha percebido o ruído antes da parada?"
   ],
   [
    "After the team had aligned the motor, the vibration dropped.",
    "Depois que a equipe tinha alinhado o motor, a vibração caiu."
   ]
  ],
  "id": "g37",
  "ideia": [
   "Às vezes o passado tem dois andares. Você chega na planta às oito e descobre que o motor já tinha parado às seis. Parar aconteceu antes de você chegar, e as duas coisas estão no passado. Em português: Quando eu cheguei, o motor já tinha parado. Em inglês: When I arrived, the motor had already stopped. O Past Perfect é esse andar mais antigo do passado. Ele não serve para contar qualquer coisa antiga. Ele serve para deixar claro que uma ação terminou antes de outra ação passada, que é o ponto de referência da história.",
   "A estrutura é had + particípio passado, para todos os sujeitos: I had checked, she had checked, they had checked. Had não muda. Na fala vira ’d: I’d already checked. Palavras como before, after, by the time, already, just e never ajudam a marcar a ordem. By the time we arrived, the team had cleaned the decanter significa: Quando chegamos, a equipe já tinha limpado o decanter. Atenção: se a ordem já está clara com before ou after e as ações estão na sequência natural, o passado simples muitas vezes basta: After we checked the oil, we started the motor. O Past Perfect entra quando você volta no tempo na história ou quando quer deixar a anterioridade bem explícita."
  ],
  "n": 40,
  "nivel": "B1",
  "objetivo": "Depois desta lição você vai organizar duas ações no passado, mostrando qual aconteceu primeiro, com had + particípio e palavras como before, after e by the time.",
  "quando": {
   "intro": "Use o Past Perfect quando você está contando algo no passado e precisa voltar um passo para trás, para uma ação anterior. Ele aparece muito em relatórios de falha: o que já tinha acontecido antes da parada, antes da inspeção ou antes da sua chegada. Sem um segundo momento no passado como referência, ele normalmente não aparece sozinho.",
   "sinais": [
    "before / after: before we arrived",
    "by the time: by the time the shift ended",
    "already, just, never com had",
    "When I arrived, it had already stopped",
    "duas ações passadas, uma antes da outra"
   ]
  },
  "resumo": [
   "Passado perfeito (Past Perfect): had + particípio, igual para todos os sujeitos.",
   "Ele marca a ação mais antiga entre duas ações no passado.",
   "Sinais: before, after, by the time, already, just, never.",
   "Ordem natural da história pode ficar só no passado simples.",
   "Sem um segundo momento passado, dito ou claro no contexto, o normal é o passado simples; não use Past Perfect sozinho sem referência."
  ],
  "subtitulo": "O passado do passado: uma ação que já tinha acontecido antes de outra ação no passado.",
  "titulo": "Passado perfeito · Past Perfect: had + particípio",
  "treino": [
   [
    "Complete: When we arrived, the test ___ already finished. (had / has)",
    "When we arrived, the test had already finished. A referência arrived está no passado, então o anterior usa had."
   ],
   [
    "Escolha a forma: She had (broke / broken) the seal before the inspection.",
    "She had broken the seal before the inspection. Depois de had vai o particípio broken."
   ],
   [
    "Monte: by the time / we / got there / the decanter / had stopped",
    "By the time we got there, the decanter had stopped. By the time marca a referência e had stopped marca o que foi antes."
   ]
  ]
 },
 {
  "como": {
   "formula": "SAY (THAT) + FRASE · TELL + PESSOA + (THAT) + FRASE",
   "linhas": [
    [
     "Say",
     "sujeito + said (that) + frase",
     "Ana said that the motor was hot.",
     "Ana disse que o motor estava quente."
    ],
    [
     "Tell",
     "sujeito + told + pessoa + (that) + frase",
     "Ana told me that the motor was hot.",
     "Ana me disse que o motor estava quente."
    ],
    [
     "Backshift",
     "presente volta um passo no passado",
     "He said he would check the seal.",
     "Ele disse que verificaria o selo."
    ],
    [
     "Sem volta",
     "verdade ainda válida pode ficar no presente",
     "She said the decanter is very old.",
     "Ela disse que o decanter é muito antigo."
    ]
   ],
   "notas": [
    "Nunca He said me. Ou He said that..., He said to me that..., ou He told me that... Tell sem pessoa também fica incompleto nesse sentido.",
    "Yesterday vira the day before (no dia anterior), last night vira the night before (na noite anterior), ago vira before: two days before (dois dias antes).",
    "Se você relata no mesmo lugar e no mesmo dia, here e today podem ficar. A troca depende do novo ponto de vista."
   ]
  },
  "confunde": {
   "pares": [
    [
     "He said that the pump was ready.",
     "Ele disse que a bomba estava pronta."
    ],
    [
     "He told me that the pump was ready.",
     "Ele me disse que a bomba estava pronta. Tell com me depois."
    ]
   ],
   "texto": "Say foca no conteúdo, tell foca na pessoa que recebe. Por isso say aceita frase direto: She said she was busy. Tell exige a pessoa: She told me she was busy. Dizer She told she was busy ou She said me she was busy são dois erros clássicos. Expressões fixas: say hello (dizer olá), say thank you (dizer obrigado); tell the truth (dizer a verdade), tell a story (contar uma história), tell a lie (contar uma mentira). Outra confusão é achar que o backshift é obrigatório sempre. Se o supervisor acabou de dizer The motor is hot e o motor continua quente, você pode relatar He said the motor is hot, mantendo o presente porque ainda é verdade. O backshift mostra distância; o presente mostra que vale agora.",
   "titulo": "Não confunda com: say e tell"
  },
  "erros": [
   [
    "He said me that the motor was hot.",
    "He told me that the motor was hot.",
    "Com a pessoa me depois, o verbo é tell. Say não aceita pessoa logo em seguida."
   ],
   [
    "She told that she was busy.",
    "She told me that she was busy.",
    "Tell nesse sentido precisa da pessoa que recebe: told me, told us, told the team."
   ],
   [
    "He said he will check it today. (relatando no dia seguinte)",
    "He said he would check it that day.",
    "Relatando depois, will volta para would e today vira that day."
   ]
  ],
  "exemplos": [
   [
    "Maria said that she was tired.",
    "Maria disse que estava cansada."
   ],
   [
    "He told me that he would call later.",
    "Ele me disse que ligaria depois."
   ],
   [
    "They said they lived near the plant.",
    "Eles disseram que moravam perto da planta."
   ],
   [
    "She told us she couldn’t come that day.",
    "Ela nos disse que não poderia vir naquele dia."
   ],
   [
    "My brother said he had bought a new car.",
    "Meu irmão disse que tinha comprado um carro novo."
   ],
   [
    "The supervisor said that the vibration was too high.",
    "O supervisor disse que a vibração estava alta demais."
   ],
   [
    "He told the team that the decanter would stop at noon.",
    "Ele disse à equipe que o decanter pararia ao meio-dia."
   ],
   [
    "Ana said she had checked the bearing the day before.",
    "Ana disse que tinha verificado o rolamento no dia anterior."
   ],
   [
    "They told me the motor was making a noise there.",
    "Eles me disseram que o motor estava fazendo ruído lá."
   ],
   [
    "She said the plant is far from her house.",
    "Ela disse que a planta fica longe da casa dela (continua sendo verdade)."
   ]
  ],
  "id": "g38",
  "ideia": [
   "No trabalho você vive relatando fala dos outros: O supervisor disse que o motor estava quente. A equipe falou que ia parar o decanter. Isso é Reported Speech, o discurso indireto. Você conta o conteúdo com suas palavras, sem aspas. A frase direta é: The supervisor said, I am checking the pump now. O relato é: The supervisor said that he was checking the pump then. Repare nas trocas: I virou he, am checking virou was checking e now virou then. O relato muda o ponto de vista, e a gramática acompanha essa mudança.",
   "A troca mais conhecida é o backshift, a volta de um passo no tempo verbal quando o verbo de relato está no passado: presente simples vira passado simples, presente contínuo vira passado contínuo, presente perfeito (Present Perfect) vira passado perfeito (Past Perfect), passado simples também vira Past Perfect quando a anterioridade importa (I checked vira he said he had checked), will vira would, can vira could. He said, I will check it vira He said he would check it. Mas atenção para não transformar isso em regra cega. Se a informação continua verdadeira agora, o presente pode ficar: She said the plant is in Cuiabá, porque a planta continua lá. Com says, no presente, também não há volta. Say e tell também têm regra clara: say não pede pessoa logo depois, tell pede. Say something, tell someone something. He said that..., mas He told me that..."
  ],
  "n": 41,
  "nivel": "B1",
  "objetivo": "Depois desta lição você vai relatar o que alguém disse, escolhendo entre say e tell, ajustando o tempo verbal e trocando marcadores como today e here.",
  "quando": {
   "intro": "Use Reported Speech para passar recado, resumir reunião e escrever relatório sem aspas. O that depois de say e tell é opcional na fala: He said he was busy. = Ele disse que estava ocupado. Pronomes e marcadores mudam conforme o novo ponto de vista.",
   "sinais": [
    "say (that) + frase, sem pessoa logo depois",
    "tell + pessoa + (that) + frase",
    "today vira that day, tomorrow vira the next day",
    "here vira there, now vira then, this vira that",
    "will vira would, can vira could, is vira was"
   ]
  },
  "resumo": [
   "Say (that) + frase. Tell + pessoa + (that) + frase.",
   "Backshift: is vira was, will vira would, can vira could.",
   "Relatando depois ou de outro lugar: today vira that day, here vira there, now vira then. No mesmo dia e lugar, podem ficar.",
   "Se ainda é verdade, o presente pode ficar no relato.",
   "Pronome muda conforme quem conta a história agora."
  ],
  "subtitulo": "Say e tell, a volta do tempo verbal e a troca de hoje, aqui e pronomes quando você relata uma fala.",
  "titulo": "Discurso indireto · Reported Speech: contar o que disseram",
  "treino": [
   [
    "Relate: Ana said, I am busy today. (no dia seguinte)",
    "Ana said that she was busy that day. I vira she, am vira was e today vira that day."
   ],
   [
    "Escolha: He (said / told) me the decanter was ready.",
    "He told me the decanter was ready. Depois vem a pessoa me, então o verbo é told."
   ],
   [
    "Relate mantendo a verdade: She said, The plant is in Cuiabá.",
    "She said the plant is in Cuiabá. (Também vale com that: She said that the plant is in Cuiabá.) Como continua verdade, o presente is pode ficar, sem backshift obrigatório."
   ]
  ]
 },
 {
  "como": {
   "formula": "MODAL + VERBO NA FORMA BASE (OUGHT TO / HAD BETTER + VERBO)",
   "linhas": [
    [
     "Dedução forte",
     "must + verbo",
     "The seal must be damaged.",
     "O selo deve estar danificado."
    ],
    [
     "Possibilidade",
     "might/may + verbo",
     "It might be an alignment problem.",
     "Pode ser um problema de alinhamento."
    ],
    [
     "Impossível",
     "can’t + verbo",
     "It can’t be the new motor.",
     "Não pode ser o motor novo."
    ],
    [
     "Conselho",
     "should / ought to / had better + verbo",
     "You should rest. You had better stop now.",
     "Você deveria descansar. É melhor parar agora."
    ]
   ],
   "notas": [
    "Negativa de conselho: shouldn’t. You shouldn’t run the pump dry. = Você não deveria deixar a bomba funcionar a seco. Had better not: You had better not wait. = É melhor você não esperar.",
    "Mustn’t é proibição, não dedução negativa. Para não pode ser, use can’t be.",
    "Dedução em andamento: modal + be + -ing — It must be running, deve estar funcionando; It might be leaking, pode estar vazando.",
    "May também pede permissão formal: May I come in? = Posso entrar? Might é um pouco mais incerto que may.",
    "Preferência usa would rather + verbo base (prefiro fazer): I would rather stop now, prefiro parar agora. Com than para o outro lado: I would rather stop than risk the bearing, prefiro parar a arriscar o rolamento. Preferência também com prefer: I prefer to check it early / I prefer checking early (prefiro verificar cedo); would prefer + to: I would prefer to stop now (preferiria parar agora)."
   ]
  },
  "confunde": {
   "pares": [
    [
     "You must wear gloves in this area.",
     "Você tem que usar luvas nesta área. Obrigação."
    ],
    [
     "It must be a bearing fault.",
     "Deve ser uma falha de rolamento. Dedução."
    ]
   ],
   "texto": "O mesmo must tem dois trabalhos. You must wear gloves é obrigação: você tem que usar luvas, é regra. It must be the bearing é dedução: deve ser o rolamento, é conclusão. Quem mostra o sentido é o contexto e o verbo seguinte. Must be seguido de adjetivo ou nome costuma ser dedução: He must be tired, It must be a fault. Must seguido de ação que a pessoa controla costuma ser obrigação: You must check the oil. Na negativa a diferença fica ainda mais importante. Mustn’t é proibição: You mustn’t touch that valve. Para dedução negativa, não pode ser, o inglês usa can’t: It can’t be the valve. Trocar os dois muda completamente a mensagem e pode gerar confusão séria em área de risco.",
   "titulo": "Não confunda com: must de obrigação e must de dedução"
  },
  "erros": [
   [
    "It mustn’t be the motor. We tested it.",
    "It can’t be the motor. We tested it.",
    "Não pode ser, como dedução, é can’t be. Mustn’t significa proibido."
   ],
   [
    "You should to check the oil.",
    "You should check the oil.",
    "Depois de should o verbo vai direto, sem to. Só ought leva to."
   ],
   [
    "You had better to stop now.",
    "You had better stop now.",
    "Had better já vem pronto e pede verbo direto, sem to depois."
   ]
  ],
  "exemplos": [
   [
    "He must be tired after the long trip.",
    "Ele deve estar cansado depois da viagem longa."
   ],
   [
    "It might rain later, so take an umbrella.",
    "Pode chover mais tarde, então leve um guarda-chuva."
   ],
   [
    "She can’t be at home. Her car isn’t there.",
    "Ela não pode estar em casa. O carro dela não está lá."
   ],
   [
    "You should drink more water in this heat.",
    "Você deveria beber mais água neste calor."
   ],
   [
    "We ought to leave early to avoid traffic.",
    "Nós deveríamos sair cedo para evitar o trânsito."
   ],
   [
    "The vibration is very high. It must be the bearing.",
    "A vibração está muito alta. Deve ser o rolamento."
   ],
   [
    "It may be a lubrication problem, not alignment.",
    "Pode ser um problema de lubrificação, não de alinhamento."
   ],
   [
    "It can’t be the seal. We changed it yesterday.",
    "Não pode ser o selo. Nós o trocamos ontem."
   ],
   [
    "You should measure the temperature before the test.",
    "Você deveria medir a temperatura antes do teste."
   ],
   [
    "You had better stop the decanter before it overheats.",
    "É melhor você parar o decanter antes que ele superaqueça."
   ]
  ],
  "id": "g39",
  "ideia": [
   "Você ouve um ruído forte no rolamento e a temperatura subiu. Você conclui: deve ser o rolamento. Em inglês: It must be the bearing. Esse must não é obrigação. É dedução, uma conclusão forte baseada em evidência. Se a evidência é fraca, você suaviza: It might be the alignment, ou It may be the alignment, pode ser o alinhamento. Se a evidência mostra o contrário, você nega a possibilidade: It can’t be the motor, we just tested it, não pode ser o motor, acabamos de testar. Esses três níveis, certeza positiva, possibilidade e certeza negativa, são o coração da dedução no presente.",
   "Para conselho, o verbo principal é should: You should check the lubrication, você deveria verificar a lubrificação. Ought to significa quase o mesmo e soa um pouco mais formal: You ought to rest. Had better é conselho forte, com aviso escondido de consequência ruim: You had better stop the decanter now, é melhor você parar o decanter agora, senão pode dar problema. Repare que depois de modal o verbo fica na forma base, sem to; a exceção é ought to, que já traz o to. Had better também pede verbo direto, sem to. E atenção: had better não fala do passado, apesar do had. Ele fala de agora ou do futuro próximo."
  ],
  "n": 42,
  "nivel": "B1",
  "objetivo": "Depois desta lição você vai fazer deduções com must, might, may e can’t e dar conselhos com should, ought to e had better, sem confundir certeza com obrigação.",
  "quando": {
   "intro": "Use must para conclusão quase certa, might ou may para possibilidade real, e can’t para conclusão negativa forte. Use should e ought to para conselho normal, e had better quando há urgência ou risco. Should também serve para expectativa: The test should finish by five, o teste deve terminar até as cinco, no sentido de é o esperado.",
   "sinais": [
    "must be = deve ser, quase certeza",
    "might/may be = pode ser, possibilidade",
    "can’t be = não pode ser, certeza negativa",
    "should/ought to = deveria, conselho",
    "had better = é melhor, conselho com aviso"
   ]
  },
  "resumo": [
   "Must be: dedução forte. Might/may be: possibilidade.",
   "Can’t be: não pode ser. Mustn’t é proibição, outra coisa.",
   "Should e ought to: conselho normal, deveria.",
   "Had better: conselho forte com risco se não fizer.",
   "Depois de modal, verbo na forma base, sem to — exceto ought to."
  ],
  "subtitulo": "Must, might e can’t para concluir pelo que você vê; should, ought to e had better para aconselhar.",
  "titulo": "Modais de dedução e conselho",
  "treino": [
   [
    "Complete (conclusão quase certa): The noise is loud and the temperature is high. It ___ be the bearing. (must / might)",
    "It must be the bearing. A evidência é forte, então a dedução usa must."
   ],
   [
    "Escolha: It (can’t / mustn’t) be the seal. We changed it yesterday.",
    "It can’t be the seal. É dedução negativa, não proibição, então can’t."
   ],
   [
    "Aconselhe com urgência: parar o decanter agora, risco de superaquecer.",
    "You had better stop the decanter now. Had better dá o conselho forte com aviso de consequência."
   ]
  ]
 },
 {
  "como": {
   "formula": "FRASE + AUXILIAR INVERTIDO + PRONOME? · SO/NEITHER + AUXILIAR + SUJEITO",
   "linhas": [
    [
     "Tag positiva",
     "frase negativa + tag positiva",
     "The pump doesn’t work, does it?",
     "A bomba não funciona, não é?"
    ],
    [
     "Tag negativa",
     "frase positiva + tag negativa",
     "You checked the oil, didn’t you?",
     "Você verificou o óleo, não verificou?"
    ],
    [
     "Eu também",
     "So + auxiliar + sujeito",
     "I like coffee. So do I.",
     "Eu gosto de café. Eu também."
    ],
    [
     "Eu também não",
     "Neither/Nor + auxiliar + sujeito",
     "I can’t drive. Neither can I.",
     "Eu não sei dirigir. Eu também não."
    ]
   ],
   "notas": [
    "I am tem tag especial: I am late, aren’t I? Não existe amn’t na fala padrão.",
    "Let’s tem tag shall we (prévia; shall a fundo no item 44): Let’s check the decanter, shall we? = Vamos verificar o decanter, vamos? Imperativo costuma usar will you: Open the valve, will you? = Abra a válvula, por favor?",
    "Com never, nobody, nothing a frase já é negativa: He never helps, does he? A tag fica positiva. Everybody/everyone usa tag com they: Everybody is here, aren’t they? (Todo mundo está aqui, não está?). Com there, a tag repete o there: There is a leak, isn’t there? (Há um vazamento, não há?)."
   ]
  },
  "confunde": {
   "pares": [
    [
     "I work on Saturdays. So do I.",
     "Eu trabalho aos sábados. Eu também."
    ],
    [
     "I don’t work on Sundays. Neither do I.",
     "Eu não trabalho aos domingos. Eu também não. Negativa pede neither."
    ]
   ],
   "texto": "Me too funciona na conversa informal para frase positiva: I like coffee. Me too. Mas depois de frase negativa, me too fica errado ou confuso. I don’t like coffee pede Me neither na informal, ou Neither do I na forma completa e segura. Outro erro é usar so I do achando que é eu também. So I do existe, mas significa eu realmente faço, confirmando uma acusação: You work hard. So I do, é verdade, eu trabalho mesmo. Para concordar com outra pessoa, a ordem é invertida: So do I. A mesma inversão vale para neither: Neither can I, nunca Neither I can. E a tag não é sempre isn’t it. Ela copia o auxiliar: You work here, don’t you? She can help, can’t she? They left, didn’t they?",
   "titulo": "Não confunda com: me too para tudo"
  },
  "erros": [
   [
    "You work here, isn’t it?",
    "You work here, don’t you?",
    "A tag copia o auxiliar do presente simples: do, virando don’t you."
   ],
   [
    "I can’t swim. So can I.",
    "I can’t swim. Neither can I (Eu não sei nadar. Eu também não).",
    "Frase negativa pede neither para eu também não, não so."
   ],
   [
    "She is ready, is she? (esperando confirmação)",
    "She is ready, isn’t she?",
    "Frase positiva pede tag negativa para confirmar. Is she soaria como surpresa ou dúvida forte."
   ]
  ],
  "exemplos": [
   [
    "You live near here, don’t you?",
    "Você mora perto daqui, não mora?"
   ],
   [
    "She isn’t at home, is she?",
    "Ela não está em casa, está?"
   ],
   [
    "I love football. So do I.",
    "Eu adoro futebol. Eu também."
   ],
   [
    "He can’t speak Spanish. Neither can I.",
    "Ele não sabe falar espanhol. Eu também não."
   ],
   [
    "They will arrive soon, won’t they?",
    "Eles vão chegar logo, não vão?"
   ],
   [
    "The motor is hot, isn’t it?",
    "O motor está quente, não está?"
   ],
   [
    "You checked the vibration yesterday, didn’t you?",
    "Você verificou a vibração ontem, não verificou?"
   ],
   [
    "The decanter doesn’t leak, does it?",
    "O decanter não vaza, não é?"
   ],
   [
    "I work night shifts. So does Ana.",
    "Eu trabalho em turnos da noite. A Ana também."
   ],
   [
    "We haven’t measured the alignment yet. Neither have they.",
    "Nós ainda não medimos o alinhamento. Eles também não."
   ]
  ],
  "id": "g40",
  "ideia": [
   "Em português você termina a frase com né? ou não é?: O motor está quente, né? Em inglês, essa confirmação curta no fim é a question tag, e ela copia o auxiliar da frase principal, invertendo positivo e negativo. The motor is hot, isn’t it? Se a frase é positiva, a tag é negativa. Se a frase é negativa, a tag é positiva: The motor isn’t ready, is it? O pronome da tag repete o sujeito: Ana works here, doesn’t she? They can help, can’t they? A entonação muda o sentido: voz descendo mostra que você espera confirmação; voz subindo mostra dúvida de verdade.",
   "A mesma lógica do auxiliar aparece nas respostas curtas e na concordância. Do you check the vibration? Yes, I do. Can she help? No, she can’t. Você repete o auxiliar, não o verbo principal. Para dizer eu também depois de frase positiva, use So + auxiliar + I: I work on Saturdays. So do I. Para eu também não depois de frase negativa, use Neither ou Nor + auxiliar + I: I can’t swim. Neither can I (Eu não sei nadar. Eu também não), ou Nor can I. Repare na ordem invertida: so do I, neither can I, nunca so I do nesse sentido. O auxiliar precisa combinar com o tempo e com o verbo da frase original."
  ],
  "n": 43,
  "nivel": "B1",
  "objetivo": "Depois desta lição você vai confirmar informações com question tags (perguntas de confirmação no fim da frase), responder curto com o auxiliar certo e concordar com so do I e neither can I.",
  "quando": {
   "intro": "Use question tag para confirmar o que você acha que sabe ou para puxar conversa. Use resposta curta para responder sim ou não de forma educada e completa no trabalho. Use so e neither para concordar sem repetir a frase inteira. Em todos os casos, ache primeiro o auxiliar da frase: do, does, did, is, are, can, will, have.",
   "sinais": [
    "positiva + tag negativa: You are ready, aren’t you?",
    "negativa + tag positiva: It isn’t ready, is it?",
    "Yes, I do. No, she doesn’t.",
    "So do I = eu também, frase positiva",
    "Neither can I = eu também não, frase negativa"
   ]
  },
  "resumo": [
   "Tag inverte: positiva vira negativa, negativa vira positiva.",
   "A tag copia o auxiliar da frase principal e usa o pronome correspondente: Ana works here, doesn’t she? Everybody is here, aren’t they? There is a leak, isn’t there? (Exceções nas notas: aren’t I, shall we, everybody → aren’t they, there → isn’t there).",
   "Resposta curta repete o auxiliar: Yes, I do. No, I can’t.",
   "So do I: eu também. Neither can I: eu também não.",
   "I am late, aren’t I? é a tag especial do I am."
  ],
  "subtitulo": "Confirmar no fim da frase, responder curto e dizer eu também ou eu também não sem repetir tudo.",
  "titulo": "Question tags (perguntas de confirmação no fim da frase), respostas curtas e so/neither",
  "treino": [
   [
    "Complete a tag: The decanter is running, ___?",
    "The decanter is running, isn’t it? Frase positiva com is pede tag negativa isn’t it."
   ],
   [
    "Concorde com neither: I don’t work on Sundays. (eu também não)",
    "Neither do I. Frase negativa com don’t pede neither + do + I."
   ],
   [
    "Responda curto e positivo: Did you check the oil?",
    "Yes, I did. A resposta curta repete o auxiliar did."
   ]
  ]
 },
 {
  "id": "g68",
  "n": 44,
  "nivel": "B1",
  "titulo": "Perguntas indiretas e sugestões educadas: Could you tell me...? Why don’t we...?",
  "subtitulo": "Perguntar com educação, sugerir um plano e pedir um favor.",
  "objetivo": "Depois desta lição você vai fazer perguntas indiretas, sugerir planos e pedir favores com educação.",
  "ideia": [
   "A pergunta direta vai ao ponto: Where is the analyzer? (Onde está o analisador?). É correta, mas com supervisor, cliente ou desconhecido pode soar seca. A pergunta indireta coloca uma abertura educada: Could you tell me where the analyzer is? Outras aberturas são Do you know...? (Você sabe...?) e I wonder... (Queria saber...). Depois vem where, when, why ou how, ou if/whether se a resposta é sim ou não. Dentro, a ordem volta a ser afirmativa, sujeito antes do verbo, como no discurso indireto (reported speech): where the analyzer is. Também não entra do/does/did de pergunta: when the meeting starts. O do de frase negativa continua: why the pump doesn’t start.",
   "Para sugerir, Why don’t we + forma base? convida o grupo: Why don’t we check the bearing? (Por que não verificamos o rolamento?). How about + verbo com -ing? propõe o mesmo: How about checking the bearing? Let’s + forma base, do item 10 (A1), é mais decidido: Let’s check it. Shall I...? e Shall we...? oferecem ajuda ou propõem: Shall I open the housing? (Quer que eu abra a carcaça?). Would you mind + -ing? pede um favor: Would you mind closing the window? Would you mind if I + passado simples? pede permissão: Would you mind if I used your analyzer? Esse passado não é ontem; ele suaviza o pedido."
  ],
  "quando": {
   "intro": "Use a pergunta indireta para soar educado com supervisor, cliente ou desconhecido. Use sugestões para propor sem impor, e Would you mind para favor/permissão. Entre amigos, a pergunta direta continua normal.",
   "sinais": [
    "Could you tell me where...? = Você poderia me dizer onde...?",
    "Do you know if/whether...? = Você sabe se...?",
    "I wonder why/how... = Queria saber por que/como...",
    "Why don’t we...? / How about...-ing? = sugestão",
    "Would you mind...-ing? = Você se importaria de...?"
   ]
  },
  "como": {
   "formula": "COULD YOU TELL ME + WH/IF + SUJEITO + VERBO • WHY DON’T WE + VERBO BASE? • HOW ABOUT + VERBO-ING?",
   "linhas": [
    [
     "Indireta com WH",
     "Could you tell me / Do you know / I wonder + where/when/why/how + sujeito + verbo",
     "Could you tell me where the analyzer is?",
     "Você poderia me dizer onde está o analisador?"
    ],
    [
     "Indireta sim/não",
     "Do you know / I wonder + if/whether + sujeito + verbo",
     "Do you know whether the seal has arrived?",
     "Você sabe se o selo já chegou?"
    ],
    [
     "Sugestão",
     "Why don’t we + forma base? / How about + -ing?",
     "Why don’t we check the bearing after lunch?",
     "Por que a gente não verifica o rolamento depois do almoço?"
    ],
    [
     "Favor e oferta",
     "Would you mind + -ing? / if I + passado simples? / Shall I/we + forma base?",
     "Would you mind closing the valve?",
     "Você se importaria de fechar a válvula?"
    ]
   ],
   "notas": [
    "If e whether significam se aqui; whether soa mais formal, sobretudo com alternativas.",
    "I wonder é a abertura mais suave: você diz que está se perguntando. I wonder how this housing opens. = Queria saber como esta carcaça abre.",
    "Aceite Would you mind...? com Not at all (de modo nenhum) ou Of course not (claro que não). Só Yes pode soar como sim, eu me importo."
   ]
  },
  "exemplos": [
   [
    "Could you tell me where the station is?",
    "Você poderia me dizer onde fica a estação?"
   ],
   [
    "Do you know if the shop is open today?",
    "Você sabe se a loja está aberta hoje?"
   ],
   [
    "I wonder why the bus is late.",
    "Queria saber por que o ônibus está atrasado."
   ],
   [
    "Could you tell me when the meeting with the supervisor starts?",
    "Você poderia me dizer quando a reunião com o supervisor começa?"
   ],
   [
    "Do you know whether the bearing arrived at the plant?",
    "Você sabe se o rolamento chegou à planta?"
   ],
   [
    "Why don’t we check the vibration after lunch?",
    "Por que não verificamos a vibração depois do almoço?"
   ],
   [
    "How about stopping the decanter for ten minutes?",
    "Que tal parar o decanter por dez minutos?"
   ],
   [
    "Shall I open the housing for you?",
    "Quer que eu abra a carcaça para você?"
   ],
   [
    "Would you mind closing the window, please?",
    "Você se importaria de fechar a janela, por favor?"
   ],
   [
    "Would you mind if I used your analyzer?",
    "Você se importaria se eu usasse o seu analisador?"
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: a pergunta direta dentro da indireta",
   "texto": "A pergunta direta inverte a ordem e pode usar do, does ou did: Where is the seal? When does the meeting start? Depois de Could you tell me, Do you know ou I wonder, a segunda parte vira parte da frase maior, com ordem afirmativa: where the seal is, when the meeting starts. É a lógica do discurso indireto. Também não troque os moldes: Why don’t we pede forma base, How about pede -ing. Let’s soa mais como decisão do que convite.",
   "pares": [
    [
     "Where is the seal?",
     "Onde está o selo?"
    ],
    [
     "Could you tell me where the seal is?",
     "Você poderia me dizer onde está o selo?"
    ]
   ]
  },
  "erros": [
   [
    "Could you tell me where is the analyzer?",
    "Could you tell me where the analyzer is?",
    "Depois da abertura, ordem afirmativa: the analyzer is."
   ],
   [
    "How about to stop the decanter now?",
    "How about stopping the decanter now?",
    "How about pede verbo com -ing: stopping."
   ],
   [
    "Why don’t we to check the vibration?",
    "Why don’t we check the vibration?",
    "Why don’t we pede forma base, sem to: check."
   ]
  ],
  "resumo": [
   "Indireta: abertura educada + WH ou if/whether + ordem afirmativa.",
   "Dentro da pergunta indireta não há inversão nem do/does/did de pergunta: where the seal is. O do de frase negativa continua: why the pump doesn’t start.",
   "Why don’t we + forma base? How about + -ing?",
   "Let’s é mais decidido; Shall I...? oferece ajuda.",
   "Would you mind + -ing? Aceite com Not at all (de modo nenhum)."
  ],
  "treino": [
   [
    "Transforme com Could you tell me: Where is the seal?",
    "Could you tell me where the seal is? Ordem afirmativa: the seal is."
   ],
   [
    "Sugira com How about + -ing: stop the decanter.",
    "How about stopping the decanter? How about pede verbo com -ing."
   ],
   [
    "Aceite com Not at all: Would you mind closing the door?",
    "Not at all. Aceita sem ambiguidade; só Yes poderia soar como recusa."
   ]
  ]
 },
 {
  "como": {
   "formula": "MUST / HAVE TO + VERBO · MUSTN’T = PROIBIDO · DON’T HAVE TO = NÃO PRECISA",
   "linhas": [
    [
     "Obrigação",
     "must/have to + verbo",
     "You must wear a helmet here.",
     "Você tem que usar capacete aqui."
    ],
    [
     "Proibição",
     "mustn’t + verbo",
     "You mustn’t touch this valve.",
     "Você não pode tocar nesta válvula."
    ],
    [
     "Sem necessidade",
     "don’t have to / needn’t + verbo",
     "You don’t have to come early.",
     "Você não precisa vir cedo."
    ],
    [
     "Permissão",
     "be allowed to + verbo",
     "We are allowed to enter with a permit.",
     "Temos permissão para entrar com autorização."
    ]
   ],
   "notas": [
    "Have to muda com o sujeito e o tempo: has to, had to, will have to. Must não muda e não tem passado próprio.",
    "Pergunta com must é rara. Para perguntar obrigação, use have to: Do I have to sign this? = Eu tenho que assinar isto?",
    "Needn’t + verbo direto, sem to: You needn’t wait. = Você não precisa esperar. Need to + verbo: You need to wait. = Você precisa esperar.",
    "Can não tem futuro nem infinitivo: use be able to — will be able to, to be able to, have been able to. Para uma vez específica no passado, managed to (conseguiu, com esforço): We managed to stop the leak. = Conseguimos parar o vazamento. Be supposed to é o combinado/esperado: You are supposed to wear gloves here. = Pelo combinado, você deve usar luvas aqui.",
    "Have got to é o mesmo que have to na fala: I’ve got to check the seal = I have to check the seal, tenho que verificar o selo. Na pergunta: Have you got to leave now? = Você tem que sair agora?"
   ]
  },
  "confunde": {
   "pares": [
    [
     "You mustn’t enter without a permit.",
     "Você não pode entrar sem autorização."
    ],
    [
     "You don’t have to enter now. You can wait.",
     "Você não precisa entrar agora. Você pode esperar. Opção."
    ]
   ],
   "texto": "Este é o par mais perigoso da lição. Mustn’t significa proibido: You mustn’t smoke here, não pode fumar aqui, se fumar você quebra a regra. Don’t have to significa não é necessário: You don’t have to smoke here significaria que fumar é opcional, não proibido; o exemplo natural de opção é You don’t have to come early: você pode vir cedo se quiser, só não é obrigatório. Pense em três placas. Must: faça. Mustn’t: não faça, proibido. Don’t have to: não é obrigatório; você pode fazer ou não. Needn’t fica junto de don’t have to: You needn’t wait, não precisa esperar. Se a placa é de segurança, quase sempre é must ou mustn’t. Se é sobre conveniência ou horário flexível, é don’t have to.",
   "titulo": "Não confunda com: mustn’t e don’t have to"
  },
  "erros": [
   [
    "You mustn’t come early. The meeting starts at nine.",
    "You don’t have to come early. The meeting starts at nine.",
    "Não precisa vir cedo é don’t have to. Mustn’t proibiria vir cedo."
   ],
   [
    "Yesterday we must stop the decanter.",
    "Yesterday we had to stop the decanter.",
    "Obrigação no passado usa had to. Must não tem forma de passado."
   ],
   [
    "We are allowed enter the area.",
    "We are allowed to enter the area.",
    "Be allowed pede to antes do verbo: allowed to enter."
   ]
  ],
  "exemplos": [
   [
    "I have to wake up early tomorrow.",
    "Eu tenho que acordar cedo amanhã."
   ],
   [
    "Children mustn’t play near the road.",
    "Crianças não podem brincar perto da rua."
   ],
   [
    "You don’t have to pay now. Pay later.",
    "Você não precisa pagar agora. Pague depois."
   ],
   [
    "Are we allowed to park here?",
    "Temos permissão para estacionar aqui?"
   ],
   [
    "She had to work late last night.",
    "Ela teve que trabalhar até tarde ontem à noite."
   ],
   [
    "You must lock the panel before the test.",
    "Você tem que travar o painel antes do teste."
   ],
   [
    "You mustn’t open the decanter while it is running.",
    "Você não pode abrir o decanter enquanto ele está rodando."
   ],
   [
    "We don’t have to stop the motor for this check.",
    "Nós não precisamos parar o motor para esta verificação."
   ],
   [
    "Only trained technicians are allowed to align the shaft.",
    "Somente técnicos treinados têm permissão para alinhar o eixo."
   ],
   [
    "After the repair, we will be able to restart the decanter.",
    "Depois do reparo, vamos conseguir religar o decanter."
   ]
  ],
  "id": "g41",
  "ideia": [
   "Em área industrial, essa diferença protege pessoas. You must wear a helmet é obrigação forte, regra de segurança. You mustn’t touch the valve é proibição: não pode tocar, é perigoso ou proibido. You don’t have to wear gloves here é outra coisa: não precisa usar luvas aqui, mas se quiser, pode. Trocar mustn’t por don’t have to transforma proibição em opção, e trocar don’t have to por mustn’t transforma opção em proibição. Em português os dois podem soar como não tem que ou não pode, mas em inglês eles são opostos no efeito prático.",
   "Have to e must mostram obrigação com diferenças de sentido. Have to costuma vir de regra externa, horário ou situação: I have to start at six, tenho que começar às seis, é o horário. Must costuma soar mais forte ou vir de quem fala: You must stop now. No passado, os dois viram had to: We had to stop the decanter. Permissão usa can ou be allowed to: We are allowed to enter with a permit, temos permissão para entrar com autorização. Need to mostra necessidade e needn’t mostra que não precisa: You needn’t come early, não precisa vir cedo. Needn’t é mais comum no inglês britânico, mas você vai ouvir e ler. No dia a dia americano, don’t need to e don’t have to são muito comuns."
  ],
  "n": 45,
  "nivel": "B1",
  "objetivo": "Depois desta lição você vai separar obrigação, proibição, falta de necessidade e permissão, sem trocar mustn’t por don’t have to.",
  "quando": {
   "intro": "Use must e have to para obrigação, mustn’t para proibição, don’t have to e needn’t para falta de necessidade, e be allowed to ou can para permissão. Em regras escritas, must e mustn’t aparecem muito. Em conversa sobre rotina e horário, have to domina. Pergunta de obrigação: Do we have to stop? Resposta de permissão: Yes, we are allowed to.",
   "sinais": [
    "must / have to = tem que, obrigação",
    "mustn’t = não pode, proibição",
    "don’t have to / needn’t = não precisa",
    "be allowed to = ter permissão para",
    "had to = teve que, obrigação no passado",
    "be able to = conseguir, em qualquer tempo: will be able to"
   ]
  },
  "resumo": [
   "Must e have to: obrigação. Had to: obrigação no passado.",
   "Mustn’t: proibição. Não faça, é contra a regra.",
   "Don’t have to e needn’t: não precisa, é opcional.",
   "Be allowed to: ter permissão. Can também permite.",
   "Be able to cobre can no futuro e no infinitivo: will be able to."
  ],
  "subtitulo": "Have to, must, mustn’t, don’t have to, be allowed to e needn’t: o que é regra, o que é proibido e o que é opcional.",
  "titulo": "Obrigação, proibição e permissão",
  "treino": [
   [
    "Escolha: You (mustn’t / don’t have to) touch the hot surface. It is dangerous.",
    "You mustn’t touch the hot surface. Perigo e proibição pedem mustn’t."
   ],
   [
    "Complete no passado: Yesterday we ___ stop the pump. (must / had to)",
    "Yesterday we had to stop the pump. Obrigação no passado usa had to."
   ],
   [
    "Diga a um colega que ele não precisa medir de novo, a leitura está clara. Use needn’t.",
    "You needn’t measure it again. Needn’t + verbo direto mostra falta de necessidade."
   ]
  ]
 },
 {
  "como": {
   "formula": "QUEM SENTE + BE + ADJETIVO-ED · O QUE CAUSA + BE + ADJETIVO-ING · TO/FOR/SO THAT",
   "linhas": [
    [
     "Sentimento",
     "pessoa + be + adjetivo-ed",
     "I am interested in decanters.",
     "Eu estou interessado em decanters."
    ],
    [
     "Causa",
     "coisa + be + adjetivo-ing",
     "Decanters are interesting machines.",
     "Decanters são máquinas interessantes."
    ],
    [
     "Finalidade ação",
     "verbo + to + verbo",
     "We stopped to measure the vibration.",
     "Nós paramos para medir a vibração."
    ],
    [
     "Finalidade função",
     "for + nome / so that + frase",
     "This gauge is for measuring pressure. I noted it so that I wouldn’t forget.",
     "Este medidor é para medir pressão. Anotei para não esquecer."
    ]
   ],
   "notas": [
    "Pares comuns: bored/boring (entediado/entediante), tired/tiring (cansado/cansativo), excited/exciting (animado/empolgante), surprised/surprising (surpreso/surpreendente), worried/worrying (preocupado/preocupante), confused/confusing (confuso, sem entender / que confunde).",
    "Não use for + verbo na forma base para finalidade de ação: nunca I stopped for check. Use to check.",
    "In order to é versão formal de to: in order to reduce vibration. No dia a dia, to basta."
   ]
  },
  "confunde": {
   "pares": [
    [
     "We stopped the pump to check the seal.",
     "Paramos a bomba para verificar o selo. Ação com to."
    ],
    [
     "This is a tool for checking seals.",
     "Esta é uma ferramenta para verificar selos. Função com for + -ing."
    ]
   ],
   "texto": "Em português, para cobre tudo: parei para verificar, ferramenta para alinhamento. Em inglês, a forma depois do para decide. Se depois vem ação que a mesma pessoa faz, use to + verbo: I stopped to check, We came to learn. Se depois vem nome ou função do objeto, use for: a tool for alignment, a sensor for measuring. O erro típico é I stopped for checking the motor querendo dizer parei para verificar. Isso soa como parei por causa da verificação ou para a verificação como evento. O natural é I stopped to check the motor. Outro cuidado: for também mostra benefício ou duração, for you, for two hours, que são outros sentidos. Aqui o foco é finalidade: to responde para fazer o quê, for responde para que serve.",
   "titulo": "Não confunda com: to e for para finalidade"
  },
  "erros": [
   [
    "I am boring in the meeting.",
    "I am bored in the meeting.",
    "Você sente tédio, então bored. Boring diria que você é entediante para os outros."
   ],
   [
    "I stopped the motor for check the bearing.",
    "I stopped the motor to check the bearing.",
    "Finalidade como ação da mesma pessoa usa to + verbo, não for."
   ],
   [
    "She is interesting in vibration analysis.",
    "She is interested in vibration analysis.",
    "Quem sente interesse usa interested in. Interesting descreve a coisa interessante."
   ]
  ],
  "exemplos": [
   [
    "I am tired after the long shift.",
    "Eu estou cansado depois do turno longo."
   ],
   [
    "The film was boring, so we left early.",
    "O filme era entediante, então saímos cedo."
   ],
   [
    "She is excited about the new job.",
    "Ela está animada com o novo emprego."
   ],
   [
    "I went to the shop to buy bread.",
    "Eu fui à loja para comprar pão."
   ],
   [
    "This bag is for my tools.",
    "Esta bolsa é para minhas ferramentas."
   ],
   [
    "The vibration report is interesting, and I am interested in the results.",
    "O relatório de vibração é interessante, e eu estou interessado nos resultados."
   ],
   [
    "We stopped the decanter to inspect the seal.",
    "Nós paramos o decanter para inspecionar o selo."
   ],
   [
    "This sensor is for measuring temperature.",
    "Este sensor é para medir temperatura."
   ],
   [
    "He spoke slowly so that everyone could understand.",
    "Ele falou devagar para que todos pudessem entender."
   ],
   [
    "The team was worried because the noise was worrying.",
    "A equipe estava preocupada porque o ruído era preocupante."
   ]
  ],
  "id": "g42",
  "ideia": [
   "A diferença entre bored e boring parece pequena, mas muda quem sente e quem causa. I am bored significa eu estou entediado, o sentimento está em mim. The meeting is boring significa a reunião é entediante, ela causa tédio nos outros. A regra prática é: -ed descreve como a pessoa se sente, -ing descreve a coisa, a situação ou a pessoa que causa o sentimento. I am interested in vibration, eu estou interessado em vibração. Vibration analysis is interesting, a análise de vibração é interessante. Trocar os dois pode soar engraçado ou ofensivo: I am boring significa eu sou uma pessoa entediante.",
   "Finalidade responde à pergunta para quê. Para ação, use to + verbo: I stopped the motor to check the bearing, parei o motor para verificar o rolamento. Para coisa ou uso, use for + nome ou for + verbo-ing: This tool is for alignment, esta ferramenta é para alinhamento; This sensor is for measuring vibration. Para finalidade com outro sujeito ou com can e could, entra so that: I wrote it down so that I wouldn’t forget, anotei para não esquecer; We lowered the speed so that the team could inspect the seal. So that é mais completo e um pouco mais formal, e o that às vezes some na fala: so I wouldn’t forget."
  ],
  "n": 46,
  "nivel": "B1",
  "objetivo": "Depois desta lição você vai escolher entre adjetivo com -ed e com -ing e explicar a finalidade de uma ação com to + verbo, for + nome e so that.",
  "quando": {
   "intro": "Use -ed para sentimento de quem sente e -ing para a fonte do sentimento. Use to + verbo para o objetivo de uma ação feita pela mesma pessoa. Use for + nome para a função de um objeto. Use so that quando a finalidade envolve outra pessoa, possibilidade com can ou could, ou uma frase completa depois.",
   "sinais": [
    "I am bored / tired / interested = eu me sinto assim",
    "It is boring / tiring / interesting = isso causa o sentimento",
    "to + verbo = para fazer algo",
    "for + nome/-ing = para uso ou função",
    "so that + frase = para que"
   ]
  },
  "resumo": [
   "Nos pares de sentimento desta lição: -ed é como a pessoa se sente; -ing é o que causa o sentimento: bored × boring.",
   "I am bored. The meeting is boring.",
   "To + verbo: finalidade como ação. To check the seal.",
   "For + nome/-ing: função do objeto. For alignment.",
   "So that + frase: para que, com can ou could muitas vezes."
  ],
  "subtitulo": "Bored ou boring, interested ou interesting; e como dizer para quê com to, for e so that.",
  "titulo": "Adjetivos -ed/-ing e finalidade",
  "treino": [
   [
    "Escolha: I am (bored / boring) in this long meeting.",
    "I am bored in this long meeting. O sentimento é seu, então adjetivo com -ed."
   ],
   [
    "Complete: We stopped the decanter ___ inspect the seal. (to / for)",
    "We stopped the decanter to inspect the seal. Ação de finalidade pede to + verbo."
   ],
   [
    "Monte com so that: He wrote the values down. He wouldn’t forget them.",
    "He wrote the values down so that he wouldn’t forget them. So that liga a ação à finalidade completa."
   ]
  ]
 },
 {
  "checklist": [
   "Você já consegue usar o presente perfeito (Present Perfect) para experiência e tempo até hoje, com since, for, already e yet.",
   "Você já consegue montar condicionais 0, 1 e 2: regra, futuro possível e situação imaginada, com unless (se não); reconhecer if I were you.",
   "Você já consegue usar voz passiva no presente, passado, futuro (will be) e com has been: is changed, was replaced, e get + particípio na fala.",
   "Você já consegue ligar frases com who, which, that, whose, where e when sem repetir o nome, omitindo o pronome quando ele é objeto.",
   "Você já consegue escolher gerúndio ou infinitivo depois de enjoy, avoid, keep, finish, decide, want, need e plan, e separar stop nos dois sentidos, reconhecendo remember to × remember -ing (prévia; a fundo no item 69) e look forward to + -ing (nota).",
   "Você já consegue usar phrasal verbs comuns, separar look for de look at, com pronome no meio quando separável: turn it off.",
   "Você já consegue ligar ideias com although, because, because of, so, therefore, however e first, then, finally, e reconhecer in order to como forma formal de to.",
   "Você já consegue usar o presente perfeito contínuo (Present Perfect Continuous) para duração e o passado perfeito (Past Perfect) para o que veio antes.",
   "Você já consegue relatar fala com said e told, voltando o tempo verbal (is → was, will → would) e trocando pronomes e today/here/now conforme o ponto de vista, deduzir com must, might, may e can’t e aconselhar com should, e reconhecer dedução em andamento (must/might be + -ing), should de expectativa e may de permissão formal.",
   "Você já consegue usar question tags (perguntas de confirmação no fim da frase), respostas curtas, so e neither.",
   "Você já consegue separar adjetivo -ed de -ing e usar perguntas indiretas (Could you tell me...?, Do you know if/whether...?, I wonder...) e sugestões educadas com why don’t we, how about, shall I/we e would you mind.",
   "Você já consegue usar ought to e had better, reconhecer would rather e prefer/would prefer, separar have to de must, e usar be allowed to, needn’t e be able to, reconhecer managed to, be supposed to e have got to (nota do item 45), e finalidade com to, for e so that."
  ],
  "id": "rev-b1",
  "ideia": [
   "O B1 é o nível em que você deixa de só contar fatos e começa a relacionar ideias: experiência até hoje, causa e condição, o que foi feito e quem disse o quê. Leia o checklist pensando em situações reais da planta: explicar há quanto tempo trabalha ali, perguntar com educação onde está o analisador, dizer o que aconteceria se o decanter parasse. Depois responda às 12 perguntas em voz alta, sem olhar as respostas. Nas linhas do checklist com vários assuntos, confira assunto por assunto: só marque a linha inteira quando todos saírem sem travar.",
   "Preste atenção especial aos pares que se confundem: Present Perfect com data fechada, passiva sem be, gerúndio depois de enjoy e infinitivo depois de decide. Se errar, volte à lição do tema, releia o resumo e monte uma frase sua sobre vibração ou decanter com aquele molde. Erro corrigido com frase própria fixa muito mais que resposta decorada."
  ],
  "nivel": "B1",
  "objetivo": "Depois desta revisão você vai conferir se já relata experiência, explica condições, pergunta com educação e passa recados em inglês.",
  "resumo": [
   "Presente perfeito (Present Perfect) liga passado e presente; data fechada pede passado simples.",
   "Passiva central é be mais particípio; quem fez só aparece se importar.",
   "Condicional 0 é regra, 1 é futuro possível, 2 é imaginação com would.",
   "Enjoy pede -ing, decide pede to; phrasal verb separável põe pronome no meio.",
   "Relato volta um tempo: will vira would, tomorrow vira the next day."
  ],
  "subtitulo": "Presente perfeito (Present Perfect), passiva, condicionais e discurso indireto (reported speech) para relatar o trabalho com precisão.",
  "tipo": "revisao",
  "titulo": "Revisão e teste do nível B1",
  "treino": [
   [
    "Complete no Present Perfect simples: I ___ (work) here since 2020, and I ___ already ___ (check) this motor today.",
    "I have worked here since 2020, and I have already checked this motor today. Since marca o início e already entra entre have e o particípio."
   ],
   [
    "Pergunte com educação onde está o analisador e sugira verificar o rolamento: Could you tell me ___? Why don’t we ___?",
    "Could you tell me where the analyzer is? Why don’t we check the bearing? Na indireta, ordem afirmativa sem inversão; why don’t we + forma base sugere."
   ],
   [
    "Complete as condicionais: a) If water reaches 100 degrees, it ___ (boil). b) If we stop the decanter now, we ___ (lose) production. (will) c) If I ___ (have) time, I would stop it.",
    "a) it boils. b) we will lose production. c) If I had time. Regra usa presente, futuro possível usa will e imaginação usa passado com would."
   ],
   [
    "Complete na passiva: The oil ___ (change) every month, and the seal ___ (replace) yesterday.",
    "The oil is changed every month, and the seal was replaced yesterday. Passiva central é be mais particípio, no tempo certo."
   ],
   [
    "Complete com who, which ou where: The technician ___ measured the vibration works in the plant ___ I work. The analyzer ___ we bought is new.",
    "The technician who measured the vibration works in the plant where I work. The analyzer which we bought is new. Who para pessoa, where para lugar e which para coisa."
   ],
   [
    "Complete com gerúndio ou infinitivo: I enjoy ___ (measure) vibration, but today I decided ___ (stop) the motor.",
    "I enjoy measuring vibration, but today I decided to stop the motor. Enjoy pede -ing; decide pede to."
   ],
   [
    "Complete com turn off e pronome, mostrando finalidade: Please ___ ___ to save the battery.",
    "Please turn it off to save the battery. Phrasal verb separável põe o pronome no meio, e to save mostra a finalidade."
   ],
   [
    "Complete: a) ___ the vibration was high, the temperature stayed normal. (Although / Because) b) You checked the seal, ___? c) I don’t work on Sundays. ___ do I.",
    "a) Although the vibration was high, the temperature stayed normal. b) You checked the seal, didn’t you? c) Neither do I. Although contrasta, a tag inverte o auxiliar e neither concorda na negativa."
   ],
   [
    "Complete no Present Perfect Continuous: I ___ (work) on this motor since seven o’clock and I am still here.",
    "I have been working on this motor since seven o’clock and I am still here. Duração até agora, ainda em andamento, pede Present Perfect Continuous."
   ],
   [
    "Complete: When we arrived at the plant, the decanter ___ already ___ (stop).",
    "When we arrived at the plant, the decanter had already stopped. O Past Perfect marca o que já tinha acontecido antes da chegada."
   ],
   [
    "Relate a fala no dia seguinte: He told me, I will check the bearing tomorrow.",
    "He told me that he would check the bearing the next day. (Também vale sem that: He told me he would check the bearing the next day.) Will vira would e tomorrow vira the next day no relato."
   ],
   [
    "Complete: a. The motor is silent and cold. It ___ be off. (must / can’t) b. You look exhausted. You ___ rest. (should / mustn’t) c. I feel ___ (tired / tiring) after this ___ (tired / tiring) job. d. You ___ touch the hot surface. It is dangerous. (mustn’t / don’t have to) e. You ___ come early; the meeting starts at nine. (mustn’t / don’t have to) f. ___ we ___ to enter with a permit? (Are / allowed)",
    "a. It must be off. b. You should rest. c. I feel tired after this tiring job. Must deduz, should aconselha, -ed é como a pessoa se sente e -ing é a causa. d. You mustn’t touch the hot surface. Perigo é proibição. e. You don’t have to come early. Não precisa não é proibido; needn’t também serve. f. Are we allowed to enter with a permit? Be allowed to é ter permissão."
   ]
  ],
  "n": 47
 },
 {
  "como": {
   "formula": "HAD BEEN + VERBO-ING · CENÁRIO + EVENTO + ANTERIOR + DURAÇÃO",
   "linhas": [
    [
     "Duração anterior",
     "had been + verbo-ing + for/since",
     "The motor had been vibrating for three hours.",
     "O motor vinha vibrando há três horas."
    ],
    [
     "Cenário e evento",
     "Passado contínuo + when + passado simples",
     "We were measuring when the alarm rang.",
     "Estávamos medindo quando o alarme tocou."
    ],
    [
     "Anterior fechado",
     "had + particípio",
     "Nobody had changed the oil that week.",
     "Ninguém tinha trocado o óleo naquela semana."
    ],
    [
     "Negativa e pergunta",
     "hadn’t been + -ing / Had + sujeito + been + -ing?",
     "Had it been leaking long before the stop?",
     "Ele vinha vazando há muito tempo antes da parada?"
    ]
   ],
   "notas": [
    "Had been é fixo para todos os sujeitos. A contração é ’d been: It’d been running, comum na fala, mas em relatório escreva a forma cheia.",
    "Se a ação anterior terminou e o resultado importa, Past Perfect simples: We had finished the test. Se a duração importa, forma contínua.",
    "While costuma acompanhar o cenário: While we were checking, the temperature rose."
   ]
  },
  "confunde": {
   "pares": [
    [
     "We had checked five motors before noon.",
     "Tínhamos verificado cinco motores antes do meio-dia."
    ],
    [
     "We had been checking motors all morning.",
     "Vínhamos verificando motores a manhã toda. Duração e processo."
    ]
   ],
   "texto": "Had checked e had been checking contam a mesma área da história com focos diferentes. Had checked mostra ação anterior completa ou resultado: We had checked the oil before the test, já tínhamos verificado, estava feito. Had been checking mostra processo e duração: We had been checking motors all morning when the alarm rang, vínhamos verificando a manhã toda. Se há número fechado, simples: They had measured four points. Se há for com duração e atividade contínua, a forma contínua soa natural: They had been measuring for two hours. Com estado, simples: He had known the fault for weeks. Escolher bem deixa o relatório preciso.",
   "titulo": "Não confunda com: Past Perfect simples"
  },
  "erros": [
   [
    "When it stopped, it has been vibrating for hours.",
    "When it stopped, it had been vibrating for hours.",
    "A referência stopped está no passado, então has been volta para had been."
   ],
   [
    "She had been knowing the plant for years.",
    "She had known the plant for years.",
    "Know é estado e normalmente não usa a forma contínua, nem no passado perfeito."
   ],
   [
    "We were measuring the vibration when we had heard a noise, naquele exato momento.",
    "We were measuring the vibration when we heard a noise.",
    "Para o evento que interrompe naquele momento, passado simples: heard. Had heard colocaria o ruído antes da medição."
   ]
  ],
  "exemplos": [
   [
    "She was tired because she had been studying all night.",
    "Ela estava cansada porque vinha estudando a noite toda."
   ],
   [
    "We had been waiting for an hour when the bus arrived.",
    "Nós vínhamos esperando há uma hora quando o ônibus chegou."
   ],
   [
    "It had been raining, so the ground was wet.",
    "Vinha chovendo, então o chão estava molhado."
   ],
   [
    "While I was cooking, my brother called me.",
    "Enquanto eu cozinhava, meu irmão me ligou."
   ],
   [
    "They had already left when we got to the party.",
    "Eles já tinham saído quando chegamos à festa."
   ],
   [
    "The decanter had been running for twelve hours when it stopped.",
    "O decanter vinha rodando há doze horas quando parou."
   ],
   [
    "We were measuring the vibration when we heard a strange noise.",
    "Estávamos medindo a vibração quando ouvimos um ruído estranho."
   ],
   [
    "The bearing failed because the team had not checked the lubrication.",
    "O rolamento falhou porque a equipe não tinha verificado a lubrificação."
   ],
   [
    "His hands were black because he had been fixing the pump.",
    "As mãos dele estavam pretas porque ele vinha consertando a bomba."
   ],
   [
    "By the time the supervisor arrived, we had been inspecting the motor since dawn.",
    "Quando o supervisor chegou, nós vínhamos inspecionando o motor desde o amanhecer."
   ]
  ],
  "id": "g43",
  "ideia": [
   "Ao investigar uma falha, você reconstrói a história. O decanter parou às dez. Antes disso, ele já vinha vibrando há três horas. A equipe estava medindo quando ouviu o ruído. E ninguém tinha trocado o óleo na semana anterior. Cada tempo do passado tem um trabalho nessa história. Passado simples marca os eventos principais: it stopped, we arrived. Passado contínuo marca o cenário em andamento: we were measuring. Past Perfect marca o que já tinha acontecido antes: nobody had changed the oil. Past Perfect Continuous marca a duração anterior: it had been vibrating for three hours.",
   "A estrutura nova é had been + verbo-ing, igual para todos: I had been waiting, the motor had been running. É o passado do Present Perfect Continuous: has been vira had been quando a referência é passada. O foco continua sendo duração e processo, só que o ponto de referência mudou para o passado. Como no presente, verbos de estado normalmente evitam a forma contínua: She had known the plant for years, não had been knowing. E quantidade fechada pede Past Perfect simples: They had checked five motors before noon."
  ],
  "n": 48,
  "nivel": "B2",
  "objetivo": "Depois desta lição você vai mostrar quanto tempo algo já vinha acontecendo antes de um ponto no passado e contar uma ocorrência combinando passado simples, passado contínuo, passado perfeito (Past Perfect) e passado perfeito contínuo (Past Perfect Continuous).",
  "quando": {
   "intro": "Use had been + -ing quando uma ação vinha durando até um momento passado ou deixou sinal naquele momento. Em relatório de ocorrência, combine: cenário com passado contínuo, evento que interrompe com passado simples, causa anterior com Past Perfect e duração anterior com Past Perfect Continuous. For e since contam até o ponto passado.",
   "sinais": [
    "had been + verbo-ing + for/since",
    "When it stopped, it had been running for ten hours",
    "cenário: We were measuring when we heard a noise",
    "anterior: Nobody had changed the oil",
    "sinal no passado: His hands were dirty. He had been fixing the pump"
   ]
  },
  "resumo": [
   "Had been + -ing: duração até um momento no passado.",
   "Passado simples: evento principal. Passado contínuo: cenário.",
   "Passado perfeito (Past Perfect): anterior completo. Passado perfeito contínuo (Past Perfect Continuous): duração anterior.",
   "For e since contam até o ponto passado de referência.",
   "Estado e quantidade fechada pedem passado perfeito simples."
  ],
  "subtitulo": "Had been + -ing para a duração antes de um momento passado, e como combinar os quatro tempos da história.",
  "titulo": "Passado perfeito contínuo · Past Perfect Continuous e narrativa no passado",
  "treino": [
   [
    "Complete: When the decanter stopped, it ___ running for ten hours. (has been / had been)",
    "When the decanter stopped, it had been running for ten hours. A referência é passada, então had been."
   ],
   [
    "Escolha: They had (checked / been checking) five motors before noon.",
    "They had checked five motors before noon. Quantidade fechada pede Past Perfect simples."
   ],
   [
    "Combine: We were inspecting the seal. The alarm rang.",
    "We were inspecting the seal when the alarm rang. Cenário na forma contínua e evento que interrompe no passado simples."
   ]
  ]
 },
 {
  "como": {
   "formula": "WILL BE + VERBO-ING · WILL HAVE + PARTICÍPIO · WILL HAVE BEEN + -ING",
   "linhas": [
    [
     "Em andamento",
     "will be + verbo-ing",
     "At eight, we will be measuring the vibration.",
     "Às oito, estaremos medindo a vibração."
    ],
    [
     "Completo até o prazo",
     "will have + particípio",
     "By Friday, we will already have finished the inspection.",
     "Até sexta, teremos terminado a inspeção."
    ],
    [
     "Negativa",
     "won’t be + -ing / won’t have + particípio",
     "The pump won’t be running at midnight.",
     "A bomba não estará rodando à meia-noite."
    ],
    [
     "Pergunta",
     "Will + sujeito + be/have...?",
     "Will you be using the analyzer tomorrow?",
     "Você estará usando o analisador amanhã?"
    ],
    [
     "Duração até o prazo",
     "will have been + verbo-ing + for",
     "By June, I will have been working here for ten years.",
     "Até junho, fará dez anos que trabalho aqui."
    ]
   ],
   "notas": [
    "Won’t é a contração de will not. Will have vira ’ll have na fala: We’ll have finished by then.",
    "Depois de when, before, after e by the time falando do futuro, o verbo volta ao presente: By the time you arrive, we will have finished. Nunca by the time you will arrive.",
    "Estado não usa a forma contínua: By then, we will know the result, não will be knowing.",
    "Negativa e pergunta do futuro perfeito contínuo (Future Perfect Continuous): won’t have been + -ing e Will you have been working here for ten years by June? O been é fixo e o verbo principal vai com -ing."
   ]
  },
  "confunde": {
   "pares": [
    [
     "We will have finished by Friday.",
     "Teremos terminado até sexta."
    ],
    [
     "We will be working until Friday.",
     "Estaremos trabalhando até sexta. Duração com until."
    ]
   ],
   "texto": "By marca prazo final: Finish the report by Friday significa termine até sexta, no máximo sexta, pode ser antes. Until marca duração contínua: Work until Friday significa trabalhe até sexta, a atividade ocupa o tempo até lá. Com Future Perfect, by é o parceiro natural: By Friday, we will have finished. Com ação contínua, until aparece: The decanter will run until Friday. Outro contraste é com will simples. I will check it tomorrow promete a ação. I will be checking it at eight situa você no meio da ação às oito. I will have checked it by ten garante que às dez já estará feito. Três futuros, três focos: decisão, andamento e conclusão até o prazo.",
   "titulo": "Não confunda com: by e until"
  },
  "erros": [
   [
    "By Friday, we will finish already the inspection.",
    "By Friday, we will already have finished the inspection.",
    "Already vem antes do particípio: will already have finished. Com by + prazo, o Future Perfect deixa explícito que já estará terminado até sexta. (By Friday, we will finish the inspection também é possível; só é menos preciso sobre a conclusão.)"
   ],
   [
    "By the time you will arrive, we will have finished.",
    "By the time you arrive, we will have finished.",
    "Depois de by the time, na oração de tempo falando do futuro, use presente: you arrive."
   ],
   [
    "Tomorrow at eight I will measuring the vibration.",
    "Tomorrow at eight I will be measuring the vibration.",
    "Future Continuous precisa de be antes do verbo com -ing."
   ]
  ],
  "exemplos": [
   [
    "This time tomorrow, I will be flying to São Paulo.",
    "Amanhã a esta hora, estarei voando para São Paulo."
   ],
   [
    "By next year, she will have finished the course.",
    "Até o ano que vem, ela terá terminado o curso."
   ],
   [
    "Will you be coming to dinner tonight?",
    "Você vem ao jantar hoje à noite, como planejado?"
   ],
   [
    "By the time we get home, the film will have started.",
    "Quando chegarmos em casa, o filme já terá começado."
   ],
   [
    "Don’t call at nine. We will be sleeping.",
    "Não ligue às nove. Estaremos dormindo."
   ],
   [
    "At midnight, the team will be cleaning the decanter.",
    "À meia-noite, a equipe estará limpando o decanter."
   ],
   [
    "By dawn, we will have restarted the motor.",
    "Até o amanhecer, teremos religado o motor."
   ],
   [
    "By the end of the shift, they will have measured all the points.",
    "Até o fim do turno, eles terão medido todos os pontos."
   ],
   [
    "Will you be using the vibration analyzer this afternoon?",
    "Você estará usando o analisador de vibração esta tarde?"
   ],
   [
    "By June, I will have been working here for ten years.",
    "Até junho, fará dez anos que trabalho aqui."
   ]
  ],
  "id": "g44",
  "ideia": [
   "O futuro também tem andares. Amanhã às oito, você estará medindo a vibração: a ação estará em andamento naquele momento. Em inglês: Tomorrow at eight, I will be measuring the vibration. Esse é o Future Continuous: will be + verbo-ing. Ele também serve para falar de planos já combinados de forma suave e para perguntar sem pressionar: Will you be using the analyzer tomorrow?, você vai estar usando o analisador amanhã? Soa mais educado que um pedido direto, porque pergunta pelo plano normal da pessoa.",
   "O Future Perfect olha de um ponto futuro para trás. Até sexta, nós já teremos terminado a inspeção: By Friday, we will already have finished the inspection. A estrutura é will have + particípio. A palavra-chave é by, que significa até, no máximo naquele prazo: by noon, by the end of the shift, by 2030. Não confunda by com until. By Friday é prazo final, pode terminar antes. Until Friday é duração até sexta, continua até lá: We will work until Friday. A terceira forma junta as duas: will have been + -ing marca a duração acumulada até um ponto futuro. Em junho, fará dez anos que trabalho aqui: By June, I will have been working here for ten years. O for conta a duração e o by marca o ponto em que ela se completa."
  ],
  "n": 49,
  "nivel": "B2",
  "objetivo": "Depois desta lição você vai situar ações no futuro com precisão, dizendo o que estará acontecendo às oito e o que já terá terminado até sexta, com by, e há quanto tempo algo estará acontecendo até um prazo.",
  "quando": {
   "intro": "Use will be + -ing para ação em andamento num momento futuro específico ou plano esperado. Use will have + particípio para ação completa antes de um prazo futuro, quase sempre com by. Use will have been + -ing para a duração acumulada até esse prazo, com for. Em planejamento de parada, os dois aparecem juntos: At midnight we will be cleaning the decanter. By dawn we will have restarted it.",
   "sinais": [
    "will be + verbo-ing: ação em andamento no futuro",
    "at eight tomorrow (amanhã às oito), this time next week (daqui a uma semana, a esta hora)",
    "will have + particípio: já terá terminado",
    "by + prazo: by Friday, by noon, by then",
    "Will you be using...? pergunta educada sobre plano",
    "will have been + -ing + for: duração até o prazo"
   ]
  },
  "resumo": [
   "Will be + -ing: ação em andamento num momento futuro.",
   "Will have + particípio: completo antes de um prazo.",
   "By é prazo final. Until é duração até aquele ponto.",
   "Will have been + -ing: duração acumulada até o prazo: By June, I will have been working here for ten years.",
   "Depois de by the time, futuro usa presente: you arrive."
  ],
  "subtitulo": "Will be doing para a ação em andamento num momento futuro; will have done para o que já estará pronto até um prazo; e will have been doing para a duração até esse prazo.",
  "titulo": "Futuro contínuo · Future Continuous, futuro perfeito · Future Perfect e futuro perfeito contínuo · Future Perfect Continuous",
  "treino": [
   [
    "Complete: At midnight we ___ cleaning the decanter. (will be / will have)",
    "At midnight we will be cleaning the decanter. Ação em andamento à meia-noite pede will be + -ing."
   ],
   [
    "Complete: By dawn we ___ restarted the motor. (will be / will have) E a duração: By June, I ___ here for ten years. (will have been working / will be work)",
    "By dawn we will have restarted the motor. Completo até o prazo: will have + particípio deixa a conclusão explícita. By June, I will have been working here for ten years: duração até o prazo pede will have been + -ing."
   ],
   [
    "Escolha: Finish the report (by / until) Friday, please. It cannot be late.",
    "Finish the report by Friday. Prazo final, no máximo sexta, usa by."
   ]
  ]
 },
 {
  "como": {
   "formula": "IF + HAD + PARTICÍPIO, WOULD HAVE + PARTICÍPIO",
   "linhas": [
    [
     "Condicional 3",
     "If + had + particípio, would have + particípio",
     "If we had checked the oil, the bearing wouldn’t have failed.",
     "Se tivéssemos verificado o óleo, o rolamento não teria falhado."
    ],
    [
     "Mista passado-presente",
     "If + had + particípio, would + verbo + now",
     "If I had studied earlier, I would speak better now.",
     "Se eu tivesse estudado antes, falaria melhor agora."
    ],
    [
     "Possibilidade passada",
     "could/might have + particípio",
     "We could have stopped the decanter earlier.",
     "Poderíamos ter parado o decanter antes."
    ],
    [
     "Negativa",
     "hadn’t + particípio / wouldn’t have + particípio",
     "If you hadn’t helped, we wouldn’t have finished.",
     "Se você não tivesse ajudado, não teríamos terminado."
    ]
   ],
   "notas": [
    "A contração would’ve é comum na fala e soa como would of, mas a escrita certa é would have, nunca would of.",
    "Na condição vai had + particípio: If I had checked. No resultado vai would have + particípio: I would have checked. Had e have não são intercambiáveis.",
    "A ordem pode inverter sem vírgula: The bearing wouldn’t have failed if we had checked the oil."
   ]
  },
  "confunde": {
   "pares": [
    [
     "If I had money now, I would buy a new analyzer.",
     "Se eu tivesse dinheiro agora, compraria um analisador novo."
    ],
    [
     "If I had saved money last year, I would have bought it.",
     "Se eu tivesse economizado no ano passado, teria comprado. Passado imaginado."
    ]
   ],
   "texto": "A condicional 2 imagina o presente ou o futuro: If I had money now, I would travel. Se eu tivesse dinheiro agora, eu viajaria. Repare que had aqui não é passado de verdade, é hipótese presente. A condicional 3 imagina o passado: If I had saved money last year, I would have traveled. Se eu tivesse economizado no ano passado, teria viajado. O sinal é had + particípio na condição e would have + particípio no resultado. Na mista, só um lado tem have: If I had saved money, I would travel now. Antes de montar, pergunte: estou imaginando agora ou imaginando um passado que já fechou? A resposta escolhe a estrutura.",
   "titulo": "Não confunda com: condicional 2"
  },
  "erros": [
   [
    "If I would have checked the oil, it wouldn’t have failed.",
    "If I had checked the oil, it wouldn’t have failed.",
    "Na parte do if vai had + particípio. Would have fica só no resultado."
   ],
   [
    "If we had changed the seal, the decanter would have be running now.",
    "If we had changed the seal, the decanter would be running now.",
    "Resultado no presente, com now, usa would + verbo, sem have."
   ],
   [
    "I would of stopped earlier.",
    "I would have stopped earlier.",
    "A escrita é would have. Would of é erro de escrita do som would’ve."
   ]
  ],
  "exemplos": [
   [
    "If I had left earlier, I wouldn’t have missed the bus.",
    "Se eu tivesse saído mais cedo, não teria perdido o ônibus."
   ],
   [
    "She would have called if she had known your number.",
    "Ela teria ligado se soubesse o seu número na época."
   ],
   [
    "If we had saved money, we would travel more now.",
    "Se tivéssemos economizado, viajaríamos mais agora."
   ],
   [
    "He could have passed the test if he had studied.",
    "Ele poderia ter passado na prova se tivesse estudado."
   ],
   [
    "If it hadn’t rained, we would have played football.",
    "Se não tivesse chovido, teríamos jogado futebol."
   ],
   [
    "If we had measured the vibration, we would have seen the fault.",
    "Se tivéssemos medido a vibração, teríamos visto a falha."
   ],
   [
    "If the team had aligned the motor, it would be running quietly now.",
    "Se a equipe tivesse alinhado o motor, ele estaria rodando sem ruído agora."
   ],
   [
    "The decanter wouldn’t have stopped if the seal had been new.",
    "O decanter não teria parado se o selo fosse novo na época."
   ],
   [
    "We might have avoided the shutdown if we had acted sooner.",
    "Talvez tivéssemos evitado a parada se tivéssemos agido mais cedo."
   ],
   [
    "If I were more patient, I wouldn’t have shouted yesterday.",
    "Se eu fosse mais paciente, não teria gritado ontem."
   ]
  ],
  "id": "g45",
  "ideia": [
   "A condicional 3 fala de um passado imaginado, diferente do que aconteceu. Se eu tivesse verificado o óleo, o rolamento não teria falhado. Mas eu não verifiquei, e ele falhou. Em inglês: If I had checked the oil, the bearing wouldn’t have failed. A estrutura é If + had + particípio, would have + particípio. Ela serve para arrependimento e análise de causa: If we had aligned the motor, the vibration would have dropped.",
   "A condicional mista combina tempos porque a causa e o resultado estão em momentos diferentes. A mistura mais comum é passado imaginado com resultado no presente: If I had studied English earlier, I would speak better now. Se eu tivesse estudado antes, eu falaria melhor agora. A condição é passada, had studied, e o resultado é presente, would speak, muitas vezes com now. Outra mistura: condição presente com resultado passado: If I were more careful, I wouldn’t have made that mistake yesterday. Também existe could have e might have no resultado, para possibilidade passada: We could have stopped earlier, poderíamos ter parado antes. Would have mostra resultado imaginado certo; could have mostra possibilidade que existia."
  ],
  "n": 50,
  "nivel": "B2",
  "objetivo": "Depois desta lição você vai falar de arrependimento e de hipóteses sobre o passado, e ligar um passado diferente a um resultado no presente.",
  "quando": {
   "intro": "Use a condicional 3 para imaginar um passado diferente e o resultado passado dele. Use a mista quando o resultado aparece agora: If we had changed the seal, the decanter would be running now. Palavras como now, today e still ajudam a marcar resultado presente.",
   "sinais": [
    "If + had + particípio, would have + particípio",
    "arrependimento: If I had known...",
    "mista: If I had studied, I would speak better now",
    "could have / might have = poderia ter",
    "resultado presente leva would + verbo, sem have"
   ]
  },
  "resumo": [
   "Condicional 3: If + had + particípio, would have + particípio.",
   "Ela imagina um passado diferente do que aconteceu.",
   "Mista: passado imaginado com resultado no presente e now.",
   "Could have e might have mostram possibilidade passada.",
   "Would have se escreve assim, nunca would of."
  ],
  "subtitulo": "If I had checked... I would have... e misturas de passado com presente.",
  "titulo": "Condicionais 3 e mistas",
  "treino": [
   [
    "Complete: If we ___ checked the oil, the bearing wouldn’t have failed. (had / would have)",
    "If we had checked the oil, the bearing wouldn’t have failed. Depois de if vai had + particípio."
   ],
   [
    "Monte a mista: estudar inglês antes / falar melhor agora.",
    "If I had studied English earlier, I would speak better now. Condição passada com resultado presente."
   ],
   [
    "Corrija: If I would have known, I would have helped.",
    "If I had known, I would have helped. Would have não entra na parte do if."
   ]
  ]
 },
 {
  "como": {
   "formula": "WISH + PASSADO SIMPLES · SIMPLE PAST (para desejo no presente) · WISH + HAD + PARTICÍPIO (PASSADO) · WISH + WOULD",
   "linhas": [
    [
     "Desejo presente",
     "wish + passado simples / were",
     "I wish the plant were closer to my house.",
     "Eu queria que a planta ficasse mais perto da minha casa."
    ],
    [
     "Arrependimento",
     "wish + had + particípio",
     "I wish we had measured the vibration earlier.",
     "Eu queria que tivéssemos medido a vibração mais cedo."
    ],
    [
     "Irritação ou mudança",
     "wish + sujeito + would + verbo",
     "I wish the decanter would stop leaking.",
     "Eu queria que o decanter parasse de vazar."
    ],
    [
     "Habilidade desejada",
     "wish + could + verbo",
     "I wish I could read vibration spectra easily.",
     "Eu queria conseguir ler espectros de vibração com facilidade."
    ]
   ],
   "notas": [
    "Não use wish + will para desejo: nunca I wish I will speak. O tempo volta, não avança.",
    "Hope é diferente: I hope it doesn’t rain é esperança real possível. Wish é contrário ao fato ou improvável.",
    "Wish + would não serve para o próprio desejo comum. Diga I wish I could help, não I wish I would help nesse sentido."
   ]
  },
  "confunde": {
   "pares": [
    [
     "I hope the decanter runs well tomorrow.",
     "Espero que o decanter rode bem amanhã."
    ],
    [
     "I wish the decanter ran quietly now.",
     "Queria que o decanter rodasse sem ruído agora. Contrário ao fato, com wish."
    ]
   ],
   "texto": "Hope olha para algo possível no futuro: I hope the test goes well, espero que o teste vá bem, pode acontecer. Wish olha para algo contrário ao fato: I wish the test were easier, queria que o teste fosse mais fácil, mas ele não é. Por isso hope combina com presente ou futuro real, e wish combina com passado hipotético. I hope I pass tomorrow está certo. I wish I passed tomorrow está errado para esse sentido. Outro cuidado é o tempo dentro do wish. Desejo de agora usa passado simples: I wish I knew. Arrependimento de antes usa had + particípio: I wish I had known. Pergunte: o desejo é sobre agora ou sobre o passado?",
   "titulo": "Não confunda com: hope e wish"
  },
  "erros": [
   [
    "I wish I will speak English fluently.",
    "I wish I spoke English fluently.",
    "Desejo presente usa passado simples depois de wish, não will."
   ],
   [
    "I wish I had more time yesterday.",
    "I wish I had had more time yesterday.",
    "Falando de ontem, é arrependimento passado: I wish I had had more time yesterday. I wish I had more time, sem yesterday, é desejo sobre agora."
   ],
   [
    "I wish I would be taller.",
    "I wish I were taller.",
    "Desejo próprio sobre o presente usa were. Wish + would é para comportamento de outro lado."
   ]
  ],
  "exemplos": [
   [
    "I wish I lived near the beach.",
    "Eu queria morar perto da praia."
   ],
   [
    "She wishes she had more time for her family.",
    "Ela queria ter mais tempo para a família."
   ],
   [
    "I wish I hadn’t eaten so much.",
    "Eu queria não ter comido tanto."
   ],
   [
    "If only we had left earlier!",
    "Se ao menos tivéssemos saído mais cedo!"
   ],
   [
    "I wish you wouldn’t use your phone at dinner.",
    "Eu queria que você não usasse o celular no jantar."
   ],
   [
    "I wish the motor were quieter during the night shift.",
    "Eu queria que o motor fosse mais silencioso no turno da noite."
   ],
   [
    "We wish we had checked the alignment before the start-up.",
    "Nós queríamos ter verificado o alinhamento antes da partida."
   ],
   [
    "I wish the decanter would run without leaking.",
    "Eu queria que o decanter rodasse sem vazar."
   ],
   [
    "He wishes he could understand vibration analysis better.",
    "Ele queria conseguir entender melhor a análise de vibração."
   ],
   [
    "If only the spare bearing were here now!",
    "Se ao menos o rolamento sobressalente estivesse aqui agora!"
   ]
  ],
  "id": "g46",
  "ideia": [
   "Wish fala de um mundo diferente do real. I wish I spoke English fluently significa eu queria falar inglês fluentemente, mas ainda não falo. Repare no truque: desejo sobre o presente usa verbo no passado, spoke. Não é passado de verdade; é distância da realidade, igual à condicional 2. Com o verbo be, a forma cuidada é were para todos: I wish I were taller, I wish the plant were closer. Na fala informal was aparece, mas were é a forma segura em prova, escrita e trabalho formal. If only funciona igual e soa mais forte, mais emocional: If only I spoke English fluently!",
   "Para arrependimento sobre o passado, o verbo volta mais um passo: I wish I had checked the oil, eu queria ter verificado o óleo, mas não verifiquei. É o mesmo had + particípio da condicional 3. E existe um terceiro uso: wish + would, para comportamento que irrita ou que você quer que mude: I wish the motor would stop vibrating, queria que o motor parasse de vibrar; I wish you wouldn’t arrive late. Aqui would mostra vontade ou tendência do outro lado, por isso não usamos wish I would para o nosso próprio desejo normal. Para o próprio desejo presente, é I wish I could ou I wish I spoke."
  ],
  "n": 51,
  "nivel": "B2",
  "objetivo": "Depois desta lição você vai expressar desejo sobre o presente, arrependimento sobre o passado e irritação com comportamento, usando wish e if only.",
  "quando": {
   "intro": "Use wish + passado simples para desejo presente contrário ao fato. Use wish + had + particípio para arrependimento passado. Use wish + would para irritação ou pedido de mudança de comportamento. If only reforça o sentimento e segue as mesmas estruturas. Could depois de wish mostra habilidade desejada: I wish I could swim.",
   "sinais": [
    "I wish I spoke... = queria falar, presente irreal",
    "I wish I were... = queria ser ou estar",
    "I wish I had checked... = queria ter verificado",
    "I wish you wouldn’t... = queria que você não...",
    "If only...! = se ao menos...!"
   ]
  },
  "resumo": [
   "Wish + passado simples: desejo presente contrário ao fato.",
   "Wish + were: forma cuidada para ser ou estar.",
   "Wish + had + particípio: arrependimento sobre o passado.",
   "Wish + would: irritação ou pedido de mudança.",
   "Hope é esperança possível. Wish é mundo imaginado."
  ],
  "subtitulo": "Desejo no presente, arrependimento no passado e wish + would para o que irrita ou precisa mudar.",
  "titulo": "Wish e If only",
  "treino": [
   [
    "Complete: I wish I ___ English fluently. (speak / spoke)",
    "I wish I spoke English fluently. Desejo presente usa passado simples depois de wish."
   ],
   [
    "Expresse arrependimento com I wish: não verificamos o óleo ontem.",
    "I wish we had checked the oil yesterday. Arrependimento passado usa had + particípio."
   ],
   [
    "Escolha: I (hope / wish) the test goes well tomorrow.",
    "I hope the test goes well tomorrow. É esperança possível no futuro, então hope."
   ]
  ]
 },
 {
  "como": {
   "formula": "ASK + IF/WHETHER/WH- + AFIRMATIVA · TELL/ASK + PESSOA + TO + VERBO",
   "linhas": [
    [
     "Pergunta sim/não",
     "asked if/whether + afirmativa",
     "He asked if the motor was ready.",
     "Ele perguntou se o motor estava pronto."
    ],
    [
     "Pergunta aberta",
     "asked + wh- + sujeito + verbo",
     "She asked where the decanter was.",
     "Ela perguntou onde estava o decanter."
    ],
    [
     "Ordem e pedido",
     "told/asked + pessoa + (not) to + verbo",
     "He told us not to open the valve.",
     "Ele nos disse para não abrir a válvula."
    ],
    [
     "Verbos de relato",
     "admit/deny/suggest + -ing, promise + to",
     "He admitted making a mistake.",
     "Ele admitiu ter cometido um erro."
    ]
   ],
   "notas": [
    "Sem inversão e sem do de pergunta no relato: He asked where I worked, nunca He asked where did I work. O do de negativa continua: why the motor didn’t start.",
    "Suggest não aceita pessoa + to: nunca He suggested me to check. Use He suggested checking ou He suggested that I check.",
    "Say e tell continuam valendo: tell + pessoa. Ask também pode relatar pergunta sem pessoa: He asked if it was ready.",
    "Em He suggested that I check, o verbo depois de that fica na forma base (check, sem -s): é o subjuntivo formal, que você verá no item 68 (C1). Por enquanto, prefira a forma com -ing: He suggested checking."
   ]
  },
  "confunde": {
   "pares": [
    [
     "He asked where the decanter was.",
     "Ele perguntou onde estava o decanter. Ordem afirmativa no relato."
    ],
    [
     "He suggested checking the alignment.",
     "Ele sugeriu verificar o alinhamento. Suggest pede verbo com -ing."
    ]
   ],
   "texto": "O erro mais comum é copiar a pergunta direta inteira depois de asked: He asked where is the decanter? ou She asked do you check the oil? No relato, a frase interna volta à ordem afirmativa e perde o auxiliar de pergunta: He asked where the decanter was. She asked if I checked the oil. Pense em duas camadas: a camada de fora relata, He asked, e a camada de dentro informa, where the decanter was. Só a camada de fora é a frase principal. Outra confusão é suggest. Em português, ele sugeriu que eu verificasse ou sugeriu para eu verificar. Em inglês, He suggested checking the seal ou He suggested that I check the seal. He suggested me to check não existe. Cada verbo de relato carrega sua estrutura, e decorar o par verbo + estrutura evita o erro.",
   "titulo": "Não confunda com: pergunta direta dentro do relato"
  },
  "erros": [
   [
    "She asked where did I work.",
    "She asked where I worked.",
    "Pergunta relatada usa ordem afirmativa e perde o did."
   ],
   [
    "He told to stop the decanter.",
    "He told us to stop the decanter.",
    "Tell precisa da pessoa: told us, told me, told the team."
   ],
   [
    "He suggested me to check the seal.",
    "He suggested checking the seal.",
    "Suggest pede verbo com -ing ou that + frase, nunca pessoa + to."
   ]
  ],
  "exemplos": [
   [
    "She asked me if I was tired.",
    "Ela me perguntou se eu estava cansado."
   ],
   [
    "He asked where I lived.",
    "Ele perguntou onde eu morava."
   ],
   [
    "My mother told me to clean my room.",
    "Minha mãe me disse para limpar meu quarto."
   ],
   [
    "She asked him not to be late.",
    "Ela pediu a ele para não se atrasar."
   ],
   [
    "He admitted breaking the window.",
    "Ele admitiu ter quebrado a janela."
   ],
   [
    "The supervisor asked whether the vibration was still high.",
    "O supervisor perguntou se a vibração ainda estava alta."
   ],
   [
    "Ana asked how often we measured the temperature.",
    "Ana perguntou com que frequência medíamos a temperatura."
   ],
   [
    "He told the team to stop the decanter immediately.",
    "Ele disse à equipe para parar o decanter imediatamente."
   ],
   [
    "She denied touching the valve during the test.",
    "Ela negou ter tocado na válvula durante o teste."
   ],
   [
    "They warned us not to enter without a permit, and promised to send the report.",
    "Eles nos avisaram para não entrar sem autorização e prometeram enviar o relatório."
   ]
  ],
  "id": "g47",
  "ideia": [
   "Relatar pergunta tem duas armadilhas. A primeira é a ordem: pergunta relatada vira frase afirmativa, sem inversão. Where is the decanter? vira He asked where the decanter was. A segunda é o auxiliar: Do you check the oil? vira She asked if I checked the oil, sem do e com backshift. Pergunta de sim ou não usa if ou whether: He asked whether the motor was ready. Whether é um pouco mais formal e aparece bem antes de or not. Pergunta com palavra interrogativa mantém a palavra: what, where, when, why, how. E o ponto de interrogação some, porque agora é um relato, não uma pergunta direta.",
   "Ordens e pedidos usam tell ou ask + pessoa + to + verbo. Stop the decanter! vira He told us to stop the decanter. Please check the seal vira She asked me to check the seal. Tell soa ordem ou instrução; ask soa pedido. Na negativa, not vem antes do to: He told us not to open the valve. Além disso, verbos de relato resumem a intenção e cada um pede uma estrutura: admit + -ing, He admitted making a mistake; deny + -ing, She denied touching the valve; suggest + -ing ou suggest that, He suggested checking the alignment; warn + pessoa + to ou about, They warned us not to enter; promise + to, She promised to send the report. Aprender o verbo junto com a estrutura é o segredo."
  ],
  "n": 52,
  "nivel": "B2",
  "objetivo": "Depois desta lição você vai relatar perguntas, ordens e pedidos e usar verbos de relato que resumem a intenção de quem falou.",
  "quando": {
   "intro": "Use ask + if/whether para pergunta de sim ou não e ask + palavra interrogativa para pergunta aberta, sempre com ordem afirmativa. Use tell para ordem e ask para pedido, com pessoa + to. Use verbos de relato quando a intenção importa: admitir, negar, sugerir, avisar, prometer. O backshift segue a mesma lógica da lição introdutória (item 41).",
   "sinais": [
    "asked if/whether + frase afirmativa",
    "asked where/what/how + sujeito + verbo",
    "told/asked + pessoa + (not) to + verbo",
    "admit/deny/suggest + verbo-ing",
    "warn + pessoa + to, promise + to"
   ]
  },
  "resumo": [
   "Pergunta relatada: ordem afirmativa, sem inversão e sem do de pergunta; o do de negativa continua: why the motor didn’t start.",
   "Sim ou não usa if ou whether. Aberta mantém a palavra wh-.",
   "Tell é ordem, ask é pedido: pessoa + (not) to + verbo.",
   "Admit e deny pedem verbo com -ing; suggest pede -ing ou that + frase.",
   "Warn + pessoa + to. Promise + to. Estrutura junto do verbo."
  ],
  "subtitulo": "Perguntas relatadas, ordens e pedidos com tell e ask, e verbos como admit (admitir), deny (negar), suggest (sugerir), warn (avisar) e promise (prometer).",
  "titulo": "Discurso indireto · Reported Speech completo",
  "treino": [
   [
    "Relate: He asked, Where is the decanter?",
    "He asked where the decanter was. Ordem afirmativa e backshift de is para was."
   ],
   [
    "Relate: She said, Please do not open the valve. (pedido para nós)",
    "She asked us not to open the valve. Pedido usa ask + pessoa + not to + verbo."
   ],
   [
    "Complete: He admitted ___ a mistake. (make / making)",
    "He admitted making a mistake. Admit pede verbo com -ing."
   ]
  ]
 },
 {
  "como": {
   "formula": "HAVE/GET + OBJETO + PARTICÍPIO · BE + PARTICÍPIO + TO + VERBO",
   "linhas": [
    [
     "Causative",
     "have/get + objeto + particípio",
     "We had the motor aligned yesterday.",
     "Nós mandamos alinhar o motor ontem."
    ],
    [
     "Dois objetos",
     "pessoa + be + particípio + objeto",
     "The team was given a new analyzer.",
     "A equipe recebeu um analisador novo."
    ],
    [
     "Crença relatada",
     "be + believed/said + to + verbo",
     "The fault is believed to be in the bearing.",
     "Acredita-se que a falha esteja no rolamento."
    ],
    [
     "Crença passada",
     "be + believed + to have + particípio",
     "The seal is believed to have failed at night.",
     "Acredita-se que o selo tenha falhado à noite."
    ],
    [
     "Passiva com modal",
     "must/should/can + be + particípio",
     "The guard must be closed before start-up.",
     "A proteção deve ser fechada antes da partida."
    ],
    [
     "Precisa ser feito",
     "needs + -ing / needs to be + particípio",
     "The seal needs replacing this week.",
     "O selo precisa ser trocado esta semana."
    ]
   ],
   "notas": [
    "Com pessoa: have someone do é mandar ou pedir, sem to: I had the technician check it. = Pedi para o técnico verificar. Get someone to do é convencer, com to: I got the technician to check it. = Convenci o técnico a verificar.",
    "A ordem do causative é fixa: have the motor aligned. Nunca have aligned the motor nesse sentido, que seria eu mesmo alinhei.",
    "Get something done é mais informal que have something done. Em relatório, prefira have.",
    "Outros verbos do padrão: is thought to be (pensa-se que seja), is known to cause (sabe-se que causa), is expected to rise (espera-se que suba)."
   ]
  },
  "confunde": {
   "pares": [
    [
     "I aligned the motor myself.",
     "Eu mesmo alinhei o motor. Ação minha."
    ],
    [
     "I had the motor aligned by a specialist.",
     "Eu mandei um especialista alinhar o motor. Serviço de outro."
    ]
   ],
   "texto": "I aligned the motor significa eu mesmo alinhei, com minhas mãos. I had the motor aligned significa eu providenciei o alinhamento, outra pessoa fez. A diferença está na posição do objeto e do particípio. Have + objeto + particípio é serviço encomendado. Have + particípio + objeto é ação sua no Present Perfect. Trocar a ordem troca quem fez o trabalho, o que num relatório muda a responsabilidade. O mesmo cuidado vale para get: I got the decanter cleaned, mandei limpar; I cleaned the decanter, eu limpei. E atenção ao sentido de infortúnio: He had his wallet stolen não é ele mandou roubar a carteira; é roubaram a carteira dele. Serviço desejado ou evento ruim, quem decide é o contexto e o bom senso.",
   "titulo": "Não confunda com: fazer e mandar fazer"
  },
  "erros": [
   [
    "I had aligned the motor by a specialist.",
    "I had the motor aligned by a specialist.",
    "Causative é have + objeto + particípio. A ordem mostra que outro fez."
   ],
   [
    "The team was gave a new analyzer.",
    "The team was given a new analyzer.",
    "Passiva usa particípio given depois de was, não o passado gave."
   ],
   [
    "The guard must be close before start-up.",
    "The guard must be closed before start-up.",
    "Passiva com modal é modal + be + particípio: must be closed. O particípio não some depois do modal."
   ]
  ],
  "exemplos": [
   [
    "I had my hair cut yesterday.",
    "Eu mandei cortar o cabelo ontem (cortaram no salão)."
   ],
   [
    "We got the house painted last month.",
    "Nós mandamos pintar a casa no mês passado."
   ],
   [
    "She was given a present by her friends.",
    "Ela foi presenteada pelos amigos. (Ela recebeu um presente dos amigos.)"
   ],
   [
    "The decanter is being cleaned right now.",
    "O decanter está sendo limpo agora mesmo."
   ],
   [
    "The oil should be changed every six months.",
    "O óleo deve ser trocado a cada seis meses."
   ],
   [
    "We had the vibration analysis done by a specialist.",
    "Nós mandamos fazer a análise de vibração por um especialista."
   ],
   [
    "This filter needs cleaning, and the seal needs to be replaced.",
    "Este filtro precisa ser limpo, e o selo precisa ser trocado."
   ],
   [
    "The noise is thought to come from the bearing.",
    "Pensa-se que o ruído venha do rolamento."
   ],
   [
    "The temperature is expected to rise during the test.",
    "Espera-se que a temperatura suba durante o teste."
   ],
   [
    "The seal is believed to have failed during the night shift.",
    "Acredita-se que o selo tenha falhado durante o turno da noite."
   ]
  ],
  "id": "g48",
  "ideia": [
   "Às vezes você não faz a ação; você manda fazer. I had the motor aligned significa eu mandei alinhar o motor, outra pessoa alinhou. Essa é a estrutura causative: have + objeto + particípio. Get something done significa quase o mesmo e é muito comum na fala: We got the decanter cleaned. Cuidado com o sentido: I had my car stolen pode significar meu carro foi roubado, algo ruim que aconteceu comigo, e o contexto mostra. Na manutenção, have something done é perfeito para serviço terceirizado: We had the vibration analysis done by a specialist.",
   "A passiva também avança. Com verbos de dois objetos, como give (dar), send (enviar), show (mostrar) e offer (oferecer), a pessoa pode virar sujeito: They gave the team a new analyzer vira The team was given a new analyzer. Essa forma é comum e natural, com foco em quem recebeu. E existe a passiva com infinitivo para relatar crença ou informação geral: The fault is believed to be in the bearing, acredita-se que a falha esteja no rolamento. A estrutura é sujeito + be + particípio de believe, say, think, know, expect + to + verbo. Para passado dentro da crença, to have + particípio: The seal is believed to have failed during the night. É linguagem de relatório e notícia, formal e precisa."
  ],
  "n": 53,
  "nivel": "B2",
  "objetivo": "Depois desta lição você vai dizer que mandou fazer um serviço, usar passiva com dois objetos, relatar crenças com is believed to be e usar must be done, needs doing e is being done em instrução e relatório.",
  "quando": {
   "intro": "Use have ou get something done para serviço que outra pessoa faz para você. Use passiva com dois objetos para focar em quem recebeu algo. Use is believed, is said, is expected + to para informação relatada sem citar a fonte. Use modal + be + particípio para obrigação e recomendação impessoal, forma central em instrução de segurança: The guard must be closed. E needs + -ing diz que algo precisa ser feito: The seal needs replacing. Em relatório técnico, essas formas deixam o texto impessoal e profissional.",
   "sinais": [
    "have/get + objeto + particípio = mandar fazer",
    "was given (recebeu) / was sent (foi enviado) / was shown (foi mostrado) + objeto",
    "is believed to be = acredita-se que seja",
    "is expected to + verbo = espera-se que",
    "to have + particípio = crença sobre o passado",
    "is being + particípio = está sendo feito agora; was being + particípio = estava sendo feito",
    "must/should/can + be + particípio = deve ser feito",
    "needs + -ing / needs to be + particípio = precisa ser feito"
   ]
  },
  "resumo": [
   "Have/get something done: mandar fazer, outro executa. Com pessoa: have someone do / get someone to do: I had the technician check it. = Pedi para o técnico verificar.",
   "Ordem fixa: have + objeto + particípio.",
   "Is being done: passiva em andamento. Was given: foco em quem recebeu.",
   "Is believed to be: acredita-se que seja, sem citar fonte.",
   "Must/should + be + particípio: deve ser feito. Needs replacing: precisa ser trocado."
  ],
  "subtitulo": "Have something done, passiva com dois objetos e is believed to be: foco no resultado e em quem recebe o serviço.",
  "titulo": "Passiva avançada e causative (mandar fazer)",
  "treino": [
   [
    "Monte o causative: We / have / the decanter / clean / yesterday.",
    "We had the decanter cleaned yesterday. Have + objeto + particípio, com had no passado."
   ],
   [
    "Passe para passiva focando na equipe: They gave the team a new analyzer.",
    "The team was given a new analyzer. A pessoa vira sujeito e o verbo vira was given."
   ],
   [
    "Complete: The fault is believed ___ in the bearing. (be / to be)",
    "The fault is believed to be in the bearing. Is believed pede to + verbo."
   ]
  ]
 },
 {
  "id": "g49",
  "n": 54,
  "nivel": "B2",
  "titulo": "Modais no passado: should/could/must/can’t/may/might/needn’t have",
  "subtitulo": "Criticar, deduzir e lamentar o que já aconteceu.",
  "objetivo": "Você vai conseguir dizer que algo deveria ter sido feito, que quase certamente aconteceu, que era impossível, e separar needn’t have de didn’t need to sem errar o sentido.",
  "ideia": [
   "Os modais should, could, must e can’t normalmente falam do presente ou do futuro. Para levar a ideia deles ao passado, o inglês usa uma peça fixa: modal mais have mais particípio. Assim, should have checked significa deveria ter verificado, e must have failed significa deve ter falhado. O have nunca muda, mesmo com he, she ou it, e o verbo principal vai sempre para o particípio: have gone, have checked, have been.",
   "Cada modal guarda seu sentido original, só que olhando para trás. Should have critica ou lamenta: era o certo, mas não foi feito. Could have mostra possibilidade passada: oportunidade perdida ou hipótese sobre o que pode ter acontecido. Must have é uma dedução forte a partir de uma prova. Can’t have é o contrário: era impossível ter acontecido. É a linguagem natural de quem analisa uma falha depois do fato, exatamente como num relatório de causa raiz."
  ],
  "quando": {
   "intro": "Use essa estrutura ao analisar algo que já passou: uma crítica, um arrependimento, uma dedução sobre a causa de uma falha ou a certeza de que algo não pode ter acontecido. É muito comum depois de uma parada de máquina, quando a equipe revisa o que foi feito e o que faltou fazer.",
   "sinais": [
    "Crítica ou arrependimento: You should have called me. = Você devia ter me ligado.",
    "Dedução forte com prova: The seal must have leaked. = O selo deve ter vazado.",
    "Impossível no passado: He can’t have seen it.",
    "Possibilidade perdida: We could have saved time. = Poderíamos ter economizado tempo.",
    "Esforço desnecessário: You needn’t have bought it. = Você não precisava ter comprado (mas comprou)."
   ]
  },
  "como": {
   "formula": "MODAL + HAVE + PARTICÍPIO (should have checked)",
   "linhas": [
    [
     "Crítica / arrependimento",
     "should have + particípio",
     "We should have replaced the bearing earlier.",
     "Deveríamos ter trocado o rolamento mais cedo."
    ],
    [
     "Dedução forte",
     "must have + particípio",
     "The oil must have overheated during the night.",
     "O óleo deve ter superaquecido durante a noite."
    ],
    [
     "Impossível",
     "can’t have + particípio",
     "He can’t have finished the inspection already.",
     "Ele não pode ter terminado a inspeção já."
    ],
    [
     "Possibilidade não usada",
     "could have + particípio",
     "You could have asked for help.",
     "Você poderia ter pedido ajuda."
    ]
   ],
   "notas": [
    "Dedução de duração passada: must have been + -ing: He must have been working all night. = Ele deve ter passado a noite trabalhando.",
    "O have é fixo: he should have, they must have. Nunca escreva should has ou must had nessa estrutura, e o particípio vem logo depois: should have checked, must have been.",
    "Needn’t have done significa que a pessoa fez, mas não precisava: esforço gasto à toa. Didn’t need to do significa que não era necessário, e normalmente a pessoa não fez. Essa diferença muda o fato relatado.",
    "Na fala, have vira um som fraco, quase of: should’ve, could’ve. Por isso muita gente escreve should of, que está errado. Na escrita, sempre have."
   ]
  },
  "exemplos": [
   [
    "I should have left home earlier; the traffic was terrible.",
    "Eu deveria ter saído de casa mais cedo; o trânsito estava horrível."
   ],
   [
    "She must have forgotten her keys at the office.",
    "Ela deve ter esquecido as chaves no escritório."
   ],
   [
    "They can’t have arrived yet; the flight lands at nine.",
    "Eles não podem ter chegado ainda; o voo pousa às nove."
   ],
   [
    "We could have taken the train, but we drove instead.",
    "Poderíamos ter pegado o trem, mas fomos de carro."
   ],
   [
    "You needn’t have cooked so much food.",
    "Você não precisava ter cozinhado tanta comida."
   ],
   [
    "We should have checked the oil level before the start-up.",
    "Deveríamos ter verificado o nível do óleo antes da partida."
   ],
   [
    "The vibration must have increased during the night shift.",
    "A vibração deve ter aumentado durante o turno da noite."
   ],
   [
    "The decanter can’t have run without feed for two hours.",
    "O decanter não pode ter rodado sem alimentação por duas horas."
   ],
   [
    "We could have avoided the shutdown with a spare seal.",
    "Poderíamos ter evitado a parada com um selo sobressalente."
   ],
   [
    "You needn’t have stopped the whole line; only one pump was faulty.",
    "Você não precisava ter parado a linha inteira; só uma bomba estava com defeito."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: may/might have, needn’t have e didn’t need to",
   "texto": "Possibilidade passada sem certeza é may/might have + particípio: It might have leaked during the night, pode ter vazado durante a noite. As duas formas falam de algo desnecessário, mas contam histórias diferentes. You needn’t have bought a new sensor quer dizer que a pessoa comprou, gastou dinheiro, e depois descobriu que não precisava. You didn’t need to buy a new sensor quer dizer que não era necessário comprar, e o normal é entender que ela não comprou. Num relatório, trocar uma pela outra muda o registro do que realmente aconteceu.",
   "pares": [
    [
     "You needn’t have replaced the filter; it was still clean.",
     "Você não precisava ter trocado o filtro; ele ainda estava limpo. (trocou)"
    ],
    [
     "You didn’t need to replace the filter, so we kept the old one.",
     "Você não precisava trocar o filtro, então mantivemos o antigo. (não trocou)"
    ]
   ]
  },
  "erros": [
   [
    "You should have check the oil yesterday.",
    "You should have checked the oil yesterday.",
    "Depois de have vem o particípio checked, não a forma base check."
   ],
   [
    "He must has left early.",
    "He must have left early.",
    "O have dessa estrutura nunca vira has, nem com he ou she."
   ],
   [
    "I should of called you last night.",
    "I should have called you last night.",
    "Na fala parece of, mas na escrita é sempre have."
   ]
  ],
  "resumo": [
   "Modal mais have mais particípio leva o modal ao passado.",
   "Should have critica ou lamenta o que não foi feito.",
   "Must have deduz com força; can’t have diz que era impossível. Must have been + -ing deduz duração passada: He must have been working all night. = Ele deve ter passado a noite trabalhando. May/might have mostra possibilidade passada: It might have leaked during the night. = Pode ter vazado durante a noite.",
   "Could have mostra possibilidade passada: oportunidade perdida ou hipótese sobre o que pode ter acontecido.",
   "Needn’t have: fez sem precisar. Didn’t need to: não precisava; normalmente não fez, mas pode ter feito."
  ],
  "treino": [
   [
    "Complete: The floor is wet. It ___ rained during the night. (must have / should have)",
    "Resposta: must have. É uma dedução a partir da prova, o chão molhado, não uma crítica."
   ],
   [
    "Escolha a certa: a) You needn’t have bought milk; we had plenty. b) You needn’t have buy milk.",
    "Resposta: a. Depois de have vem o particípio bought."
   ],
   [
    "Você comprou um selo novo sem precisar. Diga com needn’t have.",
    "Resposta: You needn’t have bought a new seal. A compra aconteceu, mas foi desnecessária."
   ]
  ]
 },
 {
  "id": "g50",
  "n": 55,
  "nivel": "B2",
  "titulo": "Orações relativas (relative clauses): defining (definidora), non-defining (explicativa) e relativas reduzidas",
  "subtitulo": "Identificar qual é, comentar à parte e encurtar a frase.",
  "objetivo": "Você vai conseguir usar who, which, that, whose, where e when com e sem vírgulas, omitir o pronome quando é permitido e encurtar frases com standing, written e outras relativas reduzidas.",
  "ideia": [
   "Uma oração relativa (relative clause) é uma informação colada logo depois de um nome. Quando ela serve para identificar qual pessoa ou coisa é, chama-se defining (definidora) e não leva vírgulas: the sensor that failed, o sensor que falhou, entre vários sensores. Quando a pessoa ou coisa já está identificada e a informação é só um comentário extra, chama-se non-defining (explicativa) e vai entre vírgulas: the main pump, which is ten years old, still works well. A vírgula, aqui, muda o sentido, não é enfeite.",
   "O pronome muda conforme o papel na frase. Who é para pessoa, which para coisa, that serve para os dois nas defining, whose mostra posse, where indica lugar e when indica tempo. Nas non-defining, that não entra: só who ou which. E quando o pronome é objeto, ele pode sumir nas defining: the report we wrote. Para encurtar ainda mais, o inglês troca who is standing por standing, e which was written por written. É a forma típica de manual e de descrição técnica."
  ],
  "quando": {
   "intro": "Use defining quando a informação separa um item dos outros: qual sensor, qual rolamento, qual técnico. Use non-defining quando o item já está claro e você só acrescenta um comentário. Use a forma reduzida quando quer uma frase mais curta e direta, comum em manual, etiqueta e relatório.",
   "sinais": [
    "Identificar qual: The pump that leaks is the old one. = A bomba que vaza é a antiga.",
    "Comentário extra: My brother, who lives in Cuiabá, called me. = Meu irmão, que mora em Cuiabá, me ligou.",
    "Posse: the technician whose tools were stolen = o técnico cujas ferramentas foram roubadas",
    "Lugar e tempo: the plant where I work; the day when it failed = a planta onde trabalho; o dia em que falhou",
    "Reduzida: the man standing there; the report written yesterday = o homem parado ali; o relatório escrito ontem",
    "Formal: the technician to whom the report was sent = o técnico para quem o relatório foi enviado"
   ]
  },
  "como": {
   "formula": "NOME + WHO / WHICH / THAT / WHOSE / WHERE + RESTO (vírgulas = comentário extra)",
   "linhas": [
    [
     "Defining (sem vírgula)",
     "nome + who/which/that + verbo",
     "The bearing that overheated was replaced.",
     "O rolamento que superaqueceu foi trocado."
    ],
    [
     "Non-defining (com vírgulas)",
     "nome + vírgula + who/which... + vírgula + resto",
     "The decanter, which was installed in 2020, runs well.",
     "O decanter, que foi instalado em 2020, funciona bem."
    ],
    [
     "Pronome omitido (objeto)",
     "nome + sujeito + verbo",
     "The report we wrote is on the table.",
     "O relatório que escrevemos está na mesa."
    ],
    [
     "Reduzida",
     "nome + -ing / particípio",
     "The seal damaged in transport was returned.",
     "O selo danificado no transporte foi devolvido."
    ],
    [
     "Formal (whom / prep. + which)",
     "preposição + whom (pessoa) / which (coisa)",
     "The plant in which the decanter operates is new.",
     "A planta em que o decanter opera é nova."
    ]
   ],
   "notas": [
    "Which também comenta a frase inteira, depois de vírgula: The seal leaked, which surprised me. = O selo vazou, o que me surpreendeu.",
    "Nas non-defining, nunca use that e nunca omita o pronome: My car, which is red, is outside. Tirar as vírgulas ou trocar which por that quebra a regra.",
    "Whose serve para pessoa e também para coisa em texto técnico: a machine whose motor overheats. Não confunda com who’s, que é who is.",
    "Na reduzida ativa, use -ing: the man standing there, o homem que está de pé ali. Na reduzida passiva, use o particípio: the report written yesterday, o relatório que foi escrito ontem.",
    "Whom é o who de objeto em texto formal: the technician whom we called, o técnico que chamamos. Depois de preposição, whom ou which — e whose antes de nome: to whom the report was sent, in which the decanter operates, in whose report the fault was described. Nunca that e nunca omitir. Na conversa, a preposição vai para o fim: the technician we sent the report to."
   ]
  },
  "exemplos": [
   [
    "The woman who called you is waiting outside.",
    "A mulher que ligou para você está esperando lá fora."
   ],
   [
    "My phone, which I bought last year, still works perfectly.",
    "Meu celular, que comprei no ano passado, ainda funciona perfeitamente."
   ],
   [
    "The technician to whom the report was sent replied today.",
    "O técnico a quem o relatório foi enviado respondeu hoje."
   ],
   [
    "The student whose bag was stolen went to the office.",
    "O aluno cuja mochila foi roubada foi à secretaria."
   ],
   [
    "I remember the day when we first met.",
    "Lembro do dia em que nos conhecemos."
   ],
   [
    "The sensor which measures vibration is on the bearing housing.",
    "O sensor que mede vibração está na carcaça do rolamento."
   ],
   [
    "The oil sample taken yesterday showed metal particles.",
    "A amostra de óleo coletada ontem mostrou partículas de metal."
   ],
   [
    "The technician standing by the decanter is the supervisor.",
    "O técnico de pé ao lado do decanter é o supervisor."
   ],
   [
    "Our main motor, which drives the decanter, was rewound in 2023.",
    "Nosso motor principal, que aciona o decanter, foi rebobinado em 2023."
   ],
   [
    "The coupling we aligned last week is running smoothly.",
    "O acoplamento que alinhamos na semana passada está rodando suavemente."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: vírgula que muda o sentido",
   "texto": "Compare: The pumps that leak must be stopped fala só das bombas que vazam, entre várias. Já The pumps, which leak, must be stopped diz que todas as bombas vazam e todas devem parar, porque a informação virou comentário sobre o grupo inteiro. Sem vírgula, a frase seleciona. Com vírgulas, a frase comenta. Num relatório, essa diferença pode mudar uma ordem de parada.",
   "pares": [
    [
     "The operators who work at night get extra pay.",
     "Os operadores que trabalham à noite recebem adicional. (só os da noite)"
    ],
    [
     "The operators, who work at night, get extra pay.",
     "Os operadores, que trabalham à noite, recebem adicional. (todos, e todos são da noite)"
    ]
   ]
  },
  "erros": [
   [
    "My car, that is red, is outside.",
    "My car, which is red, is outside.",
    "Entre vírgulas, that não entra: use which para coisa e who para pessoa."
   ],
   [
    "The man who standing there is my boss.",
    "The man standing there is my boss.",
    "Na reduzida, who e be somem juntos: fica só standing. Ou a forma cheia: who is standing."
   ],
   [
    "The report which was wrote yesterday is ready.",
    "The report written yesterday is ready.",
    "Na reduzida passiva entra o particípio written, não wrote."
   ]
  ],
  "resumo": [
   "Sem vírgula, a informação identifica qual é: defining (definidora).",
   "Com vírgulas, é comentário extra: non-defining (explicativa), sem that.",
   "Who pessoa, which coisa, whose posse, where lugar, when tempo.",
   "Pronome objeto pode sumir nas defining: the report we wrote.",
   "Reduzida: -ing para ativa, particípio para passiva. Formal: whom e preposição + which, sem that. Which também comenta a frase inteira: The seal leaked, which surprised me. = O selo vazou, o que me surpreendeu."
  ],
  "treino": [
   [
    "Complete com that ou which (as duas servem, sem vírgula), identificando qual sensor entre vários: The sensor ___ failed was replaced.",
    "Resposta: that ou which, sem vírgulas. A informação identifica qual sensor, entre vários; com vírgulas, seria comentário extra e só which serviria."
   ],
   [
    "Encurte: The man who is checking the oil is new here.",
    "Resposta: The man checking the oil is new here. Who is some e fica só checking."
   ],
   [
    "Escolha a certa: a) My sister, that lives in São Paulo, called me. b) My sister, who lives in São Paulo, called me.",
    "Resposta: b. Entre vírgulas usa-se who para pessoa, nunca that."
   ]
  ]
 },
 {
  "id": "g51",
  "n": 56,
  "nivel": "B2",
  "titulo": "Orações reduzidas com particípio (participle clauses): Checking the oil, he found...",
  "subtitulo": "Juntar duas ações numa frase só, com -ing ou particípio.",
  "objetivo": "Você vai conseguir abrir a frase com Checking the oil, he found a leak e com Damaged in transport, the seal was returned, mantendo o mesmo sujeito nas duas partes.",
  "ideia": [
   "Uma participle clause junta duas informações numa frase só, sem repetir o sujeito e sem usar and ou because. Checking the oil, he found a leak quer dizer: ao verificar o óleo, ele encontrou um vazamento. A forma com -ing mostra uma ação ativa feita pelo sujeito da frase principal. A forma com particípio, como Damaged in transport, the seal was returned, mostra algo que aconteceu com o sujeito: o selo foi danificado. É uma estrutura muito comum em texto escrito, relatório e manual.",
   "A regra de ouro é o mesmo sujeito. Quem verifica o óleo tem de ser o mesmo he da segunda parte. Se os sujeitos forem diferentes, a frase fica errada ou engraçada: Checking the oil, the leak was found mistura quem verifica com o vazamento. Nesse caso, volte para a frase completa com when, while ou because. Com o mesmo sujeito, a participle clause deixa o texto mais curto, mais elegante e mais profissional."
  ],
  "quando": {
   "intro": "Use a forma com -ing para duas ações do mesmo sujeito, uma logo depois da outra ou ao mesmo tempo, e para mostrar causa de forma curta. Use o particípio quando o sujeito recebeu a ação, como uma peça danificada, um relatório escrito ou uma máquina parada para limpeza.",
   "sinais": [
    "Duas ações seguidas: Opening the cover, he saw the damage. = Ao abrir a tampa, ele viu o dano.",
    "Ao mesmo tempo: Walking home, she called her mother. = Voltando para casa, ela ligou para a mãe.",
    "Causa curta: Being tired, he went to bed early. = Cansado, ele foi dormir cedo.",
    "Sujeito que recebe: Damaged in transport, the seal was returned. = Danificado no transporte, o selo foi devolvido.",
    "Depois de preposição: Before starting the pump, check the oil. = Antes de ligar a bomba, verifique o óleo."
   ]
  },
  "como": {
   "formula": "-ING / PARTICÍPIO + RESTO, + SUJEITO + VERBO PRINCIPAL",
   "linhas": [
    [
     "Ativa, ação do sujeito",
     "verbo-ing + resto, + sujeito + verbo",
     "Checking the oil, he found metal particles.",
     "Ao verificar o óleo, ele encontrou partículas de metal."
    ],
    [
     "Passiva, sujeito recebe",
     "particípio + resto, + sujeito + verbo",
     "Damaged in transport, the seal was returned.",
     "Danificado no transporte, o selo foi devolvido."
    ],
    [
     "Causa",
     "being / having (tendo) + resto, + sujeito + verbo",
     "Being new at the plant, she asked many questions.",
     "Como era nova na planta, ela fez muitas perguntas."
    ],
    [
     "Depois de preposição",
     "before/after/without + -ing",
     "After aligning the coupling, we tested the pump.",
     "Depois de alinhar o acoplamento, testamos a bomba."
    ]
   ],
   "notas": [
    "O sujeito das duas partes precisa ser o mesmo. Checking the vibration, the technician noted a peak está certo. Checking the vibration, a peak was noted está errado, porque o pico não verifica nada.",
    "A vírgula depois da abertura ajuda a leitura e é o padrão em texto cuidado, principalmente em abertura longa. Sem ela, Checking the oil he found a leak parece uma frase só e confunde quem lê.",
    "Depois de before, after, without e by, o verbo vai para -ing: before starting, without stopping, by checking. Nunca before to start nessa posição.",
    "Having + particípio volta a fundo no item 64."
   ]
  },
  "exemplos": [
   [
    "Walking to work, I met an old friend.",
    "Indo a pé para o trabalho, encontrei um velho amigo."
   ],
   [
    "Opening the box, she found a letter inside.",
    "Ao abrir a caixa, ela encontrou uma carta dentro."
   ],
   [
    "Feeling tired, he decided to rest for an hour.",
    "Sentindo-se cansado, ele decidiu descansar por uma hora."
   ],
   [
    "Written in simple English, the manual is easy to follow.",
    "Escrito em inglês simples, o manual é fácil de seguir."
   ],
   [
    "Smiling, the children ran to the gate.",
    "Sorrindo, as crianças correram para o portão."
   ],
   [
    "Checking the oil, the technician found water contamination.",
    "Ao verificar o óleo, o técnico encontrou contaminação por água."
   ],
   [
    "Heated by friction, the bearing reached ninety degrees.",
    "Aquecido pelo atrito, o rolamento chegou a noventa graus."
   ],
   [
    "Measuring the vibration, we noticed a peak at running speed.",
    "Ao medir a vibração, notamos um pico na velocidade de rotação."
   ],
   [
    "Stopped for cleaning, the decanter was inspected inside.",
    "Parado para limpeza, o decanter foi inspecionado por dentro."
   ],
   [
    "Before starting the motor, check the coupling guard.",
    "Antes de ligar o motor, verifique a proteção do acoplamento."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: duas frases ligadas por and ou when",
   "texto": "Checking the oil, he found a leak e When he checked the oil, he found a leak dizem quase o mesmo. A diferença é de estilo e de precisão. A forma com when deixa o tempo bem claro e aceita sujeitos diferentes. A participle clause é mais curta e mais típica da escrita, mas exige o mesmo sujeito e deixa a relação entre as ações um pouco aberta: pode ser tempo, causa ou modo. Em relatório formal, ela é bem-vinda; na conversa do dia a dia, when e and soam mais naturais.",
   "pares": [
    [
     "When the technician checked the oil, he found a leak.",
     "Quando o técnico verificou o óleo, encontrou um vazamento."
    ],
    [
     "Checking the oil, the technician found a leak.",
     "Ao verificar o óleo, o técnico encontrou um vazamento."
    ]
   ]
  },
  "erros": [
   [
    "Checking the oil, the leak was found.",
    "Checking the oil, the technician found the leak.",
    "O sujeito precisa ser o mesmo: quem verifica é o técnico, não o vazamento."
   ],
   [
    "Before to start the pump, check the valves.",
    "Before starting the pump, check the valves.",
    "Depois de before, o verbo vai para -ing: before starting."
   ],
   [
    "Damage in transport, the seal was returned.",
    "Damaged in transport, the seal was returned.",
    "Sujeito que recebe a ação pede particípio: damaged, com ed."
   ]
  ],
  "resumo": [
   "-Ing na abertura: ação ativa do sujeito da frase.",
   "Particípio na abertura: o sujeito recebeu a ação.",
   "As duas partes precisam ter o mesmo sujeito. (Exceção: expressões fixas de avaliação — Judging by the vibration..., a julgar pela vibração; Considering the load..., considerando a carga; retomadas em nota no item 64).",
   "Vírgula depois da abertura, antes da frase principal.",
   "Before, after, without e by pedem verbo com -ing."
  ],
  "treino": [
   [
    "Junte numa frase: He opened the cover. He saw the damage. (Opening...)",
    "Resposta: Opening the cover, he saw the damage. Mesmo sujeito, -ing na abertura."
   ],
   [
    "Escolha a certa: a) Damaged in transport, we returned the seal. b) Damaged in transport, the seal was returned.",
    "Resposta: b. Quem foi danificado é o selo, então ele é o sujeito da frase principal."
   ],
   [
    "Complete: ___ the vibration, she found a high peak. (Measuring / Measured)",
    "Resposta: Measuring. Ela faz a ação de medir, então forma ativa com -ing."
   ]
  ]
 },
 {
  "id": "g52",
  "n": 57,
  "nivel": "B2",
  "titulo": "Contraste e concessão: although, even though, despite, in spite of, however, nevertheless, whereas, on the other hand",
  "subtitulo": "Dizer “apesar de” e “porém” sem misturar as estruturas.",
  "objetivo": "Você vai conseguir usar although e even though com frase completa, despite e in spite of com nome ou -ing, e however, nevertheless (mesmo assim, no entanto), whereas e on the other hand no lugar certo.",
  "ideia": [
   "Contraste é mostrar duas ideias que puxam para lados opostos: a máquina vibrava muito, mas continuou rodando. Concessão é admitir um fato e mesmo assim manter a conclusão: apesar do barulho, o teste continuou. O inglês tem várias palavras para isso, e o problema não é o sentido, que é parecido. O problema é a estrutura que cada palavra pede depois dela. Although pede frase completa, com sujeito e verbo. Despite pede nome ou verbo com -ing. However pede frase nova. Misturar essas peças é o erro clássico.",
   "Pense em três gavetas. Na primeira, although e even though abrem uma frase completa: Although it was raining, we went out. Na segunda, despite e in spite of vêm antes de nome ou -ing: Despite the rain, we went out; Despite being tired, he finished. Na terceira, however e nevertheless ligam duas frases completas, normalmente com ponto ou ponto e vírgula antes e vírgula depois. Whereas compara dois lados, e on the other hand apresenta o outro lado da questão."
  ],
  "quando": {
   "intro": "Use concessão quando um fato poderia impedir algo, mas não impediu: apesar da vibração alta, a produção continuou. Use contraste simples quando só compara dois lados: um motor é novo, o outro é antigo. Em relatório, however e nevertheless deixam o texto mais formal e claro.",
   "sinais": [
    "Apesar de, com frase: Although the oil was low, the pump ran.",
    "Apesar de, com nome: Despite the low oil, the pump ran.",
    "Porém, frase nova: The test failed. However, we learned a lot.",
    "Comparação: Whereas the old motor is noisy, the new one is quiet.",
    "Outro lado: On the other hand, the repair is expensive."
   ]
  },
  "como": {
   "formula": "ALTHOUGH + FRASE / DESPITE + NOME OU -ING / HOWEVER + FRASE NOVA",
   "linhas": [
    [
     "Although / even though",
     "although + sujeito + verbo, + frase",
     "Although the vibration was high, production continued.",
     "Embora a vibração estivesse alta, a produção continuou."
    ],
    [
     "Despite / in spite of",
     "despite + nome / -ing, + frase",
     "Despite the high vibration, production continued.",
     "Apesar da vibração alta, a produção continuou."
    ],
    [
     "However / nevertheless",
     "frase. However, + frase",
     "The seal was new. However, it leaked again.",
     "O selo era novo. No entanto, vazou de novo."
    ],
    [
     "Whereas / on the other hand",
     "whereas + frase, + frase",
     "Whereas the decanter is new, the pump is old.",
     "Ao passo que o decanter é novo, a bomba é antiga."
    ]
   ],
   "notas": [
    "Although e but não andam juntos na mesma frase. Although it rained, we went out já está completa. Acrescentar but é repetir o contraste, erro típico de quem traduz do português.",
    "Despite nunca leva of: despite the rain. Quem leva of é in spite of the rain. E nenhum dos dois aceita frase completa logo depois: despite it was raining está errado.",
    "However ligando duas frases pede ponto ou ponto e vírgula antes e vírgula depois: The test failed; however, we learned a lot. No meio de uma frase só, ele vai entre vírgulas: We, however, learned a lot. Com vírgula simples ligando duas frases, a pontuação fica errada em texto formal."
   ]
  },
  "exemplos": [
   [
    "Although it was cold, we went for a walk.",
    "Embora estivesse frio, fomos caminhar."
   ],
   [
    "Even though she was tired, she finished her homework.",
    "Mesmo cansada, ela terminou a lição de casa."
   ],
   [
    "Despite the traffic, we arrived on time.",
    "Apesar do trânsito, chegamos na hora."
   ],
   [
    "In spite of being sick, he went to work.",
    "Apesar de estar doente, ele foi trabalhar."
   ],
   [
    "The hotel was expensive. However, the service was excellent.",
    "O hotel era caro. No entanto, o serviço foi excelente."
   ],
   [
    "Although the bearing was hot, the motor kept running.",
    "Embora o rolamento estivesse quente, o motor continuou rodando."
   ],
   [
    "Despite the noise, the decanter produced good cake.",
    "Apesar do barulho, o decanter produziu uma boa torta de sólidos."
   ],
   [
    "The vibration dropped after balancing. Nevertheless, we will monitor it weekly.",
    "A vibração caiu depois do balanceamento. Mesmo assim, vamos monitorar toda semana."
   ],
   [
    "Whereas the old seal leaked every month, the new one lasts a year.",
    "Ao passo que o selo antigo vazava todo mês, o novo dura um ano."
   ],
   [
    "The repair is cheap. On the other hand, it may not last long.",
    "O reparo é barato. Por outro lado, pode não durar muito."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: pares either/or e despite × although",
   "texto": "Pares que ligam duas opções: either…or (ou…ou), neither…nor (nem…nem) e both…and (tanto…quanto): Either the pump or the decanter stops today. = Ou a bomba ou o decanter para hoje. Neither the seal nor the bearing was damaged. = Nem o selo nem o rolamento foi danificado. Both the motor and the pump were tested. = Tanto o motor quanto a bomba foram testados. Although e despite traduzem quase igual, mas pedem peças diferentes depois. Although the oil was low está certo porque vem frase completa. Despite the low oil está certo porque vem nome. O erro é cruzar: despite the oil was low mistura as duas gavetas. Um teste rápido: se depois da palavra há sujeito e verbo, use although. Se há só nome ou verbo com -ing, use despite ou in spite of.",
   "pares": [
    [
     "Although the pump was old, it worked well.",
     "Embora a bomba fosse antiga, funcionava bem."
    ],
    [
     "Despite being old, the pump worked well.",
     "Apesar de ser antiga, a bomba funcionava bem."
    ]
   ]
  },
  "erros": [
   [
    "Although it rained, but we went out.",
    "Although it rained, we went out.",
    "Although já marca o contraste; o but sobra na mesma frase."
   ],
   [
    "Despite of the rain, the test continued.",
    "Despite the rain, the test continued.",
    "Despite não leva of. Quem leva of é in spite of."
   ],
   [
    "Despite the oil was low, the pump ran.",
    "Although the oil was low, the pump ran.",
    "Depois de despite não vem frase completa; com sujeito e verbo, use although."
   ]
  ],
  "resumo": [
   "Although e even though pedem frase completa depois.",
   "Despite e in spite of pedem nome ou verbo com -ing.",
   "Despite nunca leva of; in spite sempre leva.",
   "However e nevertheless ligam ideias completas: abrindo a frase, levam vírgula depois (However, we continued); no meio, vão entre vírgulas ou sem pausa forte (We, however, continued).",
   "Whereas compara; on the other hand mostra o outro lado. Pares: either…or (ou…ou), neither…nor (nem…nem), both…and (tanto…quanto)."
  ],
  "treino": [
   [
    "Complete: ___ the high temperature, the motor kept running. (Despite / Although)",
    "Resposta: Despite, porque depois vem nome, the high temperature, sem verbo."
   ],
   [
    "Complete: ___ the temperature was high, the motor kept running. (Despite / Although)",
    "Resposta: Although, porque depois vem frase completa, com sujeito e verbo."
   ],
   [
    "Escolha a certa: a) In spite of the noise, we continued. b) Despite of the noise, we continued.",
    "Resposta: a. Despite não leva of; in spite of é a forma com of."
   ]
  ]
 },
 {
  "id": "g53",
  "n": 58,
  "nivel": "B2",
  "titulo": "Verb patterns (padrões do verbo): depend on, result in, turn it off",
  "subtitulo": "Verbo com preposição fixa e phrasal verbs com pronome no meio.",
  "objetivo": "Você vai conseguir usar depend on, consist of, result in e lead to com a preposição certa, e montar phrasal verbs separáveis e inseparáveis colocando o pronome no lugar certo: turn it off.",
  "ideia": [
   "Muitos verbos em inglês andam sempre com a mesma preposição, como um par fixo: depend on, consist of, result in, lead to, belong to, suffer from. A preposição não se traduz palavra por palavra do português. Depender de vira depend on, não depend of. Resultar em vira result in. Quem aprende o verbo junto com a preposição evita o erro mais comum de brasileiro nesse nível, que é trocar a preposição pela tradução literal.",
   "Os phrasal verbs são verbos com partícula, como turn off, put on e look after. Alguns são separáveis: dá para pôr o objeto no meio, turn the motor off, e com pronome é obrigatório pôr no meio: turn it off, nunca turn off it. Outros são inseparáveis: look after the children, look after them, sempre com a partícula colada no verbo. Saber a qual grupo cada phrasal verb pertence é o que separa a frase natural da frase estranha."
  ],
  "quando": {
   "intro": "Use verbo mais preposição fixa ao descrever relação, causa e composição em relatório: o resultado depende da temperatura, o vazamento resultou em parada. Use phrasal verbs na conversa e nas instruções do dia a dia da planta: desligar, ligar, verificar, cuidar, adiar.",
   "sinais": [
    "Depender de: It depends on the temperature.",
    "Ser composto de: The system consists of three pumps.",
    "Resultar em: The leak resulted in a shutdown.",
    "Levar a: High vibration can lead to bearing failure.",
    "Pronome no meio: Turn it off before opening the cover.",
    "Adiar: Do not put the test off. = Não adie o teste."
   ]
  },
  "como": {
   "formula": "VERBO + PREPOSIÇÃO FIXA / TURN + PRONOME + OFF",
   "linhas": [
    [
     "Verbo + preposição fixa",
     "depend on / consist of / result in",
     "The result depends on the oil quality.",
     "O resultado depende da qualidade do óleo."
    ],
    [
     "Separável, nome",
     "turn + nome + off / turn off + nome",
     "Turn the motor off before the inspection.",
     "Desligue o motor antes da inspeção."
    ],
    [
     "Separável, pronome",
     "turn + it/them + off",
     "The light is on. Turn it off, please.",
     "A luz está acesa. Apague-a, por favor."
    ],
    [
     "Inseparável",
     "look after + nome/pronome",
     "She looks after the children on weekends.",
     "Ela cuida das crianças nos fins de semana."
    ]
   ],
   "notas": [
    "Aprenda o par inteiro: depend on, consist of, result in, lead to, belong to = pertencer a, apologize for = pedir desculpas por, suffer from = sofrer de. A preposição faz parte do verbo e não muda com a tradução.",
    "Com pronome, o phrasal verb separável exige o pronome no meio: put it on, take them off, turn it down. Turn off it e put on it estão sempre errados.",
    "Inseparáveis comuns: look after = cuidar de, look for = procurar, get on = subir/entrar, get off = descer/sair, run into = encontrar por acaso. Neles, objeto e pronome vêm depois da partícula: look for it, get on it."
   ]
  },
  "exemplos": [
   [
    "Our trip depends on the weather this weekend.",
    "Nossa viagem depende do tempo neste fim de semana."
   ],
   [
    "This cake consists of flour, eggs and chocolate.",
    "Este bolo é composto de farinha, ovos e chocolate."
   ],
   [
    "The accident resulted in heavy traffic on the road.",
    "O acidente resultou em trânsito pesado na estrada."
   ],
   [
    "Too much sugar can lead to health problems.",
    "Açúcar demais pode levar a problemas de saúde."
   ],
   [
    "We cannot postpone the test, so do not put it off.",
    "Não podemos adiar o teste, então não o adie."
   ],
   [
    "The decanter consists of a bowl, a scroll and a gearbox.",
    "O decanter é composto de tambor, rosca transportadora e caixa de engrenagens."
   ],
   [
    "High vibration can lead to early bearing failure.",
    "Vibração alta pode levar à falha precoce do rolamento."
   ],
   [
    "The oil leak resulted in an emergency shutdown.",
    "O vazamento de óleo resultou em uma parada de emergência."
   ],
   [
    "The pump is too hot. Turn it off and check the cooling.",
    "A bomba está quente demais. Desligue-a e verifique o resfriamento."
   ],
   [
    "Who looks after the spare parts store at night?",
    "Quem cuida do almoxarifado de peças sobressalentes à noite?"
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: preposição traduzida do português",
   "texto": "O português engana: depender de parece depend of, mas o inglês diz depend on. Ser composto de é consist of: The system consists of two pumps. Consist in existe com outro sentido, o de residir em: The problem consists in the lack of lubrication. (O problema consiste na falta de lubrificação.) Sonhar com é dream about ou dream of, não dream with. A preposição inglesa não carrega o sentido sozinha; ela é parte do par fixo. Por isso, ao anotar um verbo novo, anote sempre o par completo, com um exemplo: depend on the temperature.",
   "pares": [
    [
     "It depends on the load and the speed.",
     "Depende da carga e da velocidade."
    ],
    [
     "The system consists of two pumps and a tank.",
     "O sistema é composto de duas bombas e um tanque."
    ]
   ]
  },
  "erros": [
   [
    "It depends of the temperature.",
    "It depends on the temperature.",
    "Depender de é depend on (em texto formal também depend upon); nunca depends of."
   ],
   [
    "Turn off it before opening the cover.",
    "Turn it off before opening the cover.",
    "Com pronome, o phrasal verb separável pede o pronome no meio."
   ],
   [
    "The leak resulted on a shutdown.",
    "The leak resulted in a shutdown.",
    "Resultar em é result in; a preposição fixa é in."
   ]
  ],
  "resumo": [
   "Verbo e preposição andam juntos: depend on, consist of.",
   "Result in e lead to mostram consequência e caminho.",
   "Separável com nome: turn the motor off ou turn off the motor.",
   "Nos separáveis, com pronome, ele vai sempre no meio: turn it off.",
   "Inseparável mantém a partícula colada: look after them."
  ],
  "treino": [
   [
    "Complete: The result depends ___ the oil temperature. (on / of)",
    "Resposta: on. O par fixo é depend on, mesmo que em português seja depender de."
   ],
   [
    "Reescreva com pronome: Turn off the pump. (it)",
    "Resposta: Turn it off. Com pronome, ele vai no meio do phrasal verb separável."
   ],
   [
    "Escolha a certa: a) Look after them tonight. b) Look them after tonight.",
    "Resposta: a. Look after é inseparável; o pronome vem depois da partícula."
   ]
  ]
 },
 {
  "id": "g54",
  "n": 59,
  "nivel": "B2",
  "titulo": "Artigos e quantificadores avançados",
  "subtitulo": "The com nomes únicos, sem artigo (zero article) e each, every, either, neither (cada um, todo, um ou outro, nenhum dos dois).",
  "objetivo": "Você vai conseguir decidir entre the, a e nenhum artigo em casos avançados, usar each, every, all, both, either e neither sem trocar o verbo, e separar as (função real) de like (semelhança).",
  "ideia": [
   "Nos níveis anteriores, the era o artigo do conhecido e a era o do novo. No B2 entram os casos especiais. The aparece com nomes únicos, como the sun e the internet, com rios, oceanos e cadeias de montanhas, e com instrumentos: play the piano (play piano, sem the, também aparece, sobretudo no inglês americano). Já o zero article, nenhum artigo, aparece com refeições, línguas, esportes e instituições usadas para a finalidade delas: go to school como aluno, go to hospital como paciente (no inglês americano, go to the hospital), have lunch, speak English, play football.",
   "Os quantificadores each, every, all, both, either e neither falam de quantidade e de escolha entre dois, e cada um pede um verbo. Each e every pedem nome no singular e verbo no singular: each pump has, every operator wears. Exceção de intervalo: every + número + nome no plural marca de quanto em quanto tempo: every three hours (a cada três horas), every two weeks (a cada duas semanas). Both pede plural; all acompanha o nome: all the operators are, all the oil is. Either e neither falam de dois itens: either significa um ou outro, qualquer um dos dois; neither significa nenhum dos dois, e já é negativo, sem not. Por fim, as compara função ou papel, e like compara semelhança: work as a technician, work like a machine."
  ],
  "quando": {
   "intro": "Use the quando há um só daquilo no mundo ou no contexto, e zero article quando fala da atividade em si, não do prédio. Use each quando pensa item por item, every quando pensa no conjunto inteiro sem exceção, e either ou neither quando a escolha é entre exatamente dois. Com of the ou of + pronome, você fala de uma parte de um grupo conhecido: most of the motors, all of them.",
   "sinais": [
    "Único: the sun, the moon, the internet",
    "Atividade, sem artigo: go to work, have breakfast, play football",
    "Um por um: Each sensor was tested separately.",
    "Todos sem exceção: Every operator wears ear protection. = Todo operador usa proteção auricular.",
    "Dois itens: Either pump can run; neither pump is ready.",
    "Parte do grupo: Most of the motors are ready (a maioria dos motores está pronta). Most of the oil is clean (a maior parte do óleo está limpa)."
   ]
  },
  "como": {
   "formula": "THE + ÚNICO / ZERO ARTICLE + ATIVIDADE / EACH-EVERY + SINGULAR",
   "linhas": [
    [
     "The com únicos",
     "the + sun / internet / piano",
     "The sun rises in the east.",
     "O sol nasce no leste."
    ],
    [
     "Zero article",
     "go to school / have lunch / play football",
     "She goes to school by bus every day.",
     "Ela vai à escola de ônibus todo dia."
    ],
    [
     "Each / every + singular",
     "each/every + nome singular + verbo singular",
     "Each bearing has its own temperature sensor.",
     "Cada rolamento tem seu próprio sensor de temperatura."
    ],
    [
     "Either / neither (dois)",
     "either/neither + nome singular",
     "Neither motor is ready to start.",
     "Nenhum dos dois motores está pronto para ligar."
    ],
    [
     "Partitivo (of the)",
     "all/most/some/any/both/neither of the + nome",
     "Most of the motors are ready, but most of the oil is clean.",
     "A maioria dos motores está pronta, mas a maior parte do óleo está limpa."
    ]
   ],
   "notas": [
    "Go to the school fala do prédio, como visitante. Go to school fala do papel de aluno. O mesmo vale para hospital, prison, church e bed: in bed é na cama, deitado para dormir ou descansar; on the bed é em cima da cama.",
    "Each aceita of the mais plural: each of the pumps. Every não aceita: every pump, nunca every of the pumps. E every other day significa dia sim, dia não.",
    "As mais profissão ou função: He works as a technician. Like mais nome ou frase de semelhança: He works like a machine, He looks like his father. Trocar os dois muda o sentido.",
    "Com all/most/some/any of, o verbo concorda com o nome depois de of: most of the motors are (plural), most of the oil is (incontável). Mas each/either/neither of + plural pede verbo no singular na forma cuidada: each of the pumps is, neither of the motors is. Com pronome: all of them, both of us, neither of them. Every não entra nesse molde: nunca every of the pumps."
   ]
  },
  "exemplos": [
   [
    "The internet changed the way we study English.",
    "A internet mudou o jeito de estudarmos inglês."
   ],
   [
    "We had lunch at a small restaurant near the beach.",
    "Almoçamos em um restaurante pequeno perto da praia."
   ],
   [
    "Each student received a book at the start of the course.",
    "Cada aluno recebeu um livro no início do curso."
   ],
   [
    "Every room in the hotel has a window.",
    "Cada quarto do hotel tem uma janela. (Todos os quartos têm janela.)"
   ],
   [
    "Either day works for me, Saturday or Sunday.",
    "Qualquer um dos dois dias serve para mim, sábado ou domingo."
   ],
   [
    "The decanter bowl rotates at high speed inside the casing.",
    "O tambor do decanter gira em alta velocidade dentro da carcaça."
   ],
   [
    "Each pump in the station has a pressure gauge.",
    "Cada bomba da estação tem um manômetro."
   ],
   [
    "All of the operators attended the safety meeting, and most of them signed the list.",
    "Todos os operadores participaram da reunião de segurança, e a maioria deles assinou a lista."
   ],
   [
    "Both motors were tested, and neither showed high vibration.",
    "Os dois motores foram testados, e nenhum dos dois mostrou vibração alta."
   ],
   [
    "He works as a vibration technician and travels like a salesman.",
    "Ele trabalha como técnico de vibração e viaja como um vendedor (semelhança, não função)."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: as e like trocados",
   "texto": "As mostra a função real da pessoa ou coisa: As your supervisor, I must stop the machine, falando na qualidade de supervisor. Like mostra semelhança, comparação: He shouts like a supervisor, ele grita como um supervisor, mas não é. Em português os dois viram como, e é aí que nasce o erro. Pergunte: é o papel de verdade? Use as. É só parecido? Use like.",
   "pares": [
    [
     "She works as a mechanic at the plant.",
     "Ela trabalha como mecânica na planta. (é a função dela)"
    ],
    [
     "She works like a mechanic, fast and precise.",
     "Ela trabalha como uma mecânica, rápida e precisa. (semelhança)"
    ]
   ]
  },
  "erros": [
   [
    "Each pumps has a sensor.",
    "Each pump has a sensor.",
    "Each pede nome e verbo no singular: each pump has."
   ],
   [
    "He works as a machine, fast and precise.",
    "He works like a machine, fast and precise.",
    "Semelhança pede like; as é função real."
   ],
   [
    "Neither of the motors are not ready.",
    "Neither of the motors is ready.",
    "O erro é o not: neither já é negativo. Em texto cuidado o verbo vai no singular, is ready; na fala comum, neither of the motors are ready também aparece, como com none of."
   ]
  ],
  "resumo": [
   "The com nomes únicos, rios e oceanos. Com instrumento, play the piano é comum; play piano, sem the, também aparece, sobretudo no inglês americano.",
   "Zero article (sem artigo) com refeição, esporte, língua e instituição usada pela função dela.",
   "Each e every pedem singular (intervalo: every three hours, com número e plural); both pede plural; com all/most/some/any of, o verbo segue o nome depois de of: most of the motors are, most of the oil is; each/either/neither of pede verbo no singular na forma cuidada.",
   "Either é um ou outro; neither é nenhum dos dois, já negativo.",
   "As é função real; like é semelhança."
  ],
  "treino": [
   [
    "Complete: ___ sun is very hot today. (The / A / nenhum)",
    "Resposta: The. O sol é único, então the sun."
   ],
   [
    "Escolha a certa: a) Every operators wear gloves. b) Every operator wears gloves.",
    "Resposta: b. Every pede nome e verbo no singular."
   ],
   [
    "Complete: He was hired ___ a maintenance technician. (as / like)",
    "Resposta: as. É a função real dele na empresa, não uma comparação."
   ]
  ]
 },
 {
  "checklist": [
   "Você já consegue narrar combinando passado simples (evento), passado contínuo (cenário), passado perfeito (Past Perfect, ação anterior completa) e passado perfeito contínuo (Past Perfect Continuous, duração anterior).",
   "Você já consegue usar o futuro contínuo (Future Continuous) para ação em curso num momento futuro, o futuro perfeito (Future Perfect) para concluído até um prazo e o futuro perfeito contínuo (Future Perfect Continuous) para duração até o prazo, com by (prazo) × until (duração).",
   "Você já consegue montar condicional 3 e mista, lamentar com wish e if only no presente e no passado, usar wish + would e wish I could, e hope para esperança possível.",
   "Você já consegue relatar perguntas, ordens e pedidos com a ordem e o tempo certos, e usar admit/deny/suggest + -ing, warn + pessoa + to e promise + to, e reconhecer warn about.",
   "Você já consegue usar passiva avançada com dois objetos, is believed to be, is being + particípio (e reconhecer was being), passiva com modal (must be replaced), needs doing, causative (mandar fazer) have ou get something done, e reconhecer have someone do × get someone to do (nota).",
   "Você já consegue deduzir e criticar o passado com must have, can’t have, should have, could have, usar may/might have como possibilidade passada e separar needn’t have de didn’t need to.",
   "Você já consegue separar oração relativa (relative clause) defining (definidora, sem vírgulas) de non-defining (explicativa, com vírgulas), com who, which, that, whose, where e when, omissão do pronome objeto e relativas reduzidas, e reconhecer which comentando a frase inteira.",
   "Você já consegue abrir frase com oração reduzida com particípio (participle clause) sem trocar o sujeito, e before/after/without + -ing, e reconhecer by + -ing.",
   "Você já consegue contrastar com although, even though, despite, in spite of, however, nevertheless, whereas e on the other hand.",
   "Você já consegue usar verbos com preposição fixa, phrasal verbs separáveis e inseparáveis, e reconhecer consist in, dream about e get on/get off/run into, the com únicos, rios e oceanos, zero article (sem artigo) com refeição, esporte, língua e instituição pela função, e separar as (função real) de like (semelhança).",
   "Você já consegue usar each, every, all, both, either (um ou outro) e neither (nenhum dos dois) com a concordância certa, every de intervalo (every three hours), e os partitivos most of the e all of them, e reconhecer every other day.",
   "Você já consegue usar whom e preposição + which no formal, e reconhecer os pares either…or, neither…nor e both…and."
  ],
  "id": "rev-b2",
  "ideia": [
   "No B2, a frase ganha camadas: algo já vinha acontecendo antes de outra coisa, algo estará terminado até sexta, algo teria sido diferente se a decisão fosse outra. Leia o checklist e pense em relatório de falha: narrativa do evento, causa provável, o que deveria ter sido feito e recomendação. Depois faça as 12 perguntas sem consultar, em voz alta ou por escrito, como preferir. Nas linhas do checklist com vários assuntos, confira assunto por assunto: só marque a linha inteira quando todos saírem sem travar.",
   "Os erros típicos do B2 não são de vocabulário, são de arquitetura: tempo verbal trocado na condicional, vírgula faltando na relative clause explicativa, participle clause com sujeito errado. Ao corrigir, não olhe só a resposta certa; diga em português por que ela é a certa. Se conseguir explicar, o ponto está dominado. Se não conseguir, volte à lição daquele tema."
  ],
  "nivel": "B2",
  "objetivo": "Depois desta revisão você vai conferir se já narra com camadas de passado, projeta o futuro e escreve com precisão de B2.",
  "resumo": [
   "Camada anterior ao passado: had done para fato, had been doing para duração.",
   "By mais prazo: futuro perfeito (Future Perfect) deixa a conclusão explícita; momento futuro em curso pede futuro contínuo (Future Continuous).",
   "Condicional 3 imagina o passado; mista liga causa passada a resultado presente.",
   "Causative (mandar fazer): have something done. Passiva contínua: is being done.",
   "Despite pede nome, although pede frase; as é função, like é semelhança."
  ],
  "subtitulo": "Narrativa completa, futuro perfeito, condicionais avançadas e passiva de relatório.",
  "tipo": "revisao",
  "titulo": "Revisão e teste do nível B2",
  "treino": [
   [
    "Complete a narrativa com foco na duração anterior (forma contínua): He was exhausted because he ___ (work) all night. By the time we arrived, the team ___ already ___ (repair) the seal.",
    "He was exhausted because he had been working all night. By the time we arrived, the team had already repaired the seal. Duração anterior pede had been working; fato concluído antes pede had repaired."
   ],
   [
    "Complete o futuro: This time tomorrow I ___ (travel) to the plant. By Friday we ___ (finish) the inspection. (Future Perfect: já estará pronta até sexta)",
    "This time tomorrow I will be traveling to the plant. By Friday we will have finished the inspection. Momento futuro em curso pede Future Continuous; prazo com by pede Future Perfect."
   ],
   [
    "Complete as condicionais: a) If we had changed the seal, the decanter ___ (not leak). b) If you had studied more, you ___ (be) an engineer now.",
    "a) the decanter would not have leaked. b) you would be an engineer now. A primeira é condicional 3, passado imaginado; a segunda é mista, causa passada e resultado presente."
   ],
   [
    "Complete com wish: I wish I ___ (know) the answer now. If only we ___ (stop) the motor yesterday!",
    "I wish I knew the answer now. If only we had stopped the motor yesterday! Desejo presente usa passado simples; arrependimento passado usa Past Perfect."
   ],
   [
    "Relate com backshift completo, usando told para a ordem: She asked me, Where did you put the analyzer? Don’t touch it.",
    "She asked me where I had put the analyzer and told me not to touch it. Pergunta relatada perde a inversão e volta um tempo; ordem negativa vira told me not to."
   ],
   [
    "Complete: The decanter ___ (repair) yesterday. We ___ the seal ___ (have / replace) yesterday.",
    "The decanter was repaired yesterday. We had the seal replaced yesterday. Passiva no passado é was mais particípio; causative é have mais objeto mais particípio."
   ],
   [
    "Complete com must, can’t ou should: There is oil everywhere. The seal ___ have leaked. He ___ have checked it; the spectrum (o espectro) is from last month. You ___ have told me earlier.",
    "The seal must have leaked. He can’t have checked it. You should have told me earlier. Must have deduz certeza, can’t have nega a possibilidade e should have critica o que faltou."
   ],
   [
    "Complete: My supervisor, ___ lives near the plant, called me. The bearing ___ (damage) yesterday was replaced.",
    "My supervisor, who lives near the plant, called me. The bearing damaged yesterday was replaced. Explicativa entre vírgulas usa who; a reduzida usa só o particípio damaged."
   ],
   [
    "Complete com participle clause: ___ (open) the cover, we saw the damage. ___ (damage) by heat, the seal leaked.",
    "Opening the cover, we saw the damage. Damaged by heat, the seal leaked. A forma com -ing mostra a ação do sujeito; damaged é particípio passivo."
   ],
   [
    "Complete o contraste: ___ the high vibration, the temperature stayed normal. (Despite / Although) ___ the motor is old, it runs well. (Despite / Although)",
    "Despite the high vibration, the temperature stayed normal. Although the motor is old, it runs well. Despite pede nome; although pede frase completa."
   ],
   [
    "Complete: The vibration level depends ___ the load. We cannot postpone the test, so do not put ___ off. (it)",
    "The vibration level depends on the load. Do not put it off. Depend pede on e phrasal separável põe o pronome it no meio."
   ],
   [
    "Complete com as, like ou neither: She works ___ a vibration technician, but she sings ___ a professional. ___ of the two seals was usable.",
    "She works as a vibration technician, but she sings like a professional. Neither of the two seals was usable. As é função real, like é semelhança e neither nega os dois."
   ]
  ],
  "n": 60
 },
 {
  "id": "g55",
  "n": 61,
  "nivel": "C1",
  "titulo": "Inversão (inversion): Never have I seen, Only after...",
  "subtitulo": "Inverter sujeito e auxiliar para dar ênfase formal.",
  "objetivo": "Você vai conseguir montar frases enfáticas e formais como Never have I seen such vibration, Not only did it leak, but it also stopped, e Hardly had we started when the alarm rang.",
  "ideia": [
   "A ordem normal do inglês é sujeito mais verbo: I have never seen this. Na inversion, uma palavra negativa ou restritiva abre a frase e o auxiliar pula para antes do sujeito, como numa pergunta: Never have I seen this. O sentido não muda, mas o peso muda muito. É a forma de dar ênfase em texto formal, relatório de incidente, discurso e escrita cuidada. Na conversa comum soa forte demais, e é exatamente essa força que você quer quando escreve que nunca viu uma vibração tão alta.",
   "As palavras que disparam a inversão são never (nunca), rarely e seldom (raramente), hardly e scarcely (mal, quase não), no sooner (mal… quando), not only (não só), only depois de expressão de tempo ou condição, e expressões negativas ou restritivas no início, como under no circumstances (em nenhuma circunstância) e at no time (em nenhum momento). A mecânica é a mesma da pergunta: auxiliar antes do sujeito. Se não há auxiliar, entra do, does ou did: Rarely does the decanter stop without warning. Depois de hardly e scarcely vem when; depois de no sooner vem than. São pares fixos, para aprender inteiros."
  ],
  "quando": {
   "intro": "Use inversion em escrita formal e em fala enfática, quando quer destacar que algo é raro, nunca aconteceu ou só aconteceu depois de uma condição. Em relatório de falha grave e em apresentação, ela passa seriedade. No bate-papo, prefira a ordem normal.",
   "sinais": [
    "Nunca: Never have I seen such high vibration.",
    "Raramente: Rarely does this pump fail.",
    "Não só: Not only did it leak, but it also stopped.",
    "Só depois: Only after the shutdown did we find the crack.",
    "Mal... quando: Hardly had we started when the alarm rang."
   ]
  },
  "como": {
   "formula": "PALAVRA NEGATIVA + AUXILIAR + SUJEITO + VERBO",
   "linhas": [
    [
     "Never / rarely / seldom",
     "never + have/do + sujeito + verbo",
     "Never have I seen a bearing so damaged.",
     "Nunca vi um rolamento tão danificado."
    ],
    [
     "Not only... but also",
     "not only + auxiliar + sujeito + verbo, but also",
     "Not only did the seal leak, but it also damaged the shaft.",
     "O selo não só vazou, como também danificou o eixo."
    ],
    [
     "Only after / only when",
     "only after + resto + auxiliar + sujeito",
     "Only after opening the cover did we see the crack.",
     "Só depois de abrir a tampa vimos a trinca."
    ],
    [
     "Hardly / no sooner",
     "hardly + had + sujeito + particípio + when",
     "Hardly had we started the motor when the alarm rang.",
     "Mal tínhamos dado partida no motor quando o alarme tocou."
    ]
   ],
   "notas": [
    "A inversão é só na frase principal. Em Only after we opened the cover did we see the crack, a parte do after fica normal, e a inversão acontece depois dela, com did we see.",
    "Hardly e scarcely combinam com when; no sooner combina com than. Hardly had I sat down when the phone rang; No sooner had I sat down than the phone rang. Trocar when por than é erro clássico.",
    "Sem auxiliar na frase, use do, does ou did, e o verbo principal volta à forma base: Rarely does he complain, nunca rarely does he complains."
   ]
  },
  "exemplos": [
   [
    "Never have I tasted such a good cake.",
    "Nunca provei um bolo tão bom."
   ],
   [
    "Rarely does she arrive late for work.",
    "Raramente ela chega atrasada ao trabalho."
   ],
   [
    "Not only did he pass the exam, but he also got the best grade.",
    "Ele não só passou no exame, como também tirou a melhor nota."
   ],
   [
    "Only after the rain stopped did we leave the house.",
    "Só depois que a chuva parou saímos de casa."
   ],
   [
    "Hardly had I closed my eyes when the baby started crying.",
    "Mal tinha fechado os olhos quando o bebê começou a chorar."
   ],
   [
    "Never have we recorded vibration this high on the decanter.",
    "Nunca registramos vibração tão alta no decanter."
   ],
   [
    "Rarely does this bearing exceed seventy degrees.",
    "Raramente este rolamento passa de setenta graus."
   ],
   [
    "Not only did the oil leak, but it also contaminated the product.",
    "O óleo não só vazou, como também contaminou o produto."
   ],
   [
    "Only after the shutdown did we find the cracked coupling.",
    "Só depois da parada encontramos o acoplamento trincado."
   ],
   [
    "No sooner had we started the pump than the seal began to leak.",
    "Mal tínhamos dado partida na bomba, o selo começou a vazar."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: ordem normal com ênfase na voz",
   "texto": "I have never seen this e Never have I seen this dizem o mesmo fato. A diferença é registro e força. A ordem normal serve para tudo, conversa e texto. A inversão é marcada: formal, enfática, quase literária. Usar inversão em toda frase deixa o texto pesado e estranho. Guarde para o ponto que realmente merece destaque, como a conclusão de um relatório de incidente.",
   "pares": [
    [
     "I have never seen vibration this high.",
     "Nunca vi vibração tão alta. (ordem normal)"
    ],
    [
     "Never have I seen vibration this high.",
     "Nunca vi vibração tão alta. (ênfase formal)"
    ]
   ]
  },
  "erros": [
   [
    "Never I have seen such damage.",
    "Never have I seen such damage.",
    "Com never no início, o auxiliar vem antes do sujeito: have I."
   ],
   [
    "Hardly had we started than the alarm rang.",
    "Hardly had we started when the alarm rang.",
    "Hardly combina com when; than é do no sooner."
   ],
   [
    "Rarely does he complains about the noise.",
    "Rarely does he complain about the noise.",
    "Depois de does, o verbo volta à forma base: complain, sem s."
   ]
  ],
  "resumo": [
   "Advérbio ou expressão negativa/restritiva no início (never, rarely, seldom, hardly, scarcely, not only, only after/only when) pede auxiliar antes do sujeito: é a inversão; only + sujeito não inverte: Only technicians can enter.",
   "Auxiliar conforme o tempo: Never have I seen...; Rarely did we stop...; Only after the test did we leave.",
   "Sem auxiliar, entra do, does ou did, com verbo na forma base.",
   "Hardly e scarcely pedem when; no sooner pede than.",
   "É ênfase formal: use pouco, no ponto que importa."
  ],
  "treino": [
   [
    "Reescreva com inversão: I have never seen such a leak.",
    "Resposta: Never have I seen such a leak. Never abre a frase e have vem antes de I."
   ],
   [
    "Complete: Hardly had we opened the cover ___ we saw the crack. (when / than)",
    "Resposta: when. Hardly combina com when; than é parceiro do no sooner."
   ],
   [
    "Reescreva com inversão: The pump rarely fails.",
    "Resposta: Rarely does the pump fail. Rarely no início pede does antes do sujeito e fail na forma base."
   ]
  ]
 },
 {
  "id": "g56",
  "n": 62,
  "nivel": "C1",
  "titulo": "Frases de ênfase (cleft sentences): What I need is...",
  "subtitulo": "Destacar exatamente a parte importante da frase.",
  "objetivo": "Você vai conseguir destacar o ponto central com What I need is a new seal, It was the bearing that failed, All I want is... e o do enfático de I do check it every day.",
  "ideia": [
   "Às vezes a frase normal espalha a importância por igual, mas você quer apontar o dedo para uma parte só: foi o rolamento que falhou, não o motor. As cleft sentences (frases clivadas, de ênfase) fazem exatamente isso: cortam a frase em duas e colocam o foco em destaque. What I need is a new seal destaca a necessidade. It was the bearing that failed destaca o culpado. All I want is a quiet weekend destaca que é só aquilo, nada mais. É um recurso de clareza, não de enfeite.",
   "Há três moldes principais. What mais frase mais is mais foco: What we found was a cracked shaft. It mais be mais foco mais that ou who: It was the night shift that reported the leak. All mais frase mais is: All we need is more time. E existe o do enfático, que reforça o verbo contra uma dúvida: I do check the oil every day, eu verifico sim. Em relatório e em reunião, esses moldes evitam mal-entendido sobre onde está o ponto principal."
  ],
  "quando": {
   "intro": "Use cleft sentences quando precisa corrigir uma impressão, separar o culpado dos inocentes ou deixar claro qual é a única coisa que importa. Use o do enfático para confirmar algo que foi posto em dúvida, com firmeza e sem agressividade.",
   "sinais": [
    "Destacar a necessidade: What I need is a new seal.",
    "Destacar o culpado: It was the bearing that failed.",
    "Só isso: All I want is a day off.",
    "Confirmar contra dúvida: I do check it every morning.",
    "Corrigir impressão: It was the coupling, not the motor, that vibrated."
   ]
  },
  "como": {
   "formula": "WHAT + FRASE + IS + FOCO / IT WAS + FOCO + THAT + RESTO",
   "linhas": [
    [
     "What-cleft",
     "what + sujeito + verbo + is/was + foco",
     "What we need is a spare decanter bowl.",
     "O que precisamos é de um tambor de decanter sobressalente."
    ],
    [
     "It-cleft",
     "it + be + foco + that/who + resto",
     "It was the bearing that failed, not the motor.",
     "Foi o rolamento que falhou, não o motor."
    ],
    [
     "All-cleft",
     "all + sujeito + verbo + is + foco",
     "All I want is a quiet weekend.",
     "Tudo o que eu quero é um fim de semana tranquilo."
    ],
    [
     "Do enfático",
     "sujeito + do/does/did + verbo base",
     "I do check the oil level every shift.",
     "Eu verifico sim o nível do óleo a cada turno."
    ]
   ],
   "notas": [
    "O verbo depois de what costuma ficar no singular com is ou was, mesmo com foco no plural: What I need is new seals. A forma com are também aparece na conversa, mas is é a escolha segura.",
    "Na it-cleft, o tempo fica no be: It is the seal that leaks, It was the seal that leaked. Para pessoa, that ou who servem: It was the supervisor who called.",
    "O do enfático muda com a pessoa e o tempo: She does check it, We did test it yesterday. O verbo principal fica sempre na forma base depois dele."
   ]
  },
  "exemplos": [
   [
    "What I need is a good night of sleep.",
    "O que eu preciso é de uma boa noite de sono."
   ],
   [
    "It was my brother who called you last night.",
    "Foi meu irmão que ligou para você ontem à noite."
   ],
   [
    "All she wants is a little more time.",
    "Tudo o que ela quer é um pouco mais de tempo."
   ],
   [
    "I do like your cooking; I am just not hungry.",
    "Eu gosto sim da sua comida; só não estou com fome."
   ],
   [
    "What surprised me was his calm voice.",
    "O que me surpreendeu foi a voz calma dele."
   ],
   [
    "What caused the shutdown was a blocked oil line.",
    "O que causou a parada foi uma linha de óleo bloqueada."
   ],
   [
    "It was the coupling, not the motor, that caused the vibration.",
    "Foi o acoplamento, não o motor, que causou a vibração."
   ],
   [
    "All we need is two hours to replace the seal.",
    "Tudo o que precisamos é de duas horas para trocar o selo."
   ],
   [
    "We did test the decanter before the start-up.",
    "Nós testamos sim o decanter antes da partida."
   ],
   [
    "It is the night shift that records the temperatures.",
    "É o turno da noite que registra as temperaturas."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: pergunta com what e frase comum",
   "texto": "What do you need? é pergunta. What I need is a new seal é afirmação com foco, sem inversão e sem ponto de interrogação. O erro comum é misturar os dois: What I need is? ou What do I need is a seal. Na cleft, a parte do what segue ordem normal de afirmação: what mais sujeito mais verbo. Depois vem is e o foco. Se há do antes do sujeito, virou pergunta.",
   "pares": [
    [
     "What do you need for the repair?",
     "Do que você precisa para o reparo? (pergunta)"
    ],
    [
     "What I need for the repair is a new seal.",
     "O que eu preciso para o reparo é de um selo novo. (foco)"
    ]
   ]
  },
  "erros": [
   [
    "What I need are a new seal.",
    "What I need is a new seal.",
    "Com foco no singular, o verbo da cleft é is: what I need is."
   ],
   [
    "It was the bearing which it failed.",
    "It was the bearing that failed.",
    "Não repita o sujeito com it depois de that; that já faz esse papel."
   ],
   [
    "I do checks the oil every day.",
    "I do check the oil every day.",
    "Depois do “do” enfático, o verbo fica na forma base: check, sem s."
   ]
  ],
  "resumo": [
   "Frases de ênfase (cleft sentences) cortam a frase e destacam o foco.",
   "What I need is... destaca a coisa necessária.",
   "It was the bearing that... destaca o culpado ou o responsável.",
   "All I want is... mostra que é só aquilo.",
   "Do enfático confirma contra dúvida: I do check it."
  ],
  "treino": [
   [
    "Destaque o rolamento: The bearing failed, not the motor. (It was...)",
    "Resposta: It was the bearing that failed, not the motor. O foco vai logo depois de was."
   ],
   [
    "Complete: What we found ___ a cracked shaft. (was / were)",
    "Resposta: was. A parte do what pede verbo no singular na forma cuidada."
   ],
   [
    "Reforce contra a dúvida: I check the oil every day. (do enfático)",
    "Resposta: I do check the oil every day. O do antes do verbo confirma com firmeza."
   ]
  ]
 },
 {
  "id": "g57",
  "n": 63,
  "nivel": "C1",
  "titulo": "Ênfase e economia: fronting (anteposição), ellipsis (elipse), substitution (substituição) e whatever/whoever",
  "subtitulo": "Pôr na frente, cortar o repetido e trocar por so, one, do so.",
  "objetivo": "Você vai conseguir destacar um objeto na frente da frase, cortar repetições em respostas curtas e usar so, not, one, ones e do so sem repetir a frase inteira, e usar whatever/whoever e no matter how para seja qual for e não importa o quanto, e reconhecer wherever (seja onde for).",
  "ideia": [
   "O inglês falado e escrito evita repetir o que já foi dito. Três recursos cuidam disso. O fronting (anteposição) coloca na frente o elemento que você quer contrastar: This seal I trust; that one I do not. A ellipsis (elipse, corte do repetido) corta o pedaço repetido: I can start the pump, and he can too, sem repetir start the pump. A substitution (substituição) troca a frase ou o nome por uma palavra curta: I think so, the red one, do so. Juntos, eles deixam o texto leve e a conversa natural.",
   "Cada recurso tem seu molde. No fronting, o objeto vem antes do sujeito, sem vírgula obrigatória, e o contraste com outra opção costuma aparecer logo depois. Na ellipsis com auxiliares, fica só o auxiliar: I will, she has, they did not. Com so e not depois de think, hope, believe e suppose (supor), você responde sem repetir a ideia: Will it rain? I think so; I hope not. One e ones substituem nome contável já citado: the big pump and the small one. Do so substitui um verbo com complemento em texto formal: Check the oil daily, and do so before start-up."
  ],
  "quando": {
   "intro": "Use fronting para contrastar duas opções com clareza. Use ellipsis em respostas curtas e em frases ligadas por and, but e too. Use so, not, one, ones e do so quando repetir a frase inteira deixaria o texto pesado, principalmente em instrução e relatório.",
   "sinais": [
    "Contraste na frente: This motor I know; that one I do not.",
    "Resposta curta: Can you start it? I can.",
    "Concordar sem repetir: I think so. I hope not.",
    "Trocar o nome: the old seal and the new one",
    "Trocar a ação, formal: Record the data and do so every shift.",
    "Whatever the cause is, stop the machine. = Seja qual for a causa, pare a máquina."
   ]
  },
  "como": {
   "formula": "OBJETO + SUJEITO + VERBO / AUXILIAR SOZINHO / SO, ONE, DO SO",
   "linhas": [
    [
     "Fronting de contraste",
     "objeto + sujeito + verbo",
     "This seal I trust; the other one I do not.",
     "Neste selo eu confio; no outro, não."
    ],
    [
     "Ellipsis com auxiliar",
     "sujeito + auxiliar + too / frase curta",
     "I can align it, and he can too.",
     "Eu consigo alinhar, e ele também consegue."
    ],
    [
     "So / not",
     "I think/hope/believe + so/not",
     "Will the test pass? I think so.",
     "O teste vai passar? Acho que sim."
    ],
    [
     "One / ones, do so",
     "nome já citado + one; ação + do so",
     "Take the big wrench, not the small one.",
     "Pegue a chave grande, não a pequena."
    ],
    [
     "Seja qual for",
     "whatever/whoever/wherever + frase; no matter how + adjetivo",
     "No matter how high the vibration is, record it.",
     "Não importa quão alta esteja a vibração, registre."
    ]
   ],
   "notas": [
    "One substitui nome contável no singular e ones no plural: the red one, the red ones. Não use one para incontável: some oil, não an one. E depois de possessivo, a forma padrão é mine, yours, hers: não diga my one em texto cuidado.",
    "Depois de hope, o negativo é not: I hope not. Depois de think e believe, o negativo comum é I don’t think so. I think not existe, mas soa formal e antigo.",
    "Do so é formal e substitui verbo mais complemento já citado. Na conversa, do it ou do that soam mais naturais: Just do it. Em instrução escrita, do so é a escolha cuidada.",
    "Whatever, whoever e wherever significam seja o que/quem/onde for: Whoever calls, take a message, quem quer que ligue, anote o recado. No matter how + adjetivo ou advérbio é não importa o quanto: No matter how carefully you align it, check again, não importa com quanto cuidado você alinhe, confira de novo."
   ]
  },
  "exemplos": [
   [
    "This book I loved; that one I never finished.",
    "Este livro eu amei; aquele, nunca terminei."
   ],
   [
    "She can swim, and her brother can too.",
    "Ela sabe nadar, e o irmão dela também sabe."
   ],
   [
    "Is it going to rain tomorrow? I hope not.",
    "Vai chover amanhã? Espero que não."
   ],
   [
    "Whatever the cause is, stop the machine and investigate.",
    "Seja qual for a causa, pare a máquina e investigue."
   ],
   [
    "He said he would call, and he did.",
    "Ele disse que ligaria, e ligou mesmo."
   ],
   [
    "This bearing we replaced; that one we only inspected.",
    "Este rolamento nós trocamos; aquele, só inspecionamos."
   ],
   [
    "I can start the decanter, and the operator can too.",
    "Eu consigo ligar o decanter, e o operador também consegue."
   ],
   [
    "Will the vibration drop after balancing? I believe so.",
    "A vibração vai cair depois do balanceamento? Acredito que sim."
   ],
   [
    "Use the new gasket, not the old one.",
    "Use a junta nova, não a antiga."
   ],
   [
    "Check the oil level every shift, and do so before start-up.",
    "Verifique o nível do óleo a cada turno, e faça isso antes da partida."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: one e it trocados",
   "texto": "One substitui um nome da mesma classe, mas não o mesmo objeto: I lost my pen, so I bought a new one, outra caneta. It aponta para o objeto já citado, o mesmo: I found my pen and put it in my pocket. Trocar os dois muda o fato: comprar it seria comprar a mesma caneta perdida. Pergunte: é o mesmo item ou outro do mesmo tipo? Mesmo item, it. Outro do tipo, one.",
   "pares": [
    [
     "I lost my wrench, so I bought a new one.",
     "Perdi minha chave, então comprei uma nova. (outra)"
    ],
    [
     "I found my wrench and put it back in the box.",
     "Encontrei minha chave e a coloquei de volta na caixa. (a mesma)"
    ]
   ]
  },
  "erros": [
   [
    "I need a new seal. Do you have it one?",
    "I need a new seal. Do you have one?",
    "One já substitui o nome; não junte it com one na mesma posição."
   ],
   [
    "She can start the pump, and he can too start.",
    "She can start the pump, and he can too.",
    "Na ellipsis, o auxiliar can fica sozinho no fim; o resto repetido some."
   ],
   [
    "Will it leak again? I hope so not.",
    "Will it leak again? I hope not.",
    "Com hope, o negativo é só not: I hope not."
   ]
  ],
  "resumo": [
   "Fronting (anteposição) põe o objeto na frente para contrastar.",
   "Ellipsis (elipse) corta o repetido e deixa só o auxiliar.",
   "I think so e I hope not respondem sem repetir a ideia.",
   "One e ones trocam nome contável já citado.",
   "Do so troca a ação em texto formal; do it, na conversa. Whatever/whoever/no matter how: seja qual for, não importa o quanto."
  ],
  "treino": [
   [
    "Responda curto: Can you measure the vibration? (sim, com can)",
    "Resposta: Yes, I can. A ellipsis deixa só o auxiliar, sem repetir o resto."
   ],
   [
    "Complete: I lost my gloves, so I bought new ___. (ones / it)",
    "Resposta: ones. São outras luvas, do mesmo tipo, no plural."
   ],
   [
    "Contraste na frente, trocando o segundo seal por one: I trust this seal. I do not trust that seal.",
    "Resposta: This seal I trust; that one I do not. O objeto vem na frente para contrastar, e one substitui o segundo seal."
   ]
  ]
 },
 {
  "id": "g58",
  "n": 64,
  "nivel": "C1",
  "titulo": "Orações reduzidas avançadas: having done, with...",
  "subtitulo": "Ordem dos fatos, passiva encurtada e o erro do sujeito solto.",
  "objetivo": "Você vai conseguir usar having checked, being repaired e with the motor running, e reconhecer e corrigir a oração reduzida com sujeito solto, o erro mais comum dessa estrutura.",
  "ideia": [
   "No item 56 (B2), a participle clause juntava duas ações do mesmo sujeito: Checking the oil, he found a leak. No C1 entram três formas mais precisas. Having mais particípio mostra que a primeira ação terminou antes da segunda: Having checked the oil, he started the pump. Being mais particípio é a passiva em andamento: Being repaired, the pump cannot run. E with mais nome mais particípio traz um sujeito próprio para a abertura: With the motor running, vibration rose. Essa última resolve o limite do mesmo sujeito.",
   "O erro a evitar é a oração reduzida com sujeito solto, chamada dangling participle (particípio solto): Checking the oil, the leak was found. Quem verifica não é o vazamento, então a frase fica errada, mesmo que todo mundo entenda. Em texto técnico, esse erro passa impressão de descuido. A correção é simples: ou o sujeito da frase principal vira quem faz a ação da abertura, ou a abertura ganha sujeito próprio com with, ou volta a frase completa com when ou after."
  ],
  "quando": {
   "intro": "Use having + particípio quando a ordem importa e a primeira ação já terminou. Use being + particípio para algo em reparo ou em processo agora. Use with mais nome mais particípio quando a abertura tem sujeito diferente do da frase principal, muito comum ao descrever condição de máquina.",
   "sinais": [
    "Terminou antes: Having aligned the coupling, we tested it.",
    "Em reparo agora: Being repaired, the pump is out of service.",
    "Sujeito próprio: With the motor running, vibration increased.",
    "Condição completa: With the cover removed, we saw the damage.",
    "Correção do solto: Checking the oil, he found the leak."
   ]
  },
  "como": {
   "formula": "HAVING + PARTICÍPIO / BEING + PARTICÍPIO OU ADJETIVO / WITH + NOME + -ING, PARTICÍPIO OU ADJETIVO",
   "linhas": [
    [
     "Anterioridade",
     "having + particípio, + frase",
     "Having checked the oil, he started the pump.",
     "Tendo verificado o óleo, ele deu partida na bomba."
    ],
    [
     "Passiva em andamento",
     "being + particípio, + frase",
     "Being repaired, the decanter cannot run today.",
     "Como está em reparo, o decanter não pode rodar hoje."
    ],
    [
     "Sujeito próprio com with",
     "with + nome + -ing/particípio, + frase",
     "With the motor running, vibration rose quickly.",
     "Com o motor rodando, a vibração subiu rápido."
    ],
    [
     "With mais estado final",
     "with + nome + particípio, + frase",
     "With the cover removed, we inspected the scroll.",
     "Com a tampa removida, inspecionamos a rosca transportadora."
    ]
   ],
   "notas": [
    "Having done marca anterioridade clara. Checking the oil, he started the pump pode soar como ações ao mesmo tempo; having checked deixa claro que a verificação terminou antes da partida.",
    "With aceita -ing para ação em curso, with the motor running, e particípio para estado já alcançado, with the cover removed. A escolha mostra se o processo continua ou já acabou.",
    "O teste do sujeito solto é perguntar quem faz a ação da abertura. Se a resposta não for o sujeito da frase principal, reescreva. Esse cuidado vale também para being e having. Exceção: expressões fixas de avaliação, sem sujeito próprio — Judging by the vibration, the bearing is damaged (A julgar pela vibração, o rolamento está danificado); Considering the load, the temperature is normal (Considerando a carga, a temperatura está normal)."
   ]
  },
  "exemplos": [
   [
    "Having finished her homework, she went to bed.",
    "Tendo terminado a lição de casa, ela foi dormir."
   ],
   [
    "Being the youngest, he always sat at the back.",
    "Sendo o mais novo, ele sempre sentava no fundo."
   ],
   [
    "With the windows open, the room felt much cooler.",
    "Com as janelas abertas, o quarto ficou bem mais fresco."
   ],
   [
    "Having lived in Cuiabá for years, she knows the heat well.",
    "Tendo morado em Cuiabá por anos, ela conhece bem o calor."
   ],
   [
    "With dinner ready, everyone sat at the table.",
    "Com o jantar pronto, todos sentaram à mesa."
   ],
   [
    "Having replaced the seal, the team tested the decanter.",
    "Tendo trocado o selo, a equipe testou o decanter."
   ],
   [
    "Being cleaned, the bowl cannot be inspected today.",
    "Como está em limpeza, o tambor não pode ser inspecionado hoje."
   ],
   [
    "With the feed stopped, the vibration dropped at once.",
    "Com a alimentação parada, a vibração caiu na hora."
   ],
   [
    "With the guard removed, the coupling was easy to align.",
    "Com a proteção removida, o acoplamento foi fácil de alinhar."
   ],
   [
    "Having measured the vibration twice, we confirmed the peak.",
    "Tendo medido a vibração duas vezes, confirmamos o pico."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: oração reduzida com sujeito solto que parece certa",
   "texto": "Walking to the plant, the rain started parece aceitável porque o sentido é claro, mas gramaticalmente quem anda é a chuva. É o dangling participle. Em conversa, passa. Em relatório e em prova, conta como erro. As correções são três: dar o sujeito certo à frase principal, Walking to the plant, I felt the rain start; usar with com sujeito próprio, With the rain starting, I hurried to the plant; ou voltar à frase completa, While I was walking to the plant, the rain started.",
   "pares": [
    [
     "Checking the vibration, a high peak was recorded.",
     "Ao verificar a vibração, um pico alto foi registrado. (sujeito solto, errado)"
    ],
    [
     "Checking the vibration, we recorded a high peak.",
     "Ao verificar a vibração, registramos um pico alto. (correto)"
    ]
   ]
  },
  "erros": [
   [
    "Having check the oil, he started the pump.",
    "Having checked the oil, he started the pump.",
    "Depois de having vem o particípio checked, não a forma base."
   ],
   [
    "With the motor run, vibration rose.",
    "With the motor running, vibration rose.",
    "Ação em curso depois de with pede -ing: with the motor running."
   ],
   [
    "Being repair, the pump cannot run.",
    "Being repaired, the pump cannot run.",
    "Being mais particípio forma a passiva encurtada: being repaired."
   ]
  ],
  "resumo": [
   "Having + particípio mostra ação terminada antes da principal.",
   "Being + particípio é passiva em andamento: em reparo, em limpeza.",
   "With mais nome mais particípio traz sujeito próprio.",
   "With aceita -ing para curso, particípio para estado final e adjetivo para estado: with the windows open, com as janelas abertas. Being também aceita adjetivo de causa: Being the youngest, sendo o mais novo.",
   "Pergunte quem faz a abertura: se não é o sujeito, reescreva. Exceção: expressões fixas de avaliação, sem sujeito próprio — Judging by the vibration, the bearing is damaged (A julgar pela vibração, o rolamento está danificado); Considering the load, the temperature is normal (Considerando a carga, a temperatura está normal)."
  ],
  "treino": [
   [
    "Junte com anterioridade: He replaced the seal. Then he tested the pump. (Having...)",
    "Resposta: Having replaced the seal, he tested the pump. Having mostra que a troca terminou antes."
   ],
   [
    "Corrija o sujeito solto, com we como sujeito: Measuring the vibration, a peak was found.",
    "Resposta: Measuring the vibration, we found a peak. Quem mede precisa ser o sujeito da frase principal."
   ],
   [
    "Complete: With the cover ___, we saw the damage. (removed / removing)",
    "Resposta: removed. A tampa já estava removida, estado final, então particípio."
   ]
  ]
 },
 {
  "id": "g59",
  "n": 65,
  "nivel": "C1",
  "titulo": "Condicionais avançadas: provided that, unless, but for",
  "subtitulo": "Alternativas ao if e a inversão formal Had I known.",
  "objetivo": "Você vai conseguir usar provided that, as long as, unless, suppose, but for e otherwise, e montar a forma formal Had I known e Were it not for sem errar a estrutura.",
  "ideia": [
   "O if não é a única porta para a condição. Provided that e as long as colocam uma exigência clara: pode ligar, desde que o óleo esteja no nível. Unless é if not disfarçado: unless you check, se você não verificar. Suppose e supposing abrem uma hipótese para pensar junto: suppose the seal fails tonight. But for mostra o que salvou ou causaria o desastre: but for the spare pump, production would have stopped. Otherwise avisa a consequência de não fazer: check the oil; otherwise, the bearing will fail.",
   "Na escrita formal, a condição pode virar inversão, sem if: Had I known, I would have stopped the machine, em vez de if I had known. Were it not for your help, we would have failed (se não fosse a sua ajuda, teríamos falhado), em vez de if it were not for. Should you need help, call me (se você precisar de ajuda, me ligue), em vez de if you should need. É linguagem de documento e relatório. Na conversa, o if continua natural, e reconhecer a forma invertida ao ler já é meio caminho."
  ],
  "quando": {
   "intro": "Use provided that e as long as para condição que é exigência. Use unless para a exceção que muda tudo. Use suppose para planejar cenários. Use but for para reconhecer o fator decisivo, e otherwise para alertar. Use in case para precaução (leve um selo sobressalente, para o caso de o antigo vazar) e even if para mesmo se, condição que não muda o resultado. Inversão, só no formal.",
   "sinais": [
    "Exigência: You can start provided that the oil level is correct.",
    "Desde que: As long as vibration stays low, we keep running.",
    "Se não: Unless you check the seal, it will leak again.",
    "E se: Suppose the decanter stops at night. What then?",
    "Sem aquilo: But for the spare pump, production would have stopped.",
    "Precaução: Take a spare seal in case the old one leaks.",
    "Mesmo se: Even if the vibration is low, check the alignment."
   ]
  },
  "como": {
   "formula": "PROVIDED THAT / AS LONG AS / UNLESS + FRASE; HAD I KNOWN...",
   "linhas": [
    [
     "Exigência",
     "provided that / as long as + frase",
     "You may start provided that the guard is in place.",
     "Você pode ligar, desde que a proteção esteja no lugar."
    ],
    [
     "Exceção",
     "unless + frase afirmativa",
     "Unless the oil is changed, the bearing will fail.",
     "Se o óleo não for trocado, o rolamento vai falhar."
    ],
    [
     "Fator decisivo",
     "but for + nome, + would have + particípio",
     "But for the alarm, the motor would have burned.",
     "Se não fosse o alarme, o motor teria queimado."
    ],
    [
     "Inversão formal",
     "had + sujeito + particípio / were it not for",
     "Had we known, we would have stopped earlier.",
     "Se tivéssemos sabido, teríamos parado mais cedo."
    ],
    [
     "Precaução e mesmo se",
     "in case + frase / even if + frase",
     "Take a spare seal in case the old one leaks.",
     "Leve um selo sobressalente, para o caso de o antigo vazar."
    ]
   ],
   "notas": [
    "Unless já carrega a negação: unless you check significa se você não verificar. Nesse aviso, não acrescente not: unless you don’t check inverteria o sentido. No aviso comum, a frase depois de unless vai afirmativa, porque a negação já está na palavra.",
    "Otherwise liga duas frases e pede ponto e vírgula ou ponto antes: Check the oil; otherwise, the bearing may fail. Ele substitui um if not inteiro.",
    "Na inversão, somem o if e o auxiliar vai para a frente: Had I known, Were it not for, Should you need. O resto da frase segue normal, com would na parte principal."
   ]
  },
  "exemplos": [
   [
    "You can borrow my car provided that you drive carefully.",
    "Você pode pegar meu carro emprestado, desde que dirija com cuidado."
   ],
   [
    "As long as it does not rain, we will have a picnic.",
    "Desde que não chova, faremos um piquenique."
   ],
   [
    "Unless you study, you will not pass the exam.",
    "Se você não estudar, não vai passar no exame."
   ],
   [
    "Suppose you won a lot of money. What would you do?",
    "Suponha que você ganhasse muito dinheiro. O que faria?"
   ],
   [
    "Even if the vibration is low, check the alignment.",
    "Mesmo se a vibração estiver baixa, verifique o alinhamento."
   ],
   [
    "The decanter may run provided that vibration stays below the limit.",
    "O decanter pode rodar, desde que a vibração fique abaixo do limite."
   ],
   [
    "Unless the seal is replaced, the leak will return.",
    "Se o selo não for trocado, o vazamento vai voltar."
   ],
   [
    "But for the spare bearing, the shutdown would have lasted days.",
    "Se não fosse o rolamento sobressalente, a parada teria durado dias."
   ],
   [
    "Check the oil temperature hourly; otherwise, damage may occur.",
    "Verifique a temperatura do óleo de hora em hora; senão, pode haver dano."
   ],
   [
    "Had we measured the vibration earlier, we would have seen the trend.",
    "Se tivéssemos medido a vibração antes, teríamos visto a tendência."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: unless e if not trocados no sinal",
   "texto": "Unless you check the oil, the bearing will fail e If you do not check the oil, the bearing will fail dizem o mesmo. O erro é somar as duas negações: unless you don’t check passa a significar se você verificar, o contrário do aviso. Regra prática do aviso comum: depois de unless, a frase vai afirmativa, porque a negação já está dentro da palavra. (Unless com negativa existe com outro sentido: Unless you don’t want to go...) O mesmo cuidado vale para otherwise, que já traz o senão embutido.",
   "pares": [
    [
     "Unless the guard is in place, do not start the motor.",
     "Se a proteção não estiver no lugar, não dê partida no motor."
    ],
    [
     "If the guard is not in place, do not start the motor.",
     "Se a proteção não estiver no lugar, não dê partida no motor."
    ]
   ]
  },
  "erros": [
   [
    "Unless you don’t check the oil, it will overheat.",
    "Unless you check the oil, it will overheat.",
    "Unless já significa se não; o not extra inverte o sentido."
   ],
   [
    "But for the alarm, the motor would burn yesterday.",
    "But for the alarm, the motor would have burned.",
    "But for com fato passado pede would have mais particípio."
   ],
   [
    "Had I know about the leak, I would have stopped it.",
    "Had I known about the leak, I would have stopped it.",
    "Na inversão com had, o verbo vai para o particípio: had I known."
   ]
  ],
  "resumo": [
   "Provided that e as long as colocam exigência clara.",
   "Unless é se não: no aviso comum, frase afirmativa depois dele, porque a negação já está na palavra.",
   "Suppose abre cenário; otherwise avisa a consequência; in case é precaução e even if é mesmo se, sem mudar o resultado.",
   "But for mostra o fator que mudou o resultado.",
   "Had I known e were it not for são o if formal invertido."
  ],
  "treino": [
   [
    "Reescreva com unless: If you do not change the oil, the bearing will fail.",
    "Resposta: Unless you change the oil, the bearing will fail. Unless absorve a negação."
   ],
   [
    "Complete: ___ for the spare pump, production would have stopped. (But / If)",
    "Resposta: But. But for mais nome mostra o fator decisivo no passado."
   ],
   [
    "Reescreva formal, sem if: If I had known about the crack, I would have stopped.",
    "Resposta: Had I known about the crack, I would have stopped. Had vai para a frente e o if some."
   ]
  ]
 },
 {
  "id": "g60",
  "n": 66,
  "nivel": "C1",
  "titulo": "Hedging (linguagem cautelosa): relatório sem exagero",
  "subtitulo": "Would, might, tend to, be likely to, seem to.",
  "objetivo": "Você vai conseguir escrever conclusões com o grau certo de certeza, usando might, tend to, be likely to e appear to, sem afirmar mais do que a medição permite.",
  "ideia": [
   "Num relatório técnico, afirmar demais é um erro tão grave quanto afirmar de menos. Se a medição sugere, mas não prova, o inglês usa hedging: palavras que suavizam a afirmação e mostram o grau de certeza. The bearing may be damaged é cauteloso. The bearing is damaged é fato fechado. Might e may mostram possibilidade, tend to mostra tendência geral, be likely to mostra probabilidade alta, e appear to ou seem to mostram o que os dados indicam, sem fechar a causa.",
   "O would também entra nesse jogo: ele cria distância e hipótese. That would explain the noise quer dizer isso explicaria o barulho, se a hipótese estiver certa. Em reunião e em e-mail, o hedging ainda tem função diplomática: It might be better to stop the machine (seria melhor parar a máquina) soa como sugestão profissional, enquanto Stop the machine now soa como ordem. Saber dosar certeza e tom é o que separa o técnico que só mede do técnico que escreve e decide bem."
  ],
  "quando": {
   "intro": "Use hedging quando a evidência é parcial, quando a causa ainda é hipótese e quando precisa sugerir sem impor. Em conclusão de relatório de vibração, ele protege você: a frase diz exatamente o quanto você sabe, nem mais, nem menos.",
   "sinais": [
    "Possibilidade: The seal might be worn.",
    "Probabilidade alta: The bearing is likely to fail soon.",
    "Tendência: This motor tends to run hot in summer.",
    "Indício nos dados: The peak appears to come from misalignment.",
    "Hipótese que explica: That would explain the high temperature.",
    "Sugestão cautelosa: It might be better to stop the machine."
   ]
  },
  "como": {
   "formula": "MIGHT / MAY + VERBO; TEND TO; BE LIKELY TO; SEEM TO",
   "linhas": [
    [
     "Possibilidade cautelosa",
     "might/may + verbo base",
     "The noise might come from the coupling.",
     "O barulho pode vir do acoplamento."
    ],
    [
     "Probabilidade",
     "be likely/unlikely to (provável/improvável) + verbo",
     "The seal is likely to leak again within a month.",
     "É provável que o selo vaze de novo dentro de um mês."
    ],
    [
     "Tendência geral",
     "tend to + verbo",
     "Decanters tend to vibrate more with uneven feed.",
     "Decanters tendem a vibrar mais com alimentação irregular."
    ],
    [
     "Indício / hipótese",
     "appear/seem to; would + verbo",
     "The peak seems to indicate misalignment.",
     "O pico parece indicar desalinhamento."
    ]
   ],
   "notas": [
    "Might e may são quase iguais para possibilidade; might soa um pouco mais cauteloso e distante. Para permissão formal, may é a escolha: May I come in? = Posso entrar? Might I soa muito formal.",
    "Be likely to pede to mais verbo: is likely to fail. Não confunda com probably, que é advérbio e anda com o verbo: It will probably fail. As duas dizem probabilidade, com estruturas diferentes.",
    "Seem e appear pedem to mais verbo quando o sujeito é a coisa observada: The motor seems to overheat. Seem e appear também aceitam adjetivo direto, para pessoa ou coisa: He seems tired. The motor seems fine."
   ]
  },
  "exemplos": [
   [
    "The seal might be worn, so plan the inspection this week.",
    "O selo pode estar gasto, então planeje a inspeção esta semana."
   ],
   [
    "She is likely to pass the exam; she studied a lot.",
    "É provável que ela passe no exame; ela estudou muito."
   ],
   [
    "Children tend to learn languages faster than adults.",
    "Crianças tendem a aprender idiomas mais rápido que adultos."
   ],
   [
    "He seems to be tired today.",
    "Ele parece estar cansado hoje."
   ],
   [
    "That would explain why she left so early.",
    "Isso explicaria por que ela saiu tão cedo."
   ],
   [
    "The vibration might be caused by a soft foot condition.",
    "A vibração pode ser causada por pé manco na base."
   ],
   [
    "Without lubrication, the bearing is likely to fail within weeks.",
    "Sem lubrificação, é provável que o rolamento falhe em poucas semanas."
   ],
   [
    "This decanter tends to run hotter with thicker feed.",
    "Este decanter tende a rodar mais quente com alimentação mais espessa."
   ],
   [
    "The temperature appears to rise whenever the load increases.",
    "A temperatura parece subir sempre que a carga aumenta."
   ],
   [
    "A worn seal would explain the oil loss we recorded.",
    "Um selo gasto explicaria a perda de óleo que registramos."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: certeza fechada e hipótese",
   "texto": "The bearing is damaged fecha o diagnóstico. The bearing appears to be damaged apresenta o indício e deixa a porta aberta para a inspeção confirmar. Num relatório, fechar cedo demais pode gerar troca de peça errada e perda de credibilidade. A regra é simples: fato medido e confirmado vai direto; interpretação dos dados vai com hedging. Might, seem to e would são as ferramentas dessa honestidade técnica.",
   "pares": [
    [
     "The misalignment caused the high vibration.",
     "O desalinhamento causou a vibração alta. (certeza fechada)"
    ],
    [
     "The misalignment appears to have caused the high vibration.",
     "O desalinhamento parece ter causado a vibração alta. (indício forte)"
    ]
   ]
  },
  "erros": [
   [
    "The seal is likely leak again soon.",
    "The seal is likely to leak again soon.",
    "Be likely pede to mais verbo: is likely to leak."
   ],
   [
    "The motor seems overheat under load.",
    "The motor seems to overheat under load.",
    "Seem com verbo pede to: seems to overheat."
   ],
   [
    "It might to rain later today.",
    "It might rain later today.",
    "Depois de might, o verbo vai direto na forma base, sem to."
   ]
  ],
  "resumo": [
   "Hedging (linguagem cautelosa) dosa a certeza: nem fato fechado, nem chute.",
   "Might e may mostram possibilidade; might é mais cauteloso.",
   "Be likely to é probabilidade alta; tend to é tendência.",
   "Appear to e seem to apresentam o indício dos dados.",
   "Would cria hipótese e distância: that would explain..."
  ],
  "treino": [
   [
    "Suavize a afirmação: The coupling is misaligned. (appear to)",
    "Resposta: The coupling appears to be misaligned. O indício fica claro sem fechar o diagnóstico."
   ],
   [
    "Complete: The bearing is likely ___ fail within a month. (to / -)",
    "Resposta: to. Be likely pede to mais verbo: is likely to fail."
   ],
   [
    "Escolha a mais cautelosa: a) The seal is worn. b) The seal might be worn.",
    "Resposta: b. Might mostra possibilidade, sem afirmar o que ainda não foi confirmado."
   ]
  ]
 },
 {
  "id": "g61",
  "n": 67,
  "nivel": "C1",
  "titulo": "Passiva impessoal: It is said that...",
  "subtitulo": "Relatar o que se diz ou se espera sem apontar uma pessoa.",
  "objetivo": "Depois desta lição você vai usar a forma impessoal completa, It is said that..., e revisar a forma curta que você já viu no item 53 (The bearing is reported to be) com o tempo certo.",
  "ideia": [
   "Às vezes importa mais a informação do que quem disse. Em português: “diz-se que o rolamento está danificado”, “espera-se que o decanter volte amanhã”. Em inglês, isso é a passiva impessoal: It is said that the bearing is damaged. O it inicial não aponta para máquina nenhuma; só abre a frase. Depois vêm is ou was, o particípio do verbo de relato, como said, believed ou expected, e that com frase completa. É estrutura de notícia e relatório: soa neutra e não acusa ninguém.",
   "Na forma curta, o sujeito da informação vira sujeito da frase, com to be ou to have: The bearing is reported to be damaged, o mesmo que It is reported that the bearing is damaged. Fato passado pede to have mais particípio: The seal is believed to have failed during the night. Expectativa usa expected: The decanter is expected to restart tomorrow. O tempo do fato fica no infinitivo; is ou was mostra o tempo do relato."
  ],
  "quando": {
   "intro": "Use quando a fonte é geral, desconhecida ou menos importante que o fato, com say, believe, expect, know, report, think e consider. Na conversa na planta, prefira o direto: People say the bearing is damaged. No relatório, a forma impessoal evita afirmar como certeza o que ainda é informação de terceiros.",
   "sinais": [
    "It is said that... = Diz-se que...",
    "It is believed that... = Acredita-se que...",
    "It is expected that... = Espera-se que...",
    "The bearing is reported to be damaged. = Relata-se que o rolamento está danificado.",
    "The seal is believed to have failed. = Acredita-se que o selo tenha falhado."
   ]
  },
  "como": {
   "formula": "IT + BE + PARTICÍPIO + THAT + FRASE · SUJEITO + BE + PARTICÍPIO + TO BE / TO HAVE + PARTICÍPIO",
   "linhas": [
    [
     "Forma com it",
     "It + is/was + said/believed/expected + that + frase",
     "It is said that the vibration is rising.",
     "Diz-se que a vibração está subindo."
    ],
    [
     "Sujeito na frente",
     "sujeito + is/was + reported + to be + resto",
     "The bearing is reported to be damaged.",
     "Relata-se que o rolamento está danificado."
    ],
    [
     "Fato no passado",
     "sujeito + is/was + believed + to have + particípio",
     "The seal is believed to have failed at night.",
     "Acredita-se que o selo tenha falhado à noite."
    ],
    [
     "Expectativa",
     "sujeito + is/are + expected + to + verbo",
     "The decanter is expected to restart tomorrow.",
     "Espera-se que o decanter volte a funcionar amanhã."
    ]
   ],
   "notas": [
    "O that pode cair: It is said the motor is hot. Em texto formal, manter o that clareia a leitura.",
    "Known é fato estabelecido: It is known that oil loses viscosity when hot. Para boato, use said ou reported.",
    "Com expected, o infinitivo aponta para o que se espera depois do relato, e to have + particípio para o que já deveria ter acontecido: is expected to finish today, nunca to finishes."
   ]
  },
  "exemplos": [
   [
    "It is said that the new road is safer.",
    "Diz-se que a estrada nova é mais segura."
   ],
   [
    "It is believed that prices will fall next month.",
    "Acredita-se que os preços cairão no mês que vem."
   ],
   [
    "The actor is known to be very private.",
    "Sabe-se que o ator é muito reservado."
   ],
   [
    "It is expected that the meeting will end early.",
    "Espera-se que a reunião termine cedo."
   ],
   [
    "The old house is said to have been built in 1900.",
    "Diz-se que a casa foi construída em 1900."
   ],
   [
    "It is reported that the vibration exceeded the limit twice.",
    "Relata-se que a vibração passou do limite duas vezes."
   ],
   [
    "The bearing is reported to be running hot.",
    "Relata-se que o rolamento está operando com temperatura alta."
   ],
   [
    "The decanter is expected to return on Friday.",
    "Espera-se que o decanter volte na sexta-feira."
   ],
   [
    "It is known that misalignment can raise vibration.",
    "Sabe-se que desalinhamento pode elevar a vibração."
   ],
   [
    "The seal is believed to have leaked before the shutdown.",
    "Acredita-se que o selo vazou antes da parada."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: It is said that e They say that",
   "texto": "As duas passam quase a mesma informação, mas o tom muda. They say that the bearing is damaged soa conversa, um they vago que convida a pergunta “quem são eles?”. It is said that the bearing is damaged soa relatório: a fonte some de propósito. Não misture os moldes: nada de It is reported the bearing to be damaged. Com it, use that e frase completa; na forma curta, o sujeito vai para a frente: The bearing is reported to be damaged.",
   "pares": [
    [
     "They say that the motor is noisy.",
     "O pessoal diz que o motor está barulhento."
    ],
    [
     "It is reported that the motor is noisy.",
     "Relata-se que o motor está barulhento."
    ]
   ]
  },
  "erros": [
   [
    "It is said the bearing to be damaged.",
    "It is said that the bearing is damaged.",
    "Com it, use that e frase completa. Com to be, o sujeito vai para a frente."
   ],
   [
    "The seal is believed to failed during the night.",
    "The seal is believed to have failed during the night.",
    "Fato passado pede to have mais particípio: to have failed."
   ],
   [
    "The decanter is expected to restarts tomorrow.",
    "The decanter is expected to restart tomorrow.",
    "Depois de to, verbo na forma base, sem -s: to restart."
   ]
  ],
  "resumo": [
   "It is said/believed/expected that relata sem apontar a fonte.",
   "Forma curta: The bearing is reported to be damaged.",
   "Fato passado: to have mais particípio, como to have failed.",
   "Expected aponta para o que se espera: is expected to restart tomorrow (depois) ou is expected to have arrived by now (já deveria ter chegado).",
   "Known é fato estabelecido; said, informação não confirmada."
  ],
  "treino": [
   [
    "Reescreva começando com The bearing: It is reported that the bearing is hot.",
    "The bearing is reported to be hot. O sujeito vai para a frente e o fato vira to be hot."
   ],
   [
    "Complete com o passado: The seal is believed ___ during the night. (fail)",
    "The seal is believed to have failed during the night. Passado pede to have mais particípio."
   ],
   [
    "Escolha a forma impessoal de expectativa: (They say / It is expected) that the decanter will restart tomorrow.",
    "It is expected that the decanter will restart tomorrow. Expected mostra expectativa formal."
   ]
  ]
 },
 {
  "id": "g62",
  "n": 68,
  "nivel": "C1",
  "titulo": "Subjuntivo formal (subjunctive): I suggest that he go",
  "subtitulo": "Verbo na forma base depois de suggest e It is essential that, e o were formal.",
  "objetivo": "Depois desta lição você vai recomendar e exigir formalmente sem -s no verbo, e usar o were hipotético.",
  "ideia": [
   "Depois de suggest (sugerir), recommend (recomendar), insist (insistir/exigir), demand (exigir), propose (propor) e request (solicitar), o inglês formal usa o subjuntivo (subjunctive): that mais sujeito mais verbo na forma base, sem -s e sem mudança no passado. I suggest that he check the bearing again: sugiro que ele verifique o rolamento de novo. Repare: he check, não he checks. O be também fica be para todo mundo: I insist that the decanter be stopped before the inspection, insisto que o decanter seja parado antes da inspeção. É comum no inglês americano formal, em e-mail, ata, norma e relatório.",
   "A mesma estrutura vem depois de It is essential that, It is important that, It is necessary that e It is vital that: It is essential that every technician wear hearing protection (proteção auditiva). No inglês britânico, should é comum no lugar: that every technician should wear, e as duas formas estão certas. Há ainda o were formal no hipotético: If I were the supervisor, I would stop the machine; If the bearing were new, the vibration would be lower. Na conversa ouve-se If I was, mas em texto cuidado e prova, were vale para todos os sujeitos."
  ],
  "quando": {
   "intro": "Use quando a frase traz recomendação, exigência, proposta ou necessidade, não fato. Gatilhos: suggest, recommend, insist, demand, propose, request e expressões com essential (essencial), important (importante), necessary (necessário), vital (vital) e urgent (urgente). Para fato, verbo normal: I know that he checks the bearing every week.",
   "sinais": [
    "I suggest that he check it again. = Sugiro que ele verifique de novo.",
    "We recommend that the oil be changed. = Recomendamos que o óleo seja trocado.",
    "It is essential that you be on time. = É essencial que você chegue no horário.",
    "If I were you... = Se eu fosse você...",
    "It is vital that he be present. = É vital que ele esteja presente.",
    "It looks as if the seal were leaking. = É como se o selo estivesse vazando (mas pode não estar)."
   ]
  },
  "como": {
   "formula": "SUGGEST / INSIST / DEMAND + THAT + SUJEITO + VERBO BASE · IT IS ESSENTIAL THAT + SUJEITO + VERBO BASE",
   "linhas": [
    [
     "Recomendação",
     "suggest/recommend + that + sujeito + verbo base",
     "I suggest that he measure the vibration again.",
     "Sugiro que ele meça a vibração de novo."
    ],
    [
     "Exigência",
     "insist/demand + that + sujeito + be + particípio",
     "I insist that the decanter be stopped now.",
     "Insisto que o decanter seja parado agora."
    ],
    [
     "Necessidade",
     "It is essential/important that + sujeito + verbo base",
     "It is essential that the seal be replaced today.",
     "É essencial que o selo seja trocado hoje."
    ],
    [
     "Hipotético formal",
     "If + sujeito + were + resto",
     "If the bearing were new, it would run cooler.",
     "Se o rolamento fosse novo, funcionaria com temperatura mais baixa."
    ],
    [
     "Parece que (as if)",
     "as if / as though + passado ou were",
     "It looks as if the seal were leaking.",
     "É como se o selo estivesse vazando (mas pode não estar)."
    ]
   ],
   "notas": [
    "Negativa sem do: I suggest that he not restart the motor yet.",
    "No passado a forma não muda: Yesterday I suggested that he check the bearing.",
    "Should também é aceito, sobretudo no britânico: I suggest that he should check it.",
    "As if e as though significam como se / parece que. Com situação irreal ou improvável, o verbo vai para o passado, e be vira were: He talks as if he were the supervisor, ele fala como se fosse o supervisor. Com fato provável, presente normal: It looks as if it is going to rain."
   ]
  },
  "exemplos": [
   [
    "I suggest that she take a day off.",
    "Sugiro que ela tire um dia de folga."
   ],
   [
    "The doctor recommended that he rest for a week.",
    "O médico recomendou que ele descansasse uma semana."
   ],
   [
    "It is important that everyone be present at nine.",
    "É importante que todos estejam presentes às nove."
   ],
   [
    "It sounds as though the bearing were damaged.",
    "É como se o rolamento estivesse danificado (mas pode não estar)."
   ],
   [
    "She insisted that the report be sent today.",
    "Ela insistiu que o relatório fosse enviado hoje."
   ],
   [
    "I recommend that the bearing be replaced this week.",
    "Recomendo que o rolamento seja trocado nesta semana."
   ],
   [
    "It is essential that the decanter be cleaned before the test.",
    "É essencial que o decanter seja limpo antes do teste."
   ],
   [
    "The supervisor demanded that the area be evacuated.",
    "O supervisor exigiu que a área fosse evacuada."
   ],
   [
    "If the motor were aligned, the vibration would fall.",
    "Se o motor estivesse alinhado, a vibração cairia."
   ],
   [
    "We propose that the inspection not be postponed.",
    "Propomos que a inspeção não seja adiada."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: insist que é fato e insist que se faça",
   "texto": "Insist tem dois usos, e o verbo depois dele revela qual é. Afirmando fato com força, verbo normal: He insists that the bearing is new, ele garante que o rolamento é novo. Exigindo ação, subjunctive: He insists that the bearing be replaced. O mesmo vale para suggest indicando sinal: The noise suggests that the seal is damaged é fato; I suggest that you replace the seal é recomendação. Pergunte: relato um fato ou peço uma ação?",
   "pares": [
    [
     "He insists that the bearing is new.",
     "Ele garante que o rolamento é novo."
    ],
    [
     "He insists that the bearing be replaced.",
     "Ele exige que o rolamento seja trocado."
    ]
   ]
  },
  "erros": [
   [
    "I suggest him to check the vibration again.",
    "I suggest that he check the vibration again.",
    "Suggest não aceita pessoa + to: nada de suggest him to check. Na forma formal, that + sujeito + verbo base sem -s: that he check. No britânico, that he should check é comum e that he checks também aparece; em relatório, prefira a base."
   ],
   [
    "It is essential the decanter to be stopped before cleaning.",
    "It is essential that the decanter be stopped before cleaning.",
    "Depois de it is essential, entra that + sujeito + verbo base: that the decanter be stopped. O indicativo is stopped aparece no britânico; em norma e relatório, prefira be."
   ],
   [
    "I recommend that he not restarts the motor yet.",
    "I recommend that he not restart the motor yet.",
    "Na negativa formal, not antes do verbo base, sem -s e sem does: that he not restart. Does not restart aparece no britânico e não é erro; em texto formal, prefira a forma sem does."
   ]
  ],
  "resumo": [
   "Suggest, recommend, insist e demand mais that, na forma formal, pedem verbo base (no britânico, that he should check também é comum).",
   "O be não muda: that he be present, that the seal be replaced.",
   "It is essential/important that segue a mesma regra.",
   "Negativa sem do: that he not restart the motor.",
   "As if/as though + passado ou were: parece que, como se fosse. Were vale para todos os sujeitos no hipotético formal."
  ],
  "treino": [
   [
    "Complete: I suggest that she ___ the report today. (send)",
    "I suggest that she send the report today. Depois de suggest that, verbo base, sem -s."
   ],
   [
    "Complete: It is vital that the motor ___ stopped now. (be)",
    "It is vital that the motor be stopped now. O be fica igual para qualquer sujeito."
   ],
   [
    "Escolha o sentido de exigência: He insists that the seal (is / be) replaced.",
    "He insists that the seal be replaced. Be mostra exigência; is afirmaria fato."
   ]
  ]
 },
 {
  "id": "g63",
  "n": 69,
  "nivel": "C1",
  "titulo": "Gerúndio e infinitivo com diferença de sentido: remember doing e remember to do",
  "subtitulo": "Quando -ing olha para trás, to olha para frente, e os verbos que mudam de sentido.",
  "objetivo": "Depois desta lição você vai escolher entre -ing e to com remember, stop e try, reconhecer regret, e usar make, let, help e verbos com objeto mais infinitivo sem erro.",
  "ideia": [
   "Alguns verbos aceitam -ing e to, mas o sentido muda de forma previsível. Com remember, forget e regret, o -ing olha para trás, para o já feito: I remember locking the panel, lembro de ter trancado o painel. O to olha para frente, para a tarefa: Remember to lock the panel, lembre-se de trancar. Com stop, stop doing é parar de fazer: Stop smoking. Stop to do é parar uma coisa para fazer outra: We stopped to check the bearing, paramos para verificar o rolamento. Trocar a forma troca a história.",
   "Com try, try to do é tentar com esforço, talvez sem sucesso: I tried to open the valve. Try doing é experimentar um método: Try opening the valve slowly. Muitos verbos pedem objeto mais infinitivo: I want you to check the vibration, quero que você verifique; nunca I want that you check. E make, let e help pedem objeto mais verbo base, sem to: The noise made me stop, She let me use the tool, He helped me align the motor. Help aceita to, mas sem to é o mais comum."
  ],
  "quando": {
   "intro": "Pense em tempo e intenção. Ação já feita ou guardada na memória pede -ing com remember, forget e regret; tarefa ou próximo passo pede to. Para outra pessoa fazer algo, objeto mais to mais verbo: ask, tell, want, expect, allow, need. Para obrigar, permitir ou ajudar: make, let, help com verbo base.",
   "sinais": [
    "I remember checking it. = Lembro de ter verificado.",
    "Remember to check it. = Lembre-se de verificar.",
    "We stopped checking. = Paramos de verificar.",
    "We stopped to check. = Paramos para verificar.",
    "I want you to check it. = Quero que você verifique."
   ]
  },
  "como": {
   "formula": "REMEMBER / FORGET / REGRET + -ING (PASSADO) OU TO (TAREFA) · VERBO + OBJETO + TO + VERBO · MAKE / LET / HELP + OBJETO + VERBO BASE",
   "linhas": [
    [
     "Memória × tarefa",
     "remember/forget + -ing ou to + verbo",
     "I forgot to lock the panel.",
     "Esqueci de trancar o painel, a tarefa não foi feita."
    ],
    [
     "Parar de × parar para",
     "stop + -ing ou stop + to + verbo",
     "We stopped to measure the vibration.",
     "Paramos para medir a vibração."
    ],
    [
     "Objeto mais infinitivo",
     "want/ask/tell/expect + objeto + to + verbo",
     "I expect the team to finish today.",
     "Espero que a equipe termine hoje."
    ],
    [
     "Make, let, help",
     "make/let/help + objeto + verbo base",
     "The alarm made us stop the decanter.",
     "O alarme nos fez parar o decanter."
    ]
   ],
   "notas": [
    "Regret to inform (lamentamos informar) é fórmula formal de notícia ruim. Regret doing é arrependimento do feito.",
    "Mean muda também: It means checking the seal é significa verificar; I meant to check it é eu pretendia verificar.",
    "Go on doing (continuar fazendo) continua a ação; go on to do (passar a fazer outra coisa) passa à próxima etapa."
   ]
  },
  "exemplos": [
   [
    "I remember visiting that city as a child.",
    "Eu me lembro de ter visitado aquela cidade quando criança."
   ],
   [
    "Please remember to buy milk on your way home.",
    "Por favor, lembre-se de comprar leite no caminho para casa."
   ],
   [
    "She stopped talking when the teacher arrived.",
    "Ela parou de falar quando o professor chegou."
   ],
   [
    "Try adding a little salt to the soup.",
    "Experimente colocar um pouco de sal na sopa."
   ],
   [
    "I want you to call me tonight.",
    "Quero que você me ligue hoje à noite."
   ],
   [
    "I remember measuring this vibration last month.",
    "Lembro de ter medido esta vibração no mês passado."
   ],
   [
    "Remember to grease the bearing after the test.",
    "Lembre-se de engraxar o rolamento depois do teste."
   ],
   [
    "We stopped the motor to measure the vibration.",
    "Paramos o motor para medir a vibração."
   ],
   [
    "The supervisor let me restart the motor.",
    "O supervisor me deixou religar o motor."
   ],
   [
    "High temperature made the oil lose viscosity.",
    "A temperatura alta fez o óleo perder viscosidade."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: stop doing e stop to do",
   "texto": "Stop doing encerra a ação seguinte: He stopped smoking, parou de fumar; The motor stopped turning. Stop to do faz o contrário: a pessoa para o que fazia para começar a ação seguinte: He stopped to smoke, parou para fumar; We stopped to check the bearing. Teste rápido: se cabe “parar de”, use -ing; se cabe “parar para”, use to. Em relatório, essa troca muda o registro do que a equipe fez.",
   "pares": [
    [
     "The team stopped checking the vibration.",
     "A equipe parou de verificar a vibração."
    ],
    [
     "The team stopped to check the vibration.",
     "A equipe parou para verificar a vibração."
    ]
   ]
  },
  "erros": [
   [
    "I want that you check the vibration.",
    "I want you to check the vibration.",
    "Want pede objeto mais to mais verbo, sem that."
   ],
   [
    "The noise made me to stop the machine.",
    "The noise made me stop the machine.",
    "Make pede objeto mais verbo base, sem to: made me stop."
   ],
   [
    "Remember locking the panel before you leave tonight.",
    "Remember to lock the panel before you leave tonight.",
    "Tarefa por fazer pede to: remember to lock. Locking seria memória."
   ]
  ],
  "resumo": [
   "Remember e forget: -ing é memória, to é tarefa. Regret doing é arrependimento; regret to inform é fórmula formal.",
   "Stop doing é parar de; stop to do é parar para.",
   "Try to do é tentar com esforço; try doing, experimentar método.",
   "Want, ask, tell e expect: objeto mais to mais verbo.",
   "Make e let: objeto mais verbo base, sem to. Help também prefere sem to, mas aceita to."
  ],
  "treino": [
   [
    "Escolha: I will never forget ___ the decanter for the first time. (seeing / to see)",
    "I will never forget seeing the decanter for the first time. Memória do já vivido pede -ing."
   ],
   [
    "Complete: The supervisor asked me ___ the alignment. (check)",
    "The supervisor asked me to check the alignment. Ask pede objeto mais to mais verbo."
   ],
   [
    "Corrija: She let me to use the vibration analyzer.",
    "She let me use the vibration analyzer. Let pede verbo base, sem to."
   ]
  ]
 },
 {
  "id": "g64",
  "n": 70,
  "nivel": "C1",
  "titulo": "Marcadores de discurso (discourse markers) e coesão: firstly, in fact (na verdade), as a result",
  "subtitulo": "As palavras que ligam frases e parágrafos e fazem o relatório andar sem tropeçar.",
  "objetivo": "Depois desta lição você vai organizar um texto com firstly, in addition, as a result e in conclusion, e usar this, that, it e they sem deixar o leitor perdido.",
  "ideia": [
   "Texto bom não é só fila de frases certas; é fila de frases ligadas. Os discourse markers são as placas dessa estrada: firstly abre a lista, in addition acrescenta, however contrasta, as a result mostra consequência, for example (por exemplo) ilustra, in conclusion fecha. Sem eles, o relatório vira telegrama: The vibration rose. The temperature rose. We stopped the decanter. Com eles, a lógica aparece: The vibration rose steadily. = A vibração subiu de forma constante. In addition, the bearing temperature increased. As a result, we stopped the decanter for inspection. Mesma informação, agora com causa, soma e decisão.",
   "A segunda parte da coesão é a referência: this, that, it e they apontam para trás e evitam repetir o nome. This retoma a ideia que acabou de aparecer: The seal was worn. This explains the leakage. That aponta para algo mais distante ou encerrado. It retoma uma coisa citada; they, várias. Cuidado com apontamento vago: se a frase anterior cita motor e rolamento, It was damaged não diz quem estava danificado. Repita o nome ou use this bearing. Clareza vale mais que elegância."
  ],
  "quando": {
   "intro": "Use marcador quando a relação entre frases precisa ficar visível: ordem, soma, contraste, causa, exemplo, conclusão. No relatório, marcador no início do parágrafo situa o leitor: achado, evidência, causa provável, recomendação. Sem exagero: marcador em toda frase pesa o texto.",
   "sinais": [
    "Firstly,... Secondly,... Finally,... = Em primeiro lugar... Em segundo... Por fim...",
    "In addition,... = Além disso,...",
    "In fact,... = Na verdade,... reforçando o que foi dito",
    "As a result,... = Como resultado,...",
    "In conclusion,... = Em conclusão,..."
   ]
  },
  "como": {
   "formula": "MARCADOR + VÍRGULA + FRASE · THIS / IT / THEY APONTANDO PARA O QUE JÁ FOI CITADO",
   "linhas": [
    [
     "Ordem e soma",
     "Firstly / In addition / Finally + frase",
     "Firstly, we measured the vibration at full load.",
     "Primeiro, medimos a vibração em carga total."
    ],
    [
     "Contraste e reforço",
     "However / In fact / Actually + frase",
     "The motor sounded normal. In fact, the spectrum showed a clear fault.",
     "O motor parecia normal. Na verdade, o espectro mostrava uma falha clara."
    ],
    [
     "Causa e consequência",
     "As a result / Therefore + frase",
     "The seal was worn. As a result, oil leaked into the base.",
     "O selo estava gasto. Como resultado, o óleo vazou para a base."
    ],
    [
     "Referência",
     "This + verbo / It / They + verbo",
     "This explains the high temperature.",
     "Isso explica a temperatura alta."
    ]
   ],
   "notas": [
    "Soma formal: moreover (além disso), furthermore (ademais). Contraste: in contrast (em contraste), on the contrary (pelo contrário). Causa com nome: due to the leak (devido ao vazamento), owing to the shutdown (por causa da parada). Fonte: according to the spectrum (segundo o espectro).",
    "Actually é na verdade, não atualmente. Atualmente: currently, nowadays.",
    "However no início pede vírgula: However, the vibration remained high.",
    "In conclusion fecha texto ou apresentação. Lista curta fecha com finally."
   ]
  },
  "exemplos": [
   [
    "Firstly, wash your hands. Secondly, dry them well.",
    "Primeiro, lave as mãos. Segundo, seque bem."
   ],
   [
    "The hotel was cheap. In addition, breakfast was included.",
    "O hotel era barato. Além disso, o café da manhã estava incluído."
   ],
   [
    "He looks young. Actually, he is fifty years old.",
    "Ele parece jovem. Na verdade, ele tem cinquenta anos."
   ],
   [
    "It rained all day. As a result, the game was cancelled.",
    "Choveu o dia todo. Como resultado, o jogo foi cancelado."
   ],
   [
    "In conclusion, the plan worked better than expected.",
    "Em conclusão, o plano funcionou melhor do que o esperado."
   ],
   [
    "Firstly, we isolated the decanter and locked the panel.",
    "Primeiro, isolamos o decanter e travamos o painel."
   ],
   [
    "The bearing was worn. This explains the rising vibration.",
    "O rolamento estava gasto. Isso explica a vibração subindo."
   ],
   [
    "In addition, the oil showed metal particles.",
    "Além disso, o óleo mostrava partículas de metal."
   ],
   [
    "As a result, we recommended an immediate shutdown.",
    "Como resultado, recomendamos uma parada imediata."
   ],
   [
    "In conclusion, the motor should not return to service yet.",
    "Em conclusão, o motor ainda não deve voltar ao serviço."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: actually e currently",
   "texto": "Actually é falso amigo: parece atualmente, mas é na verdade, e corrige impressão ou reforça fato: The decanter looks new. Actually, it is ten years old. Para o período atual, currently ou at the moment: I currently work on the night shift. E in fact reforça o dito; in conclusion fecha o texto inteiro. Usar in conclusion no meio faz o leitor achar que acabou.",
   "pares": [
    [
     "Actually, the bearing is older than it looks.",
     "Na verdade, o rolamento é mais velho do que parece."
    ],
    [
     "We currently measure the vibration every week.",
     "Atualmente medimos a vibração toda semana."
    ]
   ]
  },
  "erros": [
   [
    "Actually, I am working on the night shift these days. (querendo dizer apenas atualmente, sem corrigir ninguém)",
    "Currently, I am working on the night shift these days.",
    "Para o período atual, currently. Actually é na verdade, corrigindo impressão: Actually, I work nights, not days."
   ],
   [
    "The seal was worn, as result oil leaked.",
    "The seal was worn. As a result, oil leaked.",
    "A expressão é as a result, com a, abrindo frase nova."
   ],
   [
    "In other hand, the temperature stayed normal.",
    "On the other hand, the temperature stayed normal.",
    "A expressão fixa é on the other hand."
   ]
  ],
  "resumo": [
   "Firstly, secondly e finally organizam a ordem.",
   "In addition soma, however contrasta, as a result mostra a consequência.",
   "Actually é na verdade; atualmente é currently.",
   "This retoma a ideia anterior; that, ideia mais distante ou encerrada; it retoma uma coisa citada e they, várias: The motors were hot. They were stopped.",
   "Referência vaga? Repita o nome: this bearing."
  ],
  "treino": [
   [
    "Complete com consequência, usando as a result: The oil level fell. ___, the bearing overheated.",
    "As a result, the bearing overheated. Mostra a consequência do nível baixo."
   ],
   [
    "Escolha a palavra de “atualmente”: (Actually / Currently), I work in the vibration team these days.",
    "Currently, I work in the vibration team these days. Currently é atualmente."
   ],
   [
    "Ligue com referência: The seal was worn. ___ explains the leakage.",
    "This explains the leakage. This retoma a ideia anterior."
   ]
  ]
 },
 {
  "id": "g65",
  "n": 71,
  "nivel": "C1",
  "titulo": "Registro formal e informal: conversa na planta, e-mail e relatório",
  "subtitulo": "A mesma ideia em três tons: falar com o colega, escrever para o chefe e registrar no relatório.",
  "objetivo": "Depois desta lição você vai trocar contrações e phrasal verbs por formas formais quando o contexto pede, sem soar como um robô na conversa do dia a dia.",
  "ideia": [
   "Registro é o tom que combina com a situação. Na planta, com o colega, o natural é curto e contraído: We’ve got a problem with the pump. I’ll check it now. No e-mail ao supervisor, frase completa e cortesia: I would like to inform you that we have identified a problem with the pump. No relatório, neutralidade e precisão: A problem was identified in the pump during the morning inspection. Nenhuma está errada; cada uma pertence a um lugar. O erro é misturar lugares, como gonna e wanna em relatório oficial.",
   "Marca forte do registro é o verbo. Verbos de conversa como find out, put off, fix e check são o coração da conversa: We found out the cause. Let’s put off the test. Em texto formal, verbos como discover, postpone, repair e inspect soam melhor: We discovered the cause of the failure. The test was postponed. Não é banir todo phrasal verb do relatório: carry out an inspection e shut down the decanter são técnicos e neutros. É escolher de propósito conforme o leitor: colega do turno, simples; cliente, auditor ou chefia, forma completa e frases inteiras."
  ],
  "quando": {
   "intro": "Pergunte quem lê e para que serve o texto. Conversa pede rapidez: contrações, phrasal verbs, frases curtas. E-mail pede cortesia: I would like to, please find attached (segue em anexo). Relatório pede precisão: passiva quando o agente não importa, datas e valores exatos, nada de gíria. Se parece mensagem de celular, não pertence ao relatório.",
   "sinais": [
    "Informal: We found out the problem. = Descobrimos o problema, na conversa.",
    "Formal: We discovered the cause of the failure. = Descobrimos a causa da falha, no relatório.",
    "Informal: Let’s put off the test. = Vamos adiar o teste.",
    "Formal: The test was postponed. = O teste foi adiado.",
    "E-mail: I would like to request... = Gostaria de solicitar..."
   ]
  },
  "como": {
   "formula": "CONVERSA: CONTRAÇÃO + PHRASAL VERB · E-MAIL: WOULD LIKE TO + FORMA COMPLETA · RELATÓRIO: FRASE COMPLETA + VERBO PRECISO",
   "linhas": [
    [
     "Conversa na planta",
     "contração + phrasal verb",
     "We’ve got a leak. I’ll check it now.",
     "Temos um vazamento. Vou verificar agora."
    ],
    [
     "E-mail formal",
     "I would like to + verbo + frase completa",
     "I would like to request a new seal for the decanter.",
     "Gostaria de solicitar um selo novo para o decanter."
    ],
    [
     "Relatório",
     "passiva ou sujeito claro + verbo formal",
     "The inspection was carried out on Monday morning.",
     "A inspeção foi realizada na segunda-feira de manhã."
    ],
    [
     "Troca de verbo",
     "find out, put off, fix viram discover, postpone, repair",
     "The bearing was repaired during the shutdown.",
     "O rolamento foi reparado durante a parada."
    ]
   ],
   "notas": [
    "Gonna, wanna e gotta são só fala. Em texto de trabalho: going to, want to, have to.",
    "Contração não é erro: na fala soa natural; no relatório, prefira forma completa.",
    "Frase completa tem sujeito e verbo. Because the bearing was damaged sozinho é fragmento."
   ]
  },
  "exemplos": [
   [
    "Hey, we’ve got a problem with the car.",
    "Ei, temos um problema com o carro."
   ],
   [
    "I’ll call you when I get home.",
    "Ligo para você quando chegar em casa."
   ],
   [
    "Please find attached the report you requested.",
    "Segue em anexo o relatório que você solicitou."
   ],
   [
    "I would like to thank you for your support.",
    "Gostaria de agradecer pelo seu apoio."
   ],
   [
    "The meeting was postponed until Friday.",
    "A reunião foi adiada para sexta-feira."
   ],
   [
    "We found out why the decanter was vibrating.",
    "Descobrimos por que o decanter estava vibrando."
   ],
   [
    "The cause of the vibration was discovered during the inspection.",
    "A causa da vibração foi descoberta durante a inspeção, escrito no relatório."
   ],
   [
    "Could you please check the bearing temperature?",
    "Você poderia verificar a temperatura do rolamento, por favor?"
   ],
   [
    "The test was postponed because the seal had not arrived.",
    "O teste foi adiado porque o selo ainda não tinha chegado."
   ],
   [
    "I would like to request permission to stop the motor.",
    "Gostaria de solicitar permissão para parar o motor."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: phrasal verb sempre informal",
   "texto": "Nem todo phrasal verb é informal. Carry out an inspection, shut down the plant, set up the analyzer e follow up the recommendation (acompanhar/dar seguimento à recomendação) vivem bem em relatório sério: são o vocabulário técnico normal. Informal é o phrasal verb de conversa onde cabia verbo preciso: fix the bearing vira repair ou replace; check out the noise vira investigate; a lot of vibration vira significant vibration (vibração significativa/importante). Regra: havendo verbo formal exato e texto oficial, use-o; sendo o phrasal verb o termo técnico, mantenha-o.",
   "pares": [
    [
     "We fixed the pump yesterday.",
     "Consertamos a bomba ontem, jeito de conversa."
    ],
    [
     "The pump was repaired during the shutdown.",
     "A bomba foi reparada durante a parada, jeito de relatório."
    ]
   ]
  },
  "erros": [
   [
    "We are gonna stop the decanter tomorrow.",
    "We are going to stop the decanter tomorrow.",
    "Gonna é fala informal. Em texto, going to."
   ],
   [
    "I wanna know if the seal arrived.",
    "I would like to know whether the seal has arrived.",
    "Wanna não entra em e-mail. Use I would like to know whether."
   ],
   [
    "The motor was stopped. Because the bearing was damaged.",
    "The motor was stopped because the bearing was damaged.",
    "Fragmento com because se junta à frase principal."
   ]
  ],
  "resumo": [
   "Conversa: contração e phrasal verb. Relatório: forma completa e verbo preciso.",
   "Em e-mail e relatório, prefira discover, postpone e repair a find out, put off e fix (phrasal verb técnico, como carry out, se mantém).",
   "Gonna, wanna e gotta nunca em texto de trabalho.",
   "I would like to e please find attached (segue em anexo) são e-mail seguro.",
   "Relatório pede frase completa, sem fragmento solto."
  ],
  "treino": [
   [
    "Reescreva para relatório, em voz passiva: We put off the test.",
    "The test was postponed. Postpone e passiva dão o tom de relatório."
   ],
   [
    "Reescreva para e-mail formal, usando I would like to request: I want a new seal.",
    "I would like to request a new seal. Would like to e request dão cortesia."
   ],
   [
    "Escolha o verbo de relatório: The cause was (found out / discovered) during the inspection.",
    "The cause was discovered during the inspection. Discover é o formal de find out."
   ]
  ]
 },
 {
  "id": "g66",
  "n": 72,
  "nivel": "C1",
  "titulo": "Combinações consagradas (collocations) com preposição e nominalização: responsible for, good at, failure",
  "subtitulo": "Depend on, responsible for, good at, e como transformar verbo em nome para escrever como relatório.",
  "objetivo": "Depois desta lição você vai acertar a preposição fixa de depend, responsible, interested e outras palavras, e usar failure, decision e inspection no lugar de frases longas.",
  "ideia": [
   "Collocation (colocação, combinação consagrada) é a combinação que o inglês consagrou: certas palavras andam com uma preposição específica (depend on, e no formal depend upon), e trocar essa preposição quebra a frase mesmo quando a ideia está clara. Depend pede on: It depends on the load. Responsible pede for: I am responsible for the vibration route. Interested pede in, good pede at, afraid pede of e similar pede to. Não existe lógica de tradução aqui, porque em português dizemos depender de, responsável por e bom em, cada um com uma preposição diferente. O caminho é aprender a palavra já com a preposição grudada, como um bloco único: depend-on, responsible-for, interested-in, good-at.",
   "A nominalização transforma verbo em nome: decide vira decision, fail vira failure, inspect vira inspection, maintain vira maintenance, align vira alignment. Com isso, uma ação vira uma coisa que pode ser sujeito da frase: The failure of the bearing caused the shutdown, a falha do rolamento causou a parada. Esse é o estilo típico de relatório técnico, porque condensa informação e soa neutro. O cuidado é não exagerar: texto cheio de nomes empilhados fica pesado e difícil de ler. Use a nominalização para o fato central, como failure, leakage e misalignment, e mantenha verbos claros no resto da frase."
  ],
  "quando": {
   "intro": "Use a preposição fixa sempre que a palavra aparecer, em qualquer registro: depend on (depender de), focus on (focar em), consist of (ser composto de), result in (resultar em), result from (resultar de), different from (diferente de), similar to (parecido com), capable of (capaz de), aware of (ciente de). Use nominalização no relatório para pôr o fato como sujeito: The inspection revealed..., The failure caused... Na conversa, o verbo é mais leve: The bearing failed and caused the shutdown.",
   "sinais": [
    "depend on = depender de",
    "responsible for = responsável por",
    "interested in = interessado em",
    "good at = bom em",
    "similar to = parecido com, semelhante a",
    "responsible for + área/tarefa; responsible to + pessoa a quem você responde"
   ]
  },
  "como": {
   "formula": "PALAVRA + PREPOSIÇÃO FIXA · VERBO → NOME: FAIL → FAILURE, DECIDE → DECISION, INSPECT → INSPECTION",
   "linhas": [
    [
     "Preposição fixa",
     "depend on / responsible for / interested in",
     "The result depends on the operating load.",
     "O resultado depende da carga de operação."
    ],
    [
     "Preposição fixa",
     "good at / afraid of / similar to",
     "She is good at reading vibration spectra.",
     "Ela é boa em ler espectros de vibração."
    ],
    [
     "Nominalização",
     "the + nome + of + complemento",
     "The failure of the bearing caused the shutdown.",
     "A falha do rolamento causou a parada."
    ],
    [
     "Nominalização",
     "nome como sujeito ou objeto",
     "The inspection revealed a worn seal.",
     "A inspeção revelou um selo gasto."
    ]
   ],
   "notas": [
    "Depois da preposição, verbo entra com -ing: interested in learning, good at aligning, responsible for checking the route.",
    "Result in é causar: The leak resulted in a shutdown. Result from é ser causado por: The shutdown resulted from the leak.",
    "Nem todo verbo vira nome com o mesmo sufixo: decide, decision; fail, failure; maintain, maintenance; analyze, analysis. Aprenda o par junto."
   ]
  },
  "exemplos": [
   [
    "It depends on the weather.",
    "Depende do tempo."
   ],
   [
    "She is responsible for the children today.",
    "Ela é responsável pelas crianças hoje."
   ],
   [
    "I am interested in learning Spanish.",
    "Tenho interesse em aprender espanhol."
   ],
   [
    "He is good at soccer and afraid of heights.",
    "Ele é bom em futebol e tem medo de altura."
   ],
   [
    "The decision was difficult for everyone.",
    "A decisão foi difícil para todos."
   ],
   [
    "The vibration level depends on the decanter load.",
    "O nível de vibração depende da carga do decanter."
   ],
   [
    "I am responsible for the weekly vibration route.",
    "Sou responsável pela rota semanal de vibração."
   ],
   [
    "This spectrum is similar to the one from last month.",
    "Este espectro é semelhante ao do mês passado."
   ],
   [
    "The failure of the seal caused oil leakage.",
    "A falha do selo causou vazamento de óleo."
   ],
   [
    "Proper alignment reduced the vibration significantly.",
    "O alinhamento correto reduziu a vibração de forma significativa."
   ]
  ],
  "confunde": {
   "titulo": "Não confunda com: result in e result from",
   "texto": "Result in e result from apontam para lados opostos da mesma história. Result in olha para a frente, para a consequência: The misalignment resulted in high vibration, o desalinhamento resultou em vibração alta. Result from olha para trás, para a causa: The high vibration resulted from misalignment, a vibração alta resultou do desalinhamento. Trocar os dois inverte causa e efeito no relatório, que é justamente a informação mais importante. Um truque: in lembra into, movimento para dentro do resultado; from lembra origem, de onde a coisa veio. Antes de enviar, confira a seta da causa.",
   "pares": [
    [
     "The leak resulted in a shutdown.",
     "O vazamento resultou em uma parada, consequência."
    ],
    [
     "The shutdown resulted from the leak.",
     "A parada resultou do vazamento, causa."
    ]
   ]
  },
  "erros": [
   [
    "I am interested for vibration analysis.",
    "I am interested in vibration analysis.",
    "Interested pede in: interested in vibration, interessado em vibração. Depend on você já viu nos itens 20 e 58, nas preposições e nos verb patterns."
   ],
   [
    "I am responsible of the vibration route.",
    "I am responsible for the vibration route.",
    "Responsible pede for: responsible for the route, responsável pela rota."
   ],
   [
    "This motor is similar with the old one.",
    "This motor is similar to the old one.",
    "Similar pede to: similar to the old one, semelhante ao antigo."
   ]
  ],
  "resumo": [
   "Aprenda a palavra com a preposição grudada: depend on, responsible for, interested in.",
   "Good at, afraid of e similar to são blocos fixos. Different pede from (different from; também se ouve different to/than conforme a variedade).",
   "Depois de preposição comum, o verbo vai com -ing: good at aligning. Moldes fixos à parte: did nothing but wait; about to start.",
   "Nominalização condensa o relatório: The failure of the bearing caused the shutdown.",
   "Result in é consequência; result from é causa. Confira a seta."
  ],
  "treino": [
   [
    "Complete: I am responsible ___ the vibration route. (for / of)",
    "I am responsible for the vibration route. Responsible for + área/tarefa; responsible to + pessoa a quem você responde."
   ],
   [
    "Transforme em nominalização: The bearing failed and caused the shutdown. Comece com The failure...",
    "The failure of the bearing caused the shutdown. Fail vira failure e o fato vira sujeito da frase."
   ],
   [
    "Escolha: The shutdown resulted (in / from) a seal leak.",
    "The shutdown resulted from a seal leak. Result from aponta para a causa, o vazamento do selo."
   ]
  ]
 },
 {
  "checklist": [
   "Você já consegue inverter para enfatizar depois de never, rarely, seldom, hardly, scarcely, not only, only after/only when, no sooner: Never have I seen such vibration; Not only did it leak, but it also overheated; e reconhecer under no circumstances/at no time.",
   "Você já consegue usar frases de ênfase (cleft sentences) com what, it was...that, all e do enfático: What we need is time.",
   "Você já consegue usar fronting (anteposição), ellipsis (elipse), substitution (substituição) e whatever/whoever/no matter, e reconhecer wherever (seja onde for), sem repetir o já dito.",
   "Você já consegue abrir frase com oração reduzida com particípio (participle clause) avançada, inclusive Having checked, Being repaired e With the motor running, e reconhecer e corrigir a oração reduzida com sujeito solto (dangling participle, particípio solto), reconhecendo as exceções judging by (a julgar por) e considering (considerando).",
   "Você já consegue variar a condicional com provided that, as long as, unless, suppose, were it not for, but for, in case, even if, otherwise; e reconhecer Should you need...",
   "Você já consegue suavizar com hedging (linguagem cautelosa): might be, might be better (sugestão cautelosa), tends to, is likely to, appears/seems to, that would explain, e would de hipótese e diplomacia, e reconhecer probably e be unlikely to.",
   "Você já consegue relatar com passiva impessoal: it is said/believed/expected/reported/known that, e a forma curta com to be/to have: The bearing is believed to have failed.",
   "Você já consegue usar subjuntivo formal (subjunctive) depois de suggest, recommend, insist, demand, propose, request e it is essential/important/necessary/vital/urgent that: I suggest that he check it; It is essential that it be stopped, e as if/as though para o irreal.",
   "Você já consegue escolher gerúndio ou infinitivo pela diferença de sentido com remember, forget, stop e try (e reconhecer regret, mean e go on): remember doing, stop to check, try opening; e want/ask/expect + objeto + to × make/let/help + objeto + verbo base.",
   "Você já consegue ligar texto com marcadores de discurso (discourse markers: firstly, in addition, in fact, as a result, in conclusion) e referência clara com this, that, it e they, separar actually (na verdade) de currently (atualmente), e reconhecer moreover/furthermore, in contrast/on the contrary, due to/owing to e according to.",
   "Você já consegue trocar de registro: contrações e phrasal verbs na conversa, forma completa e verbo preciso no e-mail e no relatório, sem gonna/wanna/gotta.",
   "Você já consegue acertar collocations (combinações consagradas) com preposição, separar result in de result from e nominalizar: depend on, responsible for, the failure of the bearing, decision, inspection."
  ],
  "id": "rev-c1",
  "ideia": [
   "O C1 não é saber mais palavras difíceis; é controlar efeito. Você enfatiza sem gritar, relata sem acusar e escreve relatório que um auditor lê sem tropeçar. Leia o checklist pensando em três situações: reunião com a chefia, e-mail para cliente e relatório de falha. Depois responda às 12 perguntas e, em cada uma, diga em português qual efeito a estrutura cria. No C1, acertar a forma sem entender o efeito é meio caminho. Nas linhas do checklist com vários assuntos, confira assunto por assunto: só marque a linha inteira quando todos saírem sem travar.",
   "Se algum item travar, volte à lição do tema e reescreva uma frase real do seu trabalho usando aquela estrutura: uma recomendação com hedging, um achado com frase de ênfase, uma conclusão com marcador de discurso. O C1 se fixa produzindo texto seu, não repetindo exemplo do livro. Refaça o teste depois de uma semana e veja se a explicação sai junto com a resposta."
  ],
  "nivel": "C1",
  "objetivo": "Depois desta revisão você vai conferir se já usa as estruturas de ênfase, cautela e formalidade que marcam o C1.",
  "resumo": [
   "Ênfase com forma: inversão depois de never, frases de ênfase (cleft sentences) com what e it was... that.",
   "Cautela com hedging (linguagem cautelosa): tends to, might, is likely to, appears to.",
   "Relato neutro: It is reported that; sujeito mais is believed to have done.",
   "Formalidade: subjuntivo com verbo base, discover no lugar de find out.",
   "Precisão final: preposição fixa das combinações consagradas (collocations) e nominalização no relatório."
  ],
  "subtitulo": "Inversão, ênfase, diplomacia e registro formal para escrever e falar com precisão.",
  "tipo": "revisao",
  "titulo": "Revisão e teste do nível C1",
  "treino": [
   [
    "Reescreva com inversão, começando com Never: I have never seen such high vibration.",
    "Never have I seen such high vibration. Never no início pede inversão de auxiliar e sujeito: have I."
   ],
   [
    "Reescreva com cleft, começando com What: We need more time to inspect the decanter.",
    "What we need is more time to inspect the decanter. A cleft com what joga o foco para o que falta: more time."
   ],
   [
    "Complete com substitution: If you need a new seal, I will order ___ tomorrow. Check the oil every shift, and do ___ before start-up. (one / so)",
    "I will order one tomorrow. Do so before start-up. One substitui o nome contável seal; do so substitui a ação já dita, em instrução formal."
   ],
   [
    "Complete com participle clause, deixando claro que a verificação terminou antes da partida: ___ (check) the oil, he started the pump. With the cover ___, we saw the damage. (removed)",
    "Having checked the oil, he started the pump. With the cover removed, we saw the damage. Having checked marca ação anterior; with mais nome mais particípio mostra a situação."
   ],
   [
    "Reescreva com alternativa a if: If it were not for the alarm, the bearing would have failed. Comece com Were it not for...",
    "Were it not for the alarm, the bearing would have failed. Were it not for é a forma formal e invertida de if it were not for."
   ],
   [
    "Suavize com hedging, usando might be better: Stop the decanter now.",
    "It might be better to stop the decanter now. Might be better troca a ordem direta por sugestão cautelosa, sem perder a urgência."
   ],
   [
    "Reescreva começando com The seal: It is believed that the seal failed during the night.",
    "The seal is believed to have failed during the night. Fato passado na passiva impessoal curta pede to have mais particípio."
   ],
   [
    "Complete o subjunctive: I recommend that the bearing ___ (replace) this week. It is essential that he ___ (be) present.",
    "I recommend that the bearing be replaced this week. It is essential that he be present. Depois de recommend e essential that, o verbo fica na forma base."
   ],
   [
    "Escolha pela diferença de sentido: a) We stopped ___ (check) the bearing on our way back. b) I remember ___ (check) it last week. (to check / checking)",
    "a) We stopped to check the bearing. b) I remember checking it last week. Stop to é parar para; remember com -ing é memória do já feito."
   ],
   [
    "Complete o relatório: The vibration rose steadily. = A vibração subiu de forma constante. ___, the temperature increased. ___, we stopped the decanter. (In addition / As a result)",
    "In addition, the temperature increased. As a result, we stopped the decanter. In addition soma evidência; as a result mostra a decisão consequente."
   ],
   [
    "Reescreva para relatório formal, em voz passiva e sem dizer quem fez: We found out the cause and put off the restart.",
    "The cause was discovered and the restart was postponed. Find out vira discover, put off vira postpone e a passiva dá o tom neutro."
   ],
   [
    "Complete e nominalize: I am responsible ___ the route, and the result depends ___ the load. Reescreva: The bearing failed and caused the shutdown.",
    "I am responsible for the route, and the result depends on the load. The failure of the bearing caused the shutdown. Responsible pede for, depend pede on e fail vira failure."
   ]
  ],
  "n": 73
 }
];


function gesc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function gramData(){const es=typeof LANG!=="undefined"&&LANG==="es"&&typeof GRAM_ES_LICOES!=="undefined";
  return es?{key:GRAM_ES_KEY,mapa:GRAM_ES_MAPA,niveis:GRAM_ES_NIVEIS,licoes:GRAM_ES_LICOES,
    titulo:"Gramática · Español",langAttr:"es",
    intro:(a,b)=>`Leitura calma, uma etapa por vez: como montar, quando usar e por que a estrutura existe, com exemplos do dia a dia e da manutenção. São ${a} lições e ${b} revisões, do A1 ao C1, na ordem de estudo. Esta aba é a gramática do <b>espanhol</b>; no modo inglês, a aba mostra a gramática do inglês.`}
  :{key:GRAM_KEY,mapa:GRAM_MAPA,niveis:GRAM_NIVEIS,licoes:GRAM_LICOES,
    titulo:"Gramática · Inglês",langAttr:"en",
    intro:(a,b)=>`Leitura calma, uma etapa por vez: como montar, quando usar e por que a estrutura existe, com exemplos do dia a dia e da manutenção. São ${a} lições e ${b} revisões, do A1 ao C1, na ordem de estudo. Esta aba é a gramática do <b>inglês</b>; no modo espanhol, a aba mostra a gramática do espanhol.`}}
function gramLidas(D){D=D||gramData();try{const o=JSON.parse(localStorage.getItem(D.key)||"{}");const l=o&&o.lidas;return (l&&typeof l==="object"&&!Array.isArray(l))?l:{}}catch(e){return {}}}
function gramMarcar(id,on,D){D=D||gramData();const lidas=gramLidas(D);if(on)lidas[id]=true;else delete lidas[id];
  try{localStorage.setItem(D.key,JSON.stringify({lidas}))}catch(e){}return lidas}
function gramCount(D){D=D||gramData();const l=gramLidas(D);return D.licoes.filter(x=>l[x.id]).length}
function gramNum(id,D){D=D||gramData();const l=D.licoes.find(x=>x.id===id);return l?l.n:"?"}

function renderGramList(){view="home";closeSheet();
  const D=gramData(),lidas=gramLidas(D),done=gramCount(D),pct=Math.round(done/D.licoes.length*100);
  const mapa=D.mapa.map(m=>`
    <button class="row" data-g="${m.licao}"><span class="tx"><span class="tt" lang="${D.langAttr}">${gesc(m.tempo)}</span>
     <span class="dd" style="display:block">${gesc(m.uso)} · <span lang="${D.langAttr}">${gesc(m.ex)}</span> <span>(${gesc(m.pt)})</span></span></span>
     <span class="tag">Lição ${gramNum(m.licao,D)}</span></button>`).join("");
  let lvHTML="";
  for(const nv of D.niveis){const ls=D.licoes.filter(l=>l.nivel===nv.nivel);if(!ls.length)continue;
    lvHTML+=`<h3 class="lvh"><span>${nv.nivel} · ${gesc(nv.nome)}</span><span class="lvc">${ls.filter(l=>lidas[l.id]).length} de ${ls.length} lidas</span></h3>
     <p class="sec-d">Ao terminar este nível, você consegue: ${nv.objetivos.map(gesc).join(" · ").toLowerCase()}.</p>
     <div class="list">${ls.map(l=>`
      <button class="row ${lidas[l.id]?"done":""}" data-g="${l.id}"><span class="av">${l.n}</span>
       <span class="tx"><span class="tt">${gesc(l.titulo)}</span><span class="dd" style="display:block">${gesc(l.subtitulo)}</span></span>
       <span class="tag ${lidas[l.id]?"ok":""}">${lidas[l.id]?(l.tipo==="revisao"?"Feita":"Lida"):(l.tipo==="revisao"?"Testar":"Ler")}</span></button>`).join("")}</div>`}
  app.innerHTML=`${homeHead()}
  <h2 class="sec">${D.titulo}</h2>
  <p class="sec-d">${D.intro(D.licoes.filter(l=>l.tipo!=="revisao").length,D.licoes.filter(l=>l.tipo==="revisao").length)}</p>
  <div class="goal"><div class="goal-row"><span>Progresso da gramática</span><span>${done} de ${D.licoes.length} lições e revisões lidas</span></div><div class="track"><i style="width:${pct}%"></i></div></div>
  <h2 class="sec">Mapa dos tempos verbais</h2>
  <p class="sec-d">Os tempos principais e a ideia de cada um. Toque num tempo para abrir a lição dele.</p>
  <div class="list">${mapa}</div>
  ${lvHTML}`;
  bindHead();
  app.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>renderGramLesson(b.dataset.g));
}

function renderGramLesson(id){const D=gramData(),i=D.licoes.findIndex(l=>l.id===id);if(i<0)return renderGramList();
  const l=D.licoes[i],prev=D.licoes[i-1],next=D.licoes[i+1],rev=l.tipo==="revisao";
  view="gram";if(typeof stopAll==="function")stopAll();top0();
  const exPar=([en,pt])=>`<div class="gr-ex"><div lang="${D.langAttr}">${gesc(en)}</div><div class="gr-pt">${gesc(pt)}</div></div>`;
  const treinoHTML=`
   <h2 class="gr-h">${rev?"Teste do nível":"Mini-treino de leitura"}</h2>
   <p class="note">Pense na resposta e toque para conferir.</p>
   ${l.treino.map(([q,a],k)=>`
    <div class="gr-treino"><p><b>${k+1}.</b> ${gesc(q)}</p>
     <button class="chip" data-reveal="${k}" aria-expanded="false">Mostrar resposta</button>
     <div class="gr-resposta" id="grAns${k}" hidden>${gesc(a)}</div></div>`).join("")}`;
  const corpo=rev?`
   <h2 class="gr-h">Como usar esta revisão</h2>
   ${l.ideia.map(p=>`<p>${gesc(p)}</p>`).join("")}
   <h2 class="gr-h">Você já consegue...</h2>
   <ul class="gr-lista">${l.checklist.map(c=>`<li>${gesc(c)}</li>`).join("")}</ul>
   ${treinoHTML}
   <h2 class="gr-h">Resumo rápido</h2>
   <ul class="gr-lista">${l.resumo.map(r=>`<li>${gesc(r)}</li>`).join("")}</ul>`
  :`
   <h2 class="gr-h">Por que existe</h2>
   ${l.ideia.map(p=>`<p>${gesc(p)}</p>`).join("")}
   <h2 class="gr-h">Quando usar</h2>
   <p>${gesc(l.quando.intro)}</p>
   <div class="wl gr-sinais">${l.quando.sinais.map(s=>`<span>${gesc(s)}</span>`).join("")}</div>
   <h2 class="gr-h">Como montar</h2>
   <div class="gr-formula" lang="${D.langAttr}">${gesc(l.como.formula)}</div>
   ${l.como.linhas.map(([forma,estrutura,en,pt])=>`
    <div class="gr-linha"><span class="tag">${gesc(forma)}</span>
     <div class="gr-estrutura" lang="${D.langAttr}">${gesc(estrutura)}</div>
     <div lang="${D.langAttr}"><b>${gesc(en)}</b></div><div class="gr-pt">${gesc(pt)}</div></div>`).join("")}
   <ul class="gr-lista">${l.como.notas.map(n=>`<li>${gesc(n)}</li>`).join("")}</ul>
   <h2 class="gr-h">Exemplos</h2>
   ${l.exemplos.map(exPar).join("")}
   <h2 class="gr-h">${gesc(l.confunde.titulo)}</h2>
   <p>${gesc(l.confunde.texto)}</p>
   ${l.confunde.pares.map(exPar).join("")}
   <h2 class="gr-h">Erro comum de brasileiro</h2>
   ${l.erros.map(([errado,certo,porque])=>`
    <div class="gr-erro"><div class="gr-errado" lang="${D.langAttr}">${gesc(errado)}</div>
     <div class="gr-certo" lang="${D.langAttr}">${gesc(certo)}</div><div class="gr-pt">${gesc(porque)}</div></div>`).join("")}
   <h2 class="gr-h">Resumo rápido</h2>
   <ul class="gr-lista">${l.resumo.map(r=>`<li>${gesc(r)}</li>`).join("")}</ul>
   ${treinoHTML}`;
  app.innerHTML=`
  <div class="sub"><button class="back" id="grBack">Voltar</button><div><h1>${rev?gesc(l.titulo):`Lição ${l.n} · ${gesc(l.titulo)}`}</h1>
   <div class="who">${D.titulo} · Nível ${l.nivel}${rev?" · item "+l.n:""} · ${gesc(l.subtitulo)}</div></div></div>
  <div class="ctx"><b>Objetivo desta etapa:</b> ${gesc(l.objetivo)}</div>
  <article class="gr">${corpo}
  </article>
  <button class="btn wide" id="grDone" style="margin-top:18px"></button>
  <div class="gr-nav">
   ${prev?`<button class="btn ghost" id="grPrev">← ${prev.tipo==="revisao"?"Revisão "+prev.nivel:"Lição "+prev.n}</button>`:"<span></span>"}
   <button class="btn ghost" id="grList">Lista de lições</button>
   ${next?`<button class="btn ghost" id="grNext">${next.tipo==="revisao"?"Revisão "+next.nivel:"Lição "+next.n} →</button>`:"<span></span>"}
  </div>`;
  const back=()=>{homeTab="gram";renderHome()};
  document.getElementById("grBack").onclick=back;
  document.getElementById("grList").onclick=back;
  if(prev)document.getElementById("grPrev").onclick=()=>renderGramLesson(prev.id);
  if(next)document.getElementById("grNext").onclick=()=>renderGramLesson(next.id);
  app.querySelectorAll("[data-reveal]").forEach(b=>b.onclick=()=>{
    const a=document.getElementById("grAns"+b.dataset.reveal),open=a.hidden;
    a.hidden=!open;b.setAttribute("aria-expanded",open);b.textContent=open?"Esconder resposta":"Mostrar resposta"});
  const doneBtn=document.getElementById("grDone");
  const paint=()=>{const on=!!gramLidas(D)[l.id];
    doneBtn.textContent=on?(rev?"Revisão feita · toque para desmarcar":"Lição lida · toque para desmarcar")
                          :(rev?"Marcar revisão como feita":"Marcar como lida");
    doneBtn.classList.toggle("ghost",on)};
  paint();
  doneBtn.onclick=()=>{const on=!gramLidas(D)[l.id];gramMarcar(l.id,on,D);paint();
    if(typeof toast==="function")toast(on?(rev?`Revisão ${l.nivel} marcada como feita`:`Lição ${l.n} marcada como lida`):(rev?`Revisão ${l.nivel} desmarcada`:`Lição ${l.n} desmarcada`))};
}
