{
// ================= Darsak website =================
const T={
en:{brand:"Darsak",find:"Find a tutor",bookings:"My lessons",teach:"Teach",admin:"Admin",wallet:"My wallet",earnings:"My earnings",profile:"My profile",tLessons:"My lessons",lang:"العربية",login:"Log in",logout:"Log out",
h1:"Learn any subject with a tutor from the Middle East",sub:"One-to-one online lessons in Arabic or English. Top up your balance, book a time, and meet in your private video classroom.",
search:"Search",searchPh:"Name or topic…",subject:"Subject",any:"All subjects",maxp:"Max price / hour",speaks:"Speaks",anyl:"Any language",
cur:"EGP",hr:"/ hour",view:"View profile",book:"Book",found:"tutors found",none:"No tutors match yet. Try another subject or a higher price.",
langs:"Languages",times:"1. Pick a time",dates:"2. Pick a date",msg:"What do you need help with?",close:"Close",
price:"Price",yourBal:"Your balance",bookPay:"Book and pay from balance",notEnough:"Not enough balance.",topUpNow:"Top up",
pickSlot:"Pick a time and a date first",booked:"Booked and paid. See you in class!",needLogin:"Please log in or create an account to book.",studentsOnly:"Only student accounts can book lessons.",
myH:"My lessons",noBk:"No lessons yet. Find a tutor and book a lesson.",incoming:"Lessons with my students",
st_waiting:"Waiting",st_confirmed:"Confirmed",st_paid:"Upcoming — paid",st_completed:"Completed",st_cancelled:"Cancelled — refunded",
join:"Join lesson",meetL:"Open meeting link",with:"with",student:"Student",
bal:"Balance",topH:"Top up your balance",topSub:"1) Send the money by InstaPay or bank transfer. 2) Enter the amount and the transfer reference below. 3) We add it to your balance after checking (usually within a few hours).",
amount:"Amount (EGP)",method:"Method",instapay:"InstaPay",bank:"Bank transfer",payTo:"Send to",noPayInfo:"Payment details are not added yet. Please contact us on WhatsApp.",
ref:"Transfer reference number",refPh:"From your InstaPay / bank receipt",sendReq:"Send top-up request",reqSent:"Request sent. Your balance will update after we check it.",
myReqs:"My top-up requests",history:"History",noHist:"Nothing yet.",copy:"Copy",copied:"Copied",
ts_pending:"Pending",ts_approved:"Added",ts_rejected:"Rejected",ws_pending:"Pending",ws_paid:"Sent",ws_rejected:"Rejected — money returned",
k_topup:"Top-up",k_lesson_payment:"Lesson booked",k_refund:"Refund",k_lesson_earning:"Lesson earning",k_withdrawal:"Withdrawal",k_withdrawal_reversal:"Withdrawal returned",k_adjustment:"Adjustment",
avail:"Available to withdraw",upcomingE:"Upcoming earnings (after lessons finish)",wdH:"Request a withdrawal",wdDetails:"Send to (InstaPay address, or bank name + account number + name)",wdSend:"Request withdrawal",wdSent:"Withdrawal requested. We'll send it soon.",myWds:"My withdrawal requests",
tH:"Teach on Darsak",tSub:"Create your tutor profile. We review it within 48 hours, then students can book you.",
fullName:"Full name",country:"Country",headline:"Headline",headPh:"e.g. IGCSE Maths teacher, 6 years",subs:"Subjects you teach",
priceL:"Price per hour (EGP)",lg:"Languages you teach in",bio:"About you",slotsL:"When are you free each week?",submit:"Save profile",
tDone:"Profile saved.",pickSub:"Choose at least one subject, one language and one time",yourStatus:"Profile status",
ps_pending:"Under review",ps_live:"Live — students can book you",ps_rejected:"Not approved",
aH:"Admin panel",live:"Live tutors",pend:"Pending tutors",pTop:"Top-ups to check",pWd:"Withdrawals to send",
setH:"Payment settings",ipa:"Your InstaPay address (students send here)",bankD:"Your bank transfer details",comm:"Platform commission %",saveSet:"Save settings",
pendH:"Tutors waiting for approval",noPend:"Nothing waiting.",approve:"Approve",reject:"Reject",topReqH:"Top-up requests",wdReqH:"Withdrawal requests",
markSent:"Mark as sent",allBk:"All lessons",completeNow:"Finish now (pay teacher)",cancelRefund:"Cancel & refund",meet:"Backup meeting link (optional)",save:"Save",saved:"Saved",
sure:"Are you sure? Tap again to confirm.",badLink:"Links must start with https://",
liH:"Log in",suH:"Create account",email:"Email",password:"Password (min 6)",wa:"WhatsApp number",doLogin:"Log in",doSignup:"Create account",
haveAcc:"I have an account",newAcc:"New here? Create account",checkEmail:"Account created. Check your email to confirm, then log in.",
welcome:"Welcome!",classH:"Your lesson",leave:"Leave lesson",loadingClass:"Connecting to your classroom…",
errGeneric:"Something went wrong",setupH:"Almost there",setupP:"Open config.js and paste your Supabase URL and anon key (see README step 3).",
notAdmin:"This page is for the admin only.",slow:"The server is slow to answer. Check your internet and refresh.",
moneyNav:"Money",moneyH:"Money",mComm:"Your commission earned",mHeld:"Held for upcoming lessons",mStu:"Student balances",mTea:"Owed to teachers",mTop:"Total top-ups received",mWd:"Total paid to teachers",checkFirst:"Check your InstaPay / bank app that this money arrived before approving.",sendFirst:"Send the money first, then tap Mark as sent.",layBoth:"Video + board",layVideo:"Video",layBoard:"Board",tPen:"Pen",tHl:"Highlighter",tLine:"Line",tRect:"Rectangle",tErase:"Eraser",tUndo:"Undo my last stroke",tSave:"Save board as image",tLock:"Lock / unlock board for students",tClear:"Clear this page",bLocked:"The teacher has locked the board.",bLockedT:"Board locked: only you can draw.",tUpload:"Upload a worksheet, image or PDF",pPrev:"Previous page",pNext:"Next page",pAdd:"Add a blank page",pptHint:"PowerPoint can't be opened here. In PowerPoint choose File → Save As → PDF, then upload the PDF.",readingPdf:"Opening PDF…",preparing:"Preparing page",uploading:"Uploading page",pdfMax:"Only the first 30 pages were added.",pdfFail:"Could not load the PDF reader. Check your internet.",imgFail:"Could not open this file.",fileType:"Please upload an image or a PDF.",loadingPage:"Loading page…",opensAt:"Classroom opens at",winClosed:"The classroom for this lesson is closed.",noLesson:"Lesson not found.",noTime:"This lesson has no scheduled time.",back:"Back to my lessons",startsIn:"Starts in",timeLeft:"Time left",ended:"Lesson time is over",closesIn:"room closes in",fiveLeft:"5 minutes left in this lesson.",account:"My account",accH:"My account",photo:"Profile photo",photoReq:"Profile photo (required)",changePhoto:"Choose photo",photoOk:"Photo updated.",videoReq:"Intro video, 1–2 minutes (required)",videoTip:"Say hello, what you teach, who you teach and how your lessons work.",uploadVideo:"Upload video",recordVideo:"Record with camera",stopRec:"Stop",recMin:"Record at least 1 minute. Recording stops by itself at 2:00.",videoLen:"The intro video must be between 1 and 2 minutes long.",videoBig:"This video is bigger than 50 MB. Record in 720p, or use “Record with camera”.",videoType:"Please upload an MP4, MOV or WebM video.",uploadingVideo:"Uploading video… please keep this page open.",videoOk:"Intro video uploaded.",camFail:"Camera or microphone is not available. Allow access in the browser and try again.",needMedia:"Please add your profile photo and intro video first.",noPhoto:"No photo yet.",noVideo:"No intro video yet.",hasVideo:"Intro video",lessonsDone:"lessons completed",lessonDone1:"lesson completed",lessonsDoneT:"Lessons you completed",lessonsDoneS:"Lessons completed",upcomingL:"Upcoming lessons",teachersH:"Teachers",noTeachers:"No live teachers yet.",calendar:"Calendar",listV:"List",prevM:"Previous month",nextM:"Next month",todayB:"Today",noDay:"No lessons on this day.",yourDays:"Your teaching days",recAskH:"Start recording?",recAsk:"Your camera and microphone will start recording your intro video (1–2 minutes). Are you sure you want to start?",startRec:"Start recording",cancel:"Cancel",recHint:"You can stop at any time. The video must be 1–2 minutes to be saved; recording stops by itself at 2:00.",recShort:"Recording stopped. It was shorter than 1 minute, so it was not saved — record again when you are ready.",zIn:"Zoom in",zOut:"Zoom out",zWidth:"Fit width",zPage:"Fit whole page",tPan:"Move (drag to scroll the page)",zHint:"Ctrl + mouse wheel or two fingers to zoom",role_student:"Student",role_tutor:"Teacher",role_admin:"Admin",iAm:"I am a",teachersOnly:"This page is for teacher accounts."},
ar:{brand:"درسك",find:"ابحث عن مدرّس",bookings:"دروسي",teach:"درّس معنا",admin:"الإدارة",wallet:"محفظتي",earnings:"أرباحي",profile:"ملفي",tLessons:"دروسي",lang:"English",login:"تسجيل الدخول",logout:"خروج",
h1:"تعلّم أي مادة مع مدرّس من الشرق الأوسط",sub:"دروس أونلاين فردية بالعربية أو الإنجليزية. اشحن رصيدك، احجز موعدًا، وقابل مدرّسك في فصلك الخاص بالفيديو.",
search:"بحث",searchPh:"الاسم أو الموضوع…",subject:"المادة",any:"كل المواد",maxp:"أقصى سعر للساعة",speaks:"يتحدث",anyl:"أي لغة",
cur:"ج.م",hr:"/ ساعة",view:"الملف الشخصي",book:"احجز",found:"مدرّس",none:"لا يوجد مدرّسون مطابقون بعد. جرّب مادة أخرى أو سعرًا أعلى.",
langs:"اللغات",times:"١. اختر الوقت",dates:"٢. اختر التاريخ",msg:"ما الذي تحتاج المساعدة فيه؟",close:"إغلاق",
price:"السعر",yourBal:"رصيدك",bookPay:"احجز وادفع من الرصيد",notEnough:"رصيدك غير كافٍ.",topUpNow:"اشحن رصيدك",
pickSlot:"اختر الوقت والتاريخ أولًا",booked:"تم الحجز والدفع. نراك في الدرس!",needLogin:"من فضلك سجّل الدخول أو أنشئ حسابًا للحجز.",studentsOnly:"الحجز متاح لحسابات الطلاب فقط.",
myH:"دروسي",noBk:"لا توجد دروس بعد. ابحث عن مدرّس واحجز درسًا.",incoming:"دروسي مع طلابي",
st_waiting:"في الانتظار",st_confirmed:"مؤكد",st_paid:"قادم — مدفوع",st_completed:"تم",st_cancelled:"ملغي — تم الاسترداد",
join:"ادخل الدرس",meetL:"افتح رابط الاجتماع",with:"مع",student:"الطالب",
bal:"الرصيد",topH:"اشحن رصيدك",topSub:"١) حوّل المبلغ عبر إنستاباي أو تحويل بنكي. ٢) اكتب المبلغ ورقم العملية بالأسفل. ٣) نضيفه لرصيدك بعد المراجعة (عادة خلال ساعات).",
amount:"المبلغ (ج.م)",method:"طريقة الدفع",instapay:"إنستاباي",bank:"تحويل بنكي",payTo:"حوّل إلى",noPayInfo:"لم تتم إضافة بيانات الدفع بعد. تواصل معنا على واتساب.",
ref:"رقم العملية",refPh:"من إيصال إنستاباي أو البنك",sendReq:"أرسل طلب الشحن",reqSent:"تم إرسال الطلب. سيتم تحديث رصيدك بعد المراجعة.",
myReqs:"طلبات الشحن",history:"السجل",noHist:"لا يوجد شيء بعد.",copy:"نسخ",copied:"تم النسخ",
ts_pending:"قيد المراجعة",ts_approved:"تمت الإضافة",ts_rejected:"مرفوض",ws_pending:"قيد المراجعة",ws_paid:"تم الإرسال",ws_rejected:"مرفوض — أُعيد المبلغ",
k_topup:"شحن رصيد",k_lesson_payment:"حجز درس",k_refund:"استرداد",k_lesson_earning:"ربح درس",k_withdrawal:"سحب",k_withdrawal_reversal:"إرجاع سحب",k_adjustment:"تعديل",
avail:"متاح للسحب",upcomingE:"أرباح قادمة (بعد انتهاء الدروس)",wdH:"اطلب سحب أرباحك",wdDetails:"أرسل إلى (عنوان إنستاباي، أو اسم البنك + رقم الحساب + الاسم)",wdSend:"اطلب السحب",wdSent:"تم طلب السحب. سنرسله قريبًا.",myWds:"طلبات السحب",
tH:"درّس على درسك",tSub:"أنشئ ملفك كمدرّس. نراجعه خلال 48 ساعة، ثم يمكن للطلاب حجزك.",
fullName:"الاسم الكامل",country:"الدولة",headline:"عنوان مختصر",headPh:"مثال: مدرّس رياضيات IGCSE، خبرة 6 سنوات",subs:"المواد التي تدرّسها",
priceL:"السعر للساعة (ج.م)",lg:"لغات التدريس",bio:"نبذة عنك",slotsL:"متى تكون متاحًا كل أسبوع؟",submit:"احفظ الملف",
tDone:"تم حفظ الملف.",pickSub:"اختر مادة ولغة وموعدًا واحدًا على الأقل",yourStatus:"حالة الملف",
ps_pending:"قيد المراجعة",ps_live:"نشط — يمكن للطلاب حجزك",ps_rejected:"غير مقبول",
aH:"لوحة الإدارة",live:"مدرّسون نشطون",pend:"مدرّسون بالانتظار",pTop:"شحن للمراجعة",pWd:"سحب للإرسال",
setH:"إعدادات الدفع",ipa:"عنوان إنستاباي الخاص بك (يحوّل إليه الطلاب)",bankD:"بيانات التحويل البنكي",comm:"عمولة المنصة %",saveSet:"احفظ الإعدادات",
pendH:"مدرّسون بانتظار الموافقة",noPend:"لا يوجد شيء بالانتظار.",approve:"موافقة",reject:"رفض",topReqH:"طلبات شحن الرصيد",wdReqH:"طلبات السحب",
markSent:"تم الإرسال",allBk:"كل الدروس",completeNow:"إنهاء الآن (ادفع للمدرّس)",cancelRefund:"إلغاء واسترداد",meet:"رابط اجتماع احتياطي (اختياري)",save:"حفظ",saved:"تم الحفظ",
sure:"متأكد؟ اضغط مرة أخرى للتأكيد.",badLink:"يجب أن تبدأ الروابط بـ https://",
liH:"تسجيل الدخول",suH:"إنشاء حساب",email:"البريد الإلكتروني",password:"كلمة المرور (6 أحرف على الأقل)",wa:"رقم واتساب",doLogin:"دخول",doSignup:"إنشاء الحساب",
haveAcc:"لديّ حساب",newAcc:"جديد هنا؟ أنشئ حسابًا",checkEmail:"تم إنشاء الحساب. افتح بريدك لتأكيده ثم سجّل الدخول.",
welcome:"أهلًا بك!",classH:"درسك",leave:"غادر الدرس",loadingClass:"جارٍ الاتصال بفصلك…",
errGeneric:"حدث خطأ",setupH:"خطوة أخيرة",setupP:"افتح ملف config.js والصق رابط Supabase والمفتاح العام (الخطوة 3 في دليل الإعداد).",
notAdmin:"هذه الصفحة للإدارة فقط.",slow:"الخادم بطيء في الرد. تأكد من الإنترنت ثم حدّث الصفحة.",
moneyNav:"المالية",moneyH:"المالية",mComm:"عمولتك المكتسبة",mHeld:"محجوز لدروس قادمة",mStu:"أرصدة الطلاب",mTea:"مستحق للمدرّسين",mTop:"إجمالي الشحن المستلم",mWd:"إجمالي المدفوع للمدرّسين",checkFirst:"تأكد من وصول المبلغ في تطبيق إنستاباي أو البنك قبل الموافقة.",sendFirst:"أرسل المبلغ أولًا، ثم اضغط تم الإرسال.",layBoth:"فيديو + سبورة",layVideo:"فيديو",layBoard:"سبورة",tPen:"قلم",tHl:"قلم تمييز",tLine:"خط",tRect:"مستطيل",tErase:"ممحاة",tUndo:"تراجع عن آخر رسم لي",tSave:"حفظ السبورة كصورة",tLock:"قفل / فتح السبورة للطلاب",tClear:"مسح هذه الصفحة",bLocked:"المدرّس قام بقفل السبورة.",bLockedT:"السبورة مقفلة: أنت فقط يمكنك الرسم.",tUpload:"ارفع ورقة عمل أو صورة أو PDF",pPrev:"الصفحة السابقة",pNext:"الصفحة التالية",pAdd:"أضف صفحة فارغة",pptHint:"لا يمكن فتح PowerPoint هنا. من PowerPoint اختر ملف ← حفظ باسم ← PDF، ثم ارفع ملف PDF.",readingPdf:"جارٍ فتح ملف PDF…",preparing:"جارٍ تجهيز الصفحة",uploading:"جارٍ رفع الصفحة",pdfMax:"تمت إضافة أول 30 صفحة فقط.",pdfFail:"تعذّر تحميل قارئ PDF. تأكد من الإنترنت.",imgFail:"تعذّر فتح هذا الملف.",fileType:"ارفع صورة أو ملف PDF.",loadingPage:"جارٍ تحميل الصفحة…",opensAt:"يفتح الفصل الساعة",winClosed:"تم إغلاق فصل هذا الدرس.",noLesson:"الدرس غير موجود.",noTime:"لا يوجد موعد محدد لهذا الدرس.",back:"العودة لدروسي",startsIn:"يبدأ بعد",timeLeft:"الوقت المتبقي",ended:"انتهى وقت الدرس",closesIn:"يُغلق الفصل بعد",fiveLeft:"متبقٍ 5 دقائق على نهاية الدرس.",account:"حسابي",accH:"حسابي",photo:"الصورة الشخصية",photoReq:"الصورة الشخصية (مطلوبة)",changePhoto:"اختر صورة",photoOk:"تم تحديث الصورة.",videoReq:"فيديو تعريفي من 1 إلى 2 دقيقة (مطلوب)",videoTip:"عرّف بنفسك، ما الذي تدرّسه، ولمن، وكيف تكون دروسك.",uploadVideo:"ارفع فيديو",recordVideo:"سجّل بالكاميرا",stopRec:"إيقاف",recMin:"سجّل دقيقة واحدة على الأقل. يتوقف التسجيل تلقائيًا عند 2:00.",videoLen:"يجب أن تكون مدة الفيديو التعريفي بين دقيقة ودقيقتين.",videoBig:"حجم الفيديو أكبر من 50 ميجابايت. سجّل بدقة 720p أو استخدم «سجّل بالكاميرا».",videoType:"ارفع فيديو بصيغة MP4 أو MOV أو WebM.",uploadingVideo:"جارٍ رفع الفيديو… لا تغلق الصفحة.",videoOk:"تم رفع الفيديو التعريفي.",camFail:"الكاميرا أو الميكروفون غير متاحين. اسمح بالوصول من المتصفح وحاول مرة أخرى.",needMedia:"من فضلك أضف صورتك الشخصية والفيديو التعريفي أولًا.",noPhoto:"لا توجد صورة بعد.",noVideo:"لا يوجد فيديو تعريفي بعد.",hasVideo:"فيديو تعريفي",lessonsDone:"دروس مكتملة",lessonDone1:"درس مكتمل",lessonsDoneT:"الدروس التي أكملتها",lessonsDoneS:"الدروس المكتملة",upcomingL:"الدروس القادمة",teachersH:"المدرّسون",noTeachers:"لا يوجد مدرّسون معتمدون بعد.",calendar:"التقويم",listV:"قائمة",prevM:"الشهر السابق",nextM:"الشهر التالي",todayB:"اليوم",noDay:"لا توجد دروس في هذا اليوم.",yourDays:"أيام تدريسك",recAskH:"بدء التسجيل؟",recAsk:"ستبدأ الكاميرا والميكروفون في تسجيل الفيديو التعريفي (من دقيقة إلى دقيقتين). هل أنت متأكد أنك تريد البدء؟",startRec:"ابدأ التسجيل",cancel:"إلغاء",recHint:"يمكنك الإيقاف في أي وقت. يجب أن تكون مدة الفيديو من دقيقة إلى دقيقتين ليتم حفظه، ويتوقف التسجيل تلقائيًا عند 2:00.",recShort:"تم إيقاف التسجيل. كان أقل من دقيقة لذلك لم يتم حفظه — سجّل مرة أخرى عندما تكون جاهزًا.",zIn:"تكبير",zOut:"تصغير",zWidth:"ملء العرض",zPage:"عرض الصفحة كاملة",tPan:"تحريك (اسحب لتمرير الصفحة)",zHint:"Ctrl + عجلة الماوس أو إصبعين للتكبير",role_student:"طالب",role_tutor:"مدرّس",role_admin:"مدير",iAm:"أنا",teachersOnly:"هذه الصفحة لحسابات المدرّسين."}};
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
const money=n=>(Math.round(Number(n||0)*100)/100).toLocaleString(lang==="ar"?"ar-EG":"en-US")+" "+t("cur");
const when=iso=>{try{return new Date(iso).toLocaleString(lang==="ar"?"ar-EG":"en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}catch(e){return iso}};
const day=iso=>{try{return new Date(iso).toLocaleDateString(lang==="ar"?"ar-EG":"en-GB",{day:"numeric",month:"short",year:"numeric"})}catch(e){return iso}};
const LESSON_MIN=50,EARLY_MIN=10,LATE_MIN=10;
function lessonWin(b){if(!b||!b.lesson_at)return null;const st=Date.parse(b.lesson_at);if(isNaN(st))return null;
  const open=st-EARLY_MIN*60000,end=st+LESSON_MIN*60000,close=end+LATE_MIN*60000,now=Date.now();
  return {st,open,end,close,now,phase:now<open?"early":now<st?"soon":now<end?"live":now<close?"after":"closed"}}
const mmss=ms=>{ms=Math.max(0,ms);const tot=Math.floor(ms/1000),h=Math.floor(tot/3600),m=Math.floor(tot%3600/60),x=tot%60;return (h?h+":"+String(m).padStart(2,"0"):String(m).padStart(2,"0"))+":"+String(x).padStart(2,"0")};
const hm=ms=>{try{return new Date(ms).toLocaleTimeString(lang==="ar"?"ar-EG":"en-GB",{hour:"2-digit",minute:"2-digit"})}catch(e){return ""}};
function toast(m){const e=$("#toast");e.textContent=m;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),3600)}
const errMsg=e=>{const m=e?.message||String(e);return m.replace(/^.*?ERROR:\s*/,"")};
const fail=(e)=>{console.error(e);toast(t("errGeneric")+": "+errMsg(e))};
// a two-tap confirmation for money actions (no browser dialogs)
function confirmTap(btn){if(btn.dataset.armed){delete btn.dataset.armed;return true}btn.dataset.armed="1";toast(t("sure"));setTimeout(()=>delete btn.dataset.armed,4000);return false}

// ---------- Supabase ----------
const cfg=window.DARSAK_CONFIG||{};
let sb=null;
try{if(cfg.SUPABASE_URL&&!cfg.SUPABASE_URL.includes("YOUR-PROJECT"))sb=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY,cfg.PER_TAB_LOGIN?{auth:{storage:window.sessionStorage,storageKey:"darsak-auth-tab"}}:{})}catch(e){console.error(e)}

const PUB=(cfg.SUPABASE_URL||"")+"/storage/v1/object/public/";
const okPub=u=>typeof u==="string"&&u.startsWith(PUB)&&/^[\w\-./:%]+$/.test(u);
const avatarHtml=(url,name,id,cls="av")=>okPub(url)?`<img class="${cls} pic" src="${esc(url)}" alt="" loading="lazy">`:`<div class="${cls}" style="background:${colorOf(id)}">${esc(ini(name))}</div>`;
async function uploadPublic(bucket,blob,ext,ctype){const path=`${uid()}/${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}.${ext}`;
  const {error}=await sb.storage.from(bucket).upload(path,blob,{contentType:ctype,upsert:false});if(error)throw error;return PUB+bucket+"/"+path}
async function squarePhoto(file){const url=URL.createObjectURL(file);try{const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error(t("imgFail")));i.src=url});
  const side=Math.min(img.width,img.height),c=document.createElement("canvas");c.width=c.height=480;const x=c.getContext("2d");
  x.drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,480,480);return await canvasToJpeg(c)}finally{URL.revokeObjectURL(url)}}
