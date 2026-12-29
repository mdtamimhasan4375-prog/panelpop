"use strict";
/* PanelPop Comics — Dhaka comic & webtoon platform. All accounts, coins,
   library, history and orders live only in this browser (localStorage).
   Passwords are stored as a salted iterated hash, never as plain text,
   and nothing is sent to any server. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem("pp_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem("pp_"+k,JSON.stringify(v))}};
const qs=new URLSearchParams(location.search);
const fmt=n=>n>=1e6?(n/1e6).toFixed(1)+"M":n>=1e3?(n/1e3).toFixed(1)+"K":String(n);
const taka=n=>"৳"+Number(n).toLocaleString("en-IN");
function hashPw(pw,salt){let h1=0x811c9dc5,h2=0x01000193;const s=salt+"::"+pw;for(let r=0;r<4000;r++){for(let i=0;i<s.length;i++){h1^=s.charCodeAt(i)+r;h1=Math.imul(h1,0x01000193);h2=Math.imul(h2^h1,0x85ebca6b)}}return (h1>>>0).toString(16).padStart(8,"0")+(h2>>>0).toString(16).padStart(8,"0")}
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3400)}
const IMG=n=>"images/"+n+".jpg";
const CREATORS=[
{id:"arif",name:"Arif Chowdhury",pen:"InkArif",img:"portrait-man",city:"Dhaka",followers:482000,since:2019,bio:"Former newspaper cartoonist from Old Dhaka who now draws rooftop action stories full time. Famous for ink-heavy chase scenes and cliffhangers that land every Friday.",specialty:"Action, city noir"},
{id:"nusrat",name:"Nusrat Jahan",pen:"NusuDraws",img:"portrait-woman",city:"Chattogram",followers:391000,since:2020,bio:"Writes slow-burn romance set in port-city cafes and university corridors. Her colour scripts start as watercolour thumbnails before a single panel is inked.",specialty:"Romance, slice of life"},
{id:"tanvir",name:"Tanvir Ahmed",pen:"TanvirTales",img:"portrait-hoodie",city:"Sylhet",followers:264000,since:2021,bio:"Tea-garden kid turned fantasy world-builder. Builds entire river kingdoms, maps and alphabets before episode one ever goes live.",specialty:"Fantasy, adventure"},
{id:"priya",name:"Priya Das",pen:"PriyaPanels",img:"portrait-smile",city:"Khulna",followers:318000,since:2018,bio:"Comedy writer who storyboards with her younger brother acting out every scene. If a joke does not make him snort tea, it gets redrawn.",specialty:"Comedy, school life"},
{id:"rakib",name:"Rakibul Hasan",pen:"RakibNoir",img:"artist-tablet",city:"Dhaka",followers:205000,since:2020,bio:"Thriller specialist obsessed with rain, neon and unreliable narrators. Every episode hides one visual clue readers argue about all week.",specialty:"Thriller, mystery"},
{id:"farhana",name:"Farhana Islam",pen:"FarhanaInk",img:"artist-desk",city:"Rajshahi",followers:176000,since:2022,bio:"Draws gentle slice-of-life stories about grandmothers, rickshaw rides and monsoon kitchens, coloured in warm mango tones.",specialty:"Slice of life, family"},
{id:"shakil",name:"Shakil Khan",pen:"ShakilSciFi",img:"silhouette-light",city:"Dhaka",followers:229000,since:2019,bio:"Ex-software engineer writing hard sci-fi about orbital stations crewed from Mirpur. Checks the physics, then breaks one rule on purpose.",specialty:"Sci-fi, mecha"},
{id:"mim",name:"Mim Akter",pen:"MimMidnight",img:"paint-swirl",city:"Barishal",followers:154000,since:2021,bio:"Horror artist who only inks after midnight. Her river-ghost stories are rooted in Barishal folklore her grandfather told on boat rides.",specialty:"Horror, folklore"},
{id:"debashis",name:"Debashis Roy",pen:"DebPanels",img:"sketchbook",city:"Cumilla",followers:121000,since:2022,bio:"Music-obsessed storyteller mixing cassette culture, band practice and first love into bright pop-coloured episodes.",specialty:"Romance, music"},
{id:"sadia",name:"Sadia Rahman",pen:"SadiaSketch",img:"abstract-pop",city:"Dhaka",followers:198000,since:2020,bio:"Abstract colourist and fantasy writer. Paints every cover by hand, scans it, then builds the episode palette from that single painting.",specialty:"Fantasy, art-led stories"}];
const creator=id=>CREATORS.find(c=>c.id===id)||CREATORS[0];
/* id,title,genre,format,creator,cover,rating,views,likes,status,eps,day,tags,synopsis */
const RAW=[
["rooftop-runner","Rooftop Runner","Action","Webtoon","arif","rooftop-dusk",9.6,8420000,612000,"Ongoing",38,"Fri",["Parkour","Dhaka","Chase"],"Courier Rafi knows every rooftop from Sadarghat to Uttara — and the syndicate chasing the package in his bag knows his name. One delivery a week, one impossible jump at a time."],
["neon-rickshaw","Neon Rickshaw","Action","Webtoon","arif","neon-street",9.3,6110000,441000,"Ongoing",31,"Tue",["Street racing","Night city"],"By day she pulls a rickshaw through Farmgate traffic. By night, Mitu races the neon circuit where the prize is her father's seized garage — and the rivals play dirty."],
["cafe-between-us","The Cafe Between Us","Romance","Webtoon","nusrat","cafe-table",9.8,12400000,980000,"Ongoing",42,"Sat",["Slow burn","Cafe","University"],"Two rival baristas, one tiny Dhanmondi cafe, and a shared notebook where they leave each other increasingly honest notes between shifts."],
["letters-in-rain","Letters in the Rain","Romance","Comic","nusrat","rain-window",9.5,5230000,402000,"Completed",24,"Sun",["Letters","Monsoon","Second chance"],"Ten years after the last letter, a monsoon flood returns a bundle of unsent mail to the woman who wrote it — and to the man it was meant for."],
["river-kingdom","River Kingdom","Fantasy","Webtoon","tanvir","fantasy-forest",9.7,9870000,733000,"Ongoing",40,"Mon",["Epic","Maps","River magic"],"When the great river changes course overnight, mapmaker's apprentice Joya must redraw the kingdom before the flood spirits claim the old borders — and everyone inside them."],
["mountain-of-bells","Mountain of Bells","Fantasy","Comic","sadia","mountain-lake",9.4,4310000,298000,"Ongoing",27,"Thu",["Quest","Spirits","Painted covers"],"A bell-ringer who can hear storms coming climbs a mountain where every bell holds a stolen memory, including her own."],
["classroom-chaos","Classroom Chaos Club","Comedy","Webtoon","priya","school-class",9.2,7640000,521000,"Ongoing",36,"Wed",["School","Gag episodes"],"Five friends, one broken classroom fan, and a weekly scheme to survive exams, tiffin politics and the strictest headteacher in Khulna."],
["tiffin-thief","The Tiffin Thief","Comedy","Comic","priya","veg-market",8.9,2890000,187000,"Completed",18,"Fri",["Food","Mystery-lite"],"Someone is stealing the best tiffin in school. Junior detective Piku follows the smell of shutki bhorta through a very suspicious staff room."],
["last-train-dhaka","Last Train to Dhaka","Thriller","Webtoon","rakib","city-dusk",9.6,8930000,664000,"Ongoing",33,"Thu",["Noir","One night","Twists"],"A night guard, a missing passenger and a train that arrives with one extra suitcase. The whole season unfolds between midnight and dawn."],
["glass-alibi","Glass Alibi","Thriller","Comic","rakib","dice-roll",9.1,3740000,241000,"Ongoing",21,"Mon",["Courtroom","Gambling","Secrets"],"A defence lawyer who only takes impossible cases bets her career on a client whose alibi changes every time he tells it."],
["grandmas-kitchen","Grandma's Monsoon Kitchen","Slice of Life","Webtoon","farhana","library-hall",9.9,6980000,812000,"Ongoing",29,"Sun",["Family","Food","Warm"],"Every recipe in Dadi's stained notebook unlocks a family story — weddings, floods, first jobs and the mango pickle incident of 1998."],
["rickshaw-diaries","Rickshaw Diaries","Slice of Life","Comic","farhana","city-day",9.0,3120000,226000,"Completed",20,"Tue",["City stories","Passengers"],"One rickshaw-puller, a hundred passengers, and the small kindnesses that keep a mega-city human, told one ride per episode."],
["orbital-mirpur","Orbital Mirpur","Sci-Fi","Webtoon","shakil","space-stars",9.5,5470000,389000,"Ongoing",26,"Wed",["Space station","Crew drama"],"Bangladesh's first orbital station is crewed by engineers who still video-call home for Eid. Then the station starts receiving signals from itself — dated next week."],
["signal-from-sea","Signal from the Sea","Sci-Fi","Comic","shakil","ocean-wave",8.8,2680000,164000,"Ongoing",17,"Sat",["Ocean","First contact"],"A Cox's Bazar radio hobbyist picks up a repeating signal from deep water that answers her questions — in her own voice, slightly older."],
["river-ghost","The River Ghost of Barishal","Horror","Webtoon","mim","forest-mist",9.4,6020000,447000,"Ongoing",25,"Fri",["Folklore","River","Ghost"],"Boatmen leave a lantern burning for the woman who walks the mist. New schoolteacher Rina thinks it is a story — until the lanterns start going out."],
["midnight-library","Midnight Library Card","Horror","Comic","mim","headphones",9.0,3410000,238000,"Completed",16,"Thu",["Library","Cursed book"],"A library card that only works after midnight, and a reading room where the books whisper the endings of real lives."],
["cassette-summer","Cassette Summer","Romance","Webtoon","debashis","cassette-pop",9.3,4860000,356000,"Ongoing",23,"Sat",["Music","90s","First love"],"A repaired Walkman, a mixtape with no label, and two cousins determined to find who recorded track seven before summer ends."],
["guitar-on-roof","Guitar on the Roof","Slice of Life","Webtoon","debashis","guitar-stage",8.7,2240000,141000,"Ongoing",15,"Mon",["Band","Rooftop","Friends"],"Four neighbours, one borrowed guitar and a rooftop rehearsal schedule the whole building has opinions about."],
["island-of-tides","Island of Tides","Fantasy","Webtoon","tanvir","island-aerial",9.2,3980000,274000,"Ongoing",22,"Wed",["Island","Tides","Adventure"],"Twice a day the tide reveals a road to an island that is not on any chart — and a market where memories are currency."],
["ink-and-thunder","Ink and Thunder","Action","Comic","sadia","abstract-pop",9.1,4560000,309000,"Ongoing",28,"Tue",["Martial arts","Calligraphy"],"A calligraphy student whose brushstrokes crack like thunder is recruited by the very guild that exiled her master."]];
const SERIES=RAW.map(r=>({id:r[0],title:r[1],genre:r[2],format:r[3],creator:r[4],cover:r[5],rating:r[6],views:r[7],likes:r[8],status:r[9],eps:r[10],day:r[11],tags:r[12],synopsis:r[13]}));
const GENRES=["Action","Romance","Fantasy","Comedy","Thriller","Slice of Life","Sci-Fi","Horror"];
const DAYS=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const EP_TITLES=["First Panel","The Letter","A Sudden Turn","What the City Saw","The Promise","Night Shift","Old Friends","The Clue","Rain Check","Breaking Point","The Confession","Higher Ground","The Long Way Home","Secrets in Ink","The Festival","Almost There","The Reveal","After the Storm","New Rules","The Last Page","Crossroads","The Invitation","Unfinished Business","The Answer","Homecoming","The Test","Quiet Moments","The Chase","Full Circle","The Beginning Again"];
function episodes(s){const out=[];for(let i=1;i<=s.eps;i++){out.push({n:i,title:EP_TITLES[(i-1)%EP_TITLES.length]+(i>EP_TITLES.length?" "+Math.ceil(i/EP_TITLES.length):""),date:new Date(2026,9,5+(s.eps-i)*7).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),likes:Math.round(s.likes/s.eps*(0.7+((i*37)%60)/100)),free:i<=5})}return out}
const seriesById=id=>SERIES.find(s=>s.id===id);
const PLANS=[
{id:"premium-monthly",kind:"plan",name:"PanelPop Premium — Monthly",price:249,old:349,desc:"Every locked episode open, no waiting, offline reading lists and a Premium badge on your comments.",perks:["All episodes unlocked","New episodes 7 days early","Offline reading lists","Premium comment badge"]},
{id:"premium-yearly",kind:"plan",name:"PanelPop Premium — Yearly",price:1990,old:2988,desc:"A full year of Premium for less than eight monthly renewals, plus 300 bonus coins on day one.",perks:["Everything in Monthly","300 bonus coins","Creator Q&A invites","Yearly art book PDF"]},
{id:"coins-50",kind:"coins",name:"50 Coins Pack",price:99,coins:50,desc:"Unlock 10 locked episodes at 5 coins each. Coins never expire.",perks:["50 coins","Never expire","Use on any series"]},
{id:"coins-120",kind:"coins",name:"120 Coins Pack",price:199,old:238,coins:120,desc:"Our most popular pack — 24 episode unlocks with a built-in saving.",perks:["120 coins","Never expire","Use on any series"]},
{id:"coins-300",kind:"coins",name:"300 Coins Pack",price:449,old:594,coins:300,desc:"For binge readers: 60 unlocks and the best per-coin price on PanelPop.",perks:["300 coins","Best per-coin price","Never expire"]}];
const POSTS=[
{id:"webtoon-boom",title:"Bangladeshi webtoons are having a moment — here's the data",cat:"Industry",img:"artist-tablet",date:"22 Dec 2026",author:"PanelPop Editorial",excerpt:"Weekly readers on PanelPop passed 2.1 million this month. We break down which genres grew fastest and why Friday cliffhangers rule.",body:["Weekly readers on PanelPop passed 2.1 million in December, up 64 percent year on year. Romance still leads in total reads, but action grew fastest, driven by rooftop-set Dhaka stories that readers screenshot and share within minutes of release.","Creators tell us the vertical-scroll format suits phone-first reading on buses and rickshaws — short panels, big cliffhangers, one episode per commute. Our Friday releases now average 410,000 reads in the first 24 hours.","Next year we will fund twelve new original series through the Creator Studio programme, with guaranteed weekly slots and colour-assist support for first-time artists."]},
{id:"creator-spotlight-nusrat",title:"Creator spotlight: Nusrat Jahan on drawing slow-burn romance",cat:"Creators",img:"cafe-table",date:"15 Dec 2026",author:"PanelPop Editorial",excerpt:"The Cafe Between Us creator talks watercolour thumbnails, notebook dialogue and why she never draws a confession scene in the rain.",body:["Nusrat Jahan starts every episode of The Cafe Between Us with watercolour thumbnails no bigger than a postage stamp. 'If the emotion reads at that size,' she says, 'it will read on a phone.'","Her famous notebook scenes are written by hand first, then lettered digitally, keeping the wobble of real handwriting. Readers have filled three real notebooks at fan events in Chattogram and Dhaka.","Season three begins in February, and Nusrat promises the cafe finally gets a second floor — and the rivals finally share a shift without the notebook between them."]},
{id:"coins-guide",title:"Coins, Premium and free episodes: how reading on PanelPop works",cat:"Guides",img:"dice-roll",date:"8 Dec 2026",author:"PanelPop Support",excerpt:"First five episodes of every series are free. After that, unlock with coins or go Premium — here is the maths on which suits you.",body:["Every series on PanelPop opens with five free episodes, no card required. From episode six, episodes unlock for 5 coins each, or instantly with Premium.","If you read one series a week, the 120 Coins Pack covers roughly half a year. If you follow four or more series, Premium Monthly at ৳249 is cheaper and removes waiting entirely.","Coins never expire, unlocked episodes stay unlocked forever, and Premium members also read new episodes seven days before everyone else."]},
{id:"dhaka-comic-fest",title:"PanelPop at Dhaka Comic Fest: signings, live inking and a surprise",cat:"Events",img:"neon-street",date:"1 Dec 2026",author:"PanelPop Events",excerpt:"Meet Arif Chowdhury, Priya Das and Mim Akter at our booth this January — plus live inking every afternoon.",body:["PanelPop returns to Dhaka Comic Fest this January with signing sessions from Arif Chowdhury, Priya Das and Mim Akter, and live inking sessions every afternoon at booth 14.","Bring your PanelPop app library screen for a free art print, and vote in person for the Readers' Choice series of 2026.","We will also announce the twelve Creator Studio selections live on the main stage on the final day."]},
{id:"horror-folklore",title:"Why river folklore makes the scariest horror on PanelPop",cat:"Stories",img:"forest-mist",date:"24 Nov 2026",author:"Mim Akter",excerpt:"Guest essay: Mim Akter on boatmen's lanterns, mist on the Kirtonkhola and turning grandfathers' tales into panels.",body:["My grandfather never told ghost stories indoors. They belonged to the boat, to mist so thick the far bank disappeared, and to the lantern every boatman kept burning whether he believed or not.","When I draw The River Ghost of Barishal, I keep the panels tall and narrow, like looking down a channel of water. The horror is never the figure in the mist — it is the moment the lantern goes out.","Folklore survives because it is retold. Webtoons are simply the newest boat."]},
{id:"reading-habits",title:"One episode per rickshaw ride: how Bangladesh reads comics in 2026",cat:"Industry",img:"city-day",date:"17 Nov 2026",author:"PanelPop Editorial",excerpt:"Peak reading time is 8:40 in the morning. Our annual habits report looks at commutes, cliffhangers and comment culture.",body:["PanelPop's busiest minute of the day is 8:40am — the commute peak. The average session is eleven minutes, almost exactly one episode, and 71 percent of reading happens on phones under ৳25,000.","Comment sections have become part of the story: theory threads after Friday cliffhangers regularly pass 9,000 comments, and creators credit reader theories with two plot twists this year.","Evening readers binge; morning readers savour. We schedule accordingly — new episodes at 7am, Premium early access the night before."]}];
const SEED_COMMENTS=[["Rahim Uddin","That final panel had me staring at my phone on the bus. Friday cannot come soon enough."],["Sharmin Akter","The colour work in this episode is on another level. Instant bookmark."],["Dev Malakar","Theory: the notebook is not what we think it is. Screenshot this comment."],["Tania Rahman","Read all the free episodes in one sitting and bought coins immediately. Worth every taka."],["Imran Hossain","Dhaka has never looked this good in a comic. The rooftop scenes are pure cinema."]];
/* ---------- account / wallet state ---------- */
const session=()=>store.get("session",null);
const users=()=>store.get("users",[]);
const wallet=()=>store.get("wallet",{coins:40,premium:false,premiumUntil:""});
function setWallet(w){store.set("wallet",w)}
function addCoins(n){const w=wallet();w.coins+=n;setWallet(w);return w}
const bookmarks=()=>store.get("bookmarks",[]);
const likedSeries=()=>store.get("likedSeries",[]);
const likedEps=()=>store.get("likedEps",[]);
const unlocks=()=>store.get("unlocks",[]);
const history=()=>store.get("history",[]);
function toggleIn(key,val){let a=store.get(key,[]);const on=a.includes(val);a=on?a.filter(x=>x!==val):[...a,val];store.set(key,a);return !on}
function isUnlocked(sid,ep){const s=seriesById(sid);if(!s)return false;if(ep<=5)return true;if(wallet().premium)return true;return unlocks().includes(sid+":"+ep)}
function recordHistory(sid,ep,progress){let h=history().filter(x=>!(x.sid===sid&&x.ep===ep));h.unshift({sid,ep,progress:Math.round(progress),at:new Date().toISOString()});store.set("history",h.slice(0,60))}
/* ---------- layout ---------- */
const NAV=[["index.html","Home"],["browse.html","Browse"],["schedule.html","Schedule"],["rankings.html","Rankings"],["creators.html","Creators"],["publish.html","Publish"],["pricing.html","Premium"],["blog.html","News"]];
function layout(active,main){
 const user=session(),w=wallet();
 document.title=(active==="index.html"?"PanelPop Comics — Read Bangladeshi Webtoons & Comics":active.replace(".html","").replace(/^\w/,c=>c.toUpperCase())+" — PanelPop Comics");
 $("#app").innerHTML=`
 <div class="topbar"><div class="wrap">New episodes every day at 7:00 AM &nbsp;•&nbsp; First 5 episodes of every series are free &nbsp;•&nbsp; Premium from ${taka(249)}/month</div></div>
 <header class="site"><div class="nav">
  <a class="logo" href="index.html"><span class="logo-badge">POP!</span><span>PanelPop<small>COMICS • DHAKA</small></span></a>
  <nav class="links">${NAV.map(n=>`<a href="${n[0]}" class="${active===n[0]?"on":""}">${n[1]}</a>`).join("")}</nav>
  <div class="nav-actions"><span class="coin-pill" title="Your coin balance">🪙 ${w.coins}${w.premium?" • Premium":""}</span>
  <button class="icon-btn" id="themeBtn" aria-label="Toggle dark or light theme">${document.documentElement.dataset.theme==="dark"?"☀ Light":"🌙 Dark"}</button>
  ${user?`<a class="icon-btn" href="dashboard.html">Hi, ${esc(user.name.split(" ")[0])}</a><button class="icon-btn" id="logoutBtn">Log out</button>`:`<a class="icon-btn" href="login.html">Log in</a><a class="icon-btn" href="signup.html" style="background:var(--coral);color:#fff">Sign up</a>`}
  </div></div></header>
 <main>${main}</main>
 <footer class="site"><div class="wrap"><div class="foot-grid">
  <div><div class="logo" style="color:#fff"><span class="logo-badge">POP!</span><span>PanelPop</span></div>
  <p>PanelPop Comics Ltd.<br>Level 5, House 18, Road 7, Dhanmondi,<br>Dhaka 1205, Bangladesh</p>
  <p>📞 <a href="tel:+8801712555018" style="display:inline">+880 1712-555018</a><br>✉️ <a href="mailto:hello@panelpop.com.bd" style="display:inline">hello@panelpop.com.bd</a></p></div>
  <div><h3>Read</h3><a href="browse.html">Browse all series</a><a href="schedule.html">Daily schedule</a><a href="rankings.html">Rankings</a><a href="creators.html">Creators</a><a href="pricing.html">Premium &amp; coins</a></div>
  <div><h3>Company</h3><a href="about.html">About PanelPop</a><a href="publish.html">Publish with us</a><a href="blog.html">News &amp; stories</a><a href="faq.html">FAQ</a><a href="contact.html">Contact</a></div>
  <div><h3>Episode alerts</h3><p>One email every Friday with the week's biggest cliffhangers. No spam, unsubscribe anytime.</p>
  <form class="news" id="newsForm"><input type="email" id="newsEmail" aria-label="Email address" autocomplete="email"><button class="btn yellow small" type="submit">Join</button></form>
  <p class="meta" style="color:#c9bdd9">Pay securely with bKash, Nagad or card.</p></div>
 </div><div class="foot-bottom"><span>© 2026 PanelPop Comics Ltd. All series are original works by their creators.</span><span><a href="faq.html" style="display:inline">Terms</a> • <a href="faq.html" style="display:inline">Privacy</a> • <a href="contact.html" style="display:inline">Support</a></span></div></div></footer>
 <div class="toast" role="status"></div>`;
 $("#themeBtn").onclick=()=>{const t=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=t;store.set("theme",t);location.reload()};
 const lo=$("#logoutBtn");if(lo)lo.onclick=()=>{store.set("session",null);toast("Logged out. See you at the next cliffhanger!");setTimeout(()=>location.href="index.html",700)};
 $("#newsForm").onsubmit=e=>{e.preventDefault();const v=$("#newsEmail").value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){toast("Please enter a valid email address.");return}const list=store.get("newsletter",[]);if(!list.includes(v))list.push(v);store.set("newsletter",list);toast("You're on the list — first episode alert lands Friday!");e.target.reset()};
}
function seriesCard(s,tall){
 const c=creator(s.creator),bm=bookmarks().includes(s.id);
 return `<article class="card"><div class="cover ${tall?"tall":""}"><a href="series.html?id=${s.id}"><img src="${IMG(s.cover)}" alt="${esc(s.title)} cover art"></a><span class="chip ${s.genre==="Romance"?"coral":s.genre==="Horror"?"ink":s.genre==="Fantasy"?"violet":""}">${s.genre}</span><span class="rate">★ ${s.rating.toFixed(1)}</span></div>
 <div class="body"><h3><a href="series.html?id=${s.id}">${esc(s.title)}</a></h3>
 <div class="meta">by <a href="creator.html?id=${c.id}"><b>${esc(c.pen)}</b></a> • ${s.format} • ${s.eps} episodes</div>
 <div class="meta">👁 ${fmt(s.views)} &nbsp; ♥ ${fmt(s.likes)} &nbsp; <span class="chip ${s.status==="Completed"?"teal":""}">${s.status}</span> <span class="chip">New ${s.day}</span></div>
 <p class="meta">${esc(s.synopsis.slice(0,110))}…</p>
 <div style="display:flex;gap:8px;margin-top:auto"><a class="btn small" href="reader.html?series=${s.id}&ep=1">Read Ep. 1</a><button class="btn small ghost" data-bm="${s.id}">${bm?"🔖 Saved":"Bookmark"}</button></div></div></article>`;
}
function bindBookmarks(root){(root||document).querySelectorAll("[data-bm]").forEach(b=>b.onclick=()=>{const on=toggleIn("bookmarks",b.dataset.bm);b.textContent=on?"🔖 Saved":"Bookmark";toast(on?"Saved to your library.":"Removed from your library.")})}
function commentBlock(key){
 const mine=store.get("comments",{})[key]||[];
 const all=[...mine,...SEED_COMMENTS.map(c=>({name:c[0],text:c[1],when:"2 days ago"}))];
 return `<h2>Comments (${all.length})</h2>
 <form id="commentForm" class="panel mb"><label for="commentText">Join the discussion</label>
 <textarea id="commentText" rows="3" maxlength="500" aria-label="Write a comment"></textarea><div class="err" id="commentErr"></div>
 <button class="btn small mt" type="submit">Post comment</button></form>
 <div id="commentList">${all.map(c=>`<div class="comment"><div class="ava">${esc(c.name[0]||"P")}</div><div><b>${esc(c.name)}</b> <span class="meta">${esc(c.when||"just now")}</span><p style="margin:3px 0">${esc(c.text)}</p></div></div>`).join("")}</div>`;
}
function bindComments(key){
 const f=$("#commentForm");if(!f)return;
 f.onsubmit=e=>{e.preventDefault();const v=$("#commentText").value.trim();
  if(v.length<2){$("#commentErr").textContent="Please write at least a couple of characters.";return}
  const user=session();const all=store.get("comments",{});all[key]=all[key]||[];
  all[key].unshift({name:user?user.name:"Guest Reader",text:v,when:"just now"});store.set("comments",all);
  toast("Comment posted!");const holder=f.parentElement;holder.innerHTML=commentBlock(key);bindComments(key)};
}
/* ---------- pages ---------- */
function pageIndex(){
 const trending=[...SERIES].sort((a,b)=>b.views-a.views).slice(0,8);
 const fresh=[...SERIES].sort((a,b)=>b.eps-a.eps).slice(0,4);
 const topCreators=[...CREATORS].sort((a,b)=>b.followers-a.followers).slice(0,4);
 const today=DAYS[(new Date().getDay()+6)%7];
 const todays=SERIES.filter(s=>s.day===today);
 layout("index.html",`
 <section class="hero"><div class="wrap"><div class="hero-grid">
  <div><span class="bubble">Bangladesh's home of webtoons 🇧🇩</span>
  <h1>Every cliffhanger,<br><span style="color:var(--coral)">one scroll away.</span></h1>
  <p class="lead">Original Bangladeshi comics and webtoons from ${CREATORS.length} celebrated creators — rooftop chases over Dhaka, monsoon romances, river ghosts and orbital stations. New episodes every day at 7 AM, first five episodes of every series free.</p>
  <p><a class="btn" href="browse.html">Start reading free</a> <a class="btn yellow" href="pricing.html">Go Premium — ${taka(249)}/mo</a></p>
  <div class="stats"><div class="stat"><b>2.1M</b>weekly readers</div><div class="stat"><b>${SERIES.length}</b>original series</div><div class="stat"><b>${SERIES.reduce((a,s)=>a+s.eps,0)}</b>episodes live</div><div class="stat"><b>4.9★</b>reader rating</div></div></div>
  <div class="hero-art"><img class="main" src="${IMG("neon-street")}" alt="Bright city billboards at night, the world of Neon Rickshaw"><img class="mini" src="${IMG("artist-tablet")}" alt="A PanelPop creator inking an episode on a tablet"><div class="pow">NEW<br>DAILY!</div></div>
 </div></div></section>
 <section class="block"><div class="wrap"><div class="sec-head"><div><div class="kicker">Trending now</div><h2>Everyone is reading these</h2></div><a class="btn small ghost" href="rankings.html">Full rankings →</a></div>
 <div class="carousel">${trending.map(s=>seriesCard(s,true)).join("")}</div></div></section>
 <section class="block" style="background:var(--soft);border-top:4px solid var(--line);border-bottom:4px solid var(--line)"><div class="wrap">
 <div class="sec-head"><div><div class="kicker">Updated today (${today})</div><h2>Fresh episodes, hot off the tablet</h2></div><a class="btn small ghost" href="schedule.html">Weekly schedule →</a></div>
 <div class="grid">${(todays.length?todays:fresh).slice(0,4).map(s=>seriesCard(s)).join("")}</div></div></section>
 <section class="block"><div class="wrap"><div class="sec-head"><div><div class="kicker">Pick your flavour</div><h2>Browse by genre</h2></div></div>
 <div class="genre-tiles">${GENRES.map((g,i)=>`<a class="genre-tile" href="browse.html?genre=${encodeURIComponent(g)}" style="background:${["#ff4d6d","#c9188a","#5b2ee5","#f59e0b","#14101c","#00b4a2","#2563eb","#3b0764"][i]}">${g}<div style="font-family:'Segoe UI';font-size:.85rem;font-weight:700">${SERIES.filter(s=>s.genre===g).length} series →</div></a>`).join("")}</div></div></section>
 <section class="block"><div class="wrap"><div class="sec-head"><div><div class="kicker">Top creators</div><h2>The pens behind the panels</h2></div><a class="btn small ghost" href="creators.html">All creators →</a></div>
 <div class="grid">${topCreators.map(c=>creatorCard(c)).join("")}</div></div></section>
 <section class="block"><div class="wrap"><div class="panel" style="background:var(--violet);color:#fff"><div class="two" style="align-items:center">
 <div><h2 style="color:#fff">Draw comics? Publish on PanelPop.</h2><p>Weekly slots, colour-assist support, transparent revenue share and 2.1 million weekly readers waiting for your first cliffhanger.</p><a class="btn yellow" href="publish.html">Open Creator Studio</a></div>
 <img src="${IMG("sketchbook")}" alt="A creator's sketchbook full of lettering ideas" style="border:4px solid #14101c;border-radius:14px;height:240px;width:100%;object-fit:cover"></div></div></div></section>`);
 bindBookmarks();
}
function creatorCard(c){
 const mine=SERIES.filter(s=>s.creator===c.id);
 const following=store.get("following",[]).includes(c.id);
 return `<article class="card creator"><a href="creator.html?id=${c.id}"><img class="avatar" src="${IMG(c.img)}" alt="Portrait of ${esc(c.name)}"></a>
 <div class="body"><h3><a href="creator.html?id=${c.id}">${esc(c.pen)}</a></h3><div class="meta">${esc(c.name)} • ${esc(c.city)} • since ${c.since}</div>
 <div class="meta">${esc(c.specialty)} • ${mine.length} series • ${fmt(c.followers)} followers</div>
 <div style="display:flex;gap:8px;margin-top:auto"><a class="btn small" href="creator.html?id=${c.id}">View series</a><button class="btn small ghost" data-follow="${c.id}">${following?"✓ Following":"Follow"}</button></div></div></article>`;
}
function bindFollow(){$$("[data-follow]").forEach(b=>b.onclick=()=>{const on=toggleIn("following",b.dataset.follow);b.textContent=on?"✓ Following":"Follow";toast(on?"Following — new episode alerts on.":"Unfollowed.")})}
function pageBrowse(){
 layout("browse.html",`<section class="block"><div class="wrap">
 <div class="kicker">Catalogue</div><h1>Browse every series</h1>
 <p class="meta" style="max-width:44em">Search by title, creator or tag, then filter by genre, status and format. Every series opens with five free episodes.</p>
 <div class="toolbar">
  <div><label for="q">Search</label><input id="q" type="search" aria-label="Search series" value="${esc(qs.get("q")||"")}"></div>
  <div><label for="fGenre">Genre</label><select id="fGenre"><option value="">All genres</option>${GENRES.map(g=>`<option ${qs.get("genre")===g?"selected":""}>${g}</option>`).join("")}</select></div>
  <div><label for="fStatus">Status</label><select id="fStatus"><option value="">Any status</option><option>Ongoing</option><option>Completed</option></select></div>
  <div><label for="fFormat">Format</label><select id="fFormat"><option value="">Any format</option><option>Webtoon</option><option>Comic</option></select></div>
  <div><label for="fSort">Sort by</label><select id="fSort"><option value="views">Most viewed</option><option value="rating">Highest rated</option><option value="likes">Most liked</option><option value="newest">Most episodes</option><option value="az">Title A–Z</option></select></div>
  <div><label>View</label><button class="btn small ghost" id="viewToggle">☰ List</button></div>
 </div>
 <p class="meta" id="resultCount"></p><div id="results" class="grid"></div>
 </div></section>`);
 let listView=false;
 function render(){
  const q=$("#q").value.trim().toLowerCase(),g=$("#fGenre").value,st=$("#fStatus").value,fm=$("#fFormat").value,sort=$("#fSort").value;
  let list=SERIES.filter(s=>(!g||s.genre===g)&&(!st||s.status===st)&&(!fm||s.format===fm)&&(!q||(s.title+" "+creator(s.creator).pen+" "+s.tags.join(" ")+" "+s.genre).toLowerCase().includes(q)));
  list.sort((a,b)=>sort==="rating"?b.rating-a.rating:sort==="likes"?b.likes-a.likes:sort==="newest"?b.eps-a.eps:sort==="az"?a.title.localeCompare(b.title):b.views-a.views);
  $("#resultCount").textContent=list.length+" series found";
  const box=$("#results");box.className=listView?"listview":"grid";
  box.innerHTML=list.length?list.map(s=>seriesCard(s)).join(""):`<div class="panel"><h3>No series match that search</h3><p>Try a different title, creator or genre — or clear the filters to see the full catalogue.</p><button class="btn small" id="clearFilters">Clear filters</button></div>`;
  bindBookmarks(box);
  const cf=$("#clearFilters");if(cf)cf.onclick=()=>{$("#q").value="";$("#fGenre").value="";$("#fStatus").value="";$("#fFormat").value="";render()};
 }
 ["q","fGenre","fStatus","fFormat","fSort"].forEach(id=>$("#"+id).addEventListener("input",render));
 $("#viewToggle").onclick=e=>{listView=!listView;e.target.textContent=listView?"▦ Grid":"☰ List";render()};
 render();
}
function pageSchedule(){
 const today=DAYS[(new Date().getDay()+6)%7];
 layout("schedule.html",`<section class="block"><div class="wrap">
 <div class="kicker">Daily updates</div><h1>This week's episode calendar</h1>
 <p class="meta">New episodes land at 7:00 AM Dhaka time. Premium members read every episode seven days early.</p>
 <div class="days mt">${DAYS.map(d=>`<div class="day ${d===today?"today":""}"><h3>${d}${d===today?" • Today":""}</h3>${SERIES.filter(s=>s.day===d).map(s=>`<a href="series.html?id=${s.id}">${esc(s.title)}<br><span class="meta">Ep. ${s.eps} • ★ ${s.rating.toFixed(1)}</span></a>`).join("")||'<p class="meta">Rest day for creators</p>'}</div>`).join("")}</div>
 <div class="panel mt"><h2>Never miss a cliffhanger</h2><p>Bookmark a series and it appears in your library with the next episode date. Follow a creator and we will flag their new episodes on your dashboard.</p><a class="btn" href="browse.html">Find your next series</a></div>
 </div></section>`);
}
function pageRankings(){
 const byViews=[...SERIES].sort((a,b)=>b.views-a.views);
 const byRating=[...SERIES].sort((a,b)=>b.rating-a.rating).slice(0,5);
 layout("rankings.html",`<section class="block"><div class="wrap">
 <div class="kicker">Rankings</div><h1>PanelPop charts</h1>
 <div class="two"><div><h2>Most read all time</h2>${byViews.slice(0,10).map((s,i)=>rankRow(s,i)).join("")}</div>
 <div><h2>Highest rated</h2>${byRating.map((s,i)=>rankRow(s,i)).join("")}
 <div class="panel mt"><h3>How rankings work</h3><p>Charts refresh every morning from completed episode reads, likes and reader star ratings across the whole platform. A finished episode counts once per reader per day, so binge-reading still counts — fairly.</p><a class="btn small" href="browse.html">Browse the catalogue</a></div></div></div>
 </div></section>`);
}
function rankRow(s,i){return `<div class="rank-row"><div class="rank-num">${i+1}</div><img src="${IMG(s.cover)}" alt="${esc(s.title)} cover"><div style="flex:1"><b><a href="series.html?id=${s.id}">${esc(s.title)}</a></b><div class="meta">${s.genre} • ${esc(creator(s.creator).pen)} • 👁 ${fmt(s.views)} • ♥ ${fmt(s.likes)}</div></div><span class="chip">★ ${s.rating.toFixed(1)}</span></div>`}
function pageSeries(){
 const s=seriesById(qs.get("id"))||SERIES[0];const c=creator(s.creator);
 const eps=episodes(s);const myRating=store.get("ratings",{})[s.id]||0;
 const liked=likedSeries().includes(s.id),bm=bookmarks().includes(s.id);
 const hist=history().filter(h=>h.sid===s.id).sort((a,b)=>b.ep-a.ep)[0];
 layout("series.html",`<section class="block"><div class="wrap">
 <p><a href="browse.html">← Back to browse</a></p>
 <div class="detail-hero"><div class="cover"><img src="${IMG(s.cover)}" alt="${esc(s.title)} cover art"><span class="chip coral">${s.genre}</span></div>
 <div><div class="kicker">${s.format} • ${s.status} • New episodes ${s.day}</div><h1>${esc(s.title)}</h1>
 <p>by <a href="creator.html?id=${c.id}"><b>${esc(c.pen)}</b></a> (${esc(c.name)}, ${esc(c.city)})</p>
 <p style="font-size:1.08rem">${esc(s.synopsis)}</p>
 <div class="tags">${s.tags.map(t=>`<span class="chip">${esc(t)}</span>`).join("")}</div>
 <div class="stats" style="grid-template-columns:repeat(4,1fr)"><div class="stat"><b>★ ${s.rating.toFixed(1)}</b>rating</div><div class="stat"><b>${fmt(s.views)}</b>reads</div><div class="stat"><b>${fmt(s.likes)}</b>likes</div><div class="stat"><b>${s.eps}</b>episodes</div></div>
 <p><a class="btn" href="reader.html?series=${s.id}&ep=${hist?hist.ep:1}">${hist?"Continue Ep. "+hist.ep:"Read Episode 1 — Free"}</a>
 <button class="btn yellow" id="likeBtn">${liked?"♥ Liked":"♡ Like"}</button>
 <button class="btn ghost" id="bmBtn">${bm?"🔖 In library":"Bookmark"}</button></p>
 <div class="panel"><h3>Rate this series</h3><div class="stars" id="stars">${[1,2,3,4,5].map(n=>`<button data-star="${n}" class="${n<=myRating?"on":""}" aria-label="Rate ${n} stars">★</button>`).join("")}</div>
 <p class="meta" id="rateMsg">${myRating?"You rated it "+myRating+" of 5 stars.":"Tap a star — your rating shapes the charts."}</p></div>
 </div></div>
 <h2 class="mt">Episodes</h2><p class="meta">Episodes 1–5 are free for everyone. Later episodes unlock for 5 coins each, or instantly with <a href="pricing.html"><b>Premium</b></a>. Your balance: <b>🪙 ${wallet().coins} coins</b>${wallet().premium?" • Premium active":""}.</p>
 <div id="epList">${eps.slice().reverse().map(e=>epRow(s,e)).join("")}</div>
 <div class="mt" id="comments">${commentBlock("series:"+s.id)}</div>
 <h2 class="mt">More ${s.genre.toLowerCase()} to love</h2><div class="grid">${SERIES.filter(x=>x.genre===s.genre&&x.id!==s.id).concat(SERIES.filter(x=>x.genre!==s.genre)).slice(0,4).map(x=>seriesCard(x)).join("")}</div>
 </div></section>`);
 bindBookmarks();bindComments("series:"+s.id);
 $("#likeBtn").onclick=e=>{const on=toggleIn("likedSeries",s.id);e.target.textContent=on?"♥ Liked":"♡ Like";toast(on?"Liked! The creator feels the love.":"Like removed.")};
 $("#bmBtn").onclick=e=>{const on=toggleIn("bookmarks",s.id);e.target.textContent=on?"🔖 In library":"Bookmark";toast(on?"Saved to your library.":"Removed from your library.")};
 $$("#stars button").forEach(b=>b.onclick=()=>{const r=store.get("ratings",{});r[s.id]=Number(b.dataset.star);store.set("ratings",r);$$("#stars button").forEach(x=>x.classList.toggle("on",Number(x.dataset.star)<=Number(b.dataset.star)));$("#rateMsg").textContent="You rated it "+b.dataset.star+" of 5 stars. Thanks!";toast("Rating saved.")});
 bindUnlocks(s);
}
function epRow(s,e){
 const open=isUnlocked(s.id,e.n);
 return `<div class="ep-row"><img src="${IMG(s.cover)}" alt="Episode ${e.n} thumbnail" style="object-position:${(e.n*13)%100}% ${(e.n*29)%100}%"><div class="grow"><b>Episode ${e.n}: ${esc(e.title)}</b><div class="meta">${e.date} • ♥ ${fmt(e.likes)} ${e.free?'• <span class="chip teal">FREE</span>':open?'• <span class="chip teal">Unlocked</span>':'• <span class="lock">🔒 5 coins</span>'}</div></div>
 ${open?`<a class="btn small" href="reader.html?series=${s.id}&ep=${e.n}">Read</a>`:`<button class="btn small yellow" data-unlock="${e.n}">Unlock • 5 🪙</button>`}</div>`;
}
function bindUnlocks(s){
 $$("[data-unlock]").forEach(b=>b.onclick=()=>unlockEpisode(s,Number(b.dataset.unlock),()=>location.reload()));
}
function unlockEpisode(s,ep,after){
 const w=wallet();
 if(w.coins<5){
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-bg" id="coinModal"><div class="modal"><h2>Not enough coins</h2><p>Episode ${ep} of <b>${esc(s.title)}</b> costs 5 coins and your balance is 🪙 ${w.coins}. Top up with a coin pack, or go Premium and open every episode on the platform.</p><p><a class="btn" href="pricing.html">See coin packs</a> <button class="btn ghost" id="coinClose">Not now</button></p></div></div>`);
  $("#coinClose").onclick=()=>$("#coinModal").remove();return;
 }
 w.coins-=5;setWallet(w);const u=unlocks();u.push(s.id+":"+ep);store.set("unlocks",u);
 toast("Episode "+ep+" unlocked! Balance: 🪙 "+w.coins);after&&after();
}
const DIALOGUE={
Action:[["Hold on tight — the rooftops are ours tonight!","You call this a shortcut?!","POW!"],["They are gaining on us!","Then we jump. On three…","WHOOSH!"],["That package stays with me.","Big words for someone cornered.","BAM!"],["One more roof. One more chance.","I was born for this skyline.","ZOOM!"]],
Romance:[["You left another note in the notebook.","Maybe I wanted you to find it.","…"],["Your latte art is showing off again.","Only when you are watching.","Thump thump"],["Stay for one more cup?","I thought you would never ask.","Warm"],["Some things are easier written than said.","Then write it. I will wait.","Sigh"]],
Fantasy:[["The river is moving the border stones again.","Then we follow the water, not the map.","RUMBLE"],["That bell remembers your name.","Then it can keep my secret too.","TOLL"],["Magic always asks a price.","I have already paid it once.","SPARKLE"],["The old road appears at low tide.","And vanishes with our footprints.","SPLASH"]],
Comedy:[["Operation Tiffin Rescue starts now!","Why am I the distraction again?","HA!"],["The headteacher is coming!","Act natural. NATURALLY!","GASP"],["That was my last samosa.","Was. Past tense. Delicious.","NOM"],["New plan: blame the ceiling fan.","The fan has an alibi.","WHEEZE"]],
Thriller:[["The suitcase was not on the manifest.","Then whose is it?","CLICK"],["Everyone on this train is lying about something.","Starting with you.","TICK"],["Do not open that door.","Too late. I already heard it.","CREAK"],["Dawn is coming. So is the truth.","Then we run out of night together.","WHISTLE"]],
"Slice of Life":[["Dadi, the pickle jar is older than me.","And twice as wise, beta.","POP"],["Same route as always?","Same route. New story today.","DING DING"],["The roof rehearsal starts at six.","The whole building already knows.","STRUM"],["Monsoon makes everything taste better.","Especially when someone else cooks.","PATTER"]],
"Sci-Fi":[["Station, we have a signal from ourselves.","Dated when? …Next week.","BEEP"],["Orbit looks peaceful from here.","Peaceful is just quiet trouble.","HUM"],["The sea answered in my own voice.","Older. And warning us.","STATIC"],["Hold the line, Mirpur. Home is watching.","Copy that. For Dhaka.","WHOOSH"]],
Horror:[["Keep the lantern burning. Always.","It is just a story, right? …Right?","FLICKER"],["The mist is walking against the wind.","Then do not walk with it.","HUSH"],["That book knows how my story ends.","Then stop reading. Please.","WHISPER"],["She only comes when the river is quiet.","It just went quiet.","DRIP"]]};
const PANEL_POOL=["city-day","rain-window","neon-street","cafe-table","forest-mist","rooftop-dusk","library-hall","ocean-wave","market-x","abstract-pop","space-stars","mountain-lake","beach-rocks","island-aerial","veg-market","school-class"];
function pageReader(){
 const s=seriesById(qs.get("series"))||SERIES[0];
 let ep=Math.min(Math.max(1,Number(qs.get("ep"))||1),s.eps);
 const settings=store.get("readerSettings",{width:720,bright:100});
 if(!isUnlocked(s.id,ep)){
  layout("reader.html",`<section class="block"><div class="wrap center"><div class="panel" style="max-width:560px;margin:30px auto">
  <div style="font-size:3rem">🔒</div><h1>Episode ${ep} is locked</h1>
  <p><b>${esc(s.title)}</b> Episode ${ep} unlocks for <b>5 coins</b>. Your balance is <b>🪙 ${wallet().coins} coins</b>${wallet().premium?" and Premium is active":""}. Unlocked episodes stay open forever.</p>
  <p><button class="btn" id="unlockBtn">Unlock for 5 🪙</button> <a class="btn yellow" href="pricing.html">Premium &amp; coin packs</a></p>
  <p><a href="series.html?id=${s.id}">← All episodes</a> ${ep>1?`• <a href="reader.html?series=${s.id}&ep=${ep-1}">Previous episode</a>`:""}</p></div></div></section>`);
  $("#unlockBtn").onclick=()=>unlockEpisode(s,ep,()=>location.reload());return;
 }
 const lines=DIALOGUE[s.genre]||DIALOGUE.Action;
 const pool=[s.cover,...PANEL_POOL.filter(p=>p!=="market-x"&&p!==s.cover)];
 const panels=Array.from({length:8},(_,i)=>{
  const img=pool[(ep*3+i*2)%pool.length];const d=lines[(ep+i)%lines.length];
  const pos=["tl","br","tr","bl"][i%4];
  return `<div class="rpanel"><img src="${IMG(img)}" alt="${esc(s.title)} episode ${ep} panel ${i+1}" style="object-position:${(i*17+ep*7)%100}% ${(i*23)%100}%">
  ${i===0?`<div class="narr">${esc(s.title)} — Episode ${ep}: ${esc(episodes(s)[ep-1].title)}</div>`:""}
  <div class="cap ${pos}">${esc(i%2?d[1]:d[0])}</div>
  ${i%3===1?`<div class="sfx" style="bottom:64px;left:26px">${esc(d[2])}</div>`:""}</div>`}).join("");
 const liked=likedEps().includes(s.id+":"+ep),bm=bookmarks().includes(s.id);
 layout("reader.html",`<section class="block" style="padding-top:10px"><div class="wrap">
 <div class="reader-bar"><a class="btn small ghost" href="series.html?id=${s.id}">← Episodes</a>
 <b>${esc(s.title)} • Ep. ${ep}</b><div class="progress"><i id="readProgress"></i></div><span class="meta" id="progressText">0%</span>
 <button class="btn small ghost" id="likeEp">${liked?"♥ Liked":"♡ Like"}</button>
 <button class="btn small ghost" id="bmEp">${bm?"🔖 Saved":"Bookmark"}</button></div>
 <div class="panel mb" style="display:flex;gap:18px;flex-wrap:wrap;align-items:end">
  <div style="flex:1;min-width:200px"><label for="widthSel">Reading width</label><select id="widthSel"><option value="560">Cosy (560px)</option><option value="720">Classic (720px)</option><option value="900">Wide (900px)</option></select></div>
  <div style="flex:1;min-width:200px"><label for="brightRange">Brightness: <span id="brightVal">${settings.bright}%</span></label><input type="range" id="brightRange" min="55" max="115" value="${settings.bright}"></div>
  <span class="meta">Settings save automatically on this device.</span></div>
 <div class="strip" id="strip" style="max-width:${settings.width}px;filter:brightness(${settings.bright}%)">${panels}
 <div class="rpanel" style="background:var(--yellow);color:#14101c;padding:34px;text-align:center"><h2>— End of Episode ${ep} —</h2><p>${ep<s.eps?"The next cliffhanger is already inked.":"You have reached the latest episode. New one lands "+s.day+" at 7 AM."}</p></div></div>
 <div class="reader-bar">${ep>1?`<a class="btn small ghost" href="reader.html?series=${s.id}&ep=${ep-1}">← Previous episode</a>`:"<span></span>"}
 <span style="flex:1"></span><a class="btn small ghost" href="series.html?id=${s.id}">All episodes</a>
 ${ep<s.eps?`<a class="btn small" href="reader.html?series=${s.id}&ep=${ep+1}">Next episode →</a>`:`<a class="btn small" href="browse.html">Find another series</a>`}</div>
 <div class="mt" id="comments">${commentBlock("ep:"+s.id+":"+ep)}</div>
 </div></section>`);
 $("#widthSel").value=String(settings.width);
 $("#widthSel").onchange=e=>{settings.width=Number(e.target.value);store.set("readerSettings",settings);$("#strip").style.maxWidth=settings.width+"px";toast("Reading width saved.")};
 $("#brightRange").oninput=e=>{settings.bright=Number(e.target.value);$("#brightVal").textContent=settings.bright+"%";$("#strip").style.filter="brightness("+settings.bright+"%)";store.set("readerSettings",settings)};
 $("#likeEp").onclick=e=>{const on=toggleIn("likedEps",s.id+":"+ep);e.target.textContent=on?"♥ Liked":"♡ Like";toast(on?"Episode liked!":"Like removed.")};
 $("#bmEp").onclick=e=>{const on=toggleIn("bookmarks",s.id);e.target.textContent=on?"🔖 Saved":"Bookmark";toast(on?"Series saved to your library.":"Removed from library.")};
 bindComments("ep:"+s.id+":"+ep);
 recordHistory(s.id,ep,5);
 let lastSave=0;
 addEventListener("scroll",()=>{
  const strip=$("#strip");if(!strip)return;
  const r=strip.getBoundingClientRect();const total=strip.offsetHeight-innerHeight;
  const pct=total>0?Math.min(100,Math.max(0,Math.round(-r.top/total*100))):100;
  $("#readProgress").style.width=pct+"%";$("#progressText").textContent=pct+"%";
  if(Date.now()-lastSave>2500&&pct>5){lastSave=Date.now();recordHistory(s.id,ep,pct)}
 },{passive:true});
}
function pageCreators(){
 layout("creators.html",`<section class="block"><div class="wrap">
 <div class="kicker">Creators</div><h1>Meet the storytellers</h1>
 <p class="meta" style="max-width:44em">Every PanelPop series is an original work by a Bangladeshi creator, paid from Premium subscriptions and coin unlocks. Follow your favourites so new episodes find you first.</p>
 <div class="grid mt">${CREATORS.map(c=>creatorCard(c)).join("")}</div>
 <div class="panel mt center"><h2>Your name could be on this wall</h2><p>Creator Studio is open for new series submissions every month.</p><a class="btn" href="publish.html">Submit your series</a></div>
 </div></section>`);bindFollow();
}
function pageCreator(){
 const c=creator(qs.get("id"));const mine=SERIES.filter(s=>s.creator===c.id);
 const following=store.get("following",[]).includes(c.id);
 layout("creator.html",`<section class="block"><div class="wrap">
 <p><a href="creators.html">← All creators</a></p>
 <div class="detail-hero"><div class="cover"><img src="${IMG(c.img)}" alt="Portrait of ${esc(c.name)}"></div>
 <div><div class="kicker">${esc(c.specialty)} • ${esc(c.city)}</div><h1>${esc(c.pen)}</h1>
 <p><b>${esc(c.name)}</b> • Publishing on PanelPop since ${c.since} • ${fmt(c.followers)} followers</p>
 <p style="font-size:1.08rem">${esc(c.bio)}</p>
 <div class="stats"><div class="stat"><b>${mine.length}</b>series</div><div class="stat"><b>${mine.reduce((a,s)=>a+s.eps,0)}</b>episodes</div><div class="stat"><b>${fmt(mine.reduce((a,s)=>a+s.views,0))}</b>total reads</div><div class="stat"><b>${fmt(c.followers)}</b>followers</div></div>
 <p><button class="btn" data-follow="${c.id}">${following?"✓ Following":"Follow creator"}</button> <a class="btn ghost" href="browse.html?q=${encodeURIComponent(c.pen)}">Search their work</a></p>
 </div></div>
 <h2 class="mt">Series by ${esc(c.pen)}</h2><div class="grid">${mine.map(s=>seriesCard(s,true)).join("")}</div>
 </div></section>`);bindFollow();bindBookmarks();
}
function pagePublish(){
 const covers=["neon-street","cafe-table","fantasy-forest","city-dusk","space-stars","forest-mist","ocean-wave","abstract-pop"];
 layout("publish.html",`<section class="block"><div class="wrap">
 <div class="kicker">Creator Studio</div><h1>Publish your series</h1>
 <div class="two"><div>
 <p style="font-size:1.05rem">PanelPop creators keep their copyright, earn from every Premium read and coin unlock, and get a guaranteed weekly slot once accepted. Tell us about your series below — our editors reply within 10 working days.</p>
 <div class="grid3" style="grid-template-columns:1fr 1fr 1fr"><div class="stat"><b>70%</b>revenue share</div><div class="stat"><b>10 days</b>editor reply</div><div class="stat"><b>2.1M</b>weekly readers</div></div>
 <img src="${IMG("artist-desk")}" alt="A creator drawing at her studio desk" style="border:4px solid var(--line);border-radius:16px;height:300px;width:100%;object-fit:cover;box-shadow:var(--shadow)" class="mt">
 <div class="panel mt"><h3>What editors look for</h3><ul><li>An original story only you could tell</li><li>At least 3 finished episodes ready to review</li><li>A weekly schedule you can honestly keep</li><li>Vertical-scroll panels designed for phones</li></ul></div>
 </div>
 <form class="panel" id="publishForm" novalidate><h2>Series submission</h2>
 <div class="field"><label for="pTitle">Series title *</label><input id="pTitle" maxlength="80"><div class="err" data-err="pTitle"></div></div>
 <div class="two" style="gap:14px"><div class="field"><label for="pGenre">Genre *</label><select id="pGenre"><option value="">Choose a genre</option>${GENRES.map(g=>`<option>${g}</option>`).join("")}</select><div class="err" data-err="pGenre"></div></div>
 <div class="field"><label for="pFormat">Format *</label><select id="pFormat"><option>Webtoon</option><option>Comic</option></select></div></div>
 <div class="field"><label for="pPen">Your pen name *</label><input id="pPen" maxlength="40"><div class="err" data-err="pPen"></div></div>
 <div class="field"><label for="pEmail">Contact email *</label><input id="pEmail" type="email" autocomplete="email"><div class="err" data-err="pEmail"></div></div>
 <div class="field"><label for="pSynopsis">Synopsis (80–600 characters) *</label><textarea id="pSynopsis" rows="5" maxlength="600"></textarea><div class="err" data-err="pSynopsis"></div></div>
 <div class="two" style="gap:14px"><div class="field"><label for="pEps">Finished episodes ready *</label><input id="pEps" type="number" min="1" max="200" value="3"><div class="err" data-err="pEps"></div></div>
 <div class="field"><label for="pDay">Preferred update day</label><select id="pDay">${DAYS.map(d=>`<option>${d}</option>`).join("")}</select></div></div>
 <div class="field"><label for="pCover">Cover style</label><select id="pCover">${covers.map(c=>`<option value="${c}">${c.replace(/-/g," ")}</option>`).join("")}</select>
 <img id="coverPreview" src="${IMG(covers[0])}" alt="Chosen cover style preview" style="height:170px;width:100%;object-fit:cover;border:3px solid var(--line);border-radius:12px;margin-top:10px"></div>
 <div class="field"><label><input type="checkbox" id="pRights" style="width:auto"> I confirm this is my original work and I hold the rights to publish it. *</label><div class="err" data-err="pRights"></div></div>
 <button class="btn" type="submit" style="width:100%">Submit to Creator Studio</button>
 <p class="meta">Submissions appear instantly in your dashboard under “My submissions”.</p></form></div>
 </div></section>`);
 $("#pCover").onchange=e=>$("#coverPreview").src=IMG(e.target.value);
 $("#publishForm").onsubmit=e=>{
  e.preventDefault();let ok=true;
  const check=(id,valid,msg)=>{const el=document.querySelector(`[data-err="${id}"]`);if(el)el.textContent=valid?"":msg;if(!valid)ok=false};
  check("pTitle",$("#pTitle").value.trim().length>=2,"Give your series a title (at least 2 characters).");
  check("pGenre",!!$("#pGenre").value,"Choose a genre.");
  check("pPen",$("#pPen").value.trim().length>=2,"Enter your pen name.");
  check("pEmail",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#pEmail").value.trim()),"Enter a valid email so editors can reply.");
  const syn=$("#pSynopsis").value.trim();check("pSynopsis",syn.length>=80,"Synopsis needs at least 80 characters — sell the cliffhanger! ("+syn.length+"/80)");
  check("pEps",Number($("#pEps").value)>=1,"Tell us how many finished episodes you have.");
  check("pRights",$("#pRights").checked,"Please confirm the work is original and yours.");
  if(!ok){toast("A few fields need attention before submitting.");return}
  const subs=store.get("submissions",[]);
  subs.unshift({title:$("#pTitle").value.trim(),genre:$("#pGenre").value,format:$("#pFormat").value,pen:$("#pPen").value.trim(),email:$("#pEmail").value.trim(),synopsis:syn,eps:Number($("#pEps").value),day:$("#pDay").value,cover:$("#pCover").value,status:"In editorial review",at:new Date().toISOString()});
  store.set("submissions",subs);
  toast("Submission received! Track it in your dashboard.");
  setTimeout(()=>location.href="dashboard.html?tab=submissions",900);
 };
}
function pagePricing(){
 const w=wallet();
 layout("pricing.html",`<section class="block"><div class="wrap">
 <div class="kicker">Premium &amp; coins</div><h1>Read without waiting</h1>
 <p class="meta" style="max-width:46em">Your balance: <b>🪙 ${w.coins} coins</b>${w.premium?" • <b>Premium active</b> until "+esc(w.premiumUntil):""}. Locked episodes cost 5 coins each. Use promo code <b>PANEL20</b> at checkout for 20% off any plan or pack.</p>
 <h2 class="mt">Premium plans</h2><div class="two">${PLANS.filter(p=>p.kind==="plan").map(p=>planCard(p)).join("")}</div>
 <h2 class="mt">Coin packs</h2><div class="grid3">${PLANS.filter(p=>p.kind==="coins").map(p=>planCard(p)).join("")}</div>
 <div class="panel mt"><h3>Paying from Bangladesh</h3><p>We accept <b>bKash</b>, <b>Nagad</b> and all major cards in taka. Coins never expire, unlocked episodes stay yours forever, and Premium can be cancelled anytime from your dashboard — you keep access until the period ends.</p></div>
 </div></section>`);
}
function planCard(p){
 return `<article class="card price-card">${p.id==="premium-yearly"||p.id==="coins-120"?'<span class="chip coral pop">MOST POPULAR</span>':""}
 <h3>${esc(p.name)}</h3><div class="amount">${taka(p.price)}${p.old?` <span class="meta" style="font-size:1rem;text-decoration:line-through">${taka(p.old)}</span>`:""}</div>
 <p class="meta">${esc(p.desc)}</p><ul>${p.perks.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
 <a class="btn ${p.kind==="coins"?"yellow":""}" href="checkout.html?item=${p.id}">Buy now</a></article>`;
}
function pageCheckout(){
 const item=PLANS.find(p=>p.id===qs.get("item"))||PLANS[0];
 layout("checkout.html",`<section class="block"><div class="wrap">
 <div class="kicker">Checkout</div><h1>Complete your purchase</h1>
 <div class="two"><form class="panel" id="payForm" novalidate><h2>Payment</h2>
 <div class="field"><label for="payName">Full name *</label><input id="payName" autocomplete="name" value="${esc(session()?session().name:"")}"><div class="err" data-err="payName"></div></div>
 <div class="field"><label for="payEmail">Email for receipt *</label><input id="payEmail" type="email" autocomplete="email" value="${esc(session()?session().email:"")}"><div class="err" data-err="payEmail"></div></div>
 <div class="field"><label for="payMethod">Payment method</label><select id="payMethod"><option value="bkash">bKash</option><option value="nagad">Nagad</option><option value="card">Debit / credit card</option></select></div>
 <div id="walletFields"><div class="field"><label for="payPhone" id="phoneLabel">bKash number (01XXXXXXXXX) *</label><input id="payPhone" inputmode="numeric" autocomplete="tel"><div class="err" data-err="payPhone"></div></div></div>
 <div id="cardFields" style="display:none">
  <div class="field"><label for="cardNum">Card number *</label><input id="cardNum" inputmode="numeric" autocomplete="cc-number"><div class="err" data-err="cardNum"></div></div>
  <div class="two" style="gap:14px"><div class="field"><label for="cardExp">Expiry (MM/YY) *</label><input id="cardExp" autocomplete="cc-exp"><div class="err" data-err="cardExp"></div></div>
  <div class="field"><label for="cardCvc">CVC *</label><input id="cardCvc" inputmode="numeric" autocomplete="cc-csc"><div class="err" data-err="cardCvc"></div></div></div></div>
 <div class="field"><label for="promo">Promo code</label><div style="display:flex;gap:8px"><input id="promo" style="flex:1"><button class="btn small ghost" type="button" id="applyPromo">Apply</button></div><div class="err" id="promoMsg"></div></div>
 <button class="btn" type="submit" style="width:100%" id="payBtn">Pay ${taka(item.price)}</button>
 <p class="meta">Payments are processed in Bangladeshi taka. Your coins or Premium activate immediately after payment.</p></form>
 <div><div class="panel"><h2>Order summary</h2>
 <table><tr><td>${esc(item.name)}</td><td style="text-align:right"><b>${taka(item.price)}</b></td></tr>
 <tr id="discountRow" style="display:none"><td>Promo PANEL20 (−20%)</td><td style="text-align:right" id="discountVal"></td></tr>
 <tr><td><b>Total due</b></td><td style="text-align:right"><b id="totalVal">${taka(item.price)}</b></td></tr></table>
 <ul>${item.perks.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
 <p class="meta">Current balance: 🪙 ${wallet().coins} coins${wallet().premium?" • Premium active":""}.</p></div>
 <div class="panel mt"><h3>Change your mind?</h3><p>Compare every plan and coin pack before you pay.</p><a class="btn small ghost" href="pricing.html">Back to Premium &amp; coins</a></div></div></div>
 </div></section>`);
 let discount=0;
 const total=()=>Math.round(item.price*(1-discount));
 function refresh(){$("#totalVal").textContent=taka(total());$("#payBtn").textContent="Pay "+taka(total());
  $("#discountRow").style.display=discount?"":"none";$("#discountVal").textContent="−"+taka(item.price-total())}
 $("#applyPromo").onclick=()=>{const code=$("#promo").value.trim().toUpperCase();
  if(code==="PANEL20"){discount=0.2;$("#promoMsg").style.color="#0a7d4f";$("#promoMsg").textContent="PANEL20 applied — 20% off!"}
  else{discount=0;$("#promoMsg").style.color="#d90429";$("#promoMsg").textContent="That code is not recognised. Try PANEL20."}
  refresh()};
 $("#payMethod").onchange=e=>{const m=e.target.value;
  $("#walletFields").style.display=m==="card"?"none":"";$("#cardFields").style.display=m==="card"?"":"none";
  $("#phoneLabel").textContent=(m==="bkash"?"bKash":"Nagad")+" number (01XXXXXXXXX) *"};
 $("#payForm").onsubmit=e=>{
  e.preventDefault();let ok=true;const m=$("#payMethod").value;
  const check=(id,valid,msg)=>{const el=document.querySelector(`[data-err="${id}"]`);if(el)el.textContent=valid?"":msg;if(!valid)ok=false};
  check("payName",$("#payName").value.trim().length>=3,"Enter the name on the account.");
  check("payEmail",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#payEmail").value.trim()),"Enter a valid email for your receipt.");
  if(m!=="card")check("payPhone",/^01[3-9]\d{8}$/.test($("#payPhone").value.replace(/[\s-]/g,"")),"Enter an 11-digit mobile number starting 01.");
  else{check("cardNum",/^\d{15,16}$/.test($("#cardNum").value.replace(/[\s-]/g,"")),"Enter a 15–16 digit card number.");
   check("cardExp",/^(0[1-9]|1[0-2])\/\d{2}$/.test($("#cardExp").value.trim()),"Use MM/YY format.");
   check("cardCvc",/^\d{3,4}$/.test($("#cardCvc").value.trim()),"CVC is 3–4 digits.")}
  if(!ok){toast("Please fix the highlighted fields.");return}
  const order={id:"PP"+Date.now().toString().slice(-8),item:item.id,name:item.name,amount:total(),method:m,promo:discount?"PANEL20":"",at:new Date().toISOString()};
  const orders=store.get("orders",[]);orders.unshift(order);store.set("orders",orders);
  const w=wallet();
  if(item.kind==="coins"){w.coins+=item.coins}
  else{w.premium=true;const d=new Date();d.setMonth(d.getMonth()+(item.id==="premium-yearly"?12:1));w.premiumUntil=d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});if(item.id==="premium-yearly")w.coins+=300}
  setWallet(w);
  layout("checkout.html",`<section class="block"><div class="wrap center"><div class="panel" style="max-width:600px;margin:30px auto">
   <div style="font-size:3rem">🎉</div><h1>Payment successful!</h1>
   <p>Order <b>${order.id}</b> • ${esc(item.name)} • ${taka(order.amount)} via ${m==="card"?"card":m==="bkash"?"bKash":"Nagad"}${order.promo?" • PANEL20 applied":""}.</p>
   <p>${item.kind==="coins"?"🪙 "+item.coins+" coins added. New balance: <b>"+w.coins+" coins</b>.":"Premium is active until <b>"+esc(w.premiumUntil)+"</b>. Every episode is open — happy bingeing!"}</p>
   <p><a class="btn" href="browse.html">Start reading</a> <a class="btn ghost" href="dashboard.html?tab=purchases">View purchases</a></p></div></div></section>`);
  toast("Order "+order.id+" confirmed.");
 };
 refresh();
}
/* ---------- auth ---------- */
function authShell(title,inner){layout(title.toLowerCase()+".html",`<section class="block"><div class="wrap"><div class="auth panel">
 <div class="center"><span class="bubble">${title}</span><h1 class="mt">${title} to PanelPop</h1></div>${inner}</div></div></section>`)}
