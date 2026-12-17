/* BloomLane — florist & flower delivery */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const img=id=>`images/${id}.jpg`;
const money=n=>'$'+n.toFixed(2).replace(/\.00$/,'');
const store={get(k,d){try{const v=localStorage.getItem('bloomlane_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem('bloomlane_'+k,JSON.stringify(v))}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const PRODUCTS=[
{id:1,name:'Blush Dozen',occ:'Anniversary',color:'Pink',flowers:'Garden roses',price:58,rating:4.9,reviews:412,img:3782745,sameDay:true,stems:12,vase:7,desc:'Twelve blush garden roses with eucalyptus, hand-tied in linen wrap.'},
{id:2,name:'Magenta Cloud',occ:'Birthday',color:'Pink',flowers:'Roses',price:72,rating:4.8,reviews:268,img:7419624,sameDay:true,stems:24,vase:8,desc:'Two dozen magenta-to-blush roses arranged cloud-style in a glass vase.'},
{id:3,name:'Sunset Roses',occ:'Romance',color:'Orange',flowers:'Roses',price:64,rating:4.9,reviews:351,img:5723626,sameDay:true,stems:18,vase:7,desc:'Orange, amber and cream roses that glow like the last light of the day.'},
{id:4,name:'Confetti Garden',occ:'Birthday',color:'Mixed',flowers:'Mixed roses',price:54,rating:4.7,reviews:198,img:3117159,sameDay:true,stems:15,vase:6,desc:'A joyful mix of red, pink, yellow and orange roses with fern.'},
{id:5,name:'Pastel Reverie',occ:'Sympathy',color:'Mixed',flowers:'Roses',price:68,rating:4.9,reviews:176,img:1875142,sameDay:false,stems:20,vase:8,desc:'Soft pastel roses in peach, mauve and cream — gentle and comforting.'},
{id:6,name:'Vivid Medley',occ:'Congratulations',color:'Mixed',flowers:'Roses',price:62,rating:4.8,reviews:224,img:714918,sameDay:true,stems:18,vase:7,desc:'Pink, orange, yellow and deep red roses in one lush, celebratory bunch.'},
{id:7,name:'Petal Whisper',occ:'Romance',color:'Pink',flowers:'Roses',price:49,rating:4.8,reviews:309,img:3782750,sameDay:true,stems:10,vase:6,desc:'Pale pink roses with velvet petals — quiet, romantic, unforgettable.'},
{id:8,name:'Tulip Carnival',occ:'Birthday',color:'Mixed',flowers:'Tulips',price:46,rating:4.7,reviews:187,img:35563988,sameDay:true,stems:20,vase:5,desc:'Twenty multicoloured tulips, crisp and cheerful, wrapped in kraft.'},
{id:9,name:'Pink Tulip Wrap',occ:'Thank You',color:'Pink',flowers:'Tulips',price:42,rating:4.8,reviews:243,img:11986473,sameDay:true,stems:15,vase:5,desc:'Pink and white tulips in brown paper with twine — a florist classic.'},
{id:10,name:'Spring Postcard',occ:'Thank You',color:'Pink',flowers:'Tulips',price:44,rating:4.7,reviews:154,img:20791954,sameDay:false,stems:15,vase:5,desc:'Pink and white tulips resting in cream wrap, like spring in an envelope.'},
{id:11,name:'Rainbow Tulips',occ:'Congratulations',color:'Mixed',flowers:'Tulips',price:48,rating:4.8,reviews:201,img:7370010,sameDay:true,stems:25,vase:6,desc:'Every colour of tulip we grow, gathered into one exuberant bouquet.'},
{id:12,name:'Sunshine Bunch',occ:'Get Well',color:'Yellow',flowers:'Sunflowers',price:39,rating:4.9,reviews:386,img:6912887,sameDay:true,stems:7,vase:6,desc:'Seven sunflowers that do exactly what their name promises.'},
{id:13,name:'Golden Hour',occ:'Birthday',color:'Yellow',flowers:'Sunflowers',price:45,rating:4.8,reviews:229,img:12113673,sameDay:true,stems:9,vase:6,desc:'Bright sunflowers in kraft wrap — bottled late-afternoon light.'},
{id:14,name:'Held Close',occ:'Anniversary',color:'Yellow',flowers:'Sunflowers',price:52,rating:4.9,reviews:167,img:1427877,sameDay:false,stems:11,vase:7,desc:'A generous armful of sunflowers for someone who is your sunshine.'},
{id:15,name:'Lily Serenity',occ:'Sympathy',color:'White',flowers:'Lilies',price:66,rating:4.9,reviews:142,img:11986511,sameDay:true,stems:9,vase:9,desc:'White lilies in a clear vase — calm, dignified, deeply kind.'},
{id:16,name:'Ivory Lilies',occ:'Sympathy',color:'White',flowers:'Lilies',price:61,rating:4.8,reviews:118,img:11695012,sameDay:false,stems:8,vase:9,desc:'Lush white lilies against soft light, with a handwritten card.'},
{id:17,name:'Bridal Blush',occ:'Wedding',color:'Pink',flowers:'Roses & peonies',price:128,rating:5.0,reviews:96,img:10074450,sameDay:false,stems:28,vase:10,desc:'Our signature bridal bouquet of blush roses and peonies, silk-ribbon tied.'},
{id:18,name:'Rosewater Bride',occ:'Wedding',color:'Pink',flowers:'Roses',price:118,rating:4.9,reviews:84,img:20711168,sameDay:false,stems:26,vase:10,desc:'Pink and white garden roses in a romantic, trailing silhouette.'},
{id:19,name:'Orchid Elegance',occ:'Congratulations',color:'Pink',flowers:'Orchids',price:74,rating:4.8,reviews:131,img:11138718,sameDay:true,stems:5,vase:14,desc:'A potted pink moth orchid that blooms for months, not days.'},
{id:20,name:'Violet Orchid',occ:'Thank You',color:'Purple',flowers:'Orchids',price:69,rating:4.7,reviews:109,img:8236268,sameDay:false,stems:5,vase:14,desc:'Purple orchid sprays in a ceramic pot with care card included.'},
{id:21,name:'Peony Season',occ:'Romance',color:'Pink',flowers:'Peonies',price:86,rating:4.9,reviews:274,img:6341518,sameDay:false,stems:10,vase:7,desc:'Voluminous pink peonies — here for a few glorious weeks each year.'},
{id:22,name:'Peony Cloud',occ:'Anniversary',color:'Pink',flowers:'Peonies',price:92,rating:4.9,reviews:158,img:12281610,sameDay:false,stems:12,vase:8,desc:'Bright pink peonies in full, ruffled bloom. Pure abundance.'},
{id:23,name:'Meadow Daisies',occ:'Get Well',color:'White',flowers:'Daisies',price:34,rating:4.7,reviews:196,img:4967514,sameDay:true,stems:16,vase:5,desc:'White and yellow daisies with dried grasses — a walk through a meadow.'},
{id:24,name:'Studio Signature',occ:'Congratulations',color:'Mixed',flowers:'Seasonal mix',price:78,rating:4.9,reviews:321,img:5894086,sameDay:true,stems:22,vase:8,desc:'Whatever is most beautiful at market this morning, arranged by our head florist.'}
];
const OCCASIONS=['Birthday','Anniversary','Romance','Thank You','Sympathy','Get Well','Congratulations','Wedding'];
const ZONES=[{prefix:'10',name:'Central',fee:6,cutoff:'14:00',window:'2–4 hours'},{prefix:'11',name:'North Hills',fee:8,cutoff:'13:00',window:'3–5 hours'},{prefix:'12',name:'Riverside',fee:9,cutoff:'13:00',window:'3–5 hours'},{prefix:'13',name:'East Gardens',fee:10,cutoff:'12:00',window:'4–6 hours'},{prefix:'14',name:'Westfield',fee:12,cutoff:'12:00',window:'Same evening'},{prefix:'15',name:'Outer Ring',fee:15,cutoff:'11:00',window:'Next morning'}];
const STUDIOS=[
{name:'BloomLane Central',addr:'14 Garden Row, Central',hours:'8:00 – 20:00',phone:'+1 (555) 014-7710',img:5409690},
{name:'BloomLane Riverside',addr:'221 Riverwalk Ave, Riverside',hours:'8:00 – 19:00',phone:'+1 (555) 014-7711',img:5409696},
{name:'BloomLane North Hills',addr:'9 Summit Terrace, North Hills',hours:'9:00 – 19:00',phone:'+1 (555) 014-7712',img:3894212},
{name:'BloomLane East Gardens',addr:'47 Botanical Lane, East Gardens',hours:'8:00 – 18:00',phone:'+1 (555) 014-7713',img:5414316}];
const REVIEWS=[
{name:'Maya R.',stars:5,text:'Ordered at 11am, my mum had peonies by 2pm with the card written exactly as I typed it. The blooms lasted nine days.',item:'Peony Season'},
{name:'Daniel K.',stars:5,text:'The bouquet builder is genius — I picked every stem for our anniversary and it looked even better in person.',item:'Custom bouquet'},
{name:'Sofia L.',stars:5,text:'Our wedding flowers were flawless. The consultation, the tasting of colours, the on-the-day setup — all calm and perfect.',item:'Bridal Blush'},
{name:'James T.',stars:4,text:'Weekly subscription for the office reception. Fresh every Monday, vase swapped, zero effort on our side.',item:'Studio subscription'},
{name:'Priya N.',stars:5,text:'Sent lilies for a sympathy gift across town. The tracking updates and photo on delivery meant everything.',item:'Lily Serenity'},
{name:'Oliver M.',stars:5,text:'Sunflowers arrived still cool from the studio with flower food and care instructions. My sister cried happy tears.',item:'Sunshine Bunch'}];
const STEMS=[
{id:'rose',name:'Garden rose',price:4.5,color:'#c94f6d'},
{id:'peony',name:'Peony',price:6,color:'#e88ca0'},
{id:'tulip',name:'Tulip',price:2.5,color:'#e4572e'},
{id:'lily',name:'Lily',price:5,color:'#f2ead8'},
{id:'sunflower',name:'Sunflower',price:3.5,color:'#f2b705'},
{id:'daisy',name:'Daisy spray',price:2,color:'#ffffff'},
{id:'eucalyptus',name:'Eucalyptus',price:1.5,color:'#7ba889'}];
const PROMOS={BLOOM10:{off:.10,label:'10% off applied'},PETAL15:{off:.15,min:80,label:'15% off applied'},FIRSTBLOOM:{off:.20,min:50,label:'20% first-order off applied'}};

/* ---------- account ---------- */
async function hashPw(pw,salt){const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+':'+pw));return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('')}
const users=()=>store.get('users',[]);
function saveUser(u){const all=users();const i=all.findIndex(x=>x.email===u.email);if(i>=0)all[i]=u;else all.push(u);store.set('users',all)}
function currentUser(){const e=store.get('session',null);return e?users().find(u=>u.email===e)||null:null}
function logout(){store.set('session',null);toast('Signed out — see you soon 🌸');setTimeout(()=>location.href='index.html',600)}

/* ---------- cart / favourites ---------- */
const cart=()=>store.get('cart',[]);
const favs=()=>store.get('favs',[]);
const cartCount=()=>cart().reduce((a,c)=>a+c.qty,0);
const cartSubtotal=()=>cart().reduce((a,c)=>a+c.price*c.qty,0);
function setCart(c){store.set('cart',c);renderCartBadge();renderDrawer()}
function toggleFav(id){let f=favs();const on=f.includes(id);f=on?f.filter(x=>x!==id):[...f,id];store.set('favs',f);toast(on?'Removed from favourites':'Saved to favourites ♥');return !on}
function addToCart(item){const c=cart();const ex=c.find(x=>x.key===item.key);if(ex)ex.qty+=item.qty;else c.push(item);setCart(c);toast('Added to basket: '+item.name);openDrawer()}

let toastTimer;
function toast(msg){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3400)}
function openModal(html){let w=$('#modalwrap');if(!w){w=document.createElement('div');w.id='modalwrap';w.className='modalwrap';w.innerHTML='<div class="modal" id="modalbox"></div>';document.body.appendChild(w);w.addEventListener('click',e=>{if(e.target===w)closeModal()})}$('#modalbox').innerHTML=html;w.classList.add('open')}
function closeModal(){const w=$('#modalwrap');if(w)w.classList.remove('open')}
function openDrawer(){renderDrawer();$('#drawer').classList.add('open');$('#scrim').classList.add('open')}
function closeDrawer(){$('#drawer').classList.remove('open');$('#scrim').classList.remove('open')}
function renderCartBadge(){const b=$('#cartbadge');if(b){b.textContent=cartCount();b.style.display=cartCount()?'':'none'}}
function renderDrawer(){const d=$('#drawer');if(!d)return;const c=cart();const sub=cartSubtotal();const left=Math.max(0,75-sub);
$('#draweritems').innerHTML=c.length?c.map((it,i)=>`<div class="citem"><img src="${it.img}" alt=""><div style="flex:1"><b>${esc(it.name)}</b><div class="meta" style="color:var(--muted);font-size:.86rem">${esc(it.detail||'')}</div>
<div class="row" style="margin-top:6px"><span class="qty"><button onclick="drawerQty(${i},-1)" aria-label="Decrease">−</button>${it.qty}<button onclick="drawerQty(${i},1)" aria-label="Increase">+</button></span><b>${money(it.price*it.qty)}</b>
<button class="btn ghost small" onclick="drawerRemove(${i})">Remove</button></div></div></div>`).join(''):'<div class="empty">🌷<br>Your basket is empty.<br><a href="shop.html">Browse bouquets</a></div>';
$('#drawerft').innerHTML=c.length?`<div>${left>0?`Add <b>${money(left)}</b> more for <b>free delivery</b>`:'🎉 You have <b>free delivery</b>!'}</div><div class="freebar"><i style="width:${Math.min(100,sub/75*100)}%"></i></div>
<div class="row" style="justify-content:space-between"><span>Subtotal</span><b>${money(sub)}</b></div>
<p><a class="btn" style="width:100%;text-align:center" href="checkout.html">Checkout</a></p>
<p style="text-align:center"><button class="btn ghost small" onclick="closeDrawer()">Keep browsing</button></p>`:'';
renderCartBadge()}
function drawerQty(i,d){const c=cart();c[i].qty+=d;if(c[i].qty<1)c.splice(i,1);setCart(c)}
function drawerRemove(i){const c=cart();c.splice(i,1);setCart(c);toast('Removed from basket')}

