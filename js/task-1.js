const categories = document.querySelectorAll("li.item");

console.log(`Number of categories: ${categories.length}`);

categories.forEach((item) => {
  const head = item.querySelector("h2").textContent;
  const length = item.querySelectorAll("li").length;
  console.log(`Category: ${head}`);
  console.log(`Elements: ${length}`);
});
