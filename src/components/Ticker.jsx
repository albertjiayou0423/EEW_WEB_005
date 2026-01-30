'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Info, Cloud, Waves } from 'lucide-react';
import { cn } from '@/lib/utils';

const TickerItem = ({ item }) => {
  const iconMap = {
    earthquake: <Info className="w-4 h-4 text-blue-500" />,
    earthquake_warning: <AlertTriangle className="w-4 h-4 text-red-500" />,
    tsunami_warning: <Waves className="w-4 h-4 text-red-600" />,
    weather: <Cloud className="w-4 h-4 text-slate-500" />,
  };

  const bgMap = {
    earthquake: "bg-blue-50 border-blue-200 text-blue-800",
    earthquake_warning: "bg-red-50 border-red-200 text-red-800 font-bold animate-pulse",
    tsunami_warning: "bg-red-100 border-red-300 text-red-900 font-bold animate-pulse",
    weather: "bg-slate-50 border-slate-200 text-slate-700",
  };

  return (
    <div className={cn(
      "inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mx-4 shrink-0",
      bgMap[item.type] || "bg-white border-slate-200"
    )}>
      {iconMap[item.type]}
      <span className="text-sm whitespace-nowrap">{item.content}</span>
    </div>
  );
};

export default function Ticker({ data }) {
  // Logic:
  // 1. If there are any warnings (earthquake_warning or tsunami_warning),
  //    only show warnings and potentially some earthquake info.
  // 2. Weather only shows if no warnings are present.

  const processedItems = useMemo(() => {
    if (!data) return [];

    const hasWarnings = data.some(item =>
      item.type === 'earthquake_warning' || item.type === 'tsunami_warning'
    );

    let itemsToShow = data;

    if (hasWarnings) {
      // Prioritize warnings
      itemsToShow = data.filter(item =>
        item.type === 'earthquake_warning' || item.type === 'tsunami_warning' || item.type === 'earthquake'
      );
    } else {
      // No warnings, apply probability for weather
      itemsToShow = data.filter(item => {
        if (item.type === 'weather') {
          // 30% chance to show weather if no warnings
          return Math.random() < 0.3;
        }
        return true;
      });
    }

    return itemsToShow;
  }, [data]);

  if (processedItems.length === 0) return null;

  // Duplicate items for seamless loop
  const displayItems = [...processedItems, ...processedItems];

  return (
    <div className="ticker-container w-full bg-white border-b overflow-hidden py-3">
      <div className="relative flex overflow-hidden">
        <motion.div
          className="ticker-content flex whitespace-nowrap"
          animate={{
            x: [0, -100 + "%"],
          }}
          transition={{
            duration: processedItems.length * 5,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {displayItems.map((item, idx) => (
            <TickerItem key={`${item.id}-${idx}`} item={item} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
