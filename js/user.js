
let userInfo=document.querySelector("#user-info")
let userD=document.querySelector("#user")
let links=document.querySelector("#links")
let logoutbtn=document.querySelector("#logout")

let addedItem=localStorage.getItem("ProductsInCart")?JSON.parse(localStorage.getItem("ProductsInCart")): [];
let products = [
  {
    id: 1,
    title: "18K Gold Solitaire Diamond Ring",
    price: 1250,
    category: "Rings",
    image: "images/ring-solitaire.jpg",
    description: "An elegant 18K gold ring featuring a brilliant solitaire diamond, perfect for timeless moments."
  },
  {
    id: 2,
    title: "Gold Necklace with Pearl Pendant",
    price: 480,
    category: "Necklaces",
    image: "images/necklace-pearl.jpg",
    description: "A delicate gold chain adorned with a luminous natural pearl for a graceful everyday look."
  },
  {
    id: 3,
    title: "Diamond Tennis Bracelet",
    price: 890,
    category: "Bracelets",
    image: "images/bracelet-diamond-tennis.jpg",
    description: "A stunning bracelet featuring a continuous row of sparkling diamonds."
  },
  {
    id: 4,
    title: "Crystal Teardrop Earrings",
    price: 620,
    category: "Earrings",
    image: "images/earrings-diamond-drop.jpg",
    description: "Beautiful drop earrings decorated with shimmering stones for an elegant appearance."
  },
  {
    id: 5,
    title: "Emerald Gold Pendant Necklace",
    price: 980,
    category: "Necklaces",
    image: "images/necklace-emerald.jpg",
    description: "A luxurious emerald centerpiece surrounded by sparkling diamonds on a gold chain."
  },
  {
    id: 6,
    title: "Pearl Drop Gold Earrings",
    price: 390,
    category: "Earrings",
    image: "images/earrings-pearl-drop.jpg",
    description: "Classic pearl earrings with delicate gold detailing, designed for timeless elegance."
  },
  {
    id: 7,
    title: "Gold Diamond Bangle Bracelet",
    price: 750,
    category: "Bracelets",
    image: "images/bracelet-gold-diamond.jpg",
    description: "A sophisticated gold bangle decorated with delicate diamond accents."
  },
  {
    id: 8,
    title: "Floral Diamond Statement Ring",
    price: 1150,
    category: "Rings",
    image: "images/ring-floral-diamond.jpg",
    description: "A beautiful floral-inspired ring featuring brilliant stones in an elegant gold setting."
  },
  {
    id: 9,
    title: "Layered Gold Diamond Necklace",
    price: 690,
    category: "Necklaces",
    image: "images/necklace-layered-diamond.jpg",
    description: "A modern layered necklace featuring delicate gold chains and sparkling diamond pendants."
  },
  {
    id: 10,
    title: "18K Gold Diamond Hoop Earrings",
    price: 540,
    category: "Earrings",
    image: "images/earrings-gold-hoops.jpg",
    description: "Elegant gold hoops embellished with tiny sparkling diamonds for everyday luxury."
  },
  {
    id: 11,
    title: "Ruby Teardrop Pendant Necklace",
    price: 820,
    category: "Necklaces",
    image: "images/necklace-ruby-pendant.jpg",
    description: "A rich ruby pendant surrounded by delicate diamonds on a fine gold chain."
  },
  {
    id: 12,
    title: "Classic Gold Luxury Watch",
    price: 1450,
    category: "Watches",
    image: "images/watch-gold.jpg",
    description: "A refined gold-tone timepiece featuring a sophisticated dial and elegant metal bracelet."
  },
  {
    id: 13,
    title: "Classic Pearl Bracelet",
    price: 460,
    category: "Bracelets",
    image: "images/bracelet-pearl.jpg",
    description: "A timeless pearl bracelet with a delicate gold centerpiece."
  },
  {
    id: 14,
    title: "Ruby Diamond Drop Earrings",
    price: 920,
    category: "Earrings",
    image: "images/earrings-ruby-drop.jpg",
    description: "Luxurious ruby drop earrings surrounded by brilliant diamond details."
  },
  {
    id: 15,
    title: "Diamond Eternity Band Ring",
    price: 780,
    category: "Rings",
    image: "images/ring-diamond-band.jpg",
    description: "A delicate eternity-inspired ring featuring a continuous row of sparkling stones."
  },
  {
    id: 16,
    title: "Floral Diamond Tennis Bracelet",
    price: 1050,
    category: "Bracelets",
    image: "images/bracelet-leaf-diamond.jpg",
    description: "An elegant bracelet featuring delicate floral-inspired diamond details."
  },
  {
    id: 17,
    title: "Gold Diamond Huggie Earrings",
    price: 430,
    category: "Earrings",
    image: "images/earrings-hoop-diamond.jpg",
    description: "Modern gold huggie earrings with subtle diamond accents for effortless elegance."
  },
  {
    id: 18,
    title: "Diamond Cluster Pendant Necklace",
    price: 720,
    category: "Necklaces",
    image: "images/necklace-cluster-pendant.jpg",
    description: "A delicate gold necklace featuring a beautiful cluster of sparkling diamonds."
  },
  {
    id: 19,
    title: "Emerald Cut Diamond Ring",
    price: 1680,
    category: "Rings",
    image: "images/ring-emerald-cut.jpg",
    description: "A sophisticated statement ring featuring an emerald-cut center stone and elegant side diamonds."
  },
  {
    id: 20,
    title: "Gold Floral Diamond Bracelet",
    price: 960,
    category: "Bracelets",
    image: "images/bracelet-floral-diamond.jpg",
    description: "A graceful gold bracelet decorated with sparkling floral-inspired diamond motifs."
  }
];
logoutbtn.addEventListener("click",function(){
  localStorage.clear();
  setTimeout(() => {
    window.location="login.html"
  },1500)

})



