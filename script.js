/* ---------------- MENU DATA ---------------- */
const MENU = [
  // BEEF BURGERS
  {id:'onion_burger', cat:'beef', en:'Onion Burger', ar:'أونيون برجر', enDesc:'Beef patty, Bunzzz sauce, onion rings, cheddar slices.', arDesc:'بيف برجر + صوص بانز + حلقات بصل + شرائح شيدر.', price:{m:115,l:125}, img:'assets/menu-items/onion_burger.jpg'},
  {id:'chilli_burger', cat:'beef', en:'Chilli Burger', ar:'تشيلي برجر', enDesc:'Beef patty, Bunzzz sauce, jalapeño peppers, cheddar slices.', arDesc:'بيف برجر + صوص بانز + فلفل هالوبينو + شرائح شيدر.', price:{m:105,l:115}, img:'assets/menu-items/chilli_burger.jpg'},
  {id:'mushroom_burger', cat:'beef', en:'Mushroom Burger', ar:'مشروم برجر', enDesc:'Beef patty, Bunzzz sauce, mushroom, cheddar slices.', arDesc:'بيف برجر + صوص بانز + مشروم + شرائح شيدر.', price:{m:105,l:115}, img:'assets/menu-items/mushroom_burger.jpg'},
  {id:'volcano_burger', cat:'beef', en:'Volcano Burger', ar:'فولكانو برجر', enDesc:'Beef patty stuffed with mozzarella, cheddar, Bunzzz sauce.', arDesc:'بيف برجر محشي موتزاريلا + شيدر + صوص بانز.', price:135, img:'assets/menu-items/volcano_burger.jpg'},
  {id:'bacon_burger', cat:'beef', en:'Bacon Burger', ar:'بيكون برجر', enDesc:'Beef patty, BBQ sauce, beef bacon.', arDesc:'بيف برجر + صوص باربيكيو + بيف بيكون.', price:{m:120,l:130}, img:'assets/menu-items/bacon_burger.jpg'},
  {id:'mini_bunzzz', cat:'beef', en:'Mini Bunzzz', ar:'ميني بانز', enDesc:'Beef patty, Big Tasty sauce, mozzarella sticks, beef bacon, cheddar slices.', arDesc:'بيف برجر + صوص بيغ تيستي + أصابع موتزاريلا + بيف بيكون + شرائح شيدر.', price:{m:130,l:150}, img:'assets/menu-items/mini_bunzzz.jpg'},
  {id:'clash_burger', cat:'beef', en:'Clash Burger', ar:'كلاش برجر', enDesc:'Beef patty, Big Tasty sauce, onion rings, beef bacon, cheddar slices.', arDesc:'بيف برجر + صوص بيغ تيستي + حلقات بصل + بيف بيكون + شرائح شيدر.', price:{m:125,l:145}, img:'assets/menu-items/clash_burger.jpg'},
  {id:'mushroom_bacon', cat:'beef', en:'Mushroom Bacon', ar:'مشروم بيكون', enDesc:'Beef patty, Big Tasty sauce, mushroom, beef bacon, cheddar slices.', arDesc:'بيف برجر + صوص بيغ تيستي + مشروم + بيف بيكون + شرائح شيدر.', price:{m:125,l:135}, img:'assets/menu-items/mushroom_bacon.jpg'},
  {id:'bunzzz_signature', cat:'beef', en:'Bunzzz (Signature)', ar:'بانز (الأصلي)', enDesc:'Double beef patty, cheddar slices, Bunzzz sauce, mozzarella sticks, beef bacon.', arDesc:'قطعتين بيف + شرائح شيدر + صوص بانز + أصابع موتزاريلا + بيف بيكون.', price:185, badge:true, img:'assets/menu-items/bunzzz_signature.jpg'},
  {id:'italiano_burger', cat:'beef', en:'Italiano Burger', ar:'إيطاليانو برجر', enDesc:'Beef patty stuffed with cheddar, cheddar slices, mozzarella sticks, beef bacon, Bunzzz sauce.', arDesc:'بيف برجر محشي جبنة شيدر + شرائح شيدر + أصابع موتزاريلا + بيف بيكون + صوص بانز.', price:190, img:'assets/menu-items/italiano_burger.jpg'},
  {id:'old_school', cat:'beef', en:'Old School', ar:'أولاد سكول', enDesc:'Beef patty, cheese slice, cheddar, veggies, cheese sauce.', arDesc:'قطعة بيف برجر + شريحة جبن + شيدر + خضار + صوص جبنة.', price:{m:90,l:100}, img:'assets/menu-items/old_school.jpg'},
  {id:'golden_burger', cat:'beef', en:'Golden Burger', ar:'جولدن برجر', enDesc:'Beef patty, Bunzzz sauce, mozzarella sticks, cheddar slices.', arDesc:'بيف برجر + صوص بانز + أصابع موتزاريلا + شرائح شيدر.', price:{m:115,l:130}, img:'assets/menu-items/golden_burger.jpg'},
  {id:'double_burger', cat:'beef', en:'Double Burger', ar:'دابل برجر', enDesc:'Two beef patties, cheddar slices, Bunzzz sauce.', arDesc:'قطعتين بيف برجر + شرائح شيدر + صوص بانز.', price:{m:135,l:170}, img:'assets/menu-items/double_burger.jpg'},
  {id:'triple_burger', cat:'beef', en:'Triple Burger', ar:'تريبل برجر', enDesc:'Three beef patties, cheddar slices, Bunzzz sauce.', arDesc:'تلات قطع بيف برجر + شرائح شيدر + صوص بانز.', price:190, img:'assets/menu-items/triple_burger.jpg'},

  // CRISPY CHICKEN
  {id:'double_crispy', cat:'crispy', en:'Double Crispy', ar:'دابل كريسبي', enDesc:'Two fried chicken breast pieces, cheddar sauce, Bunzzz sauce.', arDesc:'قطعتين صدور دجاج + صوص شيدر + صوص بانز.', price:160, img:'assets/menu-items/double_crispy.jpg'},
  {id:'onion_crispy', cat:'crispy', en:'Onion Crispy', ar:'أونيون كريسبي', enDesc:'Fried chicken breast, onion rings, cheddar cheese slices, Bunzzz sauce.', arDesc:'صدور الدجاج الطازجة + حلقات بصل + شرائح جبن شيدر + صوص بانز.', price:120, img:'assets/menu-items/onion_crispy.jpg'},
  {id:'golden_crispy', cat:'crispy', en:'Golden Crispy', ar:'جولدن كريسبي', enDesc:'Fried chicken breast, mozzarella sticks, cheddar sauce, Bunzzz sauce.', arDesc:'صدور الدجاج الطازجة + أصابع موتزاريلا + صوص شيدر + صوص بانز.', price:130, img:'assets/menu-items/golden_crispy.jpg'},
  {id:'smoked_crispy', cat:'crispy', en:'Smoked Crispy', ar:'سموكد كريسبي', enDesc:'Fried chicken breast, smoked turkey, cheddar sauce, Bunzzz sauce.', arDesc:'صدور الدجاج الطازجة + تركي مدخن + صوص شيدر + صوص بانز.', price:120, img:'assets/menu-items/smoked_crispy.jpg'},
  {id:'double_grilled', cat:'crispy', en:'Double Grilled Chicken', ar:'دابل جريلد تشيكن', enDesc:'Two grilled chicken breast pieces, cheddar sauce, Bunzzz sauce.', arDesc:'قطعتين صدور الدجاج الطازجة + صوص شيدر + صوص بانز.', price:150, img:'assets/menu-items/double_grilled.jpg'},
  {id:'grilled_chicken', cat:'crispy', en:'Grilled Chicken', ar:'جريلد تشيكن', enDesc:'Grilled chicken breast, cheddar sauce, Bunzzz sauce.', arDesc:'صدور الدجاج الطازجة + صوص شيدر + صوص بانز.', price:105, img:'assets/menu-items/grilled_chicken.jpg'},
  {id:'classic_crispy', cat:'crispy', en:'Classic Crispy', ar:'كلاسيك كريسبي', enDesc:'Fried chicken breast, cheddar sauce, Bunzzz sauce.', arDesc:'صدور الدجاج الطازجة + صوص شيدر + صوص بانز.', price:105, img:'assets/menu-items/classic_crispy.jpg'},

  // SIDES & COMBOS
  {id:'fries', cat:'sides', en:'Fries', ar:'بطاطس', enDesc:'Classic crispy fries.', arDesc:'بطاطس مقرمشة كلاسيك.', price:{m:40,l:50}, img:'assets/menu-items/fries.jpg'},
  {id:'bunzzz_fries', cat:'sides', en:'Bunzzz Fries', ar:'بانز فرايز', enDesc:'Loaded fries, Bunzzz-style.', arDesc:'بطاطس محملة بطريقة بانز.', price:80, img:'assets/menu-items/bunzzz_fries.jpg'},
  {id:'dynamite_chicken', cat:'sides', en:'Dynamite Fries — Chicken', ar:'دايناميت فرايز تشيكن', enDesc:'Loaded fries topped with chicken.', arDesc:'بطاطس محملة بقطع دجاج.', price:95, img:'assets/menu-items/dynamite_chicken.jpg'},
  {id:'dynamite_beef', cat:'sides', en:'Dynamite Fries — Beef', ar:'دايناميت فرايز بيف', enDesc:'Loaded fries topped with beef.', arDesc:'بطاطس محملة بقطع لحمة.', price:105, img:'assets/menu-items/dynamite_beef.jpg'},
  {id:'crispy_cup', cat:'sides', en:'Crispy Cup', ar:'كريسبي كاب', enDesc:'Crispy chicken bites in a cup.', arDesc:'قطع دجاج كريسبي في كوب.', price:75, img:'assets/menu-items/crispy_cup.jpg'},
  {id:'kids_chicken', cat:'sides', en:'Kids Meal — Chicken', ar:'وجبة أطفال — تشيكن', enDesc:'Kids meal with a toy, chicken option.', arDesc:'وجبة أطفال مع لعبة، بالدجاج.', price:90, img:'assets/menu-items/kids_meal.jpg'},
  {id:'kids_beef', cat:'sides', en:'Kids Meal — Beef', ar:'وجبة أطفال — بيف', enDesc:'Kids meal with a toy, beef option.', arDesc:'وجبة أطفال مع لعبة، باللحمة.', price:95, img:'assets/menu-items/kids_meal.jpg'},

  // EXTRAS & SAUCES
  {id:'extra_turkey', cat:'extras', en:'Extra: Turkey', ar:'إضافة: تركي', enDesc:'Add smoked turkey to any sandwich.', arDesc:'ضيف تركي مدخن لأي ساندوتش.', price:20},
  {id:'extra_jalapeno', cat:'extras', en:'Extra: Jalapeño', ar:'إضافة: هالوبينو', enDesc:'Add jalapeño to any sandwich.', arDesc:'ضيف هالوبينو لأي ساندوتش.', price:15},
  {id:'extra_onion_rings', cat:'extras', en:'Extra: Onion Rings (2pcs)', ar:'إضافة: حلقات بصل (٢ قطعة)', enDesc:'Add 2 onion rings to any sandwich.', arDesc:'ضيف حلقتين بصل لأي ساندوتش.', price:20},
  {id:'extra_mozzarella', cat:'extras', en:'Extra: Mozzarella Sticks (1pc)', ar:'إضافة: أصابع موتزاريلا (١ قطعة)', enDesc:'Add a mozzarella stick to any sandwich.', arDesc:'ضيف إصبع موتزاريلا لأي ساندوتش.', price:20},
  {id:'extra_beef_bacon', cat:'extras', en:'Extra: Beef Bacon', ar:'إضافة: بيف بيكون', enDesc:'Add beef bacon to any sandwich.', arDesc:'ضيف بيف بيكون لأي ساندوتش.', price:30},
  {id:'extra_mushroom', cat:'extras', en:'Extra: Mushroom', ar:'إضافة: مشروم', enDesc:'Add mushroom to any sandwich.', arDesc:'ضيف مشروم لأي ساندوتش.', price:20},
  {id:'app_cheese_fries', cat:'extras', en:'Cheese Fries', ar:'تشيز فرايز', enDesc:'Fries topped with cheese sauce.', arDesc:'بطاطس بصوص الجبنة.', price:65},
  {id:'app_onion_rings_pack', cat:'extras', en:'Onion Rings (Packet)', ar:'حلقات بصل (باكيت)', enDesc:'A full packet of onion rings.', arDesc:'باكيت كامل حلقات بصل.', price:45},
  {id:'app_mozzarella_sticks', cat:'extras', en:'Mozzarella Sticks', ar:'أصابع موتزاريلا', enDesc:'Full portion of mozzarella sticks.', arDesc:'طبق كامل أصابع موتزاريلا.', price:40},
  {id:'sauce_spicy', cat:'extras', en:'Spicy Sauce', ar:'صوص سبايسي', enDesc:'Side of spicy sauce.', arDesc:'صوص سبايسي جانبي.', price:20},
  {id:'sauce_jalapeno', cat:'extras', en:'Jalapeño (Side)', ar:'هالوبينو (جانبي)', enDesc:'Side portion of jalapeño.', arDesc:'طبق هالوبينو جانبي.', price:20},
  {id:'sauce_bbq', cat:'extras', en:'BBQ Sauce', ar:'صوص باربيكيو', enDesc:'Side of BBQ sauce.', arDesc:'صوص باربيكيو جانبي.', price:20},
  {id:'sauce_cheese', cat:'extras', en:'Cheese Sauce', ar:'صوص جبنة', enDesc:'Side of cheese sauce.', arDesc:'صوص جبنة جانبي.', price:25},
  {id:'sauce_bunzzz', cat:'extras', en:'Bunzzz Sauce', ar:'صوص بانز', enDesc:'Side of our signature Bunzzz sauce.', arDesc:'صوص بانز الأصلي جانبي.', price:25},
];

