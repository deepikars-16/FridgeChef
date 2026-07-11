// app.js

// Global State
const state = {
    currentView: 'home',
    apiKey: localStorage.getItem('FRIDGECHEF_API_KEY') || '',
    ingredients: [],
    recipes: [],
    selectedRecipe: null,
    scannedImageBase64: null,
    scannedImageMimeType: null,
    activeCategoryFilter: 'all'
};

// Demo Data — used automatically until the user adds their own API key
const mockIngredients = [
    { name: 'Spinach', quantity: 'Super fresh', status: 'fresh', searchName: 'spinach leaves', checked: true },
    { name: 'Eggs', quantity: '6 items remaining', status: 'normal', searchName: 'brown eggs', checked: true },
    { name: 'Milk', quantity: 'Expiring soon', status: 'expiring', searchName: 'milk bottle', checked: true },
    { name: 'Bell Peppers', quantity: '2 units detected', status: 'normal', searchName: 'bell peppers', checked: true }
];

const mockRecipes = [
    {
        title: 'Spinach & Mushroom Omelet',
        matchPercentage: 95,
        time: 12,
        difficulty: 'Easy',
        sustainability: 'High Sustainability',
        category: 'Quick',
        matchedIngredients: ['Spinach', 'Eggs'],
        allIngredients: [
            { name: 'Eggs', quantity: '3 large', inStock: true },
            { name: 'Spinach', quantity: '1 cup', inStock: true },
            { name: 'Mushrooms', quantity: '1/2 cup, sliced', inStock: false },
            { name: 'Butter', quantity: '1 tbsp', inStock: false }
        ],
        steps: [
            'Prepare the Vegetables: Wash and chop the spinach and slice the mushrooms.',
            'Sauté: Heat a little butter in a pan and cook the mushrooms until soft. Set aside.',
            'Whisk & Cook: Whisk the eggs with a pinch of salt. Pour into the pan. Once set, add spinach and mushrooms, fold over, and cook for 1 more minute.'
        ],
        calories: 240,
        servings: 1,
        searchName: 'spinach omelet'
    },
    {
        title: 'Creamy Veggie Pasta',
        matchPercentage: 88,
        time: 20,
        difficulty: 'Medium',
        sustainability: null,
        category: 'Healthy',
        matchedIngredients: ['Milk', 'Spinach'],
        allIngredients: [
            { name: 'Pasta', quantity: '200g', inStock: false },
            { name: 'Milk', quantity: '1 cup', inStock: true },
            { name: 'Spinach', quantity: '2 cups', inStock: true },
            { name: 'Broccoli', quantity: '1 cup florets', inStock: false },
            { name: 'Garlic', quantity: '2 cloves, minced', inStock: false }
        ],
        steps: [
            'Cook the Pasta: Boil pasta in salted water until al dente.',
            'Make the Sauce: Sauté minced garlic in a pan, add milk and bring to a simmer. Stir in spinach and broccoli until cooked.',
            'Combine: Toss the drained pasta in the creamy sauce and season with pepper.'
        ],
        calories: 450,
        servings: 2,
        searchName: 'veggie pasta'
    },
    {
        title: 'Zucchini Pesto Bowl',
        matchPercentage: 75,
        time: 15,
        difficulty: 'Easy',
        sustainability: null,
        category: 'Vegetarian',
        matchedIngredients: ['Spinach'],
        allIngredients: [
            { name: 'Zucchini', quantity: '2 medium, spiraled', inStock: false },
            { name: 'Pesto Sauce', quantity: '3 tbsp', inStock: false },
            { name: 'Spinach', quantity: '1 cup', inStock: true },
            { name: 'Pine Nuts', quantity: '1 tbsp', inStock: false }
        ],
        steps: [
            'Spiralize Zucchini: Cut zucchini into spirals (noodles).',
            'Sauté: Sauté zucchini and spinach in a splash of olive oil for 3 minutes until warm but crisp.',
            'Plate: Toss with pesto sauce and garnish with pine nuts.'
        ],
        calories: 180,
        servings: 1,
        searchName: 'zucchini noodle pesto bowl'
    },
    {
        title: 'Mediterranean Scramble',
        matchPercentage: 92,
        time: 10,
        difficulty: 'Easy',
        sustainability: null,
        category: 'Quick',
        matchedIngredients: ['Eggs', 'Bell Peppers'],
        allIngredients: [
            { name: 'Eggs', quantity: '3 large', inStock: true },
            { name: 'Bell Peppers', quantity: '1/2, diced', inStock: true },
            { name: 'Feta Cheese', quantity: '50g, crumbled', inStock: false },
            { name: 'Olives', quantity: '6-8, sliced', inStock: false }
        ],
        steps: [
            'Sauté Peppers: Cook the diced bell peppers in a warm skillet for 3 minutes.',
            'Scramble: Whisk eggs and pour into the pan with the peppers, stirring gently.',
            'Finish: Fold in feta cheese and olives right before the eggs are fully cooked.'
        ],
        calories: 310,
        servings: 1,
        searchName: 'mediterranean scrambled eggs'
    },
    {
        title: 'Root Veggie Medley',
        matchPercentage: 84,
        time: 35,
        difficulty: 'Medium',
        sustainability: 'Zero Waste',
        category: 'Vegetarian',
        matchedIngredients: ['Bell Peppers'],
        allIngredients: [
            { name: 'Carrots', quantity: '2 large, sliced', inStock: false },
            { name: 'Beets', quantity: '1 medium, cubed', inStock: false },
            { name: 'Bell Peppers', quantity: '1 large, sliced', inStock: true },
            { name: 'Rosemary', quantity: '2 sprigs', inStock: false }
        ],
        steps: [
            'Prep: Pre-heat oven to 200°C. Toss all chopped vegetables in olive oil, salt, and pepper.',
            'Roast: Spread veggies on a baking tray, garnish with rosemary, and roast for 30 minutes.',
            'Serve: Serve hot as a healthy side dish.'
        ],
        calories: 160,
        servings: 2,
        searchName: 'roasted root vegetables'
    },
    {
        title: 'Classic Caprese Salad',
        matchPercentage: 90,
        time: 5,
        difficulty: 'Easy',
        sustainability: null,
        category: 'Quick',
        matchedIngredients: ['Bell Peppers'],
        allIngredients: [
            { name: 'Tomatoes', quantity: '2 ripe', inStock: false },
            { name: 'Mozzarella', quantity: '125g', inStock: false },
            { name: 'Basil Leaves', quantity: 'Fresh bunch', inStock: false },
            { name: 'Balsamic Glaze', quantity: '1 tbsp', inStock: false }
        ],
        steps: [
            'Slice: Cut tomatoes and mozzarella into rounds.',
            'Layer: Alternate tomato and mozzarella slices on a plate with fresh basil leaves.',
            'Drizzle: Season with salt, pepper, olive oil, and balsamic glaze.'
        ],
        calories: 220,
        servings: 2,
        searchName: 'caprese salad'
    }
];

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    updateApiStatus();
    setupEventListeners();
    navigateTo('home');
});