let cartBadge=document.querySelector("#badge")
let cartProductDiv=document.querySelector(".cart-items div")

if(localStorage.getItem("email")){
    links.remove();
    userInfo.style.display="flex";
    userD.innerHTML="Hello, "+localStorage.getItem("firstname");


if(addedItem.length>=1){
  addedItem.map((item)=>{
    cartProductDiv.innerHTML+=`<div class="item-card" id="pro${item.id}">

            <div class="flex justify-between items-center gap-3">

                <h5>${item.title}</h5>

                <p>Price: $${(item.price * item.quantity).toLocaleString("en-US")}</p>

            </div>

            <div class="flex items-center">

                <button  class="btn w-8 h-8 bg-white rounded-2xl shadow-lg" onclick="decreaseQuantity(${item.id})">
                    -
                </button>

                <span id="itemQuantity${item.id}" class="mx-2">
                    ${item.quantity}
                </span>

                <button  class="btn w-8 h-8 bg-white rounded-2xl shadow-lg" onclick="increaseQuantity(${item.id})">
                    +
                </button>

            </div>
             

        </div>


        `
  })
  cartBadge.style.display="block"
  cartBadge.innerHTML=addedItem.length
}

}
function increaseQuantity(id) {

    let item = addedItem.find(item => item.id === id);

    item.quantity++;

    updateCart();

}

function decreaseQuantity(id) {

    let item = addedItem.find(item => item.id === id);

    if (item.quantity > 1) {

        item.quantity--;

    } else {

        removeFromCart(id);

        return;

    }

    updateCart();

}
function updateCart() {

    cartProductDiv.innerHTML = "";

    addedItem.forEach(item => {

        cartProductDiv.innerHTML += `<div class="item-card" id="pro${item.id}">

            <div class="flex justify-between items-center gap-3">

                <h5>${item.title}</h5>

                <p>Price: $${(item.price * item.quantity).toLocaleString("en-US")}</p>

            </div>

            <div class="flex items-center">

                <button  class="btn w-8 h-8 bg-white rounded-2xl shadow-lg" onclick="decreaseQuantity(${item.id})">
                    -
                </button>

                <span id="itemQuantity${item.id}" class="mx-2">
                    ${item.quantity}
                </span>

                <button  class="btn w-8 h-8 bg-white rounded-2xl shadow-lg" onclick="increaseQuantity(${item.id})">
                    +
                </button>

            </div>
             

        </div>

        `;

    });

    cartBadge.style.display = addedItem.length ? "block" : "none";

    cartBadge.innerHTML = addedItem.reduce(
        (total, item) => total + item.quantity, 0
    );

    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
//     products.forEach(item => {
//     updateButton(item.id);
// }
// )
;
let totalPrice = addedItem.reduce((sum, item) => {
   
    return sum + (item.price * item.quantity);
}, 0);
let totalPriceCart=document.querySelector("#totalPrice")

totalPriceCart.innerHTML=addedItem.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
}, 0).toLocaleString("en-US");
document.querySelector("#cartTotal").innerHTML = "$" + totalPrice.toLocaleString("en-US");
    document.getElementById("subtotal").textContent = "$" + totalPrice.toLocaleString("en-US");

}
// updateCart();

function removeFromCart(id) {

    addedItem = addedItem.filter(item => item.id !== id);

    updateCart();
    drawCartProducts(addedItem)

}
// drawCartProducts(addedItem)
function home(){
      window.location.href = 'index.html';
}