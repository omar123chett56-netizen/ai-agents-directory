export default function Header({ theme, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600 text-lg text-white">🤖</span>
          <div>
            <h1 className="text-lg font-bold sm:text-xl">دليل وكلاء الذكاء الاصطناعي</h1>
            <p className="text-xs text-slate-600 dark:text-slate-400">17 رابطاً رسمياً لأدوات ووكلاء الذكاء الاصطناعي</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === "dark" ? "تشغيل الوضع النهاري" : "تشغيل الوضع الليلي"}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
        >
          {theme === "dark" ? "☀️ نهاري" : "🌙 ليلي"}
        </button>
      </div>
    </header>
  );
}
