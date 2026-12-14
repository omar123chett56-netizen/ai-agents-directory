export default function FilterBar({ categories, activeCategory, onCategoryChange, visibleCount, totalCount }) {
  return (
    <div className="mt-5 flex flex-col gap-4">
      <div role="tablist" aria-label="تصفية الوكلاء حسب الفئة" className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const isActive = category.id === activeCategory;

          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onCategoryChange(category.id)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                isActive
                  ? "border-indigo-600 bg-indigo-600 text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="text-sm font-medium text-slate-600 dark:text-slate-400">
        عرض {visibleCount} من أصل {totalCount} وكيل
      </p>
    </div>
  );
}
