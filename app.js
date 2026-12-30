const letters="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const letterNames=["诶","比","西","迪","伊","艾弗","吉","艾尺","艾","杰","凯","艾勒","艾姆","恩","欧","屁","丘","阿","艾斯","提","优","维","达布留","艾克斯","歪","贼德"];
const words=[
["👋","hello","/həˈloʊ/","你好"],["🙏","thank you","/ˈθæŋk juː/","谢谢"],["🙂","yes","/jes/","是的"],["🙅","no","/noʊ/","不；不是"],["👤","I","/aɪ/","我"],["👉","you","/juː/","你；你们"],["❤️","love","/lʌv/","爱；喜欢"],["🏠","home","/hoʊm/","家"],["💧","water","/ˈwɔːtər/","水"],["🍎","apple","/ˈæpəl/","苹果"],["📖","book","/bʊk/","书"],["👋","goodbye","/ˌɡʊdˈbaɪ/","再见"]
];
let state=JSON.parse(localStorage.getItem("englishStart")||'{"letters":[],"words":[],"practice":false,"days":[],"last":""}');
let li=0,wi=0;
const $=id=>document.getElementById(id);
function save(){localStorage.setItem("englishStart",JSON.stringify(state));renderStats()}
function toast(s){$("toast").textContent=s;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),1800)}
function speak(s){if(!("speechSynthesis" in window)){toast("当前浏览器不支持语音朗读");return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(s);u.lang="en-US";u.rate=.78;speechSynthesis.speak(u)}
function visit(){let d=new Date().toLocaleDateString("en-CA");if(!state.days.includes(d)){state.days.push(d);state.days=state.days.slice(-60);state.last=d;save()}}
function renderStats(){let total=26+words.length+1,done=state.letters.length+state.words.length+(state.practice?1:0);$("progressText").textContent=Math.round(done/total*100)+"%";$("progressBar").style.width=(done/total*100)+"%";$("letterCount").textContent=state.letters.length+" / 26 已学";$("wordCount").textContent=state.words.length+" / 12 已掌握";$("streak").textContent=state.days.length;$("todayRecord").textContent=(state.last===new Date().toLocaleDateString("en-CA"))?"今天已经开始学习，继续保持！":"今天还没有完成学习任务。"}
function renderLetters(){let g=$("alphabetGrid");g.innerHTML="";letters.forEach((l,i)=>{let b=document.createElement("button");b.className="letter"+(i===li?" selected":"")+(state.letters.includes(i)?" done":"");b.innerHTML=l+"<small>"+l.toLowerCase()+"</small>";b.onclick=()=>{li=i;renderLetters();renderLetterDetail()};g.appendChild(b)});renderLetterDetail()}
function renderLetterDetail(){let l=letters[li];$("letterDetail").querySelector(".big-letter").textContent=l+" "+l.toLowerCase();$("letterDetail").querySelector("h3").textContent="字母 "+l;$("letterDetail").querySelector("p").textContent="英文名称："+letterNames[li]+"。点击下面按钮听发音，并跟读几遍。";$("markLetter").textContent=state.letters.includes(li)?"已标记学习 ✓":"标记为已学习"}
function renderWord(){let w=words[wi];$("wordEn").textContent=w[1];$("wordPron").textContent=w[2];$("wordCn").textContent=w[3];$("wordCard").querySelector(".word-emoji").textContent=w[0];$("knownWord").textContent=state.words.includes(wi)?"已掌握 ✓":"我认识这个词 ✓"}
function switchTab(id){document.querySelectorAll(".panel").forEach(x=>x.classList.toggle("active",x.id===id));document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x.dataset.tab===id));window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>switchTab(b.dataset.go));
$("speakLetter").onclick=()=>speak(letters[li]);$("markLetter").onclick=()=>{if(!state.letters.includes(li))state.letters.push(li);visit();save();renderLetters();toast("已记录学习进度")};
$("prevLetter").onclick=()=>{li=(li+25)%26;renderLetters()};$("nextLetter").onclick=()=>{li=(li+1)%26;renderLetters()};
$("speakWord").onclick=()=>speak(words[wi][1]);$("knownWord").onclick=()=>{if(!state.words.includes(wi))state.words.push(wi);visit();save();renderWord();toast("已记录掌握的单词")};
$("prevWord").onclick=()=>{wi=(wi+11)%12;renderWord()};$("nextWord").onclick=()=>{wi=(wi+1)%12;renderWord()};
$("speakSentence").onclick=$("listenAgain").onclick=$("speakAgain").onclick=()=>speak("My name is Alex.");
$("voiceInput").onclick=()=>{let SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){$("voiceResult").textContent="此浏览器暂不支持语音识别。你仍然可以听示范并跟读。";return}let r=new SR();r.lang="en-US";r.onresult=e=>$("voiceResult").textContent="识别结果："+e.results[0][0].transcript;r.onerror=()=>$("voiceResult").textContent="没有识别成功，请检查麦克风权限后重试。";r.start();$("voiceResult").textContent="正在听，请说：My name is Alex."};
$("checkWriting").onclick=()=>{let v=$("writingInput").value.trim().replace(/[.!?]+$/,"").toLowerCase();$("writingFeedback").textContent=v==="my name is alex"?"正确！Great job!":"再试一次，注意顺序：My / name / is / Alex.";if(v==="my name is alex")visit()};
$("finishPractice").onclick=()=>{state.practice=true;visit();save();toast("今天的练习已完成！")};
$("resetProgress").onclick=()=>{if(confirm("确定清空这台手机上的学习记录吗？")){state={letters:[],words:[],practice:false,days:[],last:""};save();renderLetters();renderWord();toast("学习记录已重置")}};
renderLetters();renderWord();renderStats();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
