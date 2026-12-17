// Generated from the FoodBook Supabase schema in
// supabase/migrations/20261217190000_foodbook_mvp.sql.
type Table<Row, Insert, Relationships extends unknown[] = []> = {
  Row: Row;
  Insert: Insert;
  Update: Partial<Insert>;
  Relationships: Relationships;
};

type RecipeRow = {
  id: string;
  name: string;
  description: string;
  category: string;
  image_url: string | null;
  prep_time_minutes: number;
  base_servings: number;
  calories_per_serving: number;
  protein_per_serving: number;
  fat_per_serving: number;
  carbs_per_serving: number;
  difficulty: string;
  diet_tags: string[];
  steps: string[];
};

type RecipeInsert = {
  id: string;
  name: string;
  description?: string;
  category: string;
  image_url?: string | null;
  prep_time_minutes: number;
  base_servings: number;
  calories_per_serving: number;
  protein_per_serving: number;
  fat_per_serving: number;
  carbs_per_serving: number;
  difficulty: string;
  diet_tags?: string[];
  steps: string[];
};

type IngredientRow = {
  recipe_id: string;
  name: string;
  amount: number;
  unit: string;
  estimated_unit_price_uah: number;
  category: string;
};

type UserPreferencesRow = {
  id: string;
  diet: string;
  allergies: string[];
  disliked_foods: string[];
  favorite_foods: string[];
  daily_budget_uah: number | null;
  max_prep_time_minutes: number;
  meals_per_day: number;
  variety: string;
};

type PlannedMealRow = {
  id: string;
  date: string;
  recipe_id: string;
  meal_type: string;
  servings: number;
};

type ShoppingItemRow = {
  id: string;
  name: string;
  amount: number;
  unit: string;
  estimated_price_uah: number | null;
  category: string;
  at_home: boolean;
  checked: boolean;
};

export type Database = {
  public: {
    Tables: {
      recipes: Table<RecipeRow, RecipeInsert>;
      ingredients: Table<
        IngredientRow,
        IngredientRow,
        [{
          foreignKeyName: "ingredients_recipe_id_fkey";
          columns: ["recipe_id"];
          isOneToOne: false;
          referencedRelation: "recipes";
          referencedColumns: ["id"];
        }]
      >;
      user_preferences: Table<
        UserPreferencesRow,
        Omit<UserPreferencesRow, "id" | "diet" | "allergies" | "disliked_foods" | "favorite_foods" | "daily_budget_uah"> & {
          id?: string;
          diet?: string;
          allergies?: string[];
          disliked_foods?: string[];
          favorite_foods?: string[];
          daily_budget_uah?: number | null;
        }
      >;
      planned_meals: Table<
        PlannedMealRow,
        PlannedMealRow,
        [{
          foreignKeyName: "planned_meals_recipe_id_fkey";
          columns: ["recipe_id"];
          isOneToOne: false;
          referencedRelation: "recipes";
          referencedColumns: ["id"];
        }]
      >;
      shopping_items: Table<
        ShoppingItemRow,
        Omit<ShoppingItemRow, "estimated_price_uah" | "at_home" | "checked"> & {
          estimated_price_uah?: number | null;
          at_home?: boolean;
          checked?: boolean;
        }
      >;
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
