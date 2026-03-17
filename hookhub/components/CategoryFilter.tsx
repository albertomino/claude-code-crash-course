"use client";

import { HookCategory, CATEGORY_LABELS, CATEGORY_COLORS } from "@/lib/hooks";

const ALL_CATEGORIES = Object.keys(CATEGORY_LABELS) as HookCategory[];

interface CategoryFilterProps {
  selected: HookCategory[];
  onChange: (selected: HookCategory[]) => void;
}

export default function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  const allSelected = selected.length === ALL_CATEGORIES.length;

  function toggleAll() {
    onChange(ALL_CATEGORIES);
  }

  function toggle(category: HookCategory) {
    if (selected.includes(category)) {
      const next = selected.filter((c) => c !== category);
      onChange(next.length === 0 ? ALL_CATEGORIES : next);
    } else {
      onChange([...selected, category]);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={toggleAll}
        className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
          allSelected
            ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
            : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
        }`}
      >
        All
      </button>
      {ALL_CATEGORIES.map((category) => {
        const active = selected.includes(category) && !allSelected;
        return (
          <button
            key={category}
            onClick={() => toggle(category)}
            className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
              active
                ? CATEGORY_COLORS[category]
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
            }`}
          >
            {CATEGORY_LABELS[category]}
          </button>
        );
      })}
    </div>
  );
}