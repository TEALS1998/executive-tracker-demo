/* Football Executive Tracker · DEMONSTRATION DATA (fictional). Every date is relative to "today" so the demo stays coherent. */
(function(){
const D0=new Date();D0.setHours(9,0,0,0);
const day=n=>{const d=new Date(D0);d.setDate(d.getDate()+n);return d.toISOString()};
window.FET_TODAY=D0.toISOString();

const PILLARS=[
 {id:"POL",en:"Policies & Procedures",ar:"السياسات والإجراءات",tone:"#0F5981"},
 {id:"AUD",en:"Audit Requirements",ar:"متطلبات التدقيق",tone:"#30221C"},
 {id:"ANR",en:"Annual Report",ar:"التقرير السنوي",tone:"#5EA4C5"},
 {id:"RCO",en:"Risk & Compliance",ar:"المخاطر والامتثال",tone:"#8A7549"}];
const DEPTS=[
 {id:"M1",en:"1st Men Football",ar:"الفريق الأول رجال",short:"1st Men",sar:"الأول رجال"},
 {id:"L1",en:"1st Ladies Football",ar:"الفريق الأول سيدات",short:"1st Ladies",sar:"الأول سيدات"},
 {id:"AM",en:"Academy Men",ar:"أكاديمية الرجال",short:"Academy Men",sar:"أكاديمية رجال"},
 {id:"AL",en:"Academy Ladies",ar:"أكاديمية السيدات",short:"Academy Ladies",sar:"أكاديمية سيدات"}];
/* roles, not invented names; only the focal point is a real person named in the brief */
const PEOPLE={
 FP:{en:"Tareem Alsaggaf · Focal Point",ar:"تريم السقاف · نقطة الارتكاز",role:"FP"},
 COF:{en:"Chief of Football",ar:"الرئيس التنفيذي لكرة القدم",role:"COF"},
 CEO:{en:"CEO",ar:"الرئيس التنفيذي",role:"CEO"},
 CEOO:{en:"CEO Office",ar:"مكتب الرئيس التنفيذي",role:"CEOO"},
 M1:{en:"1st Men team manager",ar:"مدير الفريق الأول رجال",role:"DEPT",dept:"M1"},
 L1:{en:"1st Ladies team manager",ar:"مديرة الفريق الأول سيدات",role:"DEPT",dept:"L1"},
 AM:{en:"Academy Men head",ar:"رئيس أكاديمية الرجال",role:"DEPT",dept:"AM"},
 AL:{en:"Academy Ladies head",ar:"رئيسة أكاديمية السيدات",role:"DEPT",dept:"AL"},
 LEG:{en:"Legal reviewer",ar:"المراجع القانوني",role:"REV"},
 IA:{en:"Internal Audit",ar:"التدقيق الداخلي",role:"REV"},
 ERM:{en:"Risk Management",ar:"إدارة المخاطر",role:"REV"}};

/* compact builder: dept entries {d, req (asked) , due, sub (submitted day offset or null), ret (returned), c (comment)} */
const R=[];
function req(o){R.push(o)}

req({ref:"POL-001",p:"POL",pr:"High",conf:"Internal",wf:"policy",
 en:"Football Operations Policy v2 · review and amendments",ar:"سياسة عمليات كرة القدم الإصدار 2 · المراجعة والتعديلات",
 den:"Review the 2024 policy against current practice, collect each department's amendments and take v2 through legal review and approval.",
 dar:"مراجعة سياسة 2024 مقابل الممارسة الحالية، وجمع تعديلات كل إدارة، ثم المراجعة القانونية والاعتماد.",
 src:"Corporate policy review cycle",assignedAt:-40,due:12,
 depts:[{d:"M1",req:-38,due:-24,sub:-26},{d:"L1",req:-38,due:-24,sub:-22},{d:"AM",req:-38,due:-24,sub:-25},{d:"AL",req:-38,due:-24,sub:-17}],
 dl:[["Gap analysis against 2024 version",-30],["Consolidated amendments",-12],["Legal review memo",null],["Arabic and English final text",null]],
 ap:[{who:"LEG",st:"pending",since:-6},{who:"COF",st:"waiting"},{who:"CEO",st:"waiting"}],
 st:[[-40,"Not Started"],[-38,"Awaiting Departmental Input"],[-17,"Submitted"],[-6,"Under Review"]],
 own:[[-40,"FP"],[-38,"DEPTS"],[-17,"FP"],[-6,"LEG"]],
 ver:[["v1.0","2024 approved"],["v2.0-draft3","consolidated, with Legal"]],
 deps:[],upd:"Legal is reviewing the consolidated draft; two clauses on player release need wording.",next:"Legal memo, then submit to Chief of Football",
 impact:"Without v2 the club stays on a policy that no longer matches squad registration practice.",esc:0});

req({ref:"POL-002",p:"POL",pr:"Medium",conf:"Internal",wf:"policy",
 en:"Player Registration Procedure",ar:"إجراء تسجيل اللاعبين",
 den:"Write the end-to-end procedure for first-team registration windows, including document checks and federation submission.",
 dar:"كتابة الإجراء الكامل لتسجيل لاعبي الفريق الأول خلال فترات التسجيل بما في ذلك تدقيق المستندات والرفع للاتحاد.",
 src:"Audit recommendation (demo)",assignedAt:-25,due:20,
 depts:[{d:"M1",req:-24,due:-8,sub:-9},{d:"L1",req:-24,due:-8,sub:null}],
 dl:[["Current-state process map",-15],["Draft procedure",null],["Forms and checklist",null]],
 ap:[{who:"COF",st:"waiting"}],
 st:[[-25,"Not Started"],[-24,"Awaiting Departmental Input"],[-9,"Partially Submitted"]],
 own:[[-25,"FP"],[-24,"DEPTS"]],ver:[],
 deps:[],upd:"1st Men has sent its process notes; 1st Ladies input outstanding for 8 days.",next:"1st Ladies to send registration steps",
 impact:"The January window opens soon; without a procedure registrations rely on individuals.",esc:1});

req({ref:"POL-003",p:"POL",pr:"Critical",conf:"Confidential",wf:"policy",
 en:"Academy Safeguarding Procedure",ar:"إجراء الحماية في الأكاديمية",
 den:"Safeguarding procedure for under-18 players: reporting lines, designated lead, training and incident log.",
 dar:"إجراء الحماية للاعبين دون 18 عاماً: خطوط الإبلاغ والمسؤول المعيّن والتدريب وسجل الحوادث.",
 src:"Risk register action (demo)",assignedAt:-30,due:6,
 depts:[{d:"AM",req:-28,due:-10,sub:-11},{d:"AL",req:-28,due:-10,sub:null,c:"Waiting for the designated lead appointment"}],
 dl:[["Draft procedure",-14],["Designated lead named",null],["Training plan",null]],
 ap:[{who:"LEG",st:"waiting"},{who:"COF",st:"waiting"},{who:"CEO",st:"waiting"}],
 st:[[-30,"Not Started"],[-28,"Awaiting Departmental Input"],[-11,"Partially Submitted"]],
 own:[[-30,"FP"],[-28,"DEPTS"]],ver:[["v0.3","draft"]],
 deps:[],upd:"Academy Ladies cannot name the designated lead until the appointment is approved.",next:"Chief of Football to confirm the designated lead",
 impact:"Under-18 activity continues without a signed procedure; reputational exposure is high.",esc:2,exec:true});

req({ref:"POL-004",p:"POL",pr:"High",conf:"Internal",wf:"policy",
 en:"Medical Emergency Protocol",ar:"بروتوكول الطوارئ الطبية",
 den:"Match-day and training emergency protocol, ambulance cover and hospital agreements across all four teams.",
 dar:"بروتوكول الطوارئ في المباريات والتدريبات وتغطية الإسعاف واتفاقيات المستشفيات للفرق الأربعة.",
 src:"Medical department",assignedAt:-50,due:3,
 depts:[{d:"M1",req:-48,due:-30,sub:-33},{d:"L1",req:-48,due:-30,sub:-31},{d:"AM",req:-48,due:-30,sub:-29},{d:"AL",req:-48,due:-30,sub:-30}],
 dl:[["Protocol text",-20],["Hospital agreements list",-12],["Drill schedule",-8]],
 ap:[{who:"LEG",st:"approved",at:-9},{who:"COF",st:"approved",at:-4},{who:"CEO",st:"pending",since:-4}],
 st:[[-50,"Not Started"],[-48,"Awaiting Departmental Input"],[-29,"Submitted"],[-20,"Under Review"],[-9,"Awaiting Approval"]],
 own:[[-50,"FP"],[-48,"DEPTS"],[-29,"FP"],[-20,"LEG"],[-9,"COF"],[-4,"CEO"]],ver:[["v1.0","final for approval"]],
 deps:[],upd:"Approved by Legal and the Chief of Football. With the CEO for signature.",next:"CEO signature",
 impact:"Needed before the next home match so the medical team can work to an approved protocol.",esc:0});

req({ref:"POL-005",p:"POL",pr:"Medium",conf:"Internal",wf:"policy",
 en:"Squad Travel and Logistics Procedure",ar:"إجراء سفر الفريق والخدمات اللوجستية",
 den:"Procedure for away travel, hotel standards and per diems for all teams.",dar:"إجراء السفر للمباريات الخارجية ومعايير الفنادق والبدلات اليومية لجميع الفرق.",
 src:"Operations",assignedAt:-70,due:-20,closed:-18,
 depts:[{d:"M1",req:-68,due:-55,sub:-56},{d:"L1",req:-68,due:-55,sub:-54},{d:"AM",req:-68,due:-55,sub:-55},{d:"AL",req:-68,due:-55,sub:-52}],
 dl:[["Procedure",-40],["Per diem table",-38]],
 ap:[{who:"COF",st:"approved",at:-30},{who:"CEO",st:"approved",at:-25}],
 st:[[-70,"Not Started"],[-68,"Awaiting Departmental Input"],[-52,"Submitted"],[-40,"Under Review"],[-30,"Awaiting Approval"],[-25,"Approved"],[-18,"Implemented"]],
 own:[[-70,"FP"],[-68,"DEPTS"],[-52,"FP"],[-30,"COF"],[-27,"CEO"],[-25,"FP"]],ver:[["v1.0","approved"]],
 deps:[],upd:"In use since last month.",next:"Annual review next season",impact:"",esc:0});

req({ref:"AUD-001",p:"AUD",pr:"High",conf:"Confidential",wf:"audit",
 en:"Evidence pack: organisation structure and job descriptions",ar:"حزمة الأدلة: الهيكل التنظيمي والأوصاف الوظيفية",
 den:"Approved structure, staff list, reporting lines, vacancies and job descriptions for every football team.",
 dar:"الهيكل المعتمد وقائمة الموظفين وخطوط التبعية والشواغر والأوصاف الوظيفية لكل فريق.",
 src:"Internal Audit request list (demo)",assignedAt:-13,due:4,
 depts:[{d:"M1",req:-12,due:-3,sub:-6},{d:"L1",req:-12,due:-3,sub:-4},{d:"AM",req:-12,due:-3,sub:-5},{d:"AL",req:-12,due:-3,sub:null}],
 dl:[["Structure chart",-7],["Staff list per team",-4],["Job descriptions",null]],
 ap:[{who:"COF",st:"waiting"},{who:"IA",st:"waiting"}],
 st:[[-13,"Not Started"],[-12,"Awaiting Departmental Input"],[-6,"Partially Submitted"]],
 own:[[-13,"FP"],[-12,"DEPTS"]],ver:[],
 deps:[],upd:"Three of four teams have submitted. Academy Ladies outstanding, 3 days past its date.",next:"Academy Ladies to submit staff list and job descriptions",
 impact:"Audit fieldwork starts on the deadline; a missing team becomes an audit observation.",esc:1});

req({ref:"AUD-002",p:"AUD",pr:"High",conf:"Restricted",wf:"audit",
 en:"Listing of active player and staff contracts",ar:"قائمة عقود اللاعبين والأجهزة الفنية السارية",
 den:"Term, salary band, bonuses and release clauses for all active contracts, with approval references.",
 dar:"مدة العقد وفئة الراتب والمكافآت وشروط الفسخ لجميع العقود السارية مع مراجع الاعتماد.",
 src:"Internal Audit request list (demo)",assignedAt:-13,due:9,
 depts:[{d:"M1",req:-12,due:-2,sub:-3},{d:"L1",req:-12,due:-2,sub:-2}],
 dl:[["Contract listing",-2],["Approval references",null]],
 ap:[{who:"COF",st:"pending",since:-1},{who:"IA",st:"waiting"}],
 st:[[-13,"Not Started"],[-12,"Awaiting Departmental Input"],[-2,"Submitted"],[-1,"Under Review"]],
 own:[[-13,"FP"],[-12,"DEPTS"],[-2,"FP"],[-1,"COF"]],ver:[],
 deps:[],upd:"Both first teams submitted; Chief of Football reviewing before release to audit.",next:"Chief of Football review",impact:"",esc:0});

req({ref:"AUD-003",p:"AUD",pr:"Medium",conf:"Internal",wf:"audit",
 en:"Management response: scouting activity records",ar:"رد الإدارة: سجلات نشاط الكشافين",
 den:"Respond to the observation that scouting visits are not logged per market, with an action plan.",
 dar:"الرد على الملاحظة بعدم توثيق زيارات الكشافين لكل سوق، مع خطة عمل.",
 src:"Audit observation (demo)",assignedAt:-20,due:7,
 depts:[{d:"M1",req:-19,due:-9,sub:-10},{d:"AM",req:-19,due:-9,sub:-8}],
 dl:[["Draft response",-6],["Action plan with owners",null]],
 ap:[{who:"COF",st:"returned",at:-3,c:"Add dates per action and name the owner of the log."},{who:"IA",st:"waiting"}],
 st:[[-20,"Not Started"],[-19,"Awaiting Departmental Input"],[-8,"Submitted"],[-6,"Under Review"],[-3,"Returned for Revision"]],
 own:[[-20,"FP"],[-19,"DEPTS"],[-8,"FP"],[-6,"COF"],[-3,"FP"]],ver:[["r1","returned"]],
 deps:["POL-002"],upd:"Returned by the Chief of Football: add dates and the owner of the scouting log.",next:"Focal point to revise and resubmit",impact:"",esc:0});

req({ref:"AUD-004",p:"AUD",pr:"High",conf:"Internal",wf:"audit",
 en:"Corrective action: equipment inventory count",ar:"إجراء تصحيحي: جرد المعدات",
 den:"Full stock count of football equipment and reconciliation to purchase records.",dar:"جرد كامل لمعدات كرة القدم ومطابقته مع سجلات الشراء.",
 src:"Audit observation (demo)",assignedAt:-35,due:-4,orig:-10,ext:"Kit store moved site; count could not start on time.",
 depts:[{d:"M1",req:-33,due:-15,sub:-14},{d:"AM",req:-33,due:-15,sub:null,ret:true}],
 dl:[["First-team count",-14],["Academy count",null],["Reconciliation",null]],
 ap:[{who:"COF",st:"waiting"},{who:"IA",st:"waiting"}],
 st:[[-35,"Not Started"],[-33,"In Progress"],[-12,"Awaiting Departmental Input"]],
 own:[[-35,"FP"],[-33,"DEPTS"]],ver:[],
 deps:[],upd:"Academy count rejected: missing sizes column. Already extended once.",next:"Academy Men to recount and resubmit; extension needs a decision",
 impact:"Second missed date on the same audit action.",esc:2,exec:true});

req({ref:"AUD-005",p:"AUD",pr:"Low",conf:"Internal",wf:"audit",
 en:"Coaching licences and CPD evidence",ar:"أدلة رخص المدربين والتطوير المهني",
 den:"Licence copies and annual CPD records for all coaches.",dar:"نسخ الرخص وسجلات التطوير المهني السنوية لجميع المدربين.",
 src:"Internal Audit request list (demo)",assignedAt:-30,due:-12,closed:-14,
 depts:[{d:"M1",req:-29,due:-20,sub:-22},{d:"L1",req:-29,due:-20,sub:-21},{d:"AM",req:-29,due:-20,sub:-20},{d:"AL",req:-29,due:-20,sub:-19}],
 dl:[["Licence copies",-19],["CPD log",-18]],
 ap:[{who:"COF",st:"approved",at:-16},{who:"IA",st:"approved",at:-14}],
 st:[[-30,"Not Started"],[-29,"Awaiting Departmental Input"],[-19,"Submitted"],[-16,"Approved"],[-14,"Closed"]],
 own:[[-30,"FP"],[-29,"DEPTS"],[-19,"FP"],[-17,"COF"],[-16,"IA"],[-14,"FP"]],ver:[],
 deps:[],upd:"Accepted by Internal Audit.",next:"None",impact:"",esc:0});

req({ref:"ANR-001",p:"ANR",pr:"High",conf:"Internal",wf:"report",
 en:"Departmental achievements and milestones",ar:"إنجازات ومحطات الإدارات",
 den:"Each team's season achievements, milestones and supporting photos for the annual report.",dar:"إنجازات كل فريق ومحطاته وصوره الداعمة للتقرير السنوي.",
 src:"Annual report plan (demo)",assignedAt:-10,due:10,
 depts:[{d:"M1",req:-9,due:2,sub:-2},{d:"L1",req:-9,due:2,sub:-1},{d:"AM",req:-9,due:2,sub:null},{d:"AL",req:-9,due:2,sub:null}],
 dl:[["Team narratives",null],["Milestone timeline",null],["Photo selection",null]],
 ap:[{who:"COF",st:"waiting"}],
 st:[[-10,"Not Started"],[-9,"Awaiting Departmental Input"],[-1,"Partially Submitted"]],
 own:[[-10,"FP"],[-9,"DEPTS"]],ver:[],
 deps:[],upd:"Both first teams in. Academies due in 2 days.",next:"Academy Men and Academy Ladies submissions",impact:"Feeds the statistics and the final report.",esc:0});

req({ref:"ANR-002",p:"ANR",pr:"High",conf:"Internal",wf:"report",
 en:"Performance indicators and statistics consolidation",ar:"توحيد مؤشرات الأداء والإحصاءات",
 den:"Consolidate season KPIs, competition results and national-team call-ups into one validated data set.",
 dar:"توحيد مؤشرات الموسم ونتائج المنافسات واستدعاءات المنتخبات في مجموعة بيانات واحدة موثقة.",
 src:"Annual report plan (demo)",assignedAt:-5,due:18,
 depts:[{d:"M1",req:-4,due:8,sub:null},{d:"L1",req:-4,due:8,sub:null},{d:"AM",req:-4,due:8,sub:null},{d:"AL",req:-4,due:8,sub:null}],
 dl:[["KPI table",null],["Results summary",null],["National-team call-ups",null]],
 ap:[{who:"COF",st:"waiting"}],
 st:[[-5,"Not Started"]],own:[[-5,"FP"]],ver:[],
 deps:["ANR-001","RCO-003","AUD-001"],upd:"Waiting on achievements, KRI results and the structure pack.",next:"Start once ANR-001 is complete",impact:"",esc:0});

req({ref:"ANR-003",p:"ANR",pr:"Medium",conf:"Internal",wf:"report",
 en:"Content validation by team heads",ar:"اعتماد المحتوى من رؤساء الفرق",
 den:"Each team head confirms the facts and figures in the draft chapters.",dar:"يؤكد كل رئيس فريق صحة الحقائق والأرقام في مسودة الفصول.",
 src:"Annual report plan (demo)",assignedAt:-5,due:24,
 depts:[{d:"M1",req:null,due:22,sub:null},{d:"L1",req:null,due:22,sub:null},{d:"AM",req:null,due:22,sub:null},{d:"AL",req:null,due:22,sub:null}],
 dl:[["Draft chapters",null],["Sign-off sheet",null]],ap:[{who:"COF",st:"waiting"}],
 st:[[-5,"Not Started"]],own:[[-5,"FP"]],ver:[],deps:["ANR-002"],upd:"",next:"Starts after ANR-002",impact:"",esc:0});

req({ref:"ANR-004",p:"ANR",pr:"High",conf:"Internal",wf:"report",
 en:"Management review and Chief of Football sign-off",ar:"مراجعة الإدارة واعتماد الرئيس التنفيذي لكرة القدم",
 den:"Full review of the football chapter and formal sign-off.",dar:"مراجعة كاملة لفصل كرة القدم والاعتماد الرسمي.",
 src:"Annual report plan (demo)",assignedAt:-5,due:28,depts:[],
 dl:[["Review notes",null]],ap:[{who:"COF",st:"waiting"}],
 st:[[-5,"Not Started"]],own:[[-5,"FP"]],ver:[],deps:["ANR-003"],upd:"",next:"Starts after ANR-003",impact:"",esc:0});

req({ref:"ANR-005",p:"ANR",pr:"Critical",conf:"Internal",wf:"report",
 en:"Final football chapter submitted to the CEO Office",ar:"تسليم فصل كرة القدم النهائي لمكتب الرئيس التنفيذي",
 den:"Approved, designed chapter delivered to the CEO Office for the club annual report.",dar:"تسليم الفصل المعتمد والمصمم لمكتب الرئيس التنفيذي للتقرير السنوي للنادي.",
 src:"CEO Office timeline (demo)",assignedAt:-5,due:32,depts:[],
 dl:[["Designed chapter",null],["Submission note",null]],ap:[{who:"CEO",st:"waiting"}],
 st:[[-5,"Not Started"]],own:[[-5,"FP"]],ver:[],deps:["ANR-004"],upd:"",next:"Final step",impact:"The club annual report goes to the board on this date.",esc:0});

req({ref:"RCO-001",p:"RCO",pr:"High",conf:"Confidential",wf:"risk",
 en:"Football risk register refresh 2026/27",ar:"تحديث سجل مخاطر كرة القدم 2026/27",
 den:"Re-assess each football risk, owner, likelihood, impact and mitigation against the season's appetite bands.",
 dar:"إعادة تقييم كل خطر ومالكه واحتماليته وأثره وخطة التخفيف وفق حدود الرغبة في المخاطر للموسم.",
 src:"Enterprise risk cycle (demo)",assignedAt:-21,due:14,
 depts:[{d:"M1",req:-20,due:-5,sub:-7},{d:"L1",req:-20,due:-5,sub:-5},{d:"AM",req:-20,due:-5,sub:-2},{d:"AL",req:-20,due:-5,sub:-1}],
 dl:[["Risk scoring workshop",-9],["Updated register",null],["Owner acknowledgements",null]],
 ap:[{who:"ERM",st:"pending",since:-1},{who:"COF",st:"waiting"}],
 st:[[-21,"Not Started"],[-20,"Awaiting Departmental Input"],[-1,"Submitted"],[0,"Under Review"]],
 own:[[-21,"FP"],[-20,"DEPTS"],[-1,"ERM"]],ver:[["2025/26","prior register"]],
 deps:[],upd:"All four teams submitted; Risk Management is checking scores.",next:"Risk Management review",impact:"",esc:0,
 risk:{l:3,i:4,res:"Amber"}});

req({ref:"RCO-002",p:"RCO",pr:"Critical",conf:"Confidential",wf:"risk",
 en:"Mitigation: first-team natural-grass training pitch",ar:"خطة تخفيف: ملعب تدريب عشبي طبيعي للفريق الأول",
 den:"The main training pitch is closed for re-turfing; an interim natural-grass pitch must be secured for the men's first team.",
 dar:"ملعب التدريب الرئيسي مغلق لإعادة الزراعة؛ يجب تأمين ملعب عشبي طبيعي مؤقت للفريق الأول رجال.",
 src:"KRI breach alert (demo)",assignedAt:-9,due:2,
 depts:[{d:"M1",req:-9,due:-6,sub:-6}],
 dl:[["Options paper (3 venues)",-5],["Rental agreement",null]],
 ap:[{who:"COF",st:"pending",since:-3}],
 st:[[-9,"In Progress"],[-5,"Awaiting Approval"]],own:[[-9,"FP"],[-6,"M1"],[-5,"FP"],[-3,"COF"]],ver:[],
 deps:[],upd:"Three venues assessed; preferred option needs approval of a 6-week rental.",next:"Chief of Football to approve the preferred venue",
 impact:"KRI is red: no suitable natural-grass pitch from next week.",esc:2,exec:true,risk:{l:4,i:5,res:"Red"}});

req({ref:"RCO-003",p:"RCO",pr:"Medium",conf:"Internal",wf:"risk",
 en:"KRI monitoring: national-team representation",ar:"مراقبة مؤشر المخاطر: التمثيل في المنتخبات",
 den:"Quarterly count of players called up to national and youth national teams against the season thresholds.",
 dar:"إحصاء ربع سنوي للاعبين المستدعين للمنتخبات الوطنية والسنية مقابل حدود الموسم.",
 src:"KRI calendar (demo)",assignedAt:-15,due:5,
 depts:[{d:"M1",req:-14,due:-4,sub:-6},{d:"L1",req:-14,due:-4,sub:-5},{d:"AM",req:-14,due:-4,sub:-4},{d:"AL",req:-14,due:-4,sub:null}],
 dl:[["Call-up list",null],["Threshold check",null]],ap:[{who:"ERM",st:"waiting"}],
 st:[[-15,"Not Started"],[-14,"Awaiting Departmental Input"],[-6,"Partially Submitted"]],own:[[-15,"FP"],[-14,"DEPTS"]],ver:[],
 deps:[],upd:"Academy Ladies figures outstanding.",next:"Academy Ladies call-up list",impact:"Feeds the annual report statistics.",esc:1,risk:{l:2,i:3,res:"Green"}});

req({ref:"RCO-004",p:"RCO",pr:"High",conf:"Internal",wf:"risk",
 en:"Compliance calendar of federation submissions",ar:"تقويم الامتثال لتسليمات الاتحاد",
 den:"One calendar of every regulatory and federation submission, with owner and evidence of filing.",
 dar:"تقويم واحد لكل تسليم نظامي أو للاتحاد مع المالك ودليل الرفع.",
 src:"Compliance obligations (demo)",assignedAt:-18,due:11,
 depts:[{d:"M1",req:-17,due:1,sub:-3},{d:"L1",req:-17,due:1,sub:null},{d:"AM",req:-17,due:1,sub:null},{d:"AL",req:-17,due:1,sub:null}],
 dl:[["Obligations list",-10],["Calendar",null]],ap:[{who:"ERM",st:"waiting"},{who:"COF",st:"waiting"}],
 st:[[-18,"Not Started"],[-17,"Awaiting Departmental Input"],[-3,"Partially Submitted"]],own:[[-18,"FP"],[-17,"DEPTS"]],ver:[],
 deps:["POL-002"],upd:"1st Men done; three teams due tomorrow.",next:"Three remaining teams",impact:"Missed filings lead to federation fines.",esc:0,risk:{l:3,i:3,res:"Amber"}});

req({ref:"RCO-005",p:"RCO",pr:"Medium",conf:"Restricted",wf:"risk",
 en:"Control test: player data consent forms",ar:"اختبار رقابي: نماذج موافقة بيانات اللاعبين",
 den:"Sample test of signed data-consent forms for registered players.",dar:"اختبار عينة من نماذج موافقة البيانات الموقعة للاعبين المسجلين.",
 src:"Compliance obligations (demo)",assignedAt:-16,due:26,
 depts:[{d:"M1",req:-15,due:5,sub:null},{d:"L1",req:-15,due:5,sub:null}],
 dl:[["Sample selection",-12],["Test results",null]],ap:[{who:"ERM",st:"waiting"}],
 st:[[-16,"Not Started"],[-15,"In Progress"],[-7,"On Hold"]],own:[[-16,"FP"],[-15,"DEPTS"],[-7,"FP"]],ver:[],
 deps:["POL-002"],upd:"On hold until the registration procedure defines where consent forms are kept.",next:"Resume after POL-002",impact:"",esc:0,risk:{l:2,i:4,res:"Amber"}});

/* expand offsets to dates */
const iso=v=>v==null?null:day(v);
window.FET_SEED=R.map((o,i)=>({
 id:o.ref,ref:o.ref,pillar:o.p,priority:o.pr,conf:o.conf,workflow:o.wf,title:{en:o.en,ar:o.ar},desc:{en:o.den,ar:o.dar},source:o.src,
 focal:"FP",assignee:"FP",assignedAt:iso(o.assignedAt),origDue:iso(o.orig!=null?o.orig:o.due),revDue:o.orig!=null?iso(o.due):null,extJust:o.ext||"",
 closedAt:iso(o.closed),
 depts:o.depts.map(x=>({dept:x.d,requested:iso(x.req),due:iso(x.due),submitted:iso(x.sub),returned:!!x.ret,comment:x.c||""})),
 deliverables:o.dl.map(([t,d])=>({t,doneAt:iso(d)})),
 approvals:o.ap.map(a=>({who:a.who,state:a.st,at:iso(a.at),since:iso(a.since),comment:a.c||""})),
 statusLog:o.st.map(([d,s])=>({at:iso(d),status:s})),
 owners:o.own.map(([d,w])=>({at:iso(d),who:w})),
 versions:o.ver.map(([v,n])=>({v,note:n})),
 deps:o.deps,update:o.upd,next:o.next,impact:o.impact,escalation:o.esc,execFlag:!!o.exec,risk:o.risk||null,
 attachments:[{name:o.ref+"-working-file.docx",kind:"doc"}],comments:[],history:[],archived:false}));
window.FET_PILLARS=PILLARS;window.FET_DEPTS=DEPTS;window.FET_PEOPLE=PEOPLE;
})();
/* Arabic text for the free-text fields of the demonstration records */
(function(){const A={
"POL-001":["المراجعة القانونية جارية على المسودة الموحدة؛ بندان عن الإفراج عن اللاعبين يحتاجان صياغة.","مذكرة الشؤون القانونية ثم الرفع للرئيس التنفيذي لكرة القدم","بدون الإصدار الثاني يبقى النادي على سياسة لم تعد تطابق ممارسة تسجيل اللاعبين.",["تحليل الفجوات مقابل إصدار 2024","التعديلات الموحدة","مذكرة المراجعة القانونية","النص النهائي بالعربية والإنجليزية"]],
"POL-002":["أرسل الفريق الأول رجال ملاحظاته؛ مدخلات الفريق الأول سيدات معلقة منذ 8 أيام.","الفريق الأول سيدات يرسل خطوات التسجيل","فترة يناير تقترب؛ وبدون إجراء يعتمد التسجيل على أفراد.",["خريطة الإجراء الحالي","مسودة الإجراء","النماذج وقائمة التحقق"]],
"POL-003":["لا تستطيع أكاديمية السيدات تسمية المسؤول المعيّن قبل اعتماد التعيين.","الرئيس التنفيذي لكرة القدم يؤكد المسؤول المعيّن","نشاط اللاعبين دون 18 عاماً مستمر دون إجراء معتمد؛ المخاطر على السمعة مرتفعة.",["مسودة الإجراء","تسمية المسؤول المعيّن","خطة التدريب"]],
"POL-004":["اعتمده القانوني والرئيس التنفيذي لكرة القدم. لدى الرئيس التنفيذي للتوقيع.","توقيع الرئيس التنفيذي","مطلوب قبل المباراة القادمة على أرضنا ليعمل الفريق الطبي وفق بروتوكول معتمد.",["نص البروتوكول","قائمة اتفاقيات المستشفيات","جدول التمارين"]],
"POL-005":["مطبق منذ الشهر الماضي.","مراجعة سنوية الموسم القادم","",["الإجراء","جدول البدلات اليومية"]],
"AUD-001":["سلّمت ثلاثة فرق من أربعة. أكاديمية السيدات متأخرة 3 أيام عن موعدها.","أكاديمية السيدات تسلّم قائمة الموظفين والأوصاف الوظيفية","يبدأ العمل الميداني للتدقيق في الموعد؛ أي فريق ناقص يصبح ملاحظة تدقيق.",["الهيكل التنظيمي","قائمة الموظفين لكل فريق","الأوصاف الوظيفية"]],
"AUD-002":["سلّم الفريقان الأولان؛ الرئيس التنفيذي لكرة القدم يراجع قبل الإرسال للتدقيق.","مراجعة الرئيس التنفيذي لكرة القدم","",["قائمة العقود","مراجع الاعتماد"]],
"AUD-003":["أعاده الرئيس التنفيذي لكرة القدم: إضافة التواريخ ومالك سجل الكشافين.","نقطة الارتكاز تعدل وتعيد الرفع","",["مسودة الرد","خطة العمل مع المسؤولين"]],
"AUD-004":["رُفض جرد الأكاديمية لنقص عمود المقاسات. سبق تمديد الموعد مرة.","أكاديمية الرجال تعيد الجرد؛ والتمديد يحتاج قراراً","ثاني موعد يفوت على نفس إجراء التدقيق.",["جرد الفريق الأول","جرد الأكاديمية","المطابقة"]],
"AUD-005":["قبله التدقيق الداخلي.","لا شيء","",["نسخ الرخص","سجل التطوير المهني"]],
"ANR-001":["سلّم الفريقان الأولان. الأكاديميتان مستحقتان خلال يومين.","تسليم أكاديمية الرجال وأكاديمية السيدات","يغذي الإحصاءات والتقرير النهائي.",["سرد إنجازات الفرق","الخط الزمني للمحطات","اختيار الصور"]],
"ANR-002":["بانتظار الإنجازات ونتائج مؤشرات المخاطر وحزمة الهيكل.","يبدأ عند اكتمال ANR-001","",["جدول المؤشرات","ملخص النتائج","استدعاءات المنتخبات"]],
"ANR-003":["","يبدأ بعد ANR-002","",["مسودة الفصول","ورقة الاعتماد"]],
"ANR-004":["","يبدأ بعد ANR-003","",["ملاحظات المراجعة"]],
"ANR-005":["","المرحلة الأخيرة","يُرفع التقرير السنوي للنادي إلى مجلس الإدارة في هذا التاريخ.",["الفصل المصمم","مذكرة التسليم"]],
"RCO-001":["سلّمت الفرق الأربعة؛ إدارة المخاطر تراجع التقييمات.","مراجعة إدارة المخاطر","",["ورشة التقييم","السجل المحدث","إقرارات المالكين"]],
"RCO-002":["قُيّمت ثلاثة ملاعب؛ الخيار المفضل يحتاج اعتماد استئجار لستة أسابيع.","الرئيس التنفيذي لكرة القدم يعتمد الملعب المفضل","المؤشر أحمر: لا يوجد ملعب عشبي طبيعي مناسب من الأسبوع القادم.",["ورقة الخيارات (3 ملاعب)","عقد الاستئجار"]],
"RCO-003":["أرقام أكاديمية السيدات معلقة.","قائمة استدعاءات أكاديمية السيدات","يغذي إحصاءات التقرير السنوي.",["قائمة الاستدعاءات","مطابقة الحدود"]],
"RCO-004":["أنجز الفريق الأول رجال؛ ثلاثة فرق مستحقة غداً.","الفرق الثلاثة المتبقية","فوات التسليمات يعرض النادي لغرامات الاتحاد.",["قائمة الالتزامات","التقويم"]],
"RCO-005":["معلق حتى يحدد إجراء التسجيل مكان حفظ نماذج الموافقة.","الاستئناف بعد POL-002","",["اختيار العينة","نتائج الاختبار"]]};
for(const r of window.FET_SEED){const a=A[r.ref];if(!a)continue;r.update={en:r.update,ar:a[0]||r.update};r.next={en:r.next,ar:a[1]||r.next};r.impact={en:r.impact,ar:a[2]||r.impact};r.deliverables.forEach((d,i)=>d.t={en:d.t,ar:(a[3]||[])[i]||d.t})}
const DC={"Waiting for the designated lead appointment":"بانتظار اعتماد تعيين المسؤول"};
const SRC={"Annual report plan (demo)":"خطة التقرير السنوي","Audit observation (demo)":"ملاحظة تدقيق","Audit recommendation (demo)":"توصية تدقيق","CEO Office timeline (demo)":"الجدول الزمني لمكتب الرئيس التنفيذي","Compliance obligations (demo)":"التزامات الامتثال","Corporate policy review cycle":"دورة مراجعة سياسات النادي","Enterprise risk cycle (demo)":"دورة إدارة المخاطر المؤسسية","Internal Audit request list (demo)":"قائمة طلبات التدقيق الداخلي","KRI breach alert (demo)":"تنبيه تجاوز مؤشر المخاطر","KRI calendar (demo)":"تقويم مؤشرات المخاطر","Medical department":"الإدارة الطبية","Operations":"العمليات","Risk register action (demo)":"إجراء من سجل المخاطر"};
const EXT={"Kit store moved site; count could not start on time.":"انتقل مستودع المعدات إلى موقع آخر، فلم يبدأ الجرد في موعده."};
for(const r of window.FET_SEED){if(typeof r.source==="string")r.source={en:r.source,ar:SRC[r.source]||r.source};if(r.extJust&&typeof r.extJust==="string")r.extJust={en:r.extJust,ar:EXT[r.extJust]||r.extJust}}for(const r of window.FET_SEED)r.depts.forEach(x=>{if(x.comment)x.comment={en:x.comment,ar:DC[x.comment]||x.comment}});

/* ---------- KICK-OFF STATE ----------
   The programme has not started: nothing is in progress or closed. Every requirement is assigned today,
   departments have not been asked yet, no deliverable, submission or approval exists, and every deadline is in the future.
   Deadlines keep their original spacing, shifted so the earliest falls 21 days from today; department inputs fall at least 10 days out and before the requirement deadline. */
{const D0=new Date(window.FET_TODAY),day=n=>{const d=new Date(D0);d.setDate(d.getDate()+n);return d.toISOString()};const T=E=>new Date(E).getTime();const all=window.FET_SEED.map(r=>r.origDue).filter(Boolean);
 const min=Math.min(...all.map(T)),shift=Math.max(0,T(day(21))-min);const mv=v=>v?new Date(T(v)+shift).toISOString():v;
 const KO={en:"Not started. The requirement is assigned and ready for kick-off.",ar:"لم يبدأ بعد. المتطلب مُسند وجاهز للانطلاق."};
 const NX={en:"Kick-off: brief the owner and request inputs from the departments.",ar:"الانطلاق: إحاطة المسؤول وطلب المدخلات من الإدارات."};
 const NX0={en:"Kick-off: brief the owner and start the first deliverable.",ar:"الانطلاق: إحاطة المسؤول والبدء في أول مخرج."};
 const IMP={"AUD-004":{en:"An open corrective action becomes a repeat audit finding if it is not closed on time.",ar:"يتحول الإجراء التصحيحي المفتوح إلى ملاحظة تدقيق متكررة إذا لم يُغلق في موعده."},
  "RCO-002":{en:"Without a suitable natural-grass pitch, first-team training quality is at risk.",ar:"بدون ملعب عشبي طبيعي مناسب تتأثر جودة تدريب الفريق الأول."}};
 const K0=(d=>{d.setHours(0,0,0,0);return d.toISOString()})(new Date(D0));
 window.FET_SEED.forEach(r=>{
  r.assignedAt=K0;r.origDue=mv(r.origDue);r.revDue=null;r.extJust="";r.closedAt=null;
  r.depts.forEach(x=>{x.requested=null;x.submitted=null;x.returned=false;x.comment="";if(x.due)x.due=new Date(Math.min(T(r.origDue)-3*864e5,Math.max(T(day(10)),T(mv(x.due))))).toISOString()});
  r.deliverables.forEach(d=>d.doneAt=null);
  r.approvals.forEach(a=>{a.state="waiting";a.at=null;a.since=null;a.comment=""});
  r.statusLog=[{at:K0,status:"Not Started"}];r.owners=[{at:K0,who:"FP"}];
  r.versions=(r.versions||[]).filter(v=>!/draft/i.test(v.v));r.attachments=[];r.comments=[];r.history=[];r.decisions=[];
  r.update=KO;r.next=r.depts.length?NX:NX0;if(IMP[r.ref])r.impact=IMP[r.ref];r.escalation=0;r.execFlag=false;r.archived=false})}
window.FET_TODAY=null; /* live clock from here on: actions are stamped with the real time */
})();
