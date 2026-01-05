const params = new URLSearchParams(window.location.search);
const recipeId = params.get("id");

// Navigation current recipe link
const navcurrentRecipe = document.getElementById("navCurrentRecipe");

const recipe = RECIPES.find(recipe => recipe.id === recipeId);
if (!recipe) {
    document.body.innerHTML = "<h1 class='text-white'>Recipe not found</h1>";
} else{
    // Set nav link
    navcurrentRecipe.textContent = recipe.name;

    document.getElementById("recipeTitle").textContent = recipe.name;
    document.getElementById("recipeDesc").textContent = recipe.desc;
    document.getElementById("recipeImage").src = recipe.image;
    
    document.getElementById("recipeMeta").innerHTML =`
    <span class="bg-zinc-500 text-white font-bold text-shadow-black text-shadow-lg px-4 py-2 rounded-lg min-w-[90px] text-center">${recipe.difficulty}</span>
    <span class="bg-zinc-500 text-white font-bold text-shadow-black text-shadow-lg px-4 py-2 rounded-lg min-w-[90px] text-center">${recipe.time}</span>

    <span class="relative bg-zinc-500 text-white font-bold text-shadow-black text-shadow-lg px-4 py-2 rounded-lg min-w-[90px] text-center cursor-pointer" data-tooltip> 
        ${recipe.base.length} bases 
        <span class="tooltip hidden absolute left-1/2 -translate-x-1/2 top-full mt-2 bg-black text-white text-sm px-3 py-2 rounded-lg w-max max-w-[220px] text-center shadow-xl z-50
        ">
            ${recipe.base.join(", ")}
        </span>
    </span>
    `;
    document.addEventListener("click", (e) =>{
        const wrappers = document.querySelectorAll("[data-tooltip]");
        wrappers.forEach(wrapper => {
            const tooltip = wrapper.querySelector(".tooltip");
            if (wrapper.contains(e.target)){
                tooltip.classList.toggle("hidden");
            } else{
                tooltip.classList.add("hidden")
            }
        });
    })
    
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