const videoType=f=>{const n=(f.name||"").toLowerCase();if(/^video\/(mp4|webm|quicktime)/.test(f.type||""))return f.type.split(";")[0];return n.endsWith(".mov")?"video/quicktime":n.endsWith(".webm")?"video/webm":n.endsWith(".mp4")||n.endsWith(".m4v")?"video/mp4":""};
const videoDuration=blob=>new Promise(res=>{const v=document.createElement("video");v.preload="metadata";const u=URL.createObjectURL(blob);
  v.onloadedmetadata=()=>{const d=v.duration;URL.revokeObjectURL(u);res(isFinite(d)?d:NaN)};v.onerror=()=>{URL.revokeObjectURL(u);res(NaN)};v.src=u});
async function setMyPhoto(file){const blob=await squarePhoto(file);const url=await uploadPublic("avatars",blob,"jpg","image/jpeg");
  await q(sb.from("profiles").update({avatar_url:url}).eq("id",uid()));if(S.me)await q(sb.from("tutors").update({photo_url:url}).eq("id",uid()));
  if(S.profile)S.profile.avatar_url=url;return url}
const doneN=id=>S.counts[id]||0;
const doneTag=id=>`<span class="done">✓ ${esc(String(doneN(id)))} ${esc(t(doneN(id)===1?"lessonDone1":"lessonsDone"))}</span>`;
const S={session:null,profile:null,me:null,tutors:[],bookings:[],pending:[],settings:{},balance:0,tx:[],topups:[],wds:[],aTop:[],aWd:[],names:{},counts:{},loaded:false};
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
    try{await sb.rpc("release_due_lessons")}catch(e){}
    S.tutors=await q(sb.from("tutors").select("*").eq("status","live").order("created_at",{ascending:false}));
    try{const {data}=await sb.rpc("tutor_lesson_counts");S.counts={};(data||[]).forEach(r=>{S.counts[r.tutor_id]=Number(r.completed)||0})}catch(e){}
    if(uid()){
      S.profile=await q(sb.from("profiles").select("*").eq("id",uid()).maybeSingle());
      S.me=await q(sb.from("tutors").select("*").eq("id",uid()).maybeSingle());
      S.bookings=await q(sb.from("bookings").select("*, tutors(name)").order("lesson_at",{ascending:false,nullsFirst:false}));
      S.settings=(await q(sb.from("settings").select("*").eq("id",1).maybeSingle()))||{};
      S.balance=Number(await q(sb.rpc("my_balance")))||0;
      S.tx=await q(sb.from("wallet_tx").select("*").eq("user_id",uid()).order("created_at",{ascending:false}).limit(50));
      S.topups=await q(sb.from("topups").select("*").eq("user_id",uid()).order("created_at",{ascending:false}).limit(20));
      S.wds=await q(sb.from("withdrawals").select("*").eq("user_id",uid()).order("created_at",{ascending:false}).limit(20));
      if(isAdmin()){
        S.pending=await q(sb.from("tutors").select("*").eq("status","pending").order("created_at",{ascending:true}));
        S.aTop=await q(sb.from("topups").select("*").eq("status","pending").order("created_at",{ascending:true}));
        S.aWd=await q(sb.from("withdrawals").select("*").eq("status","pending").order("created_at",{ascending:true}));
        const ids=[...new Set([...S.bookings.map(b=>b.student_id),...S.aTop.map(x=>x.user_id),...S.aWd.map(x=>x.user_id)])];
        try{S.summary=await q(sb.rpc("admin_money_summary"))}catch(e){S.summary={}}
        S.names={};if(ids.length){(await q(sb.from("profiles").select("id,full_name,whatsapp").in("id",ids))).forEach(p=>S.names[p.id]=p)}
      }
    }else{S.profile=null;S.me=null;S.bookings=[];S.pending=[];S.balance=0;S.tx=[];S.topups=[];S.wds=[]}
  }catch(e){fail(e)}
  S.loaded=true;clearTimeout(slow);
}

