const CultureBook = (() => {
  const q = (id) => document.getElementById(id);
  let choice = -1,
    dim = 0,
    t = 0,
    mode = 0;
  const e = (x) => '<div class="en">' + x + "</div>",
    p = (x) => "<p>" + x + "</p>",
    card = (x) => '<div class="reading-note">' + x + "</div>",
    art = (k) => '<span class="art">' + pic(k) + "</span>";
  function readingButton(label, act, index = 0, cls = "") {
    return (
      '<button class="' +
      cls +
      '" data-reading="' +
      act +
      '" data-index="' +
      index +
      '">' +
      label +
      "</button>"
    );
  }
  const cities9 = [
    [
      "三门峡",
      "礼制与文明",
      "ding",
      "相传黄帝在荆山采铜铸鼎，鼎成之时乘龙而去。青铜鼎本是礼器，传说把铸造、祭礼与登天的想象连在一起。",
      "In the Jingshan legend, the Yellow Emperor casts a bronze ritual vessel and ascends on a dragon.",
    ],
    [
      "洛阳",
      "神话与智慧",
      "horse",
      "河洛传说讲黄河龙马负图、洛水神龟负书。后人用黑白点和方位讲述这些故事，把河流与知识的来历联系起来。",
      "In the Heluo tradition, a dragon horse and a sacred turtle carry patterns from two rivers.",
    ],
    [
      "郑州",
      "始祖与传承",
      "hetu",
      "在新郑，人们通过黄帝故里的祭祖活动追念共同的文化始祖。一代人向另一代人讲述黄帝的故事，也传下对中原文明的记忆。",
      "At Xinzheng, ceremonies honour the Yellow Emperor as a cultural ancestor and connect generations.",
    ],
    [
      "开封",
      "民间信仰",
      "rhino",
      "黄河岸边的镇河铁犀寄托着人们对安澜的祈愿。铁犀铸成后安放在当时新建的回龙庙。庙里的祈愿，把堤岸、铁犀与当地百姓共同生活的记忆连在一起。",
      "An iron rhinoceros and a riverside temple recall a community’s hopes for calm waters.",
    ],
    [
      "濮阳",
      "远古起源",
      "shell",
      "西水坡遗址出土了先民用蚌壳摆成的龙形。沿着一枚枚贝壳看过去，六千多年前的龙形轮廓仍清晰可辨。",
      "At Xishuipo, freshwater shells trace a dragon made more than six thousand years ago.",
    ],
  ];
  const four = [
    [
      "水与生命",
      "WATER & LIFE",
      "rhino",
      "开封 · 黄河堤岸",
      "江河灌溉田地，也会泛滥。镇河铁犀记录了沿岸人家对水势与收成的牵挂；云雨与龙的联想也由此更易理解。",
      "A river can sustain a harvest or sweep it away. Hopes for steady waters give the iron rhinoceros its meaning.",
    ],
    [
      "起源与想象",
      "ORIGIN & IMAGINATION",
      "shell",
      "濮阳 · 西水坡",
      "先民用蚌壳排出龙形，留下可以观察的早期图像。对照后来流传的龙马故事，可以看到不同时代想象龙的方式。",
      "Shells preserve an early image. Legends show how later storytellers imagined dragons.",
    ],
    [
      "礼制与文明",
      "RITUAL & CIVILIZATION",
      "ding",
      "三门峡 · 荆山",
      "鼎是古代礼器。黄帝铸鼎乘龙的传说，让工艺、礼仪与权威在一个故事里相遇。",
      "A ritual bronze vessel anchors a legend about craftsmanship and authority.",
    ],
    [
      "信仰与共同体",
      "BELIEF & COMMUNITY",
      "kaifengTemple",
      "开封 · 回龙庙",
      "沿河居民在庙中祈愿安澜。共同的仪式让个人对家园的牵挂成为地方记忆。",
      "Prayers at a riverside temple turn private hopes into a shared memory.",
    ],
  ];
  const words = [
    [
      "Dragon",
      "英语中的惯用译名",
      "英语受众熟悉，容易建立初步认知。",
      "可能唤起英语故事里已有的龙形象。",
    ],
    [
      "Loong",
      "音译路径",
      "提示汉语读音，突出中国龙的文化身份。",
      "首次接触这个词的读者需要发音和故事的帮助。",
    ],
    [
      "Chinese Dragon",
      "解释性表达",
      "借助熟悉的词汇，点明中国文化指向。",
      "还需要历史、神话和地方故事说明具体含义。",
    ],
  ];
  const comp = [
    [
      "自然关系",
      "常与江河、云雨、农业生产和自然秩序相连。",
      "在不同传说中，与荒野、洞穴、水域、宝藏及自然力量相连。",
    ],
    [
      "故事角色",
      "常见于祥瑞、护佑、神异和礼制等叙事。",
      "在部分故事中是英雄面对的挑战，也可能是守护者或智慧生灵。",
    ],
    [
      "文化寓意",
      "联系着自然观念、文明记忆、礼制和共同文化认同。",
      "在不同文学、宗教和民间传统中，承载力量、挑战、守护和智慧等多种意义。",
    ],
  ];
  const heads = [
    ["五城汇流，", "一条黄河，", "五种龙的记忆"],
    ["一龙多脉，", "一个名字", "承载多少文化？"],
    ["一个词，", "唤起怎样的龙？"],
    ["同样是龙，", "不同的文化想象"],
    ["当龙的形象淡去"],
    ["把你认识的龙，", "带向世界"],
  ];
  const ens = [
    "FIVE CITIES, ONE RIVER",
    "ONE SYMBOL, MANY MEANINGS",
    "WHAT COMES TO MIND WHEN YOU HEAR “DRAGON”?",
    "TWO DRAGONS, TWO CULTURAL WORLDS",
    "Beyond the Image",
    "MY LOONG CULTURE CARD",
  ];
  const wing = '<img src="assets/winged-dragon.webp" alt="手稿风西方翼龙">';
  function pic(k) {
    if (k === "east")
      return '<img src="assets/profile-dragon.webp" alt="金色长身中国龙">';
    if (k === "west") return wing;
    if (k === "other") return '<img src="assets/other-dragon.webp" alt="绿鳞卷尾有翼龙">';
    if (k === "rite") return '<img src="assets/zhengzhou-ancestors.webp" alt="郑州炎黄二帝石像">';
    return CityArt(k);
  }
  function modal(s) {
    dialog('<div class="culture">' + s + "</div>");
  }
  function citycard(i) {
    let [n, k, a, zh, en] = cities9[i];
    modal(
      '<div class="art heroart">' +
        pic(i === 2 ? "rite" : a) +
        "</div><h2>" +
        n +
        " · " +
        k +
        "</h2>" +
        p(zh) +
        p(en),
    );
  }
  function dimcard(i) {
    let [n, en, a, loc, zh, eng] = four[i];
    modal(
      art(a) + e(en) + "<h2>" + n + "</h2><b>" + loc + "</b>" + p(zh) + p(eng),
    );
  }
  function tiles(list, fn, cls = "") {
    return (
      '<div class="tiles ' +
      cls +
      '">' +
      list
        .map(([a, n, en], i) =>
          readingButton(
            art(a) + n + (en ? "<small>" + en + "</small>" : ""),
            fn,
            i,
          ),
        )
        .join("") +
      "</div>"
    );
  }
  function page(pg) {
    let s = "";
    if (pg === 9)
      s =
        p("沿着黄河，走进河南五座城市。") +
        p(
          "从远古遗迹到神话传说，从青铜礼制到民间信仰，每一座城市都保存着中国龙不同的文化记忆。",
        ) +
        p("这些故事，共同构成了我们认识中国龙的另一种方式。") +
        tiles(
          cities9.map(([n, k, a], i) => [i === 2 ? "rite" : a, n, k]),
          "citycard",
        );
    if (pg === 10)
      s =
        "<h2>中国龙，为什么译作 Dragon？</h2>" +
        e("WHEN CHINESE LOONG MEETS DRAGON") +
        p(
          "当中国龙进入英语世界，Dragon 成为人们熟悉的对应表达。但一个词语在不同文化语境中，可能唤起不同的形象与联想。语言完成了转换，文化内涵是否也被完整传递？",
        ) +
        '<div class="row three">' +
        words.map((w, i) => readingButton(w[0], "pathway", i)).join("") +
        '</div><div id="pathway"></div>' +
        p("翻译一个名字，不等于传递全部文化。") +
        e("A WORD CAN BE TRANSLATED. A CULTURE NEEDS TO BE UNDERSTOOD.") +
        "<h2>中国龙，承载着什么？</h2>" +
        tiles(
          four.map(([n, en, a]) => [a, n, en]),
          "dimcard",
        );
    if (pg === 11)
      s =
        p(
          "看到 DRAGON，你最先想到哪一种形象？",
        ) +
        '<div class="big">DRAGON</div>' +
        tiles(
          [
            ["east", "东方长身龙", "LOONG"],
            ["west", "西方翼龙", "WINGED DRAGON"],
            ["other", "我想到的是另一种龙", "OTHER IMAGINATIONS"],
          ],
          "choose",
          "three",
        ) +
        '<div id="idea"></div>' +
        '<p id="idea-question" hidden>同样是 Dragon，为什么会有不同的文化想象？</p>';
    if (pg === 12)
      s =
        '<div class="scene-stage" id="double"><div class="layer" id="cloud"><svg viewBox="0 0 300 180" preserveAspectRatio="none"><path d="M0 111q32-65 55-27t43-20q15 6 32 38t44 5q23-11 43-48 16 34 42 31l41-42v132H0Z" fill="#9ea991" opacity=".5"/><path d="M0 137q58-35 119-15t101-5 80-12M0 154q55-34 120-15t100-5 80-12" fill="none" stroke="#b8a165"/></svg></div><div class="layer" id="mount"><svg viewBox="0 0 300 180" preserveAspectRatio="none"><path d="m0 140 52-80 26 45 44-57 35 74 46-89 46 59 18-17 33 35v70H0Z" fill="#797662"/><path d="M0 155q67-48 142-13t158-13v51H0Z" fill="#4a5145"/></svg></div><div class="layer" id="east">' +
        pic("east") +
        '</div><div class="layer" id="west">' +
        wing +
        '</div><input aria-label="双龙叠化进度" type="range" min="0" max="1000" value="' +
        t * 1000 +
        '"></div><small>左右滑动对读双龙，向回滑可重看。</small><div id="blendtitle" class="reading-note"></div><div class="row three">' +
        comp.map((x, i) => readingButton(x[0], "compare", i)).join("") +
        '</div><div id="comparison"></div>' +
        p("不同的文化，创造了不同的龙。理解一种龙，也是在理解一种文化。") +
        e("Dragon stories carry different meanings across cultures.");
    if (pg === 13) s = reflectionPage();
    return pageShell(
      [
        "文化卷 · 城市回望",
        "文化卷 · 名与意",
        "文化卷 · 联想",
        "文化卷 · 双龙对读",
        "文化卷 · 留白",
      ][pg - 9],
      ens[pg - 9],
      heads[pg - 9].map((x) => '<span class="ph">' + x + "</span>").join(""),
      '<div class="culture">' + s + "</div>",
      bgo(pg === 9 ? "汇印" : "上一页", pg - 2, "quiet") +
        bgo(
          [
            "读懂龙的名字",
            "说说你的联想",
            "探索两种龙的文化世界 →",
            "轻拂龙影，读懂它的寓意 →",
            "制作我的名片",
          ][pg - 9],
          pg,
        ),
    );
  }
  function pathway(i) {
    mode = i;
    let w = words[i];
    q("pathway").innerHTML = card(
      "<b>" +
        w[0] +
        " · " +
        w[1] +
        "</b>" +
        p("传播优势　" + w[2]) +
        p("理解挑战　" + w[3]),
    );
    q("pathway").previousElementSibling.childNodes.forEach((v, j) =>
      v.classList.toggle("sel", j === i),
    );
  }
  function choose(i) {
    choice = i;
    q("idea-question").hidden = i < 0;
    let btns = document
      .querySelector(".culture")
      .querySelectorAll(".tiles button");
    btns.forEach((v, j) => {
      v.classList.toggle("sel", i === j);
      v.style.opacity = i < 0 || i === j ? 1 : 0.65;
      v.style.transform = i === j ? "scale(1.03)" : "";
    });
    q("idea").innerHTML =
      i < 0
        ? ""
        : card(
            "有人想到云间游动的长身龙，有人想到展开双翼的巨龙，也有人想到另一种模样。我们对龙的第一印象，往往来自熟悉的文化故事。当一个词语进入不同的文化语境，它唤起的形象也可能不同。" +
              p(
                "Our ideas of dragons are often shaped by the cultural stories we know.",
              ),
          );
    document.querySelector(".inside .bottom").lastElementChild.disabled = i < 0;
  }
  function blend(v) {
    t = v;
    let stage = q("double");
    stage.style.background =
      "rgb(" + [229 - 177 * v, 229 - 169 * v, 201 - 155 * v].join(",") + ")";
    q("east").style.opacity = 1 - v;
    q("west").style.opacity = v;
    const wingAlpha = 0.55 + 0.45 * v;
    q("west").style.maskImage =
      "linear-gradient(205deg,rgba(0,0,0,"+wingAlpha+") 6%,black 65%)";
    q("east").style.transform =
      "translateX(" + -5 * v + "%) scale(" + (1 - 0.12 * v) + ")";
    q("west").style.transform =
      "translateX(" + 5 * (1 - v) + "%) scale(" + (0.85 + 0.15 * v) + ")";
    q("cloud").style.opacity = 1 - v;
    q("mount").style.opacity = v;
    q("mount").style.color = "#dcc9a7";
    stage.querySelector("input").value = v * 1000;
    let labels = [
      "中国传统龙 · CHINESE LOONG<br>与江河、云雨、祥瑞、礼制和自然观念等文化意象相连。",
      "同样的名字，不同的形象。<br>ONE NAME, DIFFERENT IMAGES.",
      "欧洲传统龙 · EUROPEAN DRAGON<br>在一些欧洲故事里，龙是英雄的对手；在另一些故事里，它也可能是守护者。",
    ];
    const captions = q("blendtitle");
    if (!captions.children.length) captions.innerHTML = labels.map(label=>"<span>"+label+"</span>").join("");
    const weights = [Math.max(0,1-v*2),1-Math.abs(2*v-1),Math.max(0,2*v-1)];
    Array.from(captions.children).forEach((caption,i)=>{
      // Keep each caption legible at rest and fade briefly near the handover.
      caption.style.opacity=Math.min(1, Math.max(0,(weights[i]-.39)/.22));
      caption.setAttribute("aria-hidden",weights[i]<Math.max(...weights));
    });
  }
  function dragBlend() {
    let el = q("double"),
      start;
    el.style.touchAction = "pan-y";
    el.onpointerdown = (ev) => {
      if (ev.target.tagName === "INPUT") return;
      start = [ev.clientX, t];
      el.setPointerCapture(ev.pointerId);
    };
    el.onpointermove = (ev) => {
      if (start)
        blend(
          Math.max(
            0,
            Math.min(1, start[1] + (ev.clientX - start[0]) / el.clientWidth),
          ),
        );
    };
    el.onpointerup = el.onpointercancel = () => (start = null);
  }
  function compare(i) {
    dim = i;
    q("comparison").innerHTML = card(
      "<b>中国传统龙</b>" + p(comp[i][1]) + "<b>欧洲传统龙</b>" + p(comp[i][2]),
    );
    q("comparison").previousElementSibling.childNodes.forEach((n, j) =>
      n.classList.toggle("sel", i === j),
    );
  }
  function reflectionPage() {
    const open=!!state.reflectionRead;
    return `<div id="reflection" class="${open?'revealed':''}">
      <div class="reflection-sheet">
        <div class="reflection-copy" aria-hidden="${!open}">
          <p>我们一眼就能看见，龙有没有翅膀。<br>要知道它承载着怎样的愿望，得听讲述它的人慢慢说。</p>
          <h2>在你的文化里，龙意味着什么？</h2>
          <p lang="en">What does a dragon mean in your culture?</p>
        </div>
        <button class="ink-veil" aria-label="轻拂或轻点，揭开问句" ${open?'hidden':''}>
        <svg viewBox="0 0 500 340" preserveAspectRatio="none" aria-hidden="true">
        <defs><mask id="brush-mask"><rect width="500" height="340" fill="white"/><path id="brush-stroke" fill="none" stroke="black" stroke-width="68" stroke-linecap="round" stroke-linejoin="round"/></mask>
        <pattern id="reflection-paper" width="240" height="240" patternUnits="userSpaceOnUse"><rect width="240" height="240" fill="#f2ead5"/><image href="assets/paper.png" width="240" height="240"/></pattern></defs>
        <g mask="url(#brush-mask)"><rect width="500" height="340" fill="url(#reflection-paper)"/>
        <image href="assets/profile-dragon.webp" x="22" y="12" width="294" height="131" opacity=".22"/>
        <image href="assets/winged-dragon.webp" x="282" y="16" width="190" height="211" opacity=".17"/>
        <svg x="3" y="145" width="223" height="149" viewBox="0 0 300 180" opacity=".65">${CityArt("riverHorse")}</svg>
        <path d="M0 283q60-12 118-2t115-2 113 0 154-7M15 292q63-12 132-1t111-2M42 302q54-6 103-1" fill="none" stroke="#a99771" opacity=".65"/></g></svg></button>
      </div>
      <p class="reflection-prompt">${open?'下一张名片，留下你的回答。':'用指尖轻拂龙影，看看纸上留下了什么。'}</p>
    </div>`;
  }
  function mountReflection() {
    const root=q("reflection"), veil=root.querySelector("button");
    const next=document.querySelector(".inside .bottom").lastElementChild;
    next.hidden=!state.reflectionRead;
    if(state.reflectionRead)return;
    if(!motionOff()) document.querySelector(".inside h1").animate?.([{opacity:0},{opacity:1}],{duration:700,delay:350,fill:"backwards"});
    let start, trail="", moved=false;
    const svg=veil.querySelector("svg");
    function point(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())}
    function reveal(){
      if(state.reflectionRead)return;
      state.reflectionRead=true;save();
      root.classList.add("revealed");
      veil.disabled=true;
      root.querySelector(".reflection-copy").setAttribute("aria-hidden","false");
      root.querySelector(".reflection-prompt").textContent="下一张名片，留下你的回答。";
      next.hidden=false;
    }
    veil.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      start=point(e);moved=false;veil.setPointerCapture(e.pointerId);
      trail+="M"+start.x+" "+start.y+" ";
    };
    veil.onpointermove=e=>{
      if(!start||!veil.hasPointerCapture(e.pointerId))return;
      const pos=point(e),dx=pos.x-start.x,dy=pos.y-start.y;
      if(Math.hypot(dx,dy)>6)moved=true;
      trail+="L"+pos.x+" "+pos.y+" ";q("brush-stroke").setAttribute("d",trail);
      if(Math.hypot(dx/500,dy/340)>=1/3)reveal();
    };
    veil.onpointerup=e=>{if(start&&veil.hasPointerCapture(e.pointerId)&&!moved)reveal();start=null};
    veil.onpointercancel=()=>{start=null};
    veil.onclick=e=>{if(e.detail===0)reveal()};
  }
  function mount(pg) {
    const area = document.querySelector(".culture");
    const handlers = { citycard, dimcard, pathway, choose, compare };
    area.onclick = (ev) => {
      const btn = ev.target.closest("[data-reading]");
      if (btn) handlers[btn.dataset.reading](Number(btn.dataset.index));
    };
    if (pg === 10) pathway(mode);
    if (pg === 11) choose(choice);
    if (pg === 12) {
      blend(t);
      compare(dim);
      dragBlend();
      q("double").querySelector("input").oninput = (ev) =>
        blend(ev.target.value / 1000);
    }
    if (pg === 13) mountReflection();
  }
  return { page, mount };
})();
