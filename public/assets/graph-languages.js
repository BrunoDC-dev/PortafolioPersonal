// Each entry follows the corresponding stage in casos.js.
function translateGraphs(graphs, index) {
  if (index < 0) return;
  const translations = {
  "1": {
    "name": [
      "Flight control system",
      "Sistema de controle de voo"
    ],
    "nodes": [
      [
        [
          "State",
          "Flight and target",
          "The simulator records the drone’s motion and target. These readings drive the commands, corrections and alarms."
        ],
        [
          "Estado",
          "Voo e meta",
          "O simulador registra o movimento do drone e sua meta. As leituras alimentam os comandos, a correção e os alarmes."
        ]
      ],
      [
        [
          "Chen",
          "400 Hz",
          "The baseline network keeps its original weights and computes thrust for each of the four motors 400 times per second."
        ],
        [
          "Chen",
          "400 Hz",
          "A rede de referência mantém os pesos originais e calcula o empuxo dos quatro motores 400 vezes por segundo."
        ]
      ],
      [
        [
          "History",
          "4 × 21 values",
          "Four readings span 200 ms. Each contains 21 signals about movement, targets, speed and motor commands."
        ],
        [
          "Histórico",
          "4 × 21 valores",
          "Usamos quatro leituras em 200 ms. Cada uma contém 21 sinais de movimento, meta, velocidade e comandos dos motores."
        ]
      ],
      [
        [
          "Transformer",
          "50 Hz",
          "Trained with PPO, the controller compares the four readings and returns a single adjustment every 20 ms without retraining in flight."
        ],
        [
          "Transformer",
          "50 Hz",
          "Treinado com PPO, o corretor compara as quatro leituras e fornece um ajuste a cada 20 ms, sem novo treinamento em voo."
        ]
      ],
      [
        [
          "Adjustment",
          "4 commands",
          "The same factor scales all four Chen commands, preserving their ratios before each motor is capped."
        ],
        [
          "Ajuste",
          "4 comandos",
          "Aplicamos o mesmo fator aos quatro comandos de Chen, preservando suas proporções antes de limitar cada motor."
        ]
      ],
      [
        [
          "Q alarm",
          "Every 10 ms",
          "Trained on flight recordings, the alarm checks expected and measured thrust, altitude, vertical speed and rotation."
        ],
        [
          "Alarme Q",
          "A cada 10 ms",
          "Treinado com voos gravados, o alarme observa o empuxo esperado e medido, a altura, a velocidade vertical e a rotação."
        ]
      ],
      [
        [
          "Selector",
          "Every 20 ms",
          "After an alarm the selector can wait or enable assistance. If flight continues, a fallback enables it 300 ms after the first opportunity."
        ],
        [
          "Seletor",
          "A cada 20 ms",
          "Após o alerta, o seletor decide se espera ou ativa a assistência. Se o voo continuar, uma regra de reserva a ativa 300 ms após a primeira oportunidade."
        ]
      ],
      [
        [
          "SAC policy",
          "Every 60 ms",
          "Once active, the policy uses 16 signals to decide how much thrust to add. It can reduce assistance to zero."
        ],
        [
          "Política SAC",
          "A cada 60 ms",
          "Quando ativa, a política avalia 16 sinais e decide quanto empuxo acrescentar. Pode reduzir a ajuda a zero."
        ]
      ],
      [
        [
          "Allocation",
          "With limits",
          "Extra thrust goes to motors with capacity remaining, respecting each motor’s limit."
        ],
        [
          "Distribuição",
          "Com limites",
          "O empuxo extra vai para os motores com margem disponível, respeitando o limite de cada um."
        ]
      ],
      [
        [
          "Motors",
          "4 outputs",
          "The simulator applies the four commands. The resulting position, speed and orientation feed the next control cycle."
        ],
        [
          "Motores",
          "4 saídas",
          "O simulador aplica os quatro comandos. A posição, a velocidade e a orientação resultantes alimentam o próximo ciclo de controle."
        ]
      ]
    ]
  },
  "2": {
    "name": [
      "Two-branch convolutional network",
      "Rede convolucional de dois ramos"
    ],
    "nodes": [
      [
        [
          "Sensors",
          "6 × 256",
          "We align six inertial channels of 256 samples. Both inputs must describe the same flight segment with the same damage labels."
        ],
        [
          "Sensores",
          "6 × 256",
          "Alinhamos seis canais inerciais de 256 amostras. As duas entradas devem representar o mesmo trecho de voo e os mesmos rótulos de dano."
        ]
      ],
      [
        [
          "Time",
          "6 channels",
          "The first branch preserves sample order. Its filters learn local vibration patterns over time."
        ],
        [
          "Tempo",
          "6 canais",
          "O primeiro ramo mantém a ordem das amostras. Os filtros aprendem padrões locais de vibração ao longo do tempo."
        ]
      ],
      [
        [
          "1D CNN",
          "16 → 32",
          "Two size-3 convolutions produce 16 then 32 channels. Adaptive average pooling reduces each to 16 positions."
        ],
        [
          "CNN 1D",
          "16 → 32",
          "Duas convoluções de tamanho 3 produzem 16 e depois 32 canais. A média adaptativa resume cada canal em 16 posições."
        ]
      ],
      [
        [
          "Projection",
          "64 values",
          "We flatten 32 series of 16 positions. A linear layer maps the 512 inputs to 64 temporal features."
        ],
        [
          "Projeção",
          "64 valores",
          "Colocamos as 32 séries de 16 posições em um vetor. Uma camada linear reduz as 512 entradas a 64 características temporais."
        ]
      ],
      [
        [
          "Frequency",
          "16 × 10",
          "The second branch represents energy by frequency band and time window on a 16 by 10 map."
        ],
        [
          "Frequência",
          "16 × 10",
          "O segundo ramo representa a energia por faixa de frequência e janela temporal em um mapa de 16 por 10."
        ]
      ],
      [
        [
          "2D CNN",
          "8 → 16",
          "Two 3 × 3 convolutions find local patterns in the energy map. The 8 and 16 channels describe how bands change over time."
        ],
        [
          "CNN 2D",
          "8 → 16",
          "Duas convoluções de 3 × 3 detectam padrões locais no mapa de energia. Os 8 e 16 canais descrevem a variação das faixas no tempo."
        ]
      ],
      [
        [
          "Projection",
          "64 values",
          "We flatten the spectral maps and project them onto 64 values. Both branches now contribute the same number of features."
        ],
        [
          "Projeção",
          "64 valores",
          "Os mapas espectrais são convertidos em um vetor de 64 valores. Assim, os dois ramos contribuem com o mesmo número de características."
        ]
      ],
      [
        [
          "Fusion",
          "64 + 64",
          "We concatenate the vectors. In the two-output experiment, layers of 64, 32, 16 and 8 units reduce the 128 inputs."
        ],
        [
          "Fusão",
          "64 + 64",
          "Concatenamos os vetores. No experimento com duas saídas, camadas de 64, 32, 16 e 8 unidades reduzem as 128 entradas."
        ]
      ],
      [
        [
          "Damage",
          "2 outputs",
          "The last layer estimates total material loss and the difference between blades in millimeters. This distinguishes symmetric damage from damage on one side."
        ],
        [
          "Dano",
          "2 saídas",
          "A última camada estima o corte total e a diferença entre as pás em milímetros. Isso distingue danos simétricos de danos de um lado só."
        ]
      ]
    ]
  },
  "3": {
    "name": [
      "LSA64 isolated sign recognition",
      "LSA64, reconhecimento de sinais isolados"
    ],
    "nodes": [
      [
        [
          "Hands",
          "21 points each",
          "MediaPipe extracts 21 points per hand with three coordinates each. We fill missing detections and normalize both hands’ positions."
        ],
        [
          "Mãos",
          "21 pontos cada",
          "O MediaPipe extrai 21 pontos por mão, cada um com três coordenadas. Corrigimos as detecções ausentes e normalizamos as posições."
        ]
      ],
      [
        [
          "1D CNN",
          "64 → 128",
          "Two size-3 convolutions extract short movements. They produce 64 then 128 channels, using normalization and ReLU."
        ],
        [
          "CNN 1D",
          "64 → 128",
          "Duas convoluções de tamanho 3 extraem movimentos breves. Elas produzem 64 e depois 128 canais, com normalização e ReLU."
        ]
      ],
      [
        [
          "MaxPool",
          "Stride 2",
          "We keep the maximum per channel for each pair of time steps, shortening the sequence before the recurrent layers."
        ],
        [
          "MaxPool",
          "Passo 2",
          "Mantemos o maior valor por canal para cada par de instantes. A sequência fica mais curta antes das camadas recorrentes."
        ]
      ],
      [
        [
          "BiGRU",
          "2 layers",
          "Two recurrent layers read the video in both directions. Combining 128 units per direction yields 256 values per step."
        ],
        [
          "BiGRU",
          "2 camadas",
          "Duas camadas recorrentes percorrem o vídeo nos dois sentidos. Com 128 unidades por direção, obtemos 256 valores por instante."
        ]
      ],
      [
        [
          "Attention",
          "256 values",
          "We assign a weight to each time step. A weighted sum summarizes the entire gesture in one vector."
        ],
        [
          "Atenção",
          "256 valores",
          "Atribuímos um peso a cada instante. A soma ponderada resume o gesto inteiro em um vetor."
        ]
      ],
      [
        [
          "Classifier",
          "64 classes",
          "A 64-unit layer and final projection score the 64 possible signs. The highest score determines the prediction."
        ],
        [
          "Classificador",
          "64 classes",
          "Uma camada de 64 unidades e uma projeção final pontuam os 64 sinais possíveis. A classe de maior pontuação é a previsão."
        ]
      ]
    ]
  },
  "6": {
    "name": [
      "LSA-T sentence translation",
      "LSA-T, tradução de frases"
    ],
    "nodes": [
      [
        [
          "Keypoints",
          "1,086 values",
          "The video becomes a sequence of normalized hand, pose and face landmarks. The reported model uses 1,086 values per frame."
        ],
        [
          "Pontos-chave",
          "1.086 valores",
          "O vídeo vira uma sequência de pontos normalizados das mãos, do corpo e do rosto. O modelo do relatório usa 1.086 valores por quadro."
        ]
      ],
      [
        [
          "PoseEncoder",
          "256 channels",
          "Temporal convolutions with residual connections compress each frame into 256 channels. Positional information preserves order."
        ],
        [
          "PoseEncoder",
          "256 canais",
          "Convoluções temporais com conexões residuais comprimem cada quadro em 256 canais. A informação de posição preserva a ordem."
        ]
      ],
      [
        [
          "Encoder",
          "2 layers",
          "Eight attention heads connect moments in the video so the model can interpret each gesture in context."
        ],
        [
          "Encoder",
          "2 camadas",
          "Oito cabeças de atenção ligam momentos do vídeo para interpretar cada gesto no contexto da frase."
        ]
      ],
      [
        [
          "Prior text",
          "Tokens",
          "The first step uses a start symbol. Later steps use previously generated text. Each token has 256 values and a position."
        ],
        [
          "Texto prévio",
          "Tokens",
          "Começamos com um símbolo de início e depois usamos o texto já gerado. Cada token tem 256 valores e sua posição."
        ]
      ],
      [
        [
          "Decoder",
          "6 layers",
          "The decoder reads the video representation and previous tokens. A mask hides future words during training."
        ],
        [
          "Decoder",
          "6 camadas",
          "O decodificador consulta o vídeo codificado e os tokens anteriores. Uma máscara oculta palavras futuras no treinamento."
        ]
      ],
      [
        [
          "Projection",
          "Vocabulary",
          "A linear layer followed by LogSoftmax scores each token in the vocabulary."
        ],
        [
          "Projeção",
          "Vocabulário",
          "Uma camada linear seguida de LogSoftmax atribui uma pontuação a cada token do vocabulário."
        ]
      ],
      [
        [
          "Text",
          "Step by step",
          "The model generates one token at a time. Token accuracy measures a different outcome from the quality of a full translation."
        ],
        [
          "Texto",
          "Passo a passo",
          "O modelo gera um token por vez. A taxa de acerto por token mede algo diferente da qualidade da tradução completa."
        ]
      ]
    ]
  },
  "4": {
    "name": [
      "Hybrid possession model",
      "Modelo híbrido de posse de bola"
    ],
    "nodes": [
      [
        [
          "Tracking",
          "25 Hz",
          "Each frame contains player positions and the ball position when available. The model must keep working if the ball disappears."
        ],
        [
          "Rastreamento",
          "25 Hz",
          "Cada quadro contém as posições dos jogadores e a da bola quando disponível. O modelo precisa funcionar quando ela desaparece."
        ]
      ],
      [
        [
          "Features",
          "322 signals",
          "We calculate distances, possible contacts, team movement and visibility. Both models use 322 features from tracking data."
        ],
        [
          "Variáveis",
          "322 sinais",
          "Calculamos distâncias, possíveis contatos, movimento coletivo e visibilidade. Os dois modelos recebem 322 variáveis do rastreamento."
        ]
      ],
      [
        [
          "LightGBM",
          "75%",
          "Decision trees learn combinations of positions, velocities and distances associated with each possession state."
        ],
        [
          "LightGBM",
          "75%",
          "As árvores de decisão reconhecem combinações de posições, velocidades e distâncias associadas a cada estado de posse."
        ]
      ],
      [
        [
          "Temporal net",
          "25%",
          "Eight residual convolution blocks use dilations from 1 to 128 to combine local actions with nearby movement."
        ],
        [
          "Rede temporal",
          "25%",
          "Oito blocos convolucionais residuais usam dilatações de 1 a 128 para combinar ações locais com o movimento de quadros próximos."
        ]
      ],
      [
        [
          "Blend",
          "3 states",
          "We weight the tree predictions at 75% and the temporal network at 25%, obtaining home, away and stoppage probabilities per frame."
        ],
        [
          "Combinação",
          "3 estados",
          "Combinamos 75% das previsões das árvores e 25% da rede temporal. Obtemos probabilidades para mandante, visitante e jogo parado."
        ]
      ],
      [
        [
          "Viterbi",
          "Each half",
          "The algorithm finds a likely sequence for each half, penalizing state changes. Context can change the most likely label for a frame."
        ],
        [
          "Viterbi",
          "Por tempo",
          "O algoritmo busca uma sequência provável em cada tempo e penaliza mudanças de estado. O contexto pode mudar o rótulo mais provável de um quadro."
        ]
      ],
      [
        [
          "Possession",
          "H · A · D",
          "H indicates home possession, A away and D a stoppage. We use X for intervals outside the two halves."
        ],
        [
          "Posse",
          "H · A · D",
          "H indica o mandante, A o visitante e D o jogo parado. Usamos X para os trechos fora dos dois tempos."
        ]
      ]
    ]
  },
  "5": {
    "name": [
      "Soil water simulator",
      "Simulador de água no solo"
    ],
    "nodes": [
      [
        [
          "Weather",
          "NASA POWER",
          "We use daily weather data near Pergamino from 1984 to 2025, comparing rotations under the same rainfall and atmospheric demand."
        ],
        [
          "Clima",
          "NASA POWER",
          "Usamos dados meteorológicos diários da região de Pergamino de 1984 a 2025. Comparamos as rotações sob a mesma chuva e demanda atmosférica."
        ]
      ],
      [
        [
          "Calendar",
          "3 rotations",
          "We vary the sequence of corn, soybeans and wheat and their planting dates. The calendar tracks the active crop and growth stage."
        ],
        [
          "Calendário",
          "3 rotações",
          "Variamos a ordem de milho, soja e trigo e as datas de plantio. O calendário indica a cultura ativa e sua fase de desenvolvimento."
        ]
      ],
      [
        [
          "Demand",
          "FAO-56",
          "We calculate reference evapotranspiration and use crop parameters to estimate water demand at each stage."
        ],
        [
          "Demanda",
          "FAO-56",
          "Calculamos a evapotranspiração de referência e aplicamos os parâmetros da cultura para estimar a demanda de água em cada fase."
        ]
      ],
      [
        [
          "Soil",
          "SoilGrids",
          "We combine each layer’s retention capacity with two assumed depths. Initial water is also a scenario assumption."
        ],
        [
          "Solo",
          "SoilGrids",
          "Combinamos a retenção de cada camada com duas profundidades hipotéticas. A água inicial também é uma hipótese do cenário."
        ]
      ],
      [
        [
          "Balance",
          "Daily step",
          "We add incoming water, subtract available consumption and separate excess. Reserves carry over during fallow periods and between seasons."
        ],
        [
          "Balanço",
          "Passo diário",
          "Somamos a água que entra, descontamos o consumo possível e separamos o excesso. A reserva passa ao dia seguinte, inclusive no pousio e entre safras."
        ]
      ],
      [
        [
          "Stages",
          "4 per crop",
          "We sum deficits and count water stress days per stage. Stage durations are reference values, separate from field observations."
        ],
        [
          "Fases",
          "4 por cultura",
          "Somamos o déficit e contamos dias de estresse hídrico em cada fase. As durações são valores de referência, sem observações diretas da planta."
        ]
      ],
      [
        [
          "Comparison",
          "39 periods",
          "We match weather period, soil depth, initial water and planting date shifts for each comparison. Each episode covers three seasons."
        ],
        [
          "Comparação",
          "39 períodos",
          "Pareamos o período, a profundidade, a água inicial e o deslocamento das datas de plantio. Cada episódio cobre três safras."
        ]
      ],
      [
        [
          "Deficit",
          "Millimeters",
          "The gap between potential demand and actual consumption measures modeled unmet water needs. It does not predict crop yield."
        ],
        [
          "Déficit",
          "Milímetros",
          "A diferença entre demanda potencial e consumo efetivo mede a necessidade de água não atendida no modelo. Esse valor não prevê a produtividade."
        ]
      ]
    ]
  }
};
  for (const [key, graph] of Object.entries(graphs)) {
    const copy = translations[key];
    graph.name = copy.name[index];
    graph.nodes.forEach((node, i) => node.splice(4, 3, ...copy.nodes[i][index]));
  }
}
