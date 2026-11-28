
const money = n => new Intl.NumberFormat('uz-UZ').format(n) + " so‘m";

const officialImages = {
  "Chanel Coco Mademoiselle": "https://www.chanel.com/images/t_one/w_0.51%2Ch_0.51%2Cc_crop/q_auto%3Agood%2Cf_auto%2Cfl_lossy%2Cdpr_1.1/w_1920/coco-mademoiselle-eau-de-parfum-spray-3-4fl-oz--packshot-default-116520-9564892495902.jpg",
  "Dior J’adore Eau de Parfum": "https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dwea6c5500/Y0998031/Y0998031_C099800245_E01_RHC.jpg?sw=800",
  "Yves Saint Laurent Libre": "https://www.yslbeauty.com/dw/image/v2/BDCR_PRD/on/demandware.static/-/Sites-ysl-master-catalog/en/dw469e11e9/square/Fragrance/Libre_EDP/v23614272648418_libre_eau_de_parfum_50ml.webp?q=85&sfrm=png&sh=800&sm=cut&sw=800",
  "Dior Miss Dior Blooming Bouquet": "https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dwfe82373b/Y0996612/Y0996612_C099700101_E01_RHC.jpg?sw=800",
  "Gucci Bloom": "https://media.gucci.com/style/DarkGray_Center_0_0_490x490/1545327905/488830_99999_0099_001_100_0000_Light-gucci-bloom-100ml-eau-de-parfum.jpg"
};

function escapeSvg(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&apos;'
  }[c]));
}

