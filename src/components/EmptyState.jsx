export default function EmptyState({ query, onReset }) {
  return (
    <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
      <span aria-hidden="true" className="text-4xl">🔍</span>
      <h2 className="mt-4 text-lg font-bold">لا توجد نتائج مطابقة</h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">لم نجد وكيلاً يطابق بحثك عن “{query}”.</p>
      <button type="button" onClick={onReset} className="mt-5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700">
        مسح البحث
      </button>
    </div>
  );
}
