(function(){
"use strict";
var U=window.U3, IC=window.IC, $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var A="assets/", ST=A+"img/st/", SC=A+"img/scenes/", CR=A+"img/crops/", AU=A+"audio/";
function ic(n,s,w){s=s||20;return '<svg xmlns="http://www.w3.org/2000/svg" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(w||1.9)+'" stroke-linecap="round" stroke-linejoin="round">'+(IC[n]||"")+'</svg>'}
function esc(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function ar(t,c){return t?'<span class="ar '+(c||"")+'" dir="rtl" lang="ar">'+t+'</span>':""}
function sti(n,cls){return '<img '+(cls?'class="'+cls+'" ':'')+'src="'+ST+n+'.webp" alt="" loading="lazy">'}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function norm(s){return String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]/g," ").replace(/\s+/g," ").trim()}
function scn(n){return n.indexOf("mosque")===0?CR+n:SC+n}
var L=function(n){return U[n-1]};
var STICK=["bench","book","camel","camera","compass","dallah","dhow","dye","easel","falcon","fort","headphones","lantern","loom","magnifier","medal","mic","mosque","museum","palm","pearl","pen","robot","sadu","satellite","stamp","tablet","tower","towers","traffic","trophy","vase"];
var CREDIT='Prepared by: Buruj M. Shuaib &nbsp;·&nbsp; <bdi dir="rtl">إعداد: أ. بروج م. شعيب — مديرة المدرسة: أ. شريفة الصقر</bdi>';
var player=new Audio(), playingBtn=null;
function playAu(id,btn){
  if(playingBtn&&playingBtn===btn&&!player.paused){player.pause();btn.classList.remove("on");btn.innerHTML=ic("volume-2",16);return}
  if(playingBtn){playingBtn.classList.remove("on");playingBtn.innerHTML=ic("volume-2",16)}
  player.src=AU+id+".mp3";player.playbackRate=1;player.play().catch(function(){});
  playingBtn=btn||null;if(btn){btn.classList.add("on");btn.innerHTML=ic("pause",16)}
}
player.addEventListener("ended",function(){if(playingBtn){playingBtn.classList.remove("on");playingBtn.innerHTML=ic("volume-2",16);playingBtn=null}});
function pbtn(id){return '<button class="play" data-au="'+id+'" title="Listen" aria-label="Listen">'+ic("volume-2",16)+'</button>'}
function setTr(on){document.body.classList.toggle("tr",on);try{localStorage.setItem("u3tr",on?"1":"0")}catch(e){}}
function nav(extra,active){
  return '<div class="nav"><a href="#/"><img src="'+A+'img/logo.png" alt="logo"></a><a href="#/" class="b">Conversation Lab'+(active==="games"?' · Games':'')+'</a><div class="l">'+(extra||"")+
  '<a class="hm '+(active==="lessons"?"on":"")+'" href="#/lessons">Lessons</a><a class="hm '+(active==="games"?"on":"")+'" href="#/games">Practice</a><a class="hm" href="#/lesson/10/sim">Role-plays</a><button class="trb" data-act="tr">'+ic("languages",18)+'<span dir="rtl">ترجمة</span> / Translate</button></div></div>'}
function foot(){return '<div class="foot slimfoot"><img src="'+A+'img/logo.png" alt=""><span>نظام المسارات</span><span>إعداد أ. بروج م. شعيب</span><span>مديرة المدرسة: أ. شريفة الصقر</span><span class="credit-supervision" hidden></span></div>'}
function home(){
  var l10=L(10),sim=l10.sim;
  var go='<span class="go">Play '+ic("arrow-right",14)+'</span>';
  var tiles='<a href="#/lesson/10/sim" class="pt t-sim"><div class="top">'+ic("map",16)+' Simulation '+go+'</div><h5>Role-play · Pitch a culture app</h5><div class="scene"><img src="'+SC+'garden.jpg" style="object-position:50% 45%" alt=""><div class="say"><b>Partner</b>'+sim.nodes[0].p+'<div class="chs"><span class="s">That’s a good idea.</span><span>We could try to…</span><span>Brilliant idea!</span></div></div></div></a>'+
  '<a href="#/games/quiz/all" class="pt"><div class="top">'+ic("trophy",16)+' Quiz challenge '+go+'</div><h5>Mixed Challenge · all 11 lessons</h5><div class="bd qz"><div class="qh"><span>Question 4 of 10</span><b>Score 30</b></div><div class="tb"><i></i></div><div class="qi">'+sti("tablet")+'</div><div class="qq">In 1982, Mohammad Al Sharekh founded … Company.</div><div class="op">A · Linguistic</div><div class="op r">'+ic("check",15,3)+' B · Sakhr</div><div class="op">C · Zubarah</div></div></a>'+
  '<a href="#/games/memory/1" class="pt"><div class="top">'+ic("brain",16)+' Memory game '+go+'</div><h5>Match each picture with its meaning</h5><div class="bd"><div class="mem"><span class="ok">'+sti("vase")+'<em>artefact</em></span><span class="ok">an object of historical or cultural interest</span><span class="b">'+sti("sadu")+'</span><span style="background:#fff;border:1.5px solid var(--m);font-weight:600">'+sti("easel")+'<em>illustrate</em></span><span class="b">'+sti("sadu")+'</span><span class="b">'+sti("sadu")+'</span><span style="background:#fff;border:1.5px solid var(--m)">a tall tower from which soldiers watch</span><span class="b">'+sti("sadu")+'</span></div></div></a>'+
  '<a href="#/games/dd/1" class="pt"><div class="top">'+ic("move",16)+' Drag and drop '+go+'</div><h5>Lesson 1 · Fill in the gaps</h5><div class="bd"><div class="dsent">The falcon in the stamp <span class="slotp">stands for</span> strength and pride. Families <span class="slotp e">drop here</span> stories through generations.</div><div class="pc"><span>'+sti("magnifier")+'evidence</span><span class="l">'+sti("lantern")+'pass down</span><span>'+sti("easel")+'illustrate</span><span>'+sti("vase")+'artefacts</span></div></div></a>'+
  '<a href="#/lesson/9/listen" class="pt"><div class="top">'+ic("headphones",16)+' Listening '+go+'</div><h5>Lesson 9 · Sadu weaving talk</h5><div class="bd lsn"><div class="lban"></div><div class="tr2"><div class="cov2">'+sti("loom")+'</div><div class="tt"><b>Continuous Culture</b><span>Informational talk · recorded audio</span></div></div><div class="bar"><i></i></div><div class="qz"><div class="op">The Sadu Society · 1979? <b style="margin-left:auto;color:var(--m)">T</b> · F · NG</div></div></div></a>';
  var ACT=[["messages-square","Interactive Dialogues","11 role-plays with voices: the museum guide, the fort tour, the app pitch…","#/lesson/1/sim"],["layers","Picture Words","Every new word with a picture card and its sound.","#/lesson/1/book"],["shuffle","Mixed Challenge","One timed team round from all 11 lessons.","#/games/quiz/all"],["pencil-line","Book Exercises","The book’s own exercises with instant checking.","#/lesson/3/ex"],["brain","Memory & Matching","Match each word with its meaning.","#/games/memory/1"],["book-open-text","Reading Texts","Cultural Ambassadors · Can Technology Save Heritage?","#/lesson/7/book"],["headphones","Listening","Recorded English audio for every lesson.","#/lesson/8/listen"],["printer","Worksheets","One printable worksheet per lesson, 2 copies per A4.","#/lesson/1/ws"]];
  var acts=ACT.map(function(a){return '<a class="act" href="'+a[3]+'"><div class="i">'+ic(a[0],26)+'</div><div><b>'+a[1]+'</b><span>'+a[2]+'</span></div>'+ic("arrow-up-right",22)+'</a>'}).join("");
  var GR=[["Reading & Listening",[2,4,7,9]],["Grammar",[3,8]],["Speaking & Writing",[1,5,6,10,11]]];
  var cols=GR.map(function(g){return '<div class="col"><h3>'+g[0]+'<span>'+g[1].length+' lessons</span></h3>'+g[1].map(function(n){var l=L(n);return '<a class="lc" href="#/lesson/'+n+'/book"><span class="n">L'+n+'</span><div><b>'+l.title+'</b><span>'+l.skill+'</span>'+ar(l.title_ar,"sm")+'</div></a>'}).join("")+'</div>'}).join("");
  return nav("","")+'<div class="hero"><span class="pill">'+ic("sparkles",18)+' Unit 3 · Origin to Outlook · Grade 10</span><h1>Exploring Heritage, one conversation at a time</h1><p>Talk with characters from the unit and answer in real English.</p>'+ar("تحدّث مع شخصيات الوحدة وأجب بلغة إنجليزية حقيقية.","sm")+'<a class="btn" href="#/lesson/1/sim">'+ic("message-circle",22)+' Start a conversation</a></div>'+
  '<div class="wide"><img src="'+SC+'robot.jpg" alt=""><div class="bub" style="left:6%;top:12%"><b>Robot ambassador</b>Welcome! Would you like some Arabic coffee?</div><div class="bub" style="right:6%;top:46%"><b>You</b>Yes, please. What does this dhow stand for?</div></div>'+
  '<div class="sec"><h2>Play &amp; Practise</h2><div class="sub">Real games and simulations from Unit 3 · tap any tile to start.</div><div class="pg">'+tiles+'</div></div>'+
  '<div class="sec"><h2>What you can practise</h2><div class="sub">Every activity uses the texts, words and grammar of Unit 3.</div><div class="acts">'+acts+'</div></div>'+
  '<div class="stats"><div><b>1</b><span>Unit</span></div><div><b>11</b><span>Lessons</span></div><div><b>8</b><span>Games</span></div><div><b>11</b><span>Worksheets</span></div></div>'+
  '<div class="sec" id="lessons"><h2>The lessons</h2><div class="sub">Unit 3 · Exploring Heritage</div><div class="cols">'+cols+'</div></div>'+
  '<div class="cta"><h2>Your first role-play is waiting</h2><p>Lesson 10 · Hidden Gems · Pitch an app that promotes Kuwaiti values</p><a class="btn" href="#/lesson/10/sim">'+ic("arrow-right",22)+' Begin</a></div>'+foot();
}
var STEPS=[["book","Book & Explain","الكتاب والشرح"],["sim","Role-playing","لعب الأدوار"],["ex","Book Exercises","تمارين الكتاب"],["listen","Listening","الاستماع"],["games","Games","الألعاب"],["ws","Worksheet","ورقة عمل"]];
function lesson(n,step){
  var l=L(n);step=step||"book";var idx=STEPS.map(function(s){return s[0]}).indexOf(step);if(idx<0){step="book";idx=0}
  var steps=STEPS.map(function(s,i){return '<a class="st '+(i<idx?"d":i===idx?"a":"")+'" href="#/lesson/'+n+'/'+s[0]+'"><i>'+(i<idx?ic("check",16,3):(i+1))+'</i><span>'+s[1]+ar(s[2],"sm")+'</span></a>'}).join("");
  var ul='<div class="ul"><h4>Useful Language</h4><div><b style="font-size:15px;color:var(--m)">'+l.useful.t+'</b>'+ar(l.useful.ta,"sm")+'<br>'+l.useful.items.join("<br>")+'</div></div>';
  var ln='<div class="lnav">'+(n>1?'<a href="#/lesson/'+(n-1)+'/'+step+'">'+ic("chevron-left",16)+' L'+(n-1)+'</a>':'')+(n<11?'<a href="#/lesson/'+(n+1)+'/'+step+'">L'+(n+1)+' '+ic("chevron-right",16)+'</a>':'')+'</div>';
  var left='<div class="card steps"><h4>Lesson '+n+' steps</h4><div class="stl">'+steps+'</div>'+ul+ln+'</div>';
  var mid={book:pBook,sim:pSim,ex:pEx,listen:pListen,games:pGames,ws:pWs}[step](l);
  var sc=step==="sim"?l.sim.scene:(l.scene==="stamps.jpg"?"heroA.jpg":l.scene);
  var kws=l.vocab.map(function(v){return '<div class="kw"><div class="sk">'+sti(v.st)+'</div><div><b>'+v.w+'</b> '+ar(v.ar,"i")+'<small>'+v.d+'</small></div>'+pbtn(v.au)+'</div>'}).join("");
  var right='<div class="right"><div class="img"><img src="'+scn(sc)+'" style="object-position:'+(step==="sim"?l.sim.pos:"50% 40%")+'" alt=""><span>'+ic("map-pin",16)+' '+l.place+'</span></div><div class="card side"><h4>'+(n===3||n===8?"Key forms":"New Vocabulary")+'</h4><div class="q">Tap '+ic("volume-2",14)+' to hear each word.</div>'+kws+'</div></div>';
  return nav('<span class="hm">Lesson '+n+' · '+l.title+'</span>',"lessons")+'<div class="wrap">'+left+'<div class="main">'+mid+'</div>'+right+'</div>'+foot();
}
function head(title,sub,tag,tagic,av){return '<div class="ph">'+(av?'<div class="av" style="background-image:url('+av+')"></div>':'')+'<div><b>'+title+'</b><span class="s">'+sub+'</span></div><span class="tag">'+ic(tagic,16)+' '+tag+'</span></div>'}
function pBook(l){
  var g=l.goals.map(function(x){return '<div class="goal">'+ic("circle-check",20)+'<div>'+x[0]+ar(x[1],"sm")+'</div></div>'}).join("");
  var bk=l.pages.map(function(p){return '<button class="bk" data-book="'+p+'"><img src="'+A+'img/book/'+("00"+p).slice(-3)+'.jpg" alt="Book page '+p+'" loading="lazy"><span>Page '+p+'</span></button>'}).join("");
  var ex=l.explain.map(function(e){return '<div class="exp"><h3>'+e.h+'</h3>'+ar(e.ha,"sm")+'<div>'+e.en+'</div>'+ar(e.ar)+'</div>'}).join("");
  var tx=l.texts.filter(function(t){return !t.hide}).map(textBlock).join("");
  var img=l.n===1?'<img src="'+SC+'stamps.jpg" alt="stamps" style="border-radius:14px;margin-top:14px;border:1px solid var(--bd)">':"";
  return '<div class="card">'+head("Lesson "+l.n+" · "+l.skill,l.title,"Book & explain","book-open",scn(l.scene==="stamps.jpg"?"heroA.jpg":l.scene))+'<div class="pb">'+ar(l.title_ar)+
   '<div class="cap">Learning outcomes</div>'+g+'<div class="cap" style="margin-top:18px">Book pages · tap to open</div><div class="bkrow">'+bk+'</div>'+img+'<div class="cap" style="margin-top:22px">Explanation</div>'+ex+tx+
   '<div class="bar2"><a class="btn s" href="#/lesson/'+l.n+'/sim">'+ic("message-circle",18)+' Next: role-play</a></div></div></div>';
}
function textBlock(t){
  var au=null,first=t.paras[0].replace(/<[^>]+>/g,"").slice(0,40);U.forEach(function(l){l.listen.tracks.forEach(function(k){if(k.text&&k.text.indexOf(first)===0)au=k.id})});
  return '<div class="text"><h3>'+ic("book-open-text",20)+' '+t.title+(au?pbtn(au):"")+'</h3>'+t.paras.map(function(p,i){return '<p>'+(t.num?'<span class="pn">'+(i+1)+'</span>':'')+p+'</p>'+ar(t.ar&&t.ar[i])}).join("")+'</div>';
}
var simState=null;
function pSim(l){var s=l.sim;return '<div class="card chat" id="chat">'+head(s.title,s.sub,"Simulation","users",scn(s.scene))+(s.ta?'<div style="padding:0 26px">'+ar(s.ta,"sm")+'</div>':'')+'<div class="ms" id="ms"></div><div class="rep" id="rep"></div></div>'}
function simStart(l){simState={l:l,i:0,score:0};var ms=$("#ms");if(!ms)return;ms.innerHTML="";simNode()}
function bubble(cls,who,txt,au,artx){var d=document.createElement("div");d.className="m "+cls;d.innerHTML='<small>'+who+(au?pbtn(au):"")+'</small>'+txt+(artx?ar(artx):"");$("#ms").appendChild(d);$("#ms").scrollTop=1e6;return d}
function fbline(ok,t){var d=document.createElement("div");d.className="fb"+(ok?"":" no");d.innerHTML=ic(ok?"circle-check":"lightbulb",18)+'<span>'+t+'</span>';$("#ms").appendChild(d);$("#ms").scrollTop=1e6}
function simNode(){
  var S=simState,s=S.l.sim,nd=s.nodes[S.i],rep=$("#rep");if(!rep)return;
  if(!nd){var bb=bubble("l",s.who,s.end,s.end_au);var b=bb.querySelector(".play");if(b)playAu(s.end_au,b);
    rep.innerHTML='<div class="done">'+ic("award",22)+' Role-play complete · '+S.score+' / '+s.nodes.length+' first-try answers</div><div class="bar2"><button class="btn s o" data-act="simre">'+ic("rotate-ccw",16)+' Play again</button><a class="btn s" href="#/lesson/'+S.l.n+'/ex">'+ic("pencil-line",16)+' Next: book exercises</a></div>';return}
  var t=document.createElement("div");t.className="typing";t.innerHTML="<i></i><i></i><i></i>";$("#ms").appendChild(t);$("#ms").scrollTop=1e6;
  rep.innerHTML="";S.tries=0;
  setTimeout(function(){if(!$("#ms"))return;t.remove();var b=bubble("l",s.who,nd.p,nd.au,nd.pa);var pb=b.querySelector(".play");if(pb)playAu(nd.au,pb);
    var ops=shuf(nd.o.map(function(o,k){return [o,k]}));
    rep.innerHTML='<h5>Choose or type your reply</h5><div class="opts">'+ops.map(function(x){return '<button class="o" data-so="'+x[1]+'">'+x[0][0]+'</button>'}).join("")+'</div><form class="inp" data-act="simtype"><input placeholder="Type your answer in English…" aria-label="Your answer"><button type="submit" aria-label="Send">'+ic("send",20)+'</button></form>';
  },650);
}
function simAnswer(k,typed){
  var S=simState,nd=S.l.sim.nodes[S.i];if(!nd)return;
  if(typed!=null){bubble("r","You",esc(typed));var t=norm(typed),hit=nd.kw.some(function(w){return t.indexOf(norm(w))>=0||(w.indexOf(",")>=0&&typed.toLowerCase().indexOf(w)>=0)});
    if(hit&&t.split(" ").length>=3){fbline(true,"Good answer: you used the key language. Model: “"+nd.o[0][0]+"”");if(!S.tries)S.score++;S.i++;$("#rep").innerHTML="";setTimeout(simNode,900)}
    else{S.tries++;fbline(false,"Try again with the key words ("+nd.kw.slice(0,2).join(", ")+") in a full sentence, or choose a reply.")}
    return}
  var o=nd.o[k];bubble("r","You",o[0]);
  if(o[1]){fbline(true,o[2]);if(!S.tries)S.score++;S.i++;$("#rep").innerHTML="";setTimeout(simNode,900)}
  else{S.tries++;fbline(false,o[2]);var b=$('#rep [data-so="'+k+'"]');if(b)b.classList.add("x")}
}
var exid=0;
function ops(opts,ans,col,keep){var o=opts.map(function(t,i){return [t,i]});if(!keep)o=shuf(o);var LT="ABCDEFG";
  return '<div class="ops'+(col?' col':'')+'" data-a="'+esc(ans)+'">'+o.map(function(x,i){return '<button data-v="'+esc(x[0])+'">'+(col?'<i>'+LT[i]+'</i>':'')+x[0]+'</button>'}).join("")+'</div>'}
function sel(opts,ans){return '<select class="q" data-a="'+esc(ans)+'"><option value="">…</option>'+shuf(opts).map(function(o){return '<option>'+esc(o)+'</option>'}).join("")+'</select>'}
function tin(acc,w){return '<input class="q" data-a="'+esc(acc.join("|"))+'" '+(w?'style="width:'+w+'"':'')+' autocomplete="off" spellcheck="false">'}
function audioRef(id){return id?'<div class="note" style="display:flex;gap:8px;align-items:center;margin-bottom:8px">'+ic("headphones",16)+' Listen first: <button class="btn s o" data-track="'+id+'" style="padding:4px 10px">'+ic("play",14)+' Play track</button></div>':""}
function rowB(inner){return '<div class="row" style="display:block">'+inner+'</div>'}
function exBody(e,l){
  var t=e.type;
  if(t==="open")return (e.img?'<img src="'+SC+e.img+'" style="border-radius:12px;margin-bottom:10px" alt="">':'')+e.items.map(function(it,i){var pic=e.pics&&e.pics[i]?'<div class="pics">'+e.pics[i].map(function(p){return sti(p)}).join("")+'</div>':'';return rowB('<div style="display:flex;gap:10px;align-items:center;margin-bottom:6px">'+pic+'<div class="tx">'+it+'</div></div><textarea rows="2" placeholder="Write your answer…"></textarea>'+(e.model?'<div class="model">Model answer: '+e.model[i]+'</div>':''))}).join("")+bar(false,!!e.model);
  if(t==="mcq")return audioRef(e.audio)+e.items.map(function(it){return rowB('<div class="tx" style="margin-bottom:8px">'+it[0]+'</div>'+ops(it[1],it[1][it[2]],true))}).join("")+bar(true);
  if(t==="choose")return e.items.map(function(it,i){return '<div class="row"><div class="tx">'+(i+1)+'. '+it[0].replace("___",'<b style="color:var(--m)">______</b>')+'</div>'+ops(it[1],it[1][it[2]])+'</div>'}).join("")+bar(true);
  if(t==="match"){var rights=e.pairs.map(function(p){return p[1]});return '<div class="'+(e.imgs?"matchimg":"")+'">'+e.pairs.map(function(p){var lt=p[0];if(e.imgs){var q=lt.split("|");lt='<div style="display:flex;gap:10px;align-items:center"><b>'+q[1]+'</b><img src="'+CR+q[0]+'" alt=""></div>'}return '<div class="row"><div class="tx">'+lt+'</div>'+sel(rights,p[1])+'</div>'}).join("")+'</div>'+bar(true)}
  if(t==="gap"||t==="bank")return '<div class="bank">'+shuf(e.bank).map(function(b){return '<span>'+b+'</span>'}).join("")+'</div>'+e.items.map(function(it,i){return '<div class="row gapl"><div class="tx">'+(t==="bank"?(i+1)+". ":"")+it[0].replace("___",sel(e.bank,it[1]))+'</div></div>'}).join("")+bar(true);
  if(t==="tf")return audioRef(e.audio)+e.items.map(function(it){return rowB('<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><div class="tx">'+it[0]+'</div>'+ops(e.labels,it[1],false,true)+'</div>'+(e.fix&&it[2]?'<input class="q fixin" placeholder="Correct the statement…" style="width:100%;margin-top:6px"><div class="fixl">'+it[2]+'</div>':''))}).join("")+bar(true);
  if(t==="type")return audioRef(e.audio)+e.items.map(function(it){return '<div class="row"><div class="tx">'+(it[0].indexOf("___")>=0?it[0].replace("___",tin(it[1])):it[0]+' '+tin(it[1]))+'</div>'+(e.sent?'<input class="q" placeholder="Your sentence…" style="flex:1 1 100%">':'')+'</div>'}).join("")+bar(true);
  if(t==="stars")return '<div class="forts">'+e.items.map(function(it){return '<div><img src="'+CR+it[1]+'" alt="">'+it[0]+'<div class="stars">'+[1,2,3,4,5].map(function(k){return '<button data-star="'+k+'" aria-label="'+k+' stars">'+ic("star",26)+'</button>'}).join("")+'</div></div>'}).join("")+'</div>';
  if(t==="table")return (e.note?'<div class="note">'+e.note+'</div>':'')+audioRef(e.audio)+'<div style="overflow-x:auto"><table class="tbl"><tr>'+e.cols.map(function(c){return '<th>'+c+'</th>'}).join("")+'</tr>'+e.rows.map(function(r,ri){return '<tr>'+r.map(function(c,ci){if(typeof c==="string")return '<td>'+(ri===e.given&&ci>0&&e.given!=null?'<i style="color:var(--m)">'+c+'</i>':c)+'</td>';return '<td><input class="q" data-a="'+esc(c.join("|"))+'" data-m="kw"></td>'}).join("")+'</tr>'}).join("")+'</table></div>'+bar(true);
  if(t==="highlight"){var tx=l.texts.filter(function(x){return x.id===e.text})[0].paras[0];var ss=tx.match(/[^.!?]+[.!?]/g);
    return '<div class="legend"><button class="TS sel" data-hl="TS">Topic Sentence (TS)</button><button class="SI" data-hl="SI">Supporting Ideas (SI)</button><button class="CS" data-hl="CS">Concluding Sentence (CS)</button></div><div class="note" style="margin-bottom:8px">Choose a colour, then tap each sentence.</div><div class="hlp text" style="margin-top:0">'+ss.map(function(s,i){return '<span class="sn" data-ans="'+(i===0?"TS":i===ss.length-1?"CS":"SI")+'">'+s.trim()+' </span>'}).join("")+'</div>'+bar(true)}
  if(t==="linkers")return '<div class="row">'+["a","b","c","d"].map(function(k){return k+') <input class="q lk" data-a="'+esc(e.accept.join("|"))+'" style="width:170px">'}).join(" ")+'</div>'+bar(true);
  if(t==="outline")return e.parts.map(function(p){return rowB('<b>'+p[0]+'</b> <span style="color:var(--g);font-size:14px;font-style:italic">'+p[1]+'</span><textarea rows="2" class="ol"></textarea>')}).join("")+'<div class="bar2"><button class="btn s" data-act="olbuild">'+ic("file-text",16)+' Build my paragraph</button><span class="score wc"></span></div><div class="gen"><b>Your paragraph</b><p class="gp" style="margin-top:6px"></p></div>';
  if(t==="bar"){var col=["#b91c1c","#15803d","#6d28d9","#0284c7","#1e3a8a"];return '<div class="lvl">'+e.levels.map(function(v,i){return '<div><h6 style="background:'+col[i]+'">'+v[0]+'</h6>'+v[1].map(function(x){return '<label><input type="checkbox"> '+x+'</label>'}).join("")+'</div>'}).join("")+'</div>'}
  if(t==="pick"){var words=e.text.split(/(\s+)/);return '<div class="text pick" style="margin-top:0"><b style="font-size:14px;color:var(--g)">Paragraph 4 · tap words to underline them</b><p>'+words.map(function(w){return /^\s+$/.test(w)?w:'<span class="w">'+w+'</span>'}).join("")+'</p></div>'+e.items.map(function(it){return '<div class="row"><div class="tx">'+it[0]+'</div>'+tin([it[1]],"180px")+'</div>'}).join("")+bar(true)}
  if(t==="profile")return '<div class="note">'+e.note+'</div><div style="overflow-x:auto;margin-top:10px"><table class="tbl prof"><tr><th>Part</th><th>What to say</th><th>Sentence starter · your words</th></tr>'+e.rows.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td><input class="q pf" value="'+esc(r[2])+'" style="width:100%"></td></tr>'}).join("")+'</table></div><div class="bar2"><button class="btn s" data-act="pfbuild">'+ic("file-text",16)+' Build my talk</button><button class="btn s o" data-act="timer" data-sec="60">'+ic("timer",16)+' 1-minute rehearsal</button><span class="timer" style="font-size:24px"></span></div><div class="gen"><b>My one-minute talk</b><p class="gp" style="margin-top:6px"></p></div>';
  if(t==="check")return e.items.map(function(x){return '<label class="row" style="cursor:pointer"><input type="checkbox" style="width:20px;height:20px"> '+x+'</label>'}).join("")+'<div class="bar2"><button class="btn s" data-act="timer" data-sec="'+(e.timer||60)+'">'+ic("timer",16)+' Start 1-minute timer</button><span class="timer"></span></div>';
  if(t==="robot")return '<div class="robotc"><img src="'+CR+'robotbook.jpg" style="border-radius:50%" alt=""><div>'+e.fields.map(function(f){return rowB('<div class="tx" style="font-size:15px">'+f[0]+'</div><input class="q rb" data-f="'+f[1]+'" style="width:100%">')}).join("")+'</div></div><div class="bar2"><button class="btn s" data-act="rbbuild">'+ic("sparkles",16)+' Create robot card</button></div><div class="gen"><b>Robotic Cultural Ambassador</b><p class="gp" style="margin-top:6px"></p></div>';
  if(t==="sadu"){var cells="";for(var i=0;i<96;i++)cells+='<i></i>';return '<div class="note" style="margin-bottom:10px">1. Draw your Sadu pattern inside the box: pick a colour, then tap or drag on the grid.</div><div class="sadu"><div><div class="pal"><button class="sel" style="background:#9b1c1c" data-col="#9b1c1c" aria-label="red"></button><button style="background:#111827" data-col="#111827" aria-label="black"></button><button style="background:#fff" data-col="#ffffff" aria-label="white"></button><button style="background:#c2410c" data-col="#c2410c" aria-label="orange"></button></div><div class="sgrid">'+cells+'</div><button class="btn s o" data-act="sclear" style="margin-top:8px">'+ic("eraser",16)+' Clear</button></div><div>'+rowB('<b>2. Give your design a name.</b><input class="q" style="width:100%" placeholder="e.g. Desert Water Bag">')+'<div style="margin-top:6px"><b>3. Complete the following:</b></div>'+e.items.map(function(x){return rowB('<div class="tx">'+x+'</div><textarea rows="2"></textarea>')}).join("")+'</div></div>'}
  if(t==="app")return '<div class="note">'+e.note+'</div>'+rowB('<b>Cultural value</b> <select class="q apv"><option>Kindness</option><option>Unity</option><option>Wisdom</option><option>Appreciation</option><option>Innovation</option><option>Tradition</option></select>')+rowB('<b>App name</b><input class="q apn" style="width:100%">')+rowB('<b>Users</b><input class="q apu" style="width:100%" placeholder="students, families, walkers…">')+rowB('<b>How it helps Kuwaiti culture</b><textarea class="aph" rows="2"></textarea>')+'<div class="bar2"><button class="btn s" data-act="apbuild">'+ic("sparkles",16)+' Make my pitch</button><a class="btn s o" href="#/lesson/10/sim">'+ic("users",16)+' Practise the role-play</a></div><div class="gen"><b>My app pitch</b><p class="gp" style="margin-top:6px"></p></div>';
  if(t==="vote")return rowB('<b>Class app ideas</b> (one per line)<textarea class="vt" rows="3" placeholder="Kindness Tracker&#10;Digital Sadu Designer&#10;TogetherHub"></textarea>')+'<div class="bar2"><button class="btn s" data-act="vtbuild">'+ic("vote",16)+' Make voting cards</button></div><div class="vbox"></div><div class="cap" style="margin-top:12px">Success Criteria</div>'+e.items.map(function(x){return '<label class="row"><input type="checkbox"> '+x+'</label>'}).join("");
  if(t==="read")return textBlock(l.texts.filter(function(x){return x.id===e.text})[0]);
  if(t==="raft")return '<div style="overflow-x:auto"><table class="tbl"><tr><th></th><th>Role</th><th>Audience</th><th>Format</th><th>Topic</th></tr>'+e.rows.map(function(r,i){return '<tr><td><input type="radio" name="raft'+exid+'" '+(i===1?"checked":"")+'></td>'+r.map(function(c){return '<td>'+c+'</td>'}).join("")+'</tr>'}).join("")+'</table></div>'+[["Introduction (hook + main idea)",3],["Body paragraph 1 (reason + example)",3],["Body paragraph 2 (reason + example)",3],["Conclusion",2]].map(function(p){return rowB('<b>'+p[0]+'</b><textarea rows="'+p[1]+'" class="rf"></textarea>')}).join("")+'<div class="bar2"><span class="score wc">0 words</span></div>';
  if(t==="sort")return '<div class="bins" style="grid-template-columns:1fr 1fr">'+e.groups.map(function(g){return '<div class="bin" data-g="'+esc(g)+'"><h5>'+g+'</h5></div>'}).join("")+'</div><div class="chipz sorti">'+shuf(e.items).map(function(it){return '<div class="chip" data-g="'+esc(it[1])+'">'+it[0]+'</div>'}).join("")+'</div>'+bar(true);
  if(t==="story")return '<div class="note">Example: '+e.example+'</div><textarea class="sty" rows="5" placeholder="Write your story…"></textarea><div class="bar2"><button class="btn s" data-act="stycheck">'+ic("list-checks",16)+' Check my story</button></div><div class="gen"></div>';
  if(t==="write")return (e.items?e.items.map(function(x){return '<div class="tx" style="margin-top:6px">'+x+'</div>'}).join(""):"")+'<textarea rows="'+(e.lines+1)+'"></textarea><div class="model">Model answer: '+e.model+'</div>'+bar(false,true);
  return "";
}
function bar(chk,model){return '<div class="bar2">'+(chk?'<button class="btn s" data-act="check">'+ic("check",16,2.4)+' Check</button><button class="btn s o" data-act="show">'+ic("eye",16)+' Show answers</button>':'')+(model?'<button class="btn s o" data-act="model">'+ic("lightbulb",16)+' Model answer</button>':'')+'<button class="btn s o" data-act="reset" title="Try again" aria-label="Try again">'+ic("rotate-ccw",16)+'</button><span class="score"></span></div>'}
function exCard(e,l){exid++;return '<div class="ex" data-ex="'+exid+'">'+(e.sec?'<div class="secl">'+e.sec+'</div>':'')+'<h3>'+e.h+'</h3>'+(e.ha?ar(e.ha,"h"):"")+(e.note&&["profile","app","table"].indexOf(e.type)<0?'<div class="note">'+e.note+'</div>':'')+'<div class="body">'+exBody(e,l)+'</div></div>'}
function pEx(l){return '<div class="card">'+head("Book exercises · Lesson "+l.n,"Same headings as the book · options are shuffled each time","Practice","pencil-line")+'<div class="pb exs">'+l.ex.map(function(e){return exCard(e,l)}).join("")+'<div class="bar2"><a class="btn s" href="#/lesson/'+l.n+'/listen">'+ic("headphones",16)+' Next: listening</a></div></div></div>'}
function checkEx(box,show){
  var ok=0,tot=0;
  $$("select.q[data-a]",box).forEach(function(s){tot++;if(show)s.value=s.getAttribute("data-a");var g=s.value===s.getAttribute("data-a");s.classList.toggle("ok",g);s.classList.toggle("no",!g);if(g)ok++});
  $$(".ops[data-a]",box).forEach(function(o){tot++;var a=o.getAttribute("data-a");if(show){$$("button",o).forEach(function(b){b.classList.toggle("sel",b.getAttribute("data-v")===a)})}var s=$("button.sel",o);var g=!!(s&&s.getAttribute("data-v")===a);o.classList.toggle("ok",g);o.classList.toggle("no",!g);if(g)ok++});
  var used={},lki=0;
  $$("input.q[data-a]",box).forEach(function(i){tot++;var acc=i.getAttribute("data-a").split("|"),g;
    if(show&&i.classList.contains("lk")){i.value=["In addition","For example","Therefore","Another way"][lki++%4]}
    if(show&&!i.value)i.value=acc[0]==="*"?"(your idea)":acc[0];var v=norm(i.value);
    if(i.getAttribute("data-m")==="kw")g=acc[0]==="*"?v.length>2:acc.some(function(a){return v.indexOf(norm(a))>=0});
    else if(i.classList.contains("lk")){g=acc.some(function(a){return v===norm(a)})&&!used[v];if(g)used[v]=1}
    else g=acc.some(function(a){return v===norm(a)});
    i.classList.toggle("ok",g);i.classList.toggle("no",!g);if(g)ok++});
  $$(".hlp .sn",box).forEach(function(s){tot++;var a=s.getAttribute("data-ans");if(show){s.className="sn "+a}var g=s.classList.contains(a);s.classList.toggle("bad",!g);if(g)ok++});
  var chips=$$(".chip[data-g]",box);
  if(chips.length){if(show)chips.forEach(function(c){$('.bin[data-g="'+c.getAttribute("data-g")+'"]',box).appendChild(c);c.classList.remove("lift")});
    chips.forEach(function(c){tot++;var b=c.parentNode;if(!b.classList.contains("bin")){c.classList.remove("ok","no");return}var g=c.getAttribute("data-g")===b.getAttribute("data-g");c.classList.toggle("ok",g);c.classList.toggle("no",!g);if(g)ok++})}
  $$(".fixl",box).forEach(function(f){if(show||f.previousElementSibling.value)f.classList.add("on")});
  var sc=$(".score",box);if(sc&&tot)sc.textContent=ok+" / "+tot+(ok===tot?"  · Excellent!":"");
}
function pListen(l){
  var tr=l.listen.tracks.map(function(t,i){return '<div class="player" data-pid="'+t.id+'"><div class="tp"><div class="cov2">'+sti(["headphones","mic","book","loom"][i%4])+'</div><div><b>Track '+(i+1)+' · '+t.title+'</b><span>'+(t.official?'Official audio · track '+t.official+(t.wb?' · Workbook page '+t.wb:' · Student’s Book'):'Lesson '+l.n+' · recorded English audio')+' · works offline</span></div></div><div class="pbar"><i></i></div><div class="ptm"><span class="cur">0:00</span><span class="dur">–</span></div><div class="pctl"><button data-act="back" aria-label="Back 5 seconds">'+ic("rotate-ccw",22)+'</button><button class="pp" data-act="pp" aria-label="Play">'+ic("play",24)+'</button><button data-act="fwd" aria-label="Forward 5 seconds">'+ic("rotate-cw",22)+'</button><button class="sp" data-act="slow">0.8×</button><button class="sp" data-act="trs">Transcript</button></div>'+(t.note?'<div class="pnote">'+ic("circle-help",16)+'<span>'+t.note+'</span></div>':'')+'<div class="trs">'+esc(t.text)+'</div></div>'}).join("");
  return '<div class="card">'+head("Listening · Lesson "+l.n,"Pre-recorded English audio","Listening","headphones")+'<div class="pb exs">'+tr+exCard(l.listen.task,l)+(l.listen.more||[]).map(function(e){return exCard(e,l)}).join("")+'<div class="bar2"><a class="btn s" href="#/lesson/'+l.n+'/games">'+ic("gamepad-2",16)+' Next: games</a></div></div></div>';
}
var lp=new Audio(),lpEl=null;
function fmt(s){s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+":"+("0"+s%60).slice(-2)}
function lpBind(el){if(lpEl!==el){if(lpEl)lpReset(lpEl);lpEl=el;lp.src=AU+el.getAttribute("data-pid")+".mp3";lp.playbackRate=$(".sp.on[data-act=slow]",el)?0.8:1}}
function lpReset(el){var p=$(".pp",el);if(p)p.innerHTML=ic("play",24)}
lp.addEventListener("timeupdate",function(){if(!lpEl||!document.body.contains(lpEl))return;$(".pbar i",lpEl).style.width=(lp.currentTime/(lp.duration||1)*100)+"%";$(".cur",lpEl).textContent=fmt(lp.currentTime);if(lp.duration)$(".dur",lpEl).textContent=fmt(lp.duration)});
lp.addEventListener("loadedmetadata",function(){if(lpEl)$(".dur",lpEl).textContent=fmt(lp.duration)});
lp.addEventListener("ended",function(){if(lpEl)lpReset(lpEl)});
function playTrack(id){var el=$('.player[data-pid="'+id+'"]');if(el){lpBind(el);lp.currentTime=0;lp.play();$(".pp",el).innerHTML=ic("pause",24)}else{lpEl=null;lp.src=AU+id+".mp3";lp.play()}}
var GAMES=[["memory","Memory Game","Pictures and meanings","vase"],["match","Matching Race","Pairs against the clock","camel"],["dd","Drag & Drop","Picture cards into gaps","stamp"],["quiz","Quiz Challenge","Teams · 8 questions","trophy"],["sort","Sorting","Drop each card in its group","mosque"],["search","Word Search","Find the new words","loom"],["listen","Listen & Pick","Hear a word, tap its picture","headphones"],["mixed","Mixed Challenge","All lessons · 10 questions","compass"]];
function pGames(l){return '<div class="card">'+head("Games · Lesson "+l.n,"Illustrated games with the words and grammar of this lesson","Games","gamepad-2")+'<div class="pb"><div class="pg" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-top:0;gap:12px">'+GAMES.slice(0,7).map(function(g){return '<a class="gi" style="border:1px solid var(--bd)" href="#/games/'+g[0]+'/'+l.n+'"><i>'+sti(g[3])+'</i><div><b>'+g[1]+'</b><span>'+g[2]+'</span></div>'+ic("chevron-right",18)+'</a>'}).join("")+'<a class="gi" style="border:1px solid var(--bd)" href="#/games/mixed/all"><i>'+sti("compass")+'</i><div><b>Mixed Challenge</b><span>All lessons · 10 questions</span></div>'+ic("chevron-right",18)+'</a></div><div class="bar2"><a class="btn s" href="#/lesson/'+l.n+'/ws">'+ic("printer",16)+' Next: worksheet</a></div></div></div>'}
function gamesPage(type,ln){
  if(!GAMES.some(function(g){return g[0]===type}))type="quiz";
  var all=ln==="all"||type==="mixed";ln=all?"all":Math.min(11,Math.max(1,parseInt(ln,10)||1));
  var hub=GAMES.map(function(g){return '<a class="gi '+(g[0]===type?"on":"")+'" href="#/games/'+g[0]+'/'+(g[0]==="mixed"?"all":(ln==="all"?1:ln))+'"><i>'+sti(g[3])+'</i><div><b>'+g[1]+'</b><span>'+g[2]+'</span></div>'+ic("chevron-right",18)+'</a>'}).join("");
  var chips=type==="mixed"?"":'<div class="lchips">'+U.map(function(l){return '<a href="#/games/'+type+'/'+l.n+'"><button class="'+(l.n===ln?"on":"")+'">L'+l.n+'</button></a>'}).join("")+(type==="quiz"?'<a href="#/games/quiz/all"><button class="'+(all?"on":"")+'">All lessons</button></a>':'')+'</div>';
  var g=GAMES.filter(function(x){return x[0]===type})[0];var l=all?L(9):L(ln);
  var ban='<div class="gban" style="background-image:linear-gradient(90deg,#fff 0,rgba(255,255,255,.93) 38%,rgba(255,255,255,0) 72%),url('+scn(l.scene==="stamps.jpg"?"heroA.jpg":l.scene)+')"><div><h2>'+g[1]+(all?' · All lessons':' · Lesson '+ln)+'</h2><p>'+(all?"Unit 3 · Exploring Heritage":l.title)+'</p></div></div>';
  return nav('<span class="hm">Unit 3</span>',"games")+'<div class="gwrap"><div class="card hub"><h4>Games hub · 8 games</h4><div class="gl">'+hub+'</div></div><div class="card stage">'+ban+chips+'<div id="game"></div></div></div>'+foot();
}
var G={};
function stickerFor(l,word){var w=norm(word);for(var i=0;i<l.vocab.length;i++){var v=norm(l.vocab[i].w.split("→")[0]);if(v&&(w.indexOf(v)>=0||v.indexOf(w)>=0))return l.vocab[i].st}var h=0;for(var k=0;k<w.length;k++)h=(h*31+w.charCodeAt(k))%997;return STICK[h%STICK.length]}
function runGame(type,ln){
  var box=$("#game");if(!box)return;clearInterval(G.t);G={};
  if(type==="mixed")ln="all";var l=ln==="all"?null:L(Math.min(11,Math.max(1,parseInt(ln,10)||1)));
  if(type==="quiz"||type==="mixed"){var qs=[];if(l)qs=l.games.quiz.map(function(q){return [q,l]});else U.forEach(function(x){x.games.quiz.forEach(function(q){qs.push([q,x])})});qs=shuf(qs).slice(0,l?8:10);quizRun(box,qs)}
  else{if(!l)l=L(1);({memory:memRun,match:matchRun,dd:ddRun,sort:sortRun,search:searchRun,listen:lpickRun})[type](box,l)}
}
function winBox(t,s){return '<div class="win">'+sti("trophy")+'<h3>'+t+'</h3><p style="color:var(--g);margin:6px 0 16px">'+s+'</p><button class="btn" data-act="again">'+ic("rotate-ccw",18)+' Play again</button></div>'}
function quizRun(box,qs){
  G={qs:qs,i:0,teams:[0,0,0],turn:0,lock:false};
  function draw(){var q=G.qs[G.i];if(!q){var mx=Math.max.apply(null,G.teams),w=G.teams.indexOf(mx);box.innerHTML=winBox(G.teams.filter(function(x){return x===mx}).length>1?"It’s a draw!":"Team "+"ABC"[w]+" wins!","Team A "+G.teams[0]+" · Team B "+G.teams[1]+" · Team C "+G.teams[2]);return}
    var Q=q[0],ll=q[1],opts=shuf(Q[1].map(function(o,k){return [o,k]}));G.lock=false;G.left=20;
    box.innerHTML='<div class="ghd"><span>Question <b>'+(G.i+1)+'</b> of '+G.qs.length+'</span><div class="dots">'+G.qs.map(function(_,k){return '<i class="'+(k<=G.i?"d":"")+'"></i>'}).join("")+'</div><span class="tm">'+ic("timer",20)+' <span id="qt">0:20</span></span></div><div class="tbar"><i id="qb" style="width:100%"></i></div>'+
    '<div class="qbox"><div class="qpic">'+sti(Q[2])+'</div><div><div class="qtag">Lesson '+ll.n+' · '+ll.skill+' · Team '+"ABC"[G.turn]+'’s turn</div><div class="qtext">'+Q[0].replace("___",'<span style="display:inline-block;min-width:110px;border-bottom:2.5px dotted var(--m)">&nbsp;</span>')+'</div></div></div>'+
    '<div class="qops">'+opts.map(function(o,k){return '<button class="qop" data-qo="'+o[1]+'"><i>'+"ABCD"[k]+'</i>'+o[0]+'</button>'}).join("")+'</div><div id="qfb"></div><div class="teams">'+[0,1,2].map(function(k){return '<div class="'+(k===G.turn?"on":"")+'">Team '+"ABC"[k]+'<b>'+G.teams[k]+'</b></div>'}).join("")+'</div>';
    clearInterval(G.t);G.t=setInterval(function(){G.left-=.25;var e=$("#qb");if(!e){clearInterval(G.t);return}e.style.width=Math.max(0,G.left/20*100)+"%";$("#qt").textContent="0:"+("0"+Math.max(0,Math.ceil(G.left))).slice(-2);if(G.left<=0){clearInterval(G.t);answer(-1)}},250)}
  function answer(k){if(G.lock)return;G.lock=true;clearInterval(G.t);var Q=G.qs[G.i][0],ok=k===0;
    $$(".qop",box).forEach(function(b){var v=+b.getAttribute("data-qo");if(v===0){b.classList.add("ok");b.querySelector("i").innerHTML=ic("check",16,3)}else if(v===k)b.classList.add("no");else b.classList.add("dim")});
    if(ok)G.teams[G.turn]+=10;
    $("#qfb").innerHTML='<div class="gfb '+(ok?"":"no")+'">'+ic(ok?"circle-check":"circle-x",20)+'<span>'+(ok?"Correct! ":k<0?"Time is up. ":"Not this time. ")+Q[3]+'</span><button class="btn s" style="margin-left:auto" data-act="qnext">Next '+ic("arrow-right",16)+'</button></div>';
    $$(".teams div",box).forEach(function(d,j){d.querySelector("b").textContent=G.teams[j]})}
  G.answer=answer;G.next=function(){G.i++;G.turn=(G.turn+1)%3;draw()};draw();
}
function memRun(box,l){
  var pairs=l.vocab.slice(0,6).map(function(v,i){return {w:v.w,st:v.st,d:v.d,i:i}});
  if(pairs.length<6)l.games.match.slice(0,6-pairs.length).forEach(function(m){pairs.push({w:m[0],st:stickerFor(l,m[0]),d:m[1],i:pairs.length})});
  var cards=[];pairs.forEach(function(p){cards.push({k:p.i,f:sti(p.st)+'<b>'+p.w+'</b>'});cards.push({k:p.i,f:'<span'+(/[\u0600-\u06FF]/.test(p.d)?' dir="rtl" style="font-family:Tajawal;font-size:18px"':'')+'>'+p.d+'</span>'})});cards=shuf(cards);
  G={open:[],found:0,moves:0,sec:0,cards:cards,n:pairs.length};
  box.innerHTML='<div class="ghd"><span>Pairs <b id="mf">0</b> / '+pairs.length+'</span><span>Moves <b id="mm">0</b></span><span class="tm">'+ic("timer",20)+' <span id="ms2">0:00</span></span></div><div class="mgrid">'+cards.map(function(c,i){return '<button class="mc back" data-mc="'+i+'" data-k="'+c.k+'" aria-label="card">'+sti("sadu")+'</button>'}).join("")+'</div><div class="gfb" style="margin-top:16px">'+ic("lightbulb",18)+' Turn over two cards: find the picture word and its meaning.</div>';
  G.t=setInterval(function(){G.sec++;var e=$("#ms2");if(e)e.textContent=fmt(G.sec);else clearInterval(G.t)},1000);
}
function memFlip(b){if(G.busy||!b.classList.contains("back"))return;var c=G.cards[+b.getAttribute("data-mc")];b.classList.remove("back");b.classList.add("up");b.innerHTML=c.f;G.open.push(b);
  if(G.open.length===2){G.moves++;$("#mm").textContent=G.moves;var a=G.open[0],d=G.open[1];
    if(a.getAttribute("data-k")===d.getAttribute("data-k")){a.className="mc ok";d.className="mc ok";G.open=[];G.found++;$("#mf").textContent=G.found;if(G.found===G.n){clearInterval(G.t);setTimeout(function(){$("#game").insertAdjacentHTML("afterbegin",winBox("All pairs found!",G.moves+" moves · "+fmt(G.sec)))},500)}}
    else{G.busy=true;setTimeout(function(){[a,d].forEach(function(x){x.className="mc back";x.innerHTML=sti("sadu")});G.open=[];G.busy=false},1100)}}}
function matchRun(box,l){var P=l.games.match.slice(0,6);G={sel:null,found:0,sec:0,n:P.length};
  var left=shuf(P.map(function(p,i){return [p[0],i]})),right=shuf(P.map(function(p,i){return [p[1],i]}));
  box.innerHTML='<div class="ghd"><span>Matched <b id="mf">0</b> / '+P.length+'</span><span class="tm">'+ic("timer",20)+' <span id="ms2">0:00</span></span></div><div class="mr">'+left.map(function(x,k){var rtl=/[\u0600-\u06FF]/.test(right[k][0]);return '<button data-ml="'+x[1]+'">'+sti(stickerFor(l,x[0]))+x[0]+'</button><button data-mr="'+right[k][1]+'"'+(rtl?' dir="rtl" style="font-family:Tajawal;font-size:19px"':'')+'>'+right[k][0]+'</button>'}).join("")+'</div><div class="gfb" style="margin-top:16px">'+ic("lightbulb",18)+' Tap a word on the left, then its partner on the right. Race the clock!</div>';
  G.t=setInterval(function(){G.sec++;var e=$("#ms2");if(e)e.textContent=fmt(G.sec);else clearInterval(G.t)},1000)}
function matchTap(b){if(b.classList.contains("ok"))return;if(b.hasAttribute("data-ml")){$$("[data-ml].sel").forEach(function(x){x.classList.remove("sel")});b.classList.add("sel");G.sel=b;return}
  if(!G.sel)return;var ok=G.sel.getAttribute("data-ml")===b.getAttribute("data-mr");
  if(ok){G.sel.className="ok";b.className="ok";G.sel=null;G.found++;$("#mf").textContent=G.found;if(G.found===G.n){clearInterval(G.t);$("#game").insertAdjacentHTML("afterbegin",winBox("Race complete!","Time: "+fmt(G.sec)))}}
  else{b.classList.add("no");setTimeout(function(){b.classList.remove("no")},600)}}
function ddRun(box,l){var D=l.games.dd;
  box.innerHTML='<div class="ghd"><span>Drag each picture card into its sentence · or tap a card, then tap a gap.</span></div><div class="ddr">'+D.map(function(d,i){return '<div class="dds">'+(i+1)+'. '+d[0].replace("___",'<span class="slot" data-ans="'+esc(d[1])+'">drop here</span>')+'</div>'}).join("")+'</div><div class="chipz ddc">'+shuf(D.map(function(d){return d[1]})).map(function(w){return '<div class="chip" data-w="'+esc(w)+'">'+sti(stickerFor(l,w))+w+'</div>'}).join("")+'</div><div class="bar2"><button class="btn s" data-act="ddcheck">'+ic("check",16,2.4)+' Check</button><button class="btn s o" data-act="again">'+ic("rotate-ccw",16)+' Restart</button><span class="score"></span></div>'}
function dropChip(chip,target){
  if(target.classList.contains("slot")){if(target.getAttribute("data-w")){var old=$('.ddc .chip[data-w="'+target.getAttribute("data-w")+'"].used');if(old)old.classList.remove("used")}
    target.setAttribute("data-w",chip.getAttribute("data-w"));target.className="slot f";target.innerHTML=chip.innerHTML;chip.classList.add("used");chip.classList.remove("lift")}
  else if(target.classList.contains("bin")){target.appendChild(chip);chip.classList.remove("lift","ok","no")}
}
function sortRun(box,l){var S=l.games.sort;box.innerHTML='<div class="ghd"><span><b>'+S.t+'</b> &nbsp;Drag or tap each card into a group.</span></div><div class="bins" style="grid-template-columns:repeat('+S.groups.length+',minmax(0,1fr))">'+S.groups.map(function(g){return '<div class="bin" data-g="'+esc(g)+'"><h5>'+g+'</h5></div>'}).join("")+'</div><div class="chipz sorti">'+shuf(S.items).map(function(it){return '<div class="chip" data-g="'+esc(it[1])+'">'+sti(stickerFor(l,it[0]))+it[0]+'</div>'}).join("")+'</div><div class="bar2"><button class="btn s" data-act="check">'+ic("check",16,2.4)+' Check</button><button class="btn s o" data-act="again">'+ic("rotate-ccw",16)+' Restart</button><span class="score"></span></div>'}
function searchRun(box,l){
  var words=[],src=l.vocab.map(function(v){return v.w.split("→").pop()}).concat(l.games.dd.map(function(d){return d[1]}));
  src.forEach(function(s){var w=s.replace(/^(was|were) /,"").replace(/[^A-Za-z]/g,"").toUpperCase();if(w.length>=3&&w.length<=10&&words.indexOf(w)<0)words.push(w)});
  words=words.slice(0,6);var N=10,grid=[],place=[],r,c,k;for(r=0;r<N;r++){grid.push([]);for(c=0;c<N;c++)grid[r].push("")}
  var dirs=[[0,1],[1,0],[1,1]];
  words.forEach(function(w){for(var t=0;t<300;t++){var d=dirs[Math.floor(Math.random()*3)];var r0=Math.floor(Math.random()*(N-(d[0]?w.length-1:0))),c0=Math.floor(Math.random()*(N-(d[1]?w.length-1:0)));var okp=true;for(k=0;k<w.length;k++){var ch=grid[r0+d[0]*k][c0+d[1]*k];if(ch&&ch!==w[k]){okp=false;break}}if(okp){for(k=0;k<w.length;k++)grid[r0+d[0]*k][c0+d[1]*k]=w[k];place.push(w);break}}});
  var AB="ABCDEFGHIKLMNOPRSTUWY";for(r=0;r<N;r++)for(c=0;c<N;c++)if(!grid[r][c])grid[r][c]=AB[Math.floor(Math.random()*AB.length)];
  G={words:place,found:[],a:null,grid:grid};
  box.innerHTML='<div class="ghd"><span>Tap the first letter, then the last letter of a word.</span><span>Found <b id="mf">0</b> / '+place.length+'</span></div><div style="display:flex;gap:30px;flex-wrap:wrap;align-items:flex-start"><div class="ws" style="grid-template-columns:repeat('+N+',auto)">'+grid.map(function(row,r){return row.map(function(ch,c){return '<i data-r="'+r+'" data-c="'+c+'">'+ch+'</i>'}).join("")}).join("")+'</div><div class="wsl">'+place.map(function(w){return '<span data-ww="'+w+'">'+sti(stickerFor(l,w.toLowerCase()))+w.toLowerCase()+'</span>'}).join("")+'</div></div>';
}
function wsTap(cell){var r=+cell.getAttribute("data-r"),c=+cell.getAttribute("data-c");if(!G.a){G.a=[r,c];cell.classList.add("s");return}
  var a=G.a;G.a=null;$$(".ws i.s").forEach(function(x){x.classList.remove("s")});if(!(r===a[0]||c===a[1]||Math.abs(r-a[0])===Math.abs(c-a[1])))return;
  var dr=Math.sign(r-a[0]),dc=Math.sign(c-a[1]),len=Math.max(Math.abs(r-a[0]),Math.abs(c-a[1]))+1,s="",cells=[];
  for(var k=0;k<len;k++){var rr=a[0]+dr*k,cc=a[1]+dc*k;s+=G.grid[rr][cc];cells.push($('.ws i[data-r="'+rr+'"][data-c="'+cc+'"]'))}
  var rs=s.split("").reverse().join(""),w=G.words.indexOf(s)>=0?s:G.words.indexOf(rs)>=0?rs:null;
  if(w&&G.found.indexOf(w)<0){G.found.push(w);cells.forEach(function(x){x.classList.add("f")});$('[data-ww="'+w+'"]').classList.add("f");$("#mf").textContent=G.found.length;if(G.found.length===G.words.length)$("#game").insertAdjacentHTML("afterbegin",winBox("All words found!","Great eyes!"))}}
function lpickRun(box,l){G={i:0,ok:0,order:shuf(l.vocab),l:l};lpDraw(box)}
function lpDraw(box){var l=G.l,v=G.order[G.i];if(!v){box.innerHTML=winBox("Well done!",G.ok+" / "+G.order.length+" correct");return}
  var opts=shuf([v].concat(shuf(l.vocab.filter(function(x){return x!==v})).slice(0,3)));
  box.innerHTML='<div class="ghd"><span>Word <b>'+(G.i+1)+'</b> of '+G.order.length+'</span><span>Score <b>'+G.ok+'</b></span></div><div style="text-align:center;margin:10px 0 20px"><button class="btn" data-au2="'+v.au+'">'+ic("volume-2",22)+' Listen again</button></div><div class="lpick">'+opts.map(function(o){return '<button data-lp="'+(o===v?1:0)+'">'+sti(o.st)+o.w+'</button>'}).join("")+'</div>';
  setTimeout(function(){playAu(v.au,null)},300)}
function wsHead(l,live){return '<div class="shh"><img src="'+A+'img/logo.png" alt=""><div><b>Worksheet · '+l.ws.title+'</b><span>Origin to Outlook · Grade 10 · Unit 3 Exploring Heritage · Lesson '+l.n+'</span></div></div><div class="fields">'+(live?'<label>Name: <input></label><label>Class: <input></label><label>Date: <input></label>':'<label>Name: <span></span></label><label>Class: <span></span></label><label>Date: <span></span></label>')+'</div>'}
function pWs(l){return '<div class="card">'+head("Worksheet · Lesson "+l.n,"Solve it on screen, or print 2 copies on one A4 page","Worksheet","printer")+'<div class="pb"><div class="bar2" style="margin:0 0 16px"><button class="btn s" data-act="print">'+ic("printer",16)+' Print (2 copies on A4)</button></div><div class="sheet exs">'+wsHead(l,true)+l.ws.sections.map(function(e){return exCard(e,l)}).join("")+'<div style="font-size:13px;color:var(--g);text-align:right">'+CREDIT+'</div></div></div></div>'}
function dl(w){return "<span style='display:inline-block;width:"+w+";border-bottom:1px dotted #555'></span>"}
function printCopy(l){
  var secs=l.ws.sections.map(function(e){var b="";
    if(e.type==="choose")b=e.items.map(function(it,i){return '<div class="it">'+(i+1)+'. '+it[0].replace("___",dl("22mm"))+' &nbsp;<b>('+it[1].join(" / ")+')</b></div>'}).join("");
    else if(e.type==="tf")b=e.items.map(function(it,i){return '<div class="it"><span style="flex:1">'+(i+1)+'. '+it[0]+'</span>'+(e.labels.length<=3?e.labels.map(function(x){return x+'<span class="bx"></span>'}).join(" "):dl("32mm"))+'</div>'}).join("")+(e.labels.length>3?'<div style="font-size:8.2pt;color:#555">('+e.labels.join(" / ")+')</div>':'');
    else if(e.type==="bank")b='<div class="bank2">'+e.bank.join(" &nbsp;·&nbsp; ")+'</div>'+e.items.map(function(it,i){return '<div class="it">'+(i+1)+'. '+it[0].replace("___",dl("26mm"))+'</div>'}).join("");
    else if(e.type==="match"){var rs=shuf(e.pairs.map(function(p){return p[1]}));b='<div class="two">'+e.pairs.map(function(p,i){return '<div class="it">'+(i+1)+'. '+p[0]+'</div><div class="it">'+"abcdef"[i]+') '+rs[i]+' <span class="bx"></span></div>'}).join("")+'</div>'}
    else if(e.type==="type")b='<div class="two">'+e.items.map(function(it,i){return '<div class="it">'+(i+1)+'. '+(it[0].indexOf("___")>=0?it[0].replace("___",dl("22mm")):it[0]+' '+dl("26mm"))+'</div>'}).join("")+'</div>';
    else if(e.type==="write"){b=(e.items||[]).map(function(x){return '<div class="it">'+x+'</div>'}).join("");for(var k=0;k<Math.max(e.lines,5);k++)b+='<div class="wl"></div>'}
    return '<div class="ps">'+(e.sec?'<div class="sl">'+e.sec+'</div>':'')+'<h4>'+e.h+'</h4>'+b+'</div>'}).join("");
  return '<div class="pcopy">'+wsHead(l,false)+secs+'<div class="pf">Prepared by: Buruj M. Shuaib — مديرة المدرسة: أ. شريفة الصقر</div></div>';
}
function fillPrint(l){$("#printArea").innerHTML=printCopy(l)+'<div class="cut">'+ic("scissors",16)+'</div>'+printCopy(l)}
function doPrint(l){fillPrint(l);setTimeout(function(){window.print()},150)}
window.__fillPrint=function(n){fillPrint(L(n))};
var ALLP=[51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,113,114,115,116,117,118,119,120,121,122,123];
function viewer(p){var z=1;var m=document.createElement("div");m.className="modal";
  function draw(){m.innerHTML='<div class="viewer"><div class="vh"><b>Book page '+p+'</b><button data-v="prev" aria-label="Previous page">'+ic("chevron-left",20)+'</button><button data-v="next" aria-label="Next page">'+ic("chevron-right",20)+'</button><button data-v="in" aria-label="Zoom in">'+ic("zoom-in",20)+'</button><button data-v="out" aria-label="Zoom out">'+ic("zoom-out",20)+'</button><button data-v="x" aria-label="Close">'+ic("x",20)+'</button></div><div class="vb"><img src="'+A+'img/book/'+("00"+p).slice(-3)+'.jpg" style="width:'+Math.round(z*100)+'%" alt="page '+p+'"></div></div>'}
  draw();m.addEventListener("click",function(e){e.stopPropagation();var b=e.target.closest("[data-v]");if(e.target===m||(b&&b.getAttribute("data-v")==="x")){m.remove();return}if(!b)return;var v=b.getAttribute("data-v"),i=ALLP.indexOf(p);
    if(v==="prev"&&i>0)p=ALLP[i-1];if(v==="next"&&i<ALLP.length-1)p=ALLP[i+1];if(v==="in")z=Math.min(2.5,z+.25);if(v==="out")z=Math.max(.5,z-.25);draw()});document.body.appendChild(m)}
function curLesson(){var h=location.hash.split("/");return L(Math.min(11,Math.max(1,parseInt(h[2],10)||1)))}
function route(){
  var h=(location.hash||"#/").slice(2).split("/");clearInterval(G.t);clearInterval(G.tm);player.pause();lp.pause();lpEl=null;$$(".modal").forEach(function(x){x.remove()});
  var html,n=Math.min(11,Math.max(1,parseInt(h[1],10)||1));
  if(h[0]==="lesson")html=lesson(n,h[2]||"book");else if(h[0]==="games")html=gamesPage(h[1],h[2]);else html=home();
  $("#app").innerHTML=html;window.scrollTo(0,0);
  if(h[0]==="lessons"){var e=$("#lessons");if(e)e.scrollIntoView()}
  if(h[0]==="lesson"&&h[2]==="sim")simStart(L(n));
  if(h[0]==="games")runGame(h[1]||"quiz",h[2]||"1");
}
window.addEventListener("hashchange",route);
document.addEventListener("keydown",function(e){if(e.key==="Escape")$$(".modal").forEach(function(x){x.remove()})});
var hlCur="TS",scol="#9b1c1c",painting=false,drag=null;
document.addEventListener("click",function(e){
  var t=e.target,b;
  if((b=t.closest("[data-au]"))){playAu(b.getAttribute("data-au"),b);return}
  if((b=t.closest("[data-au2]"))){playAu(b.getAttribute("data-au2"),null);return}
  if((b=t.closest("[data-book]"))){viewer(+b.getAttribute("data-book"));return}
  if((b=t.closest("[data-track]"))){playTrack(b.getAttribute("data-track"));return}
  if((b=t.closest("[data-so]"))){simAnswer(+b.getAttribute("data-so"));return}
  if((b=t.closest("[data-qo]"))){if(G.answer)G.answer(+b.getAttribute("data-qo"));return}
  if((b=t.closest("[data-mc]"))){memFlip(b);return}
  if((b=t.closest("[data-ml],[data-mr]"))){matchTap(b);return}
  if((b=t.closest(".ws i"))){wsTap(b);return}
  if((b=t.closest("[data-lp]"))){if(G.lpl)return;G.lpl=1;var ok=b.getAttribute("data-lp")==="1";b.classList.add(ok?"ok":"no");if(ok)G.ok++;else $('[data-lp="1"]').classList.add("ok");setTimeout(function(){G.lpl=0;G.i++;lpDraw($("#game"))},1100);return}
  if((b=t.closest(".ops button"))){$$("button",b.parentNode).forEach(function(x){x.classList.remove("sel")});b.classList.add("sel");b.parentNode.classList.remove("ok","no");return}
  if((b=t.closest("[data-star]"))){var k=+b.getAttribute("data-star");$$("button",b.parentNode).forEach(function(x,i){x.classList.toggle("on",i<k)});return}
  if((b=t.closest("[data-hl]"))){hlCur=b.getAttribute("data-hl");$$("[data-hl]",b.parentNode).forEach(function(x){x.classList.toggle("sel",x===b)});return}
  if((b=t.closest(".hlp .sn"))){b.className="sn "+hlCur;return}
  if((b=t.closest(".pick span.w"))){b.classList.toggle("u");return}
  if((b=t.closest("[data-col]"))){scol=b.getAttribute("data-col");$$("[data-col]").forEach(function(x){x.classList.toggle("sel",x===b)});return}
  if((b=t.closest(".chip"))&&!b.classList.contains("used")){if(b.parentNode.classList.contains("bin")){var home2=b.closest(".ex,.stage").querySelector(".sorti");home2.appendChild(b);b.classList.remove("ok","no");return}var was=b.classList.contains("lift");$$(".chip.lift").forEach(function(x){x.classList.remove("lift")});if(!was)b.classList.add("lift");return}
  if((b=t.closest(".slot,.bin"))){var c=$(".chip.lift");if(c)dropChip(c,b);else if(b.classList.contains("slot")&&b.getAttribute("data-w")){var old=$('.ddc .chip[data-w="'+b.getAttribute("data-w")+'"]');if(old)old.classList.remove("used");b.removeAttribute("data-w");b.className="slot";b.textContent="drop here"}return}
  if((b=t.closest(".vote"))){var nv=+b.getAttribute("data-vc")+1;b.setAttribute("data-vc",nv);b.querySelector("b").textContent=nv;return}
  if((b=t.closest(".pbar"))){var pl=b.closest(".player");lpBind(pl);var r=b.getBoundingClientRect();if(lp.duration)lp.currentTime=(e.clientX-r.left)/r.width*lp.duration;else{lp.play();$(".pp",pl).innerHTML=ic("pause",24)}return}
  if(!(b=t.closest("[data-act]")))return;
  var a=b.getAttribute("data-act"),box=b.closest(".ex,.stage,.player")||document;
  if(a==="tr")setTr(!document.body.classList.contains("tr"));
  else if(a==="check")checkEx(box);
  else if(a==="show")checkEx(box,true);
  else if(a==="model")box.classList.toggle("show");
  else if(a==="reset"){var ex=b.closest(".ex"),l=curLesson(),step=location.hash.split("/")[3];var list=step==="ws"?l.ws.sections:step==="listen"?[l.listen.task].concat(l.listen.more||[]):l.ex;var idx=$$(".ex",ex.parentNode).indexOf(ex)-(step==="listen"?0:0);var e2=list[idx];if(e2){var tmp=document.createElement("div");tmp.innerHTML=exCard(e2,l);ex.parentNode.replaceChild(tmp.firstChild,ex)}}
  else if(a==="simre")simStart(simState.l);
  else if(a==="qnext")G.next();
  else if(a==="again")route();
  else if(a==="ddcheck"){var okc=0,sl=$$(".slot",box);sl.forEach(function(s){var g=s.getAttribute("data-w")===s.getAttribute("data-ans");s.classList.toggle("ok",g);s.classList.toggle("no",!g);if(g)okc++});$(".score",box).textContent=okc+" / "+sl.length+(okc===sl.length?" · Excellent!":"")}
  else if(a==="pp"){lpBind(box);if(lp.paused){lp.play();b.innerHTML=ic("pause",24)}else{lp.pause();b.innerHTML=ic("play",24)}}
  else if(a==="back"){lpBind(box);lp.currentTime=Math.max(0,lp.currentTime-5)}
  else if(a==="fwd"){lpBind(box);lp.currentTime=Math.min(lp.duration||0,lp.currentTime+5)}
  else if(a==="slow"){b.classList.toggle("on");if(lpEl===box)lp.playbackRate=b.classList.contains("on")?0.8:1}
  else if(a==="trs"){b.classList.toggle("on");$(".trs",box).classList.toggle("on")}
  else if(a==="print")doPrint(curLesson());
  else if(a==="timer"){var sec=+b.getAttribute("data-sec"),out=$(".timer",box),left=sec;clearInterval(G.tm);out.textContent=fmt(left);G.tm=setInterval(function(){left--;out.textContent=left>0?fmt(left):"Time!";if(left<=0)clearInterval(G.tm)},1000)}
  else if(a==="pfbuild"){var v=$$(".pf",box).map(function(i){return i.value.trim()}).join(" ");var g=$(".gen",box);g.classList.add("on");$(".gp",g).textContent=v;var cnt=["created","developed","designed","inspired","awarded","helped"].filter(function(w){return v.toLowerCase().indexOf(w)>=0}).length;var nt=$(".note.cnt",g);if(!nt){g.insertAdjacentHTML("beforeend",'<div class="note cnt"></div>');nt=$(".note.cnt",g)}nt.textContent="Achievement expressions used: "+cnt+(cnt>=2?" · ready to rehearse!":" · try to use at least two.")}
  else if(a==="olbuild"){var tx=$$(".ol",box).map(function(i){return i.value.trim()}).filter(Boolean).join(" ");var g2=$(".gen",box);g2.classList.add("on");$(".gp",g2).textContent=tx||"Write your sentences first.";var wc=tx?tx.split(/\s+/).length:0;$(".wc",box).textContent=wc+" words"+(wc>=90?" · target reached":" · target: about 90")}
  else if(a==="rbbuild"){var f={};$$(".rb",box).forEach(function(i){f[i.getAttribute("data-f")]=i.value.trim()||"…"});var g3=$(".gen",box);g3.classList.add("on");$(".gp",g3).innerHTML="My robot’s name is <b>"+esc(f.name)+"</b>. It shows "+esc(f.values)+". It carries "+esc(f.carry)+". You can see it at "+esc(f.where)+"."}
  else if(a==="apbuild"){var g4=$(".gen",box);g4.classList.add("on");$(".gp",g4).innerHTML="We could try to build <b>"+esc($(".apn",box).value||"our app")+"</b> to promote "+esc($(".apv",box).value.toLowerCase())+". I suggest that "+esc($(".apu",box).value||"students")+" use it. "+esc($(".aph",box).value)}
  else if(a==="vtbuild"){var it=$(".vt",box).value.split("\n").map(function(s){return s.trim()}).filter(Boolean);if(!it.length)it=["Kindness Tracker","Digital Sadu Designer","TogetherHub"];$(".vbox",box).innerHTML='<div class="mr" style="margin-top:10px;grid-template-columns:1fr">'+it.map(function(s){return '<button class="vote" data-vc="0">'+ic("vote",18)+' '+esc(s)+' <b style="margin-left:auto">0</b></button>'}).join("")+'</div>'}
  else if(a==="sclear")$$(".sgrid i",box).forEach(function(i){i.style.background="#fff"});
  else if(a==="stycheck"){var lo=$(".sty",box).value.toLowerCase();var pc=(lo.match(/\b(was|were) \w+ing\b/g)||[]).length;var ps=(lo.replace(/\b(was|were) \w+ing\b/g,"").match(/\b\w{2,}ed\b|\b(saw|went|found|came|took|ran|heard|began|left|got|made|met|fell|bought|told|said|gave|ate|wrote|rang|stopped)\b/g)||[]).length;var cj=/\b(when|while|as)\b/.test(lo);
    var g5=$(".gen",box);g5.classList.add("on");g5.innerHTML=[[pc>=2,"Past continuous verbs: "+pc+" (need 2)"],[ps>=2,"Past simple verbs: "+ps+" (need 2)"],[cj,"Uses when / while / as"]].map(function(x){return '<div style="display:flex;gap:8px;align-items:center;color:'+(x[0]?"var(--ok)":"var(--no)")+'">'+ic(x[0]?"circle-check":"circle-x",18)+x[1]+'</div>'}).join("")}
});
document.addEventListener("submit",function(e){var f=e.target;if(f.getAttribute("data-act")==="simtype"){e.preventDefault();var i=f.querySelector("input");if(i.value.trim()){simAnswer(null,i.value.trim());i.value=""}}});
document.addEventListener("pointerdown",function(e){var c=e.target.closest(".sgrid i");if(c){painting=true;c.style.background=scol;e.preventDefault();return}
  var ch=e.target.closest(".chip");if(!ch||ch.classList.contains("used")||e.button>0)return;drag={c:ch,x:e.clientX,y:e.clientY,g:null}});
document.addEventListener("pointermove",function(e){if(painting){var el=document.elementFromPoint(e.clientX,e.clientY);if(el&&el.matches(".sgrid i"))el.style.background=scol;return}
  if(!drag)return;if(!drag.g){if(Math.abs(e.clientX-drag.x)+Math.abs(e.clientY-drag.y)<8)return;drag.g=drag.c.cloneNode(true);drag.g.classList.add("ghost");drag.g.style.width=drag.c.offsetWidth+"px";document.body.appendChild(drag.g)}
  drag.g.style.left=e.clientX+"px";drag.g.style.top=e.clientY+"px";$$(".hov").forEach(function(x){x.classList.remove("hov")});var el2=document.elementFromPoint(e.clientX,e.clientY);var tg=el2&&el2.closest(".slot,.bin");if(tg)tg.classList.add("hov");e.preventDefault()},{passive:false});
document.addEventListener("pointerup",function(e){painting=false;if(!drag)return;if(drag.g){drag.g.remove();$$(".hov").forEach(function(x){x.classList.remove("hov")});var el=document.elementFromPoint(e.clientX,e.clientY);var tg=el&&el.closest(".slot,.bin");if(tg)dropChip(drag.c,tg);window.__sup=Date.now()}drag=null});
document.addEventListener("click",function(e){if(window.__sup&&Date.now()-window.__sup<300){e.stopImmediatePropagation();e.preventDefault()}},true);
document.addEventListener("input",function(e){var t=e.target;if(t.classList.contains("rf")){var box=t.closest(".ex");var wc=$$(".rf",box).map(function(x){return x.value.trim()}).join(" ").split(/\s+/).filter(Boolean).length;$(".wc",box).textContent=wc+" words"}});
try{if(localStorage.getItem("u3tr")==="1")setTr(true)}catch(err){}
route();
})();