function productArtwork(name, brand, category) {
  const palette = category === 'perfume'
    ? ['#f4e7df','#b77e70','#fffaf5']
    : category === 'makeup'
    ? ['#eee2e5','#9e6476','#fff8fa']
    : category === 'skincare'
    ? ['#e6ece8','#6e9485','#f8fcf9']
    : ['#eee7d9','#aa8b5e','#fffaf0'];

  const title = escapeSvg(name.length > 31 ? name.slice(0, 29) + '…' : name);
  const maker = escapeSvg(brand.toUpperCase());

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="700" height="850" viewBox="0 0 700 850"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="${palette[0]}"/><stop offset="1" stop-color="${palette[2]}"/></linearGradient><linearGradient id="glass" x2="1"><stop stop-color="#ffffff" stop-opacity=".85"/><stop offset=".45" stop-color="${palette[1]}" stop-opacity=".35"/><stop offset="1" stop-color="#ffffff" stop-opacity=".8"/></linearGradient><filter id="shadow"><feGaussianBlur stdDeviation="18"/></filter></defs><rect width="700" height="850" fill="url(#bg)"/><circle cx="565" cy="155" r="110" fill="#fff" opacity=".28"/><ellipse cx="350" cy="690" rx="180" ry="28" fill="#6b5147" opacity=".18" filter="url(#shadow)"/><rect x="238" y="210" width="224" height="390" rx="35" fill="url(#glass)" stroke="#fff" stroke-width="8"/><rect x="285" y="150" width="130" height="75" rx="9" fill="${palette[1]}"/><rect x="257" y="350" width="186" height="150" rx="4" fill="#fff" opacity=".76"/><text x="350" y="390" text-anchor="middle" font-family="Georgia,serif" font-size="19" letter-spacing="3" fill="#51423e">${maker}</text><path d="M280 420h140" stroke="${palette[1]}" stroke-width="2"/><text x="350" y="455" text-anchor="middle" font-family="Georgia,serif" font-size="17" fill="#51423e">${title}</text><text x="350" y="530" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" letter-spacing="4" fill="#76645c">LUXÉ BEAUTY</text><text x="350" y="760" text-anchor="middle" font-family="Georgia,serif" font-size="24" fill="#745b52">${maker}</text><text x="350" y="795" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" letter-spacing="5" fill="#927b70">PRODUCT PREVIEW</text></svg>`;

  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function imageForProduct(name, brand, category) {
  return officialImages[name] || productArtwork(name, brand, category);
}

const rawProducts = [
["Chanel Coco Mademoiselle","Chanel","Atir","perfume",25,1850000,"Gulli va sitrusli, nafis va zamonaviy ifor."],
["Dior J’adore Eau de Parfum","Dior","Atir","perfume",25,2100000,"Oq gullar va ylang-ylang ohanglariga boy ifor."],
["Yves Saint Laurent Libre","YSL","Atir","perfume",20,1950000,"Lavanda va apelsin guli uyg‘unligi."],
["Lancôme La Vie Est Belle","Lancôme","Atir","perfume",25,1780000,"Shirin, iliq va quvonchli ifor."],
["Carolina Herrera Good Girl","Carolina Herrera","Atir","perfume",20,1650000,"Kechki obrazlar uchun jozibali tanlov."],
["Chloé Eau de Parfum","Chloé","Atir","perfume",25,1550000,"Mayin atirgul va toza ifor."],
["Giorgio Armani My Way","Armani","Atir","perfume",20,1720000,"Oq gullarga boy yorqin kompozitsiya."],
["Versace Bright Crystal","Versace","Atir","perfume",18,1250000,"Yengil, tetik va kundalik ifor."],
["Gucci Bloom","Gucci","Atir","perfume",25,1880000,"Gullar bog‘idan ilhomlangan ifor."],
["Burberry Her","Burberry","Atir","perfume",18,1490000,"Mevali va shirin zamonaviy ifor."],
["Marc Jacobs Daisy","Marc Jacobs","Atir","perfume",18,1390000,"Quvnoq, yengil va bahoriy ifor."],
["Prada Paradoxe","Prada","Atir","perfume",25,2050000,"Zamonaviy va ko‘p qirrali kompozitsiya."],
["Dolce & Gabbana Light Blue","D&G","Atir","perfume",18,1420000,"Yozgi, tetiklantiruvchi sitrus ifori."],
["Tom Ford Black Orchid","Tom Ford","Atir","perfume",35,2750000,"Chuqur va hashamatli kechki ifor."],
["Mugler Alien","Mugler","Atir","perfume",25,1980000,"O‘ziga xos, esda qolarli kompozitsiya."],
["Narciso Rodriguez For Her","Narciso Rodriguez","Atir","perfume",25,1680000,"Mayin mushk va nafislik."],
["Kayali Vanilla 28","Kayali","Atir","perfume",20,1590000,"Iliq vanil va shirin notalar."],
["Maison Margiela Replica Lazy Sunday Morning","Maison Margiela","Atir","perfume",25,2250000,"Toza choyshabdek sokin ifor."],
["Burberry Goddess","Burberry","Atir","perfume",25,1990000,"Vanilning iliq va nafis talqini."],
["Givenchy L’Interdit","Givenchy","Atir","perfume",25,1820000,"Oq gullar va dadil xarakter."],
["Chanel Chance Eau Tendre","Chanel","Atir","perfume",18,2050000,"Nozik mevali-gulli ifor."],
["Dior Miss Dior Blooming Bouquet","Dior","Atir","perfume",18,1950000,"Yengil pion va atirgul notalari."],
["Estée Lauder Beautiful","Estée Lauder","Atir","perfume",35,1750000,"Klassik gulli kompozitsiya."],
["Calvin Klein Euphoria","Calvin Klein","Atir","perfume",25,1190000,"Sirli va iliq kechki ifor."],
["Fenty Beauty Gloss Bomb","Fenty Beauty","Lab glossi","makeup",18,420000,"Labga yaltiroq jilo va namlik."],
["MAC Ruby Woo Lipstick","MAC","Lab bo‘yog‘i","makeup",18,390000,"Mashhur klassik qizil tus."],
["Charlotte Tilbury Pillow Talk","Charlotte Tilbury","Lab bo‘yog‘i","makeup",20,560000,"Tabiiy nude rangdagi lab bo‘yog‘i."],
["Dior Addict Lip Glow","Dior","Lab balzami","makeup",18,610000,"Lablarni namlash va nozik rang berish."],
["Maybelline Lash Sensational","Maybelline","Tush","makeup",18,165000,"Kipriklarga hajm va ajratish."],
["Lancôme Lash Idôle Mascara","Lancôme","Tush","makeup",20,430000,"Yengil, ko‘tarilgan kiprik effekti."],
["NARS Radiant Creamy Concealer","NARS","Konsiler","makeup",20,470000,"Ko‘z osti va yuz uchun qoplama."],
["Estée Lauder Double Wear","Estée Lauder","Tonal krem","makeup",25,650000,"Uzoq saqlanuvchi tonal qoplama."],
["L’Oréal True Match Foundation","L’Oréal","Tonal krem","makeup",18,220000,"Tabiiy ko‘rinishdagi tonal krem."],
["Rare Beauty Soft Pinch Blush","Rare Beauty","Rumyana","makeup",18,480000,"Yonoqlarga tabiiy rang va yengil jilo."],
["Benefit Hoola Bronzer","Benefit","Bronzer","makeup",20,520000,"Yuzga iliq va quyoshrang tus."],
["Anastasia Beverly Hills Brow Wiz","Anastasia Beverly Hills","Qosh qalami","makeup",18,360000,"Qoshlarni nozik va aniq shakllantirish."],
["Urban Decay Naked Palette","Urban Decay","Ko‘z paletkasi","makeup",20,790000,"Kundalik va kechki makiyaj ranglari."],
["Huda Beauty Easy Bake Powder","Huda Beauty","Upa","makeup",20,590000,"Makiyajni mustahkamlash uchun."],
["NYX Professional Setting Spray","NYX","Fiksator","makeup",18,190000,"Makiyajni uzoqroq saqlashga yordam beradi."],
["Guerlain Terracotta Bronzing Powder","Guerlain","Bronzer","makeup",25,820000,"Yuzga tabiiy bronza jilosi."],
["The Ordinary Niacinamide 10% + Zinc 1%","The Ordinary","Serum","skincare",18,165000,"Teri ko‘rinishini muvozanatlash uchun."],
["Estée Lauder Advanced Night Repair","Estée Lauder","Serum","skincare",25,1250000,"Kechki yuz parvarishi uchun serum."],
["La Roche-Posay Anthelios SPF50+","La Roche-Posay","Quyoshdan himoya","skincare",18,390000,"Kundalik quyoshdan himoya kremi."],
["CeraVe Moisturising Cream","CeraVe","Namlagich","skincare",18,280000,"Teri to‘sig‘ini qo‘llab-quvvatlovchi krem."],
["Clinique Moisture Surge 100H","Clinique","Namlagich","skincare",18,590000,"Yengil gel-krem, namlik hissi uchun."],
["Kiehl’s Ultra Facial Cleanser","Kiehl’s","Yuz yuvish geli","skincare",18,420000,"Kundalik yumshoq tozalash."],
["Fresh Soy Face Cleanser","Fresh","Yuz yuvish geli","skincare",18,510000,"Yuzni muloyim tozalash."],
["Laneige Water Sleeping Mask","Laneige","Tungi niqob","skincare",20,390000,"Tungi parvarish uchun namlovchi niqob."],
["Paula’s Choice 2% BHA Liquid","Paula’s Choice","Eksfoliant","skincare",20,490000,"Teri teksturasini parvarishlash uchun."],
["Drunk Elephant Protini Polypeptide Cream","Drunk Elephant","Yuz kremi","skincare",25,980000,"Kundalik yuz parvarishi kremi."],
["Kiehl’s Creamy Eye Treatment","Kiehl’s","Ko‘z kremi","skincare",25,540000,"Ko‘z atrofi uchun yumshoq parvarish."],
["COSRX Advanced Snail 96 Mucin Essence","COSRX","Essensiya","skincare",18,260000,"Yuz parvarishida namlik hissini qo‘llab-quvvatlaydi."],
["Bioderma Sensibio H2O","Bioderma","Mitsellyar suv","skincare",18,230000,"Makiyaj va kundalik kirlarni tozalash."],
["Sol de Janeiro Brazilian Bum Bum Cream","Sol de Janeiro","Tana kremi","body",18,590000,"Tana terisiga xushbo‘y va yumshoq parvarish."],
["Rituals The Ritual of Sakura Body Cream","Rituals","Tana kremi","body",18,420000,"Gilos guli iforidan ilhomlangan tana kremi."],
["Dove Deeply Nourishing Body Wash","Dove","Dush geli","body",18,95000,"Kundalik yuvinish uchun yumshoq gel."],
["The Body Shop Shea Body Butter","The Body Shop","Tana yog‘i","body",18,310000,"Quruq teri uchun boy teksturali parvarish."],
["L’Occitane Almond Shower Oil","L’Occitane","Dush yog‘i","body",25,490000,"Bodom iforli dush yog‘i."],
["Victoria’s Secret Bare Vanilla Mist","Victoria’s Secret","Tana spreyi","body",18,260000,"Vanil ohangli yengil tana spreyi."],
["Bath & Body Works Japanese Cherry Blossom","Bath & Body Works","Tana spreyi","body",18,240000,"Gulli iforli tana spreyi."],
["Nuxe Huile Prodigieuse","Nuxe","Ko‘p maqsadli yog‘","body",25,470000,"Tana va soch uchun quruq yog‘."],
["Neutrogena Norwegian Formula Hand Cream","Neutrogena","Qo‘l kremi","body",18,85000,"Qo‘llar uchun quyuq namlovchi krem."],
["Aveeno Daily Moisturising Lotion","Aveeno","Tana losoni","body",18,180000,"Kundalik tana namlantiruvchisi."],
["Aesop Resurrection Aromatique Hand Balm","Aesop","Qo‘l balzami","body",25,520000,"Qo‘l terisi uchun parvarish balzami."],
["Sol de Janeiro Cheirosa 62 Perfume Mist","Sol de Janeiro","Tana spreyi","body",18,440000,"Pista va karamel ohangidagi tana spreyi."]
];

const products = rawProducts.map((p,i)=>({
  id:i+1,
  name:p[0],
  brand:p[1],
  type:p[2],
  category:p[3],
  age:p[4],
  price:p[5],
  oldPrice:Math.round(p[5]*1.12/1000)*1000,
  description:p[6],
  image:imageForProduct(p[0],p[1],p[3])
}));

let activeCategory="all";
let cart=JSON.parse(localStorage.getItem("luxe-cart")||"[]");
let wishlist=JSON.parse(localStorage.getItem("luxe-wishlist")||"[]");

const $=s=>document.querySelector(s);
const productGrid=$("#productGrid");
const toastEl=$("#toast");

function toast(message){
  toastEl.textContent=message;
  toastEl.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer=setTimeout(()=>toastEl.classList.remove("show"),2200);
}

function save(){
  localStorage.setItem("luxe-cart",JSON.stringify(cart));
  localStorage.setItem("luxe-wishlist",JSON.stringify(wishlist));
  updateCounts();
}

function updateCounts(){
  $("#cartCount").textContent=cart.reduce((n,x)=>n+x.qty,0);
  $("#wishCount").textContent=wishlist.length;
}

function ageLabel(age){
  return age>=50?"45+ yosh":age>=39?"35–44 yosh":age>=27?"25–34 yosh":"18–24 yosh";
}

function cardHTML(p){
  return `<article class="product-card">
    <div class="product-image">
      <img src="${p.image}" alt="${p.name}" loading="lazy"
      onerror="this.onerror=null;this.src='${productArtwork(p.name,p.brand,p.category)}'">
      <span class="product-tag">${p.id<=12?"BESTSELLER":p.id%5===0?"POPULAR":"LUXÉ PICK"}</span>
      <button class="heart ${wishlist.includes(p.id)?"selected":""}" data-wish="${p.id}" aria-label="Yoqtirish">${wishlist.includes(p.id)?"♥":"♡"}</button>
      <button class="add-button" data-add="${p.id}">SAVATGA QO‘SHISH +</button>
    </div>
    <div class="product-info">
      <span class="product-category">${p.brand} · ${p.type}</span>
      <h3>${p.name}</h3>
      <div class="product-age">Tavsiya: ${ageLabel(p.age)}</div>
      <div class="price-row">
        <b>${money(p.price)} <del>${money(p.oldPrice)}</del></b>
        <button class="details-button" data-detail="${p.id}">Batafsil ↗</button>
      </div>
    </div>
  </article>`;
}

function renderProducts(){
  let q=$("#catalogSearch").value.trim().toLowerCase();
  let age=$("#ageFilter").value;
  let sort=$("#sortSelect").value;

  let list=products.filter(p=>
    (activeCategory==="all"||p.category===activeCategory)&&
    (!q||`${p.name} ${p.brand} ${p.type}`.toLowerCase().includes(q))&&
    (age==="all"||p.age>=Number(age)-5&&p.age<=Number(age)+10)
  );

  if(sort==="low")list.sort((a,b)=>a.price-b.price);
  if(sort==="high")list.sort((a,b)=>b.price-a.price);
  if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));

  productGrid.innerHTML=list.map(cardHTML).join("");
  $("#productCount").textContent=`${list.length} ta mahsulot`;
  $("#emptyState").classList.toggle("hidden",list.length!==0);
}

