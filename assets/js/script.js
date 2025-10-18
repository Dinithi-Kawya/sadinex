/*const flashProducts = [
  { name: "Smart Watch", price: "Rs. 1,299", img: "https://via.placeholder.com/150" },
  { name: "Power Bank", price: "Rs. 1,539", img: "https://via.placeholder.com/150" },
  { name: "LED TV", price: "Rs. 42,827", img: "https://via.placeholder.com/150" },
];

const container = document.getElementById("flash-products");

flashProducts.forEach(p => {
  const div = document.createElement("div");
  div.classList.add("product");
  div.innerHTML = `
    <img src="${p.img}" alt="${p.name}">
    <p>${p.name}</p>
    <p><strong>${p.price}</strong></p>
  `;
  container.appendChild(div);
});

// Just For You products
const recommendedProducts = [
  { name: "Phone Case", price: "Rs. 1,359", img: "https://via.placeholder.com/150" },
  { name: "Epilator", price: "Rs. 870", img: "https://via.placeholder.com/150" },
  { name: "Bluetooth Earphones", price: "Rs. 1,299", img: "https://via.placeholder.com/150" },
  { name: "Desk Stand", price: "Rs. 322", img: "https://via.placeholder.com/150" },
  { name: "Fast Charger", price: "Rs. 399", img: "https://via.placeholder.com/150" },
];

// Function to display products
function displayProducts(products, containerId) {
  const container = document.getElementById(containerId);
  products.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <p>${p.name}</p>
      <p><strong>${p.price}</strong></p>
    `;
    container.appendChild(div);
  });
}

// Display sections
displayProducts(flashProducts, "flash-products");
displayProducts(recommendedProducts, "recommended-products"); */


// Flash Sale products
const flashProducts = [
  { name: "Denim Shirt Men", price: "Rs. 1,299", img: "assets/img/Denim Shirt Men.jpg" },
  { name: "Ladies jeans", price: "Rs. 1,539", img: "assets/img/Ladies jeans.jpg" },
  { name: "Sport Women Shirt", price: "Rs. 1,299", img: "assets/img/Sport Women Shirt.jpg" },
  { name: "Leather Belt", price: "Rs. 399", img: "assets/img/Leather Belt.jpg" },
  { name: "Dr Shoes", price: "Rs. 999", img: "assets/img/Dr Shoes.jpg" },
  { name: "Nike Red Shoe", price: "Rs. 850", img: "assets/img/Nike Red Shoe.jpg" },
];

// Just For You products (add more than you’ll show at first)
const recommendedProducts = [
  { name: "Denim Shirt Men", price: "Rs. 1,359", img: "assets/img/Denim Shirt Men.jpg" },
  { name: "Ladies jeans", price: "Rs. 870", img: "assets/img/Ladies jeans.jpg" },
  { name: "Sport Women Shirt", price: "Rs. 1,299", img: "assets/img/Sport Women Shirt.jpg" },
  { name: "Watch", price: "Rs. 322", img: "assets/img/Watch.jpg" },
  { name: "Leather Belt", price: "Rs. 399", img: "assets/img/Leather Belt.jpg" },
  { name: "Dr Shoes", price: "Rs. 999", img: "assets/img/Dr Shoes.jpg" },
  { name: "Nike Red Shoe", price: "Rs. 850", img: "assets/img/Nike Red Shoe.jpg" },
  { name: "Sport Shoe", price: "Rs. 560", img: "assets/img/Sport Shoe.jpg" },
  { name: "Denim Shirt Men", price: "Rs. 1,359", img: "assets/img/Denim Shirt Men.jpg" },
  { name: "Ladies jeans", price: "Rs. 870", img: "assets/img/Ladies jeans.jpg" },
  { name: "Sport Women Shirt", price: "Rs. 1,299", img: "assets/img/Sport Women Shirt.jpg" },
  { name: "Watch", price: "Rs. 322", img: "assets/img/Watch.jpg" },
  { name: "Leather Belt", price: "Rs. 399", img: "assets/img/Leather Belt.jpg" },
  { name: "Dr Shoes", price: "Rs. 999", img: "assets/img/Dr Shoes.jpg" },
  { name: "Nike Red Shoe", price: "Rs. 850", img: "assets/img/Nike Red Shoe.jpg" },
  { name: "Sport Shoe", price: "Rs. 560", img: "assets/img/Sport Shoe.jpg" },
  { name: "Denim Shirt Men", price: "Rs. 1,359", img: "assets/img/Denim Shirt Men.jpg" },
  { name: "Ladies jeans", price: "Rs. 870", img: "assets/img/Ladies jeans.jpg" },
  { name: "Sport Women Shirt", price: "Rs. 1,299", img: "assets/img/Sport Women Shirt.jpg" },
];

// Function to display products
function displayProducts(products, containerId, start, end) {
  const container = document.getElementById(containerId);
  const slice = products.slice(start, end);
  slice.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <p>${p.name}</p>
      <p><strong>${p.price}</strong></p>
    `;
    container.appendChild(div);
  });
}

// Display Flash Sale
displayProducts(flashProducts, "flash-products", 0, flashProducts.length);

// "Just For You" section with Load More
let visibleCount = 14; // show first 14
displayProducts(recommendedProducts, "recommended-products", 0, visibleCount);

const loadMoreBtn = document.querySelector(".load-more");

loadMoreBtn.addEventListener("click", () => {
  const nextCount = visibleCount + 21;
  displayProducts(recommendedProducts, "recommended-products", visibleCount, nextCount);
  visibleCount = nextCount;

  // Hide button when all items are shown
  if (visibleCount >= recommendedProducts.length) {
    loadMoreBtn.style.display = "none";
  }
});

// humber
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.querySelector(".nav-menu");

  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    // Optional: animate hamburger icon
    hamburger.classList.toggle("open");
  });

  // Close the menu when clicking outside or a nav link (optional enhancement)
  document.addEventListener("click", (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      navMenu.classList.remove("active");
      hamburger.classList.remove("open");
    }
  });

  // Also close when a nav link is clicked
  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      hamburger.classList.remove("open");
    });
  });
});


  // Topup button
const scrollBtn = document.getElementById("scrollTopBtn");

      window.onscroll = function () {
        scrollBtn.style.display = window.scrollY > 200 ? "block" : "none";
      };

      scrollBtn.onclick = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      };