const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const STORE='rawnaq-full-v1';
const defaults={
  items:[
    {id:'comb',icon:'🪮',name:'مشط الشعر',detail:'تمشيط الشعر صباحًا ومساءً بلطف، والبدء من الأطراف لفك التشابك.'},
    {id:'hairOil',icon:'🧴',name:'زيت الشعر',detail:'زيت الشعر من أدوات عنايتك؛ استخدميه بالطريقة المناسبة لشعرك.'},
    {id:'miswak',icon:'🪥',name:'السواك',detail:'استخدام السواك صباحًا ومساءً، مع تنظيفه وحفظه في مكان نظيف وجاف.'},
    {id:'hands',icon:'🧴',name:'كريم اليدين',detail:'ترطيب اليدين صباحًا ومساءً، وخاصة بعد غسل اليدين.'},
    {id:'tint',icon:'💄',name:'مرطب الشفتين والخدود',detail:'المرطب الملون للشفتين والخدود عند الرغبة والحاجة.'},
    {id:'olive',icon:'🫒',name:'زيت الزيتون',detail:'تضعينه قبل النوم إذا كان مناسبًا لبشرتك ولا يسبب تهيجًا.'},
    {id:'clipper',icon:'✂️',name:'قصّافة الأظافر',detail:'تقليم الأظافر أسبوعيًا أو عند الحاجة.'},
    {id:'shampoo',icon:'🧴',name:'الشامبو',detail:'لغسل الشعر أثناء الاستحمام وعند الحاجة.'},
    {id:'soap',icon:'🧼',name:'الصابون',detail:'للنظافة أثناء الاستحمام وغسل اليدين.'}
  ],
  daily:[
    {id:'am-comb',icon:'🪮',name:'تمشيط الشعر',period:'صباحًا',detail:'ترتيب الشعر وفك التشابك بلطف.'},
    {id:'am-miswak',icon:'🪥',name:'السواك',period:'صباحًا',detail:'العناية بنظافة الفم.'},
    {id:'am-moist',icon:'🧴',name:'الترطيب',period:'صباحًا',detail:'ترطيب اليدين والشفتين.'},
    {id:'pm-comb',icon:'🪮',name:'تمشيط الشعر',period:'مساءً',detail:'تمشيط الشعر قبل الراحة.'},
    {id:'pm-miswak',icon:'🪥',name:'السواك',period:'مساءً',detail:'العناية بنظافة الفم مساءً.'},
    {id:'pm-moist',icon:'🧴',name:'الترطيب',period:'مساءً',detail:'ترطيب اليدين والشفتين.'},
    {id:'pm-olive',icon:'🫒',name:'زيت الزيتون للبشرة',period:'قبل النوم',detail:'إذا كان مناسبًا لبشرتك.'}
  ],
  weekly:[
    {id:'bath',icon:'🚿',name:'الاستحمام الكامل',detail:'مرة أسبوعيًا حسب روتينك واحتياجك.'},
    {id:'nails',icon:'✂️',name:'تقليم الأظافر',detail:'مهمة أسبوعية أو عند الحاجة.'}
  ],
  styles:[
    {name:'كعكة ناعمة',symbol:'🎀',desc:'كعكة مرتبة ومريحة تجمع الشعر إلى الخلف.'},
    {name:'ضفيرة مرفوعة',symbol:'🌼',desc:'ضفيرة عملية تثبت الشعر بعيدًا عن الوجه.'},
    {name:'عقدة أنيقة',symbol:'🤍',desc:'عقدة بسيطة وناعمة للاستخدام اليومي.'},
    {name:'ضفيرة تاجية',symbol:'🌸',desc:'ضفيرة تحيط بأعلى الرأس وتثبت الشعر.'},
    {name:'كعكة منخفضة',symbol:'🤎',desc:'كعكة منخفضة عند مؤخرة الرأس.'},
    {name:'ضفيرتان جانبيتان',symbol:'🎀',desc:'ضفيرتان جانبيتان مرتبتان ومناسبتان للمنزل.'}
  ],
  tips:[
    ['🪮','العناية بالشعر','التمشيط بلطف يساعد على ترتيب الشعر وفك التشابك. ابدئي من الأطراف ثم اتجهي للأعلى.'],
    ['🪥','السواك','نظفي السواك واشطفيه واحفظيه في مكان نظيف وجاف.'],
    ['🧴','ترطيب اليدين','يساعد الكريم على تقليل الجفاف، خاصة بعد غسل اليدين.'],
    ['🫒','العناية بالبشرة','اختبري أي منتج جديد على مساحة صغيرة أولًا، وتوقفي عنه إذا سبب تهيجًا. زيت الزيتون لا يناسب جميع أنواع البشرة.'],
    ['🚿','النظافة الشخصية','الاستحمام وتبديل الملابس وتنظيف الأدوات من العادات التي تدعم الراحة والصحة.'],
    ['🌷','تذكير لطيف','العناية بنفسك عادة رحيمة وليست سباقًا ولا قائمة يجب إنجازها كلها كل يوم.']
  ]
};
let state=load();
function load(){try{return JSON.parse(localStorage.getItem(STORE))||{}}catch(e){return {}}}
function save(){localStorage.setItem(STORE,JSON.stringify(state))}
function dateKey(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function dayData(d=new Date()){let k=dateKey(d);state.days??={};state.days[k]??={};return state.days[k]}
function isDone(id,d=new Date()){return !!dayData(d)[id]}
function setDone(id,value){dayData()[id]=value;save();renderTasks();renderAchievements();if(value)toast('أحسنتِ! أتممتِ مهمة من عنايتك ♡')}
function toast(msg){let t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),2200)}
const pages=['home','vanity','daily','hairstyles','tips','skincare','achievements','settings'];
let historyStack=['home'];
function go(name,add=true){if(!pages.includes(name))return;$$('.page').forEach(p=>p.classList.toggle('active',p.id===`page-${name}`));$$('[data-nav]').forEach(b=>b.classList.toggle('selected',b.dataset.nav===name));if(add&&historyStack.at(-1)!==name)historyStack.push(name);if(name==='daily')renderTasks();if(name==='achievements')renderAchievements();window.scrollTo({top:0,behavior:'smooth'})}
function back(){historyStack.pop();go(historyStack.at(-1)||'home',false)}
$$('[data-back]').forEach(b=>b.addEventListener('click',back));
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));
$$('[data-nav]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.nav)));
$('#homeButton').onclick=()=>{historyStack=['home'];go('home',false)};
$('#settingsButton').onclick=()=>go('settings');
$('#startCare').onclick=()=>go('vanity');
function renderVanity(){
 const items=defaults.items;
 $('#vanityItems').innerHTML=items.slice(0,5).map(x=>`<button class="vanity-object" data-item="${x.id}"><span class="draw">${x.icon}</span>${x.name}</button>`).join('');
 $('#itemGrid').innerHTML=items.map(x=>`<button class="item-card" data-item="${x.id}"><span>${x.icon}</span>${x.name}</button>`).join('');
 $$('[data-item]').forEach(b=>b.addEventListener('click',()=>showItem(b.dataset.item)));
}
function showItem(id){let x=defaults.items.find(v=>v.id===id);if(!x)return;$('#itemDetail').innerHTML=`<div class="detail-icon">${x.icon}</div><div><b>${x.name}</b><p>${x.detail}</p></div>`}
function taskCard(t){return `<label class="task-card ${isDone(t.id)?'completed':''}"><span class="task-pic">${t.icon}</span><span class="task-info"><b>${t.name}</b><small>${t.detail}</small></span><input type="checkbox" data-task="${t.id}" ${isDone(t.id)?'checked':''} aria-label="إنجاز ${t.name}"></label>`}
function renderTasks(){
 let now=new Date();$('#todayDate').textContent=new Intl.DateTimeFormat('ar',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now);
 let groups=[['☀️ صباحًا',defaults.daily.filter(x=>x.period==='صباحًا')],['🌙 مساءً',defaults.daily.filter(x=>x.period==='مساءً')],['✨ قبل النوم',defaults.daily.filter(x=>x.period==='قبل النوم')]];
 $('#dailyGroups').innerHTML=groups.map(g=>`<div class="task-group"><h3>${g[0]}</h3>${g[1].map(taskCard).join('')}</div>`).join('');
 $('#weeklyTasks').innerHTML=defaults.weekly.map(x=>`<label class="weekly-card"><span>${x.icon}</span><input type="checkbox" data-task="${x.id}" ${isDone(x.id)?'checked':''}> ${x.name}<small style="display:block;color:#83969a;margin-top:4px">${x.detail}</small></label>`).join('');
 let friday=now.getDay()===5;$('#fridayTask').style.display=friday?'flex':'none';
 $('#fridayTask').innerHTML=`<span class="coat">👗</span><span class="task-info"><b>كيّ عباءة الخروج</b><small>مهمتك الخاصة كل يوم جمعة</small></span><input type="checkbox" data-task="abaya" ${isDone('abaya')?'checked':''}>`;
 $$('[data-task]').forEach(c=>c.addEventListener('change',()=>setDone(c.dataset.task,c.checked)));
}
function renderStyles(){$('#hairstyleGrid').innerHTML=defaults.styles.map((s,i)=>`<article class="hair-card"><div class="hair-drawing"><div class="head-shape"></div><div class="hair-style-art">${s.symbol}</div></div><b>${s.name}</b><small>${s.desc}</small></article>`).join('')}
function renderTips(){$('#tipList').innerHTML=defaults.tips.map(t=>`<article class="tip-row"><span>${t[0]}</span><div><b>${t[1]}</b><p>${t[2]}</p></div></article>`).join('')}
function renderSkin(){$('#skinSteps').innerHTML=[['🧴','استخدام المرطب يوميًا','بعد غسل اليدين'],['🫒','زيت الزيتون قبل النوم','إذا كان مناسبًا لبشرتك'],['💧','شرب الماء بانتظام','بحسب حاجتك خلال اليوم']].map(x=>`<div class="care-step"><span>${x[0]}</span>${x[1]}<small>${x[2]}</small></div>`).join('')}
function dayProgress(d){let ids=[...defaults.daily.map(x=>x.id),...defaults.weekly.map(x=>x.id),...(d.getDay()===5?['abaya']:[])];let done=ids.filter(id=>isDone(id,d)).length;return {done,total:ids.length,pct:ids.length?Math.round(done/ids.length*100):0}}
function renderAchievements(){
 let today=dayProgress(new Date()),weekDates=Array.from({length:7},(_,i)=>{let d=new Date();d.setDate(d.getDate()-((d.getDay()+6)%7)+i);return d});
 let weekDone=weekDates.reduce((n,d)=>n+dayProgress(d).done,0),weekTotal=weekDates.reduce((n,d)=>n+dayProgress(d).total,0);
 let monthDates=Array.from({length:new Date().getDate()},(_,i)=>new Date(new Date().getFullYear(),new Date().getMonth(),i+1));
 let monthDone=monthDates.reduce((n,d)=>n+dayProgress(d).done,0),monthTotal=monthDates.reduce((n,d)=>n+dayProgress(d).total,0);
 let vals=[['اليوم',today.pct],['الأسبوع',weekTotal?Math.round(weekDone/weekTotal*100):0],['الشهر',monthTotal?Math.round(monthDone/monthTotal*100):0]];
 $('#progressCircles').innerHTML=vals.map(v=>`<div class="progress-circle"><div class="circle" style="--progress:${v[1]}%"><b>${v[1]}%</b></div><small>${v[0]}</small></div>`).join('');
 let chart=weekDates.map(d=>dayProgress(d).pct);$('#weeklyChart').innerHTML=chart.map(v=>`<div class="bar" style="height:${Math.max(5,v)}%"><em>${v}%</em></div>`).join('');
 $('#congratsText').textContent=today.pct===100?'أكملتِ مهام اليوم، بارك الله في وقتك!':`أنجزتِ ${today.done} من ${today.total} مهمة اليوم. كل خطوة جميلة!`;
 $('#achievementSummary').innerHTML=`<b>ملخص عنايتك</b><br>إنجازات اليوم: ${today.done} من ${today.total}.<br>إنجازات الأسبوع: ${weekDone} مهمة.<br>إنجازات الشهر: ${monthDone} مهمة.`;
}
function resetToday(){if(confirm('هل تريدين إعادة ضبط إنجازات اليوم فقط؟')){delete state.days?.[dateKey()];save();renderTasks();renderAchievements();toast('تمت إعادة ضبط مهام اليوم')}}
$('#resetToday').onclick=resetToday;$('#openAchievements').onclick=()=>go('achievements');
function openModal(content){$('#modalContent').innerHTML=content;$('#modalBackdrop').classList.add('open')}
function closeModal(){$('#modalBackdrop').classList.remove('open')}
$('#modalClose').onclick=closeModal;$('#modalBackdrop').addEventListener('click',e=>{if(e.target.id==='modalBackdrop')closeModal()});
function setReminderStatus(){let active=!!state.reminders;$('#reminderStatus').textContent=active?'مفعّلة':'غير مفعّلة'}
$('#reminderSetting').onclick=()=>{
 let active=!!state.reminders;
 openModal(`<h3>تذكيرات المهام</h3><p>يمكنكِ تفعيل التذكيرات. يعتمد ظهورها على دعم المتصفح للإشعارات، وقد تحتاج إلى إبقاء التطبيق مثبتًا والسماح بالإشعارات.</p><label><input type="checkbox" id="reminderToggle" ${active?'checked':''}> تفعيل التذكيرات</label><button class="primary" id="saveReminder">حفظ الإعداد</button>`);
 $('#saveReminder').onclick=async()=>{
  let want=$('#reminderToggle').checked;
  if(want&&'Notification'in window){let perm=await Notification.requestPermission();if(perm!=='granted'){toast('لم يتم السماح بالإشعارات');return}}
  state.reminders=want;save();setReminderStatus();closeModal();toast(want?'تم حفظ تفضيل التذكيرات':'تم إيقاف التذكيرات');
 };
};
$('#timesSetting').onclick=()=>openModal(`<h3>أوقات العناية</h3><p>حددي أوقاتك المفضلة لتذكير نفسك بروتينك. هذه الأوقات تحفظ كتفضيلات داخل التطبيق.</p><label>الصباح <input type="time" id="timeAm" value="${state.times?.am||'08:00'}"></label><label>المساء <input type="time" id="timePm" value="${state.times?.pm||'20:00'}"></label><label>قبل النوم <input type="time" id="timeNight" value="${state.times?.night||'22:00'}"></label><button class="primary" id="saveTimes">حفظ الأوقات</button>`);
document.addEventListener('click',e=>{if(e.target.id==='saveTimes'){state.times={am:$('#timeAm').value,pm:$('#timePm').value,night:$('#timeNight').value};save();closeModal();toast('حُفظت أوقاتك المفضلة')}})
$('#themeSetting').onclick=()=>openModal('<h3>اللغة والتصميم</h3><p>لغة رونق الحالية: العربية.</p><p>ألوان الواجهة: الأزرق السماوي، الكريمي، والذهبي، مع لمسات وردية وزهرية.</p><p>التصميم مضبوط للعرض على الهاتف والاتجاه من اليمين إلى اليسار.</p>');
$('#aboutSetting').onclick=()=>openModal('<h3>عن رونق</h3><p>رونق مساحة شخصية لطيفة لتنظيم عادات النظافة والعناية اليومية والأسبوعية، ومتابعة الإنجازات والتسريحات والنصائح.</p><p>العناية بنفسك عادة رحيمة وليست عبئًا.</p>');
$('#infoSetting').onclick=()=>openModal('<h3>معلومات مهمة</h3><p>تُحفظ إنجازاتك وإعداداتك محليًا في المتصفح على جهازك. حذف بيانات المتصفح قد يمسحها. لا توجد مزامنة تلقائية بين الأجهزة.</p><p>التذكيرات تعتمد على دعم المتصفح والإذن بالإشعارات؛ تفضيل التذكيرات يُحفظ، لكن الإشعارات المجدولة المستمرة ليست مضمونة في كل الهواتف والمتصفحات.</p>');
$('#shareSetting').onclick=async()=>{let url=location.href;if(navigator.share){try{await navigator.share({title:'رونق',text:'تطبيق رونق للعناية الشخصية',url})}catch(e){}}else if(navigator.clipboard){await navigator.clipboard.writeText(url);toast('نُسخ رابط التطبيق')}else toast('يمكنك نسخ رابط الصفحة من شريط العنوان')};
function updateDateOnOpen(){renderTasks();renderAchievements()}
renderVanity();renderStyles();renderTips();renderSkin();renderTasks();renderAchievements();setReminderStatus();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateDateOnOpen()});
if('serviceWorker'in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
