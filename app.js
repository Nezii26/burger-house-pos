
function login(){

    let userName = document.getElementById("username").value;
    let passWord = document.getElementById("password").value;

    console.log(userName);
    console.log(passWord);
    
    if(userName === "Admin1" && passWord === "1234admin*"){
        window.location.assign("home.html");
        console.log("Login successful!");
        
    }else{
        console.log("retry");
        
    }


}

function billCalculate(getitem){
    let card = getitem.closest(".card");

    let name = card.querySelector(".item-name").innerText;
    let itemId = card.querySelector(".item-id").innerText;
    let price = Number(card.querySelector(".price").innerText);

    console.log(name);
    console.log(itemId);
    console.log(price);
    
    
}

function login(){

    let userName = document.getElementById("username").value;
    let passWord = document.getElementById("password").value;

    if(userName === "Admin1" && passWord === "1234admin*"){
        window.location.assign("home.html");
        console.log("Login successful!");

    }else{
        alert("Invalid Username or Password");
    }
}


// Add to Cart

function billCalculate(getitem){

    let card = getitem.closest(".card");

    let name = card.querySelector(".item-name").innerText;
    let itemId = card.querySelector(".item-id").innerText;
    let price = Number(card.querySelector(".price").innerText);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existingItem = cart.find(item => item.id === itemId);

    if(existingItem){

        existingItem.quantity++;

    }else{

        let item = {
            id: itemId,
            name: name,
            price: price,
            quantity: 1
        };

        cart.push(item);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateDashboard();

    alert(name + " Added to Cart!");

}


// Dashboard Count

function updateDashboard(){

    let itemCount = document.querySelectorAll(".cards .card").length;

    let customers = JSON.parse(localStorage.getItem("customers")) || [];

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartCount = cart.reduce((sum, item) => {
        return sum + item.quantity;
    }, 0);


    if(document.getElementById("itemCount")){
        document.getElementById("itemCount").innerText = itemCount;
    }

    if(document.getElementById("customerCount")){
        document.getElementById("customerCount").innerText = customers.length;
    }

    if(document.getElementById("orderCount")){
        document.getElementById("orderCount").innerText = orders.length;
    }

    if(document.getElementById("cartCount")){
        document.getElementById("cartCount").innerText = cartCount;
    }

}


// Run when page loads

updateDashboard();



/* ================= DEFAULT ITEMS ================= */

let defaultItems = [
    {id:"B001", name:"Classic Cheese Burger", category:"Burger", price:1290, image:"img/B001.jpg"},
    {id:"B002", name:"Spicy Jalapeno Smash", category:"Burger", price:1150, image:"img/B002.jpg"},
    {id:"B003", name:"Smoky BBQ Bacon", category:"Burger", price:1450, image:"img/B003.jpg"},
    {id:"B004", name:"Truffle Mushroom Swiss", category:"Burger", price:1800, image:"img/B004.jpg"},
    {id:"B005", name:"Crispy Buffalo Chicken", category:"Burger", price:2350, image:"img/B005.jpg"},
    {id:"B006", name:"Hawaiian Teriyaki", category:"Burger", price:1650, image:"img/B006.jpg"},
    {id:"B007", name:"Mediterranean Falafel", category:"Burger", price:1700, image:"img/B007.jpg"},

    {id:"D001", name:"Cola", category:"Drinks", price:500, image:"img/D001.jpg"},
    {id:"D002", name:"Ice Tea", category:"Drinks", price:450, image:"img/D002.jpg"},
    {id:"D003", name:"Hot Tea", category:"Drinks", price:350, image:"img/D003.jpg"},
    {id:"D004", name:"Lemon Juice", category:"Drinks", price:450, image:"img/D004.jpg"},
    {id:"D005", name:"Water Bottle", category:"Drinks", price:500, image:"img/D005.jpg"},

    {id:"F001", name:"Peri-Peri Fries", category:"Fries", price:1200, image:"img/F001.jpg"},
    {id:"F002", name:"Loaded Cheese Fries", category:"Fries", price:1500, image:"img/F002.jpg"},
    {id:"F003", name:"Classic French Fries", category:"Fries", price:950, image:"img/F003.jpg"}
];


/* ================= GET ITEMS ================= */

function getItems() {

    let items = JSON.parse(localStorage.getItem("items"));

    if (items === null) {
        items = defaultItems;
        localStorage.setItem("items", JSON.stringify(items));
    }

    return items;
}


/* ================= SAVE ITEM ================= */

function saveItem() {

    let id = document.getElementById("itemId").value.trim();
    let name = document.getElementById("newItemName").value.trim();
    let category = document.getElementById("itemCategory").value;
    let priceValue = document.getElementById("itemPrice").value;
    let price = Number(priceValue);

    if (id === "" || name === "" || category === "" ||
        priceValue === "" || !Number.isFinite(price) || price <= 0) {

        alert("Please fill all fields correctly");
        return;
    }

    let items = getItems();

    if (items.some(item => item.id.toLowerCase() === id.toLowerCase())) {
        alert("Item ID already exists");
        return;
    }

    let image = "";

    if (category === "Burger") {
        image = "img/default-burger.jpg";
    } else if (category === "Drinks") {
        image = "img/default-drink.jpg";
    } else if (category === "Fries") {
        image = "img/default-fries.jpg";
    }

    let item = {
        id: id,
        name: name,
        category: category,
        price: price,
        image: image
    };

    items.push(item);

    localStorage.setItem("items", JSON.stringify(items));

    alert("Item Added Successfully!");

    clearItem();
    displayItems();
    updateDashboard();
}


/* ================= DISPLAY ITEMS ================= */

function displayItems() {

    let items = getItems();
    let table = document.getElementById("itemTable");

    if (!table) return;

    table.innerHTML = "";

    items.forEach(function(item, index) {

        table.innerHTML += `
            <tr>
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>${item.category}</td>
                <td>Rs. ${Number(item.price).toFixed(2)}</td>
                <td>
                    <button class="delete-btn"
                        onclick="deleteItem(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}


/* ================= DELETE ITEM ================= */

function deleteItem(index) {

    let items = getItems();

    if (!confirm("Do you want to delete this item?")) {
        return;
    }

    items.splice(index, 1);

    localStorage.setItem("items", JSON.stringify(items));

    displayItems();
    updateDashboard();
}


/* ================= CLEAR ITEM FORM ================= */

function clearItem() {

    document.getElementById("itemId").value = "";
    document.getElementById("newItemName").value = "";
    document.getElementById("itemCategory").value = "";
    document.getElementById("itemPrice").value = "";
}


/* ================= MENU DISPLAY ================= */

function displayMenu() {

    let items = getItems();

    let categories = ["Burger", "Drinks", "Fries"];

    categories.forEach(function(category) {

        let section = document.getElementById(category + "Menu");

        if (!section) return;

        section.innerHTML = "";

        let categoryItems = items.filter(function(item) {
            return item.category === category;
        });

        categoryItems.forEach(function(item) {

            let card = document.createElement("div");

            card.className = "card";

            let image = item.image || "img/default-burger.jpg";

            card.innerHTML = `
                <img src="${image}" class="card-img-top"
                    alt="${item.name}"
                    onerror="this.src='img/default-burger.jpg'">

                <div class="card-body">
                    <h4 class="item-name">${item.name}</h4>

                    <p>Item ID: <span class="item-id">${item.id}</span></p>

                    <h5>Rs. <span class="price">${Number(item.price).toFixed(2)}</span></h5>

                    <button class="cart-btn"
                        onclick="billCalculate(this)">Add to Cart</button>
                </div>
            `;

            section.appendChild(card);
        });
    });
}


/* ================= PAGE LOAD ================= */

displayItems();
displayMenu();
updateDashboard();
