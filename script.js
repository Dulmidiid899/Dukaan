// ===== DATA =====
let products = [
  {name:"Smart Phone Waaweyn", price:"$350", img:"phone_big.jpg"},
  {name:"Smart Phone Yar", price:"$200", img:"phone_small.jpg"},
  {name:"Headset Wireless", price:"$25", img:"headset.jpg"},
  {name:"USB Cable", price:"$5", img:"cable.jpg"}
];

let electricity = [
  {name:"LED Bulb", price:"$5", img:"led.jpg"},
  {name:"Switch / Damiye", price:"$12", img:"switch.jpg"},
  {name:"Power Adapter", price:"$20", img:"adapter.jpg"},
  {name:"Extension Cord", price:"$15", img:"extension.jpg"},
  {name:"Socket / Outlet", price:"$8", img:"socket.jpg"}
];

let ads = [
  {name:"New LED Lights", img:"ad_led.jpg", desc:"Koronto tayo leh oo guri ah"},
  {name:"Special Discount Electronics", img:"ad_elec.jpg", desc:"Dalbo hadda qiimo jaban"}
];

let users = [
  {name:"Abdi", email:"abdi@email.com"},
  {name:"Hodan", email:"hodan@email.com"}
];

// ===== GET ELEMENTS =====
const productGrid = document.getElementById("productGrid");
const electricityGrid = document.getElementById("electricityGrid");
const adsGrid = document.getElementById("adsGrid");
const userList = document.getElementById("userList");

// ===== RENDER FUNCTIONS =====
function renderProducts(){
  productGrid.innerHTML = "";
  products.forEach(p=>{
    productGrid.innerHTML += `
      <div class="card">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.price}</p>
        <button onclick="alert('Dalab la diray!')">Dalbo</button>
      </div>`;
  });
}

function renderElectricity(){
  electricityGrid.innerHTML = "";
  electricity.forEach(e=>{
    electricityGrid.innerHTML += `
      <div class="card">
        <img src="${e.img}" alt="${e.name}">
        <h3>${e.name}</h3>
        <p>${e.price}</p>
        <button onclick="alert('Dalab la diray!')">Dalbo</button>
      </div>`;
  });
}

function renderAds(){
  adsGrid.innerHTML = "";
  ads.forEach(a=>{
    adsGrid.innerHTML += `
      <div class="card">
        <img src="${a.img}" alt="${a.name}">
        <h3>${a.name}</h3>
        <p>${a.desc}</p>
      </div>`;
  });
}

function renderUsers(){
  userList.innerHTML = "";
  users.forEach(u=> userList.innerHTML += `<li>${u.name} — ${u.email}</li>`);
}

// ===== INITIAL RENDER =====
renderProducts();
renderElectricity();
renderAds();
renderUsers();

// ===== ADD PRODUCT FORM =====
document.getElementById("productForm").addEventListener("submit", function(e){
  e.preventDefault();
  let name = this[0].value;
  let price = this[1].value;
  let img = this[2].value;
  let category = document.getElementById("productCategory").value;
  const forbidden = ["laptop","desktop","tablet"];
  if(forbidden.some(f=>name.toLowerCase().includes(f))){ alert("Laptop/desktop/tablet lama ogola!"); return; }
  if(category==="electronics"){ products.push({name:name, price:"$"+price,img:img}); renderProducts(); }
  else{ electricity.push({name:name, price:"$"+price,img:img}); renderElectricity(); }
  this.reset();
});

// ===== ADD USER FORM =====
document.getElementById("userForm").addEventListener("submit", function(e){
  e.preventDefault();
  users.push({name:this[0].value,email:this[1].value});
  renderUsers();
  this.reset();
});

// ===== MESSAGE FORM =====
document.getElementById("messageForm").addEventListener("submit",function(e){
  e.preventDefault();
  alert("Fariinta waa la diray! Mahadsanid 👍");
  this.reset();
});