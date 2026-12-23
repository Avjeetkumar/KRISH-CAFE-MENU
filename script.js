const GOOGLE_REVIEW_URL = "https://www.google.com/search?kgmid=/g/11x93lvy7j&hl=en-IN&q=Krish+Cafe+(Krishna+Foods)&shem=epsd1,ltae,rimspwouoe&shndl=30&source=sh/x/loc/osrp/m1/4&kgs=13d2dd5c2738d003&utm_source=epsd1,ltae,rimspwouoe,sh/x/loc/osrp/m1/4#cobssid=s&lrd=0x3be0c3002b8b334b:0x820d83c7490f26fd,3";
const MAP_URL = "https://share.google/0OwdzpcnafOwn9GKE";
const WHATSAPP_NUMBER = "919274511159";

const categories = [
  { name: "All Menu", items: [
    ["French Fries","₹70","snacks/FRENCH FRIES.webp",""],
    ["French Fries (Peri Peri)","₹90","snacks/PERI PERI FRENCH FRIES.webp",""],
    ["Sabudana Vada (2 Pc)","₹40","snacks/SABUDANA VADA (2 PCS).webp","2 pieces"]
  ]},
  { name:"Snacks", items:[
    ["French Fries","₹70","snacks/FRENCH FRIES.webp",""],
    ["French Fries (Peri Peri)","₹90","snacks/PERI PERI FRENCH FRIES.webp",""],
    ["Sabudana Vada (2 Pc)","₹40","snacks/SABUDANA VADA (2 PCS).webp","2 pieces"]
  ]},
  { name:"Pizza", items:[
    ["Only Cheese Pizza","₹120","pizza/ONLY CHEESE PIZZA.webp","6 inches"],
    ["Veg Cheese Pizza","₹160","pizza/VEG CHEESE PIZZA.webp","6 inches"],
    ["Tandoori Paneer Pizza","₹180","pizza/TANDOORI PANEER PIZZA.webp","6 inches"]
  ]},
  { name:"Burgers", items:[
    ["Veg Burger","₹80","burgers/VEG BURGER.webp",""],
    ["Veg Cheese Burger","₹100","burgers/VEG CHEESE BURGER.webp",""]
  ]},
  { name:"Quick Bites", items:[
    ["Bread Butter (2 Slice)","₹50","quick-bites/1. BREAD BUTTER (2 SLICES).webp","2 slices • 11:00 AM – 7:00 PM"],
    ["Toast Bread Butter (2 Slice)","₹60","quick-bites/TOAST BREAD BUTTER (2 SLICES).webp","2 slices • 11:00 AM – 7:00 PM"],
    ["Vada Pav","₹15","quick-bites/3. VADA PAV.webp","11:00 AM – 7:00 PM"],
    ["Cheese Vada Pav","₹30","quick-bites/4. CHEESE VADA PAV.webp","11:00 AM – 7:00 PM"],
    ["Butter Vada Pav","₹30","quick-bites/BUTTER VADA PAV.webp","11:00 AM – 7:00 PM"],
    ["Mini Samosa (3 Pcs)","₹20","quick-bites/6. MINI SAMOSA (3 PCS).webp","3 pieces • 11:00 AM – 7:00 PM"],
    ["Daabeli (Regular)","₹20","quick-bites/7. DAABELI (REGULAR).webp","11:00 AM – 7:00 PM"]
  ]},
  { name:"Sandwiches", items:[
    ["Veg Sandwich","₹80","sandwiches/1. VEG SANDWICH.webp",""],
    ["Veg Cheese Sandwich","₹100","sandwiches/2. VEG CHEESE SANDWICH.webp",""],
    ["Veg Grill Sandwich","₹120","sandwiches/3. VEG GRILL SANDWICH.webp",""],
    ["Veg Cheese Grill Sandwich","₹150","sandwiches/VEG CHEESE GRILL SANDWICH.webp",""]
  ]},
  { name:"Beverages", items:[
    ["Mineral Water","MRP","beverages/Mineral Water.webp",""],
    ["Cold Drink","MRP","beverages/Cold Drink.webp",""],
    ["Fresh Lime Soda","₹50","beverages/Fresh Lime Soda.webp",""],
    ["Tea (60ml)","₹20","beverages/Tea (60ml).webp","60ml"],
    ["Coffee (60ml)","₹30","beverages/Coffee (60ml).webp","60ml"]
  ]},
  { name:"Garlic Breads", items:[
    ["Garlic Bread (4 Pcs)","₹130","garlic-breads/GARLIK BRAED.jpg","4 pieces"],
    ["Cheese Garlic Bread (4 Pcs)","₹150","garlic-breads/CHEESE GARLIK BREAD.jpg","4 pieces"],
    ["Veg Supreme Garlic Bread (4 Pcs)","₹160","garlic-breads/VEG SUPREAM GARLIK BREAD.jpg","4 pieces"]
  ]},
  { name:"Cold Coffee & Shakes", items:[
    ["Cold Coffee","₹120","cold-coffee-shakes/COLD COFFEE (250ml).png","250ml"],
    ["Oreo Shake","₹150","cold-coffee-shakes/OREO SHAKE.jpg","250ml"],
    ["KitKat Shake","₹150","cold-coffee-shakes/KIT KAT SAKE.jpg","250ml"]
  ]}
];

