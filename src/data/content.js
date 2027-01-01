export const content = {
  meta: {
    appTitle: 'Asmara di Purwokerto',
    location: 'Purwokerto',
    temperature: '24°C',
    originCity: 'Kuningan, Jawa Barat',
    destinationCity: 'UNSOED Purwokerto',
    subtitle: 'Untukmu, dari setiap sore yang ingin disimpan',
  },

  media: {
    heroPhoto: '/images/foto-03.jpg',
    stickerPhoto: '/images/foto-05.jpg',
    albumCover: '/images/foto-05.jpg',
    airdropPreview: '/images/foto-04.jpg',
    unsoedGate: '/images/unsoed-gate.jpg',
    wallpaper: '/images/wallpaper-purwokerto.jpg',
    baturraden: '/images/baturraden.jpg',
    audio: '/audio/asmara.mp3',
  },

  // Scene 1: Desktop macOS + Floating Photos + AirDrop + Finder Recent
  scene1: {
    statusBar: {
      appName: 'Finder',
      menus: ['File', 'Edit', 'View', 'Go', 'Window'],
      locationText: 'Purwokerto • 24°C',
    },
    heroCaption: {
      lead: 'Aku cuma punya',
      accent: 'perasaan ini',
    },
    airdrop: {
      heading: 'AirDrop',
      prompt: '“memories” ingin mengirim foto untukmu',
      acceptLabel: 'Accept',
      declineLabel: 'Decline',
      dodgeMessages: [
        'Kenangan ini terlalu sayang untuk ditolak.',
        'Yakin mau dilewatkan begitu saja?',
        'Klik Accept ya, ada lagu yang menunggu.',
      ],
    },
    finder: {
      windowTitle: 'Recent',
      sidebar: ['Recents', 'AirDrop', 'Favorit', 'Purwokerto', 'Kuningan'],
      folders: ['bersamamu', 'unsoed', 'sore_pwt', 'kuningan'],
    },
  },

  // Scene 2: Your Library (Clean White Apple Music UI)
  scene2Library: {
    heading: 'Your Library',
    subtitle: 'Recently Saved • Kumpulan foto & momen favorit',
    pillNote: 'tetap di sini',
    sidebarNav: ['Home', 'Search', 'Your Library'],
    tabs: ['Playlists', 'Memories', 'UNSOED', 'Pinned'],
    cards: [
      {
        id: 'm1',
        title: 'Sore yang pelan',
        meta: 'Playlist • 14 kenangan',
        image: '/images/foto-03.jpg',
      },
      {
        id: 'm2',
        title: 'Momen kecil',
        meta: 'Favorit • 09 foto',
        image: '/images/foto-08.jpg',
      },
      {
        id: 'm3',
        title: 'Jam tenang',
        meta: 'Purwokerto • 24°C',
        image: '/images/foto-09.jpg',
      },
      {
        id: 'm4',
        title: 'Langkah pulang',
        meta: 'UNSOED • Grendeng',
        image: '/images/foto-12.jpg',
      },
      {
        id: 'm5',
        title: 'Senyum favorit',
        meta: 'Album • pinned',
        image: '/images/foto-13.jpg',
      },
      {
        id: 'm6',
        title: 'Asmara — Silver',
        meta: 'Single • Now Playing',
        image: '/images/foto-15.jpg',
      },
    ],
  },

  // Scene 3: Now Playing (Maroon Velvet Background)
  scene2: {
    badge: 'Now Playing • Untuk Kamu',
    poeticHeading: 'masih tentang kamu',
    track: {
      title: 'Asmara',
      artist: 'Silver',
      album: 'Sore di Purwokerto',
      year: '2026',
      fallbackDurationSec: 222,
    },
    audioHint: 'Letakkan asmara.mp3 di public/audio/ untuk suara penuh',
    sidePhotos: [
      { image: '/images/foto-08.jpg', caption: 'Momen favorit yang selalu disimpan' },
      { image: '/images/foto-09.jpg', caption: 'Potongan sore di Purwokerto' },
    ],
    nextLabel: 'Buka Instagram',
  },

  // Scene 4: Instagram Profile (Clean White) -> IG Stories 3D (Pitch Black)
  scene4: {
    nextLabel: 'Polaroid Penutup',
    profile: {
      handle: 'revalyeaa',
      name: 'Tentang Kamu • UNSOED & Kuningan',
      avatar: '/images/foto-07.jpg',
      bio: 'Kuningan → Purwokerto.\nKumpulan foto, tawa kecil, dan sore yang selalu ingin diulang.',
      stats: [
        { label: 'posts', value: '17' },
        { label: 'kota', value: '2' },
        { label: 'lagu', value: '1' },
      ],
    },
    highlights: [
      {
        id: 'h1',
        label: 'Favorit',
        image: '/images/foto-02.jpg',
        timeAgo: '20m',
        locationTag: 'Purwokerto • 24°C',
        caption: 'Dari sekian banyak foto, momen seperti ini yang paling sering aku lihat ulang.',
      },
      {
        id: 'h2',
        label: 'Sore',
        image: '/images/foto-04.jpg',
        timeAgo: '16m',
        locationTag: 'Kampus Grendeng',
        caption: 'Sore yang terasa jauh lebih hangat setiap kali ada kamu di dalamnya.',
      },
      {
        id: 'h3',
        label: 'Baturraden',
        image: '/images/foto-05.jpg',
        timeAgo: '12m',
        locationTag: 'Kaki Gunung Slamet',
        caption: 'Udara sejuk, jalanan pelan, dan cerita yang tak pernah terasa cukup.',
      },
      {
        id: 'h4',
        label: 'Kuningan',
        image: '/images/foto-06.jpg',
        timeAgo: '8m',
        locationTag: 'Kuningan → Purwokerto',
        caption: 'Sedikit hangat dari Kuningan yang selalu ikut terbawa sampai sini.',
      },
      {
        id: 'h5',
        label: 'Random',
        image: '/images/foto-10.jpg',
        timeAgo: '2m',
        locationTag: 'Tersimpan',
        caption: 'Hal-hal sederhana yang tanpa sadar menjadi paling berarti.',
      },
    ],
    grid: [
      { id: 'g1', storyIndex: 0, image: '/images/foto-03.jpg', label: 'Sore' },
      { id: 'g2', storyIndex: 1, image: '/images/foto-08.jpg', label: 'Favorit' },
      { id: 'g3', storyIndex: 2, image: '/images/foto-09.jpg', label: 'Tenang' },
      { id: 'g4', storyIndex: 3, image: '/images/foto-12.jpg', label: 'Pulang' },
      { id: 'g5', storyIndex: 4, image: '/images/foto-13.jpg', label: 'Tawa' },
      { id: 'g6', storyIndex: 0, image: '/images/foto-15.jpg', label: 'Kita' },
    ],
  },

  // Scene 5: Penutup Polaroid Fan-Out (Maroon Velvet)
  scene5: {
    backLabel: 'Instagram',
    restartLabel: 'Putar Ulang',
    closingLine: 'tanpa terasa, sejauh ini.',
    polaroids: [
      {
        id: 'p1',
        image: '/images/foto-12.jpg',
        caption: 'yang selalu disimpan',
        date: 'PWT',
        tag: 'Kenangan',
        secret: 'Di antara hari-hari yang ramai, kamu selalu menjadi bagian paling tenang.',
      },
      {
        id: 'p2',
        image: '/images/foto-03.jpg',
        caption: 'sore yang hangat',
        date: '24°C',
        tag: 'Purwokerto',
        secret: 'Terima kasih sudah membuat setiap sore sederhana terasa layak untuk diingat.',
      },
      {
        id: 'p3',
        image: '/images/foto-08.jpg',
        caption: 'masih tentang kamu',
        date: 'Favorit',
        tag: 'Untukmu',
        secret: 'Kalau suatu hari kamu lupa seberapa berarti dirimu, buka lagi halaman ini pelan-pelan.',
      },
      {
        id: 'p4',
        image: '/images/foto-09.jpg',
        caption: 'dua kota satu cerita',
        date: 'JB → JT',
        tag: 'Kuningan',
        secret: 'Dari Kuningan sampai Purwokerto, jarak tidak pernah benar-benar terasa jauh.',
      },
      {
        id: 'p5',
        image: '/images/foto-15.jpg',
        caption: 'asmara — silver',
        date: 'Track 01',
        tag: 'Lagu',
        secret: 'Setiap kali lagu ini diputar lagi nanti, semoga senyummu selalu muncul lebih dulu.',
      },
    ],
  },
};
