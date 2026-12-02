const FOODS=[
{id:1,name:"Paneer Tikka",price:299,old:399,rating:4.8,desc:"Paneer, masala, mint chutney",img:"https://images.unsplash.com/photo-1567188040759-fb8a883dc6d6?w=800&q=80",veg:true,cat:"Starter"},
{id:2,name:"Veg Manchurian",price:199,old:249,rating:4.6,desc:"Veg balls, garlic sauce",img:"https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&q=80",veg:true,cat:"Starter"},
{id:3,name:"Chicken Tandoori",price:399,old:499,rating:4.9,desc:"Tandoori chicken, lemon, onion",img:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80",veg:false,cat:"Starter"},
{id:4,name:"Chicken Wings",price:349,old:429,rating:4.7,desc:"Spicy wings, BBQ sauce",img:"https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=800&q=80",veg:false,cat:"Starter"},
{id:5,name:"Paneer Butter Masala",price:279,old:349,rating:4.8,desc:"Paneer, butter gravy, with naan",img:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&q=80",veg:true,cat:"Main Course"},
{id:6,name:"Veg Biryani",price:249,old:329,rating:4.7,desc:"Basmati, veg, raita, salad",img:"https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80",veg:true,cat:"Main Course"},
{id:7,name:"Chicken Biryani",price:399,old:499,rating:4.9,desc:"Chicken, basmati, raita",img:"https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80",veg:false,cat:"Main Course"},
{id:8,name:"Grilled Salmon",price:499,old:599,rating:4.9,desc:"Fresh salmon, salad, lemon butter",img:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80",veg:false,cat:"Main Course"},
{id:9,name:"Dal Makhani + Jeera Rice",price:229,old:299,rating:4.8,desc:"Black dal, cream, jeera rice",img:"https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80",veg:true,cat:"Main Course"},
{id:10,name:"Butter Chicken + Naan",price:449,old:549,rating:4.9,desc:"Butter chicken, 2 naan, onion",img:"https://images.unsplash.com/photo-1603894584373-5ac82b2c177a?w=800&q=80",veg:false,cat:"Main Course"},
{id:11,name:"Veg Cheese Pizza",price:299,old:399,rating:4.7,desc:"Cheese, capsicum, onion, tomato",img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",veg:true,cat:"Pizza"},
{id:12,name:"Chicken Pizza",price:399,old:499,rating:4.8,desc:"Chicken, cheese, jalapeno",img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",veg:false,cat:"Pizza"},
{id:13,name:"Veg Burger",price:149,old:199,rating:4.6,desc:"Veg patty, cheese, fries",img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",veg:true,cat:"Burger"},
{id:14,name:"Chicken Burger",price:199,old:259,rating:4.7,desc:"Chicken patty, cheese, mayo",img:"https://images.unsplash.com/photo-1607013251379-e6eecfffe234?w=800&q=80",veg:false,cat:"Burger"},
{id:15,name:"French Fries",price:99,old:149,rating:4.5,desc:"Crispy fries, ketchup",img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80",veg:true,cat:"Burger"},
{id:16,name:"Hakka Noodles",price:189,old:249,rating:4.6,desc:"Noodles, veg, soy sauce",img:"https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&q=80",veg:true,cat:"Chinese"},
{id:17,name:"Chicken Fried Rice",price:249,old:329,rating:4.7,desc:"Rice, chicken, egg, veggies",img:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80",veg:false,cat:"Chinese"},
{id:18,name:"Masala Dosa",price:129,old:179,rating:4.8,desc:"Dosa, potato masala, chutney, sambar",img:"https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=800&q=80",veg:true,cat:"South"},
{id:19,name:"Idli Sambar (4 Pc)",price:99,old:149,rating:4.6,desc:"Soft idli, sambar, chutney",img:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&q=80",veg:true,cat:"South"},
{id:20,name:"Chocolate Cake",price:199,old:249,rating:4.7,desc:"Chocolate, cream, berries",img:"https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80",veg:true,cat:"Dessert"},
{id:21,name:"Gulab Jamun (4 Pc)",price:129,old:179,rating:4.8,desc:"Hot gulab jamun, kesar",img:"https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?w=800&q=80",veg:true,cat:"Dessert"},
{id:22,name:"Cold Coffee",price:149,old:199,rating:4.6,desc:"Coffee, milk, ice cream",img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80",veg:true,cat:"Drinks"},
{id:23,name:"Fresh Lime Soda",price:79,old:119,rating:4.5,desc:"Lime, soda, mint",img:"https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80",veg:true,cat:"Drinks"},
{id:24,name:"Veg Platter",price:349,old:449,rating:4.8,desc:"Mixed veg, paneer, salad bowl",img:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",veg:true,cat:"Starter"},
{id:25,name:"Khaman Dhokla",price:99,old:149,rating:4.9,desc:"Soft dhokla, chutney, sev",img:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&q=80",veg:true,cat:"Gujarati"},
{id:26,name:"Gujarati Thali",price:299,old:399,rating:5.0,desc:"Dal, kadhi, 2 sabzi, roti, rice, papad, sweet",img:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",veg:true,cat:"Gujarati"},
{id:27,name:"Fafda + Jalebi",price:149,old:199,rating:4.9,desc:"Crispy fafda, hot jalebi",img:"https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?w=800&q=80",veg:true,cat:"Gujarati"},
{id:28,name:"Undhiyu",price:249,old:329,rating:4.9,desc:"Mix veg, muthiya, winter special",img:"https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80",veg:true,cat:"Gujarati"},
{id:29,name:"Palak Paneer",price:249,old:329,rating:4.8,desc:"Palak, paneer, garlic, cream",img:"https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80",veg:true,cat:"Paneer"},
{id:30,name:"Shahi Paneer",price:289,old:369,rating:4.9,desc:"Cashew gravy, cream, kesar",img:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",veg:true,cat:"Paneer"},
];
// --- STORAGE ---
let cart=JSON.parse(localStorage.getItem("veloraCart")||"{}");
let orders=JSON.parse(localStorage.getItem("veloraOrders")||"[]");
let bookings=JSON.parse(localStorage.getItem("veloraBooks")||"[]");
let currentUser=JSON.parse(localStorage.getItem("veloraUser")||"null");
let loginTab="customer", curFilter="all";
function saveCart(){localStorage.setItem("veloraCart",JSON.stringify(cart));}
function saveData(){localStorage.setItem("veloraOrders",JSON.stringify(orders));localStorage.setItem("veloraBooks",JSON.stringify(bookings));}
function updateAuthUI(){
  let loginEl=document.getElementById("loginLink"); if(loginEl) loginEl.style.display=currentUser?"none":"block";
  let outEl=document.getElementById("logoutLink"); if(outEl) outEl.style.display=currentUser?"block":"none";
  let admEl=document.getElementById("adminLink"); if(admEl) admEl.style.display=currentUser&&currentUser.role==="admin"?"block":"none";
  let ou=document.getElementById("orderUser"); if(ou) ou.innerText=currentUser?"Logged in as: "+currentUser.name:"Login to order faster";
  let on=document.getElementById("oName"); if(on&&currentUser&&currentUser.role==="customer") on.value=currentUser.name;
  let bn=document.getElementById("bName"); if(bn&&currentUser&&currentUser.role==="customer") bn.value=currentUser.name;
}
function logout(){currentUser=null;localStorage.removeItem("veloraUser");updateAuthUI();location.href="index.html";}
function setLoginTab(t){loginTab=t;document.getElementById("tabCust").classList.toggle("active",t==="customer");document.getElementById("tabRest").classList.toggle("active",t==="restaurant");document.getElementById("loginHint").innerHTML=t==="customer"?"Customer: Any Email + Password works":"Restaurant Demo: admin@velora.com / admin123";}
function doLogin(){
  let e=document.getElementById("loginEmail").value, p=document.getElementById("loginPass").value;
  if(!e||!p){alert("Enter Email & Password");return;}
  if(loginTab==="restaurant"){
    if(e==="admin@velora.com"&&p==="admin123"){currentUser={name:"Restaurant Admin",email:e,role:"admin"};localStorage.setItem("veloraUser",JSON.stringify(currentUser));updateAuthUI();document.getElementById("loginMsg").innerText="✅ Restaurant Login Successful!";setTimeout(()=>location.href="admin.html",600);}
    else alert("Wrong! Use admin@velora.com / admin123");
  }else{
    currentUser={name:e.split("@")[0],email:e,role:"customer"};localStorage.setItem("veloraUser",JSON.stringify(currentUser));updateAuthUI();document.getElementById("loginMsg").innerText="✅ Welcome "+currentUser.name+"!";setTimeout(()=>location.href="menu.html",600);
  }
}
// --- MENU / HOME ---
function cardHTML(f,btn){return `<div class="food-item"><img src="${f.img}"><div class="food-info"><div class="food-top"><h3>${f.name} ${f.cat==="Paneer"?'<span class="badge">🟢 All Time Available</span>':''}</h3><span class="${f.veg?'veg':'nonveg'}">${f.veg?'🟢 Veg':'🔴 Non-Veg'} • ${f.cat} • ⏰ All Time</span></div><p>⭐ ${f.rating} • ${f.desc}</p><div class="food-foot"><b>₹${f.price} <span>₹${f.old}</span></b>${btn}</div></div></div>`;}
function renderFilters(){let el=document.getElementById("filters"); if(!el) return; let cats=[["all","All (30)"],["Paneer","🧀 Paneer - All Time"],["veg","🟢 Veg"],["nonveg","🔴 Non-Veg"],["Gujarati","🥘 Gujarati"],["Starter","Starter"],["Main Course","Main Course"],["Pizza","Pizza"],["Burger","Burger"],["Dessert","Dessert"],["Drinks","Drinks"]]; el.innerHTML=cats.map(c=>`<button data-f="${c[0]}" class="${c[0]==='Paneer'?'paneer':''} ${c[0]==='all'?'active':''}" onclick="renderMenuList('${c[0]}')">${c[1]}</button>`).join("");}
function renderMenuList(filter="all"){curFilter=filter;let el=document.getElementById("menuList"); if(!el) return; let list=FOODS.filter(f=>{if(filter==="all")return true;if(filter==="veg")return f.veg;if(filter==="nonveg")return !f.veg;return f.cat===filter;}); el.innerHTML=list.map(f=>cardHTML(f,`<button class="add" onclick="changeQty(${f.id},1)">Add +</button>`)).join(""); document.querySelectorAll('#filters button').forEach(b=>b.classList.toggle('active',b.dataset.f===filter)); updateCartBar();}
function renderFood(){let el=document.getElementById("foodList"); if(!el) return; el.innerHTML=FOODS.map(f=>cardHTML(f,cart[f.id]?`<div class="qty"><button onclick="changeQty(${f.id},-1)">-</button><b>${cart[f.id]}</b><button onclick="changeQty(${f.id},1)">+</button></div>`:`<button class="add" onclick="changeQty(${f.id},1)">Add +</button>`)).join(""); updateCartBar();}
function renderHome(){let p=document.getElementById("homePaneer"); if(p) p.innerHTML=FOODS.filter(f=>f.cat==="Paneer").map(f=>cardHTML(f,`<button class="add" onclick="changeQty(${f.id},1)">Add +</button>`)).join(""); let pop=document.getElementById("homePopular"); if(pop) pop.innerHTML=FOODS.filter(f=>[26,30,7,27].includes(f.id)).map(f=>cardHTML(f,`<button class="add" onclick="changeQty(${f.id},1)">Add +</button>`)).join(""); updateCartBar();}
function changeQty(id,d){cart[id]=(cart[id]||0)+d; if(cart[id]<=0) delete cart[id]; saveCart(); renderFood(); renderMenuList(curFilter); renderHome(); updateCartBar();}
function updateCartBar(){let bar=document.getElementById("cartBar"); if(!bar) return; let c=Object.values(cart).reduce((a,b)=>a+b,0), t=Object.entries(cart).reduce((s,[id,q])=>s+FOODS.find(f=>f.id==id).price*q,0); document.getElementById("cartText").innerText=c+" Items • ₹"+t+" • Free Delivery"; bar.classList.toggle("show",c>0);}
// --- PAYMENT UI ---
function setupOrderPay(){let els=document.querySelectorAll('input[name="oPay"]'); if(!els.length) return; els.forEach(r=>r.addEventListener('change',e=>{document.getElementById("oPayDetail").innerHTML=e.target.value==="UPI"?'<input id="oUpi" placeholder="Enter UPI ID - e.g. name@okhdfc">':e.target.value==="Card"?'<div class="row"><input placeholder="Card Number"><input placeholder="CVV"></div>':'<p style="color:#666;font-size:13px">Pay cash when food arrives.</p>';}));}
function setupBookPay(){let els=document.querySelectorAll('input[name="bPay"]'); if(!els.length) return; els.forEach(r=>r.addEventListener('change',e=>{document.getElementById("bUpi").style.display=e.target.value==="UPI"?"block":"none";}));}
// --- RECEIPT ---
function showReceipt(head,rows,total,foot){document.getElementById("receiptHead").innerHTML=head;document.getElementById("receiptTable").innerHTML=rows;document.getElementById("receiptTotal").innerHTML=total;document.getElementById("receiptFoot").innerHTML=foot;document.getElementById("receiptModal").classList.add("show");}
function closeReceipt(){document.getElementById("receiptModal").classList.remove("show");}
// --- ORDER ---
function placeOrder(){
  let name=document.getElementById("oName").value, phone=document.getElementById("oPhone").value, addr=document.getElementById("oAddr").value;
  let pay=document.querySelector('input[name="oPay"]:checked').value;
  if(Object.keys(cart).length===0){alert("Cart is empty! Add items from Menu");return;}
  if(!name||!phone||!addr){alert("Please fill Name, Phone & Address");return;}
  if(pay==="UPI"&&document.getElementById("oUpi")&&!document.getElementById("oUpi").value){alert("Enter UPI ID");return;}
  let sub=Object.entries(cart).reduce((s,[id,q])=>s+FOODS.find(f=>f.id==id).price*q,0);
  let oid="ORD"+Math.floor(1000+Math.random()*9000);
  let rows=Object.entries(cart).map(([id,q])=>{let f=FOODS.find(x=>x.id==id);return `<tr><td>${f.name} x ${q}</td><td style="text-align:right">₹${f.price*q}</td></tr>`;}).join("");
  orders.unshift({id:oid,name,phone,addr,pay,total:sub,items:rows,date:new Date().toLocaleString()}); saveData();
  showReceipt(`<b>Order ID:</b> ${oid}<br><b>Name:</b> ${name}<br><b>Phone:</b> ${phone}<br><b>Address:</b> ${addr}<br><b>Payment:</b> ${pay} - <b style="color:green">PAID ✅</b><br><b>Date:</b> ${new Date().toLocaleString()}`,rows,`<table><tr><td>Subtotal</td><td style="text-align:right">₹${sub}</td></tr><tr><td>Delivery</td><td style="text-align:right">FREE</td></tr><tr class="tot"><td>Total Paid</td><td style="text-align:right">₹${sub}</td></tr></table>`,`✅ Order Confirmed! Food arriving in 30 mins.`);
  cart={}; saveCart(); renderFood();
}
// --- TABLE BOOK ---
function bookTable(){
  let name=document.getElementById("bName").value, phone=document.getElementById("bPhone").value, date=document.getElementById("bDate").value, time=document.getElementById("bTime").value, guests=document.getElementById("bGuests").value;
  let pay=document.querySelector('input[name="bPay"]:checked').value;
  let adv=guests.includes("₹199")?199:guests.includes("₹299")?299:guests.includes("₹499")?499:799;
  if(!name||!phone||!date||!time){alert("Please fill all Table Details");return;}
  if(pay==="UPI"&&!document.getElementById("bUpi").value){alert("Enter UPI ID");return;}
  let bid="TBL"+Math.floor(1000+Math.random()*9000);
  bookings.unshift({id:bid,name,phone,date,time,guests,pay,adv}); saveData();
  showReceipt(`<b>Booking ID:</b> ${bid}<br><b>Name:</b> ${name}<br><b>Phone:</b> ${phone}<br><b>Date:</b> ${date}<br><b>Time:</b> ${time}<br><b>Guests:</b> ${guests}<br><b>Payment:</b> ${pay} - <b style="color:green">CONFIRMED ✅</b>`, `<tr><td>Table Booking Advance</td><td style="text-align:right">₹${adv}</td></tr><tr><td>Table No.</td><td style="text-align:right">T-${Math.floor(1+Math.random()*20)}</td></tr>`, `<table><tr class="tot"><td>Total Paid (Advance)</td><td style="text-align:right">₹${adv}</td></tr><tr><td colspan="2" style="font-size:12px;color:#777">Remaining amount pay at restaurant. Advance adjustable in bill.</td></tr></table>`, `✅ Table Confirmed! Please arrive 10 mins early.<br>Show Booking ID <b>${bid}</b> at counter.`);
}
// --- ADMIN ---
function renderAdmin(){
  let so=document.getElementById("statOrder"); if(!so) return;
  so.innerText="Orders: "+orders.length;
  document.getElementById("statBook").innerText="Bookings: "+bookings.length;
  let earn=orders.reduce((s,o)=>s+o.total,0)+bookings.reduce((s,b)=>s+b.adv,0);
  document.getElementById("statEarn").innerText="Earning: ₹"+earn;
  document.getElementById("adminOrders").innerHTML=orders.length?orders.map(o=>`<div class="order-box"><b>${o.id}</b> - ${o.name} (${o.phone})<br><b>Total: ₹${o.total}</b> • ${o.pay} • ${o.date}</div>`).join(""):"<p>No Orders Yet</p>";
  document.getElementById("adminBooks").innerHTML=bookings.length?bookings.map(b=>`<div class="order-box"><b>${b.id}</b> - ${b.name} (${b.phone})<br>Date: ${b.date} • Time: ${b.time} • ${b.guests}<br><b>Advance: ₹${b.adv}</b> • ${b.pay} • <span style="color:green">CONFIRMED</span></div>`).join(""):"<p>No Bookings Yet</p>";
}