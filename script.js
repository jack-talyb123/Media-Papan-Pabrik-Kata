const $=id=>document.getElementById(id);
"PAPAN PABRIK KATA".split("").forEach((c,i)=>{const s=document.createElement("span");s.textContent=c===" "?"\u00A0":c;s.style.color=["#e53935","#f57c00","#43a047","#1e88e5","#d81b60","#8e24aa"][i%6];$("t").appendChild(s)});

document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{
 document.querySelectorAll(".tabs button").forEach(x=>x.setAttribute("aria-selected",x===b));
 ["v1","v2","v3"].forEach(v=>$(v).classList.toggle("hide",v!==b.dataset.t));
});

/* ---------- RAKIT ---------- */
const PRE=["me","pe","ber"],ROOT=["sapu","tulis","baca","anak","kupas","pukul","makan","main","jalan","lari"],SUF=["an","kan"];
const OK=new Set(("menyapu menulis membaca mengupas memukul memakan memainkan menjalankan melarikan membacakan menuliskan memukulkan "+
"penyapu penulis pembaca pengupas pemukul pemakan pemain pelari pejalan penulisan pembacaan pemukulan "+
"bermain berjalan berlari bacaan tulisan pukulan makanan mainan jalanan kupasan sapuan tuliskan bacakan mainkan pukulkan jalankan larikan").split(" "));
const st={p:null,r:null,s:null};
function aff(p,r){const c=r[0],me=p==="me";
 if(p==="ber")return "ber"+r;
 const L={k:me?"meng":"peng",t:me?"men":"pen",s:me?"meny":"peny",p:me?"mem":"pem"};
 if(L[c])return L[c]+r.slice(1);
 if(c==="b")return (me?"mem":"pem")+r;
 if(c==="j"&&me)return "men"+r;
 if("aiueo".includes(c))return (me?"meng":"peng")+r;
 return p+r}
function mk(txt,cls,fn,sel){const b=document.createElement("button");b.className="card "+cls+(sel?" sel":"");b.textContent=txt;b.onclick=fn;return b}
function pick(k,v){st[k]=st[k]===v?null:v;render()}
function tray(id,arr,k,cls,fmt){const e=$(id);e.innerHTML="";arr.forEach(v=>e.appendChild(mk(fmt(v),cls,()=>pick(k,v),st[k]===v)))}
function slot(id,k,cls,fmt){const e=$(id);e.innerHTML="";if(st[k])e.appendChild(mk(fmt(st[k])+" ✕",cls,()=>pick(k,st[k])))}
function render(){
 tray("tp",PRE,"p","y",v=>v+"-");tray("tr",ROOT,"r","b",v=>v);tray("ts",SUF,"s","y",v=>"-"+v);
 slot("sp","p","y",v=>v+"-");slot("sr","r","b",v=>v);slot("ss","s","y",v=>"-"+v);
 const {p,r,s}=st,res=$("res"),note=$("note");let out="?",cls="",msg="",lit=null;
 if(!r){msg=p||s?"Sekarang pilih kata dasar (kartu biru).":"Pilih satu kata dasar (kartu biru) untuk mulai."}
 else if(!p&&!s){out=r;msg="“"+r+"” adalah kata dasar. Ia sudah punya arti sendiri. Tambahkan imbuhan (kartu kuning)!"}
 else{
  const w=(p?aff(p,r):r)+(s||"");
  if(OK.has(w)){out=w;cls="ok";
   const bits=[];
   if(p==="me")bits.push("me- membuat kata kerja.");
   if(p==="pe")bits.push("pe- menyebut orang atau alat yang melakukan sesuatu.");
   if(p==="ber")bits.push("ber- membuat kata kerja.");
   if(s==="an")bits.push("-an membuat kata benda.");
   if(s==="kan")bits.push("-kan membuat kata kerja (menyuruh atau untuk orang lain).");
   msg="Hebat! “"+w+"”. "+bits.join(" ");
   const c=r[0];
   if((p==="me"||p==="pe")&&"ktsp".includes(c)){lit=c;
    msg="<s>"+p+r+(s||"")+"</s> salah. <em>"+w+"</em> benar! Huruf awal <b>"+c+"</b> luluh dan diganti "+({k:"ng",t:"n",s:"ny",p:"m"})[c]+".";}
  }else{
   msg=r==="anak"?"“anak” paling seru dijadikan kata ulang. Coba tab Kata Ulang!":"Hmm, “"+w+"” belum lazim dipakai. Coba kombinasi lain!"}
 }
 res.className="res "+cls;res.innerHTML='<div class="lab">Hasil</div><b class="pop">'+out+"</b>";
 note.innerHTML=msg;
 document.querySelectorAll("#chips span").forEach(x=>x.classList.toggle("on",x.dataset.k===lit));
}
$("clr").onclick=()=>{st.p=st.r=st.s=null;render()};
render();

