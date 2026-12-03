
function login() {

    let userName = document.getElementById("username").value;
    let passWord = document.getElementById("password").value;

    console.log(userName);
    console.log(passWord);

    if (userName === "Admin1" && passWord === "1234admin*") {
        window.location.assign("home.html");
        console.log("Login successful!");

    } else {
        console.log("retry");

    }


}

function billCalculate(getitem) {
    let card = getitem.closest(".card");

    let name = card.querySelector(".item-name").innerText;
    let itemId = card.querySelector(".item-id").innerText;
    let price = Number(card.querySelector(".price").innerText);

    console.log(name);
    console.log(itemId);
    console.log(price);


}

function login() {

    let userName = document.getElementById("username").value;
    let passWord = document.getElementById("password").value;

    if (userName === "Admin1" && passWord === "1234admin*") {
        window.location.assign("home.html");
        console.log("Login successful!");

    } else {
        alert("Invalid Username or Password");
    }
}


// Add to Cart

function billCalculate(getitem) {

    let card = getitem.closest(".card");

    let name = card.querySelector(".item-name").innerText;
    let itemId = card.querySelector(".item-id").innerText;
    let price = Number(card.querySelector(".price").innerText);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existingItem = cart.find(item => item.id === itemId);

    if (existingItem) {

        existingItem.quantity++;

    } else {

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

function updateDashboard() {

    let itemCount = document.querySelectorAll(".cards .card").length;

    let customers = JSON.parse(localStorage.getItem("customers")) || [];

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartCount = cart.reduce((sum, item) => {
        return sum + item.quantity;
    }, 0);


    if (document.getElementById("itemCount")) {
        document.getElementById("itemCount").innerText = itemCount;
    }

    if (document.getElementById("customerCount")) {
        document.getElementById("customerCount").innerText = customers.length;
    }

    if (document.getElementById("orderCount")) {
        document.getElementById("orderCount").innerText = orders.length;
    }

    if (document.getElementById("cartCount")) {
        document.getElementById("cartCount").innerText = cartCount;
    }

}


// Run when page loads

updateDashboard();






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

    items.forEach(function (item, index) {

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


/* ================= MENU DISPLAY ================= */

function displayMenu() {

    let items = getItems();

    let categories = ["Burger", "Drinks", "Fries"];

    // Get default item IDs
    let defaultIds = defaultItems.map(function(item) {
        return item.id;
    });

    // Only get newly added items
    let newItems = items.filter(function(item) {
        return !defaultIds.includes(item.id);
    });

    categories.forEach(function(category) {

        let section = document.getElementById(category + "Menu");

        if (!section) return;

        section.innerHTML = "";

        let categoryItems = newItems.filter(function(item) {
            return item.category === category;
        });

        categoryItems.forEach(function(item) {

            let card = document.createElement("div");

            card.className = "card";

            let image = item.image || "img/default-burger.jpg";

            card.innerHTML = `
                <img src="${image}"
                     class="card-img-top"
                     alt="${item.name}"
                     onerror="this.src='img/default-burger.jpg'">

                <div class="card-body">

                    <h4 class="item-name">${item.name}</h4>

                    <p>Item ID:
                        <span class="item-id">${item.id}</span>
                    </p>

                    <h5>Rs.
                        <span class="price">${Number(item.price).toFixed(2)}</span>
                    </h5>

                    <button class="cart-btn"
                        onclick="billCalculate(this)">
                        Add to Cart
                    </button>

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

    let exists = customers.some(function (customer) {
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

    customers.forEach(function (customer, index) {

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

/* ================= BILL MANAGEMENT ================= */

// GET CART

function getCart() {

    return JSON.parse(localStorage.getItem("cart")) || [];

}


// LOAD CUSTOMERS TO DROPDOWN

function loadBillCustomers() {

    let customers = getCustomers();

    let select = document.getElementById("billCustomer");

    if (!select) return;

    select.innerHTML = `
        <option value="">Select Customer</option>
        <option value="regular">Regular Customer</option>
    `;

    customers.forEach(function (customer) {

        select.innerHTML += `
            <option value="${customer.id}">
                ${customer.name} (${customer.id})
            </option>
        `;

    });

}


// CUSTOMER DETAILS

function updateCustomerDetails() {

    let selectedId = document.getElementById("billCustomer").value;

    let name = document.getElementById("billCustomerName");
    let type = document.getElementById("billCustomerType");
    let discount = document.getElementById("billDiscountRate");

    if (selectedId === "") {

        name.innerText = "-";
        type.innerText = "-";
        discount.innerText = "0%";

    }
    else if (selectedId === "regular") {

        name.innerText = "Regular Customer";
        type.innerText = "Regular";
        discount.innerText = "0%";

    }
    else {

        let customers = getCustomers();

        let customer = customers.find(function (c) {
            return c.id === selectedId;
        });

        if (customer) {

            name.innerText = customer.name;
            type.innerText = "Registered Customer";
            discount.innerText = "5%";

        }

    }

    displayBill();
}


// DISPLAY BILL ITEMS

function displayBill() {

    let cart = getCart();

    let table = document.getElementById("billItems");

    if (!table) return;

    table.innerHTML = "";

    cart.forEach(function (item, index) {

        let total = Number(item.price) * Number(item.quantity);

        table.innerHTML += `
            <tr>

                <td>${item.id}</td>

                <td>${item.name}</td>

                <td>Rs. ${Number(item.price).toFixed(2)}</td>

                <td>${item.quantity}</td>

                <td>Rs. ${total.toFixed(2)}</td>

                <td>
                    <button class="delete-btn"
                        onclick="deleteBillItem(${index})">
                        Delete
                    </button>
                </td>

            </tr>
        `;

    });

    calculateBill();

}


// DELETE ITEM FROM BILL

function deleteBillItem(index) {

    let cart = getCart();

    if (!confirm("Do you want to remove this item?")) {
        return;
    }

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayBill();
    updateDashboard();

}


// CALCULATE BILL
function calculateBill() {

    let cart = getCart();

    let subtotal = 0;

    cart.forEach(function (item) {
        subtotal += Number(item.price) * Number(item.quantity);
    });

    let selectedId = document.getElementById("billCustomer")
        ? document.getElementById("billCustomer").value
        : "";

    let discountRate = 0;

    if (selectedId !== "" && selectedId !== "regular") {
        discountRate = 5;
    }

    let discount = subtotal * discountRate / 100;

    let grandTotal = subtotal - discount;

    document.getElementById("billSubtotal").innerText =
        "Rs. " + subtotal.toFixed(2);

    document.getElementById("billDiscount").innerText =
        "Rs. " + discount.toFixed(2);

    document.getElementById("billGrandTotal").innerText =
        "Rs. " + grandTotal.toFixed(2);

    calculateBalance();
}

function calculateBalance() {

    let totalText = document.getElementById("billGrandTotal").innerText;

    let total = Number(totalText.replace("Rs.", "").trim());

    let cash = Number(document.getElementById("cashReceived").value);

    let balance = cash - total;

    document.getElementById("billBalance").value =
        "Rs. " + Math.max(0, balance).toFixed(2);

}


// SUBMIT ORDER

function submitOrder() {

    let cart = getCart();

    let selectedId = document.getElementById("billCustomer").value;

    if (cart.length === 0) {

        alert("Your cart is empty!");
        return;

    }

    if (selectedId === "") {

        alert("Please select a customer!");
        return;

    }

    let customerName = "";
    let customerType = "";
    let discountRate = 0;
    let customerId = "";

    if (selectedId === "regular") {

        customerName = "Regular Customer";
        customerType = "Regular";
        customerId = "N/A";

    } else {

        let customers = getCustomers();

        let customer = customers.find(function (c) {
            return c.id === selectedId;
        });

        if (!customer) {

            alert("Selected customer was not found!");
            loadBillCustomers();
            return;

        }

        customerName = customer.name;
        customerType = "Registered Customer";
        customerId = customer.id;
        discountRate = 5;

    }

    let cash = Number(document.getElementById("cashReceived").value);

    if (document.getElementById("cashReceived").value === "" || cash <= 0) {
        alert("Please enter cash received!");
        return;
    }


    // CALCULATE TOTAL

    let subtotal = 0;

    cart.forEach(function (item) {

        subtotal += Number(item.price) * Number(item.quantity);

    });

    let discount = subtotal * discountRate / 100;

    let grandTotal = subtotal - discount;

    if (cash < grandTotal) {
        alert("Insufficient Payment!");
        return;
    }

    let balance = cash - grandTotal;


    // GET EXISTING ORDERS

    let orders = JSON.parse(localStorage.getItem("orders")) || [];


    // CREATE ORDER

    let order = {

        orderId: "O" + String(Date.now()),

        customerId: customerId,

        customerName: customerName,

        customerType: customerType,

        items: cart,

        subtotal: subtotal,

        discountRate: discountRate,

        discount: discount,

        grandTotal: grandTotal,
        cashReceived: cash,
        balance: balance,

        date: new Date().toLocaleString()

    };


    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));


    // CLEAR CART

    localStorage.setItem("cart", JSON.stringify([]));


    alert("Order Submitted Successfully!");

    document.getElementById("cashReceived").value = "";
    document.getElementById("billBalance").value = "Rs. 0.00";

    // Refresh Bill Page

    document.getElementById("billCustomer").value = "";

    updateCustomerDetails();

    displayBill();

    updateDashboard();

}


// BILL PAGE LOAD

if (document.getElementById("billItems")) {

    loadBillCustomers();

    displayBill();

}

/* ================= ORDER MANAGEMENT ================= */

// DISPLAY ORDERS

function displayOrders() {

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    let table = document.getElementById("orderTable");

    if (!table) return;

    table.innerHTML = "";

    orders.forEach(function (order, index) {

        table.innerHTML += `
            <tr>

                <td>${order.orderId}</td>

                <td>${order.customerName}</td>

                <td>${order.customerType}</td>

                <td>Rs. ${order.subtotal.toFixed(2)}</td>

                <td>${order.discountRate}%</td>

                <td>Rs. ${order.grandTotal.toFixed(2)}</td>

                <td>${order.date}</td>

                <td>

                    <button class="btn btn-sm btn-primary"
                        onclick="viewOrder(${index})">
                        View
                    </button>

                    <button class="delete-btn"
                        onclick="deleteOrder(${index})">
                        Delete
                    </button>

                </td>

            </tr>
        `;

    });

}


// VIEW ORDER DETAILS

function viewOrder(index) {

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    let order = orders[index];

    if (!order) return;

    let details = document.getElementById("orderDetails");

    let html = `
        <h5>Order ID: ${order.orderId}</h5>

        <p>Customer: ${order.customerName}</p>

        <p>Customer Type: ${order.customerType}</p>

        <p>Date: ${order.date}</p>

        <hr>

        <h5>Items</h5>

        <div class="table-responsive">

            <table class="table">

                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Price</th>
                        <th>Qty</th>
                        <th>Total</th>
                    </tr>
                </thead>

                <tbody>
    `;

    order.items.forEach(function (item) {

        let total = Number(item.price) * Number(item.quantity);

        html += `
            <tr>
                <td>${item.name}</td>
                <td>Rs. ${Number(item.price).toFixed(2)}</td>
                <td>${item.quantity}</td>
                <td>Rs. ${total.toFixed(2)}</td>
            </tr>
        `;

    });

    html += `
                </tbody>

            </table>

        </div>

        <hr>

        <p>Subtotal: Rs. ${order.subtotal.toFixed(2)}</p>

        <p>Discount: ${order.discountRate}% 
        (Rs. ${order.discount.toFixed(2)})</p>

        <h4>Grand Total: Rs. ${order.grandTotal.toFixed(2)}</h4>
        <p>Cash Received: Rs. ${Number(order.cashReceived || 0).toFixed(2)}</p>

        <p>Balance: Rs. ${Number(order.balance || 0).toFixed(2)}</p>
    `;

    details.innerHTML = html;

}


// DELETE ORDER

function deleteOrder(index) {

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    if (!confirm("Do you want to delete this order?")) {
        return;
    }

    orders.splice(index, 1);

    localStorage.setItem("orders", JSON.stringify(orders));

    displayOrders();

    document.getElementById("orderDetails").innerHTML =
        "<p>Select an order to view its items.</p>";

    updateDashboard();

}


// ORDER PAGE LOAD

if (document.getElementById("orderTable")) {

    displayOrders();

}
