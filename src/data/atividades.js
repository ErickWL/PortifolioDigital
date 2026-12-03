export const ATIVIDADES = [
  {
    id: "atividade-31-08",
    folder: "dia-31",
    fileName: "lista-exercicios.md",
    tipo: "questionario",
    titulo: "Lista de Exercícios - Gestão Ágil de Projetos de Software",
    disciplina: "Gestão Ágil / 3º DSM",
    professora: "Waldinelly Costa",
    data: "31/08/2026",
    orientacao: "Atividade individual — entregue via portfólio.",
    objetivas: [
      {
        pergunta:
          "1. Segundo Massari (2018) e o material apresentado em aula, a gestão ágil de projetos é uma abordagem focada principalmente em:",
        alternativas: [
          "a) Documentação extensiva, etapas lineares e processos rígidos.",
          "b) Adaptação, flexibilidade, transparência e inspeção.",
          "c) Previsibilidade absoluta e controle estrito desde o início do projeto.",
          "d) Comando e controle com equipes gigantescas e silos organizacionais.",
        ],
        correta: "b",
      },
      {
        pergunta:
          "2. De acordo com as características do gerenciamento tradicional (Preditivo), em qual tipo de ambiente ele se aplica muito bem?",
        alternativas: [
          "a) Ambientes com alta volatilidade e requisitos incertos.",
          "b) Projetos de inovação onde o escopo muda diariamente.",
          "c) Ambientes com estabilidade de requisitos, como a construção civil e industrial.",
          "d) Projetos focados em aprendizado progressivo e incremental de software.",
        ],
        correta: "c",
      },
      {
        pergunta:
          '3. Na filosofia dos métodos ágeis, um dos principais valores é a priorização de certos elementos. O que deve ser priorizado em detrimento de "processos rígidos e ferramentas"?',
        alternativas: [
          "a) A documentação detalhada.",
          "b) O indivíduo e a interação.",
          "c) A entrega final do projeto após anos de desenvolvimento.",
          "d) A divisão clara de papéis e a falta de autonomia.",
        ],
        correta: "b",
      },
      {
        pergunta:
          "4. Os projetos ágeis devem ser geridos em ciclos curtos de aprendizado e entrega contínua. Como são conhecidos esses ciclos curtos?",
        alternativas: [
          "a) Cascatas.",
          "b) Sprints ou iterações.",
          "c) Subestações.",
          "d) Etapas preditivas.",
        ],
        correta: "b",
      },
      {
        pergunta:
          "5. O uso de métricas é essencial para medir o desempenho da equipe. Qual métrica ágil fornece uma visão clara da quantidade de trabalho restante ao longo do tempo?",
        alternativas: [
          "a) Velocity.",
          "b) Daily Stand-up.",
          "c) Burndown Chart.",
          "d) Quadro Kanban.",
        ],
        correta: "c",
      },
      {
        pergunta:
          "6. Assinale a alternativa que apresenta APENAS ferramentas visuais citadas na aula para centralizar informações e facilitar a gestão ágil do trabalho:",
        alternativas: [
          "a) Kanban, Sprints e Retrospectiva.",
          "b) To Do, In Progress e Done.",
          "c) Velocity, Burndown e Massari.",
          "d) JIRA, Trello e Asana.",
        ],
        correta: "d",
      },
    ],
    dissertativas: [
      {
        pergunta:
          "7. Com base na tabela comparativa da aula, explique qual é a principal diferença entre a forma de lidar com as mudanças no método Tradicional e no método Ágil.",
        resposta:
          "No modelo Tradicional, o projeto é planejado para seguir uma sequência de etapas previamente definida, por isso alterações posteriores costumam exigir mais esforço e reorganização. Já no método Ágil, o trabalho é dividido em ciclos menores, permitindo revisar prioridades e adaptar o projeto conforme novos aprendizados surgem.",
      },
      {
        pergunta:
          '8. O que são os chamados "Rituais" no contexto da gestão ágil e qual é o objetivo principal das reuniões diárias (Daily Stand-ups)?',
        resposta:
          "Rituais são encontros organizados que ajudam a equipe a acompanhar o andamento do trabalho e manter a comunicação constante. Na Daily Stand-up, cada integrante compartilha o que realizou, o que pretende fazer e quais obstáculos encontrou, para que os impedimentos sejam identificados e resolvidos rapidamente.",
      },
      {
        pergunta:
          "9. A Retrospectiva é um momento importante de melhoria contínua dentro do modelo ágil. Em que momento ela ocorre e qual é a sua finalidade?",
        resposta:
          "A Retrospectiva acontece ao final de um ciclo de trabalho, como uma sprint, antes do início do próximo. Nesse encontro, a equipe analisa os acertos, as dificuldades e as oportunidades de melhoria, definindo ações práticas para aperfeiçoar o processo nas próximas etapas.",
      },
      {
        pergunta:
          '10. A aula menciona que, dependendo do tipo de projeto, o ágil ou o tradicional isolados podem não ser a solução ideal, introduzindo a ideia de "abordagens híbridas". O que caracteriza uma abordagem híbrida?',
        resposta:
          "Uma abordagem híbrida combina práticas dos modelos Tradicional e Ágil de acordo com as necessidades do projeto. Assim, partes que exigem planejamento e controle podem seguir uma estrutura preditiva, enquanto o desenvolvimento e a validação das soluções podem usar ciclos iterativos e mais flexíveis.",
      },
    ],
    reflexaoIndividual:
      "Resolver as questões objetivas junto com as dissertativas ajudou a amarrar o vocabulário da disciplina (sprints, burndown, rituais, retrospectiva) com os conceitos de fundo — principalmente a ideia de que ágil não é ausência de processo, e sim um processo mais curto e adaptável.",
  },

  {
    id: "atividade-20-08",
    folder: "dia-20-08",
    fileName: "atividade-poo-cenarios.md",
    tipo: "cenarios",
    conceitosPoo: true,
    titulo: "Atividade Prática: Conceitos de POO e Boas Práticas",
    disciplina: "Técnicas de Programação II (TPII) / 3º DSM",
    professora: "Waldinelly Costa",
    data: "20/08/2026",
    integrantes: [
      "Andressa de Souza Engel",
      "Erick Weiller Lansarin",
      "Guilherme Casseb Zullo Do Rosario",
      "Victor César Leite Da Silva",
      "Vitória Caroline Gouveia De Oliveira",
    ],
    orientacao: "Atividade em grupo — entregue via portfólio.",
    implementacaoResumo:
      "Parte 2 (boas práticas) implementada em Python (cenários 1, 2, 3 e 5) e Java (cenário 4), com pseudocódigo e um diagrama de classes UML no cenário 3. Entregue como link para notebook (cenário 1) e prints de código (cenários 2, 3, 4 e 5) — código-fonte completo disponível com o grupo.",
    cenarios: [
      {
        titulo: 'Cenário 1: Sistema de Gestão para a Biblioteca "Saber+"',
        enunciado:
          'A biblioteca "Saber+" está desenvolvendo um novo sistema para controlar seu acervo e os empréstimos de livros. O sistema possui um cadastro geral de "Livro", com título, autor, ano de publicação e quantidade disponível protegidos. As categorias Livro Impresso, E-book e Revista herdam essas informações e possuem características próprias. A ação "Disponibilizar" se comporta de forma diferente conforme o tipo de item.',
        perguntas: [
          {
            pergunta: "Quais seriam as Classes deste sistema?",
            resposta:
              "Livro, Livro Impresso, E-book, Revista, Usuário e Líder.",
          },
          {
            pergunta: "Identifique os Objetos citados no texto.",
            resposta:
              "João e Maria são usuários; A Fundação é um Livro Impresso; e O Pequeno Príncipe é um E-book.",
          },
          {
            pergunta: "Onde está ocorrendo a Herança?",
            resposta:
              "Livro Impresso, E-book e Revista herdam de Livro os atributos gerais e acrescentam características específicas de cada formato.",
          },
          {
            pergunta: "Onde está ocorrendo o Polimorfismo?",
            resposta:
              'Na ação "Disponibilizar", que realiza procedimentos diferentes para livros impressos, e-books e revistas.',
          },
          {
            pergunta: "Como o Encapsulamento foi aplicado neste cenário?",
            resposta:
              "A quantidade disponível fica protegida e só pode ser alterada por uma operação autorizada, que valida o novo valor antes de atualizar o cadastro.",
          },
        ],
        boasPraticas: {
          descricao:
            "Implementação em notebook Python (bibliotecasaber.ipynb), com as classes Livro, LivroImpresso, Ebook e Revista.",
          codigo: null,
        },
      },
      {
        titulo: 'Cenário 2: "BBbank", Sistema de Contas e Correntistas',
        enunciado:
          'O banco "BBbank" possui um cadastro geral de Conta, com titular, número, agência e saldo. O saldo é protegido e só pode ser alterado por métodos como depositar, sacar e transferir. Conta Corrente, Conta Poupança e Conta Investimento herdam de Conta e possuem regras próprias para atualizar saldo e calcular rendimentos.',
        perguntas: [
          {
            pergunta: "Quais seriam as Classes deste sistema?",
            resposta:
              "Conta, Conta Corrente, Conta Poupança, Conta Investimento, Correntista, Atendente e Auditor.",
          },
          {
            pergunta: "Identifique os Objetos citados no texto.",
            resposta:
              "Carla e Rafael são correntistas; CC-4521 é uma Conta Corrente; e CI-8830 é uma Conta Investimento.",
          },
          {
            pergunta: "Onde está ocorrendo a Herança?",
            resposta:
              "As três modalidades de conta herdam de Conta os dados e operações comuns, acrescentando regras específicas.",
          },
          {
            pergunta: "Onde está ocorrendo o Polimorfismo?",
            resposta:
              "No método RenderJuros()/AtualizarSaldo(), que calcula o resultado de maneira diferente para cada tipo de conta.",
          },
          {
            pergunta: "Como o Encapsulamento foi aplicado neste cenário?",
            resposta:
              "O saldo fica protegido e as alterações passam por métodos controlados, com autorização adicional para correções manuais.",
          },
        ],
        boasPraticas: {
          descricao:
            "O atributo __saldo demonstra encapsulamento; ContaCorrente herda de Conta e redefine render_juros(), demonstrando polimorfismo.",
          codigo: null,
        },
      },
      {
        titulo: 'Cenário 3: Sistema de Gestão da Imobiliária "Casa Fácil"',
        enunciado:
          'A imobiliária "Casa Fácil" mantém um cadastro de Imóvel com endereço, preço e tamanho. Casa, Apartamento e Terreno herdam esses dados e possuem atributos próprios. A ação AgendarVisita() muda conforme o tipo de imóvel.',
        perguntas: [
          {
            pergunta: "Quais seriam as Classes deste sistema?",
            resposta: "Imóvel, Casa, Apartamento, Terreno, Cliente e Corretor.",
          },
          {
            pergunta: "Identifique os Objetos citados no texto.",
            resposta:
              "João e Maria são clientes; a casa com três quartos e o apartamento com duas vagas são imóveis específicos.",
          },
          {
            pergunta: "Onde está ocorrendo a Herança?",
            resposta:
              "Casa, Apartamento e Terreno herdam os atributos gerais de Imóvel.",
          },
          {
            pergunta: "Onde está ocorrendo o Polimorfismo?",
            resposta:
              "No método AgendarVisita(), cujo comportamento varia de acordo com o tipo de imóvel.",
          },
          {
            pergunta: "Como o Encapsulamento foi aplicado neste cenário?",
            resposta:
              "Os dados do imóvel ficam protegidos e só podem ser modificados por uma função específica do sistema.",
          },
        ],
        boasPraticas: {
          descricao: "Pseudocódigo e implementação em Python.",
          codigo:
            "class Imovel:\n    def agendar_visita(self):\n        print(\"Agendando visita\")\n\nclass Casa(Imovel):\n    def agendar_visita(self):\n        print(\"Visita na casa\")\n\nclass Apartamento(Imovel):\n    def agendar_visita(self):\n        print(\"Visita no apartamento\")",
        },
      },
      {
        titulo: "Cenário 4: Sistema de uma Clínica Médica",
        enunciado:
          "Uma clínica precisa controlar pacientes, médicos e funcionários. Todos possuem dados básicos, mas cada tipo tem responsabilidades próprias. CPF, telefone e histórico médico devem ser acessados por métodos específicos.",
        perguntas: [
          {
            pergunta: "Quais seriam as classes desse sistema?",
            resposta:
              "Pessoa, Paciente, Médico, Funcionário, Recepcionista, Enfermeiro e Consulta.",
          },
          {
            pergunta: "Identifique os objetos citados no cenário?",
            resposta:
              "Dr. Carlos, João, Maria, Ana e uma consulta entre o médico e o paciente João.",
          },
          {
            pergunta: "Onde está ocorrendo a herança?",
            resposta:
              "Paciente herda de Pessoa, enquanto Recepcionista e Enfermeiro herdam de Funcionário.",
          },
          {
            pergunta: "Onde está ocorrendo o polimorfismo?",
            resposta:
              "Um método como executarFuncao() pode ser redefinido por cada funcionário para executar sua tarefa específica.",
          },
          {
            pergunta: "Como o encapsulamento foi aplicado?",
            resposta:
              "Dados como o CPF ficam privados e são acessados ou alterados por getters e setters controlados.",
          },
        ],
        boasPraticas: {
          descricao:
            "Implementação em Java, com herança e encapsulamento por getters e setters.",
          codigo: null,
        },
      },
      {
        titulo: 'Cenário 5: Sistema de Frota e Entregas para a "EcoExpress"',
        enunciado:
          'A EcoExpress gerencia Veículos com placa, modelo e capacidade. Quilometragem e bateria são protegidas, e a quilometragem só é atualizada pelo sensor GPS quando o novo valor é maior. VanElétrica, BicicletaCargo e DroneEntrega herdam de Veículo e executam RealizarRota() com regras próprias.',
        perguntas: [
          {
            pergunta: "Quais seriam as classes desse sistema?",
            resposta:
              "Veículo, VanElétrica, BicicletaCargo e DroneEntrega.",
          },
          {
            pergunta: "Identifique os objetos citados no cenário?",
            resposta: "EcoVan_01 e SkyFlyer_9.",
          },
          {
            pergunta: "Onde está ocorrendo a herança?",
            resposta:
              "As classes VanElétrica, BicicletaCargo e DroneEntrega herdam características de Veículo.",
          },
          {
            pergunta: "Onde está ocorrendo o polimorfismo?",
            resposta:
              'Na operação "Realizar Rota", que se adapta ao veículo utilizado.',
          },
          {
            pergunta: "Como o encapsulamento foi aplicado?",
            resposta:
              "Quilometragem e bateria ficam protegidas; a quilometragem só muda após a validação do sensor GPS.",
          },
        ],
        boasPraticas: {
          descricao:
            "Pendente — a parte de código/prints deste cenário não foi recebida ainda.",
          codigo: null,
        },
      },
    ],
    reflexaoIndividual:
      "Trabalhar os mesmos três pilares em cinco domínios diferentes deixou claro que POO não é decorar sintaxe, e sim reconhecer uma entidade geral com variações especializadas e ações que mudam conforme o tipo.",
  },

  {
    id: "atividade-24-08-ihc",
    tipo: "cenarios",
    titulo: "Atividade Prática: Uso de IA para gerar Texto base",
    disciplina: "Interação Humano-Computador (IHC) / 3º DSM",
    professora: "Waldinelly Costa",
    data: "24/08/2026",
    orientacao: "Atividade individual — entregue via portfólio.",
    cenarios: [
      {
        titulo: "Geração, Edição e Formatação de Texto via IA",
        enunciado:
          "Nesta atividade, o objetivo foi avaliar o domínio prático na utilização de editores de texto e na aplicação de edições/formatações estruturais, utilizando a IA exclusivamente como suporte para gerar o conteúdo inicial sobre Usabilidade, Acessibilidade e Comunicabilidade.",
        perguntas: [
          {
            pergunta: "Etapa 1: Geração do texto via IA",
            resposta:
              "Foi solicitado a uma IA a geração de um texto com título e um único parágrafo de resumo (entre 200 e 250 palavras) englobando os três temas principais da aula.",
          },
          {
            pergunta: "Etapa 2: Edição e formatação manual",
            resposta:
              "O texto gerado foi levado a um editor (como Word ou Google Docs) e formatado manualmente com regras estritas: Título em Arial 16, negrito e centralizado; Corpo do texto em Arial 12, justificado, espaçamento 1,5, cor preta. Foi expressamente proibido usar a IA para formatar o arquivo final.",
          },
          {
            pergunta: "Etapa 3: Identificação do processo",
            resposta:
              "Após pular 4 linhas, foram documentados os dados da execução: o prompt exato enviado, o nome da IA utilizada, o nome do editor de texto, além do nome completo e matrícula do aluno.",
          },
        ],
      },
    ],
    reflexaoIndividual:
      "Esta atividade ressaltou a importância de saber orquestrar ferramentas de IA. A inteligência artificial entrega a base bruta de forma ágil, mas o refinamento técnico, a adequação visual e o enquadramento nas normas exigem a intervenção humana consciente.",
  },

  {
    id: "atividade-31-08-ihc",
    tipo: "cenarios",
    titulo: "Atividade Prática em Sala: Criação de Persona (App de Restaurante)",
    disciplina: "Interação Humano-Computador (IHC) / 3º DSM",
    professora: "Waldinelly Costa",
    data: "31/08/2026",
    orientacao: "Atividade prática em sala — design visual produzido no Canva.",
    cenarios: [
      {
        titulo: "Modelagem da Persona",
        enunciado:
          "Nossa equipe foi encarregada de projetar um aplicativo mobile para um restaurante local (delivery, retirada, reservas e pagamento). Para garantir o Design Centrado no Usuário, modelamos uma Persona representativa do nosso cliente ideal utilizando o Canva.",
        perguntas: [
          {
            pergunta: "Identificação do Cliente",
            resposta:
              "Definição visual e demográfica, incluindo nome fictício, idade, profissão e um avatar representativo para humanizar a persona.",
          },
          {
            pergunta: "Perfil & Hábitos de Consumo",
            resposta:
              "Mapeamento da rotina diária do cliente, sua frequência de pedidos de comida (delivery ou fora) e o nível de familiaridade e facilidade no uso de smartphones.",
          },
          {
            pergunta: "Objetivos & Desejos",
            resposta:
              "Identificação das metas do usuário ao utilizar o app, como: buscar agilidade para almoçar durante o expediente, conseguir acompanhar o status da entrega em tempo real e encontrar opções de desconto.",
          },
          {
            pergunta: "Dores & Frustrações (Pain Points)",
            resposta:
              "Mapeamento dos problemas enfrentados pelo usuário em soluções concorrentes, como taxas abusivas de entrega, lentidão, cardápios difíceis de navegar e erros frequentes nos pedidos.",
          },
        ],
      },
    ],
    reflexaoIndividual:
      "Construir essa persona transformou um 'usuário genérico' em alguém com rotina, pressa e frustrações reais. Compreender os pain points nos dá um direcionamento muito mais assertivo para desenhar as funcionalidades e a interface do aplicativo do restaurante, focando no que realmente gera valor e alívio para o cliente.",
  },

  {
    id: "atividade-18-09-ihc",
    tipo: "cenarios",
    titulo:
      "Avaliação I: Planejamento de Experiência do Usuário (UX) e Mapeamento de Jornada",
    disciplina: "Interação Humano-Computador (IHC) / 3º DSM",
    professora: "Waldinelly Costa",
    data: "18/09/2026",
    integrantes: [
      "Andressa de Souza Engel",
      "Erick Weiller Lansarin",
      "Guilherme Casseb Zullo Do Rosario",
      "Victor César Leite Da Silva",
      "Vitória Caroline Gouveia De Oliveira",
    ],
    orientacao:
      "Atividade em grupo — Projeto Integrador (PI) — Persona e Mapa de Jornada referentes ao AmbyData.",
    anexoPdf: "AvaliacaoIHC2.pdf",
    anexoPdfLabel: "Persona + Mapa de Jornada — AmbyData",
    cenarios: [
      {
        titulo: "Persona: João, 40 anos — Gerente de Produção",
        enunciado:
          "Persona representativa do usuário principal do AmbyData, construída para orientar as decisões de IHC do dashboard de monitoramento industrial.",
        perguntas: [
          {
            pergunta: "Perfil & Bio",
            resposta:
              "João, 40 anos, formado em Engenharia da Produção. Trabalha como gerente de produção em uma indústria alimentícia de grande porte em São Paulo.",
          },
          {
            pergunta: "Objetivos",
            resposta:
              "Melhorar a eficiência e reduzir desperdícios na linha de produção; ter acesso rápido a relatórios e gráficos atualizados sobre produtividade, rendimento e custos; tomar decisões baseadas em dados em vez de relatórios manuais demorados.",
          },
          {
            pergunta: "Frustrações (Dores)",
            resposta:
              "Falta de integração entre os sistemas de produção e relatórios; dificuldade em visualizar dados em tempo real; equipe com pouca familiaridade em ferramentas analíticas complexas.",
          },
          {
            pergunta: "Cenário de Uso",
            resposta:
              "No início do turno da manhã, acessa o AmbyData para acompanhar os dados de produção do dia anterior e identificar rapidamente qualquer queda de eficiência.",
          },
        ],
      },
      {
        titulo: "Mapa de Jornada do Usuário",
        enunciado:
          "Jornada de João ao identificar e resolver uma queda de eficiência na linha de produção, do acesso ao painel até a solicitação de manutenção.",
        perguntas: [
          {
            pergunta: "Fase 1 — Acesso ao Painel",
            resposta:
              'Ação: acessa o AmbyData no início do turno da manhã. Pensamento: "Espero que os dados estejam atualizados." Dor: falta de integração entre sistemas de produção e relatórios. Oportunidade de IHC: interface simples e intuitiva, painel organizado.',
          },
          {
            pergunta: "Fase 2 — Visualização dos Dados",
            resposta:
              'Ação: visualiza o painel principal com dados de produção do dia anterior. Pensamento: "Por que a eficiência caiu nesse setor?" Dor: dificuldade em visualizar dados em tempo real. Oportunidade de IHC: gráficos fáceis de entender, alertas por cores.',
          },
          {
            pergunta: "Fase 3 — Diagnóstico da Falha",
            resposta:
              'Ação: usa os gráficos para localizar a máquina responsável pela queda de eficiência. Pensamento: "Achei, é essa máquina." Dor: falta de filtro rápido para localizar falhas. Oportunidade de IHC: filtros para localizar falhas rapidamente.',
          },
          {
            pergunta: "Fase 4 — Ação/Resolução",
            resposta:
              'Ação: solicita manutenção da máquina pelo sistema. Pensamento: "Preciso agir antes que afete o turno." Dor: equipe com pouca familiaridade em ferramentas analíticas. Oportunidade de IHC: notificações em tempo real.',
          },
        ],
      },
    ],
    reflexaoIndividual:
      "Separar Persona e Jornada em artefatos distintos deixou mais claro o papel de cada um: a Persona ancora quem é o usuário e o que ele precisa, enquanto a Jornada revela onde exatamente a interface do AmbyData precisa reduzir atrito — informação que não aparece olhando só o perfil isolado.",
  },

  {
    id: "atividade-21-09-ga",
    tipo: "cenarios",
    titulo:
      "Seminário: AmbyData — Mapa Conceitual sobre a Aplicação do Scrum em um Modelo Integrado de ML",
    disciplina: "Gestão Ágil de Projetos de Software / 3º DSM",
    professora: "Waldinelly Costa",
    data: "21/09/2026",
    integrantes: [
      "Andressa de Souza Engel",
      "Erick Weiller Lansarin",
      "Guilherme Casseb Zullo Do Rosario",
      "Victor César Leite Da Silva",
      "Vitória Caroline Gouveia De Oliveira",
    ],
    orientacao:
      "Atividade em grupo — Projeto Integrador (PI) — seminário com mapa conceitual, entregue via portfólio.",
    anexoPdf: "Ambydata-AvaliacaoGP.pdf",
    anexoPdfLabel: "Mapa Conceitual — Scrum aplicado ao AmbyData",
    cenarios: [
      {
        titulo: "Mapa Conceitual: Scrum + AmbyData",
        enunciado:
          "O mapa conecta o framework Scrum (papéis, eventos, artefatos) a três casos reais que usam a metodologia, mostrando como cada um contribui teórica ou praticamente para o desenvolvimento do AmbyData.",
        perguntas: [
          {
            pergunta: "Caso 1 — Machine Learning + Metodologias Ágeis",
            resposta:
              "Revisão bibliográfica sobre a integração entre Machine Learning e métodos ágeis, explorando modelos como o Agile-SOFL e o uso de ML para estimar esforço e reduzir riscos. Fundamenta teoricamente a combinação entre ML e Scrum usada no AmbyData.",
          },
          {
            pergunta: "Caso 2 — Scrum em Produto de Software Real",
            resposta:
              "Estudo de caso sobre a implantação do Scrum em uma pequena empresa de base tecnológica, com indicadores de benefício avaliados pela própria equipe. Serve como referência de como o Scrum se comporta na prática.",
          },
          {
            pergunta: "Caso 3 — Scrum em Projeto de Business Intelligence",
            resposta:
              "Aplicação do Scrum à construção de um repositório central de dados e ferramentas de análise (caso Toyota Motor Sales USA) — o caso mais próximo do domínio do AmbyData.",
          },
        ],
      },
    ],
    reflexaoIndividual:
      "Ver o Scrum validado em contextos tão diferentes (ML, produto de software, BI) deixou mais concreta a ideia de que a metodologia se adapta ao domínio — e ajudou a justificar, com base teórica, as escolhas de gestão ágil que estamos fazendo no próprio AmbyData.",
  },

  {
    id: "atividade-19-10-ihc",
    tipo: "cenarios",
    titulo:
      "Atividade Prática: Avaliação de Protótipo Funcional e Dinâmica UX",
    disciplina: "Interação Humano-Computador (IHC) / 3º DSM",
    professora: "Waldinelly Costa",
    data: "19/10/2026",
    orientacao:
      "Atividade prática em sala (19/10) — respostas realizadas em 26/10 e anexadas em PDF. Os grupos avaliados aparecem de forma anônima.",
    anexoPdf: "RelatorioUX-AnaliseSistemas.pdf",
    anexoPdfLabel: "Relatório de Análise dos Sistemas de Outros Grupos — UX",
    links: [
      {
        label: "Enunciado da atividade em PDF",
        url: "/docs/Atividade_Prototipo_Funcional_IHC_Agil.pdf",
      },
    ],
    cenarios: [
      {
        titulo: "Análise dos sistemas dos outros grupos",
        enunciado:
          "Cada grupo navegou pelos protótipos funcionais das demais equipes e registrou, para cada sistema, os pontos positivos, os problemas identificados e uma sugestão de melhoria sob a ótica de usabilidade.",
        perguntas: [
          {
            pergunta: "Grupo A",
            resposta:
              "Positivo: design de interface agradável e visualmente interessante. Negativos: não é possível editar o formulário, o acesso ao perfil pela bolinha de perfil não funciona e a edição do formulário tem limitações. Sugestão: permitir editar os formulários e tornar o acesso ao perfil mais intuitivo, com um botão funcional.",
          },
          {
            pergunta: "Grupo B",
            resposta:
              "Positivo: design de interface agradável e visualmente interessante. Negativo: o sistema tinha apenas a tela de login, o que impediu avaliar as demais funcionalidades. Sugestão: desenvolver as outras telas e permitir que o usuário navegue pelas funcionalidades.",
          },
          {
            pergunta: "Grupo C",
            resposta:
              "Positivo: design de interface agradável e visualmente interessante. Problemas: o simulador fiscal não calculou (mensagem de erro pedindo para verificar se o backend estava rodando), faltava ícone na barra de pesquisa e havia acesso total a outros contratos. Sugestão: verificar acesso, permissões e disponibilidade do sistema para que os usuários consigam testar as funcionalidades.",
          },
          {
            pergunta: "Grupo D",
            resposta:
              "Positivo: design de interface agradável e visualmente interessante. Problemas: falha em um vídeo e falta de responsividade. Sugestão: verificar se o sistema está disponível e se os usuários têm as permissões necessárias para acessá-lo.",
          },
          {
            pergunta: "Conclusão geral",
            resposta:
              "Os problemas encontrados se concentraram em edição de formulários, navegação entre telas e disponibilidade de acesso. As avaliações mostram a importância de criar interfaces intuitivas, entregar funcionalidades completas e garantir que os usuários consigam acessar e testar os sistemas — referência para melhorar a usabilidade do próprio projeto.",
          },
        ],
      },
    ],
    reflexaoIndividual:
      "Avaliar o trabalho dos outros grupos como usuário deixou claro que muitos problemas de usabilidade são invisíveis para quem desenvolve. O relatório virou um checklist para revisar o nosso projeto: formulários editáveis, navegação completa, acesso funcionando e responsividade.",
  },

  {
    id: "atividade-29-10",
    tipo: "cenarios",
    titulo: 'Estudo de Caso Prático: O Sistema de Locação "RodaFácil"',
    disciplina: "Técnicas de Programação II (TPII) / 3º DSM",
    professora: "Waldinelly Costa",
    data: "29/10/2026",
    orientacao:
      "Atividade individual — a resolução em Python está disponível no link abaixo.",
    anexoPdf: "EstudoCaso-RodaFacil.pdf",
    anexoPdfLabel: "Enunciado — Estudo de Caso RodaFácil",
    links: [
      {
        label: "Resolução em Python — RodaFácil",
        url: "/docs/resolucao_estudo_caso_roda_facil.py",
      },
    ],
    cenarios: [
      {
        titulo: "Classe Carro (roda_facil.py)",
        enunciado:
          'A locadora de veículos "RodaFácil" precisa informatizar o controle da frota recém-adquirida: hoje tudo é anotado em cadernos, o que gera confusão sobre quais veículos estão disponíveis, sua quilometragem e seu estado de conservação. O desafio é criar um protótipo orientado a objetos em Python, no PyCharm.',
        perguntas: [
          {
            pergunta: "Requisitos da classe Carro",
            resposta:
              "Classe Carro com construtor (__init__) que recebe modelo, marca, ano e quilometragem; método exibir_informacoes(self), que imprime um resumo dos dados do veículo; e método realizar_viagem(self, km), que soma a quilometragem percorrida ao total do carro.",
          },
          {
            pergunta: "Bloco principal",
            resposta:
              'No bloco if __name__ == "__main__": instanciar pelo menos dois carros diferentes, exibir as informações iniciais, simular uma viagem com um deles e exibir as informações atualizadas.',
          },
          {
            pergunta: "Resolução",
            resposta:
              "A implementação completa está disponível no arquivo Python vinculado abaixo.",
          },
        ],
      },
    ],
    reflexaoIndividual:
      "O caso mostra por que POO ajuda em problemas do dia a dia: cada carro vira um objeto com o próprio estado, e as regras (como somar a quilometragem) ficam dentro da classe, em vez de espalhadas pelo programa.",
  },

  {
    id: "atividade-05-11",
    tipo: "cenarios",
    titulo: "Roteiro de Práticas de POO em Python — 20 Atividades",
    disciplina: "Técnicas de Programação II (TPII) / 3º DSM",
    professora: "Waldinelly Costa",
    data: "05/11/2026",
    orientacao: "Atividade individual — resoluções a serem anexadas.",
    anexoPdf: "Atividades-POO-20.pdf",
    anexoPdfLabel: "Roteiro de Práticas de POO em Python (PyCharm)",
    cenarios: [
      {
        titulo: "Bloco 1: Classes (Atividades 1 a 5)",
        enunciado:
          "Criar classes com atributos e métodos: Email (enviar), Produto (valor total em estoque), Smartphone (carregar), Funcionario (promover) e LivroBiblioteca (emprestar, com disponibilidade booleana).",
        perguntas: [
          {
            pergunta: "Resolução",
            resposta: "Pendente — resoluções a serem enviadas.",
          },
        ],
      },
      {
        titulo: "Bloco 2: Objetos (Atividades 6 a 10)",
        enunciado:
          "Instanciar e usar as classes do bloco anterior: dois e-mails, três produtos com cálculo de estoque, dois smartphones com tempos de carga diferentes, a promoção de um funcionário e o empréstimo duplo de um livro, validando o atributo booleano.",
        perguntas: [
          {
            pergunta: "Resolução",
            resposta: "Pendente — resoluções a serem enviadas.",
          },
        ],
      },
      {
        titulo: "Bloco 3: Herança (Atividades 11 a 15)",
        enunciado:
          "Criar classes base e filhas: Usuario e Administrador, Veiculo e Caminhao, Eletrodomestico e Microondas, ContaBancaria e ContaPoupanca, Animal e Gato (com sobrescrita do som).",
        perguntas: [
          {
            pergunta: "Resolução",
            resposta: "Pendente — resoluções a serem enviadas.",
          },
        ],
      },
      {
        titulo: "Bloco 4: Polimorfismo (Atividades 16 a 20)",
        enunciado:
          "Sobrescrever métodos em classes filhas: Notificacao (e-mail e SMS), impressão de documentos PDF e Word, cálculo de frete (Sedex e transportadora), instrumentos musicais (violão e bateria) e cálculo de bônus por cargo (desenvolvedor e gerente).",
        perguntas: [
          {
            pergunta: "Resolução",
            resposta: "Pendente — resoluções a serem enviadas.",
          },
        ],
      },
    ],
    reflexaoIndividual:
      "Praticar os quatro blocos em sequência ajudou a ver a progressão: classe, objeto, herança e polimorfismo. Fazer vinte atividades curtas fixa a sintaxe, mas o principal ganho é reconhecer quando cada conceito resolve o problema.",
  },

  {
    id: "atividade-07-11",
    tipo: "cenarios",
    titulo: "Estudo de Caso Prático: Sistema de Biblioteca Orientado a Objetos",
    disciplina: "Técnicas de Programação II (TPII) / 3º DSM",
    professora: "Waldinelly Costa",
    data: "07/11/2026",
    orientacao:
      "Reposição via Teams — atividade individual; resolução em Python disponível abaixo.",
    anexoPdf: "EstudoCaso-Biblioteca.pdf",
    anexoPdfLabel: "Enunciado — Estudo de Caso Biblioteca",
    links: [
      {
        label: "Resolução em Python — Sistema de Biblioteca",
        url: "/docs/resolucao_estudo_caso_biblioteca.py",
      },
    ],
    cenarios: [
      {
        titulo: "Biblioteca da Fatec Indaiatuba",
        enunciado:
          "A biblioteca precisa automatizar o controle de empréstimo e devolução do acervo, hoje feito manualmente, com filas e margem para erros no cálculo de multas. O protótipo em Python deve atender dois perfis de usuário: Alunos e Professores.",
        perguntas: [
          {
            pergunta: "Classes e Objetos",
            resposta:
              "Uma classe Livro (título, autor e status de disponibilidade) e uma classe base Usuario.",
          },
          {
            pergunta: "Herança",
            resposta:
              "As classes Aluno e Professor herdam de Usuario, reaproveitando os atributos comuns de identificação e controle de empréstimo.",
          },
          {
            pergunta: "Encapsulamento",
            resposta:
              "Atributos sensíveis (identificação/RA, quantidade de livros emprestados e disponibilidade do livro) protegidos com a convenção __, alterados apenas por métodos públicos seguros.",
          },
          {
            pergunta: "Polimorfismo",
            resposta:
              "Método calcular_multa na classe base, com comportamento diferente por tipo de usuário: aluno paga R$ 2,00 por dia de atraso e professor paga R$ 1,00 por dia.",
          },
          {
            pergunta: "Resolução",
            resposta:
              "A implementação completa está disponível no arquivo Python vinculado abaixo.",
          },
        ],
      },
    ],
    reflexaoIndividual:
      "Este caso reúne os quatro pilares em um mesmo sistema. A multa diferente por perfil é um bom exemplo de polimorfismo: o resto do código chama calcular_multa sem precisar saber se o usuário é aluno ou professor.",
  },

  {
    id: "atividade-12-11",
    tipo: "cenarios",
    titulo: "Estudo de Caso e Gabarito: Sistema de Biblioteca",
    disciplina: "Técnicas de Programação II (TPII) / 3º DSM",
    professora: "Waldinelly Costa",
    data: "12/11/2026",
    orientacao:
      "Material de estudo com gabarito; a implementação Python revisada está disponível no link abaixo.",
    anexoPdf: "Estudo_de_Caso_Sistema_Biblioteca_DSM.pdf",
    anexoPdfLabel: "Estudo de Caso e Gabarito — Sistema de Biblioteca",
    links: [
      {
        label: "Resolução em Python — Sistema de Biblioteca",
        url: "/docs/resolucao_estudo_caso_biblioteca.py",
      },
    ],
    cenarios: [
      {
        titulo: "Empréstimos, devoluções e cálculo de multas",
        enunciado:
          "O sistema da biblioteca atende alunos e professores, controla livros disponíveis e emprestados e calcula multas diferentes por dia de atraso para cada perfil.",
        perguntas: [
          {
            pergunta: "Classes e encapsulamento",
            resposta:
              "Livro controla sua disponibilidade; Usuario mantém a identificação e a quantidade de empréstimos protegidas, expondo operações públicas para consultar e alterar esses dados.",
          },
          {
            pergunta: "Herança e polimorfismo",
            resposta:
              "Aluno e Professor especializam Usuario e implementam calcular_multa com taxas de R$ 2,00 e R$ 1,00 por dia de atraso, respectivamente.",
          },
          {
            pergunta: "Resolução",
            resposta:
              "A implementação revisada está disponível no arquivo Python vinculado abaixo.",
          },
        ],
      },
    ],
    reflexaoIndividual:
      "O exemplo conecta encapsulamento, herança e polimorfismo a um fluxo real de empréstimo, mostrando como diferentes regras de multa podem ser usadas por meio da mesma interface.",
  },

  {
    id: "atividade-16-11",
    tipo: "cenarios",
    titulo: "Apresentação: Biblioteca qrcode em Python (Grupo 2)",
    disciplina: "Técnicas de Programação II (TPII) / 3º DSM",
    professora: "Waldinelly Costa",
    data: "16/11/2026",
    integrantes: [
      "Andressa de Souza Engel",
      "Erick Weiller Lansarin",
      "Guilherme Casseb Zullo Do Rosario",
      "Victor César Leite Da Silva",
      "Vitória Caroline Gouveia De Oliveira",
    ],
    orientacao:
      "Atividade em grupo — apresentação de até 15 minutos, feita nas aulas de Gestão Ágil e IHC por cair numa segunda-feira.",
    anexoPdf: "Atividade-BibliotecasGUI-Python.pdf",
    anexoPdfLabel: "Diretrizes — Principais Bibliotecas em Python",
    links: [
      {
        label: "Apresentação (Canva)",
        url: "https://canva.link/jeggvijyvn01rbc",
      },
      {
        label: "GitHub — qrcode-generator-python",
        url: "https://github.com/engelandressa/qrcode-generator-python/",
      },
    ],
    cenarios: [
      {
        titulo: "Biblioteca qrcode em Python",
        enunciado:
          "Cada grupo escolheu uma biblioteca do ecossistema Python para estudo aprofundado, com explicação conceitual, demonstração prática no PyCharm e roteiro passo a passo. O Grupo 2 apresentou a biblioteca qrcode.",
        perguntas: [
          {
            pergunta: "Explicação conceitual",
            resposta:
              "Origem, propósito, vantagens, desvantagens e casos de uso da biblioteca — conteúdo na apresentação (link abaixo).",
          },
          {
            pergunta: "Demonstração prática",
            resposta:
              "Exemplo prático desenvolvido em Python para gerar QR Codes — código no repositório do grupo (link abaixo).",
          },
        ],
      },
    ],
    reflexaoIndividual:
      "Estudar uma biblioteca de ponta a ponta — para que serve, onde ela limita e como usar — é diferente de só copiar um exemplo. Apresentar para a turma obrigou o grupo a explicar o que cada parte do código faz.",
  },

  {
    id: "atividade-03-12",
    tipo: "cenarios",
    titulo:
      "Estudo de Caso: Registro de Presença em Evento com Tkinter e SQLite",
    disciplina: "Técnicas de Programação II (TPII) / 3º DSM",
    professora: "Waldinelly Costa",
    data: "03/12/2026",
    orientacao:
      "Entrega do trabalho de TPII junto com o portfólio — vídeo do trabalho disponível no link abaixo.",
    anexoPdf: "EstudoCaso-Presenca-Tkinter-SQLite.pdf",
    anexoPdfLabel: "Enunciado — Registro de Presença (Tkinter + SQLite)",
    links: [
      {
        label: "Vídeo do trabalho (YouTube)",
        url: "https://youtu.be/u7NRZhPFKys",
      },
      {
        label: "Resolução em Python — Registro de Presença",
        url: "/docs/resolucao_estudo_caso_presenca.py",
      },
    ],
    cenarios: [
      {
        titulo: "Janela desktop de presença com banco local",
        enunciado:
          "Na recepção de um workshop ou palestra, registrar quem chegou informando o nome do participante e a turma/curso/e-mail em uma pequena janela desktop. Os registros ficam salvos em um banco local (presencas.db) e aparecem na tela.",
        perguntas: [
          {
            pergunta: "Objetivo",
            resposta:
              "Usar tkinter para a interface gráfica e sqlite3 para persistir os dados, impedir a confirmação com campos vazios e atualizar a lista logo após cada registro.",
          },
          {
            pergunta: "Estrutura do programa",
            resposta:
              "Uma função cria o banco e a tabela presencas; outra valida os campos, avisa com messagebox quando algum está vazio e insere o registro; uma terceira consulta a tabela e preenche a lista na tela, do registro mais recente para o mais antigo.",
          },
          {
            pergunta: "Resolução",
            resposta:
              "A implementação completa está disponível no arquivo Python vinculado abaixo.",
          },
        ],
      },
    ],
    reflexaoIndividual:
      "Juntar interface, validação e banco de dados em um programa pequeno mostra como as peças se encaixam: a tela só coleta, a validação protege o banco e a lista sempre reflete o que foi salvo.",
  },
];