function renderRecommendations(){
  let age=Number($("#ageSelect").value);
  let list=products.filter(p=>p.age>=age-5&&p.age<=age+10).slice(0,3);

  if(list.length<3){
    list=products.filter(p=>p.category==="perfume").slice(0,3);
  }

  $("#recommendGrid").innerHTML=list.map(p=>`
    <article class="recommend-card">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <div>
        <span class="product-category">${p.brand}</span>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <b>${money(p.price)}</b>
      </div>
    </article>
  `).join("");
}

function addToCart(id){
  let item=cart.find(x=>x.id===id);
  if(item)item.qty++;
  else cart.push({id,qty:1});

  save();
  renderCart();
  toast("Mahsulot savatga qo‘shildi");
}

function toggleWish(id){
  wishlist=wishlist.includes(id)
    ?wishlist.filter(x=>x!==id)
    :[...wishlist,id];

  save();
  renderProducts();
  renderWishlist();
  toast(wishlist.includes(id)?"Yoqtirganlarga qo‘shildi":"Yoqtirganlardan olib tashlandi");
}

function openDrawer(which){
  $("#overlay").classList.remove("hidden");
  $("#cartDrawer").classList.toggle("open",which==="cart");
  $("#wishlistDrawer").classList.toggle("open",which==="wish");
}

