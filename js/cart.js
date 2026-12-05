let productsInCart=JSON.parse(localStorage.getItem("ProductsInCart"))

let allProducts=document.querySelector(".products")





if(productsInCart){
    
    drawCartProducts(productsInCart)
}
function drawCartProducts(productsInCart){
    let y=productsInCart.map((item)=>{
        return ` <div class="item w-full h-full flex flex-col rounded-xl shadow-xl overflow-hidden
            hover:shadow-2xl group">

    <div class="relative h-[220px] shrink-0 overflow-hidden">

        <div class="w-full h-full bg-cover bg-center
                    group-hover:scale-110 transition-all duration-500"
            style="background-image: url('${item.image}')">
        </div>

    </div>

    <div class="px-5 py-4 text-center flex flex-col flex-1 gap-2">

        <h3 class="text-lg font-bold text-[#8b4513]">
            ${item.title}
        </h3>

        <p class="text-sm text-[#5a8047] uppercase">
            ${item.category}
        </p>

        <hr class="border-[#97744a] border-[1.5px] w-12 mx-auto mb-3">

        <p class="text-lg font-semibold text-[#5D1918]">
            $${item.price.toLocaleString("en-US")}
        </p>

        <div class="flex gap-3 mt-auto pt-3">

            <button onclick="removeFromCart(${item.id})"
                class="w-full bg-[#a01f1d] text-white py-3
                rounded-md font-semibold text-sm
               transition-all duration-300
                flex items-center justify-center gap-2">

                <i class="fas fa-trash-alt"></i>
                Remove From Cart

            </button>

        </div>

    </div>
</div>
        
                `

    }).join("")
    allProducts.innerHTML=y
}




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

updateCart()


let favProdsDiv  =document.querySelector("#favorite-items")
let favItems =JSON.parse(localStorage.getItem("Wishlist"))
function drawFavItems(favItems){
    let x=favItems.map((item)=>{
        return `<div class="item w-full h-full flex flex-col rounded-xl shadow-xl overflow-hidden
            hover:shadow-2xl group">

                    <div class="relative h-[220px] shrink-0 overflow-hidden">

                        <div class="w-full h-full bg-cover bg-center
                    group-hover:scale-110 transition-all duration-500" style="background-image: url('${item.image}')">
                        </div>

                    </div>

                    <div class="px-5 py-4 text-center flex flex-col flex-1 gap-2">

                        <h3 class="text-lg font-bold text-[#8b4513]">
                            ${item.title}
                        </h3>

                        <p class="text-sm text-[#5a8047] uppercase">
                            ${item.category}
                        </p>

                        <hr class="border-[#97744a] border-[1.5px] w-12 mx-auto mb-3">

                        <p class="text-lg font-semibold text-[#5D1918]">
                            $${item.price}
                        </p>

                        <div class="text-center">

                            <button onclick="toggleWishlist(${item.id})" id="wish${item.id}" class="mx-auto w-[40px] h-[40px] rounded-full shadow-md
    text-white bg-[#832826]
    hover:bg-[#832826] hover:text-white
    transition-all duration-300">

                                <i class="far fa-heart text-lg"></i>

                            </button>

                        </div>

                    </div>
                </div>`
    }).join("")
    favProdsDiv.innerHTML=x
    
    
}

let wishlist=JSON.parse(localStorage.getItem("Wishlist"))
function toggleWishlist(id) {

    let existingItem = wishlist.find(item => item.id === id);

    if (existingItem) {

        wishlist = wishlist.filter(item => item.id !== id);
        
        drawFavItems(wishlist)
    }
    localStorage.setItem("Wishlist", JSON.stringify(wishlist));

   
}
drawFavItems(favItems)




function home(){
      window.location.href = 'index.html';
}