{
// ================= Darsak website =================
const T={
en:{brand:"Darsak",find:"Find a tutor",bookings:"My lessons",teach:"Teach",admin:"Admin",lang:"العربية",login:"Log in",logout:"Log out",
h1:"Learn any subject with a tutor from the Middle East",sub:"One-to-one online lessons in Arabic or English. Book a time, pay securely, and meet in your private video classroom.",
search:"Search",searchPh:"Name or topic…",subject:"Subject",any:"All subjects",maxp:"Max price / hour",speaks:"Speaks",anyl:"Any language",
hr:"/ hour",view:"View profile",book:"Book",found:"tutors found",none:"No tutors match yet. Try another subject or a higher price.",
langs:"Languages",times:"Pick a time",date:"Preferred date (optional)",msg:"What do you need help with?",send:"Send booking request",close:"Close",
pickSlot:"Pick a time first",reqSent:"Request sent. We'll confirm with you on WhatsApp.",needLogin:"Please log in or create an account to book.",
myH:"My lessons",noBk:"No lessons yet. Find a tutor and request a lesson.",incoming:"Lessons with my students",
st_waiting:"Waiting for confirmation",st_confirmed:"Confirmed — please pay",st_paid:"Paid — ready",st_cancelled:"Cancelled",
pay:"Pay now",testPay:"Test mode: no real money is charged.",paidOk:"Paid (test). You can join the lesson now.",join:"Join lesson",meetL:"Open meeting link",with:"with",student:"Student",paying:"Opening payment…",
tH:"Teach on Darsak",tSub:"Create your tutor profile. We review it within 48 hours, then students can book you.",
fullName:"Full name",country:"Country",headline:"Headline",headPh:"e.g. IGCSE Maths teacher, 6 years",subs:"Subjects you teach",
price:"Price per hour (USD)",lg:"Languages you teach in",bio:"About you",slotsL:"When are you free each week?",submit:"Save profile",
tDone:"Profile saved.",pickSub:"Choose at least one subject, one language and one time",yourStatus:"Profile status",
ts_pending:"Under review",ts_live:"Live — students can book you",ts_rejected:"Not approved",
aH:"Admin panel",live:"Live tutors",pend:"Pending tutors",waitBk:"Bookings to confirm",pendH:"Tutors waiting for approval",noPend:"No tutors waiting.",
approve:"Approve",reject:"Reject",allBk:"All bookings",status:"Status",meet:"Backup meeting link (optional)",save:"Save",saved:"Saved",
rate:"USD → EGP rate used for Paymob",rateSave:"Save rate",badLink:"Links must start with https://",
liH:"Log in",suH:"Create account",email:"Email",password:"Password (min 6)",wa:"WhatsApp number",doLogin:"Log in",doSignup:"Create account",
haveAcc:"I have an account",newAcc:"New here? Create account",checkEmail:"Account created. Check your email to confirm, then log in.",
welcome:"Welcome!",loginFirst:"Please log in first.",classH:"Your lesson",leave:"Leave lesson",loadingClass:"Connecting to your classroom…",
errGeneric:"Something went wrong",setupH:"Almost there",setupP:"Open config.js and paste your Supabase URL and anon key (see README step 3).",
notAdmin:"This page is for the admin only.",role_student:"Student",role_tutor:"Teacher",role_admin:"Admin",iAm:"I am a",studentsOnly:"Only student accounts can book lessons.",teachersOnly:"This page is for teacher accounts.",profile:"My profile",tLessons:"My lessons",slow:"The server is slow to answer. Check your internet and refresh."},
ar:{brand:"درسك",find:"ابحث عن مدرّس",bookings:"دروسي",teach:"درّس معنا",admin:"الإدارة",lang:"English",login:"تسجيل الدخول",logout:"خروج",
h1:"تعلّم أي مادة مع مدرّس من الشرق الأوسط",sub:"دروس أونلاين فردية بالعربية أو الإنجليزية. احجز موعدًا، ادفع بأمان، وقابل مدرّسك في فصلك الخاص بالفيديو.",
search:"بحث",searchPh:"الاسم أو الموضوع…",subject:"المادة",any:"كل المواد",maxp:"أقصى سعر للساعة",speaks:"يتحدث",anyl:"أي لغة",
hr:"/ ساعة",view:"الملف الشخصي",book:"احجز",found:"مدرّس",none:"لا يوجد مدرّسون مطابقون بعد. جرّب مادة أخرى أو سعرًا أعلى.",
langs:"اللغات",times:"اختر موعدًا",date:"التاريخ المفضّل (اختياري)",msg:"ما الذي تحتاج المساعدة فيه؟",send:"أرسل طلب الحجز",close:"إغلاق",
pickSlot:"اختر موعدًا أولًا",reqSent:"تم إرسال الطلب. سنؤكد معك على واتساب.",needLogin:"من فضلك سجّل الدخول أو أنشئ حسابًا للحجز.",
myH:"دروسي",noBk:"لا توجد دروس بعد. ابحث عن مدرّس واطلب درسًا.",incoming:"دروسي مع طلابي",
st_waiting:"في انتظار التأكيد",st_confirmed:"تم التأكيد — يرجى الدفع",st_paid:"تم الدفع — جاهز",st_cancelled:"ملغي",
pay:"ادفع الآن",testPay:"وضع التجربة: لن يتم خصم أي أموال حقيقية.",paidOk:"تم الدفع (تجربة). يمكنك دخول الدرس الآن.",join:"ادخل الدرس",meetL:"افتح رابط الاجتماع",with:"مع",student:"الطالب",paying:"جارٍ فتح صفحة الدفع…",
tH:"درّس على درسك",tSub:"أنشئ ملفك كمدرّس. نراجعه خلال 48 ساعة، ثم يمكن للطلاب حجزك.",
fullName:"الاسم الكامل",country:"الدولة",headline:"عنوان مختصر",headPh:"مثال: مدرّس رياضيات IGCSE، خبرة 6 سنوات",subs:"المواد التي تدرّسها",
price:"السعر للساعة (دولار)",lg:"لغات التدريس",bio:"نبذة عنك",slotsL:"متى تكون متاحًا كل أسبوع؟",submit:"احفظ الملف",
tDone:"تم حفظ الملف.",pickSub:"اختر مادة ولغة وموعدًا واحدًا على الأقل",yourStatus:"حالة الملف",
ts_pending:"قيد المراجعة",ts_live:"نشط — يمكن للطلاب حجزك",ts_rejected:"غير مقبول",
aH:"لوحة الإدارة",live:"مدرّسون نشطون",pend:"بانتظار الموافقة",waitBk:"حجوزات للتأكيد",pendH:"مدرّسون بانتظار الموافقة",noPend:"لا يوجد مدرّسون بانتظار الموافقة.",
approve:"موافقة",reject:"رفض",allBk:"كل الحجوزات",status:"الحالة",meet:"رابط اجتماع احتياطي (اختياري)",save:"حفظ",saved:"تم الحفظ",
rate:"سعر الدولار بالجنيه المستخدم في Paymob",rateSave:"احفظ السعر",badLink:"يجب أن تبدأ الروابط بـ https://",
liH:"تسجيل الدخول",suH:"إنشاء حساب",email:"البريد الإلكتروني",password:"كلمة المرور (6 أحرف على الأقل)",wa:"رقم واتساب",doLogin:"دخول",doSignup:"إنشاء الحساب",
haveAcc:"لديّ حساب",newAcc:"جديد هنا؟ أنشئ حسابًا",checkEmail:"تم إنشاء الحساب. افتح بريدك لتأكيده ثم سجّل الدخول.",
welcome:"أهلًا بك!",loginFirst:"من فضلك سجّل الدخول أولًا.",classH:"درسك",leave:"غادر الدرس",loadingClass:"جارٍ الاتصال بفصلك…",
errGeneric:"حدث خطأ",setupH:"خطوة أخيرة",setupP:"افتح ملف config.js والصق رابط Supabase والمفتاح العام (الخطوة 3 في دليل الإعداد).",
notAdmin:"هذه الصفحة للإدارة فقط.",role_student:"طالب",role_tutor:"مدرّس",role_admin:"مدير",iAm:"أنا",studentsOnly:"الحجز متاح لحسابات الطلاب فقط.",teachersOnly:"هذه الصفحة لحسابات المدرّسين.",profile:"ملفي",tLessons:"دروسي",slow:"الخادم بطيء في الرد. تأكد من الإنترنت ثم حدّث الصفحة."}};
const SUBJ=[["math","Mathematics","رياضيات"],["physics","Physics","فيزياء"],["chem","Chemistry","كيمياء"],["bio","Biology","أحياء"],["english","English","الإنجليزية"],["arabic","Arabic","العربية"],["french","French","الفرنسية"],["german","German","الألمانية"],["prog","Programming","برمجة"],["igcse","IGCSE","IGCSE"],["thanaweya","Thanaweya Amma","الثانوية العامة"],["uni","University engineering","هندسة جامعية"]];
const LANGS=[["ar","Arabic","العربية"],["en","English","الإنجليزية"],["fr","French","الفرنسية"],["de","German","الألمانية"]];
const DAYS={en:["Sat","Sun","Mon","Tue","Wed","Thu","Fri"],ar:["السبت","الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة"]};
const HOURS=["10:00","14:00","17:00","19:00","21:00"];
const COUNTRIES=["Egypt","Saudi Arabia","UAE","Jordan","Lebanon","Kuwait","Qatar","Bahrain","Oman","Morocco","Tunisia","Iraq","Other"];
const COLORS=["#0d5c55","#c2410c","#7c3aed","#0369a1","#b45309","#be123c","#15803d","#4338ca"];

const $=s=>document.querySelector(s);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let lang="ar";try{lang=localStorage.getItem("darsak-lang")||"ar"}catch(e){}
const t=k=>T[lang][k]||T.en[k]||k;
const L=()=>lang==="ar"?2:1;
const subName=id=>{const s=SUBJ.find(x=>x[0]===id);return s?s[L()]:id};
const lgName=id=>{const s=LANGS.find(x=>x[0]===id);return s?s[L()]:id};
const slotName=s=>{const p=String(s).split("-");return (DAYS[lang][+p[0]]||"")+" "+(p[1]||"")};
const ini=n=>String(n||"?").trim().split(/\s+/).map(w=>w[0]).slice(0,2).join("").toUpperCase();
const colorOf=id=>{let h=0;for(const c of String(id))h=(h*31+c.charCodeAt(0))>>>0;return COLORS[h%COLORS.length]};
const https=u=>/^https:\/\/\S+$/.test(u||"");
function toast(m){const e=$("#toast");e.textContent=m;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),3200)}
const fail=(e)=>{console.error(e);toast(t("errGeneric")+": "+(e?.message||e))};

