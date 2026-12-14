export default function SearchBar({ query, onQueryChange }) {
  return (
    <div className="mt-8">
      <label htmlFor="agent-search" className="sr-only">ابحث عن وكيل ذكاء اصطناعي</label>
      <div className="relative">
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-4 grid place-items-center text-slate-500">🔍</span>
        <input
          id="agent-search"
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="ابحث بالاسم أو الوصف أو الوسم..."
          className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-4 pr-12 text-base shadow-sm focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/30 dark:border-slate-700 dark:bg-slate-900"
        />
      </div>
    </div>
  );
}