function cutoffText(){const now=new Date();const cut=new Date(now);cut.setHours(14,0,0,0);
if(now<cut){const ms=cut-now;const h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000);return `Order in the next ${h}h ${m}m for same-day delivery`}
return 'Same-day cutoff passed — order now for tomorrow morning delivery'}

/* ---------- chrome ---------- */
function renderChrome(){const page=document.body.dataset.page;const u=currentUser();
const links=[['index.html','Home'],['shop.html','Shop'],['builder.html','Bouquet Builder'],['subscriptions.html','Subscriptions'],['weddings.html','Weddings'],['delivery.html','Delivery']];
$('#header').innerHTML=`<div class="topbar">🌸 ${cutoffText()} · Free delivery on orders over $75</div>
<div class="nav"><a class="logo" href="index.html"><span class="mark">✿</span>BloomLane</a>
<button class="iconbtn burger" onclick="document.querySelector('.nav nav').classList.toggle('open')" aria-label="Menu">☰</button>
<nav>${links.map(l=>`<a href="${l[0]}" class="${page===l[0]?'on':''}">${l[1]}</a>`).join('')}</nav>
<div class="spacer"></div>
<button class="iconbtn" onclick="searchModal()" aria-label="Search">🔍</button>
<button class="iconbtn" onclick="toggleTheme()" aria-label="Theme">${store.get('theme','light')==='dark'?'☀️':'🌙'}</button>
<button class="iconbtn" onclick="openDrawer()">🧺 Basket<span class="badge" id="cartbadge" style="display:none">0</span></button>
${u?`<a class="iconbtn" href="dashboard.html">👤 ${esc(u.name.split(' ')[0])}</a>`:`<a class="iconbtn" href="login.html">Sign in</a>`}
</div>
<div class="scrim" id="scrim" onclick="closeDrawer()"></div>
<aside class="drawer" id="drawer" aria-label="Basket"><div class="hd"><h3 style="margin:0">Your basket</h3><button class="x" style="position:static" onclick="closeDrawer()">✕</button></div>
<div class="items" id="draweritems"></div><div class="ft" id="drawerft"></div></aside>`;
$('#footer').innerHTML=`<div class="wrap"><div class="fgrid">
<div><h3>✿ BloomLane</h3><p>Four neighbourhood flower studios, one promise: market-fresh stems, hand-tied the morning they travel, delivered with a handwritten card.</p><p>📞 +1 (555) 014-7710<br>✉️ hello@bloomlane.example</p></div>
<div><h3>Shop</h3><a href="shop.html">All bouquets</a><a href="builder.html">Bouquet builder</a><a href="subscriptions.html">Subscriptions</a><a href="weddings.html">Weddings & events</a><a href="delivery.html">Delivery & tracking</a></div>
<div><h3>Help</h3><a href="about.html">About us</a><a href="contact.html">Contact</a><a href="faq.html">FAQ</a><a href="dashboard.html">My account</a><a href="login.html">Sign in</a></div>
<div><h3>The Sunday Stem</h3><p>Seasonal flowers, studio stories and 10% off your first order — every Sunday morning.</p>
<form onsubmit="return subscribeNews(event)"><input type="email" placeholder="Your email address" aria-label="Email"><div class="err"></div><button class="btn small" type="submit">Subscribe</button></form></div>
</div><hr style="border-color:#2c5a45"><p style="font-size:.88rem">© ${new Date().getFullYear()} BloomLane Flower Studios · 14 Garden Row, Central · Open daily from 8:00</p></div>`;
document.documentElement.dataset.theme=store.get('theme','light');
renderCartBadge();renderDrawer()}
function toggleTheme(){const t=store.get('theme','light')==='dark'?'light':'dark';store.set('theme',t);renderChrome();toast(t==='dark'?'Evening mode on 🌙':'Morning mode on ☀️')}
function subscribeNews(e){e.preventDefault();const inp=e.target.querySelector('input');const err=e.target.querySelector('.err');
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim())){err.textContent='Please enter a valid email address.';return false}
const list=store.get('newsletter',[]);if(!list.includes(inp.value.trim()))list.push(inp.value.trim());store.set('newsletter',list);
err.innerHTML='<span class="ok">Welcome to The Sunday Stem 🌸 Use BLOOM10 for 10% off.</span>';inp.value='';toast('Subscribed — check your inbox for BLOOM10');return false}
function searchModal(){openModal(`<button class="x" onclick="closeModal()">✕</button><h3>Search bouquets</h3><input id="sq" type="search" placeholder="Try peony, tulip, birthday…"><div id="sres" style="margin-top:14px"></div>`);
const inp=$('#sq');inp.focus();const draw=()=>{const q=inp.value.trim().toLowerCase();
const hits=PRODUCTS.filter(p=>!q||(p.name+' '+p.flowers+' '+p.occ+' '+p.color).toLowerCase().includes(q)).slice(0,6);
$('#sres').innerHTML=hits.length?hits.map(p=>`<div class="citem"><img src="${img(p.img)}" alt=""><div style="flex:1"><b>${p.name}</b><div style="color:var(--muted);font-size:.88rem">${p.flowers} · ${p.occ}</div></div><b>${money(p.price)}</b><button class="btn small" onclick="closeModal();productModal(${p.id})">View</button></div>`).join(''):'<p class="empty">No bouquets match that search yet.</p>'};
inp.addEventListener('input',draw);draw()}

