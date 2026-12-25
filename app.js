(() => {
'use strict';
const KEY = 'rawnaq-fresh-v1';
const $ = (id) => document.getElementById(id);
const today = () => new Date();
const dateKey = (d = today()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const parseDate = (s) => s ? new Date(`${s}T12:00:00`) : null;
const addDays = (d,n) => { const x=new Date(d); x.setDate(x.getDate()+n); return x; };
const fmt = (d,opts={day:'numeric',month:'short',year:'numeric'}) => d ? new Intl.DateTimeFormat('ar-LY',opts).format(d) : '—';
const hijri = (d,opts={day:'numeric',month:'long',year:'numeric'}) => { try{return new Intl.DateTimeFormat('ar-LY-u-ca-islamic-umalqura',opts).format(d);}catch{return new Intl.DateTimeFormat('ar-u-ca-islamic',opts).format(d);} };
const freshState = () => ({version:1,profile:{name:''},daily:{},weekly:{},monthly:{},periods:[],achievements:[],createdAt:dateKey()});
let state = loadState();
let activePeriod = 'morning';
let calendarCursor = new Date(today().getFullYear(),today().getMonth(),1);

const dailyTasks = {
 morning:[
  ['wash','تنظيف الأسنان والوجه','🦷'],
  ['rose','ماء الورد للبشرة (اختياري)','🌹'],
  ['mirror','النظر في المرآة وترتيب المظهر','🪞'],
  ['hair','ترتيب الشعر','🪮'],
  ['clothes','الاهتمام بالملابس والمظهر','👗'],
  ['water','شرب الماء','💧']
 ],
 evening:[
  ['wash','تنظيف الأسنان والوجه','🦷'],
  ['moist','ترطيب البشرة بالمرطب','🫧'],
  ['olive','زيت الزيتون للأطراف الجافة عند الحاجة','🫒'],
  ['comb','تمشيط الشعر برفق','🪮'],
  ['prepare','تهيئة ملابس الغد وترتيب المكان','🕯️']
 ]
};
const weeklyTasks=[
 ['bath','استحمام كامل','🚿'],['hairwash','غسل الشعر عند الحاجة','🧴'],['nails','العناية بالأظافر وتنظيفها','💅'],['facehair','إزالة شعر الوجه بالطريقة اللطيفة المناسبة','🌸'],['bodymoist','ترطيب الجسم بعد الاستحمام','🫧'],['clothes','تجديد وترتيب الملابس والمظهر','👗']
];
const monthlyTasks=[
 ['bodyhair','إزالة شعر الجسم بالطريقة المريحة والآمنة','🌷'],['bathcare','استحمام وعناية شاملة','🚿'],['haircare','ترطيب الشعر أو حمام زيتي مناسب','🪮'],['nailscare','تنظيف أدوات العناية وترتيبها','🧼'],['closet','ترتيب مستلزمات العناية والملابس','🧺']
];
const tips={
 bath:[
  ['كم مرة أستحم؟','يكفي غالباً الاستحمام مرتين إلى أربع مرات أسبوعياً بحسب الجو والتعرق والنشاط. ويمكن غسل المناطق التي تحتاج إلى نظافة يومياً.'],
  ['ماء معتدل','استخدمي ماءً دافئاً معتدلاً، فالماء شديد السخونة قد يزيد جفاف البشرة.'],
  ['غسول لطيف','اختاري الصابون المتوفر لديكِ بلطف، وتجنبي الفرك القاسي والليفة الخشنة.'],
  ['بعد الاستحمام','جففي البشرة بالتربيت ثم ضعي المرطب على الجلد وهو لا يزال رطباً قليلاً.']
 ],
 hair:[
  ['غسل الشعر','اغسلي فروة الرأس عند الحاجة بحسب دهنية الشعر والتعرق، ولا يلزم غسل الأطراف بالشامبو بقوة.'],
  ['التجفيف','جففي الشعر بالتربيت بمنشفة ناعمة، وتجنبي فركه وهو مبلل.'],
  ['التمشيط','ابدئي من الأطراف ثم اصعدي تدريجياً لفك التشابك دون شد.'],
  ['الزيت','استخدمي كمية قليلة من زيت الشعر على الأطراف إن كان يناسب شعرك، وتجنبي وضعه على فروة متهيجة.']
 ],
 skin:[
  ['البشرة المختلطة','نظفي الوجه بلطف، واستخدمي المرطب بكمية تناسب المناطق الجافة دون إثقال المناطق الدهنية.'],
  ['ماء الورد','ماء الورد اختياري وليس ضرورياً. جربيه على مساحة صغيرة وأوقفيه عند حدوث تهيج.'],
  ['الفازلين','قد يناسب المواضع شديدة الجفاف بطبقة رقيقة، لكنه قد يكون ثقيلاً على الوجه المختلط والمعرض للحبوب.'],
  ['زيت الزيتون','لا يُفضّل اعتماده كزيت وجه يومي؛ يمكن أن يكون ثقيلاً أو مهيجاً لبعض البشرات.']
 ],
 hygiene:[
  ['العناية اليومية','تبديل الملابس الداخلية يومياً، وتنظيف الأسنان مرتين يومياً، وغسل اليدين بانتظام.'],
  ['المناشف','خصصي منشفة نظيفة وجففيها جيداً بين الاستخدامات.'],
  ['الأظافر','حافظي على الأظافر نظيفة وجافة، ولا تقصي الجلد المحيط بها بقوة.'],
  ['أدواتك الشخصية','لا تشاركي المشط أو أدوات إزالة الشعر أو المناشف الشخصية.']
 ]
};
const styles=[
 {name:'ضفيرة أنيقة',emoji:'🎀',desc:'ضفيرة جانبية بسيطة ومرتبة.',steps:['مشطي الشعر بلطف وفكي التشابك.','قسمي الشعر إلى ثلاثة أقسام متقاربة.','مرري القسم الأيمن فوق الأوسط ثم الأيسر فوق الأوسط بالتناوب.','ثبتي النهاية بربطة ناعمة وأرخِي الضفيرة قليلاً إن رغبتِ.']},
 {name:'كعكة منخفضة',emoji:'🌸',desc:'تسريحة عملية وناعمة.',steps:['اجمعي الشعر عند أسفل الرأس.','لفي الشعر حول قاعدة ذيل الحصان.','ثبتي الكعكة بدبابيس مناسبة دون شد مؤلم.','أضيفي مشبكاً أو ربطة بسيطة.']},
 {name:'ذيل حصان منخفض',emoji:'🪮',desc:'تسريحة سريعة للاستخدام اليومي.',steps:['مشطي الشعر إلى الخلف أو الفرق الذي تفضلينه.','اجمعيه عند مؤخرة الرقبة.','اربطيه بربطة قماشية غير مشدودة.','خذي خصلة صغيرة ولفيها حول الربطة إن أحببتِ.']},
 {name:'نصف رفعة',emoji:'🦋',desc:'تجمع الجزء العلوي وتترك بقية الشعر منسدلاً.',steps:['خذي قسمين صغيرين من جانبي مقدمة الرأس.','اجمعيهما في الخلف.','ثبتيهما بمشبك أو ربطة لطيفة.','رتبي الخصل المتبقية بمشط واسع الأسنان.']}
];
const products=[
 ['ماء الورد','🌹','اختياري؛ استخدميه إذا كان لا يسبب لكِ تهيجاً.'],['زيت الزيتون','🫒','ليس ضرورياً للوجه؛ يمكن استخدام القليل على مواضع جافة إذا ناسَبك.'],['المرطب','🫧','ضعي طبقة مناسبة بعد الغسل، مع مراعاة طبيعة البشرة المختلطة.'],['الفازلين','🧴','للمواضع الجافة جداً بطبقة رقيقة، وليس بالضرورة للوجه كله.'],['الشامبو','🚿','ضعيه على فروة الرأس واغسليه جيداً.'],['المشط','🪮','ابدئي فك التشابك من الأطراف وبهدوء.'],['الصابون','🧼','استعمليه بلطف للجسم، وتجنبي ما يسبب الجفاف أو التهيج.'],['زيت الشعر','✨','كمية صغيرة على الأطراف بحسب حاجة الشعر.']
];
function loadState(){try{const raw=localStorage.getItem(KEY);if(!raw)return freshState();const s=JSON.parse(raw);return {...freshState(),...s,profile:{...freshState().profile,...s.profile}};}catch{return freshState();}}
function save(){localStorage.setItem(KEY,JSON.stringify(state));}
function toast(msg){const el=$('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2300);}
function todayDaily(){return state.daily[dateKey()]||(state.daily[dateKey()]={morning:{},evening:{}});}
function renderTaskRows(container,tasks,values,handler){container.innerHTML=tasks.map(([id,label,emoji])=>`<div class="task-row ${values[id]?'done':''}"><span class="task-emoji">${emoji}</span><label for="task-${container.id}-${id}">${label}</label><input id="task-${container.id}-${id}" type="checkbox" data-task="${id}" ${values[id]?'checked':''} aria-label="${label}"></div>`).join('');container.querySelectorAll('input[data-task]').forEach(input=>input.addEventListener('change',()=>handler(input.dataset.task,input.checked)));}
function recordAchievement(label){state.achievements.unshift({date:dateKey(),label});state.achievements=state.achievements.slice(0,120);}
function renderDaily(){
 const day=todayDaily(), tasks=dailyTasks[activePeriod], vals=day[activePeriod]||{};
 document.querySelectorAll('[data-period]').forEach(b=>b.classList.toggle('active',b.dataset.period===activePeriod));
 $('dailyBanner').innerHTML=`<span class="routine-symbol">${activePeriod==='morning'?'☀️':'🌙'}</span><div><b>${activePeriod==='morning'?'روتين الصباح':'روتين المساء'}</b><small>${activePeriod==='morning'?'ابدئي يومك بنظافة وانتعاش وترتيب.':'اختمي يومك بعناية هادئة واستعداد للراحة.'}</small></div>`;
 $('dailyTip').textContent=activePeriod==='morning'?'نصيحة اليوم: ابدئي بهدوء، ولا تجعلي العناية سباقاً. ماء الورد اختياري، وأوقفيه إن سبب تهيجاً.':'نصيحة المساء: الترطيب اللطيف يكفي. زيت الزيتون ليس ضرورياً للوجه؛ اكتفي بكمية صغيرة للأطراف الجافة إذا ناسَبك.';
 renderTaskRows($('dailyTasks'),tasks,vals,(id,checked)=>{day[activePeriod][id]=checked;if(checked)recordAchievement(tasks.find(x=>x[0]===id)[1]);save();renderAll();});
}
function renderHome(){
 const day=todayDaily(), tasks=[...dailyTasks.morning,...dailyTasks.evening], values=[...Object.entries(day.morning),...Object.entries(day.evening)];
 const done=values.filter(x=>x[1]).length,total=tasks.length,pct=Math.round(done/total*100);
 $('progressPercent').textContent=pct+'%';$('progressRing').style.background=`conic-gradient(var(--gold) ${pct*3.6}deg,#24495a 0deg)`;
 $('progressTitle').textContent=pct===100?'رائع! أتممتِ مهام اليوم':pct>=50?'تقدم جميل':'بداية لطيفة';
 $('progressDescription').textContent=pct===100?'أحسنتِ لاهتمامكِ بجمالكِ':'كل مهمة صغيرة هي عناية تستحق التقدير.';
 $('progressCount').textContent=`${done} من ${total} مهام`;
 $('completionMessage').hidden=pct!==100;
 $('homeHijri').textContent=hijri(today());
 $('homeTasks').innerHTML='';
 const short=[
  dailyTasks.morning.find(x=>x[0]==='rose'),
  dailyTasks.morning.find(x=>x[0]==='mirror'),
  dailyTasks.morning.find(x=>x[0]==='hair'),
  dailyTasks.evening.find(x=>x[0]==='olive'),
  dailyTasks.evening.find(x=>x[0]==='prepare')
 ];
 const shortValues={...day.morning,...day.evening};
 renderTaskRows($('homeTasks'),short,shortValues,(id,checked)=>{
  const target=dailyTasks.morning.some(x=>x[0]===id)?'morning':'evening';
  todayDaily()[target][id]=checked;
  const task=[...dailyTasks.morning,...dailyTasks.evening].find(x=>x[0]===id);
  if(checked)recordAchievement(task[1]);save();renderAll();
 });
}
function renderWeekly(){
 const key=dateKey(), vals=state.weekly[key]||{};
 renderTaskRows($('weeklyTasks'),weeklyTasks,vals,(id,checked)=>{(state.weekly[key]||(state.weekly[key]={}))[id]=checked;if(checked)recordAchievement(weeklyTasks.find(x=>x[0]===id)[1]);save();renderAll();});
 $('fridayLabel').textContent=fmt(today(),{weekday:'long',day:'numeric',month:'short'});
}
function latestPeriod(){return [...state.periods].sort((a,b)=>b.start.localeCompare(a.start))[0]||null;}
function monthlyUnlocked(){const p=latestPeriod();if(!p||!p.end)return false;const available=addDays(parseDate(p.end),2);return today()>=available;}
function renderMonthly(){
 const p=latestPeriod(),gate=$('monthlyGate');
 if(!p)gate.textContent='سجّلي تاريخ انتهاء الحيض في تقويم الحيض، وستظهر لكِ خطة العناية الشهرية بعد يومين من تاريخ الانتهاء.';
 else if(!p.end)gate.textContent='لم تسجلي تاريخ انتهاء آخر دورة بعد. أضيفيه في تقويم الحيض لاحتساب موعد العناية الشهرية.';
 else if(!monthlyUnlocked())gate.textContent=`موعد العناية الشهرية سيكون ابتداءً من ${fmt(addDays(parseDate(p.end),2))}، بعد يومين من تاريخ الانتهاء المسجل.`;
 else gate.textContent='حان موعد خطتكِ الشهرية. اختاري المهام المناسبة لكِ وأكمليها على راحتك.';
 const key=`${p?.end||'no-period'}`,vals=state.monthly[key]||{};
 renderTaskRows($('monthlyTasks'),monthlyTasks,vals,(id,checked)=>{(state.monthly[key]||(state.monthly[key]={}))[id]=checked;if(checked)recordAchievement(monthlyTasks.find(x=>x[0]===id)[1]);save();renderAll();});
 $('monthlyTasks').style.opacity=monthlyUnlocked()?'1':'.45';
 $('monthlyTasks').style.pointerEvents=monthlyUnlocked()?'auto':'none';
}
function renderTips(category='bath'){
 const data=tips[category]||tips.bath;
 $('tipsList').innerHTML=data.map((x,i)=>`<article class="tip-card"><h3><span class="tip-number">${i+1}</span>${x[0]}</h3><p>${x[1]}</p></article>`).join('');
 document.querySelectorAll('[data-tip]').forEach(b=>b.classList.toggle('active',b.dataset.tip===category));
}
function renderStyles(){
 $('hairstyleList').innerHTML=styles.map((s,i)=>`<article class="style-card"><div class="style-art">${s.emoji}</div><div><h3>${s.name}</h3><p>${s.desc}</p><ol>${s.steps.map(x=>`<li>${x}</li>`).join('')}</ol></div></article>`).join('');
}
function renderProducts(){
 $('productGuide').innerHTML=products.map(p=>`<article class="product-card"><span>${p[1]}</span><b>${p[0]}</b><small>${p[2]}</small></article>`).join('');
}
function daysBetween(a,b){return Math.round((b-a)/86400000);}
function renderCycle(){
 const periods=state.periods.slice().sort((a,b)=>a.start.localeCompare(b.start));
 const last=periods[periods.length-1];
 $('cycleSummary').innerHTML=`<div><b>${periods.length}</b><small>دورات مسجلة</small></div><div><b>${last?.start?fmt(parseDate(last.start),{day:'numeric',month:'short'}):'—'}</b><small>آخر بداية مسجلة</small></div>`;
 $('monthTitle').textContent=fmt(calendarCursor,{month:'long',year:'numeric'});
 $('hijriMonthTitle').textContent=hijri(calendarCursor,{month:'long',year:'numeric'});
 const first=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth(),1),count=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth()+1,0).getDate();
 const cells=Array(first.getDay()).fill('<span class="calendar-day empty"></span>');
 const predicted=[];
 if(periods.length){const recent=periods.slice(-3);let avg=28;if(recent.length>=2){const diffs=[];for(let i=1;i<recent.length;i++)diffs.push(daysBetween(parseDate(recent[i-1].start),parseDate(recent[i].start)));avg=Math.max(21,Math.min(40,Math.round(diffs.reduce((a,b)=>a+b,0)/diffs.length)));}const next=addDays(parseDate(last.start),avg);for(let i=0;i<5;i++)predicted.push(dateKey(addDays(next,i)));}
 for(let d=1;d<=count;d++){
  const date=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth(),d,12),key=dateKey(date);
  const isPeriod=periods.some(p=>{if(!p.end)return key===p.start;return key>=p.start&&key<=p.end;});
  const isPred=predicted.includes(key);
  cells.push(`<button class="calendar-day ${isPeriod?'period':''} ${!isPeriod&&isPred?'predicted':''} ${key===dateKey()?'today':''}" data-date="${key}" title="${fmt(date)}">${d}</button>`);
 }
 $('calendarDays').innerHTML=cells.join('');
 $('calendarDays').querySelectorAll('[data-date]').forEach(b=>b.addEventListener('click',()=>{$('periodStart').value=b.dataset.date;toast('اختير التاريخ كبداية للحيض');}));
 $('cycleHistory').innerHTML=periods.length?periods.slice().reverse().map(p=>`<div class="history-item"><span>بدأت ${fmt(parseDate(p.start))} ${p.end?'• انتهت '+fmt(parseDate(p.end)):'• لم يسجل الانتهاء'}</span><small>${p.notes||''}</small></div>`).join(''):'<p class="muted-note" style="color:#71858b">لا توجد دورات مسجلة بعد. ابدئي أول تسجيل عند الحاجة.</p>';
}
function renderAchievements(){
 const entries=state.achievements||[],unique=[...new Set(entries.map(x=>x.date))],total=entries.length;
 $('totalDone').textContent=total;$('activeDays').textContent=unique.length;
 let streak=0,d=new Date();while(unique.includes(dateKey(d))){streak++;d=addDays(d,-1);} $('streakDays').textContent=streak;
 $('achievementHistory').innerHTML=entries.length?entries.slice(0,25).map(x=>`<div class="history-item"><span>✦ ${x.label}</span><small>${fmt(parseDate(x.date))}</small></div>`).join(''):'<p style="font-size:12px;color:#758b91">ستظهر إنجازاتك هنا عندما تبدئين إكمال المهام.</p>';
}
function renderAll(){
 $('todayDate').textContent=fmt(today(),{weekday:'short',day:'numeric',month:'short'});
 $('userName').value=state.profile.name||'';
 renderHome();renderDaily();renderWeekly();renderMonthly();renderTips();renderStyles();renderProducts();renderCycle();renderAchievements();
}
function showView(name){
 document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id===`view-${name}`));
 document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.classList.contains('nav-item')&&b.dataset.view===name));
 window.scrollTo({top:0,behavior:'smooth'});
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b){e.preventDefault();showView(b.dataset.view);}});
document.querySelectorAll('[data-period]').forEach(b=>b.addEventListener('click',()=>{activePeriod=b.dataset.period;renderDaily();}));
document.querySelectorAll('[data-tip]').forEach(b=>b.addEventListener('click',()=>renderTips(b.dataset.tip)));
$('resetDaily').addEventListener('click',()=>{if(confirm('إعادة ضبط مهام اليوم؟')){state.daily[dateKey()]={morning:{},evening:{}};save();renderAll();toast('تمت إعادة ضبط مهام اليوم');}});
$('prevMonth').addEventListener('click',()=>{calendarCursor=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth()-1,1);renderCycle();});
$('nextMonth').addEventListener('click',()=>{calendarCursor=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth()+1,1);renderCycle();});
$('savePeriod').addEventListener('click',()=>{
 const start=$('periodStart').value,end=$('periodEnd').value,notes=$('periodNotes').value.trim();
 if(!start){toast('اختاري تاريخ بداية الحيض أولاً');return;}
 if(end&&end<start){toast('تاريخ الانتهاء يجب ألا يسبق البداية');return;}
 const existing=state.periods.find(p=>p.start===start);
 if(existing){existing.end=end;existing.notes=notes;}else state.periods.push({start,end,notes});
 state.periods.sort((a,b)=>a.start.localeCompare(b.start));save();
 $('periodStart').value='';$('periodEnd').value='';$('periodNotes').value='';
 renderAll();toast('حُفظ تسجيل الدورة');
});
function downloadBackup(){
 const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=`rawnq-backup-${dateKey()}.json`;a.click();URL.revokeObjectURL(url);toast('تم تجهيز النسخة الاحتياطية');
}
$('exportData').addEventListener('click',downloadBackup);$('backupBtn').addEventListener('click',downloadBackup);
$('restoreBtn').addEventListener('click',()=>$('restoreFile').click());
$('restoreFile').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const data=JSON.parse(await f.text());if(!data||!Array.isArray(data.periods)||!data.profile)throw new Error();state={...freshState(),...data};save();renderAll();toast('تمت استعادة النسخة الاحتياطية');}catch{toast('الملف غير صالح أو ليس نسخة من رونق');}e.target.value='';});
$('clearDataBtn').addEventListener('click',()=>{if(confirm('سيتم مسح سجل العناية والحيض والإنجازات من هذا المتصفح والبدء من الصفر. هل تريدين المتابعة؟')){state=freshState();save();renderAll();showView('home');toast('بدأ سجل جديد وفارغ');}});
$('settingsBtn').addEventListener('click',()=>$('settingsDialog').showModal());
$('saveSettings').addEventListener('click',()=>{state.profile.name=$('userName').value.trim();save();$('settingsDialog').close();toast('حُفظ الاسم');});
renderAll();
if('serviceWorker' in navigator && location.protocol!=='file:'){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
})();