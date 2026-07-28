export const routes = [
  {
    path: '/',
    name: 'home',
    meta: {
      showInNavBar: true,
      title: 'DET GROR!',
      description: 'Velkommen til LAD DET GRO - Et projekt om at få grønt til at gro i Kolding',
      keywords: 'grønt, have, havedyrkning, kolding, bæredygtighed, lokalsamfund',
      image: 'https://laddetgro.dk/og-image-home.jpg',
      requiresAuth: false,
      hideOnMobile: false
    },
    component: () => import('@/components/Home.vue')
  },
  {
    path: '/more',
    name: 'more',
    meta: {
      showInNavBar: true,
      title: 'LAD DET GRO',
      description: 'Læs mere om LAD DET GRO projektet og vores mission om grøn udvikling',
      keywords: 'grønt, kolding, bæredygtighed, miljø, nabofællesskab',
      image: 'https://laddetgro.dk/og-image-more.jpg',
      requiresAuth: false,
      hideOnMobile: false
    },
    component: () => import('@/components/More.vue')
  },
  {
    path: '/fgu',
    name: 'fgu',
    meta: {
      showInNavBar: true,
      title: 'Haven på FGU',
      description: 'FGU haven er en central del af LAD DET GRO projektet',
      keywords: 'fgu, haven, uddannelse, kolding, grønt, dyrkning, grønsag, grøntsagsdyrkning',
      image: 'https://laddetgro.dk/og-image-fgu.jpg',
      requiresAuth: false,
      hideOnMobile: false
    },
    component: () => import('@/components/FGU.vue')
  },
  {
    path: '/spisgroentdage',
    name: 'spisgroentdage',
    meta: {
      showInNavBar: true,
      title: 'Spis Grønt Dage',
      description: 'Spis Grønt Dage - Grøn madlavning og fællesspisning i Kolding',
      keywords: 'spis grønt, beredskab, bæredygtighed, kolding, fællesspisning, maddannelse, madkultur, fødevarer',
      image: 'https://laddetgro.dk/og-image-spisgroentdage.jpg',
      requiresAuth: false,
      hideOnMobile: false
    },
    component: () => import('@/components/SpisGroentDage.vue')
  },
  {
    path: '/kontakt',
    name: 'kontakt',
    meta: {
      showInNavBar: true,
      title: 'Kontakt',
      description: 'Kontakt LAD DET GRO for spørgsmål eller samarbejde',
      keywords: 'kontakt, kokketjans, kok, kolding, samarbejde, projekt',
      image: 'https://laddetgro.dk/og-image-kontakt.jpg',
      requiresAuth: false,
      hideOnMobile: false
    },
    component: () => import('@/components/Kontakt.vue')
  },
  {
    path: '/links',
    name: 'links',
    meta: {
      showInNavBar: true,
      title: 'Links',
      description: 'Brugbare links til projekter og organisationer inden for grønt og bæredygtighed',
      keywords: 'links, ressourcer, grønt, bæredygtighed, netværk, nabofællesskab',
      image: 'https://laddetgro.dk/og-image-links.jpg',
      requiresAuth: false,
      hideOnMobile: false
    },
    component: () => import('@/components/Links.vue')
  }
]
