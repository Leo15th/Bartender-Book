const grid = document.getElementById ("recipesGrid");
const filterButtons = document.querySelectorAll("#recipesFilters button")

function renderRecipes(list) {
    grid.innerHTML = "";

    list.forEach(recipe => {
        const card = document.createElement("div");
        card.className = "bg-amber-600 rounded-xl overflow-hidden";

        card.innerHTML = `
            <div class="aspect-[1/1] md:aspect-[3/4] lg:aspect-[2/3] overflow-hidden">
            <img src="${recipe.image}" class="h-full w-full object-cover object-[50%_40%]">
            </div>
            <div class="p-4 text-center space-y-3">
                <h3 class="text-2xl font-bold min-h-[4rem]">${recipe.name}</h3>
                <p class="text-black">${recipe.base} &#8226 ${recipe.time} </p>
                <a href="recipe.html?id=${recipe.id}"
                class="inline-block bg-amber-400 text-black hover:text-white px-4 py-2 rounded-lg font-bold hover:bg-black text-shadow-amber-600 text-shadow-lg">View Recipe</a>
            </div>
        `;
        grid.appendChild(card);
    })
}
if (grid) {
    renderRecipes(RECIPES);
}

filterButtons.forEach(button =>{
    button.addEventListener("click", ()=>{
        filterButtons.forEach(btn => {
            btn.classList.remove("bg-amber-400", "text-black")
        });
            button.classList.add("bg-amber-400", "text-black")
        const category = button.dataset.category ;

        if (category === "all"){
            renderRecipes(RECIPES);
        } else {
            const filteredRecipes = RECIPES.filter(recipe =>{
                return recipe.base.some(b=>
                    b.toLowerCase() === category.toLowerCase()
                );
            });
            renderRecipes(filteredRecipes)
        }
    })
})

const params = new URLSearchParams(window.location.search);
const categoryFromURL = params.get("category");

if (categoryFromURL && grid) {
    const filteredRecipes = RECIPES.filter(recipe=>recipe.base.toLowerCase() === categoryFromURL.toLowerCase());
    renderRecipes(filteredRecipes);
}