// ---------- Supabase ----------
const cfg=window.DARSAK_CONFIG||{};
let sb=null;
try{if(cfg.SUPABASE_URL&&!cfg.SUPABASE_URL.includes("YOUR-PROJECT"))sb=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY,cfg.PER_TAB_LOGIN?{auth:{storage:window.sessionStorage,storageKey:"darsak-auth-tab"}}:{})}catch(e){console.error(e)}

const S={session:null,profile:null,me:null,tutors:[],bookings:[],pending:[],rate:null,loaded:false};
const uid=()=>S.session?.user?.id||null;
const role=()=>uid()?(S.profile?.role||"student"):null;
const isAdmin=()=>role()==="admin";
const isTutor=()=>role()==="tutor";
const isStudent=()=>role()==="student";
const home=()=>isAdmin()?"admin":isTutor()?"bookings":"find";

async function q(p){const {data,error}=await p;if(error)throw error;return data}
async function loadAll(){
  const slow=setTimeout(()=>{if(!S.loaded)toast(t("slow"))},10000);
  try{
    S.tutors=await q(sb.from("tutors").select("*").eq("status","live").order("created_at",{ascending:false}));
    if(uid()){
      S.profile=await q(sb.from("profiles").select("*").eq("id",uid()).maybeSingle());
      S.me=await q(sb.from("tutors").select("*").eq("id",uid()).maybeSingle());
      S.bookings=await q(sb.from("bookings").select("*, tutors(name)").order("created_at",{ascending:false}));
      if(isAdmin()){
        S.pending=await q(sb.from("tutors").select("*").eq("status","pending").order("created_at",{ascending:true}));
        const st=await q(sb.from("settings").select("usd_to_egp").eq("id",1).maybeSingle());S.rate=st?.usd_to_egp??null;
        const ids=[...new Set(S.bookings.map(b=>b.student_id))];
        S.students={};if(ids.length){(await q(sb.from("profiles").select("id,full_name,whatsapp").in("id",ids))).forEach(p=>S.students[p.id]=p)}
      }
    }else{S.profile=null;S.me=null;S.bookings=[];S.pending=[]}
  }catch(e){fail(e)}
  S.loaded=true;clearTimeout(slow);
}

