const subjects=[{name:"भौतिक विज्ञान",en:"Physics",icon:"⚛️",query:"Physics UPTGT Science Hindi"},{name:"रसायन विज्ञान",en:"Chemistry",icon:"🧪",query:"Chemistry UPTGT Science Hindi"},{name:"जीव विज्ञान",en:"Biology",icon:"🧬",query:"Biology UPTGT Science Hindi"},{name:"पर्यावरण विज्ञान",en:"Environmental Science",icon:"🌱",query:"Environmental Science UPTGT Hindi"},{name:"आधुनिक भौतिकी",en:"Modern Physics",icon:"🔭",query:"Modern Physics UPTGT Science"},{name:"मानव शरीर",en:"Human Biology",icon:"🫀",query:"Human body Biology UPTGT Science"},{name:"आनुवंशिकी",en:"Genetics",icon:"🧫",query:"Genetics UPTGT Science Hindi"},{name:"सामान्य विज्ञान",en:"General Science",icon:"🔬",query:"General Science UPTGT Science Hindi"}];
const grid=document.getElementById("subjectGrid");
subjects.forEach(s=>{const a=document.createElement("a");a.className="subject-card";a.href="https://www.youtube.com/results?search_query="+encodeURIComponent(s.query+" site:youtube.com/@uptgtscience26");a.target="_blank";a.rel="noopener";a.innerHTML='<span class="subject-icon">'+s.icon+'</span><h3>'+s.name+'</h3><p>'+s.en+' · YouTube पर खोजें ↗</p>';grid.appendChild(a)});
document.getElementById("year").textContent=new Date().getFullYear();
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));}