const CATEGORIES = [
  {id:'beef', en:'Beef Burgers', ar:'برجر بيف', icon:'🍔', menuImg:'assets/menu-beef.jpg', bannerEn:'14 beef burgers, from Classic to the signature Bunzzz stack.', bannerAr:'١٤ صنف بيف برجر، من الكلاسيك لحد تكوين بانز الأصلي.'},
  {id:'crispy', en:'Crispy Chicken', ar:'كريسبي تشيكن', icon:'🍗', menuImg:'assets/menu-crispy.jpg', bannerEn:'Fried & grilled chicken sandwiches, all with house sauce.', bannerAr:'ساندوتشات دجاج مقرمش ومشوي، كلها بصوص بيتي.'},
  {id:'sides', en:'Sides & Combos', ar:'سايدز وكومبو', icon:'🍟', menuImg:null, bannerEn:'Fries, loaded fries, and kids meals.', bannerAr:'بطاطس، بطاطس محملة، ووجبات أطفال.'},
  {id:'extras', en:'Extras & Sauces', ar:'إضافات وصوصات', icon:'🧀', menuImg:null, bannerEn:'Top up any sandwich, or order appetizers & sauces on their own.', bannerAr:'ضيف لأي ساندوتش، أو اطلب المقبلات والصوصات لوحدها.'},
];

