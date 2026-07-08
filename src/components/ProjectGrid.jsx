import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';

export default function ProjectGrid({ projects, isLoading }) {
  if (isLoading) {
    return (
      <div className="grid gap-5 md:grid-cols-2" aria-busy="true">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-[24px] border border-black/10 bg-[#F8F5EE] shadow-[0_8px_30px_rgba(18,18,18,0.06)]"
          >
            <div className="aspect-[16/10] animate-pulse bg-stone/20" />
            <div className="space-y-3 p-5 sm:p-6">
              <div className="h-6 w-3/4 animate-pulse rounded bg-stone/20" />
              <div className="h-4 w-full animate-pulse rounded bg-stone/20" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-stone/20" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="rounded-[24px] border border-dashed border-black/20 bg-[#F8F5EE] p-10 text-center text-ink/70">
        No se encontraron proyectos con esos filtros.
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {projects.map((project, index) => (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05, duration: 0.35 }}
        >
          <ProjectCard project={project} />
        </motion.div>
      ))}
    </div>
  );
}