function closeDrawers(){
  $("#overlay").classList.add("hidden");
  $("#cartDrawer").classList.remove("open");
  $("#wishlistDrawer").classList.remove("open");
}

function drawerRow(p,qty=0){
  return `<div class="drawer-item">
    <img src="${p.image}" alt="${p.name}">
    <div>
      <h4>${p.name}</h4>
      <small>${p.brand}</small>
      <strong>${money(p.price)}</strong>
      ${qty?`<div class="quantity">
        <button data-qty="${p.id}" data-change="-1">−</button>
        <span>${qty}</span>
        <button data-qty="${p.id}" data-change="1">+</button>
      </div>`:""}
    </div>
    <button class="remove-item" data-remove="${p.id}">×</button>
  </div>`;
}

function renderCart(){
  let rows=cart.map(x=>({
    p:products.find(p=>p.id===x.id),
    qty:x.qty
  })).filter(x=>x.p);

  $("#cartItems").innerHTML=rows.length
    ?rows.map(x=>drawerRow(x.p,x.qty)).join("")
    :`<div class="drawer-empty">Savatingiz hozircha bo‘sh.<br>Sevimli mahsulotingizni tanlang ♡</div>`;

  let total=rows.reduce((s,x)=>s+x.p.price*x.qty,0);
  $("#cartTotal").textContent=money(total);
  $("#checkoutButton").disabled=!rows.length;
}

