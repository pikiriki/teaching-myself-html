const products = [
  { id: "p1", name: "Masala Chai", category: "tea", price: 250 },
  { id: "p2", name: "Darjeeling Green Tea", category: "tea", price: 420 },
  { id: "p3", name: "Dotted Notebook", category: "stationery", price: 180 },
  { id: "p4", name: "HTML Cheat Sheet Poster", category: "stationery", price: 350 },
];

const list = document.querySelector("#product-list");
const template = document.querySelector("#product-card");
const wishlist = document.querySelector("#wishlist");

// 1. Build one card per product from the <template>
for (const product of products) {
  const card = template.content.cloneNode(true);
  const article = card.querySelector("article");

  article.dataset.id = product.id;
  article.dataset.category = product.category;
  article.dataset.price = product.price;

  card.querySelector(".product-name").textContent = product.name;
  card.querySelector(".product-category").textContent = product.category;
  card.querySelector(".product-price").textContent = product.price;

  list.append(card);
}

// 2. Filter buttons read their data-filter attribute
for (const button of document.querySelectorAll("[data-filter]")) {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    for (const article of list.querySelectorAll("article")) {
      const matches =
        filter === "all" ||
        article.dataset.category === filter ||
        (filter === "cheap" && Number(article.dataset.price) < 300);

      article.parentElement.hidden = !matches;
    }
  });
}

// 3. Drag a card into the wishlist
list.addEventListener("dragstart", (event) => {
  event.dataTransfer.setData("text/plain", event.target.dataset.id);
});

wishlist.addEventListener("dragover", (event) => {
  event.preventDefault();
});

wishlist.addEventListener("drop", (event) => {
  event.preventDefault();
  const id = event.dataTransfer.getData("text/plain");
  const product = products.find((item) => item.id === id);

  if (!product) {
    return;
  }

  const item = document.createElement("li");
  item.textContent = product.name;
  wishlist.append(item);

  wishlist.dataset.count = Number(wishlist.dataset.count) + 1;

  if (wishlist.dataset.count === "3") {
    document.querySelector("#secret-offer").hidden = false;
  }
});
