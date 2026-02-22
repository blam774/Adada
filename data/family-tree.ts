export interface ProofLink {
  keyword: string; // trecho do paragrafo que identifica onde o link deve aparecer
  url: string;
  label: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  generation: number;
  bio: string;
  location: string;
  socials?: {
    instagram?: string;
    linkedin?: string;
    twitter?: string;
  };
  image?: string;
  color: string;
  parentIds?: string[];
  companies?: {
    name: string;
    cnpj: string;
    role: string;
    description?: string;
  }[];
  proofLinks?: ProofLink[];
}

export const familyTree: FamilyMember[] = [
  // Geração 2 - Pais
  {
    id: 'pai',
    name: 'Roberto Silva',
    relationship: 'Pai',
    generation: 2,
    bio: 'Arquiteto criativo, designer de experiências. Sempre inovando.',
    location: 'São Paulo, SP',
    image: '/67641914a2655617b6b082647a491fa7.jpg',
    color: 'bg-orange-400',
    socials: {
      linkedin: 'robertosilva',
      instagram: '@robsilvaarch',
    },
  },
  {
    id: 'mae',
    name: 'Fernanda Costa',
    relationship: 'Mãe',
    generation: 2,
    bio: 'Psicóloga especializada em desenvolvimento humano. Ouvidora de histórias.',
    location: 'São Paulo, SP',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
    color: 'bg-cyan-400',
    socials: {
      linkedin: 'fernandacosta',
      instagram: '@fernandacostapsi',
    },
  },

  // Geração 2 - Tios
  {
    id: 'tio-1',
    name: 'Lucas Silva',
    relationship: 'Tio Paterno',
    generation: 2,
    bio: 'Empresário tech, fundador de startup. Visionário.',
    location: 'São Paulo, SP',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop',
    color: 'bg-green-400',
    socials: {
      linkedin: 'lucassilvatech',
      twitter: '@lucassilvatech',
    },
  },
  {
    id: 'tio-2',
    name: 'Pedro Costa',
    relationship: 'Tio Materno',
    generation: 2,
    bio: 'Fotógrafo profissional, captura momentos que importam.',
    location: 'Rio de Janeiro, RJ',
    image: 'https://images.unsplash.com/photo-1534308983496-4d93bc592d78?w=300&h=300&fit=crop',
    color: 'bg-red-400',
    socials: {
      instagram: '@pedroesfotografo',
    },
  },
  {
    id: 'tia-1',
    name: 'Beatriz Costa',
    relationship: 'Tia Materna',
    generation: 2,
    bio: 'Médica cardiologista, salvadora de vidas. Dedicada.',
    location: 'Brasília, DF',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
    color: 'bg-indigo-400',
    socials: {
      linkedin: 'beatrizcostamd',
    },
  },

  // Geração 3 - Você e irmãos
  {
    id: 'self',
    name: 'João Pedro Medeiros Morais',
    relationship: 'Você',
    generation: 3,
    bio: 'João Pedro Medeiros Morais é um jovem de 19 anos, membro de uma família tradicional de Campo Grande – MS.\n\nÉ parente direto de José Antônio Pereira, fundador de Campo Grande, reconhecido historicamente como o criador do município, responsável por estabelecer os primeiros núcleos de povoamento, desenvolver a infraestrutura inicial da região e impulsionar o crescimento econômico e social que deu origem à atual capital sul-mato-grossense. Sua atuação foi decisiva para a formação territorial, política e econômica da cidade, sendo considerado uma das figuras mais importantes da história do Mato Grosso do Sul.\n\nÉ bisneto de Adelino Pereira, pecuarista tradicional do Mato Grosso do Sul e precursor da família Morais no setor agropecuário, responsável pela consolidação de uma base produtiva sólida no estado, com forte presença na pecuária extensiva e no desenvolvimento rural regional.\n\nÉ sobrinho de Marcos Cesar Pereira de Morais, empresário, proprietário da Futura Eventos, considerada a maior empresa de eventos de Campo Grande – MS e líder absoluta no setor, com atuação em grandes shows, feiras, congressos, convenções, eventos corporativos, políticos e institucionais, apresentando faturamento anual estimado entre R$ 15 milhões e R$ 30 milhões. Além disso, é Presidente do Convention & Visitors Bureau (CVB) e da Instância de Governança Regional (IGR) de Campo Grande dos Ipês, entidade responsável pela promoção do turismo de negócios, captação de grandes eventos, feiras e congressos, exercendo papel central na articulação entre setor privado, poder público e instituições nacionais do setor de eventos e turismo corporativo.\n\nÉ sobrinho de Antonio Carlos Tenórios de Medeiros, empresário, proprietário da Art e Som, a empresa que detém os contratos da Prefeitura de Campo Grande – MS no setor de eventos. Presta serviço para esta prefeitura há mais de 20 anos. Detém contratos com a prefeitura de mais de R$ 5 milhões por ano e, ao total, a Art e Som fatura de R$ 15 a R$ 20 milhões anualmente.\n\nÉ filho de Julio Cesar Pereira de Morais, fundador da Art e Som, empresa de som e eventos pioneira no Mato Grosso do Sul, empresa essa que chegou a ter mais de 100 funcionários em sua gestão, prestou serviço para prefeitura e governo do estado por mais de 15 anos e é detentora dos contratos da prefeitura até hoje. Mandou nas licitações da cidade por 30 anos e geriu a campanha de praticamente todos os prefeitos da cidade, fez som para artistas famosos no começo de carreira como Michel Teló, Luan Santana e etc.\n\nÉ figura influente e conhecida na política da cidade, atualmente atua no ramo Agropecuario e de Terraplanagem.\n\nFez e ensinou o mercado para Marcos Cesar Pereira de Morais, seu irmão.\n\nFez e ensinou Antonio Carlos Tenórios de Medeiros, que hoje toca a empresa que era dele.\n\nConseguiu os primeiros cargos de Lucilaine Aparecida Tenório de Medeiros por meio de influência política na cidade.\n\nÉ filho de Lucilaine Aparecida Tenório de Medeiros, executiva de alto escalão, diretora e cotista da holding Aegea Saneamento, a maior empresa privada de saneamento básico do Brasil e líder absoluta no setor.\n\nA Aegea Saneamento atua em mais de 500 municípios brasileiros, atendendo mais de 30 milhões de pessoas, sendo reconhecida como a maior empresa privada de saneamento da América Latina. A companhia administra contratos bilionários de concessão pública, possui presença institucional estratégica no mercado de infraestrutura e apresenta faturamento anual na casa dos bilhões de reais, posicionando-se entre as principais holdings de infraestrutura do país.\n\nAlém disso, Lucilaine Medeiros é sócia-fundadora do escritório Andre Kochi Advogados Associados, um dos maiores e mais respeitados escritórios de advocacia de Campo Grande – MS, com forte atuação nas áreas empresarial, tributária, contratual, societária e administrativa, prestando assessoria jurídica estratégica a grandes empresas, grupos econômicos e instituições públicas.\n\nJoão Pedro cursou o ensino médio no Colégio Avanço, em São Paulo, uma das instituições mais tradicionais da capital paulista, reconhecida por formar filhos de empresários, executivos, artistas e personalidades públicas. Entre seus ex-alunos mais conhecidos estão Larissa Manoela, Maisa Silva, Jean Paulo Campos, Giovanna Chaves, Anna Livya Padilha, Lívia Inhudes, Sophia Valverde, Pedro Lemos e Vittor Fernando, além de diversos empresários e executivos que hoje ocupam posições de destaque no cenário corporativo nacional.\n\nAos 16 anos, realizou um intercâmbio para a Califórnia (EUA), passando por San Diego e posteriormente Los Angeles, experiência voltada ao autoconhecimento, amadurecimento pessoal, desenvolvimento cultural e expansão de horizontes.\n\nEm 2024, aos 17 anos, iniciou o curso de Direito na Universidade Católica Dom Bosco (UCDB), por influência familiar. Ainda nesse mesmo ano, decidiu que não desejava seguir carreira jurídica e optou por tentar Medicina, cursando um semestre na faculdade particular UNIDERP, experiência que também não teve continuidade.\n\nApós esse período, sua mãe reforçou que ele não precisava se preocupar com uma definição precoce de carreira, incentivando-o a buscar aquilo que realmente lhe proporcionasse realização pessoal, sem pressão financeira imediata. Nesse contexto, comprometeu-se a criar contas Itaú Personnalité para ele e sua irmã — que cursa Medicina — destinando 30% de seu PLR (Participação nos Lucros e Resultados) para garantir conforto, estabilidade financeira e liberdade de escolha aos filhos. Esse PLR teria ultrapassado R$ 8 milhões desde 2018, superado R$ 10 milhões nos últimos anos e alcançado R$ 12 milhões em 2024, refletindo a expressiva performance executiva de sua mãe dentro da estrutura corporativa da Aegea. Patrimônio esse que foi multiplicado por meio da Holding Lucilaine Aparecida Tenório de Medeiros Negócios Imobiliários (LATM).\n\nEm 2025, decidiu viver uma experiência internacional mais longa, mudando-se para a Austrália, com o objetivo de residir definitivamente no exterior. Durante sua estadia, sofreu um grave acidente de trabalho, no qual fraturou o fêmur, o que o obrigou a retornar ao Brasil para tratamento médico e reabilitação.\n\nApós esse episódio, enfrentou um período de depressão, decorrente do impacto físico, emocional e psicológico causado pela interrupção abrupta de seus planos. Nesse mesmo tempo, ele j��� tinha mais de R$ 1.000.000 na conta, no apartamento de sua mãe em frente à praia em Vitória. Ele voltou a entrar em calls no Discord e, por carência emocional e falta de estrutura psicológica, começou a compartilhar tela e apostar. No mês 6 fez seu primeiro depósito de valor alto, equivalente a R$ 300.000, e dali em diante foi só para trás, além de gastar altas quantias de dinheiro na internet. Em dois meses, já havia gasto R$ 1.800.000.\n\nApós sofrer alguns golpes de valores altos, decidiu se afastar da internet e descobriu o poder de comprar, percebendo o que podia fazer com seu dinheiro em relação à realidade brasileira. Descobriu que, se enviasse passagens para mulheres e as chamasse para viajar para o Rio de Janeiro ou algum lugar legal com tudo pago, elas iriam. Então, chamou uma menina para viajar para o RJ; lá mesmo deu muitas joias para ela, aliança e convidou-a para morar com ele, prometendo uma vida de luxo. Depois, levou-a para o apartamento, onde conheceu seus familiares. Posteriormente, retornaram a Campo Grande, onde alugaram um apartamento de luxo e começaram a viver uma vida de filme.\n\nEla não precisava trabalhar e ele fingia trabalhar. Todo dia, praticamente, comiam fora; ela tinha tudo que queria; quase todo dia iam ao shopping. Porém, a mulher começou a tentar fazer maldade com ele, e então ele começou a ficar instável emocionalmente. No final, ela o traiu e ficou com R$ 30.000 pertencentes a ele na conta, recusando-se a devolver. Ele ficou furioso e chegou a ameaçar o cachorro de R$ 8.000, um Spitz alemão Merle que havia comprado para ela, enviando fotos como forma de pressão, e ele sofreu exposição na internet.\n\nDepois disso, aconteceram eventos envolvendo política que não podem ser detalhados aqui.\n\nAtualmente, João Pedro é empresário e atua no ramo Agropecuário e de Terraplenagem, além de administrar os imóveis da holding LATM, dando continuidade ao legado familiar no setor produtivo.',
    location: 'Campo Grande, MS',
    image: '/67641914a2655617b6b082647a491fa7.jpg',
    color: 'bg-fuchsia-400',
    socials: {
      instagram: '@joaopedromedeiros',
      linkedin: 'joao-pedro-morais',
    },
    parentIds: ['pai', 'mae'],
    proofLinks: [
      {
        keyword: 'José Antônio Pereira',
        url: 'http://www.campograndems.net/fundador.html',
        label: 'Fundador de Campo Grande',
      },
      {
        keyword: 'Futura Eventos',
        url: 'https://festaseventostv.com.br/noticias/campo-grande/proprietario-da-futura-eventos-celebra-30-anos-de-empresa-48766',
        label: 'Festas e Eventos TV - 30 anos',
      },
      {
        keyword: 'Futura Eventos',
        url: 'https://www.teatrinetv.com.br/politica-cultural/empresa-ligada-a-servidora-tem-contratos-de-r-29-milhoes-com-a/18871/',
        label: 'Teatrine - Contratos R$ 2,9 milhoes',
      },
      {
        keyword: 'Futura Eventos',
        url: 'https://www.rcn67.com.br/campo-grande/empresa-completa-30-anos-sendo-referencia-no-mercado-de-eventos/',
        label: 'RCN67 - 30 anos de referencia',
      },
      {
        keyword: 'Futura Eventos',
        url: 'https://cdn.teatrinetv.com.br/upload/dn_arquivo/2024/10/1728153380.pdf',
        label: 'Contrato Climatizacao - R$ 1,84 milhao',
      },
      {
        keyword: 'Futura Eventos',
        url: 'https://cdn.teatrinetv.com.br/upload/dn_arquivo/2024/10/1728153579.pdf',
        label: 'Contrato Painel de LED - R$ 1,14 milhao',
      },
      {
        keyword: 'Futura Eventos',
        url: 'https://portaldatransparencia.gov.br/contratos/668755218/pessoa-juridica/08824288000120?paginacaoSimples=true&tamanhoPagina=&offset=&direcaoOrdenacao=asc&colunasSelecionadas=linkDetalhamento%2Corgao%2CunidadeGestora%2CnumeroLicitacao%2CdataAbertura&id=28337393',
        label: 'Gov Federal - R$ 1,46 milhao',
      },
      {
        keyword: 'Antonio Carlos',
        url: 'https://midiamax.com.br/politica/transparencia/2018/prefeitura-assina-contrato-de-r-12-milhao-para-locacao-de-estrutura-para-eventos/',
        label: 'MidiaMax - Contrato R$ 1,2 milhao',
      },
      {
        keyword: 'Antonio Carlos',
        url: 'https://correiodoestado.com.br/cidades/prefeitura-de-campo-grande-vai-gastar-r-4-milhoes-com-aparelhagem-de/414561/',
        label: 'Correio do Estado - R$ 4 milhoes',
      },
      {
        keyword: 'Antonio Carlos',
        url: 'https://midiamax.com.br/politica/transparencia/2025/sob-custo-de-r-134-mil-por-dia-prefeitura-renova-contrato-locadora-de-equipamentos-de-som/',
        label: 'MidiaMax - R$ 4,8 milhoes',
      },
      {
        keyword: 'primeiros cargos de Lucilaine',
        url: 'https://cnpja.com/person/adbc109c-5561-4b2e-94b1-f170ba0f0d81',
        label: 'CNPJA - Lucilaine Medeiros',
      },
      {
        keyword: 'Lucilaine',
        url: 'https://fisenge.org.br/executivos-de-valor-para-quem-nao-para-os-usuarios-de-agua-e-esgoto/',
        label: 'Fisenge - Executivos de Valor',
      },
    ],
    companies: [
      {
        name: 'LATM Participações Imobiliárias Ltda',
        cnpj: '46.203.979/0001-04',
        role: 'Sócio Administrador',
        description: 'Holding de participações imobiliárias e investimentos da família Morais',
      },
      {
        name: 'JPMS Máquinas e Equipamentos',
        cnpj: '64.443.192/0001-93',
        role: 'Sócio Proprietário',
        description: 'Empresa de máquinas pesadas e equipamentos para desenvolvimento',
      },
    ],
  },
  {
    id: 'irma',
    name: 'Juliana Silva Costa',
    relationship: 'Irmã',
    generation: 3,
    bio: 'Bióloga ambiental, pesquisadora dedicada. Conservacionista.',
    location: 'São Paulo, SP',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
    color: 'bg-amber-400',
    socials: {
      instagram: '@julianabiologia',
      linkedin: 'juliana-costa-bio',
    },
    parentIds: ['pai', 'mae'],
  },

  // Geração 3 - Primos
  {
    id: 'primo-1',
    name: 'Felipe Silva',
    relationship: 'Primo Paterno',
    generation: 3,
    bio: 'Músico indie, compõe e toca violão. Romântico.',
    location: 'São Paulo, SP',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop',
    color: 'bg-lime-400',
    socials: {
      instagram: '@felipesilvamusica',
      twitter: '@felipemusic',
    },
    parentIds: ['tio-1'],
  },
  {
    id: 'primo-2',
    name: 'Isabella Costa',
    relationship: 'Prima Materna',
    generation: 3,
    bio: 'Jornalista investigativa, contadora de histórias verdadeiras.',
    location: 'Rio de Janeiro, RJ',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
    color: 'bg-teal-400',
    socials: {
      linkedin: 'isabella-costa-jornalista',
      twitter: '@isabellacostaescreve',
    },
    parentIds: ['tio-2'],
  },
  {
    id: 'primo-3',
    name: 'Rafael Costa',
    relationship: 'Primo Materno',
    generation: 3,
    bio: 'Pediatra, cuidador de futuros líderes. Gentil.',
    location: 'Brasília, DF',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
    color: 'bg-sky-400',
    socials: {
      linkedin: 'rafael-costa-pediatra',
    },
    parentIds: ['tia-1'],
  },
];