// ---------- Routing ----------
const VIEWS=["find","bookings","teach","admin","login","wallet","money","account"];
function view(){const h=decodeURIComponent(location.hash.slice(1));if(h.startsWith("class/"))return"class";return VIEWS.includes(h)?h:home()}
function chrome(){
  document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  $("#brand").textContent=t("brand");$("#langBtn").textContent=t("lang");
  const v=view();
  const items=isAdmin()?[["admin","admin"],["money","moneyNav"],["find","find"],["account","account"]]:isTutor()?[["bookings","tLessons"],["wallet","earnings"],["teach","profile"]]:isStudent()?[["find","find"],["bookings","bookings"],["wallet","wallet"],["account","account"]]:[["find","find"],["teach","teach"]];
  $("#nav").innerHTML=items.map(([k,l])=>`<a href="#${k}" class="${k===v?"on":""}">${esc(t(l))}</a>`).join("");
  document.title=(role()?t("role_"+role())+" · ":"")+t("brand");
  const ab=$("#authBtn");ab.hidden=!sb;ab.textContent=uid()?t("logout"):t("login");
  let av=$("#meAv");if(!av){av=document.createElement("img");av.id="meAv";av.alt="";av.className="meav";$("#meName").before(av)}
  const au=S.profile?.avatar_url;if(role()&&okPub(au)){av.src=au;av.hidden=false}else{av.hidden=true;av.removeAttribute("src")}
  $("#meName").textContent=role()?(t("role_"+role())+" · "+(S.profile?.full_name||"")+((isStudent()||isTutor())?" · "+money(S.balance):"")):"";
}
function render(){
  chrome();
  if(!sb){$("#app").innerHTML=`<div class="setup"><h2>${esc(t("setupH"))}</h2><p>${esc(t("setupP"))}</p></div>`;return}
  const v=view();
  if(v!=="find")$("#app").innerHTML="";
  ({find:renderFind,bookings:renderBookings,teach:renderTeach,admin:renderAdmin,login:renderLogin,class:renderClass,wallet:renderWallet,money:renderMoney,account:renderAccount})[v]();
}
async function refresh(){await loadAll();render()}

// ---------- Find ----------
let F={q:"",sub:"",max:1000,lg:""};
function card(x){
  return `<article class="card"><div class="who">${avatarHtml(x.photo_url,x.name,x.id)}<div><b>${esc(x.name)}</b><span>${esc(x.country)}</span>${doneTag(x.id)}</div></div>
  <div style="font-weight:600">${esc(x.headline)}</div>
  <div class="chips">${(x.subjects||[]).map(s=>`<span class="chip">${esc(subName(s))}</span>`).join("")}</div>
  <p class="bio">${esc(x.bio)}</p>
  <div class="tag">${esc(t("langs"))}: ${(x.languages||[]).map(lgName).map(esc).join(" · ")}</div>
  ${okPub(x.video_url)?`<div class="tag">▶ ${esc(t("hasVideo"))}</div>`:""}
  <div class="row"><div class="price">${esc(money(x.price))} <small>${esc(t("hr"))}</small></div>
  <div style="display:flex;gap:6px"><button class="btn alt sm" data-prof="${esc(x.id)}">${esc(t("view"))}</button><button class="btn sm" data-prof="${esc(x.id)}">${esc(t("book"))}</button></div></div></article>`;
}
function renderFind(){
  if(!$("#fq")){
    $("#app").innerHTML=`<section class="band hero"><div class="wrap"><h1>${esc(t("h1"))}</h1><p>${esc(t("sub"))}</p>
    <div class="filters"><div><label for="fq">${esc(t("search"))}</label><input id="fq" placeholder="${esc(t("searchPh"))}"></div>
    <div><label for="fs">${esc(t("subject"))}</label><select id="fs"><option value="">${esc(t("any"))}</option>${SUBJ.map(s=>`<option value="${s[0]}">${esc(s[L()])}</option>`).join("")}</select></div>
    <div><label for="fm">${esc(t("maxp"))}: <span id="fmv"></span></label><input id="fm" type="range" min="50" max="1000" step="25" style="padding:0;background:transparent"></div>
    <div><label for="fl">${esc(t("speaks"))}</label><select id="fl"><option value="">${esc(t("anyl"))}</option>${LANGS.map(s=>`<option value="${s[0]}">${esc(s[L()])}</option>`).join("")}</select></div></div></div></section>
    <section class="band"><div class="wrap"><p class="tag" id="count"></p><div class="grid" id="grid"></div></div></section>`;
    $("#fq").value=F.q;$("#fs").value=F.sub;$("#fm").value=F.max;$("#fl").value=F.lg;
    $("#fq").oninput=e=>{F.q=e.target.value;grid()};$("#fs").onchange=e=>{F.sub=e.target.value;grid()};
    $("#fm").oninput=e=>{F.max=+e.target.value;grid()};$("#fl").onchange=e=>{F.lg=e.target.value;grid()};
  }
  grid();
}
function grid(){
  $("#fmv").textContent=money(F.max);const qq=F.q.trim().toLowerCase();
  const list=S.tutors.filter(x=>+x.price<=F.max&&(!F.sub||x.subjects.includes(F.sub))&&(!F.lg||x.languages.includes(F.lg))&&(!qq||(x.name+" "+x.headline+" "+x.bio+" "+x.subjects.map(subName).join(" ")).toLowerCase().includes(qq)));
  $("#count").textContent=list.length+" "+t("found");
  $("#grid").innerHTML=list.length?list.map(card).join(""):`<div class="empty">${esc(t("none"))}</div>`;
}

// ---------- Tutor profile + booking (pay from balance) ----------
const ymd=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
function nextDates(slot,n=4){ // our day index: 0=Sat … 6=Fri ; JS getDay: 0=Sun … 6=Sat
  const [di,hm]=String(slot).split("-");const want=(+di+6)%7;const [hh,mm]=hm.split(":").map(Number);
  const out=[];const d=new Date();d.setHours(0,0,0,0);
  for(let i=0;i<35&&out.length<n;i++){const x=new Date(d);x.setDate(d.getDate()+i);if(x.getDay()!==want)continue;
    const start=new Date(x);start.setHours(hh,mm,0,0);if(start.getTime()<Date.now()+30*60000)continue;out.push(x)}
  return out;
}
let pick=null,pickDate=null;
function openTutor(id){
  const x=S.tutors.find(z=>z.id===id);if(!x)return;pick=null;pickDate=null;
  const enough=S.balance>=+x.price;
  $("#sheet").innerHTML=`<div class="who">${avatarHtml(x.photo_url,x.name,x.id,"av lg")}<div><b>${esc(x.name)}</b><span>${esc(x.country)} · ${esc(money(x.price))} ${esc(t("hr"))}</span>${doneTag(x.id)}</div></div>
  ${okPub(x.video_url)?`<video class="intro" controls preload="metadata" playsinline src="${esc(x.video_url)}"></video>`:""}
  <h3 style="margin:14px 0 6px">${esc(x.headline)}</h3><p style="margin:0 0 10px;white-space:pre-line">${esc(x.bio)}</p>
  <div class="chips" style="margin-bottom:8px">${x.subjects.map(s=>`<span class="chip">${esc(subName(s))}</span>`).join("")}</div>
  <div class="tag" style="margin-bottom:16px">${esc(t("langs"))}: ${x.languages.map(lgName).map(esc).join(" · ")}</div>
  <form class="f" id="bf"><div><label>${esc(t("times"))}</label><div class="slots">${x.slots.map(s=>`<button type="button" class="chip" data-slot="${esc(s)}">${esc(slotName(s))}</button>`).join("")}</div></div>
  <div id="dateBox"></div>
  <div><label for="bm">${esc(t("msg"))}</label><textarea id="bm" maxlength="600"></textarea></div>
  ${!uid()?`<p class="err">${esc(t("needLogin"))}</p>`:!isStudent()?`<p class="err">${esc(t("studentsOnly"))}</p>`:
   `<div class="item"><div>${esc(t("price"))}: <b>${esc(money(x.price))}</b> · ${esc(t("yourBal"))}: <b>${esc(money(S.balance))}</b></div>${enough?"":`<div class="err">${esc(t("notEnough"))} <a href="#wallet" id="gotop">${esc(t("topUpNow"))}</a></div>`}</div>`}
  <div class="row"><button type="button" class="btn alt" id="mclose">${esc(t("close"))}</button>${isStudent()?`<button class="btn acc" id="bsend" ${enough?"":"disabled"}>${esc(t("bookPay"))}</button>`:uid()?"":`<a class="btn acc" href="#login" id="golog" style="text-decoration:none;display:inline-flex;align-items:center">${esc(t("login"))}</a>`}</div></form>`;
  $("#modal").classList.add("on");
  const sheet=$("#sheet");
  sheet.querySelectorAll("[data-slot]").forEach(b=>b.onclick=()=>{pick=b.dataset.slot;pickDate=null;sheet.querySelectorAll("[data-slot]").forEach(o=>o.classList.toggle("on",o===b));
    const ds=nextDates(pick);$("#dateBox").innerHTML=`<label>${esc(t("dates"))}</label><div class="slots">${ds.map(d=>`<button type="button" class="chip" data-date="${ymd(d)}">${esc(day(d))}</button>`).join("")}</div>`;
    $("#dateBox").querySelectorAll("[data-date]").forEach(c=>c.onclick=()=>{pickDate=c.dataset.date;$("#dateBox").querySelectorAll("[data-date]").forEach(o=>o.classList.toggle("on",o===c))})});
  $("#mclose").onclick=closeM;["#golog","#gotop"].forEach(s=>{if($(s))$(s).onclick=closeM});
  $("#bf").onsubmit=async e=>{e.preventDefault();if(!isStudent())return;
    if(!pick||!pickDate)return toast(t("pickSlot"));
    const btn=$("#bsend");btn.disabled=true;
    try{await q(sb.rpc("book_lesson",{p_tutor:x.id,p_slot:pick,p_date:pickDate,p_note:$("#bm").value.trim()}));
      closeM();toast(t("booked"));await loadAll();location.hash="bookings";render()}
    catch(err){fail(err);btn.disabled=false}};
}
function closeM(){$("#modal").classList.remove("on")}

