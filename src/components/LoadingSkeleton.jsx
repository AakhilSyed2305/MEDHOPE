import React from 'react';

export default function LoadingSkeleton({ type = "card", count = 3 }) {
  const cards = Array(count).fill(null);

  if (type === "card") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {cards.map((_, i) => (
          <div key={i} className="rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-5 space-y-4 animate-pulse">
            {/* Shimmer Image */}
            <div className="h-44 bg-slate-200 dark:bg-slate-800 rounded-2xl w-full" />
            {/* Shimmer Labels */}
            <div className="space-y-2">
              <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/4" />
              <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
            </div>
            {/* Shimmer Rows */}
            <div className="space-y-2.5 pt-2">
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-2/3" />
            </div>
            {/* Shimmer Progress */}
            <div className="space-y-2 pt-2">
              <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-full" />
              <div className="h-2.5 bg-slate-200 dark:bg-slate-800 rounded w-full" />
            </div>
            {/* Shimmer Button group */}
            <div className="grid grid-cols-2 gap-3.5 pt-4">
              <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-xl" />
              <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === "list") {
    return (
      <div className="space-y-4">
        {cards.map((_, i) => (
          <div key={i} className="flex items-center justify-between p-4 border border-slate-100 dark:border-slate-800/80 bg-white dark:bg-slate-900/45 rounded-2xl animate-pulse">
            <div className="flex items-center space-x-3.5 w-1/2">
              <div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-xl flex-shrink-0" />
              <div className="space-y-2 w-full">
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3" />
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-2/3" />
              </div>
            </div>
            <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-xl w-24" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3.5 animate-pulse w-full">
      <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-1/3" />
      <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full" />
      <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6" />
      <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-2/3" />
    </div>
  );
}
