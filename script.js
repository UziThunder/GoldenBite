// =========================
// ANIMATIONS
// =========================

AOS.init({
duration:600,
once:true,
disable:'mobile'
});

gsap.from(".navbar",{
y:-80,
opacity:0,
duration:.8
});

gsap.from(".hero-left",{
x:-40,
opacity:0,
duration:1
});

gsap.from(".hero-right",{
x:40,
opacity:0,
duration:1
});

// =========================
// MENU DATA
// =========================

const menuItems=[

{
name:"Inferno Blaze Pizza",
category:"Pizza",
price:949,
description:"Spicy chicken, jalapenos, mozzarella and smoky sauce.",
image:"https://images.unsplash.com/photo-1513104890138-7c749659a591"
},

{
name:"Royal Fusion Pizza",
category:"Pizza",
price:869,
description:"Loaded with beef, chicken, vegetables and extra cheese.",
image:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
},

{
name:"Thunder Crunch Burger",
category:"Burgers",
price:599,
description:"Extra crispy chicken burger.",
image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
},

{
name:"Fire Zinger Burger",
category:"Burgers",
price:489,
description:"Spicy crispy chicken burger.",
image:"https://images.unsplash.com/photo-1550547660-d9450f859349"
},

{
name:"Creamy Herb Pasta",
category:"Pasta",
price:799,
description:"Creamy sauce with grilled chicken.",
image:"https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9"
},

{
name:"Tikka Alfredo Pasta",
category:"Pasta",
price:899,
description:"Creamy tikka fusion.",
image:"https://images.unsplash.com/photo-1645112411341-6c4fd023714a"
},

{
name:"Cookies Dream Ice Cream",
category:"Ice Cream",
price:269,
description:"Vanilla cream with chocolate cookie chunks.",
image:"https://images.unsplash.com/photo-1570197788417-0e82375c9371"
},

{
name:"Classic Vanilla Bean",
category:"Ice Cream",
price:149,
description:"Rich vanilla dessert with smooth texture.",
image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb"
},

{
name:"Choco Storm Waffle",
category:"Waffles",
price:599,
description:"Chocolate drizzle with crunchy toppings.",
image:"https://images.unsplash.com/photo-1562376552-0d160a2f238d"
},

{
name:"Cookie Crush Waffle",
category:"Waffles",
price:589,
description:"Oreo pieces and chocolate.",
image:"https://images.unsplash.com/photo-1513442542250-854d436a73f2"
},

{
name:"Golden Supreme Doner",
category:"Doner",
price:499,
description:"Loaded wrap with premium sauces.",
image:"https://images.unsplash.com/photo-1520072959219-c595dc870360"
},

{
name:"Cheese Burst Bites",
category:"Sides",
price:629,
description:"Cheesy bites with dipping sauce.",
image:"https://images.unsplash.com/photo-1548340748-6d2b7d7da280"
},

{
name:"Cola Blast 345ml",
category:"Drinks",
price:120,
description:"Refreshing cola drink.",
image:"https://images.unsplash.com/photo-1581636625402-29b2a704ef13"
}

];

// =========================
// ELEMENTS
// =========================

const grid=document.getElementById("menu-grid");

const search=document.getElementById("search");

const filters=document.querySelectorAll(".filter");

// =========================
// MENU RENDER
// =========================

function renderMenu(data){

grid.innerHTML="";

data.forEach(item=>{

const card=document.createElement("div");

card.className="menu-card";

card.innerHTML=`

<img src="${item.image}">

<div class="card-content">

<h3>${item.name}</h3>

<p>${item.description}</p>

<div class="card-price">

Rs${item.price}

</div>

<a href="#contact">

<button class="call-btn">

📞 Call To Order

</button>

</a>

</div>

`;

grid.appendChild(card);

});

}

renderMenu(menuItems);

// =========================
// SEARCH
// =========================

search.addEventListener("input",e=>{

const value=e.target.value.toLowerCase();

const filtered=menuItems.filter(item=>

item.name.toLowerCase()

.includes(value)

);

renderMenu(filtered);

});

// =========================
// FILTERS
// =========================

filters.forEach(btn=>{

btn.addEventListener("click",()=>{

document

.querySelector(".active")

.classList.remove("active");

btn.classList.add("active");

if(btn.innerText==="All"){

renderMenu(menuItems);

return;

}

const filtered=menuItems.filter(item=>

item.category===btn.innerText

);

renderMenu(filtered);

});

});

// =========================
// FAQ
// =========================

document

.querySelectorAll(".faq-item")

.forEach(item=>{

const p=item.querySelector("p");

p.style.display="none";

item.querySelector("button")

.addEventListener("click",()=>{

p.style.display=

p.style.display==="none"

?

"block"

:

"none";

});

});

// =========================
// BACK TO TOP
// =========================

document

.getElementById("top")

.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});