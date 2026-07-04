/*=========================================
        LUXE CHARM
        SCRIPT.JS PART 1
==========================================*/


/*=========================
        VARIABLES
==========================*/

let cart = 0;
let wishlist = 0;


/*=========================
      GET ELEMENTS
==========================*/

const cartCount = document.getElementById("cart-count");

const cartButtons = document.querySelectorAll(".cart-btn");

const heartButtons = document.querySelectorAll(".fa-heart");

const searchBox = document.getElementById("search");

const products = document.querySelectorAll(".product-card");

const header = document.querySelector("header");


/*=========================
      ADD TO CART
==========================*/

cartButtons.forEach(function(button){

button.addEventListener("click",function(){

cart++;

cartCount.innerHTML = cart;

showToast("Item Added To Cart");

});

});


/*=========================
      WISHLIST
==========================*/

heartButtons.forEach(function(icon){

icon.addEventListener("click",function(){

if(icon.classList.contains("active")){

icon.classList.remove("active");

icon.style.color="";

wishlist--;

}

else{

icon.classList.add("active");

icon.style.color="#ff4b7d";

wishlist++;

}

});

});


/*=========================
      SEARCH PRODUCTS
==========================*/

if(searchBox){

searchBox.addEventListener("keyup",function(){

const value = searchBox.value.toLowerCase();

products.forEach(function(product){

const title = product.querySelector("h3").innerHTML.toLowerCase();

if(title.indexOf(value)>-1){

product.style.display="block";

}

else{

product.style.display="none";

}

});

});

}


/*=========================
      HEADER SHADOW
==========================*/

window.addEventListener("scroll",function(){

if(window.scrollY>70){

header.style.boxShadow="0 10px 30px rgba(0,0,0,.10)";

}

else{

header.style.boxShadow="none";

}

});


/*=========================
      HERO BUTTON
==========================*/

const heroButton = document.querySelector(".btn");

if(heroButton){

heroButton.addEventListener("click",function(e){

e.preventDefault();

const section = document.getElementById("collection");

if(section){

section.scrollIntoView({

behavior:"smooth"

});

}

});

}


/*=========================
      PRODUCT HOVER
==========================*/

products.forEach(function(card){

card.addEventListener("mouseenter",function(){

card.style.transform="translateY(-10px)";

});

card.addEventListener("mouseleave",function(){

card.style.transform="translateY(0px)";

});

});


/*=========================
      TOAST MESSAGE
==========================*/

function showToast(message){

const toast = document.createElement("div");

toast.innerHTML = message;

toast.style.position="fixed";

toast.style.top="25px";

toast.style.right="25px";

toast.style.background="#222";

toast.style.color="#fff";

toast.style.padding="15px 25px";

toast.style.borderRadius="40px";

toast.style.fontSize="15px";

toast.style.zIndex="9999";

toast.style.opacity="0";

toast.style.transition=".4s";

toast.style.boxShadow="0 10px 25px rgba(0,0,0,.20)";

document.body.appendChild(toast);

setTimeout(function(){

toast.style.opacity="1";

},100);

setTimeout(function(){

toast.style.opacity="0";

setTimeout(function(){

toast.remove();

},400);

},2000);

}


/*=========================
      PAGE LOADED
==========================*/

window.addEventListener("load",function(){

console.log("Luxe Charm Loaded Successfully");

});
/*=========================================
        LUXE CHARM
        SCRIPT.JS PART 2
==========================================*/


/*=========================
      WISHLIST COUNTER
==========================*/

const wishlistCount = document.getElementById("wishlist-count");

heartButtons.forEach(function(icon){

icon.addEventListener("click",function(){

if(icon.classList.contains("liked")){

icon.classList.remove("liked");

icon.style.color="";

wishlist--;

}

else{

icon.classList.add("liked");

icon.style.color="#ff4d88";

wishlist++;

}

if(wishlistCount){

wishlistCount.innerHTML=wishlist;

}

});

});


/*=========================
      NEWSLETTER
==========================*/

const newsletterForm =
document.querySelector(".newsletter form");

if(newsletterForm){

newsletterForm.addEventListener("submit",function(e){

e.preventDefault();

const email =
newsletterForm.querySelector("input").value;

if(email===""){

showToast("Please Enter Email");

return;

}

if(!email.includes("@")){

showToast("Invalid Email");

return;

}

showToast("Subscribed Successfully ❤️");

newsletterForm.reset();

});

}


/*=========================
      SCROLL TO TOP
==========================*/

const topButton=document.createElement("button");

topButton.innerHTML="↑";

topButton.id="topBtn";

topButton.style.position="fixed";

topButton.style.bottom="25px";

topButton.style.right="25px";

topButton.style.width="50px";

topButton.style.height="50px";

topButton.style.border="none";

topButton.style.borderRadius="50%";

topButton.style.background="#e8b4c3";

topButton.style.color="#fff";

topButton.style.fontSize="22px";

topButton.style.cursor="pointer";

