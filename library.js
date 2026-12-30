
(()=>{
const A=ReviewHQ,S=A.state;
const root=document.getElementById('cele-subject-library'),q=s=>root.querySelector(s),icons=()=>{if(typeof lucide!=='undefined')lucide.createIcons({attrs:{width:16,height:16}})};
const cats=[
 {key:'mste',abbr:'MSTE',name:'Mathematics, Surveying & Transportation Engineering',icon:'calculator'},
 {key:'hge',abbr:'HGE',name:'Hydraulics & Geotechnical Engineering',icon:'waves'},
 {key:'psad',abbr:'PSAD',name:'Principles of Structural Analysis & Design',icon:'building-2'}
];
const subjects=S.subjects,exams=S.exams;
let nextTopic=Math.max(0,...subjects.flatMap(s=>s.topics.map(t=>t.id)))+1,nextSub=Math.max(0,...subjects.flatMap(s=>s.topics.flatMap(t=>t.children.map(c=>c.id))))+1,selected=null,flipped=null;
const openTopics=new Set();
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function buildCards(){q('#lib-count').textContent=subjects.length+' subjects across three CELE categories';flipped=null;
 q('#lib-collection').innerHTML=cats.map(c=>{const items=subjects.filter(s=>s.cat===c.key);return '<article class="flip '+c.key+'" data-flip-card="'+c.key+'"><div class="flip-inner"><button type="button" class="face front cursor-interaction" data-flip="'+c.key+'" aria-label="Explore '+c.abbr+' subjects" aria-expanded="false"><span class="front-top"><span class="category-icon"><i data-lucide="'+c.icon+'" aria-hidden="true"></i></span><span class="subject-count">'+items.length+' subjects</span></span><span><span class="abbr">'+c.abbr+'</span><span class="full-name">'+esc(c.name)+'</span></span><span class="flip-cta">View subjects <i data-lucide="rotate-3d" aria-hidden="true"></i></span></button><div class="face back" inert aria-hidden="true"><div class="backtop"><h2>'+c.abbr+' · Subjects</h2><button class="back-button cursor-interaction" type="button" data-flip="'+c.key+'" aria-label="Flip '+c.abbr+' back"><i data-lucide="rotate-ccw" aria-hidden="true"></i> Flip</button></div><div class="subject-menu">'+items.map(s=>'<button class="subject-button cursor-interaction" type="button" data-subject="'+s.id+'"><span>'+esc(s.name)+'</span><i data-lucide="chevron-right" aria-hidden="true"></i></button>').join('')+'</div></div></div></article>'}).join('');icons();
}
function flipCard(key){
 flipped=flipped===key?null:key;
 root.querySelectorAll('[data-flip-card]').forEach(el=>{let active=el.dataset.flipCard===flipped;el.classList.toggle('flipped',active);let front=el.querySelector('.front'),back=el.querySelector('.back');front.inert=active;front.setAttribute('aria-hidden',String(active));front.setAttribute('aria-expanded',String(active));back.inert=!active;back.setAttribute('aria-hidden',String(!active));if(el.dataset.flipCard===key){(active?back.querySelector('.back-button'):front).focus({preventScroll:true});}});
}
function current(){return subjects.find(s=>s.id===selected)}
function updateHead(){let s=current();if(!s)return;const c=cats.find(c=>c.key===s.cat),completed=s.topics.filter(t=>t.done).length;q('#lib-detail-head').innerHTML='<div><div class="crumb">'+c.abbr+' / Subject</div><h2>'+esc(s.name)+'</h2><div class="mini-meta">'+s.topics.length+' '+(s.topics.length===1?'topic':'topics')+' · '+completed+' completed</div></div><div style="display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end"><button type="button" class="quiet" data-rename-subject>Rename</button><button type="button" class="quiet" data-delete-subject>Delete</button><button type="button" class="quiet cursor-interaction" data-close-subject><i data-lucide="x" aria-hidden="true"></i> Close</button></div>';icons()}
function renderTopics(){A.save();
 let s=current();if(!s)return;updateHead();
 q('#lib-topics').innerHTML=s.topics.length?s.topics.map(t=>{const open=openTopics.has(t.id);return '<div class="topic"><div class="topicrow"><label class="checklabel"><input type="checkbox" data-topic-check="'+t.id+'" '+(t.done?'checked':'')+'><span>'+esc(t.name)+'</span></label><button type="button" class="quiet" data-edit-topic="'+t.id+'" aria-label="Edit topic"><i data-lucide="pencil"></i></button><button type="button" class="quiet" data-delete-topic="'+t.id+'" aria-label="Delete topic"><i data-lucide="x"></i></button><button type="button" class="expand cursor-interaction" data-expand="'+t.id+'" aria-expanded="'+open+'">'+t.children.length+' subtopic'+(t.children.length===1?'':'s')+' <i data-lucide="'+(open?'chevron-up':'chevron-down')+'" aria-hidden="true"></i></button></div>'+(open?'<div class="subs">'+t.children.map(c=>'<label class="subcheck"><input type="checkbox" data-child-check="'+c.id+'" data-parent="'+t.id+'" '+(c.done?'checked':'')+'><span>'+esc(c.name)+'</span></label>').join('')+'<button type="button" class="quiet addsub cursor-interaction" data-add-child="'+t.id+'"><i data-lucide="plus" aria-hidden="true"></i> Add subtopic</button><form class="entryform" data-child-form="'+t.id+'" hidden><input aria-label="New subtopic" placeholder="New subtopic" required maxlength="100"><button class="primary cursor-interaction" type="submit">Add</button><button class="quiet cursor-interaction" type="button" data-cancel-child="'+t.id+'">Cancel</button></form></div>':'')+'</div>'}).join(''):'<p class="empty">No topics have been added to this subject yet.</p>';icons();
}
function openSubject(id){selected=id;openTopics.clear();q('#lib-detail').hidden=false;q('#lib-topic-form').hidden=true;root.querySelectorAll('[data-subject]').forEach(b=>b.classList.toggle('active',Number(b.dataset.subject)===id));renderTopics()}
function closeSubject(){selected=null;q('#lib-detail').hidden=true;root.querySelectorAll('[data-subject]').forEach(b=>b.classList.remove('active'))}
function renderExams(){const now=A.today(),today=A.dateObj(now),upcoming=exams.find(e=>e.date>=now);q('#lib-exams').innerHTML=exams.map(e=>{let d=A.dateObj(e.date),diff=Math.round((d-today)/86400000),month=d.toLocaleDateString('en-US',{timeZone:'UTC',month:'short'}).toUpperCase(),next=e===upcoming;return '<div class="examrow'+(next?' next':'')+'"><div class="datebox"><b>'+String(d.getUTCDate()).padStart(2,'0')+'</b><span>'+month+'</span></div><div class="examname">'+esc(e.name)+(next?'<span class="nextlabel">Next examination</span>':'')+'</div><div class="rowtime">'+esc(e.time)+'</div><span class="countdown">'+(diff<0?'Past':diff===0?'Today':diff+' days away')+'</span></div>'}).join('')}
root.addEventListener('click',e=>{let b=e.target.closest('button');if(!b||!root.contains(b))return;
 if(b.dataset.flip)flipCard(b.dataset.flip);
 else if(b.dataset.subject)openSubject(Number(b.dataset.subject));
 else if('closeSubject' in b.dataset)closeSubject();
 else if('renameSubject' in b.dataset){let s=current(),n=prompt('Subject name',s.name);if(n&&n.trim()){s.name=n.trim();A.save();buildCards();openSubject(s.id)}}
 else if('deleteSubject' in b.dataset){let s=current();if(confirm('Delete '+s.name+' and its topics?')){subjects.splice(subjects.indexOf(s),1);closeSubject();A.save();buildCards()}}
 else if(b.dataset.editTopic){let t=current().topics.find(t=>t.id===Number(b.dataset.editTopic)),n=prompt('Topic name',t.name);if(n&&n.trim()){t.name=n.trim();renderTopics()}}
 else if(b.dataset.deleteTopic){let s=current();if(confirm('Delete this topic and its subtopics?')){s.topics=s.topics.filter(t=>t.id!==Number(b.dataset.deleteTopic));renderTopics()}}

 else if(b.dataset.expand){let id=Number(b.dataset.expand);if(openTopics.has(id))openTopics.delete(id);else openTopics.add(id);renderTopics()}
 else if(b.dataset.addChild){let f=q('[data-child-form="'+b.dataset.addChild+'"]');f.hidden=false;f.querySelector('input').focus()}
 else if(b.dataset.cancelChild){q('[data-child-form="'+b.dataset.cancelChild+'"]').hidden=true;}
});
root.addEventListener('change',e=>{const el=e.target,s=current();if(!s)return;
 if(el.dataset.topicCheck){let t=s.topics.find(t=>t.id===Number(el.dataset.topicCheck));if(t){t.done=el.checked;t.children.forEach(c=>c.done=el.checked)}renderTopics()}
 else if(el.dataset.childCheck){let t=s.topics.find(t=>t.id===Number(el.dataset.parent));let c=t?.children.find(c=>c.id===Number(el.dataset.childCheck));if(c){c.done=el.checked;t.done=t.children.every(c=>c.done)}renderTopics()}
});
root.addEventListener('submit',e=>{let form=e.target;if(!form.dataset.childForm)return;e.preventDefault();let s=current(),t=s?.topics.find(t=>t.id===Number(form.dataset.childForm)),name=form.querySelector('input').value.trim();if(t&&name){t.children.push({id:nextSub++,name,done:false});t.done=false;renderTopics()}});
q('#lib-add-topic').onclick=()=>{q('#lib-topic-form').hidden=false;q('#lib-topic-input').value='';q('#lib-topic-input').focus()};
q('#lib-topic-cancel').onclick=()=>q('#lib-topic-form').hidden=true;
q('#lib-topic-form').onsubmit=e=>{e.preventDefault();let s=current(),name=q('#lib-topic-input').value.trim();if(s&&name){s.topics.push({id:nextTopic++,name,done:false,children:[]});q('#lib-topic-form').hidden=true;renderTopics()}};
q('#lib-new-subject').onclick=()=>{let cat=prompt('Category: MSTE, HGE or PSAD','MSTE')?.trim().toLowerCase();if(!['mste','hge','psad'].includes(cat))return;let name=prompt('Subject name')?.trim();if(name){let id=A.uid(subjects);subjects.push({id,cat,name,topics:[]});A.save();buildCards();openSubject(id)}};
A.hooks.library=()=>{renderExams();if(selected)renderTopics()};buildCards();renderExams();
})();
