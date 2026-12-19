/* =====================================================
   الوحدة الثانية: تركيب المادة وخصائصها
   لفتح غرفة مقفلة: غيّري locked:true إلى locked:false
   ===================================================== */
(() => {
const C2 = "#d0344f";
const opt = (arr, cols) => arr.map((l,i) => ({k:l, l, c:(cols||PAL)[i%4]}));
const fact = (cat, q, right, wrong, e, s) => ({cat, q, ans:right, opts: opt(shuffle([right, ...wrong])), e, s});
const card = (emoji, bg="#fde8ec", sub="") => svg(`${sky(bg)}<circle cx="160" cy="96" r="62" fill="#fff" opacity=".75"/>
  <text x="160" y="120" text-anchor="middle" font-size="64">${emoji}</text>
  ${sub ? `<text x="160" y="186" text-anchor="middle" font-size="15" font-weight="800" fill="#14213d" direction="rtl">${sub}</text>` : ""}`);

/* ---------- العناصر ---------- */
const EL = {
  H:{n:"الهيدروجين", lat:"Hydor", c:"#f4f6fb", t:"#14213d", st:"غاز", k:"لافلز"},
  O:{n:"الأكسجين", lat:"Oxys", c:"#e5484d", t:"#fff", st:"غاز", k:"لافلز"},
  C:{n:"الكربون", lat:"Carbo", c:"#2b2b2b", t:"#fff", st:"صلب", k:"لافلز"},
  N:{n:"النيتروجين", lat:"Nitron", c:"#2f80ed", t:"#fff", st:"غاز", k:"لافلز"},
  S:{n:"الكبريت", lat:"Sulfur", c:"#f2d230", t:"#14213d", st:"صلب", k:"لافلز"},
  Cl:{n:"الكلور", lat:"Chloros", c:"#7cc576", t:"#14213d", st:"غاز", k:"لافلز"},
  Fe:{n:"الحديد", lat:"Ferrum", c:"#8a909b", t:"#fff", st:"صلب", k:"فلز"},
  Cu:{n:"النحاس", lat:"Cuprum", c:"#c87533", t:"#fff", st:"صلب", k:"فلز"},
  Al:{n:"الألومنيوم", lat:"Alumen", c:"#c7ced8", t:"#14213d", st:"صلب", k:"فلز"},
  Na:{n:"الصوديوم", lat:"Natrium", c:"#b8c0cc", t:"#14213d", st:"صلب", k:"فلز"},
  K:{n:"البوتاسيوم", lat:"Kalium", c:"#a9a3c9", t:"#14213d", st:"صلب", k:"فلز"},
  Ca:{n:"الكالسيوم", lat:"Calcis", c:"#e6e0cf", t:"#14213d", st:"صلب", k:"فلز"},
  Mg:{n:"المغنيسيوم", lat:"Magnesia", c:"#d7dbe2", t:"#14213d", st:"صلب", k:"فلز"},
  Si:{n:"السيليكون", lat:"Silex", c:"#6c8aa8", t:"#fff", st:"صلب", k:"شبه فلز"}
};
const TRAP = {Na:"So", K:"Po", Fe:"Ir", Cu:"Co", Ca:"C", Mg:"Ma", Al:"A", Si:"S", Cl:"C", S:"Su", C:"Ca", O:"Ox", N:"Ni", H:"He"};
const atom = (x, y, s, r=16) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${EL[s].c}" stroke="#14213d" stroke-width="1.5"/><text x="${x}" y="${y+r*.35}" text-anchor="middle" font-size="${r*.9}" font-weight="800" fill="${EL[s].t}">${s}</text>`;
const tile = (s, extra="") => svg(`${sky("#fdeef1")}<rect x="110" y="30" width="100" height="110" rx="14" fill="${EL[s].c}" stroke="#14213d" stroke-width="3"/>
  <text x="160" y="100" text-anchor="middle" font-size="52" font-weight="800" fill="${EL[s].t}">${s}</text>
  <text x="160" y="128" text-anchor="middle" font-size="15" font-weight="700" fill="${EL[s].t}" direction="rtl">${EL[s].lat}</text>
  <text x="160" y="172" text-anchor="middle" font-size="20" font-weight="800" fill="#14213d" direction="rtl">${extra || EL[s].n}</text>`);
const tileQ = s => svg(`${sky("#fdeef1")}<rect x="110" y="30" width="100" height="110" rx="14" fill="#fff" stroke="#14213d" stroke-width="3" stroke-dasharray="8 6"/>
  <text x="160" y="104" text-anchor="middle" font-size="56" font-weight="800" fill="#14213d">؟</text>
  <text x="160" y="172" text-anchor="middle" font-size="22" font-weight="800" fill="#14213d" direction="rtl">${EL[s].n}</text>`);

/* =====================================================
   الدرس الأول: تركيب المادة
   ===================================================== */
const MOLS = [
  {n:"الهيدروجين", t:"عنصر", d:[["H",140,90],["H",172,90]]},
  {n:"الأكسجين", t:"عنصر", d:[["O",142,90],["O",178,90]]},
  {n:"النيتروجين", t:"عنصر", d:[["N",142,90],["N",178,90]]},
  {n:"الحديد", t:"عنصر", d:[[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2]].map(([a,b])=>["Fe",112+a*32,58+b*32])},
  {n:"النحاس", t:"عنصر", d:[[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2]].map(([a,b])=>["Cu",112+a*32,58+b*32])},
  {n:"الماء", t:"مركّب", d:[["O",160,92],["H",132,112],["H",188,112]]},
  {n:"ثاني أكسيد الكربون", t:"مركّب", d:[["O",124,92],["C",160,92],["O",196,92]]},
  {n:"كبريتيد الحديد", t:"مركّب", d:[[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2]].map(([a,b])=>[(a+b)%2?"S":"Fe",112+a*32,58+b*32])},
  {n:"السكّر", t:"مركّب", d:[["C",130,80],["C",160,70],["C",190,80],["O",145,110],["O",175,110],["H",112,100],["H",208,100],["H",160,40]]}
];
const molSVG = m => svg(`${sky("#fdeef1")}${m.d.map(([s,x,y])=>atom(x,y,s,15)).join("")}<text x="160" y="184" text-anchor="middle" font-size="18" font-weight="800" fill="#14213d" direction="rtl">${m.n}</text>`);
const SYMS = Object.keys(EL);
const MATTER_DEF = [
  () => fact("def","أصغر جزء من المادة لا يتجزّأ، ويحتفظ بصفاتها، يسمّى…","الذرّة",["الجزيء","المركّب","الخلية"],"الذرّة وحدة بناء المادة، وهي أصغر جزء يحتفظ بصفاتها.", svg(sky("#fdeef1")+atom(160,96,"O",40))),
  () => fact("def","مادة نقية تتكوّن من النوع نفسه من الذرّات تسمّى…","العنصر",["المركّب","الخليط","الجزيء"],"العنصر مادة نقية تتكوّن من نوع واحد من الذرّات، مثل الحديد والنحاس.", molSVG(MOLS[3])),
  () => fact("def","مادة نقية تتكوّن من اتحاد عنصرين مختلفين أو أكثر تسمّى…","المركّب",["العنصر","الذرّة","الفلز"],"المركّب يتكوّن من اتحاد عنصرين مختلفين أو أكثر، مثل الماء.", molSVG(MOLS[5])),
  () => fact("def","سمّى الفيلسوف اليوناني «ديموقراط» أصغر أجزاء المادة بالذرّات، وتعني…","الشيء الذي لا يتجزّأ",["الشيء اللامع","الشيء الثقيل"],"اعتقد ديموقراط أن المادة تتكوّن من جسيمات صغيرة جداً لا يمكن تقسيمها.", card("🏛️")),
  () => fact("def","ذرّة العنصر…","تحمل صفات العنصر وتمثّله",["تختلف في صفاتها عن العنصر","لا علاقة لها بالعنصر"],"ذرّة العنصر تحمل صفات العنصر وتمثّله.", svg(sky("#fdeef1")+atom(160,96,"Cu",40))),
  () => fact("def","ما أساس اشتقاق رموز العناصر؟","أول حرف أو أول حرفين من اسم العنصر اللاتيني",["أول حرف من الاسم العربي","لون العنصر"],"مثلاً: الحديد Ferrum ← Fe، والصوديوم Natrium ← Na.", tile("Fe")),
  () => fact("def","لماذا يُرمز لبعض العناصر بحرف واحد ولبعضها بحرفين؟","لأن أسماء بعض العناصر اللاتينية تبدأ بالحرف نفسه",["لأن بعض العناصر أثقل","لأن بعضها غازات"],"الكربون Carbo رمزه C، والكالسيوم Calcis رمزه Ca حتى لا يتشابها.", svg(sky("#fdeef1")+atom(120,96,"C",34)+atom(200,96,"Ca",34))),
  () => fact("def","عند كتابة رمز العنصر المكوّن من حرفين…","الحرف الأول كبير والثاني صغير",["الحرفان كبيران","الحرفان صغيران"],"مثل: Na و Cu و Fe.", tile("Na")),
  () => fact("molec","ماذا ينتج عن اتحاد ذرّتين من عنصر الأكسجين؟","جزيء أكسجين",["جزيء ماء","ذرّة كربون","جزيء ثاني أكسيد الكربون"],"جزيء الأكسجين يتكوّن من ذرّتين من العنصر نفسه.", svg(sky("#fdeef1")+atom(110,96,"O")+`<text x="140" y="104" font-size="24" font-weight="800">+</text>`+atom(170,96,"O")+`<text x="198" y="104" font-size="24" font-weight="800">←</text><text x="268" y="104" text-anchor="middle" font-size="36" font-weight="800">؟</text>`)),
  () => fact("molec","ماذا ينتج عن اتحاد ذرّتين من الأكسجين وذرّة من الكربون؟","جزيء ثاني أكسيد الكربون",["جزيء أكسجين","جزيء ماء","ذرّة نحاس"],"جزيء ثاني أكسيد الكربون يتكوّن من ذرّات عنصرين مختلفين، لذلك هو مركّب.", svg(sky("#fdeef1")+atom(90,96,"O")+atom(130,96,"C")+atom(170,96,"O")+`<text x="198" y="104" font-size="24" font-weight="800">←</text><text x="262" y="104" text-anchor="middle" font-size="36" font-weight="800">؟</text>`)),
  () => fact("molec","الجزيء يتكوّن من اتحاد…","ذرّتين أو أكثر",["ذرّة واحدة فقط","خليتين"],"قد تكون ذرّات الجزيء من العنصر نفسه (جزيء أكسجين) أو من عناصر مختلفة (جزيء ماء).", molSVG(MOLS[5]))
];
function symQ(s){
  const wrong = shuffle([TRAP[s], ...shuffle(SYMS.filter(x=>x!==s && x!==TRAP[s])).slice(0,2)]).filter(x=>x!==s);
  return {cat:"sym", q:`ما رمز عنصر ${EL[s].n}؟`, s:tileQ(s), ans:s, opts: opt(shuffle([s, ...wrong.slice(0,3)])), e:`رمز ${EL[s].n} هو ${s}، من اسمه اللاتيني ${EL[s].lat}.`, after: box => box.innerHTML = tile(s)};
}
function matterQuestions(){
  const ec = shuffle(MOLS).slice(0,3).map(m => ({cat:"ec", q:`${m.n}: هل هو عنصر أم مركّب؟`, s:molSVG(m), ans:m.t, opts:opt(["عنصر","مركّب"],["#2f80ed","#e84393"]),
    e: m.t==="عنصر" ? `${m.n} عنصر، لأنه يتكوّن من نوع واحد من الذرّات.` : `${m.n} مركّب، لأنه يتكوّن من اتحاد عنصرين مختلفين أو أكثر.`}));
  const syms = shuffle(SYMS).slice(0,3).map(symQ);
  const s = rnd(SYMS.filter(x=>x.length===2 || "CONHS".includes(x)));
  const lat = {cat:"lat", q:`رمز ${EL[s].n} هو ${s}. من أي اسم لاتيني اشتُقّ؟`, s:svg(sky("#fdeef1")+atom(160,92,s,46)), ans:EL[s].lat,
    opts: opt(shuffle([EL[s].lat, ...shuffle(SYMS.filter(x=>x!==s)).slice(0,3).map(x=>EL[x].lat)])), e:`${EL[s].n} اسمه اللاتيني ${EL[s].lat}، ومنه جاء الرمز ${s}.`};
  const defs = shuffle(MATTER_DEF.slice(0,8)).slice(0,2).map(f=>f());
  const mol = rnd(MATTER_DEF.slice(8))();
  return shuffle([...ec, ...syms, lat, ...defs, mol]);
}

/* مختبر تركيب المادة */
const MLAB = `<style>.mem{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.mem button{min-height:64px;border:0;border-radius:12px;background:${C2};color:#fff;font-weight:800;font-size:15px;cursor:pointer;line-height:1.2;padding:4px}
.mem button.open{background:#fff;color:#14213d;outline:2px solid ${C2}}.mem button.ok{background:#1fa35b;color:#fff;cursor:default}
.mem button .sy{font-size:24px;direction:ltr}.build{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}</style>
<h2>🔬 مختبر تركيب المادة</h2>
<p class="muted">ثلاث تجارب: قصّي الورقة حتى تصلي إلى الذرّة، وابني جزيئات، والعبي لعبة الرموز.</p>
<div class="exp"><span class="tag">التجربة ١</span><h3>قصّي ورقة الألومنيوم إلى نصفين… مرة بعد مرة</h3>
  <div class="stage" id="u2cut"></div>
  <div class="seg"><button id="u2c1">✂️ قصّي مرة</button><button id="u2c5">✂️ قصّي ٥ مرات</button><button id="u2c0">↺ من جديد</button></div>
  <div class="conc hide" id="u2cc"></div></div>
<div class="exp"><span class="tag">التجربة ٢</span><h3>ابني الجزيء: اضغطي على الذرّات لتجمعيها</h3>
  <div class="stage" id="u2mol"></div>
  <div class="seg" id="u2pal"><button data-at="O">🔴 أكسجين O</button><button data-at="H">⚪ هيدروجين H</button><button data-at="C">⚫ كربون C</button><button data-at="N">🔵 نيتروجين N</button></div>
  <div class="seg"><button id="u2chk">✅ ما الذي بنيتُه؟</button><button id="u2clr">↺ امسحي</button></div>
  <div class="conc" id="u2molr">ابني: جزيء أكسجين، جزيء ماء، جزيء ثاني أكسيد الكربون…</div>
  <div class="conc hide" id="u2mc" style="margin-top:10px"></div></div>
<div class="exp"><span class="tag">التجربة ٣</span><h3>لعبة الذاكرة: طابقي اسم العنصر مع رمزه</h3>
  <div class="mem" id="u2mem"></div>
  <p class="muted" id="u2memr" style="margin:8px 0 0;font-size:15px"></p></div>`;
const KNOWN = {"O,O":["جزيء أكسجين","عنصر"], "H,H":["جزيء هيدروجين","عنصر"], "N,N":["جزيء نيتروجين","عنصر"], "H,H,O":["جزيء ماء","مركّب"], "C,O,O":["جزيء ثاني أكسيد الكربون","مركّب"], "C,O":["جزيء أول أكسيد الكربون","مركّب"]};
function cutDraw(n){
  const L = 30/Math.pow(2,n);
  const txt = n===31 ? "⚛️ قطر ذرّة واحدة!" : n>=18 ? (n===18 ? "جزء من مليون من المتر" : "أصغر من جزء من مليون من المتر") : L>=1 ? `${ar(r1(L))} سم` : L>=0.1 ? `${ar(r1(L*10))} ملم` : "صغيرة جداً… بالكاد تُرى";
  const w = Math.max(2, 260*Math.pow(L/30, .35));
  return svg(`${sky("#fdeef1")}${n===31 ? atom(160,92,"Al",42) : `<rect x="${160-w/2}" y="${80}" width="${w}" height="26" rx="3" fill="#c7ced8" stroke="#7b8aa0"/>`}
    <text x="160" y="40" text-anchor="middle" font-size="18" font-weight="800" fill="#14213d" direction="rtl">عدد مرات القص: ${ar(n)}</text>
    <text x="160" y="160" text-anchor="middle" font-size="20" font-weight="800" fill="${C2}" direction="rtl">طول القطعة: ${txt}</text>`);
}
function matterLabInit(){
  let n = 0;
  const cut = k => { n = Math.min(31, n + k); $("u2cut").innerHTML = cutDraw(n);
    if (n === 31) concBox($("u2cc"), [{q:"استنتجي: أصغر جزء من المادة لا يتجزّأ ويحتفظ بصفاتها يسمّى…", o:["الذرّة","الخلية","الجزيء"], a:"الذرّة", e:"بعد ٣١ مرة قص نصل إلى قطر ذرّة واحدة، وهي وحدة بناء المادة."}]); };
  $("u2c1").onclick = () => cut(1); $("u2c5").onclick = () => cut(5); $("u2c0").onclick = () => { n = 0; cut(0); };
  cut(0);
  let parts = [], built = new Set();
  const drawMol = () => $("u2mol").innerHTML = svg(`${sky("#fdeef1")}${parts.length ? parts.map((s,i)=>atom(160+(i-(parts.length-1)/2)*40, 96, s, 20)).join("") : `<text x="160" y="104" text-anchor="middle" font-size="18" fill="#5b6b82" direction="rtl">اضغطي على الذرّات بالأسفل 👇</text>`}`);
  document.querySelectorAll("[data-at]").forEach(b => b.onclick = () => { if (parts.length < 3) parts.push(b.dataset.at); drawMol(); });
  $("u2clr").onclick = () => { parts = []; drawMol(); $("u2molr").textContent = "ابني: جزيء أكسجين، جزيء ماء، جزيء ثاني أكسيد الكربون…"; };
  $("u2chk").onclick = () => {
    const key = [...parts].sort().join(","), k = KNOWN[key];
    if (!parts.length) return;
    if (k){ built.add(key); beep(true); $("u2molr").textContent = `👏 بنيتِ ${k[0]} — وهو ${k[1]==="عنصر"?"جزيء عنصر (ذرّات من نوع واحد)":"جزيء مركّب (ذرّات من عناصر مختلفة)"}`; }
    else { beep(false); $("u2molr").textContent = "🤔 هذا ليس من الجزيئات التي درسناها. جرّبي: O+O أو H+H+O أو O+C+O"; }
    if (built.size === 3) concBox($("u2mc"), [
      {q:"جزيء الأكسجين يتكوّن من ذرّات…", o:["من النوع نفسه","من أنواع مختلفة"], a:"من النوع نفسه", e:"لذلك الأكسجين عنصر."},
      {q:"الماء وثاني أكسيد الكربون…", o:["مركّبات","عناصر"], a:"مركّبات", e:"يتكوّن كل منهما من اتحاد عنصرين مختلفين."}]);
  };
  drawMol();
  // لعبة الذاكرة
  const pick6 = shuffle(SYMS).slice(0,6);
  const cards = shuffle([...pick6.map(s=>({s, t:"sym"})), ...pick6.map(s=>({s, t:"name"}))]);
  let open = [], moves = 0, got = 0;
  $("u2mem").innerHTML = cards.map((c,i)=>`<button data-m="${i}">❓</button>`).join("");
  const btns = [...$("u2mem").querySelectorAll("button")];
  const face = (b, c) => { b.innerHTML = c.t==="sym" ? `<span class="sy">${c.s}</span>` : ""; if (c.t!=="sym") b.textContent = EL[c.s].n; };
  $("u2memr").textContent = "اقلبي بطاقتين في كل مرة";
  btns.forEach((b,i) => b.onclick = () => {
    if (open.length === 2 || b.classList.contains("ok") || open.includes(i)) return;
    face(b, cards[i]); b.classList.add("open"); open.push(i);
    if (open.length === 2){
      moves++; const [a, c] = open;
      if (cards[a].s === cards[c].s){ [a,c].forEach(j => { btns[j].classList.remove("open"); btns[j].classList.add("ok"); }); open = []; got++; beep(true);
        $("u2memr").textContent = got === 6 ? `🎉 أحسنتِ! أنهيتِ اللعبة في ${ar(moves)} محاولة` : `طابقتِ ${ar(got)} من ٦`; }
      else setTimeout(() => { [a,c].forEach(j => { btns[j].classList.remove("open"); btns[j].textContent = "❓"; }); open = []; }, 900);
    }
  });
}

/* =====================================================
   الدرس الثاني: بعض الخصائص الفيزيائية والكيميائية للعناصر
   ===================================================== */
const LABEL = ["Fe","Cu","Al","C","S"];
const PROP = {
  Fe:{shine:1, hammer:1, elec:1, heat:"جيد", mag:1, melt:1538},
  Cu:{shine:1, hammer:1, elec:1, heat:"ممتاز", mag:0, melt:1084},
  Al:{shine:1, hammer:1, elec:1, heat:"جيد جداً", mag:0, melt:660},
  C: {shine:0, hammer:0, elec:1, heat:"ضعيف", mag:0, melt:3547},
  S: {shine:0, hammer:0, elec:0, heat:"رديء جداً", mag:0, melt:113}
};
const TESTS = [
  {k:"shine", n:"✨ اللمعان", l:"اللمعان"}, {k:"hammer", n:"🔨 الطرق", l:"الطرق"}, {k:"elec", n:"💡 الكهرباء", l:"توصيل الكهرباء"},
  {k:"heat", n:"🔥 الحرارة", l:"توصيل الحرارة"}, {k:"mag", n:"🧲 المغناطيس", l:"التمغنط"}, {k:"melt", n:"🌡️ الانصهار", l:"درجة الانصهار"}
];
const resText = (s, k) => { const p = PROP[s][k];
  return k==="shine" ? (p?"لامع ✨":"غير لامع") : k==="hammer" ? (p?"يتشكّل صفيحة":"يتكسّر (هش)") : k==="elec" ? (p?"يضيء المصباح 💡":"لا يضيء") :
    k==="heat" ? p : k==="mag" ? (p?"يُجذب 🧲":"لا يُجذب") : `${ar(p)} س°`; };
function testSVG(s, k){
  const e = EL[s], p = PROP[s][k];
  const block = (x,y,w,h,extra="") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${e.c}" stroke="#14213d" stroke-width="2" ${extra}/>`;
  let body = "";
  if (k==="shine") body = `<defs><linearGradient id="u2sh" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    ${block(100,70,120,70)}${p?`<rect x="100" y="70" width="40" height="70" fill="url(#u2sh)">${A("translate","-20 0;100 0",1.4)}</rect>`:""}
    <g>${A("translate","0 0;60 0;0 0",1)}<rect x="90" y="56" width="50" height="16" rx="3" fill="#e8b04a" stroke="#8a5a2b"/></g>`;
  if (k==="hammer") body = `${p ? `<rect x="120" y="120" width="80" height="30" rx="6" fill="${e.c}" stroke="#14213d" stroke-width="2"><animate attributeName="height" values="30;30;14" keyTimes="0;.5;1" dur="1.2s" fill="freeze"/><animate attributeName="y" values="120;120;136" keyTimes="0;.5;1" dur="1.2s" fill="freeze"/><animate attributeName="width" values="80;80;130" keyTimes="0;.5;1" dur="1.2s" fill="freeze"/><animate attributeName="x" values="120;120;95" keyTimes="0;.5;1" dur="1.2s" fill="freeze"/></rect>`
     : [[120,120],[150,126],[178,118],[136,140],[166,142]].map(([x,y],i)=>`<path d="M${x} ${y}l14 -6l10 12l-12 10z" fill="${e.c}" stroke="#14213d"><animateTransform attributeName="transform" type="translate" values="0 0;0 0;${(i-2)*14} ${4+i%2*6}" keyTimes="0;.5;1" dur="1.2s" fill="freeze"/></path>`).join("")}
    <rect x="80" y="150" width="160" height="20" fill="#5b6b82"/>
    <g><animateTransform attributeName="transform" type="rotate" values="-35 250 60;0 250 60;-12 250 60" keyTimes="0;.5;1" dur="1.2s" fill="freeze"/><path d="M250 60L172 100" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><rect x="146" y="86" width="34" height="34" rx="4" fill="#4a505a" transform="rotate(-27 163 103)"/></g>`;
  if (k==="elec") body = `<path d="M70 150H110M210 150H250V60H190M130 60H70V150" stroke="#14213d" stroke-width="3" fill="none"/>
    <rect x="130" y="48" width="60" height="24" rx="5" fill="#2b2b2b"/><text x="160" y="66" text-anchor="middle" font-size="13" fill="#fff">بطّارية</text>
    ${block(110,140,100,20)}<circle cx="250" cy="96" r="18" fill="${p?"#ffe066":"#eef3fa"}" stroke="#14213d" stroke-width="2">${p?`<animate attributeName="r" values="18;21;18" dur="1s" repeatCount="indefinite"/>`:""}</circle>
    ${p?`<circle cx="250" cy="96" r="34" fill="#ffe066" opacity=".35"/>`:""}`;
  if (k==="heat"){ const sp = {"ممتاز":.8,"جيد جداً":1.2,"جيد":1.8,"ضعيف":4,"رديء جداً":9}[p];
    body = `<path d="M60 150Q60 178 100 178H220Q260 178 260 150V120H60Z" fill="#9cc8ff" stroke="#2f80ed" stroke-width="2"/><text x="160" y="168" text-anchor="middle" font-size="13" fill="#14213d">ماء ساخن ♨️</text>
      ${block(70,96,180,12)}${[110,150,190,230].map((x,i)=>`<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 70" keyTimes="0;${(.25+i*.18).toFixed(2)};1" dur="${(sp*(1+i*.4)).toFixed(1)}s" fill="freeze"/><ellipse cx="${x}" cy="92" rx="6" ry="4" fill="#2b2b2b"/><circle cx="${x}" cy="96" r="4" fill="#f6ecd2"/></g>`).join("")}`; }
  if (k==="mag") body = `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;${p?-56:0} 0" keyTimes="0;.5;1" dur="2s" fill="freeze"/>${block(176,110,70,24)}</g>
    <g><animateTransform attributeName="transform" type="translate" values="0 0;${p?56:40} 0;${p?0:40} 0" keyTimes="0;.5;1" dur="2s" fill="freeze"/><rect x="60" y="104" width="60" height="36" rx="4" fill="#e5484d"/><rect x="90" y="104" width="30" height="36" rx="4" fill="#2f80ed"/><text x="75" y="128" text-anchor="middle" fill="#fff" font-weight="800">N</text><text x="105" y="128" text-anchor="middle" fill="#fff" font-weight="800">S</text></g>`;
  if (k==="melt") body = `${block(120,96,80,40, p<500?`><animate attributeName="height" values="40;40;14" keyTimes="0;.6;1" dur="2s" fill="freeze"/><animate attributeName="y" values="96;96;122" keyTimes="0;.6;1" dur="2s" fill="freeze"/></rect><rect x="0" y="0" width="0" height="0"`:"")}
    <path d="M140 170q20 -40 40 0z" fill="#f2994a"><animate attributeName="d" values="M140 170q20 -40 40 0z;M140 170q20 -54 40 0z;M140 170q20 -40 40 0z" dur=".5s" repeatCount="indefinite"/></path>
    <rect x="250" y="40" width="14" height="120" rx="7" fill="#fff" stroke="#14213d"/><rect x="253" y="${150-Math.min(105, p/3547*105)}" width="8" height="${Math.min(105,p/3547*105)+8}" rx="4" fill="#e5484d"/>`;
  return svg(`${sky("#fdeef1")}${body}<text x="160" y="30" text-anchor="middle" font-size="17" font-weight="800" fill="#14213d" direction="rtl">${e.n}: ${resText(s,k)}</text>`);
}
const PLAB = `<style>.ptab{width:100%;border-collapse:collapse;font-size:13px;margin-top:8px;table-layout:fixed}.ptab th,.ptab td{border:1px solid #e6ecf5;padding:4px 2px;text-align:center;line-height:1.25}.ptab th{background:#fdeef1;font-size:12px}.ptab td.on{background:#fff4cf}</style>
<h2>🔬 مختبر خصائص العناصر</h2>
<p class="muted">اختاري عنصراً، ثم اختاري التجربة، وراقبي النتيجة. املئي الجدول كله إن استطعتِ!</p>
<div class="exp"><div class="stage" id="u2pv"></div>
  <div class="seg" id="u2pel"></div>
  <div class="seg" id="u2pt"></div>
  <table class="ptab" id="u2ptab"></table>
  <p class="muted" id="u2pnote" style="margin:6px 0 0;font-size:14px"></p>
  <div class="conc hide" id="u2pc" style="margin-top:10px"></div></div>`;
function propLabInit(){
  let el = "Fe", filled = new Set();
  $("u2pel").innerHTML = LABEL.map(s=>`<button data-el="${s}">${EL[s].n}</button>`).join("");
  $("u2pt").innerHTML = TESTS.map(t=>`<button data-tk="${t.k}">${t.n}</button>`).join("");
  const table = () => { $("u2ptab").innerHTML = `<tr><th>الخاصية</th>${LABEL.map(s=>`<th>${EL[s].n.replace("ال","")}</th>`).join("")}</tr>` +
    TESTS.map(t=>`<tr><th>${t.l}</th>${LABEL.map(s=>`<td class="${filled.has(s+t.k)?"on":""}">${filled.has(s+t.k)?resText(s,t.k):"…"}</td>`).join("")}</tr>`).join(""); };
  const mark = () => $("u2pel").querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.el===el));
  $("u2pel").querySelectorAll("button").forEach(b => b.onclick = () => { el = b.dataset.el; mark(); $("u2pv").innerHTML = svg(sky("#fdeef1")+`<rect x="110" y="60" width="100" height="70" rx="8" fill="${EL[el].c}" stroke="#14213d" stroke-width="2"/><text x="160" y="160" text-anchor="middle" font-size="18" font-weight="800" fill="#14213d" direction="rtl">${EL[el].n} — اختاري تجربة 👇</text>`); });
  $("u2pt").querySelectorAll("button").forEach(b => b.onclick = () => {
    const k = b.dataset.tk; $("u2pv").innerHTML = testSVG(el, k); filled.add(el+k); table();
    $("u2pnote").textContent = (k==="elec" && el==="C") ? "ملاحظة: الكربون (الجرافيت) لافلز، لكنه حالة خاصة لأنه يوصل الكهرباء." : (k==="melt" ? "درجة الانصهار: درجة الحرارة التي يتحوّل عندها العنصر من الحالة الصلبة إلى السائلة." : "");
    if (filled.size === 10) concBox($("u2pc"), [
      {q:"العناصر اللامعة القابلة للطرق والسحب والثني هي…", o:["الحديد والنحاس والألومنيوم","الكربون والكبريت"], a:"الحديد والنحاس والألومنيوم", e:"هذه من خصائص الفلزات."},
      {q:"العنصر الذي جذبه المغناطيس هو…", o:["الحديد","النحاس","الألومنيوم"], a:"الحديد", e:"بعض العناصر فقط قابلة للتمغنط، مثل الحديد."},
      {q:"العنصر الأقل في درجة الانصهار من بين العناصر الخمسة هو…", o:["الكبريت","الحديد","الكربون"], a:"الكبريت", e:"درجة انصهار الكبريت ١١٣ س° فقط، لذلك ينصهر قبل مسمار الحديد."}]);
  });
  el = "Fe"; mark(); table(); $("u2pel").querySelector('[data-el="Fe"]').click();
}
const STATES = [["الزئبق","سائل","🌡️"],["الأكسجين","غاز","🫧"],["الصوديوم","صلب","🧱"],["الكبريت","صلب","🟨"],["الحديد","صلب","🔩"],["النحاس","صلب","🟫"],["النيتروجين","غاز","🫧"],["الهيدروجين","غاز","🎈"],["الكلور","غاز","🟩"]];
const CHANGES = [["انصهار الكبريت عند تسخينه","فيزيائي","🔥"],["طرق الحديد لصنع صفائح","فيزيائي","🔨"],["ثني سلك النحاس","فيزيائي","〰️"],["ذوبان مكعب الثلج","فيزيائي","🧊"],
  ["صدأ الحديد","كيميائي","⛓️"],["تفاعل الخل مع مسحوق الخبيز","كيميائي","🎈"],["احتراق الورق","كيميائي","📄"],["تغيّر لون العملة النحاسية بمرور الزمن","كيميائي","🪙"]];
const PROPS_FACTS = [
  () => fact("proc","قابلية الحديد لتكوين صفائح تسمّى عملية…","الطرق",["السحب","الثني","الانصهار"],"بالطرق نحوّل الحديد إلى صفائح.", card("🔨")),
  () => fact("proc","الخاصية التي تسمح بعمل أسلاك رفيعة جداً من المادة هي…","السحب",["الطرق","الثني","التشكيل"],"بالسحب نحوّل الفلز إلى أسلاك.", card("🧵")),
  () => fact("proc","قابلية الحديد لإعادة تشكيله بلفّه وتغيير شكله تسمّى عملية…","الثني",["الطرق","السحب"],"بالثني نعيد تشكيل قطع الحديد.", card("➰")),
  () => fact("chem","يتكوّن صدأ الحديد من اتحاد الحديد مع…","الأكسجين في جوّ رطب",["النيتروجين في جوّ جاف","الماء المغلي فقط"],"يصدأ الحديد عندما يتعرّض للهواء (الأكسجين) والرطوبة معاً.", card("⛓️")),
  () => fact("chem","هل يشبه الصدأ الحديد في خصائصه؟","لا، هو مادة جديدة مختلفة",["نعم، هو حديد نفسه","نعم، لكنه أثقل"],"الصدأ مادة جديدة (مركّب) خصائصها تختلف عن الحديد، لذلك هو تغيّر كيميائي.", card("⛓️")),
  () => fact("chem","ماذا حدث للبالون عند سقوط مسحوق الخبيز في الخل؟","انتفخ بسبب تكوّن غاز جديد",["انفجر فوراً","بقي كما هو"],"تكوّنت مادة جديدة (غاز)، وهذا تغيّر كيميائي.", card("🎈")),
  () => fact("chem","أيّ مما يأتي يُعدّ من الخصائص الكيميائية للمادة؟","الصدأ",["الحجم","الكتلة","الوزن"],"الخاصية الكيميائية تظهر عندما تتكوّن مادة جديدة، مثل الصدأ.", card("⛓️")),
  () => fact("chem","كيف يمكن حماية الحديد من الصدأ؟","بطلائه (دهانه) لعزله عن الهواء والرطوبة",["بوضعه في الماء دائماً","بتسخينه"],"عزل الحديد عن الأكسجين والرطوبة يمنع صدأه.", card("🖌️"))
];
function propsQuestions(){
  const st = shuffle(STATES).slice(0,2).map(([n,a,e]) => ({cat:"state", q:`ما حالة عنصر ${n} في الظروف الطبيعية؟`, s:card(e,"#fdeef1",n), ans:a, opts:opt(["صلب","سائل","غاز"]), e:`${n} في الظروف الطبيعية ${a}.${n==="الزئبق"?" (ولا نلمسه بأيدينا لأنه سام!)":""}`}));
  const testQ = t => {
    const r = t==="mag" ? "Fe" : rnd(["Fe","Cu","Al"]), q = {shine:"أي العناصر الآتية لامع بعد تنظيف سطحه بورق الصنفرة؟", hammer:"أي العناصر الآتية قابل للطرق؟", mag:"أي العناصر الآتية يجذبه المغناطيس؟"}[t];
    const wrongs = t==="mag" ? ["Cu","Al","S"] : ["C","S"];
    return {cat:"test", q, s:card({shine:"✨",hammer:"🔨",mag:"🧲"}[t],"#fdeef1"), ans:EL[r].n, opts:opt(shuffle([r, ...wrongs]).map(s=>EL[s].n)), e:`${EL[r].n}: ${resText(r,t)}.`, after: box => box.innerHTML = testSVG(r, t)}; };
  const melt = rnd([
    () => { const four = shuffle(LABEL).slice(0,4), low = four.reduce((a,b)=>PROP[a].melt<PROP[b].melt?a:b);
      return {cat:"melt", q:"أي العناصر الآتية درجة انصهاره أقل؟", s:meltChart(), ans:EL[low].n, opts:opt(four.map(s=>EL[s].n)), e:`درجة انصهار ${EL[low].n} ${ar(PROP[low].melt)} س°، وهي الأقل بينها.`}; },
    () => fact("melt","ما حالة الألومنيوم عند درجة حرارة ٨٠٠ س°؟","سائلة",["صلبة","غازية"],"درجة انصهار الألومنيوم ٦٦٠ س°، و٨٠٠ أكبر منها، فيكون قد انصهر.", meltChart()),
    () => fact("melt","انصهر الكبريت قبل مسمار الحديد عند تسخينهما معاً، لأن…","درجة انصهار الكبريت أقل",["الكبريت أثقل","الحديد لامع"],"درجة انصهار الكبريت ١١٣ س°، والحديد ١٥٣٨ س°.", meltChart()),
    () => { const four = shuffle(LABEL).slice(0,4), hi = four.reduce((a,b)=>PROP[a].melt>PROP[b].melt?a:b);
      return {cat:"melt", q:"أي العناصر الآتية درجة انصهاره أعلى؟", s:meltChart(), ans:EL[hi].n, opts:opt(four.map(s=>EL[s].n)), e:`درجة انصهار ${EL[hi].n} ${ar(PROP[hi].melt)} س°، وهي الأعلى بينها.`}; }
  ]);
  const ch = shuffle(CHANGES).slice(0,2).map(([t,a,e]) => ({cat:"chem", q:`${t}: تغيّر فيزيائي أم كيميائي؟`, s:card(e,"#fdeef1"), ans:a, opts:opt(["فيزيائي","كيميائي"],["#2f80ed","#e84393"]),
    e: a==="كيميائي" ? "تغيّر كيميائي: تكوّنت مادة جديدة بخصائص مختلفة." : "تغيّر فيزيائي: تغيّر شكل المادة أو حالتها، دون تكوّن مادة جديدة."}));
  const proc = rnd(PROPS_FACTS.slice(0,3))(), chem = shuffle(PROPS_FACTS.slice(3)).slice(0,2).map(x=>x());
  return shuffle([...st, ...shuffle(["shine","hammer","mag"]).slice(0,2).map(testQ), melt(), ...ch, proc, ...chem]);
}
function meltChart(){
  const order = ["Cu","S","Al","C","Fe"];
  return svg(`${sky("#fdeef1")}<text x="300" y="20" text-anchor="start" font-size="14" font-weight="800" fill="#14213d" direction="rtl">درجة الانصهار (س°)</text>
    ${order.map((s,i)=>{const h = PROP[s].melt/3547*112, x = 40+i*52; return `<rect x="${x}" y="${165-h}" width="34" height="${h}" fill="${C2}"/><text x="${x+17}" y="${160-h}" text-anchor="middle" font-size="11" font-weight="700">${ar(PROP[s].melt)}</text><text x="${x+17}" y="184" text-anchor="middle" font-size="12" font-weight="700" direction="rtl">${EL[s].n.replace("ال","")}</text>`;}).join("")}
    <path d="M30 165H300" stroke="#14213d"/>`);
}

/* =====================================================
   الدرس الثالث: الفلزات واللافلزات
   ===================================================== */
const PT = [
  ["H",0,0,"لافلز"],["He",17,0,"لافلز"],
  ["Li",0,1,"فلز"],["Be",1,1,"فلز"],["B",12,1,"شبه فلز"],["C",13,1,"لافلز"],["N",14,1,"لافلز"],["O",15,1,"لافلز"],["F",16,1,"لافلز"],["Ne",17,1,"لافلز"],
  ["Na",0,2,"فلز"],["Mg",1,2,"فلز"],["Al",12,2,"فلز"],["Si",13,2,"شبه فلز"],["P",14,2,"لافلز"],["S",15,2,"لافلز"],["Cl",16,2,"لافلز"],["Ar",17,2,"لافلز"],
  ["K",0,3,"فلز"],["Ca",1,3,"فلز"],["Fe",7,3,"فلز"],["Cu",10,3,"فلز"],["Zn",11,3,"فلز"],["Ge",13,3,"شبه فلز"],["As",14,3,"شبه فلز"],
  ["Ag",10,4,"فلز"],["Au",10,5,"فلز"],["Hg",11,5,"فلز"]
];
const PTN = {He:"الهيليوم",Li:"الليثيوم",Be:"البيريليوم",B:"البورون",F:"الفلور",Ne:"النيون",P:"الفوسفور",Ar:"الأرغون",Zn:"الخارصين",Ge:"الجرمانيوم",As:"الزرنيخ",Ag:"الفضة",Au:"الذهب",Hg:"الزئبق"};
const KCOL = {"فلز":"#9aa3ae","لافلز":"#f2c46d","شبه فلز":"#8fc3ea"};
const ptName = s => EL[s] ? EL[s].n : PTN[s];
function ptSVG(done, cur){
  return svg(`${sky("#fdeef1")}${PT.map(([s,x,y,k])=>{ const on = done.has(s); return `<rect x="${12+x*16.4}" y="${30+y*24}" width="15" height="22" rx="2" fill="${on?KCOL[k]:"#fff"}" stroke="${s===cur?"#e5484d":"#14213d"}" stroke-width="${s===cur?2.5:.8}"/><text x="${19.5+x*16.4}" y="${45+y*24}" text-anchor="middle" font-size="7.5" font-weight="700">${s}</text>`; }).join("")}
    ${Object.entries(KCOL).map(([k,c],i)=>`<rect x="${70+i*70}" y="180" width="14" height="12" fill="${c}" stroke="#14213d" stroke-width=".8"/><text x="${66+i*70}" y="190" font-size="11" font-weight="700" direction="rtl" text-anchor="start">${k}</text>`).join("")}`);
}
const MLAB3 = `<h2>🔬 مختبر الجدول الدوري</h2>
<p class="muted">صنّفي كل عنصر يظهر لكِ: فلز أم لافلز أم شبه فلز؟ وسيتلوّن في الجدول الدوري. استعيني بالبطاقة إن احتجتِ.</p>
<div class="exp"><div class="stage" id="u3pt"></div>
  <div class="conc" id="u3cur" style="margin-top:8px;text-align:center"></div>
  <div class="seg"><button data-kk="فلز">⚙️ فلز</button><button data-kk="لافلز">🟡 لافلز</button><button data-kk="شبه فلز">🔷 شبه فلز</button></div>
  <p class="muted" id="u3sc" style="margin:4px 0 0;font-size:15px"></p>
  <div class="conc hide" id="u3c" style="margin-top:10px"></div></div>`;
const HINTS = {"فلز":"لامع، موصل جيد للكهرباء والحرارة، قابل للطرق والسحب والثني","لافلز":"غير لامع (في الغالب)، رديء التوصيل، والصلب منه هش","شبه فلز":"له بعض صفات الفلزات وبعض صفات اللافلزات"};
function metalLabInit(){
  const order = shuffle(PT.filter(p=>p[0]!=="Ar" && p[0]!=="F")).slice(0,14);
  const done = new Set(); let i = 0, right = 0;
  const step = () => {
    if (i >= order.length){ $("u3pt").innerHTML = ptSVG(new Set(PT.map(p=>p[0])), null); $("u3cur").textContent = `🎉 انتهيتِ! أصبتِ في ${ar(right)} من ${ar(order.length)}`;
      concBox($("u3c"), [
        {q:"معظم عناصر الجدول الدوري…", o:["فلزات","لافلزات","أشباه فلزات"], a:"فلزات", e:"اللون الرمادي (الفلزات) يغطي معظم الجدول الدوري."},
        {q:"السيليكون المستخدم في صناعة شرائح الحاسوب من…", o:["أشباه الفلزات","الفلزات","اللافلزات"], a:"أشباه الفلزات", e:"أشباه الفلزات لها بعض صفات الفلزات وبعض صفات اللافلزات."}]); return; }
    const [s] = order[i]; $("u3pt").innerHTML = ptSVG(done, s);
    $("u3cur").innerHTML = "<b></b>"; $("u3cur").querySelector("b").textContent = `${ptName(s)} (${s}): ما نوعه؟`;
    $("u3sc").textContent = `العنصر ${ar(i+1)} من ${ar(order.length)} — صحيح: ${ar(right)}`;
  };
  document.querySelectorAll("[data-kk]").forEach(b => b.onclick = () => {
    if (i >= order.length) return;
    const [s,,,k] = order[i], ok = b.dataset.kk === k; beep(ok); if (ok) right++;
    done.add(s); i++;
    $("u3sc").textContent = (ok ? "✅ صحيح! " : `❌ ${ptName(s)} ${k}. `) + HINTS[k];
    setTimeout(step, 1200);
  });
  step();
}
const USES = [["تشييد المباني والسفن وهياكل السيارات","الحديد","🏗️"],["صناعة أجسام الطائرات لأنه خفيف","الألومنيوم","✈️"],["صناعة أسلاك الكهرباء","النحاس","🔌"],
  ["صناعة أقلام الرصاص","الجرافيت (الكربون)","✏️"],["قصّ الزجاج وصناعة الحليّ","الألماس (الكربون)","💎"],["صناعة شرائح الحاسوب","السيليكون","💻"],
  ["التعقيم","الكلور","🧴"],["وقود المستقبل","الهيدروجين","🚗"],["التنفّس، ويساعد على الاشتعال","الأكسجين","🤿"],["صناعة الحليّ والزينة","الذهب","💍"]];
const USE_ALL = USES.map(u=>u[1]);
const pie = (title, parts) => { let a = -Math.PI/2; return svg(`${sky("#fdeef1")}<text x="160" y="22" text-anchor="middle" font-size="14" font-weight="800" direction="rtl">${title}</text>
  ${parts.map(([n,v,c])=>{ const a2 = a + v/100*Math.PI*2, x1=110+60*Math.cos(a), y1=110+60*Math.sin(a), x2=110+60*Math.cos(a2), y2=110+60*Math.sin(a2), lg = v>50?1:0; a = a2;
    return `<path d="M110 110L${x1.toFixed(1)} ${y1.toFixed(1)}A60 60 0 ${lg} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}Z" fill="${c}" stroke="#fff" stroke-width="2"/>`; }).join("")}
  ${parts.map(([n,v,c],i)=>`<rect x="200" y="${50+i*22}" width="14" height="14" fill="${c}"/><text x="220" y="${62+i*22}" font-size="12" font-weight="700" direction="ltr">${n}</text>`).join("")}`); };
const PIE_AIR = () => pie("الغلاف الجوي", [["N 78%",78,"#2f80ed"],["O 21%",21,"#1fa35b"],["+ 1%",1,"#e84393"]]);
const PIE_CRUST = () => pie("القشرة الأرضية", [["O 47.3%",47.3,"#e5484d"],["Si 27.7%",27.7,"#6c8aa8"],["Al 7.8%",7.8,"#c7ced8"],["Fe 4.5%",4.5,"#8a909b"],["+ 12.7%",12.7,"#f2c46d"]]);
const PIE_BODY = () => pie("جسم الإنسان", [["O 65%",65,"#2f80ed"],["C 18%",18,"#1fa35b"],["H 10%",10,"#f2c46d"],["N 3%",3,"#e5484d"],["Ca 2%",2,"#f2994a"],["+ 2%",2,"#8e5bd6"]]);
const METAL_FACTS = [
  () => fact("prop","من خصائص الفلزات أنها…","لامعة وموصلة جيدة للكهرباء والحرارة",["هشّة وغير لامعة","رديئة التوصيل للحرارة"],"الفلزات لامعة، موصلة جيدة، وقابلة للطرق والسحب والثني.", card("⚙️")),
  () => fact("prop","أي الخصائص الآتية تتّصف بها اللافلزات الصلبة؟","هشّة",["لامعة","موصلة للحرارة","موصلة للكهرباء"],"اللافلزات الصلبة مثل الكبريت هشّة تتكسّر عند طرقها.", card("🟨")),
  () => fact("prop","لا تُستخدم اللافلزات في صناعة الأسلاك الكهربائية، لأنها…","رديئة التوصيل للكهرباء وغير قابلة للسحب",["غالية الثمن","ثقيلة جداً"],"الأسلاك تحتاج مادة موصلة للكهرباء وقابلة للسحب، وهذه من صفات الفلزات.", card("🔌")),
  () => fact("prop","عرضت المعلمة قطعة لامعة، موصلة للكهرباء، قابلة للطرق. ما نوع العنصر المصنوعة منه؟","فلز",["لافلز","شبه فلز"],"اعتمدنا على خصائص الفلزات: اللمعان والتوصيل والطرق.", card("🔍")),
  () => fact("prop","العناصر التي لها بعض صفات الفلزات وبعض صفات اللافلزات تسمّى…","أشباه الفلزات",["الفلزات","المركّبات"],"مثل السيليكون المستخدم في شرائح الحاسوب.", card("💻")),
  () => fact("prop","لماذا تُصنع أجسام الطائرات من الألومنيوم؟","لأنه خفيف وقوي",["لأنه لافلز","لأنه يذوب بسرعة"],"الألومنيوم فلز خفيف الوزن، لذلك يناسب صناعة الطائرات.", card("✈️"))
];
const PCT = [
  () => fact("pct","ما العنصر الذي يشكّل حوالي نصف تركيب القشرة الأرضية؟","الأكسجين",["السيليكون","الحديد","الألومنيوم"],"الأكسجين ٤٧٫٣٪ من القشرة الأرضية.", PIE_CRUST()),
  () => fact("pct","ما العنصر الذي يشكّل ربع القشرة الأرضية تقريباً؟","السيليكون",["الأكسجين","الكالسيوم","الصوديوم"],"السيليكون ٢٧٫٧٪ من القشرة الأرضية.", PIE_CRUST()),
  () => fact("pct","ما الغاز الذي يشكّل معظم الغلاف الجوي؟","النيتروجين",["الأكسجين","ثاني أكسيد الكربون","الهيدروجين"],"النيتروجين ٧٨٪ من الغلاف الجوي.", PIE_AIR()),
  () => fact("pct","ما نسبة غاز الأكسجين في الغلاف الجوي تقريباً؟","٢١٪",["٧٨٪","١٪","٥٠٪"],"الأكسجين ٢١٪، والنيتروجين ٧٨٪، وغازات أخرى ١٪.", PIE_AIR()),
  () => fact("pct","ما العنصر الأعلى نسبة في جسم الإنسان؟","الأكسجين",["الكربون","الهيدروجين","الكالسيوم"],"الأكسجين حوالي ٦٥٪ من جسم الإنسان.", PIE_BODY()),
  () => fact("pct","ما رمز العنصر الذي يشكّل معظم الغلاف الجوي؟","N",["O","H","C"],"النيتروجين رمزه N، ويشكّل ٧٨٪ من الغلاف الجوي.", PIE_AIR())
];
function metalQuestions(){
  const cls = shuffle(PT.filter(p=>EL[p[0]] || ["Au","Ag","Hg","B","Ge","He","P","Zn"].includes(p[0]))).slice(0,3).map(([s,,,k]) => ({cat:"cls", q:`${ptName(s)} (${s}): فلز أم لافلز أم شبه فلز؟`,
    s: EL[s] ? tile(s) : svg(sky("#fdeef1")+`<rect x="110" y="30" width="100" height="110" rx="14" fill="#fff" stroke="#14213d" stroke-width="3"/><text x="160" y="104" text-anchor="middle" font-size="52" font-weight="800">${s}</text><text x="160" y="172" text-anchor="middle" font-size="20" font-weight="800" direction="rtl">${ptName(s)}</text>`),
    ans:k, opts:opt(["فلز","لافلز","شبه فلز"],["#7b8aa0","#e8a838","#2f80ed"]), e:`${ptName(s)} ${k}: ${HINTS[k]}.`, after: box => box.innerHTML = ptSVG(new Set(PT.map(p=>p[0])), s)}));
  const metals = ["Cu","Fe","Al","Na","Mg","K","Ca"], non = ["S","O","C","N","Cl","H"];
  const m = rnd(metals);
  const symcls = {cat:"symcls", q:"أي الرموز الآتية يمثّل عنصراً فلزياً؟", s:card("⚙️","#fdeef1"), ans:m, opts:opt(shuffle([m, ...shuffle(non).slice(0,2), "Si"])), e:`${m} رمز ${EL[m].n}، وهو فلز.`};
  const uses = shuffle(USES).slice(0,2).map(([t,a,e]) => ({cat:"use", q:`أيّ العناصر يُستخدم في ${t}؟`, s:card(e,"#fdeef1"), ans:a, opts:opt(shuffle([a, ...shuffle(USE_ALL.filter(x=>x!==a && !(a.includes("الكربون") && x.includes("الكربون")))).slice(0,3)])), e:`${a}: ${t}.`}));
  return shuffle([...cls, symcls, ...shuffle(METAL_FACTS).slice(0,2).map(f=>f()), ...uses, ...shuffle(PCT).slice(0,2).map(f=>f())]);
}

/* =====================================================
   تحدي الوحدة الثانية
   ===================================================== */
function challengeQuestions(){
  return shuffle([...shuffle(matterQuestions()).slice(0,4), ...shuffle(propsQuestions()).slice(0,3), ...shuffle(metalQuestions()).slice(0,3)]);
}

/* =====================================================
   غرف الوحدة — لفتح غرفة: غيّري locked:true إلى locked:false
   ===================================================== */
registerUnit({ n:2, id:"u2", icon:"⚗️", name:"تركيب المادة وخصائصها", col:C2,
  desc:"الذرّة والعنصر والمركّب، وخصائص العناصر الفيزيائية والكيميائية، والفلزات واللافلزات.",
  rooms: [
    {id:"u2_matter", icon:"⚛️", name:"تركيب المادة", col:"#d0344f", locked:true, time:25000,
     lab:{html:MLAB, init:matterLabInit},
     desc:"قصّي الورقة حتى الذرّة، وابني الجزيئات، والعبي لعبة الرموز، ثم ادخلي السباق: ١٠ أسئلة، ٢٥ ثانية لكل سؤال.",
     extra:`<div class="types"><div style="background:#d0344f"><b>الذرّة</b>وحدة بناء المادة</div><div style="background:#2f80ed"><b>العنصر</b>نوع واحد من الذرّات</div><div style="background:#e84393"><b>المركّب</b>اتحاد عنصرين مختلفين أو أكثر</div><div style="background:#14a99a"><b>الرمز</b>من الاسم اللاتيني: Fe ← Ferrum</div></div>`,
     make: matterQuestions},
    {id:"u2_props", icon:"🧪", name:"الخصائص الفيزيائية والكيميائية", col:"#f2994a", locked:true, time:25000,
     lab:{html:PLAB, init:propLabInit},
     desc:"جرّبي ٦ تجارب على ٥ عناصر في المختبر، ثم ادخلي السباق: ١٠ أسئلة، ٢٥ ثانية لكل سؤال.",
     make: propsQuestions},
    {id:"u2_metals", icon:"⚙️", name:"الفلزات واللافلزات", col:"#2f80ed", locked:true, time:25000,
     lab:{html:MLAB3, init:metalLabInit},
     desc:"لوّني الجدول الدوري في المختبر، ثم ادخلي السباق: ١٠ أسئلة، ٢٥ ثانية لكل سؤال.",
     extra:`<div class="types"><div style="background:#7b8aa0"><b>الفلزات</b>لامعة، موصلة، قابلة للطرق والسحب</div><div style="background:#e8a838"><b>اللافلزات</b>غير لامعة، رديئة التوصيل، الصلبة منها هشّة</div><div style="background:#2f80ed"><b>أشباه الفلزات</b>بعض صفات الفلزات واللافلزات</div><div style="background:#14a99a"><b>مثال</b>السيليكون في شرائح الحاسوب</div></div>`,
     make: metalQuestions},
    {id:"u2_challenge", icon:"🏆", name:"تحدي الوحدة الثانية", col:"#7b4fc4", locked:true, time:25000,
     desc:"١٠ أسئلة منوّعة من دروس الوحدة الثلاثة. راجعي الوحدة جيداً قبل أن تبدئي! ٢٥ ثانية لكل سؤال.",
     make: challengeQuestions}
  ]
});
})();
