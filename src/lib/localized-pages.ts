export type LocalizedBlock = { type: 'h2' | 'h3' | 'p'; text: string; items?: never } | { type: 'ul' | 'ol'; items: string[]; text?: never };
export interface LocalizedPage { lang: 'pt-BR' | 'es-US'; kind: 'home' | 'turnkey' | 'express' | 'millwork'; canonical: string; seoTitle: string; description: string; title: string; hero: string; blocks: LocalizedBlock[] }
export const localizedPages: LocalizedPage[] = [
  {
    "lang": "pt-BR",
    "kind": "home",
    "canonical": "/pt/",
    "seoTitle": "Design de Interiores em Miami | Paula Ambrosio",
    "description": "Studio de design de interiores em Miami para casas, apartamentos e coberturas. Projetos completos, mobiliário, marcenaria e instalação no sul da Flórida.",
    "title": "Design de interiores de luxo em Miami",
    "hero": "Projetamos, renovamos e mobiliamos casas, apartamentos e coberturas no sul da Flórida. Do primeiro estudo de layout à escolha de móveis, acabamentos, marcenaria sob medida e instalação, nossa equipe coordena cada etapa. Se você está comprando um imóvel à distância, podemos começar o planejamento antes da entrega das chaves.",
    "blocks": [
      {
        "type": "h2",
        "text": "Um projeto pensado para a sua maneira de viver"
      },
      {
        "type": "p",
        "text": "Paula e Amanda Ambrosio lideram o studio com mais de duas décadas de experiência. Nossa atuação combina planejamento dos espaços, seleção criteriosa de materiais e coordenação entre fornecedores para que o resultado reflita a rotina de quem vai morar ali. Paula fala português, inglês e espanhol, o que facilita a comunicação com clientes brasileiros e internacionais."
      },
      {
        "type": "h2",
        "text": "Como podemos ajudar"
      },
      {
        "type": "h3",
        "text": "Projeto residencial completo"
      },
      {
        "type": "p",
        "text": "Para casas e apartamentos que precisam de um novo layout, reforma, acabamentos e móveis sob medida. Trabalhamos em colaboração com arquitetos, empreiteiros licenciados e fornecedores especializados quando a obra faz parte do escopo. [Serviço residencial (em inglês)](/luxury-residential-interior-design-miami/)."
      },
      {
        "type": "h3",
        "text": "Turnkey, da concepção à casa pronta"
      },
      {
        "type": "p",
        "text": "Para quem deseja receber a residência mobiliada e pronta para morar. Coordenamos o projeto, a especificação, as compras, a entrega e a instalação dos itens incluídos. [Conheça o serviço turnkey](/pt/design-de-interiores-turnkey-miami/)."
      },
      {
        "type": "h3",
        "text": "Design Express, mobiliário para apartamentos"
      },
      {
        "type": "p",
        "text": "Se o imóvel está pronto e não precisa de uma reforma significativa, planejamos o mobiliário, a iluminação e a decoração com um cronograma mais focado. [Conheça o Design Express](/pt/mobiliar-apartamento-miami/)."
      },
      {
        "type": "h3",
        "text": "Marcenaria sob medida"
      },
      {
        "type": "p",
        "text": "Armários, painéis de TV, bibliotecas, bares e outros elementos personalizados para as dimensões e necessidades da sua casa. [Conheça nossa marcenaria sob medida](/pt/marcenaria-sob-medida-miami/)."
      },
      {
        "type": "h3",
        "text": "Espaços comerciais e hospitalidade"
      },
      {
        "type": "p",
        "text": "Projetos de interiores para espaços comerciais, salões e hotelaria boutique, com atenção ao fluxo, aos materiais e à experiência de uso. [Veja o serviço de hospitalidade (em inglês)](/hospitality-interior-design-miami/)."
      },
      {
        "type": "h2",
        "text": "Da primeira conversa à instalação"
      },
      {
        "type": "p",
        "text": "Começamos entendendo o imóvel, seu estilo de vida, o investimento previsto e o prazo desejado. A partir daí, definimos o escopo, desenvolvemos o conceito e as especificações, coordenamos as compras e acompanhamos a instalação prevista. Quem mora fora da Flórida pode participar das decisões remotamente."
      },
      {
        "type": "h2",
        "text": "Conheça nossos projetos"
      },
      {
        "type": "p",
        "text": "Veja a [residência de North Miami](/projects/home-aa/), onde a madeira, a marcenaria e a iluminação integrada conectam a entrada, a cozinha e a sala. Explore também a [residência à beira d'água em Delray Beach](/projects/home-fl/) e o [portfólio completo (em inglês)](/projects/)."
      },
      {
        "type": "p",
        "text": "Atendemos Miami e outras cidades do sul da Flórida, incluindo North Miami, Aventura, Sunny Isles Beach, Bal Harbour, Boca Raton, Coral Gables e Miami Beach. [Veja as regiões atendidas (em inglês)](/locations/)."
      },
      {
        "type": "h2",
        "text": "Vamos conversar sobre seu imóvel"
      },
      {
        "type": "p",
        "text": "Envie a localização do imóvel, a planta se tiver, os ambientes que deseja transformar e o prazo em que pretende usá-lo. Analisaremos o escopo para recomendar o serviço adequado."
      }
    ]
  },
  {
    "lang": "es-US",
    "kind": "home",
    "canonical": "/es/",
    "seoTitle": "Diseño de Interiores en Miami | Paula Ambrosio",
    "description": "Estudio de diseño de interiores de lujo en Miami. Diseño integral, mobiliario, carpintería a medida e instalación de viviendas en el sur de Florida.",
    "title": "Diseño de interiores de lujo en Miami",
    "hero": "Diseñamos, renovamos y amueblamos casas, apartamentos y áticos en el sur de Florida. Desde la primera propuesta de distribución hasta los muebles, los acabados, la carpintería a medida y la instalación, nuestro estudio coordina cada etapa. Si compras una propiedad a distancia, podemos empezar a planificar antes de la entrega de las llaves.",
    "blocks": [
      {
        "type": "h2",
        "text": "Un diseño pensado para tu forma de vivir"
      },
      {
        "type": "p",
        "text": "Paula y Amanda Ambrosio dirigen el estudio con más de dos décadas de experiencia. Combinamos la planificación de espacios, la selección cuidadosa de materiales y la coordinación con proveedores para crear interiores que respondan a la vida cotidiana de sus propietarios. Paula habla portugués, inglés y español, lo que facilita la comunicación con clientes locales e internacionales."
      },
      {
        "type": "h2",
        "text": "Cómo podemos ayudarte"
      },
      {
        "type": "h3",
        "text": "Diseño residencial integral"
      },
      {
        "type": "p",
        "text": "Para casas y apartamentos que necesitan una nueva distribución, remodelación, acabados o mobiliario a medida. Cuando el proyecto incluye obras, colaboramos con arquitectos, contratistas autorizados y proveedores especializados. [Diseño residencial (en inglés)](/luxury-residential-interior-design-miami/)."
      },
      {
        "type": "h3",
        "text": "Diseño llave en mano"
      },
      {
        "type": "p",
        "text": "Para quienes desean recibir una vivienda amueblada y lista para habitar. Coordinamos el diseño, las especificaciones, las compras, la entrega y la instalación de los elementos incluidos. [Conoce el servicio llave en mano](/es/diseno-de-interiores-llave-en-mano-miami/)."
      },
      {
        "type": "h3",
        "text": "Design Express, mobiliario para apartamentos"
      },
      {
        "type": "p",
        "text": "Si tu vivienda está lista y no necesita una remodelación importante, planificamos los muebles, la iluminación y la decoración con un calendario más enfocado. [Conoce Design Express](/es/amueblar-apartamento-miami/)."
      },
      {
        "type": "h3",
        "text": "Carpintería a medida"
      },
      {
        "type": "p",
        "text": "Armarios, muebles para televisión, bibliotecas, bares y otros elementos diseñados para las dimensiones y necesidades de tu vivienda. [Carpintería a medida](/es/carpinteria-a-medida-miami/)."
      },
      {
        "type": "h3",
        "text": "Espacios comerciales y hotelería"
      },
      {
        "type": "p",
        "text": "Diseñamos interiores para espacios comerciales, salones de belleza y hoteles boutique, teniendo en cuenta la circulación, los materiales y la experiencia de quienes los utilizan. [Diseño para hotelería (en inglés)](/hospitality-interior-design-miami/)."
      },
      {
        "type": "h2",
        "text": "Desde la primera conversación hasta la instalación"
      },
      {
        "type": "p",
        "text": "Primero conocemos la propiedad, tu estilo de vida, la inversión prevista y el plazo deseado. Después definimos el alcance, desarrollamos el concepto y las especificaciones, coordinamos las compras y supervisamos la instalación prevista. Los propietarios que viven fuera de Florida pueden participar en las decisiones a distancia."
      },
      {
        "type": "h2",
        "text": "Conoce nuestros proyectos"
      },
      {
        "type": "p",
        "text": "En nuestra [residencia de North Miami](/projects/home-aa/), la madera, la carpintería y la iluminación integrada conectan la entrada, la cocina y la sala. También puedes explorar la [residencia frente al agua en Delray Beach](/projects/home-fl/) y nuestro [portafolio completo (en inglés)](/projects/)."
      },
      {
        "type": "p",
        "text": "Trabajamos en Miami y otras ciudades del sur de Florida, entre ellas North Miami, Aventura, Sunny Isles Beach, Bal Harbour, Boca Raton, Coral Gables y Miami Beach. [Consulta las zonas que atendemos (en inglés)](/locations/)."
      },
      {
        "type": "h2",
        "text": "Hablemos de tu propiedad"
      },
      {
        "type": "p",
        "text": "Envíanos la ubicación, el plano si lo tienes, los ambientes que quieres transformar y la fecha en que deseas disfrutar del inmueble. Revisaremos el alcance para recomendarte el servicio adecuado."
      }
    ]
  },
  {
    "lang": "pt-BR",
    "kind": "turnkey",
    "canonical": "/pt/design-de-interiores-turnkey-miami/",
    "seoTitle": "Design de Interiores Turnkey em Miami | Paula Ambrosio",
    "description": "Projeto turnkey em Miami para uma casa pronta para morar. Design, acabamentos, móveis, marcenaria, compras, logística e instalação coordenados.",
    "title": "Design de interiores turnkey em Miami",
    "hero": "Do primeiro estudo de layout à residência mobiliada e pronta para morar.",
    "blocks": [
      {
        "type": "h2",
        "text": "O que é um projeto turnkey?"
      },
      {
        "type": "p",
        "text": "Turnkey é um serviço de design de interiores completo, com coordenação do conceito à entrega dos ambientes definidos no projeto. Em vez de administrar separadamente as escolhas de materiais, os pedidos de mobiliário, as entregas e os instaladores, você acompanha um processo organizado por um único studio."
      },
      {
        "type": "p",
        "text": "O serviço é indicado para casas, apartamentos de luxo, coberturas e segundas residências em Miami e no sul da Flórida. É especialmente útil para quem compra um imóvel à distância ou precisa transformar a residência com um escopo mais amplo."
      },
      {
        "type": "h2",
        "text": "O que pode incluir"
      },
      {
        "type": "p",
        "text": "O escopo é apresentado de acordo com o imóvel e as necessidades do cliente:"
      },
      {
        "type": "ul",
        "items": [
          "Planejamento de layout, circulação e distribuição do mobiliário.",
          "Estudos em 3D para avaliar proporções, iluminação e acabamentos antes da execução.",
          "Especificação de materiais, cozinhas, banheiros e iluminação.",
          "Marcenaria e móveis sob medida, como painéis, armários e bancos.",
          "Seleção de móveis, tapetes, cortinas, obras de arte e acessórios.",
          "Coordenação de compras, recebimento, conferência, armazenamento, frete e instalação.",
          "Composição final dos ambientes e entrega."
        ]
      },
      {
        "type": "p",
        "text": "Quando há obra ou intervenções estruturais, trabalhamos em colaboração com empreiteiros devidamente licenciados, responsáveis pela execução da construção. O studio atua no design, nas especificações e na coordenação do projeto."
      },
      {
        "type": "h2",
        "text": "Como funciona para quem está fora dos Estados Unidos?"
      },
      {
        "type": "p",
        "text": "Podemos revisar a planta e os objetivos do imóvel antes da entrega das chaves, desde que as informações estejam disponíveis. A vistoria e as medidas reais são verificadas quando há acesso autorizado. Apresentamos as decisões de design para sua aprovação e coordenamos os fornecedores locais. O cronograma leva em conta o acesso à residência, as regras do condomínio, as aprovações necessárias e a disponibilidade dos itens."
      },
      {
        "type": "p",
        "text": "Paula fala português, inglês e espanhol. Você pode participar das principais decisões por vídeo e acompanhar a evolução do projeto à distância."
      },
      {
        "type": "h2",
        "text": "Do conceito à casa pronta"
      },
      {
        "type": "ol",
        "items": [
          "Entendemos seu estilo de vida, necessidades e investimento planejado.",
          "Desenvolvemos o layout, o conceito e a seleção de materiais.",
          "Revisamos a visualização em 3D e as especificações.",
          "Coordenamos pedidos, fornecedores e logística.",
          "Organizamos a instalação prevista e os últimos detalhes."
        ]
      },
      {
        "type": "p",
        "text": "O prazo e o investimento dependem do escopo aprovado. Os honorários de design são cotados separadamente."
      },
      {
        "type": "h2",
        "text": "Veja um exemplo do nosso trabalho"
      },
      {
        "type": "p",
        "text": "A [residência à beira d'água em Delray Beach](/projects/home-fl/) apresenta a integração de materiais, mobiliário, iluminação e marcenaria. Conheça também nossa [marcenaria sob medida](/pt/marcenaria-sob-medida-miami/)."
      },
      {
        "type": "p",
        "text": "Se o apartamento já está pronto e precisa principalmente de móveis e decoração, escolha o [Design Express](/pt/mobiliar-apartamento-miami/)."
      },
      {
        "type": "h2",
        "text": "Perguntas frequentes"
      },
      {
        "type": "h3",
        "text": "Posso contratar o studio antes de receber as chaves?"
      },
      {
        "type": "p",
        "text": "Sim. Podemos iniciar o planejamento com as informações disponíveis e confirmar as medidas e condições do imóvel quando houver acesso autorizado."
      },
      {
        "type": "h3",
        "text": "Turnkey inclui uma reforma?"
      },
      {
        "type": "p",
        "text": "O serviço pode incluir o design e a coordenação de uma reforma, conforme o escopo. A execução da construção e dos serviços estruturais cabe aos profissionais devidamente licenciados."
      },
      {
        "type": "h3",
        "text": "Existe um valor ou prazo fixo?"
      },
      {
        "type": "p",
        "text": "Não há um orçamento universal. O valor e o prazo são definidos depois de avaliar o imóvel, os ambientes, o mobiliário, os acabamentos, a marcenaria e as condições de instalação."
      },
      {
        "type": "h3",
        "text": "O studio atende clientes do Brasil?"
      },
      {
        "type": "p",
        "text": "Sim. Trabalhamos com proprietários locais e internacionais, e Paula fala português, inglês e espanhol."
      },
      {
        "type": "h2",
        "text": "Planeje sua chegada a Miami"
      },
      {
        "type": "p",
        "text": "Compartilhe a localização, a planta, o estado atual da residência e a data desejada. Assim podemos avaliar se um projeto turnkey é adequado."
      }
    ]
  },
  {
    "lang": "es-US",
    "kind": "turnkey",
    "canonical": "/es/diseno-de-interiores-llave-en-mano-miami/",
    "seoTitle": "Interiorismo Llave en Mano en Miami | Paula Ambrosio",
    "description": "Diseño de interiores llave en mano en Miami. Coordinamos diseño, acabados, muebles, carpintería, compras, logística e instalación.",
    "title": "Diseño de interiores llave en mano en Miami",
    "hero": "Desde la primera propuesta de distribución hasta una vivienda amueblada y lista para habitar.",
    "blocks": [
      {
        "type": "h2",
        "text": "¿Qué significa un proyecto llave en mano?"
      },
      {
        "type": "p",
        "text": "Es un servicio integral de diseño de interiores que coordina desde el concepto hasta la entrega de los ambientes definidos en el proyecto. En lugar de gestionar por separado materiales, pedidos de muebles, entregas e instaladores, participas en un proceso organizado por un solo estudio."
      },
      {
        "type": "p",
        "text": "El servicio está pensado para casas, apartamentos de lujo, áticos y segundas residencias en Miami y el sur de Florida. Es especialmente útil cuando compras una propiedad a distancia o necesitas transformar la vivienda con un alcance más amplio."
      },
      {
        "type": "h2",
        "text": "Qué puede incluir"
      },
      {
        "type": "p",
        "text": "Definimos el alcance en función de la propiedad y de las necesidades del cliente:"
      },
      {
        "type": "ul",
        "items": [
          "Planificación de la distribución, circulación y ubicación del mobiliario.",
          "Visualizaciones en 3D para evaluar proporciones, iluminación y acabados antes de ejecutar el proyecto.",
          "Especificación de materiales, cocinas, baños e iluminación.",
          "Carpintería y mobiliario a medida, incluidos paneles, armarios y bancos.",
          "Selección de muebles, alfombras, cortinas, arte y accesorios.",
          "Coordinación de compras, recepción, revisión, almacenamiento, transporte e instalación.",
          "Composición final de los ambientes y entrega."
        ]
      },
      {
        "type": "p",
        "text": "Cuando hay obras o intervenciones estructurales, colaboramos con contratistas debidamente autorizados, responsables de la ejecución de los trabajos de construcción. Nuestro estudio se encarga del diseño, las especificaciones y la coordinación del proyecto."
      },
      {
        "type": "h2",
        "text": "¿Cómo funciona si vives fuera de Estados Unidos?"
      },
      {
        "type": "p",
        "text": "Podemos revisar el plano y los objetivos de la propiedad antes de recibir las llaves, siempre que dispongamos de la información necesaria. La visita y las medidas reales se confirman cuando hay acceso autorizado. Presentamos las decisiones de diseño para tu aprobación y coordinamos a los proveedores locales. El calendario contempla el acceso a la propiedad, las normas del edificio, las aprobaciones necesarias y la disponibilidad de productos."
      },
      {
        "type": "p",
        "text": "Paula habla portugués, inglés y español. Puedes participar en las decisiones principales por videollamada y seguir la evolución del proyecto a distancia."
      },
      {
        "type": "h2",
        "text": "Del concepto a una vivienda lista para habitar"
      },
      {
        "type": "ol",
        "items": [
          "Conocemos tu estilo de vida, tus necesidades y la inversión prevista.",
          "Desarrollamos la distribución, el concepto y la selección de materiales.",
          "Revisamos las visualizaciones en 3D y las especificaciones.",
          "Coordinamos pedidos, proveedores y logística.",
          "Organizamos la instalación prevista y los últimos detalles."
        ]
      },
      {
        "type": "p",
        "text": "El plazo y la inversión dependen del alcance aprobado. Los honorarios de diseño se cotizan por separado."
      },
      {
        "type": "h2",
        "text": "Un ejemplo de nuestro trabajo"
      },
      {
        "type": "p",
        "text": "La [residencia frente al agua en Delray Beach](/projects/home-fl/) muestra la integración de materiales, mobiliario, iluminación y carpintería. Explora también nuestro servicio de [carpintería a medida](/es/carpinteria-a-medida-miami/)."
      },
      {
        "type": "p",
        "text": "Si tu apartamento está listo y necesita principalmente muebles y decoración, conoce [Design Express](/es/amueblar-apartamento-miami/)."
      },
      {
        "type": "h2",
        "text": "Preguntas frecuentes"
      },
      {
        "type": "h3",
        "text": "¿Puedo contratar al estudio antes de recibir las llaves?"
      },
      {
        "type": "p",
        "text": "Sí. Podemos empezar a planificar con la información disponible y confirmar las medidas y condiciones cuando haya acceso autorizado."
      },
      {
        "type": "h3",
        "text": "¿Un proyecto llave en mano incluye remodelación?"
      },
      {
        "type": "p",
        "text": "Puede incluir el diseño y la coordinación de una remodelación, según el alcance. La ejecución de la construcción y de los trabajos estructurales corresponde a profesionales debidamente autorizados."
      },
      {
        "type": "h3",
        "text": "¿Hay un precio o plazo fijo?"
      },
      {
        "type": "p",
        "text": "No existe un presupuesto universal. El precio y el plazo se definen después de evaluar la propiedad, los ambientes, el mobiliario, los acabados, la carpintería y las condiciones de instalación."
      },
      {
        "type": "h3",
        "text": "¿Atienden a clientes internacionales que hablan español?"
      },
      {
        "type": "p",
        "text": "Sí. Trabajamos con propietarios locales e internacionales. Paula habla español, inglés y portugués."
      },
      {
        "type": "h2",
        "text": "Planifica tu llegada a Miami"
      },
      {
        "type": "p",
        "text": "Comparte la ubicación, el plano, el estado actual de la vivienda y la fecha deseada. Así podremos evaluar si un proyecto llave en mano es la opción adecuada."
      }
    ]
  },
  {
    "lang": "pt-BR",
    "kind": "express",
    "canonical": "/pt/mobiliar-apartamento-miami/",
    "seoTitle": "Mobiliar apartamento em Miami | Paula Ambrosio",
    "description": "Mobiliário, iluminação, entrega, instalação e decoração para apartamentos prontos e segundas residências em Miami. Conheça o Design Express.",
    "title": "Mobiliário e decoração para apartamentos em Miami",
    "hero": "Design Express é o nosso serviço para quem quer mobiliar e decorar uma residência que já está pronta, sem uma reforma significativa.",
    "blocks": [
      {
        "type": "h2",
        "text": "Um apartamento pronto para receber você"
      },
      {
        "type": "p",
        "text": "Comprar um imóvel é apenas o começo. É preciso escolher móveis que caibam no espaço, resolver a iluminação, organizar pedidos e coordenar entregas com as regras do condomínio. O Design Express reúne essas etapas em um processo de decisões concentradas, para que você possa planejar sua chegada."
      },
      {
        "type": "p",
        "text": "É indicado para apartamentos novos ou existentes, segundas residências e casas de temporada que já estejam em condições de receber o mobiliário. Se o escopo exigir uma reforma ampla ou fabricação complexa de peças sob medida, considere nosso [serviço turnkey](/pt/design-de-interiores-turnkey-miami/)."
      },
      {
        "type": "h2",
        "text": "O que está incluído no escopo aprovado"
      },
      {
        "type": "ul",
        "items": [
          "Conceito, layout e circulação de cada ambiente.",
          "Seleção de móveis, iluminação, tapetes e acabamentos previstos.",
          "Visualização em 3D quando agrega valor à decisão.",
          "Coordenação de compras, fornecedores, recebimento e conferência.",
          "Organização da entrega, montagem e instalação.",
          "Arte, acessórios e composição final dos ambientes, de acordo com o projeto."
        ]
      },
      {
        "type": "h2",
        "text": "Como funciona"
      },
      {
        "type": "ol",
        "items": [
          "Conversamos sobre o imóvel, seu estilo, as necessidades e a data em que deseja usá-lo.",
          "Definimos uma direção de design e o layout para aprovação.",
          "Apresentamos as escolhas e os valores dos itens antes de liberar pedidos.",
          "Coordenamos as compras, os fornecedores e a logística.",
          "Organizamos a instalação, a composição e a entrega dos ambientes incluídos."
        ]
      },
      {
        "type": "h2",
        "text": "Em quanto tempo o apartamento pode ficar pronto?"
      },
      {
        "type": "p",
        "text": "Projetos elegíveis podem ficar prontos em apenas 40 dias. O prazo depende do acesso ao imóvel, do escopo, das exigências do condomínio e da disponibilidade de produtos. Confirmamos o cronograma por escrito antes de fazer pedidos. Não é um prazo garantido para todos os imóveis."
      },
      {
        "type": "p",
        "text": "Se você mora no Brasil ou em outro país, podemos organizar as decisões à distância. A equipe local coordena as etapas previstas até a instalação e Paula fala português, inglês e espanhol."
      },
      {
        "type": "h2",
        "text": "Veja referências do nosso portfólio"
      },
      {
        "type": "p",
        "text": "Explore a [residência de North Miami](/projects/home-aa/) e a [residência em um edifício de Boca Raton](/projects/home-s/), com soluções de mobiliário, iluminação e marcenaria. São exemplos de nosso trabalho e não implicam que o respectivo escopo tenha sido executado com Design Express. [Veja todos os projetos (em inglês)](/projects/)."
      },
      {
        "type": "h2",
        "text": "Perguntas frequentes"
      },
      {
        "type": "h3",
        "text": "O Design Express serve para apartamentos recém entregues?"
      },
      {
        "type": "p",
        "text": "Sim, desde que estejam em condições de receber móveis e o escopo seja adequado. Confirmamos o que ainda precisa ser feito antes de definir o cronograma."
      },
      {
        "type": "h3",
        "text": "É necessário reformar o apartamento?"
      },
      {
        "type": "p",
        "text": "Não. O serviço é voltado a imóveis que não exigem reforma significativa. Para um escopo de obra mais amplo, recomendamos avaliar o serviço turnkey."
      },
      {
        "type": "h3",
        "text": "Posso aprovar minhas escolhas de móveis à distância?"
      },
      {
        "type": "p",
        "text": "Sim. Podemos apresentar as decisões e acompanhar o processo remotamente."
      },
      {
        "type": "h3",
        "text": "Existe um pacote de preço fixo?"
      },
      {
        "type": "p",
        "text": "O investimento depende dos ambientes, das peças selecionadas e do escopo. Os honorários de design são cotados separadamente; enviamos as informações de valores para aprovação antes dos pedidos."
      },
      {
        "type": "h2",
        "text": "Vamos planejar seu apartamento em Miami"
      },
      {
        "type": "p",
        "text": "Envie a localização, a planta se tiver, os ambientes que pretende mobiliar e a data desejada. Avaliaremos o seu projeto e a viabilidade do Design Express."
      }
    ]
  },
  {
    "lang": "es-US",
    "kind": "express",
    "canonical": "/es/amueblar-apartamento-miami/",
    "seoTitle": "Amueblar apartamento en Miami | Paula Ambrosio",
    "description": "Muebles, iluminación, entrega, instalación y decoración para apartamentos listos y segundas residencias en Miami. Conoce Design Express.",
    "title": "Mobiliario y decoración para apartamentos en Miami",
    "hero": "Design Express es nuestro servicio para quienes desean amueblar y decorar una vivienda que ya está lista y no requiere una remodelación importante.",
    "blocks": [
      {
        "type": "h2",
        "text": "Un apartamento listo para recibirte"
      },
      {
        "type": "p",
        "text": "Comprar una propiedad es solo el comienzo. Hay que elegir muebles que se adapten al espacio, resolver la iluminación, organizar pedidos y coordinar las entregas con las normas del edificio. Design Express reúne estas etapas en un proceso de decisiones enfocadas para que puedas planificar tu llegada."
      },
      {
        "type": "p",
        "text": "Está pensado para apartamentos nuevos o existentes, segundas residencias y viviendas de temporada que ya estén en condiciones de recibir muebles. Si el proyecto requiere una remodelación amplia o una fabricación compleja a medida, considera nuestro [servicio llave en mano](/es/diseno-de-interiores-llave-en-mano-miami/)."
      },
      {
        "type": "h2",
        "text": "Qué incluye el alcance aprobado"
      },
      {
        "type": "ul",
        "items": [
          "Concepto, distribución y circulación de cada ambiente.",
          "Selección de muebles, iluminación, alfombras y acabados previstos.",
          "Visualización en 3D cuando aporta valor a la decisión.",
          "Coordinación de compras, proveedores, recepción y revisión.",
          "Organización de la entrega, montaje e instalación.",
          "Arte, accesorios y composición final de los ambientes, de acuerdo con el proyecto."
        ]
      },
      {
        "type": "h2",
        "text": "Cómo funciona"
      },
      {
        "type": "ol",
        "items": [
          "Hablamos sobre la vivienda, tu estilo, tus necesidades y la fecha en que deseas disfrutarla.",
          "Definimos una propuesta de diseño y distribución para tu aprobación.",
          "Presentamos la selección y los valores de los elementos antes de realizar los pedidos.",
          "Coordinamos compras, proveedores y logística.",
          "Organizamos la instalación, la composición final y la entrega de los ambientes incluidos."
        ]
      },
      {
        "type": "h2",
        "text": "¿En cuánto tiempo puede estar listo el apartamento?"
      },
      {
        "type": "p",
        "text": "Los proyectos elegibles pueden estar listos en tan solo 40 días. El plazo depende del acceso a la propiedad, el alcance, las normas del edificio y la disponibilidad de productos. Confirmamos el calendario por escrito antes de realizar pedidos. No es un plazo garantizado para todas las propiedades."
      },
      {
        "type": "p",
        "text": "Si vives en otro país o fuera de Florida, podemos organizar las decisiones a distancia. El equipo local coordina las etapas previstas hasta la instalación. Paula habla español, inglés y portugués."
      },
      {
        "type": "h2",
        "text": "Explora nuestro portafolio"
      },
      {
        "type": "p",
        "text": "Conoce la [residencia de North Miami](/projects/home-aa/) y la [residencia en un edificio de Boca Raton](/projects/home-s/), con soluciones de mobiliario, iluminación y carpintería. Son referencias de nuestro trabajo y no implican que esos proyectos se hayan ejecutado con Design Express. [Ver todos los proyectos (en inglés)](/projects/)."
      },
      {
        "type": "h2",
        "text": "Preguntas frecuentes"
      },
      {
        "type": "h3",
        "text": "¿Design Express funciona para apartamentos recién entregados?"
      },
      {
        "type": "p",
        "text": "Sí, siempre que estén en condiciones de recibir muebles y que el alcance sea adecuado. Confirmamos los trabajos pendientes antes de definir el calendario."
      },
      {
        "type": "h3",
        "text": "¿Es necesario remodelar el apartamento?"
      },
      {
        "type": "p",
        "text": "No. El servicio está pensado para viviendas que no necesitan una remodelación importante. Para obras de mayor alcance, recomendamos evaluar el servicio llave en mano."
      },
      {
        "type": "h3",
        "text": "¿Puedo aprobar la selección de muebles a distancia?"
      },
      {
        "type": "p",
        "text": "Sí. Podemos presentar las decisiones y seguir el proceso de manera remota."
      },
      {
        "type": "h3",
        "text": "¿Hay un paquete de precio fijo?"
      },
      {
        "type": "p",
        "text": "La inversión depende de los ambientes, las piezas seleccionadas y el alcance. Los honorarios de diseño se cotizan por separado y presentamos los importes para aprobación antes de realizar los pedidos."
      },
      {
        "type": "h2",
        "text": "Planifiquemos tu apartamento en Miami"
      },
      {
        "type": "p",
        "text": "Envíanos la ubicación, el plano si lo tienes, los ambientes que quieres amueblar y la fecha deseada. Revisaremos tu proyecto y la viabilidad de Design Express."
      }
    ]
  },
{
  "lang": "pt-BR",
  "kind": "millwork",
  "canonical": "/pt/marcenaria-sob-medida-miami/",
  "seoTitle": "Marcenaria Sob Medida em Miami | Paula Ambrosio",
  "description": "Projeto de marcenaria sob medida em Miami: cozinhas, armários, closets, painéis de TV e móveis planejados, com fabricação e instalação coordenadas.",
  "title": "Marcenaria sob medida em Miami",
  "hero": "Desenhamos armários, closets, painéis de TV e móveis planejados para a sua residência em Miami e no sul da Flórida. O projeto considera o espaço real, a iluminação, os acabamentos e a sua rotina.",
  "blocks": [
    {
      "type": "h2",
      "text": "O que é marcenaria sob medida?"
    },
    {
      "type": "p",
      "text": "Se você procura um marceneiro em Miami para um projeto de interiores, começamos pelo desenho e pela especificação de cada peça. Nosso studio desenvolve o layout e os detalhes de materiais e ferragens e pode coordenar a fabricação e a instalação com parceiros, conforme o escopo contratado. Não oferecemos reparos gerais de carpintaria como serviço avulso."
    },
    {
      "type": "h2",
      "text": "Armários de cozinha e banheiro"
    },
    {
      "type": "p",
      "text": "Planejamos o armazenamento, a altura das bancadas, os eletrodomésticos e a circulação antes de definir portas, gavetas e acabamentos. Em banheiros, a marcenaria deve dialogar com a iluminação, as instalações hidráulicas e as condições de umidade. Confirmamos as medidas e as responsabilidades antes da fabricação."
    },
    {
      "type": "h2",
      "text": "Closets, painéis e móveis planejados"
    },
    {
      "type": "p",
      "text": "Um closet pode combinar áreas para roupas longas, gavetas, sapatos e iluminação. Em uma sala, painéis de TV, estantes e armários embutidos precisam acomodar equipamentos e prever os pontos elétricos. A [residência de Coral Gables (em inglês)](/projects/home-it/) e a [residência de Boca Raton (em inglês)](/projects/home-tr/) mostram exemplos de estantes e painéis integrados ao projeto."
    },
    {
      "type": "h2",
      "text": "Marcenaria para apartamentos e condomínios"
    },
    {
      "type": "p",
      "text": "Em Miami, Aventura, Bal Harbour e Sunny Isles Beach, verificamos o acesso ao imóvel, as dimensões reais, o tamanho dos elevadores e as regras de entrega e instalação do edifício. Quando o trabalho envolve obra ou instalações que exigem profissionais licenciados, colaboramos com os profissionais apropriados. Conheça também nosso [guia de reforma de condomínios (em inglês)](/condo-renovation-interior-design-miami/)."
    },
    {
      "type": "h2",
      "text": "Perguntas frequentes"
    },
    {
      "type": "h3",
      "text": "Posso começar com um único ambiente?"
    },
    {
      "type": "p",
      "text": "Sim. Podemos avaliar uma cozinha, um closet, um painel de TV ou outro ambiente e definir o escopo adequado."
    },
    {
      "type": "h3",
      "text": "Vocês fabricam e instalam os móveis?"
    },
    {
      "type": "p",
      "text": "O studio desenvolve o design e as especificações e pode coordenar fabricação e instalação com parceiros conforme o escopo aprovado. As responsabilidades e as condições são definidas na proposta."
    },
    {
      "type": "h3",
      "text": "Como solicitar um orçamento?"
    },
    {
      "type": "p",
      "text": "Compartilhe a localização do imóvel, fotos ou planta, os ambientes desejados e o prazo. O orçamento é personalizado segundo as medidas, os materiais e o escopo."
    },
    {
      "type": "h2",
      "text": "Planeje seu projeto em português"
    },
    {
      "type": "p",
      "text": "Se você precisa de uma residência completa, conheça também o [projeto turnkey em Miami](/pt/design-de-interiores-turnkey-miami/). Podemos conversar em português sobre as prioridades da sua casa, mesmo que você esteja fora dos Estados Unidos."
    }
  ]
},
{
  "lang": "es-US",
  "kind": "millwork",
  "canonical": "/es/carpinteria-a-medida-miami/",
  "seoTitle": "Carpintería a Medida en Miami | Paula Ambrosio",
  "description": "Diseño de carpintería a medida en Miami: gabinetes de cocina, baños, closets, paneles y muebles empotrados. Coordinación con fabricantes e instaladores.",
  "title": "Carpintería a medida en Miami",
  "hero": "Diseñamos gabinetes, armarios, muebles para televisión y soluciones de almacenamiento a medida para viviendas en Miami y el sur de Florida, considerando la distribución, los materiales y la forma de vivir.",
  "blocks": [
    {
      "type": "h2",
      "text": "Diseño de carpintería a medida"
    },
    {
      "type": "p",
      "text": "Si buscas un carpintero o fabricante de gabinetes en Miami para un proyecto de interiores, nuestro estudio empieza por el diseño y las especificaciones de cada pieza. Podemos coordinar la fabricación y la instalación con colaboradores según el alcance acordado. No ofrecemos reparaciones generales de carpintería como servicio independiente."
    },
    {
      "type": "h2",
      "text": "Gabinetes de cocina y muebles de baño"
    },
    {
      "type": "p",
      "text": "Planificamos el almacenamiento, los electrodomésticos, la altura de las superficies y la circulación antes de seleccionar puertas, cajones y acabados. En los baños, el mobiliario debe coordinarse con la iluminación, las instalaciones y las condiciones de humedad. Confirmamos las dimensiones y responsabilidades antes de fabricar."
    },
    {
      "type": "h2",
      "text": "Closets, paneles de madera y muebles empotrados"
    },
    {
      "type": "p",
      "text": "Un vestidor puede integrar zonas para ropa larga, cajones, zapatos e iluminación. En la sala, los muebles para televisión, las bibliotecas y los gabinetes empotrados requieren espacio para equipos y coordinación eléctrica. La [residencia de Coral Gables (en inglés)](/projects/home-it/) y la [residencia de Boca Raton (en inglés)](/projects/home-tr/) ilustran soluciones integradas al diseño."
    },
    {
      "type": "h2",
      "text": "Carpintería para apartamentos y condominios"
    },
    {
      "type": "p",
      "text": "En Miami, Aventura, Bal Harbour y Sunny Isles Beach, revisamos las medidas reales, el acceso al inmueble, el tamaño de los ascensores y las normas del edificio para entregas e instalación. Cuando el alcance exige un contratista autorizado, colaboramos con los profesionales correspondientes. Consulta nuestra [guía de remodelación de condominios (en inglés)](/condo-renovation-interior-design-miami/)."
    },
    {
      "type": "h2",
      "text": "Preguntas frecuentes"
    },
    {
      "type": "h3",
      "text": "¿Puedo empezar con una sola habitación?"
    },
    {
      "type": "p",
      "text": "Sí. Podemos evaluar una cocina, un closet, un mueble para televisión u otra área para definir el alcance adecuado."
    },
    {
      "type": "h3",
      "text": "¿Fabrican e instalan los muebles?"
    },
    {
      "type": "p",
      "text": "El estudio desarrolla el diseño y las especificaciones y puede coordinar la fabricación e instalación con colaboradores según el alcance aprobado. Las responsabilidades se definen en la propuesta."
    },
    {
      "type": "h3",
      "text": "¿Cómo solicito una cotización?"
    },
    {
      "type": "p",
      "text": "Comparte la ubicación, las fotos o el plano, las áreas que deseas transformar y el plazo. La cotización se prepara según las dimensiones, materiales y alcance."
    },
    {
      "type": "h2",
      "text": "Planifiquemos tu proyecto en español"
    },
    {
      "type": "p",
      "text": "Para amueblar y diseñar una vivienda completa, conoce nuestro [servicio llave en mano en Miami](/es/diseno-de-interiores-llave-en-mano-miami/). Podemos conversar en español, también si vives fuera de Estados Unidos."
    }
  ]
}
];
