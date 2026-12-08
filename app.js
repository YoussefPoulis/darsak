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
moneyNav:"Money",moneyH:"Money",mComm:"Your commission earned",mHeld:"Held for upcoming lessons",mStu:"Student balances",mTea:"Owed to teachers",mTop:"Total top-ups received",mWd:"Total paid to teachers",checkFirst:"Check your InstaPay / bank app that this money arrived before approving.",sendFirst:"Send the money first, then tap Mark as sent.",layBoth:"Both",layVideo:"Screen",layBoard:"Whiteboard",tPen:"Pen",tHl:"Highlighter",tLine:"Line",tRect:"Rectangle",tErase:"Eraser",tUndo:"Undo my last stroke",tSave:"Save board as image",tLock:"Lock / unlock board for students",tClear:"Clear this page",bLocked:"The teacher has locked the board.",bLockedT:"Board locked: only you can draw.",tUpload:"Upload a worksheet, image or PDF",pPrev:"Previous page",pNext:"Next page",pAdd:"Add a blank page",pptHint:"PowerPoint can't be opened here. In PowerPoint choose File → Save As → PDF, then upload the PDF.",readingPdf:"Opening PDF…",preparing:"Preparing page",uploading:"Uploading page",pdfMax:"Only the first 30 pages were added.",pdfFail:"Could not load the PDF reader. Check your internet.",imgFail:"Could not open this file.",fileType:"Please upload an image or a PDF.",loadingPage:"Loading page…",opensAt:"Classroom opens at",winClosed:"The classroom for this lesson is closed.",noLesson:"Lesson not found.",noTime:"This lesson has no scheduled time.",back:"Back to my lessons",startsIn:"Starts in",timeLeft:"Time left",ended:"Lesson time is over",closesIn:"room closes in",fiveLeft:"5 minutes left in this lesson.",account:"My account",accH:"My account",photo:"Profile photo",photoReq:"Profile photo (required)",changePhoto:"Choose photo",photoOk:"Photo updated.",videoReq:"Intro video, 1–2 minutes (required)",videoTip:"Say hello, what you teach, who you teach and how your lessons work.",uploadVideo:"Upload video",recordVideo:"Record with camera",stopRec:"Stop",recMin:"Record at least 1 minute. Recording stops by itself at 2:00.",videoLen:"The intro video must be between 1 and 2 minutes long.",videoBig:"This video is bigger than 50 MB. Record in 720p, or use “Record with camera”.",videoType:"Please upload an MP4, MOV or WebM video.",uploadingVideo:"Uploading video… please keep this page open.",videoOk:"Intro video uploaded.",camFail:"Camera or microphone is not available. Allow access in the browser and try again.",needMedia:"Please add your profile photo and intro video first.",noPhoto:"No photo yet.",noVideo:"No intro video yet.",hasVideo:"Intro video",lessonsDone:"lessons completed",lessonDone1:"lesson completed",lessonsDoneT:"Lessons you completed",lessonsDoneS:"Lessons completed",upcomingL:"Upcoming lessons",teachersH:"Teachers",noTeachers:"No live teachers yet.",calendar:"Calendar",listV:"List",prevM:"Previous month",nextM:"Next month",todayB:"Today",noDay:"No lessons on this day.",yourDays:"Your teaching days",recAskH:"Start recording?",recAsk:"Your camera and microphone will start recording your intro video (1–2 minutes). Are you sure you want to start?",startRec:"Start recording",cancel:"Cancel",recHint:"You can stop at any time. The video must be 1–2 minutes to be saved; recording stops by itself at 2:00.",recShort:"Recording stopped. It was shorter than 1 minute, so it was not saved — record again when you are ready.",zIn:"Zoom in",zOut:"Zoom out",zWidth:"Fit width",zPage:"Fit whole page",tPan:"Move (drag to scroll the page)",zHint:"Ctrl + mouse wheel or two fingers to zoom",accRemoved:"This account was removed by the admin.",studentsNav:"Students",messagesNav:"Messages",unreadL:"unread messages",msgTeacher:"Message teacher",msgStudent:"Message student",ipHandle:"InstaPay address",ipPhone:"InstaPay mobile number",accName:"Account holder name",wProvider:"Wallet",wNumber:"Wallet number",bankName:"Bank",bankHolder:"Account holder name",bankAcc:"Account number",iban:"IBAN",swift:"SWIFT code",branch:"Branch",bankNote:"Other bank details",mWallet:"Mobile wallet",step1:"Send the money using one of the methods below.",step2:"Enter the amount and the transfer reference, then press Send request.",step3:"We check the transfer and add it to your balance (usually within a few hours).",wdHow:"How should we send your money?",ipHandleOrPhone:"InstaPay address or mobile number",bankAccOrIban:"Account number or IBAN",optional:"optional",setHelp:"Fill only the methods you accept. Students see each one as a clear card with a Copy button for every line.",payNote:"Note shown to students (optional)",payNotePh:"e.g. Write your name in the transfer note.",ipHandlePh:"yourname@instapay",ipPhonePh:"01xxxxxxxxx",wNumberPh:"01xxxxxxxxx",ibanPh:"EG00 0000 0000 0000 0000 0000 0000 0",layL:"Lesson layout",fsOn:"Full screen",fsOff:"Exit full screen",chPass:"Change password",updWaitH:"Changes waiting for approval",updWait:"Your edited profile was sent to the admin. Students still see your current profile until it is approved.",updWithdraw:"Cancel this request",liveNote:"Your profile is live. When you edit it, the changes go to the admin for approval first.",updRejH:"Your last changes were not approved.",adminNote:"Admin note",updOk:"Your latest changes were approved and are live.",updResend:"Send updated changes for approval",updSend:"Send changes for approval",updSent:"Sent to the admin for approval.",updH:"Teacher profile changes to review",field:"Field",before:"Now",after:"New",noChanges:"No visible changes.",notePh:"Note to the teacher (optional)",videoShort:"Intro video",newPass:"New password",newPass2:"Repeat new password",savePass:"Update password",passShort:"Password must be at least 8 characters.",passMismatch:"The two passwords are not the same.",passOk:"Password updated.",tutorAcc:"Your name, photo, video and WhatsApp are edited on",seen:"Seen",sent:"Sent",noMsgsYet:"No messages yet. Say hello",you:"You",noThreadsS:"No conversations yet. Open a teacher's profile and press “Message teacher”.",noThreadsT:"No conversations yet. Students who write to you appear here.",pickThread:"Choose a conversation.",cantMsg:"You can't message this person.",typeMsg:"Write a message…",send:"Send",newMsg:"New message",backL:"Back",addStu:"Add a student",email:"Email",passwordL:"Password",passAuto:"leave empty to create one automatically",addStuBtn:"Add student",allStu:"All students",searchStu:"Search name, email or phone",loading:"Loading…",removedStu:"Removed students",stuAdded:"Student account created.",shareOnce:"Copy and send these login details to the student now — the password is shown only once.",lessonsN:"Lessons",joined:"Joined",removeStu:"Remove",restoreStu:"Restore",deleteStu:"Delete forever",noMatch:"No students match your search.",noStu:"No students yet.",noRemoved:"No removed students.",stuDeleted:"Student deleted.",stuRemoved:"Student removed. They can't log in any more; their lessons and payments are kept.",stuRestored:"Student restored.",insightsNav:"Insights",insNoProfile:"Create your teacher profile first to see insights.",r30:"30 days",r90:"90 days",r365:"12 months",rAll:"All time",rWord30:"in the last 30 days",rWord90:"in the last 90 days",rWord365:"in the last 12 months",rWordall:"all time",period:"Period",periodCol:"Period",gMorning:"Good morning",gAfternoon:"Good afternoon",gEvening:"Good evening",insSum:"You earned {e} from {l} lessons {p}.",insSumAll:"You've earned {e} from {l} lessons so far.",vsPrevShort:"vs the period before",vsPrev:"Compared with the previous period of the same length",kEarn:"Earnings",kLessons:"Lessons taught",kStudents:"Students taught",kViews:"Profile views",kConv:"Booking rate",kConvHint:"bookings ÷ profile views",kReply:"Typical reply time",hoursWord:"hours",newWord:"new",inSearch:"search appearances",answeredWord:"of chats answered",noChatsYet:"no chats yet",noChange:"no change",newL:"new",earnH:"Earnings over time",earnSub:"Money added to your balance after each completed lesson (after commission).",asTable:"Show as a table",weekOf:"Week of",lessonOne:"lesson",lessonsWord:"lessons",goalH:"Monthly goal",goalSet:"Set a goal",earnedWord:"Earned",bookedWord:"Booked (still to come)",goalOnTrack:"You're on track to reach your goal this month!",goalLeft:"{x} to go — about {n} more lessons.",goalPh:"Goal in EGP, e.g. 5000",funnelH:"From search to booking",funnelSub:"How students find you and turn into bookings.",fSearch:"Seen in search",fViews:"Opened your profile",fChats:"New chats",fBooked:"Booked a lesson",funnelNew:"Views are counted from today on, so these numbers grow from now.",lessonsH:"Lessons",lessonsSub:"Completed lessons in each period.",cancelRate:"Cancelled",strengthH:"Profile strength",strengthSub:"A complete profile gets more bookings.",sGreat:"Excellent",sGood:"Good",sLow:"Needs work",improveP:"Improve my profile",chkPhoto:"Profile photo",chkVideo:"Intro video",chkHeadline:"Clear headline (25+ letters)",chkBio:"Detailed bio (300+ letters)",chkSlots:"10+ weekly time slots",chkLangs:"Teaches in 2+ languages",chkSubs:"2+ subjects",chkWa:"WhatsApp number",chkFast:"Replies within 3 hours",heatH:"When students book you",heatSub:"Lessons booked at each of your times (all time). Outlined boxes are times you offer.",topTime:"most popular time",hOffered:"time you offer",hBooked:"lessons booked",busiestDay:"Busiest day",occ7:"Next 7 days booked",hIsOffered:"You offer this time",hNotOffered:"Not in your current times",marketH:"Your price vs. the market",marketSub:"Live teachers who share at least one of your subjects.",youPrice:"Your price",median:"median",mHigh:"You're in the top quarter on price among {n} similar teachers — great if your reviews and profile back it up.",mLow:"You're in the cheapest quarter among {n} similar teachers — you may be able to raise your price.",mMid:"Your price is in the middle range of {n} similar teachers.",mFew:"Not enough similar teachers yet to compare.",topStuH:"Your top students",topStuSub:"{r} of your students came back for more than one lesson.",lastL:"last",noStuYet:"Your students will appear here after your first completed lesson.",viewsH:"Profile views",viewsSub:"How many people opened your profile.",msH:"Milestones",msSub:"Unlock badges as you grow.",msFirst:"First lesson",msFirstD:"Teach your first lesson",ms10:"10 lessons",ms10D:"Complete 10 lessons",ms50:"50 lessons",ms50D:"Complete 50 lessons",ms100h:"100 hours",ms100hD:"Teach 100 hours",msLoyal:"Loyal students",msLoyalD:"5 students come back",msFast:"Fast replier",msFastD:"Typical reply under 1 hour",nextH:"Next lesson",noNext:"No upcoming lessons yet.",noNextTip:"Add more time slots and keep your profile complete to get booked sooner.",nowL:"Now",minShort:"min",hrShort:"h",dayShort:"d",insNote:"Views and search appearances are counted once per person per day. Earnings come from your wallet; lessons from your schedule.",tzEgypt:"Times are in Egypt time (Cairo).",tzYours:"Times are shown in your time zone: {z}.",priceMax:"max 5,000 EGP",cairoTime:"Egypt time (Cairo)",rsWaitT:"You asked the student to move this lesson to",rsWithdraw:"Withdraw request",rsAskS:"Your teacher asked to move this lesson to:",accept:"Accept",decline:"Decline",rsFreeCancel:"If this time doesn't suit you, you can also cancel for a full refund.",pbOpenH:"Problem reported — payment on hold",pbOpenS:"We're reviewing it and will decide soon. You'll see the result here.",pbOpenT:"The student reported a problem with this lesson. The admin is reviewing; your payment is on hold until then.",pbReply:"Add your side",pbEditReply:"Edit your reply",holdS:"Something went wrong? You can report a problem for the next {x}.",holdT:"Payment is added to your balance in about {x} if no problem is reported.",pbBtn:"Report a problem",rsBtn:"Reschedule",rsPropose:"Ask to move",cxBtn:"Cancel",cxBy_student:"Cancelled by the student",cxBy_tutor:"Cancelled by the teacher",cxBy_admin:"Cancelled by Darsak",refunded:"refunded",pbDone_paid_teacher:"Problem reviewed: teacher paid",pbDone_refunded:"Problem reviewed: student refunded",pbDone_split:"Problem reviewed: split 50/50",noSlots:"This teacher has no times set.",noDates:"No dates available.",cxH:"Cancel this lesson?",cxTutor:"The student will get 100% of the price back.",cxFull:"You'll get {x} (100%) back to your balance.",cxHalf:"The lesson is in less than 24 hours: you'll get {x} (50%) back. The other half goes to the teacher.",cxReason:"Reason (optional)",keepL:"Keep the lesson",cxConfirm:"Yes, cancel",seePolicy:"Read the refund & cancellation policy",cxDone:"Lesson cancelled. {p}% refunded.",confirmL:"Confirm",rsH:"Move this lesson",rsHint:"Pick another time of this teacher. Lessons can be moved up to 24 hours before they start.",rsDone:"Lesson moved.",rsProposeHint:"Pick a new time. The student will be asked to accept it.",rsSent:"Request sent to the student.",rsAccepted:"New time accepted.",rsDeclined:"You kept the original time.",rsWithdrawn:"Request withdrawn.",pbH:"Report a problem",pbHint:"Your teacher's payment will be held while we check what happened. We'll also check who joined the classroom.",pbk_teacher_absent:"Teacher didn't come",pbk_tech:"Technical problem",pbk_short:"Lesson ended early",pbk_other:"Something else",pbk_auto_no_show:"Teacher never joined (auto)",pbWhat:"What happened?",pbSend:"Send report",pbSent:"Thanks — we received your report and will review it.",pbReplyHint:"Explain what happened from your side. The admin will read it before deciding.",pbAdminH:"Lesson problems to review",never:"never opened",attOpened:"Opened the classroom",attDaily:"Time in the video room (Daily)",attTogether:"Together",attChecked:"Checked",attNone:"Not checked yet.",attCheck:"Check attendance",pbReported:"reported",pbNotePh:"Note to both sides (optional)",pbPay:"Pay the teacher",pbSplit:"Split 50/50",pbRefund:"Refund the student",contactEmail:"Contact email (shown on the policy pages)",contactWa:"Contact WhatsApp",holdL:"Hours after the lesson ends before the teacher is paid",holdHelp:"Counted from the end of the lesson. Students can report a problem during this time; then the money goes to the teacher. 1 hour is the current setting.",agreeHtml:"I agree to the {terms} and the {privacy}.",termsT:"Terms of Use",privacyT:"Privacy Policy",forgotQ:"Forgot your password?",resetH:"Reset your password",resetHint:"Enter your account email. We'll send you a link to set a new password.",resetSend:"Send reset link",resetSentH:"Check your email",resetSent:"If an account exists for this email, a reset link is on its way. Open it on this device to set a new password. Check your spam folder too.",newPassH:"Set a new password",lastUpd:"Last updated",contactUs:"Contact us through the site.",trialL:"Trial lesson",trialTutorNote:"Trial: first lesson with this student — the fee goes to Darsak.",trialH:"First lesson = trial",trialYours:"Your first lesson with this teacher is a trial",trialSub:"{m} minutes for {p} (half price). Meet the teacher, then book full 50-minute lessons.",trialPriceL:"Trial price",trialCard:"Trial lesson: {p} · 25 min",pickTime:"Choose a time",prevWeek:"Previous week",nextWeek:"Next week",noTimesWeek:"No free times this week — try the next week.",noTimesAll:"This teacher has no free times in the next 4 weeks.",hoursH:"Your weekly hours",hoursSub:"Add the time ranges you can teach each day (Egypt time). Students can start a lesson every 30 minutes inside each range (e.g. 4:00 or 4:30).",lessonsPerWeek:"lesson times per week",unavailable:"Not available",addRange:"Add time",removeRange:"Remove this time range",copyAll:"Copy to all days",fromL:"From",toL:"To",saveHours:"Save hours",hoursNoApproval:"Hours are saved right away — no approval needed.",hoursSaved:"Your hours are saved. Students can book them now.",rangesOverlap:"Two time ranges overlap",hoursAfterProfile:"Save your profile below first, then set your weekly hours here.",tDoneHours:"Profile sent for review. Now set your weekly hours above.",trialTeachNote:"The first lesson each student books with you is a 25-minute trial at half price. The trial fee goes to Darsak; all following lessons pay you as usual.",trialConv:"{r} of trial students booked again",testJoinL:"Test mode: join lessons at any time",testJoinHelp:" — for testing only. Turn this off before real students use the site, so the classroom opens only 10 minutes before each lesson.",testBanner:"Test mode: you can join any time",role_student:"Student",role_tutor:"Teacher",role_admin:"Admin",iAm:"I am a",teachersOnly:"This page is for teacher accounts."},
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
moneyNav:"المالية",moneyH:"المالية",mComm:"عمولتك المكتسبة",mHeld:"محجوز لدروس قادمة",mStu:"أرصدة الطلاب",mTea:"مستحق للمدرّسين",mTop:"إجمالي الشحن المستلم",mWd:"إجمالي المدفوع للمدرّسين",checkFirst:"تأكد من وصول المبلغ في تطبيق إنستاباي أو البنك قبل الموافقة.",sendFirst:"أرسل المبلغ أولًا، ثم اضغط تم الإرسال.",layBoth:"كلاهما",layVideo:"الشاشة",layBoard:"السبورة",tPen:"قلم",tHl:"قلم تمييز",tLine:"خط",tRect:"مستطيل",tErase:"ممحاة",tUndo:"تراجع عن آخر رسم لي",tSave:"حفظ السبورة كصورة",tLock:"قفل / فتح السبورة للطلاب",tClear:"مسح هذه الصفحة",bLocked:"المدرّس قام بقفل السبورة.",bLockedT:"السبورة مقفلة: أنت فقط يمكنك الرسم.",tUpload:"ارفع ورقة عمل أو صورة أو PDF",pPrev:"الصفحة السابقة",pNext:"الصفحة التالية",pAdd:"أضف صفحة فارغة",pptHint:"لا يمكن فتح PowerPoint هنا. من PowerPoint اختر ملف ← حفظ باسم ← PDF، ثم ارفع ملف PDF.",readingPdf:"جارٍ فتح ملف PDF…",preparing:"جارٍ تجهيز الصفحة",uploading:"جارٍ رفع الصفحة",pdfMax:"تمت إضافة أول 30 صفحة فقط.",pdfFail:"تعذّر تحميل قارئ PDF. تأكد من الإنترنت.",imgFail:"تعذّر فتح هذا الملف.",fileType:"ارفع صورة أو ملف PDF.",loadingPage:"جارٍ تحميل الصفحة…",opensAt:"يفتح الفصل الساعة",winClosed:"تم إغلاق فصل هذا الدرس.",noLesson:"الدرس غير موجود.",noTime:"لا يوجد موعد محدد لهذا الدرس.",back:"العودة لدروسي",startsIn:"يبدأ بعد",timeLeft:"الوقت المتبقي",ended:"انتهى وقت الدرس",closesIn:"يُغلق الفصل بعد",fiveLeft:"متبقٍ 5 دقائق على نهاية الدرس.",account:"حسابي",accH:"حسابي",photo:"الصورة الشخصية",photoReq:"الصورة الشخصية (مطلوبة)",changePhoto:"اختر صورة",photoOk:"تم تحديث الصورة.",videoReq:"فيديو تعريفي من 1 إلى 2 دقيقة (مطلوب)",videoTip:"عرّف بنفسك، ما الذي تدرّسه، ولمن، وكيف تكون دروسك.",uploadVideo:"ارفع فيديو",recordVideo:"سجّل بالكاميرا",stopRec:"إيقاف",recMin:"سجّل دقيقة واحدة على الأقل. يتوقف التسجيل تلقائيًا عند 2:00.",videoLen:"يجب أن تكون مدة الفيديو التعريفي بين دقيقة ودقيقتين.",videoBig:"حجم الفيديو أكبر من 50 ميجابايت. سجّل بدقة 720p أو استخدم «سجّل بالكاميرا».",videoType:"ارفع فيديو بصيغة MP4 أو MOV أو WebM.",uploadingVideo:"جارٍ رفع الفيديو… لا تغلق الصفحة.",videoOk:"تم رفع الفيديو التعريفي.",camFail:"الكاميرا أو الميكروفون غير متاحين. اسمح بالوصول من المتصفح وحاول مرة أخرى.",needMedia:"من فضلك أضف صورتك الشخصية والفيديو التعريفي أولًا.",noPhoto:"لا توجد صورة بعد.",noVideo:"لا يوجد فيديو تعريفي بعد.",hasVideo:"فيديو تعريفي",lessonsDone:"دروس مكتملة",lessonDone1:"درس مكتمل",lessonsDoneT:"الدروس التي أكملتها",lessonsDoneS:"الدروس المكتملة",upcomingL:"الدروس القادمة",teachersH:"المدرّسون",noTeachers:"لا يوجد مدرّسون معتمدون بعد.",calendar:"التقويم",listV:"قائمة",prevM:"الشهر السابق",nextM:"الشهر التالي",todayB:"اليوم",noDay:"لا توجد دروس في هذا اليوم.",yourDays:"أيام تدريسك",recAskH:"بدء التسجيل؟",recAsk:"ستبدأ الكاميرا والميكروفون في تسجيل الفيديو التعريفي (من دقيقة إلى دقيقتين). هل أنت متأكد أنك تريد البدء؟",startRec:"ابدأ التسجيل",cancel:"إلغاء",recHint:"يمكنك الإيقاف في أي وقت. يجب أن تكون مدة الفيديو من دقيقة إلى دقيقتين ليتم حفظه، ويتوقف التسجيل تلقائيًا عند 2:00.",recShort:"تم إيقاف التسجيل. كان أقل من دقيقة لذلك لم يتم حفظه — سجّل مرة أخرى عندما تكون جاهزًا.",zIn:"تكبير",zOut:"تصغير",zWidth:"ملء العرض",zPage:"عرض الصفحة كاملة",tPan:"تحريك (اسحب لتمرير الصفحة)",zHint:"Ctrl + عجلة الماوس أو إصبعين للتكبير",accRemoved:"تم حذف هذا الحساب من قِبل الإدارة.",studentsNav:"الطلاب",messagesNav:"الرسائل",unreadL:"رسائل غير مقروءة",msgTeacher:"راسل المدرّس",msgStudent:"راسل الطالب",ipHandle:"عنوان إنستاباي",ipPhone:"رقم موبايل إنستاباي",accName:"اسم صاحب الحساب",wProvider:"المحفظة",wNumber:"رقم المحفظة",bankName:"البنك",bankHolder:"اسم صاحب الحساب",bankAcc:"رقم الحساب",iban:"رقم الآيبان IBAN",swift:"كود السويفت SWIFT",branch:"الفرع",bankNote:"بيانات بنكية أخرى",mWallet:"محفظة إلكترونية",step1:"حوّل المبلغ بإحدى الطرق الموضحة بالأسفل.",step2:"اكتب المبلغ ورقم مرجع التحويل، ثم اضغط «إرسال الطلب».",step3:"نراجع التحويل ونضيفه إلى رصيدك (عادةً خلال ساعات قليلة).",wdHow:"كيف نرسل لك أموالك؟",ipHandleOrPhone:"عنوان إنستاباي أو رقم الموبايل",bankAccOrIban:"رقم الحساب أو الآيبان",optional:"اختياري",setHelp:"املأ فقط الطرق التي تقبلها. سيرى الطالب كل طريقة في بطاقة واضحة مع زر نسخ لكل سطر.",payNote:"ملاحظة تظهر للطلاب (اختياري)",payNotePh:"مثال: اكتب اسمك في ملاحظة التحويل.",ipHandlePh:"yourname@instapay",ipPhonePh:"01xxxxxxxxx",wNumberPh:"01xxxxxxxxx",ibanPh:"EG00 0000 0000 0000 0000 0000 0000 0",layL:"شكل الدرس",fsOn:"ملء الشاشة",fsOff:"الخروج من ملء الشاشة",chPass:"تغيير كلمة المرور",updWaitH:"تعديلات في انتظار الموافقة",updWait:"تم إرسال ملفك المعدَّل إلى الإدارة. يرى الطلاب ملفك الحالي حتى تتم الموافقة.",updWithdraw:"إلغاء هذا الطلب",liveNote:"ملفك منشور. عند تعديله تُرسل التعديلات إلى الإدارة للموافقة أولًا.",updRejH:"لم تتم الموافقة على تعديلاتك الأخيرة.",adminNote:"ملاحظة الإدارة",updOk:"تمت الموافقة على تعديلاتك الأخيرة وهي منشورة الآن.",updResend:"إرسال التعديلات المحدّثة للموافقة",updSend:"إرسال التعديلات للموافقة",updSent:"تم الإرسال إلى الإدارة للموافقة.",updH:"تعديلات ملفات المدرّسين للمراجعة",field:"الحقل",before:"الحالي",after:"الجديد",noChanges:"لا توجد تغييرات ظاهرة.",notePh:"ملاحظة للمدرّس (اختياري)",videoShort:"الفيديو التعريفي",newPass:"كلمة المرور الجديدة",newPass2:"أعد كتابة كلمة المرور",savePass:"تحديث كلمة المرور",passShort:"يجب ألا تقل كلمة المرور عن 8 أحرف.",passMismatch:"كلمتا المرور غير متطابقتين.",passOk:"تم تحديث كلمة المرور.",tutorAcc:"يتم تعديل اسمك وصورتك والفيديو والواتساب من صفحة",seen:"تمت القراءة",sent:"تم الإرسال",noMsgsYet:"لا توجد رسائل بعد. ابدأ بالتحية",you:"أنت",noThreadsS:"لا توجد محادثات بعد. افتح ملف مدرّس واضغط «راسل المدرّس».",noThreadsT:"لا توجد محادثات بعد. سيظهر هنا الطلاب الذين يراسلونك.",pickThread:"اختر محادثة.",cantMsg:"لا يمكنك مراسلة هذا الشخص.",typeMsg:"اكتب رسالة…",send:"إرسال",newMsg:"رسالة جديدة",backL:"رجوع",addStu:"إضافة طالب",email:"البريد الإلكتروني",passwordL:"كلمة المرور",passAuto:"اتركها فارغة لإنشائها تلقائيًا",addStuBtn:"أضف الطالب",allStu:"كل الطلاب",searchStu:"ابحث بالاسم أو البريد أو الهاتف",loading:"جارٍ التحميل…",removedStu:"الطلاب المحذوفون",stuAdded:"تم إنشاء حساب الطالب.",shareOnce:"انسخ بيانات الدخول وأرسلها للطالب الآن — كلمة المرور تظهر مرة واحدة فقط.",lessonsN:"الدروس",joined:"انضم",removeStu:"حذف",restoreStu:"استرجاع",deleteStu:"حذف نهائي",noMatch:"لا يوجد طلاب مطابقون للبحث.",noStu:"لا يوجد طلاب بعد.",noRemoved:"لا يوجد طلاب محذوفون.",stuDeleted:"تم حذف الطالب.",stuRemoved:"تم حذف الطالب. لن يستطيع الدخول بعد الآن، مع الاحتفاظ بدروسه ومدفوعاته.",stuRestored:"تم استرجاع الطالب.",insightsNav:"الإحصائيات",insNoProfile:"أنشئ ملفك كمدرّس أولًا لترى الإحصائيات.",r30:"30 يومًا",r90:"90 يومًا",r365:"12 شهرًا",rAll:"كل الوقت",rWord30:"خلال آخر 30 يومًا",rWord90:"خلال آخر 90 يومًا",rWord365:"خلال آخر 12 شهرًا",rWordall:"منذ البداية",period:"الفترة",periodCol:"الفترة",gMorning:"صباح الخير",gAfternoon:"مساء الخير",gEvening:"مساء الخير",insSum:"ربحت {e} من {l} درسًا {p}.",insSumAll:"ربحت حتى الآن {e} من {l} درسًا.",vsPrevShort:"مقارنة بالفترة السابقة",vsPrev:"مقارنة بالفترة السابقة بنفس الطول",kEarn:"الأرباح",kLessons:"الدروس المكتملة",kStudents:"عدد الطلاب",kViews:"مشاهدات الملف",kConv:"نسبة الحجز",kConvHint:"الحجوزات ÷ مشاهدات الملف",kReply:"متوسط وقت الرد",hoursWord:"ساعة",newWord:"جديد",inSearch:"ظهور في البحث",answeredWord:"من المحادثات تم الرد عليها",noChatsYet:"لا توجد محادثات بعد",noChange:"بدون تغيير",newL:"جديد",earnH:"الأرباح عبر الوقت",earnSub:"المبالغ التي تُضاف لرصيدك بعد كل درس مكتمل (بعد خصم العمولة).",asTable:"عرض كجدول",weekOf:"أسبوع",lessonOne:"درس",lessonsWord:"دروس",goalH:"هدف الشهر",goalSet:"حدّد هدفًا",earnedWord:"تم ربحه",bookedWord:"محجوز (قادم)",goalOnTrack:"أنت في الطريق لتحقيق هدفك هذا الشهر!",goalLeft:"متبقٍ {x} — حوالي {n} دروس إضافية.",goalPh:"الهدف بالجنيه، مثلًا 5000",funnelH:"من البحث إلى الحجز",funnelSub:"كيف يجدك الطلاب وكم منهم يحجز.",fSearch:"ظهرت في البحث",fViews:"فتحوا ملفك",fChats:"محادثات جديدة",fBooked:"حجزوا درسًا",funnelNew:"يتم احتساب المشاهدات من اليوم، لذلك ستزيد الأرقام من الآن.",lessonsH:"الدروس",lessonsSub:"الدروس المكتملة في كل فترة.",cancelRate:"ملغاة",strengthH:"قوة الملف الشخصي",strengthSub:"الملف المكتمل يحصل على حجوزات أكثر.",sGreat:"ممتاز",sGood:"جيد",sLow:"يحتاج تحسين",improveP:"حسّن ملفي",chkPhoto:"صورة شخصية",chkVideo:"فيديو تعريفي",chkHeadline:"عنوان واضح (25 حرفًا أو أكثر)",chkBio:"نبذة مفصلة (300 حرف أو أكثر)",chkSlots:"10 مواعيد أسبوعية أو أكثر",chkLangs:"التدريس بلغتين أو أكثر",chkSubs:"مادتان أو أكثر",chkWa:"رقم واتساب",chkFast:"الرد خلال 3 ساعات",heatH:"متى يحجزك الطلاب",heatSub:"عدد الدروس المحجوزة في كل موعد (منذ البداية). المربعات المحددة هي المواعيد التي تتيحها.",topTime:"الموعد الأكثر طلبًا",hOffered:"موعد متاح لديك",hBooked:"دروس محجوزة",busiestDay:"أكثر يوم",occ7:"المحجوز خلال 7 أيام",hIsOffered:"هذا الموعد متاح لديك",hNotOffered:"ليس ضمن مواعيدك الحالية",marketH:"سعرك مقارنة بالسوق",marketSub:"المدرّسون المعتمدون الذين يدرّسون مادة واحدة على الأقل من موادك.",youPrice:"سعرك",median:"المتوسط",mHigh:"سعرك ضمن أعلى ربع بين {n} مدرّسين مشابهين — مناسب إذا كان ملفك وتقييماتك يدعمانه.",mLow:"سعرك ضمن أرخص ربع بين {n} مدرّسين مشابهين — يمكنك غالبًا رفع سعرك.",mMid:"سعرك في المنتصف بين {n} مدرّسين مشابهين.",mFew:"لا يوجد عدد كافٍ من المدرّسين المشابهين للمقارنة بعد.",topStuH:"أفضل طلابك",topStuSub:"{r} من طلابك عادوا لأكثر من درس.",lastL:"آخر درس",noStuYet:"سيظهر طلابك هنا بعد أول درس مكتمل.",viewsH:"مشاهدات الملف",viewsSub:"عدد من فتحوا ملفك الشخصي.",msH:"الإنجازات",msSub:"افتح الأوسمة مع تقدمك.",msFirst:"أول درس",msFirstD:"درّس أول درس لك",ms10:"10 دروس",ms10D:"أكمل 10 دروس",ms50:"50 درسًا",ms50D:"أكمل 50 درسًا",ms100h:"100 ساعة",ms100hD:"درّس 100 ساعة",msLoyal:"طلاب أوفياء",msLoyalD:"عودة 5 طلاب",msFast:"رد سريع",msFastD:"متوسط الرد أقل من ساعة",nextH:"الدرس القادم",noNext:"لا توجد دروس قادمة بعد.",noNextTip:"أضف مواعيد أكثر وأكمل ملفك لتحصل على حجوزات أسرع.",nowL:"الآن",minShort:"د",hrShort:"س",dayShort:"ي",insNote:"تُحسب المشاهدات والظهور في البحث مرة واحدة لكل شخص يوميًا. الأرباح من محفظتك، والدروس من جدولك.",tzEgypt:"المواعيد بتوقيت مصر (القاهرة).",tzYours:"المواعيد معروضة بتوقيتك المحلي: {z}.",priceMax:"الحد الأقصى 5,000 ج.م",cairoTime:"بتوقيت مصر (القاهرة)",rsWaitT:"طلبت من الطالب نقل الدرس إلى",rsWithdraw:"سحب الطلب",rsAskS:"طلب المدرّس نقل الدرس إلى:",accept:"موافقة",decline:"رفض",rsFreeCancel:"إذا لم يناسبك هذا الموعد يمكنك أيضًا الإلغاء مع استرداد كامل المبلغ.",pbOpenH:"تم الإبلاغ عن مشكلة — المبلغ معلّق",pbOpenS:"نراجع البلاغ وسنقرر قريبًا، وستظهر النتيجة هنا.",pbOpenT:"أبلغ الطالب عن مشكلة في هذا الدرس. الإدارة تراجع البلاغ، ومستحقاتك معلّقة حتى ذلك الحين.",pbReply:"أضف ردّك",pbEditReply:"تعديل ردّك",holdS:"حدثت مشكلة؟ يمكنك الإبلاغ خلال {x} القادمة.",holdT:"يُضاف المبلغ إلى رصيدك خلال حوالي {x} إذا لم يتم الإبلاغ عن مشكلة.",pbBtn:"الإبلاغ عن مشكلة",rsBtn:"تغيير الموعد",rsPropose:"طلب تغيير الموعد",cxBtn:"إلغاء",cxBy_student:"ألغاه الطالب",cxBy_tutor:"ألغاه المدرّس",cxBy_admin:"ألغته درسك",refunded:"تم استرداد",pbDone_paid_teacher:"تمت مراجعة المشكلة: تم الدفع للمدرّس",pbDone_refunded:"تمت مراجعة المشكلة: تم الاسترداد للطالب",pbDone_split:"تمت مراجعة المشكلة: تقسيم 50/50",noSlots:"لا توجد مواعيد لدى هذا المدرّس.",noDates:"لا توجد تواريخ متاحة.",cxH:"إلغاء هذا الدرس؟",cxTutor:"سيسترد الطالب 100% من السعر.",cxFull:"سيُعاد إلى رصيدك {x} (100%).",cxHalf:"الدرس بعد أقل من 24 ساعة: سيُعاد إليك {x} (50%)، ويحصل المدرّس على النصف الآخر.",cxReason:"السبب (اختياري)",keepL:"الإبقاء على الدرس",cxConfirm:"نعم، ألغِ الدرس",seePolicy:"اقرأ سياسة الاسترداد والإلغاء",cxDone:"تم إلغاء الدرس. تم استرداد {p}%.",confirmL:"تأكيد",rsH:"نقل هذا الدرس",rsHint:"اختر موعدًا آخر لدى نفس المدرّس. يمكن نقل الدرس حتى 24 ساعة قبل بدايته.",rsDone:"تم نقل الدرس.",rsProposeHint:"اختر موعدًا جديدًا، وسيُطلب من الطالب الموافقة عليه.",rsSent:"تم إرسال الطلب للطالب.",rsAccepted:"تمت الموافقة على الموعد الجديد.",rsDeclined:"تم الإبقاء على الموعد الأصلي.",rsWithdrawn:"تم سحب الطلب.",pbH:"الإبلاغ عن مشكلة",pbHint:"سيتم تعليق مستحقات المدرّس أثناء مراجعتنا لما حدث، وسنراجع أيضًا من دخل إلى الفصل.",pbk_teacher_absent:"المدرّس لم يحضر",pbk_tech:"مشكلة تقنية",pbk_short:"انتهى الدرس مبكرًا",pbk_other:"مشكلة أخرى",pbk_auto_no_show:"المدرّس لم يدخل (تلقائي)",pbWhat:"ماذا حدث؟",pbSend:"إرسال البلاغ",pbSent:"شكرًا — استلمنا بلاغك وسنراجعه.",pbReplyHint:"اشرح ما حدث من جهتك، وستقرأه الإدارة قبل اتخاذ القرار.",pbAdminH:"مشاكل دروس للمراجعة",never:"لم يدخل",attOpened:"فتح الفصل",attDaily:"المدة في غرفة الفيديو (Daily)",attTogether:"معًا",attChecked:"آخر فحص",attNone:"لم يتم الفحص بعد.",attCheck:"فحص الحضور",pbReported:"تم الإبلاغ",pbNotePh:"ملاحظة للطرفين (اختياري)",pbPay:"الدفع للمدرّس",pbSplit:"تقسيم 50/50",pbRefund:"استرداد للطالب",contactEmail:"بريد التواصل (يظهر في صفحات السياسات)",contactWa:"واتساب التواصل",holdL:"عدد الساعات بعد انتهاء الدرس قبل الدفع للمدرّس",holdHelp:"تُحسب من نهاية الدرس. يمكن للطالب الإبلاغ عن مشكلة خلال هذه المدة، ثم يُحوَّل المبلغ للمدرّس. الإعداد الحالي ساعة واحدة.",agreeHtml:"أوافق على {terms} و{privacy}.",termsT:"شروط الاستخدام",privacyT:"سياسة الخصوصية",forgotQ:"نسيت كلمة المرور؟",resetH:"استعادة كلمة المرور",resetHint:"اكتب البريد الإلكتروني لحسابك وسنرسل لك رابطًا لتعيين كلمة مرور جديدة.",resetSend:"إرسال الرابط",resetSentH:"راجع بريدك الإلكتروني",resetSent:"إذا كان هناك حساب بهذا البريد فسيصلك رابط الاستعادة. افتحه على هذا الجهاز لتعيين كلمة مرور جديدة، وراجع مجلد الرسائل غير المرغوب فيها أيضًا.",newPassH:"تعيين كلمة مرور جديدة",lastUpd:"آخر تحديث",contactUs:"تواصل معنا عبر الموقع.",trialL:"درس تجريبي",trialTutorNote:"درس تجريبي: أول درس مع هذا الطالب — الرسوم لدرسك.",trialH:"أول درس = درس تجريبي",trialYours:"أول درس لك مع هذا المدرّس درس تجريبي",trialSub:"{m} دقيقة مقابل {p} (نصف السعر). تعرّف على المدرّس ثم احجز دروسًا كاملة مدتها 50 دقيقة.",trialPriceL:"سعر الدرس التجريبي",trialCard:"درس تجريبي: {p} · 25 دقيقة",pickTime:"اختر الموعد",prevWeek:"الأسبوع السابق",nextWeek:"الأسبوع التالي",noTimesWeek:"لا توجد مواعيد متاحة هذا الأسبوع — جرّب الأسبوع التالي.",noTimesAll:"لا توجد مواعيد متاحة لدى هذا المدرّس خلال الأسابيع الأربعة القادمة.",hoursH:"مواعيدك الأسبوعية",hoursSub:"أضف الفترات التي يمكنك التدريس فيها كل يوم (بتوقيت مصر). يمكن للطالب بدء الدرس كل 30 دقيقة داخل كل فترة (مثلًا 4:00 أو 4:30).",lessonsPerWeek:"موعد درس في الأسبوع",unavailable:"غير متاح",addRange:"إضافة فترة",removeRange:"حذف هذه الفترة",copyAll:"نسخ لكل الأيام",fromL:"من",toL:"إلى",saveHours:"حفظ المواعيد",hoursNoApproval:"تُحفظ المواعيد فورًا — بدون موافقة الإدارة.",hoursSaved:"تم حفظ مواعيدك، ويمكن للطلاب حجزها الآن.",rangesOverlap:"فترتان متداخلتان",hoursAfterProfile:"احفظ ملفك بالأسفل أولًا، ثم حدّد مواعيدك الأسبوعية هنا.",tDoneHours:"تم إرسال ملفك للمراجعة. حدّد الآن مواعيدك الأسبوعية بالأعلى.",trialTeachNote:"أول درس يحجزه كل طالب معك هو درس تجريبي مدته 25 دقيقة بنصف السعر. رسوم الدرس التجريبي لدرسك، وكل الدروس التالية تُدفع لك كالمعتاد.",trialConv:"{r} من طلاب الدرس التجريبي حجزوا مرة أخرى",testJoinL:"وضع التجربة: الدخول إلى الدروس في أي وقت",testJoinHelp:" — للتجربة فقط. أوقفه قبل استخدام الطلاب الحقيقيين للموقع، ليفتح الفصل قبل كل درس بـ 10 دقائق فقط.",testBanner:"وضع التجربة: يمكنك الدخول في أي وقت",role_student:"طالب",role_tutor:"مدرّس",role_admin:"مدير",iAm:"أنا",teachersOnly:"هذه الصفحة لحسابات المدرّسين."}};
const SUBJ=[["math", "Mathematics", "رياضيات"], ["physics", "Physics", "فيزياء"], ["chem", "Chemistry", "كيمياء"], ["bio", "Biology", "أحياء"], ["science", "Science", "العلوم"], ["english", "English", "الإنجليزية"], ["arabic", "Arabic", "العربية"], ["french", "French", "الفرنسية"], ["german", "German", "الألمانية"], ["spanish", "Spanish", "الإسبانية"], ["italian", "Italian", "الإيطالية"], ["turkish", "Turkish", "التركية"], ["chinese", "Chinese", "الصينية"], ["japanese", "Japanese", "اليابانية"], ["russian", "Russian", "الروسية"], ["korean", "Korean", "الكورية"], ["ielts", "IELTS / TOEFL", "IELTS / TOEFL"], ["sat", "SAT / EST / ACT", "SAT / EST / ACT"], ["prog", "Programming", "برمجة"], ["webdev", "Web development", "تطوير المواقع"], ["cs", "Computer science", "علوم الحاسب"], ["ai", "Data science & AI", "علم البيانات والذكاء الاصطناعي"], ["office", "Microsoft Office & Excel", "مايكروسوفت أوفيس وإكسل"], ["design", "Graphic design", "التصميم الجرافيكي"], ["igcse", "IGCSE", "IGCSE"], ["alevel", "A-Level", "A-Level"], ["american", "American diploma", "الدبلومة الأمريكية"], ["ib", "IB (International Baccalaureate)", "البكالوريا الدولية IB"], ["thanaweya", "Thanaweya Amma", "الثانوية العامة"], ["primary", "Primary school (all subjects)", "المرحلة الابتدائية (كل المواد)"], ["kg", "Kindergarten & reading", "رياض الأطفال والقراءة"], ["quran", "Quran & Tajweed", "القرآن والتجويد"], ["islamic", "Islamic studies", "التربية الإسلامية"], ["history", "History", "التاريخ"], ["geography", "Geography", "الجغرافيا"], ["philosophy", "Philosophy & logic", "الفلسفة والمنطق"], ["psychology", "Psychology", "علم النفس"], ["economics", "Economics", "الاقتصاد"], ["accounting", "Accounting", "المحاسبة"], ["business", "Business & management", "إدارة الأعمال"], ["statistics", "Statistics", "الإحصاء"], ["uni", "University engineering", "هندسة جامعية"], ["medicine", "Medicine & nursing", "الطب والتمريض"], ["law", "Law", "القانون"], ["music", "Music", "الموسيقى"], ["art", "Art & drawing", "الرسم والفنون"], ["chess", "Chess", "الشطرنج"]];
const LANGS=[["ar","Arabic","العربية"],["en","English","الإنجليزية"],["fr","French","الفرنسية"],["de","German","الألمانية"],["es","Spanish","الإسبانية"],["it","Italian","الإيطالية"],["tr","Turkish","التركية"],["ru","Russian","الروسية"],["zh","Chinese","الصينية"],["ja","Japanese","اليابانية"],["ko","Korean","الكورية"],["hi","Hindi","الهندية"],["ur","Urdu","الأردية"],["fa","Persian","الفارسية"],["bn","Bengali","البنغالية"],["pt","Portuguese","البرتغالية"],["id","Indonesian","الإندونيسية"],["ms","Malay","الماليزية"],["tl","Filipino","الفلبينية"],["nl","Dutch","الهولندية"],["el","Greek","اليونانية"],["sv","Swedish","السويدية"],["pl","Polish","البولندية"],["uk","Ukrainian","الأوكرانية"],["ro","Romanian","الرومانية"],["he","Hebrew","العبرية"],["ku","Kurdish","الكردية"],["am","Amharic","الأمهرية"],["so","Somali","الصومالية"],["sw","Swahili","السواحيلية"],["ps","Pashto","البشتو"],["ta","Tamil","التاميلية"],["te","Telugu","التيلوغوية"],["mr","Marathi","الماراثية"],["gu","Gujarati","الغوجاراتية"],["pa","Punjabi","البنجابية"],["ml","Malayalam","المالايالامية"],["kn","Kannada","الكانادا"],["ne","Nepali","النيبالية"],["si","Sinhala","السنهالية"],["th","Thai","التايلاندية"],["vi","Vietnamese","الفيتنامية"],["my","Burmese","البورمية"],["km","Khmer","الخميرية"],["lo","Lao","اللاوية"],["mn","Mongolian","المنغولية"],["kk","Kazakh","الكازاخستانية"],["uz","Uzbek","الأوزبكية"],["az","Azerbaijani","الأذربيجانية"],["tg","Tajik","الطاجيكية"],["tk","Turkmen","التركمانية"],["ky","Kyrgyz","القيرغيزية"],["hy","Armenian","الأرمنية"],["ka","Georgian","الجورجية"],["sq","Albanian","الألبانية"],["sr","Serbian","الصربية"],["hr","Croatian","الكرواتية"],["bs","Bosnian","البوسنية"],["sl","Slovenian","السلوفانية"],["mk","Macedonian","المقدونية"],["bg","Bulgarian","البلغارية"],["cs","Czech","التشيكية"],["sk","Slovak","السلوفاكية"],["hu","Hungarian","الهنغارية"],["fi","Finnish","الفنلندية"],["da","Danish","الدانمركية"],["no","Norwegian","النرويجية"],["is","Icelandic","الأيسلندية"],["et","Estonian","الإستونية"],["lv","Latvian","اللاتفية"],["lt","Lithuanian","الليتوانية"],["ga","Irish","الأيرلندية"],["cy","Welsh","الويلزية"],["mt","Maltese","المالطية"],["eu","Basque","الباسكية"],["ca","Catalan","الكتالانية"],["gl","Galician","الجاليكية"],["af","Afrikaans","الأفريقانية"],["zu","Zulu","الزولو"],["xh","Xhosa","الخوسا"],["yo","Yoruba","اليوروبا"],["ig","Igbo","الإيجبو"],["ha","Hausa","الهوسا"],["mg","Malagasy","الملغاشي"],["rw","Kinyarwanda","الكينيارواندا"],["ti","Tigrinya","التغرينية"],["om","Oromo","الأورومية"],["tt","Tatar","التترية"],["ug","Uyghur","الأويغورية"],["be","Belarusian","البيلاروسية"],["lb","Luxembourgish","اللكسمبورغية"]];
const DAYS={en:["Sat","Sun","Mon","Tue","Wed","Thu","Fri"],ar:["السبت","الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة"]};
const HOURS=["10:00","14:00","17:00","19:00","21:00"];
const CTRY=[["Afghanistan", "af", ""], ["Albania", "al", ""], ["Algeria", "dz", "الجزائر"], ["Andorra", "ad", ""], ["Angola", "ao", ""], ["Antigua and Barbuda", "ag", ""], ["Argentina", "ar", ""], ["Armenia", "am", ""], ["Australia", "au", "أستراليا"], ["Austria", "at", "النمسا"], ["Azerbaijan", "az", ""], ["Bahamas", "bs", ""], ["Bahrain", "bh", "البحرين"], ["Bangladesh", "bd", ""], ["Barbados", "bb", ""], ["Belarus", "by", ""], ["Belgium", "be", "بلجيكا"], ["Belize", "bz", ""], ["Benin", "bj", ""], ["Bhutan", "bt", ""], ["Bolivia", "bo", ""], ["Bosnia and Herzegovina", "ba", ""], ["Botswana", "bw", ""], ["Brazil", "br", "البرازيل"], ["Brunei", "bn", ""], ["Bulgaria", "bg", ""], ["Burkina Faso", "bf", ""], ["Burundi", "bi", ""], ["Cambodia", "kh", ""], ["Cameroon", "cm", ""], ["Canada", "ca", "كندا"], ["Cape Verde", "cv", ""], ["Central African Republic", "cf", ""], ["Chad", "td", ""], ["Chile", "cl", ""], ["China", "cn", "الصين"], ["Colombia", "co", ""], ["Comoros", "km", ""], ["Congo", "cg", ""], ["Congo (DRC)", "cd", ""], ["Costa Rica", "cr", ""], ["Croatia", "hr", ""], ["Cuba", "cu", ""], ["Cyprus", "cy", ""], ["Czechia", "cz", ""], ["Denmark", "dk", ""], ["Djibouti", "dj", ""], ["Dominica", "dm", ""], ["Dominican Republic", "do", ""], ["Ecuador", "ec", ""], ["Egypt", "eg", "مصر"], ["El Salvador", "sv", ""], ["Equatorial Guinea", "gq", ""], ["Eritrea", "er", ""], ["Estonia", "ee", ""], ["Eswatini", "sz", ""], ["Ethiopia", "et", ""], ["Fiji", "fj", ""], ["Finland", "fi", ""], ["France", "fr", "فرنسا"], ["Gabon", "ga", ""], ["Gambia", "gm", ""], ["Georgia", "ge", ""], ["Germany", "de", "ألمانيا"], ["Ghana", "gh", ""], ["Greece", "gr", ""], ["Grenada", "gd", ""], ["Guatemala", "gt", ""], ["Guinea", "gn", ""], ["Guinea-Bissau", "gw", ""], ["Guyana", "gy", ""], ["Haiti", "ht", ""], ["Honduras", "hn", ""], ["Hong Kong", "hk", ""], ["Hungary", "hu", ""], ["Iceland", "is", ""], ["India", "in", "الهند"], ["Indonesia", "id", "إندونيسيا"], ["Iran", "ir", ""], ["Iraq", "iq", "العراق"], ["Ireland", "ie", "أيرلندا"], ["Italy", "it", "إيطاليا"], ["Ivory Coast", "ci", ""], ["Jamaica", "jm", ""], ["Japan", "jp", "اليابان"], ["Jordan", "jo", "الأردن"], ["Kazakhstan", "kz", ""], ["Kenya", "ke", "كينيا"], ["Kiribati", "ki", ""], ["Kosovo", "xk", ""], ["Kuwait", "kw", "الكويت"], ["Kyrgyzstan", "kg", ""], ["Laos", "la", ""], ["Latvia", "lv", ""], ["Lebanon", "lb", "لبنان"], ["Lesotho", "ls", ""], ["Liberia", "lr", ""], ["Libya", "ly", "ليبيا"], ["Liechtenstein", "li", ""], ["Lithuania", "lt", ""], ["Luxembourg", "lu", ""], ["Madagascar", "mg", ""], ["Malawi", "mw", ""], ["Malaysia", "my", "ماليزيا"], ["Maldives", "mv", ""], ["Mali", "ml", ""], ["Malta", "mt", ""], ["Marshall Islands", "mh", ""], ["Mauritania", "mr", "موريتانيا"], ["Mauritius", "mu", ""], ["Mexico", "mx", "المكسيك"], ["Micronesia", "fm", ""], ["Moldova", "md", ""], ["Monaco", "mc", ""], ["Mongolia", "mn", ""], ["Montenegro", "me", ""], ["Morocco", "ma", "المغرب"], ["Mozambique", "mz", ""], ["Myanmar", "mm", ""], ["Namibia", "na", ""], ["Nauru", "nr", ""], ["Nepal", "np", ""], ["Netherlands", "nl", "هولندا"], ["New Zealand", "nz", "نيوزيلندا"], ["Nicaragua", "ni", ""], ["Niger", "ne", ""], ["Nigeria", "ng", "نيجيريا"], ["North Korea", "kp", ""], ["North Macedonia", "mk", ""], ["Norway", "no", ""], ["Oman", "om", "عُمان"], ["Pakistan", "pk", "باكستان"], ["Palau", "pw", ""], ["Palestine", "ps", "فلسطين"], ["Panama", "pa", ""], ["Papua New Guinea", "pg", ""], ["Paraguay", "py", ""], ["Peru", "pe", ""], ["Philippines", "ph", "الفلبين"], ["Poland", "pl", ""], ["Portugal", "pt", ""], ["Qatar", "qa", "قطر"], ["Romania", "ro", ""], ["Russia", "ru", "روسيا"], ["Rwanda", "rw", ""], ["Saint Kitts and Nevis", "kn", ""], ["Saint Lucia", "lc", ""], ["Saint Vincent and the Grenadines", "vc", ""], ["Samoa", "ws", ""], ["San Marino", "sm", ""], ["Sao Tome and Principe", "st", ""], ["Saudi Arabia", "sa", "السعودية"], ["Senegal", "sn", ""], ["Serbia", "rs", ""], ["Seychelles", "sc", ""], ["Sierra Leone", "sl", ""], ["Singapore", "sg", ""], ["Slovakia", "sk", ""], ["Slovenia", "si", ""], ["Solomon Islands", "sb", ""], ["Somalia", "so", "الصومال"], ["South Africa", "za", "جنوب أفريقيا"], ["South Korea", "kr", "كوريا الجنوبية"], ["South Sudan", "ss", ""], ["Spain", "es", "إسبانيا"], ["Sri Lanka", "lk", ""], ["Sudan", "sd", "السودان"], ["Suriname", "sr", ""], ["Sweden", "se", "السويد"], ["Switzerland", "ch", "سويسرا"], ["Syria", "sy", "سوريا"], ["Taiwan", "tw", ""], ["Tajikistan", "tj", ""], ["Tanzania", "tz", ""], ["Thailand", "th", ""], ["Timor-Leste", "tl", ""], ["Togo", "tg", ""], ["Tonga", "to", ""], ["Trinidad and Tobago", "tt", ""], ["Tunisia", "tn", "تونس"], ["Turkey", "tr", "تركيا"], ["Turkmenistan", "tm", ""], ["Tuvalu", "tv", ""], ["UAE", "ae", "الإمارات"], ["Uganda", "ug", ""], ["Ukraine", "ua", ""], ["United Kingdom", "gb", "المملكة المتحدة"], ["United States", "us", "الولايات المتحدة"], ["Uruguay", "uy", ""], ["Uzbekistan", "uz", ""], ["Vanuatu", "vu", ""], ["Vatican City", "va", ""], ["Venezuela", "ve", ""], ["Vietnam", "vn", ""], ["Yemen", "ye", "اليمن"], ["Zambia", "zm", ""], ["Zimbabwe", "zw", ""], ["Other", "", "أخرى"]];
const COUNTRIES=CTRY.map(c=>c[0]);
const ctryOf=n=>CTRY.find(c=>c[0]===n)||null;
// ---------- phone numbers with a country code ----------
const DIAL={"af":"93","al":"355","dz":"213","ad":"376","ao":"244","ag":"1268","ar":"54","am":"374","au":"61","at":"43","az":"994","bs":"1242","bh":"973","bd":"880","bb":"1246","by":"375","be":"32","bz":"501","bj":"229","bt":"975","bo":"591","ba":"387","bw":"267","br":"55","bn":"673","bg":"359","bf":"226","bi":"257","kh":"855","cm":"237","ca":"1","cv":"238","cf":"236","td":"235","cl":"56","cn":"86","co":"57","km":"269","cg":"242","cd":"243","cr":"506","hr":"385","cu":"53","cy":"357","cz":"420","dk":"45","dj":"253","dm":"1767","do":"1809","ec":"593","eg":"20","sv":"503","gq":"240","er":"291","ee":"372","sz":"268","et":"251","fj":"679","fi":"358","fr":"33","ga":"241","gm":"220","ge":"995","de":"49","gh":"233","gr":"30","gd":"1473","gt":"502","gn":"224","gw":"245","gy":"592","ht":"509","hn":"504","hk":"852","hu":"36","is":"354","in":"91","id":"62","ir":"98","iq":"964","ie":"353","it":"39","ci":"225","jm":"1876","jp":"81","jo":"962","kz":"7","ke":"254","ki":"686","xk":"383","kw":"965","kg":"996","la":"856","lv":"371","lb":"961","ls":"266","lr":"231","ly":"218","li":"423","lt":"370","lu":"352","mg":"261","mw":"265","my":"60","mv":"960","ml":"223","mt":"356","mh":"692","mr":"222","mu":"230","mx":"52","fm":"691","md":"373","mc":"377","mn":"976","me":"382","ma":"212","mz":"258","mm":"95","na":"264","nr":"674","np":"977","nl":"31","nz":"64","ni":"505","ne":"227","ng":"234","kp":"850","mk":"389","no":"47","om":"968","pk":"92","pw":"680","ps":"970","pa":"507","pg":"675","py":"595","pe":"51","ph":"63","pl":"48","pt":"351","qa":"974","ro":"40","ru":"7","rw":"250","kn":"1869","lc":"1758","vc":"1784","ws":"685","sm":"378","st":"239","sa":"966","sn":"221","rs":"381","sc":"248","sl":"232","sg":"65","sk":"421","si":"386","sb":"677","so":"252","za":"27","kr":"82","ss":"211","es":"34","lk":"94","sd":"249","sr":"597","se":"46","ch":"41","sy":"963","tw":"886","tj":"992","tz":"255","th":"66","tl":"670","tg":"228","to":"676","tt":"1868","tn":"216","tr":"90","tm":"993","tv":"688","ae":"971","ug":"256","ua":"380","gb":"44","us":"1","uy":"598","uz":"998","vu":"678","va":"39","ve":"58","vn":"84","ye":"967","zm":"260","zw":"263"};
const TZC={"Africa/Cairo":"eg","Asia/Riyadh":"sa","Asia/Dubai":"ae","Asia/Kuwait":"kw","Asia/Qatar":"qa","Asia/Bahrain":"bh","Asia/Muscat":"om","Asia/Amman":"jo","Asia/Beirut":"lb","Asia/Baghdad":"iq","Asia/Damascus":"sy","Asia/Aden":"ye","Asia/Gaza":"ps","Asia/Hebron":"ps","Africa/Casablanca":"ma","Africa/Tunis":"tn","Africa/Algiers":"dz","Africa/Tripoli":"ly","Africa/Khartoum":"sd","Europe/Istanbul":"tr","Asia/Tehran":"ir","Europe/London":"gb","Europe/Paris":"fr","Europe/Berlin":"de","Europe/Madrid":"es","Europe/Rome":"it","America/New_York":"us","America/Chicago":"us","America/Los_Angeles":"us","America/Toronto":"ca","Asia/Karachi":"pk","Asia/Kolkata":"in","Asia/Dhaka":"bd","Asia/Jakarta":"id","Asia/Kuala_Lumpur":"my","Europe/Moscow":"ru","Asia/Shanghai":"cn","Asia/Tokyo":"jp","Australia/Sydney":"au"};
function ccDefault(){try{const c=S.profile?.country&&ctryOf(S.profile.country);if(c&&DIAL[c[1]])return c[1]}catch(e){}
  try{return TZC[Intl.DateTimeFormat().resolvedOptions().timeZone]||"eg"}catch(e){return "eg"}}
function splitPhone(v,def){const raw=String(v||"").trim().replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d));
  const dg=raw.replace(/[^\d+]/g,"");if(/^(\+|00)/.test(dg)){const n=dg.replace(/^(\+|00)/,"");let best=null;
    for(const [iso,c] of Object.entries(DIAL))if(n.startsWith(c)&&(!best||c.length>DIAL[best].length||(c.length===DIAL[best].length&&iso===def)))best=iso;
    if(best)return [best,n.slice(DIAL[best].length)]}
  const d2=dg.replace(/\+/g,"");if(/^01[0125]\d{8}$/.test(d2))return ["eg",d2.slice(1)]; // Egyptian mobile saved without a code
  return [def,d2]}
function upgradePhone(inp){if(inp._cc||!inp.isConnected)return;inp._cc=1;const def=ccDefault();const raw=inp.value;
  const wrap=document.createElement("div");wrap.className="phonef";const sel=document.createElement("select");sel.className="cc";sel.setAttribute("aria-label",t("ccL"));
  sel.innerHTML=ctrySorted().filter(c=>DIAL[c[1]]).map(c=>`<option value="${c[1]}">+${DIAL[c[1]]} · ${esc(ctryName(c[0]))}</option>`).join("");
  const vis=document.createElement("input");vis.type="tel";vis.inputMode="tel";vis.dir="ltr";vis.autocomplete="tel-national";vis.maxLength=16;vis.id=inp.id+"_n";vis.required=inp.required;vis.placeholder=t("phoneNumPh");
  const lb=inp.id&&document.querySelector(`label[for="${CSS.escape(inp.id)}"]`);if(lb)lb.htmlFor=vis.id;
  inp.required=false;inp.type="hidden";inp.before(wrap);wrap.append(sel,vis);
  Object.defineProperty(inp,"value",{configurable:true,get(){const n=vis.value.replace(/[^\d]/g,"").replace(/^0+/,"");return n?("+"+DIAL[sel.value]+" "+n):""},
    set(v){const [iso,n]=splitPhone(v,def);sel.value=DIAL[iso]?iso:def;vis.value=n}});
  inp.value=raw;const fire=()=>inp.dispatchEvent(new Event("input",{bubbles:true}));vis.addEventListener("input",fire);sel.addEventListener("change",fire);
  inp.focus=()=>vis.focus()}
new MutationObserver(()=>document.querySelectorAll("input[type=tel][data-cc]").forEach(upgradePhone)).observe(document.documentElement,{childList:true,subtree:true});

const ctryName=n=>{const c=ctryOf(n);if(!c)return n||"";if(lang==="ar"&&c[2])return c[2];if(lang!=="en"&&c[1]){const d=DNr("region");const v=d&&d.of(c[1].toUpperCase());if(v&&v!==c[1].toUpperCase())return v}return c[0]};
// countries A–Z in the visitor's language ("Other" last)
const ctrySorted=()=>{const co=(()=>{try{return new Intl.Collator(LOC[lang]||"en")}catch(e){return null}})();return CTRY.filter(c=>c[1]).map(c=>[c,ctryName(c[0])]).sort((a,b)=>co?co.compare(a[1],b[1]):a[1].localeCompare(b[1])).map(x=>x[0])};
const ctryOptions=(sel,withOther)=>ctrySorted().map(c=>`<option value="${esc(c[0])}"${c[0]===sel?" selected":""}>${esc(ctryName(c[0]))}</option>`).join("")+(withOther?`<option value="Other"${sel==="Other"?" selected":""}>${esc(ctryName("Other"))}</option>`:"");
const flagImg=(n,cls="flag")=>{const c=ctryOf(n);return c&&c[1]?`<img class="${cls}" src="https://flagcdn.com/w40/${c[1]}.png" srcset="https://flagcdn.com/w80/${c[1]}.png 2x" width="20" height="15" alt="" title="${esc(ctryName(n))}" loading="lazy">`:""};
const COLORS=["#7a1f2b","#c2410c","#7c3aed","#0369a1","#b45309","#be123c","#15803d","#4338ca"];

const $=s=>document.querySelector(s);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANGLIST=[["ar","العربية","Arabic"],["en","English","English"],["fr","Français","French"],["de","Deutsch","German"],["tr","Türkçe","Turkish"],["es","Español","Spanish"],["pt","Português","Portuguese"],["ru","Русский","Russian"],["zh","中文","Chinese"],["ja","日本語","Japanese"],["hi","हिन्दी","Hindi"],["bn","বাংলা","Bengali"],["ur","اردو","Urdu"],["fa","فارسی","Persian"],["id","Bahasa Indonesia","Indonesian"]];
// only languages whose pack is published are offered
const LANGS_READY=["ar","en","fr","de","tr","es"];{const all=LANGLIST.splice(0);LANGLIST.push(...all.filter(x=>LANGS_READY.includes(x[0])))}
const RTL=["ar","ur","fa"];const isRTL=l=>RTL.includes(l||lang);
const LOC={ar:"ar-EG",en:"en-GB",fr:"fr-FR",de:"de-DE",tr:"tr-TR",es:"es-ES",pt:"pt-BR",ru:"ru-RU",zh:"zh-CN",ja:"ja-JP",hi:"hi-IN",bn:"bn-BD",ur:"ur-PK",fa:"fa-IR",id:"id-ID"};
// first visit: use the device language when the site has it (Arabic otherwise)
const devLang=()=>{try{for(const l of (navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""])){const c=String(l).slice(0,2).toLowerCase();if(LANGLIST.some(x=>x[0]===c))return c}}catch(e){}return "ar"};
let lang="ar";try{lang=localStorage.getItem("darsak-lang")||devLang()}catch(e){lang=devLang()}if(!LANGLIST.some(x=>x[0]===lang))lang="ar";
const XL=()=>(window.DARSAK_I18N||{})[lang]||null;
const LANG_V="36";
function langReady(l){return l==="ar"||l==="en"||!!(window.DARSAK_I18N||{})[l]}
function loadLang(l){return new Promise(res=>{if(langReady(l))return res(true);const sc=document.createElement("script");sc.src="i18n/"+l+".js?v="+LANG_V;sc.onload=()=>res(true);sc.onerror=()=>res(false);document.head.appendChild(sc)})}
function applyLangPack(l){const P=(window.DARSAK_I18N||{})[l];if(!P)return;T[l]=Object.assign({},T.en,P.t||{});if(P.days)DAYS[l]=P.days}
async function setLang(l){if(!LANGLIST.some(x=>x[0]===l))return;if(!langReady(l)){toast("…");const ok=await loadLang(l);if(!ok){toast("Could not load this language. Check your connection.");return}}
  applyLangPack(l);lang=l;try{localStorage.setItem("darsak-lang",l)}catch(e){}closeM();$("#app").innerHTML="";render()}
Object.assign(T.en,{ratingL:"Rating",review1:"review",reviewsW:"reviews",newTeacher:"New teacher",unreadW:"unread",notifsH:"Notifications",
fDays:"Days",fTime:"Time of day",fMore:"More",tod_morning:"Morning",tod_afternoon:"Afternoon",tod_evening:"Evening",tod_night:"Night",r4plus:"4 stars & up",clearF:"Clear filters",sortBy:"Sort by",
sort_rec:"Recommended",sort_rating:"Top rated",sort_priceLo:"Lowest price",sort_priceHi:"Highest price",sort_lessons:"Most lessons",tzShown:"days and times in your time zone",
fromPkg:"Paid from your package",pkgLeftN:"{l} of {n} lessons left",reviewsH:"Reviews",noReviews:"No reviews yet.",noReviewsT:"No reviews yet. After each finished lesson, the student is asked to rate you.",
revInsSub:"What students say about you. A short, polite reply builds trust.",pkgAfterTrial:"After your trial lesson you can save up to {p}% with a package of 5 or 10 lessons.",
pkgActive:"Your package with this teacher",pkgUseHint:"Your next bookings with this teacher are paid from the package automatically.",pkgH:"Save with a package",pkgSub:"Pay once, then book 50-minute lessons whenever you like.",
saveX:"Save {x}",pkgConfirm:"Buy {n} lessons with {t} for {x}? The money is taken from your balance now.",pkgBuy:"Buy package",pkgTerms:"Unused lessons can be refunded to your balance at any time from “My wallet”.",
pkgBought:"Package bought! Now pick a time for your next lesson.",pk_active:"Active",pk_used:"Used up",pk_cancelled:"Refunded",pkgCancel:"Refund unused lessons ({x})",pkgCancelled:"{x} was returned to your balance.",
myPkgs:"My packages",noPkgs:"No packages yet. After a trial lesson, open the teacher's profile to save with 5 or 10 lessons.",hiddenL:"Hidden",tReply:"Teacher's reply:",editReply:"Edit reply",replyL:"Reply",
replyHint:"Your reply is shown to everyone under the review. Keep it short and polite.",editReview:"Edit your review of {t}",rateH:"Rate {t}",rateHint:"Your first name, stars and comment are shown on the teacher's profile.",
st1:"Poor",st2:"Fair",st3:"Good",st4:"Very good",st5:"Excellent",rvText:"Your comment",rvPh:"What did you like? How did the teacher help you?",saveReview:"Save review",postReview:"Post review",
reviewThanks:"Thank you! Your review is posted.",editReviewB:"Edit review",rateB:"Rate teacher",pkgLesson:"Package lesson",cxTutorPkg:"The lesson goes back to the student's package.",
cxPkg:"The lesson goes back to your package, so you can book it again.",revAdminH:"Latest reviews",showRev:"Show",hideRev:"Hide",mPkg:"Held in packages",
pkg5L:"Package of 5 lessons: discount %",pkg10L:"Package of 10 lessons: discount %",pkgSetHelp:"Teachers are paid from the discounted lesson price.",
emailNotifyL:"Email me",emailNotifyHelp:"lesson reminders (24 hours and 1 hour before), new bookings, cancellations and payments. You always see them under the bell icon too.",
noNotifs:"No notifications yet.",notifsEmailHint:"You can turn the emails on or off in",
nBooked:"{n} booked a lesson on {at}",nCancelled:"The lesson on {at} with {n} was cancelled",nMoved:"Your lesson with {n} moved to {at}",nReschedAsk:"{n} asks to move your lesson on {at} to {to}",
nProblem:"{n} reported a problem with the lesson on {at}",nReviewAsk:"How was your lesson with {n}? Tap to rate",nRemind24:"Reminder: lesson with {n} tomorrow, {at}",nRemind1:"Your lesson with {n} starts in 1 hour ({at})",
nTopOk:"Top-up of {x} approved",nTopNo:"Top-up of {x} was not approved",nWdPaid:"We sent you {x}",nWdNo:"Withdrawal of {x} rejected — the money is back in your balance",
nApproved:"Your teacher profile is live",nUpdOk:"Your profile changes were approved",nUpdNo:"Your profile changes were not approved",nReview:"{n} rated you {r}/5",nOther:"Update",
k_package_purchase:"Package bought",k_package_use:"Lesson from package",k_package_refund:"Package refund",discL:"discount",supBtn:"Help",supOpen:"Open help chat",supTitle:"Darsak help",supBotMode:"Assistant · answers in seconds",supHumanMode:"Darsak team · we reply as soon as we can",supBotName:"Darsak assistant",supTeam:"Darsak team",supYou:"You (Darsak)",supHello:"Hi! I'm Darsak's assistant. Ask me anything about lessons, booking, payments or teaching on Darsak. If you want someone from our team, just say so and I'll pass you over.",supTyping:"typing",supQ1:"How do I book a lesson?",supQ2:"How do I pay / top up?",supQ3:"What is the trial lesson?",supQ4:"How do cancellations and refunds work?",supQ5:"How can I teach on Darsak?",supTalkHuman:"Talk to a person",supWaiting:"Our team will also see this conversation and can reply here — the assistant keeps helping meanwhile.",supAnswered:"Our team replied. You can keep writing here.",supPh:"Type your question…",supGuestHint:"Leave your name and email so we can reach you if you leave the page.",supSentTeam:"Sent to the Darsak team",nameL:"Name",contactH:"Contact us",contactSub:"Questions, problems or suggestions — we're happy to help. Our assistant answers right away, and our team reads every message.",contactChat:"Chat with us",contactChatSub:"Instant answers + our team",contactMail:"Email us",contactFormH:"Send a message to our team",contactMsg:"Your message",contactMsgPh:"Write your question or problem in detail (for a lesson or payment, add the date).",contactReplyHint:"We reply in the chat on this site (and by notification if you're logged in), usually within one working day.",contactSent:"Message sent — we'll reply in the chat.",supInboxH:"Support inbox",supFOpen:"Open",supFAll:"All",supPick:"Choose a conversation.",supNone:"No conversations yet.",supGuest:"Guest",supSt_bot:"Assistant",supSt_waiting:"Needs reply",supSt_answered:"Answered",supSt_closed:"Closed",supEmailBtn:"Email",supClose:"Close",supReopen:"Reopen",supBackBot:"Hand back to assistant",supReplyPh:"Write your reply…",supReplyUser:"They'll see your reply in the chat and get a notification.",supReplyGuest:"Guest: they see your reply when they open the chat on the same device. To be sure, also reply by email.",supReplied:"Reply sent",supportNav:"Support",nSupport:"New support message from {n}: {p}",nSupportReply:"Darsak team replied: {p}",recFailH:"The recording didn't save",recCamStopped:"The camera stopped during the recording (another app may have taken it, or the camera was disconnected).",recStall:"The camera isn't sending video. Close other apps that use the camera (Zoom, Teams, WhatsApp…), then stop and record again.",recTip1:"Close other apps or browser tabs that use the camera.",recTip2:"Keep this page open and in front while recording.",recTip3:"Or record the video with your phone camera and upload the file — this always works.",recUploadInstead:"Upload a video file instead",recFailed:"The recording didn't save properly (only {s} seconds were captured). Please record again — or record with your phone camera and upload the file.",recChecking:"Checking your recording…",instBtn:"Install the app",instNow:"Install now",instH:"Install the Darsak app",instSub:"Free · no app store needed · updates by itself",instIos1:"Tap the Share button at the bottom of Safari.",instIos2:"Scroll down and tap “Add to Home Screen”, then “Add”.",instIos3:"Open Darsak from the new د icon on your home screen, then turn on notifications in “My account”.",instIosSafari:"Open this page in Safari (iPhone only allows installing from Safari).",instAnd1:"Tap the ⋮ menu at the top right of Chrome.",instAnd2:"Tap “Install app” or “Add to Home screen”, then “Install”.",instAnd3:"Open Darsak from the new د icon on your home screen.",instPc1:"Click the install icon at the right end of the address bar (a small screen with a down arrow), or the ⋮ / ⋯ menu → “Install Darsak”.",instPc2:"Darsak opens in its own window and appears in your Start menu / Dock.",instAfter:"The app opens full screen, keeps you logged in and shows lesson reminders as phone notifications.",instShare:"Send this link to students and teachers:",copyL:"Copy",copiedT:"Link copied",installedT:"Darsak was installed",pushH:"Notifications on this phone / computer",pushOnTxt:"On — you get lesson reminders (24 hours and 1 hour before), bookings, cancellations and payments here, even when Darsak is closed.",pushOffTxt:"Get lesson reminders and updates as notifications on this device. Free, and you can turn them off any time.",pushBlocked:"Notifications are blocked for Darsak in this browser. Open the browser's site settings (the lock icon next to the address), allow Notifications, then reload.",pushIos:"On iPhone: tap Share then “Add to Home Screen”, open Darsak from the new icon, then turn notifications on here.",pushUnsupported:"This browser can't show notifications. Try Chrome, Edge, Firefox or Safari (on iPhone: add Darsak to the Home Screen first).",pushIosFirst:"On iPhone, add Darsak to the Home Screen first (Share → Add to Home Screen).",pushTest:"Send a test",pushTurnOff:"Turn off on this device",pushTurnOn:"Turn on notifications",pushOnToast:"Notifications are on",pushTestSent:"Test sent — it should pop up in a few seconds",pushDenied:"You didn't allow notifications. You can allow them later from the browser's site settings.",pushNagTxt:"Never miss a lesson: get reminders on this device 1 hour before each lesson.",notNow:"Not now",nTest:"Notifications work",verifiedL:"Verified",verifiedHelp:"Darsak checked this teacher's ID or certificates",verifiedOnly:"Verified teachers",verifyB:"Mark verified",unverifyB:"Remove badge",verifiedOn:"Verified on",nVerified:"Your profile is now verified — the badge shows on your card",hiddenNums:"Phone numbers, e-mails, Instagram and other social accounts are hidden automatically. Keep lessons and payments on Darsak — it protects you if something goes wrong.",mTrial:"Trial lessons income (100% Darsak)",mTrialN:"{n} trial lessons taught · teachers get nothing for trials",mTrialUp:"Upcoming trial lessons (paid, not yet taught)",mTotal:"Darsak total income (commission + trials)"});
Object.assign(T.ar,{ratingL:"التقييم",review1:"تقييم",reviewsW:"تقييمات",newTeacher:"مدرّس جديد",unreadW:"غير مقروءة",notifsH:"الإشعارات",
fDays:"الأيام",fTime:"وقت الدرس",fMore:"المزيد",tod_morning:"صباحًا",tod_afternoon:"ظهرًا",tod_evening:"مساءً",tod_night:"ليلًا",r4plus:"4 نجوم فأكثر",clearF:"مسح الفلاتر",sortBy:"ترتيب حسب",
sort_rec:"الأنسب",sort_rating:"الأعلى تقييمًا",sort_priceLo:"الأقل سعرًا",sort_priceHi:"الأعلى سعرًا",sort_lessons:"الأكثر دروسًا",tzShown:"الأيام والأوقات بتوقيتك",
fromPkg:"مدفوع من باقتك",pkgLeftN:"متبقٍ {l} من {n} دروس",reviewsH:"التقييمات",noReviews:"لا توجد تقييمات بعد.",noReviewsT:"لا توجد تقييمات بعد. بعد كل درس مكتمل يُطلب من الطالب تقييمك.",
revInsSub:"ما يقوله الطلاب عنك. ردّ قصير ولطيف يبني الثقة.",pkgAfterTrial:"بعد الدرس التجريبي يمكنك التوفير حتى {p}% بباقة من 5 أو 10 دروس.",
pkgActive:"باقتك مع هذا المدرّس",pkgUseHint:"حجوزاتك القادمة مع هذا المدرّس تُدفع من الباقة تلقائيًا.",pkgH:"وفّر مع باقة",pkgSub:"ادفع مرة واحدة، ثم احجز دروسًا مدتها 50 دقيقة وقتما تشاء.",
saveX:"وفّر {x}",pkgConfirm:"شراء {n} دروس مع {t} مقابل {x}؟ سيُخصم المبلغ من رصيدك الآن.",pkgBuy:"اشترِ الباقة",pkgTerms:"يمكنك استرداد الدروس غير المستخدمة إلى رصيدك في أي وقت من «محفظتي».",
pkgBought:"تم شراء الباقة! اختر الآن موعد درسك القادم.",pk_active:"نشطة",pk_used:"مكتملة",pk_cancelled:"مستردة",pkgCancel:"استرداد الدروس المتبقية ({x})",pkgCancelled:"تمت إعادة {x} إلى رصيدك.",
myPkgs:"باقاتي",noPkgs:"لا توجد باقات بعد. بعد الدرس التجريبي افتح ملف المدرّس لتوفّر بباقة 5 أو 10 دروس.",hiddenL:"مخفي",tReply:"رد المدرّس:",editReply:"تعديل الرد",replyL:"رد",
replyHint:"ردّك يظهر للجميع تحت التقييم. اجعله قصيرًا ولطيفًا.",editReview:"عدّل تقييمك لـ {t}",rateH:"قيّم {t}",rateHint:"يظهر اسمك الأول والنجوم وتعليقك في ملف المدرّس.",
st1:"ضعيف",st2:"مقبول",st3:"جيد",st4:"جيد جدًا",st5:"ممتاز",rvText:"تعليقك",rvPh:"ما الذي أعجبك؟ كيف ساعدك المدرّس؟",saveReview:"حفظ التقييم",postReview:"نشر التقييم",
reviewThanks:"شكرًا! تم نشر تقييمك.",editReviewB:"تعديل التقييم",rateB:"قيّم المدرّس",pkgLesson:"درس من باقة",cxTutorPkg:"يعود الدرس إلى باقة الطالب.",
cxPkg:"يعود الدرس إلى باقتك لتحجزه مرة أخرى.",revAdminH:"أحدث التقييمات",showRev:"إظهار",hideRev:"إخفاء",mPkg:"محجوز في الباقات",
pkg5L:"باقة 5 دروس: نسبة الخصم %",pkg10L:"باقة 10 دروس: نسبة الخصم %",pkgSetHelp:"يُحسب أجر المدرّس من سعر الدرس بعد الخصم.",
emailNotifyL:"أرسل لي بريدًا إلكترونيًا",emailNotifyHelp:"تذكير بالدروس (قبل 24 ساعة وقبل ساعة)، والحجوزات الجديدة، والإلغاء، والمدفوعات. ستجدها دائمًا أيضًا تحت أيقونة الجرس.",
noNotifs:"لا توجد إشعارات بعد.",notifsEmailHint:"يمكنك تشغيل أو إيقاف رسائل البريد من",
nBooked:"حجز {n} درسًا يوم {at}",nCancelled:"تم إلغاء درس {at} مع {n}",nMoved:"تم نقل درسك مع {n} إلى {at}",nReschedAsk:"يطلب {n} نقل درس {at} إلى {to}",
nProblem:"أبلغ {n} عن مشكلة في درس {at}",nReviewAsk:"كيف كان درسك مع {n}؟ اضغط للتقييم",nRemind24:"تذكير: درس مع {n} غدًا، {at}",nRemind1:"درسك مع {n} يبدأ خلال ساعة ({at})",
nTopOk:"تمت الموافقة على شحن {x}",nTopNo:"لم تتم الموافقة على شحن {x}",nWdPaid:"أرسلنا لك {x}",nWdNo:"تم رفض سحب {x} وأُعيد المبلغ إلى رصيدك",
nApproved:"ملفك كمدرّس منشور الآن",nUpdOk:"تمت الموافقة على تعديلات ملفك",nUpdNo:"لم تتم الموافقة على تعديلات ملفك",nReview:"قيّمك {n} بـ {r}/5",nOther:"تحديث",
k_package_purchase:"شراء باقة",k_package_use:"درس من باقة",k_package_refund:"استرداد باقة",discL:"خصم",supBtn:"مساعدة",supOpen:"افتح محادثة المساعدة",supTitle:"مساعدة درسك",supBotMode:"المساعد · يرد خلال ثوانٍ",supHumanMode:"فريق درسك · نرد في أقرب وقت",supBotName:"مساعد درسك",supTeam:"فريق درسك",supYou:"أنت (درسك)",supHello:"أهلًا! أنا مساعد درسك. اسألني عن الدروس أو الحجز أو الدفع أو التدريس على درسك. ولو عايز حد من فريقنا، قول كده وهحوّلك فورًا.",supTyping:"يكتب",supQ1:"كيف أحجز درسًا؟",supQ2:"كيف أدفع / أشحن رصيدي؟",supQ3:"ما هو الدرس التجريبي؟",supQ4:"كيف يتم الإلغاء والاسترداد؟",supQ5:"كيف أصبح مدرّسًا على درسك؟",supTalkHuman:"تحدّث مع شخص",supWaiting:"فريقنا سيرى هذه المحادثة ويمكنه الرد هنا — والمساعد يكمل مساعدتك في الوقت نفسه.",supAnswered:"رد فريقنا عليك. يمكنك متابعة الكتابة هنا.",supPh:"اكتب سؤالك…",supGuestHint:"اترك اسمك وبريدك لنتمكن من الرد عليك إذا غادرت الصفحة.",supSentTeam:"تم الإرسال إلى فريق درسك",nameL:"الاسم",contactH:"تواصل معنا",contactSub:"أسئلة أو مشاكل أو اقتراحات — يسعدنا مساعدتك. المساعد يرد فورًا، وفريقنا يقرأ كل رسالة.",contactChat:"تحدّث معنا",contactChatSub:"إجابات فورية + فريقنا",contactMail:"راسلنا بالبريد",contactFormH:"أرسل رسالة إلى فريقنا",contactMsg:"رسالتك",contactMsgPh:"اكتب سؤالك أو المشكلة بالتفصيل (إذا كانت عن درس أو دفع أضف التاريخ).",contactReplyHint:"نرد في المحادثة على الموقع (وبإشعار إذا كنت مسجّل الدخول)، عادةً خلال يوم عمل.",contactSent:"تم إرسال رسالتك — سنرد في المحادثة.",supInboxH:"صندوق الدعم",supFOpen:"مفتوحة",supFAll:"الكل",supPick:"اختر محادثة.",supNone:"لا توجد محادثات بعد.",supGuest:"زائر",supSt_bot:"المساعد",supSt_waiting:"تحتاج رد",supSt_answered:"تم الرد",supSt_closed:"مغلقة",supEmailBtn:"بريد",supClose:"إغلاق",supReopen:"إعادة فتح",supBackBot:"أعدها للمساعد",supReplyPh:"اكتب ردك…",supReplyUser:"سيرى ردك في المحادثة ويصله إشعار.",supReplyGuest:"زائر: يرى ردك عندما يفتح المحادثة من نفس الجهاز. للتأكد، رد عليه بالبريد أيضًا.",supReplied:"تم إرسال الرد",supportNav:"الدعم",nSupport:"رسالة دعم جديدة من {n}: {p}",nSupportReply:"رد فريق درسك: {p}",recFailH:"لم يُحفظ التسجيل",recCamStopped:"توقفت الكاميرا أثناء التسجيل (ربما استخدمها تطبيق آخر أو تم فصلها).",recStall:"الكاميرا لا ترسل فيديو. أغلق التطبيقات الأخرى التي تستخدم الكاميرا (Zoom، Teams، واتساب…) ثم أوقف وسجّل من جديد.",recTip1:"أغلق التطبيقات أو التبويبات الأخرى التي تستخدم الكاميرا.",recTip2:"اترك هذه الصفحة مفتوحة وفي المقدمة أثناء التسجيل.",recTip3:"أو صوّر الفيديو بكاميرا هاتفك وارفع الملف — هذه الطريقة تعمل دائمًا.",recUploadInstead:"ارفع ملف فيديو بدلًا من ذلك",recFailed:"لم يُحفظ التسجيل بشكل صحيح (تم التقاط {s} ثانية فقط). سجّل مرة أخرى، أو صوّر الفيديو بكاميرا هاتفك وارفع الملف.",recChecking:"جارٍ التحقق من التسجيل…",instBtn:"حمّل التطبيق",instNow:"ثبّت الآن",instH:"تثبيت تطبيق درسك",instSub:"مجانًا · بدون متجر تطبيقات · يتحدّث تلقائيًا",instIos1:"اضغط زر المشاركة أسفل متصفح Safari.",instIos2:"انزل واضغط «إضافة إلى الشاشة الرئيسية» ثم «إضافة».",instIos3:"افتح درسك من أيقونة د الجديدة على الشاشة الرئيسية، ثم فعّل الإشعارات من «حسابي».",instIosSafari:"افتح هذه الصفحة في Safari (الآيفون يسمح بالتثبيت من Safari فقط).",instAnd1:"اضغط قائمة ⋮ أعلى يمين متصفح Chrome.",instAnd2:"اضغط «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية» ثم «تثبيت».",instAnd3:"افتح درسك من أيقونة د الجديدة على الشاشة الرئيسية.",instPc1:"اضغط أيقونة التثبيت في نهاية شريط العنوان (شاشة صغيرة عليها سهم)، أو قائمة ⋮ / ⋯ ← «تثبيت درسك».",instPc2:"سيفتح درسك في نافذة خاصة به ويظهر في قائمة ابدأ / Dock.",instAfter:"التطبيق يفتح بملء الشاشة، ويحفظ تسجيل دخولك، ويرسل تذكيرات الدروس كإشعارات على الهاتف.",instShare:"أرسل هذا الرابط للطلاب والمدرّسين:",copyL:"نسخ",copiedT:"تم نسخ الرابط",installedT:"تم تثبيت درسك",pushH:"الإشعارات على هذا الهاتف / الكمبيوتر",pushOnTxt:"مفعّلة — ستصلك تذكيرات الدروس (قبل 24 ساعة وقبل ساعة) والحجوزات والإلغاء والمدفوعات هنا، حتى لو كان درسك مغلقًا.",pushOffTxt:"استقبل تذكيرات الدروس والتحديثات كإشعارات على هذا الجهاز. مجانًا، ويمكنك إيقافها في أي وقت.",pushBlocked:"الإشعارات محظورة لموقع درسك في هذا المتصفح. افتح إعدادات الموقع (علامة القفل بجوار العنوان) واسمح بالإشعارات ثم أعد تحميل الصفحة.",pushIos:"على الآيفون: اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية»، وافتح درسك من الأيقونة الجديدة، ثم فعّل الإشعارات من هنا.",pushUnsupported:"هذا المتصفح لا يدعم الإشعارات. جرّب Chrome أو Edge أو Firefox أو Safari (على الآيفون: أضف درسك إلى الشاشة الرئيسية أولًا).",pushIosFirst:"على الآيفون أضف درسك إلى الشاشة الرئيسية أولًا (مشاركة ← إضافة إلى الشاشة الرئيسية).",pushTest:"إرسال إشعار تجريبي",pushTurnOff:"إيقاف على هذا الجهاز",pushTurnOn:"تفعيل الإشعارات",pushOnToast:"تم تفعيل الإشعارات",pushTestSent:"تم الإرسال — سيظهر الإشعار خلال ثوانٍ",pushDenied:"لم تسمح بالإشعارات. يمكنك السماح بها لاحقًا من إعدادات الموقع في المتصفح.",pushNagTxt:"لا تفوّت أي درس: فعّل التذكير على هذا الجهاز قبل كل درس بساعة.",notNow:"ليس الآن",nTest:"الإشعارات تعمل",verifiedL:"موثّق",verifiedHelp:"تحقّق درسك من هوية المدرّس أو شهاداته",verifiedOnly:"مدرّسون موثّقون",verifyB:"توثيق المدرّس",unverifyB:"إزالة التوثيق",verifiedOn:"تم التوثيق في",nVerified:"تم توثيق ملفك — الشارة تظهر الآن على بطاقتك",hiddenNums:"أرقام الهواتف والإيميلات وحسابات إنستجرام وباقي مواقع التواصل تُخفى تلقائيًا. احجز وادفع داخل درسك — هذا يحميك إذا حدثت أي مشكلة.",mTrial:"دخل الدروس التجريبية (100% لدرسك)",mTrialN:"{n} درسًا تجريبيًا · لا يحصل المدرّس على شيء من الدروس التجريبية",mTrialUp:"دروس تجريبية قادمة (مدفوعة ولم تُدرَّس بعد)",mTotal:"إجمالي دخل درسك (العمولة + الدروس التجريبية)"});
Object.assign(T.en,{byL:"by",ctryShown:"Students see this flag on your card.",ctryFromL:"Teacher from",anyCtry:"Any country",
tgTools:"Drawing tools",tgColor:"Colour and size",tgEdit:"Edit",tgPages:"Pages",tSize:"Size",pDel:"Delete this page",pDelAll:"Delete all pages",pDeleted:"Page deleted",pAllDeleted:"All pages deleted",
heroPill:"{n} teachers ready to teach",h1a:"Learn faster with",h1b:"the right",h1c:"teacher.",whatLearn:"What do you want to learn?",findTutors:"Find teachers",
trust1:"Trial lesson at half price",trust2:"Book any half hour",trust3:"Arabic and English",heroRating:"average lesson rating from {n} reviews",heroTrial:"off your first lesson with each teacher: a 25-minute trial",
heroSafeH:"Your money is safe",heroSafe:"Teachers are paid only after the lesson takes place.",howH:"How it works",how1:"Find your teacher",how1D:"Filter by subject, price, country and time, and watch intro videos.",
how2:"Book a trial",how2D:"Pick a time that suits you, even 4:30. The first lesson is half price.",how3:"Start learning",how3D:"Meet in your private video classroom with a shared whiteboard.",
topTutors:"Teachers for you",bookTrial:"Book trial lesson",lesson50:"50-min lesson",newBadge:"New",ctaH:"Become a teacher on Darsak",ctaP:"Teach online from home, set your own hours and price, and get paid for every lesson.",ctaB:"Start teaching",
footLearn:"Learn",footTeach:"Teach",footHelp:"Help",footTag:"One-to-one online lessons with great teachers, in Arabic and English."});
Object.assign(T.ar,{byL:"من",ctryShown:"يرى الطلاب هذا العلم على بطاقتك.",ctryFromL:"المدرّس من",anyCtry:"أي دولة",
tgTools:"أدوات الرسم",tgColor:"اللون والحجم",tgEdit:"تعديل",tgPages:"الصفحات",tSize:"الحجم",pDel:"حذف هذه الصفحة",pDelAll:"حذف كل الصفحات",pDeleted:"تم حذف الصفحة",pAllDeleted:"تم حذف كل الصفحات",
heroPill:"{n} مدرّس جاهز للتدريس",h1a:"تعلّم أسرع مع",h1b:"المدرّس",h1c:"المناسب لك.",whatLearn:"ماذا تريد أن تتعلّم؟",findTutors:"ابحث عن مدرّس",
trust1:"درس تجريبي بنصف السعر",trust2:"احجز على أي نصف ساعة",trust3:"بالعربية والإنجليزية",heroRating:"متوسط تقييم الدروس من {n} تقييم",heroTrial:"خصم على أول درس مع كل مدرّس: درس تجريبي 25 دقيقة",
heroSafeH:"أموالك في أمان",heroSafe:"لا يحصل المدرّس على أجره إلا بعد انعقاد الدرس.",howH:"كيف يعمل درسك",how1:"اختر مدرّسك",how1D:"صفِّ حسب المادة والسعر والدولة والوقت، وشاهد الفيديو التعريفي.",
how2:"احجز درسًا تجريبيًا",how2D:"اختر الوقت المناسب لك، حتى 4:30. أول درس بنصف السعر.",how3:"ابدأ التعلّم",how3D:"قابل مدرّسك في فصلك الخاص بالفيديو مع سبورة مشتركة.",
topTutors:"مدرّسون لك",bookTrial:"احجز درسًا تجريبيًا",lesson50:"درس 50 دقيقة",newBadge:"جديد",ctaH:"انضم كمدرّس في درسك",ctaP:"درّس أونلاين من بيتك، وحدد مواعيدك وسعرك، واحصل على أجرك عن كل درس.",ctaB:"ابدأ التدريس",
footLearn:"تعلّم",footTeach:"درّس",footHelp:"مساعدة",footTag:"دروس أونلاين فردية مع أفضل المدرّسين، بالعربية والإنجليزية."});
Object.assign(T.en,{"openPhoto": "Open photo", "chatsTab": "Chats", "archivedTab": "Archived", "photoMsg": "Photo", "noArchived": "No archived chats. Archive a chat to hide it from your list; it comes back when the other person writes again.", "archiveB": "Archive", "unarchiveB": "Unarchive", "attachPhoto": "Send a photo", "archivedT": "Chat archived", "unarchivedT": "Chat moved back to your chats", "photoReady": "Photo ready to send. Add a message if you like.", "removeL": "Remove", "photoOnly": "Please choose a photo (JPG, PNG or WebP).", "photoBig": "This photo is too large. Please choose a smaller one.", "contactHiddenT": "Contact details (phone, e-mail, Instagram…) were hidden from your message.", "openFull": "Open full size", "languageL": "Language", "langNote": "The whole website changes to this language. Teachers' profiles stay in the language they wrote them in.", "settingsH": "Settings", "themeL": "Appearance", "themeAuto": "Like my device", "themeLight": "Light", "themeDark": "Dark", "helpH": "Help", "guideOpen": "Show me how Darsak works", "guideOpenD": "A short step-by-step tour for students and teachers", "faqH": "FAQ", "faqD": "Answers to the most common questions", "contactD": "Chat with our assistant or write to the team", "installD": "Use Darsak like an app on your phone or computer", "accountD": "Your name, password and e-mail settings", "guideStudent": "Student guide", "guideTeacher": "Teacher guide", "guideGuest": "Welcome to Darsak", "guideSkip": "Skip", "guideGo": "Take me there", "guideDone": "Got it", "nextL": "Next", "guideBye": "You can open this guide again any time from Settings.", "gS1": "Find your teacher", "gS1D": "Use the filters on the home page: subject, price, country, days and time. Open a teacher's profile to watch the intro video, read reviews and see free times.", "gS2": "Top up your wallet", "gS2D": "Go to My wallet and send money by InstaPay, mobile wallet or bank transfer, then upload the receipt. We add the amount to your balance after checking it, usually within a few hours.", "gS3": "Book a trial lesson", "gS3D": "Your first lesson with each teacher is a 25-minute trial at half price. Pick a free time in the calendar (lessons can start every 30 minutes, e.g. 4:30) and confirm. The price is taken from your balance.", "gS4": "Join your lesson", "gS4D": "Open My lessons and tap Join lesson a few minutes before the start. Allow the camera and microphone. You will see your teacher and a shared whiteboard where both of you can write.", "gS5": "Chat and rate", "gS5D": "Use Messages to ask your teacher questions and send photos of your homework. After the lesson, rate it with stars so other students can choose well.", "gS6": "Never miss a lesson", "gS6D": "Install the Darsak app and turn on notifications in Settings. You get a reminder 24 hours and 1 hour before every lesson.", "gT1": "Complete your profile", "gT1D": "Add a clear photo, a 1–2 minute intro video, your subjects, country, price and a bio. Our team checks your profile and makes it live; you get a notification when it is approved.", "gT2": "Set your weekly hours", "gT2D": "Under My profile, add the time ranges you can teach each day (Egypt time). Students can book any free half hour inside those ranges, and we never double-book you.", "gT3": "Teach in the classroom", "gT3D": "From My lessons tap Join lesson. Upload PDFs or photos to the whiteboard, add or delete pages, lock the board, and switch between video, board or both.", "gT4": "Get paid", "gT4D": "After each lesson your earning is held for a short time in case of a problem, then added to My earnings. Ask for a withdrawal by InstaPay, wallet or bank any time.", "gT5": "Grow with Insights", "gT5D": "Insights shows profile views, bookings, earnings, your busiest hours and reviews. Reply to reviews and answer messages quickly to get more students.", "gT6": "Never miss a lesson", "gT6D": "Install the Darsak app and turn on notifications in Settings to hear about new bookings, changes and reminders right away.", "gG4": "Want to teach?", "gG4D": "Create a teacher account, add your profile and intro video, set your hours and start receiving students.", "faqSub": "Quick answers about lessons, payments and your account.", "faqSearch": "Search the questions…", "faqNone": "No question matches. Try other words, or ask us from Contact us.", "faqCatStart": "Getting started", "faqCatStudents": "For students", "faqCatTeachers": "For teachers", "faqCatLessons": "Lessons and classroom", "faqCatSafety": "Safety and privacy", "faq_q1": "What is Darsak?", "faq_q1a": "Darsak is a website for one-to-one online lessons with teachers from the Middle East, in any subject, in Arabic or English. You book a time, pay from your Darsak balance and meet in a private video classroom with a shared whiteboard.", "faq_q2": "How do I create an account?", "faq_q2a": "Tap Log in, then Create account. Choose Student if you want to learn or Teacher if you want to teach, enter your name, e-mail and a password, and confirm your e-mail if asked.", "faq_q3": "Can I use Darsak on my phone?", "faq_q3a": "Yes. Open the website on your phone and install it as an app (see Install the Darsak app). It works on Android, iPhone and computers.", "faq_q4": "How do I add money to my balance?", "faq_q4a": "Go to My wallet, choose InstaPay, mobile wallet or bank transfer, send the amount to the details shown, then upload a photo of the receipt. After we check it, the money appears in your balance.", "faq_q5": "What is a trial lesson?", "faq_q5a": "Your first lesson with each teacher is a 25-minute trial at half price, so you can meet the teacher before booking full 50-minute lessons.", "faq_q6": "Can I book at 4:30 and not only on the hour?", "faq_q6a": "Yes. Lessons can start every 30 minutes inside the teacher's hours, for example 4:00, 4:30 or 5:00.", "faq_q7": "How do I cancel or move a lesson?", "faq_q7a": "Open My lessons. You can move a lesson to another free time up to 24 hours before it starts. If you cancel more than 24 hours before, you get the full amount back; less than 24 hours before, you get 50% back.", "faq_q8": "What are lesson packages?", "faq_q8a": "After your trial you can buy a package of 5 or 10 lessons with the same teacher and save up to 10%. Each booking then uses one lesson from the package.", "faq_q9": "How do I become a teacher?", "faq_q9a": "Create a teacher account, then fill in My profile: photo, intro video, subjects, country, price and bio. Our team reviews it and makes it live, usually within 48 hours.", "faq_q10": "How do I choose when I teach?", "faq_q10a": "In My profile, add time ranges for each day (Egypt time). Students can book any free half hour inside them. Change your hours whenever you like; booked lessons stay as they are.", "faq_q11": "How and when do I get paid?", "faq_q11a": "After a lesson takes place, your earning (price minus Darsak's commission) is held for a short time in case the student reports a problem, then added to My earnings. Request a withdrawal by InstaPay, wallet or bank and we send it to you.", "faq_q12": "Who gets the trial lesson fee?", "faq_q12a": "The half-price trial fee goes to Darsak to cover finding students for you. Every lesson after the trial pays you as usual.", "faq_q13": "What does the Verified badge mean?", "faq_q13a": "Our team checked the teacher's identity and qualifications. Verified teachers get a badge on their card and appear higher in search.", "faq_q14": "What do I need for a lesson?", "faq_q14a": "A phone, tablet or computer with a camera, microphone and a stable internet connection. Chrome, Edge or Safari work best. Allow camera and microphone when asked.", "faq_q15": "How does the whiteboard work?", "faq_q15a": "Both of you can draw, write, highlight and add shapes. Teachers can upload PDFs or photos as pages, add or delete pages and lock the board. You can save any page as a picture.", "faq_q16": "Can I send photos in the chat?", "faq_q16a": "Yes. In Messages tap the photo button to send a picture, for example of your homework. Only you and the other person can see it.", "faq_q17": "Why are phone numbers, e-mails and Instagram accounts hidden?", "faq_q17a": "To keep you safe, contact details written in chats, profiles and reviews are hidden automatically. Booking and paying on Darsak means we can help you and refund you if something goes wrong.", "faq_q18": "What if something goes wrong in a lesson?", "faq_q18a": "Open My lessons and tap Report a problem soon after the lesson. Your payment is held while our team reviews it, and we refund you if the lesson did not happen as it should.", "faq_q19": "How do I archive a chat?", "faq_q19a": "Open the chat and tap Archive. It moves to the Archived tab and comes back to your chats automatically when the other person writes again."});
Object.assign(T.ar,{"openPhoto": "فتح الصورة", "chatsTab": "المحادثات", "archivedTab": "المؤرشفة", "photoMsg": "صورة", "noArchived": "لا توجد محادثات مؤرشفة. أرشِف أي محادثة لإخفائها من قائمتك، وتعود تلقائيًا عندما يرسل الطرف الآخر رسالة جديدة.", "archiveB": "أرشفة", "unarchiveB": "إلغاء الأرشفة", "attachPhoto": "إرسال صورة", "archivedT": "تمت أرشفة المحادثة", "unarchivedT": "عادت المحادثة إلى محادثاتك", "photoReady": "الصورة جاهزة للإرسال. يمكنك إضافة رسالة معها.", "removeL": "إزالة", "photoOnly": "اختر صورة (JPG أو PNG أو WebP).", "photoBig": "الصورة كبيرة جدًا. اختر صورة أصغر.", "contactHiddenT": "تم إخفاء بيانات التواصل (الهاتف، الإيميل، إنستجرام…) من رسالتك.", "openFull": "فتح بالحجم الكامل", "languageL": "اللغة", "langNote": "يتغير الموقع كله إلى هذه اللغة. تبقى ملفات المدرّسين باللغة التي كتبوها بها.", "settingsH": "الإعدادات", "themeL": "المظهر", "themeAuto": "مثل جهازي", "themeLight": "فاتح", "themeDark": "داكن", "helpH": "المساعدة", "guideOpen": "اشرح لي كيف يعمل درسك", "guideOpenD": "جولة قصيرة خطوة بخطوة للطلاب والمدرّسين", "faqH": "الأسئلة الشائعة", "faqD": "إجابات أكثر الأسئلة تكرارًا", "contactD": "تحدث مع المساعد أو راسل الفريق", "installD": "استخدم درسك كتطبيق على هاتفك أو الكمبيوتر", "accountD": "اسمك وكلمة المرور وإعدادات البريد", "guideStudent": "دليل الطالب", "guideTeacher": "دليل المدرّس", "guideGuest": "أهلًا بك في درسك", "guideSkip": "تخطي", "guideGo": "اذهب إلى هناك", "guideDone": "فهمت", "nextL": "التالي", "guideBye": "يمكنك فتح هذا الدليل مرة أخرى في أي وقت من الإعدادات.", "gS1": "اختر مدرّسك", "gS1D": "استخدم الفلاتر في الصفحة الرئيسية: المادة والسعر والدولة والأيام والوقت. افتح ملف المدرّس لتشاهد الفيديو التعريفي وتقرأ التقييمات وترى المواعيد المتاحة.", "gS2": "اشحن محفظتك", "gS2D": "من «محفظتي» أرسل المبلغ عبر إنستاباي أو المحفظة الإلكترونية أو التحويل البنكي، ثم ارفع صورة الإيصال. نضيف المبلغ إلى رصيدك بعد المراجعة، عادةً خلال ساعات قليلة.", "gS3": "احجز درسًا تجريبيًا", "gS3D": "أول درس مع كل مدرّس هو درس تجريبي مدته 25 دقيقة بنصف السعر. اختر وقتًا متاحًا في التقويم (يمكن بدء الدروس كل 30 دقيقة، مثل 4:30) ثم أكّد. يُخصم السعر من رصيدك.", "gS4": "ادخل درسك", "gS4D": "افتح «دروسي» واضغط «ادخل الدرس» قبل البداية بدقائق. اسمح بالكاميرا والميكروفون. سترى مدرّسك وسبورة مشتركة يمكنكما الكتابة عليها معًا.", "gS5": "راسل وقيّم", "gS5D": "استخدم «الرسائل» لتسأل مدرّسك وترسل صور واجبك. بعد الدرس قيّمه بالنجوم لتساعد باقي الطلاب على الاختيار.", "gS6": "لا تفوّت أي درس", "gS6D": "ثبّت تطبيق درسك وفعّل الإشعارات من الإعدادات. يصلك تذكير قبل كل درس بـ 24 ساعة وبساعة.", "gT1": "أكمل ملفك", "gT1D": "أضف صورة واضحة وفيديو تعريفي من 1 إلى 2 دقيقة والمواد والدولة والسعر ونبذة عنك. يراجع فريقنا ملفك وينشره، ويصلك إشعار عند الموافقة.", "gT2": "حدد مواعيدك الأسبوعية", "gT2D": "من «ملفي» أضف الفترات التي يمكنك التدريس فيها كل يوم (بتوقيت مصر). يمكن للطلاب حجز أي نصف ساعة متاحة داخل هذه الفترات، ولن يتم حجز موعدين في نفس الوقت أبدًا.", "gT3": "درّس في الفصل", "gT3D": "من «دروسي» اضغط «ادخل الدرس». ارفع ملفات PDF أو صورًا على السبورة، أضف الصفحات أو احذفها، اقفل السبورة، وبدّل بين الفيديو أو السبورة أو كلاهما.", "gT4": "احصل على أجرك", "gT4D": "بعد كل درس يُحجز أجرك لفترة قصيرة تحسبًا لأي مشكلة، ثم يُضاف إلى «أرباحي». اطلب السحب عبر إنستاباي أو المحفظة أو البنك في أي وقت.", "gT5": "تطوّر مع الإحصائيات", "gT5D": "تعرض الإحصائيات مشاهدات ملفك والحجوزات والأرباح وأكثر أوقاتك طلبًا والتقييمات. رد على التقييمات وأجب على الرسائل بسرعة لتحصل على طلاب أكثر.", "gT6": "لا تفوّت أي درس", "gT6D": "ثبّت تطبيق درسك وفعّل الإشعارات من الإعدادات لتعرف فورًا بالحجوزات الجديدة والتغييرات والتذكيرات.", "gG4": "تريد أن تدرّس؟", "gG4D": "أنشئ حساب مدرّس، أضف ملفك وفيديو تعريفي، حدد مواعيدك وابدأ في استقبال الطلاب.", "faqSub": "إجابات سريعة عن الدروس والدفع وحسابك.", "faqSearch": "ابحث في الأسئلة…", "faqNone": "لا يوجد سؤال مطابق. جرّب كلمات أخرى أو اسألنا من «تواصل معنا».", "faqCatStart": "البداية", "faqCatStudents": "للطلاب", "faqCatTeachers": "للمدرّسين", "faqCatLessons": "الدروس والفصل", "faqCatSafety": "الأمان والخصوصية", "faq_q1": "ما هو درسك؟", "faq_q1a": "درسك موقع لدروس أونلاين فردية مع مدرّسين من الشرق الأوسط في أي مادة، بالعربية أو الإنجليزية. تحجز موعدًا وتدفع من رصيدك في درسك وتقابل مدرّسك في فصل فيديو خاص مع سبورة مشتركة.", "faq_q2": "كيف أنشئ حسابًا؟", "faq_q2a": "اضغط «تسجيل الدخول» ثم «إنشاء حساب». اختر «طالب» إذا أردت التعلّم أو «مدرّس» إذا أردت التدريس، واكتب اسمك وبريدك وكلمة مرور، وأكّد بريدك إذا طُلب منك.", "faq_q3": "هل يمكنني استخدام درسك على هاتفي؟", "faq_q3a": "نعم. افتح الموقع على هاتفك وثبّته كتطبيق (راجع «تثبيت تطبيق درسك»). يعمل على أندرويد والآيفون والكمبيوتر.", "faq_q4": "كيف أشحن رصيدي؟", "faq_q4a": "من «محفظتي» اختر إنستاباي أو المحفظة الإلكترونية أو التحويل البنكي، وأرسل المبلغ إلى البيانات الظاهرة، ثم ارفع صورة الإيصال. بعد المراجعة يظهر المبلغ في رصيدك.", "faq_q5": "ما هو الدرس التجريبي؟", "faq_q5a": "أول درس مع كل مدرّس هو درس تجريبي مدته 25 دقيقة بنصف السعر، لتتعرف على المدرّس قبل حجز دروس كاملة مدتها 50 دقيقة.", "faq_q6": "هل يمكنني الحجز الساعة 4:30 وليس على رأس الساعة فقط؟", "faq_q6a": "نعم. يمكن بدء الدروس كل 30 دقيقة داخل مواعيد المدرّس، مثلًا 4:00 أو 4:30 أو 5:00.", "faq_q7": "كيف ألغي درسًا أو أغيّر موعده؟", "faq_q7a": "افتح «دروسي». يمكنك نقل الدرس إلى وقت متاح آخر حتى 24 ساعة قبل بدايته. إذا ألغيت قبل أكثر من 24 ساعة تسترد المبلغ كاملًا، وإذا ألغيت قبل أقل من 24 ساعة تسترد 50%.", "faq_q8": "ما هي باقات الدروس؟", "faq_q8a": "بعد الدرس التجريبي يمكنك شراء باقة من 5 أو 10 دروس مع نفس المدرّس وتوفير حتى 10%. كل حجز بعدها يستخدم درسًا من الباقة.", "faq_q9": "كيف أصبح مدرّسًا؟", "faq_q9a": "أنشئ حساب مدرّس ثم املأ «ملفي»: الصورة والفيديو التعريفي والمواد والدولة والسعر والنبذة. يراجع فريقنا الملف وينشره، عادةً خلال 48 ساعة.", "faq_q10": "كيف أحدد أوقات تدريسي؟", "faq_q10a": "من «ملفي» أضف فترات لكل يوم (بتوقيت مصر). يمكن للطلاب حجز أي نصف ساعة متاحة داخلها. غيّر مواعيدك متى شئت، وتبقى الدروس المحجوزة كما هي.", "faq_q11": "كيف ومتى أحصل على أجري؟", "faq_q11a": "بعد انعقاد الدرس يُحجز أجرك (السعر ناقص عمولة درسك) لفترة قصيرة تحسبًا لأي شكوى من الطالب، ثم يُضاف إلى «أرباحي». اطلب السحب عبر إنستاباي أو المحفظة أو البنك ونرسله إليك.", "faq_q12": "لمن يذهب مبلغ الدرس التجريبي؟", "faq_q12a": "يذهب مبلغ الدرس التجريبي (نصف السعر) إلى درسك مقابل جلب الطلاب إليك. كل درس بعد التجريبي تحصل على أجره كالمعتاد.", "faq_q13": "ماذا تعني شارة «موثّق»؟", "faq_q13a": "تعني أن فريقنا راجع هوية المدرّس ومؤهلاته. يحصل المدرّس الموثّق على شارة على بطاقته ويظهر في ترتيب أعلى في البحث.", "faq_q14": "ماذا أحتاج للدرس؟", "faq_q14a": "هاتف أو تابلت أو كمبيوتر به كاميرا وميكروفون واتصال إنترنت مستقر. أفضل المتصفحات: Chrome أو Edge أو Safari. اسمح بالكاميرا والميكروفون عند الطلب.", "faq_q15": "كيف تعمل السبورة؟", "faq_q15a": "يمكنكما معًا الرسم والكتابة والتظليل وإضافة الأشكال. يمكن للمدرّس رفع ملفات PDF أو صور كصفحات وإضافة الصفحات أو حذفها وقفل السبورة. ويمكنك حفظ أي صفحة كصورة.", "faq_q16": "هل يمكنني إرسال صور في المحادثة؟", "faq_q16a": "نعم. في «الرسائل» اضغط زر الصورة لإرسال صورة، مثل صورة واجبك. لا يراها إلا أنت والطرف الآخر.", "faq_q17": "لماذا تُخفى أرقام الهواتف والإيميلات وحسابات إنستجرام؟", "faq_q17a": "لحمايتك، تُخفى بيانات التواصل المكتوبة في المحادثات والملفات والتقييمات تلقائيًا. الحجز والدفع داخل درسك يعني أننا نستطيع مساعدتك واسترداد أموالك إذا حدثت أي مشكلة.", "faq_q18": "ماذا لو حدثت مشكلة في الدرس؟", "faq_q18a": "افتح «دروسي» واضغط «الإبلاغ عن مشكلة» بعد الدرس مباشرة. يبقى المبلغ محجوزًا بينما يراجع فريقنا الأمر، ونرد لك أموالك إذا لم يتم الدرس كما يجب.", "faq_q19": "كيف أؤرشف محادثة؟", "faq_q19a": "افتح المحادثة واضغط «أرشفة». تنتقل إلى تبويب «المؤرشفة» وتعود إلى محادثاتك تلقائيًا عندما يرسل الطرف الآخر رسالة جديدة."});
Object.assign(T.en,{"freeL": "Free", "freeTrialL": "Free trial", "freeTrialCard": "First trial lesson free · 25 min", "freeTrialSub": "Your first trial on Darsak is free: {m} minutes with this teacher. After it, a trial with any other teacher is half price ({p}).", "freeTrialTutorNote": "Free trial: the student's first lesson on Darsak (no fee).", "heroFree": "your first 25-minute trial lesson on Darsak", "trustFree": "First trial lesson free", "how2F": "Pick a time that suits you, even 4:30. Your very first trial lesson is free.", "freeTrialAdminL": "First trial lesson free for each student", "freeTrialAdminHelp": "each student account gets one free 25-minute trial; later trials (with other teachers) cost half price", "myCountryL": "Your country", "ctryNone": "Prefer not to say", "showCountryL": "Show my country and flag to my teachers", "gS3D": "Your first trial lesson on Darsak is free (25 minutes). After that, the first lesson with each new teacher is a 25-minute trial at half price. Pick a free time in the calendar (lessons can start every 30 minutes, e.g. 4:30) and confirm.", "faq_q5a": "Your first lesson with each teacher is a 25-minute trial, so you can meet the teacher before booking full 50-minute lessons. Your very first trial on Darsak is free; trials with other teachers after that are half price.", "faq_q12a": "Trial fees go to Darsak to cover finding students for you; a student's first trial on Darsak is free, so nobody pays for it. Every lesson after the trial pays you as usual."});
Object.assign(T.ar,{"freeL": "مجانًا", "freeTrialL": "درس تجريبي مجاني", "freeTrialCard": "أول درس تجريبي مجانًا · 25 دقيقة", "freeTrialSub": "أول درس تجريبي لك على درسك مجاني: {m} دقيقة مع هذا المدرّس. بعده، الدرس التجريبي مع أي مدرّس آخر بنصف السعر ({p}).", "freeTrialTutorNote": "درس تجريبي مجاني: أول درس للطالب على درسك (بدون رسوم).", "heroFree": "أول درس تجريبي لك على درسك مدته 25 دقيقة", "trustFree": "أول درس تجريبي مجانًا", "how2F": "اختر الوقت المناسب لك، حتى 4:30. أول درس تجريبي لك مجاني.", "freeTrialAdminL": "أول درس تجريبي مجاني لكل طالب", "freeTrialAdminHelp": "كل حساب طالب يحصل على درس تجريبي واحد مجاني مدته 25 دقيقة؛ الدروس التجريبية بعده (مع مدرّسين آخرين) بنصف السعر", "myCountryL": "دولتك", "ctryNone": "أفضّل عدم الذكر", "showCountryL": "أظهر دولتي وعلمها لمدرّسيّ", "gS3D": "أول درس تجريبي لك على درسك مجاني (25 دقيقة). بعد ذلك، أول درس مع كل مدرّس جديد هو درس تجريبي مدته 25 دقيقة بنصف السعر. اختر وقتًا متاحًا في التقويم (يمكن بدء الدروس كل 30 دقيقة، مثل 4:30) ثم أكّد.", "faq_q5a": "أول درس مع كل مدرّس هو درس تجريبي مدته 25 دقيقة لتتعرف على المدرّس قبل حجز دروس كاملة مدتها 50 دقيقة. أول درس تجريبي لك على درسك مجاني، والدروس التجريبية بعده مع مدرّسين آخرين بنصف السعر.", "faq_q12a": "رسوم الدروس التجريبية تذهب إلى درسك مقابل جلب الطلاب إليك؛ وأول درس تجريبي للطالب على درسك مجاني فلا يدفع أحد مقابله. كل درس بعد التجريبي تحصل على أجره كالمعتاد."});
Object.assign(T.en,{"pjReady": "Ready to join?", "pjWith": "Lesson with {n}", "pjHint": "Check your camera and microphone, then join. You can turn them on or off any time during the lesson.", "micOn": "Microphone on", "micOffL": "Microphone off", "camOn": "Camera on", "camOffL": "Camera off", "pjNoCam": "Camera not available", "pjCamOff": "Camera is off", "pjDevErr": "We couldn't open your camera. Allow camera and microphone in your browser, or join without them.", "retryL": "Try again"});
Object.assign(T.ar,{"pjReady": "جاهز للدخول؟", "pjWith": "درس مع {n}", "pjHint": "تأكد من الكاميرا والميكروفون ثم ادخل. يمكنك تشغيلهما أو إيقافهما في أي وقت أثناء الدرس.", "micOn": "الميكروفون يعمل", "micOffL": "الميكروفون مغلق", "camOn": "الكاميرا تعمل", "camOffL": "الكاميرا مغلقة", "pjNoCam": "الكاميرا غير متاحة", "pjCamOff": "الكاميرا مغلقة", "pjDevErr": "لم نتمكن من فتح الكاميرا. اسمح بالكاميرا والميكروفون في المتصفح، أو ادخل بدونهما.", "retryL": "حاول مرة أخرى"});
Object.assign(T.en,{"phoneForFree": "Your phone number (needed for the free trial)", "phoneForFreeHelp": "One free trial per phone number. Teachers never see your number.", "phoneBad": "Please enter a valid phone number.", "phoneUsedT": "This phone number already had a free trial, so this trial is half price.", "promoApplies": "Code {c}: {p}% off this lesson (−{x}) is applied when you book.", "shareL": "Share this teacher", "linkCopied": "Link copied", "favAdd": "Add to my teachers", "favRemove": "Remove from my teachers", "favAdded": "Saved to My teachers", "favRemoved": "Removed from My teachers", "myTeachersNav": "My teachers", "favH": "Favourites", "favNone": "No favourites yet. Tap the heart on a teacher's card to save them here.", "pastTeachersH": "Teachers you've had lessons with", "offH": "Days off", "offSub": "Block single dates (holidays, travel). Your weekly hours stay the same; students can't book on these days.", "offPick": "Pick a date", "offAddB": "Add day off", "offClash": "{n} lesson(s) already booked — cancel or move them", "offNone": "No days off.", "offSave": "Save days off", "offSaved": "Days off saved.", "dashNav": "Dashboard", "dStudents": "Students", "dTeachers": "Teachers", "dPending": "{n} waiting for approval", "dLessons": "Lessons done", "dUpcoming": "Upcoming lessons", "dIncome": "Darsak income", "dPromo": "Promo codes cost", "dSignups": "Sign-ups", "dPerWeek": "per week", "dPerDay": "per day", "dBookings": "Bookings", "dBooked": "booked", "dTrials": "trials", "dCancelled": "cancelled", "dIncomeSub": "Commission and trial fees from completed lessons, minus promo discounts.", "dIncomeK": "Income", "dTop": "Top teachers", "dRevenue": "Lesson value", "dNoLessons": "No completed lessons in this period.", "promoH": "Promo code", "promoSub": "Have a code? Enter it to get balance or a discount on your next lesson.", "promoPh": "e.g. WELCOME50", "promoApply": "Apply", "promoWaiting": "Code {c}: {p}% off your next paid lesson (max {m}) — applied automatically when you book.", "promoCredited": "{x} added to your balance", "promoUsed": "discount used (−{x})", "promoOkCredit": "{x} added to your balance", "promoOkDisc": "{p}% off your next lesson — it's applied when you book", "promoAdminH": "Promo codes", "promoAdminSub": "Create codes that add balance or give a discount on the student's next paid lesson. Darsak pays the discount; teachers are paid as usual.", "promoCodeL": "Code", "promoTypeL": "Type", "promoTCredit": "Add balance", "promoTDisc": "Discount on next lesson", "promoAmtL": "Amount (EGP)", "promoPctL": "Discount (%)", "promoMaxL": "Max discount (EGP)", "promoUsesL": "Max number of uses", "promoExpL": "Valid until", "promoNoteL": "Note (only you see it)", "promoCreate": "Create code", "promoOn": "Active", "promoOff": "Stopped", "promoUsedN": "used {n} / {m}", "promoUntil": "until", "promoStop": "Stop", "promoStart": "Turn on", "promoNone": "No promo codes yet.", "promoCreated": "Promo code created", "promoKCredit": "adds {x}", "promoKDisc": "{p}% off next lesson (max {m})", "fxAdminL": "Exchange rates for showing prices", "fxAdminHelp": "Used only if the live rate can't be loaded. Students still pay in EGP.", "curL": "Show prices in", "curNote": "Prices are shown approximately in this currency. You always pay in EGP.", "attachFile": "Send a photo or file", "emojiL": "Emoji", "fileType2": "You can send photos, PDF, Word, PowerPoint, Excel or text files.", "fileBig": "This file is larger than 10 MB.", "vcWaiting": "Waiting for {n} to join…", "vcOther": "the other person", "vcNet": "Connection", "vcStopShare": "Stop sharing", "vcShare": "Share screen", "vcConnecting": "Connecting…", "vcCamOffOther": "{n}'s camera is off", "vcJoined": "{n} joined", "vcLeft": "{n} left the lesson", "vcNetLow": "Your connection is weak. Turning your camera off can help.", "vcNoShare": "Screen sharing isn't supported on this device.", "k_promo_credit": "Promo code", "k_promo_discount": "Promo discount", "k_promo_reversal": "Promo discount returned"});
Object.assign(T.ar,{"phoneForFree": "رقم هاتفك (مطلوب للدرس التجريبي المجاني)", "phoneForFreeHelp": "درس تجريبي مجاني واحد لكل رقم هاتف. المدرّسون لا يرون رقمك أبدًا.", "phoneBad": "اكتب رقم هاتف صحيح.", "phoneUsedT": "هذا الرقم حصل على درس تجريبي مجاني من قبل، لذلك هذا الدرس التجريبي بنصف السعر.", "promoApplies": "الكود {c}: خصم {p}% على هذا الدرس (−{x}) يُطبق عند الحجز.", "shareL": "مشاركة هذا المدرّس", "linkCopied": "تم نسخ الرابط", "favAdd": "أضف إلى مدرّسيّ", "favRemove": "إزالة من مدرّسيّ", "favAdded": "تم الحفظ في «مدرّسيّ»", "favRemoved": "تمت الإزالة من «مدرّسيّ»", "myTeachersNav": "مدرّسيّ", "favH": "المفضلون", "favNone": "لا يوجد مفضلون بعد. اضغط على القلب في بطاقة المدرّس لحفظه هنا.", "pastTeachersH": "مدرّسون أخذت معهم دروسًا", "offH": "أيام الإجازة", "offSub": "اقفل تواريخ معينة (إجازة أو سفر). تبقى مواعيدك الأسبوعية كما هي، ولا يمكن للطلاب الحجز في هذه الأيام.", "offPick": "اختر تاريخًا", "offAddB": "أضف يوم إجازة", "offClash": "يوجد {n} درس محجوز — ألغِه أو انقله", "offNone": "لا توجد أيام إجازة.", "offSave": "حفظ أيام الإجازة", "offSaved": "تم حفظ أيام الإجازة.", "dashNav": "لوحة المتابعة", "dStudents": "الطلاب", "dTeachers": "المدرّسون", "dPending": "{n} بانتظار الموافقة", "dLessons": "الدروس المكتملة", "dUpcoming": "الدروس القادمة", "dIncome": "دخل درسك", "dPromo": "تكلفة أكواد الخصم", "dSignups": "التسجيلات", "dPerWeek": "أسبوعيًا", "dPerDay": "يوميًا", "dBookings": "الحجوزات", "dBooked": "محجوز", "dTrials": "تجريبي", "dCancelled": "ملغي", "dIncomeSub": "العمولة ورسوم الدروس التجريبية من الدروس المكتملة، بعد خصم أكواد الخصم.", "dIncomeK": "الدخل", "dTop": "أفضل المدرّسين", "dRevenue": "قيمة الدروس", "dNoLessons": "لا توجد دروس مكتملة في هذه الفترة.", "promoH": "كود خصم", "promoSub": "عندك كود؟ اكتبه لتحصل على رصيد أو خصم على درسك القادم.", "promoPh": "مثال: WELCOME50", "promoApply": "تطبيق", "promoWaiting": "الكود {c}: خصم {p}% على درسك المدفوع القادم (حتى {m}) — يُطبق تلقائيًا عند الحجز.", "promoCredited": "أُضيف {x} إلى رصيدك", "promoUsed": "تم استخدام الخصم (−{x})", "promoOkCredit": "أُضيف {x} إلى رصيدك", "promoOkDisc": "خصم {p}% على درسك القادم — يُطبق عند الحجز", "promoAdminH": "أكواد الخصم", "promoAdminSub": "أنشئ أكوادًا تضيف رصيدًا أو تعطي خصمًا على الدرس المدفوع القادم للطالب. درسك يتحمل الخصم، والمدرّس يأخذ أجره كاملًا.", "promoCodeL": "الكود", "promoTypeL": "النوع", "promoTCredit": "إضافة رصيد", "promoTDisc": "خصم على الدرس القادم", "promoAmtL": "المبلغ (ج.م)", "promoPctL": "الخصم (%)", "promoMaxL": "أقصى خصم (ج.م)", "promoUsesL": "أقصى عدد استخدامات", "promoExpL": "صالح حتى", "promoNoteL": "ملاحظة (تظهر لك فقط)", "promoCreate": "إنشاء الكود", "promoOn": "مفعّل", "promoOff": "متوقف", "promoUsedN": "استُخدم {n} / {m}", "promoUntil": "حتى", "promoStop": "إيقاف", "promoStart": "تشغيل", "promoNone": "لا توجد أكواد بعد.", "promoCreated": "تم إنشاء الكود", "promoKCredit": "يضيف {x}", "promoKDisc": "خصم {p}% على الدرس القادم (حتى {m})", "fxAdminL": "أسعار الصرف لعرض الأسعار", "fxAdminHelp": "تُستخدم فقط إذا تعذّر تحميل السعر المباشر. يدفع الطلاب دائمًا بالجنيه.", "curL": "عرض الأسعار بـ", "curNote": "تُعرض الأسعار تقريبيًا بهذه العملة، والدفع دائمًا بالجنيه المصري.", "attachFile": "إرسال صورة أو ملف", "emojiL": "إيموجي", "fileType2": "يمكنك إرسال صور أو ملفات PDF أو Word أو PowerPoint أو Excel أو نصية.", "fileBig": "الملف أكبر من 10 ميجابايت.", "vcWaiting": "بانتظار دخول {n}…", "vcOther": "الطرف الآخر", "vcNet": "الاتصال", "vcStopShare": "إيقاف المشاركة", "vcShare": "مشاركة الشاشة", "vcConnecting": "جارٍ الاتصال…", "vcCamOffOther": "كاميرا {n} مغلقة", "vcJoined": "دخل {n}", "vcLeft": "خرج {n} من الدرس", "vcNetLow": "اتصالك ضعيف. إغلاق الكاميرا قد يساعد.", "vcNoShare": "مشاركة الشاشة غير مدعومة على هذا الجهاز.", "k_promo_credit": "كود خصم", "k_promo_discount": "خصم بكود", "k_promo_reversal": "استرجاع خصم الكود"});
Object.assign(T.en,{uploadingFile:"Sending file\u2026"});Object.assign(T.ar,{uploadingFile:"جارٍ إرسال الملف…"});
Object.assign(T.en,{"menuL": "Menu", "secH": "Password & security", "secD": "Change your password and check your e-mail.", "emailOk": "E-mail confirmed", "emailNotOk": "E-mail not confirmed yet", "curPass": "Current password", "curPassNeed": "Type your current password first.", "passSame": "The new password is the same as the current one.", "curPassWrong": "Your current password is not right.", "resetSentShort": "We sent you a link to set a new password. Check your e-mail.", "onlineNow": "Online now", "lastOnline": "Online {x}", "rcptL": "Screenshot of the transfer", "rcptPick": "Add the transfer screenshot", "rcptHelp": "Required. A photo or PDF of the InstaPay or wallet transfer, up to 10 MB.", "rcptView": "View screenshot", "rcptType": "Please choose a photo (JPG, PNG, WebP) or a PDF.", "rcptNone": "No screenshot", "amtBad": "Type an amount between 50 and 20,000 EGP.", "refBad": "Type the transfer reference number.", "rcptNeed": "Add a screenshot of the transfer first.", "rcptUpFail": "The screenshot did not upload. Please try again.", "wdNoBalH": "Nothing to withdraw yet", "wdNoBal": "Your balance is 0. Money from finished lessons is added {h} hours after the lesson ends.", "wdNoBalT": "You have no balance to withdraw yet.", "wdTooMuch": "You can withdraw up to {x}.", "wdTooMuchShort": "That is more than your available balance.", "fillField": "Please fill in: {f}", "earnFromH": "Where your money came from", "earnFromSub": "Every payment you received, who paid and when. Darsak keeps {c}% commission.", "efLate": "Late cancellation", "efSplit": "Problem — shared", "efLesson": "Lesson", "allL": "All", "efPayments": "payments", "efDate": "Date", "efFrom": "From", "efLessonCol": "For", "efPrice": "Price", "efComm": "Commission", "efYou": "You got", "efNone": "No payments yet. They show here after your first lesson.", "lgOtherPh": "Another language…", "lgOtherAdd": "Add", "lgOtherEmpty": "Type the language name first.", "lgOtherMax": "You can list up to 20 languages.", "lgOtherAdded": "{l} added.", "priceRange": "150 – 5,000 EGP", "priceBad": "The price must be between 150 and 5,000 EGP.", "pickSubOnly": "Choose at least one subject.", "pickLang": "Choose at least one language you speak.", "avFix": "Please fix these hours:", "avNeed": "Add your available hours before you send your profile.", "avNone": "Choose at least one hour in the grid.", "avShort": "less than 1 hour", "avShortAll": "Each time range must be at least 1 hour.", "avTooMany": "more than 8 time ranges", "hoursWeek": "hours a week", "avGridSub": "Click or drag on the grid to mark when you can teach. Each block is 30 minutes.", "avQuick": "Quick fill:", "avPreEve": "Weekday evenings", "avPreWkd": "Weekends", "avPreDay": "Daytime every day", "avPreAll": "Evenings every day", "avClear": "Clear all", "avNight": "Show night hours", "avToggleDay": "Select or clear the whole day", "avWithProfile": "Your hours are sent together with your profile.", "pageN": "Page {n}", "prevPage": "Previous page", "nextPage": "Next page", "pagesL": "Pages", "showingN": "{a}–{b} of {n}", "certH": "Certificates", "certNone": "No documents uploaded yet.", "certKind": "Document type", "certUpload": "Upload document", "certHelp": "Upload a degree, a teaching certificate or your ID. Only the Darsak team can see it.", "certNoBadge": "The Verified badge shows only after the team approves one of your certificates.", "certRemoved": "Document removed.", "certType": "Please choose a photo (JPG, PNG, WebP) or a PDF up to 10 MB.", "certSent": "Sent. The team will check it soon.", "eCert10": "You can upload up to 10 documents.", "openFile": "Open file", "certApprove": "Approve", "noCertYet": "No certificate yet", "certAdminH": "Certificates to check", "certAdminSub": "Approving a certificate gives the teacher the Verified badge.", "eCertFirst": "Approve one of the teacher's certificates first.", "ck_certificate": "Certificate or degree", "ck_id": "ID card", "ck_other": "Other", "cs_pending": "Waiting for check", "cs_approved": "Approved", "cs_rejected": "Not approved", "nCertNo": "Your certificate was not approved{x}. You can upload another one.", "demoL": "Demo", "searchNameL": "Search by name", "verSent": "We sent a confirmation link to {e}. Open it to finish creating your account.", "verTip1": "Check your Spam or Promotions folder.", "verTip2": "The link can take a few minutes to arrive.", "verTip3": "Use the same device and browser if you can.", "verResend": "Send the link again", "verWait": "Please wait a minute before sending again.", "verResent": "We sent the link again.", "eOffline": "No internet connection. Check your connection and try again.", "eSession": "Your session ended. Please log in again.", "eLogin": "Please log in first.", "eLoginBad": "The e-mail or password is not right.", "eNotConfirmed": "Please confirm your e-mail first. Check your inbox.", "eUserExists": "An account with this e-mail already exists. Try logging in.", "eRate": "Too many tries. Please wait a little and try again.", "eEmailBad": "This e-mail address does not look right.", "eBooked": "This time was just booked. Please choose another time.", "eSoon": "Lessons must start at least 1 hour from now.", "eDayOff": "The teacher is off on this day.", "ePromoBad": "This promo code is not valid.", "ePromoOld": "This promo code has expired.", "ePromoFull": "This promo code has been fully used.", "ePromoUsed": "You already used this promo code.", "ePromoStudent": "Only student accounts can use promo codes.", "eTop5": "You already have 5 top-up requests waiting. Please wait until we check them.", "eSpam": "Too many messages. Please wait a minute.", "eLong": "This message is too long.", "eUpFail": "The file did not upload. Please try again.", "eNotYours": "This is not your lesson.", "e24h": "This can't be changed less than 24 hours before the lesson.", "certSub": "Upload your certificates. The Verified badge shows on your card only after the team approves one.", "certSubOk": "You are verified. You can still add more documents.", "tReqSent": "Your profile was sent. The team will check it soon.", "verH": "Confirm your e-mail", "verNeedH": "Your e-mail is not confirmed yet", "manageNav": "Manage", "adminApprovals": "Approvals", "moreNav": "More", "ccL": "Country code", "phoneNumPh": "Phone number", "trAuto": "Translated automatically", "trOrig": "Show original", "trShow": "Show translation", "supSendTeam": "Send to the Darsak team", "reasonL": "Reason", "otherMovesH": "Withdrawals and other changes", "ipNeedOne": "Add your InstaPay username or your InstaPay phone number.", "myHoursNav": "My hours", "myHoursSub": "Mark the times you can teach each week and add days off. Students can only book these times.", "hoursDraftNote": "Set your hours here first. They are kept on this device and sent together with your teacher profile.", "offAfterProfile": "You can add days off after you send your teacher profile.", "hoursSetN": "Your weekly hours are ready: {h} hours a week.", "hoursNotSet": "You haven't set your weekly hours yet. Add them in My hours before you send your profile.", "certAfterProfile": "You can upload certificates after you send your teacher profile.", "avNeedTab": "Add your weekly hours in the My hours tab first.", "reasonHint": "The person will see this reason in their notification.", "reasonPh": "Write the reason…", "rejectSend": "Reject and send reason", "reasonNeed": "Please write the reason.", "rejCertH": "Why are you rejecting this certificate?", "rejUpdH": "Why are you rejecting these profile changes?", "rejTutH": "Why are you rejecting this teacher?", "rejTopH": "Why are you rejecting this top-up?", "rejWdH": "Why are you rejecting this withdrawal?", "filesAfterLesson": "Photos and files can be sent after your first lesson together.", "nTutorNo": "Your teacher profile was not approved. You can edit it and send it again.", "pkgStop": "Stop package and get a refund", "pkgStopH": "Stop this package?", "pkgLeftVal": "{n} unused lessons", "pkgFeeL": "{n} lessons you took, at the normal price {f} instead of {u}", "pkgBackL": "You get back", "pkgFeeWhy": "The package discount is only for the full package. When you stop early, the lessons you already took are charged at the normal price.", "pkgStopGo": "Stop and refund", "k_package_fee": "Package stopped early (discount difference)", "pkgTerms": "You can stop a package at any time from “My wallet”. Unused lessons come back to your balance; lessons you already took are then charged at the normal price, without the package discount."});
Object.assign(T.ar,{"menuL": "القائمة", "secH": "كلمة المرور والأمان", "secD": "غيّر كلمة المرور وتأكد من بريدك الإلكتروني.", "emailOk": "البريد مؤكَّد", "emailNotOk": "البريد غير مؤكَّد بعد", "curPass": "كلمة المرور الحالية", "curPassNeed": "اكتب كلمة المرور الحالية أولًا.", "passSame": "كلمة المرور الجديدة هي نفس الحالية.", "curPassWrong": "كلمة المرور الحالية غير صحيحة.", "resetSentShort": "أرسلنا لك رابطًا لتعيين كلمة مرور جديدة. راجع بريدك.", "onlineNow": "متصل الآن", "lastOnline": "آخر ظهور {x}", "rcptL": "صورة التحويل", "rcptPick": "أضف صورة التحويل", "rcptHelp": "مطلوبة. صورة أو PDF لتحويل إنستاباي أو المحفظة، حتى 10 ميجابايت.", "rcptView": "عرض الصورة", "rcptType": "اختر صورة (JPG أو PNG أو WebP) أو ملف PDF.", "rcptNone": "لا توجد صورة", "amtBad": "اكتب مبلغًا بين 50 و20,000 جنيه.", "refBad": "اكتب الرقم المرجعي للتحويل.", "rcptNeed": "أضف صورة التحويل أولًا.", "rcptUpFail": "لم تُرفع الصورة. حاول مرة أخرى.", "wdNoBalH": "لا يوجد ما يمكن سحبه بعد", "wdNoBal": "رصيدك 0. تُضاف أموال الدروس المنتهية بعد {h} ساعة من انتهاء الدرس.", "wdNoBalT": "لا يوجد رصيد يمكن سحبه بعد.", "wdTooMuch": "يمكنك سحب حتى {x}.", "wdTooMuchShort": "هذا المبلغ أكبر من رصيدك المتاح.", "fillField": "من فضلك املأ: {f}", "earnFromH": "من أين جاءت أموالك", "earnFromSub": "كل دفعة وصلتك، ومن دفعها ومتى. يحتفظ درسك بعمولة {c}%.", "efLate": "إلغاء متأخر", "efSplit": "مشكلة — مقسَّم", "efLesson": "درس", "allL": "الكل", "efPayments": "دفعة", "efDate": "التاريخ", "efFrom": "من", "efLessonCol": "مقابل", "efPrice": "السعر", "efComm": "العمولة", "efYou": "وصلك", "efNone": "لا توجد دفعات بعد. ستظهر هنا بعد أول درس.", "lgOtherPh": "لغة أخرى…", "lgOtherAdd": "إضافة", "lgOtherEmpty": "اكتب اسم اللغة أولًا.", "lgOtherMax": "يمكنك إضافة حتى 20 لغة.", "lgOtherAdded": "تمت إضافة {l}.", "priceRange": "150 – 5,000 جنيه", "priceBad": "يجب أن يكون السعر بين 150 و5,000 جنيه.", "pickSubOnly": "اختر مادة واحدة على الأقل.", "pickLang": "اختر لغة واحدة على الأقل تتحدثها.", "avFix": "من فضلك صحّح هذه المواعيد:", "avNeed": "أضف مواعيدك المتاحة قبل إرسال ملفك.", "avNone": "اختر ساعة واحدة على الأقل في الجدول.", "avShort": "أقل من ساعة", "avShortAll": "يجب أن تكون كل فترة ساعة على الأقل.", "avTooMany": "أكثر من 8 فترات", "hoursWeek": "ساعة أسبوعيًا", "avGridSub": "اضغط أو اسحب على الجدول لتحديد أوقات التدريس. كل مربع 30 دقيقة.", "avQuick": "ملء سريع:", "avPreEve": "مساء أيام الأسبوع", "avPreWkd": "عطلة نهاية الأسبوع", "avPreDay": "النهار كل يوم", "avPreAll": "المساء كل يوم", "avClear": "مسح الكل", "avNight": "إظهار ساعات الليل", "avToggleDay": "تحديد اليوم كله أو مسحه", "avWithProfile": "تُرسل مواعيدك مع ملفك.", "pageN": "صفحة {n}", "prevPage": "الصفحة السابقة", "nextPage": "الصفحة التالية", "pagesL": "الصفحات", "showingN": "{a}–{b} من {n}", "certH": "الشهادات", "certNone": "لم ترفع أي مستندات بعد.", "certKind": "نوع المستند", "certUpload": "رفع مستند", "certHelp": "ارفع شهادة جامعية أو شهادة تدريس أو بطاقتك الشخصية. لا يراها إلا فريق درسك.", "certNoBadge": "تظهر شارة «موثّق» فقط بعد موافقة الفريق على إحدى شهاداتك.", "certRemoved": "تم حذف المستند.", "certType": "اختر صورة (JPG أو PNG أو WebP) أو PDF حتى 10 ميجابايت.", "certSent": "تم الإرسال. سيراجعه الفريق قريبًا.", "eCert10": "يمكنك رفع حتى 10 مستندات.", "openFile": "فتح الملف", "certApprove": "موافقة", "noCertYet": "لا توجد شهادة بعد", "certAdminH": "شهادات للمراجعة", "certAdminSub": "الموافقة على الشهادة تمنح المدرّس شارة «موثّق».", "eCertFirst": "وافق على إحدى شهادات المدرّس أولًا.", "ck_certificate": "شهادة أو مؤهل", "ck_id": "بطاقة شخصية", "ck_other": "أخرى", "cs_pending": "في انتظار المراجعة", "cs_approved": "مقبولة", "cs_rejected": "غير مقبولة", "nCertNo": "لم تتم الموافقة على شهادتك{x}. يمكنك رفع مستند آخر.", "demoL": "تجريبي", "searchNameL": "ابحث بالاسم", "verSent": "أرسلنا رابط تأكيد إلى {e}. افتحه لإكمال إنشاء حسابك.", "verTip1": "راجع مجلد الرسائل غير المرغوبة أو العروض.", "verTip2": "قد يستغرق وصول الرابط بضع دقائق.", "verTip3": "استخدم نفس الجهاز والمتصفح إن أمكن.", "verResend": "إرسال الرابط مرة أخرى", "verWait": "انتظر دقيقة قبل الإرسال مرة أخرى.", "verResent": "أرسلنا الرابط مرة أخرى.", "eOffline": "لا يوجد اتصال بالإنترنت. تحقق من الاتصال وحاول مرة أخرى.", "eSession": "انتهت جلستك. سجّل الدخول مرة أخرى.", "eLogin": "سجّل الدخول أولًا.", "eLoginBad": "البريد الإلكتروني أو كلمة المرور غير صحيحة.", "eNotConfirmed": "أكّد بريدك الإلكتروني أولًا. راجع صندوق الوارد.", "eUserExists": "يوجد حساب بهذا البريد بالفعل. جرّب تسجيل الدخول.", "eRate": "محاولات كثيرة. انتظر قليلًا ثم حاول مرة أخرى.", "eEmailBad": "هذا البريد الإلكتروني غير صحيح.", "eBooked": "تم حجز هذا الموعد للتو. اختر موعدًا آخر.", "eSoon": "يجب أن يبدأ الدرس بعد ساعة على الأقل من الآن.", "eDayOff": "المدرّس في إجازة هذا اليوم.", "ePromoBad": "كود الخصم غير صالح.", "ePromoOld": "انتهت صلاحية كود الخصم.", "ePromoFull": "تم استخدام كود الخصم بالكامل.", "ePromoUsed": "استخدمت هذا الكود من قبل.", "ePromoStudent": "أكواد الخصم لحسابات الطلاب فقط.", "eTop5": "لديك 5 طلبات شحن في الانتظار. انتظر حتى نراجعها.", "eSpam": "رسائل كثيرة. انتظر دقيقة.", "eLong": "هذه الرسالة طويلة جدًا.", "eUpFail": "لم يُرفع الملف. حاول مرة أخرى.", "eNotYours": "هذا ليس درسك.", "e24h": "لا يمكن التغيير قبل الدرس بأقل من 24 ساعة.", "certSub": "ارفع شهاداتك. تظهر شارة «موثّق» على بطاقتك فقط بعد موافقة الفريق على إحداها.", "certSubOk": "ملفك موثّق. يمكنك إضافة مستندات أخرى.", "tReqSent": "تم إرسال ملفك. سيراجعه الفريق قريبًا.", "verH": "أكّد بريدك الإلكتروني", "verNeedH": "بريدك الإلكتروني غير مؤكَّد بعد", "manageNav": "الإدارة", "adminApprovals": "الموافقات", "moreNav": "المزيد", "ccL": "رمز الدولة", "phoneNumPh": "رقم الهاتف", "trAuto": "مترجم تلقائيًا", "trOrig": "عرض النص الأصلي", "trShow": "عرض الترجمة", "supSendTeam": "أرسل إلى فريق درسك", "reasonL": "السبب", "otherMovesH": "السحوبات والتغييرات الأخرى", "ipNeedOne": "أضف اسم مستخدم إنستاباي أو رقم الهاتف المسجّل على إنستاباي.", "myHoursNav": "مواعيدي", "myHoursSub": "حدّد الأوقات التي تستطيع التدريس فيها كل أسبوع وأضف أيام الإجازة. يمكن للطلاب الحجز في هذه الأوقات فقط.", "hoursDraftNote": "حدّد مواعيدك هنا أولًا. تُحفظ على هذا الجهاز وتُرسل مع ملفك كمدرّس.", "offAfterProfile": "يمكنك إضافة أيام الإجازة بعد إرسال ملفك كمدرّس.", "hoursSetN": "مواعيدك الأسبوعية جاهزة: {h} ساعة أسبوعيًا.", "hoursNotSet": "لم تحدّد مواعيدك الأسبوعية بعد. أضفها من «مواعيدي» قبل إرسال ملفك.", "certAfterProfile": "يمكنك رفع الشهادات بعد إرسال ملفك كمدرّس.", "avNeedTab": "أضف مواعيدك الأسبوعية من «مواعيدي» أولًا.", "reasonHint": "سيرى الشخص هذا السبب في الإشعار.", "reasonPh": "اكتب السبب…", "rejectSend": "رفض وإرسال السبب", "reasonNeed": "من فضلك اكتب السبب.", "rejCertH": "لماذا ترفض هذه الشهادة؟", "rejUpdH": "لماذا ترفض تعديلات الملف؟", "rejTutH": "لماذا ترفض هذا المدرّس؟", "rejTopH": "لماذا ترفض طلب الشحن هذا؟", "rejWdH": "لماذا ترفض طلب السحب هذا؟", "filesAfterLesson": "يمكن إرسال الصور والملفات بعد أول درس بينكما.", "nTutorNo": "لم تتم الموافقة على ملفك كمدرّس. يمكنك تعديله وإرساله مرة أخرى.", "pkgStop": "إيقاف الباقة واسترداد المبلغ", "pkgStopH": "إيقاف هذه الباقة؟", "pkgLeftVal": "{n} دروس غير مستخدمة", "pkgFeeL": "{n} دروس حضرتها، بالسعر العادي {f} بدل {u}", "pkgBackL": "المبلغ المسترد", "pkgFeeWhy": "خصم الباقة للباقة كاملة فقط. عند الإيقاف المبكر تُحسب الدروس التي حضرتها بالسعر العادي.", "pkgStopGo": "إيقاف واسترداد", "k_package_fee": "إيقاف باقة مبكرًا (فرق الخصم)", "pkgTerms": "يمكنك إيقاف الباقة في أي وقت من «محفظتي». تعود الدروس غير المستخدمة إلى رصيدك، وتُحسب الدروس التي حضرتها بالسعر العادي بدون خصم الباقة."});
const t=k=>(T[lang]||T.en)[k]||T.en[k]||k;
const L=()=>lang==="ar"?2:1;
const DNr=(type)=>{try{return new Intl.DisplayNames([LOC[lang]||"en"],{type})}catch(e){return null}};
const sxName=s=>lang==="ar"?s[2]:((XL()?.subj||{})[s[0]]||s[1]);
const lxName=s=>{if(lang==="ar"||lang==="en")return sxName(s);const d=DNr("language");const v=d&&d.of(s[0]);return v?v.charAt(0).toLocaleUpperCase(LOC[lang])+v.slice(1):s[1]};
const subName=id=>{const s=SUBJ.find(x=>x[0]===id);return s?sxName(s):id};
const lgName=id=>{const s=LANGS.find(x=>x[0]===id);return s?lxName(s):id};
const collA=()=>{try{return new Intl.Collator(LOC[lang]||"en")}catch(e){return {compare:(a,b)=>String(a).localeCompare(String(b))}}};
const subjSorted=()=>{const c=collA();return [...SUBJ].sort((a,b)=>c.compare(sxName(a),sxName(b)))};
// teacher languages A–Z: our list + any other language a teacher typed himself
const langSorted=(extra=[])=>{const c=collA();const ids=[...new Set([...LANGS.map(x=>x[0]),...extra.filter(Boolean)])];return ids.sort((a,b)=>c.compare(lgName(a),lgName(b)))};
const CAIRO="Africa/Cairo";
const myTZ=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||CAIRO}catch(e){return CAIRO}})();
const tzOff=(tz,ms)=>{try{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:tz,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(new Date(ms)).map(x=>[x.type,x.value]));
  return (Date.UTC(+p.year,+p.month-1,+p.day,+p.hour%24,+p.minute,+p.second)-Math.floor(ms/1000)*1000)/60000}catch(e){return 0}};
const sameTZ=()=>{const n=Date.now();return tzOff(myTZ,n)===tzOff(CAIRO,n)&&tzOff(myTZ,n+182*864e5)===tzOff(CAIRO,n+182*864e5)};
// instant (ms) of a Cairo wall-clock time on a Cairo date
const cairoAt=(ymdS,hhmm)=>{const [y,m,d]=ymdS.split("-").map(Number),[h,mi]=String(hhmm).split(":").map(Number);const base=Date.UTC(y,m-1,d,h,mi);let g=base-tzOff(CAIRO,base)*60000;g=base-tzOff(CAIRO,g)*60000;return g};
const cairoYmd=ms=>{try{return new Intl.DateTimeFormat("en-CA",{timeZone:CAIRO,year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(ms))}catch(e){return new Date(ms).toISOString().slice(0,10)}};
const tzLabel=()=>{try{const n=new Intl.DateTimeFormat(LOC[lang],{timeZoneName:"long"}).formatToParts(new Date()).find(x=>x.type==="timeZoneName");return n?n.value:myTZ}catch(e){return myTZ}};
// next Cairo dates for a weekly slot: [{date:"YYYY-MM-DD", at:ms}]
function slotDates(slot,n=4,minAhead=0,off){const [dI,hm0]=String(slot).split("-");const out=[];const today=cairoYmd(Date.now());const [y,m,d]=today.split("-").map(Number);
  for(let i=0;i<28&&out.length<n;i++){const dt=new Date(Date.UTC(y,m-1,d+i));if((dt.getUTCDay()+1)%7!==+dI)continue;const ds=dt.toISOString().slice(0,10);if(off&&off.includes(ds))continue;const at=cairoAt(ds,hm0);if(at>Date.now()+minAhead)out.push({date:ds,at})}return out}
const localSlot=s=>{const nx=slotDates(s,1)[0];if(!nx||sameTZ())return slotName(s);const d=new Date(nx.at);
  return d.toLocaleDateString(LOC[lang],{weekday:"short"})+" "+d.toLocaleTimeString(LOC[lang],{hour:"2-digit",minute:"2-digit"})};
const TRIAL_MIN=25;
const trialPrice=p=>Math.round(+p/2*100)/100;
const freeTrialOn=()=>(S.settings?.free_first_trial??S.pub?.free_first_trial)!==false;
const freeTrialLeft=()=>freeTrialOn()&&(!uid()||(isStudent()&&(S.ft?(S.ft==="available"||S.ft==="need_phone"):!(S.bookings||[]).some(b=>b.student_id===uid()&&b.kind==="trial"&&b.status!=="cancelled"))));
const trialCost=p=>freeTrialLeft()?0:trialPrice(p);
const trialCardTxt=p=>freeTrialLeft()?t("freeTrialCard"):t("trialCard").replace("{p}",money(trialPrice(p)));
const isTrialFor=tid=>isStudent()&&!(S.bookings||[]).some(b=>b.tutor_id===tid&&b.student_id===uid()&&b.status!=="cancelled");
const mm2hm=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
// availability {day:[[startMin,endMin],...]} ; fall back to old fixed times
function availOf(x){const a=x&&x.availability&&typeof x.availability==="object"?x.availability:{};if(Object.keys(a).length)return a;
  const out={};(x?.slots||[]).forEach(s=>{const [d,h]=String(s).split("-");const [H,M]=h.split(":").map(Number);(out[d]=out[d]||[]).push([H*60+M,H*60+M+60])});for(const d in out){out[d].sort((a,b)=>a[0]-b[0]);out[d]=out[d].reduce((r,x)=>{const l=r[r.length-1];if(l&&x[0]<=l[1])l[1]=Math.max(l[1],x[1]);else r.push([...x]);return r},[])}return out}
const slotName=s=>{const p=String(s).split("-");return ((DAYS[lang]||DAYS.en)[+p[0]]||"")+" "+(p[1]||"")};
const ini=n=>String(n||"?").trim().split(/\s+/).map(w=>w[0]).slice(0,2).join("").toUpperCase();
const colorOf=id=>{let h=0;for(const c of String(id))h=(h*31+c.charCodeAt(0))>>>0;return COLORS[h%COLORS.length]};
const https=u=>/^https:\/\/\S+$/.test(u||"");
const money=n=>(Math.round(Number(n||0)*100)/100).toLocaleString(LOC[lang])+" "+t("cur");
// prices can be shown in these currencies (payment always in EGP)
const FXC=["EGP","USD","EUR","GBP","SAR","AED","KWD","QAR","BHD","OMR","JOD","LBP","IQD","SYP","YER","ILS","TRY","IRR","LYD","SDG","MAD","DZD","TND"];
const CUR_OF={"Egypt":"EGP","Saudi Arabia":"SAR","UAE":"AED","Kuwait":"KWD","Qatar":"QAR","Bahrain":"BHD","Oman":"OMR","Jordan":"JOD","Lebanon":"LBP","Iraq":"IQD","Syria":"SYP","Yemen":"YER","Palestine":"ILS","Turkey":"TRY","Iran":"IRR","Libya":"LYD","Sudan":"SDG","Morocco":"MAD","Algeria":"DZD","Tunisia":"TND","United Kingdom":"GBP","United States":"USD"};
const EURO=["Austria","Belgium","Croatia","Cyprus","Estonia","Finland","France","Germany","Greece","Ireland","Italy","Latvia","Lithuania","Luxembourg","Malta","Netherlands","Portugal","Slovakia","Slovenia","Spain","Monaco","San Marino","Vatican City","Andorra","Montenegro","Kosovo"];
const curName=c=>{try{const d=new Intl.DisplayNames([LOC[lang]||"en"],{type:"currency"});const v=d.of(c);return v&&v!==c?v:c}catch(e){return c}};
const autoCur=()=>{const c=S.profile?.country;if(!c)return "EGP";if(CUR_OF[c])return CUR_OF[c];if(EURO.includes(c))return "EUR";return ctryOf(c)&&c!=="Other"?"USD":"EGP"};
const dispCur=()=>{let c=null;try{c=localStorage.getItem("darsak-cur")}catch(e){}return FXC.includes(c)?c:autoCur()};
const fxRate=c=>{const L=S.fxLive&&S.fxLive[c];if(L>0)return L;const a=(S.pub?.fx||{})[c];return +a>0?+a:null}; // EGP for 1 unit
const approx=n=>{const c=dispCur();if(c==="EGP")return"";const r=fxRate(c);if(!r||!(+n>0))return"";
  let v;try{const x=+n/r;v=new Intl.NumberFormat(LOC[lang],{style:"currency",currency:c,minimumFractionDigits:0,maximumFractionDigits:x<10?2:x<100?1:0}).format(x)}catch(e){v=(+n/r).toFixed(1)+" "+c}return"≈ "+v};
const moneyX=n=>{const a=approx(n);return money(n)+(a?" ("+a+")":"")};
async function loadFx(){try{const c=JSON.parse(localStorage.getItem("darsak-fx")||"null");if(c&&Date.now()-c.t<12*3600e3){S.fxLive=c.r;return}}catch(e){}
  try{const r=await ldWrap(fetch("https://open.er-api.com/v6/latest/EGP").then(x=>x.json()));if(r&&r.rates){const o={};FXC.forEach(k=>{if(k!=="EGP"&&r.rates[k]>0)o[k]=1/r.rates[k]});S.fxLive=o;try{localStorage.setItem("darsak-fx",JSON.stringify({t:Date.now(),r:o}))}catch(e){}if(dispCur()!=="EGP")render()}}catch(e){}}
const when=iso=>{try{return new Date(iso).toLocaleString(LOC[lang],{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",...(sameTZ()?{}:{timeZoneName:"short"})})}catch(e){return iso}};
const tzNote=()=>`<div class="tznote">${ii("globe")}${esc(sameTZ()?t("tzEgypt"):t("tzYours").replace("{z}",tzLabel()))}</div>`;
const day=iso=>{try{return new Date(iso).toLocaleDateString(LOC[lang],{day:"numeric",month:"short",year:"numeric"})}catch(e){return iso}};
const LESSON_MIN=50,EARLY_MIN=10,LATE_MIN=10;
function lessonWin(b){if(!b||!b.lesson_at)return null;const st=Date.parse(b.lesson_at);if(isNaN(st))return null;
  const dur=+b.duration_min||LESSON_MIN;const open=st-EARLY_MIN*60000,end=st+dur*60000,close=end+LATE_MIN*60000,now=Date.now();
  if(testJoin()&&(b.status==="paid"||b.status==="completed"))return {st,open:Math.min(open,now),end,close:Math.max(close,now+3600e3),now,test:true,phase:now<st?"soon":now<end?"live":"after"};
  return {st,open,end,close,now,phase:now<open?"early":now<st?"soon":now<end?"live":now<close?"after":"closed"}}
const testJoin=()=>!!(S.settings?.test_join_anytime??S.pub?.test_join_anytime);
const mmss=ms=>{ms=Math.max(0,ms);const tot=Math.floor(ms/1000),h=Math.floor(tot/3600),m=Math.floor(tot%3600/60),x=tot%60;return (h?h+":"+String(m).padStart(2,"0"):String(m).padStart(2,"0"))+":"+String(x).padStart(2,"0")};
const hm=ms=>{try{return new Date(ms).toLocaleTimeString(LOC[lang],{hour:"2-digit",minute:"2-digit"})}catch(e){return ""}};
function toast(m){const e=$("#toast");e.textContent=m;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),3600)}
const errMsg=e=>{const m=e?.message||String(e);return m.replace(/^.*?ERROR:\s*/,"")};
// clear, translated messages for the errors people actually meet
const ERRMAP=[[/Failed to fetch|NetworkError|Load failed|network/i,"eOffline"],[/JWT expired|invalid JWT|refresh token/i,"eSession"],[/Please log in/i,"eLogin"],
  [/Invalid login credentials/i,"eLoginBad"],[/Email not confirmed/i,"eNotConfirmed"],[/User already registered|already been registered/i,"eUserExists"],[/Password should be at least|weak password/i,"passShort"],
  [/rate limit|For security purposes|too many requests/i,"eRate"],[/Unable to validate email|invalid format|is invalid/i,"eEmailBad"],
  [/Not enough balance/i,"notEnough"],[/already booked/i,"eBooked"],[/at least 1 hour from now/i,"eSoon"],[/off on this day/i,"eDayOff"],[/Only student accounts can book/i,"studentsOnly"],
  [/PHONE_NEEDED/i,"phoneForFree"],[/promo code is not valid/i,"ePromoBad"],[/promo code has expired/i,"ePromoOld"],[/fully used/i,"ePromoFull"],[/already used this promo/i,"ePromoUsed"],[/Only student accounts can use promo/i,"ePromoStudent"],
  [/Invalid amount/i,"amtBad"],[/transfer reference/i,"refBad"],[/add a screenshot/i,"rcptNeed"],[/screenshot was not uploaded/i,"rcptUpFail"],[/5 pending top-up/i,"eTop5"],
  [/more than your available/i,"wdTooMuchShort"],[/Too many messages/i,"eSpam"],[/Message is too long/i,"eLong"],[/cannot message this person/i,"cantMsg"],[/FILES_AFTER_LESSON/,"filesAfterLesson"],[/REASON_NEEDED/,"reasonNeed"],[/file was not uploaded/i,"eUpFail"],
  [/Price must be between|Invalid price|tutors_price_check/i,"priceBad"],[/Approve one of the teacher/i,"eCertFirst"],[/Each time range must be at least 1 hour/i,"avShortAll"],[/overlap/i,"rangesOverlap"],
  [/Up to 8 time ranges/i,"avTooMany"],[/Save your teacher profile first/i,"hoursAfterProfile"],[/upload up to 10 documents/i,"eCert10"],[/Admins only|admin only/i,"notAdmin"],
  [/not your lesson/i,"eNotYours"],[/less than 24 hours/i,"e24h"],[/payload too large|exceeded the maximum allowed size|too large/i,"fileBig"],[/mime type|not supported/i,"fileType2"]];
const failMsg=e=>{const m=errMsg(e);for(const [re,k] of ERRMAP)if(re.test(m))return t(k);return t("errGeneric")+": "+m};
const fail=(e)=>{console.error(e);toast(failMsg(e))};
// a two-tap confirmation for money actions (no browser dialogs)
function confirmTap(btn){if(btn.dataset.armed){delete btn.dataset.armed;return true}btn.dataset.armed="1";toast(t("sure"));setTimeout(()=>delete btn.dataset.armed,4000);return false}

// ---------- Supabase ----------
const cfg=window.DARSAK_CONFIG||{};
let sb=null;
// loading: a thin bar at the top while anything loads, and a spinner on the button you pressed
const LD={n:0,t:null,btn:null,at:0};
document.addEventListener("click",e=>{const b=e.target.closest("button,.btn");if(b){LD.btn=b;LD.at=Date.now()}},true);
// sending any form (log in, sign up, top-up, profile…): spinner on its button and the top bar right away
function ldBusyNow(b){if(!b||!b.isConnected)return;b.classList.add("busy");b.setAttribute("aria-busy","true");LD.cur=b;document.body.classList.add("loading");
  clearTimeout(LD.k);const chk=()=>{if(LD.n>0){LD.k=setTimeout(chk,300);return}document.body.classList.remove("loading");b.classList.remove("busy");b.removeAttribute("aria-busy");if(LD.cur===b)LD.cur=null};LD.k=setTimeout(chk,700)}
document.addEventListener("submit",e=>{const b=e.submitter||e.target.querySelector("button[type=submit],button:not([type])");if(b){LD.btn=b;LD.at=Date.now();setTimeout(()=>{if(!e.target.isConnected)return;ldBusyNow(b)},0)}},true);
function ldStart(){LD.n++;if(LD.n===1){clearTimeout(LD.t);LD.t=setTimeout(()=>{if(LD.n>0){document.body.classList.add("loading");LD.shown=Date.now()}},120);
    const b=LD.btn;if(b&&Date.now()-LD.at<700&&b.isConnected&&!b.closest(".ddm,header,#bview,.pager,.chips,.seg2")){b.classList.add("busy");b.setAttribute("aria-busy","true");LD.cur=b}}}
function ldEnd(){LD.n=Math.max(0,LD.n-1);if(!LD.n&&document.body.classList.contains("loading")&&Date.now()-(LD.shown||0)<400){LD.n++;setTimeout(ldEnd,400-(Date.now()-(LD.shown||0)));return}if(!LD.n){clearTimeout(LD.t);document.body.classList.remove("loading");if(LD.cur){LD.cur.classList.remove("busy");LD.cur.removeAttribute("aria-busy");LD.cur=null}}}
window.addEventListener("hashchange",()=>{LD.at=Date.now();LD.btn=null;ldPulse()},true);
function ldPulse(ms=450){ldStart();setTimeout(ldEnd,ms)}
// only what the person started shows the bar (first load, a click, a page change) — not background checks
// every request counts; the bar only appears if something takes longer than a quarter of a second, so quick checks don't flicker
const ldFetch=(...a)=>{ldStart();return fetch(...a).finally(ldEnd)};
// also for things that don't go through Supabase (exchange rates, the help assistant, pictures in chat)
const ldWrap=p=>{ldStart();return Promise.resolve(p).finally(ldEnd)};
try{if(cfg.SUPABASE_URL&&!cfg.SUPABASE_URL.includes("YOUR-PROJECT"))sb=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY,{global:{fetch:ldFetch},...(cfg.PER_TAB_LOGIN&&!(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)&&navigator.standalone!==true?{auth:{storage:window.sessionStorage,storageKey:"darsak-auth-tab"}}:{})})}catch(e){console.error(e)}

const PUB=(cfg.SUPABASE_URL||"")+"/storage/v1/object/public/";
const okPub=u=>typeof u==="string"&&u.startsWith(PUB)&&/^[\w\-./:%]+$/.test(u);
const avatarHtml=(url,name,id,cls="av")=>okPub(url)?`<img class="${cls} pic" src="${esc(url)}" alt="" loading="lazy">`:`<div class="${cls}" style="background:${colorOf(id)}">${esc(ini(name))}</div>`;
async function uploadPublic(bucket,blob,ext,ctype){const path=`${uid()}/${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}.${ext}`;
  const {error}=await sb.storage.from(bucket).upload(path,blob,{contentType:ctype,upsert:false});if(error)throw error;return PUB+bucket+"/"+path}
async function squarePhoto(file){const url=URL.createObjectURL(file);try{const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error(t("imgFail")));i.src=url});
  const side=Math.min(img.width,img.height),c=document.createElement("canvas");c.width=c.height=480;const x=c.getContext("2d");
  x.drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,480,480);return await canvasToJpeg(c)}finally{URL.revokeObjectURL(url)}}
const videoType=f=>{const n=(f.name||"").toLowerCase();if(/^video\/(mp4|webm|quicktime)/.test(f.type||""))return f.type.split(";")[0];return n.endsWith(".mov")?"video/quicktime":n.endsWith(".webm")?"video/webm":n.endsWith(".mp4")||n.endsWith(".m4v")?"video/mp4":""};
// Browser WebM recordings have no length stored, so players show the wrong length and can't seek.
// This writes the real length (ms) into the file's Segment > Info > Duration.
async function fixWebmDuration(blob,ms){
  try{
    const head=new Uint8Array(await blob.slice(0,Math.min(blob.size,262144)).arrayBuffer());
    const vlen=b=>{for(let i=0;i<8;i++)if(b&(0x80>>i))return i+1;return 0};
    const readId=pos=>{const n=vlen(head[pos]);let v=0;for(let i=0;i<n;i++)v=v*256+head[pos+i];return {v,n}};
    const readSize=pos=>{const n=vlen(head[pos]);let v=head[pos]&(0xff>>n),unk=v===(0xff>>n);for(let i=1;i<n;i++){v=v*256+head[pos+i];if(head[pos+i]!==0xff)unk=false}return {v,n,unk}};
    let pos=0;let id=readId(pos);if(id.v!==0x1A45DFA3)return blob;pos+=id.n;let sz=readSize(pos);pos+=sz.n+sz.v; // EBML header
    id=readId(pos);if(id.v!==0x18538067)return blob;pos+=id.n;sz=readSize(pos);pos+=sz.n; // Segment
    while(pos<head.length-12){
      id=readId(pos);const idStart=pos;pos+=id.n;sz=readSize(pos);const dataStart=pos+sz.n;
      if(id.v===0x1549A966&&!sz.unk){ // Info
        const end=dataStart+sz.v;if(end>head.length)return blob;
        let p2=dataStart,scale=1e6,durAt=-1,durLen=0;
        while(p2<end){const cid=readId(p2);const cs=readSize(p2+cid.n);const cd=p2+cid.n+cs.n;
          if(cid.v===0x2AD7B1){let v=0;for(let i=0;i<cs.v;i++)v=v*256+head[cd+i];scale=v||1e6}
          if(cid.v===0x4489){durAt=cd;durLen=cs.v}
          p2=cd+cs.v}
        const val=ms*1e6/scale;
        if(durAt>=0){const out=head.slice(0,end);const dv=new DataView(out.buffer,durAt,durLen);durLen===4?dv.setFloat32(0,val):dv.setFloat64(0,val);
          return new Blob([out,blob.slice(end)],{type:blob.type})}
        const dur=new Uint8Array(11);dur.set([0x44,0x89,0x88]);new DataView(dur.buffer).setFloat64(3,val);
        const body=head.slice(dataStart,end),newSize=body.length+dur.length;
        const szB=new Uint8Array(8);szB[0]=0x01;let x=newSize;for(let i=7;i>=1;i--){szB[i]=x&0xff;x=Math.floor(x/256)}
        return new Blob([head.slice(0,idStart),head.slice(idStart,idStart+id.n),szB,body,dur,blob.slice(end)],{type:blob.type})}
      if(sz.unk)return blob;pos=dataStart+sz.v}
  }catch(e){}
  return blob}
// real length of a recorded/uploaded video in seconds (also works for WebM that has no length stored)
const mediaDuration=blob=>new Promise(res=>{const v=document.createElement("video");v.preload="metadata";v.muted=true;const u=URL.createObjectURL(blob);let done=false;
  const fin=d=>{if(done)return;done=true;URL.revokeObjectURL(u);res(d)};
  v.onloadedmetadata=()=>{if(isFinite(v.duration)&&v.duration>0)return fin(v.duration);v.ondurationchange=()=>{if(isFinite(v.duration)&&v.duration>0)fin(v.duration)};try{v.currentTime=1e7}catch(_){fin(NaN)}};
  v.onerror=()=>fin(NaN);setTimeout(()=>fin(isFinite(v.duration)?v.duration:NaN),15000);v.src=u});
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
const ratingOf=id=>S.ratings[id]||null;
const starRow=v=>{const r=Math.round((+v||0)*2)/2;return `<span class="stars" aria-hidden="true">${[1,2,3,4,5].map(i=>`<i class="${r>=i?"f":r>=i-.5?"h":""}">★</i>`).join("")}</span>`};
const rateTag=id=>{const r=ratingOf(id);return r&&r.n?`<span class="rate" title="${esc(t("ratingL"))}">${ii("star","fill rs")} <b>${esc(nf(r.avg,{maximumFractionDigits:1,minimumFractionDigits:1}))}</b> <small>(${esc(nf(r.n))} ${esc(t(r.n===1?"review1":"reviewsW"))})</small></span>`:`<span class="rate new">${ii("spark")}${esc(t("newTeacher"))}</span>`};
const activePkg=id=>(S.packages||[]).find(p=>p.tutor_id===id&&p.student_id===uid()&&p.status==="active"&&p.lessons_left>0)||null;
const pkgPct=n=>{const s=(S.settings&&S.settings.pkg5_pct!=null)?S.settings:(S.pub||{});return Number(n===5?(s.pkg5_pct??5):(s.pkg10_pct??10))};
const pkgOffers=x=>[5,10].map(n=>{const pct=pkgPct(n),unit=Math.round(+x.price*(100-pct))/100,total=Math.round(unit*n*100)/100;return {n,pct,unit,total,save:Math.round((+x.price*n-total)*100)/100}});
// ---------- One matching icon set (line icons, follow the text colour) ----------
const ICONS={
  share:"M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8.6 13.5l6.8 4M15.4 6.5l-6.8 4",
  plus:"M12 5v14M5 12h14",
  file:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6M8 13h8M8 17h5",
  smile:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01",
  screen:"M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8 21h8M12 17v4M12 7v6M9 10l3-3 3 3",
  screenOff:"M2 2l20 20M10 3h10a2 2 0 0 1 2 2v10M18 17H4a2 2 0 0 1-2-2V5M8 21h8M12 17v4",
  coins:"M8 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM18.1 10.4A6 6 0 1 1 10.3 18M7 6h1v4M16.7 13.9l.7.7-2.8 2.8",
  mic:"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3ZM19 10v2a7 7 0 0 1-14 0v-2M12 19v3",
  micOff:"M2 2l20 20M18.9 13.4A7 7 0 0 0 19 12v-2M5 10v2a7 7 0 0 0 12 5M15 9.3V5a3 3 0 0 0-5.7-1.3M9 9v3a3 3 0 0 0 5.1 2.1M12 19v3",
  videoOff:"M2 2l20 20M10.7 6H14a2 2 0 0 1 2 2v3.3l1 1L22 8v8M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2",
  clip:"m21.4 11.1-9.2 9.2a6 6 0 0 1-8.5-8.5l8.6-8.6a4 4 0 0 1 5.7 5.7l-8.6 8.6a2 2 0 0 1-2.8-2.8l8.5-8.5",
  image:"M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM21 15l-3.1-3.1a2 2 0 0 0-2.8 0L6 21",
  archive:"M3 3h18v5H3ZM5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8M10 12h4",
  inbox:"M22 12h-6l-2 3h-4l-2-3H2M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1Z",
  send:"m22 2-7 20-4-9-9-4ZM22 2 11 13",
  help:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01",
  gear:"M12.2 2h-.4a2 2 0 0 0-2 2v.2a2 2 0 0 1-1 1.7l-.4.3a2 2 0 0 1-2 0l-.2-.1a2 2 0 0 0-2.7.7l-.2.4a2 2 0 0 0 .7 2.7l.2.1a2 2 0 0 1 1 1.7v.5a2 2 0 0 1-1 1.7l-.2.1a2 2 0 0 0-.7 2.7l.2.4a2 2 0 0 0 2.7.7l.2-.1a2 2 0 0 1 2 0l.4.3a2 2 0 0 1 1 1.7v.2a2 2 0 0 0 2 2h.4a2 2 0 0 0 2-2v-.2a2 2 0 0 1 1-1.7l.4-.3a2 2 0 0 1 2 0l.2.1a2 2 0 0 0 2.7-.7l.2-.4a2 2 0 0 0-.7-2.7l-.2-.1a2 2 0 0 1-1-1.7v-.5a2 2 0 0 1 1-1.7l.2-.1a2 2 0 0 0 .7-2.7l-.2-.4a2 2 0 0 0-2.7-.7l-.2.1a2 2 0 0 1-2 0l-.4-.3a2 2 0 0 1-1-1.7V4a2 2 0 0 0-2-2ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  palette:"M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-2a2 2 0 0 0-1.5 3.3A1.6 1.6 0 0 1 12 22ZM7.5 11.5h.01M10.5 7.5h.01M15.5 8.5h.01",
  map:"M14.1 5.1 9.9 3.4a2 2 0 0 0-1.6 0L3.6 5.5A1 1 0 0 0 3 6.4v13.1a1 1 0 0 0 1.4.9l4-1.8a2 2 0 0 1 1.6 0l4.2 1.7a2 2 0 0 0 1.6 0l4.6-2.1a1 1 0 0 0 .6-.9V4.5a1 1 0 0 0-1.4-.9l-4 1.8a2 2 0 0 1-1.6 0ZM9 3.2v15M15 5.8v15",
  shield:"M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.7 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1Z",
  check:"M20 6 9 17l-5-5",
  checks:"M18 6 7 17l-5-5M22 10l-7.5 7.5L13 16",
  badge:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76ZM9 12l2 2 4-4",
  checkCircle:"M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4 12 14l-3-3",
  x:"M18 6 6 18M6 6l12 12",
  star:"M12 2.5l2.9 5.9 6.6 1-4.8 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5-4.8-4.6 6.6-1Z",
  chat:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",
  bell:"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0",
  calendar:"M8 2v4M16 2v4M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 10h18",
  calCheck:"M8 2v4M16 2v4M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 10h18M9 16l2 2 4-4",
  clock:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 6v6l4 2",
  gift:"M20 12v10H4V12M2 7h20v5H2ZM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7ZM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7Z",
  pkg:"M16.5 9.4 7.5 4.2M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16ZM3.3 7 12 12l8.7-5M12 22V12",
  alert:"m21.7 18-8-14a2 2 0 0 0-3.5 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3ZM12 9v4M12 17h.01",
  spark:"M9.9 15.5A2 2 0 0 0 8.5 14.1L2.4 12.5a.5.5 0 0 1 0-1l6.1-1.6A2 2 0 0 0 9.9 8.5l1.6-6.1a.5.5 0 0 1 1 0l1.6 6.1a2 2 0 0 0 1.4 1.4l6.1 1.6a.5.5 0 0 1 0 1l-6.1 1.6a2 2 0 0 0-1.4 1.4l-1.6 6.1a.5.5 0 0 1-1 0ZM20 3v4M22 5h-4",
  bot:"M12 8V4H8M6 8h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2ZM2 14h2M20 14h2M15 13v2M9 13v2",
  user:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
  users:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  hourglass:"M5 22h14M5 2h14M17 22v-4.2a2 2 0 0 0-.6-1.4L12 12l-4.4 4.4a2 2 0 0 0-.6 1.4V22M7 2v4.2a2 2 0 0 0 .6 1.4L12 12l4.4-4.4a2 2 0 0 0 .6-1.4V2",
  mail:"M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",
  wallet:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",
  cash:"M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2ZM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM6 12h.01M18 12h.01",
  card:"M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM2 10h20",
  bank:"M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4Z",
  zap:"M13 2 3 14h9l-1 8 10-12h-9Z",
  phone:"M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM12 18h.01",
  play:"M7 4.5v15l12-7.5Z",
  repeat:"m17 2 4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3",
  refresh:"M3 12a9 9 0 0 1 15.7-6L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.7 6L3 16M8 16H3v5",
  scale:"m16 16 3-8 3 8c-.9.7-1.9 1-3 1s-2.1-.3-3-1ZM2 16l3-8 3 8c-.9.7-1.9 1-3 1s-2.1-.3-3-1ZM7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2",
  flask:"M10 2v7.5L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9.5V2M8.5 2h7M7 16h10",
  list:"M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  rec:"M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z",
  stop:"M7 7h10v10H7Z",
  up:"M12 19V5M5 12l7-7 7 7",
  down:"M12 5v14M19 12l-7 7-7-7",
  trendUp:"m22 7-8.5 8.5-5-5L2 17M16 7h6v6",
  chart:"M3 3v16a2 2 0 0 0 2 2h16M18 17V9M13 17V5M8 17v-3",
  cap:"M21.4 10.9a1 1 0 0 0 0-1.8L12.8 5.2a2 2 0 0 0-1.7 0L2.6 9.1a1 1 0 0 0 0 1.8l8.6 3.9a2 2 0 0 0 1.7 0ZM22 10v6M6 12.5V16a6 3 0 0 0 12 0v-3.5",
  eye:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  target:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  search:"M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3",
  key:"m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4M21 2l-9.6 9.6M7.5 21a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Z",
  award:"M15.5 12.9 17 21.4a.5.5 0 0 1-.8.5l-3.6-2.7a1 1 0 0 0-1.2 0l-3.6 2.7a.5.5 0 0 1-.8-.5l1.5-8.5M12 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z",
  heart:"M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.1 3 5.5l7 7Z",
  sun:"M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4",
  sunrise:"M12 2v8M4.9 10.9l1.4 1.4M2 18h2M20 18h2M19.1 10.9l-1.4 1.4M22 22H2M8 6l4-4 4 4M16 18a4 4 0 0 0-8 0",
  sunset:"M12 10V2M4.9 10.9l1.4 1.4M2 18h2M20 18h2M19.1 10.9l-1.4 1.4M22 22H2M16 6l-4 4-4-4M16 18a4 4 0 0 0-8 0",
  moon:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",
  sliders:"M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4",
  circle:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
  minus:"M5 12h14",
  book:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20",
  globe:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z",
  arrowR:"M5 12h14M12 5l7 7-7 7",
  phoneOff:"M2 2l20 20M7 2h10a2 2 0 0 1 2 2v10M19 19v1a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5",
  filter:"M22 3H2l8 9.5V19l4 2v-8.5Z",
  layers:"m12.8 2.2a2 2 0 0 0-1.7 0L2.6 6.1a1 1 0 0 0 0 1.8l8.6 3.9a2 2 0 0 0 1.7 0l8.6-3.9a1 1 0 0 0 0-1.8ZM2 12l9.2 4.2a2 2 0 0 0 1.7 0L22 12M2 17l9.2 4.2a2 2 0 0 0 1.7 0L22 17",
  trashAll:"M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6",
  pageDel:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6M9 15h6",
  hand:"M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.3l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15",
  pen:"M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z",
  marker:"m9 11-6 6v3h9l3-3M22 12l-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4",
  line:"M5 19 19 5",
  rect:"M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z",
  eraser:"m7 21-4.3-4.3a2.4 2.4 0 0 1 0-3.4l9.6-9.6a2.4 2.4 0 0 1 3.4 0l5.6 5.6a2.4 2.4 0 0 1 0 3.4L13 21M22 21H7M5 11l9 9",
  undo:"M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11",
  download:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
  lock:"M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1ZM8 11V7a4 4 0 0 1 8 0v4",
  info:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 16v-4M12 8h.01",
  chevDown:"m6 9 6 6 6-6",chevL:"m15 18-6-6 6-6",chevR:"m9 18 6-6-6-6",
  menu:"M4 6h16M4 12h16M4 18h16",
  logout:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
  certificate:"M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6M14 3l6 6M14 3v6h6M20 13v8l-2.5-1.5L15 21v-8M17.5 16a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
  receipt:"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1ZM8 8h8M8 12h8M8 16h5",
  dot:"M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0",
  unlock:"M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1ZM8 11V7a4 4 0 0 1 7.8-1.2",
  trash:"M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6",
  upload:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6M12 18v-6M9 15l3-3 3 3",
  pageAdd:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6M12 18v-6M9 15h6",
  prev:"m15 18-6-6 6-6",next:"m9 18 6-6-6-6",
  zoomOut:"M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM21 21l-4.3-4.3M8 11h6",
  zoomIn:"M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM21 21l-4.3-4.3M8 11h6M11 8v6",
  fitW:"M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4",
  fitP:"M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM10 7h4M10 11h4M10 15h2",
  full:"M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3",
  unfull:"M8 3v3a2 2 0 0 1-2 2H3M21 8h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3M16 21v-3a2 2 0 0 1 2-2h3",
  video:"M4 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2ZM22 8l-6 4 6 4Z",
  board:"M2 3h20M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3M12 16v5M8 21h8",
  both:"M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM12 3v18",
  leave:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"};
const ic=(n,cls)=>`<svg class="ic${cls?" "+cls:""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${ICONS[n]}"/></svg>`;
const ii=(n,c)=>ic(n,"i"+(c?" "+c:""));
const vTag=x=>x&&x.verified?`<span class="vbadge" title="${esc(t("verifiedHelp"))}">${ii("badge")}${esc(t("verifiedL"))}</span>`:"";
const doneTag=id=>`<span class="done">${ii("check")}${esc(String(doneN(id)))} ${esc(t(doneN(id)===1?"lessonDone1":"lessonsDone"))}</span>`;
const S={session:null,profile:null,me:null,tutors:[],bookings:[],pending:[],settings:{},balance:0,tx:[],topups:[],wds:[],aTop:[],aWd:[],names:{},counts:{},threads:[],myUpd:null,aUpd:[],ratings:{},packages:[],notifs:[],myRevs:{},aRevs:[],loaded:false};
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
    try{const {data}=await sb.rpc("public_info");if(data)S.pub=data}catch(e){}
    try{const {data}=await sb.rpc("tutor_lesson_counts");S.counts={};(data||[]).forEach(r=>{S.counts[r.tutor_id]=Number(r.completed)||0})}catch(e){}
    try{const {data}=await sb.rpc("tutor_ratings");S.ratings={};(data||[]).forEach(r=>{S.ratings[r.tutor_id]={avg:+r.avg_rating,n:+r.n}})}catch(e){}
    if(uid()){
      S.profile=await q(sb.from("profiles").select("*").eq("id",uid()).maybeSingle());
      try{sb.rpc("touch_seen",{p_tz:(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||null}catch(e){return null}})(),p_lang:lang}).then(()=>{},()=>{})}catch(e){}
      try{const mc=S.session?.user?.user_metadata?.country;if(S.profile&&S.profile.role==="student"&&mc&&!S.profile.country&&ctryOf(mc)){await q(sb.from("profiles").update({country:mc}).eq("id",uid()));S.profile.country=mc}}catch(_){}
      S.me=await q(sb.from("tutors").select("*").eq("id",uid()).maybeSingle());
      S.bookings=await q(sb.from("bookings").select("*, tutors(name)").order("lesson_at",{ascending:false,nullsFirst:false}));
      S.settings=(await q(sb.from("settings").select("*").eq("id",1).maybeSingle()))||{};
      S.balance=Number(await q(sb.rpc("my_balance")))||0;
      S.tx=await q(sb.from("wallet_tx").select("*").eq("user_id",uid()).order("created_at",{ascending:false}).limit(1000));
      S.topups=await q(sb.from("topups").select("*").eq("user_id",uid()).order("created_at",{ascending:false}).limit(500));
      S.wds=await q(sb.from("withdrawals").select("*").eq("user_id",uid()).order("created_at",{ascending:false}).limit(500));
      if(S.profile?.disabled){toast(t("accRemoved"));await sb.auth.signOut();return}
      if(isStudent()||isTutor()){try{const {data}=await sb.rpc("my_threads");S.threads=data||[]}catch(e){S.threads=[]}}
      try{S.packages=await q(sb.from("packages").select("*").order("created_at",{ascending:false}))}catch(e){S.packages=[]}
      if(S.profile?.role==="student"){try{S.ft=await q(sb.rpc("free_trial_status"))}catch(e){S.ft=null}
        try{S.favs=new Set((await q(sb.from("favorites").select("tutor_id"))||[]).map(r=>r.tutor_id))}catch(e){S.favs=new Set()}
        try{S.promos=await q(sb.from("promo_redemptions").select("*,promo_codes(code)").order("created_at",{ascending:false}))}catch(e){S.promos=[]}}
      try{S.notifs=await q(sb.from("notifications").select("id,kind,data,read_at,created_at").eq("user_id",uid()).order("created_at",{ascending:false}).limit(40))}catch(e){S.notifs=[]}
      S.myRevs={};if(isStudent()){try{(await q(sb.from("reviews").select("*").eq("student_id",uid()))).forEach(r=>{S.myRevs[r.tutor_id]=r})}catch(e){}}
      if(isAdmin()){try{S.aRevs=await q(sb.from("reviews").select("*").order("created_at",{ascending:false}).limit(40))}catch(e){S.aRevs=[]}}
      if(isTutor()){try{S.earnTx=await q(sb.from("wallet_tx").select("*").eq("user_id",uid()).gt("amount",0).order("created_at",{ascending:false}).limit(2000))}catch(e){S.earnTx=null}}
      if(isTutor()){try{S.certs=await q(sb.from("tutor_certs").select("*").eq("tutor_id",uid()).order("created_at",{ascending:false}))}catch(e){S.certs=[]}}
      if(isAdmin()){try{S.aCerts=await q(sb.from("tutor_certs").select("*").order("created_at",{ascending:false}).limit(200))}catch(e){S.aCerts=[]}}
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
    }else{S.profile=null;S.me=null;S.bookings=[];S.pending=[];S.balance=0;S.tx=[];S.topups=[];S.wds=[];S.threads=[];S.myUpd=null;S.aUpd=[];S.packages=[];S.notifs=[];S.myRevs={};S.aRevs=[];S.ft=null;S.favs=new Set();S.promos=[]}
  }catch(e){fail(e)}
  S.loaded=true;clearTimeout(slow);
}

// ---------- Routing ----------
const VIEWS=["hours","favorites","dashboard","settings","faq","find","bookings","teach","admin","login","wallet","money","account","messages","students","insights","terms","privacy","refunds","contact","support"];
function view(){const h=decodeURIComponent(location.hash.slice(1));if(h.startsWith("t/"))return"find";if(h.startsWith("class/"))return"class";if(h.startsWith("messages/"))return"messages";if(h.startsWith("support/"))return"support";if(h.startsWith("settings/"))return"settings";return VIEWS.includes(h)?h:home()}
const unreadN=()=>(S.threads||[]).reduce((a,x)=>a+(+x.unread||0),0);
function chrome(){
  document.documentElement.lang=lang;document.documentElement.dir=isRTL()?"rtl":"ltr";
  $("#brand").textContent=t("brand");$("#langBtn").innerHTML=ic("globe")+`<span>${esc((LANGLIST.find(x=>x[0]===lang)||[])[1]||"")}</span>`;$("#langBtn").setAttribute("aria-label",t("languageL"));
  const v=view();const un=unreadN();
  // one-row navigation: main links, the rest in drop-down menus (tiered)
  const A=(k,l)=>({k,l});
  const items=isAdmin()?[A("dashboard","dashNav"),{g:"manageNav",items:[A("admin","adminApprovals"),A("students","studentsNav"),A("support","supportNav")]},A("money","moneyNav"),A("find","find")]
    :isTutor()?[A("bookings","tLessons"),A("messages","messagesNav"),A("insights","insightsNav"),A("wallet","earnings"),A("teach","profile"),A("hours","myHoursNav")]
    :isStudent()?[A("find","find"),A("bookings","bookings"),A("messages","messagesNav"),A("wallet","wallet"),{g:"moreNav",items:[A("favorites","myTeachersNav"),A("account","account")]}]
    :[A("find","find"),A("teach","teach"),A("faq","faqH")];
  const badge=k=>k==="messages"&&un?`<span class="badge" aria-label="${esc(t("unreadL"))}">${un>99?"99+":un}</span>`:k==="support"&&supAdminN?`<span class="badge" aria-label="${esc(t("unreadL"))}">${supAdminN}</span>`:"";
  const link=x=>`<a href="#${x.k}" class="${x.k===v?"on":""}">${esc(t(x.l))}${badge(x.k)}</a>`;
  const grpBadge=g=>{const n=g.items.reduce((a,x)=>a+(x.k==="messages"?un:x.k==="support"?(supAdminN||0):0),0);return n?`<span class="badge">${n>99?"99+":n}</span>`:""};
  $("#nav").innerHTML=items.map(x=>x.g?`<div class="dd"><button type="button" class="ddb${x.items.some(y=>y.k===v)?" on":""}" aria-haspopup="true" aria-expanded="false">${esc(t(x.g))}${grpBadge(x)}${ic("chevDown","ddc")}</button><div class="ddm" role="menu">${x.items.map(link).join("")}</div></div>`:link(x)).join("");
  {let mb=$("#menuBtn");if(!mb){mb=document.createElement("button");mb.id="menuBtn";mb.type="button";mb.className="iconbtn hb menub";mb.onclick=e=>{e.stopPropagation();const o=!$("header.top").classList.contains("navopen");ddClose();$("header.top").classList.toggle("navopen",o);mb.setAttribute("aria-expanded",o)};$("#nav").before(mb)}
    mb.innerHTML=ic("menu");mb.setAttribute("aria-label",t("menuL"));mb.setAttribute("aria-expanded",$("header.top").classList.contains("navopen"))}
  if(!$("#setBtn")){const a=document.createElement("a");a.id="setBtn";a.className="iconbtn hb";a.href="#settings";a.innerHTML=ic("gear");$("#langBtn").before(a)}$("#setBtn").hidden=!!uid(); /* logged in: Settings is in the account menu */$("#setBtn").title=t("settingsH");$("#setBtn").setAttribute("aria-label",t("settingsH"));$("#setBtn").classList.toggle("on",v==="settings");
  supBtn();
  document.title=(role()?t("role_"+role())+" · ":"")+t("brand");
  const ab=$("#authBtn");ab.hidden=!sb||!!uid();ab.textContent=t("login");
  pushSync();
  let ib=$("#instBtn");if(!ib){ib=document.createElement("button");ib.id="instBtn";ib.type="button";ib.className="instbtn";ib.onclick=()=>installApp();$("#langBtn").before(ib)}
  ib.hidden=isStandalone()||!!uid();ib.innerHTML=`${ic("download")}<span class="ib-l">${esc(t("instBtn"))}</span>`;ib.setAttribute("aria-label",t("instBtn"));
  let bell=$("#bellBtn");if(!bell){bell=document.createElement("button");bell.id="bellBtn";bell.type="button";bell.className="bell";bell.onclick=()=>openNotifs();$("#setBtn").before(bell)}
  {const nu=(S.notifs||[]).filter(n=>!n.read_at).length;bell.hidden=!role();bell.setAttribute("aria-label",t("notifsH")+(nu?" ("+nu+" "+t("unreadW")+")":""));bell.innerHTML=`${ic("bell")}${nu?`<span class="badge">${nu>99?"99+":nu}</span>`:""}`}
  $("#meName").textContent="";$("#meName").hidden=true;
  // account menu: name, balance and personal links in one place
  let me=$("#meDD");if(!me){me=document.createElement("div");me.id="meDD";me.className="dd me";$("#authBtn").before(me)}
  me.hidden=!role();
  if(role()){const p=S.profile||{};const au=p.avatar_url;
    me.innerHTML=`<button type="button" class="ddb meb" aria-haspopup="true" aria-expanded="false" aria-label="${esc(t("account"))}">${okPub(au)?`<img class="meav" src="${esc(au)}" alt="">`:`<span class="meav ini" style="background:${colorFor(uid())}">${esc(initials(p.full_name||"?"))}</span>`}<span class="men">${esc((p.full_name||"").split(" ")[0])}</span>${ic("chevDown","ddc")}</button>
      <div class="ddm end" role="menu"><div class="mehead"><b>${esc(p.full_name||"")}</b><span>${esc(t("role_"+role()))}${(isStudent()||isTutor())?" · "+esc(money(S.balance)):""}</span><small dir="ltr">${esc(S.session?.user?.email||"")}</small></div>
      ${isTutor()?`<a href="#teach">${ii("user")}${esc(t("profile"))}</a>`:`<a href="#account">${ii("user")}${esc(t("account"))}</a>`}
      <a href="#settings">${ii("gear")}${esc(t("settingsH"))}</a><a href="#settings/security">${ii("lock")}${esc(t("secH"))}</a>
      ${isStandalone()?"":`<button type="button" data-me="inst">${ii("download")}${esc(t("instBtn"))}</button>`}
      <button type="button" data-me="out" class="danger">${ii("logout")}${esc(t("logout"))}</button></div>`;
    me.querySelector('[data-me="inst"]')?.addEventListener("click",()=>{ddClose();installApp()});
    me.querySelector('[data-me="out"]').onclick=()=>{ddClose();$("#authBtn").click()}}
  wireDD();
}
const initials=n=>String(n||"?").trim().split(/\s+/).slice(0,2).map(w=>w[0]||"").join("").toUpperCase()||"?";
const colorFor=id=>COLORS[[...String(id||"x")].reduce((a,c)=>a+c.charCodeAt(0),0)%COLORS.length];
function ddClose(except){document.querySelectorAll("header .dd.open").forEach(d=>{if(d!==except){d.classList.remove("open");d.querySelector(".ddb")?.setAttribute("aria-expanded","false")}})}
function wireDD(){document.querySelectorAll("header .dd").forEach(d=>{const b=d.querySelector(".ddb");if(!b||b._w)return;b._w=1;
  b.onclick=e=>{e.stopPropagation();const o=!d.classList.contains("open");ddClose(d);d.classList.toggle("open",o);b.setAttribute("aria-expanded",o);if(o)d.querySelector(".ddm a,.ddm button")?.focus({preventScroll:true})};
  d.querySelector(".ddm")?.addEventListener("click",e=>{if(e.target.closest("a")){ddClose();$("header.top").classList.remove("navopen")}})})}
document.addEventListener("click",e=>{if(!e.target.closest("header .dd"))ddClose();if(!e.target.closest("header.top"))$("header.top")?.classList.remove("navopen")});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){ddClose();$("header.top")?.classList.remove("navopen")}});
window.addEventListener("hashchange",()=>{ddClose();$("header.top")?.classList.remove("navopen")});
function render(){
  if(!langReady(lang)){loadLang(lang).then(ok=>{if(!ok){lang="en"}applyLangPack(lang);render()});return}
  if(!T[lang])applyLangPack(lang);
  chrome();
  if(!sb){$("#app").innerHTML=`<div class="setup"><h2>${esc(t("setupH"))}</h2><p>${esc(t("setupP"))}</p></div>`;return}
  const v=view();
  document.body.classList.toggle("inclass",v==="class");
  {let f=$("#foot");if(!f){f=document.createElement("footer");f.id="foot";f.className="foot";$("#app").after(f)}f.innerHTML=footerHtml()}
  if(v!=="class")endCall();
  if(v!=="class"&&document.fullscreenElement){try{document.exitFullscreen().catch(()=>{})}catch(e){}}
  if(S.loaded)maybeGuide();
  if(v!=="find")$("#app").innerHTML="";
  {const h=decodeURIComponent(location.hash.slice(1));if(h.startsWith("t/")){const tid=h.slice(2);setTimeout(()=>{if((S.tutors||[]).some(z=>z.id===tid))openTutor(tid)},60)}}
  ({terms:()=>renderLegal("terms"),privacy:()=>renderLegal("privacy"),refunds:()=>renderLegal("refunds"),insights:renderInsights,messages:renderMessages,students:renderStudents,find:renderFind,bookings:renderBookings,teach:renderTeach,hours:renderHours,admin:renderAdmin,login:renderLogin,class:renderClass,wallet:renderWallet,money:renderMoney,account:renderAccount,contact:renderContact,support:renderSupport,settings:renderSettings,faq:renderFaq,favorites:renderFavorites,dashboard:renderDashboard})[v]();
}
async function refresh(){await loadAll();msgSubscribe();render()}


// ---------- Language, settings, guide, FAQ ----------
const langCards=()=>`<div class="langs">${LANGLIST.map(([k,n,en])=>`<button type="button" class="langc${k===lang?" on":""}" data-setlang="${k}" lang="${k}" aria-pressed="${k===lang}"><b>${esc(n)}</b><small>${esc(en)}</small>${k===lang?ic("check"):""}</button>`).join("")}</div>`;
function wireLangCards(root){root.querySelectorAll("[data-setlang]").forEach(b=>b.onclick=()=>setLang(b.dataset.setlang))}
function openLangSheet(){sheetOpen(`<h3 style="margin-top:0">${ii("globe")}${esc(t("languageL"))}</h3>${langCards()}<p class="tag" style="margin:12px 0 0">${esc(t("langNote"))}</p>`);wireLangCards($("#sheet"))}
let theme="auto";try{theme=localStorage.getItem("darsak-theme")||"auto"}catch(e){}
function applyTheme(){const r=document.documentElement;if(theme==="light"||theme==="dark")r.dataset.theme=theme;else delete r.dataset.theme;
  const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=(theme==="dark"||(theme==="auto"&&matchMedia("(prefers-color-scheme: dark)").matches))?"#262022":"#7a1f2b"}
applyTheme();
function renderSettings(){
  $("#app").innerHTML=`<section class="band"><div class="wrap" style="max-width:860px"><h2>${esc(t("settingsH"))}</h2>
   <div class="setc"><h3>${ii("globe")}${esc(t("languageL"))}</h3><p class="tag">${esc(t("langNote"))}</p>${langCards()}</div>
   <div class="setc"><h3>${ii("coins")}${esc(t("curL"))}</h3><p class="tag">${esc(t("curNote"))}</p><label for="curSel" class="vh">${esc(t("curL"))}</label><select id="curSel" style="max-width:340px">${(()=>{const co=collA();const top=["EGP","USD","EUR","GBP"];const rest=FXC.filter(c=>!top.includes(c)).sort((a,b)=>co.compare(curName(a),curName(b)));return [...top,...rest].map(c=>`<option value="${c}"${dispCur()===c?" selected":""}>${esc(c+" · "+curName(c))}</option>`).join("")})()}</select></div>
   <div class="setc"><h3>${ii("palette")}${esc(t("themeL"))}</h3><div class="seg2" role="radiogroup" aria-label="${esc(t("themeL"))}">${[["auto","themeAuto"],["light","themeLight"],["dark","themeDark"]].map(([k,l])=>`<button type="button" role="radio" aria-checked="${theme===k}" class="${theme===k?"on":""}" data-theme-set="${k}">${ii(k==="dark"?"moon":k==="light"?"sun":"phone")}${esc(t(l))}</button>`).join("")}</div></div>
   ${uid()?`<div class="setc" id="secCard"><h3>${ii("lock")}${esc(t("secH"))}</h3>
     <div class="secrow"><span>${ii("mail")}<b dir="ltr">${esc(S.session?.user?.email||"")}</b></span>${S.session?.user?.email_confirmed_at?`<span class="pill p-ok">${ii("checkCircle")}${esc(t("emailOk"))}</span>`:`<span class="pill p-wait">${esc(t("emailNotOk"))}</span>`}</div>
     <form class="f" id="pwf" style="margin-top:12px"><div><label for="pw0">${esc(t("curPass"))}</label><input id="pw0" type="password" maxlength="72" autocomplete="current-password" required></div>
     <div class="two"><div><label for="pw1">${esc(t("newPass"))}</label><input id="pw1" type="password" minlength="8" maxlength="72" autocomplete="new-password" required></div>
     <div><label for="pw2">${esc(t("newPass2"))}</label><input id="pw2" type="password" minlength="8" maxlength="72" autocomplete="new-password" required></div></div>
     <div class="row" style="justify-content:flex-start"><button class="btn sm" id="pws">${esc(t("savePass"))}</button><button type="button" class="linkb" id="pwForgot">${esc(t("forgotQ"))}</button></div></form></div>`:""}
   ${uid()?`<div class="setc"><h3>${ii("bell")}${esc(t("notifsH"))}</h3>${pushBoxHtml()}<p class="tag" style="margin:8px 0 0"><a href="#account">${esc(t("emailNotifyL"))} ›</a></p></div>`:""}
   <div class="setc"><h3>${ii("help")}${esc(t("helpH"))}</h3><div class="setlinks">
     <button type="button" class="setl" id="stGuide">${ic("map")}<span><b>${esc(t("guideOpen"))}</b><small>${esc(t("guideOpenD"))}</small></span></button>
     <a class="setl" href="#faq">${ic("help")}<span><b>${esc(t("faqH"))}</b><small>${esc(t("faqD"))}</small></span></a>
     <a class="setl" href="#contact">${ic("chat")}<span><b>${esc(t("contactH"))}</b><small>${esc(t("contactD"))}</small></span></a>
     <a class="setl" href="#install">${ic("download")}<span><b>${esc(t("instH"))}</b><small>${esc(t("installD"))}</small></span></a>
     ${uid()?`<a class="setl" href="#account">${ic("user")}<span><b>${esc(t("account"))}</b><small>${esc(t("accountD"))}</small></span></a>`:""}</div></div>
  </div></section>`;
  wireLangCards($("#app"));
  $("#app").querySelectorAll("[data-theme-set]").forEach(b=>b.onclick=()=>{theme=b.dataset.themeSet;try{localStorage.setItem("darsak-theme",theme)}catch(e){}applyTheme();renderSettings()});
  $("#stGuide").onclick=()=>openGuide(true);
  $("#curSel").onchange=e=>{const c=e.target.value;try{localStorage.setItem("darsak-cur",c)}catch(_){}if(c!=="EGP"&&!S.fxLive)loadFx();toast(t("saved"))};
  if(uid()){fillPushBox();
    $("#pwf").onsubmit=async e=>{e.preventDefault();const o=$("#pw0").value,a=$("#pw1").value,b=$("#pw2").value;
      if(!o)return toast(t("curPassNeed"));if(a.length<8)return toast(t("passShort"));if(a!==b)return toast(t("passMismatch"));if(a===o)return toast(t("passSame"));
      const btn=$("#pws");btn.disabled=true;
      try{const em=S.session?.user?.email;const r=await sb.auth.signInWithPassword({email:em,password:o});if(r.error){toast(t("curPassWrong"));btn.disabled=false;return}
        const {error}=await sb.auth.updateUser({password:a});if(error)throw error;$("#pwf").reset();toast(t("passOk"))}catch(err){fail(err)}btn.disabled=false};
    $("#pwForgot").onclick=async e=>{const em=S.session?.user?.email;if(!em)return;e.target.disabled=true;
      try{const {error}=await sb.auth.resetPasswordForEmail(em,{redirectTo:location.origin+location.pathname});if(error)throw error;toast(t("resetSentShort"))}catch(err){fail(err)}e.target.disabled=false};
    if(location.hash.includes("/security"))setTimeout(()=>$("#secCard")?.scrollIntoView({behavior:"smooth",block:"start"}),60)}
}
// first-time guide
const GUIDE={student:[["search","gS1","#find"],["wallet","gS2","#wallet"],["calCheck","gS3","#find"],["video","gS4","#bookings"],["chat","gS5","#messages"],["bell","gS6","#settings"]],
  tutor:[["user","gT1","#teach"],["calendar","gT2","#teach"],["video","gT3","#bookings"],["wallet","gT4","#wallet"],["chart","gT5","#insights"],["bell","gT6","#settings"]],
  guest:[["search","gS1","#find"],["calCheck","gS3","#find"],["video","gS4","#login"],["cap","gG4","#teach"]]};
const guideKey=()=>"darsak-guide-"+(uid()||"guest");
function guideRole(){return isTutor()?"tutor":isStudent()?"student":"guest"}
function openGuide(force){const role=guideRole();const steps=GUIDE[role];let i=0;
  const done=()=>{try{localStorage.setItem(guideKey(),"1")}catch(e){}};
  const draw=()=>{const [icn,k,go]=steps[i];
    $("#sheet").innerHTML=`<div class="guide"><div class="g-top"><span class="g-k">${esc(t(role==="tutor"?"guideTeacher":role==="student"?"guideStudent":"guideGuest"))}</span><span class="g-n">${i+1} / ${steps.length}</span></div>
      <div class="g-ic">${ic(icn)}</div><h3>${esc(t(k))}</h3><p>${esc(t(k+"D"))}</p>
      <div class="g-dots">${steps.map((_,j)=>`<i class="${j===i?"on":""}"></i>`).join("")}</div>
      <div class="g-btns"><button type="button" class="btn ghost sm" id="gSkip">${esc(t(i?"backL":"guideSkip"))}</button><a class="linkbtn" href="${go}" id="gGo">${esc(t("guideGo"))}</a><button type="button" class="btn sm" id="gNext">${esc(t(i===steps.length-1?"guideDone":"nextL"))}${i===steps.length-1?"":ic("arrowR","flip")}</button></div></div>`;
    $("#gSkip").onclick=()=>{if(i){i--;draw()}else{done();closeM()}};
    $("#gNext").onclick=()=>{if(i<steps.length-1){i++;draw()}else{done();closeM();toast(t("guideBye"))}};
    $("#gGo").onclick=()=>{done()}};
  $("#modal").classList.add("on");draw();}
let guideAsked=false;
function maybeGuide(){if(guideAsked||!uid()||!(isStudent()||isTutor()))return;let seen=false;try{seen=!!localStorage.getItem(guideKey())}catch(e){}if(seen)return;guideAsked=true;
  setTimeout(()=>{if(!$("#modal").classList.contains("on")&&view()!=="class")openGuide()},1200)}
// FAQ
const FAQ=[["faqCatStart",["q1","q2","q3"]],["faqCatStudents",["q4","q5","q6","q7","q8"]],["faqCatTeachers",["q9","q10","q11","q12","q13"]],["faqCatLessons",["q14","q15","q16"]],["faqCatSafety",["q17","q18","q19"]]];
function renderFaq(){const qq=(location.hash.split("?")[1]||"");
  $("#app").innerHTML=`<section class="band"><div class="wrap" style="max-width:900px"><div class="faqhead"><h2>${esc(t("faqH"))}</h2><p class="lead" style="margin:0">${esc(t("faqSub"))}</p>
    <div class="faqsearch">${ic("search")}<input id="faqQ" type="search" placeholder="${esc(t("faqSearch"))}" aria-label="${esc(t("faqSearch"))}"></div>
    <div class="g-btns" style="justify-content:flex-start;margin-top:12px"><button type="button" class="btn sm" id="faqGuide">${ii("map")}${esc(t("guideOpen"))}</button><a class="btn ghost sm" href="#contact">${ii("chat")}${esc(t("contactH"))}</a></div></div>
    <div id="faqList">${FAQ.map(([c,qs])=>`<div class="faqcat"><h3>${esc(t(c))}</h3>${qs.map(q=>`<details class="faq" data-fq="${esc((t("faq_"+q)+" "+t("faq_"+q+"a")).toLowerCase())}"><summary>${esc(t("faq_"+q))}${ic("down")}</summary><div class="faqa">${esc(t("faq_"+q+"a")).replace(/\n/g,"<br>")}</div></details>`).join("")}</div>`).join("")}
    <p class="empty" id="faqNone" hidden>${esc(t("faqNone"))}</p></div></div></section>`;
  $("#faqGuide").onclick=()=>openGuide(true);
  $("#faqQ").oninput=e=>{const v=e.target.value.trim().toLowerCase();let n=0;$("#faqList").querySelectorAll(".faq").forEach(d=>{const ok=!v||d.dataset.fq.includes(v);d.hidden=!ok;if(ok)n++;if(v&&ok)d.open=true});
    $("#faqList").querySelectorAll(".faqcat").forEach(c=>c.hidden=![...c.querySelectorAll(".faq")].some(d=>!d.hidden));$("#faqNone").hidden=n>0}}
// student countries (teachers see them only if the student allows it)
S.sc=S.sc||{};
async function loadStuCountries(ids){ids=[...new Set(ids.filter(x=>x&&!(x in S.sc)))];if(!ids.length||!uid()||isStudent())return false;
  ids.forEach(i=>S.sc[i]=null);try{(await q(sb.rpc("student_countries",{p_ids:ids}))||[]).forEach(r=>S.sc[r.id]=r.country)}catch(_){}return true}
const stuFlag=id=>{const c=S.sc&&S.sc[id];return c?` <span class="ctry stuctry">${flagImg(c)}${esc(ctryName(c))}</span>`:""};

// ---------- Promo codes (student side) ----------
const pendingPromo=()=>(S.promos||[]).find(r=>r.status==="pending")||null;
const promoLine=(r,cost)=>{const d=Math.min(Math.round(cost*r.pct)/100,r.max_discount?+r.max_discount:Infinity,cost);return t("promoApplies").replace("{c}",r.promo_codes?.code||"").replace("{p}",nf(r.pct)).replace("{x}",money(d))};
function promoBoxHtml(){const pend=pendingPromo();
  return `<div class="paycard promobox"><div class="pc-h">${ic("gift")}<b>${esc(t("promoH"))}</b></div><p class="tag">${esc(t("promoSub"))}</p>
   <form class="promof" id="promoF"><input id="promoC" maxlength="30" dir="ltr" autocomplete="off" placeholder="${esc(t("promoPh"))}" aria-label="${esc(t("promoH"))}"><button class="btn sm" id="promoGo">${esc(t("promoApply"))}</button></form>
   ${pend?`<div class="notice ok" style="margin-top:10px">${ii("gift")}${esc(t("promoWaiting").replace("{c}",pend.promo_codes?.code||"").replace("{p}",nf(pend.pct)).replace("{m}",pend.max_discount?money(pend.max_discount):"—"))}</div>`:""}
   ${(S.promos||[]).filter(r=>r.status!=="pending").slice(0,5).map(r=>`<div class="tag">${esc(r.promo_codes?.code||"")} · ${esc(r.kind==="credit"?t("promoCredited").replace("{x}",money(r.amount)):t("promoUsed").replace("{x}",money(r.used_amount||0)))}</div>`).join("")}</div>`}
function wirePromoBox(){const f=$("#promoF");if(!f)return;f.onsubmit=async e=>{e.preventDefault();const c=$("#promoC").value.trim().toUpperCase();if(!c)return;const b=$("#promoGo");b.disabled=true;
  try{const r=await q(sb.rpc("redeem_promo",{p_code:c}));toast(r.kind==="credit"?t("promoOkCredit").replace("{x}",money(r.amount)):t("promoOkDisc").replace("{p}",nf(r.pct)));await refresh()}catch(err){fail(err);b.disabled=false}}}
// ---------- Favourite teachers ----------
const isFav=id=>!!(S.favs&&S.favs.has(id));
const favBtn=(id,cls="")=>`<button type="button" class="favb ${cls}${isFav(id)?" on":""}" data-fav="${esc(id)}" aria-pressed="${isFav(id)}" title="${esc(t(isFav(id)?"favRemove":"favAdd"))}" aria-label="${esc(t(isFav(id)?"favRemove":"favAdd"))}">${ic("heart",isFav(id)?"fill":"")}</button>`;
document.addEventListener("click",async e=>{const b=e.target.closest("[data-fav]");if(!b)return;e.preventDefault();e.stopPropagation();if(!isStudent())return;const id=b.dataset.fav;const on=!isFav(id);
  S.favs=S.favs||new Set();on?S.favs.add(id):S.favs.delete(id);document.querySelectorAll(`[data-fav="${CSS.escape(id)}"]`).forEach(x=>{x.outerHTML=favBtn(id,x.classList.contains("tc-fav")?"tc-fav":"")});
  try{if(on)await q(sb.from("favorites").insert({tutor_id:id}));else await q(sb.from("favorites").delete().eq("tutor_id",id).eq("student_id",uid()));toast(t(on?"favAdded":"favRemoved"));if(view()==="favorites")renderFavorites()}
  catch(err){on?S.favs.delete(id):S.favs.add(id);fail(err)}},true);
function renderFavorites(){if(!uid()){location.hash="login";return}if(!isStudent()){location.hash=home();return}
  const tu=S.tutors||[];const favs=tu.filter(x=>isFav(x.id));
  const past=[...new Set((S.bookings||[]).filter(b=>b.student_id===uid()&&b.status!=="cancelled").map(b=>b.tutor_id))].filter(id=>!isFav(id)).map(id=>tu.find(x=>x.id===id)).filter(Boolean);
  $("#app").innerHTML=`<section class="band"><div class="wrap"><h2>${esc(t("myTeachersNav"))}</h2>
   <h3>${ii("heart","fill favh")}${esc(t("favH"))}</h3>${favs.length?`<div class="tlist">${favs.map(card).join("")}</div>`:`<div class="empty" style="padding:22px">${esc(t("favNone"))}<div style="margin-top:10px"><a class="btn sm" href="#find" style="text-decoration:none">${esc(t("find"))}</a></div></div>`}
   ${past.length?`<h3 style="margin-top:28px">${ii("cap")}${esc(t("pastTeachersH"))}</h3><div class="tlist">${past.map(card).join("")}</div>`:""}</div></section>`}
// ---------- Share a teacher (public page that Google can find) ----------
const tSlug=x=>{const b=String(x.name||"").normalize("NFKD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40);return (b||"teacher")+"-"+String(x.id).slice(0,8)};
const tPageUrl=x=>location.origin+location.pathname.replace(/[^/]*$/,"")+"teacher/"+tSlug(x)+"/";
async function shareTutor(x){const url=tPageUrl(x);const title=x.name+" · "+t("brand");
  try{if(navigator.share){await navigator.share({title,text:x.headline||"",url});return}}catch(e){if(e&&e.name==="AbortError")return}
  try{await navigator.clipboard.writeText(url);toast(t("linkCopied"))}catch(e){prompt(t("shareL"),url)}}
// ---------- Teacher days off ----------
let offEdit=null;
function drawDaysOff(box){if(!box)return;if(!S.me){box.innerHTML="";box.hidden=true;return}box.hidden=false;
  const today=cairoYmd(Date.now());if(!offEdit)offEdit=[...(S.me.days_off||[])].filter(d=>d>=today).sort();
  const fmt=d=>new Date(d+"T12:00:00Z").toLocaleDateString(LOC[lang],{weekday:"short",day:"numeric",month:"short",year:"numeric",timeZone:"UTC"});
  const clash=d=>(S.bookings||[]).filter(b=>b.tutor_id===uid()&&b.status==="paid"&&b.lesson_at&&cairoYmd(Date.parse(b.lesson_at))===d).length;
  box.innerHTML=`<div class="pc-h" style="margin:0">${ic("calendar")}<b>${esc(t("offH"))}</b></div><p class="tag" style="margin:4px 0 10px">${esc(t("offSub"))}</p>
   <div class="offadd"><input type="date" id="offD" min="${today}" aria-label="${esc(t("offPick"))}"><button type="button" class="btn alt sm" id="offAdd">${ii("plus")}${esc(t("offAddB"))}</button></div>
   <div class="offlist">${offEdit.length?offEdit.map(d=>`<span class="offchip">${esc(fmt(d))}${clash(d)?` <b class="err">· ${esc(t("offClash").replace("{n}",nf(clash(d))))}</b>`:""}<button type="button" data-offdel="${d}" aria-label="${esc(t("removeL"))}">${ic("x")}</button></span>`).join(""):`<span class="tag">${esc(t("offNone"))}</span>`}</div>
   <div class="row" style="justify-content:flex-start;margin-top:10px"><button type="button" class="btn acc" id="offSave">${esc(t("offSave"))}</button><span class="tag">${esc(t("hoursNoApproval"))}</span></div>`;
  $("#offAdd").onclick=()=>{const d=$("#offD").value;if(!d||d<today)return;if(!offEdit.includes(d))offEdit.push(d);offEdit.sort();drawDaysOff(box)};
  box.querySelectorAll("[data-offdel]").forEach(b=>b.onclick=()=>{offEdit=offEdit.filter(d=>d!==b.dataset.offdel);drawDaysOff(box)});
  $("#offSave").onclick=async e=>{e.target.disabled=true;try{await q(sb.rpc("set_days_off",{p_dates:offEdit}));offEdit=null;toast(t("offSaved"));await refresh()}catch(err){fail(err);e.target.disabled=false}}}
// ---------- Admin dashboard ----------
let dashDays=90;
const CH={s1:"var(--c1)",s2:"var(--c2)",s3:"var(--c3)"};
function bucketize(rows,keyFn,days,from){ // daily → weekly when the range is long
  const wk=days>60;const map=new Map();const start=new Date(from+"T00:00:00Z");
  const keyOf=d=>{if(!wk)return d;const dt=new Date(d+"T00:00:00Z");const i=Math.floor((dt-start)/864e5/7);return new Date(start.getTime()+i*7*864e5).toISOString().slice(0,10)};
  const n=wk?Math.ceil(days/7):days;for(let i=0;i<n;i++){const k=new Date(start.getTime()+i*(wk?7:1)*864e5).toISOString().slice(0,10);map.set(k,keyFn(null))}
  rows.forEach(r=>{const k=keyOf(r.d);if(!map.has(k))return;const cur=map.get(k);const add=keyFn(r);for(const z in add)cur[z]=(cur[z]||0)+add[z]});
  return {wk,list:[...map.entries()].map(([d,v])=>({d,...v}))}}
function dashBars(id,data,series,{money:isMoney=false,stacked=false}={}){
  const W=640,H=220,P={l:44,r:10,t:10,b:26};const iw=W-P.l-P.r,ih=H-P.t-P.b;
  const tot=r=>stacked?series.reduce((a,s2)=>a+(+r[s2.k]||0),0):Math.max(...series.map(s2=>+r[s2.k]||0));
  const max=Math.max(1,...data.map(tot));const nice=(()=>{const p=Math.pow(10,Math.floor(Math.log10(max)));const m=[1,2,2.5,5,10].find(x=>x*p>=max);return m*p})();
  const bw=iw/data.length;const gap=Math.min(2,bw*0.2);const fmt=v=>isMoney?nf(Math.round(v)):nf(v);
  let g=`<svg viewBox="0 0 ${W} ${H}" class="dchart" role="img" aria-labelledby="${id}t">`;
  for(let i=0;i<=4;i++){const y=P.t+ih-ih*i/4;g+=`<line x1="${P.l}" x2="${W-P.r}" y1="${y}" y2="${y}" class="grid"/><text x="${P.l-6}" y="${y+4}" class="axis" text-anchor="end">${fmt(nice*i/4)}</text>`}
  data.forEach((r,i)=>{let y0=P.t+ih;const x=P.l+i*bw+gap/2;const w=Math.max(1,bw-gap);
    const tip=`${new Date(r.d+"T12:00:00Z").toLocaleDateString(LOC[lang],{day:"numeric",month:"short",timeZone:"UTC"})}: `+series.map(s2=>`${t(s2.l)} ${isMoney?money(+r[s2.k]||0):nf(+r[s2.k]||0)}`).join(" · ");
    if(stacked){series.forEach((s2,j)=>{const v=+r[s2.k]||0;if(!v)return;const h=ih*v/nice;g+=`<rect x="${x}" y="${y0-h}" width="${w}" height="${Math.max(0,h-(j<series.length-1?1:0))}" rx="${j===series.length-1?Math.min(3,w/2):0}" fill="${s2.c}"/>`;y0-=h})}
    else{const sw=w/series.length;series.forEach((s2,j)=>{const v=+r[s2.k]||0;const h=ih*v/nice;if(v)g+=`<rect x="${x+j*sw}" y="${P.t+ih-h}" width="${Math.max(1,sw-1)}" height="${h}" rx="${Math.min(3,sw/2)}" fill="${s2.c}"/>`})}
    g+=`<rect x="${P.l+i*bw}" y="${P.t}" width="${bw}" height="${ih}" fill="transparent" class="hit"><title>${esc(tip)}</title></rect>`;
    if(i%Math.ceil(data.length/6)===0)g+=`<text x="${x+w/2}" y="${H-8}" class="axis" text-anchor="middle">${esc(new Date(r.d+"T12:00:00Z").toLocaleDateString(LOC[lang],{day:"numeric",month:"short",timeZone:"UTC"}))}</text>`});
  return g+`</svg><div class="dlegend">${series.map(s2=>`<span><i style="background:${s2.c}"></i>${esc(t(s2.l))}</span>`).join("")}</div>`}
async function renderDashboard(){if(!isAdmin()){location.hash=home();return}
  $("#app").innerHTML=`<section class="band"><div class="wrap"><div class="dhead"><h2>${esc(t("dashNav"))}</h2><div class="seg2" role="radiogroup">${[30,90,365].map(d=>`<button type="button" role="radio" aria-checked="${dashDays===d}" class="${dashDays===d?"on":""}" data-dd="${d}">${esc(t(d===30?"r30":d===90?"r90":"r365"))}</button>`).join("")}</div></div><div id="dash"><div class="spin">${esc(t("loading"))}</div></div></div></section>`;
  $("#app").querySelectorAll("[data-dd]").forEach(b=>b.onclick=()=>{dashDays=+b.dataset.dd;renderDashboard()});
  let st;try{st=await q(sb.rpc("admin_stats",{p_days:dashDays}))}catch(e){$("#dash").innerHTML=`<p class="err"></p>`;$("#dash p").textContent=e.message||e;return}
  if(view()!=="dashboard")return;const T0=st.totals||{};
  const su=bucketize(st.signups||[],r=>r?{s:+r.s,t:+r.t}:{s:0,t:0},dashDays,st.from);
  const bk=bucketize(st.bookings||[],r=>r?{n:+r.n,c:+r.c,tr:+r.tr}:{n:0,c:0,tr:0},dashDays,st.from);
  const inc=bucketize(st.income||[],r=>r?{v:+r.v,g:+r.g}:{v:0,g:0},dashDays,st.from);
  const sum=(l,k)=>l.reduce((a,r)=>a+(+r[k]||0),0);
  const kp=(v,l,sub)=>`<div class="kpi2"><b>${esc(v)}</b><span>${esc(t(l))}</span>${sub?`<small>${esc(sub)}</small>`:""}</div>`;
  $("#dash").innerHTML=`<div class="kpis2">${kp(nf(T0.students||0),"dStudents")}${kp(nf(T0.teachers||0),"dTeachers",T0.pending_teachers?t("dPending").replace("{n}",nf(T0.pending_teachers)):"")}${kp(nf(T0.lessons_done||0),"dLessons")}${kp(nf(T0.upcoming||0),"dUpcoming")}${kp(money(sum(inc.list,"v")),"dIncome",t(dashDays===30?"rWord30":dashDays===90?"rWord90":"rWord365"))}${kp(money(T0.promo_cost||0),"dPromo")}</div>
   <div class="dgrid"><div class="dcard"><h3>${esc(t("dSignups"))}</h3><p class="tag">${esc(t(su.wk?"dPerWeek":"dPerDay"))} · ${esc(nf(sum(su.list,"s")))} ${esc(t("dStudents").toLowerCase())}, ${esc(nf(sum(su.list,"t")))} ${esc(t("dTeachers").toLowerCase())}</p>${dashBars("c1",su.list,[{k:"s",l:"dStudents",c:CH.s1},{k:"t",l:"dTeachers",c:CH.s2}],{stacked:true})}</div>
   <div class="dcard"><h3>${esc(t("dBookings"))}</h3><p class="tag">${esc(nf(sum(bk.list,"n")))} ${esc(t("dBooked"))} · ${esc(nf(sum(bk.list,"tr")))} ${esc(t("dTrials"))} · ${esc(nf(sum(bk.list,"c")))} ${esc(t("dCancelled"))}</p>${dashBars("c2",bk.list,[{k:"n",l:"dBooked",c:CH.s1},{k:"c",l:"dCancelled",c:CH.s3}],{stacked:true})}</div>
   <div class="dcard"><h3>${esc(t("dIncome"))}</h3><p class="tag">${esc(t("dIncomeSub"))}</p>${dashBars("c3",inc.list,[{k:"v",l:"dIncomeK",c:CH.s1}],{money:true})}</div>
   <div class="dcard"><h3>${esc(t("dTop"))}</h3>${(st.top||[]).length?`<table class="dtable"><thead><tr><th>${esc(t("teachersH"))}</th><th>${esc(t("lessonsWord"))}</th><th>${esc(t("dStudents"))}</th><th>${esc(t("dRevenue"))}</th></tr></thead><tbody>${st.top.map((r,i)=>`<tr><td><b>${i+1}.</b> ${esc(r.name)}</td><td>${esc(nf(r.n))}</td><td>${esc(nf(r.st))}</td><td>${esc(money(r.g))}</td></tr>`).join("")}</tbody></table>`:`<p class="empty">${esc(t("dNoLessons"))}</p>`}</div></div>`}
// ---------- Admin: promo codes ----------
async function drawPromoAdmin(box){if(!box)return;let list=[];try{list=await q(sb.from("promo_codes").select("*").order("created_at",{ascending:false}))}catch(e){box.innerHTML=`<p class="err"></p>`;box.firstChild.textContent=e.message;return}
  const desc=c=>c.kind==="credit"?t("promoKCredit").replace("{x}",money(c.amount)):t("promoKDisc").replace("{p}",nf(c.pct)).replace("{m}",c.max_discount?money(c.max_discount):"—");
  box.innerHTML=`<h3>${ii("gift")}${esc(t("promoAdminH"))}</h3><p class="tag">${esc(t("promoAdminSub"))}</p>
   <form class="f promoadm" id="pcF"><div class="two"><div><label for="pcC">${esc(t("promoCodeL"))}</label><input id="pcC" required maxlength="30" dir="ltr" pattern="[A-Za-z0-9_-]{3,30}" placeholder="WELCOME50"></div>
     <div><label for="pcK">${esc(t("promoTypeL"))}</label><select id="pcK"><option value="credit">${esc(t("promoTCredit"))}</option><option value="discount">${esc(t("promoTDisc"))}</option></select></div></div>
     <div class="two"><div id="pcAmtW"><label for="pcA">${esc(t("promoAmtL"))}</label><input id="pcA" type="number" min="1" max="100000" step="1"></div><div id="pcPctW" hidden><label for="pcP">${esc(t("promoPctL"))}</label><input id="pcP" type="number" min="1" max="100" step="1"></div>
     <div id="pcMaxW" hidden><label for="pcM">${esc(t("promoMaxL"))} <small class="tag">(${esc(t("optional"))})</small></label><input id="pcM" type="number" min="1" step="1"></div></div>
     <div class="two"><div><label for="pcU">${esc(t("promoUsesL"))} <small class="tag">(${esc(t("optional"))})</small></label><input id="pcU" type="number" min="1" step="1"></div><div><label for="pcE">${esc(t("promoExpL"))} <small class="tag">(${esc(t("optional"))})</small></label><input id="pcE" type="date"></div></div>
     <div><label for="pcN">${esc(t("promoNoteL"))} <small class="tag">(${esc(t("optional"))})</small></label><input id="pcN" maxlength="120"></div>
     <div><button class="btn sm" id="pcGo">${ii("plus")}${esc(t("promoCreate"))}</button></div></form>
   <div class="list" style="margin-top:14px">${list.length?list.map(c=>`<div class="item"><div class="row" style="margin:0"><b dir="ltr">${esc(c.code)}</b><span class="pill ${c.active?"st_paid":"st_cancelled"}">${esc(t(c.active?"promoOn":"promoOff"))}</span></div>
     <div class="tag">${esc(desc(c))} · ${esc(t("promoUsedN").replace("{n}",nf(c.uses)).replace("{m}",c.max_uses?nf(c.max_uses):"∞"))}${c.expires_at?" · "+esc(t("promoUntil"))+" "+esc(day(new Date(c.expires_at))):""}${c.note?" · "+esc(c.note):""}</div>
     <div class="row" style="justify-content:flex-start;margin:6px 0 0"><button type="button" class="btn alt sm" data-pcact="${esc(c.id)}" data-on="${c.active?0:1}">${esc(t(c.active?"promoStop":"promoStart"))}</button></div></div>`).join(""):`<div class="empty" style="padding:14px">${esc(t("promoNone"))}</div>`}</div>`;
  const sw=()=>{const d=$("#pcK").value==="discount";$("#pcAmtW").hidden=d;$("#pcPctW").hidden=!d;$("#pcMaxW").hidden=!d;$("#pcA").required=!d;$("#pcP").required=d};$("#pcK").onchange=sw;sw();
  $("#pcF").onsubmit=async e=>{e.preventDefault();const d=$("#pcK").value==="discount";const row={code:$("#pcC").value.trim().toUpperCase(),kind:d?"discount":"credit",amount:d?null:+$("#pcA").value,pct:d?+$("#pcP").value:null,
      max_discount:d&&$("#pcM").value?+$("#pcM").value:null,max_uses:$("#pcU").value?+$("#pcU").value:null,expires_at:$("#pcE").value?new Date($("#pcE").value+"T23:59:59+02:00").toISOString():null,note:$("#pcN").value.trim()};
    const b=$("#pcGo");b.disabled=true;try{await q(sb.from("promo_codes").insert(row));toast(t("promoCreated"));drawPromoAdmin(box)}catch(err){fail(err);b.disabled=false}};
  box.querySelectorAll("[data-pcact]").forEach(b=>b.onclick=async()=>{b.disabled=true;try{await q(sb.from("promo_codes").update({active:b.dataset.on==="1"}).eq("id",b.dataset.pcact));drawPromoAdmin(box)}catch(err){fail(err);b.disabled=false}})}
// ---------- Find ----------
let gridSig="";let F={q:"",sub:"",max:5000,lg:"",ct:"",days:[],tod:"",sort:"rec",r4:false,vid:false,ver:false};
// "Online now" / "Active 3 hours ago"
function seenText(ts){if(!ts)return "";const ms=Date.now()-Date.parse(ts);if(!(ms>=-60000))return "";if(ms<5*60000)return t("onlineNow");
  let rel;try{const rf=new Intl.RelativeTimeFormat(LOC[lang]||"en",{numeric:"auto"});const m=Math.round(ms/60000),h=Math.round(ms/3600e3),d=Math.round(ms/864e5);
    rel=m<60?rf.format(-m,"minute"):h<48?rf.format(-h,"hour"):d<31?rf.format(-d,"day"):day(ts)}catch(e){rel=day(ts)}
  return t("lastOnline").replace("{x}",rel)}
const seenTag=x=>{const s2=seenText(x&&x.last_seen_at);if(!s2)return "";const on=Date.now()-Date.parse(x.last_seen_at)<5*60000;return `<span class="seen${on?" on":""}">${on?'<i class="sdot"></i>':ii("clock")}${esc(s2)}</span>`};
const touchSeen=()=>{if(uid()&&!document.hidden&&sb)try{sb.rpc("touch_seen",{p_tz:(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||null}catch(e){return null}})(),p_lang:lang}).then(()=>{},()=>{})}catch(e){}};
setInterval(touchSeen,120000);document.addEventListener("visibilitychange",touchSeen);
function card(x){const r=ratingOf(x.id),n=doneN(x.id),tri=!uid()||isTrialFor(x.id);
  return `<article class="tcard">${isStudent()?favBtn(x.id,"tc-fav"):""}<button type="button" class="tc-av" data-prof="${esc(x.id)}" aria-label="${esc(x.name)}">${avatarHtml(x.photo_url,x.name,x.id,"av sq")}${okPub(x.video_url)?`<span class="tc-play">${ic("play","fill")}</span>`:""}</button>
  <div class="tc-main"><div class="tc-name"><b>${esc(x.name)}</b>${flagImg(x.country)}${vTag(x)}</div>
    <div class="tc-sub">${(x.subjects||[]).slice(0,3).map(subName).map(esc).join(" · ")}${x.country?` · ${esc(ctryName(x.country))}`:""}</div>${seenTag(x)}
    <div class="tc-head">${trT("t:"+x.id+":h",x.headline)}</div>
    ${trT("t:"+x.id+":b",x.bio,"p",'class="tc-bio"')}
    <div class="tc-meta">${n?`<span>${ii("book")}${esc(nf(n))} ${esc(t(n===1?"lessonDone1":"lessonsDone"))}</span>`:""}<span>${ii("globe")}${(x.languages||[]).map(lgName).map(esc).join(" · ")}</span>${okPub(x.video_url)?`<span>${ii("play")}${esc(t("hasVideo"))}</span>`:""}</div></div>
  <div class="tc-side"><div class="tc-nums"><div>${r&&r.n?`<b>${ic("star","fill rs")}${esc(nf(r.avg,{maximumFractionDigits:1,minimumFractionDigits:1}))}</b><small>${esc(nf(r.n))} ${esc(t(r.n===1?"review1":"reviewsW"))}</small>`:`<b class="new">${ic("spark")}${esc(t("newBadge"))}</b><small>${esc(t("newTeacher"))}</small>`}</div>
    <div><b>${esc(money(x.price))}</b><small>${approx(x.price)?esc(approx(x.price))+" · ":""}${esc(t("lesson50"))}</small></div></div>
    ${tri?`<div class="tc-trial${freeTrialLeft()?" free":""}">${ii("gift")}${esc(trialCardTxt(x.price))}</div>`:""}
    <div class="tc-btns"><button class="btn" data-prof="${esc(x.id)}">${esc(t(tri?"bookTrial":"book"))}</button><button class="btn ghost" data-prof="${esc(x.id)}">${esc(t("view"))}</button></div></div></article>`;
}
const TODS=[["morning",ii("sunrise"),6,12],["afternoon",ii("sun"),12,17],["evening",ii("sunset"),17,21],["night",ii("moon"),21,30]];
const TT=new Map(); // tutor -> set of "dayIdx-hour" in the viewer's time zone
function tutorTimes(x){const key=x.id+"|"+(x.slots||[]).join(",");if(TT.has(key))return TT.get(key);const set=new Set();
  (x.slots||[]).forEach(sl=>{const o=slotDates(sl,1,0)[0];if(!o)return;const d=new Date(o.at);set.add(((d.getDay()+1)%7)+"-"+d.getHours())});TT.set(key,set);return set}
const inTod=(h,k)=>{const r=TODS.find(x=>x[0]===k);if(!r)return true;return h>=r[2]&&h<r[3]||h+24>=r[2]&&h+24<r[3]};
function fitsTime(x){if(!F.days.length&&!F.tod)return true;for(const k of tutorTimes(x)){const [d,h]=k.split("-").map(Number);if((!F.days.length||F.days.includes(d))&&(!F.tod||inTod(h,F.tod)))return true}return false}
const recScore=x=>{const r=ratingOf(x.id);return (r&&r.n?r.avg+Math.min(r.n,20)/20:3.6)+Math.min(doneN(x.id),50)/50+(okPub(x.video_url)?.3:0)+(okPub(x.photo_url)?.2:0)+(x.verified?.4:0)};
const SORTS={rec:(a,b)=>recScore(b)-recScore(a),rating:(a,b)=>((ratingOf(b.id)?.avg||0)-(ratingOf(a.id)?.avg||0))||((ratingOf(b.id)?.n||0)-(ratingOf(a.id)?.n||0)),
  priceLo:(a,b)=>a.price-b.price,priceHi:(a,b)=>b.price-a.price,lessons:(a,b)=>doneN(b.id)-doneN(a.id)};
const fActive=()=>!!(F.q.trim()||F.sub||F.lg||F.ct||F.max<5000||F.days.length||F.tod||F.r4||F.vid||F.ver);
function renderFind(){
  if(!$("#fq")){
    const tu=S.tutors||[];let rs=0,rn=0;tu.forEach(x=>{const r=ratingOf(x.id);if(r&&r.n){rs+=r.avg*r.n;rn+=r.n}});const guest=!uid(),stu=isStudent();
    const subsUsed=SUBJ.filter(z=>tu.some(x=>(x.subjects||[]).includes(z[0])));const strip=(subsUsed.length>=4?subsUsed:SUBJ).slice(0,9);
    $("#app").innerHTML=`<section class="hero2"><div class="wrap h2g"><div class="h2l">
      <span class="pill"><i class="live" aria-hidden="true"></i>${esc(t("heroPill").replace("{n}",nf(tu.length)))}</span>
      <h1>${esc(t("h1a"))} <em>${esc(t("h1b"))}</em> ${esc(t("h1c"))}</h1>
      <p class="lead">${esc(t("sub"))}</p>
      <form class="hsearch" id="hs"><label for="hsSub" class="vh">${esc(t("whatLearn"))}</label><select id="hsSub"><option value="">${esc(t("whatLearn"))}</option>${subjSorted().map(z=>`<option value="${z[0]}">${esc(sxName(z))}</option>`).join("")}</select><button class="btn" type="submit">${ic("search")}<span>${esc(t("findTutors"))}</span></button></form>
      <ul class="htrust"><li>${ic("check")}${esc(t(freeTrialOn()?"trustFree":"trust1"))}</li><li>${ic("check")}${esc(t("trust2"))}</li><li>${ic("check")}${esc(t("trust3"))}</li></ul></div>
      <div class="h2r"><div class="hcard c1">${rn>=3?`<div class="hc-big">${ic("star","fill")}${esc(nf(rs/rn,{maximumFractionDigits:1,minimumFractionDigits:1}))}</div><p>${esc(t("heroRating").replace("{n}",nf(rn)))}</p>`:(freeTrialOn()?`<div class="hc-big">${ic("gift")}${esc(t("freeL"))}</div><p>${esc(t("heroFree"))}</p>`:`<div class="hc-big">${ic("gift")}50%</div><p>${esc(t("heroTrial"))}</p>`)}</div>
        <div class="hcard c2"><div class="hc-t">${ic("shield")}<b>${esc(t("heroSafeH"))}</b></div><p>${esc(t("heroSafe"))}</p></div></div></div></section>
    <nav class="substrip" aria-label="${esc(t("subject"))}"><div class="wrap">${strip.map(z=>`<button type="button" data-hsub="${z[0]}">${esc(sxName(z))}</button>`).join("")}</div></nav>
    ${guest||stu?`<section class="band how"><div class="wrap"><h2>${esc(t("howH"))}</h2><div class="howg">${[["search","how1"],["calCheck","how2"],["video","how3"]].map(([i,k],j)=>`<div class="howc"><div class="hw-t">${ic(i)}<span>0${j+1}</span></div><h3>${esc(t(k))}</h3><p>${esc(t(k==="how2"&&freeTrialOn()?"how2F":k+"D"))}</p></div>`).join("")}</div></div></section>`:""}
    <section class="band" id="results"><div class="wrap"><div class="sechead"><h2>${esc(t("topTutors"))}</h2></div>
    <div class="fpanel"><div class="filters"><div><label for="fq">${esc(t("search"))}</label><input id="fq" type="search" placeholder="${esc(t("searchPh"))}"></div>
    <div><label for="fs">${esc(t("subject"))}</label><select id="fs"><option value="">${esc(t("any"))}</option>${subjSorted().map(s=>`<option value="${s[0]}">${esc(sxName(s))}</option>`).join("")}</select></div>
    <div><label for="fc">${esc(t("ctryFromL"))}</label><select id="fc"><option value="">${esc(t("anyCtry"))}</option>${ctrySorted().filter(c=>tu.some(x=>x.country===c[0])).map(c=>`<option value="${esc(c[0])}">${esc(ctryName(c[0]))}</option>`).join("")}</select></div>
    <div><label for="fl">${esc(t("speaks"))}</label><select id="fl"><option value="">${esc(t("anyl"))}</option>${langSorted([].concat(...tu.map(x=>x.languages||[]))).filter(k=>tu.some(x=>(x.languages||[]).includes(k))).map(k=>`<option value="${esc(k)}">${esc(lgName(k))}</option>`).join("")}</select></div>
    <div><label for="fm">${esc(t("maxp"))}: <span id="fmv"></span></label><input id="fm" type="range" min="150" max="5000" step="50"></div></div>
    <div class="filters2">
      <div class="fgrp"><span class="flabel">${ii("calendar")}${esc(t("fDays"))}</span><div class="chips" id="fDays">${(DAYS[lang]||DAYS.en).map((d,i)=>`<button type="button" class="chip" data-fd="${i}" aria-pressed="false">${esc(d)}</button>`).join("")}</div></div>
      <div class="fgrp"><span class="flabel">${ii("clock")}${esc(t("fTime"))}</span><div class="chips" id="fTod">${TODS.map(([k,ic,a,b])=>`<button type="button" class="chip" data-ft="${k}" aria-pressed="false">${ic} ${esc(t("tod_"+k))} <small dir="ltr">${a}–${b%24}</small></button>`).join("")}</div></div>
      <div class="fgrp"><span class="flabel">${ii("sliders")}${esc(t("fMore"))}</span><div class="chips"><button type="button" class="chip" id="fR4" aria-pressed="false">${ii("star","fill")}${esc(t("r4plus"))}</button><button type="button" class="chip" id="fVid" aria-pressed="false">${ii("play")}${esc(t("hasVideo"))}</button><button type="button" class="chip" id="fVer" aria-pressed="false">${ii("badge")}${esc(t("verifiedOnly"))}</button></div></div>
    </div></div>
    <div class="row fres"><p class="tag" id="count" style="margin:0"></p><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button type="button" class="btn alt sm" id="fClear">${ii("x")}${esc(t("clearF"))}</button><label for="fSort" class="tag">${esc(t("sortBy"))}</label><select id="fSort" style="width:auto">${Object.keys(SORTS).map(k=>`<option value="${k}">${esc(t("sort_"+k))}</option>`).join("")}</select></div></div><div class="tlist" id="grid"></div></div></section>
    ${guest?`<section class="band"><div class="wrap"><div class="cta"><div><h2>${esc(t("ctaH"))}</h2><p>${esc(t("ctaP"))}</p></div><a class="btn light" href="#teach">${esc(t("ctaB"))}${ic("arrowR","flip")}</a></div></div></section>`:""}`;
    const goRes=()=>$("#results").scrollIntoView({behavior:"smooth",block:"start"});
    $("#hs").onsubmit=e=>{e.preventDefault();F.sub=$("#hsSub").value;grid();goRes()};
    $("#app").querySelectorAll("[data-hsub]").forEach(b=>b.onclick=()=>{F.sub=F.sub===b.dataset.hsub?"":b.dataset.hsub;grid();goRes()});
    $("#fc").onchange=e=>{F.ct=e.target.value;grid()};
    $("#fq").oninput=e=>{F.q=e.target.value;grid()};$("#fs").onchange=e=>{F.sub=e.target.value;grid()};
    $("#fm").oninput=e=>{F.max=+e.target.value;grid()};$("#fl").onchange=e=>{F.lg=e.target.value;grid()};
    $("#fSort").onchange=e=>{F.sort=e.target.value;grid()};
    $("#fDays").querySelectorAll("[data-fd]").forEach(b=>b.onclick=()=>{const d=+b.dataset.fd;F.days=F.days.includes(d)?F.days.filter(x=>x!==d):[...F.days,d];grid()});
    $("#fTod").querySelectorAll("[data-ft]").forEach(b=>b.onclick=()=>{F.tod=F.tod===b.dataset.ft?"":b.dataset.ft;grid()});
    $("#fR4").onclick=()=>{F.r4=!F.r4;grid()};$("#fVid").onclick=()=>{F.vid=!F.vid;grid()};$("#fVer").onclick=()=>{F.ver=!F.ver;grid()};
    $("#fClear").onclick=()=>{F={q:"",sub:"",max:5000,lg:"",ct:"",days:[],tod:"",sort:F.sort,r4:false,vid:false,ver:false};grid()};
  }
  grid();
}
function grid(){
  $("#fq").value!==F.q&&($("#fq").value=F.q);$("#fs").value=F.sub;$("#fm").value=F.max;$("#fl").value=F.lg;$("#fc").value=F.ct;$("#hsSub").value=F.sub;$("#fSort").value=F.sort;$("#app").querySelectorAll("[data-hsub]").forEach(b=>b.classList.toggle("on",b.dataset.hsub===F.sub));
  const on=(el,v)=>{el.classList.toggle("on",v);el.setAttribute("aria-pressed",String(v))};
  $("#fDays").querySelectorAll("[data-fd]").forEach(b=>on(b,F.days.includes(+b.dataset.fd)));$("#fTod").querySelectorAll("[data-ft]").forEach(b=>on(b,F.tod===b.dataset.ft));
  on($("#fR4"),F.r4);on($("#fVid"),F.vid);on($("#fVer"),F.ver);$("#fClear").hidden=!fActive();
  $("#fmv").textContent=money(F.max);const qq=F.q.trim().toLowerCase();
  const list=S.tutors.filter(x=>+x.price<=F.max&&(!F.sub||x.subjects.includes(F.sub))&&(!F.lg||x.languages.includes(F.lg))&&(!F.ct||x.country===F.ct)&&(!qq||(x.name+" "+x.headline+" "+x.bio+" "+x.subjects.map(subName).join(" ")).toLowerCase().includes(qq))
    &&(!F.r4||(ratingOf(x.id)?.n&&ratingOf(x.id).avg>=4))&&(!F.vid||okPub(x.video_url))&&(!F.ver||x.verified)&&fitsTime(x)).sort(SORTS[F.sort]||SORTS.rec);
  $("#count").textContent=list.length+" "+t("found")+(F.days.length||F.tod?" · "+t("tzShown"):"");
  {const sig=JSON.stringify(F);if(sig!==gridSig){gridSig=sig;PG.find=1}}PGR.find=grid;
  $("#grid").innerHTML=list.length?paged("find",list,card):`<div class="empty">${esc(t("none"))}${fActive()?`<div style="margin-top:10px"><button type="button" class="btn alt sm" id="fClear2">${esc(t("clearF"))}</button></div>`:""}</div>`;
  if($("#fClear2"))$("#fClear2").onclick=()=>$("#fClear").click();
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
  const trial=isTrialFor(x.id)||!uid();const myPkg=isStudent()&&!trial?activePkg(x.id):null;
  const cost=trial?trialCost(x.price):myPkg?+myPkg.unit_price:+x.price;const enough=!!myPkg||S.balance>=cost;
  $("#sheet").innerHTML=`<div class="prof-acts">${isStudent()?favBtn(x.id):""}<button type="button" class="iconbtn" id="shareT" title="${esc(t("shareL"))}" aria-label="${esc(t("shareL"))}">${ic("share")}</button></div><div class="who">${avatarHtml(x.photo_url,x.name,x.id,"av lg")}<div><b>${esc(x.name)}</b>${vTag(x)}<span class="ctry">${flagImg(x.country)}${esc(ctryName(x.country))} · ${esc(moneyX(x.price))} ${esc(t("hr"))}</span>${rateTag(x.id)}${doneTag(x.id)}${seenTag(x)}</div></div>
  ${okPub(x.video_url)?`<video class="intro" controls preload="metadata" playsinline src="${esc(x.video_url)}"></video>`:""}
  <h3 style="margin:14px 0 6px">${trT("t:"+x.id+":h",x.headline)}</h3><div class="trnote tag" hidden>${ii("globe")}${esc(t("trAuto"))} · <button type="button" class="linkb" data-trtog>${esc(t("trOrig"))}</button></div><p style="margin:0 0 10px;white-space:pre-line">${trT("t:"+x.id+":b",x.bio)}</p>
  <div class="chips" style="margin-bottom:8px">${x.subjects.map(s=>`<span class="chip">${esc(subName(s))}</span>`).join("")}</div>
  <div class="tag" style="margin-bottom:16px">${esc(t("langs"))}: ${x.languages.map(lgName).map(esc).join(" · ")}</div>
  ${pkgBoxHtml(x,trial,myPkg)}
  ${trial?`<div class="trialbox">${ic("gift")}<div><b>${esc(t(uid()?"trialYours":"trialH"))}</b><span>${esc((freeTrialLeft()?t("freeTrialSub"):t("trialSub")).replace("{p}",money(trialPrice(x.price))).replace("{m}",TRIAL_MIN))}</span></div></div>`:""}
  <form class="f" id="bf"><div><label>${esc(t("pickTime"))}</label>${tzNote()}<div id="wkCal" class="wkcal"><div class="spin">${esc(t("loading"))}</div></div></div>
  <div id="pickSum"></div>
  ${isStudent()&&trial&&S.ft==="need_phone"?`<div class="notice"><label for="bph"><b>${esc(t("phoneForFree"))}</b></label><input id="bph" type="tel" data-cc dir="ltr" required maxlength="30" autocomplete="tel"><div class="tag">${esc(t("phoneForFreeHelp"))}</div></div>`:""}
  ${isStudent()&&!myPkg&&cost>0&&pendingPromo()?`<div class="tag promoline">${ii("gift")}${esc(promoLine(pendingPromo(),cost))}</div>`:""}
  <div><label for="bm">${esc(t("msg"))}</label><textarea id="bm" maxlength="600"></textarea></div>
  ${!uid()?`<p class="err">${esc(t("needLogin"))}</p>`:!isStudent()?`<p class="err">${esc(t("studentsOnly"))}</p>`:
   myPkg?`<div class="item">${ii("pkg")}<b>${esc(t("fromPkg"))}</b> · ${esc(t("pkgLeftN").replace("{l}",nf(myPkg.lessons_left)).replace("{n}",nf(myPkg.lessons_total)))}</div>`:
   `<div class="item"><div>${esc(t(trial?"trialPriceL":"price"))}: <b>${esc(cost===0?t("freeL"):moneyX(cost))}</b>${trial?` <s class="tag">${esc(money(x.price))}</s>`:""} · ${esc(t("yourBal"))}: <b>${esc(money(S.balance))}</b></div>${enough?"":`<div class="err">${esc(t("notEnough"))} <a href="#wallet" id="gotop">${esc(t("topUpNow"))}</a></div>`}</div>`}
  <div class="row"><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn alt" id="mclose">${esc(t("close"))}</button>${isStudent()?`<a class="btn alt" id="msgT" href="#messages/${esc(x.id)}" style="text-decoration:none;display:inline-flex;align-items:center">${ii("chat")}${esc(t("msgTeacher"))}</a>`:""}</div>${isStudent()?`<button class="btn acc" id="bsend" ${enough?"":"disabled"}>${esc(t("bookPay"))}</button>`:uid()?"":`<a class="btn acc" href="#login" id="golog" style="text-decoration:none;display:inline-flex;align-items:center">${esc(t("login"))}</a>`}</div></form>
  <h3 style="margin:22px 0 8px">${ii("star")}${esc(t("reviewsH"))}</h3><div id="revList"><div class="spin">${esc(t("loading"))}</div></div>`;
  $("#modal").classList.add("on");
  const sheet=$("#sheet");
  weekCal($("#wkCal"),x,trial?TRIAL_MIN:LESSON_MIN,(sl,dt,at)=>{pick=sl;pickDate=dt;
    $("#pickSum").innerHTML=sl?`<div class="picksum">${ii("calCheck")}<b>${esc(new Date(at).toLocaleString(LOC[lang],{weekday:"long",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"}))}</b> · ${esc(nf(trial?TRIAL_MIN:LESSON_MIN))} ${esc(t("minShort"))}${trial?" · "+esc(t("trialL")):""}</div>`:""});
  $("#mclose").onclick=closeM;["#golog","#gotop","#msgT"].forEach(s=>{if($(s))$(s).onclick=closeM});
  $("#shareT").onclick=()=>shareTutor(x);
  wirePkgBox(x);
  (async()=>{const box=$("#revList");try{const l=(await q(sb.from("reviews").select("*").eq("tutor_id",x.id).order("created_at",{ascending:false}).limit(100))).filter(r=>!r.hidden);
    if(box!==$("#revList"))return;box.innerHTML=l.length?revSummary(l)+`<div class="revlist">${revsHtml(l.slice(0,30),false)}</div>`:`<div class="empty" style="padding:14px">${esc(t("noReviews"))}</div>`}catch(e){if(box)box.innerHTML=""}})();
  $("#bf").onsubmit=async e=>{e.preventDefault();if(!isStudent())return;
    if(!pick||!pickDate)return toast(t("pickSlot"));
    const btn=$("#bsend");btn.disabled=true;
    if($("#bph")){const ph=$("#bph").value.trim();if(ph.replace(/[^0-9٠-٩]/g,"").length<9){btn.disabled=false;return toast(t("phoneBad"))}
      try{await q(sb.from("profiles").update({whatsapp:ph}).eq("id",uid()));S.profile.whatsapp=ph;S.ft=await q(sb.rpc("free_trial_status"))}catch(err){btn.disabled=false;return fail(err)}
      if(S.ft!=="available"){btn.disabled=false;toast(t("phoneUsedT"));return openTutor(x.id)}}
    try{await q(sb.rpc("book_lesson",{p_tutor:x.id,p_slot:pick,p_date:pickDate,p_note:$("#bm").value.trim()}));
      closeM();toast(t("booked"));await loadAll();location.hash="bookings";render()}
    catch(err){fail(err);btn.disabled=false}};
}
function closeM(){$("#modal").classList.remove("on")}
// ---------- Phone & browser notifications (free Web Push) ----------
const pushOK=()=>"serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const isStandalone=()=>{try{return matchMedia("(display-mode: standalone)").matches||navigator.standalone===true}catch(e){return false}};
let swReg=null,lastPushSync="";
async function swReady(){if(!("serviceWorker" in navigator))return null;if(swReg)return swReg;try{swReg=await navigator.serviceWorker.register("sw.js");return swReg}catch(e){return null}}
async function pushState(){
  if(!pushOK())return isIOS()&&!isStandalone()?"ios":"unsupported";
  if(Notification.permission==="denied")return "blocked";
  const r=await swReady();const s=r&&await r.pushManager.getSubscription();
  return s&&Notification.permission==="granted"?"on":"off"}
const u8=s=>{s=s.replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
async function pushKey(){let {data}=await sb.rpc("push_public_key");
  if(!data){try{await fetch(cfg.SUPABASE_URL+"/functions/v1/notify-send",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"})}catch(e){}({data}=await sb.rpc("push_public_key"))}
  return data}
async function pushSave(s){const j=s.toJSON();await q(sb.rpc("save_push_sub",{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_lang:lang}))}
async function pushOn(){
  if(!pushOK())throw new Error(t(isIOS()?"pushIosFirst":"pushUnsupported"));
  const perm=await Notification.requestPermission();if(perm!=="granted")throw new Error(t("pushDenied"));
  const r=await swReady();if(!r)throw new Error(t("pushUnsupported"));await navigator.serviceWorker.ready;
  const key=await pushKey();if(!key)throw new Error(t("pushUnsupported"));
  let s=await r.pushManager.getSubscription();if(!s)s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(key)});
  await pushSave(s);lastPushSync=uid()+lang}
async function pushOff(){const r=await swReady();const s=r&&await r.pushManager.getSubscription();if(s){try{await sb.rpc("delete_push_sub",{p_endpoint:s.endpoint})}catch(e){}try{await s.unsubscribe()}catch(e){}}}
// keep this device linked to whoever is logged in, in the current language
async function pushSync(){if(!uid()||!pushOK()||Notification.permission!=="granted")return;const k=uid()+lang;if(k===lastPushSync)return;lastPushSync=k;
  try{const r=await swReady();const s=r&&await r.pushManager.getSubscription();if(s)await pushSave(s)}catch(e){lastPushSync=""}}
function pushBoxHtml(){return `<div class="pushbox" id="pushBox" aria-live="polite"><div class="spin">${esc(t("loading"))}</div></div>`}
async function fillPushBox(){const box=$("#pushBox");if(!box)return;const st=await pushState();if(box!==$("#pushBox"))return;
  const head=`<div class="pb-h">${ii("phone")}<b>${esc(t("pushH"))}</b></div>`;
  const msg={on:"pushOnTxt",off:"pushOffTxt",blocked:"pushBlocked",ios:"pushIos",unsupported:"pushUnsupported"}[st];
  box.className="pushbox "+st;
  box.innerHTML=head+`<p class="tag">${esc(t(msg))}</p>`+(st==="on"?`<div class="row" style="justify-content:flex-start"><button type="button" class="btn sm" id="pbTest">${ii("bell")}${esc(t("pushTest"))}</button><button type="button" class="btn alt sm" id="pbOff">${esc(t("pushTurnOff"))}</button></div>`:
    st==="off"?`<div class="row" style="justify-content:flex-start"><button type="button" class="btn acc" id="pbOn">${ii("bell")}${esc(t("pushTurnOn"))}</button></div>`:"");
  if($("#pbOn"))$("#pbOn").onclick=async e=>{e.target.disabled=true;try{await pushOn();toast(t("pushOnToast"));try{await sb.rpc("push_test")}catch(_){}}catch(err){fail(err)}fillPushBox()};
  if($("#pbOff"))$("#pbOff").onclick=async e=>{e.target.disabled=true;await pushOff();toast(t("saved"));fillPushBox()};
  if($("#pbTest"))$("#pbTest").onclick=async e=>{e.target.disabled=true;try{await q(sb.rpc("push_test"));toast(t("pushTestSent"))}catch(err){fail(err)}setTimeout(()=>{if($("#pbTest"))$("#pbTest").disabled=false},4000)}}
// gentle reminder on "My lessons" until notifications are on (hidden for 7 days after "Not now")
async function pushNag(){const box=$("#pushNag");if(!box)return;
  let until=0;try{until=+localStorage.getItem("darsak-pushnag")||0}catch(e){}
  if(Date.now()<until)return;const st=await pushState();if(box!==$("#pushNag")||!(st==="off"||st==="ios"))return;
  box.innerHTML=`<div class="notice pushnag"><span>${ii("phone")}${esc(t(st==="ios"?"pushIos":"pushNagTxt"))}</span><span class="pn-b">${st==="off"?`<button type="button" class="btn acc sm" id="pnOn">${esc(t("pushTurnOn"))}</button>`:""}<button type="button" class="btn alt sm" id="pnNo">${esc(t("notNow"))}</button></span></div>`;
  $("#pnNo").onclick=()=>{try{localStorage.setItem("darsak-pushnag",String(Date.now()+7*864e5))}catch(e){}box.innerHTML=""};
  if($("#pnOn"))$("#pnOn").onclick=async e=>{e.target.disabled=true;try{await pushOn();toast(t("pushOnToast"));box.innerHTML="";try{await sb.rpc("push_test")}catch(_){}}catch(err){fail(err);e.target.disabled=false}}}
// ---------- Install the app ----------
let deferredInstall=null;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;try{chrome()}catch(_){}});
addEventListener("appinstalled",()=>{deferredInstall=null;toast(t("installedT"));try{chrome()}catch(_){}});
const isAndroid=()=>/android/i.test(navigator.userAgent);
async function promptInstall(){const e=deferredInstall;if(!e)return false;deferredInstall=null;try{await e.prompt();await e.userChoice}catch(_){}chrome();return true}
async function installApp(fromLink){
  if(deferredInstall&&!fromLink){await promptInstall();return}
  const ios=isIOS(),safari=/safari/i.test(navigator.userAgent)&&!/crios|fxios|edgios|chrome|android/i.test(navigator.userAgent);
  const steps=ios?(safari?["instIos1","instIos2","instIos3"]:["instIosSafari","instIos1","instIos2","instIos3"]):isAndroid()?["instAnd1","instAnd2","instAnd3"]:["instPc1","instPc2"];
  sheetOpen(`<div class="row" style="margin:0 0 6px"><h3 style="margin:0">${ii("download")}${esc(t("instH"))}</h3><button type="button" class="btn alt sm" id="inClose">${esc(t("close"))}</button></div>
    <div class="inst-app"><img src="icon-192.png" alt="" width="56" height="56"><div><b>درسك · Darsak</b><span class="tag">${esc(t("instSub"))}</span></div></div>
    ${deferredInstall?`<button type="button" class="btn acc" id="inNow" style="width:100%;margin-bottom:10px">${ii("download")}${esc(t("instNow"))}</button>`:""}
    <ol class="inst-steps">${steps.map(k=>`<li>${esc(t(k))}</li>`).join("")}</ol>
    <p class="tag">${esc(t("instAfter"))}</p>
    <div class="inst-link"><span class="tag">${esc(t("instShare"))}</span><code dir="ltr">${esc(location.origin+location.pathname)}#install</code><button type="button" class="btn alt sm" id="inCopy">${esc(t("copyL"))}</button></div>`);
  $("#inClose").onclick=closeM;if($("#inNow"))$("#inNow").onclick=async()=>{closeM();await promptInstall()};
  $("#inCopy").onclick=async()=>{try{await navigator.clipboard.writeText(location.origin+location.pathname+"#install");toast(t("copiedT"))}catch(_){}}}
addEventListener("hashchange",()=>{if(location.hash==="#install"){history.replaceState(null,"","#find");installApp(true);render()}});
if(location.hash==="#install"){history.replaceState(null,"","#find");setTimeout(()=>installApp(true),1200)}
// ---------- Contact us: support chat (AI assistant + Darsak team) ----------
const SUP={open:false,thread:null,token:null,status:"bot",msgs:[],busy:false,poll:null,unread:false};
const supKey=()=>"darsak-support-"+(uid()||"guest");
function supLoad(){try{const o=JSON.parse(localStorage.getItem(supKey())||"null");SUP.thread=o?.thread||null;SUP.token=o?.token||null}catch(e){SUP.thread=SUP.token=null}}
function supSave(){try{localStorage.setItem(supKey(),JSON.stringify({thread:SUP.thread,token:SUP.token}))}catch(e){}}
let supFor="";
async function supEnsure(){const k=uid()||"guest";if(supFor===k)return;supFor=k;SUP.msgs=[];SUP.status="bot";supLoad();
  if(!SUP.thread&&uid()){try{const {data}=await sb.rpc("support_mine");if(data&&data.thread){SUP.thread=data.thread;SUP.token=data.token;supSave()}}catch(e){}}}
async function supFetch(){if(!SUP.thread)return;try{const {data}=await sb.rpc("support_get",{p_thread:SUP.thread,p_token:SUP.token});
  if(!data){SUP.thread=SUP.token=null;supSave();return}SUP.status=data.status;SUP.msgs=data.msgs||[];SUP.unread=false;supBtn()}catch(e){}}
function supBtn(){let b=$("#supBtn");if(!b){b=document.createElement("button");b.id="supBtn";b.type="button";b.className="supbtn";b.onclick=()=>supToggle();document.body.appendChild(b)}
  b.hidden=view()==="class"||isAdmin();b.setAttribute("aria-label",t("supOpen"));b.setAttribute("aria-expanded",String(SUP.open));
  b.innerHTML=SUP.open?`${ic("x")}`:`${ic("chat")}<span class="sb-l">${esc(t("supBtn"))}</span>${SUP.unread?`<span class="badge" aria-label="${esc(t("unreadW"))}">1</span>`:""}`}
async function supToggle(force){SUP.open=force===undefined?!SUP.open:force;let p=$("#supPanel");
  if(!SUP.open){if(p)p.remove();clearInterval(SUP.poll);SUP.poll=null;supBtn();return}
  if(!p){p=document.createElement("section");p.id="supPanel";p.className="suppanel";p.setAttribute("role","dialog");p.setAttribute("aria-label",t("supTitle"));document.body.appendChild(p)}
  await supEnsure();supDraw();await supFetch();supDraw();supBtn();
  clearInterval(SUP.poll);SUP.poll=setInterval(async()=>{if(!SUP.open||document.hidden||!SUP.thread)return;const n=SUP.msgs.length,st=SUP.status;await supFetch();if(SUP.msgs.length!==n||SUP.status!==st)supDraw()},6000);
  setTimeout(()=>$("#supIn")?.focus(),50)}
function supDraw(){const p=$("#supPanel");if(!p)return;const human=SUP.status==="waiting"||SUP.status==="answered";
  const bubble=m=>`<div class="sm ${m.from}"><div class="sm-b">${m.from==="bot"?`<span class="sm-who">${ii("bot")}${esc(t("supBotName"))}</span>`:m.from==="admin"?`<span class="sm-who">${ii("user")}${esc(t("supTeam"))}</span>`:""}${esc(m.body).replace(/\n/g,"<br>")}</div><small>${esc(when(m.at))}</small></div>`;
  const quick=["supQ1","supQ2","supQ3","supQ4","supQ5"];
  p.innerHTML=`<header class="sp-h"><div><b>${esc(t("supTitle"))}</b><span class="tag">${esc(t(human?"supHumanMode":"supBotMode"))}</span></div><button type="button" class="iconb" id="supX" aria-label="${esc(t("close"))}">${ic("x")}</button></header>
    <div class="sp-list" id="supList" aria-live="polite">
      <div class="sm bot"><div class="sm-b"><span class="sm-who">${ii("bot")}${esc(t("supBotName"))}</span>${esc(t("supHello"))}</div></div>
      ${SUP.msgs.map(bubble).join("")}
      ${SUP.busy?`<div class="sm bot"><div class="sm-b typing" aria-label="${esc(t("supTyping"))}"><i></i><i></i><i></i></div></div>`:""}
      ${!SUP.msgs.length?`<div class="sp-quick">${quick.map(k=>`<button type="button" class="chip" data-q="${esc(t(k))}">${esc(t(k))}</button>`).join("")}</div>`:""}
    </div>
    ${!human?"":`<div class="sp-human tag">${ii("hourglass")}${esc(t(SUP.status==="answered"?"supAnswered":"supWaiting"))}</div>`}
    <div id="supGuest"></div>
    <form class="sp-f" id="supF"><label for="supIn" class="sr">${esc(t("supPh"))}</label><textarea id="supIn" rows="1" maxlength="2000" placeholder="${esc(t("supPh"))}"></textarea><button class="btn sm" id="supSend" ${SUP.busy?"disabled":""}>${esc(t("send"))}</button></form>`;
  const l=$("#supList");l.scrollTop=l.scrollHeight;
  $("#supX").onclick=()=>supToggle(false);
  p.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>supSend(b.dataset.q));
  if($("#supHuman"))$("#supHuman").onclick=()=>supAskHuman();
  const ta=$("#supIn");ta.onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("#supF").requestSubmit()}};
  $("#supF").onsubmit=e=>{e.preventDefault();const v=ta.value.trim();if(v)supSend(v)}}
async function supPost(body,human,name,email){
  const {data,error}=await sb.rpc("support_post",{p_thread:SUP.thread,p_token:SUP.token,p_body:body||"",p_name:name||null,p_email:email||null,p_human:!!human,p_lang:lang});
  if(error)throw error;SUP.thread=data.thread;SUP.token=data.token;SUP.status=data.status;supSave();return data}
async function supSend(text){if(SUP.busy)return;SUP.busy=true;
  SUP.msgs=[...SUP.msgs,{from:"user",body:text,at:new Date().toISOString()}];supDraw();
  try{const d=await supPost(text,false);
    if(d.status!=="closed"){try{await fetch(cfg.SUPABASE_URL+"/functions/v1/assistant",{method:"POST",headers:{"Content-Type":"application/json",apikey:cfg.SUPABASE_ANON_KEY},body:JSON.stringify({thread:SUP.thread,token:SUP.token})})}catch(e){}}
    SUP.busy=false;await supFetch()}catch(err){SUP.busy=false;fail(err)}
  supDraw();
  // the assistant passed the chat to the team: a guest leaves a name and e-mail so we can reply
  if(SUP.status&&SUP.status!=="bot"&&!uid()&&!SUP.gAsked){SUP.gAsked=true;supAskHuman()}}
function supAskHuman(){
  if(uid()){(async()=>{SUP.busy=true;supDraw();try{await supPost("",true);await supFetch();toast(t("supSentTeam"))}catch(e){fail(e)}SUP.busy=false;supDraw()})();return}
  const g=$("#supGuest");g.innerHTML=`<form class="sp-g" id="supGF"><p class="tag">${esc(t("supGuestHint"))}</p><div class="two"><input id="supGN" placeholder="${esc(t("nameL"))}" aria-label="${esc(t("nameL"))}" maxlength="80" required><input id="supGE" type="email" dir="ltr" placeholder="${esc(t("email"))}" aria-label="${esc(t("email"))}" maxlength="120" required></div><button class="btn sm">${esc(t("supSendTeam"))}</button></form>`;
  $("#supGN").focus();$("#supGF").onsubmit=async e=>{e.preventDefault();const b=e.target.querySelector("button");b.disabled=true;
    try{await supPost($("#supIn").value.trim(),true,$("#supGN").value.trim(),$("#supGE").value.trim());await supFetch();toast(t("supSentTeam"));supDraw()}catch(err){fail(err);b.disabled=false}}}
// unread replies while the chat is closed
async function supCheckUnread(){if(SUP.open||document.hidden)return;await supEnsure();if(!SUP.thread)return;
  try{const {data}=await sb.rpc("support_unread",{p_thread:SUP.thread,p_token:SUP.token});if(!!data!==SUP.unread){SUP.unread=!!data;supBtn()}}catch(e){}}
setInterval(()=>{supCheckUnread()},45000);

// Contact page
function renderContact(){const st={...(S.pub||{}),...(S.settings||{})};
  $("#app").innerHTML=`<section class="band"><div class="wrap" style="max-width:820px"><h2>${esc(t("contactH"))}</h2><p class="tag">${esc(t("contactSub"))}</p>
    <div class="ccards">
      <button type="button" class="ccard" id="cChat"><span class="cc-i">${ic("chat")}</span><b>${esc(t("contactChat"))}</b><span class="tag">${esc(t("contactChatSub"))}</span></button>
      ${st.contact_email?`<a class="ccard" href="mailto:${esc(st.contact_email)}"><span class="cc-i">${ic("mail")}</span><b>${esc(t("contactMail"))}</b><span class="tag" dir="ltr">${esc(st.contact_email)}</span></a>`:""}
    </div>
    <h3 style="margin-top:28px">${esc(t("contactFormH"))}</h3>
    <form class="f" id="cForm" style="max-width:none">
      <div class="two"><div><label for="cN">${esc(t("nameL"))}</label><input id="cN" maxlength="80" required></div><div><label for="cE">${esc(t("email"))}</label><input id="cE" type="email" dir="ltr" maxlength="120" required></div></div>
      <div><label for="cM">${esc(t("contactMsg"))}</label><textarea id="cM" maxlength="2000" required placeholder="${esc(t("contactMsgPh"))}"></textarea></div>
      <div><button class="btn" id="cSend">${esc(t("send"))}</button></div><p class="tag">${esc(t("contactReplyHint"))}</p></form>
    <p class="tag" style="margin-top:22px"><a href="#terms">${esc(LEGAL.terms[lang]?.t||"")}</a> · <a href="#refunds">${esc(LEGAL.refunds[lang]?.t||"")}</a> · <a href="#privacy">${esc(LEGAL.privacy[lang]?.t||"")}</a></p>
  </div></section>`;
  if(S.profile){$("#cN").value=S.profile.full_name||"";}
  try{sb.auth.getUser().then(({data})=>{if(data?.user?.email&&$("#cE")&&!$("#cE").value)$("#cE").value=data.user.email}).catch(()=>{})}catch(e){}
  $("#cChat").onclick=()=>supToggle(true);
  $("#cForm").onsubmit=async e=>{e.preventDefault();const b=$("#cSend");b.disabled=true;
    try{await supEnsure();await supPost($("#cM").value.trim(),true,$("#cN").value.trim(),$("#cE").value.trim());$("#cM").value="";toast(t("contactSent"));supToggle(true)}catch(err){fail(err)}b.disabled=false}}

// Admin: support inbox
const SUPA={list:[],cur:null,msgs:[]};
async function renderSupport(){if(!isAdmin()){location.hash=home();return}
  $("#app").innerHTML=`<section class="band"><div class="wrap"><div class="row" style="margin:0 0 12px"><h2 style="margin:0">${esc(t("supInboxH"))}</h2><div class="seg" id="supFil"><button type="button" data-f="open" class="on">${esc(t("supFOpen"))}</button><button type="button" data-f="all">${esc(t("supFAll"))}</button></div></div>
    <div class="supadm"><div class="sa-list" id="saList"><div class="spin">${esc(t("loading"))}</div></div><div class="sa-thread" id="saThread"><div class="empty">${esc(t("supPick"))}</div></div></div></div></section>`;
  let fil="open";$("#supFil").querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{fil=b.dataset.f;$("#supFil").querySelectorAll("[data-f]").forEach(x=>x.classList.toggle("on",x===b));drawList()});
  const stTag=s=>`<span class="pill ${s==="waiting"?"p-wait":s==="answered"?"p-ok":s==="closed"?"p-no":"p-paid"}">${esc(t("supSt_"+s))}</span>`;
  async function loadList(){try{SUPA.list=await q(sb.from("support_threads").select("*").order("updated_at",{ascending:false}).limit(200))}catch(e){SUPA.list=[]}drawList();supAdminBadge()}
  function drawList(){const box=$("#saList");if(!box)return;const l=SUPA.list.filter(x=>fil==="all"||x.status!=="closed");
    box.innerHTML=l.length?l.map(x=>`<button type="button" class="sa-item${x.id===SUPA.cur?" on":""}${x.unread_admin?" unread":""}" data-th="${esc(x.id)}"><div class="row" style="margin:0"><b>${esc(x.name||x.email||t("supGuest"))}</b>${stTag(x.status)}</div><span class="tag">${esc((x.last_msg||"").slice(0,90))}</span><small>${esc(when(x.updated_at))}${x.user_id?"":" · "+esc(t("supGuest"))}</small></button>`).join(""):`<div class="empty">${esc(t("supNone"))}</div>`;
    box.querySelectorAll("[data-th]").forEach(b=>b.onclick=()=>openTh(b.dataset.th))}
  async function openTh(id){SUPA.cur=id;drawList();const box=$("#saThread");box.innerHTML=`<div class="spin">${esc(t("loading"))}</div>`;
    try{SUPA.msgs=await q(sb.from("support_msgs").select("*").eq("thread_id",id).order("id",{ascending:true}).limit(300))}catch(e){SUPA.msgs=[]}
    const th=SUPA.list.find(x=>x.id===id)||{};
    if(th.unread_admin){try{await sb.rpc("admin_support_set",{p_thread:id,p_status:"read"});th.unread_admin=false;drawList();supAdminBadge()}catch(e){}}
    box.innerHTML=`<div class="sa-h"><div><b>${esc(th.name||t("supGuest"))}</b> ${stTag(th.status)}<div class="tag" dir="ltr">${esc(th.email||"")}</div></div>
      <div class="sa-act">${th.email?`<a class="btn alt sm" href="mailto:${esc(th.email)}">${ii("mail")}${esc(t("supEmailBtn"))}</a>`:""}${th.status!=="closed"?`<button type="button" class="btn alt sm" data-set="closed">${ii("check")}${esc(t("supClose"))}</button>`:`<button type="button" class="btn alt sm" data-set="waiting">${esc(t("supReopen"))}</button>`}${th.status!=="bot"?`<button type="button" class="btn alt sm" data-set="bot">${ii("bot")}${esc(t("supBackBot"))}</button>`:""}</div></div>
      <div class="sp-list sa-msgs">${SUPA.msgs.map(m=>`<div class="sm ${m.sender==="user"?"user":m.sender}"><div class="sm-b">${m.sender==="bot"?`<span class="sm-who">${ii("bot")}${esc(t("supBotName"))}</span>`:m.sender==="admin"?`<span class="sm-who">${ii("user")}${esc(t("supYou"))}</span>`:""}${esc(m.body).replace(/\n/g,"<br>")}</div><small>${esc(when(m.created_at))}</small></div>`).join("")}</div>
      <form class="sp-f" id="saF"><label for="saIn" class="sr">${esc(t("supReplyPh"))}</label><textarea id="saIn" rows="2" maxlength="4000" placeholder="${esc(t("supReplyPh"))}"></textarea><button class="btn sm">${esc(t("send"))}</button></form>
      <p class="tag">${esc(t(th.user_id?"supReplyUser":"supReplyGuest"))}</p>`;
    const ml=box.querySelector(".sa-msgs");ml.scrollTop=ml.scrollHeight;
    box.querySelectorAll("[data-set]").forEach(b=>b.onclick=async()=>{b.disabled=true;try{await q(sb.rpc("admin_support_set",{p_thread:id,p_status:b.dataset.set}));await loadList();openTh(id)}catch(e){fail(e);b.disabled=false}});
    $("#saF").onsubmit=async e=>{e.preventDefault();const v=$("#saIn").value.trim();if(!v)return;const b=e.target.querySelector("button");b.disabled=true;
      try{await q(sb.rpc("admin_support_reply",{p_thread:id,p_body:v}));toast(t("supReplied"));await loadList();openTh(id)}catch(err){fail(err);b.disabled=false}}}
  await loadList();
  const want=(location.hash.split("/")[1]||"");if(want&&SUPA.list.some(x=>x.id===want))openTh(want);
}
let supAdminN=0;
async function supAdminBadge(){if(!isAdmin())return;try{const {count}=await sb.from("support_threads").select("id",{count:"exact",head:true}).eq("unread_admin",true);if((count||0)!==supAdminN){supAdminN=count||0;chrome()}}catch(e){}}
setInterval(()=>{if(isAdmin()&&!document.hidden)supAdminBadge()},60000);
setTimeout(()=>supAdminBadge(),3000);
// ---------- Packages ----------
function pkgBoxHtml(x,trial,myPkg){
  if(isTutor()||isAdmin())return "";
  const best=Math.max(pkgPct(5),pkgPct(10));
  if(trial)return best>0?`<div class="tag pk-note">${ii("pkg")}${esc(t("pkgAfterTrial").replace("{p}",nf(best)))}</div>`:"";
  if(myPkg)return `<div class="pkgbox have"><div class="pk-h">${ii("pkg")}<b>${esc(t("pkgActive"))}</b><span>${esc(t("pkgLeftN").replace("{l}",nf(myPkg.lessons_left)).replace("{n}",nf(myPkg.lessons_total)))}</span></div>
    <div class="pk-bar" role="img" aria-label="${esc(t("pkgLeftN").replace("{l}",myPkg.lessons_left).replace("{n}",myPkg.lessons_total))}"><i style="width:${(myPkg.lessons_total-myPkg.lessons_left)/myPkg.lessons_total*100}%"></i></div>
    <div class="tag">${esc(t("pkgUseHint"))}</div></div>`;
  return `<div class="pkgbox"><div class="pk-h">${ii("pkg")}<b>${esc(t("pkgH"))}</b><span>${esc(t("pkgSub"))}</span></div>
    <div class="pk-opts">${pkgOffers(x).map(o=>`<button type="button" class="pk-opt" data-pk="${o.n}"><span class="pk-n">${esc(nf(o.n))} ${esc(t("lessonsWord"))}</span><b>${esc(money(o.total))}</b><small>${esc(money(o.unit))} / ${esc(t("lessonOne"))}</small>${o.pct?`<em>${esc(t("saveX").replace("{x}",money(o.save)))} (${esc(nf(o.pct/100,{style:"percent"}))})</em>`:""}</button>`).join("")}</div>
    <div id="pkConfirm"></div></div>`}
function wirePkgBox(x){const box=$("#sheet").querySelector(".pkgbox:not(.have)");if(!box)return;
  box.querySelectorAll("[data-pk]").forEach(b=>b.onclick=()=>{
    box.querySelectorAll("[data-pk]").forEach(o=>o.classList.toggle("on",o===b));
    if(!uid()){$("#pkConfirm").innerHTML=`<p class="err">${esc(t("needLogin"))}</p>`;return}
    const o=pkgOffers(x).find(z=>z.n===+b.dataset.pk);const ok=S.balance>=o.total;
    $("#pkConfirm").innerHTML=`<div class="notice ${ok?"ok":"wait"}">${esc(t("pkgConfirm").replace("{n}",nf(o.n)).replace("{t}",x.name).replace("{x}",money(o.total)))}
      ${ok?"":`<div class="err">${esc(t("notEnough"))} <a href="#wallet" id="pkTop">${esc(t("topUpNow"))}</a></div>`}
      <div class="row" style="justify-content:flex-start;margin-top:8px"><button type="button" class="btn acc sm" id="pkBuy" ${ok?"":"disabled"}>${esc(t("pkgBuy"))}</button><button type="button" class="btn alt sm" id="pkNo">${esc(t("cancel"))}</button></div><div class="tag">${esc(t("pkgTerms"))}</div></div>`;
    if($("#pkTop"))$("#pkTop").onclick=closeM;
    $("#pkNo").onclick=()=>{$("#pkConfirm").innerHTML="";box.querySelectorAll("[data-pk]").forEach(z=>z.classList.remove("on"))};
    $("#pkBuy").onclick=async e=>{e.target.disabled=true;try{await q(sb.rpc("buy_package",{p_tutor:x.id,p_n:o.n}));toast(t("pkgBought"));await loadAll();chrome();openTutor(x.id)}catch(err){fail(err);e.target.disabled=false}}})}
function pkgItem(p){const tu=S.tutors.find(x=>x.id===p.tutor_id);const used=p.lessons_total-p.lessons_left;
  return `<div class="item"><div class="row" style="margin:0"><b>${ii("pkg")}${esc(nf(p.lessons_total))} ${esc(t("lessonsWord"))} · ${esc(tu?.name||"")}</b><span class="pill ${p.status==="active"?"p-ok":p.status==="used"?"p-paid":"p-no"}">${esc(t("pk_"+p.status))}</span></div>
    <div class="pk-bar"><i style="width:${used/p.lessons_total*100}%"></i></div>
    <div class="tag">${esc(t("pkgLeftN").replace("{l}",nf(p.lessons_left)).replace("{n}",nf(p.lessons_total)))} · ${esc(money(p.unit_price))} / ${esc(t("lessonOne"))}${+p.discount_pct?" ("+esc(t("discL"))+" "+esc(nf(p.discount_pct/100,{style:"percent"}))+")":""} · ${esc(day(new Date(p.created_at)))}</div>
    ${p.status==="active"?`<div class="row" style="justify-content:flex-start">${tu?`<button class="btn sm" data-prof="${esc(tu.id)}">${esc(t("book"))}</button>`:""}${p.lessons_left>0?`<button class="btn alt sm" data-pkx="${esc(p.id)}">${esc(t("pkgStop"))}</button>`:""}</div>`:""}</div>`}
// ---------- Reviews ----------
function revSummary(l){const n=l.length;const avg=n?l.reduce((a,r)=>a+r.rating,0)/n:0;const c=[5,4,3,2,1].map(k=>[k,l.filter(r=>r.rating===k).length]);
  return `<div class="rvsum"><div class="rvbig"><b>${n?esc(nf(avg,{maximumFractionDigits:1,minimumFractionDigits:1})):"—"}</b>${starRow(avg)}<small>${esc(nf(n))} ${esc(t(n===1?"review1":"reviewsW"))}</small></div>
    <div class="rvbars">${c.map(([k,v])=>`<div class="rvb"><span>${k} ${ii("star","fill")}</span><i><em style="width:${n?v/n*100:0}%"></em></i><span>${esc(nf(v))}</span></div>`).join("")}</div></div>`}
// ---------- teacher profiles and reviews in the visitor's language (translated on the server, saved once) ----------
const TRC={};const TRP=new Set();let TROFF=false;
const trT=(key,txt,tag="span",attrs="")=>{if(!txt)return "";const v=!TROFF&&TRC[lang]&&TRC[lang][key];return `<${tag} ${attrs} data-tr="${esc(key)}" data-o="${esc(txt)}">${esc(v||txt)}</${tag}>`};
const trSkip=txt=>{const a=(txt.match(/[؀-ۿ]/g)||[]).length,l=(txt.match(/[A-Za-z]/g)||[]).length;
  if(lang==="ar")return a>=l;if(lang==="en")return l>a*3&&!/[àâçéèêëîïôûùüÿñæœäöüßığşİ]/i.test(txt);return false};
function trApply(){const m=TRC[lang]||{};let any=false;document.querySelectorAll("[data-tr]").forEach(e=>{const v=m[e.dataset.tr];if(v&&v!==e.dataset.o){any=true;e.textContent=TROFF?e.dataset.o:v}});
  document.querySelectorAll(".trnote").forEach(n=>{n.hidden=!any;const b=n.querySelector("[data-trtog]");if(b)b.textContent=t(TROFF?"trShow":"trOrig")})}
let trT0=null;function trScan(){clearTimeout(trT0);trT0=setTimeout(async()=>{if(!sb||!cfg.SUPABASE_URL)return;const m=TRC[lang]=TRC[lang]||{};
  const need=[...document.querySelectorAll("[data-tr]")].filter(e=>!(e.dataset.tr in m)&&!TRP.has(lang+e.dataset.tr)&&!trSkip(e.dataset.o||""));
  if(!need.length){trApply();return}
  const tut=new Set(),rev=new Set();need.forEach(e=>{TRP.add(lang+e.dataset.tr);const [k,id]=e.dataset.tr.split(":");if(k==="t")tut.add(id);else rev.add(id)});
  try{const r=await ldWrap(fetch(cfg.SUPABASE_URL+"/functions/v1/assistant",{method:"POST",headers:{"Content-Type":"application/json",apikey:cfg.SUPABASE_ANON_KEY},
      body:JSON.stringify({action:"translate",lang,tutors:[...tut].slice(0,40),reviews:[...rev].slice(0,60)})}).then(x=>x.json()));
    Object.assign(m,(r&&r.out)||{})}catch(e){}
  trApply()},350)}
new MutationObserver(()=>{if(document.querySelector("[data-tr]"))trScan()}).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener("click",e=>{const b=e.target.closest("[data-trtog]");if(!b)return;TROFF=!TROFF;trApply()});
function revsHtml(l,canReply){return l.map(r=>`<div class="rev"><div class="rv-h">${starRow(r.rating)}<b>${esc(r.student_name||t("student"))}</b><small>${esc(day(new Date(r.updated_at||r.created_at)))}</small>${r.hidden?`<span class="pill p-no">${esc(t("hiddenL"))}</span>`:""}</div>
  ${r.body?trT("r:"+r.id,r.body,"p"):""}${r.reply?`<div class="rv-r"><b>${esc(t("tReply"))}</b> ${trT("rr:"+r.id,r.reply)}</div>`:""}${canReply?`<button type="button" class="btn alt sm" data-rrep="${esc(r.id)}">${ii("chat")}${esc(t(r.reply?"editReply":"replyL"))}</button>`:""}</div>`).join("")}
function openReview(tid){const tu=S.tutors.find(x=>x.id===tid);const mine=(S.myRevs||{})[tid];let r=mine?.rating||0;
  sheetOpen(`<h3 style="margin-top:0">${esc(t(mine?"editReview":"rateH").replace("{t}",tu?.name||""))}</h3><p class="tag">${esc(t("rateHint"))}</p>
    <fieldset class="starpick" id="spk"><legend class="tag">${esc(t("ratingL"))}</legend>${[1,2,3,4,5].map(i=>`<button type="button" data-st="${i}" aria-label="${i} / 5 — ${esc(t("st"+i))}" aria-pressed="false">${ic("star","fill")}</button>`).join("")}<span id="spkL"></span></fieldset>
    <div><label for="rvT">${esc(t("rvText"))} <small>(${esc(t("optional"))})</small></label><textarea id="rvT" maxlength="1000" placeholder="${esc(t("rvPh"))}"></textarea></div>
    <div class="row"><button type="button" class="btn alt" id="rvNo">${esc(t("close"))}</button><button type="button" class="btn acc" id="rvGo" disabled>${esc(t(mine?"saveReview":"postReview"))}</button></div>`);
  $("#rvT").value=mine?.body||"";
  const paint=()=>{$("#spk").querySelectorAll("[data-st]").forEach(b=>{b.classList.toggle("on",+b.dataset.st<=r);b.setAttribute("aria-pressed",String(+b.dataset.st===r))});$("#spkL").textContent=r?t("st"+r):"";$("#rvGo").disabled=!r};paint();
  $("#spk").querySelectorAll("[data-st]").forEach(b=>b.onclick=()=>{r=+b.dataset.st;paint()});
  $("#rvNo").onclick=closeM;
  $("#rvGo").onclick=async e=>{e.target.disabled=true;try{await q(sb.rpc("submit_review",{p_tutor:tid,p_rating:r,p_text:$("#rvT").value.trim()}));afterAction(t("reviewThanks"))}catch(err){fail(err);e.target.disabled=false}}}
function wireReplies(root,after){root.querySelectorAll("[data-rrep]").forEach(btn=>btn.onclick=()=>{const id=btn.dataset.rrep;const cur=btn.closest(".rev")?.querySelector(".rv-r span")?.textContent||"";
  sheetOpen(`<h3 style="margin-top:0">${esc(t("replyL"))}</h3><p class="tag">${esc(t("replyHint"))}</p><textarea id="rrT" maxlength="1000" aria-label="${esc(t("replyL"))}"></textarea><div class="row"><button type="button" class="btn alt" id="rrNo">${esc(t("close"))}</button><button type="button" class="btn acc" id="rrGo">${esc(t("send"))}</button></div>`);
  $("#rrT").value=cur;$("#rrNo").onclick=closeM;
  $("#rrGo").onclick=async e=>{e.target.disabled=true;try{await q(sb.rpc("reply_review",{p_id:id,p_text:$("#rrT").value.trim()}));closeM();toast(t("saved"));after&&after()}catch(err){fail(err);e.target.disabled=false}}})}
// ---------- Notifications (bell) ----------
function notifInfo(n){const d=n.data||{};const at=d.at?when(d.at):"";const other=isTutor()?(d.student||""):(d.tutor||"");
  const R={booked:[ic("calendar"),"nBooked",{n:d.student,at},"#bookings"],cancelled:[ic("x"),"nCancelled",{n:other,at},"#bookings"],moved:[ic("repeat"),"nMoved",{n:other,at},"#bookings"],
    resched_ask:[ic("calendar"),"nReschedAsk",{n:d.tutor,at,to:d.new_at?when(d.new_at):""},"#bookings"],problem:[ic("alert"),"nProblem",{n:d.student,at},"#bookings"],
    review_ask:[ic("star"),"nReviewAsk",{n:d.tutor},"#bookings"],remind24:[ic("clock"),"nRemind24",{n:other,at},"#bookings"],remind1:[ic("clock"),"nRemind1",{n:other,at},"#bookings"],
    topup_ok:[ic("wallet"),"nTopOk",{x:money(d.amount)},"#wallet"],topup_no:[ic("wallet"),"nTopNo",{x:money(d.amount)},"#wallet"],wd_paid:[ic("cash"),"nWdPaid",{x:money(d.amount)},"#wallet"],wd_no:[ic("cash"),"nWdNo",{x:money(d.amount)},"#wallet"],
    approved:[ic("spark"),"nApproved",{},"#teach"],verified:[ic("checkCircle"),"nVerified",{},"#teach"],cert_no:[ic("certificate"),"nCertNo",{x:""},"#teach"],tutor_no:[ic("user"),"nTutorNo",{},"#teach"],test:[ic("bell"),"nTest",{},"#account"],support:[ic("chat"),"nSupport",{n:d.name,p:d.preview},"#support/"+(d.thread||"")],support_reply:[ic("chat"),"nSupportReply",{p:d.preview},"#contact"],upd_ok:[ic("checkCircle"),"nUpdOk",{},"#teach"],upd_no:[ic("pen"),"nUpdNo",{},"#teach"],review:[ic("star"),"nReview",{n:d.student,r:d.rating},"#insights"]}[n.kind]||[ic("bell"),"nOther",{},"#"+home()];
  let s=t(R[1]);Object.entries(R[2]).forEach(([k,v])=>{s=s.split("{"+k+"}").join(v==null?"":String(v))});if(d.note&&["topup_no","wd_no","tutor_no","upd_no","cert_no"].includes(n.kind))s+=" — "+t("reasonL")+": "+d.note;if(n.kind==="booked"&&d.trial)s+=" · "+t("trialL");
  return {ic:R[0],txt:s,href:R[3]}}
async function openNotifs(){const list=S.notifs||[];
  sheetOpen(`<div class="row" style="margin:0 0 6px"><h3 style="margin:0">${esc(t("notifsH"))}</h3><button type="button" class="btn alt sm" id="nfClose">${esc(t("close"))}</button></div>
    <div class="nlist">${list.length?list.map(n=>{const i=notifInfo(n);return `<a class="nitem${n.read_at?"":" unread"}" href="${esc(i.href)}" data-k="${esc(n.kind)}" data-tid="${esc(n.data?.tutor_id||"")}"><span class="ni" aria-hidden="true">${i.ic}</span><span class="nb"><span>${esc(i.txt)}</span><small>${esc(when(n.created_at))}</small></span>${n.read_at?"":`<span class="ndot" title="${esc(t("unreadW"))}"></span>`}</a>`}).join(""):`<div class="empty" style="padding:18px">${esc(t("noNotifs"))}</div>`}</div>
    <p class="tag">${esc(t("notifsEmailHint"))} <a href="#account" id="nfAcc">${esc(t("account"))}</a></p>`);
  $("#nfClose").onclick=closeM;$("#nfAcc").onclick=closeM;
  $("#sheet").querySelectorAll(".nitem").forEach(a=>a.onclick=e=>{if(a.dataset.k==="review_ask"&&a.dataset.tid&&isStudent()){e.preventDefault();openReview(a.dataset.tid);return}if(a.dataset.k==="support_reply"){e.preventDefault();closeM();supToggle(true);return}if(a.getAttribute("href")===location.hash)closeM()});
  if(list.some(n=>!n.read_at)){try{await sb.rpc("mark_notifications_read");const now=new Date().toISOString();list.forEach(n=>{if(!n.read_at)n.read_at=now});chrome()}catch(e){}}}
let nfCh=null,nfChFor=null;
function notifSubscribe(){const me=uid();if(nfChFor===me)return;try{if(nfCh)sb.removeChannel(nfCh)}catch(e){}nfCh=null;nfChFor=me;if(!me)return;
  try{nfCh=sb.channel("notif-"+me).on("postgres_changes",{event:"INSERT",schema:"public",table:"notifications",filter:"user_id=eq."+me},p=>onNotif(p.new)).subscribe()}catch(e){nfCh=null}}
function onNotif(row){if(!row||row.user_id!==uid()||(S.notifs||[]).some(n=>n.id===row.id))return;S.notifs=[row,...(S.notifs||[])].slice(0,40);chrome();const i=notifInfo(row);toast(i.txt)}
async function pollNotifs(){if(!uid()||document.hidden)return;
  try{const l=await q(sb.from("notifications").select("id,kind,data,read_at,created_at").eq("user_id",uid()).order("created_at",{ascending:false}).limit(40));
    const had=new Set((S.notifs||[]).map(n=>n.id));const fresh=l.filter(n=>!had.has(n.id)&&!n.read_at);S.notifs=l;chrome();if(fresh.length){const i=notifInfo(fresh[0]);toast(i.txt)}}catch(e){}}

// week-by-week calendar of a teacher's free start times, in the viewer's time zone
async function weekCal(box,x,dur,onPick){let busy=[];
  try{const {data}=await sb.rpc("tutor_busy",{p_tutor:x.id});busy=(data||[]).map(r=>[Date.parse(r.starts),Date.parse(r.starts)+((+r.mins||50)+10)*60000])}catch(e){}
  const loc=LOC[lang];const now=Date.now();
  const all=[];(x.slots||[]).forEach(sl=>slotDates(sl,5,3600e3,x.days_off||[]).forEach(o=>{const a=o.at,b=a+(dur+10)*60000;if(!busy.some(([s2,e])=>a<e&&b>s2))all.push({sl,date:o.date,at:a})}));
  all.sort((a,b)=>a.at-b.at);
  const dayKey=ms=>ymdL(new Date(ms));let wk=0,sel=null;
  const start0=new Date();start0.setHours(0,0,0,0);
  const draw=()=>{const ws=new Date(+start0+wk*7*864e5);const days=[...Array(7)].map((_,i)=>new Date(+ws+i*864e5));
    const by={};all.forEach(o=>{(by[dayKey(o.at)]=by[dayKey(o.at)]||[]).push(o)});
    const total=days.reduce((n,d)=>n+((by[ymdL(d)]||[]).length),0);
    box.innerHTML=`<div class="wk-h"><button type="button" class="iconb" id="wkP" ${wk?"":"disabled"} aria-label="${esc(t("prevWeek"))}">‹</button><b>${esc(days[0].toLocaleDateString(loc,{day:"numeric",month:"short"}))} – ${esc(days[6].toLocaleDateString(loc,{day:"numeric",month:"short"}))}</b><button type="button" class="iconb" id="wkN" ${wk<3?"":"disabled"} aria-label="${esc(t("nextWeek"))}">›</button></div>
      <div class="wk-g">${days.map(d=>{const list=by[ymdL(d)]||[];return `<div class="wk-d${ymdL(d)===ymdL(new Date())?" today":""}"><div class="wk-dh"><small>${esc(d.toLocaleDateString(loc,{weekday:"short"}))}</small><b>${esc(d.toLocaleDateString(loc,{day:"numeric"}))}</b></div>
        ${list.length?list.map(o=>`<button type="button" class="wk-t${sel&&sel.at===o.at?" on":""}" data-at="${o.at}">${esc(hm(o.at))}</button>`).join(""):`<span class="wk-none">—</span>`}</div>`}).join("")}</div>
      ${total?"":`<p class="tag" style="text-align:center">${esc(t(all.length?"noTimesWeek":"noTimesAll"))}</p>`}`;
    box.querySelector("#wkP").onclick=()=>{wk=Math.max(0,wk-1);draw()};box.querySelector("#wkN").onclick=()=>{wk=Math.min(3,wk+1);draw()};
    box.querySelectorAll("[data-at]").forEach(b=>b.onclick=()=>{sel=all.find(o=>o.at===+b.dataset.at);draw();onPick(sel.sl,sel.date,sel.at)})};
  // open on the first week that has free times
  const firstAt=all[0]?.at;if(firstAt)wk=Math.min(3,Math.max(0,Math.floor((firstAt-+start0)/(7*864e5))));
  draw();
}

// ---------- Lessons ----------
const pill=s=>`<span class="pill p-${{waiting:"wait",confirmed:"ok",paid:"paid",completed:"ok",cancelled:"no"}[s]||"wait"}">${esc(t("st_"+s))}</span>`;
const HOLD=()=>Number(S.settings?.payout_hold_hours||S.pub?.payout_hold_hours||1);
// "45 min" / "1 h 10 min" left until the teacher is paid (counted from the END of the lesson)
const leftTxt=ms=>{const m=Math.max(1,Math.ceil(ms/60000));const h=Math.floor(m/60),r=m%60;return h?(nf(h)+" "+t("hrShort")+(r?" "+nf(r)+" "+t("minShort"):"")):nf(m)+" "+t("minShort")};
function lessonActions(b,asTutor){const now=Date.now(),at=Date.parse(b.lesson_at||0),acts=[],notes=[];
  if(!b.lesson_at||b.status!=="paid")return {acts,notes};
  const started=now>=at,payAt=at+(+b.duration_min||50)*60e3+HOLD()*3600e3,inHold=started&&now<payAt;
  if(b.resched_at){const nt=esc(when(b.resched_at));
    if(asTutor){notes.push(`<div class="notice wait">${ii("hourglass")}${esc(t("rsWaitT"))} <b>${nt}</b><div><button class="btn alt sm" data-rsx="${esc(b.id)}">${esc(t("rsWithdraw"))}</button></div></div>`)}
    else notes.push(`<div class="notice wait"><b>${ii("calendar")}${esc(t("rsAskS"))}</b>${nt}<div class="row" style="justify-content:flex-start;margin-top:6px"><button class="btn sm" data-rsy="${esc(b.id)}">${esc(t("accept"))}</button><button class="btn alt sm" data-rsn="${esc(b.id)}">${esc(t("decline"))}</button></div><div class="tag">${esc(t("rsFreeCancel"))}</div></div>`)}
  if(b.problem_status==="open"){notes.push(`<div class="notice no"><b>${ii("alert")}${esc(t("pbOpenH"))}</b>${esc(t(asTutor?"pbOpenT":"pbOpenS"))}${b.problem_text?`<div class="tag">“${esc(b.problem_text)}”</div>`:""}${asTutor?`<div class="row" style="justify-content:flex-start;margin-top:6px"><button class="btn alt sm" data-pbr="${esc(b.id)}">${esc(t(b.problem_reply?"pbEditReply":"pbReply"))}</button></div>`:""}</div>`)}
  else if(inHold){notes.push(`<div class="tag">${ii("card")}${esc(t(asTutor?"holdT":"holdS").replace("{x}",leftTxt(payAt-now)))}</div>`);
    if(!asTutor)acts.push(`<button class="btn alt sm" data-pb="${esc(b.id)}">${ii("alert")}${esc(t("pbBtn"))}</button>`)}
  if(!started){
    if(!asTutor&&at-now>=24*3600e3&&(b.resched_count||0)<3&&!b.resched_at)acts.push(`<button class="btn alt sm" data-rs="${esc(b.id)}">${ii("calendar")}${esc(t("rsBtn"))}</button>`);
    if(asTutor&&!b.resched_at)acts.push(`<button class="btn alt sm" data-rsp="${esc(b.id)}">${ii("calendar")}${esc(t("rsPropose"))}</button>`);
    acts.push(`<button class="btn alt sm" data-cx="${esc(b.id)}">${ii("x")}${esc(t("cxBtn"))}</button>`)}
  return {acts,notes}}
const trialTag=b=>b.kind==="trial"?`<span class="trialtag${b.free_trial?" free":""}">${ii("gift")}${esc(t(b.free_trial?"freeTrialL":"trialL"))} · ${esc(nf(b.duration_min||25))} ${esc(t("minShort"))}</span>`:"";
const lessonEnded=b=>(b.status==="paid"||b.status==="completed")&&b.lesson_at&&Date.parse(b.lesson_at)+(+b.duration_min||50)*60000<=Date.now();
const latestEnded=b=>!(S.bookings||[]).some(o=>o!==b&&o.student_id===b.student_id&&o.tutor_id===b.tutor_id&&lessonEnded(o)&&Date.parse(o.lesson_at)>Date.parse(b.lesson_at));
function bookingItem(b,asTutor){
  const other=asTutor?(t("student")+": "+(b.student_name||"")):(t("with")+" "+(b.tutors?.name||""));
  const acts=[];
  const w=lessonWin(b);let winNote="";
  if(b.status==="paid"||b.status==="completed"){
    if(w&&(w.phase==="soon"||w.phase==="live"||w.phase==="after"))acts.push(`<a class="btn sm joinb" style="text-decoration:none" href="#class/${esc(b.id)}">${ii("video")}${esc(t("join"))}</a>`);
    else if(w&&w.phase==="early"&&b.status==="paid")winNote=t("opensAt")+" "+hm(w.open);
    if(w&&w.test)winNote=t("testBanner");
    else if(w&&w.phase==="closed"&&b.status==="paid")winNote=t("winClosed")}
  if((isStudent()||isTutor())&&b.status!=="cancelled")acts.push(`<a class="btn alt sm" style="text-decoration:none;display:inline-flex;align-items:center" href="#messages/${esc(asTutor?b.student_id:b.tutor_id)}">${ii("chat")}${esc(t(asTutor?"msgStudent":"msgTeacher"))}</a>`);
  const la=lessonActions(b,asTutor);acts.push(...la.acts);
  if(!asTutor&&isStudent()&&lessonEnded(b)&&latestEnded(b))acts.push(`<button class="btn alt sm" data-rev="${esc(b.tutor_id)}">${S.myRevs[b.tutor_id]?ii("pen")+esc(t("editReviewB")):ii("star")+esc(t("rateB"))}</button>`);
  if(b.status==="paid"&&https(b.meet_link))acts.push(`<a class="btn alt sm" style="text-decoration:none;display:inline-flex;align-items:center" href="${esc(b.meet_link)}" target="_blank" rel="noopener">${esc(t("meetL"))}</a>`);
  return `<div class="item"><div class="row" style="margin:0"><b>${b.lesson_at?esc(when(b.lesson_at)):esc(slotName(b.slot))} · ${esc(other)}${asTutor?stuFlag(b.student_id):""}</b>${pill(b.status)}</div>
  ${b.note?`<div class="tag">${esc(b.note)}</div>`:""}${b.amount_egp?`<div class="tag">${esc(money(b.amount_egp))}</div>`:""}${winNote?`<div class="tag">${ii("clock")}${esc(winNote)}</div>`:""}
  ${b.status==="cancelled"&&b.cancelled_by?`<div class="tag">${esc(t("cxBy_"+b.cancelled_by))}${b.refund_pct!=null?" · "+esc(t("refunded"))+" "+esc(nf(b.refund_pct))+"%":""}${b.cancel_reason?" — "+esc(b.cancel_reason):""}</div>`:""}
  ${b.problem_status&&b.problem_status!=="open"?`<div class="tag">${ii("scale")}${esc(t("pbDone_"+b.problem_status))}${b.problem_note?" — "+esc(b.problem_note):""}</div>`:""}
  ${b.package_id?`<div><span class="trialtag pkgtag">${ii("pkg")}${esc(t("pkgLesson"))}</span></div>`:""}
  ${b.kind==="trial"?`<div>${trialTag(b)}${asTutor?` <span class="tag">${esc(t(b.free_trial?"freeTrialTutorNote":"trialTutorNote"))}</span>`:""}</div>`:""}
  ${la.notes.join("")}
  ${acts.length?`<div class="row" style="justify-content:flex-start">${acts.join("")}</div>`:""}</div>`;
}
// lesson action dialogs (cancel, reschedule, report a problem)
function bkById(id){return (S.bookings||[]).find(b=>b.id===id)}
function sheetOpen(html){$("#sheet").innerHTML=html;$("#modal").classList.add("on")}
async function afterAction(msg){closeM();toast(msg);await refresh()}
function slotPicker(tutorSlots,minAhead,onPick){const box=document.createElement("div");
  box.innerHTML=`${tzNote()}<label>${esc(t("times"))}</label><div class="slots" id="spS">${(tutorSlots||[]).map(s=>`<button type="button" class="chip" data-s="${esc(s)}">${esc(localSlot(s))}</button>`).join("")||`<span class="tag">${esc(t("noSlots"))}</span>`}</div><div id="spD"></div>`;
  let sel=null,dt=null;
  box.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{sel=b.dataset.s;dt=null;onPick(null,null);box.querySelectorAll("[data-s]").forEach(o=>o.classList.toggle("on",o===b));
    const ds=slotDates(sel,4,minAhead);box.querySelector("#spD").innerHTML=`<label>${esc(t("dates"))}</label><div class="slots">${ds.map(d=>`<button type="button" class="chip" data-d="${d.date}">${esc(when(new Date(d.at)))}</button>`).join("")||`<span class="tag">${esc(t("noDates"))}</span>`}</div>`;
    box.querySelectorAll("[data-d]").forEach(c=>c.onclick=()=>{dt=c.dataset.d;box.querySelectorAll("[data-d]").forEach(o=>o.classList.toggle("on",o===c));onPick(sel,dt)})});
  return box}
function wireLessonActions(root){
  root.querySelectorAll("[data-cx]").forEach(btn=>btn.onclick=()=>{const b=bkById(btn.dataset.cx);if(!b)return;const asT=b.tutor_id===uid();
    const hrs=(Date.parse(b.lesson_at)-Date.now())/3600e3;const full=asT||hrs>=24||(b.resched_at&&b.resched_by===b.tutor_id);
    const back=Number(b.amount_egp||0)*(full?1:.5);
    sheetOpen(`<h3 style="margin-top:0">${esc(t("cxH"))}</h3><p>${esc(when(b.lesson_at))} · ${esc(asT?b.student_name||"":b.tutors?.name||"")}</p>
      <div class="notice ${full?"ok":"wait"}">${asT?esc(t(b.package_id?"cxTutorPkg":"cxTutor")):full?esc(b.package_id?t("cxPkg"):t("cxFull").replace("{x}",money(back))):esc(t("cxHalf").replace("{x}",money(back)))}</div>
      <div><label for="cxR">${esc(t("cxReason"))}</label><textarea id="cxR" maxlength="300"></textarea></div>
      <div class="row"><button type="button" class="btn alt" id="cxNo">${esc(t("keepL"))}</button><button type="button" class="btn acc" id="cxYes">${esc(t("cxConfirm"))}</button></div><p class="tag"><a href="#refunds" id="cxPol">${esc(t("seePolicy"))}</a></p>`);
    $("#cxNo").onclick=closeM;$("#cxPol").onclick=closeM;
    $("#cxYes").onclick=async e=>{e.target.disabled=true;try{const r=await q(sb.rpc("cancel_booking",{p_id:b.id,p_reason:$("#cxR").value.trim()}));afterAction(t("cxDone").replace("{p}",nf(r?.refund_pct??100)))}catch(err){fail(err);e.target.disabled=false}}});
  const pickDlg=(b,title,hint,rpc,okMsg,minAhead)=>{const tu=S.tutors.find(x=>x.id===b.tutor_id)||(b.tutor_id===uid()?S.me:null);
    sheetOpen(`<h3 style="margin-top:0">${esc(title)}</h3><p class="tag">${esc(hint)}</p><div id="pkBox"></div><div class="row"><button type="button" class="btn alt" id="pkNo">${esc(t("close"))}</button><button type="button" class="btn acc" id="pkYes" disabled>${esc(t("confirmL"))}</button></div>`);
    let sl=null,dt=null;$("#pkBox").appendChild(slotPicker(tu?.slots||[],minAhead,(a,c)=>{sl=a;dt=c;$("#pkYes").disabled=!(a&&c)}));
    $("#pkNo").onclick=closeM;$("#pkYes").onclick=async e=>{e.target.disabled=true;try{await q(sb.rpc(rpc,{p_id:b.id,p_slot:sl,p_date:dt}));afterAction(okMsg)}catch(err){fail(err);e.target.disabled=false}}};
  root.querySelectorAll("[data-rev]").forEach(btn=>btn.onclick=()=>openReview(btn.dataset.rev));
  root.querySelectorAll("[data-rs]").forEach(btn=>btn.onclick=()=>{const b=bkById(btn.dataset.rs);if(b)pickDlg(b,t("rsH"),t("rsHint"),"reschedule_booking",t("rsDone"),2*3600e3)});
  root.querySelectorAll("[data-rsp]").forEach(btn=>btn.onclick=()=>{const b=bkById(btn.dataset.rsp);if(b)pickDlg(b,t("rsPropose"),t("rsProposeHint"),"propose_reschedule",t("rsSent"),2*3600e3)});
  const respond=(sel,acc,msg)=>root.querySelectorAll(sel).forEach(btn=>btn.onclick=async()=>{btn.disabled=true;try{await q(sb.rpc("respond_reschedule",{p_id:btn.getAttribute(sel.slice(1,-1)),p_accept:acc}));toast(t(msg));await refresh()}catch(err){fail(err);btn.disabled=false}});
  respond("[data-rsy]",true,"rsAccepted");respond("[data-rsn]",false,"rsDeclined");respond("[data-rsx]",false,"rsWithdrawn");
  root.querySelectorAll("[data-pb]").forEach(btn=>btn.onclick=()=>{const b=bkById(btn.dataset.pb);if(!b)return;
    sheetOpen(`<h3 style="margin-top:0">${esc(t("pbH"))}</h3><p class="tag">${esc(t("pbHint"))}</p>
      <div class="chips" id="pbK" style="margin:8px 0">${["teacher_absent","tech","short","other"].map(k=>`<button type="button" class="chip" data-k="${k}">${esc(t("pbk_"+k))}</button>`).join("")}</div>
      <div><label for="pbT">${esc(t("pbWhat"))}</label><textarea id="pbT" maxlength="1000"></textarea></div>
      <div class="row"><button type="button" class="btn alt" id="pbNo">${esc(t("close"))}</button><button type="button" class="btn acc" id="pbYes" disabled>${esc(t("pbSend"))}</button></div>`);
    let k=null;$("#pbK").querySelectorAll("[data-k]").forEach(c=>c.onclick=()=>{k=c.dataset.k;$("#pbK").querySelectorAll("[data-k]").forEach(o=>o.classList.toggle("on",o===c));$("#pbYes").disabled=false});
    $("#pbNo").onclick=closeM;$("#pbYes").onclick=async e=>{e.target.disabled=true;try{await q(sb.rpc("report_problem",{p_id:b.id,p_kind:k,p_text:$("#pbT").value.trim()}));
      fnCall("attendance",{booking_id:b.id}).catch(()=>{});afterAction(t("pbSent"))}catch(err){fail(err);e.target.disabled=false}}});
  root.querySelectorAll("[data-pbr]").forEach(btn=>btn.onclick=()=>{const b=bkById(btn.dataset.pbr);if(!b)return;
    sheetOpen(`<h3 style="margin-top:0">${esc(t("pbReply"))}</h3><p class="tag">${esc(t("pbReplyHint"))}</p><textarea id="prT" maxlength="1000"></textarea><div class="row"><button type="button" class="btn alt" id="prNo">${esc(t("close"))}</button><button type="button" class="btn acc" id="prYes">${esc(t("send"))}</button></div>`);
    $("#prT").value=b.problem_reply||"";$("#prNo").onclick=closeM;
    $("#prYes").onclick=async e=>{e.target.disabled=true;try{await q(sb.rpc("reply_problem",{p_id:b.id,p_text:$("#prT").value.trim()}));afterAction(t("saved"))}catch(err){fail(err);e.target.disabled=false}}});
}
function renderBookings(){
  if(!uid()){location.hash="login";return}
  if(isAdmin()){location.hash="admin";return}
  const list=isTutor()?S.bookings.filter(b=>b.tutor_id===uid()):S.bookings.filter(b=>b.student_id===uid());
  if(isTutor())loadStuCountries(list.map(b=>b.student_id)).then(ch=>{if(ch&&view()==="bookings"&&Object.values(S.sc).some(Boolean))renderBookings()});
  const order=b=>({paid:0,waiting:1,confirmed:1,completed:2,cancelled:3}[b.status]??4);
  list.sort((a,b)=>order(a)-order(b)||(order(a)===0?String(a.lesson_at).localeCompare(String(b.lesson_at)):String(b.lesson_at).localeCompare(String(a.lesson_at))));
  const nDone=list.filter(b=>b.status==="completed").length,nUp=list.filter(b=>b.status==="paid").length;
  const stats=isTutor()?`<div class="stats" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="stat"><b>${esc(String(Math.max(nDone,doneN(uid()))))}</b>${esc(t("lessonsDoneT"))}</div><div class="stat"><b>${nUp}</b>${esc(t("upcomingL"))}</div></div>`:
    `<div class="stats" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="stat"><b>${nDone}</b>${esc(t("lessonsDoneS"))}</div><div class="stat"><b>${nUp}</b>${esc(t("upcomingL"))}</div></div>`;
  let bv="cal";try{bv=localStorage.getItem("darsak-bv")||"cal"}catch(e){}
  setTimeout(()=>pushNag(),30);
  $("#app").innerHTML=`<section class="band"><div class="wrap">${stats}<div id="pushNag"></div><div class="row" style="margin:0 0 12px"><h2 style="margin:0">${esc(isTutor()?t("incoming"):t("myH"))}</h2>
    <div class="chips" id="bview"><button class="chip ${bv==="cal"?"on":""}" data-bv="cal">${ii("calendar")}${esc(t("calendar"))}</button><button class="chip ${bv==="list"?"on":""}" data-bv="list">${ii("list")}${esc(t("listV"))}</button></div></div>
    <div id="bbody"></div></div></section>`;
  const body=$("#bbody");
  if(bv==="cal")renderCal(body,list);
  else body.innerHTML=`<div class="list">${list.length?paged("bk",list,b=>bookingItem(b,isTutor())):`<div class="empty">${esc(t("noBk"))}</div>`}</div>`;
  body.insertAdjacentHTML("afterbegin",tzNote());wireLessonActions(body);
  $("#bview").querySelectorAll("[data-bv]").forEach(b=>b.onclick=()=>{try{localStorage.setItem("darsak-bv",b.dataset.bv)}catch(e){};renderBookings()});
}

// ---------- Calendar (student + teacher) ----------
let calM=null,calSel=null;
const ymdL=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
function renderCal(box,list){
  const now=new Date();if(!calM)calM=new Date(now.getFullYear(),now.getMonth(),1);
  const loc=LOC[lang];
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
  wireLessonActions(box);
  box.querySelectorAll("[data-day]").forEach(c=>c.onclick=()=>{calSel=c.dataset.day;const d=new Date(calSel+"T12:00:00");if(d.getMonth()!==calM.getMonth())calM=new Date(d.getFullYear(),d.getMonth(),1);re()});
}

// ---------- Wallet (student top-ups / teacher earnings) ----------
const txList=(rows=S.tx)=>rows.length?paged("tx",rows,x=>`<div class="row" style="margin:0;padding:8px 0;border-bottom:1px solid var(--line)"><span>${esc(t("k_"+x.kind))} <span class="tag">${esc(when(x.created_at))}</span></span><b dir="ltr" style="color:${x.amount>0?"var(--ok)":"var(--bad)"}">${x.amount>0?"+":""}${esc(money(x.amount))}</b></div>`):`<div class="empty">${esc(t("noHist"))}</div>`;
const PAYF={instapay:[["instapay_handle","ipHandle"],["instapay_phone","ipPhone"],["instapay_name","accName"]],
  wallet:[["wallet_provider","wProvider"],["wallet_number","wNumber"],["wallet_name","accName"]],
  bank:[["bank_name","bankName"],["bank_holder","bankHolder"],["bank_account","bankAcc"],["bank_iban","iban"],["bank_swift","swift"],["bank_branch","branch"],["bank_note","bankNote"]]};
const mName=m=>t(m==="wallet"?"mWallet":m);
const PAYICON={instapay:ii("zap"),wallet:ii("phone"),bank:ii("bank")};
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
    <div class="stats" style="grid-template-columns:1fr"><div class="stat"><b>${esc(money(S.balance))}</b>${esc(t("bal"))}${approx(S.balance)?`<small class="tag" style="display:block">${esc(approx(S.balance))}</small>`:""}</div></div>
    ${promoBoxHtml()}
    ${(()=>{const pk=(S.packages||[]).filter(p=>p.student_id===uid());return `<h2>${esc(t("myPkgs"))}</h2><div class="list" style="margin-bottom:26px">${pk.length?pk.map(pkgItem).join(""):`<div class="empty" style="padding:16px">${esc(t("noPkgs"))}</div>`}</div>`})()}
    <h2>${esc(t("topH"))}</h2>
    <form class="f" id="topf">
      <ol class="steps"><li>${esc(t("step1"))}</li><li>${esc(t("step2"))}</li><li>${esc(t("step3"))}</li></ol>
      <div><label>${esc(t("method"))}</label><div class="chips" id="pms"></div></div>
      <div id="payto"></div>
      <div class="two"><div><label for="tamt">${esc(t("amount"))}</label><input id="tamt" type="number" min="1" max="100000" step="1" required dir="ltr"></div>
      <div><label for="tref">${esc(t("ref"))}</label><input id="tref" required maxlength="120" dir="ltr" placeholder="${esc(t("refPh"))}"></div></div>
      <div><label>${esc(t("rcptL"))} <span class="req">*</span></label><div class="rcptbox" id="rcptBox"><label class="rcptpick" for="rcptF">${ic("upload")}<span><b>${esc(t("rcptPick"))}</b><small>${esc(t("rcptHelp"))}</small></span></label><input type="file" id="rcptF" accept="image/jpeg,image/png,image/webp,application/pdf" hidden></div></div>
      <div><button class="btn acc" id="tsend">${esc(t("sendReq"))}</button></div></form>
    <h3 style="margin-top:28px">${esc(t("myReqs"))}</h3><div class="list">${S.topups.length?paged("myTop",S.topups,x=>`<div class="item"><div class="row" style="margin:0"><b>${esc(money(x.amount))} · ${esc(mName(x.method))}</b><span class="pill ${x.status==="approved"?"p-ok":x.status==="pending"?"p-wait":"p-no"}">${esc(t("ts_"+x.status))}</span></div><div class="tag">${esc(when(x.created_at))} · ${esc(x.reference)}${x.receipt_path?` · <button type="button" class="linkb" data-rcpt="${esc(x.receipt_path)}">${esc(t("rcptView"))}</button>`:""}</div>${x.status==="rejected"&&x.note?`<div class="tag reason">${esc(t("reasonL"))}: ${esc(x.note)}</div>`:""}</div>`):`<div class="empty">${esc(t("noHist"))}</div>`}</div>
    <h3 style="margin-top:28px">${esc(t("history"))}</h3><div>${txList()}</div></div></section>`;
    $("#app").querySelectorAll("[data-rcpt]").forEach(b=>b.onclick=()=>openPrivate("receipts",b.dataset.rcpt));
    let rcpt=null;const showR=()=>{const bx=$("#rcptBox");const lbl=bx.querySelector(".rcptpick");bx.querySelector(".rcptprev")?.remove();if(!rcpt){lbl.hidden=false;return}lbl.hidden=true;
      const prev=document.createElement("div");prev.className="rcptprev";const isImg=rcpt.type.startsWith("image/");const u=isImg?URL.createObjectURL(rcpt):"";
      prev.innerHTML=`${isImg?`<img src="${u}" alt="">`:`<span class="fileic">${ic("file")}</span>`}<span><b>${esc(rcpt.name||"")}</b><small>${esc(fileSize?fileSize(rcpt.size):"")}</small></span><button type="button" class="btn alt sm" id="rcptX">${esc(t("removeL"))}</button>`;bx.appendChild(prev);
      $("#rcptX").onclick=()=>{rcpt=null;showR()}};
    $("#rcptF").onchange=e=>{const f=e.target.files[0];e.target.value="";if(!f)return;if(!FILE_OK.includes(f.type))return toast(t("rcptType"));if(f.size>10*1024*1024)return toast(t("fileBig"));rcpt=f;showR()};
    wirePromoBox();
    const pi=payInfo();const ms=["instapay","wallet","bank"].filter(x=>hasPay(pi,x));let m=ms[0]||null;
    $("#pms").innerHTML=ms.map(x=>`<button type="button" class="chip${x===m?" on":""}" data-m="${x}">${PAYICON[x]} ${esc(mName(x))}</button>`).join("");
    const showTo=()=>{const box=$("#payto");if(!m){box.innerHTML=`<div class="item err">${esc(t("noPayInfo"))}</div>`;$("#tsend").disabled=true;return}
      const c=payCard(pi,m);box.innerHTML=`<div class="tag" style="margin-bottom:6px">${esc(t("payTo"))}</div>`+c.html;
      box.querySelectorAll("[data-cp]").forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(c.vals[+b.dataset.cp]);toast(t("copied"))}catch(e){}})};
    showTo();
    $("#pms").querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{m=b.dataset.m;$("#pms").querySelectorAll("[data-m]").forEach(o=>o.classList.toggle("on",o===b));showTo()});
    $("#app").querySelectorAll("[data-pkx]").forEach(b=>b.onclick=async()=>{b.disabled=true;let qt;try{qt=await q(sb.rpc("package_refund_quote",{p_id:b.dataset.pkx}))}catch(err){b.disabled=false;return fail(err)}b.disabled=false;
      // show exactly what comes back: used lessons lose the package discount
      sheetOpen(`<h3 style="margin-top:0">${esc(t("pkgStopH"))}</h3><div class="list">
        <div class="item"><div class="row"><span>${esc(t("pkgLeftVal").replace("{n}",nf(qt.left)))}</span><b dir="ltr">${esc(money(qt.value_left))}</b></div></div>
        ${+qt.fee>0?`<div class="item"><div class="row"><span>${esc(t("pkgFeeL").replace("{n}",nf(qt.used)).replace("{f}",money(qt.full)).replace("{u}",money(qt.unit)))}</span><b dir="ltr" style="color:var(--bad)">−${esc(money(qt.fee))}</b></div></div>`:""}
        <div class="item"><div class="row"><b>${esc(t("pkgBackL"))}</b><b dir="ltr" style="color:var(--ok);font-size:18px">${esc(money(qt.back))}</b></div></div></div>
        ${+qt.fee>0?`<p class="tag">${esc(t("pkgFeeWhy"))}</p>`:""}
        <div class="row" style="justify-content:flex-end;margin-top:12px"><button type="button" class="btn alt" id="pkN">${esc(t("keepL"))}</button><button type="button" class="btn" id="pkY">${esc(t("pkgStopGo"))}</button></div>`);
      $("#pkN").onclick=closeM;$("#pkY").onclick=async e=>{const y=e.currentTarget;y.disabled=true;try{const r=await q(sb.rpc("cancel_package",{p_id:b.dataset.pkx}));closeM();toast(t("pkgCancelled").replace("{x}",money(r)));await refresh()}catch(err){fail(err);y.disabled=false}}});
    $("#topf").onsubmit=async e=>{e.preventDefault();if(!m)return toast(t("noPayInfo"));const amt=+$("#tamt").value;
      if(!(amt>0))return toast(t("amtBad"));if($("#tref").value.trim().length<3)return toast(t("refBad"));
      if(!rcpt){$("#rcptBox").classList.add("need");$("#rcptBox").scrollIntoView({block:"center",behavior:"smooth"});return toast(t("rcptNeed"))}
      const btn=$("#tsend");btn.disabled=true;
      try{let f=rcpt;if(f.type.startsWith("image/")&&f.size>1.5*1024*1024){try{f=await shrinkImage(f)}catch(_){}}
        const ext=f.type==="application/pdf"?"pdf":f.type==="image/png"?"png":f.type==="image/webp"?"webp":"jpg";
        const path=`${uid()}/${crypto.randomUUID()}.${ext}`;const {error}=await sb.storage.from("receipts").upload(path,f,{contentType:f.type||"image/jpeg",upsert:false});if(error)throw error;
        await q(sb.rpc("request_topup",{p_amount:amt,p_method:m,p_reference:$("#tref").value.trim(),p_receipt:path}));toast(t("reqSent"));await refresh()}
      catch(err){fail(err);btn.disabled=false}};
    return;
  }
  // teacher
  const comm=Number(st.commission_pct||0);
  const upcoming=S.bookings.filter(b=>b.tutor_id===uid()&&b.status==="paid").reduce((s,b)=>s+Number(b.amount_egp||0)*(100-comm)/100,0);
  $("#app").innerHTML=`<section class="band"><div class="wrap">
  <div class="stats" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="stat"><b>${esc(money(S.balance))}</b>${esc(t("avail"))}</div><div class="stat"><b>${esc(money(upcoming))}</b>${esc(t("upcomingE"))}</div></div>
  <h2>${esc(t("wdH"))}</h2>
  <form class="f" id="wdf" novalidate>
    <div><label>${esc(t("wdHow"))}</label><div class="chips">${["instapay","wallet","bank"].map((x,i)=>`<button type="button" class="chip${i?"":" on"}" data-m="${x}">${PAYICON[x]} ${esc(mName(x))}</button>`).join("")}</div></div>
    <div class="paycard" id="wfields"></div>
    <div><label for="wamt">${esc(t("amount"))}</label><input id="wamt" type="number" min="1" step="1" required dir="ltr" style="max-width:220px"></div>
    ${S.balance>0?"":`<div class="notice wait" style="margin:0">${ii("info")}<b>${esc(t("wdNoBalH"))}</b><div>${esc(t("wdNoBal").replace("{h}",HOLD()))}</div></div>`}
    <div><button class="btn acc" id="wsend">${esc(t("wdSend"))}</button></div></form>
  <h3 style="margin-top:28px">${esc(t("myWds"))}</h3><div class="list">${S.wds.length?paged("myWd",S.wds,x=>`<div class="item"><div class="row" style="margin:0"><b>${esc(money(x.amount))} · ${esc(mName(x.method))}</b><span class="pill ${x.status==="paid"?"p-ok":x.status==="pending"?"p-wait":"p-no"}">${esc(t("ws_"+x.status))}</span></div><div class="tag">${esc(when(x.created_at))}</div>${x.status==="rejected"&&x.note?`<div class="tag reason">${esc(t("reasonL"))}: ${esc(x.note)}</div>`:""}<div class="tag" style="white-space:pre-line">${esc(x.details)}</div></div>`):`<div class="empty">${esc(t("noHist"))}</div>`}</div>
  <h3 style="margin-top:28px">${esc(t("earnFromH"))}</h3><p class="tag" style="margin-top:-4px">${esc(t("earnFromSub").replace("{c}",nf(comm)))}</p><div id="earnBox"></div>
  <h3 style="margin-top:28px">${esc(t("otherMovesH"))}</h3><div>${txList(S.tx.filter(x=>x.kind!=="lesson_earning"))}</div></div></section>`;
  drawEarnFrom($("#earnBox"),comm);
  // [key, label, required, type]
  const WF={instapay:[["handle","ipHandle",0],["phone","ipPhone",0,"tel"],["name","accName",1]],
    wallet:[["provider","wProvider",1,"sel"],["number","wNumber",1,"tel"],["name","accName",1]],
    bank:[["bank","bankName",1],["holder","bankHolder",1],["account","bankAccOrIban",1],["branch","branch",0]]};
  const saved=(S.profile?.payout&&typeof S.profile.payout==="object")?S.profile.payout:{};
  let m=saved.last&&WF[saved.last]?saved.last:"instapay";$("#wamt").value=S.balance>0?Math.floor(S.balance):"";
  const drawW=()=>{const sv=saved[m]||{};
    $("#wfields").innerHTML=`<div class="pc-h"><span>${PAYICON[m]}</span><b>${esc(mName(m))}</b></div><div class="two">`+WF[m].map(([k,l,r,ty])=>`<div><label for="w_${k}">${esc(t(l))}${r?"":` <small>(${esc(t("optional"))})</small>`}</label>${ty==="sel"?`<select id="w_${k}">${WALLETS.map(w=>`<option>${esc(w)}</option>`).join("")}</select>`:`<input id="w_${k}" ${r?"required":""} maxlength="80" dir="${k==="name"||k==="holder"||k==="bank"||k==="branch"?"auto":"ltr"}" ${ty==="tel"?'type="tel" inputmode="tel" data-cc':""}>`}</div>`).join("")+`</div>`;
    WF[m].forEach(([k])=>{const el=$("#w_"+k);if(sv[k])el.value=sv[k]})};
  drawW();
  $("#wdf").querySelectorAll("[data-m]").forEach(b=>{b.classList.toggle("on",b.dataset.m===m);b.onclick=()=>{m=b.dataset.m;$("#wdf").querySelectorAll("[data-m]").forEach(o=>o.classList.toggle("on",o===b));drawW()}});
  $("#wdf").onsubmit=async e=>{e.preventDefault();const btn=$("#wsend");
    const amt=+$("#wamt").value;
    if(!(S.balance>0))return toast(t("wdNoBalT"));
    if(!(amt>0))return toast(t("amtBad"));
    if(amt>S.balance+0.001)return toast(t("wdTooMuch").replace("{x}",money(S.balance)));
    const vals={};WF[m].forEach(([k])=>{vals[k]=$("#w_"+k).value.trim()});
    if(m==="instapay"&&!vals.handle&&!vals.phone){$("#w_handle").focus();return toast(t("ipNeedOne"))}
    const miss=WF[m].find(([k,,r])=>r&&!vals[k]);if(miss){$("#w_"+miss[0]).focus();return toast(t("fillField").replace("{f}",t(miss[1])))}
    const details=WF[m].filter(([k])=>vals[k]).map(([k,l])=>t(l)+": "+vals[k]).join("\n").slice(0,300);
    btn.disabled=true;
    try{await q(sb.rpc("request_withdrawal",{p_amount:+$("#wamt").value,p_method:m,p_details:details}));
      try{await q(sb.from("profiles").update({payout:{...saved,[m]:vals,last:m}}).eq("id",uid()))}catch(_){}
      toast(t("wdSent"));await refresh()}
    catch(err){fail(err);btn.disabled=false}};
}

// teacher: every amount that reached his balance, from whom and when
let EF={m:"all"};
const pkgStu=id=>{const p=(S.pkgs||S.packages||[]).find(z=>z.id===id);return p?(nm(p.student_id)||"—"):"—"};
function drawEarnFrom(box,comm){if(!box)return;
  const EK=["lesson_earning","package_earning","adjustment","withdrawal_reversal"];
  const rows=(S.earnTx||S.tx||[]).filter(x=>x.amount>0&&(x.kind==="lesson_earning"||x.kind==="package_fee"||x.kind==="adjustment"||x.kind==="withdrawal_reversal")).map(x=>{const b=(S.bookings||[]).find(z=>z.id===x.booking_id);return {x,b}});
  const months=[...new Set(rows.map(r=>String(r.x.created_at).slice(0,7)))];
  const list=rows.filter(r=>EF.m==="all"||String(r.x.created_at).slice(0,7)===EF.m);
  const tot=list.reduce((a,r)=>a+(+r.x.amount||0),0);
  const mLabel=ym=>{try{return new Date(ym+"-01T12:00:00").toLocaleDateString(LOC[lang],{month:"long",year:"numeric"})}catch(e){return ym}};
  const why=(x,b)=>!b?t("k_"+x.kind):b.status==="cancelled"?t("efLate"):b.problem_status==="split"?t("efSplit"):b.package_id?t("pkgLesson"):b.kind==="trial"?t("trialL"):t("efLesson");
  const row=({x,b})=>`<tr><td>${esc(day(x.created_at))}</td><td><b>${esc(b?(b.student_name||nm(b.student_id)||"—"):x.kind==="package_fee"?pkgStu(x.ref_id):"Darsak")}</b></td><td>${b&&b.lesson_at?esc(when(b.lesson_at)):"—"}<div class="tag">${esc(why(x,b))}</div></td><td dir="ltr">${b&&b.amount_egp?esc(money(b.amount_egp)):"—"}</td><td dir="ltr" class="tag">${b&&b.amount_egp?"−"+esc(money(Math.max(0,+b.amount_egp-(+x.amount)))):"—"}</td><td dir="ltr"><b style="color:var(--ok)">+${esc(money(x.amount))}</b></td></tr>`;
  box.innerHTML=`<div class="row" style="justify-content:flex-start;margin:0 0 10px"><select id="efm"><option value="all">${esc(t("allL"))}</option>${months.map(m=>`<option value="${m}"${EF.m===m?" selected":""}>${esc(mLabel(m))}</option>`).join("")}</select>
    <span class="tag"><b>${esc(nf(list.length))}</b> ${esc(t("efPayments"))} · <b>${esc(money(tot))}</b></span>${list.length?`<button type="button" class="btn alt sm" id="efCsv">${ic("download")}CSV</button>`:""}</div>
    ${list.length?(()=>{const pp=pageParts("ef",list);return pp.anchor+`<div class="tblwrap"><table class="tbl"><thead><tr><th>${esc(t("efDate"))}</th><th>${esc(t("efFrom"))}</th><th>${esc(t("efLessonCol"))}</th><th>${esc(t("efPrice"))}</th><th>${esc(t("efComm"))}</th><th>${esc(t("efYou"))}</th></tr></thead><tbody>${pp.rows.map(row).join("")}</tbody></table></div>`+pp.nav})():`<div class="empty">${esc(t("efNone"))}</div>`}`;
  PGR.ef=()=>drawEarnFrom(box,comm);
  $("#efm").onchange=e=>{EF.m=e.target.value;PG.ef=1;drawEarnFrom(box,comm)};
  const cb=$("#efCsv");if(cb)cb.onclick=()=>{const L=[[t("efDate"),t("efFrom"),t("efLessonCol"),t("efPrice"),t("efComm"),t("efYou")]].concat(list.map(({x,b})=>[day(x.created_at),b?(b.student_name||""):"Darsak",b&&b.lesson_at?when(b.lesson_at):"",b?b.amount_egp:"",b?Math.max(0,+b.amount_egp-(+x.amount)):"",x.amount]));
    const csv="\ufeff"+L.map(r=>r.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="darsak-earnings.csv";a.click()};
}

// ---------- Classroom: Daily video + shared whiteboard ----------
let board=null; // active board state
let lessonTick=null,warned5=false;
function stopTimer(){if(lessonTick){clearInterval(lessonTick);lessonTick=null}}
function startTimer(bk){stopTimer();warned5=false;
  const tick=()=>{const el=$("#ltimer");const w=lessonWin(bk);if(!el||!w||view()!=="class"){stopTimer();return}
    let txt,cls="";
    if(w.phase==="soon"){txt=t("startsIn")+" "+mmss(w.st-w.now);cls="soon"}
    else if(w.phase==="live"){const left=w.end-w.now;txt=t("timeLeft")+" "+mmss(left)+" / "+(+bk.duration_min||LESSON_MIN)+":00";cls=left<=5*60000?"warn":"live";
      if(left<=5*60000&&!warned5){warned5=true;toast(t("fiveLeft"))}}
    else if(w.phase==="after"){txt=t("ended")+" · "+t("closesIn")+" "+mmss(w.close-w.now);cls="after"}
    else{stopTimer();leaveBoard();toast(t("winClosed"));location.hash="bookings";return}
    el.textContent=txt;el.className="ltimer "+cls};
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
    <div class="ct-r"><div class="seg" id="lay" role="group" aria-label="${esc(t("layL"))}"><button type="button" data-lay="video">${ic("video")}<span>${esc(t("layVideo"))}</span></button><button type="button" data-lay="board">${ic("board")}<span>${esc(t("layBoard"))}</span></button><button type="button" data-lay="both">${ic("both")}<span>${esc(t("layBoth"))}</span></button></div>
    <button type="button" class="tool" id="fsBtn" title="${esc(t("fsOn"))}" aria-label="${esc(t("fsOn"))}">${ic("full")}</button>
    <a class="btn acc sm leavebtn" href="#bookings">${ic("leave","flip")}<span>${esc(t("leave"))}</span></a></div></div>
  <div class="cgrid" id="cgrid">
    <div id="room"><div class="spin">${esc(t("loadingClass"))}</div></div>
    <div class="bwrap">
      <div class="btools" id="btools">
        <div class="tg" role="group" aria-label="${esc(t("tgTools"))}">${[["pan","hand",t("tPan")],["pen","pen",t("tPen")],["hl","marker",t("tHl")],["line","line",t("tLine")],["rect","rect",t("tRect")],["erase","eraser",t("tErase")]].map(([k,i,l])=>`<button class="tool" data-tool="${k}" title="${esc(l)}" aria-label="${esc(l)}">${ic(i)}</button>`).join("")}</div>
        <div class="tg tg-col" role="group" aria-label="${esc(t("tgColor"))}">${COLS.map(c=>`<button class="csw" data-col="${c}" style="--c:${c}" title="${c}" aria-label="${c}"></button>`).join("")}<span class="tsep"></span>${[2,5,10].map(z=>`<button class="tool" data-size="${z}" title="${esc(t("tSize"))} ${z}" aria-label="${esc(t("tSize"))} ${z}"><i style="width:${z+3}px;height:${z+3}px"></i></button>`).join("")}</div>
        <div class="tg" role="group" aria-label="${esc(t("tgEdit"))}"><button class="tool" id="bUndo" title="${esc(t("tUndo"))}" aria-label="${esc(t("tUndo"))}">${ic("undo","flip")}</button><button class="tool" id="bSave" title="${esc(t("tSave"))}" aria-label="${esc(t("tSave"))}">${ic("download")}</button>${teacher?`<button class="tool" id="bLock" title="${esc(t("tLock"))}" aria-label="${esc(t("tLock"))}">${ic("unlock")}</button><button class="tool" id="bClear" title="${esc(t("tClear"))}" aria-label="${esc(t("tClear"))}">${ic("refresh")}</button>`:""}</div>
        <div class="tg pnav" role="group" aria-label="${esc(t("tgPages"))}"><label class="tool up" title="${esc(t("tUpload"))}" aria-label="${esc(t("tUpload"))}">${ic("upload")}<input type="file" id="bFile" accept="image/*,.pdf,application/pdf,.ppt,.pptx" multiple hidden></label><span class="tsep"></span><button class="tool" id="pPrev" title="${esc(t("pPrev"))}" aria-label="${esc(t("pPrev"))}">${ic("prev","flip")}</button><span id="pNum">1 / 1</span><button class="tool" id="pNext" title="${esc(t("pNext"))}" aria-label="${esc(t("pNext"))}">${ic("next","flip")}</button><span class="tsep"></span><button class="tool" id="pAdd" title="${esc(t("pAdd"))}" aria-label="${esc(t("pAdd"))}">${ic("pageAdd")}</button><button class="tool" id="pDel" title="${esc(t("pDel"))}" aria-label="${esc(t("pDel"))}">${ic("pageDel")}</button>${teacher?`<button class="tool danger" id="pDelAll" title="${esc(t("pDelAll"))}" aria-label="${esc(t("pDelAll"))}">${ic("trashAll")}</button>`:""}</div>
        <div class="tg zoomg" role="group" title="${esc(t("zHint"))}"><button class="tool" id="zOut" aria-label="${esc(t("zOut"))}" title="${esc(t("zOut"))}">${ic("zoomOut")}</button><button class="tool zpct" id="zPct" title="${esc(t("zWidth"))}">100%</button><button class="tool" id="zIn" aria-label="${esc(t("zIn"))}" title="${esc(t("zIn"))}">${ic("zoomIn")}</button><span class="tsep"></span><button class="tool" id="zW" title="${esc(t("zWidth"))}" aria-label="${esc(t("zWidth"))}">${ic("fitW")}</button><button class="tool" id="zP" title="${esc(t("zPage"))}" aria-label="${esc(t("zPage"))}">${ic("fitP")}</button></div>
      </div>
      <div class="bstage"><div class="bview" id="bvp" dir="ltr"><div class="bcanvas" id="bcv"><canvas id="bgc"></canvas><canvas id="cv"></canvas></div></div><div class="bnote" id="bnote"></div><div class="bbusy" id="bbusy" hidden></div></div>
    </div>
  </div></div>`;
  // true full screen (the Join click allows it right away; the ⛶ button any time)
  const fsEl=document.documentElement;const fsSet=()=>{const on=!!document.fullscreenElement;const b=$("#fsBtn");if(b){b.innerHTML=ic(on?"unfull":"full");b.title=t(on?"fsOff":"fsOn");b.setAttribute("aria-label",b.title)}};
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
  // video: our own "ready to join" screen, then the Daily call inside our page (Daily's own join screen is skipped)
  startVideo(id,otherName);
}
let CALL=null,PJ=null;
function endCall(){try{PJ&&PJ.getTracks().forEach(x=>x.stop())}catch(e){}PJ=null;try{CALL&&CALL.destroy()}catch(e){}CALL=null}
let dailyP=null;
function loadDaily(){const G=()=>window.Daily||window.DailyIframe;if(G())return Promise.resolve(G());if(dailyP)return dailyP;
  dailyP=new Promise((res,rej)=>{const sc=document.createElement("script");sc.src="https://unpkg.com/@daily-co/daily-js@0.89.1/dist/daily.js";sc.crossOrigin="anonymous";
    sc.onload=()=>G()?res(G()):rej(new Error("Daily"));sc.onerror=()=>{dailyP=null;rej(new Error("Daily"))};document.head.appendChild(sc)});return dailyP}
async function startVideo(id,otherName){
  const room=$("#room");if(!room)return;endCall();
  const err=m=>{const r=$("#room");if(r){r.innerHTML=`<div class="pj-err"><p class="err"></p><button type="button" class="btn sm" id="pjRetry">${ii("refresh")}${esc(t("retryL"))}</button></div>`;r.querySelector("p").textContent=t("errGeneric")+": "+m;$("#pjRetry").onclick=()=>startVideo(id,otherName)}};
  let tok;
  try{const {data,error}=await sb.functions.invoke("video-token",{body:{booking_id:id}});
    if(error){let m=error.message;try{m=(await error.context.json()).error||m}catch(_){}throw new Error(m)}
    if(!https(data?.url)||!data.token)throw new Error("No room");tok=data}
  catch(e){return err(e?.message||e)}
  let mic=true,cam=true;try{mic=localStorage.getItem("darsak-mic")!=="0";cam=localStorage.getItem("darsak-cam")!=="0"}catch(e){}
  room.innerHTML=`<div class="prej"><div class="pj-card">
    <div class="pj-cam"><video id="pjV" autoplay muted playsinline></video><div class="pj-off" id="pjOff">${ic("videoOff")}<span id="pjOffT"></span></div>
      <div class="pj-tg"><button type="button" class="pjt" id="pjMic"></button><button type="button" class="pjt" id="pjCam"></button></div></div>
    <div class="pj-side"><span class="g-k">${esc(t("pjReady"))}</span><h3>${esc(otherName?t("pjWith").replace("{n}",otherName):t("classH"))}</h3><p class="tag">${esc(t("pjHint"))}</p>
      <button type="button" class="btn pj-go" id="pjGo">${ic("video")}<span>${esc(t("join"))}</span></button><p class="tag" id="pjMsg" role="status"></p></div></div></div>`;
  const v=$("#pjV");
  const paint=()=>{$("#pjMic").innerHTML=ic(mic?"mic":"micOff");$("#pjMic").classList.toggle("off",!mic);$("#pjMic").setAttribute("aria-label",t(mic?"micOn":"micOffL"));$("#pjMic").title=t(mic?"micOn":"micOffL");
    $("#pjCam").innerHTML=ic(cam?"video":"videoOff");$("#pjCam").classList.toggle("off",!cam);$("#pjCam").setAttribute("aria-label",t(cam?"camOn":"camOffL"));$("#pjCam").title=t(cam?"camOn":"camOffL");
    const live=cam&&PJ&&PJ.getVideoTracks().some(x=>x.readyState==="live");$("#pjOff").hidden=!!live;$("#pjOffT").textContent=t(cam?"pjNoCam":"pjCamOff");
    if(PJ){PJ.getAudioTracks().forEach(x=>x.enabled=mic);PJ.getVideoTracks().forEach(x=>x.enabled=cam)}
    try{localStorage.setItem("darsak-mic",mic?"1":"0");localStorage.setItem("darsak-cam",cam?"1":"0")}catch(e){}};
  paint();
  try{PJ=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1280},height:{ideal:720}},audio:true});v.srcObject=PJ}
  catch(e){try{PJ=await navigator.mediaDevices.getUserMedia({audio:true})}catch(_){}$("#pjMsg").textContent=t("pjDevErr")}
  paint();
  $("#pjMic").onclick=()=>{mic=!mic;paint()};$("#pjCam").onclick=()=>{cam=!cam;paint()};
  $("#pjGo").onclick=async()=>{const b=$("#pjGo");b.disabled=true;$("#pjMsg").textContent=t("loadingClass");
    try{PJ&&PJ.getTracks().forEach(x=>x.stop())}catch(e){}PJ=null;
    const box=$("#room");
    try{const D=await loadDaily();if(!D.createCallObject)throw new Error("no call object");
      box.innerHTML=`<div class="vcall" id="vcall"><div class="vc-main"><video id="vcR" autoplay playsinline></video><div class="vc-wait" id="vcWait">${ic("user")}<span>${esc(t("vcWaiting").replace("{n}",otherName||t("vcOther")))}</span></div>
        <span class="vc-tag" id="vcRName"></span><span class="vc-muted" id="vcRMute" hidden>${ic("micOff")}</span></div>
        <div class="vc-self" id="vcSelf"><video id="vcL" autoplay muted playsinline></video><div class="vc-off" id="vcLOff">${ic("videoOff")}</div><span class="vc-tag">${esc(t("you"))}</span></div>
        <audio id="vcA" autoplay></audio><audio id="vcAs" autoplay></audio>
        <div class="vc-bar"><button type="button" class="vcb" id="vcMic"></button><button type="button" class="vcb" id="vcCam"></button><button type="button" class="vcb" id="vcScr"></button><span class="vc-net" id="vcNet" title="${esc(t("vcNet"))}"><i></i><i></i><i></i></span></div>
        <div class="vc-note" id="vcNote" role="status" hidden></div></div>`;
      const call=D.createCallObject({subscribeToTracksAutomatically:true});CALL=call;
      const setSrc=(el,tracks)=>{tracks=tracks.filter(Boolean);const ids=tracks.map(x=>x.id).join(",");if(el.dataset.ids===ids)return;el.dataset.ids=ids;el.srcObject=tracks.length?new MediaStream(tracks):null};
      const playable=tr=>tr&&tr.state==="playable"&&tr.persistentTrack?tr.persistentTrack:null;
      const note=(m,ms=3000)=>{const n=$("#vcNote");if(!n)return;n.textContent=m;n.hidden=!m;clearTimeout(note.t);if(m&&ms)note.t=setTimeout(()=>{n.hidden=true},ms)};
      const paintBar=()=>{const L=call.participants().local;if(!L)return;const a=!!L.audio,v=!!L.video,sc=!!playable(L.tracks.screenVideo);
        const bt=(id,on,i1,i2,l1,l2)=>{const b=$(id);if(!b)return;b.innerHTML=ic(on?i1:i2)+`<span>${esc(t(on?l1:l2))}</span>`;b.classList.toggle("off",!on);b.setAttribute("aria-pressed",String(on))};
        bt("#vcMic",a,"mic","micOff","micOn","micOffL");bt("#vcCam",v,"video","videoOff","camOn","camOffL");
        const sb2=$("#vcScr");if(sb2){sb2.innerHTML=ic(sc?"screenOff":"screen")+`<span>${esc(t(sc?"vcStopShare":"vcShare"))}</span>`;sb2.classList.toggle("on",sc)}
        try{localStorage.setItem("darsak-mic",a?"1":"0");localStorage.setItem("darsak-cam",v?"1":"0")}catch(e){}};
      const update=()=>{if(!$("#vcall"))return;const ps=call.participants();const L=ps.local;const R=Object.values(ps).find(p=>!p.local);
        if(L){const lv=playable(L.tracks.video);setSrc($("#vcL"),[lv]);$("#vcLOff").hidden=!!lv}
        if(R){const scr=playable(R.tracks.screenVideo),cam=playable(R.tracks.video);setSrc($("#vcR"),[scr||cam]);$("#vcall").classList.toggle("sharing",!!scr);
          setSrc($("#vcA"),[playable(R.tracks.audio)]);setSrc($("#vcAs"),[playable(R.tracks.screenAudio)]);
          $("#vcWait").hidden=!!(scr||cam);$("#vcWait").querySelector("span").textContent=scr||cam?"":t(R.video?"vcConnecting":"vcCamOffOther").replace("{n}",R.user_name||otherName);
          $("#vcRName").textContent=R.user_name||otherName||"";$("#vcRMute").hidden=!!R.audio}
        else{setSrc($("#vcR"),[]);setSrc($("#vcA"),[]);setSrc($("#vcAs"),[]);$("#vcWait").hidden=false;$("#vcWait").querySelector("span").textContent=t("vcWaiting").replace("{n}",otherName||t("vcOther"));$("#vcRName").textContent="";$("#vcRMute").hidden=true}
        paintBar()};
      ["joined-meeting","participant-joined","participant-updated","participant-left","track-started","track-stopped"].forEach(ev=>call.on(ev,update));
      call.on("participant-joined",e=>{if(!e.participant.local)note(t("vcJoined").replace("{n}",e.participant.user_name||otherName))});
      call.on("participant-left",e=>{if(!e.participant.local)note(t("vcLeft").replace("{n}",e.participant.user_name||otherName),5000)});
      call.on("network-quality-change",e=>{const n=$("#vcNet");if(n)n.dataset.q=e.threshold||"good";if(e.threshold==="very-low")note(t("vcNetLow"),5000)});
      call.on("camera-error",()=>note(t("pjDevErr"),6000));
      call.on("error",e=>{note(t("errGeneric")+": "+(e?.errorMsg||""),0)});
      call.on("left-meeting",()=>{if(view()==="class"&&CALL===call){CALL=null;try{call.destroy()}catch(_){}startVideo(id,otherName)}});
      $("#vcMic").onclick=()=>{const L=call.participants().local;call.setLocalAudio(!L.audio);setTimeout(update,50)};
      $("#vcCam").onclick=()=>{const L=call.participants().local;call.setLocalVideo(!L.video);setTimeout(update,50)};
      $("#vcScr").onclick=async()=>{const L=call.participants().local;try{if(playable(L.tracks.screenVideo))await call.stopScreenShare();else{if(!navigator.mediaDevices?.getDisplayMedia)return note(t("vcNoShare"),5000);await call.startScreenShare()}}catch(e){}setTimeout(update,300)};
      $("#vcSelf").onclick=()=>$("#vcall").classList.toggle("selfbig");
      await call.join({url:tok.url,token:tok.token,startVideoOff:!cam,startAudioOff:!mic});update()}
    catch(e){ // fallback: Daily's own screen in a frame
      try{CALL&&CALL.destroy()}catch(_){}CALL=null;
      box.innerHTML="";const f=document.createElement("iframe");f.allow="camera; microphone; fullscreen; display-capture; autoplay";
      f.src=tok.url+"?t="+encodeURIComponent(tok.token);f.title=t("classH");box.appendChild(f)}};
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
    bx.fillStyle=p&&p.bg?"#f3ede4":"#fff";bx.fillRect(0,0,W,H);if(!p||!p.bg)return;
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
    $("#pNum").textContent=(pageIdx()+1)+" / "+B.pages.length;$("#pPrev").disabled=pageIdx()===0;$("#pNext").disabled=pageIdx()>=B.pages.length-1;const pd=$("#pDel");if(pd)pd.disabled=!(teacher||!B.locked)};
  const canEdit=()=>teacher||!B.locked;
  const note=()=>{$("#bnote").textContent=B.locked?(teacher?t("bLockedT"):t("bLocked")):"";const l=$("#bLock");if(l){l.innerHTML=ic(B.locked?"lock":"unlock");l.classList.toggle("on",!!B.locked)};cv.style.cursor=B.tool==="pan"?"grab":canEdit()?"crosshair":"not-allowed";const pd=$("#pDel");if(pd)pd.disabled=!canEdit()};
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
  $("#pDel").onclick=()=>{if(!canEdit())return toast(t("bLocked"));const b=$("#pDel");if(!confirmTap(b))return;const i=pageIdx(),pid=B.pid;
    B.strokes=B.strokes.filter(s=>(s.pid||first)!==pid);send("clear",{pid});
    if(B.pages.length>1){B.pages.splice(i,1);send("doc",{pages:B.pages});goPage(B.pages[Math.min(i,B.pages.length-1)].pid)}
    else{B.pages=[{pid:newPid(),bg:null}];send("doc",{pages:B.pages});goPage(B.pages[0].pid)}toast(t("pDeleted"))};
  if(teacher)$("#pDelAll").onclick=()=>{const b=$("#pDelAll");if(!confirmTap(b))return;B.strokes=[];send("clear",{});B.pages=[{pid:newPid(),bg:null}];send("doc",{pages:B.pages});goPage(B.pages[0].pid);toast(t("pAllDeleted"))};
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
// ---------- My hours (teachers): weekly hours + days off on their own tab ----------
function renderHours(){
  if(!uid()){location.hash="login";return}
  if(!isTutor()){location.hash=home();return}
  const live=S.me?.status==="live";
  $("#app").innerHTML=`<section class="band"><div class="wrap"><h2 style="margin-top:0">${esc(t("myHoursNav"))}</h2><p class="tag" style="margin-top:-6px">${esc(t("myHoursSub"))}</p>
    ${!S.me?`<div class="notice">${ii("info")}<span>${esc(t("hoursDraftNote"))}</span> <a class="btn alt sm" href="#teach">${esc(t("profile"))}</a></div>`:""}
    <div class="paycard avail" id="availCard"></div>
    ${S.me?`<div class="paycard avail" id="offCard"></div>`:`<div class="paycard avail"><div class="pc-h" style="margin:0">${ic("calendar")}<b>${esc(t("offH"))}</b></div><p class="tag">${esc(t("offAfterProfile"))}</p></div>`}
    </div></section>`;
  drawAvail($("#availCard"),{noSave:!S.me,required:!live,draft:!S.me});if(S.me)drawDaysOff($("#offCard"));
}
function renderTeach(){
  if(!uid()){mode="signup";signRole="tutor";location.hash="login";return}
  if(!isTutor()){$("#app").innerHTML=`<section class="band"><div class="wrap"><div class="empty">${esc(t("teachersOnly"))}</div></div></section>`;return}
  const live=S.me?.status==="live";const up=S.myUpd;const pend=up&&up.status==="pending"?up:null;
  const m=pend?{...S.me,...pend.data}:S.me;
  if(!tf)tf={subs:[...(m?.subjects||[])],slots:[...(m?.slots||[])],langs:m?.languages?.length?[...m.languages]:["ar"],photo:m?.photo_url||S.profile?.avatar_url||null,video:m?.video_url||null};
  $("#app").innerHTML=`<section class="band"><div class="wrap"><h2>${esc(t("tH"))}</h2><p class="tag" style="font-size:15px;margin:-6px 0 18px">${esc(t("tSub"))}</p>
  ${S.me?`<p>${esc(t("yourStatus"))}: <span class="pill ${S.me.status==="live"?"p-ok":S.me.status==="pending"?"p-wait":"p-no"}">${esc(t("ps_"+S.me.status))}</span>${S.me.status==="rejected"&&S.me.reject_note?` <span class="reason">${esc(t("reasonL"))}: ${esc(S.me.reject_note)}</span>`:""} · <a href="#settings/security">${esc(t("secH"))}</a></p>`:""}
  ${pend?`<div class="notice wait"><b>${ii("hourglass")}${esc(t("updWaitH"))}</b><div>${esc(t("updWait"))} (${esc(when(pend.created_at))})</div><button type="button" class="btn alt sm" id="updW" style="margin-top:8px">${esc(t("updWithdraw"))}</button></div>`
   :live?`<div class="notice">${esc(t("liveNote"))}</div>`:""}
  ${up&&up.status==="rejected"&&!pend?`<div class="notice no"><b>${esc(t("updRejH"))}</b>${up.note?`<div>${esc(t("adminNote"))}: ${esc(up.note)}</div>`:""}</div>`:""}
  ${up&&up.status==="approved"&&!pend&&Date.now()-Date.parse(up.reviewed_at||0)<7*864e5?`<div class="notice ok">${ii("checkCircle")}${esc(t("updOk"))}</div>`:""}
  ${!live?(avInit(),`<div class="notice ${avCount()?"ok":"wait"}">${ii("calendar")}<span>${esc(avCount()?t("hoursSetN").replace("{h}",nf(avHours())):t("hoursNotSet"))}</span> <a class="btn alt sm" href="#hours">${esc(t("myHoursNav"))}</a></div>`):""}
  <div class="notice">${ii("gift")}${esc(t("trialTeachNote"))}</div>
  <form class="f" id="tf">
  <div class="media"><div><label>${esc(t("photoReq"))}</label><div class="who"><span id="tPhotoBox"></span><label class="btn alt sm" style="cursor:pointer">${esc(t("changePhoto"))}<input type="file" id="tPhoto" accept="image/*" hidden></label></div></div>
  <div><label>${esc(t("videoReq"))}</label><p class="tag" style="margin:0 0 6px">${esc(t("videoTip"))}</p><div id="tVideoBox"></div>
    <div class="row" style="justify-content:flex-start;margin-top:6px"><label class="btn alt sm" style="cursor:pointer">${esc(t("uploadVideo"))}<input type="file" id="tVideo" accept="video/mp4,video/webm,video/quicktime,.mov,.mp4,.webm" hidden></label><button type="button" class="btn alt sm" id="tRec">${ii("rec","fill rec")}${esc(t("recordVideo"))}</button></div>
    <div id="recBox" hidden><video id="recPrev" muted playsinline class="intro"></video><div class="row" style="margin:0"><b id="recTime" dir="ltr">0:00 / 2:00</b><button type="button" class="btn acc sm" id="recStop">${ii("stop","fill")}${esc(t("stopRec"))}</button></div><p class="err" id="recWarn" hidden>${esc(t("recStall"))}</p><p class="tag">${esc(t("recHint"))}</p></div></div></div>
  <div class="two"><div><label for="tn">${esc(t("fullName"))}</label><input id="tn" required maxlength="80"></div><div><label for="tc">${esc(t("country"))}</label><select id="tc">${ctryOptions(null,true)}</select><div class="tag" id="tcFlag" style="margin-top:4px"></div></div></div>
  <div><label for="th">${esc(t("headline"))}</label><input id="th" required maxlength="120" placeholder="${esc(t("headPh"))}"></div>
  <div><label>${esc(t("subs"))}</label><div class="chips">${subjSorted().map(s=>`<button type="button" class="chip${tf.subs.includes(s[0])?" on":""}" data-k="subs" data-v="${s[0]}">${esc(sxName(s))}</button>`).join("")}</div></div>
  <div><label>${esc(t("lg"))}</label><div class="chips" id="lgChips">${langSorted(tf.langs).map(k=>`<button type="button" class="chip${tf.langs.includes(k)?" on":""}" data-k="langs" data-v="${esc(k)}">${esc(lgName(k))}</button>`).join("")}</div>
    <div class="row" style="justify-content:flex-start;margin-top:8px"><input id="lgOther" maxlength="30" placeholder="${esc(t("lgOtherPh"))}" style="max-width:260px"><button type="button" class="btn alt sm" id="lgAdd">＋ ${esc(t("lgOtherAdd"))}</button></div></div>
  <div class="two"><div><label for="tp">${esc(t("priceL"))} <small>(${esc(t("priceRange"))})</small></label><input id="tp" type="number" min="150" max="5000" step="1" required dir="ltr"></div><div><label for="tw">${esc(t("wa"))}</label><input id="tw" type="tel" data-cc dir="ltr" required></div></div>
  <div><label for="tb">${esc(t("bio"))}</label><textarea id="tb" required maxlength="1500"></textarea><div class="tag">${esc(t("hiddenNums"))}</div></div>
  ${S.me?`<div class="paycard avail" id="certCard"></div>`:`<div class="paycard avail"><div class="pc-h" style="margin:0">${ic("certificate")}<b>${esc(t("certH"))}</b></div><p class="tag">${esc(t("certAfterProfile"))}</p></div>`}
  <div><button class="btn acc" id="tsave">${esc(t(live?(pend?"updResend":"updSend"):S.me?"submit":"submitReq"))}</button></div></form></div></section>`;
  drawCerts($("#certCard"));
  if($("#updW"))$("#updW").onclick=async e=>{const b=e.target;if(!confirmTap(b))return;b.disabled=true;try{await q(sb.rpc("withdraw_tutor_update"));tf=null;toast(t("saved"));await refresh()}catch(err){fail(err);b.disabled=false}};
  $("#tn").value=m?.name||S.profile?.full_name||"";$("#tc").value=ctryOf(m?.country)?m.country:"Egypt";{const fp=()=>{$("#tcFlag").innerHTML=flagImg($("#tc").value)+" "+esc(t("ctryShown"))};$("#tc").onchange=fp;fp()}$("#th").value=m?.headline||"";
  $("#tp").value=m?.price??200;$("#tw").value=S.profile?.whatsapp||"";$("#tb").value=m?.bio||"";
  $("#tf").querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const a=tf[b.dataset.k],v=b.dataset.v,i=a.indexOf(v);i<0?a.push(v):a.splice(i,1);b.classList.toggle("on",i<0)});
  // another language the teacher types himself (shown as written)
  const addLg=()=>{const inp=$("#lgOther");const raw=inp.value.replace(/\s+/g," ").trim();if(!raw)return toast(t("lgOtherEmpty"));
    const low=raw.toLocaleLowerCase();const known=LANGS.find(x=>[x[0],x[1],x[2],lgName(x[0])].some(n=>String(n).toLocaleLowerCase()===low));
    const v=known?known[0]:raw.charAt(0).toLocaleUpperCase()+raw.slice(1,30);
    if(!tf.langs.includes(v)){if(tf.langs.length>=20)return toast(t("lgOtherMax"));tf.langs.push(v)}inp.value="";
    $("#lgChips").innerHTML=langSorted(tf.langs).map(k=>`<button type="button" class="chip${tf.langs.includes(k)?" on":""}" data-k="langs" data-v="${esc(k)}">${esc(lgName(k))}</button>`).join("");
    $("#lgChips").querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const a=tf.langs,v2=b.dataset.v,i=a.indexOf(v2);i<0?a.push(v2):a.splice(i,1);b.classList.toggle("on",i<0)});toast(t("lgOtherAdded").replace("{l}",lgName(v)))};
  $("#lgAdd").onclick=addLg;$("#lgOther").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();addLg()}};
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
    if(f.size>50*1024*1024)return toast(t("videoBig"));const d=await mediaDuration(f);putVideo(f,type,isNaN(d)?60:d)};
  let rec=null,stream=null,recT0=0,recTick=null;
  const showRecFail=(msg,info)=>sheetOpen(`<h3 style="margin-top:0">${ii("alert")}${esc(t("recFailH"))}</h3><p>${esc(msg)}</p>
    <ul class="tips">${["recTip1","recTip2","recTip3"].map(k=>`<li>${esc(t(k))}</li>`).join("")}</ul>
    <p class="tag" dir="ltr">${esc(info)} · ${esc((navigator.userAgent.match(/(Edg|OPR|Chrome|CriOS|Firefox|FxiOS|Version)\/[\d.]+/g)||[]).join(" "))}</p>
    <div class="row"><button type="button" class="btn alt" id="rfClose">${esc(t("close"))}</button><button type="button" class="btn" id="rfUp">${esc(t("recUploadInstead"))}</button></div>`)
    ||($("#rfClose").onclick=closeM,$("#rfUp").onclick=()=>{closeM();$("#tVideo").click()});
  const stopStream=()=>{clearInterval(recTick);recTick=null;try{stream&&stream.getTracks().forEach(x=>x.stop())}catch(e){}stream=null};
  const askRec=()=>new Promise(res=>{$("#sheet").innerHTML=`<h3 style="margin-top:0">${esc(t("recAskH"))}</h3><p>${esc(t("recAsk"))}</p>
      <div class="row"><button type="button" class="btn alt" id="recNo">${esc(t("cancel"))}</button><button type="button" class="btn acc" id="recYes">${ii("rec","fill rec")}${esc(t("startRec"))}</button></div>`;
    $("#modal").classList.add("on");const done=v=>{closeM();res(v)};$("#recYes").onclick=()=>done(true);$("#recNo").onclick=()=>done(false);
    const mo=new MutationObserver(()=>{if(!$("#modal").classList.contains("on")){mo.disconnect();res(false)}});mo.observe($("#modal"),{attributes:true,attributeFilter:["class"]})});
  $("#tRec").onclick=async()=>{if(rec)return;if(!(await askRec()))return;if(rec)return;
    try{stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30}},audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){return toast(t("camFail"))}
    // Safari records best as MP4; Chrome / Edge / Firefox / Android as WebM
    const safari=/^((?!chrome|chromium|crios|fxios|edg|android).)*safari/i.test(navigator.userAgent);
    const types=safari?["video/mp4;codecs=avc1,mp4a","video/mp4","video/webm"]:["video/webm;codecs=vp8,opus","video/webm;codecs=vp9,opus","video/webm","video/mp4"];
    const mt=types.find(x=>window.MediaRecorder&&MediaRecorder.isTypeSupported(x))||"";
    const chunks=[];let bytes=0,lastData=Date.now(),camStopped=false,recErr="";
    try{rec=new MediaRecorder(stream,mt?{mimeType:mt,videoBitsPerSecond:1200000,audioBitsPerSecond:96000}:{videoBitsPerSecond:1200000})}catch(e){stopStream();return toast(t("camFail"))}
    rec.ondataavailable=e=>{if(e.data&&e.data.size){chunks.push(e.data);bytes+=e.data.size;lastData=Date.now()}};
    rec.onerror=ev=>{recErr=(ev&&ev.error&&ev.error.name)||"error";try{rec&&rec.state!=="inactive"&&rec.stop()}catch(_){}};
    let vMuted=false;
    stream.getTracks().forEach(tr=>tr.addEventListener("ended",()=>{camStopped=true;try{rec&&rec.state==="recording"&&rec.stop()}catch(_){}}));
    stream.getVideoTracks().forEach(tr=>{tr.addEventListener("mute",()=>{vMuted=true});tr.addEventListener("unmute",()=>{vMuted=false})});
    rec.onstop=async()=>{const secs=(Date.now()-recT0)/1000;const type=((rec&&rec.mimeType)||mt||"video/webm").split(";")[0];rec=null;stopStream();$("#recBox").hidden=true;
      const info=`${type.split("/")[1]} · ${chunks.length} · ${(bytes/1048576).toFixed(1)} MB · ${Math.round(secs)}s`;
      if(secs<55&&!camStopped&&!recErr)return toast(t("recShort"));
      toast(t("recChecking"));
      let blob=new Blob(chunks,{type});
      if(type==="video/webm")blob=await fixWebmDuration(blob,Math.round(secs*1000));
      let real=await mediaDuration(blob);
      // A real 1-minute recording is at least ~1 MB. If the length can't be read but the size is right, trust the clock.
      const sizeOk=bytes>=secs*15000;
      if(!(real>=Math.min(55,secs-3))&&sizeOk&&!(real>0&&real<10))real=secs;
      if(camStopped&&real<55)return showRecFail(t("recCamStopped"),info);
      if(!(real>=55)||!sizeOk)return showRecFail(t("recFailed").replace("{s}",isFinite(real)?String(Math.round(real)):"0"),info+(recErr?" · "+recErr:""));
      putVideo(blob,type,Math.min(real,120))};
    $("#recBox").hidden=false;const pv=$("#recPrev");pv.srcObject=stream;pv.muted=true;pv.play().catch(()=>{});
    recT0=Date.now();lastData=Date.now();rec.start(1000);
    recTick=setInterval(()=>{if(!rec)return;const s2=Math.floor((Date.now()-recT0)/1000);
      $("#recTime").textContent=Math.floor(s2/60)+":"+String(s2%60).padStart(2,"0")+" / 2:00 · "+(bytes/1048576).toFixed(1)+" MB";
      const stalled=Date.now()-lastData>6000||vMuted;$("#recWarn").hidden=!stalled;
      if(s2>=120&&rec.state==="recording")rec.stop()},250)};
  $("#recStop").onclick=()=>{if(rec&&rec.state==="recording")rec.stop()};
  $("#tn").oninput=()=>{if(!okPub(tf.photo))showPhoto()};
  $("#tf").onsubmit=async e=>{e.preventDefault();
    if(!okPub(tf.photo)||!okPub(tf.video))return toast(t("needMedia"));
    if(!tf.subs.length)return toast(t("pickSubOnly"));if(!tf.langs.length)return toast(t("pickLang"));
    const pr=+$("#tp").value;if(!(pr>=150&&pr<=5000)){$("#tp").focus();return toast(t("priceBad"))}
    if(!live){avInit();const pb=avProblems();if(pb.length)return toast(t("avFix")+" → "+t("myHoursNav"))
      if(!avCount())return toast(t("avNeedTab"))}
    const btn=$("#tsave");btn.disabled=true;
    try{
      await q(sb.from("profiles").update({whatsapp:$("#tw").value.trim(),avatar_url:tf.photo}).eq("id",uid()));
      const data={photo_url:tf.photo,video_url:tf.video,name:$("#tn").value.trim(),country:$("#tc").value,headline:$("#th").value.trim(),bio:$("#tb").value.trim(),subjects:[...tf.subs],languages:[...tf.langs],price:Math.min(5000,Math.max(150,pr))};
      if(live){await q(sb.rpc("request_tutor_update",{p:data}));toast(t("updSent"))}
      else{await q(sb.from("tutors").upsert({id:uid(),...data,slots:S.me?.slots||[]}));
        await q(sb.rpc("set_availability",{p:avPayload()}));avEdit=null;try{localStorage.removeItem(avDraftKey())}catch(e){};toast(t(S.me?"tDone":"tReqSent"))}
      tf=null;await refresh();
    }catch(err){fail(err);btn.disabled=false}};
}

// page numbers for any list longer than 20 items
const PG={},PGR={};
function pageParts(key,list,per=20){const n=list.length;const pages=Math.max(1,Math.ceil(n/per));const p=Math.min(Math.max(1,PG[key]||1),pages);PG[key]=p;
  const rows=list.slice((p-1)*per,p*per);if(pages<2)return {rows,nav:"",anchor:`<span data-pga="${key}"></span>`};
  const nums=[];for(let i=1;i<=pages;i++){if(i===1||i===pages||Math.abs(i-p)<=1)nums.push(i);else if(nums[nums.length-1]!=="…")nums.push("…")}
  const b=(i,lbl,dis,cur)=>`<button type="button" class="pgb${cur?" on":""}" data-pgk="${key}" data-pgn="${i}" ${dis?"disabled":""} ${cur?'aria-current="page"':""} aria-label="${esc(typeof lbl==="number"?t("pageN").replace("{n}",lbl):(lbl==="‹")!==isRTL()?t("prevPage"):t("nextPage"))}">${typeof lbl==="number"?nf(lbl):lbl}</button>`;
  return {rows,anchor:`<span data-pga="${key}"></span>`,nav:`<nav class="pager" aria-label="${esc(t("pagesL"))}"><span class="tag">${esc(t("showingN").replace("{a}",nf((p-1)*per+1)).replace("{b}",nf(Math.min(n,p*per))).replace("{n}",nf(n)))}</span><div class="pgs">
    ${b(p-1,isRTL()?"›":"‹",p<=1)}${nums.map(i=>i==="…"?`<span class="pgd">…</span>`:b(i,i,false,i===p)).join("")}${b(p+1,isRTL()?"‹":"›",p>=pages)}</div></nav>`}}
function paged(key,list,itemFn,per=20){const x=pageParts(key,list,per);return x.anchor+x.rows.map(itemFn).join("")+x.nav}
document.addEventListener("click",e=>{const btn=e.target.closest("[data-pgk]");if(!btn||btn.disabled)return;const k=btn.dataset.pgk;PG[k]=+btn.dataset.pgn;
  (PGR[k]||render)();const a=document.querySelector(`[data-pga="${k}"]`);const top=a&&a.closest("details,.list,section,.grid")||a;if(top)top.scrollIntoView({block:"start",behavior:"smooth"})});

// certificates / ID → Verified badge (only after the admin approves one)
const FILE_OK=["image/jpeg","image/png","image/webp","application/pdf"];
const extOf=f=>({"image/jpeg":"jpg","image/png":"png","image/webp":"webp","application/pdf":"pdf"})[f.type]||((f.name||"").split(".").pop()||"").toLowerCase();
async function openPrivate(bucket,path){const w=window.open("about:blank","_blank");try{const {data,error}=await sb.storage.from(bucket).createSignedUrl(path,600);if(error)throw error;if(w)w.location=data.signedUrl;else location.href=data.signedUrl}catch(err){if(w)w.close();fail(err)}}
function drawCerts(box){if(!box||!S.me)return;const list=S.certs||[];const ok=list.some(c=>c.status==="approved");
  box.innerHTML=`<div class="pc-h" style="margin:0">${ic("certificate")}<b>${esc(t("certH"))}</b>${S.me.verified?` <span class="pill p-ok">${ii("badge")}${esc(t("verifiedL"))}</span>`:""}</div>
    <p class="tag" style="margin:4px 0 10px">${esc(t(S.me.verified?"certSubOk":"certSub"))}</p>
    <div class="list">${list.length?list.map(c=>`<div class="item certi"><div class="row" style="margin:0"><span>${ii(c.file_name.toLowerCase().endsWith(".pdf")?"file":"image")}<b>${esc(c.file_name)}</b> <span class="tag">· ${esc(t("ck_"+c.kind))} · ${esc(day(c.created_at))}</span></span>
      <span class="pill ${c.status==="approved"?"p-ok":c.status==="pending"?"p-wait":"p-no"}">${esc(t("cs_"+c.status))}</span></div>
      ${c.status==="rejected"&&c.note?`<div class="tag reason">${esc(t("reasonL"))}: ${esc(c.note)}</div>`:""}
      <div class="row" style="justify-content:flex-start;margin:6px 0 0"><button type="button" class="linkb" data-cview="${esc(c.path)}">${esc(t("openFile"))}</button>${c.status!=="approved"?`<button type="button" class="linkb danger" data-cdel="${esc(c.id)}">${esc(t("removeL"))}</button>`:""}</div></div>`).join(""):`<div class="empty" style="padding:14px">${esc(t("certNone"))}</div>`}</div>
    <div class="row" style="justify-content:flex-start;margin-top:10px;align-items:end"><div><label for="ckind" class="tag">${esc(t("certKind"))}</label><select id="ckind">${["certificate","id","other"].map(k=>`<option value="${k}">${esc(t("ck_"+k))}</option>`).join("")}</select></div>
      <label class="btn alt sm" style="cursor:pointer">${ic("upload")}${esc(t("certUpload"))}<input type="file" id="cfile" accept="image/jpeg,image/png,image/webp,application/pdf" hidden></label></div>
    <p class="tag" style="margin:6px 0 0">${esc(t("certHelp"))}${ok?"":" "+esc(t("certNoBadge"))}</p>`;
  box.querySelectorAll("[data-cview]").forEach(b=>b.onclick=()=>openPrivate("certs",b.dataset.cview));
  box.querySelectorAll("[data-cdel]").forEach(b=>b.onclick=async()=>{if(!confirmTap(b))return;b.disabled=true;try{await q(sb.rpc("delete_cert",{p_id:b.dataset.cdel}));toast(t("certRemoved"));await refresh()}catch(err){fail(err);b.disabled=false}});
  $("#cfile").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;
    if(!FILE_OK.includes(f.type))return toast(t("certType"));if(f.size>10*1024*1024)return toast(t("fileBig"));
    toast(t("uploadingFile"));
    try{const path=`${uid()}/${crypto.randomUUID()}.${extOf(f)}`;const {error}=await sb.storage.from("certs").upload(path,f,{contentType:f.type,upsert:false});if(error)throw error;
      await q(sb.rpc("add_cert",{p_path:path,p_name:f.name||"document",p_kind:$("#ckind").value}));toast(t("certSent"));await refresh()}catch(err){fail(err)}};
}

// weekly hours editor: a week grid you paint with the mouse or finger (Egypt time, 30-minute cells)
let avEdit=null,avNight=false;
const avFromMe=()=>{const a=availOf(S.me||{});const o={};for(let d=0;d<7;d++)o[d]=(a[d]||a[String(d)]||[]).map(r=>[+r[0],+r[1]]);return o};
const avCells=rs=>{const c=new Array(48).fill(false);(rs||[]).forEach(([s2,e])=>{for(let m=s2;m<e;m+=30)c[m/30]=true});return c};
const avRanges=c=>{const out=[];let st=-1;for(let i=0;i<=48;i++){if(i<48&&c[i]){if(st<0)st=i}else if(st>=0){out.push([st*30,i*30]);st=-1}}return out};
const avCount=()=>Object.values(avEdit||{}).reduce((n,rs)=>n+rs.reduce((k,[s2,e])=>k+Math.max(0,Math.floor((e-s2-50)/30)+1),0),0);
const avHours=()=>Object.values(avEdit||{}).reduce((n,rs)=>n+rs.reduce((k,[s2,e])=>k+(e-s2),0),0)/60;
// problems the server would refuse: blocks shorter than 1 hour, more than 8 blocks a day
function avProblems(){const days=DAYS[lang]||DAYS.en;const bad=[];for(let d=0;d<7;d++){const rs=avEdit[d]||[];if(rs.length>8)bad.push(days[d]+": "+t("avTooMany"));
  rs.filter(([s2,e])=>e-s2<60).forEach(([s2])=>bad.push(days[d]+" "+mm2hm(s2)+" — "+t("avShort")))}return bad}
function avPayload(){const p={};for(let d=0;d<7;d++){const rs=(avEdit[d]||[]).filter(r=>r[1]-r[0]>=60);if(rs.length)p[d]=rs}return p}
const AVS={st:null};
// new teachers fill their hours before the profile exists: kept as a draft on this device and sent with the profile
const avDraftKey=()=>"darsak-avdraft-"+uid();
const avDraftLoad=()=>{try{const d=JSON.parse(localStorage.getItem(avDraftKey())||"null");if(d&&typeof d==="object"){const o={};for(let x=0;x<7;x++)o[x]=(d[x]||[]).map(r=>[+r[0],+r[1]]);return o}}catch(e){}return null};
const avDraftSave=()=>{try{localStorage.setItem(avDraftKey(),JSON.stringify(avEdit))}catch(e){}};
function avInit(){if(!avEdit)avEdit=(!S.me&&avDraftLoad())||avFromMe()}
function drawAvail(box,opts={}){if(!box)return;
  avInit();if(opts.noSave)avDraftSave();
  const days=DAYS[lang]||DAYS.en;const from=avNight?0:12,to=48; // rows: 06:00 → 24:00 (or 00:00 with night hours)
  const cells={};for(let d=0;d<7;d++)cells[d]=avCells(avEdit[d]);
  const sum=d=>avEdit[d].length?avEdit[d].map(([s2,e])=>mm2hm(s2)+"–"+(e===1440?"24:00":mm2hm(e))).join(", "):t("unavailable");
  const probs=avProblems();
  box.innerHTML=`<div class="avhead"><div><div class="pc-h" style="margin:0">${ic("calendar")}<b>${esc(t("hoursH"))}</b>${opts.required?` <span class="req">*</span>`:""}</div><p class="tag" style="margin:4px 0 0">${esc(t("avGridSub"))}</p></div>
    <div class="avstat"><b>${esc(nf(avHours()))}</b> ${esc(t("hoursWeek"))} · <b>${esc(nf(avCount()))}</b> ${esc(t("lessonsPerWeek"))}</div></div>
    <div class="avpre"><span class="tag">${esc(t("avQuick"))}</span>
      <button type="button" class="chip" data-pre="eve">${esc(t("avPreEve"))}</button><button type="button" class="chip" data-pre="wkd">${esc(t("avPreWkd"))}</button>
      <button type="button" class="chip" data-pre="day">${esc(t("avPreDay"))}</button><button type="button" class="chip" data-pre="all">${esc(t("avPreAll"))}</button>
      <button type="button" class="chip" data-pre="clear">${ic("trash")}${esc(t("avClear"))}</button>
      <label class="agree" style="margin:0 0 0 auto"><input type="checkbox" id="avNight" ${avNight?"checked":""}> <span>${esc(t("avNight"))}</span></label></div>
    <div class="avgrid" role="grid" aria-label="${esc(t("hoursH"))}" style="--rows:${to-from}">
      <div class="avc0"></div>${days.map((dn,d)=>`<button type="button" class="avdh" data-col="${d}" title="${esc(t("avToggleDay"))}">${esc(dn)}</button>`).join("")}
      ${Array.from({length:to-from},(_,r)=>{const i=from+r;return `<div class="avt${i%2?" half":""}">${i%2?"":esc(mm2hm(i*30))}</div>`+days.map((_,d)=>`<div class="avcell${cells[d][i]?" on":""}${i%2?" half":""}" data-d="${d}" data-i="${i}" role="gridcell" aria-selected="${cells[d][i]}"></div>`).join("")}).join("")}
    </div>
    <div class="avsum">${days.map((dn,d)=>`<div><b>${esc(dn)}</b><span>${esc(sum(d))}</span><button type="button" class="linkb" data-copy="${d}" ${avEdit[d].length?"":"hidden"}>⧉ ${esc(t("copyAll"))}</button></div>`).join("")}</div>
    ${probs.length?`<div class="notice no" id="avProb">${ii("alert")}<b>${esc(t("avFix"))}</b><ul>${probs.slice(0,6).map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}
    ${opts.noSave?`<p class="tag">${ii("info")}${esc(t("avWithProfile"))}</p>`:`<div class="row" style="justify-content:flex-start;margin-top:10px"><button type="button" class="btn acc" id="avSave">${esc(t("saveHours"))}</button><span class="tag">${esc(t("hoursNoApproval"))}</span></div>`}`;
  const re=()=>drawAvail(box,opts);
  const setCells=(d,c)=>{avEdit[d]=avRanges(c)};
  // painting: press on a cell, drag across cells (mouse or finger)
  const grid=box.querySelector(".avgrid");let paint=null;
  const cellAt=e=>{const el=document.elementFromPoint(e.clientX,e.clientY);return el&&el.classList&&el.classList.contains("avcell")&&grid.contains(el)?el:null};
  const apply=el=>{const d=+el.dataset.d,i=+el.dataset.i;if(cells[d][i]===paint)return;cells[d][i]=paint;el.classList.toggle("on",paint)};
  grid.addEventListener("pointerdown",e=>{const el=cellAt(e);if(!el)return;e.preventDefault();paint=!el.classList.contains("on");apply(el);try{grid.setPointerCapture(e.pointerId)}catch(_){}});
  grid.addEventListener("pointermove",e=>{if(paint===null)return;const el=cellAt(e);if(el)apply(el)});
  const end=()=>{if(paint===null)return;paint=null;for(let d=0;d<7;d++)setCells(d,cells[d]);re()};
  grid.addEventListener("pointerup",end);grid.addEventListener("pointercancel",end);
  box.querySelectorAll("[data-col]").forEach(b=>b.onclick=()=>{const d=+b.dataset.col;const c=cells[d];const on=c.slice(from).some(x=>!x);for(let i=from;i<to;i++)c[i]=on;setCells(d,c);re()});
  const PRE={eve:{days:[1,2,3,4,5],s:1020,e:1320},wkd:{days:[6,0],s:600,e:1320},day:{days:[0,1,2,3,4,5,6],s:540,e:1020},all:{days:[0,1,2,3,4,5,6],s:960,e:1320}};
  box.querySelectorAll("[data-pre]").forEach(b=>b.onclick=()=>{const k=b.dataset.pre;if(k==="clear"){for(let d=0;d<7;d++)avEdit[d]=[];return re()}
    const pr=PRE[k];pr.days.forEach(d=>{const c=cells[d];for(let m=pr.s;m<pr.e;m+=30)c[m/30]=true;setCells(d,c)});re()});
  box.querySelectorAll("[data-copy]").forEach(b=>b.onclick=()=>{const d=+b.dataset.copy;for(let k=0;k<7;k++)if(k!==d)avEdit[k]=avEdit[d].map(r=>[...r]);toast(t("copied"));re()});
  $("#avNight").onchange=e=>{avNight=e.target.checked;re()};
  const sv=$("#avSave");if(sv)sv.onclick=async e=>{const probs2=avProblems();if(probs2.length){toast(t("avFix"));$("#avProb")?.scrollIntoView({block:"center",behavior:"smooth"});return}
    if(!avCount())return toast(t("avNone"));
    e.target.disabled=true;try{await q(sb.rpc("set_availability",{p:avPayload()}));avEdit=null;toast(t("hoursSaved"));await refresh()}catch(err){fail(err);e.target.disabled=false}};
  // keep the grid where the teacher left it; on first show (or after a quick fill) jump to the first marked hour
  const g=box.querySelector(".avgrid");if(g){if(AVS.st!=null)g.scrollTop=AVS.st;else{const on=g.querySelector(".avcell.on");const c1=g.querySelector(".avcell");g.scrollTop=on?Math.max(0,on.offsetTop-70):(c1?c1.offsetHeight*2*Math.max(0,8-(avNight?0:6)):0)}
    g.addEventListener("scroll",()=>{AVS.st=g.scrollTop},{passive:true})}
  box.querySelectorAll("[data-pre]").forEach(b=>b.addEventListener("click",()=>{AVS.st=null},true));
}

// ---------- Admin ----------
const nm=id=>S.names?.[id]?.full_name||"";
const wa=id=>S.names?.[id]?.whatsapp||"";
const adminRun=async(btn,fn)=>{btn.disabled=true;try{await fn();toast(t("saved"));await refresh()}catch(e){fail(e);btn.disabled=false}};
const UPDF=[["photo_url","photo"],["video_url","videoShort"],["name","fullName"],["country","country"],["headline","headline"],["price","priceL"],["subjects","subs"],["languages","lg"],["bio","bio"]];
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
function attHtml(b){const a=b.attendance;const fmtT=v=>v?esc(when(v)):`<span class="err">${esc(t("never"))}</span>`;
  return `<div class="att"><div><b>${esc(t("attOpened"))}</b><div>${esc(t("role_tutor"))}: ${fmtT(b.tutor_joined_at)}</div><div>${esc(t("role_student"))}: ${fmtT(b.student_joined_at)}</div></div>
   <div><b>${esc(t("attDaily"))}</b>${a?`<div>${esc(t("role_tutor"))}: ${esc(nf(a.tutor_min))} ${esc(t("minShort"))}</div><div>${esc(t("role_student"))}: ${esc(nf(a.student_min))} ${esc(t("minShort"))}</div><div>${esc(t("attTogether"))}: <b>${esc(nf(a.together_min))} ${esc(t("minShort"))}</b></div><small class="tag">${esc(t("attChecked"))} ${esc(when(a.checked_at))}</small>`:`<div class="tag">${esc(t("attNone"))}</div>`}
   <button class="btn alt sm" data-att="${esc(b.id)}" style="margin-top:6px">${ii("refresh")}${esc(t("attCheck"))}</button></div></div>`}
function problemItem(b){return `<div class="item pbitem"><div class="row" style="margin:0"><b>${esc(when(b.lesson_at))} · ${esc(b.tutors?.name||"")} · ${esc(nm(b.student_id)||b.student_name)}</b><span class="pill p-no">${esc(t("pbk_"+(b.problem_kind||"other")))}</span></div>
  <div class="tag">${esc(money(b.amount_egp))} · ${esc(t("pbReported"))} ${esc(when(b.problem_at))}</div>
  ${b.problem_text?`<div class="quote"><small>${esc(t("role_student"))}</small>${esc(b.problem_text)}</div>`:""}
  ${b.problem_reply?`<div class="quote t"><small>${esc(t("role_tutor"))}</small>${esc(b.problem_reply)}</div>`:""}
  ${attHtml(b)}
  <div><input data-pnote="${esc(b.id)}" maxlength="500" placeholder="${esc(t("pbNotePh"))}"></div>
  <div class="row" style="justify-content:flex-start"><button class="btn sm" data-pres="${esc(b.id)}" data-o="pay">${ii("check")}${esc(t("pbPay"))}</button><button class="btn alt sm" data-pres="${esc(b.id)}" data-o="split">½ ${esc(t("pbSplit"))}</button><button class="btn alt sm" data-pres="${esc(b.id)}" data-o="refund">${ii("undo")}${esc(t("pbRefund"))}</button></div></div>`}
// fold-out sections (admin pages): each one opens a list; remembered while you work
const accOpen=k=>{try{return sessionStorage.getItem("acc-"+k)}catch(e){return null}};
function accSec(k,icon,title,n,body,{open,urgent}={}){const st=accOpen(k);const o=st===null?!!open:st==="1";
  return `<details class="acc${urgent&&n?" urgent":""}" data-acc="${k}"${o?" open":""}><summary>${ii(icon)}<span class="acc-t">${esc(title)}</span>${n!=null?`<span class="badge${n?"":" zero"}">${nf(n)}</span>`:""}${ic("chevDown","acc-c")}</summary><div class="acc-b">${body}</div></details>`}
function wireAcc(root){root.querySelectorAll("details.acc").forEach(d=>d.addEventListener("toggle",()=>{try{sessionStorage.setItem("acc-"+d.dataset.acc,d.open?"1":"0")}catch(e){}}))}
const tutorName=id=>(S.tutors.find(x=>x.id===id)||(S.pending||[]).find(x=>x.id===id)||{}).name||nm(id)||"";
function certAdminItem(c){return `<div class="item certi"><div class="row" style="margin:0"><span><b>${esc(tutorName(c.tutor_id))}</b> <span class="tag">· ${esc(t("ck_"+c.kind))} · ${esc(c.file_name)} · ${esc(when(c.created_at))}</span></span><span class="pill ${c.status==="approved"?"p-ok":c.status==="pending"?"p-wait":"p-no"}">${esc(t("cs_"+c.status))}</span></div>
  <div class="row" style="justify-content:flex-start;margin:8px 0 0"><button type="button" class="btn alt sm" data-cview="${esc(c.path)}">${ii("eye")}${esc(t("openFile"))}</button>
  ${c.status==="pending"?`<input data-cnote="${esc(c.id)}" placeholder="${esc(t("notePh"))}" style="max-width:260px"><button type="button" class="btn sm" data-crev="${esc(c.id)}" data-ok="1">${ii("badge")}${esc(t("certApprove"))}</button><button type="button" class="btn alt sm" data-crev="${esc(c.id)}" data-ok="0">${esc(t("reject"))}</button>`:""}</div></div>`}
let ATQ="",ABS="all",ABQ="";
// every rejection needs a reason; the person sees it in their notification
function askReason(title,pre=""){return new Promise(res=>{sheetOpen(`<h3 style="margin-top:0">${esc(title)}</h3><p class="tag">${esc(t("reasonHint"))}</p>
  <form class="f" id="rsnF"><textarea id="rsnT" rows="3" maxlength="300" required placeholder="${esc(t("reasonPh"))}">${esc(pre)}</textarea>
  <div class="row" style="justify-content:flex-end"><button type="button" class="btn alt" id="rsnX">${esc(t("cancel"))}</button><button class="btn" id="rsnGo">${esc(t("rejectSend"))}</button></div></form>`);
  let done=false;const fin=v=>{if(done)return;done=true;closeM();res(v)};$("#rsnT").focus();
  $("#rsnX").onclick=()=>fin(null);$("#rsnF").onsubmit=e=>{e.preventDefault();const v=$("#rsnT").value.trim();if(!v)return toast(t("reasonNeed"));fin(v)};
  const mo=$("#modal");const w=new MutationObserver(()=>{if(!mo.classList.contains("on")){w.disconnect();fin(null)}});w.observe(mo,{attributes:true,attributeFilter:["class"]})})}
function renderAdmin(){
  if(!isAdmin()){$("#app").innerHTML=`<section class="band"><div class="wrap"><div class="empty">${esc(t("notAdmin"))}</div></div></section>`;return}
  const pb=S.bookings.filter(b=>b.problem_status==="open");const pc=(S.aCerts||[]).filter(c=>c.status==="pending");
  const pendItem=x=>`<div class="item"><div class="who">${avatarHtml(x.photo_url,x.name,x.id)}<span class="tag">${okPub(x.photo_url)?"":esc(t("noPhoto"))} ${okPub(x.video_url)?"":esc(t("noVideo"))}</span></div>${okPub(x.video_url)?`<video class="intro sm" controls preload="metadata" playsinline src="${esc(x.video_url)}"></video>`:""}<div class="row" style="margin:0"><b>${esc(x.name)} · ${flagImg(x.country)} ${esc(ctryName(x.country))} · ${esc(money(x.price))}</b><div style="display:flex;gap:6px"><button class="btn sm" data-ts="live" data-id="${esc(x.id)}">${esc(t("approve"))}</button><button class="btn alt sm" data-ts="rejected" data-id="${esc(x.id)}">${esc(t("reject"))}</button></div></div><div>${esc(x.headline)}</div><div class="tag">${(x.subjects||[]).map(subName).map(esc).join(" · ")} — ${(x.languages||[]).map(lgName).map(esc).join(" · ")}</div><div class="tag">${esc(t("hoursH"))}: ${nf((x.slots||[]).length)} ${esc(t("lessonsPerWeek"))}</div><div class="tag" style="white-space:pre-line">${esc(x.bio)}</div></div>`;
  const revItem=r=>`<div class="item rev"><div class="row" style="margin:0"><div class="rv-h">${starRow(r.rating)}<b>${esc((S.tutors.find(x=>x.id===r.tutor_id)||{}).name||"")}</b><small>${esc(t("byL"))} ${esc(r.student_name||"")} · ${esc(day(new Date(r.created_at)))}</small>${r.hidden?`<span class="pill p-no">${esc(t("hiddenL"))}</span>`:""}</div><button class="btn alt sm" data-rvh="${esc(r.id)}" data-h="${r.hidden?0:1}">${esc(t(r.hidden?"showRev":"hideRev"))}</button></div>${r.body?`<p>${esc(r.body)}</p>`:""}${r.reply?`<div class="rv-r"><b>${esc(t("tReply"))}</b> <span>${esc(r.reply)}</span></div>`:""}</div>`;
  const hasCert=id=>(S.aCerts||[]).some(c=>c.tutor_id===id&&c.status==="approved");
  const tutItem=x=>`<div class="item"><div class="row" style="margin:0"><div class="who">${avatarHtml(x.photo_url,x.name,x.id)}<div><b>${esc(x.name)}</b>${vTag(x)}<span>${flagImg(x.country)} ${esc(ctryName(x.country))} · ${esc(money(x.price))}${x.is_demo?` · <span class="pill">${esc(t("demoL"))}</span>`:""}</span><span class="tag">${esc(seenText(x.last_seen_at))}</span></div></div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">${x.verified||hasCert(x.id)?`<button class="btn ${x.verified?"alt":""} sm" data-ver="${esc(x.id)}" data-on="${x.verified?0:1}">${x.verified?ii("x")+esc(t("unverifyB")):ii("badge")+esc(t("verifyB"))}</button>`:`<span class="tag">${esc(t("noCertYet"))}</span>`}<div class="stat mini"><b>${esc(String(doneN(x.id)))}</b>${esc(t("lessonsDone"))}</div></div></div>${x.verified&&x.verified_at?`<div class="tag">${esc(t("verifiedOn"))} ${esc(day(new Date(x.verified_at)))}</div>`:""}</div>`;
  const q0=(ATQ||"").trim().toLowerCase();
  const tutList=[...S.tutors].filter(x=>!q0||(x.name||"").toLowerCase().includes(q0)).sort((a,b)=>doneN(b.id)-doneN(a.id));
  const bkList=S.bookings.filter(b=>(ABS==="all"||b.status===ABS)&&(!ABQ||((b.tutors?.name||"")+" "+(nm(b.student_id)||b.student_name||"")).toLowerCase().includes(ABQ.toLowerCase())));
  const bkItem=b=>`<div class="item"><div class="row" style="margin:0"><b>${b.lesson_at?esc(when(b.lesson_at)):esc(slotName(b.slot))} · ${esc(b.tutors?.name||"")} · ${esc(nm(b.student_id)||b.student_name)}</b>${pill(b.status)}</div>
  <div class="tag">${b.amount_egp?esc(money(b.amount_egp))+" · ":""}${b.kind==="trial"?esc(t(b.free_trial?"freeTrialL":"trialL"))+" · ":""}WhatsApp: <span dir="ltr">${esc(wa(b.student_id))}</span>${b.note?" — "+esc(b.note):""}</div>
  ${b.status==="paid"?`<div class="row" style="justify-content:flex-start"><button class="btn sm" data-done="${esc(b.id)}">${esc(t("completeNow"))}</button><button class="btn alt sm" data-cancel="${esc(b.id)}">${esc(t("cancelRefund"))}</button></div>
  <div class="adm"><div><label class="tag">${esc(t("meet"))}</label><input data-f="meet" data-b="${esc(b.id)}" dir="ltr" placeholder="https://meet.google.com/…" value="${esc(b.meet_link||"")}"></div><div style="align-self:end"><button class="btn alt sm" data-save="${esc(b.id)}">${esc(t("save"))}</button></div></div>`:""}</div>`;
  $("#app").innerHTML=`<section class="band"><div class="wrap"><h2>${esc(t("aH"))}</h2>
  <div class="stats" style="grid-template-columns:repeat(4,minmax(0,1fr))"><div class="stat"><b>${S.tutors.length}</b>${esc(t("live"))}</div><div class="stat"><b>${S.pending.length}</b>${esc(t("pend"))}</div><a class="stat" href="#money" style="text-decoration:none;color:inherit"><b>${S.aTop.length}</b>${esc(t("pTop"))}</a><a class="stat" href="#money" style="text-decoration:none;color:inherit"><b>${S.aWd.length}</b>${esc(t("pWd"))}</a></div>
  <div class="accs">
  ${accSec("pb","alert",t("pbAdminH"),pb.length,pb.length?`<div class="list">${paged("aPb",pb,problemItem)}</div>`:`<div class="empty">${esc(t("noPend"))}</div>`,{open:pb.length>0,urgent:true})}
  ${accSec("pend","user",t("pendH"),S.pending.length,S.pending.length?`<div class="list">${paged("aPend",S.pending,pendItem)}</div>`:`<div class="empty">${esc(t("noPend"))}</div>`,{open:S.pending.length>0,urgent:true})}
  ${accSec("upd","refresh",t("updH"),S.aUpd.length,S.aUpd.length?`<div class="list">${paged("aUpd",S.aUpd,updItem)}</div>`:`<div class="empty">${esc(t("noPend"))}</div>`,{open:S.aUpd.length>0,urgent:true})}
  ${accSec("cert","certificate",t("certAdminH"),pc.length,`<p class="tag">${esc(t("certAdminSub"))}</p>${(S.aCerts||[]).length?`<div class="list">${paged("aCert",[...pc,...(S.aCerts||[]).filter(c=>c.status!=="pending")],certAdminItem)}</div>`:`<div class="empty">${esc(t("noPend"))}</div>`}`,{open:pc.length>0,urgent:true})}
  ${accSec("tut","users",t("teachersH"),S.tutors.length,`<input id="atq" placeholder="${esc(t("searchPh"))}" value="${esc(ATQ)}" style="max-width:320px;margin-bottom:10px"><div class="list">${tutList.length?paged("aTut",tutList,tutItem):`<div class="empty">${esc(t("noMatch"))}</div>`}</div>`)}
  ${accSec("rev","star",t("revAdminH"),(S.aRevs||[]).length,(S.aRevs||[]).length?`<div class="list">${paged("aRev",S.aRevs,revItem)}</div>`:`<div class="empty">${esc(t("noReviews"))}</div>`)}
  ${accSec("bk","calendar",t("allBk"),S.bookings.length,`<div class="row" style="justify-content:flex-start;margin:0 0 10px"><select id="abs">${["all","paid","completed","cancelled"].map(k=>`<option value="${k}"${ABS===k?" selected":""}>${esc(k==="all"?t("allL"):t("st_"+k))}</option>`).join("")}</select><input id="abq" placeholder="${esc(t("searchNameL"))}" value="${esc(ABQ)}" style="max-width:280px"></div><div class="list">${bkList.length?paged("aBk",bkList,bkItem):`<div class="empty">${esc(t("noBk"))}</div>`}</div>`)}
  </div></div></section>`;
  wireAcc($("#app"));
  {const tq=$("#atq");tq.oninput=()=>{ATQ=tq.value;PG.aTut=1;clearTimeout(tq._t);tq._t=setTimeout(()=>{renderAdmin();const n=$("#atq");n.focus();n.setSelectionRange(n.value.length,n.value.length)},250)}}
  $("#abs").onchange=e=>{ABS=e.target.value;PG.aBk=1;renderAdmin()};
  {const bq=$("#abq");bq.oninput=()=>{ABQ=bq.value;PG.aBk=1;clearTimeout(bq._t);bq._t=setTimeout(()=>{renderAdmin();const n=$("#abq");n.focus();n.setSelectionRange(n.value.length,n.value.length)},250)}}
  $("#app").querySelectorAll("[data-cview]").forEach(b=>b.onclick=()=>openPrivate("certs",b.dataset.cview));
  $("#app").querySelectorAll("[data-crev]").forEach(btn=>btn.onclick=async()=>{const id=btn.dataset.crev;let note=(document.querySelector(`[data-cnote="${CSS.escape(id)}"]`)?.value||"").trim();
    if(btn.dataset.ok==="1"){if(!confirmTap(btn))return}else{note=await askReason(t("rejCertH"),note);if(!note)return}
    adminRun(btn,()=>q(sb.rpc("admin_review_cert",{p_id:id,p_ok:btn.dataset.ok==="1",p_note:note})))});
  $("#app").querySelectorAll("[data-done]").forEach(btn=>btn.onclick=()=>{if(!confirmTap(btn))return;adminRun(btn,()=>q(sb.rpc("admin_complete_booking",{p_id:btn.dataset.done})))});
  $("#app").querySelectorAll("[data-cancel]").forEach(btn=>btn.onclick=()=>{if(!confirmTap(btn))return;adminRun(btn,()=>q(sb.rpc("admin_cancel_booking",{p_id:btn.dataset.cancel})))});
  $("#app").querySelectorAll("[data-pres]").forEach(btn=>btn.onclick=()=>{if(!confirmTap(btn))return;const id=btn.dataset.pres;const note=(document.querySelector(`[data-pnote="${CSS.escape(id)}"]`)?.value||"").trim();
    adminRun(btn,()=>q(sb.rpc("admin_resolve_problem",{p_id:id,p_outcome:btn.dataset.o,p_note:note})))});
  $("#app").querySelectorAll("[data-att]").forEach(btn=>btn.onclick=async()=>{btn.disabled=true;try{await fnCall("attendance",{booking_id:btn.dataset.att});await refresh()}catch(e){fail(e);btn.disabled=false}});
  $("#app").querySelectorAll("[data-upd]").forEach(btn=>btn.onclick=async()=>{const id=+btn.dataset.upd;let note=(document.querySelector(`[data-unote="${id}"]`)?.value||"").trim();
    if(btn.dataset.ok==="1"){if(!confirmTap(btn))return}else{note=await askReason(t("rejUpdH"),note);if(!note)return}
    adminRun(btn,()=>q(sb.rpc("admin_review_tutor_update",{p_id:id,p_approve:btn.dataset.ok==="1",p_note:note})))});
  $("#app").querySelectorAll("[data-rvh]").forEach(btn=>btn.onclick=()=>adminRun(btn,()=>q(sb.rpc("admin_hide_review",{p_id:btn.dataset.rvh,p_hidden:btn.dataset.h==="1"}))));
  $("#app").querySelectorAll("[data-ver]").forEach(btn=>btn.onclick=()=>{if(btn.dataset.on==="0"&&!confirmTap(btn))return;adminRun(btn,()=>q(sb.rpc("admin_set_verified",{p_id:btn.dataset.ver,p_on:btn.dataset.on==="1"})))});
  $("#app").querySelectorAll("[data-ts]").forEach(btn=>btn.onclick=async()=>{let note="";if(btn.dataset.ts==="rejected"){note=await askReason(t("rejTutH"));if(!note)return}
    adminRun(btn,()=>q(sb.rpc("admin_set_tutor_status",{p_id:btn.dataset.id,p_status:btn.dataset.ts,p_note:note})))});
  $("#app").querySelectorAll("[data-save]").forEach(btn=>btn.onclick=()=>{const id=btn.dataset.save;const meet=document.querySelector(`[data-f=meet][data-b="${CSS.escape(id)}"]`).value.trim();
    if(meet&&!https(meet))return toast(t("badLink"));adminRun(btn,()=>q(sb.from("bookings").update({meet_link:meet||null}).eq("id",id)))});
}
function renderMoney(){
  if(!isAdmin()){$("#app").innerHTML=`<section class="band"><div class="wrap"><div class="empty">${esc(t("notAdmin"))}</div></div></section>`;return}
  const st=S.settings||{},m=S.summary||{};
  const box=(v,l)=>`<div class="stat"><b>${esc(money(v))}</b>${esc(t(l))}</div>`;
  $("#app").innerHTML=`<section class="band"><div class="wrap"><h2>${esc(t("moneyH"))}</h2>
  <div class="stats" style="grid-template-columns:repeat(3,minmax(0,1fr))">${box(m.commission_earned,"mComm")}${box(m.held_upcoming,"mHeld")}${box(m.student_balances,"mStu")}${box(m.teacher_balances,"mTea")}${box(m.topups_total,"mTop")}${box(m.withdrawals_paid,"mWd")}${box(m.packages_held,"mPkg")}</div>
  <div class="stats" style="grid-template-columns:repeat(3,minmax(0,1fr))"><div class="stat"><b>${esc(money(m.trial_income))}</b>${esc(t("mTrial"))}<small class="tag" style="display:block">${esc(t("mTrialN").replace("{n}",nf(m.trial_count||0)))}</small></div>${box(m.trial_upcoming,"mTrialUp")}<div class="stat"><b>${esc(money((+m.commission_earned||0)+(+m.trial_income||0)))}</b>${esc(t("mTotal"))}</div></div>

  <div class="accs">${accSec("mtop","receipt",t("topReqH"),S.aTop.length,S.aTop.length?`<div class="list">${paged("mTop",S.aTop,x=>`<div class="item"><div class="row" style="margin:0"><b>${esc(money(x.amount))} · ${esc(mName(x.method))} · ${esc(nm(x.user_id))}</b><div style="display:flex;gap:6px"><button class="btn sm" data-top="${esc(x.id)}" data-ok="1">${esc(t("approve"))}</button><button class="btn alt sm" data-top="${esc(x.id)}" data-ok="0">${esc(t("reject"))}</button></div></div><div class="tag">${esc(t("ref"))}: <b dir="ltr">${esc(x.reference)}</b> · ${esc(when(x.created_at))} · WhatsApp: <span dir="ltr">${esc(wa(x.user_id))}</span></div><div class="row" style="justify-content:flex-start;margin:6px 0 0">${x.receipt_path?`<button type="button" class="btn alt sm" data-rcpt="${esc(x.receipt_path)}">${ii("receipt")}${esc(t("rcptView"))}</button>`:`<span class="tag">${esc(t("rcptNone"))}</span>`}</div><div class="tag">${esc(t("checkFirst"))}</div></div>`)}</div>`:`<div class="empty">${esc(t("noPend"))}</div>`,{open:S.aTop.length>0,urgent:true})}

  ${accSec("mwd","cash",t("wdReqH"),S.aWd.length,S.aWd.length?`<div class="list">${paged("mWd",S.aWd,x=>`<div class="item"><div class="row" style="margin:0"><b>${esc(money(x.amount))} · ${esc(mName(x.method))} · ${esc(nm(x.user_id))}</b><div style="display:flex;gap:6px"><button class="btn sm" data-wd="${esc(x.id)}" data-ok="1">${esc(t("markSent"))}</button><button class="btn alt sm" data-wd="${esc(x.id)}" data-ok="0">${esc(t("reject"))}</button></div></div><div class="tag">${esc(when(x.created_at))} · WhatsApp: <span dir="ltr">${esc(wa(x.user_id))}</span></div><div class="paycard sm"><div class="pc-h"><span>${PAYICON[x.method]||""}</span><b>${esc(t("payTo"))}</b></div><div style="white-space:pre-line">${esc(x.details)}</div></div><div class="tag">${esc(t("sendFirst"))}</div></div>`)}</div>`:`<div class="empty">${esc(t("noPend"))}</div>`,{open:S.aWd.length>0,urgent:true})}

  <details class="acc" data-acc="mpromo"${accOpen("mpromo")==="1"?" open":""}><summary>${ii("gift")}<span class="acc-t">${esc(t("promoAdminH"))}</span>${ic("chevDown","acc-c")}</summary><div class="acc-b"><div class="paycard" id="promoAdm" style="margin:0"></div></div></details>
  <details class="acc" data-acc="mset"${accOpen("mset")==="1"?" open":""}><summary>${ii("gear")}<span class="acc-t">${esc(t("setH"))}</span>${ic("chevDown","acc-c")}</summary><div class="acc-b">
  <p class="tag" style="margin-top:0">${esc(t("setHelp"))}</p>
  <form class="f" id="sf">${["instapay","wallet","bank"].map(mm=>`<fieldset class="paycard"><legend><span>${PAYICON[mm]}</span> ${esc(mName(mm))}</legend><div class="two">${PAYF[mm].map(([k,l])=>`<div><label for="s_${k}">${esc(t(l))}</label>${k==="wallet_provider"?`<select id="s_${k}"><option value=""></option>${WALLETS.map(w=>`<option>${esc(w)}</option>`).join("")}</select>`:`<input id="s_${k}" maxlength="${k==="bank_note"?200:80}" dir="${/name|holder|branch|note/.test(k)?"auto":"ltr"}" placeholder="${esc(t(l+"Ph")!==l+"Ph"?t(l+"Ph"):"")}">`}</div>`).join("")}</div></fieldset>`).join("")}
  <div><label for="s_pay_note">${esc(t("payNote"))}</label><textarea id="s_pay_note" maxlength="300" placeholder="${esc(t("payNotePh"))}"></textarea></div>
  <div class="two"><div><label for="s_email">${esc(t("contactEmail"))}</label><input id="s_email" type="email" maxlength="120" dir="ltr"></div><div><label for="s_cwa">${esc(t("contactWa"))}</label><input id="s_cwa" type="tel" data-cc maxlength="30" dir="ltr"></div></div>
  <label class="agree notice wait" style="margin:0"><input type="checkbox" id="s_test"> <span><b>${esc(t("testJoinL"))}</b>${esc(t("testJoinHelp"))}</span></label>
  <label class="agree notice" style="margin:8px 0 0"><input type="checkbox" id="s_free"> <span><b>${esc(t("freeTrialAdminL"))}</b> — ${esc(t("freeTrialAdminHelp"))}</span></label>
  <div><label for="s_hold">${esc(t("holdL"))}</label><input id="s_hold" type="number" min="1" max="168" step="1" dir="ltr" style="max-width:140px"><div class="tag">${esc(t("holdHelp"))}</div></div>
  <div><label for="scomm">${esc(t("comm"))}</label><input id="scomm" type="number" min="0" max="99" step="1" dir="ltr" style="max-width:140px"></div>
  <div class="two"><div><label for="s_p5">${esc(t("pkg5L"))}</label><input id="s_p5" type="number" min="0" max="50" step="1" dir="ltr" style="max-width:140px"></div><div><label for="s_p10">${esc(t("pkg10L"))}</label><input id="s_p10" type="number" min="0" max="50" step="1" dir="ltr" style="max-width:140px"></div></div>
  <div class="tag" style="margin-top:-6px">${esc(t("pkgSetHelp"))}</div>
  <div><label>${esc(t("fxAdminL"))}</label><div class="fxgrid">${FXC.filter(c=>c!=="EGP").map(c=>`<div><label for="fx_${c}" class="tag">1 ${c} = ? EGP</label><input id="fx_${c}" type="number" min="0" step="any" dir="ltr"></div>`).join("")}</div><div class="tag">${esc(t("fxAdminHelp"))}</div></div>
  <div><button class="btn sm" id="ssave">${esc(t("saveSet"))}</button></div></form></div></details></div></div></section>`;
  wireAcc($("#app"));$("#app").querySelectorAll("[data-rcpt]").forEach(b=>b.onclick=()=>openPrivate("receipts",b.dataset.rcpt));
  drawPromoAdmin($("#promoAdm"));FXC.filter(c=>c!=="EGP").forEach(c=>{const el=$("#fx_"+c);if(el)el.value=(st.fx||{})[c]??""});
  const pi0=payInfo();const KEYS=[...PAYF.instapay,...PAYF.wallet,...PAYF.bank].map(x=>x[0]).concat(["pay_note"]);
  KEYS.forEach(k=>{const el=$("#s_"+k);if(el)el.value=pi0[k]||""});$("#scomm").value=st.commission_pct??0;$("#s_email").value=st.contact_email||"";$("#s_cwa").value=st.contact_whatsapp||"";$("#s_hold").value=st.payout_hold_hours??24;$("#s_test").checked=!!st.test_join_anytime;if($("#s_free"))$("#s_free").checked=st.free_first_trial!==false;$("#s_p5").value=st.pkg5_pct??5;$("#s_p10").value=st.pkg10_pct??10;
  $("#sf").onsubmit=e=>{e.preventDefault();const c=Math.min(99,Math.max(0,+$("#scomm").value||0));
    const pi={};KEYS.forEach(k=>{const v=($("#s_"+k)?.value||"").trim();if(v)pi[k]=v});
    const legacyBank=PAYF.bank.filter(([k])=>pi[k]).map(([k,l])=>t(l)+": "+pi[k]).join("\n");
    adminRun($("#ssave"),()=>q(sb.from("settings").update({pay_info:pi,contact_email:$("#s_email").value.trim(),contact_whatsapp:$("#s_cwa").value.trim(),test_join_anytime:$("#s_test").checked,...($("#s_free")?{free_first_trial:$("#s_free").checked}:{}),fx:Object.fromEntries(FXC.filter(c=>c!=="EGP").map(c=>[c,+($("#fx_"+c)?.value||0)]).filter(([,v])=>v>0)),pkg5_pct:Math.min(50,Math.max(0,Math.round(+$("#s_p5").value||0))),pkg10_pct:Math.min(50,Math.max(0,Math.round(+$("#s_p10").value||0))),payout_hold_hours:Math.min(168,Math.max(1,Math.round(+$("#s_hold").value||24))),instapay_address:pi.instapay_handle||pi.instapay_phone||"",bank_details:legacyBank,commission_pct:c}).eq("id",1)))};
  $("#app").querySelectorAll("[data-top]").forEach(btn=>btn.onclick=async()=>{const ok=btn.dataset.ok==="1";let note="";if(ok){if(!confirmTap(btn))return}else{note=await askReason(t("rejTopH"));if(!note)return}adminRun(btn,()=>q(sb.rpc("admin_review_topup",{p_id:btn.dataset.top,p_approve:ok,p_note:note})))});
  $("#app").querySelectorAll("[data-wd]").forEach(btn=>btn.onclick=async()=>{const ok=btn.dataset.ok==="1";let note="";if(ok){if(!confirmTap(btn))return}else{note=await askReason(t("rejWdH"));if(!note)return}adminRun(btn,()=>q(sb.rpc("admin_review_withdrawal",{p_id:btn.dataset.wd,p_paid:ok,p_note:note})))});
}

// ---------- Legal pages: terms, privacy, refunds ----------
const LEGAL_DATE={en:"5 December 2026",ar:"5 ديسمبر 2026"};
const LEGAL={
 terms:{en:{t:"Terms of Use",s:[
  ["1. About Darsak","Darsak (درسك) is an online marketplace that connects students with independent teachers for one-to-one online lessons. Darsak is not a school and does not employ the teachers; each teacher is responsible for the content and quality of their own lessons."],
  ["2. Accounts","You must give true information (name, email, WhatsApp number) and keep your password private. One person, one account. Users under 18 may use Darsak only with the permission and supervision of a parent or guardian, who accepts these terms on their behalf. We may suspend or remove accounts that break these terms."],
  ["3. Teachers","Teachers must give accurate information about themselves, their experience and their subjects, upload a real photo and intro video, and teach the lessons they accept. Every new profile and every later change is reviewed by Darsak before students can see it. Teachers set their own price (up to 5,000 EGP per lesson). Darsak keeps a service commission of {comm}% from each paid regular lesson (trial lessons are kept fully by Darsak); the rest is added to the teacher's balance and paid out on request."],
  ["4. Lessons and payments","Students add money to their Darsak balance by InstaPay, mobile wallet or bank transfer. A top-up appears in the balance after we confirm the transfer. Booking a lesson takes its price from the balance immediately. The first lesson a student books with each teacher is a 25-minute trial lesson at half the teacher's price; the trial fee is kept by Darsak and is not paid to the teacher. Every other lesson lasts 50 minutes and takes place in Darsak's private classroom (video and whiteboard). Lessons are not recorded. The money for a lesson is released to the teacher {hold} hours after the lesson starts, unless a problem is reported (see the Refund Policy)."],
  ["5. Cancelling and moving lessons","Cancellations, reschedules and refunds follow the Refund & Cancellation Policy, which is part of these terms."],
  ["6. Behaviour","Be respectful. Do not share offensive, sexual, violent or illegal content; do not harass anyone; do not record a lesson without the other person's clear permission. Students and teachers must not arrange or pay for lessons outside Darsak with people they met on Darsak. Messages and the classroom are for teaching only."],
  ["7. Content","You keep the rights to what you upload (photos, videos, worksheets). You allow Darsak to show it on the site as needed to run the service, for example showing a teacher's photo and intro video to students. Do not upload material you have no right to share."],
  ["8. Our responsibility","We work to keep Darsak available and safe, but the service is provided as it is. We are not responsible for internet or device problems on your side, or for the content of lessons given by independent teachers. Our total responsibility to you for any claim is limited to the amount you paid through Darsak in the 3 months before the claim."],
  ["9. Changes","We may update these terms. When we make important changes we will show a notice on the site. Using Darsak after the change means you accept the new terms."],
  ["10. Law and contact","These terms follow the laws of the Arab Republic of Egypt. Questions or complaints: {contact}."]]},
 ar:{t:"شروط الاستخدام",s:[
  ["1. عن درسك","درسك منصة إلكترونية تربط الطلاب بمدرّسين مستقلين لدروس فردية أونلاين. درسك ليست مدرسة ولا توظّف المدرّسين؛ كل مدرّس مسؤول عن محتوى وجودة دروسه."],
  ["2. الحسابات","يجب إدخال بيانات صحيحة (الاسم، البريد الإلكتروني، رقم واتساب) والحفاظ على سرية كلمة المرور. حساب واحد لكل شخص. يمكن لمن هم دون 18 عامًا استخدام درسك فقط بموافقة وإشراف ولي الأمر، الذي يوافق على هذه الشروط نيابةً عنهم. يحق لنا إيقاف أو حذف الحسابات التي تخالف هذه الشروط."],
  ["3. المدرّسون","يجب على المدرّس تقديم معلومات صحيحة عن نفسه وخبرته وموادّه، ورفع صورة حقيقية وفيديو تعريفي، والالتزام بالدروس التي يقبلها. تتم مراجعة كل ملف جديد وكل تعديل لاحق من درسك قبل ظهوره للطلاب. يحدد المدرّس سعره بنفسه (حتى 5,000 ج.م للدرس). تحتفظ درسك بعمولة خدمة قدرها {comm}% من كل درس عادي مدفوع (وتحتفظ بكامل رسوم الدروس التجريبية)، ويُضاف الباقي إلى رصيد المدرّس ويُصرف عند الطلب."],
  ["4. الدروس والدفع","يشحن الطالب رصيده في درسك عبر إنستاباي أو المحافظ الإلكترونية أو التحويل البنكي، ويظهر الشحن في الرصيد بعد تأكيدنا للتحويل. عند حجز درس يُخصم سعره من الرصيد فورًا. أول درس يحجزه الطالب مع كل مدرّس هو درس تجريبي مدته 25 دقيقة بنصف سعر المدرّس، وتحتفظ درسك برسوم الدرس التجريبي ولا تُدفع للمدرّس. مدة باقي الدروس 50 دقيقة وتتم في فصل درسك الخاص (فيديو وسبورة). لا يتم تسجيل الدروس. يُحوَّل مبلغ الدرس إلى المدرّس بعد {hold} ساعة من بدايته، ما لم يتم الإبلاغ عن مشكلة (راجع سياسة الاسترداد)."],
  ["5. إلغاء الدروس وتغيير مواعيدها","يخضع الإلغاء وتغيير المواعيد والاسترداد لسياسة الاسترداد والإلغاء، وهي جزء من هذه الشروط."],
  ["6. السلوك","التزم بالاحترام. يُمنع نشر أي محتوى مسيء أو جنسي أو عنيف أو مخالف للقانون، ويُمنع التحرش بأي شخص، ويُمنع تسجيل الدرس دون موافقة واضحة من الطرف الآخر. لا يجوز للطلاب أو المدرّسين الاتفاق على دروس أو دفع مقابلها خارج درسك مع أشخاص تعرّفوا عليهم من خلال درسك. الرسائل والفصل مخصصان للتعليم فقط."],
  ["7. المحتوى","تحتفظ بحقوق ما ترفعه (صور، فيديوهات، أوراق عمل)، وتسمح لدرسك بعرضه على الموقع بالقدر اللازم لتشغيل الخدمة، مثل عرض صورة المدرّس وفيديوه التعريفي للطلاب. لا ترفع محتوى لا تملك حق مشاركته."],
  ["8. مسؤوليتنا","نعمل على أن تكون درسك متاحة وآمنة، لكن الخدمة تُقدَّم كما هي. لسنا مسؤولين عن مشاكل الإنترنت أو الأجهزة لديك، ولا عن محتوى الدروس التي يقدمها المدرّسون المستقلون. أقصى مسؤولية علينا تجاهك عن أي مطالبة هي المبلغ الذي دفعته عبر درسك خلال الأشهر الثلاثة السابقة للمطالبة."],
  ["9. التعديلات","قد نحدّث هذه الشروط، وعند إجراء تغييرات مهمة سنعرض تنبيهًا على الموقع. استمرارك في استخدام درسك بعد التغيير يعني موافقتك على الشروط الجديدة."],
  ["10. القانون والتواصل","تخضع هذه الشروط لقوانين جمهورية مصر العربية. للأسئلة أو الشكاوى: {contact}."]]}},
 privacy:{en:{t:"Privacy Policy",s:[
  ["What we collect","• Account: name, email, WhatsApp number, password (stored encrypted by our login provider), role (student/teacher).\n• Profile: photo; for teachers also intro video, bio, subjects, languages, times and price.\n• Lessons: bookings, times, notes you write, whiteboard drawings and files you upload during a lesson.\n• Money: top-up and withdrawal requests, the transfer references and payout details you enter, and your balance history.\n• Messages you send on Darsak.\n• Usage: when a teacher's profile is shown or opened (counted once per person per day, to give teachers statistics), and when each person opened the lesson classroom."],
  ["What we don't collect","We do not record the video or audio of lessons. We do not store card numbers. We do not sell your data."],
  ["Why we use it","To run your account, show teacher profiles, book and hold lessons, move money between balances, prevent fraud and settle problems with lessons, send you important service messages, and improve Darsak."],
  ["Who can see it","• Teachers' public profiles (name, photo, video, bio, price, times) are visible to everyone.\n• A teacher sees the name of students who book or message them; a student sees the teacher's profile.\n• Darsak administrators can see accounts, lessons, payments and lesson reports to run the service and resolve problems.\n• Service providers that host Darsak for us: Supabase (database, files and login), Daily.co (video classroom), GitHub Pages (website). They process data only to provide their service."],
  ["How long we keep it","While your account is active. If an account is removed, we may keep lesson and payment records for as long as needed for accounting, legal duties and settling disputes."],
  ["Your rights","Under Egypt's Personal Data Protection Law (No. 151 of 2020) you can ask to see, correct or delete your personal data, or object to how we use it. You can edit most of it yourself on the My account / My profile pages. For anything else contact {contact}."],
  ["Children","Students under 18 should use Darsak with a parent's or guardian's permission. Parents can contact us to see or delete their child's data."],
  ["Security","Data is sent over encrypted connections (HTTPS), access is restricted by account, and lesson rooms are private to the student and teacher of that lesson. No system is 100% secure, so please use a strong password."],
  ["Changes","We will post any update to this policy on this page with a new date."]]},
 ar:{t:"سياسة الخصوصية",s:[
  ["ما الذي نجمعه","• الحساب: الاسم، البريد الإلكتروني، رقم واتساب، كلمة المرور (محفوظة مشفّرة لدى مزوّد تسجيل الدخول)، ونوع الحساب (طالب/مدرّس).\n• الملف الشخصي: الصورة؛ وللمدرّسين أيضًا الفيديو التعريفي والنبذة والمواد واللغات والمواعيد والسعر.\n• الدروس: الحجوزات والمواعيد والملاحظات التي تكتبها، ورسومات السبورة والملفات التي ترفعها أثناء الدرس.\n• المال: طلبات الشحن والسحب، وأرقام مرجع التحويل وبيانات استلام الأرباح التي تدخلها، وسجل رصيدك.\n• الرسائل التي ترسلها على درسك.\n• الاستخدام: ظهور ملف المدرّس أو فتحه (يُحتسب مرة واحدة لكل شخص يوميًا لتقديم إحصائيات للمدرّسين)، ووقت دخول كل طرف إلى فصل الدرس."],
  ["ما لا نجمعه","لا نسجّل الفيديو أو الصوت في الدروس، ولا نحفظ أرقام البطاقات، ولا نبيع بياناتك."],
  ["لماذا نستخدمها","لتشغيل حسابك، وعرض ملفات المدرّسين، وحجز الدروس وإقامتها، وتحويل الأموال بين الأرصدة، ومنع الاحتيال وحل مشاكل الدروس، وإرسال رسائل مهمة عن الخدمة، وتحسين درسك."],
  ["من يمكنه رؤيتها","• الملفات العامة للمدرّسين (الاسم، الصورة، الفيديو، النبذة، السعر، المواعيد) متاحة للجميع.\n• يرى المدرّس اسم الطالب الذي يحجز معه أو يراسله، ويرى الطالب ملف المدرّس.\n• يمكن لمسؤولي درسك الاطلاع على الحسابات والدروس والمدفوعات وبلاغات الدروس لتشغيل الخدمة وحل المشاكل.\n• مزوّدو الخدمة الذين يستضيفون درسك: Supabase (قاعدة البيانات والملفات وتسجيل الدخول)، وDaily.co (فصل الفيديو)، وGitHub Pages (الموقع). يعالجون البيانات فقط لتقديم خدماتهم."],
  ["مدة الاحتفاظ","طالما كان حسابك نشطًا. عند حذف حساب قد نحتفظ بسجلات الدروس والمدفوعات للمدة اللازمة للمحاسبة والالتزامات القانونية وحل النزاعات."],
  ["حقوقك","وفقًا لقانون حماية البيانات الشخصية المصري رقم 151 لسنة 2020، يحق لك طلب الاطلاع على بياناتك الشخصية أو تصحيحها أو حذفها أو الاعتراض على طريقة استخدامها. يمكنك تعديل معظمها بنفسك من صفحتي «حسابي» و«ملفي». لأي طلب آخر تواصل معنا: {contact}."],
  ["الأطفال","يجب أن يستخدم الطلاب دون 18 عامًا درسك بإذن ولي الأمر. يمكن لأولياء الأمور التواصل معنا للاطلاع على بيانات أبنائهم أو حذفها."],
  ["الأمان","تُنقل البيانات عبر اتصالات مشفّرة (HTTPS)، والوصول مقيّد حسب الحساب، وفصول الدروس خاصة بطالب ومدرّس الدرس فقط. لا يوجد نظام آمن بنسبة 100%، لذا استخدم كلمة مرور قوية."],
  ["التعديلات","سننشر أي تحديث لهذه السياسة في هذه الصفحة مع تاريخ جديد."]]}},
 refunds:{en:{t:"Refund & Cancellation Policy",s:[
  ["Your balance","Money you add stays in your Darsak balance and can be used for any lesson. If you want unused balance back, contact us; we return it to the same InstaPay, wallet or bank account it came from, usually within 7 working days."],
  ["Trial lessons","The first lesson with each teacher is a 25-minute trial at half price. The same cancellation and problem rules apply to it; any part of a trial that is not refunded is kept by Darsak, not paid to the teacher."],
  ["Student cancels","• 24 hours or more before the lesson: 100% back to your balance.\n• Less than 24 hours before: 50% back to your balance; the other 50% goes to the teacher for the reserved time.\n• After the lesson starts it can't be cancelled — use “Report a problem” instead."],
  ["Teacher cancels","If the teacher cancels at any time, the student gets 100% back."],
  ["Moving a lesson","• Students can move a lesson to another free time of the same teacher up to 24 hours before it starts (up to 3 times per lesson).\n• Teachers can ask to move a lesson; the student accepts or declines. If the student doesn't accept, they can cancel for a 100% refund."],
  ["Report a problem","After a lesson starts, the student has {hold} hours to press “Report a problem” (teacher didn't come, technical problem, lesson ended early, or other). The teacher's payment is held while we check. We look at both sides' messages and at the classroom attendance (who joined and for how long), then decide: pay the teacher, refund the student, or split 50/50. If a teacher never opens the classroom, the payment is held automatically for review."],
  ["Teacher payouts","Teacher earnings are released {hold} hours after the lesson starts when there is no problem. Teachers request a withdrawal from “My earnings”, and we send it by InstaPay, wallet or bank transfer, usually within 3 working days."],
  ["Contact","{contact}"]]},
 ar:{t:"سياسة الاسترداد والإلغاء",s:[
  ["رصيدك","المبالغ التي تشحنها تبقى في رصيدك على درسك ويمكن استخدامها لأي درس. إذا أردت استرداد الرصيد غير المستخدم تواصل معنا، وسنعيده إلى نفس حساب إنستاباي أو المحفظة أو البنك الذي جاء منه، عادةً خلال 7 أيام عمل."],
  ["الدروس التجريبية","أول درس مع كل مدرّس هو درس تجريبي مدته 25 دقيقة بنصف السعر، وتنطبق عليه نفس قواعد الإلغاء والإبلاغ عن المشاكل، وأي جزء غير مسترد من رسومه تحتفظ به درسك ولا يُدفع للمدرّس."],
  ["إلغاء الطالب","• قبل الدرس بـ 24 ساعة أو أكثر: استرداد 100% إلى رصيدك.\n• قبل الدرس بأقل من 24 ساعة: استرداد 50% إلى رصيدك، ويحصل المدرّس على الـ 50% الأخرى مقابل الوقت المحجوز.\n• بعد بداية الدرس لا يمكن الإلغاء — استخدم «الإبلاغ عن مشكلة» بدلًا من ذلك."],
  ["إلغاء المدرّس","إذا ألغى المدرّس الدرس في أي وقت، يسترد الطالب 100%."],
  ["تغيير موعد الدرس","• يمكن للطالب نقل الدرس إلى موعد متاح آخر لدى نفس المدرّس حتى 24 ساعة قبل بدايته (حتى 3 مرات لكل درس).\n• يمكن للمدرّس طلب تغيير الموعد، ويقبل الطالب أو يرفض. إذا لم يقبل الطالب يمكنه الإلغاء مع استرداد 100%."],
  ["الإبلاغ عن مشكلة","بعد بداية الدرس يكون أمام الطالب {hold} ساعة للضغط على «الإبلاغ عن مشكلة» (المدرّس لم يحضر، مشكلة تقنية، انتهى الدرس مبكرًا، أو غير ذلك). يتم تعليق مستحقات المدرّس أثناء المراجعة. نراجع أقوال الطرفين وسجل الحضور في الفصل (من دخل ولكم دقيقة)، ثم نقرر: الدفع للمدرّس، أو استرداد المبلغ للطالب، أو تقسيمه 50/50. إذا لم يفتح المدرّس الفصل إطلاقًا، يتم تعليق المبلغ تلقائيًا للمراجعة."],
  ["صرف أرباح المدرّسين","تُضاف أرباح المدرّس بعد {hold} ساعة من بداية الدرس إذا لم تكن هناك مشكلة. يطلب المدرّس السحب من صفحة «أرباحي»، ونحوّله عبر إنستاباي أو المحفظة أو البنك، عادةً خلال 3 أيام عمل."],
  ["التواصل","{contact}"]]}}};
function renderLegal(kind){
  const d=LEGAL[kind][lang]||LEGAL[kind].en;const st={...(S.pub||{}),...(S.settings||{})};
  const contact=[st.contact_email?`<a href="mailto:${esc(st.contact_email)}" dir="ltr">${esc(st.contact_email)}</a>`:"",st.contact_whatsapp?`WhatsApp <a href="https://wa.me/${esc(String(st.contact_whatsapp).replace(/[^0-9]/g,""))}" target="_blank" rel="noopener" dir="ltr">${esc(st.contact_whatsapp)}</a>`:""].filter(Boolean).join(" · ")||esc(t("contactUs"));
  const fill=x=>esc(x).replace(/\{comm\}/g,esc(String(st.commission_pct??20))).replace(/\{hold\}/g,esc(String(st.payout_hold_hours??24))).replace(/\{contact\}/g,contact).replace(/\n/g,"<br>");
  $("#app").innerHTML=`<section class="band legal"><div class="wrap"><nav class="lnav">${["terms","privacy","refunds"].map(k=>`<a href="#${k}" class="${k===kind?"on":""}">${esc((LEGAL[k][lang]||LEGAL[k].en).t)}</a>`).join("")}</nav>
   <article><h2>${esc(d.t)}</h2><p class="tag">${esc(t("lastUpd"))}: ${esc(LEGAL_DATE[lang]||LEGAL_DATE.en)}</p>${d.s.map(([h,b])=>`<h3>${esc(h)}</h3><p>${fill(b)}</p>`).join("")}</article></div></section>`;
}
function footerHtml(){const st={...(S.pub||{}),...(S.settings||{})};const lg=k=>esc((LEGAL[k][lang]||LEGAL[k].en).t);
  return `<div class="wrap fgrid"><div class="fbrand"><span class="logo"><i>د</i>${esc(t("brand"))}</span><p>${esc(t("footTag"))}</p>${st.contact_email?`<a href="mailto:${esc(st.contact_email)}" dir="ltr">${ii("mail")}${esc(st.contact_email)}</a>`:""}</div>
  <nav><b>${esc(t("footLearn"))}</b><a href="#find">${esc(t("findTutors"))}</a>${isStudent()?`<a href="#bookings">${esc(t("bookings"))}</a>`:""}<a href="#install">${esc(t("instH"))}</a></nav>
  ${isStudent()?"":`<nav><b>${esc(t("footTeach"))}</b><a href="#teach">${esc(t(isTutor()?"profile":"ctaB"))}</a>${isTutor()?`<a href="#insights">${esc(t("insightsNav"))}</a>`:""}</nav>`}
  <nav><b>${esc(t("footHelp"))}</b><a href="#faq">${esc(t("faqH"))}</a><a href="#settings">${esc(t("settingsH"))}</a><a href="#contact">${esc(t("contactH"))}</a>${["terms","privacy","refunds"].map(k=>`<a href="#${k}">${lg(k)}</a>`).join("")}</nav></div>
  <div class="wrap fcopy">© ${new Date().getFullYear()} ${esc(t("brand"))}</div>`}


// ---------- Teacher insights ----------
const VID=(()=>{try{let v=localStorage.getItem("darsak-vid");if(!v){v=Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem("darsak-vid",v)}return v}catch(e){return "x"+Math.random().toString(36).slice(2)}})();
const seenImp=new Set();let impT=null,impQ=[];
function logEvents(kind,ids){if(!sb||!ids||!ids.length)return;try{sb.rpc("log_tutor_events",{p_kind:kind,p_ids:ids,p_visitor:VID}).then(()=>{},()=>{})}catch(e){}}
function logImpressions(ids){ids.forEach(id=>{if(!seenImp.has(id)&&id!==uid()){seenImp.add(id);impQ.push(id)}});clearTimeout(impT);impT=setTimeout(()=>{const q2=impQ.splice(0,60);if(q2.length)logEvents("impression",q2)},1500)}
const nf=(n,o)=>Number(n||0).toLocaleString(LOC[lang],o||{maximumFractionDigits:1});
const compact=n=>Number(n||0).toLocaleString(LOC[lang],{notation:"compact",maximumFractionDigits:1});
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
async function fillInsReviews(){const box=$("#insRev");if(!box)return;
  try{const l=await q(sb.from("reviews").select("*").eq("tutor_id",uid()).order("created_at",{ascending:false}).limit(100));if(box!==$("#insRev"))return;
    box.innerHTML=`<div class="ic-h"><div><h3>${esc(t("reviewsH"))}</h3><p>${esc(t("revInsSub"))}</p></div></div>`+(l.length?revSummary(l.filter(r=>!r.hidden))+`<div class="revlist">${revsHtml(l,true)}</div>`:`<div class="empty" style="padding:16px">${esc(t("noReviewsT"))}</div>`);
    wireReplies(box,fillInsReviews)}catch(e){box.querySelector(".spin")?.remove()}}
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
    return{earn:(insTx||[]).filter(x=>inR(Date.parse(x.created_at),a,b)).reduce((s,x)=>s+Number(x.amount),0),lessons:d.length,hours:d.reduce((s2,x)=>s2+(+x.duration_min||LESSON_MIN),0)/60,
      students:new Set(d.map(x=>x.student_id)).size,booked:made.filter(x=>x.status!=="cancelled").length,cancelled:made.filter(x=>x.status==="cancelled").length,
      views:ev.reduce((s,r)=>s+(+r.views||0),0),imps:ev.reduce((s,r)=>s+(+r.impressions||0),0)}};
  const cur=M(start,now+DAYMS),prev=insRange==="all"?null:M(pStart,start);
  // first lesson per student (to count new students)
  const firstBy={};bk.filter(b=>b.status!=="cancelled").forEach(b=>{const ts=Date.parse(b.created_at);if(!(b.student_id in firstBy)||ts<firstBy[b.student_id])firstBy[b.student_id]=ts});
  const newStu=Object.values(firstBy).filter(ts=>inR(ts,start,now+DAYMS)).length;
  const perStu={};done.forEach(b=>{const s=perStu[b.student_id]||(perStu[b.student_id]={id:b.student_id,name:b.student_name||"",n:0,paid:0,last:0});s.n++;s.paid+=Number(b.amount_egp||0)*(100-comm)/100;s.last=Math.max(s.last,atOf(b))});
  const stuList=Object.values(perStu).sort((a,b)=>b.n-a.n||b.last-a.last);
  const returning=stuList.filter(s=>s.n>=2).length,retRate=pct(returning,stuList.length);
  const trialStu=new Set(bk.filter(b=>b.kind==="trial"&&b.status!=="cancelled").map(b=>b.student_id));const convStu=[...trialStu].filter(id=>bk.some(b=>b.student_id===id&&b.kind!=="trial"&&b.status!=="cancelled")).length;
  const trialConv=pct(convStu,trialStu.size);
  // buckets
  const mode=days<=31?"d":days<=120?"w":"m";const buckets=[];
  if(mode==="d"){for(let i=days-1;i>=0;i--){const d0=new Date(now-i*DAYMS);d0.setHours(0,0,0,0);buckets.push({a:+d0,b:+d0+DAYMS,label:d0.toLocaleDateString(LOC[lang],{day:"numeric"}),full:d0.toLocaleDateString(LOC[lang],{weekday:"short",day:"numeric",month:"short"})})}}
  else if(mode==="w"){const wks=Math.ceil(days/7);for(let i=wks-1;i>=0;i--){const b0=now+DAYMS-i*7*DAYMS,a0=b0-7*DAYMS;const da=new Date(a0);buckets.push({a:a0,b:b0,label:da.toLocaleDateString(LOC[lang],{day:"numeric",month:"short"}),full:t("weekOf")+" "+da.toLocaleDateString(LOC[lang],{day:"numeric",month:"long"})})}}
  else{const n0=new Date(now);const months=Math.min(36,Math.max(12,Math.ceil(days/30.4)));for(let i=months-1;i>=0;i--){const a0=new Date(n0.getFullYear(),n0.getMonth()-i,1),b0=new Date(n0.getFullYear(),n0.getMonth()-i+1,1);
    buckets.push({a:+a0,b:+b0,label:a0.toLocaleDateString(LOC[lang],{month:"short"}),full:a0.toLocaleDateString(LOC[lang],{month:"long",year:"numeric"})})}}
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
  const HRS=[...new Set([...[...offered].filter(k=>/:00$/.test(k)),...Object.keys(heat)].map(k=>String(k).split("-")[1]).filter(Boolean))].sort().slice(0,20);if(!HRS.length)HRS.push(...HOURS);
  const dayTot=(DAYS[lang]||DAYS.en).map((_,i)=>HRS.reduce((s,h)=>s+(heat[i+"-"+h]||0),0));const topDay=dayTot.indexOf(Math.max(...dayTot));
  // weekly occupancy: booked upcoming in next 7 days vs offered slots
  const next7=bk.filter(b=>b.status==="paid"&&atOf(b)>now&&atOf(b)<now+7*DAYMS).length;const occ=pct(next7,[...offered].filter(k=>/:00$/.test(k)).length||offered.size);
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
  const allDone=done.length,allHours=done.reduce((s2,x)=>s2+(+x.duration_min||LESSON_MIN),0)/60;
  const MS=[[allDone>=1,"msFirst",ic("spark"),Math.min(1,allDone/1)],[allDone>=10,"ms10",ic("award"),Math.min(1,allDone/10)],[allDone>=50,"ms50",ic("award"),Math.min(1,allDone/50)],
    [allHours>=100,"ms100h",ic("clock"),Math.min(1,allHours/100)],[returning>=5,"msLoyal",ic("heart"),Math.min(1,returning/5)],[med!=null&&med<=3600e3,"msFast",ic("zap"),med==null?0:Math.min(1,3600e3/med)]];
  // next lesson
  const nxt=upc.filter(b=>atOf(b)>now-10*60000).sort((a,b)=>atOf(a)-atOf(b))[0];
  const delta=(c,p,inv)=>{if(p==null)return "";if(!p&&!c)return `<span class="dl flat">— ${esc(t("noChange"))}</span>`;if(!p)return `<span class="dl up">${ii("up")}${esc(t("newL"))}</span>`;
    const d=(c-p)/p*100;if(Math.abs(d)<0.5)return `<span class="dl flat">${ii("minus")}${esc(t("noChange"))}</span>`;const good=inv?d<0:d>0;
    return `<span class="dl ${good?"up":"down"}" title="${esc(t("vsPrev"))}">${d>0?ii("up"):ii("down")}${nf(Math.abs(d),{maximumFractionDigits:0})}%</span>`};
  const kpi=(icon,label,val,dl,sp,hint)=>`<div class="kpi"><div class="kpi-h"><span class="ki">${icon}</span>${esc(label)}</div><div class="kpi-v">${val}</div><div class="kpi-f">${dl||""}${hint?`<span class="kh">${esc(hint)}</span>`:""}</div>${sp||""}</div>`;
  const conv=pct(cur.booked,cur.views);
  const hr=new Date().getHours();const greet=t(hr<12?"gMorning":hr<18?"gAfternoon":"gEvening");
  const first=(S.me.name||S.profile?.full_name||"").split(/\s+/)[0];
  const headline=insRange==="all"?t("insSumAll").replace("{e}",money(cur.earn)).replace("{l}",nf(cur.lessons)):
    t("insSum").replace("{e}",money(cur.earn)).replace("{l}",nf(cur.lessons)).replace("{p}",t("rWord"+insRange));
  const trend=prev&&prev.earn>0?((cur.earn-prev.earn)/prev.earn*100):null;
  $("#app").innerHTML=`<section class="band ins"><div class="wrap">
  <div class="ins-hero"><div><div class="ih-k">${ii("chart")}${esc(t("insightsNav"))}</div><h2>${esc(greet)}${first?(lang==="ar"?"، ":", ")+esc(first):""}</h2><p>${esc(headline)}${trend!=null?` <b class="${trend>=0?"tup":"tdown"}">${trend>=0?ii("up"):ii("down")}${nf(Math.abs(trend),{maximumFractionDigits:0})}% ${esc(t("vsPrevShort"))}</b>`:""}</p></div>
    <div class="seg ins-range" role="group" aria-label="${esc(t("period"))}">${RANGES.map(([k,l])=>`<button type="button" data-r="${k}" class="${k===insRange?"on":""}" aria-pressed="${k===insRange}">${esc(t(l))}</button>`).join("")}</div></div>

  <div class="kpis">
    ${kpi(ic("wallet"),t("kEarn"),esc(money(cur.earn)),delta(cur.earn,prev?.earn),spark(earnRows.map(r=>r.v)))}
    ${kpi(ic("cap"),t("kLessons"),esc(nf(cur.lessons)),delta(cur.lessons,prev?.lessons),spark(lesRows.map(r=>r.v)),nf(cur.hours,{maximumFractionDigits:1})+" "+t("hoursWord"))}
    ${kpi(ic("users"),t("kStudents"),esc(nf(cur.students)),delta(cur.students,prev?.students),"",nf(newStu)+" "+t("newWord"))}
    ${kpi(ic("eye"),t("kViews"),esc(nf(cur.views)),delta(cur.views,prev?.views),spark(viewRows.map(r=>r.v)),nf(cur.imps)+" "+t("inSearch"))}
    ${kpi(ic("target"),t("kConv"),conv==null?"—":esc(nf(conv,{maximumFractionDigits:1}))+"%","",
      "",t("kConvHint"))}
    ${kpi(ic("chat"),t("kReply"),esc(durTxt(med)),"","",answered==null?t("noChatsYet"):nf(answered,{maximumFractionDigits:0})+"% "+t("answeredWord"))}
  </div>

  <div class="ins-grid">
    <div class="icard span8"><div class="ic-h"><div><h3>${esc(t("earnH"))}</h3><p>${esc(t("earnSub"))}</p></div><div class="ic-n"><b>${esc(money(cur.earn))}</b><small>${esc(t("rWord"+insRange)||"")}</small></div></div>
      <div class="chart" id="chEarn" dir="ltr"></div>
      <details class="tbl"><summary>${esc(t("asTable"))}</summary><table><thead><tr><th>${esc(t("periodCol"))}</th><th>${esc(t("kEarn"))}</th><th>${esc(t("kLessons"))}</th></tr></thead><tbody>${earnRows.filter(r=>r.v||lesRows.find(x=>x.a===r.a).v).map(r=>`<tr><td>${esc(r.full)}</td><td>${esc(money(r.v))}</td><td>${esc(nf(lesRows.find(x=>x.a===r.a).v))}</td></tr>`).join("")||`<tr><td colspan="3">${esc(t("noHist"))}</td></tr>`}</tbody></table></details></div>

    <div class="icard span4 goal"><div class="ic-h"><div><h3>${esc(t("goalH"))}</h3><p>${esc(mStart.toLocaleDateString(LOC[lang],{month:"long",year:"numeric"}))}</p></div></div>
      ${goal>0?ring(monthEarn/goal,nf(Math.min(999,monthEarn/goal*100),{maximumFractionDigits:0})+"%",money(monthEarn)+" / "+money(goal)):ring(0,"0%",t("goalSet"))}
      <div class="goal-l"><div><i class="dot1"></i>${esc(t("earnedWord"))}<b>${esc(money(monthEarn))}</b></div><div><i class="dot2"></i>${esc(t("bookedWord"))}<b>${esc(money(monthBooked))}</b></div>
      ${goal>0?`<div class="tag">${monthEarn+monthBooked>=goal?ii("checkCircle")+esc(t("goalOnTrack")):esc(t("goalLeft").replace("{x}",money(Math.max(0,goal-monthEarn-monthBooked))).replace("{n}",nf(Math.ceil(Math.max(0,goal-monthEarn-monthBooked)/Math.max(1,(+S.me.price)*(100-comm)/100)))))}</div>`:""}</div>
      <form class="goal-f" id="goalF"><input id="goalIn" type="number" min="0" max="10000000" step="50" dir="ltr" placeholder="${esc(t("goalPh"))}" value="${goal||""}" aria-label="${esc(t("goalH"))}"><button class="btn sm">${esc(t("save"))}</button></form></div>

    <div class="icard span4"><div class="ic-h"><div><h3>${esc(t("funnelH"))}</h3><p>${esc(t("funnelSub"))}</p></div></div>
      <div class="funnel">${[[ii("search"),t("fSearch"),cur.imps],[ii("eye"),t("fViews"),cur.views],[ii("calCheck"),t("fBooked"),cur.booked]].map((r,i,a)=>{const w=a[0][2]?Math.max(2,r[2]/Math.max(1,...a.map(x=>x[2]))*100):0;
        const step=i?pct(r[2],a[i-1][2]):null;return `${i?`<div class="fstep">${ii("down")}${step==null?"—":esc(nf(step,{maximumFractionDigits:0}))+"%"}</div>`:""}<div class="frow"><div class="fl">${r[0]} ${esc(r[1])}</div><div class="fb"><i style="width:${w}%;opacity:${1-i*0.17}"></i></div><b>${esc(nf(r[2]))}</b></div>`}).join("")}</div>
      <div class="fchat">${ii("chat")}${esc(t("fChats"))}: <b>${esc(nf(newChats))}</b></div>
      ${cur.imps===0&&cur.views===0?`<p class="tag">${esc(t("funnelNew"))}</p>`:""}</div>

    <div class="icard span4"><div class="ic-h"><div><h3>${esc(t("lessonsH"))}</h3><p>${esc(t("lessonsSub"))}</p></div></div><div class="chart" id="chLes" dir="ltr"></div>
      <div class="mini3"><div><b>${esc(nf(upc.length))}</b><span>${esc(t("upcomingL"))}</span></div><div><b>${esc(money(upcomingEarn))}</b><span>${esc(t("upcomingE"))}</span></div><div><b>${prev||cur.cancelled+cur.booked?esc(nf(pct(cur.cancelled,cur.cancelled+cur.booked)||0,{maximumFractionDigits:0}))+"%":"—"}</b><span>${esc(t("cancelRate"))}</span></div></div></div>

    <div class="icard span4"><div class="ic-h"><div><h3>${esc(t("strengthH"))}</h3><p>${esc(t("strengthSub"))}</p></div></div>
      <div class="strength">${ring(score/100,score+"%",t(score>=85?"sGreat":score>=60?"sGood":"sLow"))}
      <ul class="checks">${checks.map(c=>`<li class="${c[0]?"ok":"no"}"><span>${c[0]?ic("check"):ic("circle")}</span>${esc(t(c[1]))}</li>`).join("")}</ul></div>
      ${score<100?`<a class="btn alt sm" href="#teach" style="text-decoration:none">${esc(t("improveP"))}</a>`:""}</div>

    <div class="icard span8"><div class="ic-h"><div><h3>${esc(t("heatH"))}</h3><p>${esc(t("heatSub"))}</p></div>${topSlot?`<div class="ic-n"><b>${esc(slotName(topSlot[0]))}</b><small>${esc(t("topTime"))}</small></div>`:""}</div>
      <div class="heat" role="table" aria-label="${esc(t("heatH"))}"><div class="hrow hhead" role="row" style="--hc:${HRS.length}"><span></span>${HRS.map(h=>`<span role="columnheader">${esc(h)}</span>`).join("")}</div>
      ${(DAYS[lang]||DAYS.en).map((d,i)=>`<div class="hrow" role="row" style="--hc:${HRS.length}"><span class="hd" role="rowheader">${esc(d)}</span>${HRS.map(h=>{const k=i+"-"+h,n=heat[k]||0,lv=n?Math.ceil(n/hmax*4):0;
        return `<span role="cell" class="hc l${lv}${offered.has(k)?" off":""}" data-tip="${esc(d+" "+h)}|${n}|${offered.has(k)?1:0}">${n?esc(nf(n)):""}</span>`}).join("")}</div>`).join("")}</div>
      <div class="hleg"><span><i class="hc l0 off"></i>${esc(t("hOffered"))}</span><span><i class="hc l1"></i><i class="hc l2"></i><i class="hc l3"></i><i class="hc l4"></i>${esc(t("hBooked"))}</span>${dayTot.some(Boolean)?`<span>${ii("star")}${esc(t("busiestDay"))}: <b>${esc((DAYS[lang]||DAYS.en)[topDay])}</b></span>`:""}<span>${ii("calendar")}${esc(t("occ7"))}: <b>${occ==null?"—":esc(nf(occ,{maximumFractionDigits:0}))+"%"}</b></span></div></div>

    <div class="icard span4"><div class="ic-h"><div><h3>${esc(t("marketH"))}</h3><p>${esc(t("marketSub"))}</p></div></div>
      ${peers.length>=2?(()=>{const lo=Math.min(peers[0],+S.me.price),hi=Math.max(peers[peers.length-1],+S.me.price),X=v=>hi===lo?50:(v-lo)/(hi-lo)*100;const md=qtl(.5);
        return `<div class="mkt" dir="ltr"><div class="mk-bar"><i class="mk-iqr" style="left:${X(qtl(.25))}%;width:${Math.max(1,X(qtl(.75))-X(qtl(.25)))}%"></i>${peers.map(v=>`<i class="mk-dot" style="left:${X(v)}%"></i>`).join("")}<i class="mk-me" style="left:${X(+S.me.price)}%" title="${esc(t("youPrice"))}"><b>${esc(money(S.me.price))}</b></i></div>
        <div class="mk-ax"><span>${esc(money(lo))}</span><span>${esc(t("median"))} ${esc(money(md))}</span><span>${esc(money(hi))}</span></div></div>
        <p class="tag">${esc(t(+S.me.price>qtl(.75)?"mHigh":+S.me.price<qtl(.25)?"mLow":"mMid").replace("{n}",nf(peers.length)))}</p>`})():`<div class="empty" style="padding:16px">${esc(t("mFew"))}</div>`}</div>

    <div class="icard span6"><div class="ic-h"><div><h3>${esc(t("topStuH"))}</h3><p>${esc(t("topStuSub").replace("{r}",retRate==null?"—":nf(retRate,{maximumFractionDigits:0})+"%"))}${trialConv!=null?" · "+esc(t("trialConv").replace("{r}",nf(trialConv,{maximumFractionDigits:0})+"%")):""}</p></div></div>
      ${stuList.length?`<div class="stu">${stuList.slice(0,6).map((s,i)=>`<div class="srow"><span class="rk">${i+1}</span>${avatarHtml(null,s.name,s.id)}<div class="sn"><b>${esc(s.name||"—")}</b><small>${esc(nf(s.n))} ${esc(t(s.n===1?"lessonOne":"lessonsWord"))} · ${esc(t("lastL"))} ${esc(day(new Date(s.last)))}</small></div><div class="sbar"><i style="width:${s.n/stuList[0].n*100}%"></i></div><a class="btn alt sm" href="#messages/${esc(s.id)}" aria-label="${esc(t("msgStudent"))}">${ic("chat")}</a></div>`).join("")}</div>`:`<div class="empty" style="padding:18px">${esc(t("noStuYet"))}</div>`}</div>

    <div class="icard span6"><div class="ic-h"><div><h3>${esc(t("viewsH"))}</h3><p>${esc(t("viewsSub"))}</p></div></div><div class="chart" id="chViews" dir="ltr"></div></div>

    <div class="icard span8"><div class="ic-h"><div><h3>${esc(t("msH"))}</h3><p>${esc(t("msSub"))}</p></div></div>
      <div class="badges">${MS.map(([ok,k,ic,p])=>`<div class="badge2 ${ok?"got":""}"><span class="bi">${ic}</span><b>${esc(t(k))}</b><small>${esc(t(k+"D"))}</small><div class="bp"><i style="width:${Math.round(p*100)}%"></i></div></div>`).join("")}</div></div>

    <div class="icard span4 nextl">${nxt?`<div class="ic-h"><div><h3>${esc(t("nextH"))}</h3><p>${esc(when(nxt.lesson_at))}</p></div></div><div class="nl-b"><div class="nl-c" id="nlCount">—</div><div>${esc(t("student"))}: <b>${esc(nxt.student_name||"")}</b></div></div><div class="row" style="justify-content:flex-start"><a class="btn sm" href="#bookings" style="text-decoration:none">${esc(t("tLessons"))}</a><a class="btn alt sm" href="#messages/${esc(nxt.student_id)}" style="text-decoration:none">${ii("chat")}${esc(t("msgStudent"))}</a></div>`
      :`<div class="ic-h"><div><h3>${esc(t("nextH"))}</h3><p>${esc(t("noNext"))}</p></div></div><p class="tag">${esc(t("noNextTip"))}</p>`}</div>
    <div class="icard span12" id="insRev"><div class="ic-h"><div><h3>${esc(t("reviewsH"))}</h3><p>${esc(t("revInsSub"))}</p></div></div><div class="spin">${esc(t("loading"))}</div></div>
  </div>
  <p class="tag ins-foot">ℹ️ ${esc(t("insNote"))}</p>
  </div></section>`;
  const draw=()=>{if(!$("#chEarn"))return;
    barChart($("#chEarn"),earnRows,{fmt:v=>money(v),axis:v=>compact(v),name:t("kEarn"),title:t("earnH"),directLast:true,h:240});
    barChart($("#chLes"),lesRows,{int:true,fmt:v=>nf(v),name:t("kLessons"),title:t("lessonsH"),h:170});
    barChart($("#chViews"),viewRows,{int:true,fmt:v=>nf(v),name:t("kViews"),title:t("viewsH"),h:190})};
  draw();
  if(window.__insRO)window.__insRO.disconnect();window.__insRO=new ResizeObserver(()=>{clearTimeout(window.__insRT);window.__insRT=setTimeout(draw,120)});window.__insRO.observe($(".ins-grid"));
  fillInsReviews();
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
    out+=`<div class="bub ${mine?"me":"them"}${m.image_path&&!m.file_name?" hasimg":""}">${m.image_path&&m.file_name?`<button type="button" class="bfile" data-file="${esc(m.image_path)}" data-fname="${esc(m.file_name)}"><span class="fileic">${ic("file")}</span><span class="bf-t"><b>${esc(m.file_name)}</b><small>${esc((m.file_name.split(".").pop()||"").toUpperCase())}${m.file_size?" · "+esc(fileSize(m.file_size)):""}</small></span>${ic("download")}</button>`:m.image_path?`<button type="button" class="bimg" data-img="${esc(m.image_path)}" aria-label="${esc(t("openPhoto"))}"><img alt="" data-chatimg="${esc(m.image_path)}"></button>`:""}${m.body?`<div class="bt">${esc(m.body)}</div>`:""}<div class="bm">${esc(bubbleTime(m.created_at))}${mine?`<span class="tick${m.read_at?" read":""}" title="${esc(t(m.read_at?"seen":"sent"))}">${m.read_at?ic("checks"):ic("check")}</span>`:""}</div></div>`});
  return out||`<div class="empty" style="padding:24px">${esc(t("noMsgsYet"))}</div>`}
async function loadThreads(){try{const {data}=await sb.rpc("my_threads");S.threads=data||[]}catch(e){}}
async function loadConv(other){const me=uid();
  const rows=await q(sb.from("messages").select("*").in("sender_id",[me,other]).in("recipient_id",[me,other]).order("created_at",{ascending:false}).limit(300));
  return (rows||[]).filter(r=>(r.sender_id===me&&r.recipient_id===other)||(r.sender_id===other&&r.recipient_id===me)).sort((a,b)=>String(a.created_at).localeCompare(String(b.created_at))||(a.id-b.id))}
let msgTab="inbox";
function threadsHtml(curId){const all=S.threads||[];const arch=all.filter(x=>x.archived),th=msgTab==="archived"?arch:all.filter(x=>!x.archived);
  const tabs=`<div class="thtabs" role="tablist"><button type="button" role="tab" data-mt="inbox" aria-selected="${msgTab!=="archived"}" class="${msgTab!=="archived"?"on":""}">${ii("inbox")}${esc(t("chatsTab"))}</button><button type="button" role="tab" data-mt="archived" aria-selected="${msgTab==="archived"}" class="${msgTab==="archived"?"on":""}">${ii("archive")}${esc(t("archivedTab"))}${arch.length?` <small>${arch.length}</small>`:""}</button></div>`;
  return tabs+(th.length?th.map(x=>`<a class="thr${x.other_id===curId?" on":""}" href="#messages/${esc(x.other_id)}">${avatarHtml(x.other_photo,x.other_name,x.other_id)}<div class="th-b"><div class="th-r"><b>${esc(x.other_name||"")}${x.other_role==="student"?stuFlag(x.other_id):""}</b><small>${esc(hm(x.last_at))}</small></div>
    <div class="th-r"><span class="th-l">${x.last_mine?esc(t("you"))+": ":""}${x.last_file&&!x.last_body?ii("clip")+esc(x.last_file):x.last_image&&!x.last_body?ii("image")+esc(t("photoMsg")):esc(String(x.last_body||"").slice(0,80))}</span>${+x.unread?`<span class="badge">${+x.unread}</span>`:""}</div></div></a>`).join("")
   :msgTab==="archived"?`<div class="empty" style="padding:22px">${esc(t("noArchived"))}</div>`:`<div class="empty" style="padding:22px">${esc(t(isStudent()?"noThreadsS":"noThreadsT"))}${isStudent()?`<div style="margin-top:10px"><a class="btn sm" href="#find" style="text-decoration:none">${esc(t("find"))}</a></div>`:""}</div>`)}
function wireThreads(curId){const box=$("#thList");if(!box)return;box.innerHTML=threadsHtml(curId);
  if(isTutor()||isAdmin())loadStuCountries((S.threads||[]).filter(x=>x.other_role==="student").map(x=>x.other_id)).then(ch=>{if(ch&&$("#thList")&&Object.values(S.sc).some(Boolean)){$("#thList").innerHTML=threadsHtml(curId);$("#thList").querySelectorAll("[data-mt]").forEach(b=>b.onclick=()=>{msgTab=b.dataset.mt;wireThreads(curId)})}});box.querySelectorAll("[data-mt]").forEach(b=>b.onclick=()=>{msgTab=b.dataset.mt;wireThreads(curId)})}
// chat photos: private files, shown through short-lived links
const IMGURL=new Map();
async function fillChatImgs(root){const els=[...(root||document).querySelectorAll("img[data-chatimg]")];if(!els.length)return;
  const need=[...new Set(els.map(e=>e.dataset.chatimg).filter(p=>!IMGURL.has(p)))];
  if(need.length){try{const {data}=await sb.storage.from("chat").createSignedUrls(need,3600);(data||[]).forEach(r=>{if(r.signedUrl)IMGURL.set(r.path,r.signedUrl)})}catch(e){}}
  els.forEach(e=>{const u=IMGURL.get(e.dataset.chatimg);if(u&&e.src!==u){e.src=u;e.onload=()=>{const l=$("#msgList");if(l&&l.dataset.stick==="1")l.scrollTop=l.scrollHeight}}else if(!u)e.closest(".bimg")?.classList.add("broken")})}
async function shrinkImage(file){const url=URL.createObjectURL(file);try{const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});
  const k=Math.min(1,1600/Math.max(img.width,img.height));const c=document.createElement("canvas");c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
  const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);
  return await new Promise(r=>c.toBlob(r,"image/jpeg",0.85))}finally{URL.revokeObjectURL(url)}}
const EMOJIS=["😀","😂","😊","😍","🥰","😉","😎","🤔","😅","😢","😮","🙏","👍","👎","👏","🙌","💪","👋","🤝","✌️","👌","❤️","💯","🔥","⭐","🎉","✅","❌","❓","📚","✏️","📝","📖","🧠","💡","⏰","📅","🎓","🏆","🎯","☕","🌙","😴","🤓","🥳","😇","🤩","🙂"];
const FILE_TYPES={pdf:"application/pdf",doc:"application/msword",docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",ppt:"application/vnd.ms-powerpoint",pptx:"application/vnd.openxmlformats-officedocument.presentationml.presentation",xls:"application/vnd.ms-excel",xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",txt:"text/plain"};
const fileSize=n=>n>=1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB";
const CONTACT_RX=/(@[A-Za-z0-9_.]{2,})|([A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[A-Za-z]{2,})|(instagram|insta|snapchat|tiktok|telegram|facebook|wa\.me|t\.me|انستا|انستجرام|سناب|تيك ?توك|فيس|واتس)|([0-9٠-٩][0-9٠-٩ \-]{8,})/i;
// photos and files in chat only after the two finished a lesson together (the trial)
const canFiles=o=>!!o&&(S.bookings||[]).some(b=>b.status==="completed"&&(b.tutor_id===o||b.student_id===o));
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
   <div class="msgs${other?" open":""}"><aside class="threads" id="thList"></aside>
   <div class="chat" id="chat">${!other?`<div class="empty chat-empty">${ic("chat","big")}${esc(t("pickThread"))}</div>`:!cur?`<div class="empty chat-empty">${esc(t("cantMsg"))}<div><a class="btn alt sm" href="#messages" style="text-decoration:none;margin-top:10px">${esc(t("backL"))}</a></div></div>`:
   `<div class="chat-h"><a class="btn alt sm back" href="#messages" aria-label="${esc(t("backL"))}">${ic("prev","flip")}</a>${avatarHtml(cur.other_photo,cur.other_name,cur.other_id)}<div style="flex:1"><b>${esc(cur.other_name||"")}</b>${cur.other_role==="student"?stuFlag(cur.other_id):""}<span class="tag">${esc(t("role_"+(cur.other_role||"student")))}</span></div>${(S.threads||[]).some(x=>x.other_id===other)?`<button type="button" class="btn ghost sm" id="archBtn">${ii(cur.archived?"inbox":"archive")}<span>${esc(t(cur.archived?"unarchiveB":"archiveB"))}</span></button>`:""}</div>
    <div class="chat-l" id="msgList" aria-live="polite"><div class="spin">…</div></div>
    ${cur.other_role!=="admin"&&!isAdmin()?`<div class="tag chat-note">${esc(t("hiddenNums"))}</div>`:""}
    <div class="attprev" id="attPrev" hidden></div><form class="chat-f" id="msgF">${canFiles(cur.other_id)?`<label class="iconbtn" id="attB" title="${esc(t("attachFile"))}" aria-label="${esc(t("attachFile"))}">${ic("clip")}<input type="file" id="attF" accept="image/*,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt" hidden></label>`:`<button type="button" class="iconbtn off" id="attB" title="${esc(t("filesAfterLesson"))}" aria-label="${esc(t("filesAfterLesson"))}">${ic("clip")}</button>`}<div class="emo-w"><button type="button" class="iconbtn" id="emoB" title="${esc(t("emojiL"))}" aria-label="${esc(t("emojiL"))}" aria-expanded="false">${ic("smile")}</button><div class="emo-pop" id="emoP" hidden role="dialog" aria-label="${esc(t("emojiL"))}">${EMOJIS.map(e=>`<button type="button" data-emo="${e}">${e}</button>`).join("")}</div></div><textarea id="msgT" rows="1" maxlength="2000" placeholder="${esc(t("typeMsg"))}" aria-label="${esc(t("typeMsg"))}"></textarea><button class="btn acc" id="msgS" aria-label="${esc(t("send"))}">${ic("send","flip")}<span>${esc(t("send"))}</span></button></form>`}
   </div></div></div></section>`;
  if(cur&&cur.archived)msgTab="archived";wireThreads(other);
  if(!other||!cur){conv=null;return}
  const list=$("#msgList");
  $("#app").onclick=async e=>{const fb=e.target.closest(".bfile");if(fb){try{const {data,error}=await sb.storage.from("chat").createSignedUrl(fb.dataset.file,600,{download:fb.dataset.fname});if(error)throw error;const a=document.createElement("a");a.href=data.signedUrl;a.rel="noopener";a.target="_blank";document.body.appendChild(a);a.click();a.remove()}catch(err){fail(err)}return}
    const b=e.target.closest(".bimg");if(!b)return;const u=IMGURL.get(b.dataset.img);if(u)sheetOpen(`<img class="photoview" src="${esc(u)}" alt=""><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px"><a class="btn ghost sm" href="${esc(u)}" target="_blank" rel="noopener">${ii("download")}${esc(t("openFull"))}</a><button type="button" class="btn sm" id="pvX">${esc(t("close"))}</button></div>`);$("#pvX").onclick=closeM};
  if($("#archBtn"))$("#archBtn").onclick=async()=>{const on=!cur.archived;try{await q(sb.rpc("set_chat_archived",{p_other:other,p_on:on}));toast(t(on?"archivedT":"unarchivedT"));msgTab="inbox";
    if(on){await loadThreads();location.hash="messages";}else{await loadThreads();renderMessages()}}catch(e){fail(e)}};
  const draw=(stick=true)=>{const atBottom=list.scrollHeight-list.scrollTop-list.clientHeight<80;list.innerHTML=msgHtml(conv.list);list.dataset.stick=(stick||atBottom)?"1":"0";if(stick||atBottom)list.scrollTop=list.scrollHeight;fillChatImgs(list)};
  try{conv={other,list:await loadConv(other)};if(view()!=="messages"||!$("#msgList"))return;draw(true)}catch(e){list.innerHTML="";fail(e);return}
  if(+cur.unread){try{await sb.rpc("mark_read",{p_from:other})}catch(e){}cur.unread=0;const tt=S.threads.find(x=>x.other_id===other);if(tt)tt.unread=0;chrome();wireThreads(other)}
  const ta=$("#msgT");const grow=()=>{ta.style.height="auto";ta.style.height=Math.min(140,ta.scrollHeight)+"px"};ta.oninput=grow;
  ta.onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();$("#msgF").requestSubmit()}};
  if(matchMedia("(min-width:800px)").matches)ta.focus();
  let att=null;const prev=$("#attPrev");
  const showAtt=()=>{if(!att){prev.hidden=true;prev.innerHTML="";return}prev.hidden=false;
    prev.innerHTML=`${att.url?`<img src="${att.url}" alt="">`:`<span class="fileic">${ic("file")}</span>`}<span>${esc(att.name?att.name+" · "+fileSize(att.blob.size):t("photoReady"))}</span><button type="button" class="iconbtn" id="attX" aria-label="${esc(t("removeL"))}">${ic("x")}</button>`;
    $("#attX").onclick=()=>{if(att.url)URL.revokeObjectURL(att.url);att=null;showAtt()}};
  {const ab=$("#attB");if(ab&&!$("#attF"))ab.onclick=()=>toast(t("filesAfterLesson"))}
  if($("#attF"))$("#attF").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;
    if(/^image\/(jpeg|png|webp|gif|heic|heif)/.test(f.type)||/\.(jpe?g|png|webp|heic)$/i.test(f.name)){
      try{const blob=await shrinkImage(f);if(!blob||blob.size>5*1048576)return toast(t("photoBig"));if(att&&att.url)URL.revokeObjectURL(att.url);att={blob,url:URL.createObjectURL(blob),ext:"jpg",type:"image/jpeg"};showAtt();ta.focus()}catch(err){toast(t("photoOnly"))}return}
    const ext=(f.name.split(".").pop()||"").toLowerCase();const TY=FILE_TYPES[ext];
    if(!TY)return toast(t("fileType2"));if(f.size>10*1048576)return toast(t("fileBig"));
    if(att&&att.url)URL.revokeObjectURL(att.url);att={blob:f,url:null,ext,type:f.type||TY,name:f.name.slice(0,120)};showAtt();ta.focus()};
  // emoji picker
  const emoB=$("#emoB"),emoP=$("#emoP");
  const emoClose=()=>{emoP.hidden=true;emoB.setAttribute("aria-expanded","false")};
  emoB.onclick=()=>{emoP.hidden=!emoP.hidden;emoB.setAttribute("aria-expanded",String(!emoP.hidden))};
  emoP.querySelectorAll("[data-emo]").forEach(b=>b.onclick=()=>{const e2=b.dataset.emo;const st=ta.selectionStart??ta.value.length,en=ta.selectionEnd??ta.value.length;
    ta.value=ta.value.slice(0,st)+e2+ta.value.slice(en);const pos=st+e2.length;ta.focus();try{ta.setSelectionRange(pos,pos)}catch(_){}grow()});
  document.addEventListener("click",ev=>{if(!ev.target.closest(".emo-w"))emoClose()});
  ta.addEventListener("keydown",ev=>{if(ev.key==="Escape")emoClose()});
  $("#msgF").onsubmit=async e=>{e.preventDefault();const body=ta.value.trim();if(!body&&!att)return;const btn=$("#msgS");btn.disabled=true;
    try{let path=null;if(att){path=uid()+"/"+(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2,10))+"."+(att.ext||"jpg");
        if(att.name)toast(t("uploadingFile"));const up=await sb.storage.from("chat").upload(path,att.blob,{contentType:att.type||"image/jpeg",upsert:false});if(up.error)throw up.error}
      await q(sb.rpc("send_message",{p_to:other,p_body:body,p_image:path,p_name:att&&att.name?att.name:null,p_size:att&&att.name?att.blob.size:null}));ta.value="";grow();if(att){if(att.url)URL.revokeObjectURL(att.url);att=null;showAtt()}
      if(body&&CONTACT_RX.test(body)&&cur.other_role!=="admin")toast(t("contactHiddenT"));
      conv.list=await loadConv(other);draw(true);await loadThreads();wireThreads(other)}
    catch(err){fail(err)}btn.disabled=false;ta.focus()};
}
// new messages: realtime push + a light check every 20s as a backup
let msgCh=null,msgChFor=null;
function msgSubscribe(){notifSubscribe();const me=uid();if(msgChFor===me)return;
  try{if(msgCh)sb.removeChannel(msgCh)}catch(e){}msgCh=null;msgChFor=me;
  if(!me||!(isStudent()||isTutor()))return;
  try{msgCh=sb.channel("inbox-"+me).on("postgres_changes",{event:"INSERT",schema:"public",table:"messages",filter:"recipient_id=eq."+me},p=>onIncoming(p.new)).subscribe()}catch(e){msgCh=null}}
async function onIncoming(row){if(!row||row.recipient_id!==uid())return;
  const open=view()==="messages"&&conv&&conv.other===row.sender_id&&$("#msgList");
  if(open){if(!conv.list.some(m=>m.id===row.id)){conv.list.push(row);const l=$("#msgList");l.innerHTML=msgHtml(conv.list);l.dataset.stick="1";l.scrollTop=l.scrollHeight;fillChatImgs(l)}
    if(!document.hidden){try{await sb.rpc("mark_read",{p_from:row.sender_id})}catch(e){}}}
  await loadThreads();chrome();if(view()==="messages"&&$("#thList"))wireThreads(conv?.other);
  if(!open){const th=S.threads.find(x=>x.other_id===row.sender_id);toast(t("newMsg")+(th?.other_name?" — "+th.other_name:""))}}
async function pollMsgs(){if(!uid()||!(isStudent()||isTutor())||document.hidden)return;
  const before=unreadN();await loadThreads();if(unreadN()!==before)chrome();
  if(view()==="messages"&&$("#thList"))wireThreads(conv?.other);
  if(view()==="messages"&&conv&&$("#msgList")){try{const l=await loadConv(conv.other);const last=a=>a.length?a[a.length-1].id+":"+(a[a.length-1].read_at||""):"";
    if(last(l)!==last(conv.list)||l.length!==conv.list.length){const fresh=l.filter(m=>m.sender_id===conv.other&&!m.read_at).length;conv.list=l;const el=$("#msgList");el.innerHTML=msgHtml(l);el.dataset.stick="1";el.scrollTop=el.scrollHeight;fillChatImgs(el);
      if(fresh){try{await sb.rpc("mark_read",{p_from:conv.other})}catch(e){}await loadThreads();chrome()}}}catch(e){}}}

// ---------- Admin: students ----------
let STU=null,stuQ="",stuNew=null;
async function renderStudents(){
  if(!isAdmin()){$("#app").innerHTML=`<section class="band"><div class="wrap"><div class="empty">${esc(t("notAdmin"))}</div></div></section>`;return}
  $("#app").innerHTML=`<section class="band"><div class="wrap"><h2>${esc(t("studentsNav"))}</h2>
   <h3>${esc(t("addStu"))}</h3>
   <form class="f paycard" id="asf"><div class="two"><div><label for="as_n">${esc(t("fullName"))}</label><input id="as_n" required maxlength="80"></div>
     <div><label for="as_e">${esc(t("email"))}</label><input id="as_e" type="email" required maxlength="190" dir="ltr" autocomplete="off"></div>
     <div><label for="as_w">${esc(t("wa"))}</label><input id="as_w" type="tel" data-cc maxlength="30" dir="ltr"></div>
     <div><label for="as_p">${esc(t("passwordL"))} <small>(${esc(t("passAuto"))})</small></label><input id="as_p" type="text" minlength="8" maxlength="72" dir="ltr" autocomplete="off"></div></div>
     <div><button class="btn acc" id="as_s">${esc(t("addStuBtn"))}</button></div></form>
   <div id="asRes"></div>
   <div class="row" style="margin:26px 0 10px"><h3 style="margin:0">${esc(t("allStu"))} <span class="tag" id="stuN"></span></h3><input id="stuQ" type="search" placeholder="${esc(t("searchStu"))}" style="max-width:260px"></div>
   <div class="list" id="stuList"><div class="spin">${esc(t("loading"))}</div></div>
   <h3 style="margin-top:26px">${esc(t("removedStu"))}</h3><div class="list" id="stuOff"></div></div></section>`;
  $("#stuQ").value=stuQ;
  const showNew=()=>{const r=$("#asRes");if(!stuNew){r.innerHTML="";return}
    r.innerHTML=`<div class="notice ok"><b>${ii("checkCircle")}${esc(t("stuAdded"))}</b><div>${esc(t("email"))}: <b dir="ltr">${esc(stuNew.email)}</b></div>${stuNew.password?`<div>${esc(t("passwordL"))}: <b dir="ltr" class="mono">${esc(stuNew.password)}</b> <button type="button" class="btn alt sm" id="cpPass">${esc(t("copy"))}</button></div><div class="tag">${esc(t("shareOnce"))}</div>`:""}</div>`;
    if($("#cpPass"))$("#cpPass").onclick=async()=>{try{await navigator.clipboard.writeText(`${stuNew.email}\n${stuNew.password}\n${location.origin+location.pathname}`);toast(t("copied"))}catch(e){}}};
  showNew();
  const draw=()=>{if(!$("#stuList"))return;const all=STU||[];const qq=stuQ.trim().toLowerCase();
    const f=all.filter(x=>!qq||[x.full_name,x.email,x.whatsapp].some(v=>String(v||"").toLowerCase().includes(qq)));
    const on=f.filter(x=>!x.disabled),off=f.filter(x=>x.disabled);$("#stuN").textContent="("+all.filter(x=>!x.disabled).length+")";
    const row=(x,act)=>`<div class="item"><div class="row" style="margin:0"><div class="who">${avatarHtml(x.avatar_url,x.full_name,x.id)}<div><b>${esc(x.full_name||"—")}</b><span dir="ltr">${esc(x.email)}</span></div></div><div style="display:flex;gap:6px;flex-wrap:wrap">${act}</div></div>
      <div class="tag">WhatsApp: <span dir="ltr">${esc(x.whatsapp||"—")}</span> · ${esc(t("bal"))}: <b>${esc(money(x.balance))}</b> · ${esc(t("lessonsN"))}: ${esc(String(x.lessons))} · ${esc(t("joined"))} ${esc(day(new Date(x.created_at)))}</div></div>`;
    if(qq!==draw._q){draw._q=qq;PG.stu=1;PG.stuOff=1}PGR.stu=PGR.stuOff=draw;
    $("#stuList").innerHTML=on.length?paged("stu",on,x=>row(x,`<button class="btn alt sm" data-rm="${esc(x.id)}">${esc(t("removeStu"))}</button>`)):`<div class="empty">${esc(t(qq?"noMatch":"noStu"))}</div>`;
    $("#stuOff").innerHTML=off.length?paged("stuOff",off,x=>row(x,`<button class="btn sm" data-rs="${esc(x.id)}">${esc(t("restoreStu"))}</button>${!x.lessons&&!x.balance?`<button class="btn alt sm" data-del="${esc(x.id)}">${esc(t("deleteStu"))}</button>`:""}`)):`<div class="empty" style="padding:16px">${esc(t("noRemoved"))}</div>`;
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
  const notifForm=`<h3 style="margin-top:28px">${esc(t("notifsH"))}</h3>${pushBoxHtml()}<label class="agree"><input type="checkbox" id="acNotify"> <span><b>${esc(t("emailNotifyL"))}</b> — ${esc(t("emailNotifyHelp"))}</span></label>`;
  const wireNotif=()=>{fillPushBox();const c=$("#acNotify");c.checked=S.profile?.email_notify!==false;c.onchange=async()=>{c.disabled=true;try{await q(sb.from("profiles").update({email_notify:c.checked}).eq("id",uid()));S.profile.email_notify=c.checked;toast(t("saved"))}catch(err){fail(err);c.checked=!c.checked}c.disabled=false}};
  const secLink=`<a class="setl" href="#settings/security" style="margin-top:24px">${ic("lock")}<span><b>${esc(t("secH"))}</b><small>${esc(t("secD"))}</small></span></a>`;
  if(isTutor()){$("#app").innerHTML=`<section class="band"><div class="wrap auth"><h2>${esc(t("accH"))}</h2><p class="tag">${esc(t("tutorAcc"))} <a href="#teach">${esc(t("profile"))}</a></p>${notifForm}${secLink}</div></section>`;wireNotif();return}
  $("#app").innerHTML=`<section class="band"><div class="wrap auth"><h2>${esc(t("accH"))}</h2>
  <form class="f" id="acf"><div><label>${esc(t("photo"))}</label><div class="who"><span id="aPhotoBox"></span><label class="btn alt sm" style="cursor:pointer">${esc(t("changePhoto"))}<input type="file" id="aPhoto" accept="image/*" hidden></label></div></div>
  <div><label for="acn">${esc(t("fullName"))}</label><input id="acn" required maxlength="80"></div>
  <div><label for="acw">${esc(t("wa"))}</label><input id="acw" type="tel" data-cc dir="ltr" maxlength="30"></div>
  ${isStudent()?`<div><label for="acc">${esc(t("myCountryL"))} <small class="tag">(${esc(t("optional"))})</small></label><select id="acc"><option value="">${esc(t("ctryNone"))}</option>${ctryOptions()}</select><label class="agree" style="margin-top:8px"><input type="checkbox" id="acShowC"> <span>${esc(t("showCountryL"))}</span></label></div>`:""}
  <div><button class="btn acc" id="acs">${esc(t("save"))}</button></div></form>${notifForm}${secLink}</div></section>`;wireNotif();
  $("#acn").value=p.full_name||"";$("#acw").value=p.whatsapp||"";if($("#acc")){$("#acc").value=ctryOf(p.country)?p.country:"";$("#acShowC").checked=p.show_country!==false}
  const show=()=>{$("#aPhotoBox").innerHTML=avatarHtml(S.profile?.avatar_url,S.profile?.full_name,uid(),"av lg")};show();
  $("#aPhoto").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;toast(t("uploading"));
    try{await setMyPhoto(f);show();chrome();toast(t("photoOk"))}catch(err){fail(err)}};
  $("#acf").onsubmit=async e=>{e.preventDefault();const b=$("#acs");b.disabled=true;
    try{await q(sb.from("profiles").update({full_name:$("#acn").value.trim(),whatsapp:$("#acw").value.trim(),...($("#acc")?{country:$("#acc").value||null,show_country:$("#acShowC").checked}:{})}).eq("id",uid()));toast(t("saved"));await refresh()}catch(err){fail(err);b.disabled=false}};
}

function showNewPassword(){
  sheetOpen(`<h3 style="margin-top:0">${esc(t("newPassH"))}</h3><form class="f" id="npf"><div><label for="np1">${esc(t("newPass"))}</label><input id="np1" type="password" minlength="8" maxlength="72" required autocomplete="new-password"></div>
    <div><label for="np2">${esc(t("newPass2"))}</label><input id="np2" type="password" minlength="8" maxlength="72" required autocomplete="new-password"></div><div><button class="btn acc" id="npGo">${esc(t("savePass"))}</button></div></form>`);
  $("#npf").onsubmit=async e=>{e.preventDefault();const a=$("#np1").value,b=$("#np2").value;if(a.length<8)return toast(t("passShort"));if(a!==b)return toast(t("passMismatch"));
    const btn=$("#npGo");btn.disabled=true;try{const {error}=await sb.auth.updateUser({password:a});if(error)throw error;closeM();toast(t("passOk"));location.hash=home()}catch(err){fail(err);btn.disabled=false}}}

// ---------- Login / sign up ----------
let mode="login",signRole="student";
function renderLogin(){
  if(uid()){location.hash=home();return}
  const su=mode==="signup";
  $("#app").innerHTML=`<section class="band"><div class="wrap auth"><h2>${esc(su?t("suH"):t("liH"))}</h2>
  <form class="f" id="af">${su?`<div><label>${esc(t("iAm"))}</label><div class="chips">${["student","tutor"].map(r=>`<button type="button" class="chip${signRole===r?" on":""}" data-role="${r}">${esc(t("role_"+r))}</button>`).join("")}</div></div><div><label for="an">${esc(t("fullName"))}</label><input id="an" required maxlength="80" autocomplete="name"></div><div><label for="aw">${esc(t("wa"))}</label><input id="aw" type="tel" data-cc dir="ltr" required></div>`:""}
  <div><label for="ae">${esc(t("email"))}</label><input id="ae" type="email" required dir="ltr" autocomplete="email"></div>
  <div><label for="ap">${esc(t("password"))}</label><input id="ap" type="password" required minlength="${su?8:6}" maxlength="72" dir="ltr" autocomplete="${su?"new-password":"current-password"}"></div>
  ${su?`<label class="agree"><input type="checkbox" id="agr" required> <span>${t("agreeHtml").replace("{terms}",`<a href="#terms">${esc(t("termsT"))}</a>`).replace("{privacy}",`<a href="#privacy">${esc(t("privacyT"))}</a>`)}</span></label>`:`<div><a href="#" id="forgot">${esc(t("forgotQ"))}</a></div>`}
  ${su?`<div id="suCtryBox"${signRole==="student"?"":" hidden"}><label for="suCtry">${esc(t("myCountryL"))} <small class="tag">(${esc(t("optional"))})</small></label><select id="suCtry"><option value="">${esc(t("ctryNone"))}</option>${ctryOptions()}</select></div>`:""}
  <div class="row" style="justify-content:flex-start"><button class="btn acc" id="ago">${esc(su?t("doSignup"):t("doLogin"))}</button><button type="button" class="btn alt" id="aswap">${esc(su?t("haveAcc"):t("newAcc"))}</button></div></form></div></section>`;
  $("#aswap").onclick=()=>{mode=su?"login":"signup";renderLogin()};
  if($("#forgot"))$("#forgot").onclick=e=>{e.preventDefault();const em=$("#ae").value.trim();
    sheetOpen(`<h3 style="margin-top:0">${esc(t("resetH"))}</h3><p class="tag">${esc(t("resetHint"))}</p><form class="f" id="rsf"><div><label for="rse">${esc(t("email"))}</label><input id="rse" type="email" required dir="ltr" autocomplete="email"></div>
      <div class="row"><button type="button" class="btn alt" id="rsNo">${esc(t("close"))}</button><button class="btn acc" id="rsGo">${esc(t("resetSend"))}</button></div></form>`);
    $("#rse").value=em;$("#rsNo").onclick=closeM;
    $("#rsf").onsubmit=async ev=>{ev.preventDefault();const b=$("#rsGo");b.disabled=true;
      try{const {error}=await sb.auth.resetPasswordForEmail($("#rse").value.trim(),{redirectTo:location.origin+location.pathname});if(error)throw error;
        $("#sheet").innerHTML=`<h3 style="margin-top:0">${esc(t("resetSentH"))}</h3><p>${esc(t("resetSent"))}</p><div class="row"><button type="button" class="btn" id="rsOk">${esc(t("close"))}</button></div>`;$("#rsOk").onclick=closeM}
      catch(err){fail(err);b.disabled=false}}};
  $("#af").querySelectorAll("[data-role]").forEach(b=>b.onclick=()=>{signRole=b.dataset.role;$("#af").querySelectorAll("[data-role]").forEach(o=>o.classList.toggle("on",o===b));const cb=$("#suCtryBox");if(cb)cb.hidden=signRole!=="student"});
  $("#af").onsubmit=async e=>{e.preventDefault();const btn=$("#ago");btn.disabled=true;
    const email=$("#ae").value.trim(),password=$("#ap").value;
    try{
      if(su){const {data,error}=await sb.auth.signUp({email,password,options:{data:{full_name:$("#an").value.trim(),whatsapp:$("#aw").value.trim(),role:signRole,...(signRole==="student"&&$("#suCtry")?.value?{country:$("#suCtry").value}:{})},emailRedirectTo:location.origin+location.pathname}});
        if(error)throw error;mode="login";signRole="student";if(!data.session){renderLogin();showVerify(email,true);return}}
      else{const {error}=await sb.auth.signInWithPassword({email,password});if(error){if(/not confirmed/i.test(error.message||"")){btn.disabled=false;showVerify(email,false);return}throw error}}
      toast(t("welcome"));
    }catch(err){fail(err);btn.disabled=false}};
}

// e-mail confirmation: shown after sign-up, and when someone logs in before confirming
function showVerify(email,fresh){
  sheetOpen(`<div class="verify"><div class="vicon">${ic("mail")}</div><h3>${esc(t(fresh?"verH":"verNeedH"))}</h3>
    <p>${esc(t("verSent")).replace("{e}",`<b dir="ltr">${esc(email)}</b>`)}</p>
    <ul class="tips"><li>${esc(t("verTip1"))}</li><li>${esc(t("verTip2"))}</li><li>${esc(t("verTip3"))}</li></ul>
    <div class="row"><button type="button" class="btn alt" id="vClose">${esc(t("close"))}</button><button type="button" class="btn acc" id="vResend">${ic("refresh")}${esc(t("verResend"))}</button></div></div>`);
  $("#vClose").onclick=closeM;
  let wait=0;$("#vResend").onclick=async e=>{const b=e.currentTarget;if(wait>Date.now())return toast(t("verWait"));b.disabled=true;
    try{const {error}=await sb.auth.resend({type:"signup",email,options:{emailRedirectTo:location.origin+location.pathname}});if(error)throw error;wait=Date.now()+60000;toast(t("verResent"))}catch(err){fail(err)}b.disabled=false};
}

// ---------- Events ----------
document.addEventListener("click",e=>{const p=e.target.closest("[data-prof]");if(p)openTutor(p.dataset.prof)});
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")closeM()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeM()});
$("#langBtn").onclick=()=>openLangSheet();
$("#authBtn").onclick=async()=>{if(uid()){try{const r=await swReady();const s=r&&await r.pushManager.getSubscription();if(s)await sb.rpc("delete_push_sub",{p_endpoint:s.endpoint})}catch(e){}lastPushSync="";await sb.auth.signOut()}else{location.hash="login"}};
setInterval(()=>{if((view()==="bookings"||view()==="admin")&&uid()&&!$("#modal").classList.contains("on")&&!document.hidden)refresh().catch(()=>{})},60000);
setInterval(()=>{if(view()==="bookings"&&uid()&&!$("#modal").classList.contains("on"))renderBookings()},30000);
setInterval(()=>{pollMsgs().catch(()=>{})},20000);
setInterval(()=>{pollNotifs().catch(()=>{})},60000);
swReady();
document.addEventListener("visibilitychange",()=>{if(!document.hidden)pollMsgs().catch(()=>{})});
window.addEventListener("hashchange",async()=>{window.scrollTo(0,0);closeM();if(["wallet","bookings","admin","money"].includes(view())&&uid()){await loadAll()}render()});

(async()=>{
  if(!sb){render();return}
  const {data}=await sb.auth.getSession();S.session=data.session;
  await loadAll();msgSubscribe();render();if(dispCur()!=="EGP")loadFx();
  let last=uid();
  sb.auth.onAuthStateChange(ev=>{if(ev==="PASSWORD_RECOVERY")setTimeout(showNewPassword,300)});
  sb.auth.onAuthStateChange(async(_ev,session)=>{S.session=session;if(uid()===last)return;last=uid();
    await loadAll();msgSubscribe();STU=null;stuNew=null;conv=null;if(uid()&&(view()==="login"||location.hash.length<2))location.hash=home();else if(!uid())location.hash="find";$("#app").innerHTML="";render()});
})();
}
