// --- Translations ---
const translations = {
  en: {
    appTitle: "Task Master",
    tasks: "Tasks",
    calendar: "Calendar",
    statistics: "Statistics",
    taskPlaceholder: "What needs to be done?",
    descPlaceholder: "Add description (optional)",
    addTask: "Add Task",
    priorityLow: "Low",
    priorityMedium: "Medium",
    priorityHigh: "High",
    catPersonal: "Personal",
    catWork: "Work",
    catShopping: "Shopping",
    catHealth: "Health",
    catOther: "Other",
    filterAll: "All",
    filterActive: "Active",
    filterCompleted: "Completed",
    sortNewest: "Newest First",
    sortOldest: "Oldest First",
    sortPriority: "Priority",
    sortDueDate: "Due Date",
    noTasks: "No tasks found. Time to relax!",
    clearCompleted: "Clear Completed",
    export: "Export",
    import: "Import",
    totalTasks: "Total Tasks",
    completed: "Completed",
    pending: "Pending",
    overdue: "Overdue",
    byCategory: "By Category",
    byPriority: "By Priority",
    taskDetails: "Task Details",
    title: "Title",
    description: "Description",
    dueDate: "Due Date",
    priority: "Priority",
    category: "Category",
    status: "Status",
    createdAt: "Created At",
    completedAt: "Completed At",
    sun: "Sun",
    mon: "Mon",
    tue: "Tue",
    wed: "Wed",
    thu: "Thu",
    fri: "Fri",
    sat: "Sat",
    january: "January",
    february: "February",
    march: "March",
    april: "April",
    may: "May",
    june: "June",
    july: "July",
    august: "August",
    september: "September",
    october: "October",
    november: "November",
    december: "December",
    taskAdded: "Task added successfully",
    taskUpdated: "Task updated",
    taskDeleted: "Task deleted",
    tasksExported: "Tasks exported",
    tasksImported: "Tasks imported",
    errorImport: "Error importing file",
    pleaseEnterTask: "Please enter a task!",
    itemsLeft: "items left",
  },
  ar: {
    appTitle: "مدير المهام",
    tasks: "المهام",
    calendar: "التقويم",
    statistics: "الإحصائيات",
    taskPlaceholder: "ماذا يجب أن تفعل؟",
    descPlaceholder: "أضف وصفاً (اختياري)",
    addTask: "إضافة مهمة",
    priorityLow: "منخفض",
    priorityMedium: "متوسط",
    priorityHigh: "عالي",
    catPersonal: "شخصي",
    catWork: "عمل",
    catShopping: "تسوق",
    catHealth: "صحة",
    catOther: "أخرى",
    filterAll: "الكل",
    filterActive: "نشطة",
    filterCompleted: "مكتملة",
    sortNewest: "الأحدث أولاً",
    sortOldest: "الأقدم أولاً",
    sortPriority: "الأولوية",
    sortDueDate: "تاريخ الاستحقاق",
    noTasks: "لا توجد مهام. وقت للاسترخاء!",
    clearCompleted: "مسح المكتملة",
    export: "تصدير",
    import: "استيراد",
    totalTasks: "إجمالي المهام",
    completed: "مكتملة",
    pending: "معلقة",
    overdue: "متأخرة",
    byCategory: "حسب الفئة",
    byPriority: "حسب الأولوية",
    taskDetails: "تفاصيل المهمة",
    title: "العنوان",
    description: "الوصف",
    dueDate: "تاريخ الاستحقاق",
    priority: "الأولوية",
    category: "الفئة",
    status: "الحالة",
    createdAt: "تاريخ الإنشاء",
    completedAt: "تاريخ الإكمال",
    sun: "أحد",
    mon: "اثنين",
    tue: "ثلاثاء",
    wed: "أربعاء",
    thu: "خميس",
    fri: "جمعة",
    sat: "سبت",
    january: "يناير",
    february: "فبراير",
    march: "مارس",
    april: "أبريل",
    may: "مايو",
    june: "يونيو",
    july: "يوليو",
    august: "أغسطس",
    september: "سبتمبر",
    october: "أكتوبر",
    november: "نوفمبر",
    december: "ديسمبر",
    taskAdded: "تمت إضافة المهمة بنجاح",
    taskUpdated: "تم تحديث المهمة",
    taskDeleted: "تم حذف المهمة",
    tasksExported: "تم تصدير المهام",
    tasksImported: "تم استيراد المهام",
    errorImport: "خطأ في استيراد الملف",
    pleaseEnterTask: "الرجاء إدخال مهمة!",
    itemsLeft: "عناصر متبقية",
  },
  he: {
    appTitle: "מנהל משימות",
    tasks: "משימות",
    calendar: "לוח שנה",
    statistics: "סטטיסטיקות",
    taskPlaceholder: "מה צריך לעשות?",
    descPlaceholder: "הוסף תיאור (אופציונלי)",
    addTask: "הוסף משימה",
    priorityLow: "נמוך",
    priorityMedium: "בינוני",
    priorityHigh: "גבוה",
    catPersonal: "אישי",
    catWork: "עבודה",
    catShopping: "קניות",
    catHealth: "בריאות",
    catOther: "אחר",
    filterAll: "הכל",
    filterActive: "פעיל",
    filterCompleted: "הושלם",
    sortNewest: "החדש ביותר",
    sortOldest: "הישן ביותר",
    sortPriority: "עדיפות",
    sortDueDate: "תאריך יעד",
    noTasks: "אין משימות. זמן להירגע!",
    clearCompleted: "נקה הושלמו",
    export: "ייצוא",
    import: "ייבוא",
    totalTasks: "סך הכל משימות",
    completed: "הושלם",
    pending: "ממתינות",
    overdue: "באיחור",
    byCategory: "לפי קטגוריה",
    byPriority: "לפי עדיפות",
    taskDetails: "פרטי משימה",
    title: "כותרת",
    description: "תיאור",
    dueDate: "תאריך יעד",
    priority: "עדיפות",
    category: "קטגוריה",
    status: "סטטוס",
    createdAt: "נוצר ב",
    completedAt: "הושלם ב",
    sun: "א",
    mon: "ב",
    tue: "ג",
    wed: "ד",
    thu: "ה",
    fri: "ו",
    sat: "ש",
    january: "ינואר",
    february: "פברואר",
    march: "מרץ",
    april: "אפריל",
    may: "מאי",
    june: "יוני",
    july: "יולי",
    august: "אוגוסט",
    september: "ספטמבר",
    october: "אוקטובר",
    november: "נובמבר",
    december: "דצמבר",
    taskAdded: "המשימה נוספה בהצלחה",
    taskUpdated: "המשימה עודכנה",
    taskDeleted: "המשימה נמחקה",
    tasksExported: "המשימות יוצאו",
    tasksImported: "המשימות יובאו",
    errorImport: "שגיאה בייבוא קובץ",
    pleaseEnterTask: "נא להזין משימה!",
    itemsLeft: "פריטים נותרו",
  },
};

