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
      'deck.count': '6 cartas',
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
      'deck.count': '6 cards',
      'deck.throwHint': 'hold the card and flick it any way you like',
      'deck.next': 'Next card',
      'deck.photo': 'Photo',
      'deck.shuffle': 'shuffle again',
      'back': 'back to top ↑',
      'lang.label': 'Language'
    }
  },

  // PROVISÓRIO: sobre mim = pacote com 6 cartas + foto dela no centro do grimório.
  // Cada carta: rótulo pequeno, título grande, descrição curta (opcional, pode ficar '') e 3 fotos (4:5, de preferência WebP).
  about: {
    photo: 'assets/placeholder/diana.svg',
    cards: [
      { label: { pt: 'Desde sempre em:', en: 'Always based in:' }, title: { pt: 'São Paulo', en: 'São Paulo' }, desc: { pt: 'Lorem ipsum dolor sit amet, consectetur.', en: 'Lorem ipsum dolor sit amet, consectetur.' },
        photos: ['assets/placeholder/cartas/c1-1.svg', 'assets/placeholder/cartas/c1-2.svg', 'assets/placeholder/cartas/c1-3.svg'] },
      { label: { pt: 'Lorem ipsum:', en: 'Lorem ipsum:' }, title: { pt: 'Dolor sit', en: 'Dolor sit' }, desc: { pt: 'Sed do eiusmod tempor incididunt ut labore.', en: 'Sed do eiusmod tempor incididunt ut labore.' },
        photos: ['assets/placeholder/cartas/c2-1.svg', 'assets/placeholder/cartas/c2-2.svg', 'assets/placeholder/cartas/c2-3.svg'] },
      { label: { pt: 'Consectetur:', en: 'Consectetur:' }, title: { pt: 'Adipiscing', en: 'Adipiscing' }, desc: { pt: 'Ut enim ad minim veniam, quis nostrud.', en: 'Ut enim ad minim veniam, quis nostrud.' },
        photos: ['assets/placeholder/cartas/c3-1.svg', 'assets/placeholder/cartas/c3-2.svg', 'assets/placeholder/cartas/c3-3.svg'] },
      { label: { pt: 'Sed do eiusmod:', en: 'Sed do eiusmod:' }, title: { pt: 'Tempor', en: 'Tempor' }, desc: { pt: 'Duis aute irure dolor in reprehenderit.', en: 'Duis aute irure dolor in reprehenderit.' },
        photos: ['assets/placeholder/cartas/c4-1.svg', 'assets/placeholder/cartas/c4-2.svg', 'assets/placeholder/cartas/c4-3.svg'] },
      { label: { pt: 'Ut labore:', en: 'Ut labore:' }, title: { pt: 'Magna aliqua', en: 'Magna aliqua' }, desc: { pt: 'Excepteur sint occaecat cupidatat.', en: 'Excepteur sint occaecat cupidatat.' },
        photos: ['assets/placeholder/cartas/c5-1.svg', 'assets/placeholder/cartas/c5-2.svg', 'assets/placeholder/cartas/c5-3.svg'] },
      { label: { pt: 'Quis nostrud:', en: 'Quis nostrud:' }, title: { pt: 'Ullamco', en: 'Ullamco' }, desc: { pt: '', en: '' },
        photos: ['assets/placeholder/cartas/c6-1.svg', 'assets/placeholder/cartas/c6-2.svg', 'assets/placeholder/cartas/c6-3.svg'] }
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
