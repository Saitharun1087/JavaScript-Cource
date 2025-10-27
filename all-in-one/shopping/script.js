//Element references
const productcountainer = document.getElementById("productcountainer");
const cartcountainer = document.getElementById("cartcountainer");
const feedback = document.getElementById("feedback");
const clearCartbtn = document.getElementById("clearCart");
const sortedbtn = document.getElementById("sorted");

//defaults products
const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
  },
  {
    id: 2,
    name: "Phone",
    price: 20000,
  },
  {
    id: 3,
    name: "Table",
    price: 5000,
  },
  {
    id: 4,
    name: "Smartwatch",
    price: 1000,
  },
  {
    id: 5,
    name: "Headphones",
    price: 500,
  },
];

//empty cart
const cart = [];
function renderProductDetails() {
  products.forEach(function (product) {
    const { id, name, price } = product;
    const productRow = ` <div class="product-row"><p>${name} - Rs ${price}</p>
      <button onclick="addToCart(${id})">Add to cart</button></div>`;
    productcountainer.insertAdjacentHTML("beforeend", productRow);
    //   const divElement = document.createElement("div");
    //   divElement.className = "product-row";
    //   divElement.innerHTML = `<p>${name} - Rs ${price}</p>
    // <button onclick="addToCart(${id})">Add to cart</button></div>`;
    //   productcountainer.appendChild(divElement);
  });
}

//add to cart
function addToCart(id) {
  // console.log("clicked", id);

  const available = cart.some(function (products) {
    return products.id === id;
  });

  if (available) {
    // const productToAdd = products.find(function (products) {
    //   return products.id === id;
    // });
    // feedback.textContent = `${productToAdd.name} already added to the cart`; //if we want name of the item
    updatefeedback(`Item already added to the cart`, "error");
    return;
  }
  const productToAdd = products.find(function (products) {
    return products.id === id;
  });
  // console.log(productToAdd);
  cart.push(productToAdd);
  renderCartDetails();
   const product = cart.find(function (products) {
    return products.id === id;
  });
  updatefeedback(`${product.name} is added to the cart`, "success");
}

function renderCartDetails() {
  cartcountainer.innerHTML = "";
  cart.forEach(function (product) {
    const { id, name, price } = product;
    const cartItem = `<div class="product-row">
     <p>${name} - RS ${price}</p>
  <button onclick="RemoveFromCart(${id})">Remove
  </button>
  </div>`;
    cartcountainer.insertAdjacentHTML("beforeend", cartItem);
  });

  let totalPrice = 0;
  for (let i = 0; i < cart.length; i++) {
    totalPrice = totalPrice + cart[i].price;
  }
  document.getElementById("totalPrice").textContent = `Rs. ${totalPrice}`;
}

function RemoveFromCart(id) {
  const product = cart.find(function (products) {
    return products.id === id;
  });
  // const updatedcart = cart.filter(function (products) {
  //   return products.id !== id;
  // });
  const productIndex = cart.findIndex(function (products) {
    return products.id === id;
  });
  cart.splice(productIndex, 1);

  // cart = updatedcart;
  updatefeedback(`${product.name} is removed from the cart`, "remove");
  renderCartDetails();
}

//used to reset the timer
let timeset;  
function updatefeedback(msg, type) {
  clearInterval(timeset);
  feedback.style.display = "block";
  if (type === "success") {
    feedback.style.backgroundColor = "green";
  }
  if (type === "error") {
    feedback.style.backgroundColor = "red";
  }
  if (type === "remove") {
    feedback.style.backgroundColor = "grey";
  }
  feedback.textContent = msg;
  
  timeset = setTimeout(function () {
    feedback.style.display = "none";
  }, 3000);
}

clearCartbtn.addEventListener("click", function () {
  cart.length = 0;
  renderCartDetails();
  updatefeedback(`Cart is cleared`, "success");
});

sortedbtn.addEventListener("click", function () {
  cart.sort(function (a, b) {
    return a.price - b.price;
  });
  renderCartDetails();
});

renderProductDetails();
