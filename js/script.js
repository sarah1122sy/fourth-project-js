

let allProducts=document.querySelector(".products")
let wishlist = JSON.parse(localStorage.getItem("Wishlist")) || [];

function drawItems(products){
    let y=products.map((item)=>{
        return `<div class="item w-full h-full flex flex-col rounded-xl shadow-xl overflow-hidden
            hover:shadow-2xl group">

                  <div class="relative h-[250px] overflow-hidden">

                <div class="w-full h-full bg-cover bg-center
                            group-hover:scale-110 transition-all duration-500"
                    style="background-image: url('${item.image}')">
                </div>

                    </div>

                    <div class="px-5 py-4 text-center flex flex-col flex-1 gap-1">

                        <h3 class="text-lg font-bold text-[#8b4513]">
                            ${item.title}
                        </h3>

                        <p class="text-sm text-[#5a8047] uppercase">
                            ${item.category}
                        </p>

                        <hr class="border-[#97744a] border-[1.5px]
                           w-12 mx-auto mb-3">

                        <p class="text-gray-600 text-sm flex-1">
                            ${item.description}
                        </p>

                        <p class="text-lg font-semibold text-[#5D1918] ">
                            $${item.price.toLocaleString("en-US")}
                        </p>
                        <div class="flex gap-3 mt-3">
                            <button onclick="toggleWishlist(${item.id})"
    id="wish${item.id}"
    class="w-[40px] h-[40px] rounded-full shadow-md
    text-[#5D1918] bg-white
    hover:bg-[#832826] hover:text-white
    transition-all duration-300
    flex items-center justify-center">

    <i class="far fa-heart text-lg"></i>

</button>
                            <button onclick="addtoCart(${item.id})" id="btn${item.id}" class=" flex-1 py-3
                           rounded-md font-semibold text-sm
                           hover:bg-[#30591cd4] transition-all duration-300
                           flex items-center justify-center gap-2 add">

                                <i class="fas fa-shopping-bag"></i>
                                Add to Cart

                            </button>
                        </div>


                    </div>
                </div>
        
                `

    }).join("")
    allProducts.innerHTML=y
    updateWishlistButtons();
    products.forEach(item => {
    updateButton(item.id);
});
}
drawItems(products)



// let addedItem = JSON.parse(localStorage.getItem("ProductsInCart")) || [];

let productsInCart=JSON.parse(localStorage.getItem("ProductsInCart"))
// let cartProductDiv = document.querySelector(".cart-items");
// let cartBadge = document.querySelector(".cart-badge");
 function addtoCart(id) {

    if (!localStorage.getItem("firstname")) {
        window.location = "login.html";
        return;
    }

    let existingItem = addedItem.find(item => item.id === id);

    if (existingItem) {

        removeFromCart(id);

    } else {

        let chosenItem = products.find(item => item.id === id);

        addedItem.push({
            ...chosenItem,
            quantity: 1
        });

    }

    updateCart();

}
function updateButton(id) {

    let btn = document.querySelector(`#btn${id}`);

    let exists = addedItem.find(item => item.id === id);

    if (exists) {

        btn.innerHTML = `
            <i class="fas fa-trash-alt"></i>
            Remove from Cart
        `;

        // btn.style.backgroundColor = "#5f1c1b";
          btn.style.backgroundColor = "#a01f1d";
        btn.style.color = "white";

    } else {

        btn.innerHTML = `
            <i class="fas fa-shopping-bag"></i>
            Add to Cart
        `;

        btn.style.backgroundColor = "";
        btn.style.color = "";

    }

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
    products.forEach(item => {
    updateButton(item.id);
});
let totalPrice = addedItem.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
}, 0);

document.querySelector("#cartTotal").innerHTML =
    "$" + totalPrice.toLocaleString("en-US");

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
function removeFromCart(id) {

    addedItem = addedItem.filter(item => item.id !== id);

    updateCart();

}


function toggleWishlist(id) {
 if (!localStorage.getItem("firstname")) {
        window.location = "login.html";
        return;
    }

    let existingItem = wishlist.find(item => item.id === id);

    if (existingItem) {

        wishlist = wishlist.filter(item => item.id !== id);

    } else {

        let chosenItem = products.find(item => item.id === id);

        wishlist.push(chosenItem);

    }

    localStorage.setItem("Wishlist", JSON.stringify(wishlist));

    updateWishlistButtons();

}
function updateWishlistButtons() {

    products.forEach(item => {

        let btn = document.querySelector(`#wish${item.id}`);

        if (!btn) return;

        let exists = wishlist.some(product => product.id === item.id);

        if (exists) {

            btn.innerHTML = `<i class="fas fa-heart text-lg"></i>`;

            btn.style.backgroundColor = "#832826";
            btn.style.color = "white";

        } else {

            btn.innerHTML = `<i class="far fa-heart text-lg"></i>`;

            btn.style.backgroundColor = "white";
            btn.style.color = "#5D1918";

        }

    });

}

updateCart();


let shoppingCartIcon=document.querySelector(".fa-shopping-cart")
let cartProduct=document.querySelector(".cart-items")
shoppingCartIcon.addEventListener("click",openCart)
function openCart(){
  if(cartProductDiv.innerHTML !=""){
    if(cartProduct.style.display=="block"){
      cartProduct.style.display="none"
    }else{
      cartProduct.style.display="block"
    }
  }
}


let searchBox=document.querySelector("#searchBox")
let option=document.querySelector("option:checked")

function searchProducts(){
  const searchType = document.getElementById('searchType').value;
    const searchText = document.getElementById('searchBox').value.toLowerCase();
    
    const filteredProducts = products.filter(product => {
        if (searchType == 'name') {
            return product.title.toLowerCase().includes(searchText);
        } else if (searchType == 'category') {
            return product.category.toLowerCase().includes(searchText);
        }
        return false;
    });
    drawItems(filteredProducts)
}
function home(){
      window.location.href = 'index.html';
}