/* ---------- KATA ULANG ---------- */
const RU=[["anak","🧒"],["buku","📘"],["meja","🪑"],["mobil","🚗"],["kucing","🐱"]];
function ru(i){
 const [w,e]=RU[i];
 $("ru").querySelectorAll(".card").forEach((b,j)=>b.classList.toggle("sel",j===i));
 $("ru1").innerHTML=w+" + - + "+w+"<br>= "+w+"-"+w;
 $("ru2").textContent=e+"  →  "+e+e+e;
 $("ru3").textContent="Satu "+w+" berubah menjadi banyak "+w+". Kata ulang biasanya berarti jamak (lebih dari satu).";
}
RU.forEach((x,i)=>$("ru").appendChild(mk(x[0],"b",()=>ru(i))));ru(0);

/* ---------- KUIS ---------- */
const Q=[
["Kartu mana yang kata dasar?",["baca","me-","-kan"],0,"Kata dasar sudah punya arti sendiri. Imbuhan tidak."],
["baca + -an = ...",["bacaan","membaca","berbaca"],0,"Akhiran -an membuat kata benda: bacaan."],
["me- + tulis = ...",["menulis","metulis","mentulis"],0,"Huruf t luluh dan diganti n."],
["me- + sapu = ...",["menyapu","mesapu","mensapu"],0,"Huruf s luluh dan diganti ny."],
["pe- + pukul = ...",["pemukul","pepukul","pempukul"],0,"Huruf p luluh dan diganti m."],
["Mana yang artinya banyak anak?",["anak-anak","anak","anakanak"],0,"Kata ulang memakai tanda hubung."]];
let qi=0,score=0;
function shuf(a){return a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1])}
function quiz(){
 const z=$("qz");
 if(qi>=Q.length){z.innerHTML='<p class="q">Selesai! 🎉</p><div class="big">'+score+" / "+Q.length+'</div><p class="fb">'+(score===Q.length?"Sempurna! Kamu Ahli Pabrik Kata!":"Bagus! Coba lagi untuk nilai yang lebih tinggi.")+'</p><button class="btn" id="rs">Main lagi</button>';$("rs").onclick=()=>{qi=0;score=0;quiz()};return}
 const [q,o,a,ex]=Q[qi];
 z.innerHTML='<p class="fb">Soal '+(qi+1)+" dari "+Q.length+'</p><p class="q"></p><div class="opts"></div><p class="fb" id="fb"></p>';
 z.querySelector(".q").textContent=q;
 let done=false;
 shuf(o.map((t,i)=>[t,i===a])).forEach(([t,c])=>{
  const b=mk(t,"b",()=>{if(done)return;done=true;
   if(c){score++;b.classList.add("right");$("fb").textContent="Benar! "+ex}
   else{b.classList.add("wrong");z.querySelectorAll(".card").forEach(x=>{if(x.dataset.c)x.classList.add("right")});$("fb").textContent="Belum tepat. "+ex}
   const n=document.createElement("button");n.className="btn";n.textContent=qi===Q.length-1?"Lihat nilai":"Lanjut";n.onclick=()=>{qi++;quiz()};z.appendChild(n)});
  if(c)b.dataset.c=1;z.querySelector(".opts").appendChild(b)});
}
quiz();
