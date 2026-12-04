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
moneyNav:"Money",moneyH:"Money",mComm:"Your commission earned",mHeld:"Held for upcoming lessons",mStu:"Student balances",mTea:"Owed to teachers",mTop:"Total top-ups received",mWd:"Total paid to teachers",checkFirst:"Check your InstaPay / bank app that this money arrived before approving.",sendFirst:"Send the money first, then tap Mark as sent.",layBoth:"Both",layVideo:"Screen",layBoard:"Whiteboard",tPen:"Pen",tHl:"Highlighter",tLine:"Line",tRect:"Rectangle",tErase:"Eraser",tUndo:"Undo my last stroke",tSave:"Save board as image",tLock:"Lock / unlock board for students",tClear:"Clear this page",bLocked:"The teacher has locked the board.",bLockedT:"Board locked: only you can draw.",tUpload:"Upload a worksheet, image or PDF",pPrev:"Previous page",pNext:"Next page",pAdd:"Add a blank page",pptHint:"PowerPoint can't be opened here. In PowerPoint choose File → Save As → PDF, then upload the PDF.",readingPdf:"Opening PDF…",preparing:"Preparing page",uploading:"Uploading page",pdfMax:"Only the first 30 pages were added.",pdfFail:"Could not load the PDF reader. Check your internet.",imgFail:"Could not open this file.",fileType:"Please upload an image or a PDF.",loadingPage:"Loading page…",opensAt:"Classroom opens at",winClosed:"The classroom for this lesson is closed.",noLesson:"Lesson not found.",noTime:"This lesson has no scheduled time.",back:"Back to my lessons",startsIn:"Starts in",timeLeft:"Time left",ended:"Lesson time is over",closesIn:"room closes in",fiveLeft:"5 minutes left in this lesson.",account:"My account",accH:"My account",photo:"Profile photo",photoReq:"Profile photo (required)",changePhoto:"Choose photo",photoOk:"Photo updated.",videoReq:"Intro video, 1–2 minutes (required)",videoTip:"Say hello, what you teach, who you teach and how your lessons work.",uploadVideo:"Upload video",recordVideo:"Record with camera",stopRec:"Stop",recMin:"Record at least 1 minute. Recording stops by itself at 2:00.",videoLen:"The intro video must be between 1 and 2 minutes long.",videoBig:"This video is bigger than 50 MB. Record in 720p, or use “Record with camera”.",videoType:"Please upload an MP4, MOV or WebM video.",uploadingVideo:"Uploading video… please keep this page open.",videoOk:"Intro video uploaded.",camFail:"Camera or microphone is not available. Allow access in the browser and try again.",needMedia:"Please add your profile photo and intro video first.",noPhoto:"No photo yet.",noVideo:"No intro video yet.",hasVideo:"Intro video",lessonsDone:"lessons completed",lessonDone1:"lesson completed",lessonsDoneT:"Lessons you completed",lessonsDoneS:"Lessons completed",upcomingL:"Upcoming lessons",teachersH:"Teachers",noTeachers:"No live teachers yet.",calendar:"Calendar",listV:"List",prevM:"Previous month",nextM:"Next month",todayB:"Today",noDay:"No lessons on this day.",yourDays:"Your teaching days",recAskH:"Start recording?",recAsk:"Your camera and microphone will start recording your intro video (1–2 minutes). Are you sure you want to start?",startRec:"Start recording",cancel:"Cancel",recHint:"You can stop at any time. The video must be 1–2 minutes to be saved; recording stops by itself at 2:00.",recShort:"Recording stopped. It was shorter than 1 minute, so it was not saved — record again when you are ready.",zIn:"Zoom in",zOut:"Zoom out",zWidth:"Fit width",zPage:"Fit whole page",tPan:"Move (drag to scroll the page)",zHint:"Ctrl + mouse wheel or two fingers to zoom",accRemoved:"This account was removed by the admin.",studentsNav:"Students",messagesNav:"Messages",unreadL:"unread messages",msgTeacher:"Message teacher",msgStudent:"Message student",ipHandle:"InstaPay address",ipPhone:"InstaPay mobile number",accName:"Account holder name",wProvider:"Wallet",wNumber:"Wallet number",bankName:"Bank",bankHolder:"Account holder name",bankAcc:"Account number",iban:"IBAN",swift:"SWIFT code",branch:"Branch",bankNote:"Other bank details",mWallet:"Mobile wallet",step1:"Send the money using one of the methods below.",step2:"Enter the amount and the transfer reference, then press Send request.",step3:"We check the transfer and add it to your balance (usually within a few hours).",wdHow:"How should we send your money?",ipHandleOrPhone:"InstaPay address or mobile number",bankAccOrIban:"Account number or IBAN",optional:"optional",setHelp:"Fill only the methods you accept. Students see each one as a clear card with a Copy button for every line.",payNote:"Note shown to students (optional)",payNotePh:"e.g. Write your name in the transfer note.",ipHandlePh:"yourname@instapay",ipPhonePh:"01xxxxxxxxx",wNumberPh:"01xxxxxxxxx",ibanPh:"EG00 0000 0000 0000 0000 0000 0000 0",layL:"Lesson layout",fsOn:"Full screen",fsOff:"Exit full screen",chPass:"Change password",updWaitH:"Changes waiting for approval",updWait:"Your edited profile was sent to the admin. Students still see your current profile until it is approved.",updWithdraw:"Cancel this request",liveNote:"Your profile is live. When you edit it, the changes go to the admin for approval first.",updRejH:"Your last changes were not approved.",adminNote:"Admin note",updOk:"Your latest changes were approved and are live.",updResend:"Send updated changes for approval",updSend:"Send changes for approval",updSent:"Sent to the admin for approval.",updH:"Teacher profile changes to review",field:"Field",before:"Now",after:"New",noChanges:"No visible changes.",notePh:"Note to the teacher (optional)",videoShort:"Intro video",newPass:"New password",newPass2:"Repeat new password",savePass:"Update password",passShort:"Password must be at least 8 characters.",passMismatch:"The two passwords are not the same.",passOk:"Password updated.",tutorAcc:"Your name, photo, video and WhatsApp are edited on",seen:"Seen",sent:"Sent",noMsgsYet:"No messages yet. Say hello 👋",you:"You",noThreadsS:"No conversations yet. Open a teacher's profile and press “Message teacher”.",noThreadsT:"No conversations yet. Students who write to you appear here.",pickThread:"Choose a conversation.",cantMsg:"You can't message this person.",typeMsg:"Write a message…",send:"Send",newMsg:"New message",backL:"Back",addStu:"Add a student",email:"Email",passwordL:"Password",passAuto:"leave empty to create one automatically",addStuBtn:"Add student",allStu:"All students",searchStu:"Search name, email or phone",loading:"Loading…",removedStu:"Removed students",stuAdded:"Student account created.",shareOnce:"Copy and send these login details to the student now — the password is shown only once.",lessonsN:"Lessons",joined:"Joined",removeStu:"Remove",restoreStu:"Restore",deleteStu:"Delete forever",noMatch:"No students match your search.",noStu:"No students yet.",noRemoved:"No removed students.",stuDeleted:"Student deleted.",stuRemoved:"Student removed. They can't log in any more; their lessons and payments are kept.",stuRestored:"Student restored.",insightsNav:"Insights",insNoProfile:"Create your teacher profile first to see insights.",r30:"30 days",r90:"90 days",r365:"12 months",rAll:"All time",rWord30:"in the last 30 days",rWord90:"in the last 90 days",rWord365:"in the last 12 months",rWordall:"all time",period:"Period",periodCol:"Period",gMorning:"Good morning",gAfternoon:"Good afternoon",gEvening:"Good evening",insSum:"You earned {e} from {l} lessons {p}.",insSumAll:"You've earned {e} from {l} lessons so far.",vsPrevShort:"vs the period before",vsPrev:"Compared with the previous period of the same length",kEarn:"Earnings",kLessons:"Lessons taught",kStudents:"Students taught",kViews:"Profile views",kConv:"Booking rate",kConvHint:"bookings ÷ profile views",kReply:"Typical reply time",hoursWord:"hours",newWord:"new",inSearch:"search appearances",answeredWord:"of chats answered",noChatsYet:"no chats yet",noChange:"no change",newL:"new",earnH:"Earnings over time",earnSub:"Money added to your balance after each completed lesson (after commission).",asTable:"Show as a table",weekOf:"Week of",lessonOne:"lesson",lessonsWord:"lessons",goalH:"Monthly goal",goalSet:"Set a goal",earnedWord:"Earned",bookedWord:"Booked (still to come)",goalOnTrack:"You're on track to reach your goal this month!",goalLeft:"{x} to go — about {n} more lessons.",goalPh:"Goal in EGP, e.g. 5000",funnelH:"From search to booking",funnelSub:"How students find you and turn into bookings.",fSearch:"Seen in search",fViews:"Opened your profile",fChats:"New chats",fBooked:"Booked a lesson",funnelNew:"Views are counted from today on, so these numbers grow from now.",lessonsH:"Lessons",lessonsSub:"Completed lessons in each period.",cancelRate:"Cancelled",strengthH:"Profile strength",strengthSub:"A complete profile gets more bookings.",sGreat:"Excellent",sGood:"Good",sLow:"Needs work",improveP:"Improve my profile",chkPhoto:"Profile photo",chkVideo:"Intro video",chkHeadline:"Clear headline (25+ letters)",chkBio:"Detailed bio (300+ letters)",chkSlots:"10+ weekly time slots",chkLangs:"Teaches in 2+ languages",chkSubs:"2+ subjects",chkWa:"WhatsApp number",chkFast:"Replies within 3 hours",heatH:"When students book you",heatSub:"Lessons booked at each of your times (all time). Outlined boxes are times you offer.",topTime:"most popular time",hOffered:"time you offer",hBooked:"lessons booked",busiestDay:"Busiest day",occ7:"Next 7 days booked",hIsOffered:"You offer this time",hNotOffered:"Not in your current times",marketH:"Your price vs. the market",marketSub:"Live teachers who share at least one of your subjects.",youPrice:"Your price",median:"median",mHigh:"You're in the top quarter on price among {n} similar teachers — great if your reviews and profile back it up.",mLow:"You're in the cheapest quarter among {n} similar teachers — you may be able to raise your price.",mMid:"Your price is in the middle range of {n} similar teachers.",mFew:"Not enough similar teachers yet to compare.",topStuH:"Your top students",topStuSub:"{r} of your students came back for more than one lesson.",lastL:"last",noStuYet:"Your students will appear here after your first completed lesson.",viewsH:"Profile views",viewsSub:"How many people opened your profile.",msH:"Milestones",msSub:"Unlock badges as you grow.",msFirst:"First lesson",msFirstD:"Teach your first lesson",ms10:"10 lessons",ms10D:"Complete 10 lessons",ms50:"50 lessons",ms50D:"Complete 50 lessons",ms100h:"100 hours",ms100hD:"Teach 100 hours",msLoyal:"Loyal students",msLoyalD:"5 students come back",msFast:"Fast replier",msFastD:"Typical reply under 1 hour",nextH:"Next lesson",noNext:"No upcoming lessons yet.",noNextTip:"Add more time slots and keep your profile complete to get booked sooner.",nowL:"Now",minShort:"min",hrShort:"h",dayShort:"d",insNote:"Views and search appearances are counted once per person per day. Earnings come from your wallet; lessons from your schedule.",role_student:"Student",role_tutor:"Teacher",role_admin:"Admin",iAm:"I am a",teachersOnly:"This page is for teacher accounts."},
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
moneyNav:"المالية",moneyH:"المالية",mComm:"عمولتك المكتسبة",mHeld:"محجوز لدروس قادمة",mStu:"أرصدة الطلاب",mTea:"مستحق للمدرّسين",mTop:"إجمالي الشحن المستلم",mWd:"إجمالي المدفوع للمدرّسين",checkFirst:"تأكد من وصول المبلغ في تطبيق إنستاباي أو البنك قبل الموافقة.",sendFirst:"أرسل المبلغ أولًا، ثم اضغط تم الإرسال.",layBoth:"الاثنين",layVideo:"الشاشة",layBoard:"السبورة",tPen:"قلم",tHl:"قلم تمييز",tLine:"خط",tRect:"مستطيل",tErase:"ممحاة",tUndo:"تراجع عن آخر رسم لي",tSave:"حفظ السبورة كصورة",tLock:"قفل / فتح السبورة للطلاب",tClear:"مسح هذه الصفحة",bLocked:"المدرّس قام بقفل السبورة.",bLockedT:"السبورة مقفلة: أنت فقط يمكنك الرسم.",tUpload:"ارفع ورقة عمل أو صورة أو PDF",pPrev:"الصفحة السابقة",pNext:"الصفحة التالية",pAdd:"أضف صفحة فارغة",pptHint:"لا يمكن فتح PowerPoint هنا. من PowerPoint اختر ملف ← حفظ باسم ← PDF، ثم ارفع ملف PDF.",readingPdf:"جارٍ فتح ملف PDF…",preparing:"جارٍ تجهيز الصفحة",uploading:"جارٍ رفع الصفحة",pdfMax:"تمت إضافة أول 30 صفحة فقط.",pdfFail:"تعذّر تحميل قارئ PDF. تأكد من الإنترنت.",imgFail:"تعذّر فتح هذا الملف.",fileType:"ارفع صورة أو ملف PDF.",loadingPage:"جارٍ تحميل الصفحة…",opensAt:"يفتح الفصل الساعة",winClosed:"تم إغلاق فصل هذا الدرس.",noLesson:"الدرس غير موجود.",noTime:"لا يوجد موعد محدد لهذا الدرس.",back:"العودة لدروسي",startsIn:"يبدأ بعد",timeLeft:"الوقت المتبقي",ended:"انتهى وقت الدرس",closesIn:"يُغلق الفصل بعد",fiveLeft:"متبقٍ 5 دقائق على نهاية الدرس.",account:"حسابي",accH:"حسابي",photo:"الصورة الشخصية",photoReq:"الصورة الشخصية (مطلوبة)",changePhoto:"اختر صورة",photoOk:"تم تحديث الصورة.",videoReq:"فيديو تعريفي من 1 إلى 2 دقيقة (مطلوب)",videoTip:"عرّف بنفسك، ما الذي تدرّسه، ولمن، وكيف تكون دروسك.",uploadVideo:"ارفع فيديو",recordVideo:"سجّل بالكاميرا",stopRec:"إيقاف",recMin:"سجّل دقيقة واحدة على الأقل. يتوقف التسجيل تلقائيًا عند 2:00.",videoLen:"يجب أن تكون مدة الفيديو التعريفي بين دقيقة ودقيقتين.",videoBig:"حجم الفيديو أكبر من 50 ميجابايت. سجّل بدقة 720p أو استخدم «سجّل بالكاميرا».",videoType:"ارفع فيديو بصيغة MP4 أو MOV أو WebM.",uploadingVideo:"جارٍ رفع الفيديو… لا تغلق الصفحة.",videoOk:"تم رفع الفيديو التعريفي.",camFail:"الكاميرا أو الميكروفون غير متاحين. اسمح بالوصول من المتصفح وحاول مرة أخرى.",needMedia:"من فضلك أضف صورتك الشخصية والفيديو التعريفي أولًا.",noPhoto:"لا توجد صورة بعد.",noVideo:"لا يوجد فيديو تعريفي بعد.",hasVideo:"فيديو تعريفي",lessonsDone:"دروس مكتملة",lessonDone1:"درس مكتمل",lessonsDoneT:"الدروس التي أكملتها",lessonsDoneS:"الدروس المكتملة",upcomingL:"الدروس القادمة",teachersH:"المدرّسون",noTeachers:"لا يوجد مدرّسون معتمدون بعد.",calendar:"التقويم",listV:"قائمة",prevM:"الشهر السابق",nextM:"الشهر التالي",todayB:"اليوم",noDay:"لا توجد دروس في هذا اليوم.",yourDays:"أيام تدريسك",recAskH:"بدء التسجيل؟",recAsk:"ستبدأ الكاميرا والميكروفون في تسجيل الفيديو التعريفي (من دقيقة إلى دقيقتين). هل أنت متأكد أنك تريد البدء؟",startRec:"ابدأ التسجيل",cancel:"إلغاء",recHint:"يمكنك الإيقاف في أي وقت. يجب أن تكون مدة الفيديو من دقيقة إلى دقيقتين ليتم حفظه، ويتوقف التسجيل تلقائيًا عند 2:00.",recShort:"تم إيقاف التسجيل. كان أقل من دقيقة لذلك لم يتم حفظه — سجّل مرة أخرى عندما تكون جاهزًا.",zIn:"تكبير",zOut:"تصغير",zWidth:"ملء العرض",zPage:"عرض الصفحة كاملة",tPan:"تحريك (اسحب لتمرير الصفحة)",zHint:"Ctrl + عجلة الماوس أو إصبعين للتكبير",accRemoved:"تم حذف هذا الحساب من قِبل الإدارة.",studentsNav:"الطلاب",messagesNav:"الرسائل",unreadL:"رسائل غير مقروءة",msgTeacher:"راسل المدرّس",msgStudent:"راسل الطالب",ipHandle:"عنوان إنستاباي",ipPhone:"رقم موبايل إنستاباي",accName:"اسم صاحب الحساب",wProvider:"المحفظة",wNumber:"رقم المحفظة",bankName:"البنك",bankHolder:"اسم صاحب الحساب",bankAcc:"رقم الحساب",iban:"رقم الآيبان IBAN",swift:"كود السويفت SWIFT",branch:"الفرع",bankNote:"بيانات بنكية أخرى",mWallet:"محفظة إلكترونية",step1:"حوّل المبلغ بإحدى الطرق الموضحة بالأسفل.",step2:"اكتب المبلغ ورقم مرجع التحويل، ثم اضغط «إرسال الطلب».",step3:"نراجع التحويل ونضيفه إلى رصيدك (عادةً خلال ساعات قليلة).",wdHow:"كيف نرسل لك أموالك؟",ipHandleOrPhone:"عنوان إنستاباي أو رقم الموبايل",bankAccOrIban:"رقم الحساب أو الآيبان",optional:"اختياري",setHelp:"املأ فقط الطرق التي تقبلها. سيرى الطالب كل طريقة في بطاقة واضحة مع زر نسخ لكل سطر.",payNote:"ملاحظة تظهر للطلاب (اختياري)",payNotePh:"مثال: اكتب اسمك في ملاحظة التحويل.",ipHandlePh:"yourname@instapay",ipPhonePh:"01xxxxxxxxx",wNumberPh:"01xxxxxxxxx",ibanPh:"EG00 0000 0000 0000 0000 0000 0000 0",layL:"شكل الدرس",fsOn:"ملء الشاشة",fsOff:"الخروج من ملء الشاشة",chPass:"تغيير كلمة المرور",updWaitH:"تعديلات في انتظار الموافقة",updWait:"تم إرسال ملفك المعدَّل إلى الإدارة. يرى الطلاب ملفك الحالي حتى تتم الموافقة.",updWithdraw:"إلغاء هذا الطلب",liveNote:"ملفك منشور. عند تعديله تُرسل التعديلات إلى الإدارة للموافقة أولًا.",updRejH:"لم تتم الموافقة على تعديلاتك الأخيرة.",adminNote:"ملاحظة الإدارة",updOk:"تمت الموافقة على تعديلاتك الأخيرة وهي منشورة الآن.",updResend:"إرسال التعديلات المحدّثة للموافقة",updSend:"إرسال التعديلات للموافقة",updSent:"تم الإرسال إلى الإدارة للموافقة.",updH:"تعديلات ملفات المدرّسين للمراجعة",field:"الحقل",before:"الحالي",after:"الجديد",noChanges:"لا توجد تغييرات ظاهرة.",notePh:"ملاحظة للمدرّس (اختياري)",videoShort:"الفيديو التعريفي",newPass:"كلمة المرور الجديدة",newPass2:"أعد كتابة كلمة المرور",savePass:"تحديث كلمة المرور",passShort:"يجب ألا تقل كلمة المرور عن 8 أحرف.",passMismatch:"كلمتا المرور غير متطابقتين.",passOk:"تم تحديث كلمة المرور.",tutorAcc:"يتم تعديل اسمك وصورتك والفيديو والواتساب من صفحة",seen:"تمت القراءة",sent:"تم الإرسال",noMsgsYet:"لا توجد رسائل بعد. ابدأ بالتحية 👋",you:"أنت",noThreadsS:"لا توجد محادثات بعد. افتح ملف مدرّس واضغط «راسل المدرّس».",noThreadsT:"لا توجد محادثات بعد. سيظهر هنا الطلاب الذين يراسلونك.",pickThread:"اختر محادثة.",cantMsg:"لا يمكنك مراسلة هذا الشخص.",typeMsg:"اكتب رسالة…",send:"إرسال",newMsg:"رسالة جديدة",backL:"رجوع",addStu:"إضافة طالب",email:"البريد الإلكتروني",passwordL:"كلمة المرور",passAuto:"اتركها فارغة لإنشائها تلقائيًا",addStuBtn:"أضف الطالب",allStu:"كل الطلاب",searchStu:"ابحث بالاسم أو البريد أو الهاتف",loading:"جارٍ التحميل…",removedStu:"الطلاب المحذوفون",stuAdded:"تم إنشاء حساب الطالب.",shareOnce:"انسخ بيانات الدخول وأرسلها للطالب الآن — كلمة المرور تظهر مرة واحدة فقط.",lessonsN:"الدروس",joined:"انضم",removeStu:"حذف",restoreStu:"استرجاع",deleteStu:"حذف نهائي",noMatch:"لا يوجد طلاب مطابقون للبحث.",noStu:"لا يوجد طلاب بعد.",noRemoved:"لا يوجد طلاب محذوفون.",stuDeleted:"تم حذف الطالب.",stuRemoved:"تم حذف الطالب. لن يستطيع الدخول بعد الآن، مع الاحتفاظ بدروسه ومدفوعاته.",stuRestored:"تم استرجاع الطالب.",insightsNav:"الإحصائيات",insNoProfile:"أنشئ ملفك كمدرّس أولًا لترى الإحصائيات.",r30:"30 يومًا",r90:"90 يومًا",r365:"12 شهرًا",rAll:"كل الوقت",rWord30:"خلال آخر 30 يومًا",rWord90:"خلال آخر 90 يومًا",rWord365:"خلال آخر 12 شهرًا",rWordall:"منذ البداية",period:"الفترة",periodCol:"الفترة",gMorning:"صباح الخير",gAfternoon:"مساء الخير",gEvening:"مساء الخير",insSum:"ربحت {e} من {l} درسًا {p}.",insSumAll:"ربحت حتى الآن {e} من {l} درسًا.",vsPrevShort:"مقارنة بالفترة السابقة",vsPrev:"مقارنة بالفترة السابقة بنفس الطول",kEarn:"الأرباح",kLessons:"الدروس المكتملة",kStudents:"عدد الطلاب",kViews:"مشاهدات الملف",kConv:"نسبة الحجز",kConvHint:"الحجوزات ÷ مشاهدات الملف",kReply:"متوسط وقت الرد",hoursWord:"ساعة",newWord:"جديد",inSearch:"ظهور في البحث",answeredWord:"من المحادثات تم الرد عليها",noChatsYet:"لا توجد محادثات بعد",noChange:"بدون تغيير",newL:"جديد",earnH:"الأرباح عبر الوقت",earnSub:"المبالغ التي تُضاف لرصيدك بعد كل درس مكتمل (بعد خصم العمولة).",asTable:"عرض كجدول",weekOf:"أسبوع",lessonOne:"درس",lessonsWord:"دروس",goalH:"هدف الشهر",goalSet:"حدّد هدفًا",earnedWord:"تم ربحه",bookedWord:"محجوز (قادم)",goalOnTrack:"أنت في الطريق لتحقيق هدفك هذا الشهر!",goalLeft:"متبقٍ {x} — حوالي {n} دروس إضافية.",goalPh:"الهدف بالجنيه، مثلًا 5000",funnelH:"من البحث إلى الحجز",funnelSub:"كيف يجدك الطلاب وكم منهم يحجز.",fSearch:"ظهرت في البحث",fViews:"فتحوا ملفك",fChats:"محادثات جديدة",fBooked:"حجزوا درسًا",funnelNew:"يتم احتساب المشاهدات من اليوم، لذلك ستزيد الأرقام من الآن.",lessonsH:"الدروس",lessonsSub:"الدروس المكتملة في كل فترة.",cancelRate:"ملغاة",strengthH:"قوة الملف الشخصي",strengthSub:"الملف المكتمل يحصل على حجوزات أكثر.",sGreat:"ممتاز",sGood:"جيد",sLow:"يحتاج تحسين",improveP:"حسّن ملفي",chkPhoto:"صورة شخصية",chkVideo:"فيديو تعريفي",chkHeadline:"عنوان واضح (25 حرفًا أو أكثر)",chkBio:"نبذة مفصلة (300 حرف أو أكثر)",chkSlots:"10 مواعيد أسبوعية أو أكثر",chkLangs:"التدريس بلغتين أو أكثر",chkSubs:"مادتان أو أكثر",chkWa:"رقم واتساب",chkFast:"الرد خلال 3 ساعات",heatH:"متى يحجزك الطلاب",heatSub:"عدد الدروس المحجوزة في كل موعد (منذ البداية). المربعات المحددة هي المواعيد التي تتيحها.",topTime:"الموعد الأكثر طلبًا",hOffered:"موعد متاح لديك",hBooked:"دروس محجوزة",busiestDay:"أكثر يوم",occ7:"المحجوز خلال 7 أيام",hIsOffered:"هذا الموعد متاح لديك",hNotOffered:"ليس ضمن مواعيدك الحالية",marketH:"سعرك مقارنة بالسوق",marketSub:"المدرّسون المعتمدون الذين يدرّسون مادة واحدة على الأقل من موادك.",youPrice:"سعرك",median:"المتوسط",mHigh:"سعرك ضمن أعلى ربع بين {n} مدرّسين مشابهين — مناسب إذا كان ملفك وتقييماتك يدعمانه.",mLow:"سعرك ضمن أرخص ربع بين {n} مدرّسين مشابهين — يمكنك غالبًا رفع سعرك.",mMid:"سعرك في المنتصف بين {n} مدرّسين مشابهين.",mFew:"لا يوجد عدد كافٍ من المدرّسين المشابهين للمقارنة بعد.",topStuH:"أفضل طلابك",topStuSub:"{r} من طلابك عادوا لأكثر من درس.",lastL:"آخر درس",noStuYet:"سيظهر طلابك هنا بعد أول درس مكتمل.",viewsH:"مشاهدات الملف",viewsSub:"عدد من فتحوا ملفك الشخصي.",msH:"الإنجازات",msSub:"افتح الأوسمة مع تقدمك.",msFirst:"أول درس",msFirstD:"درّس أول درس لك",ms10:"10 دروس",ms10D:"أكمل 10 دروس",ms50:"50 درسًا",ms50D:"أكمل 50 درسًا",ms100h:"100 ساعة",ms100hD:"درّس 100 ساعة",msLoyal:"طلاب أوفياء",msLoyalD:"عودة 5 طلاب",msFast:"رد سريع",msFastD:"متوسط الرد أقل من ساعة",nextH:"الدرس القادم",noNext:"لا توجد دروس قادمة بعد.",noNextTip:"أضف مواعيد أكثر وأكمل ملفك لتحصل على حجوزات أسرع.",nowL:"الآن",minShort:"د",hrShort:"س",dayShort:"ي",insNote:"تُحسب المشاهدات والظهور في البحث مرة واحدة لكل شخص يوميًا. الأرباح من محفظتك، والدروس من جدولك.",role_student:"طالب",role_tutor:"مدرّس",role_admin:"مدير",iAm:"أنا",teachersOnly:"هذه الصفحة لحسابات المدرّسين."}};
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
  await q(sb.from("profiles").update({avatar_url:url}).eq("id",uid()));
  if(S.profile)S.profile.avatar_url=url;return url}
