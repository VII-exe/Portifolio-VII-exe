import { lazy, Suspense } from 'react'
import { useImmersive } from '../../hooks/useMediaQuery'
import { ProjectsStack } from './ProjectsStack'

const ProjectsTunnel = lazy(() => import('./ProjectsTunnel').then((m) => ({ default: m.ProjectsTunnel })))

export function Projects() {
  const immersive = useImmersive()
  return (
    <section id="projetos" aria-labelledby="projetos-title" className="relative py-0">
      {immersive ? (
        <Suspense fallback={<div className="h-[100svh]" />}>
          <ProjectsTunnel />
        </Suspense>
      ) : (
        <div className="py-24">
          <ProjectsStack />
        </div>
      )}
    </section>
  )
}
