import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4 }}
      className="group overflow-hidden rounded-[24px] border border-black/10 bg-[#F8F5EE] shadow-[0_8px_30px_rgba(18,18,18,0.06)]"
    >
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="block">
        <div className="aspect-[16/10] overflow-hidden bg-stone/20">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </div>

        <div className="space-y-3 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-serif text-xl leading-none text-ink">{project.title}</h3>
            <ArrowUpRight className="h-4 w-4 text-blue" />
          </div>

          <p className="text-sm leading-6 text-ink/75">{project.description}</p>

          <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-stone">
            [{project.id} / {project.year} / {project.category}]
          </div>
        </div>
      </a>
    </motion.article>
  );
}
