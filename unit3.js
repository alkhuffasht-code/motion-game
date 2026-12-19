/* =====================================================
   الوحدة الثالثة: الحركة والقوة
   لفتح غرفة مقفلة: غيّري locked:true إلى locked:false
   ===================================================== */
(() => {
const SPEED_LAB_HTML = `  <h2>🔬 المختبر: جرّبي بنفسك</h2>
  <p class="muted">غيّري سرعة كل سيارة واضغطي «انطلقا!». جرّبي أكثر من مرة، ثم أجيبي عن سؤال الاستنتاج.</p>

  <div class="exp">
    <span class="tag">التجربة ١</span>
    <h3>نفس المسافة (١٠٠ متر)، فما الذي يحدث للزمن؟</h3>
    <div class="stage" id="lab1"></div>
    <div class="ctrls">
      <div class="ctrl"><label for="l1a"><span>🔴 الحمراء</span><span id="l1av"></span></label><input type="range" id="l1a" min="5" max="25" step="5" value="10"></div>
      <div class="ctrl"><label for="l1b"><span>🔵 الزرقاء</span><span id="l1bv"></span></label><input type="range" id="l1b" min="5" max="25" step="5" value="20"></div>
    </div>
    <button class="big small" id="l1go">انطلقا! 🏁</button>
    <table class="logt hide" id="l1log"><thead><tr><th>سرعة الحمراء</th><th>زمنها</th><th>سرعة الزرقاء</th><th>زمنها</th></tr></thead><tbody></tbody></table>
    <div class="conc hide" id="l1c"></div>
  </div>

  <div class="exp">
    <span class="tag">التجربة ٢</span>
    <h3>نفس الزمن (٥ ثوانٍ)، فما الذي يحدث للمسافة؟</h3>
    <div class="stage" id="lab2"></div>
    <div class="ctrls">
      <div class="ctrl"><label for="l2a"><span>🔴 الحمراء</span><span id="l2av"></span></label><input type="range" id="l2a" min="5" max="25" step="5" value="10"></div>
      <div class="ctrl"><label for="l2b"><span>🔵 الزرقاء</span><span id="l2bv"></span></label><input type="range" id="l2b" min="5" max="25" step="5" value="20"></div>
    </div>
    <button class="big small" id="l2go">انطلقا! ⏱️</button>
    <table class="logt hide" id="l2log"><thead><tr><th>سرعة الحمراء</th><th>مسافتها</th><th>سرعة الزرقاء</th><th>مسافتها</th></tr></thead><tbody></tbody></table>
    <div class="conc hide" id="l2c"></div>
  </div>
`;
const FORCE_LAB_HTML = `  <h2>🔬 مختبر القوة</h2>
  <p class="muted">غيّري عناصر القوة واضغطي الزر، وراقبي ما يحدث. جرّبي مقادير مختلفة (ومنها ٠ نيوتن!) ثم أجيبي عن أسئلة الاستنتاج.</p>
  <div class="exp">
    <span class="tag">التجربة ١</span>
    <h3>مقدار القوة واتجاهها ونوعها</h3>
    <div class="stage" id="flab1"></div>
    <div class="ctrl" style="margin-top:10px"><label for="f1F"><span>💪 مقدار القوة</span><span id="f1Fv"></span></label><input type="range" id="f1F" min="0" max="50" step="10" value="20"></div>
    <div class="seg"><span class="lb">الاتجاه:</span><button data-fd="r">نحو اليمين →</button><button data-fd="l">← نحو اليسار</button></div>
    <div class="seg"><span class="lb">النوع:</span><button data-fk="push">✋ دفع</button><button data-fk="pull">✊ سحب</button></div>
    <button class="big small" id="f1go">طبّقي القوة! 💥</button>
    <table class="logt hide" id="f1log"><thead><tr><th>المقدار</th><th>الاتجاه</th><th>النوع</th><th>حركة الصندوق</th></tr></thead><tbody></tbody></table>
    <div class="conc hide" id="f1c"></div>
  </div>`;

/* =====================================================
   الغرفة ١: أشكال الحركة
   ===================================================== */
const TYPES = {
  tr:{n:"انتقالية", c:"var(--tr)", d:"ينتقل الجسم كله من مكان إلى مكان آخر."},
  ci:{n:"دائرية",   c:"var(--ci)", d:"يتحرك الجسم في مسار دائري حول مركز يقع خارج الجسم."},
  ro:{n:"دورانية",  c:"var(--ro)", d:"يدور الجسم حول محور يمر فيه نفسه، ويبقى في مكانه."},
  vi:{n:"اهتزازية", c:"var(--vi)", d:"يتحرك الجسم ذهاباً وإياباً حول موضع سكونه."}
};
const ORDER = ["tr","ci","ro","vi"];
const MOTION = [
/* ---------- انتقالية ---------- */
{t:"tr", q:"ما نوع حركة السيارة على الطريق المستقيم؟", e:"السيارة كلها تنتقل من مكان إلى مكان آخر على الطريق.",
 s:svg(`${sky()}<rect y="150" width="320" height="50" fill="#566"/><path d="M0 176H320" stroke="#fff" stroke-width="4" stroke-dasharray="20 16"/>
 <g>${A("translate","330 0;-100 0",3.5)}<path d="M12 120l12-20h34l14 20z" fill="#ff6b4a"/><rect x="0" y="118" width="84" height="28" rx="9" fill="#ff6b4a"/><rect x="27" y="104" width="13" height="13" rx="2" fill="#cfeaff"/><rect x="44" y="104" width="13" height="13" rx="2" fill="#cfeaff"/><circle cx="18" cy="148" r="10" fill="#222"/><circle cx="66" cy="148" r="10" fill="#222"/></g>`)},
{t:"tr", q:"ما نوع حركة المصعد وهو يصعد بين الطوابق؟", e:"المصعد ينتقل كله من طابق إلى طابق آخر.",
 s:svg(`${sky("#e6eef8")}<rect x="100" y="8" width="120" height="192" fill="#9aa9bd"/><rect x="122" y="14" width="76" height="186" fill="#4c5a70"/>
 ${[55,100,145].map(y=>`<path d="M100 ${y}h22M198 ${y}h22" stroke="#e6eef8" stroke-width="3"/>`).join("")}
 <g>${A("translate","0 0;0 -135",3)}<rect x="128" y="145" width="64" height="50" rx="5" fill="#ffc83d"/><path d="M160 145v50" stroke="#d9a21c" stroke-width="2"/><circle cx="150" cy="162" r="6" fill="#14213d"/><rect x="144" y="169" width="12" height="20" rx="4" fill="#14213d"/></g>`)},
{t:"tr", q:"ما نوع حركة القطار على السكة المستقيمة؟", e:"القطار ينتقل كله من محطة إلى أخرى على السكة.",
 s:svg(`${sky()}<rect y="168" width="320" height="32" fill="#b98b5a"/><path d="M0 172H320M0 180H320" stroke="#555" stroke-width="3"/>
 <g>${A("translate","340 0;-300 0",4.5)}${[0,72,144].map((x,i)=>`<rect x="${x}" y="122" width="66" height="44" rx="6" fill="${i?"#2f80ed":"#e5484d"}"/><rect x="${x+8}" y="130" width="20" height="14" rx="2" fill="#fff"/><rect x="${x+36}" y="130" width="20" height="14" rx="2" fill="#fff"/><circle cx="${x+14}" cy="168" r="6" fill="#222"/><circle cx="${x+52}" cy="168" r="6" fill="#222"/>`).join("")}</g>`)},
{t:"tr", q:"ما نوع حركة السهم بعد انطلاقه نحو الهدف؟", e:"السهم ينتقل كله من القوس إلى الهدف.",
 s:svg(`${sky("#e9f6e5")}<g transform="translate(40 100)">${[48,36,24,12].map((r,i)=>`<circle r="${r}" fill="${i%2?"#fff":"#e5484d"}"/>`).join("")}</g>
 <g>${A("translate","0 0;-205 0",1.6)}<path d="M255 100H310" stroke="#6b4a2b" stroke-width="5"/><path d="M245 100l16-9v18z" fill="#555"/><path d="M302 100l12-10M302 100l12 10" stroke="#e5484d" stroke-width="4"/></g>`)},
{t:"tr", q:"ما نوع حركة الصندوق وهو يُسحب على الأرض؟", e:"الصندوق كله ينتقل من مكانه إلى مكان آخر.",
 s:svg(`${sky("#f3ece2")}<rect y="160" width="320" height="40" fill="#c9a77c"/>
 <g>${A("translate","0 0;-160 0",3)}<rect x="210" y="104" width="64" height="56" rx="4" fill="#b36b2c"/><path d="M210 132h64M242 104v56" stroke="#8a4f1e" stroke-width="3"/><path d="M210 132H40" stroke="#444" stroke-width="3"/></g>`)},
{t:"tr", q:"ما نوع حركة التفاحة وهي تسقط من الشجرة؟", e:"التفاحة تنتقل كلها من الغصن إلى الأرض.",
 s:svg(`${sky()}<rect y="182" width="320" height="18" fill="#6fbf5a"/><rect x="92" y="80" width="22" height="104" fill="#8a5a2b"/><circle cx="103" cy="60" r="48" fill="#3fae5a"/><circle cx="145" cy="70" r="34" fill="#3fae5a"/>
 <g>${A("translate","0 0;0 105",1.6,'calcMode="spline" keyTimes="0;1" keySplines=".5 0 1 1"')}<circle cx="160" cy="72" r="11" fill="#e5484d"/><path d="M160 62v-6" stroke="#5a3a1a" stroke-width="2"/></g>`)},
/* ---------- دائرية ---------- */
{t:"ci", q:"ما نوع حركة الأرض حول الشمس؟", e:"الأرض تتحرك في مسار دائري حول الشمس، والشمس مركز يقع خارج الأرض.",
 s:svg(`${sky("#0b1d3a")}${stars()}${orbit(85)}<circle cx="160" cy="100" r="34" fill="#ffc83d" opacity=".25"/><circle cx="160" cy="100" r="24" fill="#ffc83d"/>
 <g>${spin(7,-1)}<circle cx="245" cy="100" r="12" fill="#2f80ed"/><path d="M240 94c4 2 6 6 3 10" stroke="#3fae5a" stroke-width="4" fill="none"/></g>`)},
{t:"ci", q:"ما نوع حركة القمر حول الأرض؟", e:"القمر يتحرك في مسار دائري حول الأرض، والأرض مركز يقع خارج القمر.",
 s:svg(`${sky("#0b1d3a")}${stars()}${orbit(75)}<circle cx="160" cy="100" r="28" fill="#2f80ed"/><path d="M146 88c8 4 12 12 6 22M170 80c6 6 4 14 10 18" stroke="#3fae5a" stroke-width="6" fill="none" stroke-linecap="round"/>
 <g>${spin(4,-1)}<circle cx="235" cy="100" r="9" fill="#d8d8d8"/></g>`)},
{t:"ci", q:"ما نوع حركة الحُجّاج وهم يطوفون حول الكعبة؟", e:"الحُجّاج يتحركون في مسار دائري حول الكعبة، والكعبة مركز يقع خارج أجسامهم.",
 s:svg(`${sky("#efe9dc")}${[45,62,79,95].map(r=>`<circle cx="160" cy="100" r="${r}" fill="none" stroke="#d9cfba" stroke-width="1"/>`).join("")}
 ${ring(52,8,12,"#fff")}${ring(70,11,15,"#fff")}${ring(88,14,18,"#fff")}
 <rect x="138" y="78" width="44" height="44" fill="#151515"/><rect x="138" y="88" width="44" height="5" fill="#d4a93a"/>`)},
{t:"ci", q:"ما نوع حركة الحجر المربوط بخيط وهو يُدار حول اليد؟", e:"الحجر يتحرك في مسار دائري حول اليد، واليد مركز يقع خارج الحجر.",
 s:svg(`${sky("#e9f3ff")}<circle cx="160" cy="100" r="80" fill="none" stroke="#9ab" stroke-dasharray="4 6"/>
 <g>${spin(1.4)}<path d="M160 100H240" stroke="#666" stroke-width="2"/><circle cx="240" cy="100" r="12" fill="#7a7f87"/></g><circle cx="160" cy="100" r="14" fill="#f1c27d" stroke="#c99a5a" stroke-width="2"/>`)},
{t:"ci", q:"ما نوع حركة القمر الصناعي حول الأرض؟", e:"القمر الصناعي يتحرك في مسار دائري حول الأرض، والأرض مركز يقع خارجه.",
 s:svg(`${sky("#0b1d3a")}${stars()}${orbit(82)}<circle cx="160" cy="100" r="34" fill="#2f80ed"/><path d="M140 84c10 6 14 16 6 28M176 78c8 8 4 18 12 22" stroke="#3fae5a" stroke-width="7" fill="none" stroke-linecap="round"/>
 <g>${spin(5)}<rect x="236" y="94" width="12" height="12" fill="#ccc"/><rect x="220" y="96" width="14" height="8" fill="#2f80ed"/><rect x="250" y="96" width="14" height="8" fill="#2f80ed"/></g>`)},
{t:"ci", q:"ما نوع حركة السيارة الصغيرة على المضمار الدائري؟", e:"السيارة تتحرك في مسار دائري حول مركز المضمار، وهو يقع خارجها.",
 s:svg(`${sky("#6fbf5a")}<circle cx="160" cy="100" r="72" fill="none" stroke="#555" stroke-width="30"/><circle cx="160" cy="100" r="72" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="10 10"/>
 <g>${spin(4)}<rect x="146" y="20" width="28" height="16" rx="5" fill="#e5484d"/><rect x="152" y="23" width="8" height="10" fill="#cfeaff"/></g>`)},
/* ---------- دورانية ---------- */
{t:"ro", q:"ما نوع حركة شفرات مروحة السقف؟", e:"الشفرات تدور حول محور يمر في مركز المروحة نفسها، وتبقى في مكانها.",
 s:svg(`${sky("#f4f6fb")}<g>${spin(.9)}${[0,120,240].map(a=>`<ellipse cx="160" cy="48" rx="16" ry="50" fill="#8a5a2b" transform="rotate(${a} 160 100)"/>`).join("")}</g><circle cx="160" cy="100" r="18" fill="#555"/><circle cx="160" cy="100" r="6" fill="#ccc"/>`)},
{t:"ro", q:"ما نوع حركة عقرب الدقائق في الساعة؟", e:"العقرب يدور حول محور ثابت يمر فيه عند مركز الساعة.",
 s:svg(`${sky("#e9f3ff")}<circle cx="160" cy="100" r="84" fill="#fff" stroke="#14213d" stroke-width="6"/>
 ${Array.from({length:12},(_,i)=>`<path d="M160 24v12" stroke="#14213d" stroke-width="4" transform="rotate(${i*30} 160 100)"/>`).join("")}
 <path d="M160 100l30 22" stroke="#14213d" stroke-width="7" stroke-linecap="round"/>
 <g>${spin(5)}<path d="M160 104V36" stroke="#e5484d" stroke-width="5" stroke-linecap="round"/></g><circle cx="160" cy="100" r="7" fill="#14213d"/>`)},
{t:"ro", q:"ما نوع حركة الأرض حول نفسها (التي تسبب الليل والنهار)؟", e:"الأرض تدور حول محورها الذي يمر فيها نفسها من القطب إلى القطب.",
 s:svg(`${sky("#0b1d3a")}${stars()}<defs><clipPath id="gl"><circle cx="160" cy="100" r="70"/></clipPath></defs>
 <g transform="rotate(-23 160 100)"><path d="M160 14V186" stroke="#ffc83d" stroke-width="3" stroke-dasharray="6 5"/></g>
 <circle cx="160" cy="100" r="70" fill="#2f80ed"/><g clip-path="url(#gl)"><g>${A("translate","0 0;-140 0",4)}${blobs(0)}${blobs(140)}${blobs(280)}</g></g>
 <circle cx="160" cy="100" r="70" fill="none" stroke="#9cc8ff" stroke-width="2"/>`)},
{t:"ro", q:"ما نوع حركة البلبل (النحلة) وهو يدور في مكانه؟", e:"البلبل يدور حول محور يمر في منتصفه، ويبقى في نفس المكان.",
 s:svg(`${sky("#fff2d6")}<rect y="178" width="320" height="22" fill="#c9a77c"/><defs><clipPath id="tp"><path d="M112 70H208L160 176Z"/></clipPath></defs>
 <rect x="155" y="44" width="10" height="28" rx="4" fill="#8a5a2b"/>
 <g clip-path="url(#tp)"><rect x="100" y="60" width="130" height="120" fill="#ffc83d"/><g>${A("translate","0 0;-40 0",.5)}${Array.from({length:8},(_,i)=>`<rect x="${100+i*40}" y="60" width="20" height="120" fill="#e84393"/>`).join("")}</g></g>
 <ellipse cx="160" cy="180" rx="26" ry="4" fill="#000" opacity=".2"/>`)},
{t:"ro", q:"ما نوع حركة أذرع طاحونة الهواء؟", e:"الأذرع تدور حول محور يمر في مركزها، والطاحونة تبقى في مكانها.",
 s:svg(`${sky()}<rect y="180" width="320" height="20" fill="#6fbf5a"/><path d="M140 180L150 72H170L180 180Z" fill="#e8d8b5"/><rect x="152" y="140" width="16" height="40" fill="#8a5a2b"/>
 <g>${spin(3.5,1,160,70)}${[0,90,180,270].map(a=>`<rect x="155" y="6" width="10" height="64" fill="#fff" stroke="#b9a" transform="rotate(${a} 160 70)"/>`).join("")}</g><circle cx="160" cy="70" r="8" fill="#555"/>`)},
{t:"ro", q:"ما نوع حركة عجلة الدراجة وهي مرفوعة عن الأرض وتدور؟", e:"العجلة تدور حول محور يمر في مركزها، ولا تنتقل من مكانها.",
 s:svg(`${sky("#eef3fa")}<path d="M110 190L160 100L210 190" stroke="#555" stroke-width="8" fill="none"/>
 <g>${spin(1.6)}<circle cx="160" cy="100" r="62" fill="none" stroke="#222" stroke-width="9"/>${Array.from({length:8},(_,i)=>`<path d="M160 100V40" stroke="#999" stroke-width="2" transform="rotate(${i*45} 160 100)"/>`).join("")}<circle cx="160" cy="40" r="5" fill="#e5484d"/></g><circle cx="160" cy="100" r="8" fill="#555"/>`)},
/* ---------- اهتزازية ---------- */
{t:"vi", q:"ما نوع حركة البندول؟", e:"البندول يتحرك ذهاباً وإياباً حول موضع سكونه في المنتصف.",
 s:svg(`${sky("#f4f6fb")}<rect x="90" y="12" width="140" height="10" rx="4" fill="#8a5a2b"/><path d="M160 22V160" stroke="#ccd" stroke-dasharray="4 5"/>
 <g>${A("rotate","-32 160 20;32 160 20;-32 160 20",2,SW)}<path d="M160 20V150" stroke="#555" stroke-width="3"/><circle cx="160" cy="155" r="17" fill="#ffc83d" stroke="#d9a21c" stroke-width="3"/></g><circle cx="160" cy="20" r="5" fill="#333"/>`)},
{t:"vi", q:"ما نوع حركة الأرجوحة؟", e:"الأرجوحة تتحرك ذهاباً وإياباً حول موضع سكونها.",
 s:svg(`${sky()}<rect y="184" width="320" height="16" fill="#6fbf5a"/><path d="M70 186L100 22M250 186L220 22M96 24H224" stroke="#e5484d" stroke-width="8" stroke-linecap="round" fill="none"/>
 <g>${A("rotate","-28 160 26;28 160 26;-28 160 26",2.4,SW)}<path d="M140 26V150M180 26V150" stroke="#555" stroke-width="3"/><rect x="132" y="148" width="56" height="9" rx="3" fill="#8a5a2b"/><circle cx="160" cy="112" r="11" fill="#f1c27d"/><path d="M160 123v25" stroke="#2f80ed" stroke-width="12" stroke-linecap="round"/></g>`)},
{t:"vi", q:"ما نوع حركة وتر الجيتار عند العزف عليه؟", e:"الوتر يهتز ذهاباً وإياباً بسرعة حول موضع سكونه.",
 s:svg(`${sky("#2b1d14")}<ellipse cx="95" cy="100" rx="80" ry="70" fill="#c27a3a"/><circle cx="110" cy="100" r="24" fill="#2b1d14"/><rect x="150" y="80" width="170" height="40" fill="#6b4a2b"/>
 ${[88,100,112].map((y,i)=>`<path d="M40 ${y} Q180 ${y} 316 ${y}" stroke="${i==1?"#ffc83d":"#ddd"}" stroke-width="${i==1?3:1.5}" fill="none">${i==1?`<animate attributeName="d" values="M40 100 Q180 82 316 100;M40 100 Q180 118 316 100;M40 100 Q180 82 316 100" dur=".18s" repeatCount="indefinite"/>`:""}</path>`).join("")}`)},
{t:"vi", q:"ما نوع حركة الثقل المعلّق في النابض (الزنبرك)؟", e:"الثقل يتحرك للأعلى وللأسفل ذهاباً وإياباً حول موضع سكونه.",
 s:svg(`${sky("#f4f6fb")}<rect x="100" y="6" width="120" height="10" fill="#8a5a2b"/>
 <g transform="translate(160 16)"><g>${A("scale","1 .72;1 1.18;1 .72",1.6,SW)}<polyline points="0,0 0,10 -16,17 16,27 -16,37 16,47 -16,57 16,67 -16,77 16,87 0,92 0,100" fill="none" stroke="#555" stroke-width="3"/></g></g>
 <g>${A("translate","0 -28;0 18;0 -28",1.6,SW)}<rect x="134" y="116" width="52" height="38" rx="5" fill="#2f80ed"/><text x="160" y="141" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">ثقل</text></g>`)},
{t:"vi", q:"ما نوع حركة طرف المسطرة المثبتة على حافة الطاولة بعد ضربه؟", e:"طرف المسطرة يهتز للأعلى وللأسفل حول موضع سكونه.",
 s:svg(`${sky("#eef3fa")}<rect x="0" y="112" width="170" height="88" fill="#b9874f"/><rect x="0" y="104" width="170" height="8" fill="#ffc83d"/>
 <ellipse cx="120" cy="96" rx="22" ry="12" fill="#f1c27d"/>
 <g>${A("rotate","-9 170 108;9 170 108;-9 170 108",.3)}<rect x="168" y="104" width="130" height="8" fill="#ffc83d"/>${[190,210,230,250,270,290].map(x=>`<path d="M${x} 104v4" stroke="#8a6a12"/>`).join("")}</g>`)},
{t:"vi", q:"ما نوع حركة جناحي الطائر وهو يرفرف في مكانه؟", e:"الجناحان يتحركان للأعلى وللأسفل ذهاباً وإياباً بشكل متكرر.",
 s:svg(`${sky()}<g>${A("rotate","-35 150 100;25 150 100;-35 150 100",.4)}<path d="M150 100C120 70 80 70 60 80C90 92 120 100 150 104Z" fill="#14a99a"/></g>
 <g>${A("rotate","35 170 100;-25 170 100;35 170 100",.4)}<path d="M170 100C200 70 240 70 260 80C230 92 200 100 170 104Z" fill="#14a99a"/></g>
 <ellipse cx="160" cy="106" rx="26" ry="16" fill="#0f7f73"/><circle cx="184" cy="96" r="11" fill="#0f7f73"/><circle cx="187" cy="93" r="2.5" fill="#fff"/><path d="M194 96l10 3-10 3z" fill="#ffc83d"/>`)}
];
function motionQuestions(){
  return pick(MOTION.map(m => ({ cat:m.t, s:m.s, q:m.q, ans:m.t,
    opts: shuffle(ORDER).map(k => ({k, l:TYPES[k].n, c:TYPES[k].c})),
    e: m.e + " الحركة " + TYPES[m.t].n + ": " + TYPES[m.t].d })), 2);
}


/* =====================================================
   الغرفة ٢: السرعة والزمن والمسافة (بدون قانون)
   ===================================================== */
const D = 100, T = 5;
const pDist = (a,b,hide) => [a,b].map(x => ({e:x.e,n:x.n, info: hide?"":`السرعة ${ar(x.v)} م/ث`, v:x.v, dur:D/x.v, res:`وصل بعد ${ar(r1(D/x.v))} ث`}));
const pTime = (a,b,hide) => [a,b].map(x => ({e:x.e,n:x.n, info: hide?"":`السرعة ${ar(x.v)} م/ث`, v:x.v, dur:T, res: hide?"":`قطع ${ar(x.v*T)} م`}));
const pGivenT = (a,b) => [a,b].map(x => ({e:x.e,n:x.n, info:`الزمن ${ar(x.t)} ث`, v:D/x.t, dur:x.t, res:`وصل بعد ${ar(x.t)} ث`}));
const pGivenD = (a,b) => [a,b].map(x => ({e:x.e,n:x.n, info:`المسافة ${ar(x.d)} م`, v:x.d/T, dur:T, res:`قطع ${ar(x.d)} م`}));
const twoOpts = (lanes, third) => [{k:"a",l:lanes[0].n},{k:"b",l:lanes[1].n},{k:"eq",l:third}];

const EX = {
  dist:"عندما تكون المسافة نفسها: كلما زادت السرعة قلّ الزمن اللازم لقطعها.",
  time:"عندما يكون الزمن نفسه: كلما زادت السرعة زادت المسافة المقطوعة.",
  givT:"قطعا نفس المسافة؛ فالذي احتاج زمناً أقل هو الأسرع.",
  givD:"تحركا نفس الزمن؛ فالذي قطع مسافة أكبر هو الأسرع."
};
function raceQ(cat, q, lanes, ansK, third, e, o={}){
  return {cat, race:true, lanes, raceOpt:o, q, ans:ansK, e, opts:twoOpts(lanes, third), s:raceSVG(lanes,o)};
}
const SPEED_POOL = () => [
  // نفس المسافة: من يصل أولاً؟
  raceQ("dist","سباق ١٠٠ متر: من يصل إلى النهاية أولاً؟", pDist({e:"🐆",n:"الفهد",v:30},{e:"🐎",n:"الحصان",v:18}), "a","يصلان معاً", EX.dist, {finish:true}),
  raceQ("dist","سباق ١٠٠ متر: من يصل إلى النهاية أولاً؟", pDist({e:"🐢",n:"السلحفاة",v:3},{e:"🐇",n:"الأرنب",v:12}), "b","يصلان معاً", EX.dist, {finish:true}),
  raceQ("dist","سباق ١٠٠ متر: من تحتاج زمناً أقل؟", pDist({e:"🚲",n:"الدراجة",v:8},{e:"🚗",n:"السيارة",v:25}), "b","تحتاجان نفس الزمن", EX.dist, {finish:true}),
  raceQ("dist","ريم مشت إلى المدرسة، وسارة ركبت الحافلة من نفس الحي. من تصل أولاً؟", pDist({e:"🚶",n:"ريم (مشياً)",v:2},{e:"🚌",n:"سارة (بالحافلة)",v:12},true), "b","تصلان معاً", "الحافلة أسرع من المشي، وبما أن المسافة نفسها فإن سارة تحتاج زمناً أقل.", {finish:true}),
  // نفس الزمن: من يقطع مسافة أكبر؟
  raceQ("time","تحركا معاً لمدة ٥ ثوانٍ. من قطع مسافة أكبر؟", pTime({e:"🚲",n:"الدراجة",v:6},{e:"🚌",n:"الحافلة",v:20}), "b","قطعا نفس المسافة", EX.time),
  raceQ("time","انطلقا معاً لمدة ٥ ثوانٍ. من قطع مسافة أكبر؟", pTime({e:"🐎",n:"الحصان",v:16},{e:"🐄",n:"البقرة",v:4}), "a","قطعا نفس المسافة", EX.time),
  raceQ("time","سيارة سريعة وسيارة بطيئة تحركتا نفس الزمن. أيهما قطعت مسافة أكبر؟", pTime({e:"🚙",n:"البطيئة",v:6},{e:"🏎️",n:"السريعة",v:24},true), "b","قطعتا نفس المسافة", EX.time),
  {cat:"time", race:true, raceOpt:{unit:"د", whole:true}, q:"تمشي ريم بنفس السرعة كل يوم. يوم السبت مشت ١٠ دقائق، ويوم الأحد مشت ٢٠ دقيقة. في أي يوم قطعت مسافة أكبر؟",
   lanes:[{e:"🚶",n:"السبت",info:"١٠ دقائق",v:1,dur:10,res:""},{e:"🚶",n:"الأحد",info:"٢٠ دقيقة",v:1,dur:20,res:""}],
   ans:"b", opts:[{k:"a",l:"السبت"},{k:"b",l:"الأحد"},{k:"eq",l:"نفس المسافة"}], e:"عندما تبقى السرعة نفسها: كلما زاد الزمن زادت المسافة المقطوعة."},
  // زمن معطى: من الأسرع؟
  raceQ("givT","قطعت سلمى وهدى ١٠٠ متر جرياً. من الأسرع؟", pGivenT({e:"🏃",n:"سلمى",t:15},{e:"🏃",n:"هدى",t:20}), "a","لهما نفس السرعة", EX.givT, {finish:true}),
  raceQ("givT","قطعت سيارتان نفس المسافة. أيهما الأسرع؟", pGivenT({e:"🚗",n:"الحمراء",t:12},{e:"🚙",n:"الزرقاء",t:8}), "b","لهما نفس السرعة", EX.givT, {finish:true}),
  // مسافة معطاة: من الأسرع؟
  raceQ("givD","خلال ٥ ثوانٍ قطع الكلب ٦٠ م والقطة ٤٠ م. من الأسرع؟", pGivenD({e:"🐕",n:"الكلب",d:60},{e:"🐈",n:"القطة",d:40}), "a","لهما نفس السرعة", EX.givD),
  raceQ("givD","خلال نفس الزمن قطع رامي بدراجته ٥٠ م وسامي ٩٠ م. من الأسرع؟", pGivenD({e:"🚲",n:"رامي",d:50},{e:"🚲",n:"سامي",d:90}), "b","لهما نفس السرعة", EX.givD),
  // استنتاج
  ...[
    ["زادت السرعة، وبقيت المسافة نفسها. فإن الزمن اللازم…","يقل","dist"],
    ["قلّت السرعة، وبقيت المسافة نفسها. فإن الزمن اللازم…","يزيد","dist"],
    ["زادت السرعة، وبقي الزمن نفسه. فإن المسافة المقطوعة…","تزيد","time"],
    ["قلّت السرعة، وبقي الزمن نفسه. فإن المسافة المقطوعة…","تقل","time"]
  ].map(([q,a,ex]) => {
    const fem = a.startsWith("ت"), o = fem ? ["تزيد","تقل","لا تتغير"] : ["يزيد","يقل","لا يتغير"];
    return {cat:"conc", q, ans:a, e:EX[ex], opts:o.map(x=>({k:x,l:x})), s:concSVG(q)};
  })
];
function concSVG(q){
  const up = q.startsWith("زادت");
  const what = q.includes("الزمن اللازم") ? "⏱️ الزمن" : "📏 المسافة";
  const fixed = q.includes("الزمن اللازم") ? "📏 المسافة ثابتة" : "⏱️ الزمن ثابت";
  return svg(`${sky("#fff4d6")}
  <rect x="172" y="40" width="130" height="120" rx="18" fill="#2f80ed"/><text x="237" y="82" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">🚗 السرعة</text>
  <text x="237" y="135" text-anchor="middle" font-size="46" font-weight="800" fill="#ffc83d">${up?"⬆":"⬇"}</text>
  <rect x="18" y="40" width="130" height="120" rx="18" fill="#e84393"/><text x="83" y="82" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">${what}</text>
  <text x="83" y="138" text-anchor="middle" font-size="50" font-weight="800" fill="#fff">؟</text>
  <text x="160" y="188" text-anchor="middle" font-size="15" font-weight="700" fill="#14213d">${fixed}</text>`);
}
function speedQuestions(){ return pick(SPEED_POOL(), 2); }

/* =====================================================
   الغرفة ٣: قانون السرعة (مقفلة حالياً)
   ===================================================== */
function initTriangle(){
  const LAWS = {d:"المسافة = متوسط السرعة × الزمن", v:"متوسط السرعة = المسافة ÷ الزمن", t:"الزمن = المسافة ÷ متوسط السرعة"};
  const NAMES = {d:"المسافة", v:"متوسط السرعة", t:"الزمن"};
  const box = $("nExtra");
  box.querySelectorAll(".tri polygon").forEach(pg => pg.onclick = () => {
    const k = pg.dataset.k;
    box.querySelectorAll(".tri polygon").forEach(x => x.style.opacity = x === pg ? ".35" : "1");
    box.querySelectorAll(".tri text[data-t]").forEach(x => { const on = x.dataset.t === k;
      x.textContent = on ? "؟" : NAMES[x.dataset.t]; x.setAttribute("fill", on ? "#14213d" : "#fff"); x.setAttribute("font-size", on ? "36" : (x.dataset.t==="v" ? "16" : "18")); });
    $("lawTxt").textContent = LAWS[k];
  });
}
function lawQuestions(){
  const out = [], kinds = shuffle(["v","v","v","v","d","d","d","t","t","t"]);
  const who = [["🚗","سيارة"],["🚲","دراجة"],["🏃","عدّاءة"],["🚌","حافلة"],["🐎","حصان"]];
  for (const k of kinds){
    const v = rnd([2,3,4,5,6,8,10,12,15,20]), t = rnd([2,4,5,10]), d = v*t;
    const [e,n] = rnd(who);
    let q, ans, unit, wrong;
    if (k==="v"){ q=`قطعت ${n} مسافة ${ar(d)} م في ${ar(t)} ث. كم متوسط سرعتها؟`; ans=v; unit="م/ث"; wrong=[d*t, d+t, d-t]; }
    if (k==="d"){ q=`تتحرك ${n} بمتوسط سرعة ${ar(v)} م/ث لمدة ${ar(t)} ث. كم المسافة التي تقطعها؟`; ans=d; unit="م"; wrong=[v+t, d+v, Math.round(v/t)||1]; }
    if (k==="t"){ q=`تتحرك ${n} بمتوسط سرعة ${ar(v)} م/ث. كم ثانية تحتاج لتقطع ${ar(d)} م؟`; ans=t; unit="ث"; wrong=[d*v, d+v, d-v]; }
    const set = [...new Set([ans, ...wrong.filter(x=>x>0&&x!==ans)])];
    let add = 1; while (set.length < 4){ if (!set.includes(ans+add)) set.push(ans+add); add++; }
    const law = k==="v" ? "متوسط السرعة = المسافة ÷ الزمن" : k==="d" ? "المسافة = متوسط السرعة × الزمن" : "الزمن = المسافة ÷ متوسط السرعة";
    out.push({ q, ans:String(ans), opts: shuffle(set.slice(0,4)).map(x=>({k:String(x), l:`${ar(x)} ${unit}`})),
      e:`${law}، والإجابة ${ar(ans)} ${unit}.`,
      s: svg(`${sky("#e9f3ff")}<rect y="120" width="320" height="50" fill="#8b98ab"/><path d="M0 145H320" stroke="#fff" stroke-dasharray="12 10"/>
        <text x="250" y="140" font-size="36">${e}</text><path d="M240 100H60" stroke="#14213d" stroke-width="3"/><path d="M60 100l12-7v14z" fill="#14213d"/>
        <text x="150" y="88" text-anchor="middle" font-size="18" font-weight="800" fill="#14213d">${k==="d"?"المسافة = ؟":`المسافة ${ar(d)} م`}</text>
        <text x="80" y="40" text-anchor="middle" font-size="18" font-weight="800" fill="#e84393">⏱️ ${k==="t"?"؟":ar(t)+" ث"}</text>
        <text x="240" y="40" text-anchor="middle" font-size="18" font-weight="800" fill="#2f80ed">🚀 ${k==="v"?"؟":ar(v)+" م/ث"}</text>`)});
  }
  return out;
}


/* =====================================================
   الغرفة ٤: القوة (المقدار، الاتجاه، نقطة التأثير، سحب ودفع)
   ===================================================== */
const NT = n => `${ar(n)} نيوتن`;
const DIRV = {r:[1,0], l:[-1,0], u:[0,-1], d:[0,1]};
const DIRN = {r:"اليمين", l:"اليسار", u:"الأعلى", d:"الأسفل"};
// سهم القوة: يبدأ من نقطة التأثير (x,y) باتجاه dir، وعليه مقدار القوة
function arrow(x, y, dir, F, col="#e5484d", len=62){
  const [dx,dy] = DIRV[dir], x2 = x+dx*len, y2 = y+dy*len, bx = x2-dx*13, by = y2-dy*13, px = -dy*8, py = dx*8;
  const lx = dx ? (x+x2)/2 : x+24, ly = dx ? y-10 : (y+y2)/2+5;
  return `<g><path d="M${x} ${y}L${bx} ${by}" stroke="${col}" stroke-width="5" stroke-linecap="round"/>
  <path d="M${x2} ${y2}L${bx+px} ${by+py}L${bx-px} ${by-py}Z" fill="${col}"/><circle cx="${x}" cy="${y}" r="5" fill="#14213d"/>
  ${F ? `<text x="${lx}" y="${ly}" text-anchor="middle" font-size="13" font-weight="800" fill="${col}" direction="rtl" paint-order="stroke" stroke="#fff" stroke-width="3">${NT(F)}</text>` : ""}</g>`;
}
// صندوق تؤثر فيه قوة سحب (حبل) أو دفع (يد)
function forceBox(cx, fy, F, dir, kind, col="#f2c46d", id=""){
  const w = 52, h = 46, x = cx-w/2, y = fy-h, s = dir==="r" ? 1 : -1;
  if (!F) return `<g ${id?`id="${id}"`:""}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${col}" stroke="#a5762b" stroke-width="2"/><path d="M${x} ${y+h/2}H${x+w}" stroke="#a5762b"/></g>`;
  let extra = "", ax, ay = fy-h/2;
  if (kind === "pull"){ const sx = cx+s*w/2; ax = sx;
    extra = `<path d="M${sx} ${fy-12}H${sx+s*58}" stroke="#8a5a2b" stroke-width="4"/><text x="${sx+s*68}" y="${fy-2}" text-anchor="middle" font-size="24">✊</text>`;
  } else { const sx = cx-s*w/2; ax = sx;
    extra = `<text x="${sx-s*16}" y="${fy-10}" text-anchor="middle" font-size="26">✋</text>`; }
  return `<g ${id?`id="${id}"`:""} style="transition:transform 1.4s cubic-bezier(.3,.7,.3,1)">${extra}
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${col}" stroke="#a5762b" stroke-width="2"/><path d="M${x} ${y+h/2}H${x+w}" stroke="#a5762b"/>
  ${arrow(ax, kind==="pull" ? fy-34 : y, dir, F)}</g>`;
}
const floor = (y=160) => `<rect y="${y}" width="320" height="${200-y}" fill="#c9a77c"/>${Array.from({length:14},(_,i)=>`<path d="M${i*24} ${y}v8" stroke="#a5865d"/>`).join("")}`;
const move = (box, id, dx, dy=0) => { const g = box.querySelector("#"+id); if (g) g.style.transform = `translate(${dx}px,${dy}px)`; };

// الباب من الأعلى: مفصّلة عند اليسار، ونقاط مرقّمة على الباب
function doorSVG(pts, chosen, F){
  return svg(`${sky("#eef3fa")}<rect x="0" y="146" width="58" height="12" fill="#9aa9bd"/><rect x="264" y="146" width="56" height="12" fill="#9aa9bd"/>
  <path d="M58 150A206 206 0 0 1 264 150" fill="none" stroke="#c9d5e6" stroke-dasharray="5 6"/>
  <g id="door" style="transform-box:view-box;transform-origin:60px 152px;transition:transform 1.6s cubic-bezier(.3,.7,.3,1)">
   <rect x="60" y="146" width="202" height="12" rx="3" fill="#b36b2c"/><circle cx="248" cy="152" r="4" fill="#ffc83d"/>
   ${pts.map(p => `<circle cx="${p.x}" cy="152" r="11" fill="${p.n===chosen?"#e5484d":"#fff"}" stroke="#14213d" stroke-width="2"/><text x="${p.x}" y="157" text-anchor="middle" font-size="13" font-weight="800" fill="${p.n===chosen?"#fff":"#14213d"}">${p.n}</text>`).join("")}
   ${chosen ? arrow(pts.find(p=>p.n===chosen).x, 140, "u", F, "#e5484d", 56) : ""}
  </g>
  <circle cx="60" cy="152" r="7" fill="#14213d"/><text x="60" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#14213d">المفصّلة</text>
  <text x="160" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#5b6b82">منظر الباب من الأعلى</text>`);
}

const PP = {push:"دفع", pull:"سحب"};
const PPE = {push:"الدفع: قوة تُبعد الجسم عن مصدر القوة.", pull:"السحب: قوة تقرّب الجسم نحو مصدر القوة."};
const ppOpts = () => [{k:"pull",l:"سحب",c:"#2f80ed"},{k:"push",l:"دفع",c:"#e84393"}];
const PP_POOL = [
  {k:"push", q:"الولد يحرّك عربة التسوّق إلى الأمام. ما نوع القوة؟", s:svg(`${sky("#e9f3ff")}${floor(168)}
   <g>${A("translate","-40 0;150 0",3.2)}<g transform="translate(40 0)"><rect x="40" y="110" width="70" height="40" fill="none" stroke="#2f80ed" stroke-width="4"/><path d="M45 120h60M45 135h60M60 110v40M80 110v40M100 110v40" stroke="#2f80ed" stroke-width="1.5"/>
   <path d="M40 110L22 96" stroke="#2f80ed" stroke-width="4"/><circle cx="52" cy="160" r="7" fill="#333"/><circle cx="100" cy="160" r="7" fill="#333"/>
   <circle cx="2" cy="88" r="10" fill="#f1c27d"/><path d="M2 98v38M2 136l-10 30M2 136l10 30M2 108l20 -10" stroke="#14213d" stroke-width="4" stroke-linecap="round"/></g></g>`)},
  {k:"pull", q:"البنت تفتح الدرج لتأخذ كتاباً. ما نوع القوة؟", s:svg(`${sky("#fff4d6")}${floor(178)}
   <rect x="60" y="60" width="130" height="118" fill="#b36b2c"/><rect x="66" y="66" width="118" height="50" fill="#8a4f1e"/>
   <g>${A("translate","0 0;70 0;70 0;0 0",3,'keyTimes="0;.45;.75;1"')}<rect x="66" y="122" width="118" height="50" fill="#d08a44" stroke="#8a4f1e" stroke-width="2"/><rect x="180" y="140" width="12" height="12" rx="3" fill="#ffc83d"/><text x="200" y="156" font-size="26">✊</text></g>`)},
  {k:"push", q:"اللاعبة تركل الكرة. ما نوع القوة التي أثّرت في الكرة؟", s:svg(`${sky()}<rect y="170" width="320" height="30" fill="#6fbf5a"/>
   <g>${A("rotate","40 80 110;-35 80 110;-35 80 110;40 80 110",2,'keyTimes="0;.25;.9;1"')}<path d="M80 110L95 165" stroke="#14213d" stroke-width="8" stroke-linecap="round"/><ellipse cx="102" cy="166" rx="12" ry="6" fill="#e5484d"/></g>
   <circle cx="80" cy="60" r="12" fill="#f1c27d"/><path d="M80 72v40M80 80l-18 18M80 80l16 16M80 112l-14 54" stroke="#14213d" stroke-width="6" stroke-linecap="round"/>
   <g>${A("translate","0 0;0 0;180 -40;180 -40",2,'keyTimes="0;.25;.7;1"')}<text x="112" y="172" font-size="26">⚽</text></g>`)},
  {k:"pull", q:"المغناطيس يجذب المسمار نحوه. ما نوع القوة؟", s:svg(`${sky("#f4f6fb")}<text x="230" y="118" font-size="56">🧲</text>
   <g>${A("translate","0 0;130 0;130 0",2.2,'keyTimes="0;.6;1"')}<rect x="50" y="94" width="70" height="8" fill="#7a7f87"/><rect x="44" y="88" width="8" height="20" rx="2" fill="#7a7f87"/></g>`)},
  {k:"pull", q:"الرجل يرفع الدلو من البئر بالحبل. ما نوع القوة؟", s:svg(`${sky()}<rect y="170" width="320" height="30" fill="#c9a77c"/><rect x="120" y="120" width="90" height="50" fill="#9aa9bd"/><rect x="128" y="110" width="74" height="12" fill="#7b8aa0"/>
   <path d="M120 40H210M130 40V120M200 40V120" stroke="#8a5a2b" stroke-width="6"/>
   <g>${A("translate","0 0;0 -60;0 -60;0 0",3,'keyTimes="0;.6;.85;1"')}<path d="M165 40V120" stroke="#5a3a1a" stroke-width="2"/><text x="152" y="140" font-size="28">🪣</text></g>
   <text x="232" y="78" font-size="28">✊</text>`)},
  {k:"push", q:"الإصبع يضغط على زر المصعد. ما نوع القوة؟", s:svg(`${sky("#e6eef8")}<rect x="150" y="40" width="110" height="140" rx="10" fill="#9aa9bd"/>
   <circle cx="205" cy="90" r="18" fill="#ffc83d" stroke="#d9a21c" stroke-width="4"/><text x="205" y="97" text-anchor="middle" font-size="18" font-weight="800">▲</text><circle cx="205" cy="140" r="18" fill="#eef3fa" stroke="#7b8aa0" stroke-width="4"/>
   <g>${A("translate","0 0;46 0;46 0;0 0",2,'keyTimes="0;.4;.7;1"')}<rect x="60" y="80" width="80" height="20" rx="10" fill="#f1c27d" stroke="#c99a5a" stroke-width="2"/><rect x="20" y="74" width="50" height="32" rx="12" fill="#f1c27d"/></g>`)}
];

function ppQuestions(){ return PP_POOL.map(p => ({cat:"pp", q:p.q, s:p.s, ans:p.k, opts:ppOpts(), e:PPE[p.k]})); }

function magQuestion(){
  let a = rnd([10,20,30,40,50,60]), b = rnd([10,20,30,40,50,60].filter(x=>x!==a));
  const big = a > b ? "a" : "b", ask = rnd(["mag","far"]);
  return {cat:"mag", q: ask==="mag" ? "أي القوتين مقدارها أكبر؟" : "أثّرت قوة دفع في كل صندوق. أي صندوق سيتحرك مسافة أكبر؟",
    s: svg(`${sky("#eef3fa")}<rect y="92" width="320" height="8" fill="#c9a77c"/>${floor(176)}
      ${forceBox(110, 92, a, "r", "push", "#f6a0a0", "mgA")}
      ${forceBox(110, 176, b, "r", "push", "#9cc8ff", "mgB")}`),
    ans: big, opts:[{k:"a",l:"الأحمر",c:"#e5484d"},{k:"b",l:"الأزرق",c:"#2f80ed"},{k:"eq",l:"متساويان",c:"#14a99a"}],
    e: `مقدار القوة هو الرقم المكتوب على السهم: ${NT(Math.max(a,b))} أكبر من ${NT(Math.min(a,b))}، وكلما زاد مقدار القوة زادت حركة الجسم.`,
    after: box => { move(box,"mgA",a*2); move(box,"mgB",b*2); }};
}
function dirQuestion(){
  const dir = rnd(["r","l","u","d"]), F = rnd([20,30,40,50]);
  return {cat:"dir", q:"أثّرت قوة في الكرة كما في الشكل. في أي اتجاه ستتحرك الكرة؟",
    s: svg(`${sky("#e9f6e5")}<g id="ball" style="transition:transform 1.4s cubic-bezier(.3,.7,.3,1)"><circle cx="160" cy="100" r="22" fill="#2f80ed" stroke="#1b5fb5" stroke-width="3"/>
      <path d="M142 92q18 10 36 0M142 108q18-10 36 0" stroke="#fff" stroke-width="2" fill="none"/>${arrow(160+DIRV[dir][0]*22, 100+DIRV[dir][1]*22, dir, F, "#e5484d", 56)}</g>`),
    ans: dir, opts: ["r","l","u","d"].map((k,i)=>({k, l:`نحو ${DIRN[k]}`, c:PAL[i]})),
    e: `الجسم يتحرك باتجاه القوة المؤثرة فيه، ورأس السهم يدل على الاتجاه: نحو ${DIRN[dir]}.`,
    after: box => move(box, "ball", DIRV[dir][0]*80, DIRV[dir][1]*55) };
}
function ptQuestion(){
  const nums = shuffle(["١","٢","٣"]);
  const P = [{x:134,y:112,dir:"l"},{x:160,y:86,dir:"u"},{x:186,y:112,dir:"r"}].map((p,i)=>({...p,n:nums[i]}));
  const c = rnd(P), F = rnd([20,30,40]);
  return {cat:"pt", q:"أثّرت قوة سحب في الصندوق. ما رقم نقطة تأثير القوة؟",
    s: svg(`${sky("#fff4d6")}${floor(160)}<g id="pb" style="transition:transform 1.4s cubic-bezier(.3,.7,.3,1)"><rect x="134" y="86" width="52" height="74" rx="5" fill="#f2c46d" stroke="#a5762b" stroke-width="2"/>
      ${P.map(p=>`<circle cx="${p.x}" cy="${p.y}" r="11" fill="#fff" stroke="#14213d" stroke-width="2"/><text x="${p.x}" y="${p.y+5}" text-anchor="middle" font-size="13" font-weight="800">${p.n}</text>`).join("")}
      ${arrow(c.x + DIRV[c.dir][0]*11, c.y + DIRV[c.dir][1]*11, c.dir, F, "#e5484d", 52)}</g>`),
    ans: c.n, opts: ["١","٢","٣"].map((n,i)=>({k:n, l:`النقطة ${n}`, c:PAL[i]})),
    e: `نقطة التأثير هي النقطة التي تؤثر فيها القوة في الجسم، وتكون عند بداية السهم: النقطة ${c.n}.`,
    after: box => move(box, "pb", DIRV[c.dir][0]*70, c.dir==="u" ? -30 : 0) };
}
function doorQuestion(){
  const nums = shuffle(["١","٢","٣"]), P = [{x:92},{x:160},{x:236}].map((p,i)=>({...p,n:nums[i]}));
  const far = P[2].n;
  return {cat:"pt", q:"بنفس مقدار القوة، عند أي نقطة يكون فتح الباب أسهل؟", s: doorSVG(P, null),
    ans: far, opts: ["١","٢","٣"].map((n,i)=>({k:n, l:`النقطة ${n}`, c:PAL[i]})),
    e: `كلما كانت نقطة التأثير أبعد عن المفصّلة كان فتح الباب أسهل، لذلك يوضع المقبض بعيداً عن المفصّلة.`,
    after: box => { const d = box.querySelector("#door"); if (d) d.style.transform = "rotate(-75deg)"; } };
}
// كلما زاد مقدار القوة زادت سرعة حركة الجسم
function fastQuestion(){
  const a = rnd([10,20,30,40,50,60]), b = rnd([10,20,30,40,50,60].filter(x=>x!==a));
  return {cat:"fast", q:"دُفع الصندوقان المتماثلان في نفس اللحظة. أي صندوق سيتحرك بسرعة أكبر؟",
    s: svg(`${sky("#eef3fa")}<rect y="92" width="320" height="8" fill="#c9a77c"/>${floor(176)}
      ${forceBox(110, 92, a, "r", "push", "#f6a0a0", "spA")}
      ${forceBox(110, 176, b, "r", "push", "#9cc8ff", "spB")}`),
    ans: a > b ? "a" : "b", opts:[{k:"a",l:"الأحمر",c:"#e5484d"},{k:"b",l:"الأزرق",c:"#2f80ed"},{k:"eq",l:"بنفس السرعة",c:"#14a99a"}],
    e: `كلما زاد مقدار القوة المؤثرة في الجسم زادت سرعة حركته: ${NT(Math.max(a,b))} أكبر من ${NT(Math.min(a,b))}.`,
    after: box => { move(box,"spA",a*2.4); move(box,"spB",b*2.4); }};
}
function fastConcept(){
  const up = Math.random() < .5;
  return {cat:"fast", q: up ? "كلما زاد مقدار القوة المؤثرة في الجسم، فإن سرعة حركته…" : "كلما قلّ مقدار القوة المؤثرة في الجسم، فإن سرعة حركته…",
    s: svg(`${sky("#fff4d6")}<rect x="172" y="40" width="130" height="120" rx="18" fill="#8e5bd6"/><text x="237" y="82" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">💪 مقدار القوة</text>
      <text x="237" y="135" text-anchor="middle" font-size="46" font-weight="800" fill="#ffc83d">${up?"⬆":"⬇"}</text>
      <rect x="18" y="40" width="130" height="120" rx="18" fill="#e84393"/><text x="83" y="82" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">🚀 السرعة</text>
      <text x="83" y="138" text-anchor="middle" font-size="50" font-weight="800" fill="#fff">؟</text>`),
    ans: up ? "تزيد" : "تقل", opts: ["تزيد","تقل","لا تتغير"].map((x,i)=>({k:x,l:x,c:PAL[i]})),
    e: "كلما زاد مقدار القوة المؤثرة في الجسم زادت سرعة حركته، وكلما قلّ مقدارها قلّت سرعته."};
}
// قاعدة: الجسم الساكن يبقى ساكناً ما لم تؤثر فيه قوة تغيّر من حالته الحركية
const RULE = "الجسم الساكن يبقى ساكناً ما لم تؤثر فيه قوة تغيّر من حالته الحركية.";
const restBall = () => `${sky("#e9f6e5")}<rect y="150" width="320" height="50" fill="#6fbf5a"/><g id="rb" style="transition:transform 1.4s cubic-bezier(.3,.7,.3,1)"><circle cx="160" cy="128" r="22" fill="#2f80ed" stroke="#1b5fb5" stroke-width="3"/><path d="M142 120q18 10 36 0M142 136q18-10 36 0" stroke="#fff" stroke-width="2" fill="none"/></g>`;
const restBook = (withHand) => `${sky("#fff4d6")}<rect x="40" y="120" width="240" height="12" fill="#8a5a2b"/><rect x="58" y="132" width="10" height="60" fill="#8a5a2b"/><rect x="252" y="132" width="10" height="60" fill="#8a5a2b"/>
  <g id="bk" style="transition:transform 1.4s cubic-bezier(.3,.7,.3,1)"><rect x="130" y="98" width="60" height="22" rx="3" fill="#e84393"/><rect x="134" y="102" width="52" height="4" fill="#fff" opacity=".6"/>${withHand?`<text x="92" y="118" font-size="26">✋</text>${arrow(130,104,"r",15,"#14213d",0)}`:""}</g>`;
const REST_POOL = [
  () => ({cat:"rest", q:"كرة ساكنة على الأرض، ولم تؤثر فيها أي قوة. ماذا سيحدث لها؟", s: svg(restBall()+`<text x="160" y="40" text-anchor="middle" font-size="15" font-weight="700" fill="#5b6b82">لا توجد أي قوة 🚫</text>`),
    ans:"stay", opts:[{k:"stay",l:"تبقى ساكنة"},{k:"go",l:"تتحرك وحدها"},{k:"slow",l:"تتحرك ثم تتوقف"}].map((o,i)=>({...o,c:PAL[i]})), e: RULE}),
  () => ({cat:"rest", q:"كتاب ساكن على الطاولة. متى يمكن أن يتحرك؟", s: svg(restBook(false)),
    ans:"force", opts:[{k:"force",l:"عندما تؤثر فيه قوة"},{k:"time",l:"وحده بعد مدة"},{k:"never",l:"لا يتحرك أبداً"}].map((o,i)=>({...o,c:PAL[i]})), e: RULE,
    after: box => { box.querySelector("svg").insertAdjacentHTML("beforeend", `<text x="70" y="100" font-size="26">✋</text>`); setTimeout(()=>move(box,"bk",80),300); }}),
  () => ({cat:"rest", q:"لماذا بقيت الكرة ساكنة في مكانها؟", s: svg(restBall()+`<text x="160" y="40" text-anchor="middle" font-size="15" font-weight="700" fill="#5b6b82">الكرة في مكانها منذ الصباح ⏰</text>`),
    ans:"noforce", opts:[{k:"noforce",l:"لأنه لم تؤثر فيها قوة"},{k:"light",l:"لأنها خفيفة"},{k:"round",l:"لأنها كروية"}].map((o,i)=>({...o,c:PAL[i]})), e: RULE}),
  () => ({cat:"rest", q:"كرة ساكنة. ماذا يلزم لتغيير حالتها الحركية (لتتحرك)؟", s: svg(restBall()),
    ans:"force", opts:[{k:"force",l:"أن تؤثر فيها قوة"},{k:"wait",l:"أن ننتظر قليلاً"},{k:"look",l:"أن ننظر إليها"}].map((o,i)=>({...o,c:PAL[i]})), e: RULE + " فالقوة هي التي تغيّر الحالة الحركية للجسم.",
    after: box => move(box,"rb",90) })
];
function pickQuestion(){
  const F = rnd([10,20,30,40,50,60]), dir = rnd(["r","l"]), kind = rnd(["push","pull"]);
  const D = d => `نحو ${DIRN[d]}`, other = {r:"l", l:"r"}, oK = {push:"pull", pull:"push"};
  const txt = (k,f,d) => `${PP[k]} ${NT(f)} ${D(d)}`;
  const right = txt(kind,F,dir);
  const wrong = [txt(oK[kind],F,dir), txt(kind,F,other[dir]), txt(kind, F===10?20:F-10, dir)];
  return {cat:"pick", q:"أي وصف يناسب القوة المؤثرة في الصندوق؟",
    s: svg(`${sky("#eef3fa")}${floor(150)}${forceBox(160, 150, F, dir, kind, "#f2c46d", "kb")}`),
    ans: right, opts: shuffle([right, ...wrong]).map((t,i)=>({k:t, l:t, c:PAL[i]})),
    e: `انظري إلى العناصر الثلاثة: النوع (${kind==="pull"?"حبل يسحب":"يد تدفع"})، والمقدار (${NT(F)})، والاتجاه (${D(dir)}).`,
    after: box => move(box, "kb", (dir==="r"?1:-1)*F*1.4) };
}
function tugQuestion(){
  const a = rnd([150,200,250,300]), b = rnd([150,200,250,300]);
  const ans = a > b ? "red" : b > a ? "blue" : "none";
  const fig = (x, col, s) => [0,1,2].map(i => { const px = x + s*i*26; return `<circle cx="${px}" cy="104" r="9" fill="#f1c27d"/><path d="M${px} 113v26M${px} 139l${-s*8} 22M${px} 139l${s*6} 22M${px} 120l${-s*14} 6" stroke="${col}" stroke-width="6" stroke-linecap="round"/>`; }).join("");
  return {cat:"tug", q:"🧠 سؤال ذكاء: الفريقان يشدّان الحبل. إلى أين سيتحرك الحبل؟",
    s: svg(`${sky()}<rect y="162" width="320" height="38" fill="#6fbf5a"/><path d="M160 150V190" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/>
      <g id="rope" style="transition:transform 1.8s cubic-bezier(.3,.7,.3,1)"><path d="M30 126H290" stroke="#8a5a2b" stroke-width="5"/><path d="M160 126v18" stroke="#ffc83d" stroke-width="6"/>
      ${fig(250, "#e5484d", 1)}${fig(70, "#2f80ed", -1)}</g>
      ${arrow(232, 58, "r", a, "#e5484d", 60)}${arrow(88, 58, "l", b, "#2f80ed", 60)}
      <text x="270" y="30" text-anchor="middle" font-size="14" font-weight="800" fill="#e5484d">الفريق الأحمر</text><text x="50" y="30" text-anchor="middle" font-size="14" font-weight="800" fill="#2f80ed">الفريق الأزرق</text>`),
    ans, opts:[{k:"red",l:"نحو الفريق الأحمر",c:"#e5484d"},{k:"blue",l:"نحو الفريق الأزرق",c:"#2f80ed"},{k:"none",l:"لن يتحرك",c:"#14a99a"}],
    e: ans==="none" ? `القوتان متساويتان في المقدار (${NT(a)}) ومتعاكستان في الاتجاه، لذلك لا يتحرك الحبل.` : `يتحرك الحبل باتجاه القوة الأكبر: ${NT(Math.max(a,b))} أكبر من ${NT(Math.min(a,b))}.`,
    after: box => move(box, "rope", ans==="red" ? 45 : ans==="blue" ? -45 : 0) };
}
function forceQuestions(){
  const pp = shuffle(ppQuestions()).slice(0,2);
  const rest = shuffle(REST_POOL).slice(0,2).map(f => f());
  const nine = shuffle([...pp, magQuestion(), rnd([fastQuestion, fastConcept])(), dirQuestion(), ptQuestion(), pickQuestion(), ...rest]);
  return [...nine, tugQuestion()];
}

/* ===== مختبر القوة ===== */
const FL = {dir:"r", kind:"push", pt:"far", runs1:0, runs2:0};
const DOOR_PTS = {near:{x:92,n:"١",ang:-12,l:"قرب المفصّلة",o:"قليلاً"}, mid:{x:160,n:"٢",ang:-35,l:"في المنتصف",o:"متوسطاً"}, far:{x:236,n:"٣",ang:-80,l:"عند المقبض",o:"كثيراً"}};
function fl1Draw(){
  const F = +$("f1F").value; $("f1Fv").textContent = NT(F);
  $("flab1").innerHTML = svg(`${sky("#eef3fa")}${floor(150)}${Array.from({length:13},(_,i)=>`<text x="${16+i*24}" y="176" text-anchor="middle" font-size="10" fill="#7a5a32">${ar(Math.abs(i-6))}</text>`).join("")}${forceBox(160, 150, F, FL.dir, FL.kind, "#f2c46d", "lb")}`);
  document.querySelectorAll("[data-fd]").forEach(b => b.classList.toggle("on", b.dataset.fd===FL.dir));
  document.querySelectorAll("[data-fk]").forEach(b => b.classList.toggle("on", b.dataset.fk===FL.kind));
  return F;
}
function initForceLab(){
  FL.runs1 = FL.runs2 = 0;
  $("f1log").classList.add("hide"); $("f1log").querySelector("tbody").innerHTML = "";
  $("f1c").classList.add("hide");
  fl1Draw();
  $("f1F").oninput = fl1Draw;
  document.querySelectorAll("[data-fd]").forEach(b => b.onclick = () => { FL.dir = b.dataset.fd; fl1Draw(); });
  document.querySelectorAll("[data-fk]").forEach(b => b.onclick = () => { FL.kind = b.dataset.fk; fl1Draw(); });
  $("f1go").onclick = () => {
    const F = fl1Draw(), tiles = F/10;
    requestAnimationFrame(() => requestAnimationFrame(() => move($("flab1"), "lb", (FL.dir==="r"?1:-1)*tiles*24)));
    const sp = F===0 ? "بقي ساكناً" : F<=20 ? `${ar(tiles)} مربع — بطيء 🐢` : F<=30 ? `${ar(tiles)} مربعات — متوسط` : `${ar(tiles)} مربعات — سريع 🚀`;
    addRow($("f1log").querySelector("tbody"), F===0 ? [NT(0), "—", "—", sp] : [NT(F), `نحو ${DIRN[FL.dir]}`, PP[FL.kind], sp]);
    $("f1log").classList.remove("hide");
    if (++FL.runs1 === 2) concBox($("f1c"), [
      {q:"استنتجي: كلما زاد مقدار القوة، فإن سرعة حركة الصندوق…", o:["تزيد","تقل","لا تتغير"], a:"تزيد", e:"كلما زاد مقدار القوة المؤثرة في الجسم زادت سرعة حركته."},
      {q:"استنتجي: الصندوق يتحرك دائماً…", o:["باتجاه القوة","عكس اتجاه القوة"], a:"باتجاه القوة", e:"الجسم يتحرك باتجاه القوة المؤثرة فيه."},
      {q:"استنتجي: عندما كان مقدار القوة ٠ نيوتن، الصندوق الساكن…", o:["بقي ساكناً","تحرك وحده"], a:"بقي ساكناً", e: RULE}]);
  };
}


/* ===== المختبر ===== */
const labLanes = (exp, va, vb) => [{e:"🚗",n:"الحمراء",c:"#e5484d",v:va},{e:"🚙",n:"الزرقاء",v:vb}].map(x => exp===1
  ? {e:x.e, n:x.n, info:`${ar(x.v)} م/ث`, v:x.v, dur:D/x.v, res:`${ar(r1(D/x.v))} ث`}
  : {e:x.e, n:x.n, info:`${ar(x.v)} م/ث`, v:x.v, dur:T, res:`${ar(x.v*T)} م`});
const LAB_CONC = {
  1:{q:"استنتجي: عندما تكون المسافة نفسها، كلما زادت السرعة فإن الزمن…", o:["يزيد","يقل","لا يتغير"], a:"يقل", e:EX.dist},
  2:{q:"استنتجي: عندما يكون الزمن نفسه، كلما زادت السرعة فإن المسافة…", o:["تزيد","تقل","لا تتغير"], a:"تزيد", e:EX.time}
};
const labRuns = {1:0, 2:0};
function labDraw(exp){
  const va = +$(`l${exp}a`).value, vb = +$(`l${exp}b`).value;
  $(`l${exp}av`).textContent = `${ar(va)} م/ث`; $(`l${exp}bv`).textContent = `${ar(vb)} م/ث`;
  const lanes = labLanes(exp, va, vb);
  $(`lab${exp}`).innerHTML = raceSVG(lanes, exp===1 ? {finish:true, maxD:D} : {maxD:25*T});
  return lanes;
}
function initLab(){
  [1,2].forEach(exp => {
    labRuns[exp] = 0;
    $(`l${exp}log`).classList.add("hide"); $(`l${exp}log`).querySelector("tbody").innerHTML = "";
    $(`l${exp}c`).classList.add("hide");
    labDraw(exp);
    $(`l${exp}a`).oninput = $(`l${exp}b`).oninput = () => labDraw(exp);
    $(`l${exp}go`).onclick = () => {
      const lanes = labDraw(exp);
      $(`l${exp}go`).disabled = true;
      runRace($(`lab${exp}`), lanes, {real: exp===1 ? 3.5 : 3}, () => {
        $(`l${exp}go`).disabled = false;
        const tr = document.createElement("tr");
        [`${ar(lanes[0].v)} م/ث`, lanes[0].res, `${ar(lanes[1].v)} م/ث`, lanes[1].res].forEach(c => { const td=document.createElement("td"); td.textContent=c; tr.appendChild(td); });
        $(`l${exp}log`).querySelector("tbody").appendChild(tr);
        $(`l${exp}log`).classList.remove("hide");
        if (++labRuns[exp] === 2) concBox($(`l${exp}c`), [LAB_CONC[exp]]);
      });
    };
  });
}

const ROOMS3 = [
  {id:"motion", icon:"🌀", name:"أشكال الحركة", col:"#2f80ed", locked:false,
   desc:"ستشاهدين ١٠ مشاهد متحركة. اختاري نوع الحركة الصحيح خلال ٢٠ ثانية. كل إجابة صحيحة = ١٠ نقاط، وكلما أسرعتِ حصلتِ على نقاط إضافية حتى ٥.",
   extra:`<div class="types"><div style="background:var(--tr)"><b>انتقالية</b>ينتقل الجسم كله من مكان إلى آخر</div><div style="background:var(--ci)"><b>دائرية</b>يتحرك الجسم في مسار دائري حول مركز خارجه</div><div style="background:var(--ro)"><b>دورانية</b>يدور الجسم حول محور يمر فيه نفسه</div><div style="background:var(--vi)"><b>اهتزازية</b>يتحرك ذهاباً وإياباً حول موضع سكونه</div></div>`,
   make: motionQuestions},
  {id:"speed", icon:"🚗", name:"السرعة والزمن والمسافة", col:"#e84393", locked:false, lab:{html: SPEED_LAB_HTML, init: initLab},
   desc:"أولاً جرّبي بنفسك في المختبر، ثم ادخلي السباق: ١٠ أسئلة، ٢٠ ثانية لكل سؤال. بعد كل إجابة شاهدي السباق لتتأكدي!",
   extra:"", make: speedQuestions},
  {id:"law", icon:"🧮", name:"قانون السرعة", col:"#14a99a", locked:false, time:40000,
   desc:"مسائل على قانون السرعة. ١٠ أسئلة، ٤٠ ثانية لكل سؤال. جهّزي ورقة وقلماً ✏️",
   extra:`<style>.tri{max-width:340px;margin:6px auto 0}.tri svg{width:100%;height:auto;display:block}.tri polygon{cursor:pointer;stroke:#fff;stroke-width:4}.tri text{pointer-events:none}
.law{text-align:center;font-weight:800;font-size:20px;background:var(--soft);border-radius:14px;padding:10px;margin:8px 0 14px;min-height:52px}</style>
<p style="margin:4px 0 0"><b>تذكّري القانون بالمثلث 🔺</b><br><span class="muted">اضغطي على الشيء الذي تريدين حسابه، وغطّيه بإصبعك!</span></p>
<div class="tri"><svg viewBox="0 0 300 220" direction="rtl" role="img" aria-label="مثلث المسافة ومتوسط السرعة والزمن">
<polygon data-k="d" points="150,8 80,110 220,110" fill="#f2a516"/>
<polygon data-k="v" points="150,110 220,110 292,212 150,212" fill="#2f80ed"/>
<polygon data-k="t" points="80,110 150,110 150,212 8,212" fill="#e84393"/>
<text data-t="d" x="150" y="80" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">المسافة</text>
<text data-t="v" x="198" y="170" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">متوسط السرعة</text>
<text data-t="t" x="102" y="170" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">الزمن</text>
<text x="150" y="172" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">×</text>
</svg></div>
<div class="law" id="lawTxt">👆 اضغطي على جزء من المثلث</div>`, onOpen: initTriangle, make: lawQuestions},
  {id:"force", icon:"💪", name:"القوة", col:"#8e5bd6", locked:false, lab:{html: FORCE_LAB_HTML, init: initForceLab}, time:30000,
   desc:"القوة إما سحب أو دفع، ولها مقدار (بالنيوتن) واتجاه ونقطة تأثير. جرّبي أولاً في المختبر، ثم ادخلي السباق: ١٠ أسئلة، ٣٠ ثانية لكل سؤال، وآخرها سؤال ذكاء 🧠",
   extra:`<div class="types"><div style="background:#8e5bd6"><b>عناصر القوة</b>المقدار (بالنيوتن)، الاتجاه، نقطة التأثير</div><div style="background:#e84393"><b>نوعا القوة</b>سحب ✊ أو دفع ✋</div><div style="background:#2f80ed"><b>المقدار والسرعة</b>كلما زاد مقدار القوة زادت سرعة الجسم</div><div style="background:#14a99a"><b>قاعدة</b>الجسم الساكن يبقى ساكناً ما لم تؤثر فيه قوة تغيّر حالته الحركية</div></div>`, make: forceQuestions}
];

registerUnit({ n:3, id:"u3", icon:"🚀", name:"الحركة والقوة", col:"#7b4fc4",
  desc:"الحركة، ومتوسط السرعة، والقوة وأثرها في الحركة.", rooms: ROOMS3 });
})();
