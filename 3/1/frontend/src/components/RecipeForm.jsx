import React from "react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import {
  X,
  Save,
  Plus,
  Image as ImageIcon,
  Clock,
  Users,
  ChefHat,
  AlertCircle,
} from "lucide-react";

const getTypes = (t) => [
  { value: "salad", label: `🥗 ${t("dashboard.type_salad")}` },
  { value: "dessert", label: `🍰 ${t("dashboard.type_dessert")}` },
  { value: "main", label: `🍛 ${t("dashboard.type_main")}` },
  { value: "soup", label: `🍲 ${t("dashboard.type_soup")}` },
  { value: "appetizer", label: `🥙 ${t("dashboard.type_appetizer")}` },
  { value: "drink", label: `🥤 ${t("dashboard.type_drink")}` },
  { value: "breakfast", label: `🥞 ${t("dashboard.type_breakfast")}` },
  { value: "other", label: `🍽️ ${t("sidebar.categories")}` },
];

const EMPTY = {
  name: "",
  type: "main",
  prep_time: "",
  cook_time: "",
  servings: 1,
  ingredients: "",
  description: "",
  images: [],
  difficulty: "easy",
  calories: "",
};

function Field({ label, required, error, children, hint }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 pl-1 flex items-center gap-1">
        {label}
        {required && <span className="text-rose-500">*</span>}
        {hint && (
          <span className="text-gray-400 dark:text-gray-500 font-normal normal-case tracking-normal ml-1">
            ({hint})
          </span>
        )}
      </label>
      {children}
      {error && (
        <div className="flex items-center gap-1 text-rose-500 text-[10px] font-bold mt-1 pl-1">
          <AlertCircle size={10} />
          {error}
        </div>
      )}
    </div>
  );
}