let currentCat = 'beef';
let cart = {}; // key: id (+size) -> {name, price, qty}

function fmtPrice(item, size){
  if(typeof item.price === 'number') return item.price;
  return item.price[size];
}
function itemLabel(item, size){
  const name = document.documentElement.getAttribute('data-lang') === 'ar' ? item.ar : item.en;
  if(size) return name + ' (' + size.toUpperCase() + ')';
  return name;
}

function renderTabs(){
  const lang = document.documentElement.getAttribute('data-lang');
  const box = document.getElementById('tabButtons');
  box.innerHTML = CATEGORIES.map(c => `
    <button class="tab-btn ${c.id===currentCat?'active':''}" onclick="setCat('${c.id}')">
      ${c.icon} ${lang==='ar' ? c.ar : c.en}
    </button>
  `).join('');
}

function renderBanner(){
  const lang = document.documentElement.getAttribute('data-lang');
  const c = CATEGORIES.find(x => x.id === currentCat);
  const box = document.getElementById('catBanner');
  box.innerHTML = `
    <div class="txt">
      <strong>${lang==='ar'?c.ar:c.en}</strong>
      <span>${lang==='ar'?c.bannerAr:c.bannerEn}</span>
    </div>
    ${c.menuImg ? `<button class="view-menu-btn" onclick="openLightbox('${c.menuImg}')">${lang==='ar'?'شوف المنيو الأصلي':'View Original Menu'}</button>` : ''}
  `;
}

