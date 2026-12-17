'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { projects, type Project } from '@/app/data/projects'

const types = ['Tous', ...Array.from(new Set(projects.map((p) => p.type)))]

export default function ProjectsGrid() {
  const [list, setList] = useState<Project[]>(projects)
  const [type, setType] = useState('Tous')

  // Projets mis en avant en tête (ordre du fichier), le reste en aléatoire après le montage
  // (évite l'écart serveur/client à l'hydratation)
  useEffect(() => {
    const rest = projects.filter((p) => !p.featured).sort(() => Math.random() - 0.5)
    setList([...projects.filter((p) => p.featured), ...rest])
  }, [])

  const shown = type === 'Tous' ? list : list.filter((p) => p.type === type)

  return (
    <>
      <div className="project-filters" role="group" aria-label="Filtrer par type">
        {types.map((t) => (
          <button key={t} className={t === type ? 'active' : ''} aria-pressed={t === type} onClick={() => setType(t)}>
            {t}
          </button>
        ))}
      </div>
      <div id="list_project">
        {shown.map((project) => (
          <div className="project" key={project.id}>
            <Image
              src={project.image}
              alt={project.alt}
              width={600}
              height={200}
              style={{ objectFit: 'cover', borderRadius: '10px', marginBottom: '1.5rem' }}
              loading="lazy"
            />
            <h3 className="Space_Grotesk" style={{ whiteSpace: 'pre-line' }}>
              {project.title}
            </h3>
            <p>{project.description}</p>
            {project.link ? (
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                <button className="Manrope">Voir Plus</button>
              </a>
            ) : (
              <button className="Manrope" disabled style={{ opacity: 0.5, cursor: 'not-allowed' }}>
                Bientôt disponible
              </button>
            )}
          </div>
        ))}
      </div>
    </>
  )
}