// ---------- Routing ----------
const VIEWS=["find","bookings","teach","admin","login"];
function view(){const h=decodeURIComponent(location.hash.slice(1));if(h.startsWith("class/"))return"class";return VIEWS.includes(h)?h:home()}
function chrome(){
  document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  $("#brand").textContent=t("brand");$("#langBtn").textContent=t("lang");
  const v=view();const items=isAdmin()?[["admin","admin"],["find","find"]]:isTutor()?[["bookings","tLessons"],["teach","profile"]]:isStudent()?[["find","find"],["bookings","bookings"]]:[["find","find"],["teach","teach"]];
  $("#nav").innerHTML=items.map(([k,l])=>`<a href="#${k}" class="${k===v?"on":""}">${esc(t(l))}</a>`).join("");
  document.title=(role()?t("role_"+role())+" · ":"")+t("brand");
  const ab=$("#authBtn");ab.hidden=!sb;ab.textContent=uid()?t("logout"):t("login");
  $("#meName").textContent=role()?(t("role_"+role())+" · "+(S.profile?.full_name||"")):"";
}
function render(){
  chrome();
  if(!sb){$("#app").innerHTML=`<div class="setup"><h2>${esc(t("setupH"))}</h2><p>${esc(t("setupP"))}</p></div>`;return}
  const v=view();
  if(v!=="find")$("#app").innerHTML="";
  ({find:renderFind,bookings:renderBookings,teach:renderTeach,admin:renderAdmin,login:renderLogin,class:renderClass})[v]();
}