/* ---------- product cards / modal ---------- */
const stars=n=>'★★★★★'.slice(0,Math.round(n))+'☆☆☆☆☆'.slice(0,5-Math.round(n));
function productCard(p){const f=favs().includes(p.id);
return `<article class="card"><div class="phwrap"><img class="ph" src="${img(p.img)}" alt="${esc(p.name)} — ${esc(p.flowers)}" loading="lazy">
<button class="fav" onclick="favClick(this,${p.id})" aria-label="Save to favourites">${f?'♥':'♡'}</button></div>
<div class="bd"><div class="row" style="gap:6px"><span class="tag">${p.occ}</span>${p.sameDay?'<span class="tag rose">Same-day</span>':''}</div>
<h3 style="margin:2px 0">${p.name}</h3><div class="meta">${p.flowers} · ${p.stems} stems · lasts ~${p.vase} days</div>
<div><span class="stars">${stars(p.rating)}</span> <span class="meta">${p.rating} (${p.reviews})</span></div>
<p class="meta" style="margin:2px 0">${p.desc}</p>
<div class="row" style="justify-content:space-between;margin-top:auto"><span class="price">from ${money(p.price)}</span>
<span class="row" style="gap:7px"><button class="btn ghost small" onclick="productModal(${p.id})">Details</button>
<button class="btn small" onclick="quickAdd(${p.id})">Add</button></span></div></div></article>`}
function favClick(btn,id){const on=toggleFav(id);btn.textContent=on?'♥':'♡'}
function quickAdd(id){const p=PRODUCTS.find(x=>x.id===id);addToCart({key:'p'+id+'-classic',name:p.name,detail:'Classic · linen wrap',price:p.price,qty:1,img:img(p.img)})}
function productModal(id){const p=PRODUCTS.find(x=>x.id===id);
openModal(`<button class="x" onclick="closeModal()">✕</button>
<img class="hero2" src="${img(p.img)}" alt="${esc(p.name)}">
<h3 style="font-size:1.5rem;margin-top:16px">${p.name}</h3>
<div class="row"><span class="tag">${p.occ}</span><span class="tag">${p.color}</span>${p.sameDay?'<span class="tag rose">Same-day available</span>':''}</div>
<p>${p.desc}</p><p class="meta" style="color:var(--muted)">${p.flowers} · ${p.stems} stems in Classic · vase life ~${p.vase} days · <span class="stars">${stars(p.rating)}</span> ${p.rating} from ${p.reviews} reviews</p>
<label for="msize">Size</label><select id="msize" onchange="modalPrice(${id})">
<option value="0.75">Posy (0.75× stems) — ${money(Math.round(p.price*.75))}</option>
<option value="1" selected>Classic — ${money(p.price)}</option>
<option value="1.45">Abundant (1.45× stems) — ${money(Math.round(p.price*1.45))}</option></select>
<label for="mvase">Presentation</label><select id="mvase" onchange="modalPrice(${id})">
<option value="0">Linen wrap — included</option><option value="12">Glass vase — +$12</option><option value="18">Ceramic vase — +$18</option><option value="9">Kraft gift box — +$9</option></select>
<label for="mcard">Card message (handwritten, free)</label><textarea id="mcard" rows="2" maxlength="180" placeholder="Happy birthday! With love…" oninput="document.getElementById('mnote').textContent=this.value||'Your message will appear here…'"></textarea>
<div class="notecard" id="mnote" style="margin-top:10px">Your message will appear here…</div>
<div class="row" style="justify-content:space-between;margin-top:18px">
<span class="qty"><button onclick="mq(-1)">−</button><span id="mqty">1</span><button onclick="mq(1)">+</button></span>
<b style="font-size:1.25rem" id="mtotal">${money(p.price)}</b></div>
<p><button class="btn" style="width:100%" onclick="modalAdd(${id})">Add to basket</button></p>
<p style="text-align:center;color:var(--muted);font-size:.9rem">🚲 ${cutoffText()}</p>`)}
function mq(d){const el=$('#mqty');el.textContent=Math.max(1,Math.min(20,parseInt(el.textContent)+d));const ev=new Event('change');$('#msize').dispatchEvent(ev)}
function modalPrice(id){const p=PRODUCTS.find(x=>x.id===id);const q=parseInt($('#mqty').textContent)||1;
const unit=Math.round(p.price*parseFloat($('#msize').value))+parseInt($('#mvase').value);
$('#mtotal').textContent=money(unit*q)}
function modalAdd(id){const p=PRODUCTS.find(x=>x.id===id);const q=parseInt($('#mqty').textContent)||1;
const sizeLabel=$('#msize').selectedOptions[0].text.split(' — ')[0];
const vaseLabel=$('#mvase').selectedOptions[0].text.split(' — ')[0];
const unit=Math.round(p.price*parseFloat($('#msize').value))+parseInt($('#mvase').value);
const card=$('#mcard').value.trim();
addToCart({key:'p'+id+'-'+sizeLabel+'-'+vaseLabel+'-'+card,name:p.name,detail:sizeLabel+' · '+vaseLabel+(card?' · card: “'+card+'”':''),price:unit,qty:q,img:img(p.img)});closeModal()}

/* ---------- home ---------- */
function pageIndex(){const best=[...PRODUCTS].sort((a,b)=>b.reviews-a.reviews).slice(0,4);
const occImg={Birthday:3117159,Anniversary:3782745,Romance:6341518,'Thank You':11986473,Sympathy:11986511,'Get Well':6912887,Congratulations:714918,Wedding:10074450};
$('#app').innerHTML=`<div class="wrap">
<div class="hero"><div>
<div class="eyebrow">Flower studios · Same-day delivery</div>
<h1>Flowers that arrive still cool from the studio.</h1>
<p class="lead">Every BloomLane bouquet is hand-tied the morning it travels — market-fresh stems, a handwritten card, and a photo when it lands at their door.</p>
<div class="row"><a class="btn" href="shop.html">Shop bouquets</a><a class="btn ghost" href="builder.html">Build your own</a></div>
<div><span class="cutoff">⏰ ${cutoffText()}</span></div>
<div class="stats"><div><b>48,000+</b><span>bouquets delivered</span></div><div><b>4.9 ★</b><span>12,400 reviews</span></div><div><b>4 studios</b><span>across the city</span></div><div><b>7+ days</b><span>average vase life</span></div></div>
</div><div class="heroimg"><img src="${img(5409690)}" alt="BloomLane florist presenting a bouquet of pink roses"></div></div>

<section><h2>Shop by occasion</h2><div class="occ">
${OCCASIONS.map(o=>`<a href="shop.html?occ=${encodeURIComponent(o)}"><img src="${img(occImg[o])}" alt="${o} flowers" loading="lazy"><span>${o}</span></a>`).join('')}
</div></section>

<section><div class="row" style="justify-content:space-between"><h2>Most loved this week</h2><a class="btn ghost small" href="shop.html">See all 24 bouquets →</a></div>
<div class="grid">${best.map(productCard).join('')}</div></section>

<section><div class="band"><div class="two" style="align-items:center"><div>
<h2>Build a bouquet, stem by stem</h2>
<p>Choose every rose, peony and sunflower yourself. Watch it take shape, see the price as you go, and we will tie it exactly as you designed it.</p>
<a class="btn" href="builder.html">Start building — from $24</a></div>
<img src="${img(6913143)}" alt="Florist arranging white roses" style="width:100%;height:300px;object-fit:cover;border-radius:20px"></div></div></section>

<section><h2>From market to doorstep</h2><div class="steps">
<div class="step"><div class="n">1</div><h3>5:30am market run</h3><p>Our buyers pick the day's stems at the flower market before most of the city wakes.</p></div>
<div class="step"><div class="n">2</div><h3>Hand-tied to order</h3><p>Nothing sits pre-made. Your bouquet is conditioned, tied and wrapped after you order.</p></div>
<div class="step"><div class="n">3</div><h3>Handwritten card</h3><p>Your words, written by a real florist in fountain pen — never printed.</p></div>
<div class="step"><div class="n">4</div><h3>Photo on delivery</h3><p>We text you a photo the moment it is handed over, so you know it landed.</p></div>
</div></section>

<section><div class="two" style="align-items:center">
<img src="${img(5894086)}" alt="Finished seasonal bouquet on the studio table" style="width:100%;height:360px;object-fit:cover;border-radius:24px">
<div><h2>Fresh flowers, on repeat</h2><p style="color:var(--muted)">Weekly, fortnightly or monthly — a seasonal bouquet for your table, desk or someone you love. Pause or skip any time, vase included with your first delivery.</p>
<p><b>From $38 per bouquet</b> · save up to 20% vs one-off orders</p>
<a class="btn green" href="subscriptions.html">See subscription plans</a></div></div></section>

<section><h2>What senders say</h2><div class="grid3">
${REVIEWS.slice(0,3).map(r=>`<div class="panel"><div class="stars">${stars(r.stars)}</div><p>“${r.text}”</p><p class="meta" style="color:var(--muted)"><b>${r.name}</b> · sent ${r.item}</p></div>`).join('')}
</div></section>
</div>`}

/* ---------- shop ---------- */
let shopState={q:'',occ:'All',color:'All',sort:'popular',max:150,favOnly:false};
function pageShop(){const params=new URLSearchParams(location.search);
if(params.get('occ'))shopState.occ=params.get('occ');if(params.get('q'))shopState.q=params.get('q');
const colors=['All',...new Set(PRODUCTS.map(p=>p.color))];
$('#app').innerHTML=`<div class="wrap"><section>
<h1>Shop bouquets</h1><p style="color:var(--muted)">24 designs, tied to order this morning. <b>${cutoffText()}.</b></p>
<div class="toolbar">
<input id="sq2" type="search" placeholder="Search peonies, tulips, birthday…" value="${esc(shopState.q)}" oninput="shopState.q=this.value;drawShop()">
<select onchange="shopState.color=this.value;drawShop()">${colors.map(c=>`<option ${shopState.color===c?'selected':''}>${c}</option>`).join('')}</select>
<select onchange="shopState.sort=this.value;drawShop()">
<option value="popular" ${shopState.sort==='popular'?'selected':''}>Most popular</option>
<option value="rating">Highest rated</option><option value="low">Price: low to high</option>
<option value="high">Price: high to low</option><option value="name">Name A–Z</option></select>
<select onchange="shopState.max=parseInt(this.value);drawShop()">
<option value="150">Any price</option><option value="45">Under $45</option><option value="65">Under $65</option><option value="90">Under $90</option></select>
</div>
<div class="chips" id="occchips">${['All',...OCCASIONS].map(o=>`<button class="chip ${shopState.occ===o?'on':''}" onclick="shopOcc('${o}')">${o}</button>`).join('')}
<button class="chip ${shopState.favOnly?'on':''}" onclick="shopState.favOnly=!shopState.favOnly;this.classList.toggle('on');drawShop()">♥ Favourites</button></div>
<p id="shopcount" style="color:var(--muted)"></p>
<div class="grid" id="shopgrid"></div>
<div class="panel" style="margin-top:34px"><h3>Not sure what to send?</h3><p style="color:var(--muted)">Tell us the occasion and your budget — a florist will choose the best stems at market and text you a photo before it leaves.</p>
<button class="btn green" onclick="floristChoice()">Florist's choice — $55</button></div>
</section></div>`;drawShop()}
function shopOcc(o){shopState.occ=o;$$('#occchips .chip').forEach(ch=>ch.classList.toggle('on',ch.textContent===o));drawShop()}
function drawShop(){let list=PRODUCTS.filter(p=>{
const q=shopState.q.trim().toLowerCase();
return (!q||(p.name+' '+p.flowers+' '+p.occ+' '+p.color+' '+p.desc).toLowerCase().includes(q))
&&(shopState.occ==='All'||p.occ===shopState.occ)
&&(shopState.color==='All'||p.color===shopState.color)
&&p.price<=shopState.max
&&(!shopState.favOnly||favs().includes(p.id))});
const s=shopState.sort;
list.sort((a,b)=>s==='low'?a.price-b.price:s==='high'?b.price-a.price:s==='rating'?b.rating-a.rating||b.reviews-a.reviews:s==='name'?a.name.localeCompare(b.name):b.reviews-a.reviews);
$('#shopcount').textContent=list.length+' bouquet'+(list.length===1?'':'s')+' found';
$('#shopgrid').innerHTML=list.length?list.map(productCard).join(''):
`<div class="empty" style="grid-column:1/-1">🌱 No bouquets match those filters.<br><br><button class="btn ghost" onclick="shopState={q:'',occ:'All',color:'All',sort:'popular',max:150,favOnly:false};pageShop()">Clear all filters</button></div>`}
function floristChoice(){openModal(`<button class="x" onclick="closeModal()">✕</button><h3>Florist's choice</h3>
<p>Our head florist picks the finest stems at tomorrow's market for your occasion.</p>
<label>Occasion</label><select id="fcocc">${OCCASIONS.map(o=>`<option>${o}</option>`).join('')}</select>
<label>Budget</label><select id="fcbudget"><option value="40">Posy — $40</option><option value="55" selected>Classic — $55</option><option value="85">Abundant — $85</option><option value="120">Showstopper — $120</option></select>
<label>Anything to avoid?</label><input id="fcavoid" placeholder="e.g. no lilies, they have a cat">
<p><button class="btn" style="width:100%" onclick="fcAdd()">Add florist's choice to basket</button></p>`)}
function fcAdd(){const b=parseInt($('#fcbudget').value),o=$('#fcocc').value,av=$('#fcavoid').value.trim();
addToCart({key:'fc-'+Date.now(),name:"Florist's Choice",detail:o+(av?' · avoid: '+av:''),price:b,qty:1,img:img(5894086)});closeModal()}

