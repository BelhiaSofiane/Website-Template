import projects from '../data/projects'
import SectionHeader from './SectionHeader'
import ProjectGrid from './ProjectGrid'

export default function ProofSection() {
  return (
    <section
      id="proof-of-work"
      aria-labelledby="proof-heading"
      className="bg-neutral-100 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader />
        <ProjectGrid projects={projects} />
      </div>
    </section>
  )
}
