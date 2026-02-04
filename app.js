/* =========================
   Recipe Data
========================= */
const recipes = [{
        id: 1,
        title: "Classic Spaghetti Carbonara",
        time: 25,
        difficulty: "easy",
        description: "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
        category: "pasta"
    },
    {
        id: 2,
        title: "Chicken Tikka Masala",
        time: 45,
        difficulty: "medium",
        description: "Tender chicken pieces in a creamy, spiced tomato sauce.",
        category: "curry"
    },
    {
        id: 3,
        title: "Homemade Croissants",
        time: 180,
        difficulty: "hard",
        description: "Buttery, flaky French pastries that require patience but deliver amazing results.",
        category: "baking"
    },
    {
        id: 4,
        title: "Greek Salad",
        time: 15,
        difficulty: "easy",
        description: "Fresh vegetables, feta cheese, and olives tossed in olive oil and herbs.",
        category: "salad"
    },
    {
        id: 5,
        title: "Beef Wellington",
        time: 120,
        difficulty: "hard",
        description: "Tender beef fillet coated with mushroom duxelles and wrapped in puff pastry.",
        category: "meat"
    },
    {
        id: 6,
        title: "Vegetable Stir Fry",
        time: 20,
        difficulty: "easy",
        description: "Colorful mixed vegetables cooked quickly in a savory sauce.",
        category: "vegetarian"
    },
    {
        id: 7,
        title: "Pad Thai",
        time: 30,
        difficulty: "medium",
        description: "Thai stir-fried rice noodles with shrimp, peanuts, and tangy tamarind sauce.",
        category: "noodles"
    },
    {
        id: 8,
        title: "Margherita Pizza",
        time: 60,
        difficulty: "medium",
        description: "Classic Italian pizza with fresh mozzarella, tomatoes, and basil.",
        category: "pizza"
    }
];

/* =========================
   DOM Selection
========================= */
const recipeContainer = document.querySelector('#recipe-container');

/* =========================
   Create Recipe Card
========================= */
const createRecipeCard = (recipe) => {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.dataset.id = recipe.id;
    card.tabIndex = 0; // keyboard focus

    card.innerHTML = `
        <h3>${recipe.title}</h3>
        <div class="recipe-meta">
            <span aria-label="Cooking time">⏱️ ${recipe.time} min</span>
            <span class="difficulty ${recipe.difficulty}">
                ${recipe.difficulty}
            </span>
        </div>
        <p>${recipe.description}</p>
    `;

    return card;
};

/* =========================
   Render Recipes
========================= */
const renderRecipes = (recipesToRender = []) => {
    recipeContainer.innerHTML = '';

    if (recipesToRender.length === 0) {
        recipeContainer.innerHTML = `<p>No recipes found.</p>`;
        return;
    }

    const fragment = document.createDocumentFragment();

    recipesToRender.forEach(recipe => {
        fragment.appendChild(createRecipeCard(recipe));
    });

    recipeContainer.appendChild(fragment);
};

/* =========================
   Initialize App
========================= */
document.addEventListener('DOMContentLoaded', () => {
    renderRecipes(recipes);
});