// Edge function helper that returns the server's own error text
async function fnCall(name,body){const {data,error}=await sb.functions.invoke(name,{body});
  if(error){let m=error.message;try{const j=await error.context.json();m=j.error||m}catch(_){}throw new Error(m)}
  if(data&&data.error)throw new Error(data.error);return data}
const doneN=id=>S.counts[id]||0;
const doneTag=id=>`<span class="done">✓ ${esc(String(doneN(id)))} ${esc(t(doneN(id)===1?"lessonDone1":"lessonsDone"))}</span>`;
const S={session:null,profile:null,me:null,tutors:[],bookings:[],pending:[],settings:{},balance:0,tx:[],topups:[],wds:[],aTop:[],aWd:[],names:{},counts:{},threads:[],myUpd:null,aUpd:[],loaded:false};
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
      if(S.profile?.disabled){toast(t("accRemoved"));await sb.auth.signOut();return}
      if(isStudent()||isTutor()){try{const {data}=await sb.rpc("my_threads");S.threads=data||[]}catch(e){S.threads=[]}}
      if(isTutor()){try{S.myUpd=(await q(sb.from("tutor_updates").select("*").eq("tutor_id",uid()).order("created_at",{ascending:false}).limit(1)))[0]||null}catch(e){S.myUpd=null}}
      if(isAdmin()){
        S.pending=await q(sb.from("tutors").select("*").eq("status","pending").order("created_at",{ascending:true}));
        S.aTop=await q(sb.from("topups").select("*").eq("status","pending").order("created_at",{ascending:true}));
        S.aWd=await q(sb.from("withdrawals").select("*").eq("status","pending").order("created_at",{ascending:true}));
        try{S.aUpd=await q(sb.from("tutor_updates").select("*").eq("status","pending").order("created_at",{ascending:true}))}catch(e){S.aUpd=[]}
        const ids=[...new Set([...S.bookings.map(b=>b.student_id),...S.aTop.map(x=>x.user_id),...S.aWd.map(x=>x.user_id)])];
        try{S.summary=await q(sb.rpc("admin_money_summary"))}catch(e){S.summary={}}
        S.names={};if(ids.length){(await q(sb.from("profiles").select("id,full_name,whatsapp").in("id",ids))).forEach(p=>S.names[p.id]=p)}
      }
    }else{S.profile=null;S.me=null;S.bookings=[];S.pending=[];S.balance=0;S.tx=[];S.topups=[];S.wds=[];S.threads=[];S.myUpd=null;S.aUpd=[]}
  }catch(e){fail(e)}
  S.loaded=true;clearTimeout(slow);
}

