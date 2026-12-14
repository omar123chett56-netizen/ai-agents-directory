import { useMemo, useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import AgentCard from "./components/AgentCard";
import EmptyState from "./components/EmptyState";
import Toast from "./components/Toast";
import CommandsTab from "./components/CommandsTab";
import { agents, categories } from "./data/agents";
import useFavorites from "./hooks/useFavorites";
import useTheme from "./hooks/useTheme";

export default function App() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [toast, setToast] = useState("");
  const [tab, setTab] = useState("agents");

  const { favorites, toggleFavorite } = useFavorites();
  const { theme, toggleTheme } = useTheme();

  const filteredAgents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return agents.filter((agent) => {
      const matchesCategory = activeCategory === "all" || agent.category === activeCategory;
      const haystack = [agent.name, agent.description, agent.category, ...agent.tags].join(" ").toLowerCase();
      return matchesCategory && haystack.includes(normalizedQuery);
    });
  }, [query, activeCategory]);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => setToast(""), 2000);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mt-6 flex gap-2"><button onClick={() => setTab("agents")} className="rounded-lg border px-4 py-2 text-sm">الوكلاء</button><button onClick={() => setTab("commands")} className="rounded-lg border px-4 py-2 text-sm">الأوامر</button></div>
        {tab === "commands" ? <CommandsTab /> : (<>
        <SearchBar query={query} onQueryChange={setQuery} />

        <FilterBar
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          visibleCount={filteredAgents.length}
          totalCount={agents.length}
        />

        {filteredAgents.length === 0 ? (
          <EmptyState query={query} onReset={() => setQuery("")} />
        ) : (
          <section aria-label="قائمة وكلاء الذكاء الاصطناعي" className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredAgents.map((agent) => (
              <AgentCard
                key={agent.id}
                agent={agent}
                isFavorite={favorites.includes(agent.id)}
                onToggleFavorite={() => {
                  toggleFavorite(agent.id);
                  showToast(favorites.includes(agent.id) ? "تمت الإزالة من المفضلة" : "تمت الإضافة إلى المفضلة");
                }}
                onCopyLink={() => {
                  navigator.clipboard?.writeText(agent.url)
                    .then(() => showToast("تم نسخ الرابط"))
                    .catch(() => showToast("تعذر نسخ الرابط"));
                }}
              />
            ))}
          </section>
        )}
        </>)}
      </main>

      <Toast message={toast} />
    </div>
  );
}
