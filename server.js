// Hanami House Spa backend by Prem Biswal: zero dependencies, Node 18+. Run: node server.js
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto'),HH=require('./core.js');
const PORT=process.env.PORT||3000,BASE=process.env.BASE_URL||'http://localhost:'+PORT,SK=process.env.STRIPE_SECRET_KEY||'',WH=process.env.STRIPE_WEBHOOK_SECRET||'',ADMIN=process.env.ADMIN_KEY||'';
const F=process.env.DATA_FILE||path.join(__dirname,'data.json');
let db={users:[],sessions:{},bookings:[],notes:[],feedback:[]};try{db=JSON.parse(fs.readFileSync(F,'utf8'))}catch(e){}
const save=()=>fs.writeFileSync(F,JSON.stringify(db));
const E={id:()=>crypto.randomBytes(5).toString('hex'),now:()=>new Date().toISOString(),hash:(p,s)=>crypto.scryptSync(p,s,32).toString('hex')};
const send=(r,s,o)=>{r.writeHead(s,{'Content-Type':'application/json'});r.end(JSON.stringify(o))};
const stripe=async(p,b,m)=>(await fetch('https://api.stripe.com/v1/'+p,{method:m||'POST',headers:{Authorization:'Bearer '+SK,'Content-Type':'application/x-www-form-urlencoded'},body:m=='GET'?undefined:new URLSearchParams(b)})).json();
// Plug WhatsApp Cloud API / Twilio / Resend in here to message guests automatically.
const notify=k=>console.log('[notify] booking',k.id,'confirmed for',k.name,k.phone);
http.createServer((q,r)=>{let d='';q.on('data',c=>{d+=c;if(d.length>2e5)q.destroy()}).on('end',async()=>{try{
const u=new URL(q.url,BASE),P=u.pathname,tok=(q.headers.authorization||'').slice(7);
if(P=='/'||P=='/index.html'){r.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});return r.end(fs.readFileSync(path.join(__dirname,'index.html')))}
if(P=='/api/health')return send(r,200,{ok:1,stripe:!!SK});
if(P=='/api/stripe/webhook'){if(!WH)return send(r,404,{error:'Webhook not configured'});const s=Object.fromEntries((q.headers['stripe-signature']||'').split(',').map(x=>x.split('=')));
const ex=crypto.createHmac('sha256',WH).update(s.t+'.'+d).digest('hex');if(!s.v1||s.v1.length!=ex.length||!crypto.timingSafeEqual(Buffer.from(s.v1),Buffer.from(ex)))return send(r,400,{error:'Bad signature'});
const ev=JSON.parse(d);if(ev.type=='checkout.session.completed'){const k=HH.confirm(db,ev.data.object.metadata.booking,E);if(k){save();notify(k)}}return send(r,200,{received:1})}
if(P=='/api/owner/bookings')return ADMIN&&q.headers['x-admin-key']==ADMIN?send(r,200,db.bookings):send(r,403,{error:'Forbidden'});
if(!P.startsWith('/api/'))return send(r,404,{error:'Not found'});
const b=d?JSON.parse(d):{};
if(P=='/api/bookings/confirm'&&q.method=='POST'){const k=db.bookings.find(x=>x.id==b.id);if(!k)return send(r,404,{error:'Booking not found'});
if(k.status=='pending'){if(SK){const s=await stripe('checkout/sessions/'+(b.session_id||k.sid),{},'GET');if(s.payment_status=='paid'&&s.metadata&&s.metadata.booking==k.id)HH.confirm(db,k.id,E)}else HH.confirm(db,k.id,E);if(k.status=='confirmed')notify(k);save()}return send(r,200,k)}
const [s,o]=HH.handle(db,q.method,P,b,tok,E);
if(P=='/api/bookings'&&q.method=='POST'&&s==200){
if(o.status=='confirmed'){notify(o);save();return send(r,200,o)}
if(!SK){HH.confirm(db,o.id,E);save();notify(o);return send(r,200,{...o,demo:1})}
const ss=await stripe('checkout/sessions',{mode:'payment',success_url:BASE+'/?paid={CHECKOUT_SESSION_ID}&b='+o.id,cancel_url:BASE+'/#book','line_items[0][quantity]':'1','line_items[0][price_data][currency]':'usd','line_items[0][price_data][unit_amount]':String(o.q.deposit*100),'line_items[0][price_data][product_data][name]':'Hanami House booking deposit '+o.id,'metadata[booking]':o.id,...(o.email?{customer_email:o.email}:{})});
if(ss.error){o.status='cancelled';save();return send(r,502,{error:ss.error.message})}
o.sid=ss.id;save();return send(r,200,{...o,url:ss.url})}
save();send(r,s,o)}catch(e){console.error(e);send(r,500,{error:'Server error'})}})}).listen(PORT,()=>console.log('Hanami House running on '+BASE+(SK?' (Stripe live)':' (no Stripe key: deposits auto-confirm in demo mode)')));
