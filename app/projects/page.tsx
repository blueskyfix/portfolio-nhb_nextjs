import dynamic from 'next/dynamic'
import ProjectsGrid from '@/components/ProjectsGrid'
import AstralBackground from '@/components/AstralBackground'

// Chargé uniquement côté client (étoiles, particules, scroll, nav)
const ClientEffects = dynamic(() => import('@/components/ClientEffects'), {
  ssr: false,
})

export const metadata = {
  title: "Mes Projets | Horatio Dev",
  description: "Tous mes projets web — sites vitrines, apps React, Next.js.",
};

export default function ProjetsPage() {
  return (
    <>
    <AstralBackground>
    
          {/* ── NAVIGATION ── */}
      <nav id="mainNav">
        <h2 className="Space_Grotesk">N_HB</h2>
        <button className="nav-toggle Manrope" id="navToggle" aria-label="Ouvrir le menu">
          ☰
        </button>
        <ul id="navMenu">
          <li className="Manrope"><a href="/" className="link">Home</a></li>
          <li className="Manrope"><a href="/#about_me" className="link">About Me</a></li>
          <li className="Manrope"><a href="/expert" className="link">Compétences</a></li>
          <li className="Manrope"><a href="/projects" className="link">Projects</a></li>
          <li className="Manrope"><a href="/services" className="link">Services</a></li>
        </ul>
        <div>
          <button className="Manrope">
            <a href="/#contact" className="link">Contact</a>
          </button>
        </div>
      </nav>

    <main className="min-h-screen bg-[#0A0A0A] text-white py-2">


      {/* PROJETS */}
        <section id="projects" className='pt-4'>
          <h2 className="Space_Grotesk">Portfolio - Mes Projets Web</h2>
          <ProjectsGrid />
        </section>
    </main>
    </AstralBackground>
    </>
  );
}