function renderMenu(){
  const lang = document.documentElement.getAttribute('data-lang');
  const grid = document.getElementById('menuGrid');
  const items = MENU.filter(i => i.cat === currentCat);
  grid.innerHTML = items.map(item => {
    const name = lang === 'ar' ? item.ar : item.en;
    const desc = lang === 'ar' ? item.arDesc : item.enDesc;
    let priceHtml, addHtml;
    if(typeof item.price === 'number'){
      priceHtml = `<span class="price-tag">${item.price} EGP</span>`;
      addHtml = `<button class="add-btn" data-key="${item.id}" onclick="addToCart('${item.id}')">+ <span class="en">Add</span><span class="ar">أضف</span></button>`;
    } else {
      priceHtml = `<span class="price-tag">${item.price.m}–${item.price.l} EGP</span>`;
      addHtml = `<div class="size-btns">
        <button class="add-btn" data-key="${item.id}_m" onclick="addToCart('${item.id}','m')">M · ${item.price.m} <span class="en">Add</span><span class="ar">أضف</span></button>
        <button class="add-btn" data-key="${item.id}_l" onclick="addToCart('${item.id}','l')">L · ${item.price.l} <span class="en">Add</span><span class="ar">أضف</span></button>
      </div>`;
    }
    const photoHtml = item.img
      ? `<div class="card-photo"><img src="${item.img}" alt="${name}" loading="lazy"></div>`
      : `<div class="icon">${CATEGORIES.find(c=>c.id===item.cat).icon}</div>`;
    return `
      <div class="menu-card">
        ${item.img ? photoHtml : ''}
        <div class="row-top">
          ${item.img ? '' : photoHtml}
          <h3 style="flex:1;">${name}${item.badge ? ' ⭐' : ''}</h3>
        </div>
        <p class="desc">${desc}</p>
        <div class="price-row">${priceHtml}${typeof item.price === 'number' ? addHtml : ''}</div>
        ${typeof item.price !== 'number' ? addHtml : ''}
      </div>
    `;
  }).join('');
}