/* ---------- bouquet builder ---------- */
let build={stems:{rose:6,peony:0,tulip:4,lily:0,sunflower:0,daisy:2,eucalyptus:3},wrap:'Linen wrap',extras:[],card:''};
const WRAPS={'Linen wrap':0,'Kraft paper & twine':0,'Silk ribbon':6,'Glass vase':12,'Ceramic vase':18};
const EXTRAS={'Handwritten card':0,'Chocolates (12 pc)':14,'Scented candle':16,'Balloon':8,'Flower food & care kit':5,'Plush bear':19};
function buildPrice(){let p=12;STEMS.forEach(s=>p+=build.stems[s.id]*s.price);p+=WRAPS[build.wrap];build.extras.forEach(e=>p+=EXTRAS[e]);return Math.round(p)}
function buildCount(){return STEMS.reduce((a,s)=>a+build.stems[s.id],0)}
function bouquetSVG(){const blooms=[];STEMS.forEach(s=>{for(let i=0;i<build.stems[s.id];i++)blooms.push(s)});
const cx=160,cy=150;let petals='';
blooms.slice(0,40).forEach((s,i)=>{const ang=i*137.5*Math.PI/180;const r=14+ (i%9)*11;const x=cx+Math.cos(ang)*r*1.25,y=cy+Math.sin(ang)*r*.82;
const rad=s.id==='eucalyptus'?7:s.id==='daisy'?9:13;
petals+=`<g><line x1="${cx}" y1="300" x2="${x}" y2="${y}" stroke="#4a7a5c" stroke-width="2.5"/>
<circle cx="${x}" cy="${y}" r="${rad}" fill="${s.color}" stroke="rgba(0,0,0,.12)"/>
<circle cx="${x}" cy="${y}" r="${rad*.45}" fill="rgba(0,0,0,.14)"/></g>`});
return `<svg viewBox="0 0 320 330" style="width:100%;max-width:380px;display:block;margin:auto" role="img" aria-label="Your bouquet preview">
<rect width="320" height="330" rx="20" fill="var(--sage)"/>${petals}
<path d="M118 268 L202 268 L182 322 L138 322 Z" fill="#c94f6d"/><rect x="118" y="258" width="84" height="14" rx="7" fill="#a83a57"/></svg>`}
function pageBuilder(){$('#app').innerHTML=`<div class="wrap"><section>
<h1>Bouquet builder</h1><p style="color:var(--muted)">Pick your stems, wrap and extras. We tie it exactly as designed — base tying & conditioning $12 included.</p>
<div class="two"><div class="panel" id="buildpanel"></div>
<div><div class="panel" style="text-align:center"><div id="buildsvg"></div>
<p id="buildsummary" style="color:var(--muted)"></p>
<div class="row" style="justify-content:space-between"><span style="font-weight:700">Total</span><b style="font-size:1.6rem;color:var(--green)" id="buildtotal"></b></div>
<p><button class="btn" style="width:100%" onclick="buildToCart()">Add my bouquet to basket</button></p>
<p><button class="btn ghost" style="width:100%" onclick="saveDesign()">Save design to my account</button></p>
<p style="color:var(--muted);font-size:.9rem">⏰ ${cutoffText()}</p></div>
<div class="panel" style="margin-top:20px"><h3>Your card</h3><div class="notecard" id="buildnote">Your message will appear here…</div></div>
</div></div></section></div>`;drawBuilder()}
function drawBuilder(){$('#buildpanel').innerHTML=`<h3>1 · Choose stems</h3>
${STEMS.map(s=>`<div class="stemrow"><span class="dot" style="background:${s.color}"></span>
<div style="flex:1"><b>${s.name}</b><div style="color:var(--muted);font-size:.88rem">${money(s.price)} per stem</div></div>
<span class="qty"><button onclick="stemQty('${s.id}',-1)">−</button><b style="min-width:22px;text-align:center">${build.stems[s.id]}</b><button onclick="stemQty('${s.id}',1)">+</button></span></div>`).join('')}
<h3 style="margin-top:22px">2 · Wrap & presentation</h3>
<select onchange="build.wrap=this.value;drawBuilder()">${Object.entries(WRAPS).map(([k,v])=>`<option ${build.wrap===k?'selected':''} value="${k}">${k}${v?' — +'+money(v):' — included'}</option>`).join('')}</select>
<h3 style="margin-top:22px">3 · Extras</h3>
${Object.entries(EXTRAS).map(([k,v])=>`<label style="display:flex;gap:10px;align-items:center;font-weight:500;margin:8px 0"><input type="checkbox" style="width:auto" ${build.extras.includes(k)?'checked':''} onchange="toggleExtra('${k}',this.checked)"> ${k} <span style="color:var(--muted)">${v?'+'+money(v):'free'}</span></label>`).join('')}
<h3 style="margin-top:22px">4 · Card message</h3>
<textarea rows="2" maxlength="180" placeholder="Write something they'll keep…" oninput="build.card=this.value;document.getElementById('buildnote').textContent=this.value||'Your message will appear here…'">${esc(build.card)}</textarea>`;
$('#buildsvg').innerHTML=bouquetSVG();
const parts=STEMS.filter(s=>build.stems[s.id]).map(s=>build.stems[s.id]+'× '+s.name.toLowerCase());
$('#buildsummary').textContent=buildCount()+' stems · '+parts.join(', ')+' · '+build.wrap+(build.extras.length?' · '+build.extras.join(', '):'');
$('#buildtotal').textContent=money(buildPrice());
const note=$('#buildnote');if(note)note.textContent=build.card||'Your message will appear here…'}
function stemQty(id,d){build.stems[id]=Math.max(0,Math.min(30,build.stems[id]+d));drawBuilder()}
function toggleExtra(e,on){build.extras=on?[...build.extras,e]:build.extras.filter(x=>x!==e);drawBuilder()}
function buildDesc(){const parts=STEMS.filter(s=>build.stems[s.id]).map(s=>build.stems[s.id]+'× '+s.name.toLowerCase());
return parts.join(', ')+' · '+build.wrap+(build.extras.length?' · '+build.extras.join(', '):'')+(build.card?' · card: “'+build.card+'”':'')}
function buildToCart(){if(buildCount()<3){toast('Add at least 3 stems to make a bouquet 🌷');return}
addToCart({key:'custom-'+Date.now(),name:'My Custom Bouquet',detail:buildDesc(),price:buildPrice(),qty:1,img:img(6913143)})}
function saveDesign(){if(buildCount()<3){toast('Add at least 3 stems first 🌷');return}
const u=currentUser();const designs=store.get('designs',[]);
designs.unshift({id:Date.now(),email:u?u.email:'guest',desc:buildDesc(),price:buildPrice(),stems:{...build.stems},date:new Date().toISOString().slice(0,10)});
store.set('designs',designs);toast(u?'Design saved to your dashboard 💐':'Design saved — sign in to keep it in your account')}

