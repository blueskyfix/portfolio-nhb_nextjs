import type { Metadata } from 'next'
// Ajoute l'import du type en haut du fichier
import { projects, type Project } from './data/projects'
// @ts-ignore
import './globals.css'
import GoogleAnalytics from '@/components/GoogleAnalytics'

export const metadata: Metadata = {
  metadataBase: new URL('https://horatio-dev-three.vercel.app'),
  title: 'Horatio Nguend - Développeur Web à Douala - Sites & Apps',
  description:
    'Horatio NGUEND - Développeur web freelance à Douala, Cameroun. Création de sites vitrines, landing pages et applications web sur mesure.',
  keywords: [
    'développeur web Douala',
    'freelance web Cameroun',
    'création site internet Douala',
    'Next.js Cameroun',
    'application web Afrique centrale',
    'Horatio NGUEND',
  ],
  applicationName: "Horatio Nguend",
  authors: [{ name: 'Horatio NGUEND' }],
  alternates: {
    canonical: 'https://horatio-dev-three.vercel.app',
  },
  icons: {
    icon: [
      { url: '/assets/icons/favicon.ico' },
      { url: '/assets/icons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/assets/icons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/assets/icons/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Horatio NGUEND - Développeur Web Freelance Douala',
    description:
      'Développeur web passionné spécialisé dans la création de sites vitrines et applications web modernes.',
    type: 'website',
    url: 'https://horatio-dev-three.vercel.app',
    locale: 'fr_FR',
    images: [{
      url: '/assets/Images/og-image.jpg',
      width: 1200,
      height: 630,
      alt: 'Horatio NGUEND – Développeur Web Douala',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Horatio NGUEND - Développeur Web Freelance Douala',
    description:
      'Développeur web passionné spécialisé dans la création de sites vitrines et applications web modernes.',
    images: [{
      url: '/assets/Images/twitter-card-image.jpg',
      alt: 'Horatio NGUEND – Développeur Web Douala',
    }],
  },
}

// ─── Schema.org dynamique branché sur projects.ts ──────────────────────────
const BASE_URL = 'https://horatio-dev-three.vercel.app'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    // 1. Identité personnelle
    {
      '@type': 'Person',
      '@id': `${BASE_URL}/#horatio`,
      name: 'Horatio NGUEND',
      jobTitle: 'Développeur Web Freelance',
      url: BASE_URL,
      description:
        'Développeur web freelance basé à Douala, Cameroun. Spécialisé en Next.js, React, PHP, WordPress et PrestaShop.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Douala',
        addressRegion: 'Littoral',
        addressCountry: 'CM',
      },
      knowsAbout: [
        'Next.js', 'React', 'PHP', 'MySQL',
        'WordPress', 'PrestaShop', 'Tailwind CSS',
        'HTML', 'CSS', 'JavaScript',
      ],
      sameAs: [
        'https://github.com/blueskyfix',     // ← à remplacer
        'https://fr.fiverr.com/horatio_nguend/', // ← à remplacer
        'https://www.upwork.com/freelancers/~01988818e93ddd6e8c?mp_source=share', // ← à remplacer
      ],
    },

    // 2. Portfolio — liste dynamique des projets
    {
      '@type': 'ItemList',
      '@id': `${BASE_URL}/projects#list`,
      name: 'Portfolio – Projets Web réalisés par Horatio NGUEND',
      description:
        'Sélection de projets web livrés à des clients réels : sites vitrines, e-commerce, landing pages.',
      numberOfItems: projects.length,
      itemListElement: projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'WebSite',
          name: project.title.replace(/\n/g, ' ').trim(),
          description: project.description,
          url: project.link ?? BASE_URL,
          image: {
            '@type': 'ImageObject',
            url: `${BASE_URL}${project.image}`,
            description: project.alt,
          },
          // Relie chaque projet à son créateur
          author: { '@id': `${BASE_URL}/#horatio` },
        },
      })),
    },

    // 3. Site web lui-même
    {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      url: BASE_URL,
      name: 'Horatio Dev – Portfolio',
      description: 'Portfolio officiel de Horatio NGUEND, développeur web freelance à Douala.',
      inLanguage: 'fr-FR',
      author: { '@id': `${BASE_URL}/#horatio` },
    },
  ],
}

export default function RootLayout({children,}: {children: React.ReactNode}) {
  return (
    <html lang="fr">
      <body>
              <div id="loader" role="status" aria-label="Chargement du site" suppressHydrationWarning>
                <svg className="loader-ring" viewBox="0 0 60 60" aria-hidden="true">
                  <circle cx="30" cy="30" r="26" className="loader-track" />
                  <circle cx="30" cy="30" r="26" className="loader-fill" id="loaderFill" transform="rotate(-90 30 30)" suppressHydrationWarning />
                  {/* clin d'œil ;) affiché quand le cercle est plein */}
                  <circle cx="23" cy="25" r="2.4" className="loader-eye" />
                  <circle cx="37" cy="25" r="2.4" className="loader-eye loader-wink" />
                  <path d="M21 34 Q30 43 39 34" className="loader-mouth" />
                </svg>
              </div>
              {/* progression = images chargées + polices prêtes ; 100 % au "load", 8 s max pour ne jamais bloquer */}
              <script dangerouslySetInnerHTML={{ __html: `(function(){
var C=163.36,shown=0,finished=false,f=document.getElementById('loaderFill');
function set(p){shown=Math.max(shown,p);if(f)f.style.strokeDashoffset=C*(1-shown)}
var t=setInterval(function(){
  var imgs=document.images,ok=0;for(var i=0;i<imgs.length;i++)if(imgs[i].complete)ok++;
  var fonts=document.fonts&&document.fonts.status==='loaded'?1:0;
  set(Math.min(0.95,(ok+fonts)/(imgs.length+1)));
},100);
function done(){if(finished)return;finished=true;clearInterval(t);set(1);
  var l=document.getElementById('loader');if(!l)return;
  setTimeout(function(){l.classList.add('full')},350);
  setTimeout(function(){l.classList.add('done')},1800)}
if(document.readyState==='complete')done();else addEventListener('load',done);setTimeout(done,8000);
})()` }} />
              <noscript><style>{`#loader{display:none}`}</style></noscript>
              <GoogleAnalytics />
              <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}/> {/*SEO*/}
              {children}</body>
    </html>
  )
}
