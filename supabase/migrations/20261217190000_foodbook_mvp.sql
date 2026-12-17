-- FoodBook MVP schema based on docs/DATA_MODEL.md.
-- userId is intentionally omitted; this MVP has no accounts or authentication.

create table public.recipes (
  id text primary key,
  name text not null check (length(trim(name)) > 0),
  description text not null default '',
  category text not null,
  image_url text default null,
  prep_time_minutes integer not null check (prep_time_minutes > 0),
  base_servings numeric(6, 2) not null check (base_servings > 0),
  calories_per_serving numeric(8, 2) not null check (calories_per_serving >= 0),
  protein_per_serving numeric(8, 2) not null check (protein_per_serving >= 0),
  fat_per_serving numeric(8, 2) not null check (fat_per_serving >= 0),
  carbs_per_serving numeric(8, 2) not null check (carbs_per_serving >= 0),
  difficulty text not null check (difficulty in ('Легко', 'Середньо', 'Складно')),
  diet_tags text[] not null default '{}',
  steps text[] not null check (cardinality(steps) > 0)
);

create table public.ingredients (
  recipe_id text not null references public.recipes(id) on delete cascade,
  name text not null check (length(trim(name)) > 0),
  amount numeric(10, 3) not null check (amount > 0),
  unit text not null check (length(trim(unit)) > 0),
  estimated_unit_price_uah numeric(10, 4) not null check (estimated_unit_price_uah >= 0),
  category text not null,
  primary key (recipe_id, name)
);

create table public.user_preferences (
  id text primary key default 'local' check (id = 'local'),
  diet text not null default 'Без обмежень',
  allergies text[] not null default '{}',
  disliked_foods text[] not null default '{}',
  favorite_foods text[] not null default '{}',
  daily_budget_uah numeric(10, 2) check (daily_budget_uah is null or daily_budget_uah >= 0),
  max_prep_time_minutes integer not null check (max_prep_time_minutes > 0),
  meals_per_day integer not null check (meals_per_day between 1 and 5),
  variety text not null check (variety in ('Максимальна', 'Збалансована', 'Гнучка'))
);

create table public.planned_meals (
  id text primary key,
  date date not null,
  recipe_id text not null references public.recipes(id) on delete restrict,
  meal_type text not null check (meal_type in ('Сніданок', 'Обід', 'Вечеря', 'Перекус')),
  servings numeric(6, 2) not null check (servings > 0)
);

create index planned_meals_date_idx on public.planned_meals (date);
create index planned_meals_recipe_id_idx on public.planned_meals (recipe_id);

create table public.shopping_items (
  id text primary key,
  name text not null check (length(trim(name)) > 0),
  amount numeric(10, 3) not null check (amount > 0),
  unit text not null check (length(trim(unit)) > 0),
  estimated_price_uah numeric(10, 2) check (estimated_price_uah is null or estimated_price_uah >= 0),
  category text not null,
  at_home boolean not null default false,
  checked boolean not null default false
);

-- No public access policies are created. RLS is enabled until an auth model exists.
alter table public.recipes enable row level security;
alter table public.ingredients enable row level security;
alter table public.user_preferences enable row level security;
alter table public.planned_meals enable row level security;
alter table public.shopping_items enable row level security;