export default function RecipeForm({ recipe, onSave, onClose, loading }) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const isEdit = Boolean(recipe?.id);

  const [touched, setTouched] = React.useState({});
  const [form, setForm] = React.useState(recipe ? { ...recipe } : { ...EMPTY });
  const [errors, setErrors] = React.useState({});

  // Theme-based color classes
  const colors = {
    bg: isDark ? "bg-gray-900" : "bg-white",
    bgAlt: isDark ? "bg-gray-800" : "bg-gray-50",
    bgAlt2: isDark ? "bg-gray-700/50" : "bg-white/50",
    text: isDark ? "text-gray-100" : "text-gray-900",
    textMuted: isDark ? "text-gray-400" : "text-gray-500",
    border: isDark ? "border-gray-700" : "border-gray-200",
    borderFocus: isDark
      ? "focus:border-indigo-500 focus:ring-indigo-500/20"
      : "focus:border-indigo-600 focus:ring-indigo-600/20",
    inputBg: isDark ? "bg-gray-800" : "bg-white",
    placeholder: isDark ? "placeholder-gray-500" : "placeholder-gray-400",
    error: "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20",
  };

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: null }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Recipe name is required";
    if (!form.prep_time || Number(form.prep_time) < 0)
      e.prep_time = "Enter valid prep time";
    if (!form.ingredients.trim()) e.ingredients = "Ingredients are required";
    if (!form.description.trim()) e.description = "Instructions are required";
    return e;
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const currentErrs = validate();
    if (currentErrs[field]) {
      setErrors((prev) => ({ ...prev, [field]: currentErrs[field] }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      setTouched(
        Object.keys(errs).reduce((acc, k) => ({ ...acc, [k]: true }), {}),
      );
      return;
    }
    onSave({
      ...form,
      prep_time: Number(form.prep_time),
      cook_time: Number(form.cook_time) || 0,
      servings: Number(form.servings) || 1,
      calories: form.calories ? Number(form.calories) : null,
      images: form.images.filter(url => url.trim() !== ""),
    });
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 dark:bg-gray-900/80 backdrop-blur-sm animate-fade-in`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="form-title"
    >
      <div
        className={`w-full max-w-2xl ${colors.bg} border ${colors.border} shadow-2xl rounded-3xl overflow-hidden animate-zoom-in transform transition-all duration-300 flex flex-col max-h-[90vh]`}
      >
        {/* Header */}
        <div
          className={`px-6 pt-6 pb-4 flex items-center justify-between border-b ${colors.border}`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/10 flex items-center justify-center">
              {isEdit ? (
                <ChefHat size={20} className="text-indigo-600" />
              ) : (
                <Plus size={20} className="text-indigo-600" />
              )}
            </div>
            <div>
              <h2
                id="form-title"
                className={`text-xl font-black ${colors.text} tracking-tight`}
              >
                {isEdit ? t("form.title_edit") : t("form.title_new")}
              </h2>
              <p className={`${colors.textMuted} text-xs mt-0.5`}>
                {isEdit ? t("form.subtitle_edit") : t("form.subtitle_new")}
              </p>
            </div>
          </div>
          <button
            className={`w-9 h-9 flex items-center justify-center rounded-xl ${colors.bgAlt} ${colors.border} border hover:bg-gray-100 dark:hover:bg-gray-700 transition-all hover:rotate-90`}
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={18} className={colors.text} />
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex-1 overflow-hidden flex flex-col"
        >
          <div className="px-6 py-5 space-y-6 overflow-y-auto flex-1">
            {/* Name Field */}
            <Field label={t("form.label_name")} required error={errors.name}>
              <input
                type="text"
                placeholder={t("form.placeholder_name")}
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                onBlur={() => handleBlur("name")}
                className={`w-full px-4 py-2.5 rounded-xl border ${colors.border} ${colors.inputBg} ${colors.text} ${colors.placeholder} ${colors.borderFocus} focus:ring-2 focus:outline-none transition-all text-sm ${errors.name ? colors.error : ""}`}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
            </Field>

            {/* Type & Difficulty */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label={t("form.label_type")} required>
                <select
                  value={form.type}
                  onChange={(e) => set("type", e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border ${colors.border} ${colors.inputBg} ${colors.text} ${colors.borderFocus} focus:ring-2 focus:outline-none transition-all text-sm cursor-pointer appearance-none bg-no-repeat bg-[right_1rem_center] pr-10`}
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                  }}
                >
                  {getTypes(t).map((v) => (
                    <option
                      key={v.value}
                      value={v.value}
                      className={isDark ? "bg-gray-800" : "bg-white"}
                    >
                      {v.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label={t("form.label_diff")}>
                <select
                  value={form.difficulty}
                  onChange={(e) => set("difficulty", e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border ${colors.border} ${colors.inputBg} ${colors.text} ${colors.borderFocus} focus:ring-2 focus:outline-none transition-all text-sm cursor-pointer appearance-none bg-no-repeat bg-[right_1rem_center] pr-10`}
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                  }}
                >
                  <option
                    value="easy"
                    className={isDark ? "bg-gray-800" : "bg-white"}
                  >
                    😊 {t("common.difficulty_easy")}
                  </option>
                  <option
                    value="medium"
                    className={isDark ? "bg-gray-800" : "bg-white"}
                  >
                    😤 {t("common.difficulty_medium")}
                  </option>
                  <option
                    value="hard"
                    className={isDark ? "bg-gray-800" : "bg-white"}
                  >
                    🔥 {t("common.difficulty_hard")}
                  </option>
                </select>
              </Field>
            </div>

            {/* Time & Servings */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Field
                label={t("form.label_prep")}
                required
                error={errors.prep_time}
                hint="minutes"
              >
                <div className="relative">
                  <Clock
                    size={14}
                    className={`absolute left-3 top-1/2 -translate-y-1/2 ${colors.textMuted}`}
                  />
                  <input
                    type="number"
                    min="0"
                    placeholder="15"
                    value={form.prep_time}
                    onChange={(e) => set("prep_time", e.target.value)}
                    onBlur={() => handleBlur("prep_time")}
                    className={`w-full pl-9 pr-4 py-2.5 rounded-xl border ${colors.border} ${colors.inputBg} ${colors.text} ${colors.placeholder} ${colors.borderFocus} focus:ring-2 focus:outline-none transition-all text-sm ${errors.prep_time ? colors.error : ""}`}
                    aria-invalid={!!errors.prep_time}
                  />
                </div>
              </Field>
              <Field label={t("form.label_cook")} hint="minutes">
                <div className="relative">
                  <Clock
                    size={14}
                    className={`absolute left-3 top-1/2 -translate-y-1/2 ${colors.textMuted}`}
                  />
                  <input
                    type="number"
                    min="0"
                    placeholder="30"
                    value={form.cook_time}
                    onChange={(e) => set("cook_time", e.target.value)}
                    className={`w-full pl-9 pr-4 py-2.5 rounded-xl border ${colors.border} ${colors.inputBg} ${colors.text} ${colors.placeholder} ${colors.borderFocus} focus:ring-2 focus:outline-none transition-all text-sm`}
                  />
                </div>
              </Field>
              <Field label={t("form.label_servings")} hint="people">
                <div className="relative">
                  <Users
                    size={14}
                    className={`absolute left-3 top-1/2 -translate-y-1/2 ${colors.textMuted}`}
                  />
                  <input
                    type="number"
                    min="1"
                    placeholder="4"
                    value={form.servings}
                    onChange={(e) => set("servings", e.target.value)}
                    className={`w-full pl-9 pr-4 py-2.5 rounded-xl border ${colors.border} ${colors.inputBg} ${colors.text} ${colors.placeholder} ${colors.borderFocus} focus:ring-2 focus:outline-none transition-all text-sm`}
                  />
                </div>
              </Field>
            </div>

            {/* Images Array */}
            <Field label={t("form.label_img") || "Photos"}>
              <div className="space-y-3">
                {form.images.map((imgUrl, idx) => (
                  <div key={idx} className="relative flex gap-2 items-center animate-slide-in">
                    <div className="relative flex-1">
                      <ImageIcon
                        size={14}
                        className={`absolute left-3 top-1/2 -translate-y-1/2 ${colors.textMuted}`}
                      />
                      <input
                        type="url"
                        placeholder="https://..."
                        value={imgUrl}
                        onChange={(e) => {
                          const newImages = [...form.images];
                          newImages[idx] = e.target.value;
                          set("images", newImages);
                        }}
                        className={`w-full pl-9 pr-4 py-2.5 rounded-xl border ${colors.border} ${colors.inputBg} ${colors.text} ${colors.placeholder} ${colors.borderFocus} focus:ring-2 focus:outline-none transition-all text-sm`}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const newImages = form.images.filter((_, i) => i !== idx);
                        set("images", newImages);
                      }}
                      className={`p-2.5 rounded-xl border border-red-500/20 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors`}
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
                
                <button
                  type="button"
                  onClick={() => set("images", [...form.images, ""])}
                  className={`w-full py-2.5 rounded-xl border-2 border-dashed ${colors.border} text-indigo-500 font-semibold text-sm hover:border-indigo-500/50 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all flex items-center justify-center gap-2`}
                >
                  <Plus size={16} /> Add Photo
                </button>
              </div>
            </Field>

            {/* Ingredients */}
            <Field
              label={t("form.label_ingredients")}
              required
              error={errors.ingredients}
            >
              <textarea
                rows={4}
                placeholder={t("form.placeholder_ingredients")}
                value={form.ingredients}
                onChange={(e) => set("ingredients", e.target.value)}
                onBlur={() => handleBlur("ingredients")}
                className={`w-full px-4 py-2.5 rounded-xl border ${colors.border} ${colors.inputBg} ${colors.text} ${colors.placeholder} ${colors.borderFocus} focus:ring-2 focus:outline-none transition-all text-sm resize-none ${errors.ingredients ? colors.error : ""}`}
                aria-invalid={!!errors.ingredients}
              />
            </Field>

            {/* Instructions */}
            <Field
              label={t("form.label_instructions")}
              required
              error={errors.description}
            >
              <textarea
                rows={5}
                placeholder={t("form.placeholder_instructions")}
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
                onBlur={() => handleBlur("description")}
                className={`w-full px-4 py-2.5 rounded-xl border ${colors.border} ${colors.inputBg} ${colors.text} ${colors.placeholder} ${colors.borderFocus} focus:ring-2 focus:outline-none transition-all text-sm resize-none ${errors.description ? colors.error : ""}`}
                aria-invalid={!!errors.description}
              />
            </Field>
          </div>

          {/* Footer */}
          <div
            className={`px-6 py-4 ${colors.bgAlt} border-t ${colors.border} flex gap-3`}
          >
            <button
              type="button"
              className={`flex-1 py-2.5 px-4 rounded-xl border ${colors.border} ${colors.text} font-semibold text-sm ${colors.bgAlt} hover:${colors.bg} transition-all active:scale-[0.98]`}
              onClick={onClose}
              disabled={loading}
            >
              {t("common.cancel")}
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`flex-[2] py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 transition-all hover:shadow-xl active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-indigo-600 flex items-center justify-center gap-2`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  {t("form.saving")}
                </>
              ) : (
                <>
                  <Save size={16} />
                  {isEdit ? t("form.btn_save") : t("form.btn_add")}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