function setCat(id){
  currentCat = id;
  renderTabs();
  renderBanner();
  renderMenu();
}

/* ---------------- CART ---------------- */
function addToCart(itemId, size){
  const item = MENU.find(i => i.id === itemId);
  const key = size ? itemId + '_' + size : itemId;
  const price = fmtPrice(item, size);
  if(cart[key]){ cart[key].qty += 1; }
  else { cart[key] = {itemId, size, price, qty:1}; }
  renderCart();
  const btn = document.querySelector(`.add-btn[data-key="${key}"]`);
  if(btn){ btn.classList.add('added'); setTimeout(()=>btn.classList.remove('added'), 500); }
}
function changeQty(key, delta){
  if(!cart[key]) return;
  cart[key].qty += delta;
  if(cart[key].qty <= 0) delete cart[key];
  renderCart();
}
function renderCart(){
  const lang = document.documentElement.getAttribute('data-lang');
  const body = document.getElementById('drawerBody');
  const keys = Object.keys(cart);
  let total = 0;
  let count = 0;
  if(keys.length === 0){
    body.innerHTML = `<div class="empty-cart">${lang==='ar' ? 'الكارت فاضي — ضيف أي حاجة من المنيو.' : 'Your cart is empty — add something from the menu.'}</div>`;
  } else {
    body.innerHTML = keys.map(key => {
      const c = cart[key];
      const item = MENU.find(i => i.id === c.itemId);
      const name = itemLabel(item, c.size);
      const lineTotal = c.price * c.qty;
      total += lineTotal;
      count += c.qty;
      return `
        <div class="cart-item">
          <div>
            <div class="ci-name">${name}</div>
            <div class="ci-price">${c.price} EGP ${lang==='ar' ? 'للواحدة' : 'each'}</div>
          </div>
          <div class="qty-ctrl">
            <button onclick="changeQty('${key}',-1)">−</button>
            <span>${c.qty}</span>
            <button onclick="changeQty('${key}',1)">+</button>
          </div>
        </div>
      `;
    }).join('');
  }
  document.getElementById('cartTotal').textContent = total + ' EGP';
  document.getElementById('cartCountNav').textContent = count;
  document.getElementById('cartCountMobile').textContent = count;
  document.getElementById('checkoutBtn').disabled = keys.length === 0;
}