function renderWishlist(){
  let rows=wishlist.map(id=>products.find(p=>p.id===id)).filter(Boolean);

  $("#wishlistItems").innerHTML=rows.length
    ?rows.map(p=>drawerRow(p)).join("")
    :`<div class="drawer-empty">Hali yoqtirgan mahsulotingiz yo‘q ♡</div>`;
}

function showDetails(id){
  let p=products.find(x=>x.id===id);

  $("#modalContent").innerHTML=`
    <div class="modal-layout">
      <img src="${p.image}" alt="${p.name}">
      <div>
        <span class="product-category">${p.brand} · ${p.type}</span>
        <h2>${p.name}</h2>
        <p>${p.description}</p>
        <p><b>Tavsiya etilgan yosh:</b> ${ageLabel(p.age)}</p>
        <div class="modal-price">${money(p.price)}</div>
        <button class="button dark-button" data-add="${p.id}">Savatga qo‘shish ↗</button>
      </div>
    </div>`;

  $("#productModal").classList.remove("hidden");
  $("#overlay").classList.remove("hidden");
}

productGrid.addEventListener("click",e=>{
  let add=e.target.closest("[data-add]");
  let wish=e.target.closest("[data-wish]");
  let detail=e.target.closest("[data-detail]");

  if(add)addToCart(Number(add.dataset.add));
  if(wish)toggleWish(Number(wish.dataset.wish));
  if(detail)showDetails(Number(detail.dataset.detail));
});

document.addEventListener("click",e=>{
  let qty=e.target.closest("[data-qty]");
  let remove=e.target.closest("[data-remove]");
  let add=e.target.closest("[data-add]");

  if(qty){
    let item=cart.find(x=>x.id===Number(qty.dataset.qty));

    if(item){
      item.qty+=Number(qty.dataset.change);

      if(item.qty<=0){
        cart=cart.filter(x=>x.id!==item.id);
      }

      save();
      renderCart();
    }
  }

  if(remove){
    let id=Number(remove.dataset.remove);
    cart=cart.filter(x=>x.id!==id);
    wishlist=wishlist.filter(x=>x!==id);
    save();
    renderCart();
    renderWishlist();
    renderProducts();
  }

  if(add&&e.target.closest("#productModal")){
    addToCart(Number(add.dataset.add));
    $("#productModal").classList.add("hidden");
    $("#overlay").classList.add("hidden");
  }
});

