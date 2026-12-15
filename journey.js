function illustration(i){
 const pictures=['<div class="priceArt"><span data-glyph="garage"></span><b>₹</b></div>','<span class=ticket>₹</span><span class="ticket pick">₹</span><span class=ticket>₹</span>','<div class=switches><i></i><i></i><i></i></div>']
 return '<div class="visual v'+i+'" aria-hidden="true"><span class=label>0'+(i+1)+'</span>'+pictures[i]+'</div>'
}
function deductible(){
 modal('What is a deductible?', '<p>It’s the part of an approved claim you pay yourself.</p><p>In this ₹20,000 bumper example, assume the full repair is eligible. With zero depreciation, the insurer pays ₹19,000 and you pay the ₹1,000 deductible.</p><p>Actual costs depend on your policy and the damage assessed.</p><button class=btn onclick="dlg.close()">Got it</button>')
}
function reveal(){
 const car=new Image();car.src='vento.webp'
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return go('plans')
 const origin=document.querySelector('.checkPhoto img').getBoundingClientRect()
 const floating=car,layer=document.createElement('div')
 const w=Math.min(innerWidth*.63,innerHeight*.39,340),h=w*2/3
 const x=(innerWidth-w)/2,y=Math.max(0,(innerHeight-h)/2-66)
 floating.id='floating';floating.alt='';floating.style.cssText='left:0;top:0;width:'+w+'px'
 layer.id='reveal';layer.setAttribute('role','status')
 layer.innerHTML='<div class=loading>Calculating your prices…</div><div class=facts style="top:'+(y+h-5)+'px"><div class=label>'+plate+'</div><h2>2019 Volkswagen Vento</h2><p>Petrol · 1,498 cc · '+(claim?'Claim last year':'No claims')+' · '+ncb+'% NCB</p></div>'
 layer.lastChild.insertAdjacentHTML('beforeend','<div class=bonusMeter><span>Calculating your prices…</span></div>')
 document.body.append(layer,floating)
 const ease='cubic-bezier(.22,.72,.18,1)',move=(a,b,c)=>'translate('+a+'px,'+b+'px) scale('+c+')'
 const middle=move(x,y,1)
 const animate=(el,frames,duration,delay=0)=>el.animate(frames,{duration,delay,easing:ease,fill:'both'})
 animate(layer,[{opacity:0},{opacity:1}],350)
 layer.firstChild.hidden=true;layer.firstChild.style.display='none';animate(floating,[{transform:move(origin.left,origin.top,origin.width/w)},{transform:middle}],540)
 animate(layer.lastChild,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],320,280)
 m.inert=true;document.querySelector('header').inert=true
 const clean=()=>{layer.remove();floating.remove();m.inert=false;document.querySelector('header').inert=false;car.style.visibility='';window.removeEventListener('popstate',clean)}
 window.addEventListener('popstate',clean)
 setTimeout(()=>{
 if(!layer.isConnected)return
 go('plans')
 const mini=$('.strip img');mini.style.visibility='hidden'
 const target=mini.getBoundingClientRect()
 animate(layer,[{opacity:1},{opacity:0}],400)
 animate(floating,[{transform:middle},{transform:move(target.x,target.y,target.width/w)}],630).onfinish=()=>{mini.style.visibility='';clean()}
 document.querySelectorAll('.title,.plan,.notice').forEach((el,i)=>animate(el,[{opacity:0,transform:innerWidth<901?'translateY(10px)':'translateX(32px)'},{opacity:1,transform:'none'}],480,230+i*83))
 },1640)
}
function formatPlate(s){
 const v=s.toUpperCase().replace(/[ -]/g,'')
 const a=v.match(/^([A-Z]{2})([0-9]{1,2})([A-Z]{0,3})([0-9]{4})$/)||v.match(/^(\d{2})(BH)(\d{4})([A-Z]{1,2})$/)
 return a?a.slice(1).filter(Boolean).join(' '):null
}
function newCar(){modal('Pick your model','<div id=fields></div>');mountForm()}
function callDemo(){
 modal('Talk to a Kiwi specialist',`<p>Choose how you’d like to connect.</p><div class="callChoices">
 <button class=outline onclick="demoDial()">Call now <span>↗</span></button>
 <button class=outline onclick="demoSchedule(false)">Request a call back <span>→</span></button>
 <button class=outline onclick="demoSchedule(true)">Schedule a call <span>→</span></button></div>
 <small>Calls and bookings are disabled.</small>`)
}
function demoDial(){
 modal('Calling a specialist',`<p role=status>Connecting to Kiwi…</p><small>Simulated call · No number is dialled.</small><button class=btn onclick="dlg.close()">Close</button>`)
}
function demoSchedule(later){
 modal(later?'Schedule a call':'Request a call back',`<form class=callForm onsubmit="finishCall(event)">
 <label>Mobile number<input value="+91 98XXX XX210" readonly></label>
 ${later?`<label>Preferred time · IST<select name=slot><option>Tomorrow, 10 am – 12 pm</option><option>Tomorrow, 2 pm – 4 pm</option><option>Tomorrow, 4 pm – 6 pm</option></select></label>`:'<p>Call me as soon as a specialist is available.</p>'}
 <small>No request will be sent.</small>
 <button class=btn>${later?'Confirm time':'Request a call back'}</button></form><button class=link onclick="callDemo()">← Other ways to connect</button>`)
}
function finishCall(event){
 event.preventDefault()
 const slot=event.target.elements.slot?.value
 modal('Callback preview',`<p>${slot?slot+' IST':'Next available specialist'} · +91 98XXX XX210</p><small>No call was booked.</small><button class=btn onclick="dlg.close()">Back to quote</button>`)
}
function thirdParty(){plate=sample;extras.clear();claim=false;editedHistory=false;paOwned=false;ncb=20;currentBonus=0;idv=295000;plan=0;go('plans');document.querySelector('.plan').scrollIntoView({block:'center'});document.querySelector('.planAction').focus({preventScroll:true})}
function trust(){return '<section class=trust>'+['IRDAI licensed|Registration no. 171','Investor backing|WestBridge Capital','Real people, no bots|One claims specialist','InstaCash|Same-day repair funds','Instant policy|Emailed after payment'].map(s=>'<article><span></span><div><b>'+s.split('|')[0]+'</b><small>'+s.split('|')[1]+'</small></div></article>').join('')+'</section>'}
function choices(){return '<section class="options section"><article class="box soft"><h3>Buying a new car?</h3><p>Start with your model if you don’t have a registration number yet.</p><button class=outline onclick="newCar()">Cover my new car →</button></article><article class="box soft"><h3>Only need third-party cover?</h3><p>See the price for covering damage to others. Repairs to your own car are excluded.</p><button class=outline onclick="thirdParty()">See third-party price →</button></article></section>'}
function coverSteps(){
 const steps=[['Get your price','Enter your car number and confirm your claim history.'],['Compare three plans','Compare annual prices and your share of a ₹20,000 repair.'],['Choose your extras','Add optional cover and review your total including GST.']]
 return `<section class="section quickCover"><div class="guideIntro"><div class="label">How it works</div><h2>Three steps to your cover.</h2><p class="sectionIntro">Start with your car number. You can check prices before sharing a phone number.</p><button class="btn" onclick="document.getElementById('reg').focus()">Get my quote ↑</button></div><ol>${steps.map(([name,desc],i)=>`<li><div><h3>${name}</h3><p>${desc}</p></div><div class="coverArt">${illustration(i)}</div></li>`).join('')}</ol></section>`
}
function onlyKiwi(){
 return `<section class="section perks" id="kiwiBenefits"><div class="label">Only at Kiwi</div><h2>When your car needs a repair.</h2>
 <div class="benefitBoard">
 <article class="bonusFeature"><div><strong class="goldChip planSaving"><i class="goldCoin" aria-hidden="true">S</i> Super NCB</strong>
 <h3>Same claim, two outcomes.</h3><p>Say your no-claim bonus is 25%. Here’s what happens at renewal after one eligible claim.</p></div>
 <div class="bonusChart"><div><b>0%</b>Standard NCB</div><div><b>20%</b>With Super NCB</div></div></article>
 <article class="flexiFeature"><div><h3>Flexi Repair</h3><p>Group eligible dents and scratches into one claim.</p></div><div class="damagePair" aria-hidden="true"><span>Door scratch</span><span>Bumper dent</span><strong>✓ One claim</strong></div></article>
 <article class="payFeature"><h3>Paying for repairs</h3><div><p><strong>InstaCash</strong>Access funds when your car is booked for repairs.</p><p><strong>PayFirst</strong>Choose your garage and get paid at the time of repair.</p></div></article>
 </div>
<details><summary>Compare bonus, parts and garage payments</summary><table><thead><tr><th>After a claim</th><th>Standard example</th><th>With selected Kiwi benefits</th></tr></thead><tbody><tr><td>No-claim bonus</td><td>Resets to 0%</td><td>Down one level with Super NCB</td></tr><tr><td>Plastic parts</td><td>Depreciation applies</td><td>No depreciation with Zero Dep</td></tr><tr><td>Garage payment</td><td>Pay first and seek reimbursement</td><td>Payment at repair with PayFirst</td></tr></tbody></table></details></section>`
}
function partner(){modal('Partner with Kiwi','<p>For partnership enquiries, visit Kiwi’s contact page.</p><a class=btn target="_blank" rel="noopener" href="https://www.kiwiinsurance.com/contact-us/">Contact Kiwi ↗</a>')}
function pins(){
 return [['repair','Flexi Repair','Group small repairs'],['bonus','Super NCB','Keep more of your bonus'],['paid','PayFirst','Use your own garage']].map(([key,title,note],i)=>'<button type="button" class="pin p'+i+'" onclick="pinDetail('+i+')" aria-label="'+title+': '+note+'"><i data-glyph="'+key+'"></i><span><b>'+title+'</b><small>'+note+'</small></span></button>').join('')
}
function pinDetail(i){
 const [name,detail]=[['Flexi Repair','Group eligible minor repairs into a single claim, so you can deal with small dents together.'],['Super NCB','In this example, one eligible claim brings your no-claim bonus down one level instead of resetting it to zero.'],['PayFirst','Use your preferred garage with payment at the time of repair, subject to eligibility.']][i]
 modal(name,'<p>'+detail+'</p><button class=btn onclick="dlg.close()">Got it</button>')
}

