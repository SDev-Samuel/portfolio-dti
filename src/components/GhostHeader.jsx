import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function GhostHeader({ visible, onScrollTop }) {
  if (!visible) return null;

  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -18, opacity: 0 }}
      className="fixed inset-x-0 top-0 z-30 border-b border-black/10 bg-[#F2F0ED]/90 backdrop-blur"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <span className="font-serif text-lg text-ink">Portafolio DTI</span>
        <button
          type="button"
          onClick={onScrollTop}
          className="flex items-center gap-2 rounded-full border border-black/10 bg-[#F8F5EE] px-3 py-2 text-sm text-ink transition hover:border-blue hover:text-blue"
        >
          <ArrowUp className="h-4 w-4" />
          Volver arriba
        </button>
      </div>
    </motion.header>
  );
}