$("#categoryTabs").addEventListener("click",e=>{
  let b=e.target.closest("[data-category]");
  if(!b)return;

  activeCategory=b.dataset.category;

  document.querySelectorAll(".category-tabs button").forEach(x=>
    x.classList.toggle("active",x===b)
  );

  renderProducts();
});

$("#catalogSearch").addEventListener("input",renderProducts);
$("#ageFilter").addEventListener("change",renderProducts);
$("#sortSelect").addEventListener("change",renderProducts);

$("#resetFilters").addEventListener("click",()=>{
  $("#catalogSearch").value="";
  $("#ageFilter").value="all";
  $("#sortSelect").value="featured";
  activeCategory="all";

  document.querySelectorAll(".category-tabs button").forEach(x=>
    x.classList.toggle("active",x.dataset.category==="all")
  );

  renderProducts();
});

$("#recommendButton").addEventListener("click",renderRecommendations);
$("#ageSelect").addEventListener("change",renderRecommendations);

$("#cartToggle").addEventListener("click",()=>{
  renderCart();
  openDrawer("cart");
});

$("#wishlistToggle").addEventListener("click",()=>{
  renderWishlist();
  openDrawer("wish");
});

$("#overlay").addEventListener("click",()=>{
  closeDrawers();
  $("#productModal").classList.add("hidden");
});

document.querySelectorAll("[data-close]").forEach(b=>
  b.addEventListener("click",closeDrawers)
);

$("#modalClose").addEventListener("click",()=>{
  $("#productModal").classList.add("hidden");
  $("#overlay").classList.add("hidden");
});

$("#checkoutButton").addEventListener("click",()=>{
  if(!cart.length)return;
  toast("Buyurtma demo rejimida. Sayt egasi bilan bog‘lanish kerak.");
});

$("#themeToggle").addEventListener("click",()=>{
  document.body.classList.toggle("dark");

  localStorage.setItem(
    "luxe-theme",
    document.body.classList.contains("dark")?"dark":"light"
  );

  $("#themeToggle").textContent=
    document.body.classList.contains("dark")?"☀":"☾";
});

if(localStorage.getItem("luxe-theme")==="dark"){
  document.body.classList.add("dark");
  $("#themeToggle").textContent="☀";
}

$("#searchToggle").addEventListener("click",()=>{
  $("#searchPanel").classList.toggle("visible");
  $("#globalSearch").focus();
});

$("#closeSearch").addEventListener("click",()=>{
  $("#searchPanel").classList.remove("visible");
});

$("#globalSearch").addEventListener("input",e=>{
  $("#catalogSearch").value=e.target.value;
  renderProducts();
  document.querySelector("#catalog").scrollIntoView({behavior:"smooth"});
});

$("#mobileMenu").addEventListener("click",()=>{
  $("#nav").classList.toggle("open");
});

$("#nav").querySelectorAll("a").forEach(a=>
  a.addEventListener("click",()=>$("#nav").classList.remove("open"))
);

$("#newsletterForm").addEventListener("submit",e=>{
  e.preventDefault();
  toast("Rahmat! Demo obunangiz qabul qilindi.");
  e.target.reset();
});

const translations={
  uz:{
    home:"Bosh sahifa",
    catalog:"Katalog",
    recommend:"Tavsiyalar",
    about:"Biz haqimizda",
    contact:"Aloqa"
  },
  ru:{
    home:"Главная",
    catalog:"Каталог",
    recommend:"Подбор",
    about:"О нас",
    contact:"Контакты"
  },
  en:{
    home:"Home",
    catalog:"Catalog",
    recommend:"Recommendations",
    about:"About us",
    contact:"Contact"
  }
};

$("#language").addEventListener("change",e=>{
  let t=translations[e.target.value];

  document.querySelectorAll("[data-i18n]").forEach(el=>
    el.textContent=t[el.dataset.i18n]
  );

  toast(
    e.target.value==="uz"
      ?"Til o‘zbekchaga o‘zgartirildi"
      :e.target.value==="ru"
      ?"Язык изменён"
      :"Language changed"
  );
});

renderProducts();
renderRecommendations();
renderCart();
renderWishlist();
updateCounts();