// ---------- Routing ----------
const VIEWS=["find","bookings","teach","admin","login","wallet","money","account","messages","students","insights"];
function view(){const h=decodeURIComponent(location.hash.slice(1));if(h.startsWith("class/"))return"class";if(h.startsWith("messages/"))return"messages";return VIEWS.includes(h)?h:home()}
const unreadN=()=>(S.threads||[]).reduce((a,x)=>a+(+x.unread||0),0);
function chrome(){
  document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  $("#brand").textContent=t("brand");$("#langBtn").textContent=t("lang");
  const v=view();
  const items=isAdmin()?[["admin","admin"],["students","studentsNav"],["money","moneyNav"],["find","find"],["account","account"]]:isTutor()?[["bookings","tLessons"],["insights","insightsNav"],["messages","messagesNav"],["wallet","earnings"],["teach","profile"]]:isStudent()?[["find","find"],["bookings","bookings"],["messages","messagesNav"],["wallet","wallet"],["account","account"]]:[["find","find"],["teach","teach"]];
  const un=unreadN();
  $("#nav").innerHTML=items.map(([k,l])=>`<a href="#${k}" class="${k===v?"on":""}">${esc(t(l))}${k==="messages"&&un?`<span class="badge" aria-label="${esc(t("unreadL"))}">${un>99?"99+":un}</span>`:""}</a>`).join("");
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
  document.body.classList.toggle("inclass",v==="class");
  if(v!=="class"&&document.fullscreenElement){try{document.exitFullscreen().catch(()=>{})}catch(e){}}
  if(v!=="find")$("#app").innerHTML="";
  ({insights:renderInsights,messages:renderMessages,students:renderStudents,find:renderFind,bookings:renderBookings,teach:renderTeach,admin:renderAdmin,login:renderLogin,class:renderClass,wallet:renderWallet,money:renderMoney,account:renderAccount})[v]();
}
async function refresh(){await loadAll();msgSubscribe();render()}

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
  logImpressions(list.slice(0,60).map(x=>x.id));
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
  const x=S.tutors.find(z=>z.id===id);if(!x)return;pick=null;pickDate=null;if(x.id!==uid())logEvents("view",[x.id]);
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
  <div class="row"><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn alt" id="mclose">${esc(t("close"))}</button>${isStudent()?`<a class="btn alt" id="msgT" href="#messages/${esc(x.id)}" style="text-decoration:none;display:inline-flex;align-items:center">💬 ${esc(t("msgTeacher"))}</a>`:""}</div>${isStudent()?`<button class="btn acc" id="bsend" ${enough?"":"disabled"}>${esc(t("bookPay"))}</button>`:uid()?"":`<a class="btn acc" href="#login" id="golog" style="text-decoration:none;display:inline-flex;align-items:center">${esc(t("login"))}</a>`}</div></form>`;
  $("#modal").classList.add("on");
  const sheet=$("#sheet");
  sheet.querySelectorAll("[data-slot]").forEach(b=>b.onclick=()=>{pick=b.dataset.slot;pickDate=null;sheet.querySelectorAll("[data-slot]").forEach(o=>o.classList.toggle("on",o===b));
    const ds=nextDates(pick);$("#dateBox").innerHTML=`<label>${esc(t("dates"))}</label><div class="slots">${ds.map(d=>`<button type="button" class="chip" data-date="${ymd(d)}">${esc(day(d))}</button>`).join("")}</div>`;
    $("#dateBox").querySelectorAll("[data-date]").forEach(c=>c.onclick=()=>{pickDate=c.dataset.date;$("#dateBox").querySelectorAll("[data-date]").forEach(o=>o.classList.toggle("on",o===c))})});
  $("#mclose").onclick=closeM;["#golog","#gotop","#msgT"].forEach(s=>{if($(s))$(s).onclick=closeM});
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
  if((isStudent()||isTutor())&&b.status!=="cancelled")acts.push(`<a class="btn alt sm" style="text-decoration:none;display:inline-flex;align-items:center" href="#messages/${esc(asTutor?b.student_id:b.tutor_id)}">💬 ${esc(t(asTutor?"msgStudent":"msgTeacher"))}</a>`);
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
const PAYF={instapay:[["instapay_handle","ipHandle"],["instapay_phone","ipPhone"],["instapay_name","accName"]],
  wallet:[["wallet_provider","wProvider"],["wallet_number","wNumber"],["wallet_name","accName"]],
  bank:[["bank_name","bankName"],["bank_holder","bankHolder"],["bank_account","bankAcc"],["bank_iban","iban"],["bank_swift","swift"],["bank_branch","branch"],["bank_note","bankNote"]]};
const mName=m=>t(m==="wallet"?"mWallet":m);
const PAYICON={instapay:"⚡",wallet:"📱",bank:"🏦"};
const WALLETS=["Vodafone Cash","Orange Cash","Etisalat Cash","WE Pay","CIB Smart Wallet","Other"];
function payInfo(){const st=S.settings||{};const pi={...(st.pay_info&&typeof st.pay_info==="object"?st.pay_info:{})};
  if(!Object.keys(pi).length){if(st.instapay_address)pi.instapay_handle=st.instapay_address;if(st.bank_details)pi.bank_note=st.bank_details}return pi}
const hasPay=(pi,m)=>PAYF[m].some(([k])=>String(pi[k]||"").trim());
function payCard(pi,m){const rows=PAYF[m].filter(([k])=>String(pi[k]||"").trim()).map(([k,l])=>[t(l),String(pi[k]).trim()]);
  return {html:`<div class="paycard"><div class="pc-h"><span>${PAYICON[m]}</span><b>${esc(mName(m))}</b></div>
    ${rows.map(([l,v],i)=>`<div class="pr"><span class="pl">${esc(l)}</span><span class="pv" dir="auto">${esc(v)}</span><button type="button" class="btn alt sm" data-cp="${i}">${esc(t("copy"))}</button></div>`).join("")}
    ${String(pi.pay_note||"").trim()?`<div class="pnote">ℹ️ ${esc(pi.pay_note)}</div>`:""}</div>`,vals:rows.map(r=>r[1])}}