/* ---------- subscriptions ---------- */
let subFreq='fortnightly';
const PLANS=[
{name:'Posy',base:38,img:11986473,desc:'A sweet seasonal posy for a desk, bedside or small table.',feats:['12–15 seasonal stems','Glass vase with first delivery','Flower food & care card','Skip or pause any time']},
{name:'Classic',base:55,img:5894086,pop:true,desc:'Our signature bouquet — the one from the shop window.',feats:['20–24 seasonal stems','Ceramic vase with first delivery','Handwritten note each time','Free delivery, always','Skip or pause any time']},
{name:'Abundant',base:82,img:7419624,desc:'A showstopper for large tables, lobbies and receptions.',feats:['32–38 premium stems','Statement vase included','Dedicated florist','Priority same-day swaps','Free delivery, always']}];
const FREQ={weekly:{label:'Weekly',mult:.8,save:'save 20%'},fortnightly:{label:'Fortnightly',mult:.88,save:'save 12%'},monthly:{label:'Monthly',mult:.94,save:'save 6%'}};
function pageSubscriptions(){$('#app').innerHTML=`<div class="wrap"><section>
<h1>Flower subscriptions</h1><p style="color:var(--muted)">Seasonal stems chosen at market, delivered on your rhythm. No lock-in — pause, skip or cancel from your dashboard.</p>
<div class="seg" role="tablist">${Object.entries(FREQ).map(([k,v])=>`<button class="${subFreq===k?'on':''}" onclick="subFreq='${k}';pageSubscriptions()">${v.label} · ${v.save}</button>`).join('')}</div>
<div class="grid3" style="margin-top:30px">${PLANS.map(p=>{const price=Math.round(p.base*FREQ[subFreq].mult);
return `<div class="card plan ${p.pop?'pop':''}">${p.pop?'<span class="popbadge">Most loved</span>':''}
<img class="ph" src="${img(p.img)}" alt="${p.name} subscription bouquet">
<div class="bd"><h3>${p.name}</h3><p class="meta">${p.desc}</p>
<p><span class="price" style="font-size:1.7rem">${money(price)}</span> <span class="meta">per bouquet · ${FREQ[subFreq].label.toLowerCase()}</span></p>
<p class="meta"><s>${money(p.base)}</s> one-off price — you save ${money(p.base-price)} each delivery</p>
<ul style="padding-left:19px;color:var(--muted);margin:6px 0">${p.feats.map(f=>`<li>${f}</li>`).join('')}</ul>
<button class="btn ${p.pop?'':'green'}" style="margin-top:auto" onclick="subscribePlan('${p.name}',${price})">Start ${p.name} ${FREQ[subFreq].label.toLowerCase()}</button>
</div></div>`}).join('')}</div>

<section><h2>How it works</h2><div class="steps">
<div class="step"><div class="n">1</div><h3>Pick a rhythm</h3><p>Weekly for flower lovers, monthly for a gentle refresh. Change any time.</p></div>
<div class="step"><div class="n">2</div><h3>We choose at market</h3><p>Each delivery follows the season — peonies in June, dahlias in September.</p></div>
<div class="step"><div class="n">3</div><h3>Vase swap</h3><p>Leave last time's vase out; we collect it and leave the new bouquet arranged.</p></div>
<div class="step"><div class="n">4</div><h3>Pause freely</h3><p>Holidays, busy weeks, too many flowers — skip a delivery in two taps.</p></div>
</div></section>

<div class="two"><div class="panel"><h3>For offices & venues</h3><p style="color:var(--muted)">Reception desks, restaurants and clinics across the city start Monday with BloomLane. Multi-site plans from $160/month with one invoice.</p>
<button class="btn ghost" onclick="toast('Our studio team will email you a workplace quote 🌿')">Request a workplace quote</button></div>
<div class="panel"><h3>Gift a subscription</h3><p style="color:var(--muted)">Three, six or twelve deliveries with a card on the first. The gift that keeps arriving.</p>
<div class="row"><button class="btn ghost small" onclick="giftSub(3)">3 deliveries</button><button class="btn ghost small" onclick="giftSub(6)">6 deliveries</button><button class="btn ghost small" onclick="giftSub(12)">12 deliveries</button></div></div></div>
</section></div>`}
function subscribePlan(name,price){const u=currentUser();
if(!u){toast('Sign in first so we can manage your subscription');setTimeout(()=>location.href='login.html?next=subscriptions.html',700);return}
openModal(`<button class="x" onclick="closeModal()">✕</button><h3>Start ${name} — ${FREQ[subFreq].label}</h3>
<p>${money(price)} per bouquet, delivered ${subFreq}. First delivery:</p>
<label>First delivery date</label><input type="date" id="subdate" min="${new Date(Date.now()+86400000).toISOString().slice(0,10)}" value="${new Date(Date.now()+2*86400000).toISOString().slice(0,10)}">
<label>Delivery address</label><input id="subaddr" placeholder="Street, building, postcode" value="${esc(u.address||'')}">
<label>Colour preferences (optional)</label><input id="subpref" placeholder="e.g. soft pastels, no lilies">
<div class="err" id="suberr"></div>
<p><button class="btn" style="width:100%" onclick="confirmSub('${name}',${price})">Confirm subscription</button></p>
<p style="color:var(--muted);font-size:.9rem">No payment today — we email before each delivery. Pause or cancel any time.</p>`)}
function confirmSub(name,price){const date=$('#subdate').value,addr=$('#subaddr').value.trim(),pref=$('#subpref').value.trim();
if(!date||addr.length<8){$('#suberr').textContent='Please add a first delivery date and a full address.';return}
const u=currentUser();const subs=store.get('subscriptions',[]);
subs.unshift({id:'SUB-'+Math.random().toString(36).slice(2,7).toUpperCase(),email:u.email,plan:name,freq:subFreq,price,next:date,address:addr,pref,status:'Active'});
store.set('subscriptions',subs);closeModal();toast('Subscription started 🌸 First bouquet '+date)}
function giftSub(n){const price=Math.round(55*.88)*n;
addToCart({key:'gift-sub-'+n+'-'+Date.now(),name:'Gift Subscription × '+n,detail:n+' fortnightly Classic bouquets with gift card',price,qty:1,img:img(5894086)})}

/* ---------- weddings ---------- */
const PACKAGES=[
{name:'Intimate',price:890,img:10074450,desc:'For ceremonies up to 40 guests.',feats:['Bridal bouquet + 2 bridesmaid posies','6 buttonholes','Ceremony arch spray','4 table arrangements','Delivery & setup']},
{name:'Classic',price:1890,img:20711168,pop:true,desc:'Our most-booked package, up to 120 guests.',feats:['Bridal bouquet + 4 bridesmaid bouquets','10 buttonholes & corsages','Full ceremony arch','12 table centrepieces','Cake flowers','On-the-day florist']},
{name:'Grand',price:3400,img:6341518,desc:'Statement florals for 200+ guests.',feats:['Everything in Classic','Hanging installations','Aisle meadows','16+ centrepieces','Reception lounge florals','Two on-the-day florists']}];
function pageWeddings(){$('#app').innerHTML=`<div class="wrap">
<div class="hero"><div><div class="eyebrow">Weddings & events</div>
<h1>Wedding flowers, calmly done.</h1>
<p class="lead">214 weddings last year, zero wilted bouquets. A dedicated florist from first sketch to the last dance.</p>
<div class="row"><a class="btn" href="#consult">Book a free consultation</a><a class="btn ghost" href="#packages">See packages</a></div>
<div class="stats"><div><b>214</b><span>weddings in 2025</span></div><div><b>4.98 ★</b><span>couple rating</span></div><div><b>9 yrs</b><span>of wedding floristry</span></div></div>
</div><div class="heroimg"><img src="${img(20711168)}" alt="Bride holding a pink and white rose bouquet"></div></div>

<section id="packages"><h2>Packages</h2><div class="grid3">
${PACKAGES.map(p=>`<div class="card plan ${p.pop?'pop':''}">${p.pop?'<span class="popbadge">Most booked</span>':''}
<img class="ph" src="${img(p.img)}" alt="${p.name} wedding flowers"><div class="bd"><h3>${p.name}</h3><p class="meta">${p.desc}</p>
<p><span class="price" style="font-size:1.6rem">${money(p.price)}</span> <span class="meta">from</span></p>
<ul style="padding-left:19px;color:var(--muted);margin:6px 0">${p.feats.map(f=>`<li>${f}</li>`).join('')}</ul>
<button class="btn ${p.pop?'':'green'}" style="margin-top:auto" onclick="packageEnquiry('${p.name}',${p.price})">Enquire — ${p.name}</button></div></div>`).join('')}
</div></section>

<section><div class="two">
<div class="panel"><h2 style="font-size:1.5rem">Estimate your floral budget</h2>
<label>Guests</label><input type="range" id="wguests" min="20" max="300" step="10" value="100" oninput="wedCalc()">
<p class="meta" style="color:var(--muted)"><span id="wguestn">100</span> guests · <span id="wtables">10</span> tables</p>
<label>Style</label><select id="wstyle" onchange="wedCalc()"><option value="0.8">Garden & loose</option><option value="1" selected>Classic romantic</option><option value="1.4">Luxury statement</option></select>
<label><input type="checkbox" id="warch" style="width:auto" checked onchange="wedCalc()"> Ceremony arch (+$420)</label>
<label><input type="checkbox" id="whang" style="width:auto" onchange="wedCalc()"> Hanging installation (+$780)</label>
<p style="font-size:1.15rem">Estimated total: <b id="west" style="color:var(--green);font-size:1.5rem"></b></p>
<p class="meta" style="color:var(--muted)">Includes bouquets, buttonholes, centrepieces, delivery and setup. Final quote after consultation.</p></div>

<div class="panel" id="consult"><h2 style="font-size:1.5rem">Book a free consultation</h2>
<form onsubmit="return bookConsult(event)">
<label>Your names</label><input id="cnames" placeholder="Alex & Jordan">
<label>Email</label><input id="cemail" type="email" placeholder="you@example.com">
<label>Wedding date</label><input id="cdate" type="date" min="${new Date().toISOString().slice(0,10)}">
<label>Venue</label><input id="cvenue" placeholder="Venue name & area">
<label>Consultation</label><select id="ctype"><option>At Central studio</option><option>Video call</option><option>At your venue</option></select>
<label>Colours & inspiration</label><textarea id="cnotes" rows="2" placeholder="Blush, cream, lots of greenery…"></textarea>
<div class="err" id="cerr"></div>
<button class="btn" style="width:100%">Request consultation</button></form>
<div id="myconsults"></div></div>
</div></section>

<section><h2>The road to the aisle</h2><div class="steps">
<div class="step"><div class="n">1</div><h3>Consultation</h3><p>Colours, season, venue light — and a moodboard within 48 hours.</p></div>
<div class="step"><div class="n">2</div><h3>Trial bouquet</h3><p>See and hold your bouquet style a month before the day.</p></div>
<div class="step"><div class="n">3</div><h3>Market morning</h3><p>Your stems are bought at dawn, two days before, and conditioned slowly.</p></div>
<div class="step"><div class="n">4</div><h3>On the day</h3><p>We deliver, pin, arrange and quietly disappear before guests arrive.</p></div>
</div></section>
</div>`;wedCalc();drawConsults()}
function wedCalc(){const g=parseInt($('#wguests').value);const tables=Math.ceil(g/10);
$('#wguestn').textContent=g;$('#wtables').textContent=tables;
let total=(650+tables*95+Math.ceil(g/25)*38)*parseFloat($('#wstyle').value);
if($('#warch').checked)total+=420;if($('#whang').checked)total+=780;
$('#west').textContent=money(Math.round(total/10)*10)}
function packageEnquiry(name,price){document.getElementById('consult').scrollIntoView({behavior:'smooth'});
$('#cnotes').value='Interested in the '+name+' package (from '+money(price)+'). ';toast(name+' package noted — tell us your date 💐')}
function bookConsult(e){e.preventDefault();
const names=$('#cnames').value.trim(),email=$('#cemail').value.trim(),date=$('#cdate').value,venue=$('#cvenue').value.trim();
if(names.length<3||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!date){$('#cerr').textContent='Please add your names, a valid email and your wedding date.';return false}
const u=currentUser();const list=store.get('consults',[]);
list.unshift({id:Date.now(),account:u?u.email:'',names,email,date,venue,type:$('#ctype').value,notes:$('#cnotes').value.trim(),status:'Requested'});
store.set('consults',list);$('#cerr').innerHTML='<span class="ok">Consultation requested — we reply within one working day with times. 💐</span>';
toast('Consultation requested');drawConsults();return false}
function drawConsults(){const el=$('#myconsults');if(!el)return;const u=currentUser();
const mine=store.get('consults',[]).filter(c=>!u||c.account===u.email||c.email===u.email);
el.innerHTML=mine.length?'<h3 style="margin-top:20px">Your consultations</h3>'+mine.map(c=>`<p class="meta" style="color:var(--muted)">💐 <b>${esc(c.names)}</b> · wedding ${c.date} · ${esc(c.type)} · <span class="tag">${c.status}</span></p>`).join(''):''}