// ---------- Find ----------
let F={q:"",sub:"",max:50,lg:""};
function card(x){
  return `<article class="card"><div class="who"><div class="av" style="background:${colorOf(x.id)}">${esc(ini(x.name))}</div><div><b>${esc(x.name)}</b><span>${esc(x.country)}</span></div></div>
  <div style="font-weight:600">${esc(x.headline)}</div>
  <div class="chips">${(x.subjects||[]).map(s=>`<span class="chip">${esc(subName(s))}</span>`).join("")}</div>
  <p class="bio">${esc(x.bio)}</p>
  <div class="tag">${esc(t("langs"))}: ${(x.languages||[]).map(lgName).map(esc).join(" · ")}</div>
  <div class="row"><div class="price">$${esc(x.price)} <small>${esc(t("hr"))}</small></div>
  <div style="display:flex;gap:6px"><button class="btn alt sm" data-prof="${esc(x.id)}">${esc(t("view"))}</button><button class="btn sm" data-prof="${esc(x.id)}">${esc(t("book"))}</button></div></div></article>`;
}
function renderFind(){
  if(!$("#fq")){
    $("#app").innerHTML=`<section class="band hero"><div class="wrap"><h1>${esc(t("h1"))}</h1><p>${esc(t("sub"))}</p>
    <div class="filters"><div><label for="fq">${esc(t("search"))}</label><input id="fq" placeholder="${esc(t("searchPh"))}"></div>
    <div><label for="fs">${esc(t("subject"))}</label><select id="fs"><option value="">${esc(t("any"))}</option>${SUBJ.map(s=>`<option value="${s[0]}">${esc(s[L()])}</option>`).join("")}</select></div>
    <div><label for="fm">${esc(t("maxp"))}: <span id="fmv"></span></label><input id="fm" type="range" min="5" max="100" step="1" style="padding:0;background:transparent"></div>
    <div><label for="fl">${esc(t("speaks"))}</label><select id="fl"><option value="">${esc(t("anyl"))}</option>${LANGS.map(s=>`<option value="${s[0]}">${esc(s[L()])}</option>`).join("")}</select></div></div></div></section>
    <section class="band"><div class="wrap"><p class="tag" id="count"></p><div class="grid" id="grid"></div></div></section>`;
    $("#fq").value=F.q;$("#fs").value=F.sub;$("#fm").value=F.max;$("#fl").value=F.lg;
    $("#fq").oninput=e=>{F.q=e.target.value;grid()};$("#fs").onchange=e=>{F.sub=e.target.value;grid()};
    $("#fm").oninput=e=>{F.max=+e.target.value;grid()};$("#fl").onchange=e=>{F.lg=e.target.value;grid()};
  }
  grid();
}
function grid(){
  $("#fmv").textContent="$"+F.max;const qq=F.q.trim().toLowerCase();
  const list=S.tutors.filter(x=>+x.price<=F.max&&(!F.sub||x.subjects.includes(F.sub))&&(!F.lg||x.languages.includes(F.lg))&&(!qq||(x.name+" "+x.headline+" "+x.bio+" "+x.subjects.map(subName).join(" ")).toLowerCase().includes(qq)));
  $("#count").textContent=list.length+" "+t("found");
  $("#grid").innerHTML=list.length?list.map(card).join(""):`<div class="empty">${esc(t("none"))}</div>`;
}