// ---------- Lessons ----------
const pill=s=>`<span class="pill p-${{waiting:"wait",confirmed:"ok",paid:"paid",completed:"ok",cancelled:"no"}[s]||"wait"}">${esc(t("st_"+s))}</span>`;
function bookingItem(b,asTutor){
  const other=asTutor?(t("student")+": "+(b.student_name||"")):(t("with")+" "+(b.tutors?.name||""));
  const acts=[];
  const w=lessonWin(b);let winNote="";
  if(b.status==="paid"||b.status==="completed"){
    if(w&&(w.phase==="soon"||w.phase==="live"||w.phase==="after"))acts.push(`<a class="btn sm" style="text-decoration:none;display:inline-flex;align-items:center" href="#class/${esc(b.id)}">${esc(t("join"))}</a>`);
    else if(w&&w.phase==="early"&&b.status==="paid")winNote=t("opensAt")+" "+hm(w.open);
    else if(w&&w.phase==="closed"&&b.status==="paid")winNote=t("winClosed")}
  if(b.status==="paid"&&https(b.meet_link))acts.push(`<a class="btn alt sm" style="text-decoration:none;display:inline-flex;align-items:center" href="${esc(b.meet_link)}" target="_blank" rel="noopener">${esc(t("meetL"))}</a>`);
  return `<div class="item"><div class="row" style="margin:0"><b>${b.lesson_at?esc(when(b.lesson_at)):esc(slotName(b.slot))} · ${esc(other)}</b>${pill(b.status)}</div>
  ${b.note?`<div class="tag">${esc(b.note)}</div>`:""}${b.amount_egp?`<div class="tag">${esc(money(b.amount_egp))}</div>`:""}${winNote?`<div class="tag">⏱ ${esc(winNote)}</div>`:""}
  ${acts.length?`<div class="row" style="justify-content:flex-start">${acts.join("")}</div>`:""}</div>`;
}
function renderBookings(){
  if(!uid()){location.hash="login";return}
  if(isAdmin()){location.hash="admin";return}
  const list=isTutor()?S.bookings.filter(b=>b.tutor_id===uid()):S.bookings.filter(b=>b.student_id===uid());
  const order=b=>({paid:0,waiting:1,confirmed:1,completed:2,cancelled:3}[b.status]??4);
  list.sort((a,b)=>order(a)-order(b)||(order(a)===0?String(a.lesson_at).localeCompare(String(b.lesson_at)):String(b.lesson_at).localeCompare(String(a.lesson_at))));
  const nDone=list.filter(b=>b.status==="completed").length,nUp=list.filter(b=>b.status==="paid").length;
  const stats=isTutor()?`<div class="stats" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="stat"><b>${esc(String(Math.max(nDone,doneN(uid()))))}</b>${esc(t("lessonsDoneT"))}</div><div class="stat"><b>${nUp}</b>${esc(t("upcomingL"))}</div></div>`:
    `<div class="stats" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="stat"><b>${nDone}</b>${esc(t("lessonsDoneS"))}</div><div class="stat"><b>${nUp}</b>${esc(t("upcomingL"))}</div></div>`;
  let bv="cal";try{bv=localStorage.getItem("darsak-bv")||"cal"}catch(e){}
  $("#app").innerHTML=`<section class="band"><div class="wrap">${stats}<div class="row" style="margin:0 0 12px"><h2 style="margin:0">${esc(isTutor()?t("incoming"):t("myH"))}</h2>
    <div class="chips" id="bview"><button class="chip ${bv==="cal"?"on":""}" data-bv="cal">📅 ${esc(t("calendar"))}</button><button class="chip ${bv==="list"?"on":""}" data-bv="list">☰ ${esc(t("listV"))}</button></div></div>
    <div id="bbody"></div></div></section>`;
  const body=$("#bbody");
  if(bv==="cal")renderCal(body,list);
  else body.innerHTML=`<div class="list">${list.length?list.map(b=>bookingItem(b,isTutor())).join(""):`<div class="empty">${esc(t("noBk"))}</div>`}</div>`;
  $("#bview").querySelectorAll("[data-bv]").forEach(b=>b.onclick=()=>{try{localStorage.setItem("darsak-bv",b.dataset.bv)}catch(e){};renderBookings()});
}

// ---------- Calendar (student + teacher) ----------
let calM=null,calSel=null;
const ymdL=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
function renderCal(box,list){
  const now=new Date();if(!calM)calM=new Date(now.getFullYear(),now.getMonth(),1);
  const loc=lang==="ar"?"ar-EG":"en-GB";
  const byDay={};list.filter(b=>b.lesson_at&&b.status!=="cancelled").forEach(b=>{const k=ymdL(new Date(b.lesson_at));(byDay[k]=byDay[k]||[]).push(b)});
  Object.values(byDay).forEach(a=>a.sort((x,y)=>String(x.lesson_at).localeCompare(String(y.lesson_at))));
  const first=new Date(calM),startOff=(first.getDay()+1)%7; // weeks start on Saturday
  const start=new Date(first);start.setDate(1-startOff);
  const today=ymdL(now);if(!calSel)calSel=today;
  const wd=[];for(let i=0;i<7;i++){const d=new Date(2024,0,6+i);wd.push(d.toLocaleDateString(loc,{weekday:"short"}))} // 6 Jan 2024 = Saturday
  const freeDays=isTutor()?new Set((S.me?.slots||[]).map(s=>+String(s).split("-")[0])):new Set();
  let cells="";
  for(let i=0;i<42;i++){const d=new Date(start);d.setDate(start.getDate()+i);const k=ymdL(d),items=byDay[k]||[];
    const out=d.getMonth()!==calM.getMonth();if(i>=35&&out&&i%7===0)break;
    cells+=`<button type="button" class="cday${out?" out":""}${k===today?" today":""}${k===calSel?" sel":""}${freeDays.has((d.getDay()+1)%7)?" free":""}" data-day="${k}">
      <span class="dn">${d.toLocaleDateString(loc,{day:"numeric"})}</span>
      ${items.slice(0,3).map(b=>`<span class="ev ev-${esc(b.status)}">${esc(hm(new Date(b.lesson_at)))} ${esc(isTutor()?(b.student_name||""):(b.tutors?.name||""))}</span>`).join("")}
      ${items.length>3?`<span class="more">+${items.length-3}</span>`:""}${items.length?`<i class="dot"></i>`:""}</button>`}
  const selItems=byDay[calSel]||[];const selD=new Date(calSel+"T12:00:00");
  box.innerHTML=`<div class="cal"><div class="row" style="margin:0 0 10px"><button type="button" class="btn alt sm" id="calPrev" aria-label="${esc(t("prevM"))}">‹</button>
    <b class="cmon">${esc(calM.toLocaleDateString(loc,{month:"long",year:"numeric"}))}</b>
    <div style="display:flex;gap:6px"><button type="button" class="btn alt sm" id="calToday">${esc(t("todayB"))}</button><button type="button" class="btn alt sm" id="calNext" aria-label="${esc(t("nextM"))}">›</button></div></div>
    <div class="cgridm">${wd.map(w=>`<div class="cwd">${esc(w)}</div>`).join("")}${cells}</div>
    <div class="clegend"><span><i class="ev ev-paid"></i>${esc(t("st_paid"))}</span><span><i class="ev ev-completed"></i>${esc(t("st_completed"))}</span>${isTutor()?`<span><i class="lg-free"></i>${esc(t("yourDays"))}</span>`:""}</div></div>
    <h3 style="margin:18px 0 8px">${esc(selD.toLocaleDateString(loc,{weekday:"long",day:"numeric",month:"long"}))}</h3>
    <div class="list">${selItems.length?selItems.map(b=>bookingItem(b,isTutor())).join(""):`<div class="empty" style="padding:18px">${esc(t("noDay"))}</div>`}</div>`;
  const re=()=>renderCal(box,list);
  $("#calPrev").onclick=()=>{calM=new Date(calM.getFullYear(),calM.getMonth()-1,1);re()};
  $("#calNext").onclick=()=>{calM=new Date(calM.getFullYear(),calM.getMonth()+1,1);re()};
  $("#calToday").onclick=()=>{calM=new Date(now.getFullYear(),now.getMonth(),1);calSel=today;re()};
  box.querySelectorAll("[data-day]").forEach(c=>c.onclick=()=>{calSel=c.dataset.day;const d=new Date(calSel+"T12:00:00");if(d.getMonth()!==calM.getMonth())calM=new Date(d.getFullYear(),d.getMonth(),1);re()});
}

// ---------- Wallet (student top-ups / teacher earnings) ----------
const txList=()=>S.tx.length?S.tx.map(x=>`<div class="row" style="margin:0;padding:8px 0;border-bottom:1px solid var(--line)"><span>${esc(t("k_"+x.kind))} <span class="tag">${esc(when(x.created_at))}</span></span><b dir="ltr" style="color:${x.amount>0?"var(--ok)":"var(--bad)"}">${x.amount>0?"+":""}${esc(money(x.amount))}</b></div>`).join(""):`<div class="empty">${esc(t("noHist"))}</div>`;
function renderWallet(){
  if(!uid()){location.hash="login";return}
  if(isAdmin()){location.hash="admin";return}
  const st=S.settings||{};
  if(isStudent()){
    $("#app").innerHTML=`<section class="band"><div class="wrap">
    <div class="stats" style="grid-template-columns:1fr"><div class="stat"><b>${esc(money(S.balance))}</b>${esc(t("bal"))}</div></div>
    <h2>${esc(t("topH"))}</h2><p class="tag" style="font-size:15px;margin-top:-6px">${esc(t("topSub"))}</p>
    <form class="f" id="topf">
      <div><label>${esc(t("method"))}</label><div class="chips"><button type="button" class="chip on" data-m="instapay">${esc(t("instapay"))}</button><button type="button" class="chip" data-m="bank">${esc(t("bank"))}</button></div></div>
      <div class="item" id="payto"></div>
      <div class="two"><div><label for="tamt">${esc(t("amount"))}</label><input id="tamt" type="number" min="1" max="100000" step="1" required dir="ltr"></div>
      <div><label for="tref">${esc(t("ref"))}</label><input id="tref" required maxlength="120" dir="ltr" placeholder="${esc(t("refPh"))}"></div></div>
      <div><button class="btn acc" id="tsend">${esc(t("sendReq"))}</button></div></form>
    <h3 style="margin-top:28px">${esc(t("myReqs"))}</h3><div class="list">${S.topups.length?S.topups.map(x=>`<div class="item"><div class="row" style="margin:0"><b>${esc(money(x.amount))} · ${esc(t(x.method))}</b><span class="pill ${x.status==="approved"?"p-ok":x.status==="pending"?"p-wait":"p-no"}">${esc(t("ts_"+x.status))}</span></div><div class="tag">${esc(when(x.created_at))} · ${esc(x.reference)}</div></div>`).join(""):`<div class="empty">${esc(t("noHist"))}</div>`}</div>
    <h3 style="margin-top:28px">${esc(t("history"))}</h3><div>${txList()}</div></div></section>`;
    let m="instapay";
    const showTo=()=>{const v=m==="instapay"?st.instapay_address:st.bank_details;const box=$("#payto");
      if(!v){box.innerHTML=`<span class="err">${esc(t("noPayInfo"))}</span>`;return}
      box.innerHTML=`<div class="tag">${esc(t("payTo"))}</div><div class="row" style="margin:0"><b dir="ltr" style="white-space:pre-line"></b><button type="button" class="btn alt sm" id="cpy">${esc(t("copy"))}</button></div>`;
      box.querySelector("b").textContent=v;
      $("#cpy").onclick=async()=>{try{await navigator.clipboard.writeText(v);toast(t("copied"))}catch(e){}}};
    showTo();
    $("#topf").querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{m=b.dataset.m;$("#topf").querySelectorAll("[data-m]").forEach(o=>o.classList.toggle("on",o===b));showTo()});
    $("#topf").onsubmit=async e=>{e.preventDefault();const btn=$("#tsend");btn.disabled=true;
      try{await q(sb.rpc("request_topup",{p_amount:+$("#tamt").value,p_method:m,p_reference:$("#tref").value.trim()}));toast(t("reqSent"));await refresh()}
      catch(err){fail(err);btn.disabled=false}};
    return;
  }
  // teacher
  const comm=Number(st.commission_pct||0);
  const upcoming=S.bookings.filter(b=>b.tutor_id===uid()&&b.status==="paid").reduce((s,b)=>s+Number(b.amount_egp||0)*(100-comm)/100,0);
  $("#app").innerHTML=`<section class="band"><div class="wrap">
  <div class="stats" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="stat"><b>${esc(money(S.balance))}</b>${esc(t("avail"))}</div><div class="stat"><b>${esc(money(upcoming))}</b>${esc(t("upcomingE"))}</div></div>
  <h2>${esc(t("wdH"))}</h2>
  <form class="f" id="wdf">
    <div><label>${esc(t("method"))}</label><div class="chips"><button type="button" class="chip on" data-m="instapay">${esc(t("instapay"))}</button><button type="button" class="chip" data-m="bank">${esc(t("bank"))}</button></div></div>
    <div class="two"><div><label for="wamt">${esc(t("amount"))}</label><input id="wamt" type="number" min="1" step="1" required dir="ltr"></div>
    <div><label for="wdet">${esc(t("wdDetails"))}</label><input id="wdet" required maxlength="300" dir="ltr"></div></div>
    <div><button class="btn acc" id="wsend" ${S.balance>0?"":"disabled"}>${esc(t("wdSend"))}</button></div></form>
  <h3 style="margin-top:28px">${esc(t("myWds"))}</h3><div class="list">${S.wds.length?S.wds.map(x=>`<div class="item"><div class="row" style="margin:0"><b>${esc(money(x.amount))} · ${esc(t(x.method))}</b><span class="pill ${x.status==="paid"?"p-ok":x.status==="pending"?"p-wait":"p-no"}">${esc(t("ws_"+x.status))}</span></div><div class="tag">${esc(when(x.created_at))} · <span dir="ltr">${esc(x.details)}</span></div></div>`).join(""):`<div class="empty">${esc(t("noHist"))}</div>`}</div>
  <h3 style="margin-top:28px">${esc(t("history"))}</h3><div>${txList()}</div></div></section>`;
  let m="instapay";$("#wamt").value=S.balance>0?Math.floor(S.balance):"";
  $("#wdf").querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{m=b.dataset.m;$("#wdf").querySelectorAll("[data-m]").forEach(o=>o.classList.toggle("on",o===b))});
  $("#wdf").onsubmit=async e=>{e.preventDefault();const btn=$("#wsend");btn.disabled=true;
    try{await q(sb.rpc("request_withdrawal",{p_amount:+$("#wamt").value,p_method:m,p_details:$("#wdet").value.trim()}));toast(t("wdSent"));await refresh()}
    catch(err){fail(err);btn.disabled=false}};
}