/* ---------- delivery ---------- */
function pageDelivery(){$('#app').innerHTML=`<div class="wrap"><section>
<h1>Delivery & tracking</h1><p style="color:var(--muted)"><b>${cutoffText()}.</b> Every bouquet travels in water, in a cool van, with a photo on arrival.</p>
<div class="two">
<div class="panel"><h3>Check your postcode</h3>
<label>Delivery postcode</label><div class="row"><input id="pc" placeholder="e.g. 1042" style="flex:1" maxlength="6">
<button class="btn" onclick="checkPostcode()">Check</button></div>
<div id="pcresult" style="margin-top:14px"></div>
<table style="margin-top:16px"><tr><th>Zone</th><th>Fee</th><th>Order by</th><th>Arrives</th></tr>
${ZONES.map(z=>`<tr><td>${z.name} (${z.prefix}xx)</td><td>${money(z.fee)}</td><td>${z.cutoff}</td><td>${z.window}</td></tr>`).join('')}</table>
<p class="meta" style="color:var(--muted)">Free delivery on orders over $75 · Studio pickup always free.</p></div>

<div class="panel"><h3>Track your order</h3>
<label>Order number</label><div class="row"><input id="trackid" placeholder="BL-XXXXXX" style="flex:1">
<button class="btn green" onclick="trackOrder()">Track</button></div>
<div id="trackresult" style="margin-top:16px"><p style="color:var(--muted)">Your order number is in your confirmation and your dashboard.</p></div>
<hr style="border-color:var(--line)">
<h3>Flower care, in 30 seconds</h3>
<p style="color:var(--muted)">Trim stems at an angle, fresh water every two days, keep away from fruit bowls and radiators. Most BloomLane bouquets last 7–10 days; orchids bloom for months.</p></div>
</div>

<section><h2>Our studios</h2><div class="grid">
${STUDIOS.map(s=>`<article class="card"><img class="ph" src="${img(s.img)}" alt="${s.name}" loading="lazy"><div class="bd">
<h3>${s.name}</h3><p class="meta">📍 ${s.addr}<br>🕗 Daily ${s.hours}<br>📞 ${s.phone}</p>
<button class="btn ghost small" onclick="toast('${s.name} set as your pickup studio 🌿')">Pick up from here</button></div></article>`).join('')}
</div></section>
</section></div>`}
function zoneFor(pc){return ZONES.find(z=>pc.startsWith(z.prefix))||null}
function checkPostcode(){const pc=$('#pc').value.trim();const el=$('#pcresult');
if(!/^\d{4}$/.test(pc)){el.innerHTML='<p class="err">Please enter a 4-digit postcode, e.g. 1042.</p>';return}
const z=zoneFor(pc);
el.innerHTML=z?`<div class="panel" style="background:var(--sage)"><b>✅ We deliver to ${pc} (${z.name})</b><br>Fee ${money(z.fee)} · order by ${z.cutoff} for same-day · arrives in ${z.window}.<br><a href="shop.html">Shop bouquets →</a></div>`
:`<div class="panel" style="background:#fbe3ea"><b>Outside our delivery area — for now.</b><br>We deliver to postcodes 10xx–15xx. Studio pickup is always available, and we add new zones every season.</div>`}
function orderStage(o){const mins=(Date.now()-o.placedAt)/60000;
if(o.date>new Date().toISOString().slice(0,10))return 1;
if(mins<20)return 1;if(mins<60)return 2;if(mins<150)return 3;return 4}
function trackOrder(){const id=$('#trackid').value.trim().toUpperCase();const el=$('#trackresult');
const o=store.get('orders',[]).find(x=>x.id===id);
if(!o){el.innerHTML='<p class="err">We could not find order “'+esc(id)+'”. Check the number, or sign in to see your orders.</p>';return}
const stages=[['Order received','Your bouquet is in the studio queue.'],['Being hand-tied','A florist is conditioning and tying your stems.'],['Out for delivery','Your bouquet is in a cool van, travelling in water.'],['Delivered','Handed over with your card. Enjoy!']];
const cur=orderStage(o);
el.innerHTML=`<p><b>${o.id}</b> · ${o.items.map(i=>esc(i.name)).join(', ')}<br><span style="color:var(--muted)">${o.mode==='pickup'?'Pickup':'Delivery'} ${o.date} · ${esc(o.window||'')}</span></p>
<div class="timeline">${stages.map((s,i)=>`<div class="tl ${i<cur?'done':i===cur-1||(cur===4&&i===3)?'now':''} ${i+1<cur?'done':''} ${i+1===cur?'now':''} ${i+1<cur||cur===4&&i===3?'done':''}"><span class="pt"></span><div><b>${s[0]}</b><div style="color:var(--muted);font-size:.92rem">${s[1]}</div></div></div>`).join('')}</div>`}

/* ---------- checkout ---------- */
let co={mode:'delivery',promo:null};
function pageCheckout(){const u=currentUser();const today=new Date().toISOString().slice(0,10);
$('#app').innerHTML=`<div class="wrap"><section><h1>Checkout</h1>
<div class="two"><div class="panel">
<h3>How should it arrive?</h3>
<div class="seg"><button id="chip-delivery" class="${co.mode==='delivery'?'on':''}" onclick="coMode('delivery')">🚲 Delivery</button>
<button id="chip-pickup" class="${co.mode==='pickup'?'on':''}" onclick="coMode('pickup')">🌿 Studio pickup</button></div>
<form id="coform" onsubmit="return placeOrder(event)">
<label>Your name</label><input id="coname" value="${u?esc(u.name):''}" placeholder="Full name">
<label>Email</label><input id="coemail" type="email" value="${u?esc(u.email):''}" placeholder="you@example.com">
<div id="recipient"><label>Recipient name</label><input id="corecip" placeholder="Who is it for?">
<label>Delivery address</label><input id="coaddr" placeholder="Street, building, postcode (10xx–15xx)" value="${u?esc(u.address||''):''}">
<label>Recipient phone (for the courier)</label><input id="cophone" placeholder="+1 555 000 0000"></div>
<div id="pickupsel" style="display:none"><label>Pickup studio</label><select id="costudio">${STUDIOS.map(s=>`<option>${s.name} — ${s.addr}</option>`).join('')}</select></div>
<label>Date</label><input id="codate" type="date" min="${today}" value="${today}">
<label>Time window</label><select id="cowindow"><option>9:00 – 12:00</option><option>12:00 – 15:00</option><option>15:00 – 18:00</option><option>18:00 – 20:00</option></select>
<label>Card message for the order</label><textarea id="cocard" rows="2" maxlength="180" placeholder="Optional — applies to the whole order"></textarea>
<label>Promo code</label><div class="row"><input id="copromo" placeholder="BLOOM10" style="flex:1;text-transform:uppercase">
<button type="button" class="btn ghost" onclick="applyPromo()">Apply</button></div>
<div class="err" id="coerr"></div>
<button class="btn" style="width:100%" id="placebtn">Place order</button>
<p style="color:var(--muted);font-size:.9rem;text-align:center">Pay by card on delivery, or cash at the studio. Freshness guaranteed — if it wilts in 5 days, we replace it.</p>
</form></div>
<div class="panel"><h3>Order summary</h3><div id="coitems"></div><div id="cototals"></div></div>
</div></section></div>`;drawCheckout()}
function coMode(m){co.mode=m;$('#chip-delivery').classList.toggle('on',m==='delivery');$('#chip-pickup').classList.toggle('on',m==='pickup');
$('#recipient').style.display=m==='delivery'?'':'none';$('#pickupsel').style.display=m==='pickup'?'':'none';drawCheckout()}
function coTotals(){const sub=cartSubtotal();let disc=0;
if(co.promo&&PROMOS[co.promo]&&sub>=(PROMOS[co.promo].min||0))disc=sub*PROMOS[co.promo].off;
let fee=0;if(co.mode==='delivery'&&sub-disc<75&&sub>0){const pc=($('#coaddr')?.value||'').match(/\b(1[0-5])\d\d\b/);fee=pc?zoneFor(pc[0]).fee:8}
return{sub,disc,fee,total:Math.max(0,sub-disc+fee)}}
function drawCheckout(){const c=cart();if(!$('#coitems'))return;
$('#coitems').innerHTML=c.length?c.map((it,i)=>`<div class="citem"><img src="${it.img}" alt=""><div style="flex:1"><b>${esc(it.name)}</b>
<div style="color:var(--muted);font-size:.86rem">${esc(it.detail||'')}</div>
<div class="row" style="margin-top:5px"><span class="qty"><button type="button" onclick="coQty(${i},-1)">−</button>${it.qty}<button type="button" onclick="coQty(${i},1)">+</button></span>
<b>${money(it.price*it.qty)}</b><button type="button" class="btn ghost small" onclick="coRemove(${i})">Remove</button></div></div></div>`).join('')
:'<div class="empty">🌷 Your basket is empty.<br><a href="shop.html">Browse bouquets</a></div>';
const t=coTotals();
$('#cototals').innerHTML=c.length?`<table>
<tr><td>Subtotal</td><td style="text-align:right">${money(t.sub)}</td></tr>
${t.disc?`<tr><td>Promo ${co.promo}</td><td style="text-align:right;color:var(--green2)">−${money(t.disc)}</td></tr>`:''}
<tr><td>${co.mode==='delivery'?'Delivery':'Pickup'}</td><td style="text-align:right">${t.fee?money(t.fee):'<b style="color:var(--green2)">Free</b>'}</td></tr>
<tr><td><b>Total</b></td><td style="text-align:right"><b style="font-size:1.25rem">${money(t.total)}</b></td></tr></table>
<p style="color:var(--muted);font-size:.9rem">🌸 You will earn <b>${Math.floor(t.total)} Petal Points</b> with this order.</p>`:'';
const btn=$('#placebtn');if(btn)btn.disabled=!c.length}
function coQty(i,d){const c=cart();c[i].qty+=d;if(c[i].qty<1)c.splice(i,1);setCart(c);drawCheckout()}
function coRemove(i){const c=cart();c.splice(i,1);setCart(c);drawCheckout();toast('Removed')}
function applyPromo(){const code=$('#copromo').value.trim().toUpperCase();const p=PROMOS[code];
if(!p){$('#coerr').textContent='That code is not recognised. Try BLOOM10.';co.promo=null;drawCheckout();return}
if(p.min&&cartSubtotal()<p.min){$('#coerr').textContent=code+' needs a basket of at least '+money(p.min)+'.';co.promo=null;drawCheckout();return}
co.promo=code;$('#coerr').innerHTML='<span class="ok">'+p.label+' 🎉</span>';drawCheckout()}
function placeOrder(e){e.preventDefault();const c=cart();if(!c.length)return false;
const name=$('#coname').value.trim(),email=$('#coemail').value.trim(),date=$('#codate').value;
const recip=$('#corecip').value.trim(),addr=$('#coaddr').value.trim();
const err=m=>{$('#coerr').textContent=m;return false};
if(name.length<2)return err('Please add your name.');
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return err('Please add a valid email for your confirmation.');
if(!date)return err('Please choose a date.');
if(co.mode==='delivery'){if(recip.length<2)return err('Who should receive the flowers?');
const pc=addr.match(/\b(\d{4})\b/);if(addr.length<10||!pc)return err('Please add a full delivery address with a 4-digit postcode.');
if(!zoneFor(pc[1]))return err('Postcode '+pc[1]+' is outside our delivery area (10xx–15xx). Choose pickup or another address.')}
const t=coTotals();const id='BL-'+Math.random().toString(36).slice(2,8).toUpperCase();
const u=currentUser();
const order={id,email,account:u?u.email:'',name,mode:co.mode,recipient:co.mode==='delivery'?recip:name,
address:co.mode==='delivery'?addr:$('#costudio').value,date,window:$('#cowindow').value,
card:$('#cocard').value.trim(),items:c,subtotal:t.sub,discount:t.disc,fee:t.fee,total:t.total,
points:Math.floor(t.total),placedAt:Date.now(),status:'Confirmed'};
const orders=store.get('orders',[]);orders.unshift(order);store.set('orders',orders);
if(u){u.points=(u.points||0)+order.points;if(co.mode==='delivery'&&!u.address)u.address=addr;saveUser(u)}
setCart([]);co.promo=null;
openModal(`<div style="text-align:center"><div style="font-size:3rem">💐</div><h3>Order confirmed, ${esc(name.split(' ')[0])}!</h3>
<p>Order <b>${id}</b> · ${money(t.total)} · ${co.mode==='delivery'?'delivery to '+esc(recip):'pickup'} on ${date}, ${order.window}.</p>
<p style="color:var(--muted)">Confirmation sent to ${esc(email)}. You earned ${order.points} Petal Points. We will text a photo when it arrives.</p>
<p class="row" style="justify-content:center"><a class="btn" href="delivery.html">Track my order</a><a class="btn ghost" href="dashboard.html">My dashboard</a></p></div>`);
toast('Order '+id+' confirmed 💐');drawCheckout();return false}