// ---------- Tutor profile + booking ----------
let pick=null;
function openTutor(id){
  const x=S.tutors.find(z=>z.id===id);if(!x)return;pick=null;
  $("#sheet").innerHTML=`<div class="who"><div class="av" style="background:${colorOf(x.id)}">${esc(ini(x.name))}</div><div><b>${esc(x.name)}</b><span>${esc(x.country)} · $${esc(x.price)} ${esc(t("hr"))}</span></div></div>
  <h3 style="margin:14px 0 6px">${esc(x.headline)}</h3><p style="margin:0 0 10px;white-space:pre-line">${esc(x.bio)}</p>
  <div class="chips" style="margin-bottom:8px">${x.subjects.map(s=>`<span class="chip">${esc(subName(s))}</span>`).join("")}</div>
  <div class="tag" style="margin-bottom:16px">${esc(t("langs"))}: ${x.languages.map(lgName).map(esc).join(" · ")}</div>
  <form class="f" id="bf"><div><label>${esc(t("times"))}</label><div class="slots">${x.slots.map(s=>`<button type="button" class="chip" data-slot="${esc(s)}">${esc(slotName(s))}</button>`).join("")}</div></div>
  <div><label for="bd">${esc(t("date"))}</label><input id="bd" type="date"></div>
  <div><label for="bm">${esc(t("msg"))}</label><textarea id="bm" maxlength="600"></textarea></div>
  ${!uid()?`<p class="err">${esc(t("needLogin"))}</p>`:!isStudent()?`<p class="err">${esc(t("studentsOnly"))}</p>`:""}
  <div class="row"><button type="button" class="btn alt" id="mclose">${esc(t("close"))}</button>${isStudent()?`<button class="btn acc" id="bsend">${esc(t("send"))}</button>`:uid()?"":`<a class="btn acc" href="#login" id="golog" style="text-decoration:none;display:inline-flex;align-items:center">${esc(t("login"))}</a>`}</div></form>`;
  $("#modal").classList.add("on");
  $("#sheet").querySelectorAll("[data-slot]").forEach(b=>b.onclick=()=>{pick=b.dataset.slot;$("#sheet").querySelectorAll("[data-slot]").forEach(o=>o.classList.toggle("on",o===b))});
  $("#mclose").onclick=closeM;if($("#golog"))$("#golog").onclick=closeM;
  $("#bf").onsubmit=async e=>{e.preventDefault();if(!isStudent())return;
    if(!pick)return toast(t("pickSlot"));
    const btn=$("#bsend");btn.disabled=true;
    try{await q(sb.from("bookings").insert({tutor_id:x.id,slot:pick,lesson_date:$("#bd").value||null,note:$("#bm").value.trim()}));
      closeM();toast(t("reqSent"));await loadAll();location.hash="bookings";render()}
    catch(err){fail(err);btn.disabled=false}};
}
function closeM(){$("#modal").classList.remove("on")}

// ---------- Bookings ----------
const pill=s=>`<span class="pill p-${{waiting:"wait",confirmed:"ok",paid:"paid",cancelled:"no"}[s]||"wait"}">${esc(t("st_"+s))}</span>`;
function bookingItem(b,asTutor){
  const other=asTutor?(t("student")+": "+(b.student_name||"")):(t("with")+" "+(b.tutors?.name||""));
  const acts=[];
  if(!asTutor&&b.status==="confirmed")acts.push(`<button class="btn acc sm" data-pay="${esc(b.id)}">${esc(t("pay"))}</button>`);
  const payNote=!asTutor&&b.status==="confirmed"&&!cfg.PAYMENTS_ENABLED?`<div class="tag">${esc(t("testPay"))}</div>`:"";
  if(b.status==="paid")acts.push(`<a class="btn sm" style="text-decoration:none;display:inline-flex;align-items:center" href="#class/${esc(b.id)}">${esc(t("join"))}</a>`);
  if((b.status==="paid"||b.status==="confirmed")&&https(b.meet_link))acts.push(`<a class="btn alt sm" style="text-decoration:none;display:inline-flex;align-items:center" href="${esc(b.meet_link)}" target="_blank" rel="noopener">${esc(t("meetL"))}</a>`);
  return `<div class="item"><div class="row" style="margin:0"><b>${esc(slotName(b.slot))}${b.lesson_date?" · "+esc(b.lesson_date):""} · ${esc(other)}</b>${pill(b.status)}</div>
  ${b.note?`<div class="tag">${esc(b.note)}</div>`:""}${payNote}${b.amount_egp?`<div class="tag">${esc(b.amount_egp)} EGP</div>`:""}
  ${acts.length?`<div class="row" style="justify-content:flex-start">${acts.join("")}</div>`:""}</div>`;
}
function renderBookings(){
  if(!uid()){location.hash="login";return}
  if(isAdmin()){location.hash="admin";return}
  if(isTutor()){const teach=S.bookings.filter(b=>b.tutor_id===uid());
    $("#app").innerHTML=`<section class="band"><div class="wrap"><h2>${esc(t("incoming"))}</h2><div class="list">${teach.length?teach.map(b=>bookingItem(b,true)).join(""):`<div class="empty">—</div>`}</div></div></section>`;return}
  const mine=S.bookings.filter(b=>b.student_id===uid());
  $("#app").innerHTML=`<section class="band"><div class="wrap"><h2>${esc(t("myH"))}</h2><div class="list">${mine.length?mine.map(b=>bookingItem(b,false)).join(""):`<div class="empty">${esc(t("noBk"))}</div>`}</div></div></section>`;
  $("#app").querySelectorAll("[data-pay]").forEach(btn=>btn.onclick=async()=>{
    btn.disabled=true;toast(t("paying"));
    try{if(!cfg.PAYMENTS_ENABLED){const {error}=await sb.functions.invoke("test-pay",{body:{booking_id:btn.dataset.pay}});
        if(error){let m=error.message;try{m=(await error.context.json()).error||m}catch(_){}throw new Error(m)}
        toast(t("paidOk"));await loadAll();renderBookings();return}
      const {data,error}=await sb.functions.invoke("create-payment",{body:{booking_id:btn.dataset.pay}});
      if(error){let m=error.message;try{m=(await error.context.json()).error||m}catch(_){}throw new Error(m)}
      if(!https(data?.url))throw new Error("No payment link");location.href=data.url}
    catch(e){fail(e);btn.disabled=false}});
}

