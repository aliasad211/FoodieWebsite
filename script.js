var swiper = new Swiper(".mySwiper", {
  loop: true,
  navigation: {
    nextEl: "#prev",
    prevEl: "#next",
  },
});

const cartIcon = document.querySelector(".cart-icon");
const cartTab = document.querySelector(".cart-tab");
const closeBtn = document.querySelector(".close-btn");
const cardContainer = document.querySelector(".card-list");
const cartList = document.querySelector(".cart-list");
const cartTotal = document.querySelector(".cart-total");
const cartValue = document.querySelector(".cart-value");
const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".mobile-menu");

cartIcon.addEventListener("click", () => {
  cartTab.classList.add('cart-tab-active');
});

closeBtn.addEventListener("click", () => {
  cartTab.classList.remove('cart-tab-active');
});

hamburger.addEventListener("click", ()=>{
  mobileMenu.classList.toggle('mobile-menu-active');
})

let productList = [];
let cartProduct = [];
let quantity = 1;

const updateTotals = ()=>{
  let totalPrice = 0;
  let totalQuantity = 0;

  document.querySelectorAll(".item").forEach((item)=>{
    
    const quantity = parseInt(item.querySelector('.quntity-value').textContent);
    const price = parseFloat(item.querySelector('.item-total').textContent.replace('$', ''));

    totalPrice += price;
    totalQuantity += quantity;

  });

   cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
   cartValue.textContent = totalQuantity;
   
}

const showCards = () => {
  productList.forEach((product) => {

    const orderCard = document.createElement("div");
    orderCard.classList.add("order-card");

    orderCard.innerHTML = `
            <div class="card-image">
              <img src= ${product.image}>
            </div>
            <h4>${product.name}</h4>
            <h4 class="price">${product.price}</h4>
            <a href="#" class="btn card-btn">Add to Cart</a>
        `
    cardContainer.appendChild(orderCard);

    const cardBtn = orderCard.querySelector(".card-btn");

    cardBtn.addEventListener("click", (e) => {
      e.preventDefault();
      addToCart(product);
    })
  })
};

const addToCart = (product) => {

  let price = parseFloat(product.price.replace("$", ""));

  const existingProduct = cartProduct.find(item => item.id === product.id);

  if(existingProduct){
    alert("item already in your cart");
    return;
  }

  cartProduct.push(product);

  const itemCard = document.createElement("div");
  itemCard.classList.add("item");
  itemCard.innerHTML = `
      <div class="item-image">
          <img src="${product.image}">
      </div>

      <div class="detail">
        <h4>${product.name}</h4>
        <h4 class="item-total">${product.price}</h4>
      </div>

      <div class="flex">
        <a href="#" class="quantity-btn minus">
          <i class="fa-solid fa-minus"></i>
        </a>
        <h4 class="quntity-value">${quantity}</h4>
        <a href="#" class="quantity-btn plus">
          <i class="fa-solid fa-plus"></i>
        </a>
      `
  cartList.appendChild(itemCard);
  updateTotals();

  const plusBtn = itemCard.querySelector(".plus");
  const minusBtn = itemCard.querySelector(".minus");
  const value = itemCard.querySelector(".quntity-value");
  const productPrice = itemCard.querySelector(".item-total");

  plusBtn.addEventListener('click', (e)=>{
    e.preventDefault();
      quantity++;
    productPrice.textContent = `$${(quantity*price).toFixed(2)}`;
    value.textContent = quantity;
    updateTotals();
  })
  

  minusBtn.addEventListener('click', (e)=>{
    e.preventDefault();
    if(quantity > 1){
    quantity--;
    productPrice.textContent = `$${(quantity*price).toFixed(2)}`;
    value.textContent = quantity;
    updateTotals();
    } else{
       itemCard.classList.add("slide-out");
       
       setTimeout(()=>{
        itemCard.remove();
        cartProduct = cartProduct.filter(item => item.id !== product.id);
        updateTotals();
       },300)
    }
  })
}

const initApp = () => {
  fetch("products.json")
    .then((res) => res.json())
    .then((data) => {
      productList = data;

      showCards();
    })
}

initApp();