/* ---------- auth ---------- */
function nextUrl(){const n=new URLSearchParams(location.search).get('next');return n&&/^[a-z-]+\.html$/.test(n)?n:'dashboard.html'}
function pageLogin(){if(currentUser()){location.href='dashboard.html';return}
$('#app').innerHTML=`<div class="wrap"><section style="max-width:460px;margin:auto">
<div class="panel"><h1 style="font-size:2rem">Welcome back 🌸</h1>
<form onsubmit="return doLogin(event)">
<label>Email</label><input id="lemail" type="email" placeholder="you@example.com" autocomplete="email">
<label>Password</label><input id="lpw" type="password" placeholder="Your password" autocomplete="current-password">
<div class="err" id="lerr"></div>
<button class="btn" style="width:100%">Sign in</button></form>
<p style="text-align:center"><a href="forgot.html">Forgot password?</a> · New here? <a href="signup.html">Create account</a></p>
</div></section></div>`}
async function doLogin(e){e.preventDefault();const email=$('#lemail').value.trim().toLowerCase(),pw=$('#lpw').value;
const u=users().find(x=>x.email===email);
if(!u||await hashPw(pw,u.salt)!==u.hash){$('#lerr').textContent='Email or password does not match our records.';return false}
store.set('session',email);toast('Welcome back, '+u.name.split(' ')[0]+' 🌸');
setTimeout(()=>location.href=nextUrl(),500);return false}
function pageSignup(){if(currentUser()){location.href='dashboard.html';return}
$('#app').innerHTML=`<div class="wrap"><section style="max-width:500px;margin:auto">
<div class="panel"><h1 style="font-size:2rem">Join BloomLane</h1>
<p style="color:var(--muted)">Petal Points on every order, saved designs, occasion reminders and one-tap reordering. <b>100 bonus points</b> when you join.</p>
<form onsubmit="return doSignup(event)">
<label>Full name</label><input id="sname" placeholder="Your name" autocomplete="name">
<label>Email</label><input id="semail" type="email" placeholder="you@example.com" autocomplete="email">
<label>Phone</label><input id="sphone" placeholder="+1 555 000 0000" autocomplete="tel">
<label>Password (8+ characters)</label><input id="spw" type="password" autocomplete="new-password">
<label>Confirm password</label><input id="spw2" type="password" autocomplete="new-password">
<div class="err" id="serr"></div>
<button class="btn" style="width:100%">Create account</button></form>
<p style="text-align:center">Already a member? <a href="login.html">Sign in</a></p>
</div></section></div>`}
async function doSignup(e){e.preventDefault();
const name=$('#sname').value.trim(),email=$('#semail').value.trim().toLowerCase(),phone=$('#sphone').value.trim(),pw=$('#spw').value,pw2=$('#spw2').value;
const err=m=>{$('#serr').textContent=m;return false};
if(name.length<2)return err('Please add your name.');
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return err('Please add a valid email address.');
if(users().some(u=>u.email===email))return err('An account with this email already exists — try signing in.');
if(pw.length<8)return err('Password needs at least 8 characters.');
if(pw!==pw2)return err('Passwords do not match.');
const salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
saveUser({name,email,phone,salt,hash:await hashPw(pw,salt),points:100,address:'',joined:new Date().toISOString().slice(0,10)});
store.set('session',email);toast('Welcome to BloomLane 🌸 100 Petal Points added');
setTimeout(()=>location.href='dashboard.html',600);return false}
function pageForgot(){$('#app').innerHTML=`<div class="wrap"><section style="max-width:460px;margin:auto">
<div class="panel"><h1 style="font-size:2rem">Reset password</h1>
<p style="color:var(--muted)">Enter your account email and choose a new password. We will also email you a confirmation.</p>
<form onsubmit="return doForgot(event)">
<label>Email</label><input id="femail" type="email" placeholder="you@example.com">
<label>New password (8+ characters)</label><input id="fpw" type="password" autocomplete="new-password">
<label>Confirm new password</label><input id="fpw2" type="password" autocomplete="new-password">
<div class="err" id="ferr"></div>
<button class="btn" style="width:100%">Set new password</button></form>
<p style="text-align:center"><a href="login.html">Back to sign in</a></p>
</div></section></div>`}
async function doForgot(e){e.preventDefault();const email=$('#femail').value.trim().toLowerCase(),pw=$('#fpw').value,pw2=$('#fpw2').value;
const u=users().find(x=>x.email===email);
const err=m=>{$('#ferr').textContent=m;return false};
if(!u)return err('No account found for that email.');
if(pw.length<8)return err('Password needs at least 8 characters.');
if(pw!==pw2)return err('Passwords do not match.');
u.salt=Math.random().toString(36).slice(2)+Date.now().toString(36);u.hash=await hashPw(pw,u.salt);saveUser(u);
$('#ferr').innerHTML='<span class="ok">Password updated — sign in with your new password. 🌸</span>';toast('Password updated');return false}

