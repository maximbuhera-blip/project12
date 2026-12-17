import type { Recipe } from "./recipes";

type FoodGroup = { key: string; aliases: string[] };

// Local vocabulary: Ukrainian, Russian, English, Polish and common transliterations.
const groups: FoodGroup[] = [
  { key: "meat", aliases: ["м'ясо", "мясо", "мясний", "мясной", "meat", "mięso", "mieso", "myaso"] },
  { key: "chicken", aliases: ["курка", "куркою", "курятина", "курячий", "chicken", "kurczak", "kuritsa", "курица", "курицу", "курицей"] },
  { key: "turkey", aliases: ["індичка", "індиче", "turkey", "indyk", "индейка", "индюшка"] },
  { key: "beef", aliases: ["яловичина", "яловичий", "beef", "wołowina", "wolowina", "говядина"] },
  { key: "pork", aliases: ["свинина", "свинячий", "pork", "wieprzowina", "свинину"] },
  { key: "fish", aliases: ["риба", "рибний", "fish", "ryba", "рыба", "рыбный", "морепродукти", "seafood"] },
  { key: "salmon", aliases: ["лосось", "лосося", "сьомга", "salmon", "łosoś", "losos"] },
  { key: "tuna", aliases: ["тунець", "тунця", "tuna", "tuńczyk", "tunczyk", "тунец"] },
  { key: "vegetables", aliases: ["овоч", "овочі", "овочевий", "vegetable", "veggies", "warzywa", "овощ", "овощи"] },
  { key: "tomato", aliases: ["помідор", "помідори", "томат", "tomato", "tomatoes", "pomidor", "помидор"] },
  { key: "potato", aliases: ["картопля", "картоплю", "potato", "potatoes", "ziemniak", "картошка", "картофель"] },
  { key: "mushroom", aliases: ["гриб", "гриби", "печериц", "mushroom", "grzyb", "grzyby", "грибы", "шампиньон"] },
  { key: "rice", aliases: ["рис", "рисом", "rice", "ryż", "ryz"] },
  { key: "pasta", aliases: ["паста", "макарони", "локшина", "спагеті", "pasta", "noodles", "spaghetti", "makaron", "макароны", "лапша"] },
  { key: "grain", aliases: ["крупа", "гречка", "булгур", "couscous", "buckwheat", "kasza", "каша", "вівсянка", "овсянка", "oats"] },
  { key: "egg", aliases: ["яйце", "яйця", "яєць", "egg", "eggs", "jajko", "jajka", "яйцо", "яйца"] },
  { key: "cheese", aliases: ["сир", "сиром", "cheese", "ser", "сыр", "сыром"] },
  { key: "dairy", aliases: ["молоко", "йогурт", "вершки", "кефір", "milk", "yogurt", "dairy", "mleko", "jogurt"] },
  { key: "legumes", aliases: ["квасоля", "нут", "сочевиц", "горох", "чечевиц", "фасоль", "beans", "lentil", "chickpea", "fasola", "soczewica"] },
  { key: "fruit", aliases: ["фрукт", "яблук", "банан", "ягод", "fruit", "apple", "banana", "berries", "owoce", "jablko", "фрукты", "яблоко"] },
  { key: "salad", aliases: ["салат", "salad", "sałatka", "salatka"] },
  { key: "soup", aliases: ["суп", "борщ", "soup", "zupa"] },
  { key: "sandwich", aliases: ["сендвіч", "бутерброд", "тост", "sandwich", "toast", "kanapka"] },
  { key: "pancake", aliases: ["млинець", "млинці", "панкейк", "pancake", "pancakes", "naleśnik", "nalesnik", "блины"] },
  { key: "quick", aliases: ["швидко", "швидкий", "quick", "fast", "szybko", "szybki", "szybka", "szybkie", "quickly", "быстро", "быстрый", "быстрая"] },
  { key: "easy", aliases: ["легко", "легкий", "просто", "нескладно", "easy", "simple", "łatwo", "łatwy", "latwy", "prosty", "легкая", "легкое", "лёгкий"] },
  { key: "cheap", aliases: ["дешево", "дешевий", "бюджетно", "недорого", "cheap", "budget", "tani", "tanio", "niedrogo"] },
  { key: "protein", aliases: ["білок", "білковий", "белок", "protein", "białko", "bialko"] },
  { key: "breakfast", aliases: ["сніданок", "зранку", "breakfast", "śniadanie", "sniadanie", "завтрак"] },
  { key: "lunch", aliases: ["обід", "lunch", "obiad", "обед"] },
  { key: "dinner", aliases: ["вечеря", "вечері", "dinner", "supper", "kolacja", "ужин"] },
  { key: "vegetarian", aliases: ["вегетаріанськ", "вегетарианск", "vegetarian", "wegetariański"] },
  { key: "vegan", aliases: ["веган", "vegan", "wegański"] },
  { key: "glutenfree", aliases: ["без глютену", "безглютенов", "gluten free", "gluten-free", "bezglutenowy", "без глютена"] },
];

