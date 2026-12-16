
const products = [
 {name:"Strawberry Cake",category:"Cakes",price:599,description:"Soft cake layers with strawberry cream.",image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80"},
 {name:"Chocolate Cupcakes",category:"Desserts",price:199,description:"Fluffy cupcakes with chocolate frosting.",image:"https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=700&q=80"},
 {name:"Chocolate Brownies",category:"Desserts",price:149,description:"Rich and fudgy chocolate brownie bites.",image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80"},
 {name:"Choco Chip Cookies",category:"Cookies",price:99,description:"Golden cookies with chocolate chips.",image:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=80"},
 {name:"Vanilla Donuts",category:"Desserts",price:129,description:"Soft donuts with a vanilla glaze.",image:"https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=700&q=80"},
 {name:"Red Velvet Cake",category:"Cakes",price:699,description:"Classic red velvet with creamy frosting.",image:"/images/Red-Velvet-Cake.webp"}
];
const grid=document.getElementById("productGrid");
const cart = [];
function renderProducts(filter="All"){
 grid.innerHTML="";
 products.filter(p=>filter==="All"||p.category===filter).forEach(p=>{
  const card=document.createElement("article");card.className="product-card";
  card.innerHTML=`<img src="${p.image}" alt="${p.name}" loading="lazy"><div class="product-info"><h3>${p.name}</h3><p>${p.description}</p><div class="product-bottom"><span class="product-price">₹${p.price}</span><button class="add-cart" data-name="${p.name}">Add to Cart +</button></div></div>`;
  grid.appendChild(card);
 });
}
function updateCart(){
 const count=cart.reduce((sum,item)=>sum+item.quantity,0);
 document.getElementById("cartCount").textContent=count;
 const items=document.getElementById("cartItems");
 const total=cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
 document.getElementById("cartTotal").textContent="₹"+total;
 if(cart.length===0){
  items.innerHTML='<p class="empty-cart">Your cart is empty. Add a sweet treat to get started! ♡</p>';
 }else{
  items.innerHTML=cart.map(item=>`<article class="cart-item">
   <div class="cart-item-info"><strong>${item.name}</strong><span>₹${item.price} each</span></div>
   <div class="cart-item-actions"><button type="button" class="qty-btn" data-action="minus" data-name="${item.name}" aria-label="Decrease ${item.name} quantity">−</button><b>${item.quantity}</b><button type="button" class="qty-btn" data-action="plus" data-name="${item.name}" aria-label="Increase ${item.name} quantity">+</button><button type="button" class="remove-item" data-action="remove" data-name="${item.name}">Remove</button></div>
  </article>`).join("");
 }
}
function showCart(){
 const panel=document.getElementById("cartPanel");
 panel.hidden=false;
 panel.scrollIntoView({behavior:"smooth",block:"start"});
 updateCart();
}
grid.addEventListener("click",e=>{
 const btn=e.target.closest(".add-cart");if(!btn)return;
 const product=products.find(p=>p.name===btn.dataset.name);
 const existing=cart.find(item=>item.name===product.name);
 if(existing)existing.quantity++;
 else cart.push({...product,quantity:1});
 updateCart();
 document.getElementById("cartMessage").textContent=product.name+" added to your cart! ♡";
});
document.getElementById("cartOpen").addEventListener("click",showCart);
document.getElementById("cartClose").addEventListener("click",()=>document.getElementById("cartPanel").hidden=true);
document.getElementById("cartItems").addEventListener("click",e=>{
 const btn=e.target.closest("[data-action]");if(!btn)return;
 const item=cart.find(p=>p.name===btn.dataset.name);if(!item)return;
 if(btn.dataset.action==="plus")item.quantity++;
 if(btn.dataset.action==="minus")item.quantity--;
 if(btn.dataset.action==="remove"||item.quantity<=0){
  const index=cart.findIndex(p=>p.name===btn.dataset.name);cart.splice(index,1);
 }
 updateCart();
});
document.getElementById("clearCart").addEventListener("click",()=>{
 cart.length=0;updateCart();document.getElementById("cartNote").textContent="Your cart has been cleared.";
});
document.getElementById("filters").addEventListener("click",e=>{
 const btn=e.target.closest(".filter");if(!btn)return;
 document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));
 btn.classList.add("active");renderProducts(btn.dataset.filter);
});
const hour=new Date().getHours();
document.getElementById("greeting").textContent=hour<12?"Good morning! Start your day with something sweet.":hour<17?"Good afternoon! Treat yourself to a little happiness.":"Good evening! Make tonight a little sweeter.";
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("themeToggle").addEventListener("click",()=>{
 document.body.classList.toggle("dark");
 document.getElementById("themeToggle").textContent=document.body.classList.contains("dark")?"☀":"☾";
});
const menu=document.getElementById("menuToggle"),links=document.getElementById("navLinks");
menu.addEventListener("click",()=>links.classList.toggle("open"));
links.addEventListener("click",e=>{if(e.target.matches("a"))links.classList.remove("open");});
document.querySelectorAll(".external-link").forEach(a=>a.addEventListener("click",e=>{
 if(!confirm("Do you want to open this external website?"))e.preventDefault();
}));
document.getElementById("contactForm").addEventListener("submit",e=>{
 e.preventDefault();
 const name=document.getElementById("name").value.trim();
 const email=document.getElementById("email").value.trim();
 const message=document.getElementById("message").value.trim();
 const emailOK=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
 document.getElementById("nameError").textContent=name.length<3?"Enter at least 3 characters.":"";
 document.getElementById("emailError").textContent=!emailOK?"Enter a valid email address.":"";
 document.getElementById("messageError").textContent=message.length<10?"Enter at least 10 characters.":"";
 if(name.length>=3&&emailOK&&message.length>=10){
  document.getElementById("formStatus").textContent="Thank you, "+name+"! Your enquiry is validated. This demo form does not send data to a server.";
  alert("Thank you! Your enquiry is valid.");e.target.reset();
 }else{document.getElementById("formStatus").textContent="Please correct the highlighted fields.";}
});
const back=document.getElementById("backTop");
window.addEventListener("scroll",()=>back.classList.toggle("show",window.scrollY>300));
back.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
renderProducts();
updateCart();