// View Navigation & Router
window.navigateTo = function(viewId) {
    state.currentView = viewId;
    
    // Hide all views, show current
    document.querySelectorAll('.app-view').forEach(view => {
        view.classList.add('hidden');
    });
    const currentViewEl = document.getElementById(`view-${viewId}`);
    if (currentViewEl) {
        currentViewEl.classList.remove('hidden');
    }

    // Update Mobile Nav links styling
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('text-primary', 'bg-primary-fixed');
        link.classList.add('text-on-surface-variant');
    });
    const activeNavLink = document.getElementById(`nav-${viewId}`);
    if (activeNavLink) {
        activeNavLink.classList.remove('text-on-surface-variant');
        activeNavLink.classList.add('text-primary', 'bg-primary-fixed');
    }

    // Scroll to top of view
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Event Listeners setup
function setupEventListeners() {
    const fileInput = document.getElementById('image-upload');
    if (fileInput) {
        fileInput.addEventListener('change', handleImageUpload);
    }
}

// Handle personal API Key persistence (stored only in the visitor's own browser)
window.toggleApiKeyModal = function() {
    const modal = document.getElementById('api-key-modal');
    modal.classList.toggle('hidden');
    
    // Autofill key input if it exists
    if (!modal.classList.contains('hidden')) {
        document.getElementById('gemini-api-key-input').value = state.apiKey;
    }
};

