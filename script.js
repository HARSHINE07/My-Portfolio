var projects=[
{n:"MediCare+",k:"Web",t:"Smart healthcare management",d:"A healthcare app covering user information, medicine details, prescription management, a cart and reminders. Backend and database built with Node.js, Express.js and MongoDB. The project was accepted for publication as a research paper in IJRPR, Volume 7, Issue 10.",g:["Node.js","Express.js","MongoDB"]},
{n:"Smart Document Assistant",k:"AI",t:"Understand documents in your language",d:"An AI document assistant concept that helps people understand and interact with documents, with multilingual explanations and question-based learning.",g:["AI","Multilingual"]},
{n:"Project Sentinel",k:"AI",t:"AI-powered application resilience",d:"Hackathon project that detects application failures, identifies possible causes, supports recovery workflows and verifies service health. I work on the dashboard and documentation.",g:["Dashboard","Docs","Hackathon"]},
{n:"GPS-Independent Real-Time Positioning",k:"Systems",t:"Positioning when GPS fails",d:"A team project exploring how to find position when GPS is unavailable or unreliable, using IMU, RF, UWB and BLE, with Edge AI-based monitoring.",g:["IMU","RF","UWB","BLE","Edge AI"]},
{n:"Smart Parking System",k:"Academic",t:"Smart parking solution",d:"A smart parking solution built as an academic project.",g:["Academic"]},
{n:"Citizenship Access",k:"Academic",t:"Digital access project",d:"A digital access-related project built as part of my studies.",g:["Academic"]}];
var $=function(i){return document.getElementById(i)};
/* Sentinel demo */
var S=[{n:"Frontend",c:"Browser cache served a stale bundle"},{n:"API server",c:"Request timeouts from a busy worker"},{n:"MongoDB",c:"Connection pool ran out of free slots"}],busy=false;
function drawS(st){$("svcs").innerHTML=S.map(function(s,i){var x=st[i]||"ok",l={ok:"Healthy",bad:"Failing",fix:"Recovering"}[x];return '<div class="svc '+x+'"><i class="dot"></i><span>'+s.n+'</span><span>'+l+'</span></div>'}).join("")}
var st=[];drawS(st);
function say(t){var d=document.createElement("div");d.textContent=t;$("log").appendChild(d);while($("log").children.length>4)$("log").removeChild($("log").firstChild)}
$("break").onclick=function(){if(busy)return;busy=true;var i=Math.floor(Math.random()*3);$("log").innerHTML="";
 st[i]="bad";drawS(st);say("Detected: "+S[i].n+" is not responding.");
 setTimeout(function(){say("Likely cause: "+S[i].c+".")},1200);
 setTimeout(function(){st[i]="fix";drawS(st);say("Running recovery workflow...")},2400);
 setTimeout(function(){st[i]="ok";drawS(st);say("Verified: "+S[i].n+" is healthy again.");busy=false},3800)};
/* Projects */
var cats=["All"].concat(projects.map(function(p){return p.k}).filter(function(v,i,a){return a.indexOf(v)===i})),cur="All";
function drawP(){$("chips").innerHTML=cats.map(function(c){return '<button class="chip" aria-pressed="'+(c===cur)+'" data-c="'+c+'">'+c+'</button>'}).join("");
 $("grid").innerHTML=projects.filter(function(p){return cur==="All"||p.k===cur}).map(function(p){return '<button class="card" aria-expanded="false"><span class="top"><span class="kind">'+p.k+'</span><h3>'+p.n+'</h3><span>'+p.t+'</span><span class="tags">'+p.g.map(function(t){return '<span class="tag">'+t+'</span>'}).join("")+'</span></span><span class="more">'+p.d+'</span></button>'}).join("")}
$("chips").onclick=function(e){var c=e.target.getAttribute("data-c");if(c){cur=c;drawP()}};
$("grid").onclick=function(e){var c=e.target.closest(".card");if(c)c.setAttribute("aria-expanded",c.getAttribute("aria-expanded")!=="true")};
drawP();
/* Copy email */
$("copy").onclick=function(){var m="harshinecbe@gmail.com";function ok(){$("copy").textContent="Copied";setTimeout(function(){$("copy").textContent="Copy email address"},1800)}
 function fb(){$("msg").textContent="Copy this address: "+m}
 try{navigator.clipboard.writeText(m).then(ok,fb)}catch(e){fb()}};
/* Theme */
$("theme").onclick=function(){var r=document.documentElement,dark=r.getAttribute("data-theme")?r.getAttribute("data-theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;r.setAttribute("data-theme",dark?"light":"dark")};
