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
                
                <p class="text-white font-bold text-shadow-black text-shadow-lg flex justify-center gap-2 items-center">
                    <span class="bg-zinc-700 px-3 py-1 rounded-lg">
                        ${recipe.time}
                    </span>

                    <span class="relative bg-zinc-700 px-3 py-1 rounded-lg cursor-pointer"
                        data-tooltip>
                        ${recipe.base.length} bases
                        <span class="tooltip hidden absolute left-1/2 -translate-x-1/2 top-full mt-2
                            bg-black text-white text-sm px-3 py-2 rounded-lg
                            w-max max-w-[220px] text-center shadow-xl z-50">
                            ${recipe.base.join(", ")}
                        </span>
                    </span>
                </p>

                <a href="recipe.html?id=${recipe.id}"
                class="inline-block bg-amber-400 text-black hover:text-white px-4 py-2 rounded-lg font-bold hover:bg-black text-shadow-amber-600 text-shadow-lg">View Recipe</a>
            </div>
        `;
        grid.appendChild(card);
    })
}
// if (grid) {
//     renderRecipes(RECIPES);
// }

filterButtons.forEach(button =>{
    button.addEventListener("click", ()=>{
        const category = button.dataset.category ;
        //Ui High Light
        filterButtons.forEach(btn => {
            btn.classList.remove("bg-amber-400", "text-black")
        });
            button.classList.add("bg-amber-400", "text-black")
        //Filter + render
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

// decide what to show first
let recipesToShow = RECIPES;

// if URL has category → filter
if (categoryFromURL) {
    recipesToShow = RECIPES.filter(recipe =>
        recipe.base.some(b =>
            b.toLowerCase() === categoryFromURL.toLowerCase()
        )
    );

    // highlight correct button
    filterButtons.forEach(btn => {
        if (btn.dataset.category === categoryFromURL) {
            btn.classList.add("bg-amber-400", "text-black");
        } else {
            btn.classList.remove("bg-amber-400", "text-black");
        }
    });
}

// render recipes ONCE
if (grid) {
    renderRecipes(recipesToShow);
}

document.addEventListener("click", (e) => {
    const wrappers = document.querySelectorAll("[data-tooltip]");

    wrappers.forEach(wrapper => {
        const tooltip = wrapper.querySelector(".tooltip");

        if (wrapper.contains(e.target)) {
            tooltip.classList.toggle("hidden");
        } else {
            tooltip.classList.add("hidden");
        }
    });
});
