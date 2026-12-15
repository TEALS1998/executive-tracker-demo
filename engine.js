/* Football Executive Tracker · engine: every figure is derived from dated facts, so any past date can be replayed. */
(function(){
const E={};
const DAY=864e5;
E.today=()=>window.FET_TODAY?new Date(window.FET_TODAY):new Date();
E.t=v=>v?new Date(v).getTime():null;
E.days=(a,b)=>Math.round((E.t(b)-E.t(a))/DAY);
E.DONE=["Approved","Implemented","Closed"];
E.REVIEWED=["Under Review","Awaiting Approval","Approved","Implemented","Closed"];
E.STATUSES=["Not Started","In Progress","Awaiting Departmental Input","Partially Submitted","Submitted","Under Review","Returned for Revision","Awaiting Approval","Approved","Implemented","Closed","On Hold"];
E.RULES={approachDays:7,stageDays:3,deliverableDays:2,defaultResponse:5,minHistory:3,weights:{deliverables:40,departments:25,review:15,approvals:20}};

E.due=r=>r.revDue||r.origDue;
E.status=(r,d)=>{let s="Not Started";for(const x of r.statusLog)if(E.t(x.at)<=E.t(d))s=x.status;return s};
E.isDone=(r,d)=>E.DONE.includes(E.status(r,d));
E.deptState=(x,d)=>{const T=E.t(d);
  if(!x.requested||E.t(x.requested)>T)return"na";
  if(x.submitted&&E.t(x.submitted)<=T)return"submitted";
  if(x.returned)return"returned";
  return x.due&&E.t(x.due)<T?"overdue":"pending"};
E.deptSummary=(r,d)=>{const req=r.depts.filter(x=>E.deptState(x,d)!=="na");const sub=req.filter(x=>E.deptState(x,d)==="submitted");
  return{required:req.length,submitted:sub.length,pct:req.length?Math.round(sub.length/req.length*100):null,outstanding:req.filter(x=>E.deptState(x,d)!=="submitted").map(x=>x.dept)}};
E.approvalsAt=(r,d)=>{const T=E.t(d);return r.approvals.map(a=>{let s="waiting";
  if(a.state==="approved"&&a.at&&E.t(a.at)<=T)s="approved";
  else if(a.state==="returned"&&a.at&&E.t(a.at)<=T)s="returned";
  else if((a.state==="pending"||a.state==="approved"||a.state==="returned")&&a.since&&E.t(a.since)<=T)s="pending";
  else if(a.state==="approved"&&!a.at)s="approved";
  return{...a,state:s}})};

/* transparent progress: weighted parts that each come from a fact, never a typed percentage */
E.progress=(r,d)=>{
  if(r.closedAt&&E.t(r.closedAt)<=E.t(d))return{pct:100,parts:[{k:"closed",v:1,w:100}]};
  const W={...E.RULES.weights},parts=[];
  const dl=r.deliverables,dlDone=dl.filter(x=>x.doneAt&&E.t(x.doneAt)<=E.t(d)).length;
  const ds=E.deptSummary(r,d);const ap=E.approvalsAt(r,d);const st=E.status(r,d);
  if(!r.depts.length){W.deliverables+=W.departments;W.departments=0}
  if(!ap.length){W.deliverables+=W.approvals;W.approvals=0}
  parts.push({k:"deliverables",w:W.deliverables,v:dl.length?dlDone/dl.length:0,n:dlDone+"/"+dl.length});
  if(W.departments)parts.push({k:"departments",w:W.departments,v:ds.required?ds.submitted/ds.required:0,n:ds.submitted+"/"+ds.required});
  parts.push({k:"review",w:W.review,v:E.REVIEWED.includes(st)?1:st==="Submitted"?.5:0,n:st});
  if(W.approvals)parts.push({k:"approvals",w:W.approvals,v:ap.filter(a=>a.state==="approved").length/ap.length,n:ap.filter(a=>a.state==="approved").length+"/"+ap.length});
  const pct=Math.round(parts.reduce((s,p)=>s+p.v*p.w,0));
  return{pct:E.DONE.includes(st)?Math.max(pct,st==="Approved"?90:95):pct,parts}};

E.holder=(r,d)=>{let w="FP";for(const o of r.owners)if(E.t(o.at)<=E.t(d))w=o.who;
  const ap=E.approvalsAt(r,d).find(a=>a.state==="pending");if(ap&&!E.isDone(r,d))w=ap.who;
  if(w==="DEPTS"){const out=E.deptSummary(r,d).outstanding;return out.length?out:["FP"]}
  if(E.isDone(r,d))return["FP"];return[w]};

/* dept responsiveness from history: days from request to submission */
E.responseStats=(R)=>{const m={};for(const r of R)for(const x of r.depts)if(x.requested&&x.submitted){(m[x.dept]=m[x.dept]||[]).push(Math.max(0,E.days(x.requested,x.submitted)))}
  const out={};for(const id of window.FET_DEPTS.map(x=>x.id)){const a=m[id]||[];out[id]={n:a.length,avg:a.length>=E.RULES.minHistory?Math.round(a.reduce((s,v)=>s+v,0)/a.length):null}}return out};

/* forecast: rule-based, every reason spelled out. extra={dept:days} for what-if */
E.forecast=(R,r,extra,memo)=>{memo=memo||{};if(memo[r.id])return memo[r.id];const now=E.today();
  if(E.isDone(r,now)){return memo[r.id]={date:r.closedAt||now.toISOString(),reasons:[],risk:false,done:true}}
  const rs=E.responseStats(R),reasons=[];let need=0;
  const pend=r.depts.filter(x=>["pending","overdue","returned"].includes(E.deptState(x,now))||(!x.requested));
  let deptNeed=0;for(const x of pend){const st=rs[x.dept];const base=st.avg!=null?st.avg:E.RULES.defaultResponse;
    const since=x.requested?Math.max(0,E.days(x.requested,now)):0;let left=Math.max(x.returned?3:1,base-since);
    if(extra&&extra[x.dept]){left+=extra[x.dept]}
    if(left>deptNeed)deptNeed=left;
    reasons.push({k:"dept",dept:x.dept,days:left,basis:st.avg!=null?"history":"rule",avg:base,n:st.n})}
  need+=deptNeed;
  const dlLeft=r.deliverables.filter(x=>!x.doneAt).length;if(dlLeft){need+=dlLeft*E.RULES.deliverableDays;reasons.push({k:"deliverables",n:dlLeft,days:dlLeft*E.RULES.deliverableDays})}
  const ap=E.approvalsAt(r,now).filter(a=>a.state!=="approved");if(ap.length){need+=ap.length*E.RULES.stageDays;reasons.push({k:"approvals",n:ap.length,days:ap.length*E.RULES.stageDays})}
  if(r.revDue){reasons.push({k:"extended"})}
  let start=now.getTime();
  for(const id of r.deps){const dr=R.find(x=>x.id===id);if(!dr)continue;const f=E.forecast(R,dr,extra,memo);if(!f.done&&E.t(f.date)>start){start=E.t(f.date);reasons.push({k:"dep",ref:id,date:f.date})}}
  const date=new Date(start+need*DAY).toISOString();
  const risk=!!E.due(r)&&E.t(date)>E.t(E.due(r));
  return memo[r.id]={date,need,reasons,risk,done:false}};

E.indicators=(R,r,d)=>{d=d||E.today().toISOString();const st=E.status(r,d),done=E.DONE.includes(st);const left=E.due(r)?E.days(d,E.due(r)):null;
  const o={overdue:!done&&left!=null&&left<0,approaching:!done&&left!=null&&left>=0&&left<=E.RULES.approachDays,daysLeft:left,
   blocked:!done&&(st==="On Hold"||r.deps.some(id=>{const x=R.find(y=>y.id===id);return x&&!E.isDone(x,d)})),
   escalated:r.escalation>=1,atRisk:false};
  if(E.t(d)>=E.t(E.today())-6e4){const f=E.forecast(R,r);o.atRisk=!done&&f.risk&&!o.overdue;o.forecast=f}
  const ap=E.approvalsAt(r,d).find(a=>a.state==="pending");
  o.exec=!done&&(r.execFlag||(ap&&["CEO","COF"].includes(ap.who))||(o.overdue&&r.escalation>=1));
  return o};

E.possession=(r)=>{const now=E.today(),end=r.closedAt?new Date(r.closedAt):now,segs=[];
  for(let i=0;i<r.owners.length;i++){const a=r.owners[i],b=r.owners[i+1];const to=b?new Date(b.at):end;segs.push({who:a.who,from:a.at,days:Math.max(0,E.days(a.at,to))})}
  const tot={};for(const s of segs)tot[s.who]=(tot[s.who]||0)+s.days;return{segs,tot}};

/* events derived from facts plus anything people did in this session */
E.events=(R)=>{const ev=[];for(const r of R){
  r.statusLog.forEach((s,i)=>{if(i)ev.push({at:s.at,ref:r.id,k:"status",v:s.status})});
  r.depts.forEach(x=>{if(x.submitted)ev.push({at:x.submitted,ref:r.id,k:"submitted",v:x.dept})});
  r.approvals.forEach(a=>{if(a.at&&a.state!=="waiting")ev.push({at:a.at,ref:r.id,k:a.state==="returned"?"returned":"approved",v:a.who})});
  r.deliverables.forEach(x=>{if(x.doneAt)ev.push({at:x.doneAt,ref:r.id,k:"deliverable",v:x.t})});
  (r.history||[]).forEach(h=>ev.push({at:h.at,ref:r.id,k:"action",v:h.text,by:h.by}))}
  return ev.sort((a,b)=>E.t(b.at)-E.t(a.at))};

E.snapshot=(R,d)=>{const live=R.filter(r=>!r.archived&&E.t(r.assignedAt)<=E.t(d));
  const rows=live.map(r=>({r,st:E.status(r,d),pct:E.progress(r,d).pct,ind:E.indicators(R,r,d)}));
  const pill={};for(const p of window.FET_PILLARS){const x=rows.filter(o=>o.r.pillar===p.id);pill[p.id]={n:x.length,pct:x.length?Math.round(x.reduce((s,o)=>s+o.pct,0)/x.length):0,overdue:x.filter(o=>o.ind.overdue).length,exec:x.filter(o=>o.ind.exec).length,done:x.filter(o=>E.DONE.includes(o.st)).length}}
  return{rows,pill,pct:rows.length?Math.round(rows.reduce((s,o)=>s+o.pct,0)/rows.length):0,
   active:rows.filter(o=>!E.DONE.includes(o.st)).length,done:rows.filter(o=>E.DONE.includes(o.st)).length,
   overdue:rows.filter(o=>o.ind.overdue).length,approaching:rows.filter(o=>o.ind.approaching).length,
   awaitingDept:rows.filter(o=>E.deptSummary(o.r,d).outstanding.length&&!E.DONE.includes(o.st)).length,
   awaitingApproval:rows.filter(o=>E.approvalsAt(o.r,d).some(a=>a.state==="pending")&&!E.DONE.includes(o.st)).length,
   critical:rows.filter(o=>o.r.risk&&o.r.risk.res==="Red"&&!E.DONE.includes(o.st)).length,
   exec:rows.filter(o=>o.ind.exec).length}};

window.FET_E=E;
})();
