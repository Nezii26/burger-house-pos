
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
