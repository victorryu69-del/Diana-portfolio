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
        desc: { pt: "Nasci e cresci aqui, e o ritmo da cidade me deu energia para estar sempre em movimento. Entre tantas opções, fui descobrindo os lugares que gosto de voltar.", en: "I was born and raised here, and the city's pace gave me the energy to always keep moving. Among so many options, I've found the places I like to come back to." },
        photos: ['assets/sobre/sp-1.jpg', 'assets/sobre/sp-2.jpg', 'assets/sobre/sp-3.jpg'] },
      { label: { pt: 'Lugar favorito:', en: 'Favorite place:' }, title: { pt: 'Praia', en: 'Beach' },
        desc: { pt: "O Guarujá é a minha pausa de sempre, e algumas das minhas melhores memórias moram lá. É onde recarrego as energias e me aproximo da natureza.", en: "Guarujá has always been my break, and some of my best memories live there. It's where I recharge and get closer to nature." },
        photos: ['assets/sobre/praia-1.jpg', 'assets/sobre/praia-2.jpg', 'assets/sobre/praia-3.jpg'] },
      { label: { pt: 'Hobby favorito:', en: 'Favorite hobby:' }, title: { pt: 'Esporte', en: 'Sports' },
        desc: { pt: "O esporte sempre fez parte da minha vida, de formas diferentes. Aprendo um pouco com cada modalidade, e por isso gosto de experimentar tantas.", en: "Sports have always been part of my life, in different ways. I learn a little from each one, and that's why I like trying so many." },
        photos: ['assets/sobre/esportes-1.jpg', 'assets/sobre/esportes-2.jpg', 'assets/sobre/esportes-3.jpg'] },
      { label: { pt: 'Quem manda em casa:', en: 'Who runs the house:' }, title: { pt: 'Alaska', en: 'Alaska' },
        desc: { pt: "Minha companhia de cochilo e de filme, que adora brincar quase tanto quanto dormir. Escolhi o nome antes mesmo de adotá-la: gata preta, só podia ser Alaska.", en: "My nap and movie buddy, who loves playing almost as much as sleeping. I picked her name before I even adopted her: a black cat could only be Alaska." },
        photos: ['assets/sobre/alaska-1.jpg', 'assets/sobre/alaska-2.jpg', 'assets/sobre/alaska-3.jpg'] },
      { label: { pt: 'Antes do design:', en: 'Before design:' }, title: { pt: 'Arte e Cultura', en: 'Art & Culture' },
        desc: { pt: "O design veio da minha ligação com a arte, que começou no desenho e na pintura e hoje continua nas exposições que visito.", en: "Design came from my bond with art, which started with drawing and painting and today goes on in the exhibitions I visit." },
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