function renderWallet(){
  if(!uid()){location.hash="login";return}
  if(isAdmin()){location.hash="admin";return}
  const st=S.settings||{};
  if(isStudent()){
    $("#app").innerHTML=`<section class="band"><div class="wrap">
    <div class="stats" style="grid-template-columns:1fr"><div class="stat"><b>${esc(money(S.balance))}</b>${esc(t("bal"))}</div></div>
    <h2>${esc(t("topH"))}</h2>
    <form class="f" id="topf">
      <ol class="steps"><li>${esc(t("step1"))}</li><li>${esc(t("step2"))}</li><li>${esc(t("step3"))}</li></ol>
      <div><label>${esc(t("method"))}</label><div class="chips" id="pms"></div></div>
      <div id="payto"></div>
      <div class="two"><div><label for="tamt">${esc(t("amount"))}</label><input id="tamt" type="number" min="1" max="100000" step="1" required dir="ltr"></div>
      <div><label for="tref">${esc(t("ref"))}</label><input id="tref" required maxlength="120" dir="ltr" placeholder="${esc(t("refPh"))}"></div></div>
      <div><button class="btn acc" id="tsend">${esc(t("sendReq"))}</button></div></form>
    <h3 style="margin-top:28px">${esc(t("myReqs"))}</h3><div class="list">${S.topups.length?S.topups.map(x=>`<div class="item"><div class="row" style="margin:0"><b>${esc(money(x.amount))} · ${esc(mName(x.method))}</b><span class="pill ${x.status==="approved"?"p-ok":x.status==="pending"?"p-wait":"p-no"}">${esc(t("ts_"+x.status))}</span></div><div class="tag">${esc(when(x.created_at))} · ${esc(x.reference)}</div></div>`).join(""):`<div class="empty">${esc(t("noHist"))}</div>`}</div>
    <h3 style="margin-top:28px">${esc(t("history"))}</h3><div>${txList()}</div></div></section>`;
    const pi=payInfo();const ms=["instapay","wallet","bank"].filter(x=>hasPay(pi,x));let m=ms[0]||null;
    $("#pms").innerHTML=ms.map(x=>`<button type="button" class="chip${x===m?" on":""}" data-m="${x}">${PAYICON[x]} ${esc(mName(x))}</button>`).join("");
    const showTo=()=>{const box=$("#payto");if(!m){box.innerHTML=`<div class="item err">${esc(t("noPayInfo"))}</div>`;$("#tsend").disabled=true;return}
      const c=payCard(pi,m);box.innerHTML=`<div class="tag" style="margin-bottom:6px">${esc(t("payTo"))}</div>`+c.html;
      box.querySelectorAll("[data-cp]").forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(c.vals[+b.dataset.cp]);toast(t("copied"))}catch(e){}})};
    showTo();
    $("#pms").querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{m=b.dataset.m;$("#pms").querySelectorAll("[data-m]").forEach(o=>o.classList.toggle("on",o===b));showTo()});
    $("#topf").onsubmit=async e=>{e.preventDefault();if(!m)return;const btn=$("#tsend");btn.disabled=true;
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
    <div><label>${esc(t("wdHow"))}</label><div class="chips">${["instapay","wallet","bank"].map((x,i)=>`<button type="button" class="chip${i?"":" on"}" data-m="${x}">${PAYICON[x]} ${esc(mName(x))}</button>`).join("")}</div></div>
    <div class="paycard" id="wfields"></div>
    <div><label for="wamt">${esc(t("amount"))}</label><input id="wamt" type="number" min="1" step="1" required dir="ltr" style="max-width:220px"></div>
    <div><button class="btn acc" id="wsend" ${S.balance>0?"":"disabled"}>${esc(t("wdSend"))}</button></div></form>
  <h3 style="margin-top:28px">${esc(t("myWds"))}</h3><div class="list">${S.wds.length?S.wds.map(x=>`<div class="item"><div class="row" style="margin:0"><b>${esc(money(x.amount))} · ${esc(mName(x.method))}</b><span class="pill ${x.status==="paid"?"p-ok":x.status==="pending"?"p-wait":"p-no"}">${esc(t("ws_"+x.status))}</span></div><div class="tag">${esc(when(x.created_at))}</div><div class="tag" style="white-space:pre-line">${esc(x.details)}</div></div>`).join(""):`<div class="empty">${esc(t("noHist"))}</div>`}</div>
  <h3 style="margin-top:28px">${esc(t("history"))}</h3><div>${txList()}</div></div></section>`;
  // [key, label, required, type]
  const WF={instapay:[["handle","ipHandleOrPhone",1],["name","accName",1]],
    wallet:[["provider","wProvider",1,"sel"],["number","wNumber",1,"tel"],["name","accName",1]],
    bank:[["bank","bankName",1],["holder","bankHolder",1],["account","bankAccOrIban",1],["branch","branch",0]]};
  const saved=(S.profile?.payout&&typeof S.profile.payout==="object")?S.profile.payout:{};
  let m=saved.last&&WF[saved.last]?saved.last:"instapay";$("#wamt").value=S.balance>0?Math.floor(S.balance):"";
  const drawW=()=>{const sv=saved[m]||{};
    $("#wfields").innerHTML=`<div class="pc-h"><span>${PAYICON[m]}</span><b>${esc(mName(m))}</b></div><div class="two">`+WF[m].map(([k,l,r,ty])=>`<div><label for="w_${k}">${esc(t(l))}${r?"":` <small>(${esc(t("optional"))})</small>`}</label>${ty==="sel"?`<select id="w_${k}">${WALLETS.map(w=>`<option>${esc(w)}</option>`).join("")}</select>`:`<input id="w_${k}" ${r?"required":""} maxlength="80" dir="${k==="name"||k==="holder"||k==="bank"||k==="branch"?"auto":"ltr"}" ${ty==="tel"?'type="tel" inputmode="tel"':""}>`}</div>`).join("")+`</div>`;
    WF[m].forEach(([k])=>{const el=$("#w_"+k);if(sv[k])el.value=sv[k]})};
  drawW();
  $("#wdf").querySelectorAll("[data-m]").forEach(b=>{b.classList.toggle("on",b.dataset.m===m);b.onclick=()=>{m=b.dataset.m;$("#wdf").querySelectorAll("[data-m]").forEach(o=>o.classList.toggle("on",o===b));drawW()}});
  $("#wdf").onsubmit=async e=>{e.preventDefault();const btn=$("#wsend");
    const vals={};WF[m].forEach(([k])=>{vals[k]=$("#w_"+k).value.trim()});
    const details=WF[m].filter(([k])=>vals[k]).map(([k,l])=>t(l)+": "+vals[k]).join("\n").slice(0,300);
    btn.disabled=true;
    try{await q(sb.rpc("request_withdrawal",{p_amount:+$("#wamt").value,p_method:m,p_details:details}));
      try{await q(sb.from("profiles").update({payout:{...saved,[m]:vals,last:m}}).eq("id",uid()))}catch(_){}
      toast(t("wdSent"));await refresh()}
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
  const otherName=teacher?(bk.student_name||""):(bk.tutors?.name||"");
  $("#app").innerHTML=`<div class="classfs" id="classfs">
  <div class="ctop"><div class="ct-l"><b class="ct-t">${esc(t("classH"))}${otherName?` · ${esc(otherName)}`:""}</b><span class="ltimer" id="ltimer" role="timer" aria-live="off"></span></div>
    <div class="ct-r"><div class="seg" id="lay" role="group" aria-label="${esc(t("layL"))}"><button type="button" data-lay="video">📹 ${esc(t("layVideo"))}</button><button type="button" data-lay="board">✎ ${esc(t("layBoard"))}</button><button type="button" data-lay="both">◧ ${esc(t("layBoth"))}</button></div>
    <button type="button" class="btn alt sm" id="fsBtn" title="${esc(t("fsOn"))}" aria-label="${esc(t("fsOn"))}">⛶</button>
    <a class="btn acc sm" href="#bookings" style="text-decoration:none;display:inline-flex;align-items:center">${esc(t("leave"))}</a></div></div>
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
  </div></div>`;
  // true full screen (the Join click allows it right away; the ⛶ button any time)
  const fsEl=document.documentElement;const fsSet=()=>{const on=!!document.fullscreenElement;const b=$("#fsBtn");if(b){b.textContent=on?"🗗":"⛶";b.title=b.ariaLabel=t(on?"fsOff":"fsOn")}};
  const goFs=()=>{try{if(fsEl.requestFullscreen&&!document.fullscreenElement)fsEl.requestFullscreen().catch(()=>{})}catch(e){}};
  $("#fsBtn").onclick=()=>{if(document.fullscreenElement){document.exitFullscreen().catch(()=>{})}else goFs()};
  document.onfullscreenchange=()=>{fsSet();board&&board.redraw()};
  if(navigator.userActivation?.isActive)goFs();fsSet();
  // layout toggle
  let lay="both";try{lay=localStorage.getItem("darsak-lay")||"both"}catch(e){}
  if(!["both","video","board"].includes(lay))lay="both";
  const setLay=v=>{lay=v;$("#cgrid").dataset.lay=v;$("#lay").querySelectorAll("[data-lay]").forEach(b=>{b.classList.toggle("on",b.dataset.lay===v);b.setAttribute("aria-pressed",b.dataset.lay===v)});try{localStorage.setItem("darsak-lay",v)}catch(e){};board&&board.redraw()};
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
  const maxViewH=()=>{const m=parseFloat(getComputedStyle(vp).maxHeight);return Math.max(160,(isFinite(m)?m:vp.clientHeight)-4)};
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
  const live=S.me?.status==="live";const up=S.myUpd;const pend=up&&up.status==="pending"?up:null;
  const m=pend?{...S.me,...pend.data}:S.me;
  if(!tf)tf={subs:[...(m?.subjects||[])],slots:[...(m?.slots||[])],langs:m?.languages?.length?[...m.languages]:["ar"],photo:m?.photo_url||S.profile?.avatar_url||null,video:m?.video_url||null};
  $("#app").innerHTML=`<section class="band"><div class="wrap"><h2>${esc(t("tH"))}</h2><p class="tag" style="font-size:15px;margin:-6px 0 18px">${esc(t("tSub"))}</p>
  ${S.me?`<p>${esc(t("yourStatus"))}: <span class="pill ${S.me.status==="live"?"p-ok":S.me.status==="pending"?"p-wait":"p-no"}">${esc(t("ps_"+S.me.status))}</span> · <a href="#account">${esc(t("chPass"))}</a></p>`:""}
  ${pend?`<div class="notice wait"><b>⏳ ${esc(t("updWaitH"))}</b><div>${esc(t("updWait"))} (${esc(when(pend.created_at))})</div><button type="button" class="btn alt sm" id="updW" style="margin-top:8px">${esc(t("updWithdraw"))}</button></div>`
   :live?`<div class="notice">${esc(t("liveNote"))}</div>`:""}
  ${up&&up.status==="rejected"&&!pend?`<div class="notice no"><b>${esc(t("updRejH"))}</b>${up.note?`<div>${esc(t("adminNote"))}: ${esc(up.note)}</div>`:""}</div>`:""}
  ${up&&up.status==="approved"&&!pend&&Date.now()-Date.parse(up.reviewed_at||0)<7*864e5?`<div class="notice ok">✓ ${esc(t("updOk"))}</div>`:""}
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
  <div><button class="btn acc" id="tsave">${esc(t(live?(pend?"updResend":"updSend"):"submit"))}</button></div></form></div></section>`;
  if($("#updW"))$("#updW").onclick=async e=>{const b=e.target;if(!confirmTap(b))return;b.disabled=true;try{await q(sb.rpc("withdraw_tutor_update"));tf=null;toast(t("saved"));await refresh()}catch(err){fail(err);b.disabled=false}};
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
      const data={photo_url:tf.photo,video_url:tf.video,name:$("#tn").value.trim(),country:$("#tc").value,headline:$("#th").value.trim(),bio:$("#tb").value.trim(),subjects:[...tf.subs],languages:[...tf.langs],price:Math.max(1,+$("#tp").value||100),slots:[...tf.slots]};
      if(live){await q(sb.rpc("request_tutor_update",{p:data}));toast(t("updSent"))}
      else{await q(sb.from("tutors").upsert({id:uid(),...data}));toast(t("tDone"))}
      tf=null;await refresh();
    }catch(err){fail(err);btn.disabled=false}};
}

// ---------- Admin ----------
const nm=id=>S.names?.[id]?.full_name||"";
const wa=id=>S.names?.[id]?.whatsapp||"";
const adminRun=async(btn,fn)=>{btn.disabled=true;try{await fn();toast(t("saved"));await refresh()}catch(e){fail(e);btn.disabled=false}};
const UPDF=[["photo_url","photo"],["video_url","videoShort"],["name","fullName"],["country","country"],["headline","headline"],["price","priceL"],["subjects","subs"],["languages","lg"],["slots","slotsL"],["bio","bio"]];
function updVal(k,v){if(v==null)return "—";
  if(k==="photo_url")return okPub(v)?`<img class="av lg pic" src="${esc(v)}" alt="">`:"—";
  if(k==="video_url")return okPub(v)?`<video class="intro sm" controls preload="metadata" playsinline src="${esc(v)}"></video>`:"—";
  if(k==="subjects")return esc((v||[]).map(subName).join(" · "));if(k==="languages")return esc((v||[]).map(lgName).join(" · "));
  if(k==="slots")return esc((v||[]).map(slotName).join("، "));if(k==="price")return esc(money(v));
  return `<span style="white-space:pre-line">${esc(v)}</span>`}
function updItem(u){const cur=S.tutors.find(x=>x.id===u.tutor_id)||{};const d=u.data||{};
  const norm=(k,v)=>Array.isArray(v)?JSON.stringify([...v].sort()):k==="price"?String(+v):String(v??"");
  const ch=UPDF.filter(([k])=>norm(k,cur[k])!==norm(k,d[k]));
  return `<div class="item"><div class="row" style="margin:0"><div class="who">${avatarHtml(cur.photo_url,cur.name,u.tutor_id)}<div><b>${esc(cur.name||d.name||"")}</b><span>${esc(when(u.created_at))}</span></div></div>
   <div style="display:flex;gap:6px"><button class="btn sm" data-upd="${esc(String(u.id))}" data-ok="1">${esc(t("approve"))}</button><button class="btn alt sm" data-upd="${esc(String(u.id))}" data-ok="0">${esc(t("reject"))}</button></div></div>
   ${ch.length?`<table class="diff"><thead><tr><th>${esc(t("field"))}</th><th>${esc(t("before"))}</th><th>${esc(t("after"))}</th></tr></thead><tbody>${ch.map(([k,l])=>`<tr><td>${esc(t(l))}</td><td class="old">${updVal(k,cur[k])}</td><td class="new">${updVal(k,d[k])}</td></tr>`).join("")}</tbody></table>`:`<div class="tag">${esc(t("noChanges"))}</div>`}
   <div><input data-unote="${esc(String(u.id))}" maxlength="300" placeholder="${esc(t("notePh"))}"></div></div>`}
function renderAdmin(){
  if(!isAdmin()){$("#app").innerHTML=`<section class="band"><div class="wrap"><div class="empty">${esc(t("notAdmin"))}</div></div></section>`;return}
  $("#app").innerHTML=`<section class="band"><div class="wrap"><h2>${esc(t("aH"))}</h2>
  <div class="stats" style="grid-template-columns:repeat(4,minmax(0,1fr))"><div class="stat"><b>${S.tutors.length}</b>${esc(t("live"))}</div><div class="stat"><b>${S.pending.length}</b>${esc(t("pend"))}</div><a class="stat" href="#money" style="text-decoration:none;color:inherit"><b>${S.aTop.length}</b>${esc(t("pTop"))}</a><a class="stat" href="#money" style="text-decoration:none;color:inherit"><b>${S.aWd.length}</b>${esc(t("pWd"))}</a></div>

  ${S.aUpd.length?`<h3>${esc(t("updH"))} <span class="badge">${S.aUpd.length}</span></h3><div class="list" style="margin-bottom:24px">${S.aUpd.map(updItem).join("")}</div>`:""}
  <h3>${esc(t("pendH"))}</h3><div class="list" style="margin-bottom:24px">${S.pending.length?S.pending.map(x=>`<div class="item"><div class="who">${avatarHtml(x.photo_url,x.name,x.id)}<span class="tag">${okPub(x.photo_url)?"":esc(t("noPhoto"))} ${okPub(x.video_url)?"":esc(t("noVideo"))}</span></div>${okPub(x.video_url)?`<video class="intro sm" controls preload="metadata" playsinline src="${esc(x.video_url)}"></video>`:""}<div class="row" style="margin:0"><b>${esc(x.name)} · ${esc(x.country)} · ${esc(money(x.price))}</b><div style="display:flex;gap:6px"><button class="btn sm" data-ts="live" data-id="${esc(x.id)}">${esc(t("approve"))}</button><button class="btn alt sm" data-ts="rejected" data-id="${esc(x.id)}">${esc(t("reject"))}</button></div></div><div>${esc(x.headline)}</div><div class="tag">${x.subjects.map(subName).map(esc).join(" · ")} — ${x.slots.map(slotName).map(esc).join(", ")}</div><div class="tag" style="white-space:pre-line">${esc(x.bio)}</div></div>`).join(""):`<div class="empty">${esc(t("noPend"))}</div>`}</div>

  <h3>${esc(t("teachersH"))}</h3><div class="list" style="margin-bottom:24px">${S.tutors.length?[...S.tutors].sort((a,b)=>doneN(b.id)-doneN(a.id)).map(x=>`<div class="item"><div class="row" style="margin:0"><div class="who">${avatarHtml(x.photo_url,x.name,x.id)}<div><b>${esc(x.name)}</b><span>${esc(x.country)} · ${esc(money(x.price))}</span></div></div><div class="stat mini"><b>${esc(String(doneN(x.id)))}</b>${esc(t("lessonsDone"))}</div></div></div>`).join(""):`<div class="empty">${esc(t("noTeachers"))}</div>`}</div>
  <h3>${esc(t("allBk"))}</h3><div class="list" style="margin-bottom:24px">${S.bookings.length?S.bookings.map(b=>`<div class="item"><div class="row" style="margin:0"><b>${b.lesson_at?esc(when(b.lesson_at)):esc(slotName(b.slot))} · ${esc(b.tutors?.name||"")} · ${esc(nm(b.student_id)||b.student_name)}</b>${pill(b.status)}</div>
  <div class="tag">${b.amount_egp?esc(money(b.amount_egp))+" · ":""}WhatsApp: <span dir="ltr">${esc(wa(b.student_id))}</span>${b.note?" — "+esc(b.note):""}</div>
  ${b.status==="paid"?`<div class="row" style="justify-content:flex-start"><button class="btn sm" data-done="${esc(b.id)}">${esc(t("completeNow"))}</button><button class="btn alt sm" data-cancel="${esc(b.id)}">${esc(t("cancelRefund"))}</button></div>
  <div class="adm"><div><label class="tag">${esc(t("meet"))}</label><input data-f="meet" data-b="${esc(b.id)}" dir="ltr" placeholder="https://meet.google.com/…"></div><div style="align-self:end"><button class="btn alt sm" data-save="${esc(b.id)}">${esc(t("save"))}</button></div></div>`:""}</div>`).join(""):`<div class="empty">${esc(t("noBk"))}</div>`}</div></div></section>`;
  S.bookings.forEach(b=>{const m=document.querySelector(`input[data-f=meet][data-b="${CSS.escape(b.id)}"]`);if(m)m.value=b.meet_link||""});
  $("#app").querySelectorAll("[data-done]").forEach(btn=>btn.onclick=()=>{if(!confirmTap(btn))return;adminRun(btn,()=>q(sb.rpc("admin_complete_booking",{p_id:btn.dataset.done})))});
  $("#app").querySelectorAll("[data-cancel]").forEach(btn=>btn.onclick=()=>{if(!confirmTap(btn))return;adminRun(btn,()=>q(sb.rpc("admin_cancel_booking",{p_id:btn.dataset.cancel})))});
  $("#app").querySelectorAll("[data-upd]").forEach(btn=>btn.onclick=()=>{if(!confirmTap(btn))return;const id=+btn.dataset.upd;const note=(document.querySelector(`[data-unote="${id}"]`)?.value||"").trim();
    adminRun(btn,()=>q(sb.rpc("admin_review_tutor_update",{p_id:id,p_approve:btn.dataset.ok==="1",p_note:note})))});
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

  <h3>${esc(t("topReqH"))}</h3><div class="list" style="margin-bottom:24px">${S.aTop.length?S.aTop.map(x=>`<div class="item"><div class="row" style="margin:0"><b>${esc(money(x.amount))} · ${esc(mName(x.method))} · ${esc(nm(x.user_id))}</b><div style="display:flex;gap:6px"><button class="btn sm" data-top="${esc(x.id)}" data-ok="1">${esc(t("approve"))}</button><button class="btn alt sm" data-top="${esc(x.id)}" data-ok="0">${esc(t("reject"))}</button></div></div><div class="tag">${esc(t("ref"))}: <b dir="ltr">${esc(x.reference)}</b> · ${esc(when(x.created_at))} · WhatsApp: <span dir="ltr">${esc(wa(x.user_id))}</span></div><div class="tag">${esc(t("checkFirst"))}</div></div>`).join(""):`<div class="empty">${esc(t("noPend"))}</div>`}</div>

  <h3>${esc(t("wdReqH"))}</h3><div class="list" style="margin-bottom:24px">${S.aWd.length?S.aWd.map(x=>`<div class="item"><div class="row" style="margin:0"><b>${esc(money(x.amount))} · ${esc(mName(x.method))} · ${esc(nm(x.user_id))}</b><div style="display:flex;gap:6px"><button class="btn sm" data-wd="${esc(x.id)}" data-ok="1">${esc(t("markSent"))}</button><button class="btn alt sm" data-wd="${esc(x.id)}" data-ok="0">${esc(t("reject"))}</button></div></div><div class="tag">${esc(when(x.created_at))} · WhatsApp: <span dir="ltr">${esc(wa(x.user_id))}</span></div><div class="paycard sm"><div class="pc-h"><span>${PAYICON[x.method]||""}</span><b>${esc(t("payTo"))}</b></div><div style="white-space:pre-line">${esc(x.details)}</div></div><div class="tag">${esc(t("sendFirst"))}</div></div>`).join(""):`<div class="empty">${esc(t("noPend"))}</div>`}</div>

  <h3>${esc(t("setH"))}</h3>
  <p class="tag" style="margin-top:-6px">${esc(t("setHelp"))}</p>
  <form class="f" id="sf">${["instapay","wallet","bank"].map(mm=>`<fieldset class="paycard"><legend><span>${PAYICON[mm]}</span> ${esc(mName(mm))}</legend><div class="two">${PAYF[mm].map(([k,l])=>`<div><label for="s_${k}">${esc(t(l))}</label>${k==="wallet_provider"?`<select id="s_${k}"><option value=""></option>${WALLETS.map(w=>`<option>${esc(w)}</option>`).join("")}</select>`:`<input id="s_${k}" maxlength="${k==="bank_note"?200:80}" dir="${/name|holder|branch|note/.test(k)?"auto":"ltr"}" placeholder="${esc(t(l+"Ph")!==l+"Ph"?t(l+"Ph"):"")}">`}</div>`).join("")}</div></fieldset>`).join("")}
  <div><label for="s_pay_note">${esc(t("payNote"))}</label><textarea id="s_pay_note" maxlength="300" placeholder="${esc(t("payNotePh"))}"></textarea></div>
  <div><label for="scomm">${esc(t("comm"))}</label><input id="scomm" type="number" min="0" max="99" step="1" dir="ltr" style="max-width:140px"></div>
  <div><button class="btn sm" id="ssave">${esc(t("saveSet"))}</button></div></form></div></section>`;
  const pi0=payInfo();const KEYS=[...PAYF.instapay,...PAYF.wallet,...PAYF.bank].map(x=>x[0]).concat(["pay_note"]);
  KEYS.forEach(k=>{const el=$("#s_"+k);if(el)el.value=pi0[k]||""});$("#scomm").value=st.commission_pct??0;
  $("#sf").onsubmit=e=>{e.preventDefault();const c=Math.min(99,Math.max(0,+$("#scomm").value||0));
    const pi={};KEYS.forEach(k=>{const v=($("#s_"+k)?.value||"").trim();if(v)pi[k]=v});
    const legacyBank=PAYF.bank.filter(([k])=>pi[k]).map(([k,l])=>t(l)+": "+pi[k]).join("\n");
    adminRun($("#ssave"),()=>q(sb.from("settings").update({pay_info:pi,instapay_address:pi.instapay_handle||pi.instapay_phone||"",bank_details:legacyBank,commission_pct:c}).eq("id",1)))};
  $("#app").querySelectorAll("[data-top]").forEach(btn=>btn.onclick=()=>{if(!confirmTap(btn))return;adminRun(btn,()=>q(sb.rpc("admin_review_topup",{p_id:btn.dataset.top,p_approve:btn.dataset.ok==="1"})))});
  $("#app").querySelectorAll("[data-wd]").forEach(btn=>btn.onclick=()=>{if(!confirmTap(btn))return;adminRun(btn,()=>q(sb.rpc("admin_review_withdrawal",{p_id:btn.dataset.wd,p_paid:btn.dataset.ok==="1"})))});
}

