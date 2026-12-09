var HH=(function(){
var D={
"Massage":"Signature Sakura & Rosewater Ritual|90|137|Sakura steam and hibiscus tea,Rose-oil massage and salt glow;Swedish Relaxation|60|120|Long flowing strokes,Melts everyday stress;Deep Tissue Release|60|145|Targets knots and desk strain,Firm focused pressure;Warm Stone Massage|75|155|Heated basalt stones,Deep muscle warmth;Aromatherapy Massage|75|140|Custom essential oil blend,Calms mind and body;Sports Recovery|60|150|Stretching and trigger points,Ideal after training;Prenatal Comfort|60|135|Side-lying pillow support,Safe from second trimester;Lymphatic Drainage|60|150|Gentle rhythmic technique,Reduces puffiness;Thai Stretch|75|160|Assisted yoga-style stretching,Boosts mobility;Scalp and Neck Reset|30|65|Quick tension release,Perfect lunch break",
"Facial":"Rosewater Hydra Glow|60|165|Deep cleanse and hydration,Luminous finish;Clay Detox Facial|60|140|Mineral clay purifies pores,Calms congestion;Vitamin C Brightening|60|155|Evens skin tone,Antioxidant boost;Collagen Lift Facial|75|195|Sculpting massage,Peptide serums;Sensitive Skin Soother|45|120|Fragrance-free care,Calms redness;Back Facial|45|110|Deep cleanse and exfoliation,Clears breakouts;Teen Clarifying Facial|45|95|Gentle acne care,Ages 13 to 17 with guardian;Eye and Lip Revive|30|75|Depuffs and smooths,Add-on or stand-alone",
"Body & Ayurveda":"Himalayan Salt Glow|45|110|Mineral exfoliation,Silky smooth skin;Abhyanga Warm Oil|75|165|Traditional herbal oil massage,Grounds the nervous system;Shirodhara|60|175|Warm oil stream on the forehead,Deep calm and better sleep;Rose Clay Body Wrap|60|150|Detoxifying clay,Deeply hydrating;Camellia Oil Body Polish|60|145|Cold-pressed Japanese camellia,Soft glowing skin;Head Spa and Scalp Detox|60|130|Steam and scalp cleanse,Slow soothing massage;Marma Point Therapy|60|155|Gentle pressure points,Restores energy flow;Herbal Poultice Massage|75|160|Warm herbal compresses,Eases sore joints",
"Couples & Bridal":"Couples Blossom Retreat|120|210|Side-by-side suite for two,Tea or champagne service;Anniversary Champagne Suite|120|230|Private soaking tub,Rose petals and chocolate;Bridal Glow Day|240|420|Facial and body polish,Photo-ready finish;Bridesmaids Spa Party|150|165|Group suite and mimosa bar,Matching treatments;Best Friends Day|150|150|Massage and facial together,Your own playlist;Mother and Daughter Day|120|155|Matching facials,Relaxing head massage;Family Wellness Afternoon|120|125|Treatments for ages 12 and up,Shared lounge and snacks;Galentine’s Gathering|150|145|Treatments and mocktails,Great for groups of 4 to 10",
"Med Spa":"Dermaplaning|45|120|Removes dead skin,Smoother makeup;HydraFacial MD|60|195|Cleanse extract hydrate,Zero downtime;Chemical Peel|45|175|Improves texture and tone,Mild peeling for 2 days;Microneedling with RF|60|450|Stimulates collagen,Series of 3 recommended;Laser Hair Removal|30|150|Priced per area,Package of 6 available;IV Hydration Drip|45|185|Nurse-administered,Hydration and vitamins;LED Light Therapy|30|85|Calms and brightens,No downtime;Body Contouring|60|600|Non-invasive fat reduction,Consultation required;Injectables Consultation|30|60|Licensed provider review,Credited toward treatment"},
ITEMS=[],CATS=Object.keys(D);
CATS.forEach(function(c){D[c].split(';').forEach(function(s){var f=s.split('|');ITEMS.push({id:ITEMS.length+1,c:c,n:f[0],m:+f[1],p:+f[2],b:f[3].split(',')})})});
var TEAM="Dr. Elena Marquez|Medical Director|Board-certified physician,Skin and injectables|12|F;Naomi Carter|Lead Esthetician|Glow facials,Sensitive skin care|9|F;Kenji Sato|Senior Therapist|Hot stone and shiatsu,Deep stress relief|11|M;Maya Patel|Ayurveda Therapist|Abhyanga and Shirodhara,Marma therapy|10|F;Sofia Alvarez|Wellness Therapist|Prenatal and couples care,Aromatherapy|7|F;Marcus Johnson|Recovery Specialist|Deep tissue and sports,Injury prevention|8|M;Hana Kim|Head Spa Artist|Scalp detox,Japanese head spa|6|F;Olivia Brooks|Bridal Esthetician|Bridal glow days,Event-ready skin|8|F;Ethan Walker|Massage Therapist|Lymphatic drainage,Post-surgical recovery|9|M;Priya Nair, RN|Medical Aesthetics Nurse|IV therapy,Laser treatments|7|F;Grace Thompson|Reflexologist|Foot and hand reflexology,Calming rituals|13|F;Daniel Reyes|Mobility Therapist|Thai stretch,Posture reset|6|M".split(';').map(function(s){var f=s.split('|');return{n:f[0],r:f[1],b:f[2].split(','),y:+f[3],g:f[4]}});
function quote(q,u){
var g=Math.max(1,Math.min(10,q.guests|0||1)),sub=0,code=(q.code||'').toUpperCase(),msg='',cd=0;
(q.items||[]).forEach(function(i){if(ITEMS[i-1])sub+=ITEMS[i-1].p*g});
var gd=g>=3?.2:g==2?.15:0,a=Math.round(sub*(1-gd));
if(code=='WELCOME35'){if(u&&u.used)msg='WELCOME35 is for first visits only';else cd=.35}
else if(code=='WEEKDAY20'){var w=q.date?new Date(q.date+'T12:00:00').getDay():-1;if(w>=1&&w<=4)cd=.2;else msg='WEEKDAY20 works Monday to Thursday'}
else if(code)msg='That code is not valid';
var f=Math.round(a*(1-cd)),dep=f?Math.min(f,Math.max(25*g,Math.round(f*.2))):0;
return{guests:g,sub:sub,group:sub-a,coupon:a-f,total:f,deposit:dep,balance:f-dep,gp:Math.round(gd*100),cp:Math.round(cd*100),msg:msg}}
function pub(u){return{id:u.id,name:u.name,email:u.email,alerts:u.alerts}}
function ok(db,k,E){k.status='confirmed';if(k.uid)db.notes.unshift({id:E.id(),uid:k.uid,t:k.gift?'E-voucher ready':'Booking confirmed',x:k.gift?'Your gift e-voucher '+k.id+' is valid until '+k.date+'.':'Your ritual '+k.id+' is booked for '+k.date+'. Free changes up to 24 hours before.',at:E.now(),read:0})}
function confirm(db,id,E){var k=db.bookings.filter(function(x){return x.id==id})[0];if(k&&k.status=='pending')ok(db,k,E);return k}
function handle(db,m,p,b,tok,E){
b=b||{};var u=db.users.filter(function(x){return x.id==db.sessions[tok]})[0],k=m+' '+p;
function R(o,s){return[s||200,o]}
function note(t,x){db.notes.unshift({id:E.id(),uid:u.id,t:t,x:x,at:E.now(),read:0})}
function mine(){return db.bookings.filter(function(z){return z.uid==u.id||(z.email&&z.email==u.email)}).sort(function(a,c){return c.at>a.at?1:-1})}
function sess(x){var t=E.id()+E.id();db.sessions[t]=x.id;return R({token:t,user:pub(x)})}
if(k=='POST /api/signup'){
if(!(b.name||'').trim()||!/^\S+@\S+\.\S+$/.test(b.email||'')||(b.password||'').length<6)return R({error:'Enter your name, a valid email and a password of 6+ characters'},400);
var em=b.email.toLowerCase();if(db.users.some(function(x){return x.email==em}))return R({error:'That email already has an account'},409);
var n={id:E.id(),name:b.name.trim().slice(0,60),email:em,alerts:1,at:E.now()};n.pw=E.hash(b.password,n.id);db.users.push(n);u=n;
note('Welcome to Hanami House','Your first-visit code WELCOME35 saves 35%. We apply it for you at checkout.');
note('Discount alert: Weekday Bloom','Save 20% Monday to Thursday with code WEEKDAY20.');return sess(n)}
if(k=='POST /api/login'){var x=db.users.filter(function(y){return y.email==(b.email||'').toLowerCase()})[0];
if(!x||x.pw!=E.hash(b.password||'',x.id))return R({error:'Email or password is not right'},401);return sess(x)}
if(k=='GET /api/feedback')return R(db.feedback.slice(0,60));
if(k=='POST /api/feedback'){var r=b.rating|0;if(r<1||r>5||(b.text||'').trim().length<5)return R({error:'Add a star rating and a short comment'},400);
var f={id:E.id(),name:(b.name||(u&&u.name)||'Guest').slice(0,40),t:(b.treatment||'').slice(0,60),r:r,x:b.text.trim().slice(0,400),v:u&&mine().some(function(z){return z.status=='confirmed'})?1:0,at:E.now()};
db.feedback.unshift(f);if(u)note('Thank you for your feedback','Your review is live. We share every review with your specialist.');return R(f)}
if(k=='POST /api/bookings'){
var gift=!!b.gift,ph=(b.phone||'').replace(/\D/g,''),it=(b.items||[]).filter(function(i){return ITEMS[i-1]}),g=Math.max(1,Math.min(10,b.guests|0||1));
if(!(b.name||'').trim()||ph.length<7||ph.length>15)return R({error:'Add your name and a valid WhatsApp number'},400);
if(!gift&&(!/^\d{4}-\d\d-\d\d$/.test(b.date||'')||b.date<new Date(Date.now()-864e5).toISOString().slice(0,10)))return R({error:'Pick a date from today onward'},400);
if(!gift&&'MAE'.indexOf(b.slot||'-')<0)return R({error:'Pick morning, afternoon or evening'},400);
if(!it.length&&!(b.consult&&!gift))return R({error:'Add a treatment or choose a free consultation'},400);
var q=quote({items:it,guests:g,code:b.code,date:b.date},{used:u&&mine().some(function(z){return z.status!='cancelled'})});
if(b.code&&q.msg)return R({error:q.msg},400);
var bk={id:E.id().toUpperCase().slice(0,8),uid:u&&u.id,email:(b.email||(u&&u.email)||'').toLowerCase().slice(0,80),name:b.name.trim().slice(0,60),phone:String(b.phone).slice(0,20),
date:gift?new Date(Date.now()+183*864e5).toISOString().slice(0,10):b.date,slot:gift?'':b.slot,guests:g,items:it,consult:!!b.consult,gift:gift?{to:String(b.to||'').slice(0,60),msg:String(b.msg||'').slice(0,200)}:null,
pref:String(b.pref||'').slice(0,60),note:String(b.note||'').slice(0,300),code:b.code||'',q:q,status:'pending',at:E.now()};
db.bookings.push(bk);if(!q.deposit)ok(db,bk,E);return R(bk)}
if(k=='POST /api/bookings/confirm'){var z=confirm(db,b.id,E);return z?R(z):R({error:'Booking not found'},404)}
if(!u)return R({error:'Sign in required'},401);
if(k=='GET /api/me')return R({user:pub(u),bookings:mine(),notes:db.notes.filter(function(n){return n.uid==u.id}).slice(0,50)});
if(k=='POST /api/bookings/cancel'){var c=mine().filter(function(x){return x.id==b.id})[0];if(!c)return R({error:'Booking not found'},404);c.status='cancelled';note('Booking cancelled','Booking '+c.id+' was cancelled. Rebook any time from your account.');return R(c)}
if(k=='POST /api/notes/read'){db.notes.forEach(function(n){if(n.uid==u.id)n.read=1});return R({ok:1})}
if(k=='POST /api/prefs'){u.alerts=b.alerts?1:0;return R(pub(u))}
return R({error:'Not found'},404)}
var r={ITEMS:ITEMS,CATS:CATS,TEAM:TEAM,quote:quote,handle:handle,confirm:confirm};
if(typeof module!='undefined')module.exports=r;return r})();
