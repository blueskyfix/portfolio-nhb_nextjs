export type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  alt: string;
  link?: string;
  tags?: string[];
  type: 'Site vitrine' | 'E-commerce' | 'Application web';
  featured?: boolean; // ← pour filtrer les projets mis en avant sur la home
};

export const projects: Project[] = [
  {
    id: 7,
    image: '/assets/Images/fileo.png',
    type: 'Application web',
    alt: 'FileoPDF',
    title: 'FileoPDF \n Hub de traitement de document',
    description:"Création d’un site ergonomique pour FileoPDF. Une structure pensée pour faciliter l’accès aux fonctionnalités de conversion, d’édition et de sécurisation des documents, afin de mieux présenter leurs outils et offres aux professionnels et particuliers.",
    link: 'https://www.fileopdf.com',
    featured: true,
  },
  {
    id: 12,
    image: '/assets/Images/mboa-237.png',
    type: 'Application web',
    alt: 'Mboa Food Espace restaurant',
    title: 'Mboa Food 237 \n Gestion de restaurant',
    description:
      "Application web de gestion de restaurant. Un tableau de bord suit en direct le chiffre d'affaires, les commandes et la cuisine, avec la gestion des tables, des plats, des provisions, des codes QR, des ventes, de l'équipe et des succursales.",
    link: 'https://restaurant-kappa-flame-64.vercel.app/',
    featured: true,
  },
      {
    id: 8,
    image: '/assets/Images/optimizer-agency.png',
    type: 'Site vitrine',
    alt: 'Optimizer Agency',
    title: 'Optimizer Agency \n Site vitrine Demo',
    description:
      "Conception d'un site vitrine pour une agence de branding et marketing digital. Une structure pensée pour présenter les services (stratégie de marque, design web, réseaux sociaux, publicité) et mettre en avant des résultats clients chiffrés afin de renforcer la crédibilité de l'agence.",
    link: 'https://organizer-agency-sarl.vercel.app/',
    featured: true,
  },
  {
    id: 14,
    image: '/assets/Images/traci.png',
    type: 'Site vitrine',
    alt: 'Traci Sarl Transit et logistique',
    title: 'Traci Sarl \n Site vitrine',
    description:
      "Site d'un transitaire de Douala actif depuis 1999. Il présente les services de dédouanement, fret maritime et aérien et entreposage, les routes depuis l'Asie et l'Europe via le port de Kribi, et un contact direct par WhatsApp.",
    link: 'https://traci-sarl.vercel.app/',
  },
  {
    id: 11,
    image: '/assets/Images/makekse.png',
    type: 'Application web',
    alt: 'Makeksè Évaluations par IA',
    title: 'Makeksè \n Plateforme de quiz avec IA',
    description:
      "Plateforme d'évaluations en ligne : l'IA génère les quiz à partir d'un cours ou d'un PDF, les étudiants passent l'épreuve sous chronomètre avec détection de triche respectueuse de la vie privée, puis les notes s'exportent en Excel, CSV ou PDF.",
    link: 'https://makekse10.vercel.app/',
  },
  {
    id: 13,
    image: '/assets/Images/keyce.png',
    type: 'Application web',
    alt: 'Keyce App Bureau des Étudiants',
    title: 'Keyce App \n PWA du Bureau des Étudiants',
    description:
      "Application PWA du Bureau des Étudiants de Keyce Informatique, installable sur mobile. Elle regroupe plusieurs modules : génération de tickets pour les événements, gestion des clubs, et d'autres outils pour le quotidien du BDE.",
    link: 'https://keyce.vercel.app/',
  },
  {
    id: 1,
    image: '/assets/Images/app-web.png',
    type: 'Site vitrine',
    alt: 'Application Web Personnalisée',
    title: 'JFN Center\n Site Demo ',
    description:
      "Refonte ergonomique pour le centre JFN. Une architecture d'information pensée pour faciliter l'accès aux programmes de son centre de formation et ceux d'incubation de projet dans le but de booster les inscriptions en ligne.",
    link: 'https://jfncenter.vercel.app/',
  },
  {
    id: 3,
    image: '/assets/Images/Foprolux.png',
    type: 'Site vitrine',
    alt: 'Foprolux Palace',
    title: 'Foprolux Palace Hotel \n Site vitrine demo',
    description:"Conception d'un site vitrine pour un hôtel de standing, pensé pour mettre en valeur l'expérience client dès la première visite. Développé avec Tailwind CSS et enrichi de carrousels dynamiques, le site présente les catégories de chambres, les services et l'hotel Foprolux Palace dans une mise en page moderne et adaptée au contexte camerounais.",
    link: 'https://foprolux.vercel.app/',
  },
  {
    id: 4,
    image: '/assets/Images/k-shop.png',
    type: 'E-commerce',
    alt: 'Boutique E-commerce K-shop',
    title: 'K-Shop \n Boutique E-commerce',
    description:"Conception d’une boutique en ligne moderne pensée pour offrir une navigation simple et rapide. Une interface claire, orientée conversion, permettant de mettre en valeur les produits et de faciliter l’expérience d’achat sur mobile comme sur ordinateur.",
    link: 'https://k-shop.gt.tc',
  },
  {
    id: 10,
    image: '/assets/Images/lead-communications.png',
    type: 'Site vitrine',
    alt: 'LEADCOMMUNICATIONS Agence',
    title: 'LEADCOMMUNICATIONS \n Site vitrine Demo',
    description:
      "Conception d'un site vitrine pour une agence de communication-marketing intégrée basée à Douala. Une structure pensée pour présenter les six pôles de services de l'agence (branding, marketing digital, production audiovisuelle...) et générer des demandes de devis.",
    link: 'https://lead-communication.vercel.app/',
  },
  {
    id: 9,
    image: '/assets/Images/lotin-corp.png',
    type: 'Site vitrine',
    alt: 'Lotin Corp Agence de Branding',
    title: 'Lotin Corp \n Refonte de site web',
    description:
      "Refonte du site lotincorp.biz pour améliorer son UX/UI. Une navigation et des appels à l'action repensés guident naturellement les visiteurs vers la prise de contact, afin de les convertir en clients de l'agence de branding.",
    link: 'https://lotincorp.vercel.app/',
  },
  {
    id: 5,
    image: '/assets/Images/thereza.png',
    type: 'E-commerce',
    alt: 'Thereza Market 237 E-commerce',
    title: 'Thereza Market 237 \n Boutique E-commerce',
    description:"Création d’une plateforme de vente en ligne moderne, conçue pour attirer l’attention, mettre en avant les offres et transformer les visiteurs en clients. Une expérience utilisateur simple et persuasive, adaptée au mobile et aux objectifs de performance commerciale.",
    link: 'https://therezamarket237.com/',
  },
  // {
  //   id: 2,
  //   image: '/assets/Images/destockage.png',
  //   alt: 'Landing page Destockage Alimentaire',
  //   title: 'Destockage Alimentaire\nE-commerce',
  //   description:
  //     "Solution française d'e-commerce de déstockage alimentaire. Une interface optimisée pour l'achat immédiat et la navigation par catégories, alliant performance commerciale et engagement contre le gaspillage.",
  //   link: 'https://destockagealimentaireprixmini.com/',
  // },
];

// Projets mis en avant sur la home (max 3)
export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);