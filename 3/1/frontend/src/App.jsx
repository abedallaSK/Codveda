import React, { useState, useEffect, useCallback, useRef } from "react";
import toast from "react-hot-toast";
import { recipeApi } from "./api/api";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import RecipeList from "./components/RecipeList";
import RecipeForm from "./components/RecipeForm";
import DeleteModal from "./components/DeleteModal";
import Dashboard from "./components/Dashboard";
import Settings from "./components/Settings";
import RecipeDetail from "./components/RecipeDetail";
import { useLanguage } from "./context/LanguageContext";
import { useTheme } from "./context/ThemeContext";
import { Search, List, Grid3x3, ArrowUpDown, ChevronDown } from "lucide-react";

const INIT = { type: "all", difficulty: "all", search: "" };

export default function App() {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [recipes, setRecipes] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [filters, setFilters] = useState(INIT);
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("newest");
  const [formOpen, setFormOpen] = useState(false);
  const [editRecipe, setEditRecipe] = useState(null);
  const [viewRecipe, setViewRecipe] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [currentView, setCurrentView] = useState("recipes");
  const [favorites, setFavorites] = useState(() =>
    JSON.parse(localStorage.getItem("fav_recipes") || "[]"),
  );
  const debounceRef = useRef(null);

  // Theme-based color classes
  const colors = {
    bg: isDark ? "bg-gray-900" : "bg-white",
    bgAlt: isDark ? "bg-gray-800" : "bg-gray-50",
    text: isDark ? "text-gray-100" : "text-gray-900",
    textMuted: isDark ? "text-gray-400" : "text-gray-500",
    border: isDark ? "border-gray-700" : "border-gray-200",
    borderLight: isDark ? "border-gray-700/50" : "border-gray-200/50",
    inputBg: isDark ? "bg-gray-800" : "bg-white",
    placeholder: isDark ? "placeholder-gray-500" : "placeholder-gray-400",
    accent: "text-indigo-600",
    accentBg: "bg-indigo-600",
    accentHover: "hover:bg-indigo-700",
  };

  /* ─ Fetch ─ */
  const fetchRecipes = useCallback(
    async (f = filters) => {
      setLoading(true);
      try {
        const params = {};
        if (f.type && f.type !== "all") params.type = f.type;
        if (f.difficulty && f.difficulty !== "all")
          params.difficulty = f.difficulty;
        if (f.search) params.search = f.search;
        const data = await recipeApi.getAll(params);
        let list = Array.isArray(data) ? data : data.results || [];

        // client-side sort
        list = [...list].sort((a, b) => {
          if (sortBy === "newest")
            return new Date(b.created_at) - new Date(a.created_at);
          if (sortBy === "oldest")
            return new Date(a.created_at) - new Date(b.created_at);
          if (sortBy === "name_az") return a.name.localeCompare(b.name);
          if (sortBy === "name_za") return b.name.localeCompare(a.name);
          if (sortBy === "time_asc") return a.total_time - b.total_time;
          return 0;
        });

        setRecipes(list);
      } catch {
        toast.error("Could not load recipes. Is the backend running?");
      } finally {
        setLoading(false);
      }
    },
    [sortBy],
  );

  const fetchStats = useCallback(async () => {
    try {
      setStats(await recipeApi.getStats());
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem("fav_recipes", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id],
    );
  };

  useEffect(() => {
    fetchRecipes(INIT);
    fetchStats();
  }, []);

  /* ─ Sort change ─ */
  useEffect(() => {
    fetchRecipes(filters);
  }, [sortBy]);

  /* ─ Filter change with debounce ─ */
  const handleFilterChange = (newF) => {
    setFilters(newF);
    clearTimeout(debounceRef.current);
    const delay = newF.search !== filters.search ? 380 : 0;
    debounceRef.current = setTimeout(() => fetchRecipes(newF), delay);
  };

  // Cleanup debounce on unmount
  useEffect(() => {
    return () => clearTimeout(debounceRef.current);
  }, []);

  /* ─ CRUD ─ */
  const handleAdd = () => {
    setEditRecipe(null);
    setFormOpen(true);
  };
  const handleEdit = (r) => {
    setEditRecipe(r);
    setFormOpen(true);
  };

  const handleSave = async (data) => {
    setSaving(true);
    try {
      if (editRecipe) {
        const updated = await recipeApi.update(editRecipe.id, data);
        setRecipes((prev) =>
          prev.map((r) => (r.id === updated.id ? updated : r)),
        );
        toast.success("Recipe updated ✏️");
      } else {
        const created = await recipeApi.create(data);
        setRecipes((prev) => [created, ...prev]);
        toast.success("Recipe added 🎉");
      }
      setFormOpen(false);
      fetchStats();
    } catch (err) {
      const msg = err.response?.data
        ? JSON.stringify(err.response.data).slice(0, 100)
        : "Save failed";
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    setDeleting(true);
    try {
      await recipeApi.remove(deleteTarget.id);
      setRecipes((prev) => prev.filter((r) => r.id !== deleteTarget.id));
      toast.success("Recipe deleted");
      setDeleteTarget(null);
      fetchStats();
    } catch {
      toast.error("Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  const getPageTitle = () => {
    if (currentView === "favorites") return "Favorites";
    if (filters.type === "all") return t("sidebar.recipes");
    return filters.type.charAt(0).toUpperCase() + filters.type.slice(1);
  };

  const sortOptions = [
    { value: "newest", label: t("topbar.newest") },
    { value: "oldest", label: t("topbar.oldest") },
    { value: "name_az", label: t("topbar.nameAz") },
    { value: "name_za", label: t("topbar.nameZa") },
    { value: "time_asc", label: t("topbar.quickest") },
  ];

  /* ─ Render ─ */
  return (
    <div className={`flex min-h-screen ${colors.bg} ${colors.text} font-sans`}>
      {/* Sidebar */}
      <Sidebar
        filters={filters}
        onChange={handleFilterChange}
        stats={stats}
        onAddNew={handleAdd}
        currentView={currentView}
        onViewChange={setCurrentView}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <Header onAddNew={handleAdd} stats={stats} currentView={currentView} />

        {/* Content Zone */}
        <main
          className={`flex-1 px-6 py-8 overflow-y-auto transition-colors duration-500 ${colors.bg}`}
        >
          {currentView === "dashboard" ? (
            <Dashboard
              stats={stats}
              recipes={recipes}
              favorites={favorites}
              onViewAll={() => setCurrentView("recipes")}
              onView={setViewRecipe}
            />
          ) : currentView === "settings" ? (
            <Settings />
          ) : (
            // Recipes & Favorites View
            <div className="space-y-8 animate-fade-in">
              {/* Page Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <div>
                  <h2
                    className={`text-4xl md:text-5xl font-black ${colors.text} tracking-tighter`}
                  >
                    {getPageTitle()}
                  </h2>
                  {filters.search && (
                    <p
                      className={`${colors.textMuted} text-base font-medium mt-2 opacity-70`}
                    >
                      Results for "{filters.search}"
                    </p>
                  )}
                </div>

                {/* Controls: Search, Sort, View Toggle */}
                <div className="flex flex-wrap items-center gap-3">
                  {/* Search Input */}
                  <div className="relative">
                    <Search
                      className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${colors.textMuted}`}
                    />
                    <input
                      className={`w-48 md:w-56 pl-9 pr-4 py-2 rounded-xl border ${colors.border} ${colors.inputBg} ${colors.text} ${colors.placeholder} focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all text-sm`}
                      type="text"
                      placeholder={t("topbar.searchPlaceholder")}
                      value={filters.search}
                      onChange={(e) =>
                        handleFilterChange({
                          ...filters,
                          search: e.target.value,
                        })
                      }
                      aria-label="Search recipes"
                    />
                  </div>

                  {/* Sort Dropdown */}
                  <div className="relative">
                    <select
                      className={`appearance-none pl-4 pr-10 py-2 rounded-xl border ${colors.border} ${colors.inputBg} ${colors.text} focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all text-sm cursor-pointer bg-no-repeat bg-[right_0.75rem_center]`}
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                      }}
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      aria-label="Sort recipes"
                    >
                      {sortOptions.map((opt) => (
                        <option
                          key={opt.value}
                          value={opt.value}
                          className={isDark ? "bg-gray-800" : "bg-white"}
                        >
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ArrowUpDown
                      className={`absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 ${colors.textMuted} pointer-events-none`}
                    />
                  </div>

                  {/* View Toggle Buttons */}
                  <div
                    className={`flex items-center ${colors.bgAlt} p-1 rounded-xl border ${colors.border}`}
                  >
                    <button
                      className={`p-2 rounded-lg transition-all ${viewMode === "grid" ? `${colors.accentBg} text-white shadow` : `${colors.textMuted} hover:${colors.text}`}`}
                      onClick={() => setViewMode("grid")}
                      aria-label="Grid view"
                      aria-pressed={viewMode === "grid"}
                    >
                      <Grid3x3 size={14} strokeWidth={2.5} />
                    </button>
                    <button
                      className={`p-2 rounded-lg transition-all ${viewMode === "list" ? `${colors.accentBg} text-white shadow` : `${colors.textMuted} hover:${colors.text}`}`}
                      onClick={() => setViewMode("list")}
                      aria-label="List view"
                      aria-pressed={viewMode === "list"}
                    >
                      <List size={14} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Recipe List */}
              <RecipeList
                recipes={
                  currentView === "favorites"
                    ? recipes.filter((r) => favorites.includes(r.id))
                    : recipes
                }
                loading={loading}
                onEdit={handleEdit}
                onView={setViewRecipe}
                onDelete={setDeleteTarget}
                viewMode={viewMode}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            </div>
          )}
        </main>
      </div>

      {/* Modals */}
      {viewRecipe && (
        <RecipeDetail recipe={viewRecipe} onClose={() => setViewRecipe(null)} />
      )}
      {formOpen && (
        <RecipeForm
          recipe={editRecipe}
          onSave={handleSave}
          onClose={() => setFormOpen(false)}
          loading={saving}
        />
      )}
      {deleteTarget && (
        <DeleteModal
          recipe={deleteTarget}
          onConfirm={handleDeleteConfirm}
          onClose={() => setDeleteTarget(null)}
          loading={deleting}
        />
      )}
    </div>
  );
}