function openCart(){ document.getElementById('drawer').classList.add('open'); document.getElementById('overlay').classList.add('open'); }
function closeCart(){ document.getElementById('drawer').classList.remove('open'); document.getElementById('overlay').classList.remove('open'); }

function checkout(){
  const lang = document.documentElement.getAttribute('data-lang');
  const keys = Object.keys(cart);
  if(keys.length === 0) return;
  let lines = [lang==='ar' ? 'أهلاً بانز، عايز أطلب:' : "Hi Bunzzz, I'd like to order:"];
  let total = 0;
  keys.forEach(key => {
    const c = cart[key];
    const item = MENU.find(i => i.id === c.itemId);
    const name = itemLabel(item, c.size);
    const lineTotal = c.price * c.qty;
    total += lineTotal;
    lines.push(`${c.qty}x ${name} — ${lineTotal} EGP`);
  });
  lines.push((lang==='ar' ? 'الإجمالي: ' : 'Total: ') + total + ' EGP');
  const text = encodeURIComponent(lines.join('\n'));
  window.open('https://wa.me/201080647021?text=' + text, '_blank');
}

/* ---------------- LIGHTBOX ---------------- */
function openLightbox(src){
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightbox').classList.add('open');
}
function closeLightbox(e){
  if(e.target.id === 'lightbox' || e.target.classList.contains('lightbox-close')){
    document.getElementById('lightbox').classList.remove('open');
  }
}

/* ---------------- LANGUAGE ---------------- */
function setLang(l){
  document.documentElement.setAttribute('data-lang', l);
  document.documentElement.setAttribute('lang', l);
  document.getElementById('btnEn').classList.toggle('active', l==='en');
  document.getElementById('btnAr').classList.toggle('active', l==='ar');
  buildMarquee(l);
  renderTabs();
  renderBanner();
  renderMenu();
  renderCart();
}
const marqueeItems = {
  en: ["42 Menu Items","Beef Burgers","Crispy Chicken","Bunzzz Is On The Way","Sadat City · Silo Plaza"],
  ar: ["٤٢ صنف في المنيو","برجر بيف","كريسبي تشيكن","بانزك في الطريق","مدينة السادات · سايلو بلازا"]
};
function buildMarquee(l){
  const track = document.getElementById('marqueeTrack');
  const list = marqueeItems[l] || marqueeItems.en;
  const doubled = list.concat(list).concat(list);
  track.innerHTML = doubled.map(t => `<span>${t}</span>`).join('');
}

/* ---------------- INIT ---------------- */
buildMarquee('en');
renderTabs();
renderBanner();
renderMenu();
renderCart();

const burgerToggle = document.getElementById('burgerToggle');
const navLinksEl = document.getElementById('navLinks');
burgerToggle && burgerToggle.addEventListener('click', () => navLinksEl.classList.toggle('open'));