window.saveApiKey = function() {
    const key = document.getElementById('gemini-api-key-input').value.trim();
    if (key) {
        state.apiKey = key;
        localStorage.setItem('FRIDGECHEF_API_KEY', key);
        updateApiStatus();
        toggleApiKeyModal();
        alert('API Key saved! Live AI scanning is now active.');
    } else {
        alert('Please enter a valid key.');
    }
};

window.clearApiKey = function() {
    state.apiKey = '';
    localStorage.removeItem('FRIDGECHEF_API_KEY');
    updateApiStatus();
    toggleApiKeyModal();
    alert('Switched to Demo Mode.');
};

function updateApiStatus() {
    const dot = document.getElementById('api-status-dot');
    const text = document.getElementById('api-status-text');
    const banner = document.getElementById('api-key-banner');
    
    if (state.apiKey) {
        dot.className = "w-2 h-2 rounded-full bg-green-500";
        text.innerText = "Live AI Mode Connected";
        banner.className = "bg-primary text-white text-xs px-margin-mobile py-2 flex justify-between items-center z-50 relative";
    } else {
        dot.className = "w-2 h-2 rounded-full bg-orange-500 animate-pulse";
        text.innerText = "Running in Demo Mode";
        banner.className = "bg-orange-600 text-white text-xs px-margin-mobile py-2 flex justify-between items-center z-50 relative";
    }
}

// File/Camera Upload logic
function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    // Show loading
    showLoading("Analyzing your refrigerator contents...");

    const reader = new FileReader();
    reader.onload = async function(event) {
        const base64Content = event.target.result.split(',')[1];
        const mimeType = file.type;

        state.scannedImageBase64 = base64Content;
        state.scannedImageMimeType = mimeType;

        // Render mini preview of uploaded image
        const imgPreview = document.getElementById('scanned-image-preview');
        const imgContainer = document.getElementById('scanned-image-preview-container');
        if (imgPreview && imgContainer) {
            imgPreview.src = event.target.result;
            imgContainer.classList.remove('hidden');
        }

        if (state.apiKey) {
            // CALL LIVE AI API (using the visitor's own key)
            try {
                await detectIngredientsLive(base64Content, mimeType);
            } catch (err) {
                console.error("AI scan error:", err);
                alert("Live scan failed. Falling back to demo data.");
                loadMockIngredients();
            }
        } else {
            // DEMO MODE — no key configured
            setTimeout(() => {
                loadMockIngredients();
            }, 1500); // simulate delay
        }
    };
    reader.readAsDataURL(file);
}

// Load demo ingredient data matching the design spec
function loadMockIngredients() {
    state.ingredients = JSON.parse(JSON.stringify(mockIngredients));
    renderIngredients();
    hideLoading();
    navigateTo('review');
}

