export function planEvent({name,shortname,groups}) {
 if(typeof name!=='string'||!name.trim()||typeof shortname!=='string'||!/^[a-zA-Z0-9_-]{1,80}$/.test(shortname)||!Array.isArray(groups)||!groups.length||groups.some(g=>typeof g!=='string'||!g.trim())||new Set(groups.map(g=>g.trim().toLowerCase())).size!==groups.length) throw Error('Invalid event');
 return {name:name.trim(),shortname,groups:groups.map(g=>g.trim()),status:'draft'};
}
export function validateRoster(rows,groups){
 const seen=new Set(),errors=[];
 rows.forEach((r,i)=>{const code=String(r.code??'').trim().toLowerCase();if(!code||!String(r.name??'').trim()||!groups.includes(r.group)||seen.has(code))errors.push(i+1);seen.add(code)});
 return {valid:errors.length===0,count:rows.length,errors};
}
export function checkGrades(items,grades,expectedQuizIds=[]){
 const active=new Set(items.filter(i=>i.active!==false).map(i=>String(i.id))), quiz=new Set(items.filter(i=>i.active!==false).map(i=>String(i.quizId))), findings=[];
 for(const q of expectedQuizIds)if(!quiz.has(String(q)))findings.push({type:'missing_quiz',id:q});
 for(const g of grades){if(!active.has(String(g.itemId)))findings.push({type:'orphan_grade',id:g.itemId});if(!Number.isFinite(g.value))findings.push({type:'invalid_grade',id:g.itemId});}
 return {valid:findings.length===0,findings};
}
export function warningIntent({level,previousConfirmed,reason,eventId,participantId}){
 if(!Number.isInteger(level)||level<1||level>3||level!==previousConfirmed+1||!String(reason??'').trim()||!eventId||!participantId)throw Error('Invalid warning transition');
 return {eventId,participantId,level,reason,action:['','display_3s','logout','remove_from_session'][level],status:'pending_verification'};
}