// --- DOM Elements ---
const taskInput = document.getElementById("task-input");
const prioritySelect = document.getElementById("priority-select");
const categorySelect = document.getElementById("category-select");
const dueDateInput = document.getElementById("due-date");
const descriptionInput = document.getElementById("task-description");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const filterBtns = document.querySelectorAll(".filter-btn");
const sortSelect = document.getElementById("sort-select");
const clearCompletedBtn = document.getElementById("clear-completed-btn");
const itemsLeftSpan = document.getElementById("items-left");
const emptyState = document.getElementById("empty-state");
const themeToggle = document.getElementById("theme-toggle");
const dateDisplay = document.getElementById("date-display");
const toastContainer = document.getElementById("toast-container");
const languageSelect = document.getElementById("language-select");
const navTabs = document.querySelectorAll(".nav-tab");
const viewSections = document.querySelectorAll(".view-section");
const taskModal = document.getElementById("task-modal");
const modalBody = document.getElementById("modal-body");
const closeModal = document.getElementById("close-modal");
const exportBtn = document.getElementById("export-btn");
const importBtn = document.getElementById("import-btn");
const importFile = document.getElementById("import-file");

// Calendar elements
const calendarDays = document.getElementById("calendar-days");
const currentMonthEl = document.getElementById("current-month");
const prevMonthBtn = document.getElementById("prev-month");
const nextMonthBtn = document.getElementById("next-month");

