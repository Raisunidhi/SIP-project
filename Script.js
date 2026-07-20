// Browse Button

document.getElementById("browse").onclick=function(){

alert("Opening Auctions...");

}

// Sell Button

document.getElementById("sell").onclick=function(){

alert("Please Login to Sell Your Product.");

}

// Register Button

document.querySelector(".register").onclick=function(){

alert("Redirecting to Registration Page");

window.location="register.html";

}

// Navigation Links

let links=document.querySelectorAll(".nav-links a");

links.forEach(function(link){

link.addEventListener("click",function(e){

e.preventDefault();

alert(this.innerText+" Page Coming Soon");

});

});

// Welcome Message

window.onload=function(){

console.log("Welcome to BidZone");

}