const normalize = (value: string) => value.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’ʼ`]/g, "'").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const tokens = (value: string) => normalize(value).split(/\s+/u).filter(Boolean);

function distance(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

function closeWord(a: string, b: string) {
  if (a === b) return true;
  if (Math.min(a.length, b.length) >= 4 && (a.startsWith(b) || b.startsWith(a))) return true;
  return Math.min(a.length, b.length) >= 4 && distance(a, b) <= (Math.min(a.length, b.length) >= 8 ? 2 : 1);
}

function matchesAlias(text: string, alias: string) {
  const a = tokens(alias);
  const b = tokens(text);
  if (a.length > 1 && ` ${normalize(text)} `.includes(` ${normalize(alias)} `)) return true;
  return a.some((word) => b.some((candidate) => closeWord(word, candidate)));
}

const fields = (recipe: Recipe) => [recipe.name, recipe.description, recipe.category, recipe.difficulty, ...recipe.diet, ...recipe.ingredients.flatMap((item) => [item.name, item.group])].join(" ");
const matchingGroups = (text: string) => groups.filter((group) => group.aliases.some((alias) => matchesAlias(text, alias))).map((group) => group.key);

export type QueryMatch = { score: number; hasSpecificMatch: boolean; maxTime?: number };

export function scoreRecipeQuery(recipe: Recipe, query: string): QueryMatch {
  const words = tokens(query).filter((word) => word.length > 2);
  const text = fields(recipe);
  const textWords = tokens(text);
  const requestedGroups = matchingGroups(query);
  const availableGroups = matchingGroups(text);
  let score = 0;
  let hasSpecificMatch = false;

  for (const word of words) {
    if (textWords.some((candidate) => closeWord(word, candidate))) { score += 4; hasSpecificMatch = true; }
  }
  for (const group of requestedGroups) {
    if (availableGroups.includes(group)) { score += 7; hasSpecificMatch = true; }
  }
  if (requestedGroups.includes("quick")) score += Math.max(0, 5 - recipe.time / 12);
  if (requestedGroups.includes("easy") && recipe.difficulty === "Легко") score += 4;
  if (requestedGroups.includes("cheap")) score += Math.max(0, 4 - recipe.ingredients.reduce((sum, item) => sum + item.amount * item.unitPrice, 0) / recipe.servings / 80);
  if (requestedGroups.includes("protein")) score += Math.min(recipe.macros.protein / 8, 5);
  if (requestedGroups.includes("breakfast") && /снідан|breakfast|śniadanie/i.test(`${recipe.category} ${recipe.name}`)) score += 6;
  if (requestedGroups.includes("lunch") && /обід|lunch/i.test(recipe.category)) score += 6;
  if (requestedGroups.includes("dinner") && /вечер|dinner|kolac|ужин/i.test(recipe.category)) score += 6;
  if (requestedGroups.includes("vegetarian") && recipe.diet.some((tag) => /вегетаріан|wegetaria|vegetarian/i.test(tag))) score += 5;
  if (requestedGroups.includes("vegan") && recipe.diet.some((tag) => /веган|wega|vegan/i.test(tag))) score += 5;
  if (requestedGroups.includes("glutenfree") && recipe.diet.some((tag) => /глютен|gluten/i.test(tag))) score += 5;

  const normalized = normalize(query);
  const time = normalized.match(/(?:до|менше|за|under|less than|ponizej|do|меньше)\s*(\d{1,3})\s*(?:хв|хвилин|мин|минут|minutes?|mins?|minut|m)/u) ?? normalized.match(/(\d{1,3})\s*(?:хв|хвилин|мин|минут|minutes?|mins?|minut|m)/u);
  const maxTime = time ? Number(time[1]) : undefined;
  if (maxTime !== undefined && recipe.time <= maxTime) score += 5;
  return { score, hasSpecificMatch, maxTime };
}

export function matchesFavoriteWords(recipe: Recipe, favorites: string[]) {
  const text = fields(recipe);
  const recipeGroups = matchingGroups(text);
  return favorites.some((word) => matchingGroups(word).some((group) => recipeGroups.includes(group)) || tokens(word).some((term) => term.length > 2 && tokens(text).some((candidate) => closeWord(term, candidate))));
}