// Call the AI model for ingredient detection (only runs when a personal key is set)
async function detectIngredientsLive(base64Data, mimeType) {
    const prompt = `Analyze this refrigerator interior image. Identify all food items, ingredients, vegetables, fruits, condiments, and dairy products.
Return a JSON array of objects. Do not wrap in markdown or any other characters.
Each object must contain exactly:
1. "name": String, name of the food item (capitalized, e.g. "Spinach", "Greek Yogurt", "Whole Milk").
2. "quantity": String, quantity or state (e.g. "Super fresh", "About 1 cup", "Expiring soon", "3 units").
3. "status": String, must be exactly one of: "fresh", "normal", or "expiring".
4. "searchName": String, simple lowercase stock photography keyword for this food (e.g., "whole milk carton", "spinach leaves").
Make sure to extract up to 10 distinct items. Return only the raw JSON.`;

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${state.apiKey}`;

    const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{
                parts: [
                    { text: prompt },
                    { inlineData: { mimeType: mimeType, data: base64Data } }
                ]
            }],
            generationConfig: {
                responseMimeType: "application/json"
            }
        })
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const jsonText = data.candidates[0].content.parts[0].text;
    const detectedItems = JSON.parse(jsonText);

    state.ingredients = detectedItems.map(item => ({
        name: item.name,
        quantity: item.quantity,
        status: item.status || 'normal',
        searchName: item.searchName || item.name.toLowerCase(),
        checked: true
    }));

    renderIngredients();
    hideLoading();
    navigateTo('review');
}

// Render ingredients checklist view
function renderIngredients() {
    const container = document.getElementById('ingredients-list-container');
    const detectedCountEl = document.getElementById('detected-count-title');
    
    container.innerHTML = '';
    
    if (state.ingredients.length === 0) {
        container.innerHTML = `<p class="text-center py-8 text-on-surface-variant">No ingredients detected. Please try uploading another photo or add some manually.</p>`;
        detectedCountEl.innerText = "0 items detected";
        return;
    }

    detectedCountEl.innerText = `${state.ingredients.filter(i => i.checked).length} items confirmed`;

    state.ingredients.forEach((ing, index) => {
        const itemCard = document.createElement('div');
        itemCard.className = `ingredient-card flex items-center justify-between p-md bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_rgba(15,82,56,0.06)] border border-transparent hover:border-primary-fixed transition-all`;
        
        // Compute status badges
        let statusBadge = '';
        if (ing.status === 'fresh') {
            statusBadge = `
                <p class="font-label-sm text-label-sm text-tertiary flex items-center gap-1">
                    <span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">eco</span>
                    ${ing.quantity}
                </p>`;
        } else if (ing.status === 'expiring') {
            statusBadge = `
                <div class="mt-1">
                    <span class="bg-secondary-fixed text-on-secondary-fixed text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Expiring Soon</span>
                </div>`;
        } else {
            statusBadge = `<p class="font-label-sm text-label-sm text-on-surface-variant">${ing.quantity}</p>`;
        }

        // Get stock photo from unsplash search keyword
        const imgUrl = `https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=60&w=150&q=80`; // generic fallback
        const keywordUrl = `https://source.unsplash.com/150x150/?${encodeURIComponent(ing.searchName || ing.name)}`;

        itemCard.innerHTML = `
            <div class="flex items-center gap-md">
                <div class="w-14 h-14 rounded-lg overflow-hidden bg-surface-container relative">
                    <img class="w-full h-full object-cover" src="${imgUrl}" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=150'" alt="${ing.name}"/>
                </div>
                <div>
                    <h3 class="font-bold text-body-lg text-on-surface">${ing.name}</h3>
                    ${statusBadge}
                </div>
            </div>
            <div class="flex items-center gap-3">
                <button onclick="toggleIngredientCheck(${index})" class="w-10 h-10 flex items-center justify-center rounded-full transition-transform active:scale-90 ${ing.checked ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-outline'}">
                    <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' ${ing.checked ? 1 : 0};">${ing.checked ? 'check_circle' : 'radio_button_unchecked'}</span>
                </button>
                <button onclick="deleteIngredient(${index})" class="w-8 h-8 flex items-center justify-center text-error hover:bg-error-container/30 rounded-full">
                    <span class="material-symbols-outlined text-[20px]">delete</span>
                </button>
            </div>
        `;
        container.appendChild(itemCard);
    });
}

// Check/uncheck ingredient
window.toggleIngredientCheck = function(index) {
    state.ingredients[index].checked = !state.ingredients[index].checked;
    renderIngredients();
};

// Delete ingredient
window.deleteIngredient = function(index) {
    state.ingredients.splice(index, 1);
    renderIngredients();
};

// Add manual ingredient
window.addManualIngredient = function() {
    const input = document.getElementById('add-ingredient-input');
    const name = input.value.trim();
    if (!name) return;

    state.ingredients.push({
        name: name.charAt(0).toUpperCase() + name.slice(1),
        quantity: 'Added manually',
        status: 'normal',
        searchName: name.toLowerCase(),
        checked: true
    });

    input.value = '';
    renderIngredients();
};

