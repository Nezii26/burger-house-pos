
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

/* ================= CUSTOMER MANAGEMENT ================= */

// GET CUSTOMERS

function getCustomers() {

    let customers = JSON.parse(localStorage.getItem("customers"));

    if (customers === null) {
        customers = [];
        localStorage.setItem("customers", JSON.stringify(customers));
    }

    return customers;
}


// SAVE CUSTOMER

function saveCustomer() {

    let id = document.getElementById("cusId").value.trim();
    let name = document.getElementById("cusName").value.trim();
    let phone = document.getElementById("cusPhone").value.trim();
    let address = document.getElementById("cusAddress").value.trim();

    // Validation

    if (id === "" || name === "" || phone === "" || address === "") {

        alert("Please fill all fields!");
        return;
    }

    let customers = getCustomers();

    // Check duplicate ID

    let exists = customers.some(function(customer) {
        return customer.id.toLowerCase() === id.toLowerCase();
    });

    if (exists) {

        alert("Customer ID already exists!");
        return;
    }

    // Create customer object

    let customer = {
        id: id,
        name: name,
        phone: phone,
        address: address
    };

    // Add customer

    customers.push(customer);

    localStorage.setItem("customers", JSON.stringify(customers));

    alert("Customer Added Successfully!");

    clearCustomer();

    displayCustomers();

    updateDashboard();
}


// DISPLAY CUSTOMERS

function displayCustomers() {

    let customers = getCustomers();

    let table = document.getElementById("customerTable");

    if (!table) return;

    table.innerHTML = "";

    customers.forEach(function(customer, index) {

        table.innerHTML += `
            <tr>

                <td>${customer.id}</td>

                <td>${customer.name}</td>

                <td>${customer.phone}</td>

                <td>${customer.address}</td>

                <td>
                    <button class="delete-btn"
                        onclick="deleteCustomer(${index})">
                        Delete
                    </button>
                </td>

            </tr>
        `;
    });
}


// DELETE CUSTOMER

function deleteCustomer(index) {

    let customers = getCustomers();

    if (!confirm("Do you want to delete this customer?")) {
        return;
    }

    customers.splice(index, 1);

    localStorage.setItem("customers", JSON.stringify(customers));

    displayCustomers();

    updateDashboard();
}


// CLEAR CUSTOMER FORM

function clearCustomer() {

    document.getElementById("cusId").value = "";
    document.getElementById("cusName").value = "";
    document.getElementById("cusPhone").value = "";
    document.getElementById("cusAddress").value = "";

}


// CUSTOMER PAGE LOAD

if (document.getElementById("customerTable")) {

    displayCustomers();

}
