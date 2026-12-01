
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