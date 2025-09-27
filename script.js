function createMealCard({strMeal,strMealThumb}){
  const div=document.createElement("div");
  const h2=document.createElement("h2");
  const img=document.createElement("img");

  div.className="card";
  h2.className="title";
  img.className="images";

  img.src = strMealThumb || "";
  h2.textContent = strMeal || "Unknown Meal";

  div.appendChild(img);
  div.appendChild(h2);

  return div;
}

async function food(){
  if(!country) return;
  try{
    const response=await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?a=${country}`
    );
    const data=await response.json();
    const meals=data.meals || [];

    container.innerHTML="";

    if(meals.length===0){
      container.innerHTML="<p>No meals.</p>";
      return;
    }

    meals.forEach(meal=>{
      container.appendChild(createMealCard(meal));
    });
  }
  catch(error){
    console.error("Error fetching meals:",error);
    container.innerHTML="<p>Failed to fetch meals.</p>";
  }
}
let country="";
const container=document.querySelector(".container");
const input=document.querySelector(".input");
const form=document.getElementById("searchForm");

form.addEventListener("submit", (e) =>{
  e.preventDefault();
  country=input.value.trim();
  food();
});