// ---------- Classroom: Daily video + shared whiteboard ----------
let board=null; // active board state
let lessonTick=null,warned5=false;
function stopTimer(){if(lessonTick){clearInterval(lessonTick);lessonTick=null}}
function startTimer(bk){stopTimer();warned5=false;
  const tick=()=>{const el=$("#ltimer");const w=lessonWin(bk);if(!el||!w||view()!=="class"){stopTimer();return}
    let txt,cls="";
    if(w.phase==="soon"){txt=t("startsIn")+" "+mmss(w.st-w.now);cls="soon"}
    else if(w.phase==="live"){const left=w.end-w.now;txt=t("timeLeft")+" "+mmss(left)+" / "+LESSON_MIN+":00";cls=left<=5*60000?"warn":"live";
      if(left<=5*60000&&!warned5){warned5=true;toast(t("fiveLeft"))}}
    else if(w.phase==="after"){txt=t("ended")+" · "+t("closesIn")+" "+mmss(w.close-w.now);cls="after"}
    else{stopTimer();leaveBoard();toast(t("winClosed"));location.hash="bookings";return}
    el.textContent="⏱ "+txt;el.className="ltimer "+cls};
  tick();lessonTick=setInterval(tick,1000)}
function leaveBoard(){if(board){try{board.ch&&sb.removeChannel(board.ch)}catch(e){}try{board.ro&&board.ro.disconnect()}catch(e){}board=null}}
async function renderClass(){
  if(!uid()){location.hash="login";return}
  const id=decodeURIComponent(location.hash.slice(1)).slice(6);
  let bk=S.bookings.find(b=>b.id===id);if(!bk){await loadAll();bk=S.bookings.find(b=>b.id===id)}
  const teacher=!!bk&&bk.tutor_id===uid();
  const w0=lessonWin(bk);
  if(!bk||!w0||w0.phase==="early"||w0.phase==="closed"||!["paid","completed"].includes(bk.status)){
    const msg=!bk?t("noLesson"):!w0?t("noTime"):w0.phase==="early"?t("opensAt")+" "+hm(w0.open)+" ("+when(bk.lesson_at)+")":w0.phase==="closed"?t("winClosed"):t("noLesson");
    $("#app").innerHTML=`<section class="band"><div class="wrap"><div class="empty"><p></p><a class="btn alt sm" href="#bookings" style="text-decoration:none;display:inline-flex;align-items:center">${esc(t("back"))}</a></div></div></section>`;
    $("#app .empty p").textContent=msg;return}
  const COLS=["#111827","#dc2626","#2563eb","#16a34a","#f59e0b","#7c3aed"];
  $("#app").innerHTML=`<section class="band" style="padding-top:16px"><div class="wrap class">
  <div class="row" style="margin:0"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><h2 style="margin:0">${esc(t("classH"))}</h2><span class="ltimer" id="ltimer" role="timer" aria-live="off"></span></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap"><div class="chips" id="lay"><button class="chip" data-lay="both">${esc(t("layBoth"))}</button><button class="chip" data-lay="video">${esc(t("layVideo"))}</button><button class="chip" data-lay="board">${esc(t("layBoard"))}</button></div>
    <a class="btn alt sm" href="#bookings" style="text-decoration:none;display:inline-flex;align-items:center">${esc(t("leave"))}</a></div></div>
  <div class="cgrid" id="cgrid">
    <div id="room"><div class="spin">${esc(t("loadingClass"))}</div></div>
    <div class="bwrap">
      <div class="btools" id="btools">
        ${[["pan","✋",t("tPan")],["pen","✎",t("tPen")],["hl","▬",t("tHl")],["line","╱",t("tLine")],["rect","▭",t("tRect")],["erase","⌫",t("tErase")]].map(([k,i,l])=>`<button class="tool" data-tool="${k}" title="${esc(l)}" aria-label="${esc(l)}">${i}</button>`).join("")}
        <span class="sep"></span>${COLS.map(c=>`<button class="sw" data-col="${c}" style="background:${c}" aria-label="${c}"></button>`).join("")}
        <span class="sep"></span>${[2,5,10].map(z=>`<button class="tool" data-size="${z}" aria-label="size ${z}"><i style="width:${z+2}px;height:${z+2}px"></i></button>`).join("")}
        <span class="sep"></span><button class="tool" id="bUndo" title="${esc(t("tUndo"))}">↶</button><button class="tool" id="bSave" title="${esc(t("tSave"))}">⤓</button>
        ${teacher?`<button class="tool" id="bLock" title="${esc(t("tLock"))}">🔓</button><button class="tool" id="bClear" title="${esc(t("tClear"))}">🗑</button>`:""}
        <span class="sep"></span><label class="tool up" title="${esc(t("tUpload"))}" aria-label="${esc(t("tUpload"))}">📄<input type="file" id="bFile" accept="image/*,.pdf,application/pdf,.ppt,.pptx" multiple hidden></label>
        <span class="pnav"><button class="tool" id="pPrev" aria-label="${esc(t("pPrev"))}">‹</button><span id="pNum">1 / 1</span><button class="tool" id="pNext" aria-label="${esc(t("pNext"))}">›</button><button class="tool" id="pAdd" title="${esc(t("pAdd"))}">＋</button></span>
        <span class="sep"></span><span class="zoomg" title="${esc(t("zHint"))}"><button class="tool" id="zOut" aria-label="${esc(t("zOut"))}" title="${esc(t("zOut"))}">−</button><button class="tool zpct" id="zPct" title="${esc(t("zWidth"))}">100%</button><button class="tool" id="zIn" aria-label="${esc(t("zIn"))}" title="${esc(t("zIn"))}">+</button><button class="tool" id="zW" title="${esc(t("zWidth"))}" aria-label="${esc(t("zWidth"))}">↔</button><button class="tool" id="zP" title="${esc(t("zPage"))}" aria-label="${esc(t("zPage"))}">⛶</button></span>
      </div>
      <div class="bstage"><div class="bview" id="bvp" dir="ltr"><div class="bcanvas" id="bcv"><canvas id="bgc"></canvas><canvas id="cv"></canvas></div></div><div class="bnote" id="bnote"></div><div class="bbusy" id="bbusy" hidden></div></div>
    </div>
  </div></div></section>`;
  // layout toggle
  let lay="both";try{lay=localStorage.getItem("darsak-lay")||"both"}catch(e){}
  const setLay=v=>{lay=v;$("#cgrid").dataset.lay=v;$("#lay").querySelectorAll("[data-lay]").forEach(b=>b.classList.toggle("on",b.dataset.lay===v));try{localStorage.setItem("darsak-lay",v)}catch(e){};board&&board.redraw()};
  $("#lay").querySelectorAll("[data-lay]").forEach(b=>b.onclick=()=>setLay(b.dataset.lay));setLay(lay);
  startBoard(id,teacher);
  startTimer(bk);
  // video
  try{const {data,error}=await sb.functions.invoke("video-token",{body:{booking_id:id}});
    if(error){let m=error.message;try{m=(await error.context.json()).error||m}catch(_){}throw new Error(m)}
    if(!https(data?.url)||!data.token)throw new Error("No room");
    const f=document.createElement("iframe");f.allow="camera; microphone; fullscreen; display-capture; autoplay";
    f.src=data.url+"?t="+encodeURIComponent(data.token);f.title=t("classH");
    const room=$("#room");if(room){room.innerHTML="";room.appendChild(f)}}
  catch(e){const room=$("#room");if(room){room.innerHTML=`<p class="err"></p>`;room.firstChild.textContent=t("errGeneric")+": "+(e?.message||e)}}
}
let pdfjsP=null;
function loadPdfJs(){if(window.pdfjsLib)return Promise.resolve(window.pdfjsLib);if(pdfjsP)return pdfjsP;
  pdfjsP=new Promise((res,rej)=>{const sc=document.createElement("script");sc.src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
    sc.onload=()=>{try{window.pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";res(window.pdfjsLib)}catch(e){rej(e)}};
    sc.onerror=()=>{pdfjsP=null;rej(new Error(t("pdfFail")))};document.head.appendChild(sc)});return pdfjsP}
const canvasToJpeg=c=>new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(new Error("image")),"image/jpeg",0.85));
async function imageFileToJpeg(file){const url=URL.createObjectURL(file);try{const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error(t("imgFail")));i.src=url});
  const k=Math.min(1,1600/Math.max(img.width,img.height));const c=document.createElement("canvas");c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
  const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);return {blob:await canvasToJpeg(c),ar:c.width/c.height}}finally{URL.revokeObjectURL(url)}}