// ---------- Teacher insights ----------
const VID=(()=>{try{let v=localStorage.getItem("darsak-vid");if(!v){v=Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem("darsak-vid",v)}return v}catch(e){return "x"+Math.random().toString(36).slice(2)}})();
const seenImp=new Set();let impT=null,impQ=[];
function logEvents(kind,ids){if(!sb||!ids||!ids.length)return;try{sb.rpc("log_tutor_events",{p_kind:kind,p_ids:ids,p_visitor:VID}).then(()=>{},()=>{})}catch(e){}}
function logImpressions(ids){ids.forEach(id=>{if(!seenImp.has(id)&&id!==uid()){seenImp.add(id);impQ.push(id)}});clearTimeout(impT);impT=setTimeout(()=>{const q2=impQ.splice(0,60);if(q2.length)logEvents("impression",q2)},1500)}
const nf=(n,o)=>Number(n||0).toLocaleString(lang==="ar"?"ar-EG":"en-US",o||{maximumFractionDigits:1});
const compact=n=>Number(n||0).toLocaleString(lang==="ar"?"ar-EG":"en-US",{notation:"compact",maximumFractionDigits:1});
const pct=(a,b)=>b>0?a/b*100:null;
const DAYMS=864e5;
function vizTip(html,x,y){let el=$("#vizTip");if(!el){el=document.createElement("div");el.id="vizTip";el.className="viztip";el.setAttribute("role","tooltip");document.body.appendChild(el)}
  if(html==null){el.hidden=true;return}el.innerHTML=html;el.hidden=false;const r=el.getBoundingClientRect();
  let L2=x+14,T2=y-r.height-12;if(L2+r.width>innerWidth-8)L2=x-r.width-14;if(L2<8)L2=8;if(T2<8)T2=y+18;el.style.left=L2+"px";el.style.top=T2+"px"}
