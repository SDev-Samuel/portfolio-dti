import { motion } from 'framer-motion';

const categories = ['Todos', 'Tecnología', 'Diseño', 'Innovación'];

export default function FilterPill({ activeCategory, onChange }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="sticky bottom-4 z-20 mx-auto flex w-fit flex-wrap items-center gap-2 rounded-full border border-black/10 bg-[#F8F5EE]/95 p-2 shadow-[0_10px_30px_rgba(18,18,18,0.12)] backdrop-blur"
    >
      {categories.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            className={`rounded-full px-4 py-2 text-sm transition ${
              isActive ? 'bg-blue text-white' : 'text-ink/75 hover:bg-black/5'
            }`}
          >
            {category}
          </button>
        );
      })}
    </motion.div>
  );
}