function startBoard(id,teacher){
  leaveBoard();
  const cv=$("#cv"),bgc=$("#bgc"),box=$("#bcv"),ctx=cv.getContext("2d"),bx=bgc.getContext("2d");
  const newPid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const first=newPid();
  const B=board={id,teacher,pages:[{pid:first,bg:null}],pid:first,strokes:[],cur:null,tool:"pen",color:"#111827",size:5,locked:false,ch:null,ro:null,pending:[],timer:null,imgs:{},zoom:1,sc:1,bgKey:""};window.__board=B;
  const vp=$("#bvp");
  const me=uid();
  const dpr=()=>Math.max(1,window.devicePixelRatio||1);
  const pageIdx=()=>Math.max(0,B.pages.findIndex(p=>p.pid===B.pid));
  const curPage=()=>B.pages[pageIdx()]||B.pages[0];
  const pageAr=()=>{const p=curPage();return (p&&p.bg&&+p.ar)?Math.min(3,Math.max(0.3,+p.ar)):1.6};
  const baseW=()=>Math.max(200,vp.clientWidth);
  // zoom 1 = page fills the board width; content scrolls inside the board when it is bigger
  function size(){const ar=pageAr(),w=Math.round(baseW()*B.zoom),h=Math.round(w/ar);
    const sc=Math.max(0.5,Math.min(dpr(),8000/w,8000/h,Math.sqrt(24e6/(w*h))));B.sc=sc;
    box.style.width=w+"px";box.style.height=h+"px";
    const W=Math.round(w*sc),H=Math.round(h*sc);let changed=false;
    [cv,bgc].forEach(c=>{if(c.width!==W||c.height!==H){c.width=W;c.height=H;changed=true}c.style.width=w+"px";c.style.height=h+"px"});
    if(changed)B.bgKey="";
    const z=$("#zPct");if(z)z.textContent=Math.round(B.zoom*100)+"%"}
  const maxViewH=()=>{const m=parseFloat(getComputedStyle(vp).maxHeight);return Math.max(200,(isFinite(m)?m:window.innerHeight-200)-4)};
  const fitPageZoom=()=>Math.min(1,Math.floor(maxViewH()/(baseW()/pageAr())*1000)/1000);
  B.setZoom=(z,cx,cy)=>{z=Math.min(5,Math.max(0.2,z));if(Math.abs(z-B.zoom)<0.001)return;
    if(cx==null){cx=vp.clientWidth/2;cy=vp.clientHeight/2}
    const ow=box.offsetWidth||1,oh=box.offsetHeight||1,ox=box.offsetLeft,oy=box.offsetTop;
    const rx=(vp.scrollLeft+cx-ox)/ow,ry=(vp.scrollTop+cy-oy)/oh;
    B.zoom=z;B.redraw();
    vp.scrollLeft=rx*box.offsetWidth+box.offsetLeft-cx;vp.scrollTop=ry*box.offsetHeight+box.offsetTop-cy};
  function getImg(path){if(B.imgs[path])return B.imgs[path];const rec={img:null,failed:false};B.imgs[path]=rec;
    sb.storage.from("board").download(path).then(({data,error})=>{if(error)throw error;const i=new Image();i.onload=()=>{rec.img=i;B.redraw()};i.src=URL.createObjectURL(data)}).catch(e=>{rec.failed=true;console.error(e);B.redraw()});return rec}
  function drawBg(){const W=bgc.width,H=bgc.height;const p=curPage();
    const rec0=p&&p.bg?getImg(p.bg):null;const key=(p?p.pid:"")+"|"+W+"|"+H+"|"+(rec0?(rec0.img?1:rec0.failed?2:0):"b");if(key===B.bgKey)return;B.bgKey=key;
    bx.fillStyle=p&&p.bg?"#eef1f1":"#fff";bx.fillRect(0,0,W,H);if(!p||!p.bg)return;
    const rec=getImg(p.bg);if(!rec.img){bx.fillStyle="#6b7280";bx.font=`${14*B.sc}px sans-serif`;bx.fillText(rec.failed?t("imgFail"):t("loadingPage"),16*B.sc,28*B.sc);return}
    const k=Math.min(W/rec.img.width,H/rec.img.height),w=rec.img.width*k,h=rec.img.height*k;bx.fillStyle="#fff";bx.fillRect((W-w)/2,(H-h)/2,w,h);bx.drawImage(rec.img,(W-w)/2,(H-h)/2,w,h)}
  function drawStroke(s){const W=cv.width,H=cv.height,p=s.pts;if(!p||!p.length)return;
    ctx.save();ctx.lineCap="round";ctx.lineJoin="round";
    const lw=s.size*(W/900)*1.6;ctx.lineWidth=Math.max(1,s.tool==="hl"?lw*3:s.tool==="erase"?lw*2.5:lw);
    ctx.globalCompositeOperation=s.tool==="erase"?"destination-out":"source-over";
    ctx.strokeStyle=s.color;ctx.globalAlpha=s.tool==="hl"?0.35:1;
    ctx.beginPath();
    if(s.tool==="line"||s.tool==="rect"){const a=p[0],b=p[p.length-1];
      if(s.tool==="line"){ctx.moveTo(a[0]*W,a[1]*H);ctx.lineTo(b[0]*W,b[1]*H)}else{ctx.rect(a[0]*W,a[1]*H,(b[0]-a[0])*W,(b[1]-a[1])*H)}}
    else{ctx.moveTo(p[0][0]*W,p[0][1]*H);if(p.length===1)ctx.lineTo(p[0][0]*W+0.1,p[0][1]*H);for(let i=1;i<p.length;i++)ctx.lineTo(p[i][0]*W,p[i][1]*H)}
    ctx.stroke();ctx.restore()}
  B.redraw=()=>{if(board!==B)return;size();drawBg();ctx.clearRect(0,0,cv.width,cv.height);B.strokes.forEach(s=>{if((s.pid||first)===B.pid)drawStroke(s)});if(B.cur)drawStroke(B.cur);
    $("#pNum").textContent=(pageIdx()+1)+" / "+B.pages.length;$("#pPrev").disabled=pageIdx()===0;$("#pNext").disabled=pageIdx()>=B.pages.length-1};
  const canEdit=()=>teacher||!B.locked;
  const note=()=>{$("#bnote").textContent=B.locked?(teacher?t("bLockedT"):t("bLocked")):"";const l=$("#bLock");if(l)l.textContent=B.locked?"🔒":"🔓";cv.style.cursor=B.tool==="pan"?"grab":canEdit()?"crosshair":"not-allowed"};
  const send=(event,payload)=>{try{B.ch&&B.ch.send({type:"broadcast",event,payload})}catch(e){}};
  const busy=m=>{const e=$("#bbusy");if(!e)return;e.hidden=!m;e.textContent=m||""};
  const goPage=(pid,broadcast=true)=>{if(!B.pages.some(p=>p.pid===pid))return;const ch=B.pid!==pid;B.pid=pid;B.redraw();if(ch){vp.scrollTop=0;vp.scrollLeft=0}if(broadcast)send("page",{pid})};
  // tools
  const sel=()=>{$("#btools").querySelectorAll("[data-tool]").forEach(b=>b.classList.toggle("on",b.dataset.tool===B.tool));
    $("#btools").querySelectorAll("[data-col]").forEach(b=>b.classList.toggle("on",b.dataset.col===B.color));
    $("#btools").querySelectorAll("[data-size]").forEach(b=>b.classList.toggle("on",+b.dataset.size===B.size))};
  $("#btools").querySelectorAll("[data-tool]").forEach(b=>b.onclick=()=>{B.tool=b.dataset.tool;sel();note()});
  $("#zIn").onclick=()=>B.setZoom(B.zoom*1.25);$("#zOut").onclick=()=>B.setZoom(B.zoom/1.25);
  $("#zPct").onclick=$("#zW").onclick=()=>{B.setZoom(1);vp.scrollLeft=0};
  $("#zP").onclick=()=>{B.setZoom(fitPageZoom());vp.scrollTop=0;vp.scrollLeft=0};
  vp.addEventListener("wheel",e=>{if(!(e.ctrlKey||e.metaKey))return;e.preventDefault();const r=vp.getBoundingClientRect();
    B.setZoom(B.zoom*Math.exp(-Math.max(-60,Math.min(60,e.deltaY))*0.006),e.clientX-r.left,e.clientY-r.top)},{passive:false});
  $("#btools").querySelectorAll("[data-col]").forEach(b=>b.onclick=()=>{B.color=b.dataset.col;if(B.tool==="erase")B.tool="pen";sel()});
  $("#btools").querySelectorAll("[data-size]").forEach(b=>b.onclick=()=>{B.size=+b.dataset.size;sel()});
  sel();
  $("#bUndo").onclick=()=>{for(let i=B.strokes.length-1;i>=0;i--){const s=B.strokes[i];if(s.by===me&&(s.pid||first)===B.pid){B.strokes.splice(i,1);send("del",{id:s.id});B.redraw();break}}};
  $("#bSave").onclick=()=>{try{const c=document.createElement("canvas");c.width=cv.width;c.height=cv.height;const x=c.getContext("2d");x.drawImage(bgc,0,0);x.drawImage(cv,0,0);
    const a=document.createElement("a");a.href=c.toDataURL("image/png");a.download=`darsak-board-page-${pageIdx()+1}.png`;document.body.appendChild(a);a.click();a.remove()}catch(e){fail(e)}};
  if(teacher){$("#bClear").onclick=()=>{if(!confirmTap($("#bClear")))return;B.strokes=B.strokes.filter(s=>(s.pid||first)!==B.pid);B.redraw();send("clear",{pid:B.pid})};
    $("#bLock").onclick=()=>{B.locked=!B.locked;note();send("lock",{locked:B.locked})}}
  $("#pPrev").onclick=()=>{if(!canEdit())return;const i=pageIdx();if(i>0)goPage(B.pages[i-1].pid)};
  $("#pNext").onclick=()=>{if(!canEdit())return;const i=pageIdx();if(i<B.pages.length-1)goPage(B.pages[i+1].pid)};
  $("#pAdd").onclick=()=>{if(!canEdit())return;const p={pid:newPid(),bg:null};B.pages.splice(pageIdx()+1,0,p);send("doc",{pages:B.pages});goPage(p.pid)};
  // upload: images and PDFs become pages (PowerPoint: save as PDF first)
  $("#bFile").onchange=async e=>{const files=[...e.target.files];e.target.value="";if(!files.length)return;
    if(!canEdit())return toast(t("bLocked"));
    const added=[];
    try{for(const f of files){const name=(f.name||"").toLowerCase();
        if(/\.(pptx?|key|odp)$/.test(name)){toast(t("pptHint"));continue}
        const blobs=[],ars=[];
        if(f.type==="application/pdf"||name.endsWith(".pdf")){busy(t("readingPdf"));const lib=await loadPdfJs();
          const pdf=await lib.getDocument({data:await f.arrayBuffer()}).promise;const n=Math.min(pdf.numPages,30);
          for(let i=1;i<=n;i++){busy(t("preparing")+" "+i+" / "+n);const pg=await pdf.getPage(i);const v0=pg.getViewport({scale:1});const vp=pg.getViewport({scale:Math.min(2.5,1600/Math.max(v0.width,v0.height))});
            const c=document.createElement("canvas");c.width=Math.round(vp.width);c.height=Math.round(vp.height);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);
            await pg.render({canvasContext:x,viewport:vp}).promise;blobs.push(await canvasToJpeg(c));ars.push(c.width/c.height)}
          if(pdf.numPages>30)toast(t("pdfMax"))}
        else if((f.type||"").startsWith("image/")){busy(t("preparing"));const j=await imageFileToJpeg(f);blobs.push(j.blob);ars.push(j.ar)}
        else{toast(t("fileType"));continue}
        for(let i=0;i<blobs.length;i++){busy(t("uploading")+" "+(i+1)+" / "+blobs.length);
          const path=`${B.id}/${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}-${i}.jpg`;
          const {error}=await sb.storage.from("board").upload(path,blobs[i],{contentType:"image/jpeg",upsert:false});if(error)throw error;
          added.push({pid:newPid(),bg:path,ar:Math.round((ars[i]||1.6)*1000)/1000})}}
      if(added.length){const cp=curPage();const emptyFirst=B.pages.length===1&&!cp.bg&&!B.strokes.some(s=>(s.pid||first)===cp.pid);
        if(emptyFirst)B.pages=added;else B.pages.splice(pageIdx()+1,0,...added);
        send("doc",{pages:B.pages});goPage(added[0].pid)}}
    catch(err){fail(err)}finally{busy("")}};
  // drawing
  const pos=e=>{const r=cv.getBoundingClientRect();return[Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))].map(v=>Math.round(v*10000)/10000)};
  const flush=()=>{B.timer=null;if(!B.cur||!B.pending.length)return;const pts=B.pending;B.pending=[];
    send("seg",{id:B.cur.id,by:me,pid:B.cur.pid,tool:B.cur.tool,color:B.cur.color,size:B.cur.size,pts,shape:B.cur.tool==="line"||B.cur.tool==="rect"})};
  const pts=new Map();let pinch=null,drag=null;
  const dropCur=()=>{if(!B.cur)return;clearTimeout(B.timer);B.timer=null;B.pending=[];send("del",{id:B.cur.id});B.cur=null;B.redraw()};
  const pinchInfo=()=>{const a=[...pts.values()];const r=vp.getBoundingClientRect();return{d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,x:(a[0].x+a[1].x)/2-r.left,y:(a[0].y+a[1].y)/2-r.top}};
  cv.onpointerdown=e=>{pts.set(e.pointerId,{x:e.clientX,y:e.clientY});try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();
    if(pts.size>=2){dropCur();drag=null;const p=pinchInfo();pinch={d0:p.d,z0:B.zoom,x:p.x,y:p.y};return}
    if(B.tool==="pan"||e.button===1){drag={x:e.clientX,y:e.clientY};cv.style.cursor="grabbing";return}
    if(!canEdit())return;
    B.cur={id:me.slice(0,8)+"-"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),by:me,pid:B.pid,tool:B.tool,color:B.color,size:B.size,pts:[pos(e)]};B.pending=[B.cur.pts[0]];B.redraw()};
  cv.onpointermove=e=>{if(pts.has(e.pointerId))pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pinch&&pts.size>=2){const p=pinchInfo();B.setZoom(pinch.z0*p.d/pinch.d0,p.x,p.y);vp.scrollLeft-=p.x-pinch.x;vp.scrollTop-=p.y-pinch.y;pinch.x=p.x;pinch.y=p.y;return}
    if(drag){vp.scrollLeft-=e.clientX-drag.x;vp.scrollTop-=e.clientY-drag.y;drag={x:e.clientX,y:e.clientY};return}
    if(!B.cur)return;const p=pos(e);
    if(B.cur.tool==="line"||B.cur.tool==="rect"){B.cur.pts=[B.cur.pts[0],p];B.pending=[B.cur.pts[0],p]}else{B.cur.pts.push(p);B.pending.push(p)}
    B.redraw();if(!B.timer)B.timer=setTimeout(flush,50)};
  const up=e=>{if(e&&e.pointerId!=null)pts.delete(e.pointerId);if(pts.size<2)pinch=null;if(drag&&!pts.size){drag=null;note()}
    if(!B.cur)return;clearTimeout(B.timer);flush();B.strokes.push(B.cur);send("end",{id:B.cur.id});B.cur=null;B.redraw()};
  cv.onpointerup=up;cv.onpointercancel=up;
  // remote
  const live={};
  const onSeg=s=>{let st=live[s.id]||B.strokes.find(x=>x.id===s.id);
    if(!st){st={id:s.id,by:s.by,pid:s.pid||first,tool:s.tool,color:s.color,size:s.size,pts:[]};live[s.id]=st;B.strokes.push(st)}
    if(s.shape)st.pts=s.pts;else st.pts.push(...s.pts);if((st.pid||first)===B.pid)B.redraw()};
  const okPages=a=>Array.isArray(a)&&a.length&&a.length<=200&&a.every(p=>p&&typeof p.pid==="string"&&(p.bg===null||(typeof p.bg==="string"&&p.bg.startsWith(B.id+"/")))&&(p.ar===undefined||typeof p.ar==="number"));
  B.ro=new ResizeObserver(()=>B.redraw());B.ro.observe(vp);B.redraw();note();
  try{
    B.ch=sb.channel("board-"+id,{config:{broadcast:{self:false}}})
      .on("broadcast",{event:"seg"},({payload})=>onSeg(payload))
      .on("broadcast",{event:"end"},({payload})=>{delete live[payload.id]})
      .on("broadcast",{event:"del"},({payload})=>{B.strokes=B.strokes.filter(x=>x.id!==payload.id);B.redraw()})
      .on("broadcast",{event:"clear"},({payload})=>{const pid=payload&&payload.pid;B.strokes=pid?B.strokes.filter(s=>(s.pid||first)!==pid):[];B.redraw()})
      .on("broadcast",{event:"lock"},({payload})=>{B.locked=!!payload.locked;note()})
      .on("broadcast",{event:"doc"},({payload})=>{if(!okPages(payload.pages))return;B.pages=payload.pages;if(!B.pages.some(p=>p.pid===B.pid))B.pid=B.pages[0].pid;B.redraw()})
      .on("broadcast",{event:"page"},({payload})=>goPage(payload.pid,false))
      .on("broadcast",{event:"hello"},()=>{const hasContent=B.strokes.length||B.pages.some(p=>p.bg)||B.pages.length>1;if(!teacher&&!hasContent)return;
        send("state",{pages:B.pages,pid:B.pid,locked:B.locked,strokes:[]});for(let i=0;i<B.strokes.length;i+=40)send("state",{strokes:B.strokes.slice(i,i+40)})})
      .on("broadcast",{event:"state"},({payload})=>{if(okPages(payload.pages)){B.pages=payload.pages;B.pid=B.pages.some(p=>p.pid===payload.pid)?payload.pid:B.pages[0].pid;
          // strokes drawn on our default blank page move to the shared first page
          B.strokes.forEach(s=>{if(s.pid===first&&!B.pages.some(p=>p.pid===first))s.pid=B.pages[0].pid})}
        if("locked" in payload){B.locked=!!payload.locked;note()}
        (payload.strokes||[]).forEach(s=>{if(!B.strokes.some(x=>x.id===s.id))B.strokes.push(s)});B.redraw()})
      .subscribe(st=>{if(st==="SUBSCRIBED")send("hello",{})});
  }catch(e){console.error(e)}
}
window.addEventListener("hashchange",()=>{if(view()!=="class"){leaveBoard();stopTimer()}});