const niceMax=v=>{if(v<=0)return 1;const p=Math.pow(10,Math.floor(Math.log10(v)));const f=v/p;return (f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*p};
// bars over time: rows=[{label,full,v}], o={fmt,h,unit}
function barChart(box,rows,o={}){
  const W=Math.max(260,Math.floor(box.clientWidth||600)),H=o.h||230,pl=52,pr=10,pt=14,pb=28,iw=W-pl-pr,ih=H-pt-pb;
  const raw=Math.max(0,...rows.map(r=>r.v));const mx=o.int?Math.max(4,Math.ceil(raw/4)*4):niceMax(raw),n=rows.length,slot=iw/Math.max(1,n),bw=Math.max(3,Math.min(34,slot-2));
  const y=v=>pt+ih-(v/mx)*ih,fmt=o.fmt||(v=>nf(v));
  let g="";for(let i=0;i<=4;i++){const v=mx*i/4,yy=y(v);g+=`<line x1="${pl}" x2="${W-pr}" y1="${yy}" y2="${yy}" class="${i?"vg":"vb"}"/><text x="${pl-8}" y="${yy+4}" class="vt" text-anchor="end">${esc(o.axis?o.axis(v):compact(v))}</text>`}
  const every=Math.max(1,Math.ceil(n/Math.max(1,Math.floor(iw/58))));
  let bars="",labs="",hits="";
  rows.forEach((r,i)=>{const x=pl+i*slot+(slot-bw)/2,top=y(r.v),h=pt+ih-top,rr=Math.min(4,bw/2,h);
    if(r.v>0)bars+=`<path data-i="${i}" class="vbar" d="M${x},${pt+ih} V${top+rr} Q${x},${top} ${x+rr},${top} H${x+bw-rr} Q${x+bw},${top} ${x+bw},${top+rr} V${pt+ih} Z"/>`;
    if(i%every===0||i===n-1&&n<=14)labs+=`<text x="${x+bw/2}" y="${H-8}" class="vt" text-anchor="middle">${esc(r.label)}</text>`;
    hits+=`<rect class="vhit" data-i="${i}" x="${pl+i*slot}" y="${pt}" width="${slot}" height="${ih}"/>`});
  const last=rows.length?rows.reduce((a,r,i)=>r.v>0?i:a,-1):-1;
  const lab=last>=0&&o.directLast?`<text x="${pl+last*slot+slot/2}" y="${y(rows[last].v)-6}" class="vt vstrong" text-anchor="middle">${esc(fmt(rows[last].v))}</text>`:"";
  box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="${esc(o.title||"")}">${g}${bars}${lab}${labs}${hits}</svg>`;
  const svg=box.querySelector("svg");
  const show=(e,i)=>{svg.querySelectorAll(".vbar").forEach(b=>b.classList.toggle("dim",+b.dataset.i!==i));const r=rows[i];
    vizTip(`<b>${esc(r.full||r.label)}</b><div class="tv"><i class="sw1"></i>${esc(o.name||"")}<b>${esc(fmt(r.v))}</b></div>${r.extra?`<div class="tx">${esc(r.extra)}</div>`:""}`,e.clientX,e.clientY)};
  svg.querySelectorAll(".vhit").forEach(h=>{h.onpointermove=e=>show(e,+h.dataset.i);h.onpointerdown=e=>show(e,+h.dataset.i)});
  svg.onpointerleave=()=>{svg.querySelectorAll(".vbar").forEach(b=>b.classList.remove("dim"));vizTip(null)};
}
function spark(vals){if(!vals.length)return "";const W=120,H=32,mx=Math.max(1,...vals),st=W/Math.max(1,vals.length-1);
  const pts=vals.map((v,i)=>[i*st,H-3-(v/mx)*(H-6)]);const d=pts.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+","+p[1].toFixed(1)).join("");
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${d} L${W},${H} L0,${H} Z" class="sp-a"/><path d="${d}" class="sp-l"/></svg>`}
function ring(p,label,sub){const r=44,c=2*Math.PI*r,v=Math.max(0,Math.min(1,p||0));
  return `<div class="ring"><svg viewBox="0 0 110 110" aria-hidden="true"><circle cx="55" cy="55" r="${r}" class="rg-bg"/><circle cx="55" cy="55" r="${r}" class="rg-fg" stroke-dasharray="${(c*v).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 55 55)"/></svg><div class="rg-t"><b>${esc(label)}</b>${sub?`<small>${esc(sub)}</small>`:""}</div></div>`}
let insRange="90",insStats=null,insTx=null,insMsgs=null,insFor=null;
const RANGES=[["30","r30"],["90","r90"],["365","r365"],["all","rAll"]];
async function renderInsights(){
  if(!uid()){location.hash="login";return}
  if(!isTutor()){location.hash=home();return}
  if(!S.me){$("#app").innerHTML=`<section class="band"><div class="wrap"><div class="empty">${esc(t("insNoProfile"))} <a href="#teach">${esc(t("profile"))}</a></div></div></section>`;return}
  $("#app").innerHTML=`<section class="band ins"><div class="wrap"><div class="spin">${esc(t("loading"))}</div></div></section>`;
  if(insFor!==uid()){insStats=insTx=insMsgs=null;insFor=uid()}
  try{
    const from=new Date(Date.now()-800*DAYMS);
    const [st,tx,ms]=await Promise.all([
      insStats?Promise.resolve(insStats):sb.rpc("my_tutor_stats",{p_from:ymd(from)}).then(r=>r.data||[],()=>[]),
      insTx?Promise.resolve(insTx):q(sb.from("wallet_tx").select("amount,kind,created_at").eq("user_id",uid()).eq("kind","lesson_earning").order("created_at",{ascending:true}).limit(5000)).catch(()=>[]),
      insMsgs?Promise.resolve(insMsgs):q(sb.from("messages").select("sender_id,recipient_id,created_at").order("created_at",{ascending:true}).limit(5000)).catch(()=>[])]);
    insStats=st;insTx=tx;insMsgs=ms;
  }catch(e){fail(e)}
  if(view()!=="insights")return;
  drawInsights();
}
function drawInsights(){
  const me=uid(),now=Date.now(),comm=Number(S.settings?.commission_pct||0);
  const bk=(S.bookings||[]).filter(b=>b.tutor_id===me);
  const atOf=b=>Date.parse(b.lesson_at||b.created_at);
  const firstAct=Math.min(now,...bk.map(atOf).filter(x=>!isNaN(x)),...(insTx||[]).map(x=>Date.parse(x.created_at)));
  const days=insRange==="all"?Math.max(30,Math.ceil((now-firstAct)/DAYMS)+1):+insRange;
  const start=now-days*DAYMS,pStart=start-days*DAYMS;
  const inR=(ts,a,b)=>ts>=a&&ts<b;
  const done=bk.filter(b=>b.status==="completed"),upc=bk.filter(b=>b.status==="paid"&&atOf(b)>now-60*60000);
  const M=(a,b)=>{const d=done.filter(x=>inR(atOf(x),a,b));const made=bk.filter(x=>inR(Date.parse(x.created_at),a,b));
    const ev=(insStats||[]).filter(r=>inR(Date.parse(r.day+"T12:00:00"),a,b));
    return{earn:(insTx||[]).filter(x=>inR(Date.parse(x.created_at),a,b)).reduce((s,x)=>s+Number(x.amount),0),lessons:d.length,hours:d.length*LESSON_MIN/60,
      students:new Set(d.map(x=>x.student_id)).size,booked:made.filter(x=>x.status!=="cancelled").length,cancelled:made.filter(x=>x.status==="cancelled").length,
      views:ev.reduce((s,r)=>s+(+r.views||0),0),imps:ev.reduce((s,r)=>s+(+r.impressions||0),0)}};
  const cur=M(start,now+DAYMS),prev=insRange==="all"?null:M(pStart,start);
  // first lesson per student (to count new students)
  const firstBy={};bk.filter(b=>b.status!=="cancelled").forEach(b=>{const ts=Date.parse(b.created_at);if(!(b.student_id in firstBy)||ts<firstBy[b.student_id])firstBy[b.student_id]=ts});
  const newStu=Object.values(firstBy).filter(ts=>inR(ts,start,now+DAYMS)).length;
  const perStu={};done.forEach(b=>{const s=perStu[b.student_id]||(perStu[b.student_id]={id:b.student_id,name:b.student_name||"",n:0,paid:0,last:0});s.n++;s.paid+=Number(b.amount_egp||0)*(100-comm)/100;s.last=Math.max(s.last,atOf(b))});
  const stuList=Object.values(perStu).sort((a,b)=>b.n-a.n||b.last-a.last);
  const returning=stuList.filter(s=>s.n>=2).length,retRate=pct(returning,stuList.length);
  // buckets
  const mode=days<=31?"d":days<=120?"w":"m";const buckets=[];
  if(mode==="d"){for(let i=days-1;i>=0;i--){const d0=new Date(now-i*DAYMS);d0.setHours(0,0,0,0);buckets.push({a:+d0,b:+d0+DAYMS,label:d0.toLocaleDateString(lang==="ar"?"ar-EG":"en-GB",{day:"numeric"}),full:d0.toLocaleDateString(lang==="ar"?"ar-EG":"en-GB",{weekday:"short",day:"numeric",month:"short"})})}}
  else if(mode==="w"){const wks=Math.ceil(days/7);for(let i=wks-1;i>=0;i--){const b0=now+DAYMS-i*7*DAYMS,a0=b0-7*DAYMS;const da=new Date(a0);buckets.push({a:a0,b:b0,label:da.toLocaleDateString(lang==="ar"?"ar-EG":"en-GB",{day:"numeric",month:"short"}),full:t("weekOf")+" "+da.toLocaleDateString(lang==="ar"?"ar-EG":"en-GB",{day:"numeric",month:"long"})})}}
  else{const n0=new Date(now);const months=Math.min(36,Math.max(12,Math.ceil(days/30.4)));for(let i=months-1;i>=0;i--){const a0=new Date(n0.getFullYear(),n0.getMonth()-i,1),b0=new Date(n0.getFullYear(),n0.getMonth()-i+1,1);
    buckets.push({a:+a0,b:+b0,label:a0.toLocaleDateString(lang==="ar"?"ar-EG":"en-GB",{month:"short"}),full:a0.toLocaleDateString(lang==="ar"?"ar-EG":"en-GB",{month:"long",year:"numeric"})})}}
  const earnRows=buckets.map(k=>{const v=(insTx||[]).filter(x=>inR(Date.parse(x.created_at),k.a,k.b)).reduce((s,x)=>s+Number(x.amount),0);const n=done.filter(x=>inR(atOf(x),k.a,k.b)).length;return{...k,v,extra:n?nf(n)+" "+t(n===1?"lessonOne":"lessonsWord"):""}});
  const lesRows=buckets.map(k=>({...k,v:done.filter(x=>inR(atOf(x),k.a,k.b)).length}));
  const viewRows=buckets.map(k=>({...k,v:(insStats||[]).filter(r=>inR(Date.parse(r.day+"T12:00:00"),k.a,k.b)).reduce((s,r)=>s+(+r.views||0),0)}));
  // messages: response time to student turns
  const ms=insMsgs||[];const byOther={};ms.forEach(m=>{const o=m.sender_id===me?m.recipient_id:m.sender_id;(byOther[o]=byOther[o]||[]).push(m)});
  const waits=[];let unanswered=0;
  Object.values(byOther).forEach(list=>{for(let i=0;i<list.length;i++){const m=list[i];if(m.sender_id===me)continue;if(i>0&&list[i-1].sender_id!==me)continue;const ts=Date.parse(m.created_at);if(!inR(ts,start,now+DAYMS))continue;
    const rep=list.slice(i+1).find(x=>x.sender_id===me);if(rep)waits.push(Date.parse(rep.created_at)-ts);else unanswered++}});
  waits.sort((a,b)=>a-b);const med=waits.length?waits[Math.floor(waits.length/2)]:null;const answered=pct(waits.length,waits.length+unanswered);
  const newChats=Object.values(byOther).filter(list=>{const f=list[0];return f&&f.sender_id!==me&&inR(Date.parse(f.created_at),start,now+DAYMS)}).length;
  const durTxt=ms0=>{if(ms0==null)return "—";const m=ms0/60000;return m<60?nf(Math.max(1,Math.round(m)))+" "+t("minShort"):m<1440?nf(m/60,{maximumFractionDigits:1})+" "+t("hrShort"):nf(m/1440,{maximumFractionDigits:1})+" "+t("dayShort")};
  // heatmap all-time
  const heat={};bk.filter(b=>b.status!=="cancelled").forEach(b=>{heat[b.slot]=(heat[b.slot]||0)+1});
  const offered=new Set(S.me.slots||[]);const hmax=Math.max(1,...Object.values(heat));
  const topSlot=Object.entries(heat).sort((a,b)=>b[1]-a[1])[0];
  const dayTot=DAYS[lang].map((_,i)=>HOURS.reduce((s,h)=>s+(heat[i+"-"+h]||0),0));const topDay=dayTot.indexOf(Math.max(...dayTot));
  // weekly occupancy: booked upcoming in next 7 days vs offered slots
  const next7=bk.filter(b=>b.status==="paid"&&atOf(b)>now&&atOf(b)<now+7*DAYMS).length;const occ=pct(next7,offered.size);
  // market
  const mySubs=new Set(S.me.subjects||[]);const peers=(S.tutors||[]).filter(x=>x.id!==me&&(x.subjects||[]).some(s=>mySubs.has(s))).map(x=>+x.price).filter(v=>v>0).sort((a,b)=>a-b);
  const qtl=p=>peers.length?peers[Math.min(peers.length-1,Math.floor(p*(peers.length-1)+0.5))]:null;
  // profile strength
  const tm=S.me;const checks=[
    [okPub(tm.photo_url),"chkPhoto",15],[okPub(tm.video_url),"chkVideo",20],[(tm.headline||"").trim().length>=25,"chkHeadline",10],
    [(tm.bio||"").trim().length>=300,"chkBio",15],[(tm.slots||[]).length>=10,"chkSlots",15],[(tm.languages||[]).length>=2,"chkLangs",5],
    [(tm.subjects||[]).length>=2,"chkSubs",5],[!!(S.profile?.whatsapp||"").trim(),"chkWa",5],[med!=null&&med<=3*3600e3,"chkFast",10]];
  const score=Math.round(checks.reduce((s,c)=>s+(c[0]?c[2]:0),0)/checks.reduce((s,c)=>s+c[2],0)*100);
  // goal
  const gKey="darsak-goal-"+me;let goal=0;try{goal=+localStorage.getItem(gKey)||0}catch(e){}
  const mStart=new Date();mStart.setDate(1);mStart.setHours(0,0,0,0);const mEnd=new Date(mStart.getFullYear(),mStart.getMonth()+1,1);
  const monthEarn=(insTx||[]).filter(x=>inR(Date.parse(x.created_at),+mStart,+mEnd)).reduce((s,x)=>s+Number(x.amount),0);
  const monthBooked=bk.filter(b=>b.status==="paid"&&inR(atOf(b),+mStart,+mEnd)).reduce((s,b)=>s+Number(b.amount_egp||0)*(100-comm)/100,0);
  const upcomingEarn=upc.reduce((s,b)=>s+Number(b.amount_egp||0)*(100-comm)/100,0);
  // milestones
  const allDone=done.length,allHours=allDone*LESSON_MIN/60;
  const MS=[[allDone>=1,"msFirst","🎉",Math.min(1,allDone/1)],[allDone>=10,"ms10","🔟",Math.min(1,allDone/10)],[allDone>=50,"ms50","🏅",Math.min(1,allDone/50)],
    [allHours>=100,"ms100h","⏱",Math.min(1,allHours/100)],[returning>=5,"msLoyal","💚",Math.min(1,returning/5)],[med!=null&&med<=3600e3,"msFast","⚡",med==null?0:Math.min(1,3600e3/med)]];
  // next lesson
  const nxt=upc.filter(b=>atOf(b)>now-10*60000).sort((a,b)=>atOf(a)-atOf(b))[0];
  const delta=(c,p,inv)=>{if(p==null)return "";if(!p&&!c)return `<span class="dl flat">— ${esc(t("noChange"))}</span>`;if(!p)return `<span class="dl up">▲ ${esc(t("newL"))}</span>`;
    const d=(c-p)/p*100;if(Math.abs(d)<0.5)return `<span class="dl flat">● ${esc(t("noChange"))}</span>`;const good=inv?d<0:d>0;
    return `<span class="dl ${good?"up":"down"}" title="${esc(t("vsPrev"))}">${d>0?"▲":"▼"} ${nf(Math.abs(d),{maximumFractionDigits:0})}%</span>`};
  const kpi=(icon,label,val,dl,sp,hint)=>`<div class="kpi"><div class="kpi-h"><span class="ki">${icon}</span>${esc(label)}</div><div class="kpi-v">${val}</div><div class="kpi-f">${dl||""}${hint?`<span class="kh">${esc(hint)}</span>`:""}</div>${sp||""}</div>`;
  const conv=pct(cur.booked,cur.views);
  const hr=new Date().getHours();const greet=t(hr<12?"gMorning":hr<18?"gAfternoon":"gEvening");
  const first=(S.me.name||S.profile?.full_name||"").split(/\s+/)[0];
  const headline=insRange==="all"?t("insSumAll").replace("{e}",money(cur.earn)).replace("{l}",nf(cur.lessons)):
    t("insSum").replace("{e}",money(cur.earn)).replace("{l}",nf(cur.lessons)).replace("{p}",t("rWord"+insRange));
  const trend=prev&&prev.earn>0?((cur.earn-prev.earn)/prev.earn*100):null;
  $("#app").innerHTML=`<section class="band ins"><div class="wrap">
  <div class="ins-hero"><div><div class="ih-k">📊 ${esc(t("insightsNav"))}</div><h2>${esc(greet)}${first?(lang==="ar"?"، ":", ")+esc(first):""} 👋</h2><p>${esc(headline)}${trend!=null?` <b class="${trend>=0?"tup":"tdown"}">${trend>=0?"▲":"▼"} ${nf(Math.abs(trend),{maximumFractionDigits:0})}% ${esc(t("vsPrevShort"))}</b>`:""}</p></div>
    <div class="seg ins-range" role="group" aria-label="${esc(t("period"))}">${RANGES.map(([k,l])=>`<button type="button" data-r="${k}" class="${k===insRange?"on":""}" aria-pressed="${k===insRange}">${esc(t(l))}</button>`).join("")}</div></div>

  <div class="kpis">
    ${kpi("💰",t("kEarn"),esc(money(cur.earn)),delta(cur.earn,prev?.earn),spark(earnRows.map(r=>r.v)))}
    ${kpi("🎓",t("kLessons"),esc(nf(cur.lessons)),delta(cur.lessons,prev?.lessons),spark(lesRows.map(r=>r.v)),nf(cur.hours,{maximumFractionDigits:1})+" "+t("hoursWord"))}
    ${kpi("👥",t("kStudents"),esc(nf(cur.students)),delta(cur.students,prev?.students),"",nf(newStu)+" "+t("newWord"))}
    ${kpi("👀",t("kViews"),esc(nf(cur.views)),delta(cur.views,prev?.views),spark(viewRows.map(r=>r.v)),nf(cur.imps)+" "+t("inSearch"))}
    ${kpi("🎯",t("kConv"),conv==null?"—":esc(nf(conv,{maximumFractionDigits:1}))+"%","",
      "",t("kConvHint"))}
    ${kpi("💬",t("kReply"),esc(durTxt(med)),"","",answered==null?t("noChatsYet"):nf(answered,{maximumFractionDigits:0})+"% "+t("answeredWord"))}
  </div>

  <div class="ins-grid">
    <div class="icard span8"><div class="ic-h"><div><h3>${esc(t("earnH"))}</h3><p>${esc(t("earnSub"))}</p></div><div class="ic-n"><b>${esc(money(cur.earn))}</b><small>${esc(t("rWord"+insRange)||"")}</small></div></div>
      <div class="chart" id="chEarn" dir="ltr"></div>
      <details class="tbl"><summary>${esc(t("asTable"))}</summary><table><thead><tr><th>${esc(t("periodCol"))}</th><th>${esc(t("kEarn"))}</th><th>${esc(t("kLessons"))}</th></tr></thead><tbody>${earnRows.filter(r=>r.v||lesRows.find(x=>x.a===r.a).v).map(r=>`<tr><td>${esc(r.full)}</td><td>${esc(money(r.v))}</td><td>${esc(nf(lesRows.find(x=>x.a===r.a).v))}</td></tr>`).join("")||`<tr><td colspan="3">${esc(t("noHist"))}</td></tr>`}</tbody></table></details></div>

    <div class="icard span4 goal"><div class="ic-h"><div><h3>${esc(t("goalH"))}</h3><p>${esc(mStart.toLocaleDateString(lang==="ar"?"ar-EG":"en-GB",{month:"long",year:"numeric"}))}</p></div></div>
      ${goal>0?ring(monthEarn/goal,nf(Math.min(999,monthEarn/goal*100),{maximumFractionDigits:0})+"%",money(monthEarn)+" / "+money(goal)):ring(0,"🎯",t("goalSet"))}
      <div class="goal-l"><div><i class="dot1"></i>${esc(t("earnedWord"))}<b>${esc(money(monthEarn))}</b></div><div><i class="dot2"></i>${esc(t("bookedWord"))}<b>${esc(money(monthBooked))}</b></div>
      ${goal>0?`<div class="tag">${monthEarn+monthBooked>=goal?"✅ "+esc(t("goalOnTrack")):esc(t("goalLeft").replace("{x}",money(Math.max(0,goal-monthEarn-monthBooked))).replace("{n}",nf(Math.ceil(Math.max(0,goal-monthEarn-monthBooked)/Math.max(1,(+S.me.price)*(100-comm)/100)))))}</div>`:""}</div>
      <form class="goal-f" id="goalF"><input id="goalIn" type="number" min="0" max="10000000" step="50" dir="ltr" placeholder="${esc(t("goalPh"))}" value="${goal||""}" aria-label="${esc(t("goalH"))}"><button class="btn sm">${esc(t("save"))}</button></form></div>

    <div class="icard span4"><div class="ic-h"><div><h3>${esc(t("funnelH"))}</h3><p>${esc(t("funnelSub"))}</p></div></div>
      <div class="funnel">${[["🔎",t("fSearch"),cur.imps],["👀",t("fViews"),cur.views],["📅",t("fBooked"),cur.booked]].map((r,i,a)=>{const w=a[0][2]?Math.max(2,r[2]/Math.max(1,...a.map(x=>x[2]))*100):0;
        const step=i?pct(r[2],a[i-1][2]):null;return `${i?`<div class="fstep">↓ ${step==null?"—":esc(nf(step,{maximumFractionDigits:0}))+"%"}</div>`:""}<div class="frow"><div class="fl">${r[0]} ${esc(r[1])}</div><div class="fb"><i style="width:${w}%;opacity:${1-i*0.17}"></i></div><b>${esc(nf(r[2]))}</b></div>`}).join("")}</div>
      <div class="fchat">💬 ${esc(t("fChats"))}: <b>${esc(nf(newChats))}</b></div>
      ${cur.imps===0&&cur.views===0?`<p class="tag">${esc(t("funnelNew"))}</p>`:""}</div>

    <div class="icard span4"><div class="ic-h"><div><h3>${esc(t("lessonsH"))}</h3><p>${esc(t("lessonsSub"))}</p></div></div><div class="chart" id="chLes" dir="ltr"></div>
      <div class="mini3"><div><b>${esc(nf(upc.length))}</b><span>${esc(t("upcomingL"))}</span></div><div><b>${esc(money(upcomingEarn))}</b><span>${esc(t("upcomingE"))}</span></div><div><b>${prev||cur.cancelled+cur.booked?esc(nf(pct(cur.cancelled,cur.cancelled+cur.booked)||0,{maximumFractionDigits:0}))+"%":"—"}</b><span>${esc(t("cancelRate"))}</span></div></div></div>

    <div class="icard span4"><div class="ic-h"><div><h3>${esc(t("strengthH"))}</h3><p>${esc(t("strengthSub"))}</p></div></div>
      <div class="strength">${ring(score/100,score+"%",t(score>=85?"sGreat":score>=60?"sGood":"sLow"))}
      <ul class="checks">${checks.map(c=>`<li class="${c[0]?"ok":"no"}"><span>${c[0]?"✓":"○"}</span>${esc(t(c[1]))}</li>`).join("")}</ul></div>
      ${score<100?`<a class="btn alt sm" href="#teach" style="text-decoration:none">${esc(t("improveP"))}</a>`:""}</div>

    <div class="icard span8"><div class="ic-h"><div><h3>${esc(t("heatH"))}</h3><p>${esc(t("heatSub"))}</p></div>${topSlot?`<div class="ic-n"><b>${esc(slotName(topSlot[0]))}</b><small>${esc(t("topTime"))}</small></div>`:""}</div>
      <div class="heat" role="table" aria-label="${esc(t("heatH"))}"><div class="hrow hhead" role="row"><span></span>${HOURS.map(h=>`<span role="columnheader">${esc(h)}</span>`).join("")}</div>
      ${DAYS[lang].map((d,i)=>`<div class="hrow" role="row"><span class="hd" role="rowheader">${esc(d)}</span>${HOURS.map(h=>{const k=i+"-"+h,n=heat[k]||0,lv=n?Math.ceil(n/hmax*4):0;
        return `<span role="cell" class="hc l${lv}${offered.has(k)?" off":""}" data-tip="${esc(d+" "+h)}|${n}|${offered.has(k)?1:0}">${n?esc(nf(n)):""}</span>`}).join("")}</div>`).join("")}</div>
      <div class="hleg"><span><i class="hc l0 off"></i>${esc(t("hOffered"))}</span><span><i class="hc l1"></i><i class="hc l2"></i><i class="hc l3"></i><i class="hc l4"></i>${esc(t("hBooked"))}</span>${dayTot.some(Boolean)?`<span>⭐ ${esc(t("busiestDay"))}: <b>${esc(DAYS[lang][topDay])}</b></span>`:""}<span>📅 ${esc(t("occ7"))}: <b>${occ==null?"—":esc(nf(occ,{maximumFractionDigits:0}))+"%"}</b></span></div></div>

    <div class="icard span4"><div class="ic-h"><div><h3>${esc(t("marketH"))}</h3><p>${esc(t("marketSub"))}</p></div></div>
      ${peers.length>=2?(()=>{const lo=Math.min(peers[0],+S.me.price),hi=Math.max(peers[peers.length-1],+S.me.price),X=v=>hi===lo?50:(v-lo)/(hi-lo)*100;const md=qtl(.5);
        return `<div class="mkt" dir="ltr"><div class="mk-bar"><i class="mk-iqr" style="left:${X(qtl(.25))}%;width:${Math.max(1,X(qtl(.75))-X(qtl(.25)))}%"></i>${peers.map(v=>`<i class="mk-dot" style="left:${X(v)}%"></i>`).join("")}<i class="mk-me" style="left:${X(+S.me.price)}%" title="${esc(t("youPrice"))}"><b>${esc(money(S.me.price))}</b></i></div>
        <div class="mk-ax"><span>${esc(money(lo))}</span><span>${esc(t("median"))} ${esc(money(md))}</span><span>${esc(money(hi))}</span></div></div>
        <p class="tag">${esc(t(+S.me.price>qtl(.75)?"mHigh":+S.me.price<qtl(.25)?"mLow":"mMid").replace("{n}",nf(peers.length)))}</p>`})():`<div class="empty" style="padding:16px">${esc(t("mFew"))}</div>`}</div>

    <div class="icard span6"><div class="ic-h"><div><h3>${esc(t("topStuH"))}</h3><p>${esc(t("topStuSub").replace("{r}",retRate==null?"—":nf(retRate,{maximumFractionDigits:0})+"%"))}</p></div></div>
      ${stuList.length?`<div class="stu">${stuList.slice(0,6).map((s,i)=>`<div class="srow"><span class="rk">${i+1}</span>${avatarHtml(null,s.name,s.id)}<div class="sn"><b>${esc(s.name||"—")}</b><small>${esc(nf(s.n))} ${esc(t(s.n===1?"lessonOne":"lessonsWord"))} · ${esc(t("lastL"))} ${esc(day(new Date(s.last)))}</small></div><div class="sbar"><i style="width:${s.n/stuList[0].n*100}%"></i></div><a class="btn alt sm" href="#messages/${esc(s.id)}" aria-label="${esc(t("msgStudent"))}">💬</a></div>`).join("")}</div>`:`<div class="empty" style="padding:18px">${esc(t("noStuYet"))}</div>`}</div>

    <div class="icard span6"><div class="ic-h"><div><h3>${esc(t("viewsH"))}</h3><p>${esc(t("viewsSub"))}</p></div></div><div class="chart" id="chViews" dir="ltr"></div></div>

    <div class="icard span8"><div class="ic-h"><div><h3>${esc(t("msH"))}</h3><p>${esc(t("msSub"))}</p></div></div>
      <div class="badges">${MS.map(([ok,k,ic,p])=>`<div class="badge2 ${ok?"got":""}"><span class="bi">${ic}</span><b>${esc(t(k))}</b><small>${esc(t(k+"D"))}</small><div class="bp"><i style="width:${Math.round(p*100)}%"></i></div></div>`).join("")}</div></div>

    <div class="icard span4 nextl">${nxt?`<div class="ic-h"><div><h3>${esc(t("nextH"))}</h3><p>${esc(when(nxt.lesson_at))}</p></div></div><div class="nl-b"><div class="nl-c" id="nlCount">—</div><div>${esc(t("student"))}: <b>${esc(nxt.student_name||"")}</b></div></div><div class="row" style="justify-content:flex-start"><a class="btn sm" href="#bookings" style="text-decoration:none">${esc(t("tLessons"))}</a><a class="btn alt sm" href="#messages/${esc(nxt.student_id)}" style="text-decoration:none">💬 ${esc(t("msgStudent"))}</a></div>`
      :`<div class="ic-h"><div><h3>${esc(t("nextH"))}</h3><p>${esc(t("noNext"))}</p></div></div><p class="tag">${esc(t("noNextTip"))}</p>`}</div>
  </div>
  <p class="tag ins-foot">ℹ️ ${esc(t("insNote"))}</p>
  </div></section>`;
  const draw=()=>{if(!$("#chEarn"))return;
    barChart($("#chEarn"),earnRows,{fmt:v=>money(v),axis:v=>compact(v),name:t("kEarn"),title:t("earnH"),directLast:true,h:240});
    barChart($("#chLes"),lesRows,{int:true,fmt:v=>nf(v),name:t("kLessons"),title:t("lessonsH"),h:170});
    barChart($("#chViews"),viewRows,{int:true,fmt:v=>nf(v),name:t("kViews"),title:t("viewsH"),h:190})};
  draw();
  if(window.__insRO)window.__insRO.disconnect();window.__insRO=new ResizeObserver(()=>{clearTimeout(window.__insRT);window.__insRT=setTimeout(draw,120)});window.__insRO.observe($(".ins-grid"));
  $(".ins-range").querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{insRange=b.dataset.r;try{localStorage.setItem("darsak-insr",insRange)}catch(e){}drawInsights()});
  $("#goalF").onsubmit=e=>{e.preventDefault();const v=Math.max(0,+$("#goalIn").value||0);try{localStorage.setItem(gKey,String(v))}catch(_){}toast(t("saved"));drawInsights()};
  $(".heat").querySelectorAll("[data-tip]").forEach(c=>{const [nm,n,off]=c.dataset.tip.split("|");const h2=e=>vizTip(`<b>${esc(nm)}</b><div class="tv"><i class="sw1"></i>${esc(t("hBooked"))}<b>${esc(nf(+n))}</b></div><div class="tx">${esc(t(+off?"hIsOffered":"hNotOffered"))}</div>`,e.clientX,e.clientY);
    c.onpointermove=h2;c.onpointerdown=h2;c.onpointerleave=()=>vizTip(null)});
  if(nxt){const tick=()=>{const el=$("#nlCount");if(!el){clearInterval(window.__nlT);return}const d=atOf(nxt)-Date.now();
    el.textContent=d<=0?t("nowL"):d<3600e3?mmss(d):d<DAYMS?Math.floor(d/3600e3)+" "+t("hrShort")+" "+Math.floor(d%3600e3/60000)+" "+t("minShort"):Math.floor(d/DAYMS)+" "+t("dayShort")+" "+Math.floor(d%DAYMS/3600e3)+" "+t("hrShort")};
    clearInterval(window.__nlT);tick();window.__nlT=setInterval(tick,1000)}
}
try{insRange=localStorage.getItem("darsak-insr")||"90";if(!RANGES.some(r=>r[0]===insRange))insRange="90"}catch(e){}


