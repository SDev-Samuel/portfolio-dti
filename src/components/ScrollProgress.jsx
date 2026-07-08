import { useEffect, useState } from 'react';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (scrollTop / height) * 100 : 0);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed right-3 top-1/2 z-20 hidden h-40 w-[2px] -translate-y-1/2 rounded-full bg-black/10 md:block">
      <div
        className="w-full rounded-full bg-blue transition-all duration-200"
        style={{ height: `${Math.max(6, progress)}%` }}
      />
    </div>
  );
}
