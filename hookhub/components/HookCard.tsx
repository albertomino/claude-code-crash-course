import { Hook, CATEGORY_LABELS, CATEGORY_COLORS } from "@/lib/hooks";

export default function HookCard({ hook }: { hook: Hook }) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-black/[.08] bg-white p-5 shadow-sm dark:border-white/[.08] dark:bg-zinc-900">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_COLORS[hook.category]}`}
        >
          {CATEGORY_LABELS[hook.category]}
        </span>
        <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
          {hook.handlerType}
        </span>
      </div>

      <div>
        <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
          {hook.name}
        </h3>
        <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
          fires on <span className="font-mono">{hook.event}</span>
        </p>
      </div>

      <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {hook.description}
      </p>

      <div className="flex items-center justify-between pt-1">
        <span className="text-xs text-zinc-400 dark:text-zinc-500">
          @{hook.author}
        </span>
        <a
          href={hook.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          View on GitHub
        </a>
      </div>
    </div>
  );
}