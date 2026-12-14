(function(){
"use strict";
if(document.getElementById("placement-assessment"))return;
const nav=document.querySelector(".tabs"),main=document.querySelector("main");
if(!nav||!main||typeof current!=="function")return;
const tab=document.createElement("button");tab.className="tab";tab.dataset.tab="placement-assessment";tab.textContent="Placement test";nav.appendChild(tab);
const view=document.createElement("section");view.id="placement-assessment";view.className="view hidden";
view.innerHTML='<div class="panel"><span class="pill">Starting-level check</span><h2>English placement assessment</h2><p class="muted">Six areas: grammar, vocabulary, reading, listening, writing and speaking. Your result is saved separately for the selected learner on this device.</p><div id="pa-intro" class="lesson"></div><div id="pa-start"><p><b>Allow about 20–25 minutes.</b> For speaking, say the prompt aloud, then type a short summary. A typed response cannot measure your accent.</p><button id="pa-begin">Begin assessment</button> <button class="secondary" id="pa-history">View saved result</button></div><div id="pa-work" class="hidden"><div class="progress"><span id="pa-progress" style="width:0"></span></div><p class="small muted" id="pa-step"></p><div id="pa-questions"></div><div class="actions"><button class="secondary" id="pa-back">Back</button><button id="pa-next">Continue</button></div></div><div id="pa-result" class="hidden"></div><p class="small muted" id="pa-message" role="status"></p></div>';
main.appendChild(view);
const sections=[
{id:"grammar",name:"Grammar",items:[["My brother ___ to school every day.",["go","goes","going"],1],["We have lived here ___ 2020.",["since","for","during"],0],["If I ___ more time, I would read.",["have","had","will have"],1],["Neither answer ___ correct.",["are","is","be"],1],["By the time we arrived, the film ___.",["started","has started","had started"],2]]},
{id:"vocabulary",name:"Vocabulary",items:[["'Considerate' means…",["thoughtful towards others","always late","easily confused"],0],["To postpone means to…",["bring forward","delay until later","forget completely"],1],["A reliable person is…",["dependable","careless","uncertain"],0],["'Accurate' is closest to…",["correct","ordinary","unclear"],0],["'Although' expresses…",["contrast","addition","command"],0]]},
{id:"reading",name:"Reading",passage:"Amara wanted to improve her public speaking. She practised for five minutes each morning and recorded herself. After several weeks, her ideas became better organised. She still made mistakes, but she no longer allowed fear to stop her contributing.",items:[["Why did Amara practise?",["To improve public speaking","To learn to sing","To prepare for a journey"],0],["How did she practise?",["By recording herself","By avoiding meetings","By memorising a book"],0],["What changed after several weeks?",["Her ideas became better organised","She stopped making every mistake","She stopped speaking"],0]]},
{id:"listening",name:"Listening",passage:"On Saturday, Daniel visited the library. He borrowed two books and asked about a reading club. The club meets every Wednesday at half past four. Daniel invited his cousin to attend.",items:[["Where did Daniel go?",["The library","The market","The museum"],0],["When does the club meet?",["Saturday at four","Wednesday at half past four","Monday morning"],1],["Who did Daniel invite?",["His cousin","His teacher","His neighbour"],0]]},
{id:"writing",name:"Writing",prompt:"Write about a goal you want to achieve. Explain why it matters, the steps you will take and one possible difficulty.",minimum:25},
{id:"speaking",name:"Speaking",prompt:"Speak for 45–60 seconds. Introduce yourself, describe something you enjoy and explain one goal you are working towards. Then type a short transcript or summary.",minimum:8}
];
let index=0,answers={};
const el=id=>document.getElementById(id);
function learner(){return current();}
function say(t){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="en-GB";u.rate=.9;window.speechSynthesis.speak(u);}
function show(which){el("pa-start").classList.toggle("hidden",which!=="start");el("pa-work").classList.toggle("hidden",which!=="work");el("pa-result").classList.toggle("hidden",which!=="result");}
function intro(){const p=learner();el("pa-intro").textContent="Selected learner: "+p.name+" · Age: "+p.age+". Choose the correct learner profile before beginning.";}
function begin(){index=0;answers={};sections.forEach(s=>answers[s.id]={choices:{},text:""});show("work");render();}
function render(){
const s=sections[index];let html="<h3>"+s.name+"</h3>";
if(s.passage){html+='<div class="lesson">'+s.passage.replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</div>';if(s.id==="listening")html+='<button class="secondary" id="pa-audio">Play passage</button>';}
if(s.items)s.items.forEach((q,i)=>{html+='<div class="lesson"><b>'+(i+1)+'. '+q[0]+'</b>';q[1].forEach((o,j)=>{html+='<label style="display:block;font-weight:400;margin-top:8px"><input type="radio" style="width:auto" name="paq'+i+'" value="'+j+'" '+(answers[s.id].choices[i]===j?"checked":"")+'> '+o+'</label>';});html+="</div>";});
if(s.prompt)html+='<div class="lesson"><b>'+s.prompt+'</b><div class="actions"><button class="secondary" id="pa-audio">Hear prompt</button></div><textarea id="pa-response" placeholder="Write your response or spoken summary…">'+answers[s.id].text+'</textarea></div>';
el("pa-questions").innerHTML=html;el("pa-step").textContent="Section "+(index+1)+" of "+sections.length;el("pa-progress").style.width=(index/sections.length*100)+"%";el("pa-back").disabled=index===0;el("pa-next").textContent=index===sections.length-1?"Finish":"Continue";
if(el("pa-audio"))el("pa-audio").onclick=()=>say(s.passage||s.prompt);
}
function capture(){
const s=sections[index];
if(s.items){s.items.forEach((q,i)=>{const v=document.querySelector('input[name="paq'+i+'"]:checked');if(v)answers[s.id].choices[i]=Number(v.value);});if(Object.keys(answers[s.id].choices).length!==s.items.length){el("pa-message").textContent="Please answer every question in this section.";return false;}}
if(s.prompt){answers[s.id].text=el("pa-response").value.trim();if(answers[s.id].text.split(/\s+/).filter(Boolean).length<s.minimum){el("pa-message").textContent="Please add a little more detail before continuing.";return false;}}
el("pa-message").textContent="";return true;
}
function writtenScore(t){const w=t.split(/\s+/).filter(Boolean).length,s=t.split(/[.!?]+/).filter(x=>x.trim()).length,link=/\b(because|although|however|therefore|firstly|finally|for example)\b/i.test(t);return Math.min(100,Math.round((w>=90?40:w>=50?30:w>=25?20:10)+(s>=5?30:s>=3?20:10)+(link?20:5)+10));}
function finish(){
const scores={};sections.forEach(s=>{if(s.items){let n=0;s.items.forEach((q,i)=>{if(answers[s.id].choices[i]===q[2])n++;});scores[s.id]=Math.round(n/s.items.length*100);}else scores[s.id]=writtenScore(answers[s.id].text);});
const total=Math.round(Object.values(scores).reduce((a,b)=>a+b,0)/6),band=total<40?"A1 · Beginner":total<55?"A2 · Elementary":total<70?"B1 · Intermediate":total<85?"B2 · Upper Intermediate":total<95?"C1 · Advanced":"C2 · Proficient";
const p=learner(),record={name:p.name,date:new Date().toISOString(),scores,total,band};let all=JSON.parse(localStorage.getItem("efa_placement_results")||"{}");if(!all[p.id])all[p.id]=[];all[p.id].push(record);localStorage.setItem("efa_placement_results",JSON.stringify(all));display(record);
}
function display(r){
show("result");el("pa-progress").style.width="100%";let h='<div class="lesson"><span class="pill">Placement result</span><h2>'+r.name+' · '+r.band+'</h2><h3>Overall score: '+r.total+'%</h3>';
sections.forEach(s=>{h+='<p><b>'+s.name+': '+r.scores[s.id]+'%</b></p><div class="progress"><span style="width:'+r.scores[s.id]+'%"></span></div>';});
h+='<p class="small muted">This is a preliminary learning guide, not an official CEFR certificate. Writing and speaking scores use typed responses. Accent and pronunciation need a separate listening assessment.</p><p><b>Suggested starting point:</b> '+(r.total<55?"Build core grammar, everyday vocabulary and supported conversation.":r.total<70?"Practise intermediate conversation, comprehension and paragraph writing.":r.total<85?"Develop upper-intermediate discussion, precise vocabulary and structured writing.":"Focus on advanced discussion, persuasive writing and public speaking.")+'</p><div class="actions"><button id="pa-retry">Retake</button><button class="secondary" id="pa-print">Print result</button></div></div>';
el("pa-result").innerHTML=h;el("pa-retry").onclick=begin;el("pa-print").onclick=()=>window.print();
}
function history(){const p=learner(),all=JSON.parse(localStorage.getItem("efa_placement_results")||"{}"),list=all[p.id]||[];if(!list.length){el("pa-message").textContent="No saved placement result for this learner yet.";return;}display(list[list.length-1]);}
tab.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===tab));document.querySelectorAll(".view").forEach(x=>x.classList.toggle("hidden",x!==view));intro();show("start");el("pa-message").textContent="";});
el("pa-begin").onclick=begin;el("pa-history").onclick=history;
el("pa-back").onclick=()=>{if(capture()){index=Math.max(0,index-1);render();}};
el("pa-next").onclick=()=>{if(!capture())return;if(index<sections.length-1){index++;render();}else finish();};
document.getElementById("profile").addEventListener("change",()=>{if(!view.classList.contains("hidden")){intro();show("start");}});
intro();
})();