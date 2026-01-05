document.addEventListener("DOMContentLoaded", loadRandomMeals);
document.getElementById("searchBtn").addEventListener("click", searchMeal);
document.getElementById("searchInput").addEventListener("keydown", e => {
  if (e.key === "Enter") searchMeal();
});

// Load 12 random meals for Dashboard
async function loadRandomMeals() {
  const grid = document.getElementById("mealGrid");
  grid.innerHTML = "<p>Loading meals...</p>";

  let meals = [];

  for (let i = 0; i < 12; i++) {
    const res = await fetch("https://www.themealdb.com/api/json/v1/1/random.php");
    const data = await res.json();
    meals.push(data.meals[0]);
  }

  displayMealCards(meals);
}

// Display a list of meal cards
function displayMealCards(meals) {
  const grid = document.getElementById("mealGrid");
  grid.innerHTML = "";

  meals.forEach(meal => {
    const card = document.createElement("div");
    card.className = "meal-card";
    card.innerHTML = `
      <img src="${meal.strMealThumb}">
      <h3>${meal.strMeal}</h3>
    `;
    card.onclick = () => showMealDetails(meal);
    grid.appendChild(card);
  });
}

// Search Meals
async function searchMeal() {
  const query = document.getElementById("searchInput").value.trim();
  if (!query) return;

  const grid = document.getElementById("mealGrid");
  grid.innerHTML = "<p>Searching...</p>";

  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;
  const res = await fetch(url);
  const data = await res.json();

  if (!data.meals) {
    grid.innerHTML = `<p>No results found for "${query}".</p>`;
    return;
  }

  displayMealCards(data.meals);
}

// Show full recipe page
function showMealDetails(meal) {
  document.querySelector(".dashboard").classList.add("hidden");

  const details = document.getElementById("mealDetails");
  details.classList.remove("hidden");

  let ingredientList = "";
  for (let i = 1; i <= 20; i++) {
    let ing = meal[`strIngredient${i}`];
    let mes = meal[`strMeasure${i}`];
    if (ing && ing.trim()) {
      ingredientList += `<li>${ing} — ${mes}</li>`;
    }
  }

  details.innerHTML = `
    <button class="back-btn" onclick="goBack()">⬅ Back</button>
    <h2>${meal.strMeal}</h2>
    <img src="${meal.strMealThumb}">
    
    <h3>Ingredients</h3>
    <ul>${ingredientList}</ul>

    <h3>Instructions</h3>
    <p>${meal.strInstructions}</p>
  `;
}

// Go back to dashboard
function goBack() {
  document.getElementById("mealDetails").classList.add("hidden");
  document.querySelector(".dashboard").classList.remove("hidden");
}