// Stats elements
const statTotal = document.getElementById("stat-total");
const statCompleted = document.getElementById("stat-completed");
const statPending = document.getElementById("stat-pending");
const statOverdue = document.getElementById("stat-overdue");
const categoryChart = document.getElementById("category-chart");
const priorityChart = document.getElementById("priority-chart");

// --- State Management ---
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";
let currentSort = "date-newest";
let currentLang = localStorage.getItem("language") || "en";
let currentDate = new Date();
let calendarDate = new Date();

// --- Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  setLanguage(currentLang);
  languageSelect.value = currentLang;
  loadTheme();
  renderTasks();
  displayDate();
  setupEventListeners();
  updateStats();
});

// --- Event Listeners ---
function setupEventListeners() {
  addBtn.addEventListener("click", addTask);
  taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-filter");
      renderTasks();
    });
  });

  sortSelect.addEventListener("change", (e) => {
    currentSort = e.target.value;
    renderTasks();
  });

  clearCompletedBtn.addEventListener("click", clearCompleted);
  themeToggle.addEventListener("click", toggleTheme);

  languageSelect.addEventListener("change", (e) => {
    setLanguage(e.target.value);
  });

  navTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetTab = tab.getAttribute("data-tab");
      switchTab(targetTab);
    });
  });

  closeModal.addEventListener("click", () => {
    taskModal.classList.add("hidden");
  });

  taskModal.addEventListener("click", (e) => {
    if (e.target === taskModal) {
      taskModal.classList.add("hidden");
    }
  });

  exportBtn.addEventListener("click", exportTasks);
  importBtn.addEventListener("click", () => importFile.click());
  importFile.addEventListener("change", importTasks);

  // Calendar navigation
  prevMonthBtn.addEventListener("click", () => {
    calendarDate.setMonth(calendarDate.getMonth() - 1);
    renderCalendar();
  });

  nextMonthBtn.addEventListener("click", () => {
    calendarDate.setMonth(calendarDate.getMonth() + 1);
    renderCalendar();
  });
}

// --- Core Functions ---

function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    showToast(t("pleaseEnterTask"), "error");
    taskInput.focus();
    return;
  }

  const newTask = {
    id: Date.now(),
    text: text,
    description: descriptionInput.value.trim(),
    priority: prioritySelect.value,
    category: categorySelect.value,
    dueDate: dueDateInput.value || null,
    completed: false,
    createdAt: new Date().toISOString(),
    completedAt: null,
  };

  tasks.unshift(newTask);
  saveTasks();
  renderTasks();
  updateStats();

  // Clear inputs
  taskInput.value = "";
  descriptionInput.value = "";
  dueDateInput.value = "";
  prioritySelect.value = "medium";
  categorySelect.value = "personal";

  showToast(t("taskAdded"), "success");
}

function toggleTask(id) {
  tasks = tasks.map((task) => {
    if (task.id === id) {
      const completed = !task.completed;
      return {
        ...task,
        completed: completed,
        completedAt: completed ? new Date().toISOString() : null,
      };
    }
    return task;
  });
  saveTasks();
  renderTasks();
  updateStats();
}

function deleteTask(id, element) {
  element.style.animation = "slideOut 0.3s ease-in forwards";

  setTimeout(() => {
    tasks = tasks.filter((task) => task.id !== id);
    saveTasks();
    renderTasks();
    updateStats();
    showToast(t("taskDeleted"), "error");
  }, 300);
}

function editTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  const newText = prompt(t("title") + ":", task.text);
  if (newText !== null && newText.trim() !== "") {
    task.text = newText.trim();
    saveTasks();
    renderTasks();
    showToast(t("taskUpdated"), "success");
  }
}