const menuGrid=document.querySelector("#menu-grid");
const filterWrap=document.querySelector("#menu-filters");
function menuCategoryItems(name){
  if(name==="All Menu") return categories.slice(1).flatMap(c=>c.items);
  return (categories.find(c=>c.name===name)||{items:[]}).items;
}
function renderMenu(name){
  menuGrid.innerHTML="";
  menuCategoryItems(name).forEach(([title,price,image,meta])=>{
    const card=document.createElement("article");
    card.className="menu-card";
    card.innerHTML=`<div class="menu-card-image"><img src="assets/menu/${image}" alt="${title}" loading="lazy" width="900" height="900"></div><div class="menu-card-info"><h3>${title}</h3><div class="menu-meta">${meta}</div><div class="menu-price">${price}</div></div>`;
    menuGrid.appendChild(card);
  });
}
categories.forEach((category,index)=>{
  const button=document.createElement("button");
  button.type="button";button.className="filter-button"+(index===0?" active":"");button.dataset.category=category.name;
  button.textContent=category.name;
  button.addEventListener("click",()=>{
    document.querySelectorAll(".filter-button").forEach(b=>b.classList.toggle("active",b===button));
    renderMenu(category.name);
  });
  filterWrap.appendChild(button);
});
renderMenu("All Menu");

document.querySelectorAll("[data-filter-link]").forEach(link=>link.addEventListener("click",()=>{
  const name=link.dataset.filterLink;
  document.querySelectorAll(".filter-button").forEach(b=>b.classList.toggle("active",b.dataset.category===name));
  renderMenu(name);
}));
document.querySelectorAll("[data-footer-filter]").forEach(link=>link.addEventListener("click",()=>{
  const name=link.dataset.footerFilter;
  document.querySelectorAll(".filter-button").forEach(b=>b.classList.toggle("active",b.dataset.category===name));
  renderMenu(name);
}));

const videos=[
  "assets/videos/361-136078589.mp4",
  "assets/videos/11638-231758689.mp4",
  "assets/videos/48042-452601009.mp4",
  "assets/videos/237095.mp4",
  "assets/burger-animation/burger-stack.mp4",
  "assets/videos/3298011-uhd_2160_4096_25fps.mp4",
  "assets/videos/857138-hd_1280_720_30fps.mp4"
];
const videoGrid=document.querySelector("#video-grid");
videos.forEach((src,index)=>{
  const card=document.createElement("article");
  card.className="video-card";
  card.innerHTML=`<video muted loop playsinline preload="none" aria-label="KRISH CAFE restaurant video ${index+1}"><source src="${src}" type="video/mp4"></video><div class="video-overlay"></div><button type="button" aria-label="Play video ${index+1}" aria-pressed="false">▶</button><span class="video-name">Cafe Story ${index+1}</span>`;
  const video=card.querySelector("video"),button=card.querySelector("button");
  const updateButton=()=>{
    const playing=!video.paused&&!video.ended;
    button.textContent=playing?"Ⅱ":"▶";
    button.setAttribute("aria-pressed",String(playing));
    button.setAttribute("aria-label",(playing?"Pause":"Play")+" video "+(index+1));
  };
  button.addEventListener("click",async()=>{
    video.controls=true;
    if(!video.paused){
      video.pause();
    }else{
      try{await video.play();}
      catch(error){button.textContent="▶";button.setAttribute("aria-pressed","false");button.setAttribute("aria-label","Retry autoplay for video "+(index+1));}
    }
    updateButton();
  });
  video.addEventListener("play",updateButton);
  video.addEventListener("pause",updateButton);
  video.addEventListener("error",()=>{
    button.textContent="!";
    button.setAttribute("aria-label","Video unavailable: "+(index+1));
  });
  videoGrid.appendChild(card);
});

