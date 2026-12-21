const products = [
 {id:1,name:"Mystery Box Basic",price:3990,category:"Повседневный"},
 {id:2,name:"Mystery Box Streetwear",price:5990,category:"Streetwear"},
 {id:3,name:"Mystery Box Casual",price:4490,category:"Casual"},
 {id:4,name:"Mystery Box Vintage",price:5490,category:"Vintage"},
 {id:5,name:"Mystery Box Premium",price:7990,category:"Премиум"},
 {id:6,name:"Mystery Box Duo",price:7490,category:"Наборы"}
];
let cart = JSON.parse(localStorage.getItem("wearbox-cart") || "[]");
const money = n => n.toLocaleString("ru-RU") + " ₽";
const $ = id => document.getElementById(id);

function saveCart(){localStorage.setItem("wearbox-cart",JSON.stringify(cart));renderCart();}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();openCart();}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();}
function renderCart(){
  $("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
  $("cartItems").innerHTML=cart.length?cart.map(x=>{const p=products.find(p=>p.id===x.id);return `<div class="cart-row"><div><b>${p.name}</b><small>${money(p.price)} за шт.</small><div class="qty"><button data-change="-1" data-id="${p.id}">−</button><span>${x.qty}</span><button data-change="1" data-id="${p.id}">＋</button></div></div><b>${money(p.price*x.qty)}</b></div>`}).join(""):'<p class="empty">Пока здесь пусто. Выбери свой бокс.</p>';
  $("cartTotal").textContent=money(cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0));
}
function openCart(){$("cartPanel").classList.add("open");$("overlay").classList.add("show");}
function closeCart(){$("cartPanel").classList.remove("open");$("overlay").classList.remove("show");}
document.querySelectorAll(".add-button").forEach(b=>b.addEventListener("click",()=>addToCart(Number(b.dataset.id))));
$("openCart").addEventListener("click",openCart);$("closeCart").addEventListener("click",closeCart);$("overlay").addEventListener("click",closeCart);
$("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-change]");if(b)changeQty(Number(b.dataset.id),Number(b.dataset.change));});
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");document.querySelectorAll(".product").forEach(p=>p.style.display=b.dataset.filter==="Все"||p.dataset.category===b.dataset.filter?"":"none");}));
$("checkoutButton").addEventListener("click",()=>{if(!cart.length){alert("Сначала добавь товар в корзину.");return;}closeCart();$("checkoutModal").classList.add("show");});
$("closeModal").addEventListener("click",()=>$("checkoutModal").classList.remove("show"));
$("checkoutModal").addEventListener("click",e=>{if(e.target===$("checkoutModal"))$("checkoutModal").classList.remove("show");});
$("checkoutForm").addEventListener("submit",async e=>{e.preventDefault();const fd=new FormData(e.target);const res=await fetch("/api/order",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({customer:{name:fd.get("name"),phone:fd.get("phone")},items:cart})});const data=await res.json();$("orderMessage").textContent=data.message;if(data.ok){cart=[];saveCart();e.target.reset();}});
renderCart();