// ---------- Classroom (Daily video) ----------
async function renderClass(){
  if(!uid()){location.hash="login";return}
  const id=decodeURIComponent(location.hash.slice(1)).slice(6);
  $("#app").innerHTML=`<section class="band"><div class="wrap class"><div class="row" style="margin:0"><h2 style="margin:0">${esc(t("classH"))}</h2><a class="btn alt sm" href="#bookings" style="text-decoration:none;display:inline-flex;align-items:center">${esc(t("leave"))}</a></div><div id="room"><div class="spin">${esc(t("loadingClass"))}</div></div></div></section>`;
  try{const {data,error}=await sb.functions.invoke("video-token",{body:{booking_id:id}});
    if(error){let m=error.message;try{m=(await error.context.json()).error||m}catch(_){}throw new Error(m)}
    if(!https(data?.url)||!data.token)throw new Error("No room");
    const f=document.createElement("iframe");f.allow="camera; microphone; fullscreen; display-capture; autoplay";
    f.src=data.url+"?t="+encodeURIComponent(data.token);f.title=t("classH");
    const room=$("#room");if(room){room.innerHTML="";room.appendChild(f)}}
  catch(e){const room=$("#room");if(room){room.innerHTML=`<p class="err"></p>`;room.firstChild.textContent=t("errGeneric")+": "+(e?.message||e)}}
}

// ---------- Become / edit tutor ----------
let tf=null;
function renderTeach(){
  if(!uid()){mode="signup";signRole="tutor";location.hash="login";return}
  if(!isTutor()){$("#app").innerHTML=`<section class="band"><div class="wrap"><div class="empty">${esc(t("teachersOnly"))}</div></div></section>`;return}
  const m=S.me;if(!tf)tf={subs:[...(m?.subjects||[])],slots:[...(m?.slots||[])],langs:m?.languages?.length?[...m.languages]:["ar"]};
  $("#app").innerHTML=`<section class="band"><div class="wrap"><h2>${esc(t("tH"))}</h2><p class="tag" style="font-size:15px;margin:-6px 0 18px">${esc(t("tSub"))}</p>
  ${m?`<p>${esc(t("yourStatus"))}: <span class="pill ${m.status==="live"?"p-ok":m.status==="pending"?"p-wait":"p-no"}">${esc(t("ts_"+m.status))}</span></p>`:""}
  <form class="f" id="tf"><div class="two"><div><label for="tn">${esc(t("fullName"))}</label><input id="tn" required maxlength="80"></div><div><label for="tc">${esc(t("country"))}</label><select id="tc">${COUNTRIES.map(c=>`<option>${c}</option>`).join("")}</select></div></div>
  <div><label for="th">${esc(t("headline"))}</label><input id="th" required maxlength="120" placeholder="${esc(t("headPh"))}"></div>
  <div><label>${esc(t("subs"))}</label><div class="chips">${SUBJ.map(s=>`<button type="button" class="chip${tf.subs.includes(s[0])?" on":""}" data-k="subs" data-v="${s[0]}">${esc(s[L()])}</button>`).join("")}</div></div>
  <div><label>${esc(t("lg"))}</label><div class="chips">${LANGS.map(s=>`<button type="button" class="chip${tf.langs.includes(s[0])?" on":""}" data-k="langs" data-v="${s[0]}">${esc(s[L()])}</button>`).join("")}</div></div>
  <div class="two"><div><label for="tp">${esc(t("price"))}</label><input id="tp" type="number" min="1" max="999" step="0.5" required></div><div><label for="tw">${esc(t("wa"))}</label><input id="tw" type="tel" dir="ltr" required></div></div>
  <div><label for="tb">${esc(t("bio"))}</label><textarea id="tb" required maxlength="1500"></textarea></div>
  <div><label>${esc(t("slotsL"))}</label><div class="chips">${DAYS[lang].flatMap((d,i)=>HOURS.map(h=>{const v=i+"-"+h;return `<button type="button" class="chip${tf.slots.includes(v)?" on":""}" data-k="slots" data-v="${v}">${esc(d+" "+h)}</button>`})).join("")}</div></div>
  <div><button class="btn acc" id="tsave">${esc(t("submit"))}</button></div></form></div></section>`;
  $("#tn").value=m?.name||S.profile?.full_name||"";$("#tc").value=m?.country||"Egypt";$("#th").value=m?.headline||"";
  $("#tp").value=m?.price??12;$("#tw").value=S.profile?.whatsapp||"";$("#tb").value=m?.bio||"";
  $("#tf").querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const a=tf[b.dataset.k],v=b.dataset.v,i=a.indexOf(v);i<0?a.push(v):a.splice(i,1);b.classList.toggle("on",i<0)});
  $("#tf").onsubmit=async e=>{e.preventDefault();
    if(!tf.subs.length||!tf.slots.length||!tf.langs.length)return toast(t("pickSub"));
    const btn=$("#tsave");btn.disabled=true;
    try{
      await q(sb.from("profiles").update({whatsapp:$("#tw").value.trim()}).eq("id",uid()));
      await q(sb.from("tutors").upsert({id:uid(),name:$("#tn").value.trim(),country:$("#tc").value,headline:$("#th").value.trim(),bio:$("#tb").value.trim(),subjects:[...tf.subs],languages:[...tf.langs],price:Math.max(1,+$("#tp").value||10),slots:[...tf.slots]}));
      toast(t("tDone"));tf=null;await loadAll();render();
    }catch(err){fail(err);btn.disabled=false}};
}