function showTaskDetails(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  const priorityLabels = {
    high: t("priorityHigh"),
    medium: t("priorityMedium"),
    low: t("priorityLow"),
  };
  const categoryLabels = {
    personal: t("catPersonal"),
    work: t("catWork"),
    shopping: t("catShopping"),
    health: t("catHealth"),
    other: t("catOther"),
  };

  modalBody.innerHTML = `
        <p><strong>${t("title")}:</strong> ${escapeHtml(task.text)}</p>
        ${task.description ? `<p><strong>${t("description")}:</strong> ${escapeHtml(task.description)}</p>` : ""}
        <p><strong>${t("priority")}:</strong> <span class="priority-badge pb-${task.priority}">${priorityLabels[task.priority]}</span></p>
        <p><strong>${t("category")}:</strong> <span class="category-badge cat-${task.category}">${categoryLabels[task.category]}</span></p>
        <p><strong>${t("dueDate")}:</strong> ${task.dueDate ? formatDate(task.dueDate) : t("noDueDate") || "Not set"}</p>
        <p><strong>${t("status")}:</strong> ${task.completed ? "✓ " + (t("completed") || "Completed") : "○ " + (t("pending") || "Pending")}</p>
        <p><strong>${t("createdAt")}:</strong> ${formatDate(task.createdAt)}</p>
        ${task.completedAt ? `<p><strong>${t("completedAt")}:</strong> ${formatDate(task.completedAt)}</p>` : ""}
    `;

  taskModal.classList.remove("hidden");
}