function pageLogin(){
 authShell("Log in",`<form id="loginForm" novalidate>
 <div class="field"><label for="liEmail">Email</label><input id="liEmail" type="email" autocomplete="email"><div class="err" data-err="liEmail"></div></div>
 <div class="field"><label for="liPw">Password</label><input id="liPw" type="password" autocomplete="current-password"><div class="err" data-err="liPw"></div></div>
 <button class="btn" type="submit" style="width:100%">Log in</button>
 <p class="center"><a href="forgot.html">Forgot your password?</a> • New here? <a href="signup.html"><b>Create an account</b></a></p></form>`);
 $("#loginForm").onsubmit=e=>{e.preventDefault();
  const email=$("#liEmail").value.trim().toLowerCase(),pw=$("#liPw").value;
  const user=users().find(u=>u.email===email);
  document.querySelector('[data-err="liEmail"]').textContent=user?"":"No account found for that email. Sign up first!";
  document.querySelector('[data-err="liPw"]').textContent="";
  if(!user)return;
  if(hashPw(pw,user.salt)!==user.hash){document.querySelector('[data-err="liPw"]').textContent="That password does not match. Try again or reset it.";return}
  store.set("session",{name:user.name,email:user.email});
  toast("Welcome back, "+user.name.split(" ")[0]+"!");setTimeout(()=>location.href="dashboard.html",700)};
}
function pageSignup(){
 authShell("Sign up",`<form id="signupForm" novalidate>
 <div class="field"><label for="suName">Full name</label><input id="suName" autocomplete="name"><div class="err" data-err="suName"></div></div>
 <div class="field"><label for="suEmail">Email</label><input id="suEmail" type="email" autocomplete="email"><div class="err" data-err="suEmail"></div></div>
 <div class="field"><label for="suPw">Password (8+ characters, with a number)</label><input id="suPw" type="password" autocomplete="new-password"><div class="err" data-err="suPw"></div></div>
 <div class="field"><label for="suPw2">Repeat password</label><input id="suPw2" type="password" autocomplete="new-password"><div class="err" data-err="suPw2"></div></div>
 <div class="field"><label><input type="checkbox" id="suTerms" style="width:auto"> I agree to the reader terms and privacy policy.</label><div class="err" data-err="suTerms"></div></div>
 <button class="btn" type="submit" style="width:100%">Create my account</button>
 <p class="center">Already reading with us? <a href="login.html"><b>Log in</b></a></p>
 <p class="meta center">New accounts start with 40 free coins. Your password is hashed on this device and never sent anywhere.</p></form>`);
 $("#signupForm").onsubmit=e=>{e.preventDefault();let ok=true;
  const check=(id,valid,msg)=>{document.querySelector(`[data-err="${id}"]`).textContent=valid?"":msg;if(!valid)ok=false};
  const name=$("#suName").value.trim(),email=$("#suEmail").value.trim().toLowerCase(),pw=$("#suPw").value;
  check("suName",name.length>=3,"Enter your full name.");
  check("suEmail",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)&&!users().some(u=>u.email===email),"Enter a valid email that is not already registered.");
  check("suPw",pw.length>=8&&/\d/.test(pw),"Use at least 8 characters including a number.");
  check("suPw2",pw===$("#suPw2").value,"Passwords do not match.");
  check("suTerms",$("#suTerms").checked,"Please accept the terms to continue.");
  if(!ok)return;
  const salt=Math.random().toString(36).slice(2,12);
  const all=users();all.push({name,email,salt,hash:hashPw(pw,salt),joined:new Date().toISOString()});store.set("users",all);
  store.set("session",{name,email});
  toast("Account created — 40 free coins are in your wallet!");
  setTimeout(()=>location.href="dashboard.html",800)};
}
function pageForgot(){
 authShell("Reset password",`<div id="forgotBox"><form id="forgotForm" novalidate>
 <p>Enter the email you signed up with and set a new password for this device.</p>
 <div class="field"><label for="fgEmail">Email</label><input id="fgEmail" type="email" autocomplete="email"><div class="err" data-err="fgEmail"></div></div>
 <div class="field"><label for="fgPw">New password (8+ characters, with a number)</label><input id="fgPw" type="password" autocomplete="new-password"><div class="err" data-err="fgPw"></div></div>
 <div class="field"><label for="fgPw2">Repeat new password</label><input id="fgPw2" type="password" autocomplete="new-password"><div class="err" data-err="fgPw2"></div></div>
 <button class="btn" type="submit" style="width:100%">Set new password</button>
 <p class="center">Remembered it? <a href="login.html"><b>Log in</b></a></p></form></div>`);
 $("#forgotForm").onsubmit=e=>{e.preventDefault();let ok=true;
  const check=(id,valid,msg)=>{document.querySelector(`[data-err="${id}"]`).textContent=valid?"":msg;if(!valid)ok=false};
  const email=$("#fgEmail").value.trim().toLowerCase(),pw=$("#fgPw").value;
  const all=users();const user=all.find(u=>u.email===email);
  check("fgEmail",!!user,"No account found for that email on this device.");
  check("fgPw",pw.length>=8&&/\d/.test(pw),"Use at least 8 characters including a number.");
  check("fgPw2",pw===$("#fgPw2").value,"Passwords do not match.");
  if(!ok)return;
  user.salt=Math.random().toString(36).slice(2,12);user.hash=hashPw(pw,user.salt);store.set("users",all);
  $("#forgotBox").innerHTML=`<div class="center"><div style="font-size:2.6rem">✅</div><h2>Password updated</h2><p>Log in with your new password and get back to the story.</p><a class="btn" href="login.html">Log in</a></div>`;
  toast("Password updated.")};
}
/* ---------- dashboard ---------- */
function pageDashboard(){
 const user=session();const w=wallet();
 if(!user){layout("dashboard.html",`<section class="block"><div class="wrap center"><div class="panel" style="max-width:560px;margin:30px auto">
 <h1>Your library is waiting</h1><p>Log in to see your bookmarks, reading history, coins, purchases and Creator Studio submissions. New readers get 40 free coins.</p>
 <p><a class="btn" href="login.html">Log in</a> <a class="btn yellow" href="signup.html">Create account</a></p></div></div></section>`);return}
 const tabs=[["library","📚 Library"],["history","🕘 History"],["wallet","🪙 Wallet"],["purchases","🧾 Purchases"],["submissions","🎨 My submissions"],["settings","⚙ Settings"]];
 let tab=qs.get("tab")||"library";if(!tabs.some(t=>t[0]===tab))tab="library";
 let body="";
 if(tab==="library"){
  const list=bookmarks().map(seriesById).filter(Boolean);
  body=list.length?`<div class="grid">${list.map(s=>seriesCard(s)).join("")}</div>`
   :`<div class="panel center"><h3>Your library shelf is empty</h3><p>Bookmark any series and it will live here, ready for your next commute.</p><a class="btn" href="browse.html">Browse series</a></div>`;
 }else if(tab==="history"){
  const h=history();
  body=h.length?h.map(x=>{const s=seriesById(x.sid);if(!s)return"";return `<div class="ep-row"><img src="${IMG(s.cover)}" alt="${esc(s.title)} cover"><div class="grow"><b>${esc(s.title)} — Episode ${x.ep}</b><div class="progress" style="margin:6px 0"><i style="width:${x.progress}%"></i></div><div class="meta">${x.progress}% read • ${new Date(x.at).toLocaleDateString("en-GB",{day:"numeric",month:"short"})}</div></div><a class="btn small" href="reader.html?series=${s.id}&ep=${x.ep}">Continue</a></div>`}).join("")
   :`<div class="panel center"><h3>No reading history yet</h3><p>Open any episode and your progress will be saved here automatically.</p><a class="btn" href="browse.html">Start episode one</a></div>`;
 }else if(tab==="wallet"){
  body=`<div class="two"><div class="panel center"><div class="kicker">Coin balance</div><div style="font-family:'Arial Black';font-size:3rem">🪙 ${w.coins}</div><p>Enough to unlock ${Math.floor(w.coins/5)} locked episodes. Coins never expire.</p><a class="btn yellow" href="pricing.html">Top up coins</a></div>
  <div class="panel center"><div class="kicker">Premium</div><h2>${w.premium?"Active until "+esc(w.premiumUntil):"Not active"}</h2><p>${w.premium?"Every episode is open, and new episodes arrive seven days early.":"Open every episode on PanelPop and read new releases a week early."}</p><a class="btn" href="pricing.html">${w.premium?"Extend Premium":"Go Premium"}</a></div></div>`;
 }else if(tab==="purchases"){
  const orders=store.get("orders",[]);
  body=orders.length?`<div class="panel"><table><tr><th>Order</th><th>Item</th><th>Paid</th><th>Method</th><th>Date</th></tr>${orders.map(o=>`<tr><td><b>${esc(o.id)}</b></td><td>${esc(o.name)}${o.promo?" ("+esc(o.promo)+")":""}</td><td>${taka(o.amount)}</td><td>${esc(o.method)}</td><td>${new Date(o.at).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}</td></tr>`).join("")}</table></div>`
   :`<div class="panel center"><h3>No purchases yet</h3><p>Coin packs and Premium plans you buy will be listed here with receipts.</p><a class="btn" href="pricing.html">See plans &amp; packs</a></div>`;
 }else if(tab==="submissions"){
  const subs=store.get("submissions",[]);
  body=(subs.length?subs.map(x=>`<div class="ep-row"><img src="${IMG(x.cover)}" alt="${esc(x.title)} cover style"><div class="grow"><b>${esc(x.title)}</b> <span class="chip violet">${esc(x.status)}</span><div class="meta">${esc(x.genre)} • ${esc(x.format)} • by ${esc(x.pen)} • ${x.eps} episodes ready • updates ${esc(x.day)}</div><p class="meta">${esc(x.synopsis.slice(0,140))}…</p></div></div>`).join("")
   :`<div class="panel center"><h3>No submissions yet</h3><p>Publish your own comic or webtoon and track its editorial review here.</p></div>`)
   +`<p class="mt"><a class="btn" href="publish.html">Submit a new series</a></p>`;
 }else{
  const prefs=store.get("prefs",{alerts:true,weekly:true,genre:"Romance"});
  body=`<div class="two"><form class="panel" id="settingsForm"><h3>Reader preferences</h3>
   <div class="field"><label><input type="checkbox" id="prefAlerts" style="width:auto" ${prefs.alerts?"checked":""}> New episode alerts for followed creators</label></div>
   <div class="field"><label><input type="checkbox" id="prefWeekly" style="width:auto" ${prefs.weekly?"checked":""}> Friday cliffhanger roundup email</label></div>
   <div class="field"><label for="prefGenre">Favourite genre</label><select id="prefGenre">${GENRES.map(g=>`<option ${prefs.genre===g?"selected":""}>${g}</option>`).join("")}</select></div>
   <button class="btn" type="submit">Save preferences</button></form>
  <div class="panel"><h3>Your data</h3><p>Download your library, history, purchases and submissions as a CSV file.</p>
   <button class="btn yellow" id="csvBtn">Export my data (CSV)</button>
   <h3 class="mt">Account</h3><p class="meta">Signed in as ${esc(user.name)} (${esc(user.email)}).</p>
   <button class="btn ghost" id="dashLogout">Log out</button></div></div>`;
 }
 layout("dashboard.html",`<section class="block"><div class="wrap">
 <div class="kicker">Dashboard</div><h1>Assalamu alaikum, ${esc(user.name.split(" ")[0])}!</h1>
 <div class="stats"><div class="stat"><b>🪙 ${w.coins}</b>coins</div><div class="stat"><b>${bookmarks().length}</b>in library</div><div class="stat"><b>${history().length}</b>episodes read</div><div class="stat"><b>${w.premium?"Premium":"Free"}</b>plan</div></div>
 <div class="tabs mt">${tabs.map(t=>`<button data-tab="${t[0]}" class="${tab===t[0]?"on":""}">${t[1]}</button>`).join("")}</div>
 <div id="tabBody">${body}</div></div></section>`);
 $$("[data-tab]").forEach(b=>b.onclick=()=>location.href="dashboard.html?tab="+b.dataset.tab);
 bindBookmarks();
 const sf=$("#settingsForm");
 if(sf)sf.onsubmit=e=>{e.preventDefault();store.set("prefs",{alerts:$("#prefAlerts").checked,weekly:$("#prefWeekly").checked,genre:$("#prefGenre").value});toast("Preferences saved.")};
 const dl=$("#dashLogout");if(dl)dl.onclick=()=>{store.set("session",null);location.href="index.html"};
 const csv=$("#csvBtn");
 if(csv)csv.onclick=()=>{
  const rows=[["type","title","detail","value"]];
  bookmarks().map(seriesById).filter(Boolean).forEach(s=>rows.push(["library",s.title,s.genre,"rating "+s.rating]));
  history().forEach(h=>{const s=seriesById(h.sid);if(s)rows.push(["history",s.title,"episode "+h.ep,h.progress+"%"])});
  store.get("orders",[]).forEach(o=>rows.push(["purchase",o.name,o.id,o.amount+" BDT"]));
  store.get("submissions",[]).forEach(x=>rows.push(["submission",x.title,x.status,x.genre]));
  const text=rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(",")).join("\n");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:"text/csv"}));a.download="panelpop-my-data.csv";a.click();URL.revokeObjectURL(a.href);
  toast("CSV exported — check your downloads.")};
}
/* ---------- info pages ---------- */
function pageAbout(){
 layout("about.html",`<section class="block"><div class="wrap">
 <div class="kicker">About PanelPop</div><h1>Bangladeshi stories, drawn for the phone in your pocket</h1>
 <div class="two"><div><p style="font-size:1.08rem">PanelPop Comics launched in Dhanmondi, Dhaka in 2021 with three creators and one belief: the best cliffhangers in the world could be written about rickshaw rides, monsoon kitchens and rooftop chases — in the voices of the people who live them.</p>
 <p>Today ${CREATORS.length} featured creators publish ${SERIES.length} original series to 2.1 million weekly readers across Bangladesh and the diaspora. Creators keep their copyright and earn 70 percent of Premium and coin revenue from their work.</p>
 <div class="stats" style="grid-template-columns:repeat(3,1fr)"><div class="stat"><b>2021</b>founded in Dhaka</div><div class="stat"><b>2.1M</b>weekly readers</div><div class="stat"><b>70%</b>creator share</div></div>
 <p><a class="btn" href="creators.html">Meet the creators</a> <a class="btn yellow" href="publish.html">Publish with us</a></p></div>
 <img src="${IMG("artist-tablet")}" alt="Creator inking an episode at PanelPop's Dhanmondi studio" style="border:4px solid var(--line);border-radius:16px;height:420px;width:100%;object-fit:cover;box-shadow:var(--shadow)"></div>
 <h2 class="mt">How PanelPop works</h2><div class="grid3">
 <div class="card"><div class="body"><h3>1. Read free</h3><p>The first five episodes of every series are free — no card, no catch. Fall in love first.</p></div></div>
 <div class="card"><div class="body"><h3>2. Unlock or go Premium</h3><p>Later episodes open for 5 coins each, or all at once with Premium from ${taka(249)} a month.</p></div></div>
 <div class="card"><div class="body"><h3>3. Creators get paid</h3><p>70 percent of what you spend goes to the artists and writers behind your favourite series.</p></div></div></div>
 </div></section>`);
}
function pageContact(){
 layout("contact.html",`<section class="block"><div class="wrap">
 <div class="kicker">Contact</div><h1>Talk to the PanelPop team</h1>
 <div class="two"><div class="panel"><h2>Visit or call</h2>
 <p><b>PanelPop Comics Ltd.</b><br>Level 5, House 18, Road 7, Dhanmondi<br>Dhaka 1205, Bangladesh</p>
 <p>📞 <a href="tel:+8801712555018"><b>+880 1712-555018</b></a> (Sat–Thu, 10 AM–7 PM)<br>
 ✉️ <a href="mailto:hello@panelpop.com.bd"><b>hello@panelpop.com.bd</b></a><br>
 🎨 Creator support: <a href="mailto:creators@panelpop.com.bd"><b>creators@panelpop.com.bd</b></a></p>
 <img src="${IMG("city-day")}" alt="Dhaka city skyline near the PanelPop office" style="border:3px solid var(--line);border-radius:12px;height:220px;width:100%;object-fit:cover">
 <p class="meta">Billing questions are answered within one working day. Please include your order number (it starts with PP).</p></div>
 <form class="panel" id="contactForm" novalidate><h2>Send a message</h2>
 <div class="field"><label for="cName">Your name *</label><input id="cName" autocomplete="name"><div class="err" data-err="cName"></div></div>
 <div class="field"><label for="cEmail">Email *</label><input id="cEmail" type="email" autocomplete="email"><div class="err" data-err="cEmail"></div></div>
 <div class="field"><label for="cTopic">Topic</label><select id="cTopic"><option>Reading &amp; episodes</option><option>Coins &amp; Premium billing</option><option>Creator Studio</option><option>Partnerships</option><option>Something else</option></select></div>
 <div class="field"><label for="cMsg">Message *</label><textarea id="cMsg" rows="6" maxlength="1200"></textarea><div class="err" data-err="cMsg"></div></div>
 <button class="btn" type="submit" style="width:100%">Send message</button></form></div>
 </div></section>`);
 $("#contactForm").onsubmit=e=>{e.preventDefault();let ok=true;
  const check=(id,valid,msg)=>{document.querySelector(`[data-err="${id}"]`).textContent=valid?"":msg;if(!valid)ok=false};
  check("cName",$("#cName").value.trim().length>=3,"Please tell us your name.");
  check("cEmail",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#cEmail").value.trim()),"Enter a valid email so we can reply.");
  check("cMsg",$("#cMsg").value.trim().length>=10,"Your message needs a little more detail (10+ characters).");
  if(!ok)return;
  const msgs=store.get("messages",[]);msgs.unshift({name:$("#cName").value.trim(),email:$("#cEmail").value.trim(),topic:$("#cTopic").value,msg:$("#cMsg").value.trim(),at:new Date().toISOString()});store.set("messages",msgs);
  e.target.innerHTML=`<div class="center"><div style="font-size:2.6rem">💌</div><h2>Message sent!</h2><p>Thanks for writing — we reply within one working day, Sat–Thu.</p><a class="btn" href="browse.html">Back to reading</a></div>`;
  toast("Message sent to the PanelPop team.")};
}
function pageFaq(){
 const faqs=[
 ["Are the first episodes really free?","Yes. Episodes 1–5 of every series are free for every reader, with no card required. From episode 6, episodes unlock for 5 coins each or instantly with Premium."],
 ["How much is Premium, and what do I get?","Premium Monthly is "+taka(249)+" and Premium Yearly is "+taka(1990)+" (with 300 bonus coins). Premium opens every locked episode, delivers new episodes seven days early, and adds a Premium badge to your comments."],
 ["How do coins work? Do they expire?","Coins unlock individual episodes at 5 coins each. They never expire, unlocked episodes stay open forever, and packs start at "+taka(99)+" for 50 coins. New accounts receive 40 free coins."],
 ["Which payment methods do you accept?","bKash, Nagad and all major debit and credit cards, billed in Bangladeshi taka. Use promo code PANEL20 at checkout for 20% off any plan or coin pack."],
 ["When do new episodes arrive?","Every day at 7:00 AM Dhaka time, following the weekly schedule. Premium members read each episode seven days before its public release."],
 ["I draw comics. How do I publish on PanelPop?","Submit through Creator Studio with at least three finished episodes. Editors reply within 10 working days. Accepted creators keep their copyright and earn 70 percent of revenue from their series."],
 ["Can I read on my phone?","PanelPop is designed phone-first: vertical-scroll episodes, adjustable reading width and brightness, and progress that saves automatically in your dashboard."],
 ["How do I cancel Premium?","Cancel anytime from your dashboard settings. You keep Premium access until the end of the period you paid for, and your coins and unlocked episodes remain yours."]];
 layout("faq.html",`<section class="block"><div class="wrap" style="max-width:860px">
 <div class="kicker">FAQ</div><h1>Questions, answered</h1>
 ${faqs.map((f,i)=>`<div class="faq-item ${i===0?"open":""}"><button data-faq="${i}">${esc(f[0])} <span style="float:right">▾</span></button><div class="ans">${esc(f[1])}</div></div>`).join("")}
 <div class="panel mt center"><h3>Still stuck?</h3><p>Our Dhaka support team replies within one working day.</p><a class="btn" href="contact.html">Contact support</a></div>
 </div></section>`);
 $$("[data-faq]").forEach(b=>b.onclick=()=>b.parentElement.classList.toggle("open"));
}
function pageBlog(){
 layout("blog.html",`<section class="block"><div class="wrap">
 <div class="kicker">News &amp; stories</div><h1>The PanelPop journal</h1>
 <div class="grid3 mt">${POSTS.map(p=>`<article class="card"><div class="cover"><a href="article.html?id=${p.id}"><img src="${IMG(p.img)}" alt="${esc(p.title)}"></a><span class="chip">${esc(p.cat)}</span></div>
 <div class="body"><div class="meta">${esc(p.date)} • ${esc(p.author)}</div><h3><a href="article.html?id=${p.id}">${esc(p.title)}</a></h3><p class="meta">${esc(p.excerpt)}</p>
 <a class="btn small ghost" href="article.html?id=${p.id}" style="margin-top:auto">Read story →</a></div></article>`).join("")}</div>
 </div></section>`);
}
function pageArticle(){
 const p=POSTS.find(x=>x.id===qs.get("id"))||POSTS[0];
 const others=POSTS.filter(x=>x.id!==p.id).slice(0,3);
 layout("article.html",`<section class="block"><div class="wrap" style="max-width:860px">
 <p><a href="blog.html">← All stories</a></p><span class="chip coral">${esc(p.cat)}</span>
 <h1 class="mt">${esc(p.title)}</h1><p class="meta">${esc(p.date)} • ${esc(p.author)}</p>
 <img src="${IMG(p.img)}" alt="${esc(p.title)}" style="border:4px solid var(--line);border-radius:16px;height:380px;width:100%;object-fit:cover;box-shadow:var(--shadow)">
 ${p.body.map(par=>`<p style="font-size:1.08rem">${esc(par)}</p>`).join("")}
 <div class="panel mt center"><h3>Enjoying PanelPop stories?</h3><p>The comics are even better. First five episodes of every series are free.</p><a class="btn" href="browse.html">Start reading</a></div>
 <h2 class="mt">More from the journal</h2><div class="grid3">${others.map(x=>`<article class="card"><div class="cover"><a href="article.html?id=${x.id}"><img src="${IMG(x.img)}" alt="${esc(x.title)}"></a></div><div class="body"><h3><a href="article.html?id=${x.id}">${esc(x.title)}</a></h3><div class="meta">${esc(x.date)}</div></div></article>`).join("")}</div>
 </div></section>`);
}
function page404(){
 layout("404.html",`<section class="block"><div class="wrap center">
 <div class="pow" style="position:static;display:inline-block;font-size:1.6rem">404!</div>
 <h1 class="mt">This panel is missing from the page</h1>
 <p class="meta" style="max-width:34em;margin:0 auto">The page you are looking for was never inked — or the artist moved it. Head back to the catalogue and find a story that exists.</p>
 <p class="mt"><a class="btn" href="index.html">Home</a> <a class="btn yellow" href="browse.html">Browse series</a></p>
 <img src="${IMG("sketchbook")}" alt="A sketchbook page waiting for its next panel" style="border:4px solid var(--line);border-radius:16px;height:300px;width:100%;max-width:640px;object-fit:cover;margin:24px auto;box-shadow:var(--shadow)">
 </div></section>`);
}
/* ---------- router ---------- */
document.documentElement.dataset.theme=store.get("theme","light");
const PAGES={"index.html":pageIndex,"browse.html":pageBrowse,"schedule.html":pageSchedule,"rankings.html":pageRankings,
"series.html":pageSeries,"reader.html":pageReader,"creators.html":pageCreators,"creator.html":pageCreator,
"publish.html":pagePublish,"pricing.html":pagePricing,"checkout.html":pageCheckout,"login.html":pageLogin,
"signup.html":pageSignup,"forgot.html":pageForgot,"dashboard.html":pageDashboard,"about.html":pageAbout,
"contact.html":pageContact,"faq.html":pageFaq,"blog.html":pageBlog,"article.html":pageArticle,"404.html":page404};
const page=document.body.dataset.page||"index.html";
(PAGES[page]||page404)();
