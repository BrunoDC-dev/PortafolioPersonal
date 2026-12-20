// Keep Spanish as the source language. Translate text without replacing links, canvases or listeners.
const portfolioLocale = (() => {
  const requested = new URLSearchParams(location.search).get('lang');
  const supported = ['es', 'en', 'pt'];
  let saved;
  try { saved = sessionStorage.getItem('portfolio-language') } catch {}
  const code = [requested, saved, navigator.language.slice(0,2), 'es'].find(l => supported.includes(l));
  const index = supported.indexOf(code) - 1;
  document.documentElement.lang = {es:'es-AR', en:'en', pt:'pt-BR'}[code];
  if (requested === code) {
    try { sessionStorage.setItem('portfolio-language', code) } catch {}
  }
  const translations = {
  "Falla": ["Failure", "Falha"],
  "Bruno De Cruz · IA y ciencia de datos": [
    "Bruno De Cruz · AI and data science",
    "Bruno De Cruz · IA e ciência de dados"
  ],
  "Proyectos de Bruno De Cruz en robótica, visión por computadora y ciencia de datos. Buenos Aires, Argentina.": [
    "Bruno De Cruz’s work in robotics, computer vision and data science. Buenos Aires, Argentina.",
    "Projetos de Bruno De Cruz em robótica, visão computacional e ciência de dados. Buenos Aires, Argentina."
  ],
  "Bruno De Cruz, inicio": [
    "Bruno De Cruz, home",
    "Bruno De Cruz, início"
  ],
  "Principal": [
    "Main",
    "Principal"
  ],
  "Sobre mí": [
    "About me",
    "Sobre mim"
  ],
  "Contacto": [
    "Contact",
    "Contato"
  ],
  "Abrir proyecto": [
    "Open project",
    "Abrir projeto"
  ],
  "Ampliar figura": [
    "Enlarge model",
    "Ampliar modelo"
  ],
  "Elegí un proyecto": [
    "Choose a project",
    "Escolha um projeto"
  ],
  "Proyecto anterior": [
    "Previous project",
    "Projeto anterior"
  ],
  "Proyecto siguiente": [
    "Next project",
    "Próximo projeto"
  ],
  "Cerrar": [
    "Close",
    "Fechar"
  ],
  "Soy Bruno, de Buenos Aires. Me gusta aprender con otros y encontrar una forma simple de explicar algo difícil. Mis charlas favoritas arrancan con un «¿Se podrá hacer esto?» y terminan con la compu abierta.": [
    "I’m Bruno, from Buenos Aires. I like learning with other people and finding simple ways to explain difficult things. My favorite conversations start with “Could we do this?” and end with a laptop open.",
    "Sou o Bruno, de Buenos Aires. Gosto de aprender com outras pessoas e encontrar formas simples de explicar coisas difíceis. Minhas conversas favoritas começam com “Será que dá para fazer isso?” e terminam com o computador aberto."
  ],
  "Retrato de Bruno De Cruz en blanco y negro con partículas doradas": [
    "Black and white portrait of Bruno De Cruz with golden particles",
    "Retrato de Bruno De Cruz em preto e branco com partículas douradas"
  ],
  "Me intriga que dos personas puedan pedir lo mismo con palabras completamente distintas. En 2022, cuando arranqué como desarrollador web en Decreditos, trabajé en dos chatbots y empecé a preguntarme cómo enseñarle eso a una máquina.": [
    "I’m fascinated by how two people can ask for the same thing in completely different words. In 2022, when I started as a web developer at Decreditos, I worked on two chatbots and began wondering how to teach a machine to recognize that.",
    "Acho curioso como duas pessoas podem pedir a mesma coisa com palavras completamente diferentes. Em 2022, quando comecei como desenvolvedor web na Decreditos, trabalhei em dois chatbots e passei a me perguntar como ensinar isso a uma máquina."
  ],
  "Desde 2023 estudio": [
    "Since 2023, I’ve been studying",
    "Desde 2023, curso"
  ],
  "Ingeniería en Inteligencia Artificial en la Universidad de San Andrés": [
    "AI Engineering at Universidad de San Andrés",
    "Engenharia de Inteligência Artificial na Universidad de San Andrés"
  ],
  ". Una de las cosas que más disfruté de la facu fue ser ayudante. A veces creía que tenía clarísimo un tema hasta que alguien me pedía un ejemplo. Ahí era cuando más aprendía.": [
    ". One of my favorite parts of university was being a teaching assistant. Sometimes I thought I understood a topic perfectly until someone asked me for an example. That’s when I learned the most.",
    ". Uma das coisas de que mais gostei na faculdade foi ser monitor. Às vezes eu achava que entendia muito bem um assunto até alguém me pedir um exemplo. Era aí que eu mais aprendia."
  ],
  "Me gustan los proyectos que me hacen conectar cosas que aprendí por separado. Con mis compañeros combinamos visión por computadora y procesamiento del lenguaje natural (NLP) para intentar traducir al español videos en": [
    "I like projects that connect things I learned separately. My teammates and I combined computer vision and natural language processing (NLP) to explore how to translate videos into Spanish from",
    "Gosto de projetos que conectam coisas que aprendi separadamente. Com meus colegas, combinei visão computacional e processamento de linguagem natural (PLN) para tentar traduzir para o espanhol vídeos em"
  ],
  "Lengua de Señas Argentina": [
    "Argentine Sign Language",
    "Língua de Sinais Argentina"
  ],
  "Trabajo como": [
    "I work as a",
    "Trabalho como"
  ],
  "Data Scientist en Mercado Libre": [
    "Data Scientist at Mercado Libre",
    "cientista de dados no Mercado Livre"
  ],
  ", donde desarrollamos modelos para proteger millones de cuentas. Cuando pienso en cómo prevenir el fraude, me importa tanto detectar un acceso indebido como evitar que te frenemos una compra que sí hiciste vos.": [
    ", where we build models to protect millions of accounts. In fraud prevention, I care as much about detecting unauthorized access as I do about letting you complete a purchase you actually made.",
    ", onde desenvolvemos modelos para proteger milhões de contas. Na prevenção a fraudes, considero tão importante detectar um acesso indevido quanto evitar o bloqueio de uma compra legítima."
  ],
  "Hoy estoy construyendo": [
    "I’m also building",
    "Também estou desenvolvendo a"
  ],
  ", una plataforma que ayuda a las marcas a entender cuándo las recomiendan los asistentes de IA, cómo las describen y qué fuentes citan.": [
    ", a platform that helps brands understand when AI assistants recommend them, how they describe them and which sources they cite.",
    ", uma plataforma que ajuda as marcas a entender quando os assistentes de IA as recomendam, como as descrevem e quais fontes citam."
  ],
  "Escribime": [
    "Get in touch",
    "Fale comigo"
  ],
  "Volver arriba": [
    "Back to top",
    "Voltar ao topo"
  ],
  "Activá JavaScript para explorar los modelos tridimensionales.": [
    "Enable JavaScript to explore the 3D models.",
    "Ative o JavaScript para explorar os modelos 3D."
  ],
  "Control de vuelo · Bruno De Cruz": [
    "Flight control · Bruno De Cruz",
    "Controle de voo · Bruno De Cruz"
  ],
  "Cuando falla un rotor, el dron empieza a caer. ¿Cómo podemos reducir esa caída mientras recupera el control?": [
    "When a rotor fails, the drone starts to fall. How much altitude can we save while it regains control?",
    "Quando um rotor falha, o drone começa a cair. Como reduzir a queda enquanto ele recupera o controle?"
  ],
  "Proyectos": [
    "Projects",
    "Projetos"
  ],
  "Aprendizaje por refuerzo": [
    "Reinforcement learning",
    "Aprendizado por reforço"
  ],
  "Control": [
    "Flight",
    "Controle"
  ],
  "de vuelo": [
    "control",
    "de voo"
  ],
  "Ver arquitectura": [
    "View architecture",
    "Ver arquitetura"
  ],
  "Anterior": [
    "Previous",
    "Anterior"
  ],
  "Siguiente": [
    "Next",
    "Próximo"
  ],
  "Arquitectura": [
    "Architecture",
    "Arquitetura"
  ],
  "Corregir el empuje": [
    "Adjusting thrust",
    "Ajuste do empuxo"
  ],
  "El controlador de Chen calcula cuatro órdenes. Un Transformer las ajusta durante todo el vuelo. Si el dron sigue cayendo, una segunda política puede sumar empuje.": [
    "Chen’s controller calculates four motor commands. A Transformer adjusts them throughout the flight. If the drone keeps falling, a second policy can add thrust.",
    "O controlador de Chen calcula quatro comandos. Um Transformer os ajusta durante o voo. Se o drone continuar caindo, uma segunda política pode aumentar o empuxo."
  ],
  "Elegí una etapa para ver cómo funciona.": [
    "Select a stage to see how it works.",
    "Selecione uma etapa para ver como funciona."
  ],
  "Etapa anterior": [
    "Previous stage",
    "Etapa anterior"
  ],
  "Etapa siguiente": [
    "Next stage",
    "Próxima etapa"
  ],
  "El proyecto": [
    "The project",
    "O projeto"
  ],
  "Cuándo intervenir": [
    "When to intervene",
    "Quando intervir"
  ],
  "Si el dron está por debajo de su objetivo, una sola medición de altura dice poco. Podría seguir cayendo o estar en plena recuperación. Por eso le dimos al corrector cuatro lecturas de los últimos 200 milisegundos.": [
    "A single altitude reading tells us little when a drone is below its target. It could still be falling or already climbing back. We gave the controller four readings from the last 200 milliseconds.",
    "Uma única medição de altura diz pouco quando o drone está abaixo da meta. Ele pode estar caindo ou já se recuperando. Por isso, fornecemos ao corretor quatro leituras dos últimos 200 milissegundos."
  ],
  "Mi aporte": [
    "My contribution",
    "Minha contribuição"
  ],
  "Trabajé con Andrés Bravo y Joaquín Cadeiras en el simulador. Integré el controlador de referencia y comparé redes para corregir sus órdenes. Probamos cuatro maniobras, desde sostener la posición hasta descender con la falla en curso.": [
    "I worked on the simulator with Andrés Bravo and Joaquín Cadeiras. I integrated the baseline controller and compared neural networks for adjusting its commands. We tested four maneuvers, from hovering to descending during a failure.",
    "Trabalhei no simulador com Andrés Bravo e Joaquín Cadeiras. Integrei o controlador de referência e comparei redes para corrigir seus comandos. Testamos quatro manobras, desde manter a posição até descer durante a falha."
  ],
  "10,2 cm menos de caída": [
    "10.2 cm less altitude loss",
    "10,2 cm a menos de queda"
  ],
  "En los 976 vuelos con cinco segundos de registro para las siete variantes, la caída máxima media pasó de 54,8 cm con Chen a 46,5 cm con el Transformer y 44,6 cm con el sistema completo. Son resultados de simulación.": [
    "We compared 976 flights with five seconds of data for all seven variants. Mean peak altitude loss fell from 54.8 cm with Chen to 46.5 cm with the Transformer and 44.6 cm with the full system. These results come from simulation.",
    "Comparamos 976 voos com cinco segundos de dados para as sete variantes. A perda máxima média de altitude caiu de 54,8 cm com Chen para 46,5 cm com o Transformer e 44,6 cm com o sistema completo. Os resultados são de simulação."
  ],
  "Los primeros cuatro segundos": [
    "The first four seconds",
    "Os primeiros quatro segundos"
  ],
  "El objetivo era sostener 3 m. A los 1,415 s un rotor perdió el 70 % de su empuje.": [
    "The target altitude was 3 m. At 1.415 s, one rotor lost 70% of its thrust.",
    "A meta era manter 3 m de altura. Aos 1,415 s, um rotor perdeu 70% do empuxo."
  ],
  "Un vuelo de la simulación con Chen y el Transformer. La curva muestra la altura registrada cada 20 ms.": [
    "One simulated flight using Chen and the Transformer. The curve shows altitude sampled every 20 ms.",
    "Um voo simulado com Chen e o Transformer. A curva mostra a altitude registrada a cada 20 ms."
  ],
  "Siguiente proyecto": [
    "Next project",
    "Próximo projeto"
  ],
  "Detección de anomalías": [
    "Anomaly detection",
    "Detecção de anomalias"
  ],
  "Detección de anomalías · Bruno De Cruz": [
    "Anomaly detection · Bruno De Cruz",
    "Detecção de anomalias · Bruno De Cruz"
  ],
  "Una hélice dañada cambia la vibración del dron. Usamos esa señal para estimar cuánto material falta y cómo se reparte el daño entre las dos palas.": [
    "Propeller damage changes how a drone vibrates. We use that signal to estimate how much material is missing and how the damage is distributed across both blades.",
    "Danos na hélice alteram a vibração do drone. Usamos esse sinal para estimar quanto material falta e como o dano se distribui entre as duas pás."
  ],
  "Procesamiento de señales": [
    "Signal processing",
    "Processamento de sinais"
  ],
  "Detección de": [
    "Anomaly",
    "Detecção de"
  ],
  "anomalías": [
    "detection",
    "anomalias"
  ],
  "Dos vistas de una señal": [
    "Two views of one signal",
    "Duas visões do mesmo sinal"
  ],
  "Una red busca cambios en el tiempo y otra compara las frecuencias. Sus salidas se unen antes de estimar el daño en milímetros.": [
    "One network detects changes over time and another compares frequencies. We combine their outputs to estimate damage in millimeters.",
    "Uma rede detecta mudanças ao longo do tempo e outra compara frequências. Combinamos as saídas para estimar o dano em milímetros."
  ],
  "El daño y su huella": [
    "How damage changes vibration",
    "A assinatura do dano"
  ],
  "Si una hélice pierde 20 mm de material, las dos palas podrían haber perdido 10 mm cada una. También podría faltar todo de un solo lado. El total coincide, pero el desequilibrio cambia.": [
    "If a propeller loses 20 mm of material, each blade might have lost 10 mm. All 20 mm could also be missing from one side. The total is the same, but the imbalance changes.",
    "Se uma hélice perde 20 mm de material, cada pá pode ter perdido 10 mm. Os 20 mm também podem ter saído de um único lado. O total é o mesmo, mas o desequilíbrio muda."
  ],
  "Con Joaquín Cadeiras trabajé en el procesamiento de los registros, el entrenamiento de las redes convolucionales y la comparación de arquitecturas. Alineamos las ventanas de ambas ramas para que describieran el mismo tramo de vuelo.": [
    "Joaquín Cadeiras and I processed the recordings, trained convolutional networks and compared architectures. We aligned the windows from both branches so they described the same flight segment.",
    "Com Joaquín Cadeiras, processei os registros, treinei redes convolucionais e comparei arquiteturas. Alinhamos as janelas dos dois ramos para que descrevessem o mesmo trecho de voo."
  ],
  "Dos medidas en lugar de una": [
    "Measuring loss and imbalance",
    "Perda e desequilíbrio"
  ],
  "La red aprendió a estimar el recorte total y la diferencia entre palas. Presentamos el trabajo en el SCIAA 2025 y recibimos una mención especial por el póster.": [
    "The network learned to estimate total material loss and the difference between blades. We presented the work at SCIAA 2025, where our poster received a special mention.",
    "A rede aprendeu a estimar o corte total e a diferença entre as pás. Apresentamos o trabalho no SCIAA 2025 e recebemos uma menção honrosa pelo pôster."
  ],
  "Publicaciones en LinkedIn": [
    "LinkedIn posts",
    "Publicações no LinkedIn"
  ],
  "Una ventana de vibración": [
    "A window of vibration data",
    "Uma janela de vibração"
  ],
  "Compará la aceleración en el eje Y en dos registros del conjunto de vuelos.": [
    "Compare Y-axis acceleration in two flight recordings.",
    "Compare a aceleração no eixo Y em dois registros de voo."
  ],
  "Dos fragmentos de 256 muestras en la misma escala. Las etiquetas indican el recorte conocido en cada pala. La amplitud por sí sola no identifica el daño.": [
    "Two 256-sample segments on the same scale. The labels show the known cut length on each blade. Amplitude alone cannot identify damage.",
    "Dois trechos de 256 amostras na mesma escala. Os rótulos indicam o corte conhecido em cada pá. A amplitude por si só não identifica o dano."
  ],
  "Lengua de señas": [
    "Sign language",
    "Língua de sinais"
  ],
  "Lengua de señas · Bruno De Cruz": [
    "Sign language · Bruno De Cruz",
    "Língua de sinais · Bruno De Cruz"
  ],
  "¿Qué cambia cuando pasamos de reconocer una seña aislada a traducir una frase completa de Lengua de Señas Argentina al español?": [
    "What changes when we go from recognizing a single sign to translating a full sentence from Argentine Sign Language into Spanish?",
    "O que muda ao passar do reconhecimento de um sinal isolado à tradução de uma frase inteira da Língua de Sinais Argentina para o espanhol?"
  ],
  "Visión por computadora": [
    "Computer vision",
    "Visão computacional"
  ],
  "Lengua": [
    "Sign",
    "Língua"
  ],
  "de señas": [
    "language",
    "de sinais"
  ],
  "Del movimiento al texto": [
    "From motion to text",
    "Do movimento ao texto"
  ],
  "Para una seña aislada elegimos una clase entre 64. Para una frase, el modelo necesita interpretar el video entero y generar una secuencia de palabras.": [
    "For a single sign, we choose one of 64 classes. For a sentence, the model needs to interpret the whole video and generate a sequence of words.",
    "Para um sinal isolado, escolhemos uma entre 64 classes. Para uma frase, o modelo precisa interpretar o vídeo inteiro e gerar uma sequência de palavras."
  ],
  "Tarea de visión": [
    "Vision task",
    "Tarefa de visão"
  ],
  "Señas aisladas": [
    "Isolated signs",
    "Sinais isolados"
  ],
  "Frases completas": [
    "Full sentences",
    "Frases completas"
  ],
  "Una seña, una frase": [
    "From a sign to a sentence",
    "Do sinal à frase"
  ],
  "La misma seña puede durar más o menos según quién la haga. En lugar de comparar imágenes completas, seguimos cómo se mueven las manos a lo largo del video.": [
    "The same sign can take more or less time depending on who signs it. We tracked hand movements throughout each video instead of comparing whole images.",
    "A duração de um sinal varia de pessoa para pessoa. Acompanhamos o movimento das mãos ao longo do vídeo em vez de comparar imagens inteiras."
  ],
  "Con Andrés Bravo y Joaquín Cadeiras estudiamos las dos tareas. Exploré los clips de LSA-T, su duración y la frecuencia de las frases. Muchas aparecían pocas veces, lo que limitaba los ejemplos que el modelo podía usar para aprender.": [
    "I studied both tasks with Andrés Bravo and Joaquín Cadeiras. I explored LSA-T clips, their length and how often each sentence appeared. Many sentences were rare, leaving few examples for the model to learn from.",
    "Estudei as duas tarefas com Andrés Bravo e Joaquín Cadeiras. Analisei os vídeos do LSA-T, a duração e a frequência das frases. Muitas se repetiam pouco, o que limitava os exemplos disponíveis para treinar o modelo."
  ],
  "Qué pudimos reconocer": [
    "What the models recognized",
    "O que os modelos reconheceram"
  ],
  "En LSA64 informamos un 93,6 % de aciertos en validación para señas aisladas. En LSA-T, el Transformer acertó cerca del 27 % de los tokens de las frases. La traducción continua quedó como problema abierto.": [
    "On LSA64, we reported 93.6% validation accuracy for isolated signs. On LSA-T, the Transformer correctly predicted about 27% of sentence tokens. Continuous translation remains an open problem.",
    "No LSA64, registramos 93,6% de acerto na validação de sinais isolados. No LSA-T, o Transformer acertou cerca de 27% dos tokens das frases. A tradução contínua continua em aberto."
  ],
  "Cómo aprendió el clasificador": [
    "How the classifier learned",
    "Como o classificador aprendeu"
  ],
  "Recorré las 100 épocas de entrenamiento y observá el porcentaje de aciertos sobre los 634 videos de validación.": [
    "Explore 100 training epochs and see accuracy across the 634 validation videos.",
    "Percorra as 100 épocas de treinamento e veja a taxa de acerto nos 634 vídeos de validação."
  ],
  "Registro del cuaderno LSA64. Esta ejecución llegó al 93,85 %. El informe del equipo consigna 93,6 % y es la cifra que usamos en el resumen.": [
    "Logs from the LSA64 notebook. This run reached 93.85%. The team report gives 93.6%, which we use in the summary.",
    "Dados do notebook LSA64. Esta execução chegou a 93,85%. O relatório do grupo registra 93,6%, valor usado no resumo."
  ],
  "Cuando la pelota desaparece del seguimiento, ¿quién la tiene? Estimamos la posesión cuadro a cuadro en un partido entre Barcelona y Athletic.": [
    "Who has possession when the ball drops out of the tracking data? We estimated possession frame by frame in a match between Barcelona and Athletic Club.",
    "Quem está com a bola quando ela some dos dados de rastreamento? Estimamos a posse quadro a quadro em um jogo entre Barcelona e Athletic Club."
  ],
  "Aprendizaje automático · Fútbol": [
    "Machine learning · Football",
    "Machine learning · Futebol"
  ],
  "Seguir la posesión": [
    "Tracking possession",
    "Acompanhando a posse"
  ],
  "Un modelo de árboles y una red temporal leen las mismas jugadas. Después, Viterbi compara secuencias enteras para evitar cambios de posesión improbables.": [
    "A tree-based model and a temporal network read the same plays. Viterbi then compares entire sequences to rule out unlikely changes of possession.",
    "Um modelo baseado em árvores e uma rede temporal analisam as mesmas jogadas. Depois, o algoritmo de Viterbi compara sequências inteiras para evitar trocas de posse improváveis."
  ],
  "Cuando falta la pelota": [
    "When the ball goes missing",
    "Quando a bola desaparece"
  ],
  "El jugador más cercano no siempre tiene el control. En un pase, el balón se puede alejar de su equipo sin que el rival lo recupere. Por eso usamos también las distancias, las velocidades y el movimiento colectivo.": [
    "The closest player may not be in control. During a pass, the ball can move away from a team without the opposition winning it. We also used distances, velocities and collective movement.",
    "O jogador mais próximo nem sempre controla a bola. Em um passe, ela pode se afastar do time sem que o adversário recupere a posse. Por isso, usamos também distâncias, velocidades e movimentos coletivos."
  ],
  "Desarrollé e integré la versión híbrida del equipo, empaqueté los pesos y preparé la inferencia en CPU. Para entrenarla usamos cinco partidos de desarrollo de DFL y tres de Metrica.": [
    "I built and integrated our hybrid model, packaged its weights and prepared it for CPU inference. We trained it on five DFL development matches and three from Metrica.",
    "Desenvolvi e integrei o modelo híbrido da equipe, empacotei os pesos e preparei a inferência em CPU. Usamos cinco partidas de desenvolvimento da DFL e três da Metrica para o treinamento."
  ],
  "199.319 cuadros": [
    "199,319 frames",
    "199.319 quadros"
  ],
  "Para cada cuadro elegimos entre local, visitante o juego detenido. Los intervalos fuera de los dos tiempos llevan una etiqueta aparte. Los 199.319 cuadros miden el alcance del trabajo, no el porcentaje de aciertos.": [
    "We labeled each frame as home possession, away possession or a stoppage. Intervals outside the two halves have a separate label. The 199,319 frames measure the size of the analysis, not its accuracy.",
    "Classificamos cada quadro como posse do mandante, posse do visitante ou jogo parado. Os intervalos fora dos dois tempos têm uma categoria própria. Os 199.319 quadros indicam o volume da análise, não a taxa de acerto."
  ],
  "Ver el desafío": [
    "View challenge",
    "Ver desafio"
  ],
  "Una decisión cuadro a cuadro": [
    "One decision per frame",
    "Uma decisão por quadro"
  ],
  "En el cuadro 7, el local es la opción más probable si miramos ese instante solo. ¿Qué cambia al considerar la secuencia?": [
    "At frame 7, the home team is the most likely choice if we look at that instant alone. What changes when we consider the sequence?",
    "No quadro 7, a equipe da casa é a opção mais provável se olharmos só aquele instante. O que muda ao considerar a sequência?"
  ],
  "Prueba sintética del repositorio, con 120 cuadros. Viterbi mantuvo «juego detenido» en toda esta secuencia. No es una jugada del partido.": [
    "In this 120-frame synthetic test from the repository, Viterbi kept play stopped throughout. The example uses simulated data, separate from the match.",
    "Neste teste sintético de 120 quadros do repositório, Viterbi manteve o jogo parado durante toda a sequência. É um exemplo simulado, separado da partida."
  ],
  "¿Cuánta agua puede faltar si agregamos trigo entre dos cultivos de verano? Comparamos rotaciones con datos meteorológicos de la NASA y suelos de Pergamino.": [
    "How much water might be missing if we add wheat between two summer crops? We compared rotations using NASA weather data and soils from Pergamino.",
    "Quanta água pode faltar se plantarmos trigo entre duas culturas de verão? Comparamos rotações com dados meteorológicos da NASA e solos de Pergamino."
  ],
  "El agua de un día al otro": [
    "Tracking water day by day",
    "Água dia após dia"
  ],
  "El simulador calcula cuánta agua entra, cuánta consume el cultivo y cuánta queda en el suelo. Al cambiar de campaña, conserva la reserva del día anterior.": [
    "The simulator tracks water entering the soil, crop consumption and remaining reserves. Each new season starts with the water left at the end of the previous day.",
    "O simulador calcula a entrada de água, o consumo da cultura e a reserva no solo. Ao iniciar uma nova safra, mantém o saldo do dia anterior."
  ],
  "Tres rotaciones bajo la misma lluvia": [
    "Three rotations under the same rain",
    "Três rotações sob a mesma chuva"
  ],
  "Dos rotaciones pueden recibir la misma lluvia y llegar a la siembra con reservas distintas. Para compararlas repetimos el mismo período meteorológico con tres secuencias de cultivos.": [
    "Two rotations can receive the same rainfall and still start planting with different water reserves. To compare them, we ran three crop sequences through the same weather period.",
    "Duas rotações podem receber a mesma chuva e chegar ao plantio com reservas diferentes. Para compará-las, repetimos o mesmo período meteorológico com três sequências de culturas."
  ],
  "Desarrollé modelos de humedad y escenarios de rotación con el equipo de Cropilot. Integré información de NASA POWER y estimaciones del suelo. También trabajé en cómo consultar los resultados desde el producto.": [
    "I developed soil moisture models and rotation scenarios with the Cropilot team. I combined NASA POWER data with soil estimates and helped make the results accessible in the product.",
    "Com a equipe do Cropilot, desenvolvi modelos de umidade e cenários de rotação. Integrei dados da NASA POWER e estimativas de solo. Também trabalhei na consulta dos resultados no produto."
  ],
  "1.170 simulaciones históricas": [
    "1,170 historical simulations",
    "1.170 simulações históricas"
  ],
  "Combinamos 702 escenarios de suelo y agua inicial con 468 variantes adicionales de fechas de siembra. Los períodos se superponen. Los resultados permiten explorar hipótesis y queda pendiente la validación en campo.": [
    "We combined 702 soil and initial water scenarios with 468 additional planting date variants. The periods overlap. The results support exploratory hypotheses and still need field validation.",
    "Combinamos 702 cenários de solo e água inicial com 468 variantes de datas de plantio. Os períodos se sobrepõem. Os resultados ajudam a explorar hipóteses e ainda precisam de validação em campo."
  ],
  "Modelo y escenarios en GitHub": [
    "Model and scenarios on GitHub",
    "Modelo e cenários no GitHub"
  ],
  "Tres rotaciones en Pergamino": [
    "Three rotations in Pergamino",
    "Três rotações em Pergamino"
  ],
  "Elegí un período de tres campañas. Las barras muestran cuántos milímetros de demanda de agua del cultivo quedaron sin cubrir.": [
    "Choose three growing seasons. The bars show unmet crop water demand in millimeters.",
    "Escolha um período de três safras. As barras mostram quantos milímetros da demanda de água da cultura ficaram sem atendimento."
  ],
  "39 períodos históricos con 1 m de suelo, 50 % de agua inicial y siembras sin desplazamiento. Un déficit menor no garantiza mayor rendimiento.": [
    "The 39 historical periods assume 1 m of soil, 50% initial water and unchanged planting dates. A smaller deficit does not guarantee higher yields.",
    "Os 39 períodos históricos consideram 1 m de solo, 50% de água inicial e datas de plantio sem deslocamento. Um déficit menor não garante produtividade maior."
  ],
  "Control de vuelo": [
    "Flight control",
    "Controle de voo"
  ],
  "Inicio": [
    "Home",
    "Início"
  ],
  "Figura de partículas": [
    "Particle cloud",
    "Nuvem de partículas"
  ],
  "Cuadricóptero": [
    "Quadcopter",
    "Quadricóptero"
  ],
  "Control<br>de vuelo": [
    "Flight<br>control",
    "Controle<br>de voo"
  ],
  "10,2 cm": [
    "10.2 cm",
    "10,2 cm"
  ],
  "menos de caída máxima media en 976 vuelos simulados": [
    "less peak altitude loss on average across 976 simulated flights",
    "a menos de queda máxima média em 976 voos simulados"
  ],
  "Anomalías": [
    "Anomalies",
    "Anomalias"
  ],
  "Vibraciones": [
    "Vibrations",
    "Vibrações"
  ],
  "Detección de<br>anomalías": [
    "Anomaly<br>detection",
    "Detecção de<br>anomalias"
  ],
  "Mención especial al póster destacado · 2025": [
    "Special mention for our poster · 2025",
    "Menção honrosa pelo pôster · 2025"
  ],
  "Señas": [
    "Signs",
    "Sinais"
  ],
  "Mano y puntos clave": [
    "Hand landmarks",
    "Pontos da mão"
  ],
  "Lengua<br>de señas": [
    "Sign<br>language",
    "Língua<br>de sinais"
  ],
  "93,6 %": [
    "93.6%",
    "93,6%"
  ],
  "de aciertos al validar señas aisladas en LSA64": [
    "validation accuracy for isolated signs on LSA64",
    "de acerto na validação de sinais isolados no LSA64"
  ],
  "Pelota de fútbol": [
    "Football",
    "Bola de futebol"
  ],
  "199.319": [
    "199,319",
    "199.319"
  ],
  "cuadros de video analizados": [
    "video frames analyzed",
    "quadros de vídeo analisados"
  ],
  "Tierra y órbita": [
    "Earth and orbit",
    "Terra e órbita"
  ],
  "1.170": [
    "1,170",
    "1.170"
  ],
  "simulaciones históricas para tres rotaciones de cultivos": [
    "historical simulations of three crop rotations",
    "simulações históricas de três rotações de culturas"
  ],
  "Arrastrá para girar": [
    "Drag to rotate",
    "Arraste para girar"
  ],
  "Ver proyecto": [
    "View project",
    "Ver projeto"
  ],
  "Explorar la figura": [
    "Explore the model",
    "Explorar o modelo"
  ],
  "Explorar en 3D": [
    "Explore in 3D",
    "Explorar em 3D"
  ],
  "Tocá para explorar": [
    "Tap to explore",
    "Toque para explorar"
  ],
  "Volver a la orientación inicial": [
    "Reset orientation",
    "Restaurar orientação"
  ],
  "Ver": [
    "View",
    "Ver"
  ],
  "Explorar proyectos": [
    "Explore projects",
    "Explorar projetos"
  ],
  "Girar": [
    "Rotate",
    "Girar"
  ],
  "o tocar para volver a la orientación inicial": [
    "or tap to reset orientation",
    "ou toque para restaurar a orientação"
  ],
  "Ver proyectos": [
    "View projects",
    "Ver projetos"
  ],
  "Volver al portfolio": [
    "Back to portfolio",
    "Voltar ao portfólio"
  ],
  "IA y ciencia de datos": [
    "AI and data science",
    "IA e ciência de dados"
  ],
  "Copiar email": [
    "Copy email",
    "Copiar e-mail"
  ],
  "Email copiado": [
    "Email copied",
    "E-mail copiado"
  ],
  "Seleccioná el email para copiar": [
    "Select the email to copy",
    "Selecione o e-mail para copiar"
  ],
  "Época 1": [
    "Epoch 1",
    "Época 1"
  ],
  "Época 100": [
    "Epoch 100",
    "Época 100"
  ],
  "Tiempo de vuelo": [
    "Flight time",
    "Tempo de voo"
  ],
  "Época de entrenamiento": [
    "Training epoch",
    "Época de treinamento"
  ],
  "Época": [
    "Epoch",
    "Época"
  ],
  "Sin daño": [
    "Undamaged",
    "Sem dano"
  ],
  "10 mm por pala": [
    "10 mm per blade",
    "10 mm por pá"
  ],
  "Valor eficaz": [
    "Root mean square",
    "Valor eficaz"
  ],
  "Muestra 1": [
    "Sample 1",
    "Amostra 1"
  ],
  "Muestra 256": [
    "Sample 256",
    "Amostra 256"
  ],
  "Maíz · Soja · Soja": [
    "Corn · Soy · Soy",
    "Milho · Soja · Soja"
  ],
  "Maíz · Trigo y soja · Soja": [
    "Corn · Wheat and soy · Soy",
    "Milho · Trigo e soja · Soja"
  ],
  "Maíz · Soja · Maíz": [
    "Corn · Soy · Corn",
    "Milho · Soja · Milho"
  ],
  "Local": [
    "Home",
    "Mandante"
  ],
  "Visitante": [
    "Away",
    "Visitante"
  ],
  "Juego detenido": [
    "Play stopped",
    "Jogo parado"
  ],
  "Período histórico": [
    "Historical period",
    "Período histórico"
  ],
  "Cuadro de video": [
    "Video frame",
    "Quadro do vídeo"
  ],
  "Cuadro 1": [
    "Frame 1",
    "Quadro 1"
  ],
  "Cuadro 120": [
    "Frame 120",
    "Quadro 120"
  ],
  "Cuadro": [
    "Frame",
    "Quadro"
  ],
  "de 120": [
    "of 120",
    "de 120"
  ],
  "Jun.": [
    "Jun",
    "Jun."
  ],
  "— May.": [
    "— May",
    "— Mai."
  ],
  "Idioma": [
    "Language",
    "Idioma"
  ],
  "Estudio Ingeniería en IA en UdeSA. Me interesa cómo las máquinas interpretan señales, gestos y movimiento.": [
    "I study AI Engineering at UdeSA. I’m interested in how machines interpret signals, gestures and motion.",
    "Estudo Engenharia de IA na UdeSA. Quero entender como as máquinas interpretam sinais, gestos e movimentos."
  ],
  "Simulamos la falla de un rotor y entrenamos una red para que el dron pierda menos altura mientras recupera el control.": [
    "We simulated rotor failure and trained a network to reduce altitude loss while a drone regains control.",
    "Simulamos a falha de um rotor e treinamos uma rede para reduzir a perda de altitude enquanto o drone recupera o controle."
  ],
  "¿Se puede medir el daño de una hélice por cómo vibra? Entrenamos una red para estimar cuánto material perdió y cómo se distribuye el daño.": [
    "Can vibrations reveal propeller damage? We trained a network to estimate material loss and its distribution across both blades.",
    "É possível medir danos em uma hélice pela vibração? Treinamos uma rede para estimar a perda de material e a distribuição dos danos."
  ],
  "Estudiamos cómo reconocer señas aisladas en videos de Lengua de Señas Argentina y cómo traducir frases al español.": [
    "We studied how to recognize isolated signs in Argentine Sign Language videos and translate sentences into Spanish.",
    "Estudamos como reconhecer sinais isolados em vídeos de Língua de Sinais Argentina e traduzir frases para o espanhol."
  ],
  "Cuando la pelota sale de vista, ¿quién la tiene? Estimamos la posesión a partir de los movimientos de los jugadores del Barcelona y el Athletic.": [
    "We used player movement in a Barcelona vs. Athletic Club match to estimate possession when ball tracking was missing.",
    "Usamos o movimento dos jogadores do Barcelona e do Athletic Club para estimar a posse quando a bola sumia do rastreamento."
  ],
  "¿En qué etapa de un cultivo puede faltar agua? Con datos de la NASA y de suelos locales, comparamos rotaciones y fechas de siembra en Pergamino.": [
    "When might crops run short of water? We compared rotations and planting dates in Pergamino using NASA and local soil data.",
    "Quando pode faltar água para a lavoura? Usamos dados da NASA e de solos locais para comparar rotações e datas de plantio em Pergamino."
  ]
};
  function t(value) {
    if (index < 0 || !value) return value;
    const key = value.trim();
    return Object.hasOwn(translations, key) ? value.replace(key, () => translations[key][index]) : value;
  }
  if (code !== 'es') {
    document.title = t(document.title);
    const description = document.querySelector('meta[name=description]');
    description.content = t(description.content);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.parentElement.closest('script,style,svg,canvas')) node.nodeValue = t(node.nodeValue);
    }
    for (const attr of ['aria-label', 'title']) {
      for (const el of document.querySelectorAll('['+attr+']')) el.setAttribute(attr, t(el.getAttribute(attr)));
    }
  }
  const picker = document.createElement('select');
  picker.id = 'language';
  picker.setAttribute('aria-label',t('Idioma'));
  for (const [value, label] of Object.entries({es:'ES',en:'EN',pt:'PT'})) {
    picker.add(new Option(label, value, code === value, code === value));
  }
  document.querySelector('header nav').append(picker);
  picker.onchange = () => {
    const url = new URL(location.href);
    url.searchParams.set('lang', picker.value);
    location.assign(url);
  };
  const suffix = '?lang=' + code;
  for (const a of document.querySelectorAll('a[href*=".html"]')) {
    const u = new URL(a.href);
    if (u.origin === location.origin) {
      u.searchParams.set('lang', code);
      a.href = u.href;
    }
  }
  return {t, code, index, suffix};
})();
