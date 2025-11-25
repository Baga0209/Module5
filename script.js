
document.addEventListener("DOMContentLoaded", function () {
  const categories = ["L", "D", "S", "SP", "A"]; 
  function getRandomCategory() {
    return categories[Math.floor(Math.random() * categories.length)];
  }

  document.getElementById("specials-tile").addEventListener("click", function () {
    const cat = getRandomCategory();
    loadMenuItems(cat);
  });
});

function loadMenuItems(shortName) {
  document.getElementById("content").innerHTML =
    "<h2>Категория: " + shortName + "</h2>" +
    "<p>Список блюд загружен (демо).</p>";
}
