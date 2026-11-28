export const routes = [
  {
    path: '/',
    name: 'home',
    meta: {
      showInNavBar: true,
      title: 'Tak for i år!',
      description: 'Velkommen til LAD DET GRO - Et projekt om at få grønt til at gro i Kolding',
      keywords: 'grønt, have, havedyrkning, kolding, bæredygtighed, lokalsamfund',
      image: 'https://laddetgro.dk/og-image-home.jpg',
      requiresAuth: false,
      hideOnMobile: false
    },
    component: () => import('@/components/Home.vue')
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
    path: '/more',
    name: 'more',
    meta: {
      showInNavBar: true,
      title: 'Mere',
      description: 'Læs mere om LAD DET GRO projektet og vores mission om grøn udvikling',
      keywords: 'grønt, kolding, bæredygtighed, miljø, nabofællesskab',
      image: 'https://laddetgro.dk/og-image-more.jpg',
      requiresAuth: false,
      hideOnMobile: false
    },
    component: () => import('@/components/More.vue')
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
