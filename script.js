let s=JSON.parse(localStorage.getItem("supuData")||'{"coins":0,"gems":100,"book":[]}');
const $=x=>document.getElementById(x);
function save(){localStorage.setItem("supuData",JSON.stringify(s));ui()}
function ui(){ $("coins").textContent=s.coins;$("gems").textContent=s.gems;$("collection").innerHTML=s.book.length?s.book.map(x=>"<div>📌 "+x+"</div>").join(""):"まだ何もありません。ゲームで集めよう！"}
function book(x){if(!s.book.includes(x)){s.book.push(x);save()}}
const gach=["⭐ ノーマル","⭐⭐ レア","⭐⭐⭐ SR","🌈 SSR","👑 UR","🐉 LR","🔥 炎","❄️ 氷","⚡ 雷","💎 ダイヤ"];
const fish=["🐟 アジ","🐠 クマノミ","🦑 イカ","🦈 サメ","🐋 クジラ","🐉 龍魚","💎 ダイヤフィッシュ","🌈 レインボーフィッシュ","🦀 キングクラブ","👑 海王魚"];
function gacha(){if(s.gems<10)return alert("ダイヤが足りません！");s.gems-=10;let r=gach[Math.floor(Math.random()*gach.length)];$("title").textContent="🎰 ガチャ結果";$("text").textContent=r+" をゲット！";book(r);save()}
function fishing(){if(s.coins<5)return alert("コインが足りません！");s.coins-=5;let r=fish[Math.floor(Math.random()*fish.length)];$("title").textContent="🐟 釣り結果";$("text").textContent=r+" を釣った！";book(r);save()}
function catGame(){let a=$("area"),c=document.createElement("div");c.className="fall";c.textContent="🐱";c.style.left=Math.random()*85+"%";c.style.top="-50px";a.innerHTML="";a.appendChild(c);let y=-50,t=setInterval(()=>{y+=5;c.style.top=y+"px";if(y>330){clearInterval(t);c.remove()}},20);c.onclick=()=>{s.coins+=10;$("text").textContent="🐱 キャッチ！ +10コイン";c.remove();clearInterval(t);save()}}
function coinGame(){let a=$("area"),c=document.createElement("div");c.className="fall";c.textContent="🪙";c.style.left=Math.random()*85+"%";c.style.top=Math.random()*80+"%";a.appendChild(c);c.onclick=()=>{s.coins+=5;$("text").textContent="+5コイン！";c.remove();save()}}
function redeem(){let x=$("code").value.trim();if(x==="SUPUNEKO2026"){s.gems+=2026;save();alert("2026ダイヤ獲得！")}else if(x==="supuneko1-subscribe2000"){s.gems+=2000;save();alert("2000ダイヤ獲得！")}else alert("コードが違います。")}
ui();
let today=new Date().toDateString();if(localStorage.getItem("loginBonus")!==today){s.gems+=10;localStorage.setItem("loginBonus",today);save()}
setInterval(()=>{$("popup").classList.add("show");setTimeout(()=>$("popup").classList.remove("show"),4000)},15000);
$("menu").onclick=()=>{$("nav").classList.toggle("open")};
