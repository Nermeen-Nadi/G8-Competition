(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* ===== TEXT: key:[English, Arabic] — edit here to update school information ===== */
const T={
nav_home:['Home','الرئيسية'],nav_about:['About','من نحن'],nav_acad:['Academics','المسارات الدراسية'],nav_ach:['Achievements','إنجازات الطلاب'],nav_ev:['Events','الفعاليات'],nav_adm:['Admissions','القبول والتواصل'],
lang:['العربية','EN'],
h_eye:['Est. 2023 · Assiut, Egypt','تأسست عام 2023 · أسيوط، مصر'],h_1:['Discover','اكتشف'],h_2:['First Language School','مدرسة فيرست للغات'],
h_sub:['Where Learning Inspires, Potential Grows, and Futures Begin.','حيث يُلهم التعلّم، وتنمو الإمكانات، وتبدأ المستقبلات.'],
h_c1:['Explore Our School','استكشف مدرستنا'],h_c2:['Begin Your Journey','ابدأ رحلتك'],
w_t:['Welcome to First Language School','أهلاً بكم في مدرسة فيرست للغات'],
w_p:['Founded in 2023, First Language School welcomes students from Baby Class to Secondary in two educational sections, with a focus on constructive interaction and activity-based learning.','تأسست مدرسة فيرست للغات عام 2023، وتستقبل طلابها من مرحلة البيبي كلاس حتى الثانوية في قسمين تعليميين، مع التركيز على التفاعل البنّاء والتعلّم القائم على الأنشطة.'],
p_t:['Two pathways, one school','مساران في مدرسة واحدة'],a_nat:['National Section','القسم الوطني'],a_am:['American Section','القسم الأمريكي'],p_go:['Explore subjects','استكشف المواد'],
mk_nat:['National','الوطني'],mk_am:['American','الأمريكي'],
ph_t:['Our learning philosophy','فلسفتنا في التعلّم'],ph_s:['Students participate, think, explore and learn through meaningful experiences, not through memorization alone.','يشارك الطلاب ويفكرون ويستكشفون ويتعلمون عبر تجارب هادفة، لا بالحفظ وحده.'],
st_t:['Discover our educational stages','اكتشف مراحلنا التعليمية'],st1:['Baby Class','بيبي كلاس'],st2:['KG','رياض الأطفال'],st3:['Primary','الابتدائية'],st4:['Preparatory','الإعدادية'],st5:['Secondary','الثانوية'],
ex_t:['Celebrating student excellence','نحتفي بتميّز طلابنا'],ex_p:['Recognising outstanding and talented students who took part in competitions and school activities.','تكريم الطلاب المتميزين والموهوبين المشاركين في المسابقات والأنشطة المدرسية.'],ex_b1:['See achievements','شاهد الإنجازات'],ex_b2:['Explore events','استكشف الفعاليات'],
vm_v_t:['Vision','الرؤية'],vm_v:['To inspire a lifelong love of learning in every student, to empower all students to reach their full potential, and lead each student to make a positive impact on the world.','أن نُلهم كل طالب حبًّا للتعلّم مدى الحياة، ونمكّن جميع الطلاب من بلوغ أقصى إمكاناتهم، ونقودهم إلى إحداث أثر إيجابي في العالم.'],
vm_m_t:['Mission','الرسالة'],vm_m:['To nurture the intellectual, social, and emotional growth of each student. To cultivate a love for learning that extends beyond the classroom, and to empower them to become confident, compassionate and successful individuals who contribute meaningfully to society.','رعاية النمو الفكري والاجتماعي والعاطفي لكل طالب، وغرس حب التعلّم الذي يمتد إلى ما بعد الفصل الدراسي، وتمكينهم من أن يصبحوا أفرادًا واثقين ومتعاطفين وناجحين يسهمون في المجتمع إسهامًا مؤثرًا.'],
cta_t:['Begin your journey with us','ابدأ رحلتك معنا'],cta_p:['Contact the school for admission inquiries.','تواصل مع المدرسة للاستفسار عن القبول.'],cta_b:['Admissions & Contact','القبول والتواصل'],
ab_t:['Our story','قصتنا'],ab_p1:['First Language School was established in 2023 under the ownership of Al-Omda Adel El-Baroudi. It serves students from Baby Class through Secondary across a National Section and an American Section.','تأسست مدرسة فيرست للغات عام 2023 بملكية العمدة عادل البارودي، وتخدم الطلاب من مرحلة البيبي كلاس حتى الثانوية عبر قسمين: القسم الوطني والقسم الأمريكي.'],
ab_f1:['Established','تأسست'],ab_v1:['2023','2023'],ab_f2:['School owner','مالك المدرسة'],ab_v2:['Al-Omda Adel El-Baroudi','العمدة عادل البارودي'],ab_f3:['Sections','الأقسام'],ab_v3:['National · American','الوطني · الأمريكي'],ab_f4:['Stages','المراحل'],ab_v4:['Baby Class to Secondary','من البيبي كلاس إلى الثانوية'],
ab_ph_t:['Constructive interaction and activity-based learning','التفاعل البنّاء والتعلّم القائم على الأنشطة'],ab_ph_p:['Students are encouraged to participate, think, explore, and learn through meaningful experiences rather than relying only on traditional memorization.','نشجّع الطلاب على المشاركة والتفكير والاستكشاف والتعلّم عبر تجارب هادفة، بدلًا من الاعتماد على الحفظ التقليدي وحده.'],
ab_1:['Active participation','المشاركة الفعّالة'],ab_2:['Learning through activities','التعلّم بالأنشطة'],ab_3:['Thinking and exploration','التفكير والاستكشاف'],ab_4:['Collaboration','التعاون'],ab_5:['Intellectual, social and emotional growth','النمو الفكري والاجتماعي والعاطفي'],ab_6:['Confidence and curiosity','الثقة والفضول'],
ac_t:['Choose your pathway','اختر مسارك'],ac_p:['Two sections, one school. Select a section to explore its subjects.','قسمان في مدرسة واحدة. اختر قسمًا لاستكشاف موادّه.'],
ch_t:['Celebrating Excellence & Achievements','نحتفي بالتميّز والإنجازات'],ch_1:['Excellence','التميّز'],ch_2:['Talent and creativity','الموهبة والإبداع'],ch_3:['Competitions','المسابقات'],ch_4:['Effort and dedication','الجهد والتفاني'],ch_5:['Accomplishment','الإنجاز'],ch_g:['Gallery','معرض الصور'],
ev_t:['Events & Activities','الفعاليات والأنشطة'],ev_p:['Stories from the life of our school community.','حكايات من حياة مجتمعنا المدرسي.'],soon:['Photos coming soon','الصور قريبًا'],illus:['Illustration','رسم توضيحي'],prev:['Previous photo','الصورة السابقة'],next:['Next photo','الصورة التالية'],pause:['Pause slideshow','إيقاف العرض مؤقتًا'],play:['Play slideshow','تشغيل العرض'],open:['Open gallery','افتح المعرض'],
ad_t:['Admissions & Contact','القبول والتواصل'],ad_p:['Interested in joining First Language School? Contact us for admission inquiries. We would love to hear from you.','هل ترغب بالانضمام إلى مدرسة فيرست للغات؟ تواصل معنا للاستفسار عن القبول، يسعدنا سماعك.'],ad_b:['Open the inquiry form','افتح نموذج الاستفسار'],
demo:['This is a demonstration form. No personal information is transmitted or stored.','هذا نموذج تجريبي. لا يتم إرسال أو تخزين أي معلومات شخصية.'],
f_pn:['Parent/Guardian Name','اسم ولي الأمر'],f_sn:['Student Name','اسم الطالب'],f_ph:['Phone Number','رقم الهاتف'],f_em:['Email Address','البريد الإلكتروني'],f_sc:['Applying Educational Section','القسم التعليمي المتقدَّم إليه'],f_gr:['Applying Grade','الصف المتقدَّم إليه'],f_ms:['Message / Inquiry','الرسالة / الاستفسار'],f_sel:['Select…','اختر…'],f_go:['Send demo inquiry','إرسال الاستفسار (تجريبي)'],
e_req:['Please fill in this field.','يرجى ملء هذا الحقل.'],e_ph:['Enter a valid phone number.','أدخل رقم هاتف صحيحًا.'],e_em:['Enter a valid email address.','أدخل بريدًا إلكترونيًا صحيحًا.'],
ok_msg:['Thank you! This was a demonstration only. Nothing was sent or stored.','شكرًا لك! كان هذا عرضًا تجريبيًا فقط، ولم يتم إرسال أو تخزين أي شيء.'],
c_ph:['Phone','الهاتف'],c_em:['Email','البريد الإلكتروني'],c_lo:['Location','العنوان'],c_addr:['Al-Qusiya, Bani Qurra, Assiut, Egypt','القوصية، بني قرة، أسيوط، مصر'],c_map:['An approved map will appear here soon.','ستظهر هنا خريطة معتمدة قريبًا.'],
f_cr:['Designed & Developed by DEVELOPERS — Grade 8','تصميم وتطوير فريق DEVELOPERS — الصف الثامن']};
/* ===== Academics: National and American lists are separate and exact ===== */
const DS={r:['Reading, writing, and communication','القراءة والكتابة والتواصل'],m:['Logical thinking and problem-solving','التفكير المنطقي وحل المشكلات'],s:['Discovery through observation and inquiry','الاكتشاف عبر الملاحظة والاستقصاء'],ara:['Language, literature, and heritage','اللغة والأدب والتراث'],h:['Society, history, and the wider world','المجتمع والتاريخ والعالم الأوسع'],g:['Values, ethics, and spiritual growth','القيم والأخلاق والنمو الروحي'],mu:['Creativity through rhythm and sound','الإبداع من خلال الإيقاع والصوت'],art:['Visual expression and imagination','التعبير البصري والخيال'],pe:['Fitness, teamwork, and healthy habits','اللياقة والعمل الجماعي والعادات الصحية'],f:['A gateway to francophone culture','بوابة إلى الثقافة الفرنكوفونية'],c:['Coding, digital literacy, and technology','البرمجة والثقافة الرقمية والتكنولوجيا']};
const E=['English','الإنجليزية'],M=['Mathematics','الرياضيات'],AR=['Arabic','اللغة العربية'],RS=['Religious Studies','التربية الدينية'],MU=['Music','الموسيقى'],AT=['Art','التربية الفنية'],PE=['Physical Education','التربية البدنية'];
const SUB={nat:[['Aa',E,'r'],['∑',M,'m'],['⚛',['Science','العلوم'],'s'],['ع',AR,'ara'],['◎',['Social Studies','الدراسات الاجتماعية'],'h'],['☾',RS,'g'],['♪',MU,'mu'],['✎',AT,'art'],['⚑',PE,'pe'],['Fr',['French','اللغة الفرنسية'],'f'],['&lt;/&gt;',['Computer Science & IT','علوم الحاسب وتكنولوجيا المعلومات'],'c']],
am:[['Aa',E,'r'],['∑',M,'m'],['✺',['Biology','الأحياء'],'s'],['ع',AR,'ara'],['⌛',['History','التاريخ'],'h'],['☾',RS,'g'],['♪',MU,'mu'],['✎',AT,'art'],['⚑',PE,'pe'],['{ }',['Programming & Web Development','البرمجة وتطوير الويب'],'c']]};
/* ===== Events: [photo folder, title, description, type]. Folders live in assets/events/ ===== */
const EV=[
['celebrating-excellence',['Celebrating Excellence & Achievements','الاحتفاء بالتميّز والإنجازات'],['A special celebration recognizing outstanding students and talented participants who demonstrated dedication and excellence in competitions and school activities.','احتفال خاص بتكريم الطلاب المتميزين والمشاركين الموهوبين الذين أظهروا التفاني والتميّز في المسابقات والأنشطة المدرسية.']],
['sports-camp',['Sports Camp','المعسكر الرياضي'],['A sports-focused experience celebrating physical activity, participation, teamwork, and an active school community.','تجربة رياضية تحتفي بالنشاط البدني والمشاركة والعمل الجماعي ومجتمع مدرسي نشط.']],
['math-day',['Math Day','يوم الرياضيات'],['A celebration of mathematics, encouraging students to explore logical thinking, problem-solving, and mathematical learning through engaging activities.','احتفاء بالرياضيات يشجع الطلاب على استكشاف التفكير المنطقي وحل المشكلات والتعلّم الرياضي من خلال أنشطة ممتعة.'],'m'],
['spelling-bee',['Spelling Bee','مسابقة التهجئة'],['An English spelling competition where students demonstrate their spelling skills, vocabulary knowledge, and confidence.','مسابقة تهجئة باللغة الإنجليزية يُظهر فيها الطلاب مهاراتهم في التهجئة ومعرفتهم بالمفردات وثقتهم بأنفسهم.'],'s'],
['recycling-day',['Recycling Day','يوم إعادة التدوير'],['An activity highlighting environmental awareness, recycling, and the importance of responsible practices to protect our environment.','نشاط يسلّط الضوء على الوعي البيئي وإعادة التدوير وأهمية الممارسات المسؤولة لحماية بيئتنا.']],
['childrens-day',['Children’s Day','يوم الطفل'],['A special celebration dedicated to children, creating opportunities for joyful experiences, participation, creativity, and memorable moments.','احتفال خاص مخصص للأطفال، يتيح تجارب مبهجة ومشاركة وإبداعًا ولحظات لا تُنسى.']],
['cairo-trip',['Cairo Trip','رحلة القاهرة'],['A school trip to Cairo offering students an opportunity to explore, discover, and enjoy a learning experience beyond the classroom.','رحلة مدرسية إلى القاهرة تمنح الطلاب فرصة للاستكشاف والاكتشاف والاستمتاع بتجربة تعلّم خارج الفصل.']]];
/* ===== core ===== */
let L='en';try{L=localStorage.getItem('fls')||'en'}catch(e){}
const t=k=>(T[k]||[k,k])[L==='ar'?1:0],p=a=>a[L==='ar'?1:0];
const page=document.body.dataset.page,cur=location.pathname.split('/').pop().replace('.html','')||'index';
const PG=[['index','nav_home'],['about','nav_about'],['academics','nav_acad'],['achievements','nav_ach'],['events','nav_ev'],['admissions','nav_adm']];
const nav=PG.map(([h,k])=>`<a href="${h}.html" data-i18n="${k}"${h===cur?' class="on"':''}></a>`).join('');
const logo='<img src="assets/logos/school-logo.jpg" alt="First Language School">';
document.body.insertAdjacentHTML('afterbegin',`<div class="curtain" aria-hidden="true"><span class="plate big">${logo}</span></div><div class="glow"></div><header class="top"><a class="plate" href="index.html">${logo}</a><nav>${nav}</nav><button class="lang"></button><button class="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i></button></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer class="foot"><div class="wrap fg"><div><span class="plate">${logo}</span><p class="ft" data-i18n="h_sub"></p><button class="lang"></button></div><nav>${nav}</nav><address><a href="tel:+201033355500"><span dir="ltr">010 3335 5500</span></a><a href="mailto:info@firstschool.com" dir="ltr">info@firstschool.com</a><span data-i18n="c_addr"></span></address></div><div class="wrap credit"><img src="assets/logos/developers-logo.png" alt="DEVELOPERS team logo"><img src="assets/logos/first-tech-clash-logo.png" alt="FIRST TECH CLASH logo"><p><span data-i18n="f_cr"></span><br><b>FIRST TECH CLASH 2026</b></p></div></footer><div class="lb" hidden><button class="x" aria-label="Close">×</button><button class="pv" aria-label="Previous">‹</button><img alt=""><span class="lct"></span><button class="nx" aria-label="Next">›</button></div>`);
const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12}):null;
const obs=()=>$$('.rv:not(.in)').forEach(e=>io?io.observe(e):e.classList.add('in'));
const photosOf=f=>((window.PHOTOS||{})[f]||[]).map(x=>`assets/events/${f}/${x}`);
const pic=(s,f,i,a)=>`<button class="pic" data-f="${f}" data-i="${i}"><img src="${s}" alt="${a}" loading="lazy" onerror="this.closest('.pic').remove()"></button>`;
let tab=location.hash==='#american'?'am':'nat';
function vm(){$$('[data-vm]').forEach(e=>e.innerHTML=`<div class="wrap"><div class="vmb rv"><p class="eyebrow">${t('vm_v_t')}</p><p class="big">${t('vm_v')}</p></div><div class="vmb rv"><p class="eyebrow">${t('vm_m_t')}</p><p class="big">${t('vm_m')}</p></div></div>`)}
function subs(){const b=$('#subs');if(!b)return;document.body.dataset.tab=tab;$('#mark').textContent=t('mk_'+tab);
b.innerHTML=SUB[tab].map(([g,n,d],i)=>`<li class="sub" style="--i:${i}"><b>${g}</b><h3>${p(n)}</h3><p>${p(DS[d])}</p></li>`).join('');
$$('.tab').forEach(x=>x.classList.toggle('on',x.dataset.t===tab));b.classList.remove('sw');void b.offsetWidth;b.classList.add('sw')}
function vis(f,ty,a){
if(ty==='m')return`<div class="gfx math" aria-hidden="true">${[...'π∑√÷×∞7Δ%=²'].map((c,i)=>`<i style="--x:${(i*31+5)%82}%;--y:${(i*47+8)%72}%;--d:${i*.5}s">${c}</i>`).join('')}<small>${t('illus')}</small></div>`;
if(ty==='s')return`<div class="gfx spell" aria-hidden="true">${[...'SPELLINGBEE'].map((c,i)=>`<i style="--x:${(i*29+6)%78}%;--y:${(i*41+6)%68}%;--r:${(i*37)%30-15}deg">${c}</i>`).join('')}<small>${t('illus')}</small></div>`;
const ph=photosOf(f);return ph.length?car(f,a,ph):`<div class="slot">${t('soon')}</div>`}
/* photo carousel: crossfade or slide, ~5 s autoplay (CSS timer), pauses on hover/focus/touch, swipe, lightbox */
const FX={'sports-camp':'slide','childrens-day':'slide'},RM=matchMedia('(prefers-reduced-motion:reduce)'),thumb=s=>s.replace(/[^/]+$/,'thumbs/$&');
function car(f,a,ph){const n=ph.length;
return`<div class="car ${FX[f]||'fade'} paused" role="group" aria-roledescription="carousel" aria-label="${a}">${ph.map((s,i)=>`<button class="sl pic" data-f="${f}" data-i="${i}" data-src="${s}" aria-label="${a} ${i+1}/${n}"><img alt="${a}"></button>`).join('')}<button class="ar pv2" aria-label="${t('prev')}">‹</button><button class="ar nx2" aria-label="${t('next')}">›</button><div class="ctl"><span class="ct"></span><span class="dots">${n<11?ph.map(()=>'<i></i>').join(''):''}</span><button class="pp"></button><button class="pic ex" data-f="${f}" data-i="0" aria-label="${t('open')}">⤢</button></div><div class="bar"><b></b></div></div>`+(n>8?`<div class="film">${ph.map((s,i)=>`<button class="pic" data-f="${f}" data-i="${i}" aria-label="${a} ${i+1}"><img src="${thumb(s)}" data-full="${s}" alt="" loading="lazy" onerror="this.onerror=null;this.src=this.dataset.full"></button>`).join('')}</div>`:'')}
function initCar(c){const S=$$('.sl',c),n=S.length,bar=$('.bar b',c),D=$$('.dots i',c),F=$$('.film .pic',c.parentNode),ex=$('.ex',c),pp=$('.pp',c);let cur=0,hov=0,vis=0,usr=RM.matches,x0=0;
const ld=i=>{const s=S[(i+n)%n],im=$('img',s);if(!im.getAttribute('src')){im.src=s.dataset.src;s.style.setProperty('--u',`url("${new URL(s.dataset.src,location.href).href}")`)}},
sync=()=>{c.classList.toggle('paused',!vis||hov||usr||document.hidden);pp.textContent=usr?'▶':'❚❚';pp.setAttribute('aria-label',t(usr?'play':'pause'))},
show=i=>{cur=(i+n)%n;const dr=L==='ar'?-1:1;S.forEach((s,k)=>{let d=k-cur;if(d>n/2)d-=n;if(d<-n/2)d+=n;s.classList.toggle('on',!d);s.classList.toggle('near',Math.abs(d)<2);s.style.setProperty('--d',d*dr);s.tabIndex=d?-1:0;s.setAttribute('aria-hidden',!!d)});
[cur-1,cur,cur+1].forEach(ld);$('.ct',c).textContent=`${cur+1} / ${n}`;D.forEach((x,k)=>x.classList.toggle('on',k===cur));F.forEach((x,k)=>x.classList.toggle('on',k===cur));ex.dataset.i=cur;bar.style.animation='none';void bar.offsetWidth;bar.style.animation=''};
bar.addEventListener('animationend',()=>show(cur+1));
$('.pv2',c).onclick=()=>show(cur-1);$('.nx2',c).onclick=()=>show(cur+1);pp.onclick=()=>{usr=!usr;sync()};
[['mouseenter',1],['mouseleave',0],['focusin',1],['focusout',0]].forEach(([e,v])=>c.addEventListener(e,()=>{hov=v;sync()}));
c.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;hov=1;sync()},{passive:true});
c.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)show(cur+(dx*(L==='ar'?-1:1)<0?1:-1));setTimeout(()=>{hov=0;sync()},3000)},{passive:true});
document.addEventListener('visibilitychange',sync);
new IntersectionObserver(([e])=>{vis=e.isIntersecting;sync()},{rootMargin:'200px'}).observe(c);show(0);sync()}
function events(){const b=$('#evs');if(!b)return;b.innerHTML=EV.map(([f,ti,d,ty],i)=>`<article class="ev rv${i%2?' flip':''}" id="${f}"><div class="evm${!ty&&photosOf(f).length?' has':''}">${vis(f,ty,p(ti))}</div><div class="evt"><h2>${p(ti)}</h2><p>${p(d)}</p></div></article>`).join('');$$('.car',b).forEach(initCar);obs()}
function gallery(){const b=$('#ag');if(!b)return;const f='celebrating-excellence',ph=photosOf(f);b.innerHTML=ph.length?ph.map((s,i)=>pic(s,f,i,t('ch_t'))).join(''):[0,1,2,3,4,5].map(i=>`<div class="slot" style="position:relative;aspect-ratio:${i%2?'4/5':'4/3'}">${t('soon')}</div>`).join('')}
function say(){$$('.say').forEach(e=>e.innerHTML=t(e.dataset.i18n).split(' ').map(w=>`<span class="w">${w}</span>`).join(' '));sc()}
function sc(){$$('.say').forEach(e=>{const r=e.getBoundingClientRect(),h=innerHeight,pr=Math.min(1,Math.max(0,(h*.8-r.top)/(r.height+h*.25))),w=$$('.w',e);w.forEach((x,i)=>x.classList.toggle('lit',i<pr*w.length*1.15))})}
function render(){const h=document.documentElement;h.lang=L;h.dir=L==='ar'?'rtl':'ltr';
$$('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));$$('.lang').forEach(b=>b.textContent=t('lang'));
document.title=t('nav_'+({home:'home',about:'about',acad:'acad',ach:'ach',ev:'ev',adm:'adm'}[page]||'home'))+' · First Language School';
vm();subs();events();gallery();say();obs()}
/* ===== behaviour ===== */
$$('.lang').forEach(b=>b.onclick=()=>{L=L==='ar'?'en':'ar';try{localStorage.setItem('fls',L)}catch(e){}render()});
const top=$('.top'),bg=$('.burger');bg.onclick=()=>bg.setAttribute('aria-expanded',top.classList.toggle('open'));
addEventListener('pointermove',e=>{const s=document.documentElement.style;s.setProperty('--mx',e.clientX+'px');s.setProperty('--my',e.clientY+'px');s.setProperty('--px',e.clientX/innerWidth);s.setProperty('--py',e.clientY/innerHeight)},{passive:true});
addEventListener('scroll',sc,{passive:true});addEventListener('resize',sc);
if(matchMedia('(hover:hover)').matches)$$('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.15}px,${(e.clientY-r.top-r.height/2)*.25}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
const cu=$('.curtain'),open=()=>setTimeout(()=>cu.classList.add('out'),500);
document.readyState==='complete'?open():addEventListener('load',open);addEventListener('pageshow',e=>e.persisted&&cu.classList.add('out'));
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.target||!['http:','https:','file:'].includes(a.protocol)||a.origin!==location.origin||a.pathname===location.pathname||e.metaKey||e.ctrlKey)return;e.preventDefault();top.classList.remove('open');cu.classList.remove('out');setTimeout(()=>location.href=a.href,450)});
$$('.stg .s').forEach(s=>{const on=()=>$$('.stg .s').forEach(x=>x.classList.toggle('on',x===s));s.addEventListener('mouseenter',on);s.addEventListener('click',on);s.addEventListener('focus',on)});
$$('.tab').forEach(b=>b.onclick=()=>{location.hash=b.dataset.t==='am'?'american':'national'});
addEventListener('hashchange',()=>{tab=location.hash==='#american'?'am':'nat';subs()});
const lb=$('.lb'),LB={l:[],i:0},go=d=>{const m=LB.l.length;LB.i=(LB.i+d+m)%m;$('img',lb).src=LB.l[LB.i];$('.lct',lb).textContent=`${LB.i+1} / ${m}`;new Image().src=LB.l[(LB.i+1)%m]};
document.addEventListener('click',e=>{const b=e.target.closest('.pic');if(b){LB.l=photosOf(b.dataset.f);LB.i=+b.dataset.i;lb.hidden=false;go(0)}else if(e.target.closest('.x')||e.target===lb)lb.hidden=true;else if(e.target.closest('.pv'))go(-1);else if(e.target.closest('.nx'))go(1)});
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')lb.hidden=true;if(e.key==='ArrowRight')go(L==='ar'?-1:1);if(e.key==='ArrowLeft')go(L==='ar'?1:-1)});
let lx=0;lb.addEventListener('touchstart',e=>lx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-lx;if(Math.abs(dx)>50)go(dx*(L==='ar'?-1:1)<0?1:-1)},{passive:true});
const f=$('#f');if(f)f.addEventListener('submit',e=>{e.preventDefault();let ok=true;
const chk=(id,fn,k)=>{const el=$('#'+id),v=el.value.trim(),bad=!fn(v);$('.er',el.parentElement).textContent=bad?t(k):'';el.setAttribute('aria-invalid',bad);if(bad)ok=false};
chk('pn',v=>v.length>1,'e_req');chk('sn',v=>v.length>1,'e_req');chk('ph',v=>/^\+?[\d\s-]{7,16}$/.test(v),'e_ph');chk('em',v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v),'e_em');chk('sc',v=>v,'e_req');chk('gr',v=>v,'e_req');
const m=$('#ok');m.hidden=!ok;if(ok){f.reset();m.focus()}});
render();
})();