// ---------- Become / edit tutor ----------
let tf=null;
function renderTeach(){
  if(!uid()){mode="signup";signRole="tutor";location.hash="login";return}
  if(!isTutor()){$("#app").innerHTML=`<section class="band"><div class="wrap"><div class="empty">${esc(t("teachersOnly"))}</div></div></section>`;return}
  const m=S.me;if(!tf)tf={subs:[...(m?.subjects||[])],slots:[...(m?.slots||[])],langs:m?.languages?.length?[...m.languages]:["ar"],photo:m?.photo_url||S.profile?.avatar_url||null,video:m?.video_url||null};
  $("#app").innerHTML=`<section class="band"><div class="wrap"><h2>${esc(t("tH"))}</h2><p class="tag" style="font-size:15px;margin:-6px 0 18px">${esc(t("tSub"))}</p>
  ${m?`<p>${esc(t("yourStatus"))}: <span class="pill ${m.status==="live"?"p-ok":m.status==="pending"?"p-wait":"p-no"}">${esc(t("ps_"+m.status))}</span></p>`:""}
  <form class="f" id="tf">
  <div class="media"><div><label>${esc(t("photoReq"))}</label><div class="who"><span id="tPhotoBox"></span><label class="btn alt sm" style="cursor:pointer">${esc(t("changePhoto"))}<input type="file" id="tPhoto" accept="image/*" hidden></label></div></div>
  <div><label>${esc(t("videoReq"))}</label><p class="tag" style="margin:0 0 6px">${esc(t("videoTip"))}</p><div id="tVideoBox"></div>
    <div class="row" style="justify-content:flex-start;margin-top:6px"><label class="btn alt sm" style="cursor:pointer">${esc(t("uploadVideo"))}<input type="file" id="tVideo" accept="video/mp4,video/webm,video/quicktime,.mov,.mp4,.webm" hidden></label><button type="button" class="btn alt sm" id="tRec">● ${esc(t("recordVideo"))}</button></div>
    <div id="recBox" hidden><video id="recPrev" muted playsinline class="intro"></video><div class="row" style="margin:0"><b id="recTime">0:00 / 2:00</b><button type="button" class="btn acc sm" id="recStop">■ ${esc(t("stopRec"))}</button></div><p class="tag">${esc(t("recHint"))}</p></div></div></div>
  <div class="two"><div><label for="tn">${esc(t("fullName"))}</label><input id="tn" required maxlength="80"></div><div><label for="tc">${esc(t("country"))}</label><select id="tc">${COUNTRIES.map(c=>`<option>${c}</option>`).join("")}</select></div></div>
  <div><label for="th">${esc(t("headline"))}</label><input id="th" required maxlength="120" placeholder="${esc(t("headPh"))}"></div>
  <div><label>${esc(t("subs"))}</label><div class="chips">${SUBJ.map(s=>`<button type="button" class="chip${tf.subs.includes(s[0])?" on":""}" data-k="subs" data-v="${s[0]}">${esc(s[L()])}</button>`).join("")}</div></div>
  <div><label>${esc(t("lg"))}</label><div class="chips">${LANGS.map(s=>`<button type="button" class="chip${tf.langs.includes(s[0])?" on":""}" data-k="langs" data-v="${s[0]}">${esc(s[L()])}</button>`).join("")}</div></div>
  <div class="two"><div><label for="tp">${esc(t("priceL"))}</label><input id="tp" type="number" min="1" max="999" step="1" required dir="ltr"></div><div><label for="tw">${esc(t("wa"))}</label><input id="tw" type="tel" dir="ltr" required></div></div>
  <div><label for="tb">${esc(t("bio"))}</label><textarea id="tb" required maxlength="1500"></textarea></div>
  <div><label>${esc(t("slotsL"))}</label><div class="chips">${DAYS[lang].flatMap((d,i)=>HOURS.map(h=>{const v=i+"-"+h;return `<button type="button" class="chip${tf.slots.includes(v)?" on":""}" data-k="slots" data-v="${v}">${esc(d+" "+h)}</button>`})).join("")}</div></div>
  <div><button class="btn acc" id="tsave">${esc(t("submit"))}</button></div></form></div></section>`;
  $("#tn").value=m?.name||S.profile?.full_name||"";$("#tc").value=m?.country||"Egypt";$("#th").value=m?.headline||"";
  $("#tp").value=m?.price??200;$("#tw").value=S.profile?.whatsapp||"";$("#tb").value=m?.bio||"";
  $("#tf").querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const a=tf[b.dataset.k],v=b.dataset.v,i=a.indexOf(v);i<0?a.push(v):a.splice(i,1);b.classList.toggle("on",i<0)});
  const showPhoto=()=>{$("#tPhotoBox").innerHTML=avatarHtml(tf.photo,$("#tn")?.value||S.profile?.full_name,uid(),"av lg")};
  const showVideo=()=>{$("#tVideoBox").innerHTML=okPub(tf.video)?`<video class="intro" controls preload="metadata" playsinline src="${esc(tf.video)}"></video>`:`<div class="empty" style="padding:18px">${esc(t("noVideo"))}</div>`};
  showPhoto();showVideo();
  $("#tPhoto").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;toast(t("uploading"));
    try{tf.photo=await uploadPublic("avatars",await squarePhoto(f),"jpg","image/jpeg");showPhoto();toast(t("photoOk"))}catch(err){fail(err)}};
  const putVideo=async(blob,type,secs)=>{if(blob.size>50*1024*1024)return toast(t("videoBig"));
    if(!(secs>=55&&secs<=125))return toast(t("videoLen"));
    const btns=$("#tf").querySelectorAll("button,input");btns.forEach(b=>b.disabled=true);toast(t("uploadingVideo"));
    try{tf.video=await uploadPublic("intros",blob,type==="video/quicktime"?"mov":type==="video/webm"?"webm":"mp4",type);showVideo();toast(t("videoOk"))}catch(err){fail(err)}finally{btns.forEach(b=>b.disabled=false)}};
  $("#tVideo").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;const type=videoType(f);if(!type)return toast(t("videoType"));
    if(f.size>50*1024*1024)return toast(t("videoBig"));const d=await videoDuration(f);putVideo(f,type,isNaN(d)?60:d)};
  let rec=null,stream=null,recT0=0,recTick=null;
  const stopStream=()=>{clearInterval(recTick);recTick=null;try{stream&&stream.getTracks().forEach(x=>x.stop())}catch(e){}stream=null};
  const askRec=()=>new Promise(res=>{$("#sheet").innerHTML=`<h3 style="margin-top:0">${esc(t("recAskH"))}</h3><p>${esc(t("recAsk"))}</p>
      <div class="row"><button type="button" class="btn alt" id="recNo">${esc(t("cancel"))}</button><button type="button" class="btn acc" id="recYes">● ${esc(t("startRec"))}</button></div>`;
    $("#modal").classList.add("on");const done=v=>{closeM();res(v)};$("#recYes").onclick=()=>done(true);$("#recNo").onclick=()=>done(false);
    const mo=new MutationObserver(()=>{if(!$("#modal").classList.contains("on")){mo.disconnect();res(false)}});mo.observe($("#modal"),{attributes:true,attributeFilter:["class"]})});
  $("#tRec").onclick=async()=>{if(rec)return;if(!(await askRec()))return;if(rec)return;
    try{stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1280},height:{ideal:720}},audio:true})}catch(e){return toast(t("camFail"))}
    const types=["video/mp4;codecs=avc1,mp4a","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"];
    const mt=types.find(x=>window.MediaRecorder&&MediaRecorder.isTypeSupported(x))||"";
    const chunks=[];rec=new MediaRecorder(stream,mt?{mimeType:mt,videoBitsPerSecond:1500000}:{videoBitsPerSecond:1500000});
    rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
    rec.onstop=()=>{const secs=(Date.now()-recT0)/1000;const type=(rec.mimeType||mt||"video/webm").split(";")[0];rec=null;stopStream();$("#recBox").hidden=true;
      if(secs<55)return toast(t("recShort"));
      putVideo(new Blob(chunks,{type}),type,secs)};
    $("#recBox").hidden=false;const pv=$("#recPrev");pv.srcObject=stream;pv.play().catch(()=>{});
    recT0=Date.now();rec.start(1000);
    recTick=setInterval(()=>{const s2=Math.floor((Date.now()-recT0)/1000);$("#recTime").textContent=Math.floor(s2/60)+":"+String(s2%60).padStart(2,"0")+" / 2:00";
      if(s2>=120&&rec&&rec.state==="recording")rec.stop()},250)};
  $("#recStop").onclick=()=>{if(rec&&rec.state==="recording")rec.stop()};
  $("#tn").oninput=()=>{if(!okPub(tf.photo))showPhoto()};
  $("#tf").onsubmit=async e=>{e.preventDefault();
    if(!okPub(tf.photo)||!okPub(tf.video))return toast(t("needMedia"));
    if(!tf.subs.length||!tf.slots.length||!tf.langs.length)return toast(t("pickSub"));
    const btn=$("#tsave");btn.disabled=true;
    try{
      await q(sb.from("profiles").update({whatsapp:$("#tw").value.trim(),avatar_url:tf.photo}).eq("id",uid()));
      await q(sb.from("tutors").upsert({id:uid(),photo_url:tf.photo,video_url:tf.video,name:$("#tn").value.trim(),country:$("#tc").value,headline:$("#th").value.trim(),bio:$("#tb").value.trim(),subjects:[...tf.subs],languages:[...tf.langs],price:Math.max(1,+$("#tp").value||100),slots:[...tf.slots]}));
      toast(t("tDone"));tf=null;await refresh();
    }catch(err){fail(err);btn.disabled=false}};
}

