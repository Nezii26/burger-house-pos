/* Login */

function login() {
    let userName = document.getElementById("username").value;
    let passWord = document.getElementById("password").value;

    if (userName === "Admin1" && passWord === "1234admin*") {

        Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Login Successful!",
            showConfirmButton: false,
            timer: 1500
        }).then(() => {
            window.location.assign("home.html");
        });

    } else {
        Swal.fire({
            icon: "error",
            title: "Login Failed!",
            text: "Invalid Username or Password"
        });
    }
}

/* Cart */

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}


// Add to cart

function billCalculate(getitem) {

    let card = getitem.closest(".card");
    let name = card.querySelector(".item-name").innerText;
    let itemId = card.querySelector(".item-id").innerText;
    let price = Number(card.querySelector(".price").innerText);
    let cart = getCart();
    let existingItem = cart.find(item => item.id === itemId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: itemId,
            name: name,
            price: price,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateDashboard();

    alert(name + " Added to Cart!");
}


/* ===========Dashboard ================= */

function updateDashboard() {

    let itemCount = document.querySelectorAll(".cards .card").length;

    let customers = JSON.parse(localStorage.getItem("customers")) || [];
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    let cart = getCart();

    let cartCount = cart.reduce(function (sum, item) {
        return sum + Number(item.quantity);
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


/* ===========Item Manage================================================= */

// Get item

function getItems() {

    let items = JSON.parse(localStorage.getItem("items"));

    if (items === null) {
        items = [];
        localStorage.setItem("items", JSON.stringify(items));
    }

    return items;
}


// Save item

function saveItem() {

    let id = document.getElementById("itemId").value.trim();
    let name = document.getElementById("newItemName").value.trim();
    let category = document.getElementById("itemCategory").value;
    let priceValue = document.getElementById("itemPrice").value;
    let price = Number(priceValue);

    if (
        id === "" ||
        name === "" ||
        category === "" ||
        priceValue === "" ||
        !Number.isFinite(price) ||
        price <= 0
    ) {
       
        Swal.fire({
            position: "top-end",
            icon: "warning",
            title: "Please fill all fields correctly",
            showConfirmButton: false,
            timer: 1500
        });
        return;
    }

    let items = getItems();
    let exists = items.some(function (item) {
        return item.id.toLowerCase() === id.toLowerCase();
    });

    if (exists) {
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


// Display item in table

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
                        onclick="deleteItem(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}


// Delete item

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


// clear item form

function clearItem() {

    document.getElementById("itemId").value = "";
    document.getElementById("newItemName").value = "";
    document.getElementById("itemCategory").value = "";
    document.getElementById("itemPrice").value = "";
}


/* =============Home menu display=========================================== */

function displayMenu() {

    let items = getItems();
    let categories = ["Burger", "Drinks", "Fries"];

    categories.forEach(function (category) {

        let section = document.getElementById(category + "Menu");
        if (!section) return;

        // Clear only the dynamic container
        section.innerHTML = "";

        let categoryItems = items.filter(function (item) {
            return item.category === category;
        });

        categoryItems.forEach(function (item) {

            let card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <img src="${item.image}"
                     class="card-img-top"
                     alt="${item.name}">

                <div class="card-body">

                    <h4 class="item-name">${item.name}</h4>

                    <p>
                        Item ID:
                        <span class="item-id">${item.id}</span>
                    </p>

                    <h5>
                        Rs.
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


/* ========Customer Manage============================================= */

// Get customer

function getCustomers() {

    let customers = JSON.parse(localStorage.getItem("customers"));
    if (customers === null) {
        customers = [];
        localStorage.setItem("customers", JSON.stringify(customers));
    }
    return customers;
}


// Save Customer

function saveCustomer() {

    let id = document.getElementById("cusId").value.trim();
    let name = document.getElementById("cusName").value.trim();
    let phone = document.getElementById("cusPhone").value.trim();
    let address = document.getElementById("cusAddress").value.trim();

    if (id === "" || name === "" || phone === "" || address === "") {
       Swal.fire({
            position: "top-end",
            icon: "warning",
            title: "Please fill all fields correctly",
            showConfirmButton: false,
            timer: 1500
        });
        return;
    }
    let customers = getCustomers();
    let exists = customers.some(function (customer) {
        return customer.id.toLowerCase() === id.toLowerCase();
    });

    if (exists) {
       
        Swal.fire({
            position: "top-end",
            icon: "warning",
            title: "Customer ID already exists!",
            showConfirmButton: false,
            timer: 1500
        });
        return;
    }

    let customer = {
        id: id,
        name: name,
        phone: phone,
        address: address
    };

    customers.push(customer);

    localStorage.setItem("customers", JSON.stringify(customers));
    alert("Customer Added Successfully!");

    clearCustomer();
    displayCustomers();
    updateDashboard();
}


// Display customer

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


// Delete customer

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


// Clear customer form

function clearCustomer() {

    document.getElementById("cusId").value = "";
    document.getElementById("cusName").value = "";
    document.getElementById("cusPhone").value = "";
    document.getElementById("cusAddress").value = "";
}


/* =======Bill Manage ========================================== */

// Load customer to dropdown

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


// Customer details

function updateCustomerDetails() {

    let selectedId = document.getElementById("billCustomer").value;

    let name = document.getElementById("billCustomerName");
    let type = document.getElementById("billCustomerType");
    let discount = document.getElementById("billDiscountRate");

    if (!name || !type || !discount) return;

    if (selectedId === "") {

        name.innerText = "-";
        type.innerText = "-";
        discount.innerText = "0%";

    } else if (selectedId === "regular") {

        name.innerText = "Regular Customer";
        type.innerText = "Regular";
        discount.innerText = "0%";

    } else {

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


// Display bill items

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


// Delete item from bill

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


// Calculate Bill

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

    let subtotalElement = document.getElementById("billSubtotal");
    let discountElement = document.getElementById("billDiscount");
    let grandTotalElement = document.getElementById("billGrandTotal");

    if (subtotalElement) {
        subtotalElement.innerText = "Rs. " + subtotal.toFixed(2);
    }

    if (discountElement) {
        discountElement.innerText = "Rs. " + discount.toFixed(2);
    }

    if (grandTotalElement) {
        grandTotalElement.innerText = "Rs. " + grandTotal.toFixed(2);
    }

    calculateBalance();
}


// Calculate balance

function calculateBalance() {

    let totalElement = document.getElementById("billGrandTotal");
    let cashElement = document.getElementById("cashReceived");
    let balanceElement = document.getElementById("billBalance");

    if (!totalElement || !cashElement || !balanceElement) return;

    let total = Number(totalElement.innerText.replace("Rs.", "").trim());
    let cash = Number(cashElement.value);
    let balance = cash - total;
    balanceElement.value = "Rs. " + Math.max(0, balance).toFixed(2);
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

    let cashInput = document.getElementById("cashReceived");
    let cash = Number(cashInput.value);
    if (cashInput.value.trim() === "" || !Number.isFinite(cash) || cash <= 0) {
        
         Swal.fire({
            position: "top-end",
            icon: "question",
            title: "Please enter cash received!",
            showConfirmButton: false,
            timer: 1500
        });
        return;
    }


    // Calculate total

    let subtotal = 0;

    cart.forEach(function (item) {
        subtotal += Number(item.price) * Number(item.quantity);
    });

    let discount = subtotal * discountRate / 100;
    let grandTotal = subtotal - discount;


    // Check payment

    if (cash < grandTotal) {
        alert("Insufficient Payment!");
        return;
    }
    let balance = cash - grandTotal;


    //get existing orders

    let orders = JSON.parse(localStorage.getItem("orders")) || [];


    // Create order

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


    // Save order

    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    // Clear cart

    localStorage.setItem("cart", JSON.stringify([]));
   
     Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Order Submitted Successfully!",
            showConfirmButton: false,
            timer: 1500
        });

    // Reset bill form

    document.getElementById("cashReceived").value = "";
    document.getElementById("billBalance").value = "Rs. 0.00";
    document.getElementById("billCustomer").value = "";

    updateCustomerDetails();

    displayBill();
    updateDashboard();
}


/*==========order Manage=====================================================*/

// Display Orders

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
                <td>Rs. ${Number(order.subtotal).toFixed(2)}</td>
                <td>${order.discountRate}%</td>
                <td>Rs. ${Number(order.grandTotal).toFixed(2)}</td>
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


// View Order Details

function viewOrder(index) {

    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    let order = orders[index];
    if (!order) return;
    let details = document.getElementById("orderDetails");
    if (!details) return;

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
        <p>Subtotal: Rs. ${Number(order.subtotal).toFixed(2)}</p>
        <p>
            Discount: ${order.discountRate}%
            (Rs. ${Number(order.discount).toFixed(2)})
        </p>
        <h4>Grand Total: Rs. ${Number(order.grandTotal).toFixed(2)}</h4>
        <p>Cash Received: Rs. ${Number(order.cashReceived || 0).toFixed(2)}</p>
        <p>Balance: Rs. ${Number(order.balance || 0).toFixed(2)}</p>
    `;

    details.innerHTML = html;
}


// Delete orders

function deleteOrder(index) {

    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    if (!confirm("Do you want to delete this order?")) {
        return;
    }

    orders.splice(index, 1);
    localStorage.setItem("orders", JSON.stringify(orders));

    displayOrders();

    let details = document.getElementById("orderDetails");
    if (details) {
        details.innerHTML = "<p>Select an order to view its items.</p>";
    }
    updateDashboard();
}


/* page loads */

// Item page
if (document.getElementById("itemTable")) {
    displayItems();
}

// Home page
if (
    document.getElementById("BurgerMenu") ||
    document.getElementById("DrinksMenu") ||
    document.getElementById("FriesMenu")) {
    displayMenu();
}

// Customer page
if (document.getElementById("customerTable")) {
    displayCustomers();
}

// Bill page
if (document.getElementById("billItems")) {
    loadBillCustomers();
    displayBill();
}

//order page
if (document.getElementById("orderTable")) {
    displayOrders();
}
updateDashboard();