topButton.style.display="none";

topButton.style.zIndex="999";

document.body.appendChild(topButton);

window.addEventListener("scroll",function(){

if(window.scrollY>400){

topButton.style.display="block";

}

else{

topButton.style.display="none";

}

});

topButton.addEventListener("click",function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

});


/*=========================
      ACTIVE NAVBAR
==========================*/

const navLinks=document.querySelectorAll("nav a");

navLinks.forEach(function(link){

link.addEventListener("click",function(){

navLinks.forEach(function(item){

item.classList.remove("active");

});

this.classList.add("active");

});

});


/*=========================
      RANDOM OFFER
==========================*/

const offers=[

"🎁 Get 20% OFF Today!",

"💎 Free Shipping On Orders Over $100",

"❤️ Buy 2 Get 1 Free",

"✨ Luxury Gift Box Included"

];

setTimeout(function(){

const random=Math.floor(Math.random()*offers.length);

showToast(offers[random]);

},3000);


/*=========================
      IMAGE HOVER
==========================*/

const images=document.querySelectorAll(".product-image img");

images.forEach(function(image){

image.addEventListener("mouseenter",function(){

image.style.transform="scale(1.08)";

});

image.addEventListener("mouseleave",function(){

image.style.transform="scale(1)";

});

});


/*=========================
      CATEGORY CLICK
==========================*/

const categories=document.querySelectorAll(".category-card");

categories.forEach(function(card){

card.addEventListener("click",function(){

showToast("Opening Collection...");

});

});


/*=========================
      WINDOW RESIZE
==========================*/

window.addEventListener("resize",function(){

console.log(

"Screen Width : " +

window.innerWidth

);

});

console.log("JavaScript Part 2 Loaded");
/*=========================================
        LUXE CHARM
        SCRIPT.JS PART 3
==========================================*/


/*=========================
      LOADING SCREEN
==========================*/

window.addEventListener("load",function(){

document.body.style.opacity="0";

setTimeout(function(){

document.body.style.transition="opacity .8s";

document.body.style.opacity="1";

},200);

});


/*=========================
      PRODUCT QUICK VIEW
==========================*/

const eyeButtons=document.querySelectorAll(".fa-eye");

eyeButtons.forEach(function(button){

button.addEventListener("click",function(){

const product=

this.closest(".product-card");

const name=

product.querySelector("h3").innerHTML;

const price=

product.querySelector("h4").innerHTML;

showToast(name+" - "+price);

});

});


/*=========================
      BUTTON RIPPLE EFFECT
==========================*/

const buttons=document.querySelectorAll("button");

buttons.forEach(function(button){

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const x=e.offsetX;

const y=e.offsetY;

circle.style.left=x+"px";

circle.style.top=y+"px";

circle.style.position="absolute";

circle.style.width="10px";

circle.style.height="10px";

circle.style.background="rgba(255,255,255,.5)";

circle.style.borderRadius="50%";

circle.style.transform="scale(0)";

circle.style.transition=".6s";

button.appendChild(circle);

setTimeout(function(){

circle.style.transform="scale(20)";

circle.style.opacity="0";

},10);

setTimeout(function(){

circle.remove();

},600);

});

});


/*=========================
      PRODUCT CLICK
==========================*/

products.forEach(function(card){

card.addEventListener("click",function(){

card.style.border="2px solid #d4af37";

setTimeout(function(){

card.style.border="none";

},700);

});

});


/*=========================
      HERO IMAGE EFFECT
==========================*/

const heroImage=document.querySelector(".hero-image img");

if(heroImage){

heroImage.addEventListener("mousemove",function(){

heroImage.style.transform="scale(1.04)";

});

heroImage.addEventListener("mouseleave",function(){

heroImage.style.transform="scale(1)";

});

}


/*=========================
      RANDOM QUOTES
==========================*/

const quotes=[

"Luxury Never Goes Out Of Style",

"Elegance Is An Attitude",

"Jewelry Is Forever",

"Wear Confidence Every Day"

];

console.log(

quotes[Math.floor(Math.random()*quotes.length)]

);


/*=========================
      DISCOUNT POPUP
==========================*/

setTimeout(function(){

showToast("💎 Flat 15% OFF This Week");

},8000);


/*=========================
      COPYRIGHT YEAR
==========================*/

const year=new Date().getFullYear();

const footer=document.querySelector(".footer-bottom p");

if(footer){

footer.innerHTML=

"© "+year+" Luxe Charm. All Rights Reserved.";

}


/*=========================
      PAGE TITLE
==========================*/

document.addEventListener("visibilitychange",function(){

if(document.hidden){

document.title="Come Back ❤️";

}

else{

document.title="Luxe Charm";

}

});


/*=========================
      CONSOLE MESSAGE
==========================*/

console.log("================================");

console.log("LUXE CHARM LOADED SUCCESSFULLY");

console.log("HTML ✔");

console.log("CSS ✔");

console.log("JAVASCRIPT ✔");

console.log("================================");