// ---------- Messages (student <-> teacher) ----------
let conv=null; // {other, list}
const bubbleTime=d=>hm(d);
function msgHtml(list){let out="",lastDay="";
  list.forEach(m=>{const dd=new Date(m.created_at).toDateString();if(dd!==lastDay){lastDay=dd;out+=`<div class="dsep"><span>${esc(day(new Date(m.created_at)))}</span></div>`}
    const mine=m.sender_id===uid();
    out+=`<div class="bub ${mine?"me":"them"}"><div class="bt">${esc(m.body)}</div><div class="bm">${esc(bubbleTime(m.created_at))}${mine?`<span class="tick${m.read_at?" read":""}" title="${esc(t(m.read_at?"seen":"sent"))}">${m.read_at?"✓✓":"✓"}</span>`:""}</div></div>`});
  return out||`<div class="empty" style="padding:24px">${esc(t("noMsgsYet"))}</div>`}
async function loadThreads(){try{const {data}=await sb.rpc("my_threads");S.threads=data||[]}catch(e){}}
async function loadConv(other){const me=uid();
  const rows=await q(sb.from("messages").select("*").in("sender_id",[me,other]).in("recipient_id",[me,other]).order("created_at",{ascending:false}).limit(300));
  return (rows||[]).filter(r=>(r.sender_id===me&&r.recipient_id===other)||(r.sender_id===other&&r.recipient_id===me)).sort((a,b)=>String(a.created_at).localeCompare(String(b.created_at))||(a.id-b.id))}
function threadsHtml(curId){const th=S.threads||[];
  return th.length?th.map(x=>`<a class="thr${x.other_id===curId?" on":""}" href="#messages/${esc(x.other_id)}">${avatarHtml(x.other_photo,x.other_name,x.other_id)}<div class="th-b"><div class="th-r"><b>${esc(x.other_name||"")}</b><small>${esc(hm(x.last_at))}</small></div>
    <div class="th-r"><span class="th-l">${x.last_mine?esc(t("you"))+": ":""}${esc(String(x.last_body||"").slice(0,80))}</span>${+x.unread?`<span class="badge">${+x.unread}</span>`:""}</div></div></a>`).join("")
   :`<div class="empty" style="padding:22px">${esc(t(isStudent()?"noThreadsS":"noThreadsT"))}${isStudent()?`<div style="margin-top:10px"><a class="btn sm" href="#find" style="text-decoration:none">${esc(t("find"))}</a></div>`:""}</div>`}