const galleryVideos=[...document.querySelectorAll(".video-card video")];
galleryVideos.forEach(video=>{
  video.muted=true;
  video.defaultMuted=true;
  video.loop=true;
  video.playsInline=true;
});
const visibleGalleryVideos=new Set();
const galleryObserver="IntersectionObserver" in window?new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    const video=entry.target.querySelector("video");
    if(entry.isIntersecting){
      visibleGalleryVideos.add(video);
      if(!document.hidden)video.play().catch(()=>{});
    }else{
      visibleGalleryVideos.delete(video);
      video.pause();
    }
  });
},{rootMargin:"120px"}):null;
if(galleryObserver){
  galleryVideos.forEach(video=>galleryObserver.observe(video.closest(".video-card")));
}else{
  galleryVideos.forEach(video=>video.play().catch(()=>{}));
}
document.addEventListener("visibilitychange",()=>{
  if(document.hidden){
    galleryVideos.forEach(video=>video.pause());
  }else{
    visibleGalleryVideos.forEach(video=>video.play().catch(()=>{}));
  }
});

const burgerVideo=document.querySelector(".burger-video");
if(burgerVideo){
  burgerVideo.muted=true;
  burgerVideo.defaultMuted=true;
  burgerVideo.loop=true;
  burgerVideo.playsInline=true;
  const startBurger=()=>burgerVideo.play().catch(()=>{});
  burgerVideo.addEventListener("canplay",startBurger,{once:true});
  burgerVideo.load();
  startBurger();
}

document.querySelectorAll(".google-link").forEach(link=>{link.href=GOOGLE_REVIEW_URL;});
document.querySelector("#hero-directions").href=MAP_URL;
document.querySelector("#directions-link").href=MAP_URL;
document.querySelector("#map-card").href=MAP_URL;
document.querySelector("#whatsapp-link").href=`https://wa.me/${WHATSAPP_NUMBER}`;
document.querySelector("#reserve-link").href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello KRISH CAFE, I would like to reserve a table. Preferred date: ___ Preferred time: ___ Number of guests: ___")}`;

const qrContainer=document.querySelector("#review-qrcode");
let reviewQr;
function generateReviewQr(){
  qrContainer.innerHTML="";
  reviewQr=new QRCode(qrContainer,{text:GOOGLE_REVIEW_URL,width:220,height:220,colorDark:"#073d1c",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.H});
}
generateReviewQr();
document.querySelector("#download-qr").addEventListener("click",()=>{
  const canvas=qrContainer.querySelector("canvas");
  const image=qrContainer.querySelector("img");
  let source=canvas||image;
  if(!source)return;
  const link=document.createElement("a");
  link.download="KRISH-CAFE-GOOGLE-REVIEW-QR.png";
  if(canvas){link.href=canvas.toDataURL("image/png");}
  else{link.href=source.src;}
  link.click();
});

const menuToggle=document.querySelector(".menu-toggle");
const navLinks=document.querySelector(".nav-links");
menuToggle.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));});
navLinks.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{navLinks.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));

const sections=[...document.querySelectorAll("main section[id]")];
const navItems=[...document.querySelectorAll(".nav-links a")];
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){navItems.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+entry.target.id));}});
},{rootMargin:"-35% 0px -55%",threshold:0});
sections.forEach(section=>observer.observe(section));