// ---------- Admin ----------
const nm=id=>S.names?.[id]?.full_name||"";
const wa=id=>S.names?.[id]?.whatsapp||"";
const adminRun=async(btn,fn)=>{btn.disabled=true;try{await fn();toast(t("saved"));await refresh()}catch(e){fail(e);btn.disabled=false}};
function renderAdmin(){
  if(!isAdmin()){$("#app").innerHTML=`<section class="band"><div class="wrap"><div class="empty">${esc(t("notAdmin"))}</div></div></section>`;return}
  $("#app").innerHTML=`<section class="band"><div class="wrap"><h2>${esc(t("aH"))}</h2>
  <div class="stats" style="grid-template-columns:repeat(4,minmax(0,1fr))"><div class="stat"><b>${S.tutors.length}</b>${esc(t("live"))}</div><div class="stat"><b>${S.pending.length}</b>${esc(t("pend"))}</div><a class="stat" href="#money" style="text-decoration:none;color:inherit"><b>${S.aTop.length}</b>${esc(t("pTop"))}</a><a class="stat" href="#money" style="text-decoration:none;color:inherit"><b>${S.aWd.length}</b>${esc(t("pWd"))}</a></div>

  <h3>${esc(t("pendH"))}</h3><div class="list" style="margin-bottom:24px">${S.pending.length?S.pending.map(x=>`<div class="item"><div class="who">${avatarHtml(x.photo_url,x.name,x.id)}<span class="tag">${okPub(x.photo_url)?"":esc(t("noPhoto"))} ${okPub(x.video_url)?"":esc(t("noVideo"))}</span></div>${okPub(x.video_url)?`<video class="intro sm" controls preload="metadata" playsinline src="${esc(x.video_url)}"></video>`:""}<div class="row" style="margin:0"><b>${esc(x.name)} · ${esc(x.country)} · ${esc(money(x.price))}</b><div style="display:flex;gap:6px"><button class="btn sm" data-ts="live" data-id="${esc(x.id)}">${esc(t("approve"))}</button><button class="btn alt sm" data-ts="rejected" data-id="${esc(x.id)}">${esc(t("reject"))}</button></div></div><div>${esc(x.headline)}</div><div class="tag">${x.subjects.map(subName).map(esc).join(" · ")} — ${x.slots.map(slotName).map(esc).join(", ")}</div><div class="tag" style="white-space:pre-line">${esc(x.bio)}</div></div>`).join(""):`<div class="empty">${esc(t("noPend"))}</div>`}</div>

  <h3>${esc(t("teachersH"))}</h3><div class="list" style="margin-bottom:24px">${S.tutors.length?[...S.tutors].sort((a,b)=>doneN(b.id)-doneN(a.id)).map(x=>`<div class="item"><div class="row" style="margin:0"><div class="who">${avatarHtml(x.photo_url,x.name,x.id)}<div><b>${esc(x.name)}</b><span>${esc(x.country)} · ${esc(money(x.price))}</span></div></div><div class="stat mini"><b>${esc(String(doneN(x.id)))}</b>${esc(t("lessonsDone"))}</div></div></div>`).join(""):`<div class="empty">${esc(t("noTeachers"))}</div>`}</div>
  <h3>${esc(t("allBk"))}</h3><div class="list" style="margin-bottom:24px">${S.bookings.length?S.bookings.map(b=>`<div class="item"><div class="row" style="margin:0"><b>${b.lesson_at?esc(when(b.lesson_at)):esc(slotName(b.slot))} · ${esc(b.tutors?.name||"")} · ${esc(nm(b.student_id)||b.student_name)}</b>${pill(b.status)}</div>
  <div class="tag">${b.amount_egp?esc(money(b.amount_egp))+" · ":""}WhatsApp: <span dir="ltr">${esc(wa(b.student_id))}</span>${b.note?" — "+esc(b.note):""}</div>
  ${b.status==="paid"?`<div class="row" style="justify-content:flex-start"><button class="btn sm" data-done="${esc(b.id)}">${esc(t("completeNow"))}</button><button class="btn alt sm" data-cancel="${esc(b.id)}">${esc(t("cancelRefund"))}</button></div>
  <div class="adm"><div><label class="tag">${esc(t("meet"))}</label><input data-f="meet" data-b="${esc(b.id)}" dir="ltr" placeholder="https://meet.google.com/…"></div><div style="align-self:end"><button class="btn alt sm" data-save="${esc(b.id)}">${esc(t("save"))}</button></div></div>`:""}</div>`).join(""):`<div class="empty">${esc(t("noBk"))}</div>`}</div></div></section>`;
  S.bookings.forEach(b=>{const m=document.querySelector(`input[data-f=meet][data-b="${CSS.escape(b.id)}"]`);if(m)m.value=b.meet_link||""});
  $("#app").querySelectorAll("[data-done]").forEach(btn=>btn.onclick=()=>{if(!confirmTap(btn))return;adminRun(btn,()=>q(sb.rpc("admin_complete_booking",{p_id:btn.dataset.done})))});
  $("#app").querySelectorAll("[data-cancel]").forEach(btn=>btn.onclick=()=>{if(!confirmTap(btn))return;adminRun(btn,()=>q(sb.rpc("admin_cancel_booking",{p_id:btn.dataset.cancel})))});
  $("#app").querySelectorAll("[data-ts]").forEach(btn=>btn.onclick=()=>adminRun(btn,()=>q(sb.from("tutors").update({status:btn.dataset.ts}).eq("id",btn.dataset.id))));
  $("#app").querySelectorAll("[data-save]").forEach(btn=>btn.onclick=()=>{const id=btn.dataset.save;const meet=document.querySelector(`[data-f=meet][data-b="${CSS.escape(id)}"]`).value.trim();
    if(meet&&!https(meet))return toast(t("badLink"));adminRun(btn,()=>q(sb.from("bookings").update({meet_link:meet||null}).eq("id",id)))});
}
function renderMoney(){
  if(!isAdmin()){$("#app").innerHTML=`<section class="band"><div class="wrap"><div class="empty">${esc(t("notAdmin"))}</div></div></section>`;return}
  const st=S.settings||{},m=S.summary||{};
  const box=(v,l)=>`<div class="stat"><b>${esc(money(v))}</b>${esc(t(l))}</div>`;
  $("#app").innerHTML=`<section class="band"><div class="wrap"><h2>${esc(t("moneyH"))}</h2>
  <div class="stats" style="grid-template-columns:repeat(3,minmax(0,1fr))">${box(m.commission_earned,"mComm")}${box(m.held_upcoming,"mHeld")}${box(m.student_balances,"mStu")}${box(m.teacher_balances,"mTea")}${box(m.topups_total,"mTop")}${box(m.withdrawals_paid,"mWd")}</div>

  <h3>${esc(t("topReqH"))}</h3><div class="list" style="margin-bottom:24px">${S.aTop.length?S.aTop.map(x=>`<div class="item"><div class="row" style="margin:0"><b>${esc(money(x.amount))} · ${esc(t(x.method))} · ${esc(nm(x.user_id))}</b><div style="display:flex;gap:6px"><button class="btn sm" data-top="${esc(x.id)}" data-ok="1">${esc(t("approve"))}</button><button class="btn alt sm" data-top="${esc(x.id)}" data-ok="0">${esc(t("reject"))}</button></div></div><div class="tag">${esc(t("ref"))}: <b dir="ltr">${esc(x.reference)}</b> · ${esc(when(x.created_at))} · WhatsApp: <span dir="ltr">${esc(wa(x.user_id))}</span></div><div class="tag">${esc(t("checkFirst"))}</div></div>`).join(""):`<div class="empty">${esc(t("noPend"))}</div>`}</div>

  <h3>${esc(t("wdReqH"))}</h3><div class="list" style="margin-bottom:24px">${S.aWd.length?S.aWd.map(x=>`<div class="item"><div class="row" style="margin:0"><b>${esc(money(x.amount))} · ${esc(t(x.method))} · ${esc(nm(x.user_id))}</b><div style="display:flex;gap:6px"><button class="btn sm" data-wd="${esc(x.id)}" data-ok="1">${esc(t("markSent"))}</button><button class="btn alt sm" data-wd="${esc(x.id)}" data-ok="0">${esc(t("reject"))}</button></div></div><div class="tag">${esc(t("payTo"))}: <b dir="ltr">${esc(x.details)}</b> · ${esc(when(x.created_at))}</div><div class="tag">${esc(t("sendFirst"))}</div></div>`).join(""):`<div class="empty">${esc(t("noPend"))}</div>`}</div>

  <h3>${esc(t("setH"))}</h3>
  <form class="f" id="sf"><div><label for="sipa">${esc(t("ipa"))}</label><input id="sipa" dir="ltr" maxlength="120" placeholder="yourname@instapay"></div>
  <div><label for="sbank">${esc(t("bankD"))}</label><textarea id="sbank" maxlength="500" placeholder="Bank / Account name / Account number / IBAN"></textarea></div>
  <div><label for="scomm">${esc(t("comm"))}</label><input id="scomm" type="number" min="0" max="99" step="1" dir="ltr" style="max-width:140px"></div>
  <div><button class="btn sm" id="ssave">${esc(t("saveSet"))}</button></div></form></div></section>`;
  $("#sipa").value=st.instapay_address||"";$("#sbank").value=st.bank_details||"";$("#scomm").value=st.commission_pct??0;
  $("#sf").onsubmit=e=>{e.preventDefault();const c=Math.min(99,Math.max(0,+$("#scomm").value||0));
    adminRun($("#ssave"),()=>q(sb.from("settings").update({instapay_address:$("#sipa").value.trim(),bank_details:$("#sbank").value.trim(),commission_pct:c}).eq("id",1)))};
  $("#app").querySelectorAll("[data-top]").forEach(btn=>btn.onclick=()=>{if(!confirmTap(btn))return;adminRun(btn,()=>q(sb.rpc("admin_review_topup",{p_id:btn.dataset.top,p_approve:btn.dataset.ok==="1"})))});
  $("#app").querySelectorAll("[data-wd]").forEach(btn=>btn.onclick=()=>{if(!confirmTap(btn))return;adminRun(btn,()=>q(sb.rpc("admin_review_withdrawal",{p_id:btn.dataset.wd,p_paid:btn.dataset.ok==="1"})))});
}

// ---------- My account (photo, name, WhatsApp) ----------
function renderAccount(){
  if(!uid()){location.hash="login";return}
  if(isTutor()){location.hash="teach";return}
  const p=S.profile||{};
  $("#app").innerHTML=`<section class="band"><div class="wrap auth"><h2>${esc(t("accH"))}</h2>
  <form class="f" id="acf"><div><label>${esc(t("photo"))}</label><div class="who"><span id="aPhotoBox"></span><label class="btn alt sm" style="cursor:pointer">${esc(t("changePhoto"))}<input type="file" id="aPhoto" accept="image/*" hidden></label></div></div>
  <div><label for="acn">${esc(t("fullName"))}</label><input id="acn" required maxlength="80"></div>
  <div><label for="acw">${esc(t("wa"))}</label><input id="acw" type="tel" dir="ltr" maxlength="30"></div>
  <div><button class="btn acc" id="acs">${esc(t("save"))}</button></div></form></div></section>`;
  $("#acn").value=p.full_name||"";$("#acw").value=p.whatsapp||"";
  const show=()=>{$("#aPhotoBox").innerHTML=avatarHtml(S.profile?.avatar_url,S.profile?.full_name,uid(),"av lg")};show();
  $("#aPhoto").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;toast(t("uploading"));
    try{await setMyPhoto(f);show();chrome();toast(t("photoOk"))}catch(err){fail(err)}};
  $("#acf").onsubmit=async e=>{e.preventDefault();const b=$("#acs");b.disabled=true;
    try{await q(sb.from("profiles").update({full_name:$("#acn").value.trim(),whatsapp:$("#acw").value.trim()}).eq("id",uid()));toast(t("saved"));await refresh()}catch(err){fail(err);b.disabled=false}};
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
        if(error)throw error;mode="login";signRole="student";if(!data.session){toast(t("checkEmail"));renderLogin();return}}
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
setInterval(()=>{if((view()==="bookings"||view()==="admin")&&uid()&&!$("#modal").classList.contains("on")&&!document.hidden)refresh().catch(()=>{})},60000);
setInterval(()=>{if(view()==="bookings"&&uid()&&!$("#modal").classList.contains("on"))renderBookings()},30000);
window.addEventListener("hashchange",async()=>{window.scrollTo(0,0);closeM();if(["wallet","bookings","admin","money"].includes(view())&&uid()){await loadAll()}render()});

(async()=>{
  if(!sb){render();return}
  const {data}=await sb.auth.getSession();S.session=data.session;
  await loadAll();render();
  let last=uid();
  sb.auth.onAuthStateChange(async(_ev,session)=>{S.session=session;if(uid()===last)return;last=uid();
    await loadAll();if(uid()&&(view()==="login"||location.hash.length<2))location.hash=home();else if(!uid())location.hash="find";$("#app").innerHTML="";render()});
})();
}
