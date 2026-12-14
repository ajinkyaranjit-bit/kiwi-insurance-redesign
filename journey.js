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
 <small>Demo only. No real calls or requests will be made.</small>`)
}
function demoDial(){
 modal('Calling a specialist',`<p role=status>Connecting to Kiwi…</p><small>Simulated call · No number is dialled.</small><button class=btn onclick="dlg.close()">End demo call</button>`)
}
function demoSchedule(later){
 modal(later?'Schedule a call':'Request a call back',`<form class=callForm onsubmit="finishCall(event)">
 <label>Sample mobile number<input value="+91 98XXX XX210" readonly></label>
 ${later?`<label>Preferred time · IST<select name=slot><option>Tomorrow, 10 am – 12 pm</option><option>Tomorrow, 2 pm – 4 pm</option><option>Tomorrow, 4 pm – 6 pm</option></select></label>`:'<p>Call me as soon as a specialist is available.</p>'}
 <small>This demo uses a sample number. No request will be sent.</small>
 <button class=btn>${later?'Confirm time':'Request a call back'}</button></form><button class=link onclick="callDemo()">← Other ways to connect</button>`)
}
function finishCall(event){
 event.preventDefault()
 const slot=event.target.elements.slot?.value
 modal('Callback preview',`<p>${slot?slot+' IST':'Next available specialist'} · +91 98XXX XX210</p><small>Demo complete. No call was booked.</small><button class=btn onclick="dlg.close()">Back to quote</button>`)
}
function thirdParty(){plate=sample;extras.clear();claim=false;editedHistory=false;paOwned=false;ncb=20;currentBonus=0;idv=295000;go('plans');document.querySelector('.plan').scrollIntoView({block:'center'});document.querySelector('.planAction').focus({preventScroll:true})}
function trust(){return '<section class=trust>'+['IRDAI licensed|Registration no. 171','Investor backing|WestBridge Capital','Real people, no bots|One claims specialist','InstaCash|Same-day repair funds','Instant policy|Emailed after payment'].map(s=>'<article><span></span><div><b>'+s.split('|')[0]+'</b><small>'+s.split('|')[1]+'</small></div></article>').join('')+'</section>'}
function choices(){return '<section class="options section"><article class="box soft"><h3>Buying a new car?</h3><p>Start with your model if you don’t have a registration number yet.</p><button class=outline onclick="newCar()">Cover my new car →</button></article><article class="box soft"><h3>Only need third-party cover?</h3><p>See the price for covering damage to others. Repairs to your own car are excluded.</p><button class=outline onclick="thirdParty()">See third-party price →</button></article></section>'}
function coverSteps(){
 const steps=[['Get your price','Enter your registration number and confirm your claim history to see annual prices including GST.'],['Compare three plans','See what each plan covers and how much you’d pay for the same ₹20,000 repair.'],['Choose your extras','Select add-ons and check the updated total before you review your quote.']]
 return `<section class="section guide"><div class="guideIntro"><div class="label">How it works</div><h2>Three steps to your cover.</h2><button class="btn" onclick="document.getElementById('reg').focus()">Get my quote ↑</button></div><ol>${steps.map(([name,desc],i)=>`<li class="illustrated"><span class="ordinal">${i+1}</span>${illustration(i)}<h3>${name}</h3><p>${desc}</p></li>`).join('')}</ol></section>`
}
function onlyKiwi(){
 const cards=[
 ['Super NCB','Keep part of your no-claim bonus after an eligible claim.','<div class="ticketNCB"><small>After one eligible claim</small><div><b>25%</b> → <b>20%</b></div><small>Illustrative no-claim bonus</small></div><strong class="floatTag"><i>%</i> Super NCB</strong>'],
 ['Flexi Repair','Group eligible dents and scratches into one claim.','<div class="repairStack"><div>Door scratch</div><div>Bumper dent</div></div><strong class="floatTag">✓ &nbsp; One claim</strong>'],
 ['InstaCash','Access funds when your car is booked in for repairs.','<div class="screenMock"><b>My claim</b><small>Repair booked</small><div class="cashLine">₹</div></div><strong class="floatTag"><i>₹</i> Funds available</strong>'],
 ['PayFirst','Choose your preferred garage and get payment at the time of repair.','<div class="mapMock"><span data-glyph="garage"></span></div><strong class="floatTag">Your garage</strong>']
 ]
 return `<section class="section perks" id="kiwiBenefits"><div class="label">Only at Kiwi</div><h2>When your car needs a repair.</h2><p>See how Kiwi can help with a claim, from the first call to the garage bill.</p><div class="perkGrid">${cards.map(([name,desc,art],i)=>`<article><div class="mini m${i}" aria-hidden="true">${art}</div><h3>${name}</h3><p>${desc}</p></article>`).join('')}</div><article class="specialist"><span data-glyph="support"></span><div><h3>Claims Specialist</h3><p>One person guides you from reporting the damage to getting your car repaired.</p></div><button class="outline" onclick="info('help')">Get help ↗</button></article>
<details><summary>Same claim, two outcomes</summary><table><thead><tr><th>After a claim</th><th>Standard example</th><th>With selected Kiwi benefits</th></tr></thead><tbody><tr><td>No-claim bonus</td><td>Resets to 0%</td><td>Down one level with Super NCB</td></tr><tr><td>Plastic parts</td><td>Depreciation applies</td><td>No depreciation with Zero Dep</td></tr><tr><td>Garage payment</td><td>Pay first and seek reimbursement</td><td>Payment at repair with PayFirst</td></tr></tbody></table><small>Illustrative comparison. Eligibility, deductibles and policy terms apply.</small></details></section>`
}
function partner(){modal('Partner with Kiwi','<p>For partnership enquiries, visit Kiwi’s contact page.</p><a class=btn target="_blank" rel="noopener" href="https://www.kiwiinsurance.com/contact-us/">Contact Kiwi ↗</a>')}
function pins(){
 return [['repair','Flexi Repair','Group small repairs'],['bonus','Super NCB','Keep more of your bonus'],['paid','PayFirst','Use your own garage']].map(([key,title,note],i)=>'<button type="button" class="pin p'+i+'" onclick="pinDetail('+i+')" aria-label="'+title+': '+note+'"><i data-glyph="'+key+'"></i><span><b>'+title+'</b><small>'+note+'</small></span></button>').join('')
}
function pinDetail(i){
 const [name,detail]=[['Flexi Repair','Group eligible minor repairs into a single claim, so you can deal with small dents together.'],['Super NCB','In this example, one eligible claim brings your no-claim bonus down one level instead of resetting it to zero.'],['PayFirst','Use your preferred garage with payment at the time of repair, subject to eligibility.']][i]
 modal(name,'<p>'+detail+'</p><small>Illustrative benefits vary by plan.</small><button class=btn onclick="dlg.close()">Got it</button>')
}