/* ---------- dashboard ---------- */
function pageDashboard(){const u=currentUser();
if(!u){$('#app').innerHTML=`<div class="wrap"><section class="empty"><div style="font-size:3rem">🌸</div><h1>Your BloomLane account</h1>
<p>Sign in to see orders, subscriptions, saved designs and Petal Points.</p>
<p><a class="btn" href="login.html">Sign in</a> <a class="btn ghost" href="signup.html">Create account</a></p></section></div>`;return}
const orders=store.get('orders',[]).filter(o=>o.account===u.email||o.email===u.email);
const subs=store.get('subscriptions',[]).filter(s=>s.email===u.email);
const designs=store.get('designs',[]).filter(d=>d.email===u.email);
const reminders=store.get('reminders',[]).filter(r=>r.email===u.email);
const favList=PRODUCTS.filter(p=>favs().includes(p.id));
const tier=u.points>=1000?'Golden Stem':u.points>=500?'Garden Friend':'Seedling';
$('#app').innerHTML=`<div class="wrap"><section>
<div class="row" style="justify-content:space-between"><div><h1>Hello, ${esc(u.name.split(' ')[0])} 🌸</h1>
<p style="color:var(--muted)">${tier} member since ${u.joined||''} · ${esc(u.email)}</p></div>
<button class="btn ghost" onclick="logout()">Sign out</button></div>
<div class="kpi">
<div class="panel"><b>${u.points||0}</b>Petal Points</div>
<div class="panel"><b>${orders.length}</b>Orders</div>
<div class="panel"><b>${subs.filter(s=>s.status==='Active').length}</b>Active subscriptions</div>
<div class="panel"><b>${money(orders.reduce((a,o)=>a+o.total,0))}</b>Flowers sent</div></div>

<div class="two"><div>
<div class="panel"><h3>Recent orders</h3><div id="dashorders">
${orders.length?orders.slice(0,6).map(o=>`<div class="citem"><img src="${o.items[0].img}" alt=""><div style="flex:1">
<b>${o.id}</b> · ${money(o.total)}<div style="color:var(--muted);font-size:.9rem">${o.items.map(i=>esc(i.name)).join(', ')}<br>
${o.mode==='delivery'?'To '+esc(o.recipient):'Pickup'} · ${o.date} ${o.window} · <span class="tag">${o.status}</span></div>
<div class="row" style="margin-top:6px"><button class="btn ghost small" onclick="reorder('${o.id}')">Reorder</button>
<a class="btn ghost small" href="delivery.html">Track</a></div></div></div>`).join('')
:'<p style="color:var(--muted)">No orders yet — your first bouquet is waiting. <a href="shop.html">Shop now</a></p>'}
</div></div>

<div class="panel" style="margin-top:22px"><h3>Subscriptions</h3>
${subs.length?subs.map((s,i)=>`<p><b>${s.plan}</b> · ${s.freq} · ${money(s.price)}/bouquet<br>
<span style="color:var(--muted)">Next: ${s.next} · ${esc(s.address)}${s.pref?' · '+esc(s.pref):''}</span>
<span class="tag ${s.status==='Active'?'':'rose'}">${s.status}</span><br>
<button class="btn ghost small" onclick="subToggle('${s.id}')">${s.status==='Active'?'Pause':'Resume'}</button>
<button class="btn ghost small" onclick="subSkip('${s.id}')">Skip next</button>
<button class="btn ghost small" onclick="subCancel('${s.id}')">Cancel</button></p>`).join('')
:'<p style="color:var(--muted)">No subscriptions yet. <a href="subscriptions.html">Start one from $38</a></p>'}</div>

<div class="panel" style="margin-top:22px"><h3>Saved bouquet designs</h3>
${designs.length?designs.map(d=>`<p><b>${money(d.price)}</b> · ${esc(d.desc)}<br><span style="color:var(--muted)">Saved ${d.date}</span>
<button class="btn ghost small" onclick="designToCart(${d.id})">Add to basket</button></p>`).join('')
:'<p style="color:var(--muted)">Designs you save in the <a href="builder.html">bouquet builder</a> will live here.</p>'}</div>
</div><div>

<div class="panel"><h3>Occasion reminders</h3><p style="color:var(--muted)">We will nudge you 3 days before, with their favourites ready.</p>
<form onsubmit="return addReminder(event)">
<label>Who & what</label><input id="rwho" placeholder="Mum — birthday">
<label>Date</label><input id="rdate" type="date">
<div class="err" id="rerr"></div><button class="btn green small">Add reminder</button></form>
${reminders.length?reminders.map(r=>`<p>🔔 <b>${esc(r.who)}</b> · ${r.date} <button class="btn ghost small" onclick="delReminder(${r.id})">Remove</button></p>`).join(''):''}
</div>

<div class="panel" style="margin-top:22px"><h3>Favourites</h3>
${favList.length?`<div class="grid" style="grid-template-columns:1fr 1fr">${favList.map(productCard).join('')}</div>`
:'<p style="color:var(--muted)">Tap ♥ on any bouquet to keep it here.</p>'}</div>

<div class="panel" style="margin-top:22px"><h3>Profile</h3>
<form onsubmit="return saveProfile(event)">
<label>Name</label><input id="pname" value="${esc(u.name)}">
<label>Phone</label><input id="pphone" value="${esc(u.phone||'')}">
<label>Default delivery address</label><input id="paddr" value="${esc(u.address||'')}" placeholder="Street, building, postcode">
<div class="err" id="perr"></div><button class="btn small">Save profile</button></form>
<p style="color:var(--muted);font-size:.92rem">Petal Points: 1 point per $1 · 200 points = $10 off (code PETAL200 at 200+ points, ask us in studio).</p></div>
</div></div></section></div>`}
function reorder(id){const o=store.get('orders',[]).find(x=>x.id===id);if(!o)return;
const c=cart();o.items.forEach(it=>{const key=it.key+'-re'+Date.now();c.push({...it,key})});setCart(c);
toast('Order '+id+' added to your basket 💐');openDrawer()}
function subToggle(id){const subs=store.get('subscriptions',[]);const s=subs.find(x=>x.id===id);
s.status=s.status==='Active'?'Paused':'Active';store.set('subscriptions',subs);toast('Subscription '+s.status.toLowerCase());pageDashboard()}
function subSkip(id){const subs=store.get('subscriptions',[]);const s=subs.find(x=>x.id===id);
const d=new Date(s.next);d.setDate(d.getDate()+(s.freq==='weekly'?7:s.freq==='fortnightly'?14:30));
s.next=d.toISOString().slice(0,10);store.set('subscriptions',subs);toast('Skipped — next bouquet '+s.next);pageDashboard()}
function subCancel(id){if(!confirm('Cancel this subscription? You can restart any time.'))return;
store.set('subscriptions',store.get('subscriptions',[]).filter(x=>x.id!==id));toast('Subscription cancelled');pageDashboard()}
function designToCart(id){const d=store.get('designs',[]).find(x=>x.id===id);if(!d)return;
addToCart({key:'design-'+id+'-'+Date.now(),name:'My Custom Bouquet',detail:d.desc,price:d.price,qty:1,img:img(6913143)})}
function addReminder(e){e.preventDefault();const who=$('#rwho').value.trim(),date=$('#rdate').value;
if(who.length<3||!date){$('#rerr').textContent='Add who it is for and the date.';return false}
const u=currentUser();const list=store.get('reminders',[]);
list.unshift({id:Date.now(),email:u.email,who,date});store.set('reminders',list);
toast('Reminder set 🔔');pageDashboard();return false}
function delReminder(id){store.set('reminders',store.get('reminders',[]).filter(r=>r.id!==id));pageDashboard()}
function saveProfile(e){e.preventDefault();const u=currentUser();
const name=$('#pname').value.trim();if(name.length<2){$('#perr').textContent='Please add your name.';return false}
u.name=name;u.phone=$('#pphone').value.trim();u.address=$('#paddr').value.trim();saveUser(u);
toast('Profile saved 🌿');renderChrome();return false}

/* ---------- info pages ---------- */
function pageAbout(){$('#app').innerHTML=`<div class="wrap">
<div class="hero"><div><div class="eyebrow">Since 2016</div><h1>Four studios, one flower market, zero wilted promises.</h1>
<p class="lead">BloomLane began as a single stall run by florist Mara Ellison, who believed a bouquet should be tied for a person, not a shelf. Nine years on, 38 florists still start every morning at the market — and still write every card by hand.</p>
<div class="stats"><div><b>38</b><span>florists</span></div><div><b>48,000+</b><span>bouquets delivered</span></div><div><b>92%</b><span>stems from local growers</span></div></div></div>
<div class="heroimg"><img src="${img(5409696)}" alt="BloomLane florists arranging bouquets together"></div></div>
<section><h2>How we work</h2><div class="grid3">
<div class="panel"><h3>🌱 Local first</h3><p style="color:var(--muted)">92% of our stems come from growers within 80 miles. What cannot grow here travels by sea freight, never air.</p></div>
<div class="panel"><h3>♻️ Nothing wasted</h3><p style="color:var(--muted)">Unsold stems become studio posies for care homes every Friday. Wrapping is paper, linen and twine — no plastic film.</p></div>
<div class="panel"><h3>💐 Freshness promise</h3><p style="color:var(--muted)">If your bouquet wilts within five days with normal care, we replace it free. No forms, no fuss.</p></div>
</div></section>
<section><h2>Inside the studios</h2><div class="grid">
${[5414316,3894212,5894101,5409702].map(id=>`<article class="card"><img class="ph" src="${img(id)}" alt="Inside a BloomLane studio" loading="lazy"></article>`).join('')}
</div><p style="text-align:center;margin-top:26px"><a class="btn" href="shop.html">Send flowers today</a></p></section>
</div>`}
function pageContact(){$('#app').innerHTML=`<div class="wrap"><section><h1>Contact us</h1>
<div class="two"><div class="panel"><h3>Send a message</h3>
<form onsubmit="return sendContact(event)">
<label>Your name</label><input id="kname" placeholder="Full name">
<label>Email</label><input id="kemail" type="email" placeholder="you@example.com">
<label>Topic</label><select id="ktopic"><option>An order</option><option>Weddings & events</option><option>Subscriptions</option><option>Workplace flowers</option><option>Something else</option></select>
<label>Message</label><textarea id="kmsg" rows="5" placeholder="How can we help?"></textarea>
<div class="err" id="kerr"></div><button class="btn" style="width:100%">Send message</button></form></div>
<div><div class="panel"><h3>Talk to a florist</h3>
<p>📞 <a href="tel:+15550147710">+1 (555) 014-7710</a> (daily 8:00–20:00)<br>✉️ hello@bloomlane.example<br>💬 Replies within one working day, usually much faster.</p></div>
<div class="panel" style="margin-top:20px"><h3>Studios</h3>
${STUDIOS.map(s=>`<p><b>${s.name}</b><br><span style="color:var(--muted)">${s.addr} · daily ${s.hours} · ${s.phone}</span></p>`).join('')}
</div></div></div></section></div>`}
function sendContact(e){e.preventDefault();
const name=$('#kname').value.trim(),email=$('#kemail').value.trim(),msg=$('#kmsg').value.trim();
if(name.length<2||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||msg.length<10){
$('#kerr').textContent='Please add your name, a valid email and a message of at least 10 characters.';return false}
const list=store.get('messages',[]);list.unshift({id:Date.now(),name,email,topic:$('#ktopic').value,msg});store.set('messages',list);
$('#kerr').innerHTML='<span class="ok">Message sent — a florist will reply within one working day. 🌸</span>';toast('Message sent');e.target.reset();return false}
const FAQS=[
['How fast is same-day delivery?','Order by 14:00 in Central (earlier in outer zones — see the delivery page) and your bouquet arrives within 2–6 hours depending on zone. We text a photo on delivery.'],
['How long will my bouquet last?','With fresh water every two days and a stem trim, most bouquets last 7–10 days. Lilies and orchids last longest; peonies are glorious but brief. Every order includes flower food and a care card.'],
['What if nobody is home?','Our courier calls the recipient, then tries a neighbour. If that fails, the bouquet waits in water at the nearest studio and we re-deliver free the next morning.'],
['Can I choose exact flowers?','Yes — the bouquet builder lets you pick every stem. Or choose Florist\u2019s Choice and tell us what to avoid; we text a photo before it leaves.'],
['Do you deliver to hospitals and offices?','Yes, daily. Add the ward or department and a phone number at checkout so the courier can hand over smoothly. Some wards restrict lilies — we will suggest alternatives.'],
['What is the freshness promise?','If your bouquet wilts within five days with normal care, send us a photo and we replace it free or refund you — your choice.'],
['How do subscriptions work?','Pick a size and rhythm; we deliver seasonal stems and swap the vase. Pause, skip or cancel any time from your dashboard. No payment is taken until each delivery is confirmed by email.'],
['Can I change or cancel an order?','Until your bouquet is tied — usually 60–90 minutes before the delivery window — yes, free of charge. Call +1 (555) 014-7710 with your order number.'],
['Do you do weddings outside the city?','Within 60 miles, yes. Travel is quoted after your free consultation; packages start from $890.'],
['What payment methods do you accept?','Card on delivery, cash at any studio, and invoicing for workplace and wedding accounts.']];
function pageFaq(){$('#app').innerHTML=`<div class="wrap"><section style="max-width:820px;margin:auto">
<h1>Frequently asked questions</h1>
${FAQS.map((f,i)=>`<div class="acc"><button onclick="this.parentElement.classList.toggle('open')">${f[0]}<span>＋</span></button><div class="body">${f[1]}</div></div>`).join('')}
<p style="text-align:center;margin-top:26px">Still curious? <a href="contact.html">Message a florist</a> or call <a href="tel:+15550147710">+1 (555) 014-7710</a>.</p>
</section></div>`}

/* ---------- router ---------- */
document.addEventListener('DOMContentLoaded',()=>{renderChrome();
const page=document.body.dataset.page;
const routes={'index.html':pageIndex,'shop.html':pageShop,'builder.html':pageBuilder,'subscriptions.html':pageSubscriptions,
'weddings.html':pageWeddings,'delivery.html':pageDelivery,'checkout.html':pageCheckout,'login.html':pageLogin,
'signup.html':pageSignup,'forgot.html':pageForgot,'dashboard.html':pageDashboard,'about.html':pageAbout,
'contact.html':pageContact,'faq.html':pageFaq};
(routes[page]||pageIndex)()});