async function renderMessages(){
  if(!uid()){location.hash="login";return}
  if(!(isStudent()||isTutor())){location.hash=home();return}
  const h=decodeURIComponent(location.hash.slice(1));const other=h.startsWith("messages/")?h.slice(9):null;
  await loadThreads();if(view()!=="messages")return;chrome();
  let cur=other?(S.threads.find(x=>x.other_id===other)||null):null;
  if(other&&!cur){const tu=S.tutors.find(x=>x.id===other);
    if(tu)cur={other_id:other,other_name:tu.name,other_photo:tu.photo_url,other_role:"tutor"};
    else{try{const {data}=await sb.rpc("contact_card",{p_id:other});const c=(data||[])[0];if(c)cur={other_id:c.id,other_name:c.name,other_photo:c.photo,other_role:c.role}}catch(e){}}
    if(view()!=="messages")return}
  $("#app").innerHTML=`<section class="band msgband"><div class="wrap"><h2 style="margin-top:0">${esc(t("messagesNav"))}</h2>
   <div class="msgs${other?" open":""}"><aside class="threads" id="thList">${threadsHtml(other)}</aside>
   <div class="chat" id="chat">${!other?`<div class="empty chat-empty">💬 ${esc(t("pickThread"))}</div>`:!cur?`<div class="empty chat-empty">${esc(t("cantMsg"))}<div><a class="btn alt sm" href="#messages" style="text-decoration:none;margin-top:10px">${esc(t("backL"))}</a></div></div>`:
   `<div class="chat-h"><a class="btn alt sm back" href="#messages" aria-label="${esc(t("backL"))}">‹</a>${avatarHtml(cur.other_photo,cur.other_name,cur.other_id)}<div><b>${esc(cur.other_name||"")}</b><span class="tag">${esc(t("role_"+(cur.other_role||"student")))}</span></div></div>
    <div class="chat-l" id="msgList" aria-live="polite"><div class="spin">…</div></div>
    <form class="chat-f" id="msgF"><textarea id="msgT" rows="1" maxlength="2000" placeholder="${esc(t("typeMsg"))}" aria-label="${esc(t("typeMsg"))}"></textarea><button class="btn acc" id="msgS" aria-label="${esc(t("send"))}">${esc(t("send"))}</button></form>`}
   </div></div></div></section>`;
  if(!other||!cur){conv=null;return}
  const list=$("#msgList");
  const draw=(stick=true)=>{const atBottom=list.scrollHeight-list.scrollTop-list.clientHeight<80;list.innerHTML=msgHtml(conv.list);if(stick||atBottom)list.scrollTop=list.scrollHeight};
  try{conv={other,list:await loadConv(other)};if(view()!=="messages"||!$("#msgList"))return;draw(true)}catch(e){list.innerHTML="";fail(e);return}
  if(+cur.unread){try{await sb.rpc("mark_read",{p_from:other})}catch(e){}cur.unread=0;const tt=S.threads.find(x=>x.other_id===other);if(tt)tt.unread=0;chrome();$("#thList").innerHTML=threadsHtml(other)}
  const ta=$("#msgT");const grow=()=>{ta.style.height="auto";ta.style.height=Math.min(140,ta.scrollHeight)+"px"};ta.oninput=grow;
  ta.onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();$("#msgF").requestSubmit()}};
  if(matchMedia("(min-width:800px)").matches)ta.focus();
  $("#msgF").onsubmit=async e=>{e.preventDefault();const body=ta.value.trim();if(!body)return;const btn=$("#msgS");btn.disabled=true;
    try{await q(sb.rpc("send_message",{p_to:other,p_body:body}));ta.value="";grow();
      conv.list=await loadConv(other);draw(true);await loadThreads();$("#thList").innerHTML=threadsHtml(other)}
    catch(err){fail(err)}btn.disabled=false;ta.focus()};
}
// new messages: realtime push + a light check every 20s as a backup
let msgCh=null,msgChFor=null;
function msgSubscribe(){const me=uid();if(msgChFor===me)return;
  try{if(msgCh)sb.removeChannel(msgCh)}catch(e){}msgCh=null;msgChFor=me;
  if(!me||!(isStudent()||isTutor()))return;
  try{msgCh=sb.channel("inbox-"+me).on("postgres_changes",{event:"INSERT",schema:"public",table:"messages",filter:"recipient_id=eq."+me},p=>onIncoming(p.new)).subscribe()}catch(e){msgCh=null}}
async function onIncoming(row){if(!row||row.recipient_id!==uid())return;
  const open=view()==="messages"&&conv&&conv.other===row.sender_id&&$("#msgList");
  if(open){if(!conv.list.some(m=>m.id===row.id)){conv.list.push(row);const l=$("#msgList");l.innerHTML=msgHtml(conv.list);l.scrollTop=l.scrollHeight}
    if(!document.hidden){try{await sb.rpc("mark_read",{p_from:row.sender_id})}catch(e){}}}
  await loadThreads();chrome();if(view()==="messages"&&$("#thList"))$("#thList").innerHTML=threadsHtml(conv?.other);
  if(!open){const th=S.threads.find(x=>x.other_id===row.sender_id);toast("💬 "+t("newMsg")+(th?.other_name?" — "+th.other_name:""))}}
async function pollMsgs(){if(!uid()||!(isStudent()||isTutor())||document.hidden)return;
  const before=unreadN();await loadThreads();if(unreadN()!==before)chrome();
  if(view()==="messages"&&$("#thList"))$("#thList").innerHTML=threadsHtml(conv?.other);
  if(view()==="messages"&&conv&&$("#msgList")){try{const l=await loadConv(conv.other);const last=a=>a.length?a[a.length-1].id+":"+(a[a.length-1].read_at||""):"";
    if(last(l)!==last(conv.list)||l.length!==conv.list.length){const fresh=l.filter(m=>m.sender_id===conv.other&&!m.read_at).length;conv.list=l;const el=$("#msgList");el.innerHTML=msgHtml(l);el.scrollTop=el.scrollHeight;
      if(fresh){try{await sb.rpc("mark_read",{p_from:conv.other})}catch(e){}await loadThreads();chrome()}}}catch(e){}}}

// ---------- Admin: students ----------
let STU=null,stuQ="",stuNew=null;
async function renderStudents(){
  if(!isAdmin()){$("#app").innerHTML=`<section class="band"><div class="wrap"><div class="empty">${esc(t("notAdmin"))}</div></div></section>`;return}
  $("#app").innerHTML=`<section class="band"><div class="wrap"><h2>${esc(t("studentsNav"))}</h2>
   <h3>${esc(t("addStu"))}</h3>
   <form class="f paycard" id="asf"><div class="two"><div><label for="as_n">${esc(t("fullName"))}</label><input id="as_n" required maxlength="80"></div>
     <div><label for="as_e">${esc(t("email"))}</label><input id="as_e" type="email" required maxlength="190" dir="ltr" autocomplete="off"></div>
     <div><label for="as_w">${esc(t("wa"))}</label><input id="as_w" type="tel" maxlength="30" dir="ltr"></div>
     <div><label for="as_p">${esc(t("passwordL"))} <small>(${esc(t("passAuto"))})</small></label><input id="as_p" type="text" minlength="8" maxlength="72" dir="ltr" autocomplete="off"></div></div>
     <div><button class="btn acc" id="as_s">${esc(t("addStuBtn"))}</button></div></form>
   <div id="asRes"></div>
   <div class="row" style="margin:26px 0 10px"><h3 style="margin:0">${esc(t("allStu"))} <span class="tag" id="stuN"></span></h3><input id="stuQ" type="search" placeholder="${esc(t("searchStu"))}" style="max-width:260px"></div>
   <div class="list" id="stuList"><div class="spin">${esc(t("loading"))}</div></div>
   <h3 style="margin-top:26px">${esc(t("removedStu"))}</h3><div class="list" id="stuOff"></div></div></section>`;
  $("#stuQ").value=stuQ;
  const showNew=()=>{const r=$("#asRes");if(!stuNew){r.innerHTML="";return}
    r.innerHTML=`<div class="notice ok"><b>✓ ${esc(t("stuAdded"))}</b><div>${esc(t("email"))}: <b dir="ltr">${esc(stuNew.email)}</b></div>${stuNew.password?`<div>${esc(t("passwordL"))}: <b dir="ltr" class="mono">${esc(stuNew.password)}</b> <button type="button" class="btn alt sm" id="cpPass">${esc(t("copy"))}</button></div><div class="tag">${esc(t("shareOnce"))}</div>`:""}</div>`;
    if($("#cpPass"))$("#cpPass").onclick=async()=>{try{await navigator.clipboard.writeText(`${stuNew.email}\n${stuNew.password}\n${location.origin+location.pathname}`);toast(t("copied"))}catch(e){}}};
  showNew();
  const draw=()=>{if(!$("#stuList"))return;const all=STU||[];const qq=stuQ.trim().toLowerCase();
    const f=all.filter(x=>!qq||[x.full_name,x.email,x.whatsapp].some(v=>String(v||"").toLowerCase().includes(qq)));
    const on=f.filter(x=>!x.disabled),off=f.filter(x=>x.disabled);$("#stuN").textContent="("+all.filter(x=>!x.disabled).length+")";
    const row=(x,act)=>`<div class="item"><div class="row" style="margin:0"><div class="who">${avatarHtml(x.avatar_url,x.full_name,x.id)}<div><b>${esc(x.full_name||"—")}</b><span dir="ltr">${esc(x.email)}</span></div></div><div style="display:flex;gap:6px;flex-wrap:wrap">${act}</div></div>
      <div class="tag">WhatsApp: <span dir="ltr">${esc(x.whatsapp||"—")}</span> · ${esc(t("bal"))}: <b>${esc(money(x.balance))}</b> · ${esc(t("lessonsN"))}: ${esc(String(x.lessons))} · ${esc(t("joined"))} ${esc(day(new Date(x.created_at)))}</div></div>`;
    $("#stuList").innerHTML=on.length?on.map(x=>row(x,`<button class="btn alt sm" data-rm="${esc(x.id)}">${esc(t("removeStu"))}</button>`)).join(""):`<div class="empty">${esc(t(qq?"noMatch":"noStu"))}</div>`;
    $("#stuOff").innerHTML=off.length?off.map(x=>row(x,`<button class="btn sm" data-rs="${esc(x.id)}">${esc(t("restoreStu"))}</button>${!x.lessons&&!x.balance?`<button class="btn alt sm" data-del="${esc(x.id)}">${esc(t("deleteStu"))}</button>`:""}`)).join(""):`<div class="empty" style="padding:16px">${esc(t("noRemoved"))}</div>`;
    const act=(sel,fnb)=>$("#app").querySelectorAll(sel).forEach(b=>b.onclick=async()=>{if(!confirmTap(b))return;b.disabled=true;try{await fnb(b);await reload()}catch(e){fail(e);b.disabled=false}});
    act("[data-rm]",async b=>{const r=await fnCall("admin-users",{action:"remove",id:b.dataset.rm});toast(t(r.result==="deleted"?"stuDeleted":"stuRemoved"))});
    act("[data-rs]",async b=>{await fnCall("admin-users",{action:"restore",id:b.dataset.rs});toast(t("stuRestored"))});
    act("[data-del]",async b=>{const r=await fnCall("admin-users",{action:"remove",id:b.dataset.del,hard:true});toast(t(r.result==="deleted"?"stuDeleted":"stuRemoved"))})};
  const reload=async()=>{try{const r=await fnCall("admin-users",{action:"list"});STU=r.students||[]}catch(e){if($("#stuList"))$("#stuList").innerHTML=`<div class="item err"></div>`,$("#stuList .err").textContent=t("errGeneric")+": "+(e.message||e);return}draw()};
  $("#stuQ").oninput=e=>{stuQ=e.target.value;draw()};
  $("#asf").onsubmit=async e=>{e.preventDefault();const b=$("#as_s");const pw=$("#as_p").value;if(pw&&pw.length<8)return toast(t("passShort"));b.disabled=true;
    try{const r=await fnCall("admin-users",{action:"create",full_name:$("#as_n").value.trim(),email:$("#as_e").value.trim(),whatsapp:$("#as_w").value.trim(),password:pw});
      stuNew={email:r.email,password:r.password||null};$("#asf").reset();showNew();await reload()}catch(err){fail(err)}b.disabled=false};
  if(STU)draw();await reload();
}

// ---------- My account (photo, name, WhatsApp) ----------
function renderAccount(){
  if(!uid()){location.hash="login";return}
  const p=S.profile||{};
  const passForm=`<h3 style="margin-top:28px">${esc(t("chPass"))}</h3><form class="f" id="pwf"><div class="two"><div><label for="pw1">${esc(t("newPass"))}</label><input id="pw1" type="password" minlength="8" maxlength="72" autocomplete="new-password" required></div>
    <div><label for="pw2">${esc(t("newPass2"))}</label><input id="pw2" type="password" minlength="8" maxlength="72" autocomplete="new-password" required></div></div><div><button class="btn sm" id="pws">${esc(t("savePass"))}</button></div></form>`;
  const wirePass=()=>{$("#pwf").onsubmit=async e=>{e.preventDefault();const a=$("#pw1").value,b=$("#pw2").value;if(a.length<8)return toast(t("passShort"));if(a!==b)return toast(t("passMismatch"));
    const btn=$("#pws");btn.disabled=true;try{const {error}=await sb.auth.updateUser({password:a});if(error)throw error;$("#pwf").reset();toast(t("passOk"))}catch(err){fail(err)}btn.disabled=false}};
  if(isTutor()){$("#app").innerHTML=`<section class="band"><div class="wrap auth"><h2>${esc(t("accH"))}</h2><p class="tag">${esc(t("tutorAcc"))} <a href="#teach">${esc(t("profile"))}</a></p>${passForm}</div></section>`;wirePass();return}
  $("#app").innerHTML=`<section class="band"><div class="wrap auth"><h2>${esc(t("accH"))}</h2>
  <form class="f" id="acf"><div><label>${esc(t("photo"))}</label><div class="who"><span id="aPhotoBox"></span><label class="btn alt sm" style="cursor:pointer">${esc(t("changePhoto"))}<input type="file" id="aPhoto" accept="image/*" hidden></label></div></div>
  <div><label for="acn">${esc(t("fullName"))}</label><input id="acn" required maxlength="80"></div>
  <div><label for="acw">${esc(t("wa"))}</label><input id="acw" type="tel" dir="ltr" maxlength="30"></div>
  <div><button class="btn acc" id="acs">${esc(t("save"))}</button></div></form>${passForm}</div></section>`;wirePass();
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
setInterval(()=>{pollMsgs().catch(()=>{})},20000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)pollMsgs().catch(()=>{})});
window.addEventListener("hashchange",async()=>{window.scrollTo(0,0);closeM();if(["wallet","bookings","admin","money"].includes(view())&&uid()){await loadAll()}render()});

(async()=>{
  if(!sb){render();return}
  const {data}=await sb.auth.getSession();S.session=data.session;
  await loadAll();msgSubscribe();render();
  let last=uid();
  sb.auth.onAuthStateChange(async(_ev,session)=>{S.session=session;if(uid()===last)return;last=uid();
    await loadAll();msgSubscribe();STU=null;stuNew=null;conv=null;if(uid()&&(view()==="login"||location.hash.length<2))location.hash=home();else if(!uid())location.hash="find";$("#app").innerHTML="";render()});
})();
}
