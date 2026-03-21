let user = localStorage.getItem("email")

if(!user){
    window.location.href="login.html"
}
document.getElementById("userEmail").innerHTML= user;

let foodSelection = document.getElementById("foodSelection");
let cartSelection = document.getElementById("cartSelection");

function logout() {
    localStorage.removeItem("email");
    window.location.href="login.html" //open login page
}

//_______________________________________________________________________
foodSelection.style.display = "";
cartSelection.style.display = "none";

function showFoodSelection(){
    foodSelection.style.display = "";
    cartSelection.style.display = "none";
}

function showCartSelection(){
    foodSelection.style.display = "none";
    cartSelection.style.display = "";
}

//_______________________________________________________________________
let FOOD_URL= "https://www.themealdb.com/api/json/v1/1/search.php?s=c"

fetch(FOOD_URL)
    .then(response=>response.json())
    .then(data=>{
        displayFood(data.meals);
    })
    .catch(error=> {
        console.log(error)
});

//_______________________________________________________________________
function displayFood(meals) {
    foodSelection.innerHTML = "";

    meals.forEach(meal=> {
        let price = Math.floor(Math.random()*20)+10;
        console.log(price)

       foodSelection.innerHTML +=`
        <div class="bg-white p-4 rounded-lg shadow-md flex flex-col items-center hover:shadow-lg transition">

            <div class="w-full aspect-square mb-2 overflow-hidden flex items-center justify-center">
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}"
                    class="object-cover w-100 h-100 rounded-full" />
            </div>

            <h3 class="text-lg font-semibold text-center">${meal.strMeal}</h3>
            <p class="text-gray-800 text-sm text-center">Price: $${price}</p>
           
            <input type="button" value = "Add To Cart"
                onclick="addToCart('${meal.idMeal}','${meal.strMeal}',${price})"
                class="bg-red-400 text-white py-2 rounded-md hover:bg-red-500 transition-colors duration-300 cursor-pointer w-full mt-2" />
        </div>
    `
    })
}

//_______________________________________________________________________
let cart= [];

function updateCartCount() {
    let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    const cartCountEl = document.getElementById("cartCount");
    if (cartCountEl) {
        cartCountEl.innerHTML = `Cart Items: ${totalItems}`;
    }
}

// Add to cart
function addToCart(mealId, mealName, price) {
    let item = cart.find(c => c.mealId === mealId);

    if (item) {
        item.quantity += 1;
    } else {
        cart.push({ mealId, mealName, price, quantity: 1 });
    }

    updateCartCount();
    updateCart();

    console.log("Cart:", cart);
}

// Render cart
function updateCart() {
    let cartItem = document.getElementById("cartItem");
    cartItem.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        cartItem.innerHTML += `
            <div class="bg-gray-100 rounded-lg shadow p-4 mb-4 flex justify-between items-center">
                
                <div>
                    <h3 class="font-semibold">${item.mealName}</h3>
                    <p>Price: $${item.price}</p></br>
                    <p> Quantity: ${item.quantity}</p>
                </div>

                <div class="flex gap-2">
                    <button onclick="changeQuantity('${item.mealId}', 1)"
                        class="bg-red-500 text-white px-2 rounded">+</button>
                    <button onclick="changeQuantity('${item.mealId}', -1)"
                        class="bg-blue-500 text-white px-2 rounded">-</button>
                </div>

            </div>
        `;

        total += item.price * item.quantity;
    });

    if (cart.length > 0) {
        cartItem.innerHTML += `
            <div class="text-right font-bold text-lg">
                Total: $${total}
            </div>
        `;
    }
}

// Change quantity
function changeQuantity(mealId, change) {
    cart = cart.map(item => {
        if (item.mealId === mealId) {
            item.quantity += change;
        }
        return item;
    }).filter(item => item.quantity > 0);

    updateCart();
    updateCartCount();
}

// Checkout
function checkOut() {
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    alert("Order placed!");

    cart = [];
    updateCart();
    updateCartCount();
}

//_________________________________________________________
document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("searchInput");

    if (searchInput) {
        searchInput.addEventListener("input", function () {
            const searchValue = searchInput.value.toLowerCase();

            const filteredMeals = allMeals.filter(meal =>
                meal.strMeal.toLowerCase().includes(searchValue)
            );

            displayFood(filteredMeals);
        });
    }

});