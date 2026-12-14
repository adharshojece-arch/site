/* ===== CONFIG: fill these in before going live =====
   formEndpoint: a form-handling URL, e.g. a Formspree endpoint "https://formspree.io/f/xxxxxxx" (POST, JSON).
   whatsappLink: link the WhatsApp button opens (a short link, so no number is shown on the site).
   email / phone: shown in the contact block when provided. */
const CONFIG={formEndpoint:"",whatsappLink:"https://walink.me/tgbbf7",email:"",phone:""};

if(document.getElementById("fm")){
/* contact config */
const ci=[];if(CONFIG.email)ci.push(`<b>Email</b><br><a class="gold" href="mailto:${CONFIG.email}">${CONFIG.email}</a>`);if(CONFIG.phone)ci.push(`<b>Phone</b><br>${CONFIG.phone}`);
document.getElementById("cinfo").innerHTML=ci.join("<br><br>");
const wa=document.getElementById("wa"),st=document.getElementById("st");
if(CONFIG.whatsappLink){wa.href=CONFIG.whatsappLink;wa.target="_blank";wa.rel="noopener"}
else wa.addEventListener("click",e=>{e.preventDefault();st.textContent="WhatsApp isn’t connected yet. Please reach us on Instagram: @aureonengineering."});
document.getElementById("fm").addEventListener("submit",async e=>{
 e.preventDefault();const f=e.target;
 if(!f.name.value.trim()||!f.email.validity.valid||!f.message.value.trim()){st.textContent="Please add your name, a valid email and a short description.";return}
 if(!CONFIG.formEndpoint){const d=Object.fromEntries(new FormData(f));const body="Institution: "+(d.institution||"-")+"\nName: "+d.name+"\nEmail: "+d.email+"\nPhone / WhatsApp: "+(d.phone||"-")+"\nProject type: "+d.type+"\n\n"+d.message;location.href="mailto:aureonengineering@zohomail.in?subject="+encodeURIComponent("AUREON enquiry: "+d.type)+"&body="+encodeURIComponent(body);st.textContent="Opening your email app. Please press Send there to complete your inquiry.";return}
 try{const r=await fetch(CONFIG.formEndpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(f)))});
 if(r.ok){st.textContent="Thank you. We’ve received your inquiry.";f.reset()}else throw 0}catch(_){st.textContent="Something went wrong. Please try again or reach us on Instagram."}
});

}
/* nav */
const hd=document.getElementById("hd"),bg=document.getElementById("bg"),lk=document.getElementById("lk");
addEventListener("scroll",()=>hd.classList.toggle("s",scrollY>30),{passive:true});
function tog(o){lk.classList.toggle("o",o);hd.classList.toggle("ho",o);bg.classList.toggle("o",o);bg.setAttribute("aria-expanded",o);document.body.style.overflow=o?"hidden":""}
bg.onclick=()=>tog(!lk.classList.contains("o"));lk.querySelectorAll("a").forEach(a=>a.onclick=()=>tog(false));

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));

/* starfield */
(function(){
 const c=document.getElementById("stars");if(!c)return;const x=c.getContext("2d"),rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
 let w,h,S=[],run=true,sh=null;const dpr=Math.min(devicePixelRatio||1,2);
 function init(){w=innerWidth;h=innerHeight;c.width=w*dpr;c.height=h*dpr;x.setTransform(dpr,0,0,dpr,0,0);
  const n=Math.min(280,Math.floor(w*h/5000));
  const C=["#fff","#fff","#fff","#bcd4ff","#9fc0ff","#ffe9b8","#D6AE54"];S=Array.from({length:n},(_,i)=>{const b=i<n*.035;return{x:Math.random()*w,y:Math.random()*h,r:b?Math.random()*.8+1.3:Math.random()*1.1+.2,s:(Math.random()*.05+.008)*(b?1.4:1),p:Math.random()*6.28,t:Math.random()*.02+.004,c:C[Math.random()*C.length|0],b}});for(let k=0;k<3;k++){const cx=Math.random()*w,cy=Math.random()*h;for(let j=0;j<22;j++){S.push({x:cx+(Math.random()-.5)*110,y:cy+(Math.random()-.5)*80,r:Math.random()*.7+.2,s:.02,p:Math.random()*6.28,t:Math.random()*.02+.004,c:"#bcd4ff",b:false})}}}
 function draw(t){x.clearRect(0,0,w,h);
  for(const s of S){const a=.2+.7*Math.abs(Math.sin(s.p+t*s.t*.06));
   x.globalAlpha=a;x.fillStyle=s.c;x.beginPath();x.arc(s.x,s.y,s.r,0,6.28);x.fill();if(s.b){const g=x.createRadialGradient(s.x,s.y,0,s.x,s.y,s.r*7);g.addColorStop(0,s.c);g.addColorStop(1,"rgba(0,0,0,0)");x.globalAlpha=a*.35;x.fillStyle=g;x.beginPath();x.arc(s.x,s.y,s.r*7,0,6.28);x.fill()}
   if(!rm){s.y-=s.s;s.x+=s.s*.3;if(s.y<-2){s.y=h+2;s.x=Math.random()*w}if(s.x>w+2)s.x=-2}}
  if(!rm){if(!sh&&Math.random()<.002)sh={x:Math.random()*w*.8,y:Math.random()*h*.4,l:0};if(sh){sh.l+=1;const px=sh.x+sh.l*9,py=sh.y+sh.l*4,gr=x.createLinearGradient(px,py,px-70,py-30);gr.addColorStop(0,"rgba(255,255,255,.9)");gr.addColorStop(1,"rgba(255,255,255,0)");x.globalAlpha=Math.max(0,1-sh.l/45);x.strokeStyle=gr;x.lineWidth=1.2;x.beginPath();x.moveTo(px,py);x.lineTo(px-70,py-30);x.stroke();if(sh.l>45)sh=null}}x.globalAlpha=1}
 function loop(t){if(run){draw(t)}requestAnimationFrame(loop)}
 document.addEventListener("visibilitychange",()=>run=!document.hidden);
 addEventListener("resize",init);init();rm?draw(0):requestAnimationFrame(loop);
})();
const stEl=document.getElementById("steps");if(stEl)new IntersectionObserver(e=>{if(e[0].isIntersecting)stEl.classList.add("in")},{threshold:.3}).observe(stEl);
(function(){const q=new URLSearchParams(location.search).get("kit"),t=document.querySelector("textarea[name=message]");if(q&&t){t.value="I would like to enquire about: "+q;const s=document.querySelector("select[name=type]");if(s)s.value="RC Aircraft Kits"}})();

/* menu: close with Escape or when resized to desktop */
addEventListener("keydown",e=>{if(e.key==="Escape"&&lk.classList.contains("o"))tog(false)});
addEventListener("resize",()=>{if(innerWidth>860&&lk.classList.contains("o"))tog(false)});
