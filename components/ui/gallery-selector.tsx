'use client';

import { useState, useEffect, ReactNode } from 'react';
import { motion } from 'framer-motion';

export interface GalleryItem {
  title: string;
  description: string;
  image: string;
  icon: ReactNode;
}

interface GallerySelectorProps {
  items: GalleryItem[];
  className?: string;
}

export function GallerySelector({ items, className }: GallerySelectorProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState<number[]>([]);

  useEffect(() => {
    const timers = items.map((_, i) =>
      setTimeout(() => setMounted((prev) => [...prev, i]), 120 * i)
    );
    return () => timers.forEach(clearTimeout);
  }, [items]);

  return (
    <div className={`flex w-full overflow-hidden rounded-2xl h-[220px] ${className ?? ''}`}>
      {items.map((item, index) => {
        const isActive = activeIndex === index;
        const isVisible = mounted.includes(index);

        return (
          <motion.div
            key={index}
            onClick={() => setActiveIndex(index)}
            animate={{
              flex: isActive ? 7 : 1,
              opacity: isVisible ? 1 : 0,
              x: isVisible ? 0 : -40,
            }}
            transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative overflow-hidden cursor-pointer min-w-[44px]"
            style={{
              backgroundImage: `url('${item.image}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              borderLeft: index !== 0 ? '1px solid rgba(255,255,255,0.08)' : undefined,
            }}
          >
            {/* dark gradient at bottom */}
            <div
              className="absolute inset-x-0 bottom-0 h-24 pointer-events-none transition-opacity duration-500"
              style={{
                background: 'linear-gradient(to top, rgba(0,0,0,0.85), transparent)',
                opacity: isActive ? 1 : 0.5,
              }}
            />

            {/* label row */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 z-10">
              {/* icon badge */}
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white">
                {item.icon}
              </div>

              {/* text — only visible when active */}
              <motion.div
                animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : 12 }}
                transition={{ duration: 0.35 }}
                className="overflow-hidden"
              >
                <p className="text-white text-xs font-semibold leading-tight whitespace-nowrap">
                  {item.title}
                </p>
                <p className="text-white/55 text-[10px] leading-tight whitespace-nowrap">
                  {item.description}
                </p>
              </motion.div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
