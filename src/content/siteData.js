import {
  BadgeCheck,
  Building2,
  Camera,
  Clapperboard,
  Gem,
  Handshake,
  Megaphone,
  Mic2,
  MonitorUp,
  ShieldCheck,
  Sparkles,
  Target,
  Wand2,
} from 'lucide-react'

export const navItems = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Vision', href: '#vision' },
  { label: 'Services', href: '#services' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Partenaires', href: '#partenaires' },
  { label: 'Contact', href: '#contact' },
]

export const heroKeywords = [
  'Strategy',
  'Public Relations',
  'Events',
  'Media',
  'Influence',
  'Kinshasa',
]

export const mainServices = [
  {
    title: 'Business Development',
    eyebrow: 'Marque, croissance et communauté',
    icon: Target,
    summary:
      'Des stratégies de communication qui clarifient le message, renforcent l’image et créent de la traction sur le terrain.',
    items: [
      'Stratégie marketing',
      'Stratégie de communication',
      'Image de marque',
      'Identité visuelle',
      'Accompagnement personnalisé',
      'Marketing d’influence',
      'Community management',
    ],
  },
  {
    title: 'Aménagement d’espaces',
    eyebrow: 'Espaces commerciaux et expériences',
    icon: Building2,
    summary:
      'Des environnements pensés pour accueillir, impressionner et rendre la marque tangible dans chaque détail.',
    items: [
      'Design d’espace commercial ou événementiel',
      'Design événementiel',
      'Branding',
      'Mood board',
      'Plans 3D',
    ],
  },
  {
    title: 'Captation & Production',
    eyebrow: 'Contenus, scène et audiovisuel',
    icon: Camera,
    summary:
      'Une chaîne créative complète pour produire des images fortes, des contenus utiles et des moments qui restent.',
    items: [
      'Location matériel podium et orchestre',
      'Location matériel photos et vidéos',
      'Script',
      'Publicité',
      'Capsules et interviews',
      'Documentaire / émission',
    ],
  },
]

export const partnerServices = [
  {
    title: 'Événementiel',
    icon: Sparkles,
    items: [
      'Marketing événementiel',
      'Création d’événements culturels, politiques ou festifs',
      'Organisation de conférences de presse',
      'Déjeuners et tables rondes',
      'Merch',
    ],
  },
  {
    title: 'Relations publiques',
    icon: Megaphone,
    items: ['Attaché presse', 'Relations publiques', 'Gestion d’image', 'Activation réseau'],
  },
  {
    title: 'Protocole VIP',
    icon: BadgeCheck,
    items: [
      'Protocole VIP aéroportuaire',
      'Hôtesses événementielles',
      'Service protocolaire premium',
    ],
  },
  {
    title: 'Concierge & sécurité',
    icon: ShieldCheck,
    items: ['Concierge', 'Sécurité rapprochée', 'Location de véhicules avec chauffeur'],
  },
]

export const projects = [
  {
    title: 'Campagnes de marque',
    icon: Wand2,
    image: '/projects/campagnes-marque.svg',
    description: 'Identité, lancement, influence, activation et contenus visuels.',
  },
  {
    title: 'Événements corporate',
    icon: Handshake,
    image: '/projects/evenements-corporate.svg',
    description: 'Conception, production, scénographie, protocole et coordination terrain.',
  },
  {
    title: 'Conférences de presse',
    icon: Mic2,
    image: '/projects/conferences-presse.svg',
    description: 'Relations médias, direction de message et expérience invitée.',
  },
  {
    title: 'Production audiovisuelle',
    icon: Clapperboard,
    image: '/projects/production-audiovisuelle.svg',
    description: 'Capsules, interviews, publicités, documentaires et émissions.',
  },
  {
    title: 'Expériences VIP',
    icon: Gem,
    image: '/projects/experiences-vip.svg',
    description: 'Accueil, mobilité, protocole, sécurité et accompagnement premium.',
  },
  {
    title: 'Activations terrain',
    icon: MonitorUp,
    image: '/projects/activations-terrain.svg',
    description: 'Dispositifs visibles, opérations locales et création de communauté.',
  },
]

export const whyMboka = [
  'Une connaissance réelle du terrain kinois',
  'Une approche visuelle forte',
  'Une expertise communication + événementiel',
  'Un réseau de partenaires opérationnels',
  'Une capacité à gérer l’image, la production et l’expérience terrain',
]

export const contact = {
  deborah: '+243 810 149 512',
  nick: '+243 813 034 958',
  email: 'rdcmboka@gmail.com',
  address: 'Avenue des Flamboyants, 11, Gombe, Kinshasa',
  rccm: 'CD/KNG/RCCM/23-B-00708',
  whatsappUrl:
    'https://wa.me/243810149512?text=Bonjour%20Mboka%20Group%2C%20je%20souhaite%20discuter%20d%27un%20projet.',
}
