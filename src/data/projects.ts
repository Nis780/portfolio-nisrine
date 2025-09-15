export interface Project {
  id: string;
  title: string;
  period: string;
  context: string;
  role: string;
  description: string;
  stack: string[];
  features: string[];
  results: string[];
  images: string[];
  links: {
    demo?: string;
    github?: string;
  };
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'zine-capital-invest',
    title: 'Zine Capital Invest',
    period: 'Avril - Mai 2025',
    context: 'Projet de Fin d\'Études (PFE)',
    role: 'Développeuse Full-Stack',
    description: 'Site vitrine avec catalogue de produits et système de gestion des commandes pour une entreprise d\'investissement.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    features: [
      'Catalogue produits dynamique',
      'Système de commandes en ligne',
      'Envoi automatique des commandes aux administrateurs',
      'Interface d\'administration',
      'Design responsive et moderne'
    ],
    results: [
      'Amélioration de la présence digitale de l\'entreprise',
      'Processus de commande fluidifié',
      'Réduction du temps de traitement des demandes',
      'Interface utilisateur intuitive et professionnelle'
    ],
    images: ['/placeholder-project-1.jpg'],
    links: {
      demo: '#',
      github: '#'
    },
    featured: true
  },
  {
    id: 'reseau-social-ofppt',
    title: 'Réseau Social Lauréats OFPPT',
    period: 'Mai 2024',
    context: 'Hackathon OFPPT',
    role: 'Développeuse Front-end & Back-end',
    description: 'Plateforme de réseau social dédiée aux lauréats de l\'OFPPT avec fonctionnalités de chat, publications et gestion de profils.',
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Express'],
    features: [
      'Chat en temps réel entre utilisateurs',
      'Système de publications et interactions',
      'Gestion complète des profils utilisateurs',
      'Notifications en temps réel',
      'Interface moderne et responsive'
    ],
    results: [
      'Création d\'une communauté engagée',
      'Facilitation des échanges entre lauréats',
      'Plateforme de networking professionnelle',
      'Solution technique innovante développée en temps limité'
    ],
    images: ['/placeholder-project-2.jpg'],
    links: {
      demo: '#',
      github: '#'
    },
    featured: true
  }
];

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id);
};

export const getFeaturedProjects = (): Project[] => {
  return projects.filter(project => project.featured);
};