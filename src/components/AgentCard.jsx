import { categoryLabels } from "../data/agents";

export default function AgentCard({ agent, isFavorite, onToggleFavorite, onCopyLink }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-slate-100 text-2xl dark:bg-slate-800">{agent.icon}</span>

        <button
          type="button"
          onClick={onToggleFavorite}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `إزالة ${agent.name} من المفضلة` : `إضافة ${agent.name} إلى المفضلة`}
          className="rounded-lg p-2 text-lg transition hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <span aria-hidden="true">{isFavorite ? "★" : "☆"}</span>
        </button>
      </div>

      <h2 className="mt-4 truncate text-lg font-bold">{agent.name}</h2>
      <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">{agent.description}</p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
          {categoryLabels[agent.category]}
        </span>

        {agent.tags.slice(0, 2).map((tag) => (
          <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-2 pt-5">
        <a
          href={agent.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          زيارة الوكيل
        </a>

        <button
          type="button"
          onClick={onCopyLink}
          aria-label={`نسخ رابط ${agent.name}`}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
        >
          <span aria-hidden="true">📋</span>
        </button>
      </div>

      <p className="mt-3 truncate text-xs text-slate-500">{agent.url}</p>
    </article>
  );
}