// Original starter MCQ set for Science revision.
const questions=[
{q:"बल (Force) की SI इकाई क्या है?",o:["जूल","न्यूटन","वाट","पास्कल"],a:1,e:"बल की SI इकाई न्यूटन (N) है।"},
{q:"प्रकाश की चाल निर्वात में लगभग कितनी होती है?",o:["3 × 10⁶ m/s","3 × 10⁷ m/s","3 × 10⁸ m/s","3 × 10⁹ m/s"],a:2,e:"निर्वात में प्रकाश की चाल लगभग 3 × 10⁸ मीटर प्रति सेकंड है।"},
{q:"शुद्ध जल का pH मान 25°C पर कितना होता है?",o:["5","6","7","8"],a:2,e:"25°C पर शुद्ध जल उदासीन होता है, इसका pH 7 है।"},
{q:"आवर्त सारणी में ऑक्सीजन का परमाणु क्रमांक क्या है?",o:["6","7","8","16"],a:2,e:"ऑक्सीजन का परमाणु क्रमांक 8 है।"},
{q:"कोशिका का 'ऊर्जा गृह' किसे कहा जाता है?",o:["राइबोसोम","माइटोकॉन्ड्रिया","न्यूक्लियस","गॉल्जी बॉडी"],a:1,e:"माइटोकॉन्ड्रिया ATP के निर्माण में प्रमुख भूमिका निभाता है।"},
{q:"मानव रक्त में ऑक्सीजन का अधिकांश परिवहन किसके द्वारा होता है?",o:["प्लेटलेट्स","प्लाज्मा प्रोटीन","हीमोग्लोबिन","श्वेत रक्त कोशिकाएँ"],a:2,e:"लाल रक्त कोशिकाओं का हीमोग्लोबिन ऑक्सीजन से जुड़कर उसका परिवहन करता है।"},
{q:"प्रकाश संश्लेषण में पौधे मुख्यतः कौन-सी गैस ग्रहण करते हैं?",o:["ऑक्सीजन","कार्बन डाइऑक्साइड","नाइट्रोजन","हाइड्रोजन"],a:1,e:"प्रकाश संश्लेषण में पौधे कार्बन डाइऑक्साइड और जल से भोजन बनाते हैं।"},
{q:"DNA का पूरा नाम क्या है?",o:["Deoxyribonucleic Acid","Ribonuclear Acid","Deoxyribose Nitrogen Atom","Double Nitric Acid"],a:0,e:"DNA का पूरा नाम Deoxyribonucleic Acid है।"},
{q:"ओजोन परत मुख्यतः वायुमंडल की किस परत में पाई जाती है?",o:["क्षोभमंडल","समतापमंडल","मध्यमंडल","तापमंडल"],a:1,e:"ओजोन की अधिकतम सांद्रता समतापमंडल में पाई जाती है।"},
{q:"विद्युत प्रतिरोध की SI इकाई क्या है?",o:["एम्पियर","वोल्ट","ओम","कूलॉम"],a:2,e:"विद्युत प्रतिरोध की SI इकाई ओम (Ω) है।"}
];
const startButton=document.getElementById("startQuiz"),quizContent=document.getElementById("quizContent");
let order=[],position=0,score=0,answered=false;
const readProgress=()=>{try{return JSON.parse(localStorage.getItem("shivashaExamPrepProgress")||'{"tests":0,"best":0}')}catch{return {tests:0,best:0}}};
function showProgress(){const p=readProgress();document.getElementById("testsCompleted").textContent=p.tests;document.getElementById("bestScore").textContent=p.tests?p.best+"/10":"—"}
function startQuiz(){order=questions.map((_,i)=>i);position=0;score=0;answered=false;startButton.hidden=true;quizContent.hidden=false;renderQuestion()}
function renderQuestion(){const item=questions[order[position]];answered=false;quizContent.innerHTML="";
const top=document.createElement("div");top.className="quiz-meta";top.innerHTML='<span>प्रश्न '+(position+1)+' / '+order.length+'</span><span>स्कोर: '+score+'</span>';
const track=document.createElement("div");track.className="quiz-track";const fill=document.createElement("span");fill.style.width=(position/order.length*100)+"%";track.appendChild(fill);
const question=document.createElement("h3");question.className="quiz-question";question.textContent=item.q;
const options=document.createElement("div");options.className="quiz-options";
item.o.forEach((option,i)=>{const b=document.createElement("button");b.type="button";b.className="quiz-option";b.textContent=String.fromCharCode(65+i)+". "+option;b.addEventListener("click",()=>chooseAnswer(i,b,options,item));options.appendChild(b)});
const feedback=document.createElement("div");feedback.className="quiz-feedback";feedback.id="quizFeedback";feedback.hidden=true;
const next=document.createElement("button");next.type="button";next.className="primary-btn quiz-next";next.textContent=position===order.length-1?"परिणाम देखें":"अगला प्रश्न →";next.hidden=true;next.addEventListener("click",()=>{if(position<order.length-1){position++;renderQuestion()}else showResult()});
quizContent.append(top,track,question,options,feedback,next)}
function chooseAnswer(choice,button,options,item){if(answered)return;answered=true;const correct=choice===item.a;if(correct)score++;[...options.children].forEach((b,i)=>{b.disabled=true;if(i===item.a)b.classList.add("correct");else if(i===choice)b.classList.add("incorrect")});const feedback=document.getElementById("quizFeedback");feedback.hidden=false;feedback.className="quiz-feedback "+(correct?"is-correct":"is-wrong");feedback.textContent=(correct?"सही उत्तर! ":"सही उत्तर: "+item.o[item.a]+". ")+item.e;quizContent.querySelector(".quiz-next").hidden=false}
function showResult(){const p=readProgress();p.tests+=1;p.best=Math.max(p.best,score);try{localStorage.setItem("shivashaExamPrepProgress",JSON.stringify(p))}catch{}showProgress();quizContent.innerHTML='<div class="quiz-result"><div class="result-icon">🏆</div><p class="eyebrow">TEST COMPLETED</p><h3>आपका स्कोर</h3><strong>'+score+' / '+order.length+'</strong><p>'+ (score>=8?"बहुत अच्छा! आपकी तैयारी शानदार है।":score>=5?"अच्छा प्रयास! नियमित अभ्यास जारी रखें।":"अभ्यास जारी रखें — आप बेहतर कर सकते हैं।")+'</p><button class="primary-btn" id="retryQuiz">फिर से अभ्यास करें</button></div>';document.getElementById("retryQuiz").addEventListener("click",startQuiz)}
startButton.addEventListener("click",startQuiz);showProgress();
