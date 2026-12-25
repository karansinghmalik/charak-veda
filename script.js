{
const HERO=document.querySelector(".prod img").src;
// ---- SHOP SETTINGS: edit these ----
const SHOP={whatsapp:'918796398633',shipping:49,
  mrp:499,       // full price in rupees. The 40% offer is worked out from it.
  coupon:'LAUNCH40', validTill:'14 Jan 2027',   // launch coupon, 40% off, valid till this date
  off:40,
  maker:'',      // manufacturer name and full address, as printed on the bottle
  licence:''};   // manufacturing licence number, as printed on the bottle
// Real customer reviews only: {text:'...',name:'...',place:'...'}. The section shows once there is one.
const REVIEWS=[];
const PRODUCTS=[{id:'hair-oil',name:"The Charak Veda's Ancient Ayurvedic Hair Oil (100ml)",mrp:SHOP.mrp}];
// -----------------------------------
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const sale=p=>p.mrp?Math.round(p.mrp*(1-SHOP.off/100)):null,rs=n=>'₹'+n.toLocaleString('en-IN'),wa=t=>`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(t)}`;
const priceHtml=p=>p.mrp?`${rs(sale(p))}<s>${rs(p.mrp)}</s>`:`${SHOP.off}% off, price on WhatsApp`;
let qty=get('cv-bag',0),me=get('cv-me',{}),q=1,coupon=get('cv-coupon','');
const F=[['name','Full name','name'],['phone','Phone number','tel'],['address','House, street and area','street-address'],['city','City and state','address-level2'],['pin','PIN code','postal-code']];
const card=p=>`<article class="card"><a class="p" href="#${p.id}"><div class="pic"><span class="tag">Launch special — ${SHOP.off}% off</span><img src="${HERO}" alt=""></div><div class="in" style="padding-bottom:0"><span class="eyebrow">Authentic Ayurveda · Hair oil</span><h3>${esc(p.name)}</h3><p>An authentic, 100% natural Ayurvedic formulation crafted with 20+ potent herbs including Bhringraj, Amla, Brahmi and Hibiscus. Targets hair fall.</p><p class="ticks">✓ 100% Natural · ✓ 20+ Herbs · ✓ Root Nourishment · ✓ No Artificial Preservatives</p><p class="price">${priceHtml(p)}</p><p style="color:var(--deep);font-size:15px">Coupon <b>LAUNCH40</b> · 40% off · Valid till 14 Jan 2027 · Delivery ₹49</p></div></a><div class="in" style="padding-top:6px"><button class="btn" data-add>Add to bag</button></div></article>`;
const list=()=>{const s=$('#sort').value,a=[...PRODUCTS].sort((x,y)=>s=='az'?x.name.localeCompare(y.name):s=='za'?y.name.localeCompare(x.name):(s=='lo'?1:-1)*((sale(x)||0)-(sale(y)||0)));$$('.slot').forEach(e=>e.innerHTML=a.map(card).join(''));$('#n').textContent=a.length+(a.length==1?' product':' products')};
const leaf=(x,y,r,c='#2f7a4a')=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0C9-9 9-24 0-34C-9-24-9-9 0 0" fill="${c}"/>`;
const ring=(n,f)=>Array.from({length:n},(_,i)=>f(i*360/n)).join('');
const HERBS=[
['Bhringraj','Called “king of hair” in Ayurveda and a classic base for hair oils.',leaf(42,82,-70)+leaf(42,82,70)+ring(14,a=>`<ellipse cx="42" cy="20" rx="3.500" ry="11" fill="#fff" stroke="#cfc8a8" transform="rotate(${a} 42 36)"/>`)+'<circle cx="42" cy="36" r="9" fill="#c9a85c"/>'],
['Amla','Indian gooseberry, traditionally used to condition hair.',leaf(46,22,60)+'<circle cx="42" cy="50" r="29" fill="#a9b84a"/><path d="M42 21c-15 14-15 44 0 58M42 21c15 14 15 44 0 58M42 21v58" fill="none" stroke="#dbe39a" stroke-width="2"/>'],
['Brahmi','A creeping herb long used in cooling head-massage oils.','<path d="M42 82V24" stroke="#2f7a4a" stroke-width="3"/>'+[[78,60],[62,60],[46,55]].map(([y,r])=>leaf(42,y,r)+leaf(42,y,-r)).join('')+leaf(42,30,0,'#4d9a5f')],
['Hibiscus','The red flower and its leaves are used in traditional hair care.',leaf(42,60,125)+leaf(42,60,-125)+ring(5,a=>`<ellipse cx="42" cy="22" rx="13" ry="19" fill="#d9482b" stroke="#a92f18" transform="rotate(${a} 42 42)"/>`)+'<path d="M42 42 60 20" stroke="#e8c25a" stroke-width="4" stroke-linecap="round"/>']
];
$('#herbs').innerHTML=HERBS.map(h=>`<div class="hb"><svg viewBox="0 0 84 84" aria-hidden="true">${h[2]}</svg><div><h3>${h[0]}</h3><p>${h[1]}</p></div></div>`).join('');
$('#steps').innerHTML=[['Test','Dab a little on your inner arm and wait 24 hours.'],['Massage','Work a small amount into the scalp with your fingertips.'],['Rest','Smooth what is left through the lengths and leave it on.'],['Wash','Rinse out with a mild shampoo.']].map(s=>`<li><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('');
const fields=pre=>F.map(([k,l,a])=>`<label class="f">${l}<input id="${pre}-${k}" data-k="${k}" autocomplete="${a}" ${k=='phone'?'type="tel"':''} ${k=='pin'?'inputmode="numeric" maxlength="6"':''} value="${esc(me[k]||'')}"></label>`).join('');
const user=()=>{$('#ini').innerHTML=me.name?esc(me.name.trim()[0].toUpperCase()):'<svg viewBox="0 0 24 24" style="width:19px"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-9 16-9 16 0"/></svg>';$('#fields').innerHTML=fields('a')};
const order=()=>{const p=PRODUCTS[0],s=sale(p);return `Hello The Charak Veda, I'd like to order:\n${qty} x ${p.name}\n${s?`MRP: ${rs(p.mrp*qty)}\nCoupon ${coupon==SHOP.coupon?SHOP.coupon:SHOP.coupon+' (launch offer)'}: 40% off, -${rs((p.mrp-s)*qty)}\nTotal: ${rs(s*qty+SHOP.shipping)} including ${rs(SHOP.shipping)} delivery`:'Please confirm the launch price, plus ₹'+SHOP.shipping+' delivery'}\n\nDeliver to:\n${F.map(f=>me[f[0]]||'').join('\n')}`};
const bag=()=>{put('cv-bag',qty);$('#count').hidden=!qty;$('#count').textContent=qty;const p=PRODUCTS[0],s=sale(p);
$('#bag').innerHTML=qty?`<div class="line"><img src="${HERO}" alt=""><div><strong style="font-weight:500">${esc(p.name)}</strong><div style="display:flex;align-items:center;margin-top:8px"><span class="qty" style="margin:0"><button data-q="-1" aria-label="Fewer">−</button><output>${qty}</output><button data-q="1" aria-label="More">+</button></span><button class="link" data-q="0">Remove</button></div></div></div>
<div class="sum">${s?`<div><span>MRP (${rs(p.mrp)} x ${qty})</span><span>${rs(p.mrp*qty)}</span></div><div><span>Coupon LAUNCH40 (40% off)</span><span>-${rs((p.mrp-s)*qty)}</span></div><div><span>Items</span><span>${rs(s*qty)}</span></div>`:`<div><span>Items</span><span>Confirmed on WhatsApp</span></div>`}<div><span>Delivery</span><span>${rs(SHOP.shipping)}</span></div>${s?`<div style="font-weight:500"><span>Total</span><span>${rs(s*qty+SHOP.shipping)}</span></div>`:''}</div><div class="coupon"><label class="f">Coupon code<input id="cpn" placeholder="LAUNCH40" autocomplete="off" style="text-transform:uppercase" value="${esc(coupon)}"></label><button class="btn alt" type="button" id="applycpn">Apply coupon</button><p id="cpnmsg" class="note" role="status">${coupon==SHOP.coupon?'LAUNCH40 applied: 40% off is included in your total. Offer valid till 14 Jan 2027.':'Launch offer: 40% off, valid till 14 Jan 2027.'}</p></div><h3 style="margin-bottom:12px">Deliver to</h3>${fields('c')}<p class="err" id="err" role="alert"></p><a class="btn" id="send" href="${esc(wa(order()))}" target="_blank" rel="noopener">Send order on WhatsApp</a><p class="note" style="margin-top:12px">Prepaid orders only, no returns. WhatsApp opens with your order written out; press send there and we'll reply with how to pay.</p>`:`<p>Your bag is empty.</p><a class="btn" href="#products">Shop now</a>`};
const open=id=>{$$('dialog[open]').forEach(d=>d.close());if(id=='search')find();$('#'+id).showModal()};
const add=n=>{qty=Math.min(20,qty+n);bag();open('cart')};
const PAGES=[['hair-oil',"Ancient Ayurvedic Hair Oil (100ml)",'bhringraj amla brahmi hibiscus herbs natural price'],['film','Watch the film','video film ad movie hair fall story'],['products','Products','shop offer launch'],['faq','Questions','shipping returns cash delivery order pay cod'],['contact','Contact us','whatsapp phone email instagram'],['privacy','Privacy policy','data details']];
const find=()=>{const t=$('#sq').value.trim().toLowerCase(),r=PAGES.filter(p=>!t||p.join(' ').toLowerCase().includes(t));$('#res').innerHTML=r.map(p=>`<a href="#${p[0]}">${p[1]}</a>`).join('')||'<p>Nothing matches. Try “hair oil” or “shipping”.</p>'};
const route=()=>{const h=location.hash.slice(1),k=$$('[data-page]').some(s=>s.dataset.page==h)?h:'home';$$('[data-page]').forEach(s=>s.hidden=s.dataset.page!=k);scrollTo(0,0)};
document.addEventListener('click',e=>{const t=e.target,b=t.closest('[data-open],[data-x],[data-add],[data-q]'),a=t.closest('a[href^="#"]');
 if(b){if(b.dataset.open){e.preventDefault();open(b.dataset.open);return}if('x'in b.dataset)b.closest('dialog').close();if('add'in b.dataset)add(1);if(b.dataset.q){qty=+b.dataset.q?Math.min(20,Math.max(0,qty+ +b.dataset.q)):0;bag()}}
 if(a){e.preventDefault();const h=a.getAttribute('href');$$('dialog[open]').forEach(d=>d.close());if(location.hash==h)scrollTo(0,0);else location.hash=h;setTimeout(route)}
 if(t.matches('dialog'))t.close();
 if(t.id=='send'){const miss=F.filter(f=>!(me[f[0]]||'').trim()).map(f=>f[1].toLowerCase()),m=miss.length?'Please add your '+miss.join(', ')+'.':!/^\d{6}$/.test(me.pin.trim())?'The PIN code needs 6 digits.':me.phone.replace(/\D/g,'').length<10?'The phone number needs at least 10 digits.':'';$('#err').textContent=m;if(m)e.preventDefault();else{t.href=wa(order());user()}}});
$('#bag').addEventListener('input',e=>{if(e.target.dataset.k){me[e.target.dataset.k]=e.target.value;put('cv-me',me);$('#send').href=wa(order())}});
$('#bag').addEventListener('click',e=>{if(e.target.id=='applycpn'){const v=($('#cpn').value||'').trim().toUpperCase();coupon=v==SHOP.coupon?SHOP.coupon:'';put('cv-coupon',coupon);bag();const m=$('#cpnmsg');if(m)m.textContent=v==SHOP.coupon?'LAUNCH40 applied: 40% off is included in your total. Offer valid till 14 Jan 2027.':(v?'That code does not match. The launch code is LAUNCH40 (all caps).':'Please type LAUNCH40 (all caps).');const s=$('#send');if(s)s.href=wa(order())}});
$('#acc').addEventListener('submit',e=>{e.preventDefault();$$('#fields input').forEach(i=>me[i.dataset.k]=i.value.trim());put('cv-me',me);user();bag();$('#saved').textContent='Saved.'});
$('#clr').onclick=()=>{me={};put('cv-me',me);user();bag();$('#saved').textContent='Your details have been cleared.'};
$('#sq').oninput=find;$('#sort').onchange=list;
const setQ=n=>{q=Math.min(20,Math.max(1,n));$('#q').textContent=q};$('#dn').onclick=()=>setQ(q-1);$('#up').onclick=()=>setQ(q+1);$('#add').onclick=()=>{add(q);setQ(1)};
$('#now').href=wa("Hello The Charak Veda, I have a question about the Ayurvedic Hair Oil (100ml).");$$('.wa').forEach(a=>a.href=wa('Hello The Charak Veda,'));$$('[data-price]').forEach(e=>e.innerHTML=priceHtml(PRODUCTS[0]));
$$('[data-hero]').forEach(i=>i.src=HERO);
if(REVIEWS.length){$('#reviews').hidden=false;$('.revs').innerHTML=REVIEWS.map(v=>`<blockquote><p>${esc(v.text)}</p><cite>${esc(v.name)}, ${esc(v.place)}</cite></blockquote>`).join('')}
if(SHOP.maker||SHOP.licence){$('#seller').hidden=false;$('#seller p').textContent=[SHOP.maker,SHOP.licence&&'Licence no. '+SHOP.licence].filter(Boolean).join('. ')}
// ---- motion ----
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,home=$('[data-page=home]');
$('.run div').innerHTML=Array(2).fill(['Bhringraj','Amla','Brahmi','Hibiscus','Slow-brewed','100% natural','20+ herbs','No artificial preservatives'].map(t=>`<span>${t} &nbsp;✦&nbsp; </span>`).join('').repeat(2)).join('');
// gold cranes
const crane=`<svg viewBox="0 0 210 130"><g fill="#c08f35"><g class="wg far"><path d="M92 60C84 34 62 14 34 6c10 9 14 15 16 20-8-3-14-4-20-3 12 5 18 10 21 14-7-1-12 0-17 2 18 4 34 14 48 24z" opacity=".65"/></g></g><g fill="#ffe3a0"><path d="M70 63C84 54 108 52 122 60c14 6 26 2 40-6l18-8 3 4-17 9c-16 10-30 13-46 9-16 5-34 4-50-5z"/><path d="M72 63 14 72M72 65 18 78" stroke="#ffe3a0" stroke-width="2" fill="none"/><circle cx="182" cy="47" r="5"/><path d="m185 44 21 3-21 3z" fill="#c08f35"/><path d="M178 44a5 5 0 0 1 8 0z" fill="#e0482b"/><g class="wg"><path d="M118 60C114 34 98 12 70 0c8 10 12 17 13 23-8-4-14-6-21-6 11 7 17 13 20 18-7-2-13-2-19 0 15 5 26 15 35 27z"/></g></g></svg>`;
$('#sky').innerHTML=[[15,7,30,-15],[11,20,34,-19],[8,4,37,-24],[12,62,42,-26],[7,74,45,-31]].map(([w,t,d,l])=>`<div class="cr" style="width:clamp(${w*5}px,${w}vw,${w*16}px);top:${t}%;animation-duration:${d}s;animation-delay:${l}s${still?`;left:${t*1.2}%`:''}">${crane}</div>`).join('');
// herbs in orbit
const orb=$('#orb'),O=[...HERBS.map((x,i)=>[i*Math.PI/2,.47,x[2]]),...Array.from({length:9},(_,i)=>[i*.7+.4,.36,'<circle cx="42" cy="42" r="7" fill="#ffe3a0"/>'])];
orb.innerHTML=O.map(o=>`<div><svg viewBox="0 0 84 84">${o[2]}</svg></div>`).join('');const OE=[...orb.children];
let mx=0,my=0,sx=0,sy=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
const orbit=t=>{const W=orb.parentNode.clientWidth;O.forEach((o,i)=>{const a=o[0]+t*(i<4?.32:-.5),z=Math.sin(a),s=.72+.34*z;OE[i].style.transform=`translate(${Math.cos(a)*W*o[1]}px,${z*W*o[1]*.3}px) scale(${s})`;OE[i].style.zIndex=z>0?7:3;OE[i].style.opacity=.55+.45*(z+1)/2});
 $('#cut').style.transform=`translate(${sx*-26}px,${Math.sin(t*.9)*10+sy*-16}px) rotate(${Math.sin(t*.6)*1.6+sx*5}deg)`};
// liquid gold, drawn on the graphics chip
const cv=$('#gl'),gl=cv.getContext('webgl',{antialias:false,powerPreference:'low-power'});let paint=()=>{};
if(gl){const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);return o},P=gl.createProgram();
gl.attachShader(P,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
gl.attachShader(P,sh(gl.FRAGMENT_SHADER,`precision highp float;uniform vec2 r,m;uniform float t;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float F(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+17.;a*=.5;}return v;}
void main(){vec2 u=(gl_FragCoord.xy-.5*r)/min(r.x,r.y);u+=m*.12;vec2 q=vec2(F(u*1.3+t*.05),F(u*1.3+vec2(5.2,1.3)-t*.04));vec2 w=vec2(F(u*1.4+q*2.4+t*.06),F(u*1.4+q*2.4+vec2(8.3,2.8)));float f=F(u*1.2+w*2.2);
float e=.012,g=F(u*1.2+w*2.2+vec2(e,e))-f;float vein=pow(1.-abs(f*2.-1.),9.);
vec3 c=mix(vec3(.018,.07,.042),vec3(.05,.19,.115),f*1.3);c=mix(c,vec3(.74,.48,.13),smoothstep(.40,.66,w.x)*.95);c+=vec3(1.,.76,.32)*vein*smoothstep(.34,.6,q.y)*.95;c+=vec3(1.,.88,.6)*pow(max(g*22.,0.),3.)*.16;
vec2 k=gl_FragCoord.xy/r;c*=mix(1.,.34,smoothstep(.62,.0,k.x)*step(r.y,r.x));c*=mix(1.,.36,smoothstep(.5,.1,k.y)*step(r.x,r.y));gl_FragColor=vec4(c,1.);}`));
gl.linkProgram(P);if(gl.getProgramParameter(P,gl.LINK_STATUS)){gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');const L=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(L);gl.vertexAttribPointer(L,2,gl.FLOAT,false,0,0);const U=k=>gl.getUniformLocation(P,k),ur=U('r'),ut=U('t'),um=U('m');
paint=t=>{const w=Math.round(cv.clientWidth*.6),H=Math.round(cv.clientHeight*.6);if(!w)return;if(cv.width!=w||cv.height!=H){cv.width=w;cv.height=H;gl.viewport(0,0,w,H)}gl.uniform2f(ur,w,H);gl.uniform1f(ut,t+20);gl.uniform2f(um,sx,-sy);gl.drawArrays(gl.TRIANGLES,0,3)}}else cv.hidden=true}else cv.hidden=true;
// the brew fills as you scroll
const brew=$('#brew'),HB=$$('.hb');$('#fall').innerHTML=HERBS.map(x=>`<g>${x[2]}</g>`).join('');$('#bub').innerHTML=Array.from({length:12},(_,i)=>`<circle r="${2+i%4}" fill="#fff3cf" opacity=".55"/>`).join('');const FL=[...$('#fall').children],BB=[...$('#bub').children];
const wave=(y,a,p)=>{let d=`M30 ${y}`;for(let x=30;x<=370;x+=17)d+=`L${x} ${(y+Math.sin(x*.028+p)*a+Math.sin(x*.051-p*1.3)*a*.5).toFixed(1)}`;return d+'V430H30Z'};
const pour=(t,k)=>{const y=404-k*236;$('#w1').setAttribute('d',wave(y,7,t*1.6));$('#w2').setAttribute('d',wave(y-7,9,-t*1.2+2));
 FL.forEach((g,i)=>{const u=Math.max(0,Math.min(1,k*4.4-i)),yy=-40+u*(y+10);g.setAttribute('transform',`translate(${158+Math.sin(u*5+i)*26} ${yy}) rotate(${u*200} 42 42)`);g.style.opacity=u<=0||u>=1?0:Math.min(1,u*6,(1-u)*5)});
 BB.forEach((c,i)=>{const u=(t*(.1+i%3*.05)+i*.21)%1;c.setAttribute('cx',90+i*20+Math.sin(t+i)*6);c.setAttribute('cy',410-u*(410-y));c.style.opacity=.5*(1-u)});
 $('#cnt').textContent=k>.93?'20+':Math.round(k*20);HB.forEach((e,i)=>e.classList.toggle('on',k*4.4>i+.35))};
if(!still){brew.classList.add('live');let hidden=0;document.addEventListener('visibilitychange',()=>hidden=document.hidden);
const tick=ms=>{requestAnimationFrame(tick);if(hidden||home.hidden)return;const t=ms/1000;sx+=(mx-sx)*.06;sy+=(my-sy)*.06;if(scrollY<innerHeight*1.2){orbit(t);paint(t)}const b=brew.getBoundingClientRect();if(b.top<innerHeight&&b.bottom>0)pour(t,Math.max(0,Math.min(1,-b.top/(b.height-innerHeight)*1.12)))};requestAnimationFrame(tick)}
else setTimeout(()=>{orbit(1);paint(1);pour(1,1)});
if(!still&&matchMedia('(hover:hover)').matches)$$('.prod .pic').forEach(e=>{e.classList.add('t3');e.onpointermove=v=>{const b=e.getBoundingClientRect();e.style.transform=`perspective(900px) rotateY(${((v.clientX-b.left)/b.width-.5)*12}deg) rotateX(${(.5-(v.clientY-b.top)/b.height)*12}deg)`};e.onpointerleave=()=>e.style.transform=''});
addEventListener('hashchange',route);list();user();bag();route();
}
