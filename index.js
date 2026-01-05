const featuredContainer = document.getElementById("featuredRecipes");
const filterLinks = document.querySelectorAll("#filterLinks li");

filterLinks.forEach(link=>{
  link.addEventListener("click", ()=>{
    window.alert("This links are under maintainence")
  })
})

if (featuredContainer) {
  renderByScreen();
  window.addEventListener("resize", renderByScreen);
  // // pick first 4 recipes (or later: random / featured flag)
  // const featuredRecipes = RECIPES.slice(0, 4);
  // renderFeaturedRecipes(featuredRecipes);
}
function renderByScreen(){
  let count = 4;//default card for sm and lg
  if (window.innerWidth >= 768 && window.innerWidth<=1024){
    count = 6;
  }
  const featuredRecipes = RECIPES.slice(0, count);
  renderFeaturedRecipes(featuredRecipes)
}

function renderFeaturedRecipes(list) {
  featuredContainer.innerHTML = "";

  list.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "w-full space-y-4 text-center";

    card.innerHTML = `
      <img
        src="${recipe.image}"
        alt="${recipe.name}"
        class="w-full h-72 object-cover object-[20%_20%] rounded-lg"
      >
      <h3 class="font-bold text-2xl capitalize min-h-[4rem]">${recipe.name}</h3>
      <a
        href="recipe.html?id=${recipe.id}"
        class="inline-block px-4 py-2 bg-amber-300 rounded-lg font-bold capitalize text-black hover:bg-amber-400 hover:text-white text-shadow-amber-600 text-shadow-lg"
      >
        view recipe
      </a>
    `;

    featuredContainer.appendChild(card);
  });
}