// ---------- Admin ----------
function renderAdmin(){
  if(!isAdmin()){$("#app").innerHTML=`<section class="band"><div class="wrap"><div class="empty">${esc(t("notAdmin"))}</div></div></section>`;return}
  const wait=S.bookings.filter(b=>b.status==="waiting").length;
  $("#app").innerHTML=`<section class="band"><div class="wrap"><h2>${esc(t("aH"))}</h2>
  <div class="stats"><div class="stat"><b>${S.tutors.length}</b>${esc(t("live"))}</div><div class="stat"><b>${S.pending.length}</b>${esc(t("pend"))}</div><div class="stat"><b>${wait}</b>${esc(t("waitBk"))}</div></div>
  <form class="f" id="rf" style="margin-bottom:24px"><div><label for="rate">${esc(t("rate"))}</label><div style="display:flex;gap:8px"><input id="rate" type="number" min="0.01" step="0.01" dir="ltr" style="max-width:180px"><button class="btn sm">${esc(t("rateSave"))}</button></div></div></form>
  <h3>${esc(t("pendH"))}</h3><div class="list" style="margin-bottom:24px">${S.pending.length?S.pending.map(x=>`<div class="item"><div class="row" style="margin:0"><b>${esc(x.name)} · ${esc(x.country)} · $${esc(x.price)}</b><div style="display:flex;gap:6px"><button class="btn sm" data-ts="live" data-id="${esc(x.id)}">${esc(t("approve"))}</button><button class="btn alt sm" data-ts="rejected" data-id="${esc(x.id)}">${esc(t("reject"))}</button></div></div><div>${esc(x.headline)}</div><div class="tag">${x.subjects.map(subName).map(esc).join(" · ")} — ${x.slots.map(slotName).map(esc).join(", ")}</div><div class="tag" style="white-space:pre-line">${esc(x.bio)}</div></div>`).join(""):`<div class="empty">${esc(t("noPend"))}</div>`}</div>
  <h3>${esc(t("allBk"))}</h3><div class="list">${S.bookings.length?S.bookings.map(b=>{const st=S.students?.[b.student_id]||{};return `<div class="item"><div class="row" style="margin:0"><b>${esc(slotName(b.slot))}${b.lesson_date?" · "+esc(b.lesson_date):""} · ${esc(b.tutors?.name||"")}</b>${pill(b.status)}</div>
  <div class="tag">${esc(t("student"))}: ${esc(st.full_name||b.student_name)} — WhatsApp: <span dir="ltr">${esc(st.whatsapp||"")}</span>${b.note?" — "+esc(b.note):""}</div>
  <div class="adm"><div><label class="tag">${esc(t("status"))}</label><select data-f="status" data-b="${esc(b.id)}">${["waiting","confirmed","paid","cancelled"].map(s=>`<option value="${s}"${b.status===s?" selected":""}>${esc(t("st_"+s))}</option>`).join("")}</select></div>
  <div><label class="tag">${esc(t("meet"))}</label><input data-f="meet" data-b="${esc(b.id)}" dir="ltr" placeholder="https://meet.google.com/…"></div>
  <div style="align-self:end"><button class="btn sm" data-save="${esc(b.id)}">${esc(t("save"))}</button></div></div></div>`}).join(""):`<div class="empty">${esc(t("noBk"))}</div>`}</div></div></section>`;
  $("#rate").value=S.rate??"";
  S.bookings.forEach(b=>{const m=document.querySelector(`input[data-f=meet][data-b="${CSS.escape(b.id)}"]`);if(m)m.value=b.meet_link||""});
  $("#rf").onsubmit=async e=>{e.preventDefault();const v=+$("#rate").value;if(!(v>0))return;
    try{await q(sb.from("settings").update({usd_to_egp:v}).eq("id",1));S.rate=v;toast(t("saved"))}catch(err){fail(err)}};
  $("#app").querySelectorAll("[data-ts]").forEach(btn=>btn.onclick=async()=>{btn.disabled=true;
    try{await q(sb.from("tutors").update({status:btn.dataset.ts}).eq("id",btn.dataset.id));await loadAll();renderAdmin()}catch(e){fail(e);btn.disabled=false}});
  $("#app").querySelectorAll("[data-save]").forEach(btn=>btn.onclick=async()=>{const id=btn.dataset.save;
    const g=f=>document.querySelector(`[data-f=${f}][data-b="${CSS.escape(id)}"]`).value.trim();const meet=g("meet");
    if(meet&&!https(meet))return toast(t("badLink"));btn.disabled=true;
    try{await q(sb.from("bookings").update({status:g("status"),meet_link:meet||null}).eq("id",id));toast(t("saved"));await loadAll();renderAdmin()}catch(e){fail(e);btn.disabled=false}});
}

