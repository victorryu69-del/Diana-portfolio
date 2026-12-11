/*
  CONTEÚDO DO SITE — edite só este arquivo para trocar textos, projetos e links.
  Cada texto tem a versão em português (pt) e em inglês (en).
  Tudo que está marcado como PROVISÓRIO ainda é placeholder.
*/
window.CONTENT = {
  ui: {
    pt: {
      'meta.title': 'Diana Alcalde — Designer Gráfica',
      'hero.tag': 'DESIGNER GRÁFICA',
      'nav.trabalhos': 'trabalhos',
      'nav.sobre': 'sobre',
      'nav.contato': 'contatos',
      'proj.more': 'ver mais imagens',
      'proj.less': 'fechar',
      'sobre.title': 'sobre mim',
      'deck.drag': 'arraste ← →',
      'deck.tearAria': 'Rasgar o pacote',
      'deck.tearHint': 'arraste a faixa de cima para o lado e rasgue o pacote',
      'deck.centerSub': 'e essas são as partes que me compõem',
      'deck.soundOn': 'som: ligado',
      'deck.soundOff': 'som: desligado',
      'deck.throwHint': 'segure a carta e jogue pra qualquer lado',
      'deck.next': 'Próxima carta',
      'deck.photo': 'Foto',
      'deck.shuffle': 'embaralhar de novo',
      'back': 'voltar ao início ↑',
      'lang.label': 'Idioma'
    },
    en: {
      'meta.title': 'Diana Alcalde — Graphic Designer',
      'hero.tag': 'GRAPHIC DESIGNER',
      'nav.trabalhos': 'works',
      'nav.sobre': 'about',
      'nav.contato': 'contact',
      'proj.more': 'see more images',
      'proj.less': 'close',
      'sobre.title': 'about me',
      'deck.drag': 'drag ← →',
      'deck.tearAria': 'Tear the pack open',
      'deck.tearHint': 'drag the top strip sideways to tear the pack open',
      'deck.centerSub': 'and these are the pieces that make me',
      'deck.soundOn': 'sound: on',
      'deck.soundOff': 'sound: off',
      'deck.throwHint': 'hold the card and flick it any way you like',
      'deck.next': 'Next card',
      'deck.photo': 'Photo',
      'deck.shuffle': 'shuffle again',
      'back': 'back to top ↑',
      'lang.label': 'Language'
    }
  },

  // Sobre mim = pacote com 6 cartas + foto dela no centro do grimório.
  // Fotos: as 3 primeiras de cada coluna da "visão geral" (pasta cartas). A carta 6 é o Coringa,
  // com fotos que sobraram e que juntam um pouco de tudo.
  // PROVISÓRIO: rótulos e descrições até a Diana mandar os textos dela (desc '' = sem descrição).
  about: {
    photo: 'assets/sobre/diana.jpg',
    cards: [
      { label: { pt: 'Desde sempre em:', en: 'Always based in:' }, title: { pt: 'São Paulo', en: 'São Paulo' },
        desc: { pt: "Gosto muito de andar de ônibus olhando a cidade pela janela (menos no trânsito, aí não). Dizem que sou contemplativa, e deve ser por isso que museu é um dos meus lugares favoritos.", en: "I love riding the bus and watching the city go by through the window (except in traffic, then no). People say I'm contemplative, which is probably why museums are some of my favorite places." },
        photos: ['assets/sobre/sp-1.jpg', 'assets/sobre/sp-2.jpg', 'assets/sobre/sp-3.jpg'] },
      { label: { pt: 'Onde eu recarrego:', en: 'Where I recharge:' }, title: { pt: 'Praia', en: 'Beach' },
        desc: { pt: "Se em São Paulo eu já fico contemplando tudo, na praia é ainda mais. Sentar, ouvir o barulho das ondas e ficar perto da natureza é como eu descanso e recarrego de verdade.", en: "If I'm already contemplative in São Paulo, at the beach it's even more. Sitting down, listening to the waves and being close to nature is how I truly rest and recharge." },
        photos: ['assets/sobre/praia-1.jpg', 'assets/sobre/praia-2.jpg', 'assets/sobre/praia-3.jpg'] },
      { label: { pt: 'Pra desligar a cabeça:', en: 'To clear my head:' }, title: { pt: 'Esportes', en: 'Sports' },
        desc: { pt: "Quero ser uma pessoa ativa e funcional quando ficar mais velha, então treino todo dia, e hoje isso já faz parte de mim. Corrida, natação, musculação: topo quase tudo, menos esporte perigoso, que aí dá medo.", en: "I want to stay active and independent as I get older, so I train every day, and by now it's part of who I am. Running, swimming, lifting: I'm in for almost anything, except dangerous sports. Those scare me." },
        photos: ['assets/sobre/esportes-1.jpg', 'assets/sobre/esportes-2.jpg', 'assets/sobre/esportes-3.jpg'] },
      { label: { pt: 'Minha companhia:', en: 'My sidekick:' }, title: { pt: 'Alaska', en: 'Alaska' },
        desc: { pt: "Minha filha de quatro patas. Ganhei ela da minha mãe pra aprender a ter responsabilidade, e deu muito certo. É a gata mais fofa do mundo: minha Alasquinha.", en: "My four-legged daughter. My mom gave her to me so I'd learn some responsibility, and it really worked. She's the cutest cat in the world: my little Alaska." },
        photos: ['assets/sobre/alaska-1.jpg', 'assets/sobre/alaska-2.jpg', 'assets/sobre/alaska-3.jpg'] },
      { label: { pt: 'O que me move:', en: 'What moves me:' }, title: { pt: 'Arte & Cultura', en: 'Art & Culture' },
        desc: { pt: "Sou formada em design gráfico, mas a arte vem de antes: desde criança eu pinto, principalmente quadros. Foi isso que me fez enxergar propósito no design.", en: "I have a degree in graphic design, but art came first: I've been painting since I was a kid, mostly canvases. That's what made me see a purpose in design." },
        photos: ['assets/sobre/arte-1.jpg', 'assets/sobre/arte-2.jpg', 'assets/sobre/arte-3.jpg'] },
      { joker: true, label: { pt: 'E tudo mais:', en: 'And everything else:' }, title: { pt: 'Coringa', en: 'Wild card' },
        desc: { pt: "É sempre um desafio colocar em poucas cartas tudo que compõe a gente. O Coringa é isso: eu não sou esses pontos separados, sou tudo junto num lugar só.", en: "It's always hard to fit everything that makes you into a few cards. That's the Wild card: I'm not these separate pieces, I'm all of them in one place." },
        photos: ['assets/sobre/coringa-mandala.jpg', 'assets/sobre/coringa-livraria.jpg', 'assets/sobre/coringa-praia.jpg'] }
    ]
  },

  // PROVISÓRIO: links de contato
  contacts: [
    { label: 'E-mail', text: 'email@exemplo.com', href: 'mailto:email@exemplo.com' },
    { label: 'Instagram', text: '@usuario', href: 'https://www.instagram.com/' },
    { label: 'Behance', text: 'behance.net/usuario', href: 'https://www.behance.net/' },
    { label: 'LinkedIn', text: 'linkedin.com/in/usuario', href: 'https://www.linkedin.com/' }
  ],
  // Currículo em PDF (opcional): coloque o arquivo em assets/ e o caminho aqui, ex.: 'assets/curriculo-diana.pdf'
  cv: null,
  cvLabel: { pt: 'baixar currículo (PDF)', en: 'download résumé (PDF)' },

  // PROVISÓRIO: projetos. A primeira imagem é a capa; as outras abrem ao clicar.
  // Imagens reais: de preferência WebP, salvas em assets/projetos/
  projects: [
    {
      name: 'Lorem Ipsum',
      client: 'Cliente Um',
      year: 2026,
      desc: { pt: 'Identidade visual completa. Lorem ipsum dolor sit amet, consectetur adipiscing elit.', en: 'Full visual identity. Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
      images: ['assets/placeholder/p1-1.svg', 'assets/placeholder/p1-2.svg', 'assets/placeholder/p1-3.svg', 'assets/placeholder/p1-4.svg']
    },
    {
      name: 'Dolor Sit',
      client: 'Cliente Dois',
      year: 2025,
      desc: { pt: 'Projeto editorial. Sed do eiusmod tempor incididunt ut labore et dolore.', en: 'Editorial project. Sed do eiusmod tempor incididunt ut labore et dolore.' },
      images: ['assets/placeholder/p2-1.svg', 'assets/placeholder/p2-2.svg', 'assets/placeholder/p2-3.svg', 'assets/placeholder/p2-4.svg']
    },
    {
      name: 'Amet Studio',
      client: 'Cliente Três',
      year: 2025,
      desc: { pt: 'Campanha para social media. Ut enim ad minim veniam, quis nostrud.', en: 'Social media campaign. Ut enim ad minim veniam, quis nostrud.' },
      images: ['assets/placeholder/p3-1.svg', 'assets/placeholder/p3-2.svg', 'assets/placeholder/p3-3.svg', 'assets/placeholder/p3-4.svg']
    },
    {
      name: 'Consectetur',
      client: 'Cliente Quatro',
      year: 2024,
      desc: { pt: 'Embalagem e rótulo. Duis aute irure dolor in reprehenderit in voluptate.', en: 'Packaging and label. Duis aute irure dolor in reprehenderit in voluptate.' },
      images: ['assets/placeholder/p4-1.svg', 'assets/placeholder/p4-2.svg', 'assets/placeholder/p4-3.svg', 'assets/placeholder/p4-4.svg']
    },
    {
      name: 'Adipiscing',
      client: 'Cliente Cinco',
      year: 2024,
      desc: { pt: 'Cartaz e peças de evento. Excepteur sint occaecat cupidatat non proident.', en: 'Poster and event pieces. Excepteur sint occaecat cupidatat non proident.' },
      images: ['assets/placeholder/p5-1.svg', 'assets/placeholder/p5-2.svg', 'assets/placeholder/p5-3.svg', 'assets/placeholder/p5-4.svg']
    },
    {
      name: 'Elit Sed',
      client: 'Cliente Seis',
      year: 2023,
      desc: { pt: 'Livro ilustrado. Sunt in culpa qui officia deserunt mollit anim id est laborum.', en: 'Illustrated book. Sunt in culpa qui officia deserunt mollit anim id est laborum.' },
      images: ['assets/placeholder/p6-1.svg', 'assets/placeholder/p6-2.svg', 'assets/placeholder/p6-3.svg', 'assets/placeholder/p6-4.svg']
    }
  ]
};
