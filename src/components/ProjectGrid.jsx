import ProjectCard from './ProjectCard'

export default function ProjectGrid({ projects }) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:items-start">
      {projects.map((project) => (
        <ProjectCard key={project.tier} project={project} />
      ))}
    </div>
  )
}