// Add preset/suggested ingredient
window.addSuggestedIngredient = function(name) {
    // Check if already in list
    if (state.ingredients.some(i => i.name.toLowerCase() === name.toLowerCase())) {
        alert(`${name} is already in your ingredient list!`);
        return;
    }

    state.ingredients.push({
        name: name,
        quantity: 'Staple added',
        status: 'normal',
        searchName: name.toLowerCase(),
        checked: true
    });
    renderIngredients();
};

// Dynamic recipe generation
window.generateRecipes = async function(forceRegen = false) {
    const activeCheckedIngredients = state.ingredients
        .filter(i => i.checked)
        .map(i => i.name);

    if (activeCheckedIngredients.length === 0) {
        alert("Please select at least 1 ingredient to find recipes!");
        return;
    }

    showLoading("Creating matching recipes...");

    if (state.apiKey) {
        try {
            await generateRecipesLive(activeCheckedIngredients);
        } catch (err) {
            console.error("Live recipe generation error:", err);
            alert("Recipe generation failed. Loading delicious demo recipes instead.");
            state.recipes = JSON.parse(JSON.stringify(mockRecipes));
        }
    } else {
        // Demo delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        state.recipes = JSON.parse(JSON.stringify(mockRecipes));
    }

    renderRecipes();
    hideLoading();
    navigateTo('suggestions');
};