function claimWalk(){
 const stages=[
 ['Report the damage','Share what happened and tell Kiwi if you need roadside or medical help.'],
 ['Meet your specialist','One claims specialist stays with you through the entire claim.'],
 ['Get an assessment','Kiwi reviews the damage. Your specialist explains what’s covered.'],
 ['Follow the repair','Your specialist coordinates with the garage and keeps you updated.'],
 ['Collect your car','Once repairs are complete and the claim is settled, pick up your car.']]
 return `<section class="section claimWalk" id="claim-tracking"><div class="label">After you’re covered</div>
 <div class="claimHeading"><div><h2>From damage to delivery.</h2><p class="sectionIntro">One claims specialist guides you from the first report to pickup.</p></div></div>
 <div class="walkGrid"><div class="walkSteps">${stages.map(([title,detail],i)=>`<button type="button" aria-pressed="${i===0}" aria-describedby="stageNote${i}"><span>0${i+1}</span>${title}</button>`).join('')}</div>
 <div class="walkShow">
 ${stages.map(([title,detail],i)=>`<div class="walkSlide" aria-hidden="${i!==0}"><p id="stageNote${i}">${detail}</p><img width="400" height="300" src="claim-${i}.png" alt=""></div>`).join('')}</div></div>
 <div class="claimSupport"><span data-glyph="support"></span><h3>Need help with a claim?</h3><button class="outline" onclick="info('help')">Talk to a specialist ↗</button><a class="btn" href="https://www.kiwiinsurance.com/claims/" target="_blank" rel="noopener noreferrer">File a claim ↗</a></div></section>`
}
let stopClaims=()=>{}
function startClaims(){
 const root=document.querySelector('.walkGrid')
 if(!root)return
 const steps=[...root.querySelectorAll('.walkSteps button')],slides=[...root.querySelectorAll('.walkSlide')]
 const cards=[...document.querySelectorAll('.quickCover li')]
 let frame=0,active=-1,cover=-1,lastY=scrollY
 function show(i){
  if(i===active)return
  active=i
  steps.forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);slides[j].setAttribute('aria-hidden',i!==j)})
 }
 function nearest(items,anchor){
  const centers=items.map(el=>{const r=el.getBoundingClientRect();return r.top+r.height/2})
  return centers.reduce((best,v,i)=>Math.abs(v-anchor)<Math.abs(centers[best]-anchor)?i:best,0)
 }
 function sync(){
  frame=0
  lastY=scrollY
  const next=nearest(cards,innerHeight*.51)
  const claim=nearest(steps,innerHeight*(innerWidth<=760?.36:.49))
  if(next!==cover){
   cover=next
   cards.forEach((el,i)=>i===cover?el.setAttribute('aria-current','step'):el.removeAttribute('aria-current'))
  }
  show(claim)
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(sync)}
 function onScroll(){if(scrollY!==lastY)schedule()}
 steps.forEach((b,i)=>{
  b.onpointerenter=e=>{if(e.pointerType==='mouse'&&scrollY===lastY&&!frame)show(i)}
  b.onfocus=b.onclick=()=>show(i)
 })
 root.onpointerleave=e=>{if(e.pointerType==='mouse'&&!root.contains(document.activeElement))schedule()}
 window.addEventListener('scroll',onScroll,{passive:true})
 window.addEventListener('resize',schedule)
 sync()
 stopClaims=()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',schedule)}
}
function claimApp(){
 const items=[
 ['View your policy','M5 3h10l4 4v14H5z M14 3v5h5 M9 12h6 M9 16h4'],
 ['Pay challans','M5 3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2-3 2z M9 9h6 M9 13h4'],
 ['Recharge FASTag','M3 9h11v10H3z M3 12h11 M17 7q4 4 0 8 M20 4q7 7 0 14'],
 ['Check PUC expiry','M20 3C18 7 5 3 5 13a7 7 0 0 0 7 7c9 0 9-11 8-17z M3 22l12-12']]
 return `<section class="section claimApp" id="kiwi-app"><div class="claimPitch"><div class="label">Kiwi Insurance app</div>
 <h2>Four car essentials. One app.</h2><p class="sectionIntro">Keep your policy handy and manage everyday car payments and renewals.</p>
 <ul>${items.map(([name,path])=>`<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>${name}</li>`).join('')}</ul>
  <div class="claimStores">
 <a href="https://apps.apple.com/in/app/kiwi-insurance/id6809927205" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M17 1c0 2-2 5-5 5 0-3 2-5 5-5M21 17c-1 3-3 6-5 6-1 0-2-1-4-1s-3 1-4 1C5 23 2 17 2 12c0-4 3-6 6-6 2 0 3 1 4 1s3-1 5-1 4 1 5 3c-4 2-5 6-1 8"/></svg><span><small>Download on the</small>App Store</span></a>
 <a href="https://play.google.com/store/apps/details?id=com.kiwiinsurance.android" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" stroke="black" stroke-width=".8"><path d="M3 1L14 12 3 23Z M3 1L18 9 14 12Z M3 23L18 15 14 12Z M14 12L18 9 23 12 18 15Z"/></svg><span><small>Get it on</small>Google Play</span></a>
</div></div>
 <div class="kiwiQR"><img loading="lazy" alt="QR code to download Kiwi Insurance" src="app-qr.png" width="160" height="160"><strong>Scan to get the app</strong></div></section>`
}
