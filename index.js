const recipeForm = document.getElementById('recipeForm');
const recipeList = document.getElementById('recipeList');

// Load recipes from localStorage
document.addEventListener('DOMContentLoaded', loadRecipes);

recipeForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const title = document.getElementById('title').value.trim();
    const ingredients = document.getElementById('ingredients').value.trim();
    const instructions = document.getElementById('instructions').value.trim();

    if (title && ingredients && instructions) {
        const recipe = {
            id: Date.now(),
            title,
            ingredients,
            instructions
        };

        addRecipeToDOM(recipe);
        saveRecipeToLocal(recipe);
        recipeForm.reset();
    }
});

function addRecipeToDOM(recipe) {
    const div = document.createElement('div');
    div.classList.add('recipe-card');
    div.setAttribute('data-id', recipe.id);
    div.innerHTML = `
        <h3>${recipe.title}</h3>
        <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
        <p><strong>Instructions:</strong> ${recipe.instructions}</p>
        <button onclick="deleteRecipe(${recipe.id})">Delete</button>
    `;
    recipeList.appendChild(div);
}

function saveRecipeToLocal(recipe) {
    let recipes = JSON.parse(localStorage.getItem('recipes')) || [];
    recipes.push(recipe);
    localStorage.setItem('recipes', JSON.stringify(recipes));
}

function loadRecipes() {
    const recipes = JSON.parse(localStorage.getItem('recipes')) || [];
    recipes.forEach(addRecipeToDOM);
}

function deleteRecipe(id) {
    let recipes = JSON.parse(localStorage.getItem('recipes')) || [];
    recipes = recipes.filter(r => r.id !== id);
    localStorage.setItem('recipes', JSON.stringify(recipes));

    const card = document.querySelector(`[data-id="${id}"]`);
    if (card) card.remove();
}