// ---------- Login / sign up ----------
let mode="login",signRole="student";
function renderLogin(){
  if(uid()){location.hash=home();return}
  const su=mode==="signup";
  $("#app").innerHTML=`<section class="band"><div class="wrap auth"><h2>${esc(su?t("suH"):t("liH"))}</h2>
  <form class="f" id="af">${su?`<div><label>${esc(t("iAm"))}</label><div class="chips">${["student","tutor"].map(r=>`<button type="button" class="chip${signRole===r?" on":""}" data-role="${r}">${esc(t("role_"+r))}</button>`).join("")}</div></div><div><label for="an">${esc(t("fullName"))}</label><input id="an" required maxlength="80" autocomplete="name"></div><div><label for="aw">${esc(t("wa"))}</label><input id="aw" type="tel" dir="ltr" required placeholder="+20 1xx xxx xxxx"></div>`:""}
  <div><label for="ae">${esc(t("email"))}</label><input id="ae" type="email" required dir="ltr" autocomplete="email"></div>
  <div><label for="ap">${esc(t("password"))}</label><input id="ap" type="password" required minlength="6" dir="ltr" autocomplete="${su?"new-password":"current-password"}"></div>
  <div class="row" style="justify-content:flex-start"><button class="btn acc" id="ago">${esc(su?t("doSignup"):t("doLogin"))}</button><button type="button" class="btn alt" id="aswap">${esc(su?t("haveAcc"):t("newAcc"))}</button></div></form></div></section>`;
  $("#aswap").onclick=()=>{mode=su?"login":"signup";renderLogin()};
  $("#af").querySelectorAll("[data-role]").forEach(b=>b.onclick=()=>{signRole=b.dataset.role;$("#af").querySelectorAll("[data-role]").forEach(o=>o.classList.toggle("on",o===b))});
  $("#af").onsubmit=async e=>{e.preventDefault();const btn=$("#ago");btn.disabled=true;
    const email=$("#ae").value.trim(),password=$("#ap").value;
    try{
      if(su){const {data,error}=await sb.auth.signUp({email,password,options:{data:{full_name:$("#an").value.trim(),whatsapp:$("#aw").value.trim(),role:signRole},emailRedirectTo:location.origin+location.pathname}});
        if(error)throw error;if(!data.session){toast(t("checkEmail"));mode="login";renderLogin();return}}
      else{const {error}=await sb.auth.signInWithPassword({email,password});if(error)throw error}
      toast(t("welcome"));
    }catch(err){fail(err);btn.disabled=false}};
}

// ---------- Events ----------
document.addEventListener("click",e=>{const p=e.target.closest("[data-prof]");if(p)openTutor(p.dataset.prof)});
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")closeM()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeM()});
$("#langBtn").onclick=()=>{lang=lang==="en"?"ar":"en";try{localStorage.setItem("darsak-lang",lang)}catch(e){}$("#app").innerHTML="";render()};
$("#authBtn").onclick=async()=>{if(uid()){await sb.auth.signOut()}else{location.hash="login"}};
window.addEventListener("hashchange",()=>{window.scrollTo(0,0);closeM();render()});

(async()=>{
  if(!sb){render();return}
  const {data}=await sb.auth.getSession();S.session=data.session;
  await loadAll();render();
  let last=uid();
  sb.auth.onAuthStateChange(async(_ev,session)=>{S.session=session;if(uid()===last)return;last=uid();
    await loadAll();if(uid()&&(view()==="login"||location.hash.length<2))location.hash=home();else if(!uid())location.hash="find";else{$("#app").innerHTML="";render()}});
})();
}
