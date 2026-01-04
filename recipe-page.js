const params = new URLSearchParams(window.location.search);
const recipeId = params.get("id");

const recipe = RECIPES.find(recipe => recipe.id === recipeId);
if (!recipe) {
    document.body.innerHTML = "<h1 class='text-white'>Recipe not found</h1>";
} else{
    
    document.getElementById("recipeTitle").textContent = recipe.name;
    document.getElementById("recipeDesc").textContent = recipe.desc;
    document.getElementById("recipeImage").src = recipe.image;
    
    document.getElementById("recipeMeta").innerHTML =`
    <span class="bg-amber-400 text-black px-4 py-2 rounded-lg">${recipe.difficulty}</span>
    <span class="bg-zinc-700 px-4 py-2 rounded-lg">${recipe.time}</span>
    <span class="bg-zinc-700 px-4 py-2 rounded-lg capitalize">${recipe.base}</span>
    `;
    
    document.getElementById("ingredientList").innerHTML= recipe.ingredients.map(i=>`
        <li>&#8226 ${i}</li>`).join("");
        
        document.getElementById("methodList").innerHTML= 
        recipe.method.map(
            (step, i) => `<li><strong>${i+1}. </strong>${step}</li>`
        ).join("");

        document.getElementById("tipList").innerHTML=
        recipe.tip.map(
            (tip, t) =>`<li><strong>${t+1}. </strong>${tip}</li>
            `).join("");
    }