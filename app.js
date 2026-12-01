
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