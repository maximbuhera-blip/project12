/** Значення поживності й вартості є приблизними навчальними оцінками. */
export type Difficulty = "Легко" | "Середньо" | "Складно";
export type MealType = "Сніданок" | "Обід" | "Вечеря" | "Перекус";
export type VarietyLevel = "Максимальна" | "Збалансована" | "Гнучка";
export type Currency = "UAH" | "EUR" | "USD" | "PLN";
export type Tab = "home" | "recipes" | "planner" | "shopping" | "favorites" | "stats" | "profile" | "settings" | "assistant";

export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
  /** Орієнтовна ціна в UAH за одиницю `unit`. */
  unitPrice: number;
  group: string;
}

export interface Macros {
  /** Приблизні грами на одну порцію. */
  protein: number;
  fat: number;
  carbs: number;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  category: string;
  emoji: string;
  color: string;
  image: string;
  time: number;
  servings: number;
  /** Приблизні значення на порцію. */
  calories: number;
  macros: Macros;
  difficulty: Difficulty;
  diet: string[];
  ingredients: Ingredient[];
  steps: string[];
}

export interface PlannedMeal {
  id: string;
  date: string;
  recipeId: string;
  mealType: MealType;
  servings: number;
}

/** Відображуваний елемент списку; amount містить кількість та одиницю разом. */
export interface ShoppingItem {
  id: string;
  name: string;
  amount: string;
  checked: boolean;
  atHome?: boolean;
  /** Приблизна сума в UAH. */
  price?: number;
  category?: string;
}

/** Поля форми профілю зберігаються як рядки, щоб не втрачати введення. */
export interface Profile {
  name: string;
  age: string;
  height: string;
  weight: string;
  activity: string;
  goal: string;
  diet: string;
  allergies: string;
  dislikes: string;
  favoriteFoods: string;
  favoriteMealsPerWeek: number;
  variety: VarietyLevel;
  mealsPerDay: number;
  dailyBudget: string;
  maxTime: string;
}

export interface AppPreferences {
  theme: "light" | "dark";
  currency: Currency;
  background: string;
  showHero: boolean;
  showToday: boolean;
  showRecommendations: boolean;
  showStats: boolean;
}

export interface HistoryEntry {
  recipeId: string;
  date: string;
}

export interface RecipeDraft {
  name: string;
  description: string;
  category: string;
  time: string;
  servings: string;
  calories: string;
  protein: string;
  fat: string;
  carbs: string;
  difficulty: Difficulty;
  ingredientsText: string;
  stepsText: string;
  dietText: string;
}
