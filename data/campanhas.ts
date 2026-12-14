export type MidiaItem =
  | { tipo: 'imagem'; src: string }
  | { tipo: 'carrossel'; slides: string[] }
  | { tipo: 'video'; src: string; capa?: string };

export interface CampanhaImagens {
  fisico: MidiaItem[];
  digital: MidiaItem[];
  comunidade: MidiaItem[];
  real: MidiaItem[];
}

export const campanhasData = [
  {
    id: '01',
    mes: 'JAN',
    tema: 'Saúde Mental',
    tomComunicacao: 'Prova Social (Testemunhos)',
    publicoAlvo: 'População em geral (todas as faixas etárias), com especial ênfase em estudantes (época de exames) e jovens adultos focados no equilíbrio mental.',
    localAcao: 'Escola Secundária / Universidade e Farmácia.',
    packFisico: [
      'S1: Cartaz de montra interativo (QR Code que remete para vídeos de superação e linhas SOS).',
      'S2: Autocolantes de espelho nos lavabos e zonas de espera da farmácia ("Você importa").',
      'S3: Mensagem de apoio impressa no rodapé de todos os talões de compra do mês.',
      'S4: Uso de crachás temáticos pelo staff ("Precisa de falar? Nós ouvimos.").'
    ],
    packDigital: [
      'Sondagem anónima: "Escala de humor: como se sente neste início de ano?".',
      'Reel: "5 Sinais silenciosos de que o stress está a afetar o seu corpo."',
      'Carrossel: "Rotina matinal anti-stress passo-a-passo."',
      'IGTV/Live: "Mitos sobre a medicação para dormir." com o Diretor Técnico.'
    ],
    packClinico: [
      "'Caixa Anti-Stress' de balcão: Distribuição gratuita de amostras de chás relaxantes.",
      "Escala visual de emoções no balcão para iniciar abordagem clínica.",
      "Bolas anti-stress personalizadas e cartões da Linha SNS 24."
    ],
    extensaoComunidade: "Workshop prático de 'Gestão de Ansiedade e Burnout' dinamizado numa Escola Secundária ou Universidade local.",
    roi: "Escoamento rápido de suplementos naturais, indutores de sono e fitoterapia. Aumento da confiança e fidelização do utente.",
    pitch: "O arranque do ano e a época de exames trazem ansiedade e a 'Blue Monday'. Mostre que a sua farmácia não vende só caixas, é empática e um porto seguro.",
    cor: 'bg-[#FF7A00]',
    textoCor: 'text-white',
    corTematicaHex: '#10B981',
    imagens: {
      fisico: [
        { tipo: 'imagem', src: '/campanhas/01/fis-01.png' },
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/01/fis-02-01.png',
            '/campanhas/01/fis-02-02.png',
            '/campanhas/01/fis-02-03.png',
            '/campanhas/01/fis-02-04.png',
            '/campanhas/01/fis-02-05.png',
            '/campanhas/01/fis-02-06.png',
          ],
        },
        { tipo: 'imagem', src: '/campanhas/01/fis-03.png' },
        { tipo: 'imagem', src: '/campanhas/01/fis-04.png' },
      ],
      digital: [
        { tipo: 'imagem', src: '/campanhas/01/dig-01.png' },
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/01/dig-03-01.png',
            '/campanhas/01/dig-03-02.png',
            '/campanhas/01/dig-03-03.png',
            '/campanhas/01/dig-03-04.png',
            '/campanhas/01/dig-03-05.png',
          ],
        },
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/01/dig-06-01.png',
            '/campanhas/01/dig-06-02.png',
          ],
        },
        { tipo: 'imagem', src: '/campanhas/01/dig-07.png' },
      ],
      comunidade: [
        { tipo: 'imagem', src: '/campanhas/01/com-02.png' },
      ],
      real: [],
    } as CampanhaImagens,
  },
  {
    id: '02',
    mes: 'FEV',
    tema: 'Higiene Oral',
    tomComunicacao: 'Humorístico e Educativo',
    publicoAlvo: 'Crianças (1º Ciclo), Encarregados de Educação e Terceira Idade (utentes de próteses).',
    localAcao: 'Lar de Idosos e Farmácia (Balcão e Bastidores).',
    packFisico: [
      "S1: Decoração da montra 'Mês do Sorriso' com dentes gigantes em 3D.",
      "S2: Folhetos passo-a-passo sobre manutenção de próteses dentárias.",
      "S3: Autocolantes no chão a guiar os utentes até ao linear dentário.",
      "S4: Sacos de farmácia carimbados com a 'Checklist de Escovagem'."
    ],
    packDigital: [
      'Quiz Mito ou Verdade: "Sangrar das gengivas durante a escovagem é normal?".',
      'Reel: "Expectativa vs Realidade: Como passar o fio dentário corretamente."',
      'Carrossel: "O mito da escova cheia explicado visualmente."',
      'Vídeo: Farmacêutico explica passo-a-passo como limpar próteses.'
    ],
    packClinico: [
      "Pastilhas reveladoras de placa bacteriana para crianças testarem a eficácia.",
      "Oferta de ampulhetas de banho de 2 minutos para garantir o tempo correto.",
      "Jogo de tabuleiro infantil 'O Monstro da Cárie' no balcão."
    ],
    extensaoComunidade: "Ação Dupla: Turmas do 1º Ciclo visitam a Farmácia para jogar; Farmacêutico desloca-se a um Lar de Idosos para ensinar a cuidar das próteses.",
    roi: "Aumento exponencial nas vendas de elixires, fixadores de prótese, escovas e pastas pediátricas.",
    pitch: "Se entretermos as crianças no balcão, os pais compram com calma. E ao irmos ao Lar, garantimos a fidelização da terceira idade nos fixadores de prótese.",
    cor: 'bg-[#9B4DCA]',
    textoCor: 'text-white',
    corTematicaHex: '#06B6D4',
    imagens: {
      fisico: [
        { tipo: 'imagem', src: '/campanhas/02/fis-01.png' },
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/02/fis-02-01.png',
            '/campanhas/02/fis-02-02.png',
          ],
        },
        { tipo: 'imagem', src: '/campanhas/02/fis-03.png' },
      ],
      digital: [
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/02/dig-03-01.png',
            '/campanhas/02/dig-03-02.png',
            '/campanhas/02/dig-03-03.png',
            '/campanhas/02/dig-03-04.png',
            '/campanhas/02/dig-03-05.png',
            '/campanhas/02/dig-03-06.png',
          ],
        },
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/02/dig-06-01.png',
            '/campanhas/02/dig-06-02.png',
            '/campanhas/02/dig-06-03.png',
            '/campanhas/02/dig-06-04.png',
          ],
        },
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/02/dig-07-01.png',
            '/campanhas/02/dig-07-02.png',
            '/campanhas/02/dig-07-03.png',
          ],
        },
      ],
      comunidade: [
        { tipo: 'imagem', src: '/campanhas/02/com-03.png' },
      ],
      real: [],
    } as CampanhaImagens,
  },
  {
    id: '03',
    mes: 'MAR',
    tema: 'Saúde da Mulher (Endometriose e Menopausa)',
    tomComunicacao: 'Empático e Capacitação (Empowerment)',
    publicoAlvo: 'Mulheres Jovens (em idade menstrual ativa) e Mulheres +45 anos (pré e menopausa).',
    localAcao: 'Centro Comunitário de Mulheres e Farmácia.',
    packFisico: [
      "S1: Mupi exterior com o slogan 'Dores incapacitantes não são normais'.",
      "S2: Destaque de expositores de balcão exclusivamente dedicados a higiene e conforto íntimo.",
      "S3: Distribuição de cartões físicos 'Guia do Ciclo' junto com as compras.",
      "S4: Staff da farmácia com laços roxos/amarelos (Símbolos de Endometriose)."
    ],
    packDigital: [
      'Caixa de perguntas anónimas: "Que dúvida sobre saúde íntima nunca teve coragem de perguntar?"',
      'Reel: "3 Sintomas da Endometriose que (infelizmente) normalizamos."',
      'Carrossel: "O que muda realmente no seu corpo durante a Menopausa?"',
      'IGTV/Live: Entrevista do Farmacêutico com uma Médica Ginecologista parceira.'
    ],
    packClinico: [
      "Fornecimento de livrinhos impressos 'Diário do Ciclo/Sintomas' para as utentes.",
      "Oferta de amostras de produtos de higiene íntima diária e cremes hidratantes.",
      "Roda de 'Gestão de Dor' interativa (cartão giratório de sintomas e dicas de alívio)."
    ],
    extensaoComunidade: "Roda de Conversa 'Saúde Sem Tabus': Sessão dinamizada num Centro Comunitário ou Associação de Mulheres local.",
    roi: "Fidelização profunda e emocional do público feminino; pico de vendas em produtos de higiene íntima e suplementação para a menopausa.",
    pitch: "As mulheres tomam mais de 80% das decisões de saúde de uma família. Uma farmácia que desmistifica tabus cria uma ligação emocional vitalícia.",
    cor: 'bg-[#FFA726]',
    textoCor: 'text-[#6B23CA]',
    corTematicaHex: '#F59E0B',
    imagens: {
      fisico: [
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/03/fis-03-01.png',
            '/campanhas/03/fis-03-02.png',
          ],
        },
      ],
      digital: [
        { tipo: 'imagem', src: '/campanhas/03/dig-01.png' },
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/03/dig-03-01.png',
            '/campanhas/03/dig-03-02.png',
            '/campanhas/03/dig-03-03.png',
            '/campanhas/03/dig-03-04.png',
            '/campanhas/03/dig-03-05.png',
            '/campanhas/03/dig-03-06.png',
            '/campanhas/03/dig-03-07.png',
          ],
        },
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/03/dig-06-01.png',
            '/campanhas/03/dig-06-02.png',
          ],
        },
        { tipo: 'imagem', src: '/campanhas/03/dig-07.png' },
      ],
      comunidade: [
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/03/com-01-01.png',
            '/campanhas/03/com-01-02.png',
          ],
        },
      ],
      real: [],
    } as CampanhaImagens,
  },
  {
    id: '04',
    mes: 'ABR',
    tema: 'Prevenção de Alergias',
    tomComunicacao: 'Racional / Informativo',
    publicoAlvo: 'População em geral, com foco direcionado a utentes com historial de Rinite Alérgica e Asma.',
    localAcao: 'Parque Municipal (Outdoor) e Montra da Farmácia.',
    packFisico: [
      "S1: Afixação do 'Calendário de Pólenes' em grande formato na montra principal.",
      "S2: Etiquetas de 'Alerta Primavera' colocadas estrategicamente no linear respiratório.",
      "S3: Display interativo de balcão com lenços de papel gratuitos da marca Kápsula.",
      "S4: Inserção de amostras de soro fisiológico em todos os sacos de utentes crónicos."
    ],
    packDigital: [
      'Sondagem rápida: "Qual é o sintoma de primavera que mais o irrita?"',
      'Reel: Tutorial prático de lavagem nasal perfeita num adulto e criança.',
      'Carrossel: "Alergia ou Constipação? Aprenda a distinguir os sintomas."',
      'Vídeo Curto: "Porquê que não deve usar descongestionantes em spray por mais de 5 dias."'
    ],
    packClinico: [
      "Fornecimento de soro fisiológico em unidoses com folheto ilustrado.",
      "Lenços de papel de bolso bridados com o logótipo da Kápsula e da Farmácia.",
      "Jogo interativo 'Alergia ou Constipação?' no balcão com flashcards."
    ],
    extensaoComunidade: "Dinâmica de Literacia Respiratória ao Ar Livre num Parque Municipal, distribuindo kits de soro e explicando o calendário de pólenes.",
    roi: "Aumento explosivo e antecipado nas vendas de anti-histamínicos, águas do mar, soros e lenços de papel (cross-selling sazonal).",
    pitch: "A rinite é a principal queixa de primavera. Se educarmos o utente e expusermos o calendário de pólenes, antecipamos o pico e vendemos a profilaxia.",
    cor: 'bg-[#6B23CA]',
    textoCor: 'text-white',
    corTematicaHex: '#84CC16',
    imagens: {
      fisico: [
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/04/fis-01-01.png',
            '/campanhas/04/fis-01-02.png',
          ],
        },
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/04/fis-02-01.png',
            '/campanhas/04/fis-02-02.png',
          ],
        },
      ],
      digital: [
        { tipo: 'imagem', src: '/campanhas/04/dig-01.png' },
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/04/dig-03-01.png',
            '/campanhas/04/dig-03-02.png',
            '/campanhas/04/dig-03-03.png',
            '/campanhas/04/dig-03-04.png',
          ],
        },
        { tipo: 'imagem', src: '/campanhas/04/dig-06.png' },
        { tipo: 'imagem', src: '/campanhas/04/dig-07.png' },
      ],
      comunidade: [
        { tipo: 'imagem', src: '/campanhas/04/com-01.png' },
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/04/com-03-01.png',
            '/campanhas/04/com-03-02.png',
          ],
        },
      ],
      real: [],
    } as CampanhaImagens,
  },
  {
    id: '05',
    mes: 'MAI',
    tema: 'Saúde do Coração',
    tomComunicacao: 'Racional e Positivo',
    publicoAlvo: 'População Adulta e Sénior (com destaque para utentes polimedicados ou com risco cardiovascular).',
    localAcao: 'Centro de Dia (Terceira Idade) e Farmácia.',
    packFisico: [
      "S1: Cartaz impactante 'Sabe a que velocidade bate o seu coração? Conheça a sua Tensão'.",
      "S2: Aplicação de um 'Tapete/Passadeira' à entrada da farmácia a imitar um eletrocardiograma.",
      "S3: Roleta física de alimentos no balcão de atendimento para jogar com o utente.",
      "S4: Entrega proativa de 'Diários de Tensão' a clientes com medicação anti-hipertensora."
    ],
    packDigital: [
      'Quiz: "Que gorduras são realmente boas para o seu coração?"',
      'Reel: "Como medir a tensão corretamente em casa (posição e repouso)."',
      'Carrossel: "Mitos sobre o Colesterol que precisa de esquecer."',
      'Post: "O perímetro abdominal é um indicador de risco cardiovascular?"'
    ],
    packClinico: [
      "Fornecimento de livretos 'Diários de Tensão Arterial' para preencher em casa.",
      "Roleta de balcão dos 'Alimentos Amigos do Coração' com dicas nutricionais.",
      "Fitas métricas corporais bridadas para alertar sobre a gordura visceral."
    ],
    extensaoComunidade: "Rastreio de Tensão Arterial e 'Bingo do Coração' dinamizado fisicamente num Centro de Dia da zona.",
    roi: "Rentabilização de serviços farmacêuticos (medição de T.A., Colesterol), aumento de vendas de tensiómetros e suplementos de Ómega 3.",
    pitch: "Ganhe dinheiro rentabilizando os aparelhos de medição que estão parados no gabinete, transformando um serviço clínico numa experiência lúdica.",
    cor: 'bg-[#9B4DCA]',
    textoCor: 'text-white',
    corTematicaHex: '#EF4444',
    imagens: { fisico: [], digital: [], comunidade: [], real: [] } as CampanhaImagens,
  },
  {
    id: '06',
    mes: 'JUN',
    tema: 'Prevenção da Obesidade',
    tomComunicacao: 'Capacitação e Motivação',
    publicoAlvo: 'Famílias, jovens adultos e população em geral com foco em gestão de peso pré-verão.',
    localAcao: 'Pavilhão Desportivo / Parque da Cidade e Farmácia.',
    packFisico: [
      "S1: Substituição temporária dos sacos por sacos impressos com a 'Roda dos Alimentos'.",
      "S2: Balança da farmácia decorada com mensagens corporais positivas e motivacionais.",
      "S3: Tabelas visuais de cálculo rápido de IMC junto às caixas de pagamento.",
      "S4: Mupi exterior com convite aberto à comunidade para o 'Circuito Movimento'."
    ],
    packDigital: [
      'Caixa de perguntas: "Qual o seu maior obstáculo para manter um peso saudável?"',
      'Reel: "IMC: O que é, como calcular e porque não conta a história toda."',
      'Carrossel: "Ler rótulos: Como identificar açúcares escondidos no supermercado."',
      'IGTV/Live: "Perda de peso saudável e sustentável" com Nutricionista parceiro.'
    ],
    packClinico: [
      "Fornecimento de fitas de medição de Perímetro Abdominal para a pesagem.",
      "Pratos medidores de silicone com divisórias visuais (metade legumes, etc.).",
      "Tabelas de IMC de balcão plastificadas para consulta rápida."
    ],
    extensaoComunidade: "'Circuito Movimento Saúde': Caminhada e circuito de exercícios leves num Pavilhão Desportivo ou parque da cidade.",
    roi: "Agendamentos massivos para o serviço de Nutrição; aumento em suplementos de gestão de peso, drenantes e substitutos de refeição.",
    pitch: "O verão chega e a procura por dietas milagrosas sobe. Vamos captar esses utentes oferecendo responsabilidade clínica e nutrição.",
    cor: 'bg-[#FF7A00]',
    textoCor: 'text-white',
    corTematicaHex: '#14B8A6',
    imagens: { fisico: [], digital: [], comunidade: [], real: [] } as CampanhaImagens,
  },
  {
    id: '07',
    mes: 'JUL',
    tema: 'Prevenção do Cancro da Pele',
    tomComunicacao: 'Racional e Medo (Prevenção de Riscos)',
    publicoAlvo: 'Crianças, Jovens e Pais (focando o início da época balnear e férias escolares).',
    localAcao: 'Piscinas Municipais / Praia local e Montra da Farmácia.',
    packFisico: [
      "S1: Montra temática totalmente imersiva simulando um ambiente de 'Praia' seguro.",
      "S2: Expositores de balcão detalhando a regra dermatológica 'ABCDE'.",
      "S3: Distribuição proativa de Pulseiras UV nas compras de pediatria.",
      "S4: Entrega de autocolantes recompensadores 'Já pus protetor' às crianças."
    ],
    packDigital: [
      'Quiz: "Qual o seu fototipo de pele? Descubra o protetor certo."',
      'Reel: "A regra dos 2 dedos: a quantidade real de protetor solar."',
      'Carrossel: "Regra ABCDE dos sinais: quando procurar um dermatologista."',
      'Post: "Protetor Mineral vs Químico: qual escolher para o bebé?"'
    ],
    packClinico: [
      "Pulseiras UV sensíveis ao sol que mudam de cor perante radiação perigosa.",
      "Autocolantes infantis 'Já pus protetor!' para reforço positivo.",
      "Distribuição massiva de amostras de protetores solares e águas termais."
    ],
    extensaoComunidade: "Ação de Guerrilha Comunitária nas Piscinas Municipais ou Praia fluvial local para distribuição gratuita de Pulseiras UV.",
    roi: "Pico altíssimo de faturação em protetores solares, after-sun, hidratantes labiais UV e dermocosmética de verão.",
    pitch: "Os utentes vão comprar o creme no supermercado se não os educarmos. Vamos provar que a farmácia tem a solução dermatológica exata.",
    cor: 'bg-[#6B23CA]',
    textoCor: 'text-white',
    corTematicaHex: '#FBBF24',
    imagens: { fisico: [], digital: [], comunidade: [], real: [] } as CampanhaImagens,
  },
  {
    id: '08',
    mes: 'AGO',
    tema: 'Farmácia de Viagem e Primeiros Socorros',
    tomComunicacao: 'Racional / Prevenção e Logística',
    publicoAlvo: 'Famílias, Viajantes e Utentes crónicos em preparação para férias.',
    localAcao: 'Meio Digital (Redes Sociais) e Espaço Físico da Farmácia.',
    packFisico: [
      "S1: Criação de uma grande Torre de caixas 'Maleta de Viagem' à entrada.",
      "S2: Checklist física de farmácia de viagem em blocos take-away no balcão.",
      "S3: T-shirts temporárias para o staff com o slogan 'Vai viajar? Fale connosco'.",
      "S4: Mini-kits de desinfeção adicionados como brinde a compras superiores a 30€."
    ],
    packDigital: [
      'Sondagem: "Vai de férias para dentro ou fora do país este mês?"',
      'Reel: "O que não pode faltar no seu Kit SOS Viagem (básico e estômago)."',
      'Carrossel: "Picadas de insetos e águas-vivas: O que fazer no imediato."',
      'Vídeo Curto: "Enjoos em viagem: dicas para quem viaja de carro com crianças."'
    ],
    packClinico: [
      "Material gráfico para identificar as 'Maletas de Primeiros Socorros' pré-montadas.",
      "Mini-kits rápidos de desinfeção (álcool, compressas e pensos).",
      "Jogo de bolso plastificado 'O que fazer em caso de queimadura ligeira'."
    ],
    extensaoComunidade: "Criação e partilha de micro-conteúdos digitais (tutoriais curtos gravados pelas alunas) sobre primeiros socorros para férias.",
    roi: "Aumento exponencial do ticket médio por utente através da venda cruzada de Kits/Maletas de Viagem completos pré-feitos.",
    pitch: "Um utente que vai de férias está ausente semanas. Vamos garantir uma venda de grande volume antes de partirem, poupando-lhes trabalho.",
    cor: 'bg-[#FFA726]',
    textoCor: 'text-[#6B23CA]',
    corTematicaHex: '#22C55E',
    imagens: { fisico: [], digital: [], comunidade: [], real: [] } as CampanhaImagens,
  },
  {
    id: '09',
    mes: 'SET',
    tema: 'Regresso às Aulas (Prevenção de Piolhos)',
    tomComunicacao: 'Humorístico e Prático (Desmistificação)',
    publicoAlvo: 'Crianças (Infantário e 1º Ciclo) e respetivos Encarregados de Educação.',
    localAcao: 'Infantários / ATL locais e Farmácia.',
    packFisico: [
      "S1: Montra lúdica com o mote 'Eles andam aí!' (monstrinhos divertidos).",
      "S2: Lupas e pentes expostos na zona de atendimento e balanças infantis.",
      "S3: Entrega de autocolantes profiláticos com caras divertidas às crianças.",
      "S4: Inserção de folhetos educativos no interior de cadernos ou sacos de compra."
    ],
    packDigital: [
      'Caixa de perguntas: "Qual a sua maior preocupação de saúde no regresso às aulas?"',
      'Reel: "Como fazer o rastreio visual de piolhos no cabelo em 2 minutos."',
      'Carrossel: "Reforçar a imunidade infantil antes do outono."',
      'Post: "Mitos sobre a pediculose: não saltam de cabeça em cabeça!"'
    ],
    packClinico: [
      "Fornecimento de lupas de rastreio de bolso estilo detetive.",
      "Pentes metálicos finos de alta qualidade bridados com as marcas.",
      "Autocolantes infantis 'Cabeça Limpa e Segura' para elásticos repelentes."
    ],
    extensaoComunidade: "Workshop de prevenção prático e confidencial dinamizado com pais e educadores num Infantário ou ATL local, quebrando o estigma.",
    roi: "Venda em massa e escoamento rápido de loções de tratamento, pentes metálicos especializados e champôs profiláticos.",
    pitch: "O estigma social dos piolhos afasta muitos pais. Se tratarmos do tema com humor e empatia, ganham confiança para comprar os kits completos.",
    cor: 'bg-[#6B23CA]',
    textoCor: 'text-white',
    corTematicaHex: '#3B82F6',
    imagens: { fisico: [], digital: [], comunidade: [], real: [] } as CampanhaImagens,
  },
  {
    id: '10',
    mes: 'OUT',
    tema: 'Prevenção do Cancro da Mama (Outubro Rosa)',
    tomComunicacao: 'Capacitação (Empowerment) e Prova Social',
    publicoAlvo: 'Mulheres em geral (jovens para literacia; adultas e seniores para rastreio).',
    localAcao: 'Escola Secundária (formato autónomo) e Farmácia (Gabinete e Balcão).',
    packFisico: [
      "S1: Iluminação rosa na montra e colocação dos cartazes oficiais 'Outubro Rosa'.",
      "S2: Instalação de um molde mamário de silicone no gabinete privado de atendimento.",
      "S3: Distribuição maciça de Guiões de Autoexame nos balcões de atendimento.",
      "S4: Uso obrigatório de laços cor-de-rosa criados manualmente pelas alunas nas fardas."
    ],
    packDigital: [
      'Story: "Já fez o seu exame de rotina este ano? (Sim / Vou marcar hoje)."',
      'Reel: "O passo-a-passo correto para o autoexame da mama no banho."',
      'Carrossel: "Sinais de alerta: alterações visuais na mama que exigem médico."',
      'IGTV/Live: "Prevenção e Literacia" com associação local de doentes oncológicos.'
    ],
    packClinico: [
      "Guiões em blocos de papel ilustrados com o autoexame da mama.",
      "Molde mamário de silicone anatómico (com nós simulados) para demonstração tátil.",
      "Laços em 3D ou fita de tecido personalizados para distribuição em massa."
    ],
    extensaoComunidade: "Campanha Autónoma: A farmácia envia a 'Exposição de Sensibilização' para a escola e os Diretores de Turma dinamizam com o patrocínio da Farmácia.",
    roi: "Reforço da responsabilidade social e autoridade clínica; aumento na procura por dermocosmética especializada e oncológica.",
    pitch: "Aderir ao Outubro Rosa é obrigatório. A Kápsula permite fazê-lo de forma imersiva com moldes táteis no atendimento privado.",
    cor: 'bg-[#FFA726]',
    textoCor: 'text-[#6B23CA]',
    corTematicaHex: '#EC4899',
    imagens: { fisico: [], digital: [], comunidade: [], real: [] } as CampanhaImagens,
  },
  {
    id: '11',
    mes: 'NOV',
    tema: 'Prevenção da Diabetes (Novembro Azul)',
    tomComunicacao: 'Racional / Informativo e Impactante',
    publicoAlvo: 'População Adulta (acima dos 40 anos), seniores e utentes com risco metabólico.',
    localAcao: 'Junta de Freguesia (Espaço Comunitário) e Farmácia.',
    packFisico: [
      "S1: Cartaz exterior com a pergunta: 'Sabe realmente os seus níveis de açúcar?'.",
      "S2: Jogo interativo de balcão 'Ler Rótulos' com embalagens reais.",
      "S3: Entrega sistemática de Cadernetas de Glicémia a utentes crónicos.",
      "S4: Oferta de amostras de cremes de hidratação para pes diabeticos."
    ],
    packDigital: [
      'Quiz: "Sabe quais os valores normais de glicemia em jejum?"',
      'Reel: "Os 3 P s da Diabetes (Poliúria, Polidipsia e Polifagia)."',
      'Carrossel: "Pré-diabetes é reversível? Passos na alimentação."',
      'Post: "Cuidado com o Pé Diabético: hidratação e calçado adequado."'
    ],
    packClinico: [
      "Fornecimento do 'Kit Rastreio Farmácia' (lancetas, tiras, algodão e contentor).",
      "Jogo educativo de balcão 'Ler Rótulos' (conversão de hidratos em açúcar).",
      "Cadernetas físicas de registo e controlo de glicémia para casa."
    ],
    extensaoComunidade: "Manhã de Rastreios Clínicos descentralizada dinamizada pela farmácia no edifício de uma Junta de Freguesia local.",
    roi: "Captação de utentes crónicos para a base de dados; aumento nas vendas de glicómetros, consumíveis (tiras/lancetas) e suplementação.",
    pitch: "Ao levarmos o rastreio diretamente à Junta de Freguesia, atraímos a população idosa isolada que ficará fidelizada para a medicação crónica.",
    cor: 'bg-[#9B4DCA]',
    textoCor: 'text-white',
    corTematicaHex: '#2563EB',
    imagens: {
      fisico: [
        { tipo: 'imagem', src: '/campanhas/11/fis-01.png' },
      ],
      digital: [
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/11/dig-01-01.png',
            '/campanhas/11/dig-01-02.png',
          ],
        },
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/11/dig-03-01.png',
            '/campanhas/11/dig-03-02.png',
            '/campanhas/11/dig-03-03.png',
            '/campanhas/11/dig-03-04.png',
            '/campanhas/11/dig-03-05.png',
          ],
        },
        { tipo: 'imagem', src: '/campanhas/11/dig-06.png' },
        { tipo: 'imagem', src: '/campanhas/11/dig-07.png' },
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/11/dig-08-01.png',
            '/campanhas/11/dig-08-02.png',
          ],
        },
      ],
      comunidade: [
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/11/com-01-01.png',
            '/campanhas/11/com-01-02.png',
            '/campanhas/11/com-01-03.png',
          ],
        },
        { tipo: 'imagem', src: '/campanhas/11/com-03.png' },
      ],
      real: [],
    } as CampanhaImagens,
  },
  {
    id: '12',
    mes: 'DEZ',
    tema: 'Vacinação e Inverno',
    tomComunicacao: 'Racional e Gestão de Medo (Conforto)',
    publicoAlvo: 'Crianças (1º ciclo de vacinação), Pais e Séniores vulneráveis ao frio.',
    localAcao: 'Gabinete de Atendimento da Farmácia e Zona de Espera.',
    packFisico: [
      "S1: Expositores informativos 'Proteja a sua Família' à entrada exterior.",
      "S2: Transformação do gabinete de vacinação num ambiente 'Kids Friendly'.",
      "S3: Entrega especial de 'Certificados de Coragem' e pensos animados pós-vacina.",
      "S4: Dispensador térmico com chá quente ou infusão na zona de espera."
    ],
    packDigital: [
      'Story: "Já tomou a vacina da gripe este ano? (Sim / Ainda não)."',
      'Reel: "Porquê que temos mais infeções respiratórias no inverno?"',
      'Carrossel: "Diferenças principais entre Gripe e Constipação Forte."',
      'Vídeo Curto: "Vacinação sazonal na farmácia: quem tem direito e como agendar."'
    ],
    packClinico: [
      "Criação e fornecimento de 'Certificados de Coragem' ilustrados pelas alunas.",
      "Pensos rápidos infantis com desenhos animados para aplicação pós-injeção.",
      "Logística de conforto de balcão (chá quente/infusões) nos picos de frio."
    ],
    extensaoComunidade: "Implementação direta do Programa 'Vacina sem Medo': dinamização focada na vacinação infantil no gabinete, transformando o momento numa experiência lúdica.",
    roi: "Fidelização de agregados familiares; aumento agressivo das vendas cruzadas de xaropes, vitaminas imunitárias e antipiréticos.",
    pitch: "O medo da agulha afasta os utentes. Se tornarmos o nosso gabinete 'Kids Friendly', fidelizamos os pais e diferenciamo-nos da concorrência.",
    cor: 'bg-[#FF7A00]',
    textoCor: 'text-white',
    corTematicaHex: '#0EA5E9',
    imagens: {
      fisico: [
        { tipo: 'imagem', src: '/campanhas/12/fis-01.png' },
        { tipo: 'imagem', src: '/campanhas/12/fis-04.png' },
      ],
      digital: [
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/12/dig-01-01.png',
            '/campanhas/12/dig-01-02.png',
          ],
        },
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/12/dig-03-01.png',
            '/campanhas/12/dig-03-02.png',
            '/campanhas/12/dig-03-03.png',
            '/campanhas/12/dig-03-04.png',
          ],
        },
        { tipo: 'imagem', src: '/campanhas/12/dig-04.png' },
      ],
      comunidade: [
        {
          tipo: 'carrossel',
          slides: [
            '/campanhas/12/com-01-01.png',
            '/campanhas/12/com-01-02.png',
          ],
        },
        { tipo: 'imagem', src: '/campanhas/12/com-03.png' },
      ],
      real: [],
    } as CampanhaImagens,
  }
];