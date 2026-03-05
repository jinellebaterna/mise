const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export async function searchMeals(query) {
  return fetchJSON(`${BASE_URL}/search.php?s=${encodeURIComponent(query)}`);
}

export async function getMealById(id) {
  return fetchJSON(`${BASE_URL}/lookup.php?i=${id}`);
}

export async function getRandomMeal() {
  return fetchJSON(`${BASE_URL}/random.php`);
}

export async function getCategories() {
  return fetchJSON(`${BASE_URL}/categories.php`);
}

export async function getMealsByCategory(category) {
  return fetchJSON(`${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`);
}

export async function getMealsByArea(area) {
  return fetchJSON(`${BASE_URL}/filter.php?a=${encodeURIComponent(area)}`);
}

export async function listAreas() {
  return fetchJSON(`${BASE_URL}/list.php?a=list`);
}

export function extractIngredients(meal) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push({
        name: ingredient.trim(),
        measure: measure ? measure.trim() : '',
      });
    }
  }
  return ingredients;
}
