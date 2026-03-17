"use client";

import { useState } from "react";
import { hooks, HookCategory } from "@/lib/hooks";
import HookCard from "./HookCard";
import CategoryFilter from "./CategoryFilter";

const ALL_CATEGORIES = Object.keys({
  security: 1,
  automation: 1,
  notifications: 1,
  "code-quality": 1,
  logging: 1,
  workflow: 1,
}) as HookCategory[];

export default function HookGrid() {
  const [selected, setSelected] = useState<HookCategory[]>(ALL_CATEGORIES);
  const [search, setSearch] = useState("");

  const filtered = hooks.filter(
    (h) =>
      selected.includes(h.category) &&
      h.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search hooks by name..."
        className="w-full rounded-lg border border-black/[.08] bg-white px-4 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-400 focus:ring-0 dark:border-white/[.08] dark:bg-zinc-900 dark:text-zinc-50 dark:placeholder-zinc-500 dark:focus:border-zinc-500"
      />
      <CategoryFilter selected={selected} onChange={setSelected} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((hook) => (
          <HookCard key={hook.id} hook={hook} />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="py-16 text-center text-sm text-zinc-400">
          No hooks match the selected filters.
        </p>
      )}
    </div>
  );
}