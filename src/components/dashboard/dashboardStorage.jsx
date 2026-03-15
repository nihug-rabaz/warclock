import { CATEGORY_OPTIONS } from "./categoryOptions";
import { extractHex } from "./colorUtils";

const STORAGE_KEY = "command-center-dashboard-json";

function cloneCategories() {
  return CATEGORY_OPTIONS.map((item) => ({ ...item }));
}

function createDefaultDashboardData() {
  return {
    categories: cloneCategories(),
    events: [],
    clockMode: "digital",
  };
}

const DEFAULT_BY_VALUE = new Map(CATEGORY_OPTIONS.map((item) => [item.value, item]));

function isMojibake(text) {
  return /[\u0080-\u009F]/.test(text || "");
}

function normalizeCategory(category) {
  const fallback = DEFAULT_BY_VALUE.get(category.value);
  const colorHex = extractHex(category.color) || fallback?.color || "#A8A8A8";
  const label = fallback && isMojibake(category.label) ? fallback.label : category.label;
  return {
    ...category,
    label,
    color: colorHex,
  };
}

export function loadDashboardData() {
  if (typeof window === "undefined") {
    return createDefaultDashboardData();
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  const parsed = raw ? JSON.parse(raw) : null;

  return {
    categories: Array.isArray(parsed?.categories) && parsed.categories.length
      ? parsed.categories.map(normalizeCategory)
      : cloneCategories(),
    events: Array.isArray(parsed?.events) ? parsed.events : [],
    clockMode: parsed?.clockMode === "analog" ? "analog" : "digital",
  };
}

export function saveDashboardData(data) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data, null, 2));
}

export function createEventId() {
  return `event_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}
