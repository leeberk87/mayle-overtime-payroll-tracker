import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

/**
 * iOS-style scroll-snap wheel picker.
 * Shows 3 visible rows for a compact UI. Uses framer-motion for smooth
 * selection feedback and native scroll-snap for the scrolling feel.
 */
export default function WheelPicker({ items, value, onChange, itemHeight = 40 }) {
  const containerRef = useRef(null);
  const scrollTimeout = useRef(null);
  const visibleCount = 3;

  const initialIndex = items.findIndex((it) => it.value === value);
  const [activeIndex, setActiveIndex] = useState(initialIndex >= 0 ? initialIndex : 0);

  const containerHeight = itemHeight * visibleCount;

  // Sync scroll position when value changes externally
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const i = items.findIndex((it) => it.value === value);
    if (i >= 0) {
      el.scrollTo({ top: i * itemHeight, behavior: 'smooth' });
      setActiveIndex(i);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const handleScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      const idx = Math.round(el.scrollTop / itemHeight);
      const clamped = Math.max(0, Math.min(items.length - 1, idx));
      el.scrollTo({ top: clamped * itemHeight, behavior: 'smooth' });
      setActiveIndex(clamped);
      const item = items[clamped];
      if (item && item.value !== value) onChange(item.value);
    }, 90);
  }, [items, itemHeight, onChange, value]);

  return (
    <div className="relative overflow-hidden" style={{ height: containerHeight }}>
      {/* Center selection highlight */}
      <motion.div
        className="absolute left-1 right-1 pointer-events-none rounded-lg border-y border-border bg-secondary/50"
        style={{ top: itemHeight, height: itemHeight }}
        initial={false}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      />

      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="h-full overflow-y-scroll snap-y snap-mandatory [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {/* Top spacer so first item can center */}
        <div style={{ height: itemHeight }} />

        {items.map((item, i) => {
          const dist = Math.abs(i - activeIndex);
          const opacity = dist === 0 ? 1 : dist === 1 ? 0.45 : 0.25;
          const scale = dist === 0 ? 1 : 0.85;
          return (
            <div
              key={item.value}
              className="flex items-center justify-center snap-center"
              style={{ height: itemHeight }}
            >
              <motion.span
                animate={{ opacity, scale }}
                transition={{ duration: 0.12 }}
                className="text-foreground text-lg font-semibold tabular-nums"
              >
                {item.label}
              </motion.span>
            </div>
          );
        })}

        {/* Bottom spacer */}
        <div style={{ height: itemHeight }} />
      </div>
    </div>
  );
}