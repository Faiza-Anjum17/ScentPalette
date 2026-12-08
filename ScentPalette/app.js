const $ = (s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const A='assets/';
const notes=[
 {id:'rose',name:'Rose',family:'Floral',desc:'Soft • Romantic • Floral',color:'#df79ad',img:'note-rose.png.webp',layer:'Top'},
 {id:'oud',name:'Oud',family:'Woody',desc:'Rich • Warm • Woody',color:'#a67b60',img:'note-oud.png.webp',layer:'Middle'},
 {id:'bergamot',name:'Bergamot',family:'Citrus',desc:'Bright • Crisp • Citrus',color:'#e8bd79',img:'note-bergamot.png.webp',layer:'Top'},
 {id:'seamist',name:'Sea Mist',family:'Fresh',desc:'Airy • Clean • Fresh',color:'#83b9ad',img:'note-seamist.png.png',layer:'Top'},
 {id:'cardamom',name:'Cardamom',family:'Spicy',desc:'Exotic • Warm • Spicy',color:'#b6a27c',img:'note-cardamom.png.webp',layer:'Middle'},
 {id:'amber',name:'Amber',family:'Woody',desc:'Sweet • Warm • Deep',color:'#d8aa70',img:'note-amber.png.webp',layer:'Base'},
];
const defaults=[
 {id:1,name:'Rose Oud',desc:'Warm rose over deep oud. Rich and bold.',date:'12 Oct',notes:[['rose',40],['oud',35],['amber',25]],image:'blend-roseoud.png.webp'},
 {id:2,name:'Citrus Dawn',desc:'Bright lemon and bergamot with soft musk.',date:'14 Oct',notes:[['bergamot',55],['jasmine',25],['musk',20]],image:'blend-citrusdawn.png.webp'},
 {id:3,name:'Midnight Amber',desc:'Sweet amber with a hint of vanilla.',date:'16 Oct',notes:[['amber',50],['oud',30],['cardamom',20]],image:'blend-midnightamber.png.webp'},
 {id:4,name:'Fresh Linen',desc:'Clean cotton and white tea with jasmine.',date:'18 Oct',notes:[['seamist',45],['jasmine',30],['musk',25]],image:'blend-freshlinen.png.webp'}
];
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const set=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
let state={page:'landing',user:get('sp_user',null),selected:[],mix:{},intensity:50,blendName:'My Signature Blend',bottle:{shape:'Round',size:50,cap:'Textured Cap',name:'',color:'#fffaf7'},saved:get('sp_saved',[]),compare:[],search:'',family:'All',timeline:3,playing:false,silhouetteLayers:{Top:true,Middle:true,Base:true},silhouetteStyle:'All Layers'};
if(!state.saved.length){state.saved=defaults;set('sp_saved',defaults)}
function toast(msg){let t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),2500)}
function landingNav(){return `<header class="topbar landing-topbar"><div class="brand"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M20 31C10 31 6 25 7 18c5 1 9 4 11 9-1-9 1-15 2-18 2 3 4 9 3 18 2-5 6-8 11-9 1 7-3 13-13 13Z"/><path d="M13 31c2 3 12 3 14 0M20 31v4"/></svg></span><span>ScentPalette</span></div><button class="btn landing-login" onclick="go('login')">Login</button></header>`}
function nav(){return `<header class="topbar"><div class="brand"><span class="brand-mark">♧</span>ScentPalette</div><button class="menu-toggle" onclick="toggleMenu()">☰</button><nav class="nav" id="nav">${[['home','Home'],['library','Blend Studio'],['saved','Saved Blends'],['profile','Profile'],['help','Help']].map(([p,l])=>`<button class="${state.page===p?'active':''}" onclick="go('${p}')">${l}</button>`).join('')}<button class="iconbtn" onclick="go('library')" title="Search notes">⌕</button><button class="iconbtn" onclick="go('saved')" title="Saved blends">♡</button><button class="iconbtn" onclick="go('profile')" title="Profile">♙</button></nav></header>`}
function shell(content){$('#app').innerHTML=nav()+`<main class="main ${state.page==='saved'?'saved-main':''}">${content}</main>`;window.scrollTo(0,0)}
function go(page){state.page=page;render()}
function toggleMenu(){$('#nav').classList.toggle('open')}
function render(){
 if(state.page==='landing')return landing();
 if(['login','register','reset','account-ready','reset-done','support','support-done','order-done','onboarding'].includes(state.page))return authPage();
 let content='';
 switch(state.page){
 case 'home':content=home();break;case 'library':content=library();break;case 'canvas':content=canvas();break;case 'silhouette':content=silhouette();break;case 'timeline':content=timeline();break;case 'bottle':content=bottle();break;case 'saved':content=saved();break;case 'compare':content=compare();break;case 'checkout':content=checkout();break;case 'profile':content=profile();break;case 'help':content=help();break;default:content=home()
 }shell(`<main class="main">${content}</main>`)
}
function landing(){ $('#app').innerHTML=landingNav()+`<main class="landing"><section class="landing-hero"><div class="copy"><h1>Blend scents<br>you can <span>see</span></h1><p>ScentPalette turns scent notes into colours and shapes, so you can design a perfume that feels like you.</p><div class="row wrap"><button class="btn" onclick="go('onboarding')">Get Started →</button><button class="btn secondary" onclick="go('onboarding')">See how it works</button></div></div></section><section class="landing-steps"><div class="step"><span class="feature-icon" aria-hidden="true">◎</span><div><b>See</b><p>Explore scent notes as colours.</p></div></div><div class="step"><span class="feature-icon" aria-hidden="true">♧</span><div><b>Blend</b><p>Mix notes to create your blend.</p></div></div><div class="step"><span class="feature-icon" aria-hidden="true">▣</span><div><b>Save</b><p>Keep your favourite creations.</p></div></div></section></main>`}
function home(){return `<h2>Welcome back</h2><section class="hero"><div><h1>Create your own scent</h1><p>Pick notes, mix them and see your blend as colour.</p><button class="btn gold" onclick="go('library')">Start Blending →</button></div></section><div class="grid four">${[['♧','Blend Studio','Create your own fragrance','library','card1.png.webp'],['✧','Recommendations','Discover scents for you','library','card4.png.png'],['♧','Saved Blends','Your favourite creations','saved','card3.png.png'],['♙','Profile','Manage your account','profile','card2.png.png']].map(x=>`<article class="card tile"><img src="${A+x[4]}"><div class="tile-content"><h3>${x[1]}</h3><p class="small muted">${x[2]}</p><button class="btn secondary" onclick="go('${x[3]}')">Open →</button></div></article>`).join('')}</div>`}
function library(){let filtered=notes.filter(n=>(state.family==='All'||n.family===state.family)&&(`${n.name} ${n.family} ${n.desc}`).toLowerCase().includes(state.search.toLowerCase()));return `<h2>Note Library</h2><p class="muted">Browse scent notes shown as colours and shapes.</p><div class="layout-library"><aside class="card"><input class="search" placeholder="⌕ Search notes" value="${state.search}" oninput="filterNotes(this.value)"><h3 style="margin-top:18px">Scent Family</h3>${['All','Floral','Woody','Citrus','Fresh','Spicy'].map(f=>`<label class="checkline"><input type="radio" name="family" ${state.family===f?'checked':''} onchange="state.family='${f}';render()"> ${f}</label>`).join('')}</aside><section class="grid three">${filtered.map(n=>`<article class="card note-card"><img src="${A+n.img}" alt="${n.name}"><div class="body"><b>${n.name}</b><p>${n.desc}</p><button class="btn ${state.selected.includes(n.id)?'soft':''}" onclick="toggleNote('${n.id}')">${state.selected.includes(n.id)?'Added ✓':'Add'}</button></div></article>`).join('')||'<p class="muted">No scent notes match your search.</p>'}</section><aside class="card"><h3>Selected Notes</h3>${state.selected.map(id=>{let n=notes.find(x=>x.id===id);return `<div class="selected-note"><span>${n.name}</span><button onclick="toggleNote('${id}')">×</button></div>`}).join('')||'<p class="small muted">Choose notes to begin your blend.</p>'}<button class="btn" style="width:100%;margin-top:16px" ${state.selected.length<1?'disabled':''} onclick="initCanvas()">Go to Canvas →</button></aside></div>`}
function filterNotes(q){let term=q.toLowerCase();$$('.note-card').forEach(card=>card.style.display=card.textContent.toLowerCase().includes(term)?'block':'none')}
function updateMix(id,value){state.mix[id]=Number(value);normalizeMix(id);$$('.range-row').forEach(row=>{let label=row.querySelector('.row b:last-child');let input=row.querySelector('input[type=range]');if(label&&input){let noteNameText=row.querySelector('.row span')?.textContent||'';let found=notes.find(n=>noteNameText.includes(n.name));if(found){label.textContent=(state.mix[found.id]||0)+'%';input.value=state.mix[found.id]||0}}});let dots=$$('.blend-dots span');currentMix().forEach((x,i)=>{if(dots[i])dots[i].style.background=x.note.color})}
function toggleLayer(el,layer){state.silhouetteLayers[layer]=el.checked;render()}
function toggleNote(id){if(state.selected.includes(id))state.selected=state.selected.filter(x=>x!==id);else{state.selected.push(id);state.mix[id]=Math.round(100/state.selected.length)}if(state.selected.length){let v=Math.floor(100/state.selected.length);state.selected.forEach((x,i)=>state.mix[x]=i===state.selected.length-1?100-v*(state.selected.length-1):v)}render()}
function initCanvas(){if(!state.selected.length){toast('Please select at least one note');return}go('canvas')}
function currentMix(){let ids=state.selected.length?state.selected:Object.keys(state.mix);return ids.map(id=>({note:notes.find(n=>n.id===id),value:Number(state.mix[id]||0)})).filter(x=>x.note)}
function normalizeMix(changed){let items=currentMix();let total=items.reduce((s,x)=>s+x.value,0);if(total===100)return;if(!items.length)return;let others=items.filter(x=>x.note.id!==changed);let remain=100-(state.mix[changed]||0);let sum=others.reduce((s,x)=>s+x.value,0);others.forEach((x,i)=>state.mix[x.note.id]=sum?Math.round(x.value/sum*remain):Math.floor(remain/others.length));let final=items.reduce((s,x)=>s+(x.note.id===changed?state.mix[changed]:state.mix[x.note.id]),0);if(others.length)state.mix[others[others.length-1].note.id]+=100-final}
function canvas(){
 const items=currentMix();
 const texture={rose:'canvas-rose.png.png',oud:'canvas-gold.png.png',amber:'canvas-iridescent.png.png'};
 return `<h2 class="canvas-page-title">Formulation Canvas</h2>
 <div class="canvas-grid">
  <section class="card canvas-notes">
   <h3>Your Notes</h3>
   ${items.map(x=>`<div class="range-row"><div class="row"><span><i class="note-dot" style="background:${x.note.color}"></i>${x.note.name}</span><b>${x.value}%</b></div><input aria-label="${x.note.name} percentage" type="range" min="0" max="100" value="${x.value}" oninput="updateMix('${x.note.id}',this.value)" onchange="render()"></div>`).join('')}
   <button class="btn secondary add-note-btn" onclick="go('library')">+ Add note</button>
  </section>
  <section class="card canvas-stage">
   <div class="blend-visual">
    <div class="blend-ring"></div>
    ${items.slice(0,3).map((x,i)=>`<div class="blend-orb blend-orb-${i}" style="--orb-color:${x.note.color};--orb-opacity:${Math.min(.95,.58+x.value/220)}"><img src="${A+(texture[x.note.id]||'canvas-iridescent.png.png')}" alt="" aria-hidden="true"></div>`).join('')}
   </div>
   <div class="blend-dots">${items.map(x=>`<span style="background:${x.note.color}"></span>`).join('')}</div>
   <div class="range-row intensity-row"><div class="row"><b>Mix intensity</b><b>${state.intensity}%</b></div><input aria-label="Mix intensity" type="range" min="0" max="100" value="${state.intensity}" oninput="state.intensity=+this.value;this.previousElementSibling.lastElementChild.textContent=this.value+'%';document.querySelectorAll('.blend-orb').forEach(el=>el.style.opacity=Math.min(.95,.58+Number(this.value)/220))" onchange="render()"></div>
  </section>
  <section class="card summary">
   <h3>Blend Summary</h3>
   <div class="field"><input aria-label="Blend name" value="${escapeHtml(state.blendName)}" placeholder="Blend Name" oninput="state.blendName=this.value"></div>
   <div class="summary-list">${items.map(x=>`<div>${x.note.name} ${x.value}%</div>`).join('')}</div>
   <button class="btn secondary summary-action" onclick="go('silhouette')">View Scent Silhouette</button>
   <button class="btn secondary summary-action" onclick="go('timeline')">View Evaporation Timeline</button>
   <button class="btn summary-action" onclick="saveBlend()">Save Blend</button>
   <button class="btn summary-action" onclick="go('bottle')">Bottle Customizer</button>
  </section>
 </div>`
}
function silhouette(){
 const items=currentMix();
 const layers=['Top','Middle','Base'];
 const layerColors={Top:'#df8ab7',Middle:'#c89a7c',Base:'#e9c78f'};
 const shown=items.filter(x=>state.silhouetteLayers[x.note.layer]!==false);
 const style=state.silhouetteStyle||'All Layers';
 return `<h2 class="silhouette-page-title">Scent Silhouette</h2>
 <div class="silhouette-grid">
  <section class="card silhouette-legend">
   <h3>Legend</h3>
   ${items.map(x=>`<div class="legend-item"><i style="background:${x.note.color}"></i><span><b>${x.note.name}</b><small>${x.note.layer} Layer</small></span></div>`).join('')}
   <hr>
   <p class="small muted">The layer order shows how the scent unfolds over time.</p>
   <p class="small muted">A visual guide, not the actual smell.</p>
  </section>
  <section class="card silhouette-center">
   <h3>Blend Silhouette</h3>
   <div class="silhouette-art style-${style.toLowerCase().replaceAll(' ','-')}">
    <div class="silhouette-halo"></div>
    ${shown.map(x=>`<div class="silhouette-layer layer-${x.note.layer.toLowerCase()}" style="--layer-color:${layerColors[x.note.layer]||x.note.color};--layer-opacity:${Math.min(1,.55+state.intensity/220)}">${x.note.layer}</div>`).join('')}
    ${shown.length===0?'<p class="empty-layers">Select a layer to display</p>':''}
   </div>
   <p class="silhouette-order">Layering of your blend: ${items.map(x=>x.note.name).join(' → ')}</p>
  </section>
  <section class="silhouette-controls-column">
   <section class="card silhouette-controls">
    <h3>Controls</h3>
    <p class="small muted control-intro">Show layers</p>
    ${layers.map(layer=>`<label class="checkline"><input type="checkbox" ${state.silhouetteLayers[layer]!==false?'checked':''} onchange="state.silhouetteLayers['${layer}']=this.checked;render()"> <b>${layer}</b></label>`).join('')}
    <label class="field silhouette-intensity"><b>Intensity</b><span id="silhouette-intensity-value">${state.intensity}%</span><input type="range" min="0" max="100" value="${state.intensity}" oninput="state.intensity=+this.value;document.getElementById('silhouette-intensity-value').textContent=this.value+'%';document.querySelectorAll('.silhouette-layer').forEach(el=>el.style.opacity=Math.min(1,.55+Number(this.value)/220))" onchange="render()"></label>
    <label class="field visual-style-field"><b>Visual style</b><select onchange="state.silhouetteStyle=this.value;render()"><option ${style==='All Layers'?'selected':''}>All Layers</option><option ${style==='Soft'?'selected':''}>Soft</option><option ${style==='Bold'?'selected':''}>Bold</option></select></label>
   </section>
   <section class="card silhouette-actions">
    <button class="btn secondary" onclick="go('canvas')">Back to Canvas</button>
    <button class="btn" onclick="go('timeline')">Evaporation Timeline</button>
   </section>
  </section>
 </div>`
}
function timeline(){let active=currentMix();return `<h2>Evaporation Timeline</h2><div class="grid two"><section class="card"><h3 style="text-align:center">Fragrance over time</h3><div class="timeline"><div class="now" style="left:${state.timeline/8*100}%"></div><div class="bar top"></div><div class="bar middle"></div><div class="bar base"></div><span class="timeline-label" style="left:0">0 min</span><span class="timeline-label" style="left:25%">2 hr</span><span class="timeline-label" style="left:50%">4 hr</span><span class="timeline-label" style="left:75%">6 hr</span><span class="timeline-label" style="right:0">8 hr</span></div><p class="small muted">Top fades first, base lasts longest</p></section><section class="card"><h3>Notes active now</h3>${active.map((x,i)=>`<div class="price-row"><span>${x.note.name} · ${x.note.layer}</span><b>${Math.max(5,Math.round(x.value*(1-state.timeline/12)))}%</b></div>`).join('')}<p class="small muted">Based on your blend ratios</p></section></div><section class="card" style="margin-top:18px"><div class="row between"><button class="btn" onclick="togglePlay()">${state.playing?'Pause':'▶ Play'}</button><b>${state.timeline} hr / 8 hr</b></div><input style="width:100%;margin-top:14px;accent-color:var(--wine)" type="range" min="0" max="8" step=".5" value="${state.timeline}" oninput="state.timeline=+this.value;this.closest('section').querySelector('.row b').textContent=this.value+' hr / 8 hr';this.closest('section').previousElementSibling.querySelector('.now').style.left=(this.value/8*100)+'%'" onchange="render()"><div class="row between small muted"><span>0 min</span><span>8 hr</span></div></section><div class="row between wrap" style="margin-top:16px"><button class="btn secondary" onclick="go('silhouette')">Back to Silhouette</button><button class="btn" onclick="go('bottle')">Bottle Customizer</button></div>`}
function togglePlay(){state.playing=!state.playing;if(state.playing){window.timelineTimer=setInterval(()=>{if(state.timeline>=8){state.playing=false;clearInterval(window.timelineTimer)}else state.timeline=Math.round((state.timeline+.5)*10)/10;render()},1000)}else clearInterval(window.timelineTimer);render()}
function bottle(){
 const shapes=[
  {name:'Round',icon:`<svg viewBox="0 0 36 42" aria-hidden="true"><path d="M14 3h8v8h-8zM11 11h14v3c5 3 8 8 8 14a15 15 0 0 1-30 0c0-6 3-11 8-14z"/></svg>`},
  {name:'Square',icon:`<svg viewBox="0 0 36 42" aria-hidden="true"><path d="M14 3h8v8h-8zM10 11h16v5h5v22H5V16h5z"/></svg>`},
  {name:'Slim',icon:`<svg viewBox="0 0 36 42" aria-hidden="true"><path d="M15 3h6v8h-6zM13 11h10v5h2v22H11V16h2z"/></svg>`}
 ];
 const sizes=[30,50,100];
 const colours=['#fffaf7','#e5b86e','#c66e8e','#7b164c','#30202a'];
 const scale=state.bottle.size===30?.84:state.bottle.size===100?1.08:1;
 const shapeScale=state.bottle.shape==='Slim'?'scaleX(.76)':state.bottle.shape==='Square'?'scaleX(1.08)':'scaleX(1)';
 const hue=state.bottle.color==='#fffaf7'?'none':`hue-rotate(${colorHue(state.bottle.color)}deg)`;
 return `<h2 class="bottle-page-title">Make this bottle yours</h2>
 <div class="bottle-grid">
  <section class="card bottle-left">
   <h3>Your bottle, your way</h3>
   <div class="bottle-image-wrap">
    <img src="${A}bottle-preview.jpg" alt="Perfume bottle surrounded by flowers" style="filter:${hue};transform:scale(${scale}) ${shapeScale}">
   </div>
   <h3 class="bottle-caption">Your ${state.bottle.size} ml ${state.bottle.shape.toLowerCase()} bottle</h3>
   <p class="bottle-subcaption">A little detail. A lot of you.</p>
  </section>
  <section class="card bottle-right">
   <h3>Add your personal touch</h3>
   <div class="bottle-control-group">
    <label class="control-label">Choose a shape</label>
    <div class="shape-options">${shapes.map(s=>`<button type="button" class="shape-option ${state.bottle.shape===s.name?'selected':''}" aria-pressed="${state.bottle.shape===s.name}" onclick="state.bottle.shape='${s.name}';render()">${s.icon}<span>${s.name}</span></button>`).join('')}</div>
   </div>
   <div class="bottle-control-group size-group">
    <label class="control-label">Choose your size</label>
    <div class="size-options">${sizes.map(n=>`<label class="size-option"><input type="radio" name="bottle-size" value="${n}" ${state.bottle.size===n?'checked':''} onchange="state.bottle.size=${n};render()"><span>${n} ml</span></label>`).join('')}</div>
   </div>
   <div class="bottle-control-group">
    <label class="control-label" for="bottle-cap">Pick a cap</label>
    <select id="bottle-cap" class="bottle-select" onchange="state.bottle.cap=this.value">${['Textured Cap','Smooth Cap','Wooden Cap'].map(x=>`<option ${state.bottle.cap===x?'selected':''}>${x}</option>`).join('')}</select>
   </div>
   <div class="bottle-control-group name-group">
    <label class="control-label" for="bottle-name">A name for your bottle</label>
    <input id="bottle-name" class="bottle-name-input" maxlength="35" placeholder="Your name or a short message" value="${escapeHtml(state.bottle.name)}" oninput="state.bottle.name=this.value">
   </div>
   <div class="bottle-control-group colour-group">
    <label class="control-label">Choose your colour</label>
    <div class="swatches bottle-swatches">${colours.map(c=>`<button type="button" aria-label="Choose bottle colour ${c}" aria-pressed="${state.bottle.color===c}" class="swatch ${state.bottle.color===c?'active':''}" style="background:${c}" onclick="state.bottle.color='${c}';render()"></button>`).join('')}</div>
   </div>
   <div class="bottle-price-row"><b>Your total</b><b>Rs. ${bottlePrice().toLocaleString('en-PK')}</b></div>
   <div class="bottle-actions"><button class="btn secondary" onclick="go('canvas')">Back to my blend</button><button class="btn" onclick="go('checkout')">Continue to checkout</button></div>
  </section>
 </div>`
}
function colorHue(hex){let map={'#e5b86e':35,'#c66e8e':-15,'#7b164c':-35,'#30202a':-60};return map[hex]??0}
function bottlePrice(){return ({30:3200,50:4500,100:7200})[state.bottle.size]}
function saveBlend(){let items=currentMix();if(!items.length){toast('Add at least one note first');return}let entry={id:Date.now(),name:state.blendName.trim()||'My Signature Blend',desc:items.map(x=>x.note.name).join(', ')+'. A blend made by you.',date:new Date().toLocaleDateString('en-GB',{day:'2-digit',month:'short'}),notes:items.map(x=>[x.note.id,x.value]),image:'blend-roseoud.png.webp'};state.saved.unshift(entry);set('sp_saved',state.saved);toast('Saved ✓');go('saved')}
function saved(){
 if(!state.saved.length)return `<section class="saved-empty"><div><h2>Saved Blends</h2><p>Keep your favourite creations here.</p><button class="btn" onclick="go('library')">+ Create New Blend</button></div></section>`;
 return `<section class="saved-page">
  <div class="saved-heading"><h2>Saved Blends</h2><button class="btn saved-create" onclick="go('library')">+ Create New Blend</button></div>
  <div class="saved-grid">${state.saved.map(b=>`<article class="saved-card">
   <label class="saved-select" title="Select ${escapeHtml(b.name)} to compare"><input type="checkbox" aria-label="Select ${escapeHtml(b.name)} to compare" ${state.compare.includes(b.id)?'checked':''} onchange="toggleCompare(${b.id})"></label>
   <img src="${A+b.image}" alt="${escapeHtml(b.name)}">
   <div class="saved-inner">
    <b class="saved-name">${escapeHtml(b.name)}</b>
    <p class="saved-desc">${escapeHtml(b.desc)}</p>
    <span class="saved-date">Saved on ${escapeHtml(b.date)}</span>
    <div class="saved-actions"><button class="btn" onclick="viewBlend(${b.id})">View</button><button class="btn secondary" onclick="confirmDelete(${b.id})">Delete</button></div>
   </div>
  </article>`).join('')}</div>
  <div class="saved-compare-row"><span>Select two or more blends to compare.</span><button class="btn" ${state.compare.length<2?'disabled':''} onclick="go('compare')">Compare Selected</button></div>
 </section>`
}
function toggleCompare(id){if(state.compare.includes(id))state.compare=state.compare.filter(x=>x!==id);else if(state.compare.length<2)state.compare.push(id);else toast('Select only two blends');render()}
function viewBlend(id){let b=state.saved.find(x=>x.id===id);state.selected=b.notes.map(x=>x[0]);state.mix=Object.fromEntries(b.notes);state.blendName=b.name;go('canvas')}
function confirmDelete(id){let b=state.saved.find(x=>x.id===id);modal(`<h3>Delete this blend?</h3><p>${escapeHtml(b.name)}</p>`,[{label:'Cancel',fn:'closeModal()',cls:'secondary'},{label:'Delete',fn:`deleteBlend(${id})`,cls:'danger'}])}
function deleteBlend(id){state.saved=state.saved.filter(x=>x.id!==id);state.compare=state.compare.filter(x=>x!==id);set('sp_saved',state.saved);closeModal();render();toast('Blend deleted')}
function compare(){let items=state.compare.map(id=>state.saved.find(x=>x.id===id)).filter(Boolean);if(items.length<2)return `<h2>Compare Blends</h2><div class="card empty"><h3>Select at least two blends</h3><button class="btn" onclick="go('saved')">Back to Saved Blends</button></div>`;return `<h2>Compare Blends</h2><p class="muted">Two blends, two moods. Which one feels like you?</p><div class="grid two">${items.map((b,i)=>`<section class="card compare-card"><p class="small muted">${i?'For a light, fresh mood':'For a warm, personal mood'}</p><img src="${A+b.image}"><h2>${escapeHtml(b.name)}</h2><p>${escapeHtml(b.desc)}</p><table class="compare-table">${[['Opening note',noteName(b,0)],['Heart note',noteName(b,1)],['Lasting note',noteName(b,2)],['Scent strength',i?'Light':'High'],['How long it lasts',i?'4 hrs':'8 hrs'],['Price',`Rs. ${i?'3,800':'4,500'}`]].map(x=>`<tr><td>${x[0]}</td><td><b>${x[1]}</b></td></tr>`).join('')}</table><button class="btn" style="width:100%" onclick="viewBlend(${b.id})">Choose ${escapeHtml(b.name)}</button></section>`).join('')}</div><p style="margin-top:20px"><a href="#" onclick="go('saved');return false">← Back to my saved blends</a></p>`}
function noteName(b,i){let n=b.notes[i]||b.notes[0];return notes.find(x=>x.id===n[0])?.name||'—'}
function checkout(){return `<h2>Checkout</h2><p class="muted">Just a few details, then it’s yours.</p><div class="checkout-grid"><form class="card" id="checkoutForm" onsubmit="placeOrder(event)"><h3>Where should we send it?</h3>${[['Full name','Your first and last name','text'],['Email address','Your email address','email'],['Phone number','A number we can reach you on','tel'],['City','Your city','text'],['Delivery address','House, street and area','text']].map(([l,p,t])=>`<label class="field">${l}<input required type="${t}" placeholder="${p}" ${t==='email'?'pattern="[^@]+@[^@]+\\.[^@]+"':''}></label>`).join('')}<h3>How would you like to pay?</h3>${['Credit / Debit Card','Cash on Delivery','Easypaisa / JazzCash'].map((x,i)=>`<label class="checkline"><input type="radio" name="payment" value="${x}" ${i===1?'checked':''}> ${x}</label>`).join('')}<button class="btn" style="width:100%;margin-top:15px">Place my order</button></form><aside class="card"><h3>Your order</h3><div class="row"><img src="${A}bottle-round.png.webp" style="width:72px;height:90px;object-fit:contain"><div><b>${escapeHtml(state.blendName)}</b><p class="small muted">Bottle size: ${state.bottle.size} ml<br>Quantity: 1</p></div></div><div class="price-row"><span>Subtotal</span><b>Rs. ${bottlePrice().toLocaleString('en-PK')}</b></div><div class="price-row"><span>Shipping</span><b>Rs. 300</b></div><div class="price-row total"><span>Your total</span><b>Rs. ${(bottlePrice()+300).toLocaleString('en-PK')}</b></div><p class="small muted" style="margin-top:14px">Demo checkout only. No payment will be taken and no real order will be placed.</p></aside></div><p style="margin-top:18px"><a href="#" onclick="go('saved');return false">← Back to your saved blends</a></p>`}
function placeOrder(e){e.preventDefault();if(!e.target.reportValidity())return;let data=new FormData(e.target);set('sp_last_order',{size:state.bottle.size,total:bottlePrice()+300,name:state.blendName,payment:data.get('payment')});go('order-done')}
function profile(){let u=state.user||{name:'Your Name',email:'your@email.example',phone:''};return `<h2>Profile</h2><div class="profile-grid"><section class="card" style="text-align:center"><div class="avatar">${(u.name||'U')[0].toUpperCase()}</div><h3>${escapeHtml(u.name)}</h3><p class="small muted">${escapeHtml(u.email)}</p><button class="btn secondary" onclick="toast('Photo upload unavailable in this demo')">◎ Edit Photo</button></section><form class="card" onsubmit="saveProfile(event)"><h3>Personal details</h3><label class="field">Name<input name="name" value="${escapeHtml(u.name)}" required></label><label class="field">Email<input name="email" type="email" value="${escapeHtml(u.email)}" required></label><label class="field">Phone<input name="phone" value="${escapeHtml(u.phone||'')}" placeholder="Enter phone number"></label><hr><h3>Favourite scent families</h3><div class="row wrap">${['Floral','Woody','Citrus','Fresh'].map((x,i)=>`<label class="checkline"><input type="checkbox" ${i<2?'checked':''}> ${x}</label>`).join('')}</div><div class="row wrap" style="margin-top:18px"><button class="btn">✓ Save Changes</button><button type="button" class="btn secondary" onclick="logout()">⇥ Logout</button></div></form></div>`}
function saveProfile(e){e.preventDefault();let f=new FormData(e.target);state.user={name:f.get('name'),email:f.get('email'),phone:f.get('phone')};set('sp_user',state.user);toast('Profile changes saved');render()}
function logout(){state.user=null;set('sp_user',null);toast('You have logged out');go('landing')}
function help(){let faqs=[['How do I create a blend?','Open Blend Studio, pick your notes and move the sliders. Start a blend you like, then save it.'],['Does ScentPalette store my real scent?','This prototype previews scent combinations. It does not capture or store a physical scent.'],['How do I save and compare blends?','Use Save Blend for confirmation. In Saved Blends, select two blends and choose Compare Selected.'],['How do I place an order?','Choose your bottle, review checkout and select Place my order. This demo does not submit a real order.'],['How do I change my profile details?','Open Profile, edit your details, then select Save Changes.']];return `<h2>Help</h2><p class="muted">Find answers or contact us.</p><div class="grid two"><section><input class="search" placeholder="⌕ Search for help" oninput="filterFaq(this.value)"><div id="faqList">${faqs.map((f,i)=>`<details class="faq"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div></section><aside class="card"><span class="pill">☏ Support</span><h2>Need more help?</h2><p class="muted">Send us a message and we will reply soon.</p><button class="btn" onclick="go('support')">✉ Contact Support</button></aside></div>`}
function filterFaq(q){$$('.faq').forEach(x=>x.style.display=x.textContent.toLowerCase().includes(q.toLowerCase())?'block':'none')}
function authPage(){let p=state.page;let body='';if(p==='onboarding'){let idx=get('sp_onboard',0);let arr=[['Pick your notes','Browse scent notes shown as colours and shapes.','ob1.png.webp'],['Mix your blend','Move the sliders and watch your blend change.','ob2.png.webp'],['Save and order','Keep your favourites and get them in your own bottle.','ob3.png.webp']];let x=arr[idx]||arr[0];body=`<div class="onboarding"><section class="onboard-card"><img src="${A+x[2]}"><div class="onboard-body"><h2>${x[0]}</h2><p class="muted">${x[1]}</p><div class="row between" style="margin-top:50px"><button class="btn secondary" onclick="go('login')">Skip</button><div class="dots">${arr.map((_,i)=>`<i class="${i===idx?'active':''}"></i>`).join('')}</div><button class="btn" onclick="nextOnboard()">${idx===2?'Get Started':'Next →'}</button></div></div></section></div>`}
 else if(p==='login')body=`<h1>Welcome Back</h1><p class="muted">Sign in to continue your fragrance journey.</p><form onsubmit="login(event)"><label class="field">Email Address<input type="email" name="email" placeholder="Enter your email" required></label><label class="field">Password<input type="password" name="password" placeholder="Enter your password" required minlength="4"></label><p><a href="#" onclick="go('reset');return false">Forgot Password?</a></p><button class="btn">Sign In →</button></form><p class="small" style="text-align:center;margin-top:20px">Don't have an account? <a href="#" onclick="go('register');return false">Create Account</a></p>`
 else if(p==='register')body=`<h2>Create your account</h2><p class="muted">Begin your fragrance journey.</p><form onsubmit="register(event)"><label class="field">Full name<input name="name" placeholder="Your first and last name" required></label><label class="field">Email address<input type="email" name="email" placeholder="Enter your email" required></label><label class="field">Password<input type="password" name="password" placeholder="Create a password" minlength="4" required></label><button class="btn">Create account</button></form><p style="text-align:center"><a href="#" onclick="go('login');return false">Cancel</a></p>`
 else if(p==='reset')body=`<h2>Reset your password</h2><p class="muted">Enter your email to request a reset link.</p><form onsubmit="event.preventDefault();state.resetEmail=this.email.value;go('reset-done')"><label class="field">Email address<input name="email" type="email" placeholder="Enter your email" required></label><button class="btn">Send reset link</button></form><p style="text-align:center"><a href="#" onclick="go('login');return false">Cancel</a></p>`
 else if(p==='account-ready')body=`<h2>Your account is ready</h2><p>You can now explore ScentPalette and create your first blend.</p><button class="btn" onclick="go('home')">Start blending</button>`
 else if(p==='reset-done')body=`<h2>Reset request complete</h2><p class="muted">A reset link would be sent to ${escapeHtml(state.resetEmail||'your email')}.</p><button class="btn" onclick="go('login')">Back to sign in</button>`
 else if(p==='support')body=`<h2>Contact support</h2><p class="muted">Tell us how we can help.</p><form onsubmit="event.preventDefault();go('support-done')"><label class="field">Email address<input type="email" required placeholder="Your email address"></label><label class="field">Message<textarea required placeholder="What would you like help with?"></textarea></label><button class="btn">Send message</button></form><p style="text-align:center"><a href="#" onclick="go('help');return false">Cancel</a></p>`
 else if(p==='support-done')body=`<h2>Thanks for reaching out</h2><p class="muted">Your message has been submitted.</p><button class="btn" onclick="go('help')">Back to help</button>`
 else if(p==='order-done'){let o=get('sp_last_order',{size:50,total:4800});body=`<h2>Your order is complete</h2><p>Your scent journey is ready for its next chapter. No payment has been taken and no real order has been placed.</p><p>Bottle size: ${o.size} ml</p><p>Total: Rs. ${o.total.toLocaleString('en-PK')}</p><button class="btn" onclick="go('home')">Continue</button>`}
 $('#app').innerHTML=nav()+`<main class="${p==='onboarding'?'':'auth-wrap'}">${p==='onboarding'?body:`<section class="auth-card">${body}</section>`}</main>`}
function nextOnboard(){let i=get('sp_onboard',0);if(i>=2){set('sp_onboard',0);go('login')}else{set('sp_onboard',i+1);render()}}
function login(e){e.preventDefault();let f=new FormData(e.target),email=f.get('email');let u=get('sp_user',null);if(!u||u.email!==email){u={name:email.split('@')[0],email,phone:''};set('sp_user',u)}state.user=u;toast('Welcome back');go('home')}
function register(e){e.preventDefault();let f=new FormData(e.target);state.user={name:f.get('name'),email:f.get('email'),phone:''};set('sp_user',state.user);go('account-ready')}
function modal(content,actions){let m=document.createElement('div');m.className='modal-backdrop';m.id='modal';m.innerHTML=`<div class="modal">${content}<div class="modal-actions">${actions.map(a=>`<button class="btn ${a.cls||''}" onclick="${a.fn}">${a.label}</button>`).join('')}</div></div>`;document.body.appendChild(m)}
function closeModal(){$('#modal')?.remove()}
function escapeHtml(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
render();