/* =====================================================
   الوحدة الأولى: الكائنات الحية الدقيقة
   لفتح غرفة مقفلة: غيّري locked:true إلى locked:false
   ===================================================== */
(() => {
const C1 = "#14a99a";
const opt = (arr, cols) => arr.map((l,i) => ({k:l, l, c:(cols||PAL)[i%4]}));
const fact = (cat, q, right, wrong, e, s) => ({cat, q, ans:right, opts: opt(shuffle([right, ...wrong])), e, s});
const card = (emoji, bg="#e9f6f3", sub="") => svg(`${sky(bg)}<circle cx="160" cy="96" r="62" fill="#fff" opacity=".75"/>
  <text x="160" y="120" text-anchor="middle" font-size="68">${emoji}</text>
  ${sub ? `<text x="160" y="186" text-anchor="middle" font-size="15" font-weight="800" fill="#14213d" direction="rtl">${sub}</text>` : ""}`);

/* ---------- رسومات الكائنات الحية الدقيقة (مرسومة يدوياً) ---------- */
const at = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
const ORG = {
  amoeba: (x,y,s=1) => at(x,y,s,`<path fill="#d9c2f0" stroke="#8e5bd6" stroke-width="2.5" d="M-30 -5C-36 -30 -6 -36 5 -25C20 -42 42 -20 30 0C46 16 24 36 5 28C-10 42 -36 26 -30 -5Z">
     <animate attributeName="d" dur="3s" repeatCount="indefinite" values="M-30 -5C-36 -30 -6 -36 5 -25C20 -42 42 -20 30 0C46 16 24 36 5 28C-10 42 -36 26 -30 -5Z;M-36 0C-40 -24 -12 -30 2 -30C26 -36 38 -12 36 4C42 24 16 32 0 32C-18 38 -40 22 -36 0Z;M-30 -5C-36 -30 -6 -36 5 -25C20 -42 42 -20 30 0C46 16 24 36 5 28C-10 42 -36 26 -30 -5Z"/></path>
     <circle cx="-2" cy="2" r="8" fill="#8e5bd6" opacity=".7"/><circle cx="12" cy="-10" r="3" fill="#fff"/>`),
  paramecium: (x,y,s=1) => at(x,y,s,`<g>${A("translate","-6 0;6 0;-6 0",2.4,SW)}
     ${Array.from({length:22},(_,i)=>{const a=i/22*Math.PI*2, cx=Math.cos(a)*42, cy=Math.sin(a)*18; return `<path d="M${cx.toFixed(1)} ${cy.toFixed(1)}l${(Math.cos(a)*7).toFixed(1)} ${(Math.sin(a)*7).toFixed(1)}" stroke="#c79a2b" stroke-width="1.6">${A("rotate",`-20 ${cx.toFixed(1)} ${cy.toFixed(1)};20 ${cx.toFixed(1)} ${cy.toFixed(1)};-20 ${cx.toFixed(1)} ${cy.toFixed(1)}`,.5)}</path>`;}).join("")}
     <ellipse rx="42" ry="18" fill="#f6dd8f" stroke="#c79a2b" stroke-width="2.5"/><path d="M-6 -4q12 8 20 0" stroke="#c79a2b" stroke-width="2" fill="none"/><ellipse cx="-14" cy="2" rx="7" ry="5" fill="#c79a2b" opacity=".6"/></g>`),
  euglena: (x,y,s=1) => at(x,y,s,`<g>${A("translate","-5 0;5 0;-5 0",2,SW)}
     <path d="M36 0q12 -12 22 0t22 0" stroke="#2c7a3a" stroke-width="2" fill="none"><animate attributeName="d" dur=".5s" repeatCount="indefinite" values="M36 0q12 -12 22 0t22 0;M36 0q12 12 22 0t22 0;M36 0q12 -12 22 0t22 0"/></path>
     <path d="M-40 0Q0 -20 36 0Q0 20 -40 0Z" fill="#7cc576" stroke="#2c7a3a" stroke-width="2.5"/><circle cx="26" cy="-3" r="3.5" fill="#e5484d"/><circle cx="-4" cy="2" r="6" fill="#2c7a3a" opacity=".6"/></g>`),
  trypano: (x,y,s=1) => at(x,y,s,`<g>${A("translate","-5 0;5 0;-5 0",1.8,SW)}
     <path d="M-40 0q10 -14 20 0t20 0t20 0t20 0" stroke="#6b3fa0" stroke-width="9" fill="none" stroke-linecap="round"><animate attributeName="d" dur=".6s" repeatCount="indefinite" values="M-40 0q10 -14 20 0t20 0t20 0t20 0;M-40 0q10 14 20 0t20 0t20 0t20 0;M-40 0q10 -14 20 0t20 0t20 0t20 0"/></path>
     <path d="M40 0q8 -8 16 0t16 0" stroke="#6b3fa0" stroke-width="2" fill="none"/><circle cx="-6" cy="0" r="4" fill="#fff"/></g>`),
  plasmo: (x,y,s=1) => at(x,y,s,[[-30,-10],[8,-18],[26,14],[-8,18]].map(([a,b],i)=>`<circle cx="${a}" cy="${b}" r="17" fill="#f4a3a3" stroke="#d66" stroke-width="2"/>${i%2?"":`<circle cx="${a}" cy="${b}" r="7" fill="none" stroke="#6b3fa0" stroke-width="3"/><circle cx="${a+5}" cy="${b-4}" r="2.5" fill="#6b3fa0"/>`}`).join("")),
  rod: (x,y,s=1) => at(x,y,s,[[-30,-14,20],[0,6,-15],[26,-10,35],[-14,22,70],[22,20,5]].map(([a,b,r])=>`<rect x="${a-14}" y="${b-5}" width="28" height="10" rx="5" fill="#e86c8a" stroke="#b33" stroke-width="1.5" transform="rotate(${r} ${a} ${b})"/>`).join("")),
  cocci: (x,y,s=1) => at(x,y,s,[[-22,-10],[-10,-14],[-16,0],[4,-4],[16,-12],[10,8],[22,4],[-4,12],[28,-6]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="7" fill="#9b7ae0" stroke="#5b3fa0" stroke-width="1.5"/>`).join("")),
  spiral: (x,y,s=1) => at(x,y,s,[-14,8].map(b=>`<path d="M-36 ${b}q6 -10 12 0t12 0t12 0t12 0t12 0t12 0" stroke="#e86c8a" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("")),
  chain: (x,y,s=1) => at(x,y,s,Array.from({length:8},(_,i)=>`<circle cx="${-42+i*12}" cy="${Math.sin(i*.8)*8}" r="6" fill="#4fb3a6" stroke="#1f7a70" stroke-width="1.5"/>`).join("")),
  chlamy: (x,y,s=1) => at(x,y,s,`<g>${A("translate","-6 0;6 0;-6 0",1.6,SW)}
     <path d="M-22 -4q-14 -14 -26 -6M-22 4q-14 14 -26 6" stroke="#2c7a3a" stroke-width="2" fill="none"/>
     <ellipse rx="24" ry="18" fill="#7cc576" stroke="#2c7a3a" stroke-width="2.5"/><path d="M6 -14a16 16 0 0 1 0 28" stroke="#3f9a3f" stroke-width="7" fill="none"/><circle cx="-14" cy="-6" r="3" fill="#e5484d"/></g>`),
  spiro: (x,y,s=1) => at(x,y,s,`<rect x="-60" y="-12" width="120" height="24" rx="6" fill="#d8f0cf" stroke="#2c7a3a" stroke-width="2"/>
     ${[-30,0,30].map(a=>`<path d="M${a} -12v24" stroke="#2c7a3a" stroke-width="1.5"/>`).join("")}
     <path d="M-60 -8l10 16l10 -16l10 16l10 -16l10 16l10 -16l10 16l10 -16l10 16l10 -16l10 16l10 -16" stroke="#3f9a3f" stroke-width="3" fill="none"/>`),
  pandorina: (x,y,s=1) => at(x,y,s,`<circle r="34" fill="#e6f6dc" stroke="#2c7a3a" stroke-width="2"/>${[[0,0],[-14,-10],[14,-10],[-14,10],[14,10],[0,-20],[0,20],[-24,0],[24,0]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="8" fill="#5cb85c" stroke="#2c7a3a"/>`).join("")}`),
  yeast: (x,y,s=1) => at(x,y,s,[[-20,-6,14],[6,-12,12],[20,10,13],[-6,16,11]].map(([a,b,r],i)=>`<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${r*.8}" fill="#f3e6c8" stroke="#a5865d" stroke-width="2"/>${i%2?`<circle cx="${a+r}" cy="${b-r*.4}" r="${r*.35}" fill="#f3e6c8" stroke="#a5865d" stroke-width="1.5"/>`:""}`).join("")),
  mold: (x,y,s=1) => at(x,y,s,`<path d="M-50 30H50" stroke="#a5865d" stroke-width="3"/>${[-34,-10,14,36].map((a,i)=>`<path d="M${a} 30V${-14+i%2*10}" stroke="#7a7a7a" stroke-width="2"/><circle cx="${a}" cy="${-18+i%2*10}" r="8" fill="#2b2b2b"/>`).join("")}<path d="M-40 30q10 8 20 0t20 0t20 0t20 0" stroke="#7a7a7a" stroke-width="1.5" fill="none"/>`),
  mushroom: (x,y,s=1) => at(x,y,s,`<rect x="-8" y="-4" width="16" height="34" rx="6" fill="#f3ead8" stroke="#a5865d" stroke-width="2"/><path d="M-36 0Q-36 -36 0 -36Q36 -36 36 0Z" fill="#c9a77c" stroke="#8a5a2b" stroke-width="2"/>`),
  virus: (x,y,s=1) => at(x,y,s,`<g>${A("rotate","0;360",14)}${Array.from({length:12},(_,i)=>{const a=i/12*Math.PI*2;return `<path d="M${(Math.cos(a)*24).toFixed(1)} ${(Math.sin(a)*24).toFixed(1)}L${(Math.cos(a)*34).toFixed(1)} ${(Math.sin(a)*34).toFixed(1)}" stroke="#e5484d" stroke-width="3"/><circle cx="${(Math.cos(a)*35).toFixed(1)}" cy="${(Math.sin(a)*35).toFixed(1)}" r="3.5" fill="#ffc83d"/>`;}).join("")}
     <circle r="25" fill="#f6a0a0" stroke="#b33" stroke-width="2.5"/><path d="M-10 -6q10 -10 20 0t-6 12t-14 -6" stroke="#2f80ed" stroke-width="3" fill="none"/></g>`),
  phage: (x,y,s=1) => at(x,y,s,`<path d="M0 -40L16 -30V-10L0 0L-16 -10V-30Z" fill="#c9b6f0" stroke="#5b3fa0" stroke-width="2.5"/><rect x="-5" y="0" width="10" height="26" fill="#9a86d0" stroke="#5b3fa0" stroke-width="2"/>
     <path d="M-5 26L-22 42M5 26L22 42M-3 26L-10 44M3 26L10 44" stroke="#5b3fa0" stroke-width="2.5"/>`)
};
// مجال رؤية المجهر
const scope = (inner, bg="#fdfbf0") => svg(`${sky("#1d2533")}<circle cx="160" cy="100" r="92" fill="${bg}" stroke="#0e131c" stroke-width="8"/>
  <clipPath id="u1clip"><circle cx="160" cy="100" r="90"/></clipPath><g clip-path="url(#u1clip)">${inner}</g>
  <text x="300" y="186" text-anchor="end" font-size="20">🔬</text>`);

/* =====================================================
   الدرس الأول: المجهر الضوئي (المركّب) وأجزاؤه
   ===================================================== */
const PARTS = {
  eye:   {n:"العدسة العينية", f:"عدسة ننظر من خلالها إلى العيّنة، وتكبّر الصورة.", q:"ننظر من خلاله إلى العيّنة؟"},
  tube:  {n:"الأسطوانة", f:"أنبوب يحمل العدسة العينية في أعلاه، ويصلها بالعدسات الشيئية.", q:"يحمل العدسة العينية في أعلاه؟"},
  nose:  {n:"قرص تحريك العدسات", f:"قرص دوّار نُديره لاختيار العدسة الشيئية المناسبة.", q:"نُديره لتغيير العدسة الشيئية؟"},
  obj:   {n:"العدسات الشيئية", f:"عدسات محدّبة مثبّتة على قرص متحرك، تكون قريبة من العيّنة لتكبيرها.", q:"يتكوّن من عدسات قريبة من العيّنة لتكبيرها؟"},
  stage: {n:"المنضدة", f:"سطح مستوٍ توضع عليه الشريحة، في وسطه فتحة لمرور الضوء، ويمكن تحريكه للأعلى وللأسفل.", q:"نضع عليه الشريحة؟"},
  clip:  {n:"مثبّت الشريحة", f:"يثبّت الشريحة على المنضدة حتى لا تتحرك.", q:"يثبّت الشريحة على المنضدة؟"},
  coarse:{n:"الضابطان الكبيران", f:"يحرّكان المنضدة للأعلى وللأسفل لتوضيح العيّنة بشكل أوّلي.", q:"يوضّح العيّنة بشكل أوّلي (تقريبي)؟"},
  fine:  {n:"الضابطان الصغيران", f:"عجلان صغيران يوضّحان العيّنة بدقّة بعد ضبطها بالضابطين الكبيرين.", q:"يوضّح العيّنة بدقّة؟"},
  cond:  {n:"المكثّف (مجمّع الضوء)", f:"قرص مثبّت أسفل المنضدة يتحكّم بكمية الضوء المارّة إلى العدسة.", q:"يتحكّم بكمية الضوء المارّة إلى العدسة؟"},
  light: {n:"مصدر الضوء", f:"يزوّد العيّنة بالضوء اللازم لرؤيتها.", q:"يزوّد العيّنة بالضوء؟"},
  arm:   {n:"الذراع", f:"نمسك منه المجهر عند حمله، ويصل القاعدة بالأجزاء العلوية.", q:"نمسك منه المجهر عند حمله؟"},
  base:  {n:"القاعدة", f:"يرتكز عليها المجهر، ونسندها باليد الأخرى عند حمله.", q:"يرتكز عليه المجهر؟"}
};
const PART_SHAPES = {
  base:  `<rect x="92" y="178" width="158" height="16" rx="7"/>`,
  arm:   `<path d="M198 178L236 178L240 74Q240 50 214 48L196 52L196 80Q214 82 214 100L206 178Z"/>`,
  light: `<rect x="146" y="160" width="28" height="18" rx="4"/><circle cx="160" cy="160" r="9"/>`,
  cond:  `<rect x="144" y="138" width="32" height="9" rx="3"/>`,
  stage: `<rect x="100" y="126" width="124" height="11" rx="3"/>`,
  clip:  `<rect x="110" y="119" width="36" height="7" rx="2"/>`,
  coarse:`<circle cx="226" cy="146" r="13"/>`,
  fine:  `<circle cx="226" cy="168" r="7"/>`,
  obj:   `<rect x="140" y="98" width="10" height="22" rx="2"/><rect x="156" y="98" width="10" height="26" rx="2"/><rect x="172" y="98" width="10" height="17" rx="2"/>`,
  nose:  `<rect x="134" y="88" width="56" height="12" rx="6"/>`,
  tube:  `<path d="M146 88L182 88L168 40L136 46Z"/><rect x="168" y="56" width="32" height="20" rx="4"/>`,
  eye:   `<path d="M136 46L166 40L160 14L132 20Z"/>`
};
const PART_FILL = {base:"#cfd8e3",arm:"#e3e9f1",light:"#fff2a8",cond:"#9aa9bd",stage:"#3a3f48",clip:"#b8c0cc",coarse:"#4a505a",fine:"#7b8190",obj:"#c7ced8",nose:"#8a909b",tube:"#f2f4f7",eye:"#4a505a"};
function micSVG(hi, clickable){
  return svg(`${sky("#eef6f4")}<ellipse cx="170" cy="196" rx="100" ry="5" fill="#000" opacity=".12"/>
    ${Object.keys(PART_SHAPES).map(k => `<g data-part="${k}" fill="${k===hi?"#ffc83d":PART_FILL[k]}" stroke="${k===hi?"#e5484d":"#5b6b82"}" stroke-width="${k===hi?3:1.5}" ${clickable?'style="cursor:pointer"':""}>${PART_SHAPES[k]}${k===hi?`<animate attributeName="opacity" values="1;.55;1" dur="1.2s" repeatCount="indefinite"/>`:""}</g>`).join("")}
    `);
}
const MIC_KEYS = Object.keys(PARTS);
const MR = n => `${ar(n)} ${n>=3 && n<=10 ? "مرات" : "مرة"}`;
const MIC_USE = [
  () => fact("use","نبدأ فحص الشريحة دائماً بالعدسة الشيئية…","الصغرى",["الكبرى","الوسطى"],"نبدأ بالعدسة الشيئية الصغرى لأنها تُظهر مساحة أكبر من العيّنة فيسهل إيجادها، ثم ننتقل إلى الأكبر.", card("🔬","#eef6f4")),
  () => { const ob = rnd([4,10,40]), t = 10*ob; return fact("use",`عدسة عينية تكبيرها ١٠ مرات، وعدسة شيئية تكبيرها ${MR(ob)}. كم التكبير الكلي للمجهر؟`, MR(t), [MR(10+ob), MR(ob), MR(t*10)], `التكبير الكلي = تكبير العدسة العينية × تكبير العدسة الشيئية = ١٠ × ${ar(ob)} = ${MR(t)}.`, card("🔍","#fff4d6",`١٠ × ${ar(ob)} = ؟`)); },
  () => fact("use","كيف نحمل المجهر بطريقة صحيحة؟","بيد من الذراع، والأخرى أسفل القاعدة",["من الأسطوانة بيد واحدة","من المنضدة بكلتا اليدين"],"نمسك الذراع بيد، ونسند القاعدة باليد الأخرى حتى لا يسقط المجهر.", micSVG("arm")),
  () => fact("use","لماذا لا نستخدم المجهر في مكان معرّض لأشعة الشمس القوية مباشرة؟","لخطورتها على العين",["لأنها تذيب الشريحة","لأنها تُطفئ مصدر الضوء"],"أشعة الشمس القوية المركّزة بالعدسات خطرة على العين.", card("☀️","#fff4d6")),
  () => fact("use","عدد العدسات الشيئية في المجهر أكثر من عدد العدسات العينية. لماذا؟","للحصول على قوى تكبير مختلفة",["لأنها أرخص ثمناً","لزيادة وزن المجهر"],"لكل عدسة شيئية قوة تكبير مختلفة، ونختار بينها بقرص تحريك العدسات.", micSVG("obj")),
  () => fact("use","ماذا نفعل بعد الانتهاء من استخدام المجهر؟","نغسل أيدينا ونعقّمها",["نمسح العدسات بأصابعنا","نتركه تحت الشمس ليجف"],"غسل الأيدي وتعقيمها يمنع انتقال الملوّثات التي تسبب الأمراض.", card("🧼","#e9f3ff"))
];
function microQuestions(){
  const ids = shuffle(MIC_KEYS).slice(0,4).map(k => ({cat:"id", q:"ما اسم الجزء الملوّن بالأصفر في المجهر؟", s:micSVG(k), ans:PARTS[k].n,
    opts: opt(shuffle([PARTS[k].n, ...shuffle(MIC_KEYS.filter(x=>x!==k)).slice(0,3).map(x=>PARTS[x].n)])), e:`${PARTS[k].n}: ${PARTS[k].f}`}));
  const fns = shuffle(MIC_KEYS.filter(k=>k!=="tube"&&k!=="obj"&&k!=="base")).slice(0,3).map(k => ({cat:"fn", q:"ما الجزء الذي " + PARTS[k].q, s:micSVG(null), ans:PARTS[k].n,
    opts: opt(shuffle([PARTS[k].n, ...shuffle(MIC_KEYS.filter(x=>x!==k)).slice(0,3).map(x=>PARTS[x].n)])), e:`${PARTS[k].n}: ${PARTS[k].f}`, after: box => box.innerHTML = micSVG(k)}));
  const use = shuffle(MIC_USE).slice(0,3).map(f => f());
  return shuffle([...ids, ...fns, ...use]);
}

/* مختبر المجهر */
const MLAB_HTML = `<h2>🔬 مختبر المجهر</h2>
<p class="muted">اكتشفي أجزاء المجهر، ثم استخدميه لرؤية عيّنة من ماء بركة.</p>
<div class="exp"><span class="tag">التجربة ١</span><h3>اضغطي على أي جزء من المجهر</h3>
  <div class="stage" id="u1mic"></div>
  <div class="conc" id="u1info" style="margin-top:10px"><b>👆 اضغطي على جزء لتعرفي اسمه ووظيفته</b></div>
  <p class="muted" id="u1count" style="margin:8px 0 0;font-size:15px"></p></div>
<div class="exp"><span class="tag">التجربة ٢</span><h3>وضّحي العيّنة تحت المجهر</h3>
  <div class="stage" id="u1view"></div>
  <div class="seg"><span class="lb">العدسة الشيئية:</span><button data-ob="4">٤×</button><button data-ob="10">١٠×</button><button data-ob="40">٤٠×</button></div>
  <div class="ctrls">
    <div class="ctrl"><label for="u1co"><span>⚙️ الضابطان الكبيران</span><span></span></label><input type="range" id="u1co" min="0" max="10" step="1" value="0"></div>
    <div class="ctrl"><label for="u1fi"><span>🔧 الضابطان الصغيران</span><span></span></label><input type="range" id="u1fi" min="0" max="10" step="1" value="0"></div>
  </div>
  <div class="conc" id="u1stat" style="margin-top:6px"></div>
  <div class="conc hide" id="u1c" style="margin-top:10px"></div></div>`;
const OBJ_T = {4:63, 10:47, 40:72};
function microLabInit(){
  const seen = new Set();
  const drawMic = hi => {
    $("u1mic").innerHTML = micSVG(hi, true);
    $("u1mic").querySelectorAll("[data-part]").forEach(g => g.onclick = () => {
      const k = g.dataset.part; seen.add(k); drawMic(k);
      $("u1info").innerHTML = "<b></b><div></div>"; $("u1info").querySelector("b").textContent = PARTS[k].n; $("u1info").querySelector("div").textContent = PARTS[k].f;
      $("u1count").textContent = `اكتشفتِ ${ar(seen.size)} من ${ar(MIC_KEYS.length)} جزءاً` + (seen.size === MIC_KEYS.length ? " 🎉 أحسنتِ!" : "");
    });
  };
  drawMic(null); $("u1count").textContent = `اكتشفتِ ٠ من ${ar(MIC_KEYS.length)} جزءاً`;
  let ob = 4, focused = false;
  const view = () => {
    const f = +$("u1co").value*10 + +$("u1fi").value, blur = Math.min(9, Math.abs(f - OBJ_T[ob])/2.5), sc = {4:.7,10:1.2,40:2.4}[ob];
    $("u1view").innerHTML = scope(`<defs><filter id="u1bl"><feGaussianBlur stdDeviation="${blur.toFixed(1)}"/></filter></defs>
      <g filter="url(#u1bl)">${ORG.amoeba(150,100,sc)}${ob<40?ORG.paramecium(220,60,sc*.6)+ORG.chlamy(100,150,sc*.6):""}</g>`);
    document.querySelectorAll("[data-ob]").forEach(b => b.classList.toggle("on", +b.dataset.ob === ob));
    const st = $("u1stat"), clear = blur < .5;
    st.textContent = (clear ? "✅ أصبحت العيّنة واضحة!" : blur < 3 ? "🙂 قريبة… استخدمي الضابطين الصغيرين للدقة" : "🌫️ العيّنة مشوّشة… ابدئي بالضابطين الكبيرين") + `  —  التكبير الكلي = ١٠ × ${ar(ob)} = ${MR(10*ob)}`;
    if (clear && !focused){ focused = true; beep(true);
      concBox($("u1c"), [
        {q:"لتوضيح العيّنة بدقّة نستخدم…", o:["الضابطين الكبيرين","الضابطين الصغيرين","المكثّف"], a:"الضابطين الصغيرين", e:PARTS.fine.f},
        {q:"نبدأ فحص الشريحة بالعدسة الشيئية…", o:["الصغرى","الكبرى"], a:"الصغرى", e:"لأنها تُظهر مساحة أكبر من العيّنة فيسهل إيجادها."},
        {q:"التكبير الكلي للمجهر = تكبير العدسة العينية … تكبير العدسة الشيئية", o:["×","+","−"], a:"×", e:"نضرب تكبير العدسة العينية في تكبير العدسة الشيئية."}]); }
  };
  $("u1co").oninput = $("u1fi").oninput = view;
  document.querySelectorAll("[data-ob]").forEach(b => b.onclick = () => { ob = +b.dataset.ob; view(); });
  view();
}

/* =====================================================
   الدرس الثاني: تصنيف الكائنات الحية الدقيقة
   ===================================================== */
const GRP = ["البدائيات","الطلائعيات","الفطريات"];
const LIVING = [
  {k:"rod", n:"بكتيريا عصوية", g:"البدائيات"},
  {k:"chain", n:"البكتيريا الخضراء المزرقّة", g:"البدائيات"},
  {k:"cocci", n:"بكتيريا كروية", g:"البدائيات"},
  {k:"amoeba", n:"الأميبا", g:"الطلائعيات", sub:"الأوليات", mv:"الأقدام الكاذبة"},
  {k:"paramecium", n:"البراميسيوم", g:"الطلائعيات", sub:"الأوليات", mv:"الأهداب"},
  {k:"trypano", n:"التريبانوسوما", g:"الطلائعيات", sub:"الأوليات", mv:"السوط"},
  {k:"plasmo", n:"البلازموديوم", g:"الطلائعيات", sub:"الأوليات", mv:"الانزلاق"},
  {k:"euglena", n:"اليوجلينا", g:"الطلائعيات", mv:"السوط"},
  {k:"chlamy", n:"الكلاميدوموناس", g:"الطلائعيات", sub:"الطحالب"},
  {k:"spiro", n:"السبيروجيرا", g:"الطلائعيات", sub:"الطحالب"},
  {k:"pandorina", n:"الباندورينا", g:"الطلائعيات", sub:"الطحالب"},
  {k:"yeast", n:"فطر الخميرة", g:"الفطريات"},
  {k:"mold", n:"فطر عفن الخبز", g:"الفطريات"},
  {k:"mushroom", n:"فطر عيش الغراب", g:"الفطريات"}
];
const MOVES = ["الأقدام الكاذبة","الأهداب","السوط","الانزلاق"];
const SHAPES = [{k:"rod",n:"عصوية"},{k:"cocci",n:"كروية"},{k:"spiral",n:"حلزونية"},{k:"chain",n:"كروية سبحية"}];
const CLASS_FACTS = [
  () => fact("fact","ما الصفة المشتركة بين البدائيات جميعها؟","وحيدة الخلية",["متعددة الخلايا","نافعة دائماً","ذاتية التغذية"],"البدائيات (البكتيريا) كائنات وحيدة الخلية.", scope(ORG.rod(160,100,1.4))),
  () => fact("fact","بماذا تشترك الفطريات جميعها؟","غير ذاتية التغذية",["وحيدة الخلية","متعددة الخلايا","نافعة دائماً"],"الفطريات لا تصنع غذاءها بنفسها؛ فهي تترمّم أو تتطفّل أو تتكافل.", svg(sky("#f3ead8")+ORG.mushroom(110,110,1.3)+ORG.mold(220,110,1))),
  () => fact("fact","تختلف البكتيريا الخضراء المزرقّة عن أنواع البكتيريا الأخرى بأنها…","تصنع غذاءها بنفسها",["متعددة الخلايا","لا تحتوي على خلايا","تتحرك بالأهداب"],"تحتوي البكتيريا الخضراء المزرقّة على صبغة خضراء تمكّنها من صنع غذائها.", scope(ORG.chain(160,90,1.6)+ORG.chain(150,130,1.3))),
  () => fact("fact","لماذا يصف العلماء الفيروسات بأنها «عتبة الحياة»؟","لا تُبدي نشاطاً حيوياً إلا داخل خلايا حيّة",["لأنها أكبر الكائنات الدقيقة","لأنها تصنع غذاءها بنفسها"],"الفيروسات لا خلوية، ولا تتكاثر إلا داخل خلايا كائنات حيّة.", svg(sky("#1d2533")+ORG.virus(110,100,1.3)+ORG.phage(220,100,1.2))),
  () => fact("fact","هل يمكن رؤية الفيروسات باستخدام المجهر الضوئي المركّب؟","لا، نحتاج إلى مجهر إلكتروني",["نعم بسهولة","نعم بالعين المجرّدة"],"الفيروسات صغيرة جداً، ولا تُرى إلا بالمجهر الإلكتروني بعد تكبيرها ملايين المرات.", svg(sky("#1d2533")+ORG.virus(160,100,1.6))),
  () => fact("fact","تحتاج الأوليات جميعها إلى…","وسط سائل لتعيش فيه",["ضوء الشمس فقط","تربة جافة"],"تعيش الأوليات في الأماكن الرطبة مثل المياه العذبة ومياه البحار والتربة الرطبة.", scope(ORG.paramecium(130,90,1)+ORG.amoeba(210,130,.9),"#e3f2fb")),
  () => fact("fact","يتكوّن الفيروس من…","مادة وراثية محاطة بغلاف بروتيني",["خلية كاملة لها نواة","خيوط فطرية"],"تتكوّن معظم الفيروسات من مادة وراثية محاطة بغطاء بروتيني.", svg(sky("#1d2533")+ORG.virus(160,100,1.6))),
  () => fact("fact","ما العوامل الأساسية لنمو الكائنات الحية الدقيقة في طبق بتري داخل الحاضنة؟","الغذاء والحرارة",["الغذاء والضوء","الضوء والماء"],"طبق بتري فيه وسط غذائي، والحاضنة توفّر درجة الحرارة المناسبة.", card("🧫","#fff4d6")),
  () => fact("fact","معظم الطحالب لونها أخضر، لأنها…","تحتوي على صبغة خضراء (الكلوروفيل)",["تعيش في الماء","صغيرة الحجم"],"الصبغة الخضراء تمكّن الطحالب من صنع غذائها.", scope(ORG.spiro(160,80,1.2)+ORG.chlamy(130,140,1),"#eef9e8")),
  () => fact("fact","الكائنات الحية الدقيقة هي كائنات…","لا تُرى بالعين المجرّدة",["كبيرة الحجم","تعيش في الماء فقط"],"نحتاج إلى المجهر لرؤيتها، لذلك يصعب دراستها.", card("🦠","#e9f6f3"))
];
function classQuestions(){
  const grp = shuffle(LIVING).slice(0,2).map(o => ({cat:"grp", q:`${o.n}: من أي مجموعة من الكائنات الحية الدقيقة؟`, s:scope(ORG[o.k](160,100,1.6)), ans:o.g, opts:opt(GRP), e:`${o.n} من ${o.g}.`}));
  const sub = shuffle(LIVING.filter(o=>o.sub)).slice(0,2).map(o => ({cat:"sub", q:`${o.n} من الطلائعيات. من أيّ قسم منها؟`, s:scope(ORG[o.k](160,100,1.6), o.sub==="الطحالب"?"#eef9e8":"#fdfbf0"), ans:o.sub, opts:opt(["الأوليات","الطحالب"],["#8e5bd6","#3f9a3f"]),
    e: o.sub==="الطحالب" ? `${o.n} من الطحالب؛ تحتوي على صبغة خضراء وتصنع غذاءها.` : `${o.n} من الأوليات.`}));
  const mv = shuffle(LIVING.filter(o=>o.mv)).slice(0,2).map(o => ({cat:"mv", q:`ما وسيلة الحركة لدى ${o.n}؟`, s:scope(ORG[o.k](160,100,1.7)), ans:o.mv, opts:opt(MOVES),
    e: o.mv==="الانزلاق" ? "البلازموديوم لا يمتلك وسيلة للحركة، فيتحرك بالانزلاق." : `وسيلة الحركة لدى ${o.n}: ${o.mv}.`}));
  const sh = rnd(SHAPES);
  const shape = {cat:"shape", q:"ما شكل البكتيريا التي تظهر تحت المجهر؟", s:scope(ORG[sh.k](160,100,1.8)), ans:sh.n, opts:opt(SHAPES.map(x=>x.n)), e:`هذه بكتيريا ${sh.n}. من أشكال البكتيريا: العصوية والكروية والحلزونية والكروية السبحية.`};
  const facts = shuffle(CLASS_FACTS).slice(0,3).map(f => f());
  return shuffle([...grp, ...sub, ...mv, shape, ...facts]);
}

/* مختبر التصنيف: تحت المجهر */
const CLAB_HTML = `<style>#u1cbtns button{font-size:14px;padding:4px 6px;flex:1 1 96px;line-height:1.25}</style><h2>🔬 تحت المجهر</h2>
<p class="muted">اختاري عيّنة لتشاهديها تحت المجهر، واقرئي بطاقتها. شاهدي ٤ عيّنات على الأقل، ثم أجيبي عن أسئلة الاستنتاج.</p>
<div class="exp"><div class="stage" id="u1cview"></div>
  <div class="seg" id="u1cbtns"></div>
  <div class="conc" id="u1ccard" style="margin-top:8px"><b>👆 اختاري عيّنة</b></div>
  <p class="muted" id="u1ccount" style="margin:8px 0 0;font-size:15px"></p>
  <div class="conc hide" id="u1cc" style="margin-top:10px"></div></div>`;
function classLabInit(){
  const items = [...LIVING, {k:"spiral", n:"بكتيريا حلزونية", g:"البدائيات"}, {k:"virus", n:"فيروس", g:"فيروس"}];
  const seen = new Set();
  $("u1cbtns").innerHTML = items.map((o,i) => `<button data-ci="${i}"></button>`).join("");
  $("u1cbtns").querySelectorAll("button").forEach((b,i) => { b.textContent = items[i].n; b.onclick = () => showOne(i); });
  $("u1cview").innerHTML = scope("");
  const showOne = i => {
    const o = items[i]; seen.add(i);
    $("u1cbtns").querySelectorAll("button").forEach((b,j) => b.classList.toggle("on", j===i));
    $("u1cview").innerHTML = o.k==="virus" ? svg(sky("#1d2533")+ORG.virus(120,100,1.5)+ORG.phage(220,100,1.3)+`<text x="160" y="190" text-anchor="middle" font-size="13" fill="#fff">صورة بالمجهر الإلكتروني</text>`) : scope(ORG[o.k](160,100,1.9), o.sub==="الطحالب"?"#eef9e8":"#fdfbf0");
    const lines = [["المجموعة", o.g === "فيروس" ? "الفيروسات (عتبة الحياة)" : o.g + (o.sub ? " ← " + o.sub : "")]];
    if (o.mv) lines.push(["وسيلة الحركة", o.mv]);
    if (o.k==="chain") lines.push(["ملاحظة","تصنع غذاءها بنفسها"]);
    if (o.sub==="الطحالب") lines.push(["ملاحظة","خضراء، تصنع غذاءها بنفسها"]);
    if (o.g==="الفطريات") lines.push(["ملاحظة","غير ذاتية التغذية"]);
    if (o.g==="فيروس") lines.push(["ملاحظة","لا يُرى إلا بالمجهر الإلكتروني، ولا ينشط إلا داخل خلية حيّة"]);
    const c = $("u1ccard"); c.innerHTML = "<b></b>"; c.querySelector("b").textContent = o.n;
    lines.forEach(([a,b]) => { const d = document.createElement("div"); d.textContent = `${a}: ${b}`; c.appendChild(d); });
    $("u1ccount").textContent = `شاهدتِ ${ar(seen.size)} من ${ar(items.length)} عيّنة`;
    if (seen.size === 4) concBox($("u1cc"), [
      {q:"الأميبا تتحرك بواسطة…", o:["الأقدام الكاذبة","الأهداب","السوط"], a:"الأقدام الكاذبة", e:"تمدّ الأميبا أجزاءً من جسمها تُسمّى الأقدام الكاذبة."},
      {q:"البكتيريا من…", o:["البدائيات","الطلائعيات","الفطريات"], a:"البدائيات", e:"البكتيريا من البدائيات، وهي وحيدة الخلية."},
      {q:"الطلائعيات تُقسم إلى…", o:["الأوليات والطحالب","البكتيريا والفطريات"], a:"الأوليات والطحالب", e:"تُقسم الطلائعيات إلى الأوليات والطحالب."}]);
  };
  $("u1ccount").textContent = `شاهدتِ ٠ من ${ar(items.length)} عيّنة`;
}

/* =====================================================
   الدرس الثالث: أثر الكائنات الحية الدقيقة في الحياة
   ===================================================== */
const NF = [
  ["فطر الخميرة في صناعة الخبز","🍞","نافع"], ["دواء البنسلين المستخلص من فطر البنسيليوم","💉","نافع"],
  ["البكتيريا في صناعة الألبان والمخللات","🥛","نافع"], ["الطحالب في صناعة بعض معاجين الأسنان","🪥","نافع"],
  ["تحليل جثث الكائنات الميتة وبقاياها","🍂","نافع"], ["فطر عيش الغراب غذاءً للإنسان","🍄","نافع"],
  ["تسوّس الأسنان","🦷","ضار"], ["مرض صدأ القمح","🌾","ضار"], ["فساد الأطعمة","🥫","ضار"],
  ["تلوّث خزانات المياه بالطحالب","💧","ضار"], ["مرض القدم الرياضي","🦶","ضار"], ["تسمّم بعض الأسماك وموتها","🐟","ضار"]
];
const CAUSE = [
  ["مرض الجدري","فيروسات"], ["مرض شلل الأطفال","فيروسات"], ["مرض تبرقش البندورة","فيروسات"], ["مرض تبرقش البطاطا","فيروسات"],
  ["مرض الحمّى القلاعية","فيروسات"], ["مرض أنفلونزا الطيور","فيروسات"], ["مرض الملاريا","أوليات"], ["مرض الزحار الأميبي","أوليات"],
  ["مرض صدأ القمح","فطريات"], ["مرض القدم الرياضي","فطريات"], ["تسوّس الأسنان","بكتيريا"]
];
const CAUSE_ICON = {"فيروسات":"virus","أوليات":"amoeba","فطريات":"mold","بكتيريا":"rod"};
const EFFECT_FACTS = [
  () => fact("fact","ينتقل مرض الملاريا إلى دم الإنسان عن طريق…","أنثى بعوضة الأنوفيلس",["الماء الملوّث","الهواء","المصافحة"],"يسبّب البلازموديوم مرض الملاريا، وينتقل عن طريق أنثى بعوضة الأنوفيلس.", card("🦟","#fde8e8")),
  () => fact("fact","المسبّب لمرض الملاريا هو…","البلازموديوم",["الأميبا","البراميسيوم","بعوضة الأنوفيلس"],"البلازموديوم من الأوليات، أما البعوضة فهي التي تنقله.", scope(ORG.plasmo(160,100,1.8))),
  () => fact("fact","ينتقل مرض الزحار الأميبي إلى الإنسان عن طريق…","الخضروات والفواكه والمياه الملوّثة",["لدغة البعوض","الهواء"],"تصل الأميبا المسبّبة له إلى الأمعاء عن طريق الطعام والماء الملوّثين.", card("🥬","#eef9e8")),
  () => fact("fact","قدرة الجسم على مقاومة مسبّبات الأمراض والقضاء عليها تسمّى…","المناعة",["المرض","التطعيم"],"المناعة نوعان: فطرية (خلقية) ومكتسبة.", card("🛡️","#e9f3ff")),
  () => fact("fact","التطعيم نوعان، هما…","اللقاحات والأمصال",["الأدوية والفيتامينات","الغذاء والماء"],"التطعيم يُكسب الجسم مناعة ضد مسبّبات الأمراض.", card("💉","#e9f3ff")),
  () => fact("fact","انقطع التيار الكهربائي يومين في الصيف، فتخلّصت الأم من أطعمة الثلاجة. لماذا؟","لأن الحرارة ساعدت الكائنات الدقيقة على النمو فأفسدت الطعام",["لأن الطعام أصبح بارداً جداً","لأن الثلاجة اتّسخت"],"الحرارة المناسبة تساعد الكائنات الحية الدقيقة على النمو والتكاثر، فيفسد الطعام.", card("🧊","#e9f3ff")),
  () => fact("fact","لماذا يجب التخلّص من الثمرة المتعفّنة كلها، وعدم أكل الجزء السليم منها؟","لأن الفطر قد ينتشر في الجزء الذي يبدو سليماً",["لأن لونها تغيّر فقط","لأنها أصبحت قاسية"],"خيوط الفطر قد تنتشر داخل الثمرة دون أن نراها.", card("🍊","#fff4d6")),
  () => fact("fact","لماذا ينتفخ العجين بعد إضافة الخميرة إليه؟","لأن فطر الخميرة ينمو ويُطلق غازاً",["لأن الماء يتبخّر","لأن الطحين يذوب"],"ينمو فطر الخميرة في الماء الدافئ مع السكر، ويُطلق غازاً ينفخ العجين.", svg(sky("#fff4d6")+ORG.yeast(160,100,2))),
  () => fact("fact","لماذا يجب فحص خزانات المياه في المنازل والمدارس وتعقيمها باستمرار؟","لمنع تراكم الطحالب فيها",["لزيادة كمية الماء","لتبريد الماء"],"تراكم الطحالب في الخزانات يلوّث المياه.", card("💧","#e3f2fb")),
  () => fact("fact","نصحت المعلمة جهاد بعدم أكل الفطريات التي رآها تحت الأشجار. لماذا؟","لأن بعضها سامّ",["لأنها مالحة","لأنها صغيرة"],"بعض أنواع الفطريات سامّة، ولا نأكل إلا الفطر المعروف المزروع.", card("🍄","#eef9e8"))
];
function effectQuestions(){
  const nf = shuffle(NF).slice(0,3).map(([t,e,a]) => ({cat:"nf", q:`${t}: أثرٌ نافع أم ضار؟`, s:card(e, a==="نافع"?"#e3f7ea":"#fde8e8"), ans:a, opts:opt(["نافع","ضار"],["#1fa35b","#e5484d"]),
    e: a==="نافع" ? "هذا من الآثار النافعة للكائنات الحية الدقيقة في حياتنا." : "هذا من الآثار الضارّة للكائنات الحية الدقيقة."}));
  const ca = shuffle(CAUSE).slice(0,3).map(([d,g]) => ({cat:"ca", q:`${d}: ما المجموعة التي يتبع لها مسبّبه؟`, s:card("🤒","#f4f6fb"), ans:g, opts:opt(["فيروسات","بكتيريا","أوليات","فطريات"]),
    e:`${d} تسبّبه ${g}.`, after: box => box.innerHTML = g==="فيروسات" ? svg(sky("#1d2533")+ORG.virus(160,100,1.6)) : scope(ORG[CAUSE_ICON[g]](160,100,1.7))}));
  const who = rnd([["مرض الحمّى القلاعية يصيب…","الأبقار",["الطيور","القمح","البندورة"],"🐄"],["مرض أنفلونزا الطيور يصيب…","الطيور",["الأبقار","القمح","البطاطا"],"🐔"],["مرض تبرقش البندورة يصيب…","النباتات",["الإنسان","الأبقار","الطيور"],"🍅"]]);
  const w = fact("who", who[0], who[1], who[2], "الفيروسات تصيب الإنسان والحيوانات والنباتات.", card(who[3],"#f4f6fb"));
  return shuffle([...nf, ...ca, w, ...shuffle(EFFECT_FACTS).slice(0,3).map(f => f())]);
}

/* مختبر الخميرة */
const ELAB_HTML = `<h2>🔬 مختبر الخميرة</h2>
<p class="muted">اختاري مكوّنات العجين، ثم اتركيه ساعة في مكان دافئ وراقبي ما يحدث. جرّبي أكثر من مرة!</p>
<div class="exp"><div class="stage" id="u1dough"></div>
  <div class="seg"><span class="lb">الخميرة:</span><button data-y="1">✅ مع خميرة</button><button data-y="0">❌ بدون</button></div>
  <div class="seg"><span class="lb">الماء:</span><button data-w="1">♨️ دافئ</button><button data-w="0">🧊 بارد</button></div>
  <div class="seg"><span class="lb">السكر:</span><button data-s="1">🍬 مع سكر</button><button data-s="0">بدون</button></div>
  <button class="big small" id="u1dgo">اتركيه ساعة ⏳</button>
  <table class="logt hide" id="u1dlog"><thead><tr><th>الخميرة</th><th>الماء</th><th>السكر</th><th>العجين</th></tr></thead><tbody></tbody></table>
  <div class="conc hide" id="u1dc"></div></div>`;
function doughSVG(h, label){
  return svg(`${sky("#fff4d6")}<rect y="150" width="320" height="50" fill="#c9a77c"/>
    <g id="u1dg" style="transform-box:fill-box;transform-origin:center bottom;transition:transform 2s ease;transform:scaleY(${h})"><ellipse cx="160" cy="118" rx="70" ry="30" fill="#f6e7c8" stroke="#d9b98a" stroke-width="2"/></g>
    <path d="M78 118Q80 168 160 168Q240 168 242 118Z" fill="#9cc8ff" stroke="#2f80ed" stroke-width="3"/>
    <text x="160" y="36" text-anchor="middle" font-size="16" font-weight="800" fill="#14213d" direction="rtl">${label}</text>`);
}
function effectLabInit(){
  const S = {y:1, w:1, s:1}; let runs = 0;
  const mark = () => ["y","w","s"].forEach(k => document.querySelectorAll(`[data-${k}]`).forEach(b => b.classList.toggle("on", +b.dataset[k] === S[k])));
  ["y","w","s"].forEach(k => document.querySelectorAll(`[data-${k}]`).forEach(b => b.onclick = () => { S[k] = +b.dataset[k]; mark(); $("u1dough").innerHTML = doughSVG(1, "عجين جديد"); }));
  mark(); $("u1dough").innerHTML = doughSVG(1, "عجين جديد");
  $("u1dgo").onclick = () => {
    const h = !S.y ? 1 : !S.w ? 1.15 : S.s ? 2.2 : 1.6;
    const word = h >= 2 ? "انتفخ كثيراً 🎉" : h >= 1.5 ? "انتفخ" : h > 1 ? "انتفخ قليلاً جداً" : "لم يتغيّر حجمه";
    $("u1dough").innerHTML = doughSVG(1, "⏳ بعد ساعة…");
    requestAnimationFrame(() => requestAnimationFrame(() => { const g = $("u1dough").querySelector("#u1dg"); if (g) g.style.transform = `scaleY(${h})`; }));
    setTimeout(() => { const t = $("u1dough").querySelector("text"); if (t) t.textContent = "العجين " + word; }, 1900);
    addRow($("u1dlog").querySelector("tbody"), [S.y?"مع":"بدون", S.w?"دافئ":"بارد", S.s?"مع":"بدون", word]);
    $("u1dlog").classList.remove("hide");
    if (++runs === 3) concBox($("u1dc"), [
      {q:"استنتجي: سبب انتفاخ العجين هو…", o:["فطر الخميرة","الماء فقط","الطحين"], a:"فطر الخميرة", e:"ينمو فطر الخميرة ويُطلق غازاً ينفخ العجين."},
      {q:"ينمو فطر الخميرة بشكل أفضل في الماء…", o:["الدافئ","البارد"], a:"الدافئ", e:"الحرارة المناسبة تساعد الفطر على النمو."},
      {q:"السكر بالنسبة لفطر الخميرة…", o:["غذاء يساعده على النمو","مادة تمنع نموه"], a:"غذاء يساعده على النمو", e:"العوامل التي تساعد الخميرة على النمو: الدفء والغذاء والرطوبة."}]);
  };
}

/* =====================================================
   تحدي الوحدة: أسئلة من الدروس الثلاثة
   ===================================================== */
function challengeQuestions(){
  return shuffle([...shuffle(microQuestions()).slice(0,3), ...shuffle(classQuestions()).slice(0,4), ...shuffle(effectQuestions()).slice(0,3)]);
}

/* =====================================================
   غرف الوحدة — لفتح غرفة: غيّري locked:true إلى locked:false
   ===================================================== */
registerUnit({ n:1, id:"u1", icon:"🦠", name:"الكائنات الحية الدقيقة", col:C1,
  desc:"المجهر الضوئي، وتصنيف الكائنات الحية الدقيقة، وأثرها في حياتنا.",
  rooms: [
    {id:"u1_micro", icon:"🔬", name:"المجهر الضوئي وأجزاؤه", col:"#14a99a", locked:true, time:25000,
     lab:{html:MLAB_HTML, init:microLabInit},
     desc:"اكتشفي أجزاء المجهر في المختبر، ثم ادخلي السباق: ١٠ أسئلة، ٢٥ ثانية لكل سؤال.",
     make: microQuestions},
    {id:"u1_class", icon:"🧫", name:"تصنيف الكائنات الحية الدقيقة", col:"#2f80ed", locked:true, time:25000,
     lab:{html:CLAB_HTML, init:classLabInit},
     desc:"شاهدي العيّنات تحت المجهر، ثم صنّفيها في السباق: ١٠ أسئلة، ٢٥ ثانية لكل سؤال.",
     extra:`<div class="types"><div style="background:#e86c8a"><b>البدائيات</b>البكتيريا: وحيدة الخلية</div><div style="background:#8e5bd6"><b>الطلائعيات</b>الأوليات والطحالب</div><div style="background:#a5865d"><b>الفطريات</b>غير ذاتية التغذية</div><div style="background:#3a3f48"><b>الفيروسات</b>عتبة الحياة</div></div>`,
     make: classQuestions},
    {id:"u1_effect", icon:"🍞", name:"أثر الكائنات الدقيقة في الحياة", col:"#f2994a", locked:true, time:25000,
     lab:{html:ELAB_HTML, init:effectLabInit},
     desc:"جرّبي الخميرة في المختبر، ثم ادخلي السباق: نافع أم ضار؟ ومن المسبّب؟ ١٠ أسئلة، ٢٥ ثانية لكل سؤال.",
     make: effectQuestions},
    {id:"u1_challenge", icon:"🏆", name:"تحدي الوحدة الأولى", col:"#d0344f", locked:true, time:25000,
     desc:"١٠ أسئلة منوّعة من دروس الوحدة الثلاثة. راجعي الوحدة جيداً قبل أن تبدئي! ٢٥ ثانية لكل سؤال.",
     make: challengeQuestions}
  ]
});
})();
