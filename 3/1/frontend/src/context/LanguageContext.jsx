import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    sidebar: {
      dashboard: 'Dashboard',
      recipes: 'Recipes',
      favorites: 'Favorites',
      settings: 'Settings',
      addNew: 'Add Recipe',
      stats: 'Statistics',
      total: 'Total Recipes',
      categories: 'Categories',
      navigation: 'Navigation'
    },
    dashboard: {
      overview: 'Overview',
      avgTime: 'Avg. Cook Time',
      recent: 'Recent Creations',
      distribution: 'Distribution',
      empty: 'No recipes yet. Start cooking!',
      health: 'Database Health',
      optimal: 'Optimal',
      viewAll: 'View All',
      type_main: 'Main Course',
      type_salad: 'Salad',
      type_soup: 'Soup',
      type_appetizer: 'Appetizer',
      type_dessert: 'Dessert',
      type_breakfast: 'Breakfast',
      type_drink: 'Drink'
    },
    settings: {
      appearance: 'Appearance',
      appearanceDesc: 'Customize how Chef Master looks on your device.',
      themeMode: 'Theme Mode',
      themeDesc: 'Switch between dark and light',
      accentColor: 'Accent Color',
      localization: 'Language & Region',
      localizationDesc: 'Choose your preferred language for the interface.',
      profileTitle: 'Guest Chef',
      profileDesc: 'Local Storage Session • All data is kept locally on this device.',
      editProfile: 'Edit Profile',
      version: 'Built with ❤️ for Food Lovers'
    },
    topbar: {
      searchPlaceholder: 'Search by name, ingredient...',
      newest: 'Newest First',
      oldest: 'Oldest First',
      nameAz: 'Name A → Z',
      nameZa: 'Name Z → A',
      quickest: 'Quickest First'
    },
    common: {
      loading: 'Loading...',
      actions: 'Actions',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      prep: 'Prep',
      serv: 'Serv',
      addFav: 'Add to favorites',
      removeFav: 'Remove from favorites',
      difficulty_easy: 'Easy',
      difficulty_medium: 'Medium',
      difficulty_hard: 'Hard'
    },
    form: {
      title_edit: 'Edit Recipe',
      title_new: 'New Recipe',
      subtitle_edit: 'Keep your culinary masterpiece updated',
      subtitle_new: 'Share your delicious creation with the world',
      label_name: 'Recipe Name',
      placeholder_name: "e.g. Grandma's Secret Pasta",
      label_type: 'Category',
      label_diff: 'Difficulty',
      label_prep: 'Prep Time (min)',
      label_cook: 'Cook Time (min)',
      label_servings: 'Servings',
      label_img: 'Image URL',
      placeholder_img: 'Paste a high-quality image link...',
      label_ingredients: 'Ingredients',
      placeholder_ingredients: "- Fresh tomatoes\n- Garlic cloves\n...",
      label_instructions: 'Instructions',
      placeholder_instructions: "Step 1: Wash the vegetables...\nStep 2: Chop...",
      btn_save: 'Save Changes',
      btn_add: 'Add Recipe',
      saving: 'Saving...'
    }
  },
  ar: {
    sidebar: {
      dashboard: 'لوحة التحكم',
      recipes: 'الوصفات',
      favorites: 'المفضلة',
      settings: 'الإعدادات',
      addNew: 'إضافة وصفة',
      stats: 'الإحصائيات',
      total: 'إجمالي الوصفات',
      categories: 'التصنيفات',
      navigation: 'التنقل'
    },
    dashboard: {
      overview: 'نظرة عامة',
      avgTime: 'متوسط وقت الطبخ',
      recent: 'أحدث الإبداعات',
      distribution: 'توزيع الوصفات',
      empty: 'لا توجد وصفات بعد. ابدأ الطبخ الآن!',
      health: 'حالة قاعدة البيانات',
      optimal: 'مثالية',
      viewAll: 'عرض الكل',
      type_main: 'أطباق رئيسية',
      type_salad: 'سلطات',
      type_soup: 'شوربات',
      type_appetizer: 'مقبلات',
      type_dessert: 'حلويات',
      type_breakfast: 'فطور',
      type_drink: 'مشروبات'
    },
    settings: {
      appearance: 'المظهر',
      appearanceDesc: 'خصص شكل شيف ماستر على جهازك.',
      themeMode: 'وضع السمات',
      themeDesc: 'التبديل بين الوضع الداكن والفاتح',
      accentColor: 'لون التمييز',
      localization: 'اللغة والمنطقة',
      localizationDesc: 'اختر لغتك المفضلة للواجهة.',
      profileTitle: 'شيف زائر',
      profileDesc: 'جلسة تخزين محلية • تبقى جميع البيانات محلياً على هذا الجهاز.',
      editProfile: 'تعديل الملف الشخصي',
      version: 'تم التطوير بوضوح ❤️ لمحبي الطعام'
    },
    topbar: {
      searchPlaceholder: 'ابحث بالاسم أو المكونات...',
      newest: 'الأحدث أولاً',
      oldest: 'الأقدم أولاً',
      nameAz: 'الاسم أ ← ي',
      nameZa: 'الاسم ي ← أ',
      quickest: 'الأسرع أولاً'
    },
    common: {
      loading: 'جاري التحميل...',
      actions: 'إجراءات',
      save: 'حفظ',
      cancel: 'إلغاء',
      delete: 'حذف',
      prep: 'تحضير',
      serv: 'وجبات',
      addFav: 'إضافة للمفضلة',
      removeFav: 'إزالة من المفضلة',
      difficulty_easy: 'سهل',
      difficulty_medium: 'متوسط',
      difficulty_hard: 'صعب'
    },
    form: {
      title_edit: 'تعديل الوصفة',
      title_new: 'وصفة جديدة',
      subtitle_edit: 'حافظ على تحديث تحفتك الفنية',
      subtitle_new: 'شارك ابتكارك اللذيذ مع العالم',
      label_name: 'اسم الوصفة',
      placeholder_name: 'مثلاً: المكرونة السرية لجدتي',
      label_type: 'التصنيف',
      label_diff: 'الصعوبة',
      label_prep: 'وقت التحضير (د)',
      label_cook: 'وقت الطبخ (د)',
      label_servings: 'عدد الوجبات',
      label_img: 'رابط الصورة',
      placeholder_img: 'ألصق رابط صورة عالية الجودة...',
      label_ingredients: 'المكونات',
      placeholder_ingredients: "- طماطم طازجة\n- فصوص ثوم\n...",
      label_instructions: 'التعليمات',
      placeholder_instructions: "الخطوة ١: اغسل الخضروات...\nالخطوة ٢: قطعها...",
      btn_save: 'حفظ التغييرات',
      btn_add: 'إضافة الوصفة',
      saving: 'جاري الحفظ...'
    }
  },
  he: {
    sidebar: {
      dashboard: 'לוח בקרה',
      recipes: 'מתכונים',
      favorites: 'מועדפים',
      settings: 'הגדרות',
      addNew: 'הוסף מתכון',
      stats: 'סטטיסטיקה',
      total: 'סה"כ מתכונים',
      categories: 'קטגוריות',
      navigation: 'ניווט'
    },
    dashboard: {
      overview: 'סקירה כללית',
      avgTime: 'זמן בישול ממוצע',
      recent: 'יצירות אחרונות',
      distribution: 'התפלגות מתכונים',
      empty: 'אין מתכונים עדיין. התחילו לבשל!',
      health: 'מצב מסד הנתונים',
      optimal: 'אופטימלי',
      viewAll: 'הצג הכל',
      type_main: 'מנה עיקרית',
      type_salad: 'סלט',
      type_soup: 'מרק',
      type_appetizer: 'מנה ראשונה',
      type_dessert: 'קינוח',
      type_breakfast: 'ארוחת בוקר',
      type_drink: 'משקה'
    },
    settings: {
      appearance: 'מראה',
      appearanceDesc: 'התאם אישית איך Chef Master נראה במכשיר שלך.',
      themeMode: 'מצב ערכת נושא',
      themeDesc: 'החלף בין מצב כהה לבהיר',
      accentColor: 'צבע דגש',
      localization: 'שפה ואזור',
      localizationDesc: 'בחר את השפה המועדפת עליך לממשק.',
      profileTitle: 'שף אורח',
      profileDesc: 'אחסון מקומי • כל הנתונים נשמרים מקומית במכשיר זה.',
      editProfile: 'ערוך פרופיל',
      version: 'נבנה באהבה ❤️ לחובבי אוכל'
    },
    topbar: {
      searchPlaceholder: 'חפש לפי שם, רכיב...',
      newest: 'החדש ביותר קודם',
      oldest: 'הישן ביותר קודם',
      nameAz: 'שם א ← ת',
      nameZa: 'שם ת ← א',
      quickest: 'המהיר ביותר קודם'
    },
    common: {
      loading: 'טוען...',
      actions: 'פעולות',
      save: 'שמור',
      cancel: 'ביטול',
      delete: 'מחק',
      prep: 'הכנה',
      serv: 'מנות',
      addFav: 'הוסף למועדפים',
      removeFav: 'הסר מהמועדפים',
      difficulty_easy: 'קל',
      difficulty_medium: 'בינוני',
      difficulty_hard: 'קשה'
    },
    form: {
      title_edit: 'ערוך מתכון',
      title_new: 'מתכון חדש',
      subtitle_edit: 'שמור על יצירת המופת הקולינרית שלך מעודכנת',
      subtitle_new: 'שתף את היצירה הטעימה שלך עם העולם',
      label_name: 'שם המתכון',
      placeholder_name: 'למשל: הפסטה הסודית של סבתא',
      label_type: 'קטגוריה',
      label_diff: 'רמת קושי',
      label_prep: 'זמן הכנה (דקות)',
      label_cook: 'זמן בישול (דקות)',
      label_servings: 'מנות',
      label_img: 'כתובת תמונה',
      placeholder_img: 'הדבק קישור לתמונה באיכות גבוהה...',
      label_ingredients: 'רכיבים',
      placeholder_ingredients: "- עגבניות טריות\n- שיני שום\n...",
      label_instructions: 'הוראות הכנה',
      placeholder_instructions: "שלב 1: שוטפים את הירקות...\nשלב 2: קוצצים...",
      btn_save: 'שמור שינויים',
      btn_add: 'הוסף מתכון',
      saving: 'שומר...'
    }
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'en');
  const dir = (lang === 'ar' || lang === 'he') ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    localStorage.setItem('lang', lang);
  }, [lang, dir]);

  const t = (path) => {
    const keys = path.split('.');
    let result = translations[lang];
    if (!result) result = translations['en']; // Fallback
    for (const key of keys) {
      if (!result || result[key] === undefined) return path;
      result = result[key];
    }
    return result;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, dir, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