// Connect directly to the AI model for dynamic recipe planning (only runs when a personal key is set)
async function generateRecipesLive(ingredientsList) {
    const prompt = `Based on the following list of available ingredients: [${ingredientsList.join(', ')}], generate a list of 6 delicious, creative recipes that can be made. Some recipes should match the ingredients closely, and others can introduce minimal basic staples.
Return a JSON object with a single root key 'recipes', containing an array of objects. Do not return markdown headers or formatting block wrapping.
Each recipe object must contain exactly:
1. 'title': String, name of the dish (e.g., 'Spinach & Mushroom Omelet').
2. 'matchPercentage': Integer matching rating (e.g. 95).
3. 'time': Integer prep/cook time in minutes (e.g. 12).
4. 'difficulty': String, difficulty level (e.g. 'Easy', 'Medium', 'Hard').
5. 'sustainability': String, Zero-Waste or eco badge details (e.g. 'High Sustainability', 'Zero Waste', 'Seasonal', or null).
6. 'category': String, must be exactly one of: 'Quick', 'Healthy', 'Vegetarian'.
7. 'matchedIngredients': Array of strings representing ingredients from the input list that are used.
8. 'allIngredients': Array of objects representing all ingredients required. Each object has: 'name' (string), 'quantity' (string), 'inStock' (boolean - true if it was in the input list, false if missing/staple).
9. 'steps': Array of strings representing cooking instructions.
10. 'calories': Integer, calorie estimate.
11. 'servings': Integer, portion count.
12. 'searchName': String, simple keyword for dish imagery search (e.g. 'spinach omelet').
Ensure recipes are realistic and use standard culinary proportions. Return ONLY raw JSON.`;

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${state.apiKey}`;

    const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{
                parts: [{ text: prompt }]
            }],
            generationConfig: {
                responseMimeType: "application/json"
            }
        })
    });

    if (!response.ok) {
        throw new Error(`HTTP recipe error! status: ${response.status}`);
    }

    const data = await response.json();
    const jsonText = data.candidates[0].content.parts[0].text;
    const parsedData = JSON.parse(jsonText);
    state.recipes = parsedData.recipes || parsedData;
}

// Render recipe suggestion grids
function renderRecipes() {
    const container = document.getElementById('recipes-grid-container');
    container.innerHTML = '';

    const filtered = filterRecipesByState();

    if (filtered.length === 0) {
        container.innerHTML = `<div class="col-span-full text-center py-12 text-on-surface-variant">No matching recipes found. Try filtering by another category or adjusting your ingredients.</div>`;
        return;
    }

    filtered.forEach((recipe, index) => {
        const recipeCard = document.createElement('article');
        recipeCard.className = `bg-surface-container-lowest rounded-xl overflow-hidden recipe-card-shadow group cursor-pointer active:scale-[0.98] transition-all flex flex-col justify-between`;
        recipeCard.onclick = () => showRecipeDetail(recipe);

        // Sustainability badge
        const sustainabilityBadge = recipe.sustainability ? `
            <div class="absolute top-4 left-4 z-10">
                <div class="glass-overlay rounded-full px-3 py-1 flex items-center gap-1.5 shadow-sm">
                    <span class="material-symbols-outlined text-[16px] text-tertiary" style="font-variation-settings: 'FILL' 1;">eco</span>
                    <span class="text-tertiary font-bold text-xs">${recipe.sustainability}</span>
                </div>
            </div>` : '';

        // Ingredients tags
        const ingredientTags = recipe.matchedIngredients.slice(0, 3).map(ing => `
            <span class="px-2 py-0.5 bg-tertiary/10 text-tertiary rounded-md text-xs font-semibold">${ing}</span>
        `).join('');

        const extraIngredientsCount = recipe.matchedIngredients.length > 3 ? `
            <span class="px-2 py-0.5 bg-surface-container-high text-on-surface-variant rounded-md text-xs font-semibold">+${recipe.matchedIngredients.length - 3} more</span>
        ` : '';

        // Unsplash photo fallback
        const imgUrl = `https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=60&w=350`; // high-quality fallback

        recipeCard.innerHTML = `
            <div>
                <div class="relative aspect-square overflow-hidden bg-surface-container">
                    ${sustainabilityBadge}
                    <div class="absolute top-4 right-4 z-10">
                        <div class="match-score-gradient text-on-primary font-bold text-xs px-3 py-1 rounded-full shadow-md">
                            ${recipe.matchPercentage}% Match
                        </div>
                    </div>
                    <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="${imgUrl}" onerror="this.src='https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=350'" alt="${recipe.title}"/>
                </div>
                <div class="p-lg">
                    <h3 class="font-bold text-xl text-on-surface group-hover:text-primary transition-colors mb-2 leading-tight">${recipe.title}</h3>
                    <div class="flex items-center gap-4 text-on-surface-variant font-semibold text-xs mb-md">
                        <div class="flex items-center gap-1">
                            <span class="material-symbols-outlined text-[18px]">schedule</span> ${recipe.time} min
                        </div>
                        <div class="flex items-center gap-1">
                            <span class="material-symbols-outlined text-[18px]">restaurant</span> ${recipe.difficulty}
                        </div>
                    </div>
                </div>
            </div>
            <div class="px-lg pb-lg">
                <div class="flex flex-wrap gap-2">
                    ${ingredientTags}
                    ${extraIngredientsCount}
                </div>
            </div>
        `;
        container.appendChild(recipeCard);
    });
}

// Category filter logic
window.setRecipeCategoryFilter = function(category) {
    state.activeCategoryFilter = category;
    
    // Update button visual styles
    document.querySelectorAll('.category-filter-btn').forEach(btn => {
        btn.className = "whitespace-nowrap px-5 h-10 rounded-full bg-surface-container-high text-on-surface-variant font-bold flex items-center gap-2 hover:bg-surface-container-highest transition-colors";
    });
    
    const activeBtn = document.querySelector(`.category-filter-btn[data-category="${category}"]`);
    if (activeBtn) {
        activeBtn.className = "whitespace-nowrap px-5 h-10 rounded-full bg-primary text-on-primary font-bold flex items-center gap-2 active:scale-95 transition-transform";
    }

    renderRecipes();
};

window.filterRecipes = function() {
    renderRecipes();
};

function filterRecipesByState() {
    let list = state.recipes;

    // Search filter
    const query = document.getElementById('recipe-search').value.toLowerCase().trim();
    if (query) {
        list = list.filter(r => r.title.toLowerCase().includes(query) || r.matchedIngredients.some(i => i.toLowerCase().includes(query)));
    }

    // Category filter
    if (state.activeCategoryFilter !== 'all') {
        list = list.filter(r => r.category === state.activeCategoryFilter);
    }

    return list;
}

// Show recipe detailed view
function showRecipeDetail(recipe) {
    state.selectedRecipe = recipe;
    
    const container = document.getElementById('recipe-detail-container');
    
    // In stock vs missing calculations
    const inFridgeCount = recipe.allIngredients.filter(i => i.inStock).length;
    const totalIngredients = recipe.allIngredients.length;
    
    let ingredientsListHTML = '';
    recipe.allIngredients.forEach(item => {
        if (item.inStock) {
            ingredientsListHTML += `
                <div class="p-md bg-white border border-outline-variant/30 rounded-xl flex items-center justify-between group hover:border-primary transition-colors">
                    <div class="flex items-center gap-md">
                        <div class="w-10 h-10 rounded-lg bg-tertiary/10 flex items-center justify-center text-tertiary">
                            <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">check_circle</span>
                        </div>
                        <div>
                            <p class="font-bold text-on-surface text-sm">${item.name}</p>
                            <p class="text-xs text-on-surface-variant">${item.quantity}</p>
                        </div>
                    </div>
                    <span class="text-tertiary text-xs font-bold">IN FRIDGE</span>
                </div>`;
        } else {
            ingredientsListHTML += `
                <div class="p-md bg-surface-container-low border border-dashed border-outline-variant rounded-xl flex items-center justify-between opacity-85">
                    <div class="flex items-center gap-md">
                        <div class="w-10 h-10 rounded-lg bg-on-surface-variant/15 flex items-center justify-center text-on-surface-variant">
                            <span class="material-symbols-outlined">add_shopping_cart</span>
                        </div>
                        <div>
                            <p class="font-bold text-on-surface-variant line-through text-sm">${item.name}</p>
                            <p class="text-xs text-on-surface-variant">${item.quantity}</p>
                        </div>
                    </div>
                    <span class="text-error text-xs font-bold">MISSING</span>
                </div>`;
        }
    });

    // Cooking steps lists
    let stepsHTML = '';
    recipe.steps.forEach((step, index) => {
        stepsHTML += `
            <div class="flex gap-lg group">
                <div class="flex-none w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm shrink-0">${index + 1}</div>
                <div class="pt-1">
                    <p class="text-body-md text-on-surface-variant leading-relaxed">${step}</p>
                </div>
            </div>`;
    });

    // Stock photo header image
    const heroImgUrl = `https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=60&w=900`;

    container.innerHTML = `
        <!-- Left Side Column -->
        <div class="md:col-span-8 space-y-xl">
            <!-- Hero Image Banner -->
            <div class="relative w-full aspect-[16/9] overflow-hidden rounded-3xl recipe-shadow bg-surface-container">
                <img class="w-full h-full object-cover" src="${heroImgUrl}" onerror="this.src='https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800'" alt="${recipe.title}"/>
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div class="absolute bottom-6 left-6 text-white pr-6">
                    <div class="flex flex-wrap gap-2 mb-3">
                        <span class="bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                            <span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">eco</span>
                            ${recipe.sustainability || 'Seasonal Recipe'}
                        </span>
                        <span class="bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full text-xs font-bold">${recipe.category}</span>
                    </div>
                    <h3 class="text-2xl md:text-3xl font-bold leading-tight">${recipe.title}</h3>
                </div>
            </div>

            <!-- Stats Mobile -->
            <div class="flex justify-between items-center p-lg bg-surface-container-low rounded-xl md:hidden">
                <div class="text-center">
                    <span class="material-symbols-outlined text-primary block mb-1">schedule</span>
                    <p class="text-xs text-on-surface-variant">Prep Time</p>
                    <p class="font-bold text-on-surface text-sm">${recipe.time} min</p>
                </div>
                <div class="h-8 w-[1px] bg-outline-variant"></div>
                <div class="text-center">
                    <span class="material-symbols-outlined text-primary block mb-1">group</span>
                    <p class="text-xs text-on-surface-variant">Serves</p>
                    <p class="font-bold text-on-surface text-sm">${recipe.servings} people</p>
                </div>
                <div class="h-8 w-[1px] bg-outline-variant"></div>
                <div class="text-center">
                    <span class="material-symbols-outlined text-primary block mb-1">local_fire_department</span>
                    <p class="text-xs text-on-surface-variant">Calories</p>
                    <p class="font-bold text-on-surface text-sm">${recipe.calories} kcal</p>
                </div>
            </div>

            <!-- Ingredients Section -->
            <section class="space-y-md">
                <div class="flex items-center justify-between">
                    <h3 class="text-xl font-bold text-on-surface">Ingredients Needed</h3>
                    <span class="text-xs font-bold text-on-surface-variant bg-surface-container-high px-3 py-1 rounded-full">${inFridgeCount}/${totalIngredients} in fridge</span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-md">
                    ${ingredientsListHTML}
                </div>
            </section>

            <!-- Cooking Instructions -->
            <section class="space-y-md">
                <h3 class="text-xl font-bold text-on-surface">Step-by-Step Instructions</h3>
                <div class="space-y-lg">
                    ${stepsHTML}
                </div>
            </section>
        </div>

        <!-- Right Side Desktop Summary Column -->
        <div class="hidden md:block md:col-span-4">
            <div class="sticky-summary space-y-md p-lg bg-white rounded-3xl recipe-shadow border border-outline-variant/20">
                <h4 class="text-lg font-bold text-on-surface border-b border-outline-variant pb-md">Recipe Summary</h4>
                <div class="space-y-md">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-2 text-on-surface-variant">
                            <span class="material-symbols-outlined">schedule</span>
                            <span class="text-sm font-semibold">Total Time</span>
                        </div>
                        <span class="font-bold text-sm text-on-surface">${recipe.time} mins</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-2 text-on-surface-variant">
                            <span class="material-symbols-outlined">group</span>
                            <span class="text-sm font-semibold">Yield</span>
                        </div>
                        <span class="font-bold text-sm text-on-surface">${recipe.servings} Servings</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-2 text-on-surface-variant">
                            <span class="material-symbols-outlined">fitness_center</span>
                            <span class="text-sm font-semibold">Difficulty</span>
                        </div>
                        <span class="font-bold text-sm text-primary">${recipe.difficulty}</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-2 text-on-surface-variant">
                            <span class="material-symbols-outlined">local_fire_department</span>
                            <span class="text-sm font-semibold">Calories</span>
                        </div>
                        <span class="font-bold text-sm text-on-surface">${recipe.calories} kcal</span>
                    </div>
                </div>
                
                <hr class="border-outline-variant/30 my-md"/>
                
                <div class="p-md bg-tertiary-container/10 rounded-xl flex items-start gap-3">
                    <span class="material-symbols-outlined text-primary mt-1">info</span>
                    <p class="text-xs text-on-surface-variant">Adjust quantities directly before checking out to make the perfect portions!</p>
                </div>
                
                <div class="space-y-sm pt-md">
                    <button onclick="startCooking()" class="w-full bg-primary text-white py-4 rounded-full font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">
                        <span class="material-symbols-outlined">play_circle</span>
                        Start Cooking Mode
                    </button>
                    <button class="w-full border-2 border-primary text-primary py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-primary/5 transition-colors">
                        <span class="material-symbols-outlined">add_to_photos</span>
                        Add to Meal Plan
                    </button>
                </div>
            </div>
        </div>
    `;

    navigateTo('detail');
}

// Cooking interaction mode
window.startCooking = function() {
    alert("Cooking Mode Started! Follow steps 1, 2, and 3 in the details section.");
};

window.toggleFavorite = function() {
    const icon = document.getElementById('favorite-icon');
    const btn = document.getElementById('favorite-btn');
    
    if (icon.classList.contains('text-red-500')) {
        icon.className = "material-symbols-outlined text-on-surface-variant";
        icon.style.fontVariationSettings = "'FILL' 0";
    } else {
        icon.className = "material-symbols-outlined text-red-500";
        icon.style.fontVariationSettings = "'FILL' 1";
    }
};

// Utilities for Loading Screens
function showLoading(text) {
    document.getElementById('loading-text').innerText = text;
    document.getElementById('loading-overlay').classList.remove('hidden');
}

function hideLoading() {
    document.getElementById('loading-overlay').classList.add('hidden');
}