function clearCompleted() {
  const initialCount = tasks.length;
  tasks = tasks.filter((task) => !task.completed);
  if (tasks.length !== initialCount) {
    saveTasks();
    renderTasks();
    updateStats();
    showToast(t("tasksCleared") || "Completed tasks cleared", "success");
  }
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  // Filter
  let filteredTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  // Sort
  filteredTasks.sort((a, b) => {
    switch (currentSort) {
      case "date-newest":
        return new Date(b.createdAt) - new Date(a.createdAt);
      case "date-oldest":
        return new Date(a.createdAt) - new Date(b.createdAt);
      case "priority-high":
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      case "due-date":
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      default:
        return 0;
    }
  });

  // Empty state
  if (filteredTasks.length === 0) {
    emptyState.classList.add("visible");
  } else {
    emptyState.classList.remove("visible");
  }

  // Render
  filteredTasks.forEach((task) => {
    const li = document.createElement("li");
    li.classList.add("task-item");
    if (task.completed) li.classList.add("completed");
    li.setAttribute("data-id", task.id);
    li.setAttribute("data-priority", task.priority);

    const priorityLabels = {
      high: t("priorityHigh"),
      medium: t("priorityMedium"),
      low: t("priorityLow"),
    };
    const categoryLabels = {
      personal: t("catPersonal"),
      work: t("catWork"),
      shopping: t("catShopping"),
      health: t("catHealth"),
      other: t("catOther"),
    };

    const isOverdue =
      task.dueDate &&
      !task.completed &&
      new Date(task.dueDate) < new Date().setHours(0, 0, 0, 0);

    li.innerHTML = `
            <div class="task-main" onclick="showTaskDetails(${task.id})">
                <input type="checkbox" class="task-checkbox" ${task.completed ? "checked" : ""} onclick="event.stopPropagation(); toggleTask(${task.id})">
                <div class="task-info">
                    <div class="task-title">
                        ${escapeHtml(task.text)}
                        <span class="priority-badge pb-${task.priority}">${priorityLabels[task.priority]}</span>
                        <span class="category-badge cat-${task.category}">${categoryLabels[task.category]}</span>
                        ${isOverdue ? '<span class="priority-badge pb-high">Overdue</span>' : ""}
                    </div>
                    <div class="task-meta">
                        ${task.dueDate ? `<span><i class="fas fa-calendar"></i> ${formatDate(task.dueDate)}</span>` : ""}
                        <span><i class="fas fa-clock"></i> ${getRelativeTime(task.createdAt)}</span>
                    </div>
                    ${task.description ? `<div class="task-desc">${escapeHtml(task.description)}</div>` : ""}
                </div>
            </div>
            <div class="task-actions" onclick="event.stopPropagation()">
                <button class="action-btn edit-btn" onclick="editTask(${task.id})" title="Edit">
                    <i class="fas fa-pen"></i>
                </button>
                <button class="action-btn delete-btn" onclick="deleteTask(${task.id}, this.closest('.task-item'))" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;

    taskList.appendChild(li);
  });

  updateItemsLeft();
}

function updateItemsLeft() {
  const count = tasks.filter((t) => !t.completed).length;
  itemsLeftSpan.textContent = `${count} ${t("itemsLeft")}`;
}

// --- Calendar Functions ---

function renderCalendar() {
  const year = calendarDate.getFullYear();
  const month = calendarDate.getMonth();

  const monthNames = [
    t("january"),
    t("february"),
    t("march"),
    t("april"),
    t("may"),
    t("june"),
    t("july"),
    t("august"),
    t("september"),
    t("october"),
    t("november"),
    t("december"),
  ];

  currentMonthEl.textContent = `${monthNames[month]} ${year}`;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  calendarDays.innerHTML = "";

  // Previous month days
  for (let i = firstDay - 1; i >= 0; i--) {
    const dayEl = createCalendarDay(daysInPrevMonth - i, true);
    calendarDays.appendChild(dayEl);
  }

  // Current month days
  const today = new Date();
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const tasksOnDay = tasks.filter((t) => t.dueDate === dateStr);
    const isToday =
      today.getDate() === day &&
      today.getMonth() === month &&
      today.getFullYear() === year;

    const dayEl = createCalendarDay(day, false, tasksOnDay.length, isToday);
    calendarDays.appendChild(dayEl);
  }

  // Next month days
  const totalCells = firstDay + daysInMonth;
  const remainingCells = 7 - (totalCells % 7);
  if (remainingCells < 7) {
    for (let day = 1; day <= remainingCells; day++) {
      const dayEl = createCalendarDay(day, true);
      calendarDays.appendChild(dayEl);
    }
  }
}

function createCalendarDay(day, isOtherMonth, taskCount = 0, isToday = false) {
  const div = document.createElement("div");
  div.classList.add("calendar-day");
  if (isOtherMonth) div.classList.add("other-month");
  if (isToday) div.classList.add("today");
  if (taskCount > 0) div.classList.add("has-tasks");

  div.innerHTML = `
        <div class="calendar-day-number">${day}</div>
        ${taskCount > 0 ? `<div class="calendar-day-count">${taskCount}</div>` : ""}
    `;

  return div;
}

// --- Statistics Functions ---

function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = tasks.filter((t) => !t.completed).length;
  const overdue = tasks.filter(
    (t) =>
      t.dueDate &&
      !t.completed &&
      new Date(t.dueDate) < new Date().setHours(0, 0, 0, 0),
  ).length;

  statTotal.textContent = total;
  statCompleted.textContent = completed;
  statPending.textContent = pending;
  statOverdue.textContent = overdue;

  renderCategoryChart();
  renderPriorityChart();
}

function renderCategoryChart() {
  const categories = { personal: 0, work: 0, shopping: 0, health: 0, other: 0 };
  tasks.forEach((task) => {
    categories[task.category]++;
  });

  const max = Math.max(...Object.values(categories), 1);
  const categoryLabels = {
    personal: t("catPersonal"),
    work: t("catWork"),
    shopping: t("catShopping"),
    health: t("catHealth"),
    other: t("catOther"),
  };

  const categoryColors = {
    personal: "var(--cat-personal)",
    work: "var(--cat-work)",
    shopping: "var(--cat-shopping)",
    health: "var(--cat-health)",
    other: "var(--cat-other)",
  };

  categoryChart.innerHTML = Object.entries(categories)
    .map(
      ([cat, count]) => `
        <div class="chart-bar">
            <div class="chart-bar-label">${categoryLabels[cat]}</div>
            <div class="chart-bar-fill">
                <div class="chart-bar-value" style="width: ${(count / max) * 100}%; background: ${categoryColors[cat]}">
                    ${count}
                </div>
            </div>
        </div>
    `,
    )
    .join("");
}

function renderPriorityChart() {
  const priorities = { high: 0, medium: 0, low: 0 };
  tasks.forEach((task) => {
    priorities[task.priority]++;
  });

  const max = Math.max(...Object.values(priorities), 1);
  const priorityLabels = {
    high: t("priorityHigh"),
    medium: t("priorityMedium"),
    low: t("priorityLow"),
  };

  const priorityColors = {
    high: "var(--p-high)",
    medium: "var(--p-medium)",
    low: "var(--p-low)",
  };

  priorityChart.innerHTML = Object.entries(priorities)
    .map(
      ([pri, count]) => `
        <div class="chart-bar">
            <div class="chart-bar-label">${priorityLabels[pri]}</div>
            <div class="chart-bar-fill">
                <div class="chart-bar-value" style="width: ${(count / max) * 100}%; background: ${priorityColors[pri]}">
                    ${count}
                </div>
            </div>
        </div>
    `,
    )
    .join("");
}

// --- Utility Functions ---

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("language", lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" || lang === "he" ? "rtl" : "ltr";

  // Update all elements with data-i18n
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  // Update placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });

  // Update font
  document.documentElement.style.setProperty(
    "--font-main",
    lang === "en" ? "var(--font-en)" : "var(--font-ar)",
  );

  renderTasks();
  renderCalendar();
  updateStats();
}

function t(key) {
  return translations[currentLang][key] || key;
}

function switchTab(tabName) {
  navTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.getAttribute("data-tab") === tabName);
  });

  viewSections.forEach((section) => {
    section.classList.toggle("active", section.id === `${tabName}-view`);
  });

  if (tabName === "calendar") {
    renderCalendar();
  } else if (tabName === "stats") {
    updateStats();
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggle.innerHTML = isDark
    ? '<i class="fas fa-sun"></i>'
    : '<i class="fas fa-moon"></i>';
}

function loadTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  }
}

function displayDate() {
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  dateDisplay.textContent = new Date().toLocaleDateString(currentLang, options);
}

function formatDate(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString(currentLang, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getRelativeTime(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return t("today") || "Today";
  if (diffDays === 1) return t("yesterday") || "Yesterday";
  if (diffDays < 7) return `${diffDays} ${t("daysAgo") || "days ago"}`;
  if (diffDays < 30)
    return `${Math.floor(diffDays / 7)} ${t("weeksAgo") || "weeks ago"}`;
  return formatDate(dateString);
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function showToast(message, type = "info") {
  const toast = document.createElement("div");
  toast.classList.add("toast");

  const icons = {
    success: '<i class="fas fa-check-circle" style="color: var(--p-low)"></i>',
    error:
      '<i class="fas fa-exclamation-circle" style="color: var(--p-high)"></i>',
    info: '<i class="fas fa-info-circle" style="color: var(--primary)"></i>',
  };

  toast.innerHTML = `${icons[type] || icons.info} <span>${message}</span>`;

  if (type === "error") toast.style.borderLeftColor = "var(--p-high)";
  if (type === "success") toast.style.borderLeftColor = "var(--p-low)";
  if (document.documentElement.dir === "rtl") {
    toast.style.borderLeft = "none";
    toast.style.borderRight =
      "4px solid " +
      (type === "error"
        ? "var(--p-high)"
        : type === "success"
          ? "var(--p-low)"
          : "var(--primary)");
  }

  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// --- Export/Import Functions ---

function exportTasks() {
  const dataStr = JSON.stringify(tasks, null, 2);
  const blob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `tasks-backup-${new Date().toISOString().split("T")[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(t("tasksExported"), "success");
}

function importTasks(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const importedTasks = JSON.parse(event.target.result);
      if (Array.isArray(importedTasks)) {
        tasks = [...tasks, ...importedTasks];
        saveTasks();
        renderTasks();
        updateStats();
        showToast(t("tasksImported"), "success");
      } else {
        throw new Error("Invalid format");
      }
    } catch (err) {
      showToast(t("errorImport"), "error");
    }
  };
  reader.readAsText(file);
  importFile.value = "";
}
