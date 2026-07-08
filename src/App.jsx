import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { projects as initialProjects } from './data/projects';
import ProjectGrid from './components/ProjectGrid';
import SearchBar from './components/SearchBar';
import FilterPill from './components/FilterPill';
import GhostHeader from './components/GhostHeader';
import ScrollProgress from './components/ScrollProgress';
import { ArrowUpRight, Sparkles } from 'lucide-react';

function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Todos');
  const [showGhostHeader, setShowGhostHeader] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setShowGhostHeader(window.scrollY > 180);
    };

    const timer = window.setTimeout(() => setIsLoading(false), 650);

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return initialProjects.filter((project) => {
      const matchesCategory = category === 'Todos' || project.category === category;
      const searchable = `${project.title} ${project.description} ${project.id}`.toLowerCase();
      const matchesQuery = normalizedQuery.length === 0 || searchable.includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div id="top" className="min-h-screen bg-bone text-ink">
      <ScrollProgress />
      <GhostHeader visible={showGhostHeader} onScrollTop={scrollTop} />

      <main className="mx-auto flex max-w-6xl flex-col px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[32px] border border-black/10 bg-[#F8F5EE] px-6 py-10 shadow-[0_18px_60px_rgba(18,18,18,0.06)] sm:px-8 lg:px-10"
        >
          <div className="absolute right-6 top-6 hidden h-24 w-24 rounded-full border border-blue/20 lg:block" />
          <div className="absolute bottom-6 left-6 h-16 w-16 rounded-full border border-black/10" />

          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue/20 bg-blue/10 px-3 py-2 text-[11px] uppercase tracking-[0.24em] text-blue">
              <Sparkles className="h-3.5 w-3.5" />
              Disponible para colaboraciones
            </div>

            <h1 className="font-serif text-4xl leading-none text-ink sm:text-5xl lg:text-6xl">
              Proyectos de diseño, tecnología e innovación.
            </h1>

            <p className="max-w-2xl text-sm leading-7 text-ink/70 sm:text-base">
              Portafolio personal con una estética editorial, sencilla y clásica, pensado para mostrar cada proyecto con claridad y elegancia.
            </p>

            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-stone">
              <span>DTI</span>
              <span className="h-px w-8 bg-stone" />
              <span>Portfolio / Archive</span>
            </div>
          </div>
        </motion.section>

        <section className="mt-8 space-y-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-stone">Archivo lineal</p>
              <p className="text-sm text-ink/70">Explora proyectos por categoría o búsqueda en tiempo real.</p>
            </div>
            <div className="w-full md:max-w-md">
              <SearchBar
                value={query}
                onChange={setQuery}
                onClear={() => setQuery('')}
              />
            </div>
          </div>

          <ProjectGrid projects={filteredProjects} isLoading={isLoading} />
        </section>
      </main>

      <FilterPill activeCategory={category} onChange={setCategory} />

      <footer className="mx-auto flex max-w-6xl flex-col gap-4 border-t border-black/10 px-4 py-8 text-sm text-ink/70 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="space-y-1">
          <p className="font-serif text-2xl text-ink">Interesado en colaborar.</p>
          <p>Escríbeme para hablar de próximos proyectos, ideas o nuevas oportunidades.</p>
        </div>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollTop();
          }}
          className="inline-flex items-center gap-2 self-start rounded-full border border-black/10 bg-[#F8F5EE] px-4 py-2 text-ink transition hover:border-blue hover:text-blue"
        >
          Volver arriba <ArrowUpRight className="h-4 w-4" />
        </a>
      </footer>
    </div>
  );
}

export default App;
