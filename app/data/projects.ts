export type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  alt: string;
  link?: string;
  tags?: string[];
  featured?: boolean; // ← pour filtrer les projets mis en avant sur la home
};

export const projects: Project[] = [
  {
    id: 1,
    image: '/assets/Images/app-web.png',
    alt: 'Application Web Personnalisée',
    title: 'JFN Center\n Site Demo ',
    description:
      "Refonte ergonomique pour le centre JFN. Une architecture d'information pensée pour faciliter l'accès aux programmes de son centre de formation et ceux d'incubation de projet dans le but de booster les inscriptions en ligne.",
    link: 'https://jfncenter.vercel.app/',
    featured: true,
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
  {
    id: 3,
    image: '/assets/Images/Foprolux.png',
    alt: 'Foprolux Palace',
    title: 'Foprolux Palace Hotel \n Site vitrine demo',
    description:"Conception d'un site vitrine pour un hôtel de standing, pensé pour mettre en valeur l'expérience client dès la première visite. Développé avec Tailwind CSS et enrichi de carrousels dynamiques, le site présente les catégories de chambres, les services et l'hotel Foprolux Palace dans une mise en page moderne et adaptée au contexte camerounais.",
    link: 'https://foprolux.vercel.app/',
  },
  {
    id: 4,
    image: '/assets/Images/k-shop.png',
    alt: 'Boutique E-commerce K-shop',
    title: 'K-Shop \n Boutique E-commerce',
    description:"Conception d’une boutique en ligne moderne pensée pour offrir une navigation simple et rapide. Une interface claire, orientée conversion, permettant de mettre en valeur les produits et de faciliter l’expérience d’achat sur mobile comme sur ordinateur.",
    link: 'https://k-shop.gt.tc',
    featured: true,
  },
  {
    id: 5,
    image: '/assets/Images/thereza.png',
    alt: 'Thereza Market 237 E-commerce',
    title: 'Thereza Market 237 \n Boutique E-commerce',
    description:"Création d’une plateforme de vente en ligne moderne, conçue pour attirer l’attention, mettre en avant les offres et transformer les visiteurs en clients. Une expérience utilisateur simple et persuasive, adaptée au mobile et aux objectifs de performance commerciale.",
    link: 'https://therezamarket237.com/',
  },
  {
    id: 6,
    image: '/assets/Images/ctc.png',
    alt: 'Chaka Trade Consulting',
    title: 'Chaka Trade Consulting \n Site vitrine',
    description:"Creation d'un site ergonomique pour Chaka Trade Consulting. Une structure pensée pour faciliter l'accès aux informations de son programme de consulting et de sa methode d'approche dans le but de mieux presenter leurs programmes et services.",
    link: 'https://ctc-9b03.onrender.com/',
  },
  {
    id: 7,
    image: '/assets/Images/fileo.png',
    alt: 'FileoPDF',
    title: 'FileoPDF \n Hub de traitement de document',
    description:"Création d’un site ergonomique pour FileoPDF. Une structure pensée pour faciliter l’accès aux fonctionnalités de conversion, d’édition et de sécurisation des documents, afin de mieux présenter leurs outils et offres aux professionnels et particuliers.",
    link: 'https://www.fileopdf.com',
    featured: true,
  },
    {
    id: 8,
    image: '/assets/Images/optimizer-agency.png',
    alt: 'Optimizer Agency',
    title: 'Optimizer Agency \n Site vitrine Agence',
    description:
      "Conception d'un site vitrine pour une agence de branding et marketing digital. Une structure pensée pour présenter les services (stratégie de marque, design web, réseaux sociaux, publicité) et mettre en avant des résultats clients chiffrés afin de renforcer la crédibilité de l'agence.",
    link: 'https://organizer-agency-sarl.vercel.app/',
  },
  {
    id: 9,
    image: '/assets/Images/lotin-corp.png',
    alt: 'Lotin Corp Agence de Branding',
    title: 'Lotin Corp \n Site vitrine Agence',
    description:
      "Création d'un site vitrine pour une agence de branding stratégique. Une mise en page pensée pour présenter le framework propriétaire de l'agence, son portfolio de projets et ses études de cas dans le but d'attirer des dirigeants de PME en quête de positionnement.",
    link: 'https://lotin-corp.vercel.app/',
  },
  {
    id: 10,
    image: '/assets/Images/lead-communications.png',
    alt: 'LEADCOMMUNICATIONS Agence',
    title: 'LEADCOMMUNICATIONS \n Site vitrine Agence',
    description:
      "Conception d'un site vitrine pour une agence de communication-marketing intégrée basée à Douala. Une structure pensée pour présenter les six pôles de services de l'agence (branding, marketing digital, production audiovisuelle...) et générer des demandes de devis.",
    link: 'https://lead-communication.vercel.app/',
  },
];

// Projets mis en avant sur la home (max 3)
export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);