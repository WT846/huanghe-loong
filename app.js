"use strict";
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const art = (k) => window.CityArt(k);
const iconPaths = {
  sound: '<path d="M4 9h4l5-4v14l-5-4H4zM16 8q5 4 0 8m2-11q8 7 0 14"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9l5 6m0-6-5 6"/>',
  book: '<path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14"/>',
  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/>',
  lock: '<rect x="6" y="10" width="12" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  close: '<path d="m6 6 12 12m0-12L6 18"/>',
  seal: '<path d="M4 16h16v4H4zM7 16l3-6c-3-2-2-6 2-6s5 4 2 6l3 6"/>',
  scroll:
    '<path d="M6 4h13a2 2 0 1 1 0 4h-2M6 4a2 2 0 0 1 2 2v12a2 2 0 0 1-4 0V7a3 3 0 0 1 2-3zm2 16h10a2 2 0 0 0 2-2v-2h-3V7"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 0 1 6 0c0 2-3 2-3 5m0 3h.01"/>',
  leaf: '<path d="M3 13q10 0 16-9-1 15-14 13m0-1 10-6"/>',
};
const icon = (k) =>
  '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">' +
  iconPaths[k] +
  "</svg>";
const glyphs = [
  '<path d="M12 18V9q3-4 6 0v8m12 1V9q3-4 6 0v8M9 18h30l-3 13q-2 5-12 5t-12-5zM15 34l-2 8m12-7v7m8-8 3 8M13 22h22m-20 3 4 4 4-3 4 3 5-4"/>',
  '<path d="m9 34 6-6 6 1 5-5-2-5-6 1-2-4 8-7 3 2 4-4-1 8 6 7-1 9-7 2-7 6-8-1zM12 35l8-2m2-11 7-4m-4-5 2 1m2 13 4 1m-14-1 3 3"/>',
  '<path d="M13 14h22v20H13zM14 24h20M24 14v20"/>' +
    [
      [13, 14],
      [24, 14],
      [35, 14],
      [13, 24],
      [24, 24],
      [35, 24],
      [13, 34],
      [24, 34],
      [35, 34],
    ]
      .map(
        ([x, y], i) =>
          '<circle cx="' +
          x +
          '" cy="' +
          y +
          '" r="2.6" fill="' +
          (i % 2 ? "currentColor" : "#203e35") +
          '"/>',
      )
      .join(""),
  '<path d="m6 22 4-2 5-5 12-1 7 4 5-2 4-5-1 8 2 3-7 3-4 1-2 8h-4l-1-7-8 1-3 7h-4l1-11-5 1zM29 16l-2-4 5 2m4 7h1M6 38q5-3 10 0t10 0 10 0"/>',
  '<path d="M7 30q-2-11 5-15t12-5q11 0 16 12 3 9-13 16l-6 1zM23 36 11 19m13 17-8-23m9 23L22 11m4 24 3-23m-2 23 8-19m-6 18 10-11"/>',
];
function sigil(i) {
  return (
    '<span class="sigil"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' +
    glyphs[i] +
    "</svg></span>"
  );
}
const KEY = "huanghe-loong-journal-v1";
let stored = {};
try {
  stored = JSON.parse(localStorage.getItem(KEY) || "{}") || {};
} catch {}
const state = Object.assign(
  {
    page: 0,
    seals: 0,
    fused: false,
    helpSeen: {},
    sound: false,
    reduced: false,
    work: {},
    cardCity: 0,
    word: 0,
  },
  stored,
);
state.page = Math.max(0, Math.min(13, Number(state.page) || 0));
state.seals = Math.max(0, Math.min(5, Number(state.seals) || 0));
// Older saves store a contiguous count. New visits and collected rubbings advance independently.
const validCities = (list) => [
  ...new Set(list.filter((i) => Number.isInteger(i) && i >= 0 && i < 5)),
];
state.earned = Array.isArray(state.earned)
  ? validCities(state.earned)
  : cities.map((_, i) => i).slice(0, state.seals);
state.seals = state.earned.length;
state.visited = Array.isArray(state.visited)
  ? validCities(state.visited)
  : [...state.earned];
const firstIncomplete = cities.findIndex((_, i) => !state.earned.includes(i));
state.unlocked = Math.min(
  firstIncomplete < 0 ? 4 : firstIncomplete,
  Math.max(0, Number.isInteger(state.unlocked) ? state.unlocked : state.seals),
);
state.mapCity = Number.isInteger(state.mapCity)
  ? Math.min(state.unlocked, Math.max(0, state.mapCity))
  : Math.max(0, state.unlocked - 1);
// Preserve placements from the earlier three-clue version of Kaifeng.
const oldRiverGame = state.work[5];
if (oldRiverGame?.clues && !oldRiverGame.placed?.length) {
  oldRiverGame.placed = [0, 1, 2].slice(0, oldRiverGame.clues);
}
let navigateRiver = null,
  leaveScene = null;
if (state.page >= 2 && state.page <= 6 && state.page > state.unlocked + 2)
  state.page = 1;
if (state.page >= 7 && state.seals < 5) state.page = 1;
if (state.page >= 8 && !state.fused) state.page = 7;
let picked = null,
  riverScene = null,
  finishFlight = null,
  toastTimer = null,
  cardBlob = null,
  cardURL = "",
  cardReady = false,
  drag = null,
  skipClickUntil = 0;
const motionOff = () =>
  state.reduced || matchMedia("(prefers-reduced-motion: reduce)").matches;
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
};
const num = (n) => String(n).padStart(2, "0");
const title = (i) => chapterNames[i];
function ring(n = 0) {
  if (state.sound) JournalAudio.accent(n);
}
function toast(msg) {
  $("#notice").textContent = msg;
  $("#notice").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#notice").classList.remove("show"), 2400);
}
function feedback(msg) {
  const el = $("#feedback");
  if (el) el.textContent = msg;
  else toast(msg);
}
const btn = (text, act, cls = "primary", more = "") =>
  '<button class="' +
  cls +
  '" data-act="' +
  act +
  '" ' +
  more +
  ">" +
  text +
  "</button>";
const bgo = (label, i, cls = "primary") =>
  btn(label, "go", cls, 'data-i="' + i + '"');
const field = (name, val) => "data-" + name + '="' + val + '"';
const clue = (txt) => '<div class="instruction">' + txt + "</div>";
const stage = (txt) => '<div class="stagecall">' + txt + "</div>";
const statusLine = () =>
  '<div class="picknote" id="feedback" role="status" aria-live="polite"></div>';
const corner =
  '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.15"><path d="M1 30V1h29M5 25V5h20M1 14h9v-4h5V1m-1 5h5v5h-5zM5 21h5v-5H5"/></svg>';
const cabinetRows = () =>
  '<div class="seallist">' +
  cities
    .map(
      (c, i) =>
        '<button class="sealrow ' +
        (state.earned.includes(i) ? "earned" : "") +
        '" data-act="sealInfo" data-i="' +
        i +
        (i > state.unlocked ? '" disabled>' : '">') +
        sigil(i) +
        '<span class="rowtxt"><strong>' +
        c.name +
        "</strong><small>" +
        (state.earned.includes(i) ? c.seal : c.tag) +
        '</small></span><span class="rowstatus">' +
        icon(
          state.earned.includes(i)
            ? "check"
            : i > state.unlocked
              ? "lock"
              : "map",
        ) +
        (state.earned.includes(i)
          ? "已收录"
          : state.visited.includes(i)
            ? "已探访"
            : "待寻访") +
        "</span></button>",
    )
    .join("") +
  "</div>";
function progress() {
  return (
    '<div class="rail-progress"><div class="progress-top"><span>印记收集进度</span><span><b>' +
    state.seals +
    '</b><em> ／ 5</em></span></div><div class="bar"><i style="width:' +
    state.seals * 20 +
    '%"></i></div></div>'
  );
}
function chrome() {
  document.body.classList.toggle("reduced", state.reduced);
  const toolLabel = (txt) => '<span class="tool-label">' + txt + "</span>";
  $("#audioBtn").className = "tool";
  $("#audioBtn").innerHTML =
    icon(state.sound ? "sound" : "mute") +
    toolLabel(state.sound ? "声音开" : "声音关");
  $("#audioBtn").setAttribute("aria-pressed", state.sound);
  $("#audioBtn").setAttribute("aria-label", state.sound ? "关闭声音" : "开启声音");
  $("#guideBtn").className = "tool";
  $("#guideBtn").innerHTML = icon("book") + toolLabel("指南");
  $("#guideBtn").setAttribute("aria-label", "看图册指南");
  $("#sealsBtn").className = "tool mobileOnly";
  $("#sealsBtn").innerHTML = icon("seal") + toolLabel("印记");
  $("#sealsBtn").setAttribute("aria-label", "查看五城印记");
  $("#cabinet").innerHTML =
    '<div class="rail-kicker">SEAL COLLECTION</div><h2>五城印记</h2><p class="rail-desc">循河寻访五城，逐一集齐文化印记。</p>' +
    cabinetRows() +
    progress() +
    btn(icon("scroll") + "查看寻龙路线", "route", "rail-help");
  $("#footTitle").textContent = title(state.page);
  $("#pageNo").textContent = num(state.page + 1) + " / 14";
  $("#ticks").innerHTML = chapterNames
    .map((_, i) => '<i class="' + (i <= state.page ? "on" : "") + '"></i>')
    .join("");
}
function dialog(content) {
  $("#dialogContent").innerHTML = content;
  const d = $("#dialog");
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}
function closeD() {
  if ($("#dialog").open) $("#dialog").close();
}
function helpDialog() {
  dialog(
    "<h2>" +
      (state.page > 0 ? "怎么玩" : "寻龙指南") +
      "</h2><p>" +
      help[state.page] +
      "</p>" +
      (state.page === 0
        ? '<p class="caption">全卷十四页，进度保存在当前浏览器。每种拖放玩法也支持点选物件，再点目标。</p>'
        : "") +
      '<label class="setting"><input type="checkbox" id="reduce" ' +
      (state.reduced ? "checked" : "") +
      ">减少动画</label>" +
      '<p class="caption">配乐 / Music · 《河湾长吟》River Reverie · 本作原创器乐配乐 / Original instrumental score</p>' +
      btn("知道了", "close"),
  );
}
function go(p, arrived = false) {
  if (!Number.isInteger(p) || p < 0 || p > 13) return;
  if (p >= 2 && p <= 6 && p - 2 > state.unlocked) {
    toast("请先完成前一座城市的寻访");
    return;
  }
  if (p >= 7 && state.seals < 5) {
    toast("集齐五城印记后开启");
    return;
  }
  if (p >= 8 && !state.fused) {
    toast("请先完成五城汇印");
    return;
  }
  if (state.page === 1 && p >= 2 && p <= 6 && !arrived && navigateRiver) {
    closeD();
    navigateRiver(p - 2);
    return;
  }
  const leavingWork = state.work[state.page];
  const justCompleted =
    (state.page === 2 && leavingWork?.foundry?.phase === "reveal") ||
    (state.page === 3 && leavingWork?.placed.length === 2) ||
    (state.page === 4 && leavingWork && solvedLuoshu(leavingWork)) ||
    (state.page === 5 && leavingWork?.placed.length === 3);
  if (justCompleted && !leavingWork.done) {
    leavingWork.done = true;
    collectSeal(state.page - 2);
  }
  if (p === 1 && state.page >= 2 && state.page <= 6) {
    const i = state.page - 2;
    if (!state.visited.includes(i)) state.visited.push(i);
    if (i === state.unlocked && i < 4 && state.earned.includes(i)) {
      state.unlocked = i + 1;
      state.travelTo = i + 1;
    }
    state.mapCity = i;
  }
  if (p >= 2 && p <= 6) {
    delete state.travelTo;
    if (!state.visited.includes(p - 2)) state.visited.push(p - 2);
    state.mapCity = p - 2;
  }
  finishFlight = null;
  closeD();
  state.page = p;
  picked = null;
  cardReady = false;
  save();
  render(true);
  if (!state.helpSeen[p] && p >= 1 && p <= 7) {
    state.helpSeen[p] = true;
    save();
    helpDialog();
  }
}
function dataGame() {
  const k = state.page;
  return (
    state.work[k] ||
    (state.work[k] = {
      placed: [],
      other: [],
      loaded: false,
      done: false,
    })
  );
}
const river =
  "M37 149 Q57 139 73 159 Q84 169 90 163 C120 147 120 141 149 149 Q167 155 184 175 Q198 164 214 164 Q237 169 249 159 Q258 154 272 164 Q293 151 307 155 L323 160 Q337 162 351 152 C375 138 355 122 372 112 Q389 102 377 78 Q395 60 417 54";
const nodes = [
  [90, 163],
  [184, 175],
  [272, 164],
  [323, 160],
  [377, 78],
];
function mapArt(deco = false) {
  const pos = nodes[state.mapCity];
  return (
    '<svg class="henan-map" viewBox="0 0 490 475" role="group" aria-label="河南五城黄河寻访路线"><defs><pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M-2 8l5-5m4-2 4-4" stroke="#9e9c73" stroke-width=".7"/></pattern></defs><path d="' +
    provincePath +
    '" fill="#e3dfc4" stroke="#968961" stroke-width="2"/><path d="' +
    provincePath +
    '" fill="url(#hatch)" opacity=".5"/><g fill="none" stroke-linecap="round"><path d="M140 303q37 13 70 5t60 2 90-8 84-30" stroke="#80a597" stroke-width="2"/><path d="M263 72q12-8 20-28t40-25" stroke="#93b5bc" stroke-width="2"/><path d="M110 325q5 19 35 29t28 23" stroke="#53867b" stroke-width="2.5"/><path class="river" d="' +
    river +
    '" stroke="#b48d38" stroke-width="5"/><path d="' +
    river +
    '" stroke="#f2d585" stroke-width="1.4"/></g><g fill="#727d6d" font-family="serif" font-size="12"><text x="320" y="323">淮河流域</text><text x="291" y="52">海河流域</text><text x="120" y="386">长江流域</text><text x="119" y="130" fill="#8f682b">黄 河</text></g>' +
    nodes
      .map(
        ([x, y], i) =>
          '<g class="mapnode ' +
          (i > state.unlocked ? "locked" : "open") +
          '" aria-disabled="' +
          (i > state.unlocked) +
          '" ' +
          (!deco
            ? 'data-city="' +
              i +
              '" tabindex="' +
              (i > state.unlocked ? -1 : 0) +
              '" role="button" aria-label="' +
              cities[i].name +
              '"'
            : "") +
          '><circle cx="' +
          x +
          '" cy="' +
          y +
          '" r="22" fill="transparent"/><circle cx="' +
          x +
          '" cy="' +
          y +
          '" r="7" fill="#af894b" stroke="#746c4c" stroke-width="1.8"/>' +
          '<circle class="node-halo" cx="' +
          x +
          '" cy="' +
          y +
          '" r="12" fill="none" stroke="#d3af65" stroke-width="3" opacity="0"/>' +
          '<text x="' +
          x +
          '" y="' +
          (y + (i === 0 ? -31 : i % 2 === 0 ? -27 : 40)) +
          '" text-anchor="middle" font-size="17" font-family="serif" font-weight="bold" fill="#3b493a" stroke="#efe8d1" stroke-width="3" paint-order="stroke">' +
          cities[i].name +
          "</text></g>",
      )
      .join("") +
    (!deco
      ? '<g id="mapPawn" transform="translate(' +
        pos.join(" ") +
        ')" style="cursor:grab"><circle r="19" fill="transparent" pointer-events="all"/><image href="assets/loong-head.webp" x="-23" y="-22" width="46" height="44" preserveAspectRatio="none"/></g>'
      : "") +
    '<g transform="translate(448 40)" fill="#746b50"><path d="m0-12-4 13 4-3 4 3z"/><text y="15" text-anchor="middle" font-size="11">北</text></g></svg>'
  );
}
function cover() {
  return (
    '<section class="cover"><div class="ornament">河南龙文化探索</div><h1>黄河有龙<span class="title-seal">中原</span></h1><div class="latin">LOONG OF THE YELLOW RIVER</div><p class="question">一条河，如何写出一个中国符号？</p><div class="river-window" inert aria-hidden="true">' +
    mapArt() +
    '</div><div class="cover-end"><div class="cover-route">' +
    cities.map((c) => c.name).join("<b>·</b>") +
    "</div>" +
    btn(icon("scroll") + "点水寻龙", "begin") +
    '<div class="cover-bottom">你印象中的龙是什么？</div></div></section>'
  );
}
function pageShell(label, en, heading, body, foot) {
  return (
    '<section class="inside"><div class="pagetop"><span>' +
    label +
    "</span>" +
    btn(icon("help") + "怎么玩", "help", "quiet") +
    '</div><div><span class="eyebrow latin">' +
    en +
    "</span><h1>" +
    heading +
    '</h1></div><div class="body">' +
    body +
    '</div><div class="bottom">' +
    foot +
    "</div></section>"
  );
}
function mapPage(includeMap = true) {
  const next =
    state.unlocked === 4 && state.visited.includes(4)
      ? Math.max(
          0,
          cities.findIndex((_, i) => !state.earned.includes(i)),
        )
      : state.unlocked;
  const c = cities[next];
  return pageShell(
    "寻龙地图",
    "THE RIVER ROUTE",
    "循黄河，寻五城龙迹",
    '<p>从三门峡向东出发，在五座城里寻找龙留下的线索。</p><div class="mapbox">' +
      (includeMap ? mapArt() : "") +
      '</div><div class="caption">河南水系与寻访路线示意 · 非实际比例</div>' +
      clue(
        state.seals === 5
          ? "五城印记已集齐，可以开启汇印。"
          : "下一站 · " + c.name + "　｜　" + c.tag,
      ) +
      '<p class="caption">沿金线拖动游龙，或点选已开放的城市。</p>',
    bgo("序卷", 0, "quiet") +
      bgo(
        state.seals === 5 ? "开启五城汇印" : "寻访" + c.name,
        state.seals === 5 ? 7 : next + 2,
      ),
  );
}
function token(key, label, done = false, cls = "") {
  return (
    '<button class="token ' +
    cls +
    (picked === String(key) ? " active" : "") +
    (done ? " done" : "") +
    '" data-pick="' +
    key +
    '" aria-pressed="' +
    (picked === String(key)) +
    '" ' +
    (done ? "disabled" : "") +
    ">" +
    label +
    "</button>"
  );
}
function target(key, label, done = false, cls = "") {
  return (
    '<button class="target ' +
    cls +
    (done ? " done" : "") +
    '" data-drop="' +
    key +
    '">' +
    label +
    "</button>"
  );
}
const partLabels = {
  shell: ["龙首", "龙颈", "前足", "龙身", "后足", "龙尾"],
  dragon: ["濮阳", "开封", "郑州", "洛阳", "三门峡"],
};
function puzzle(type, w) {
  const names = partLabels[type],
    order = type === "shell" ? [3, 0, 4, 2, 5, 1] : [4, 1, 3, 0, 2];
  return (
    '<div class="relicbox">' +
    window.RelicArt[type](w.placed) +
    '</div><p class="caption">' +
    (type === "shell"
      ? "西水坡蚌塑龙 · 互动复原示意"
      : "龙首至龙尾 · 蚌塑、水纹、点阵、镶嵌、青铜") +
    "　" +
    w.placed.length +
    " / " +
    names.length +
    '</p><div class="picks pieces">' +
    order
      .map((i) =>
        token(
          i,
          window.RelicArt.piece(type, i) +
            names[i] +
            (w.placed.includes(i) ? " ✓" : ""),
          w.placed.includes(i),
        ),
      )
      .join("") +
    "</div>" +
    statusLine()
  );
}
function dotset(n) {
  const col = n % 2 ? "#f6efdb" : "#374235";
  return (
    '<svg class="dotset" viewBox="0 0 25 32" aria-hidden="true">' +
    Array.from(
      { length: n },
      (_, i) =>
        '<circle cx="' +
        (5 + (i % 3) * 7) +
        '" cy="' +
        (5 + Math.floor(i / 3) * 7) +
        '" r="2.15" stroke="#414839" fill="' +
        col +
        '"/>',
    ).join("") +
    "</svg>"
  );
}
const hetu = ["二七 · 南", "一六 · 北", "三八 · 东", "四九 · 西", "五十 · 中"];
const magic = [4, 9, 2, 3, 5, 7, 8, 1, 6];
const missingLuoshu = [1, 5, 6];
function solvedLuoshu(w) {
  return w.placed.length === 5 && missingLuoshu.every(n => w.other.includes(n));
}
function luoshuExamples() {
  const lines = [[3,5,7],[9,5,1],[4,5,6]];
  return '<div class="luoshu-examples">' + lines.map((line,i) =>
    '<figure><div class="luoshu-mini">' + magic.map(n =>
      '<span class="' + (line.includes(n) ? 'lit' : '') + '">' + n + '</span>').join('') +
    '</div><figcaption>' + ['横','竖','斜'][i] + ' · ' + line.join('＋') + '＝15</figcaption></figure>'
  ).join('') + '</div>';
}
function cityGame(i, w) {
  if (i === 0) return foundryGame(w);
  if (i === 1) return Luoyang.page(w);
  if (i === 2) {
    if (w.placed.length < 5)
      return (
        stage("上卷 · 河图五方") +
        clue("南在上、北在下、东在左、西在右。每组点阵由一奇数与一偶数组成。") +
        '<div class="hetugrid">' +
        [null, 0, null, 2, 4, 3, null, 1, null]
          .map((k) =>
            k === null
              ? "<i></i>"
              : target(
                  k,
                  w.placed.includes(k)
                    ? hetu[k].split(" · ")[0] + " ✓"
                    : ["南", "北", "东", "西", "中"][k],
                  w.placed.includes(k),
                ),
          )
          .join("") +
        '</div><div class="picks">' +
        [4, 2, 0, 3, 1]
          .map((k) =>
            token(
              k,
              dotset([2, 1, 3, 4, 5][k]) +
                dotset([7, 6, 8, 9, 10][k]) +
                hetu[k],
              w.placed.includes(k),
            ),
          )
          .join("") +
        "</div>" +
        statusLine()
      );
    if (solvedLuoshu(w)) return stage("洛书九宫 · 三线同和") + luoshuExamples();
    return (
      stage("下卷 · 洛书九宫") +
      clue(
        "六数已就位。把五放在中央，再用横、竖、斜三数之和都是十五，找出一和六的位置。",
      ) +
      '<div class="numgrid">' +
      magic
        .map((n, k) => {
          const fixed = !missingLuoshu.includes(n);
          const filled = fixed || w.other.includes(n);
          if (filled) return '<span class="target done cell' + (fixed ? ' given' : '') + '">' + n + '</span>';
          return target(
            n,
            "·", false, "cell",
          ).replace(
            "data-drop",
            'aria-label="第' +
              (Math.floor(k / 3) + 1) +
              "行第" +
              ((k % 3) + 1) +
              '列" data-drop',
          );
        })
        .join("") +
      '</div><div class="picks digits">' +
      missingLuoshu
        .map((n) => token(n, n, w.other.includes(n)))
        .join("") +
      "</div>" +
      statusLine()
    );
  }
  if (i === 3) return w.placed.length === 3 ? kaifengFinal(w) : kaifengGame(w);
  return stage("拼合六组蚌壳，复原西水坡龙形") + puzzle("shell", w);
}
function reward(i) {
  const c = cities[i];
  return (
    '<div class="showart">' +
    art(c.art) +
    '</div><div class="win"><strong>' +
    c.seal +
    " · 已收录</strong>" +
    c.intro +
    "</div>" +
    (i === 2 ? luoshuExamples() : i === 3
      ? '<p class="caption">史料依据 · 开封党史方志网</p>'
      : "")
  );
}
function cityPage(i) {
  const c = cities[i],
    w = dataGame();
  return pageShell(
    "五城寻访 · " + c.name,
    "FIELD NOTE " + num(i + 1) + " / " + c.en.toUpperCase(),
    c.chapter,
    w.done ? reward(i) : "<p>" + c.intro + "</p>" + cityGame(i, w),
    bgo(icon("map") + " 地图", 1, "quiet") +
      (w.done ? btn("再体验", "replay", "quiet") : ""),
  );
}
function fusePage() {
  const w = dataGame();
  return pageShell(
    "汇印卷",
    "THE FIVE SEALS",
    "五城汇印，黄河生龙",
    w.done
      ? '<div class="relicbox">' +
          RelicArt.dragon(w.placed) +
          '</div><div class="win"><strong>五纹合龙，龙脉相连</strong>蚌壳成首，铁犀镇水，河洛成鳞，绿松镶身，青铜卷尾。五城的印记都留在了这条龙身上。</div>'
      : "<p>观察每一段龙身的形状和纹样，将五枚城市印记拼回同一条龙。</p>" +
          puzzle("dragon", w),
    bgo("地图", 1, "quiet") +
      (w.done ? btn("重拼", "replay", "quiet") + bgo("翻开文化图谱", 8) : ""),
  );
}
const artist = (k) => '<div class="showart">' + art(k) + "</div>";
const detail = (head, sub, txt) =>
  '<div class="detailbox"><span class="label">' +
  sub +
  "</span><h3>" +
  head +
  "</h3><p>" +
  txt +
  "</p></div>";
function currentObject() {
  const c = cities[state.cardCity];
  if (state.cardCity === 1 && state.object === "legend")
    return {
      obj: "龙马负图传说",
      ref: "The legend of the dragon-horse",
      art: "horse",
      zh: "相传龙马从黄河跃出，背负河图。故事把人们对知识起源的想象托付给了一匹神异的龙马。",
      en: "In a Luoyang legend, a dragon-horse rises from the Yellow River carrying the Hetu diagram. The story imagines knowledge emerging from the waters.",
    };
  return { obj: c.obj, ref: c.ref, art: c.art, zh: c.intro, en: c.english };
}
const cardDetails = [
  ["荆山传说里，一尊鼎铸成，黄帝乘龙而去。", "In the Jingshan legend, the Yellow Emperor rides a dragon into the sky after casting a bronze vessel."],
  ["在二里头，工匠用细小的绿松石片镶出了一条龙。", "At Erlitou, artisans fitted tiny pieces of turquoise together to form a dragon."],
  ["在巩义河洛镇，两河相遇；洛书里的九个数，也在方格间找到各自的位置。", "Two rivers meet at Heluo in Gongyi. In the Luoshu square, each of nine numbers has its place."],
  ["开封人把对平安的愿望，留在了黄河岸边。", "On the banks of the Yellow River, the people of Kaifeng gave shape to their hopes for safety."],
  ["在濮阳，先民用一枚枚河蚌壳，摆出了心中的龙。", "At Xishuipo in Puyang, people arranged freshwater shells into the outline of a dragon."],
];
function cardStory() {
  const c = cities[state.cardCity];
  const legend = state.cardCity === 1 && state.object === "legend";
  const words = state.cardCity === 1 ? (legend ? ["传说","智慧","想象"] : ["考古","工艺","创造"]) : c.words;
  const english = state.cardCity === 1 ? (legend ? ["legend","wisdom","imagination"] : ["archaeology","craftsmanship","creativity"]) : c.eng;
  const i = words[state.word] ? state.word : 0;
  const draftKey = [state.cardCity,legend ? "legend" : "artifact",i].join("-");
  const [detailZh, detailEn] = legend
    ? ["在河洛传说里，龙马踏出黄河，背上带着一幅图。","In a Heluo legend, a dragon-horse emerges from the Yellow River carrying a diagram on its back."]
    : cardDetails[state.cardCity];
  const prompt = "对我来说，龙意味着" + words[i] + "。";
  const draft = state.cardAnswers?.[draftKey];
  const answer = draft?.trim() || prompt;
  return {words, english, word:words[i], enWord:english[i], draftKey, answer, detailZh, detailEn,
    enAnswer:answer !== prompt ? (state.cardAnswerEnglish?.[draftKey]?.trim() || "") : "To me, the loong brings to mind " + english[i].toLowerCase() + "."};
}
function cardFileName() {
  return ["黄河有龙", cities[state.cardCity].name, currentObject().obj, cardStory().word].join("-") + ".png";
}
function cardEscape(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}
function cardPage() {
  const story = cardStory();
  const c = cities[state.cardCity],
    o = currentObject();
  const options = (arr, val) =>
    arr
      .map(
        (x, i) =>
          '<option value="' +
          i +
          '" ' +
          (i === val ? "selected" : "") +
          ">" +
          x +
          "</option>",
      )
      .join("");
  return pageShell(
    "终卷 · 文化名片",
    "MY LOONG CULTURE CARD",
    cardReady ? "我的中国龙文化印记" : "把你认识的龙，<br>带向世界",
    cardReady
      ? '<img id="cardImage" src="' + cardURL + '" alt="' + c.name + ' · ' + story.word + ' · ' + o.obj +
        ' 双语文化名片"><p class="caption center">长按图片保存 · Hold to save</p><div class="picks">' +
        btn("保存 · Save", "download", "subtle") + btn("分享 · Share", "share", "subtle") + btn("编辑 · Edit", "editCard", "subtle") + "</div>"
      : '<p>在你的文化里，龙意味着什么？把你的回答和一个河南故事，写给朋友。<small lang="en">What does a dragon mean to you? Choose a story and write to a friend.</small></p><div class="fields"><label>城市 · City<select id="cardCity">' +
        options(cities.map(x => x.name + " · " + x.en), state.cardCity) + '</select></label><label>文化对象 · Story<select id="object">' +
        (state.cardCity === 1
          ? '<option value="artifact" '+(state.object !== "legend" ? "selected" : "")+'>二里头绿松石龙形器 · Erlitou turquoise dragon</option><option value="legend" '+(state.object === "legend" ? "selected" : "")+'>龙马负图传说 · Dragon-horse legend</option>'
          : '<option value="artifact">'+o.obj+' · '+o.ref+'</option>') +
        '</select></label><label>关键词 · Keyword<select id="word">'+options(story.words.map((w,i)=>w+" · "+story.english[i]),state.word)+'</select></label></div>' +
        '<label class="card-answer">我的一句话 · My words<input id="cardAnswer" type="text" maxlength="40" value="'+cardEscape(story.answer)+'"></label>' +
        ('<label class="card-answer" id="customAnswerEnglish" '+(story.answer === "对我来说，龙意味着"+story.word+"。" ? 'style="display:none"' : '')+'>English version · 英文（选填）<input id="cardEnglish" lang="en" maxlength="72" value="'+cardEscape(state.cardAnswerEnglish?.[story.draftKey] || '')+'"></label>') +
        '<div class="showart card-art">' + art(o.art) + '</div>' +
        '<details><summary>'+o.obj+' · 故事背景</summary><p class="card-local-detail">'+story.detailZh+'<small lang="en">'+story.detailEn+'</small></p>' + artist(o.art) + detail(o.obj,c.en+' · '+story.enWord,o.zh)+'</details>',
    bgo("上一页", 12, "quiet") +
      (cardReady ? bgo("地图 · Map", 1) : btn('生成名片<span class="cta-en"> · Create card</span>', "makeCard")),
  );
}
function render(fresh = false) {
  leaveScene?.();
  leaveScene = null;
  navigateRiver = null;
  const oldScroll = !fresh ? $(".inside .body")?.scrollTop : 0;
  riverScene?.stop();
  riverScene = null;
  finishFlight = null;
  chrome();
  const p = state.page;
  $("#page").innerHTML =
    p === 0
      ? cover()
      : p === 1
        ? mapPage()
        : p <= 6
          ? cityPage(p - 2)
          : p === 7
            ? fusePage()
            : p === 13
              ? cardPage()
              : CultureBook.page(p + 1);
  if (fresh) {
    $("#page").classList.remove("fresh");
    void $("#page").offsetWidth;
    $("#page").classList.add("fresh");
  }
  $$(".corner").forEach((e) => e.remove());
  for (const n of ["tl", "tr", "bl", "br"]) {
    $("#sheet").insertAdjacentHTML(
      "beforeend",
      '<span aria-hidden="true" class="corner ' + n + '">' + corner + "</span>",
    );
  }
  if (p === 0)
    riverScene = mountRiverScene($(".river-window svg"), motionOff());
  if (p >= 8 && p <= 12) leaveScene = CultureBook.mount(p + 1);
  if (p === 3 && !dataGame().done && dataGame().placed.length === 2) return finish();
  if (p === 3 && !dataGame().done) leaveScene=Luoyang.mount(dataGame());
  if (p === 2 && !dataGame().done)
    leaveScene = mountFoundry(dataGame(), finish);
  if (p === 4 && !dataGame().done && solvedLuoshu(dataGame())) {
    const timer = setTimeout(finish, motionOff() ? 1600 : 3500);
    leaveScene = () => clearTimeout(timer);
  }
  if (p === 5 && !dataGame().done && dataGame().placed.length === 3) {
    const timer = setTimeout(finish, motionOff() ? 100 : 2200);
    leaveScene = () => clearTimeout(timer);
  }
  if (oldScroll && $(".inside .body")) $(".inside .body").scrollTop = oldScroll;
  if (p === 1) setupMap();
  watchBodyScroll();
}
/* 给可滚动的正文挂上渐隐提示：到底部时取消遮罩 */
function watchBodyScroll() {
  const body = $(".inside .body");
  if (!body) return;
  const inside = body.closest(".inside");
  const bar = $(".inside .bottom");
  if (bar && !bar.querySelector(".scroll-cue")) {
    const cue = document.createElement("span");
    cue.className = "scroll-cue";
    cue.setAttribute("aria-hidden", "true");
    bar.append(cue);
  }
  const update = () => {
    const gap = body.scrollHeight - body.clientHeight;
    inside.classList.toggle("can-scroll", gap > 6);
    inside.classList.toggle("has-cue", gap > 56);
    inside.classList.toggle("at-end", gap <= 6 || body.scrollTop + body.clientHeight >= body.scrollHeight - 6);
  };
  /* 文化名片页：空间不够时先收起配图，保证表单和按钮同屏 */
  const cardArt = inside.querySelector(".card-art");
  if (cardArt && body.scrollHeight - body.clientHeight > 24) cardArt.style.display = "none";
  update();
  body.addEventListener("scroll", update, { passive: true });
  requestAnimationFrame(update);
}
function collectSeal(i) {
  if (!state.earned.includes(i)) state.earned.push(i);
  state.seals = state.earned.length;
}
function finish() {
  const p = state.page,
    w = dataGame();
  w.done = true;
  if (p === 7) state.fused = true;
  else collectSeal(p - 2);
  picked = null;
  save();
  ring(3);
  render(true);
  if (p >= 2 && p <= 6) {
    delete state.travelTo;
    const c = cities[p - 2];
    dialog(
      '<div class="rubbing"><div class="showart">' +
        art(c.art) +
        "</div><h2>" +
        c.seal +
        '</h2><p>已收录至五城印记集册</p><div class="rubbing-actions">' +
        bgo("返回地图", 1) +
        btn("留在此页", "close", "subtle") +
        "</div></div>",
    );
    return;
  }
  toast(p === 7 ? "五城汇印，龙脉相连" : cities[p - 2].seal + "已收录");
}
function place(key) {
  const p = state.page;
  if (p < 2 || p > 7) return;
  const w = dataGame();
  if (w.done) return;
  if (picked === null) {
    feedback(p === 3 ? "请先点一张图卡，再选择类别。" : "先点选下方的物件，再点它的归位处。");
    return;
  }
  if (String(picked) !== String(key)) {
    if (p === 3) {
      feedback("想一想：哪个来自河洛传说，哪个是考古出土的实物？");
      return;
    }
    if (p === 5) {
      toast("位置不对，再对照线索想想吧");
      return;
    }
    feedback(
      p === 4
        ? "这个位置尚不吻合，请再读一遍方位提示。"
        : "轮廓尚未吻合，再试另一处。",
    );
    return;
  }
  const n = Number(key),
    bucket = p === 4 && w.placed.length === 5 ? w.other : w.placed;
  if (bucket.includes(n)) {
    feedback("这一处已经归位。");
    return;
  }
  bucket.push(n);
  picked = null;
  save();
  if (
    (p === 3 && w.placed.length === 2) ||
    (p === 6 && w.placed.length === 6) ||
    (p === 7 && w.placed.length === 5)
  ) {
    finish();
    return;
  }
  ring(bucket.length);
  render();
  feedback(
    p === 4 && w.placed.length === 5 && w.other.length === 0
      ? "河图已解开。接着完成洛书九宫。"
      : "归位成功 ✓",
  );
}
function choose(e) {
  if (e.disabled) return;
  picked = e.dataset.pick;
  $$("[data-pick]").forEach((t) => {
    t.classList.toggle("active", t.dataset.pick === picked);
    t.setAttribute("aria-pressed", t.dataset.pick === picked);
  });
  feedback("已选中「" + e.textContent.trim() + "」，请点对应位置。");
}
function begin() {
  if (finishFlight) return;
  const page = $("#page"),
    coverEl = $(".cover"),
    scene = $(".river-window");
  const svg = scene.querySelector("svg"),
    button = coverEl.querySelector('[data-act="begin"]');
  page.insertAdjacentHTML("afterbegin", mapPage(false));
  const landing = page.querySelector(".inside"),
    target = landing.querySelector(".mapbox");
  landing.classList.add("river-landing");
  landing.inert = true;
  const initial = scene.getBoundingClientRect(),
    base = page.getBoundingClientRect();
  const origin = [
    (initial.left - base.left) / base.width,
    (initial.top - base.top) / base.height,
    initial.width / base.width,
    initial.height / base.height,
  ];
  // Reparent the atlas outside both pages so camera movement never swaps the river.
  page.appendChild(scene);
  Object.assign(scene.style, {
    top: origin[1] * 100 + "%",
    left: origin[0] * 100 + "%",
    width: origin[2] * 100 + "%",
    height: origin[3] * 100 + "%",
    transform: "none",
  });
  coverEl.classList.add("departing");
  button.disabled = true;
  button.textContent = document.documentElement.classList.contains("english-reading") ? "Preparing…" : "正在展卷…";
  finishFlight = () => {
    finishFlight = null;
    riverScene.stop();
    riverScene = null;
    svg.setAttribute("viewBox", "0 0 490 475");
    svg.style.removeProperty("--map-ink");
    svg.style.removeProperty("--map-letters");
    target.appendChild(svg);
    scene.remove();
    coverEl.remove();
    landing.classList.remove("river-landing");
    landing.style.removeProperty("opacity");
    landing.inert = false;
    state.page = 1;
    state.helpSeen[1] = true;
    save();
    chrome();
    setupMap();
    const heading = landing.querySelector("h1");
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  };
  if (motionOff()) {
    finishFlight();
    return;
  }
  const place = (progress, blend) => {
    coverEl.style.setProperty("--departure",String(Math.min(1, progress / .42)));
    if (!blend) return;
    const bounds = page.getBoundingClientRect(),
      dest = target.getBoundingClientRect();
    const end = [
      (dest.left + target.clientLeft - bounds.left) / bounds.width,
      (dest.top + target.clientTop - bounds.top) / bounds.height,
      target.clientWidth / bounds.width,
      target.clientHeight / bounds.height,
    ];
    ["left", "top", "width", "height"].forEach(
      (prop, i) =>
        (scene.style[prop] =
          100 * (origin[i] + (end[i] - origin[i]) * blend) + "%"),
    );
    landing.style.opacity = String(
      Math.min(1, Math.max(0, (progress - 0.78) / 0.2)),
    );
    scene.style.setProperty("--vignette", String(1 - blend));
  };
  const pendingFlight = finishFlight;
  const artReady = new Image();
  function launch(){
    if (finishFlight !== pendingFlight) return;
    button.style.opacity = "0";
    riverScene.fly(place, pendingFlight);
  }
  artReady.onload = launch;
  artReady.onerror = () => { if (finishFlight === pendingFlight) pendingFlight(); };
  artReady.src = "assets/profile-dragon.webp";
}
function setupMap() {
  const pawn = $("#mapPawn");
  if (!pawn) return;
  const svg = pawn.ownerSVGElement,
    path = svg.querySelector(".river"),
    length = path.getTotalLength();
  const samples = Array.from({ length: 401 }, (_, i) =>
    path.getPointAtLength((i * length) / 400),
  );
  function nearest(x, y) {
    let best = 0,
      distance = Infinity;
    samples.forEach((point, i) => {
      const d = (x - point.x) ** 2 + (y - point.y) ** 2;
      if (d < distance) {
        distance = d;
        best = i;
      }
    });
    let lo = (Math.max(0, best - 1) * length) / 400;
    let hi = (Math.min(400, best + 1) * length) / 400;
    function distanceAt(at) {
      const p = path.getPointAtLength(at);
      return (p.x - x) ** 2 + (p.y - y) ** 2;
    }
    for (let i = 0; i < 16; i++) {
      const third = (hi - lo) / 3;
      if (distanceAt(lo + third) < distanceAt(hi - third)) hi -= third;
      else lo += third;
    }
    return (lo + hi) / 2;
  }
  const stops = nodes.map(([x, y]) => nearest(x, y));
  let position = stops[state.mapCity],
    pointer = null,
    frame = 0,
    busy = false;
  const markers = svg.querySelectorAll(".mapnode");
  let outside = false;
  function move(at) {
    position = at;
    markers.forEach((marker, i) =>
      marker.classList.toggle("occupied", Math.abs(stops[i] - at) < 8),
    );
    const p = path.getPointAtLength(at);
    pawn.setAttribute("transform", "translate(" + p.x + " " + p.y + ")");
  }
  move(position);
  navigateRiver = (i, enter = true) => {
    if (
      !Number.isInteger(i) ||
      i < 0 ||
      i >= stops.length ||
      busy ||
      pointer !== null
    )
      return;
    if (i > state.unlocked) {
      toast("请先完成前一座城市的寻访");
      return;
    }
    busy = true;
    const from = position,
      delta = stops[i] - from,
      start = performance.now();
    const duration = motionOff()
      ? 0
      : Math.min(1800, 300 + Math.abs(delta) * 4);
    function step(now) {
      const t = duration
        ? Math.min(1, Math.max(0, (now - start) / duration))
        : 1;
      move(from + delta * t * t * (3 - 2 * t));
      if (t < 1) frame = requestAnimationFrame(step);
      else if (enter) go(i + 2, true);
      else {
        busy = false;
        state.mapCity = i;
        delete state.travelTo;
        save();
      }
    }
    step(start);
  };
  if (state.travelTo === state.unlocked && state.travelTo === state.mapCity + 1)
    navigateRiver(state.travelTo, false);
  pawn.onpointerdown = (e) => {
    if (busy || pointer !== null || e.button !== 0) return;
    pointer = e.pointerId;
    outside = false;
    pawn.setPointerCapture(pointer);
    e.preventDefault();
  };
  pawn.onpointermove = (e) => {
    if (e.pointerId !== pointer) return;
    const matrix = svg.getScreenCTM();
    if (!matrix) return;
    const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(
      matrix.inverse(),
    );
    const requested = nearest(q.x, q.y);
    outside =
      requested < stops[0] - 14 || requested > stops[state.unlocked] + 14;
    move(Math.max(stops[0], Math.min(stops[state.unlocked], requested)));
  };
  pawn.onpointerup = (e) => {
    if (e.pointerId !== pointer) return;
    pointer = null;
    const i = stops.findIndex(
      (at, k) => k <= state.unlocked && Math.abs(at - position) < 14,
    );
    if (!outside && i >= 0) navigateRiver(i);
  };
  pawn.onpointercancel = pawn.onlostpointercapture = (e) => {
    if (e.pointerId === pointer) pointer = null;
  };
  leaveScene = () => {
    if (frame) cancelAnimationFrame(frame);
    navigateRiver = null;
  };
}
function download() {
  if (!cardURL) return;
  const link = document.createElement("a");
  link.href = cardURL;
  link.download = cardFileName();
  document.body.append(link);
  link.click();
  link.remove();
  toast("已准备名片图片，手机也可长按保存。");
}
async function makeCard() {
  const trigger = document.querySelector('[data-act="makeCard"]');
  if (trigger) {
    trigger.disabled = true;
    trigger.textContent = "正在绘制…";
  }
  try {
    await document.fonts.ready;
    const c = cities[state.cardCity],
      o = currentObject(),
      can = document.createElement("canvas");
    can.width = 800;
    can.height = 1220;
    const g = can.getContext("2d");
    const fill = (color, x, y, w, h) => {
      g.fillStyle = color;
      g.fillRect(x, y, w, h);
    };
    const txt = (v, x, y, font, col = "#283c31") => {
      g.font = font;
      g.fillStyle = col;
      g.fillText(v, x, y);
    };
    const wrap = (v, x, y, max, lh, font, en = false) => {
      g.font = font;
      const words = en ? v.split(/\s+/) : Array.from(v);
      let line = "";
      for (const word of words) {
        const trial = line + (en && line ? " " : "") + word;
        if (line && g.measureText(trial).width > max) {
          g.fillStyle = "#283c31"; g.fillText(line, x, y, max);
          y += lh;
          line = word;
        } else line = trial;
      }
      if (line) { g.font = font; g.fillStyle = "#283c31"; g.fillText(line, x, y, max); }
      return y + lh;
    };
    fill("#f4efdc", 0, 0, 800, 1220);
    g.strokeStyle = "#9e8a55";
    g.lineWidth = 2;
    g.strokeRect(26, 26, 748, 1168);
    g.strokeRect(33, 33, 734, 1154);
    txt("中原文化手记  /  MY LOONG CULTURE CARD", 68, 90, "23px serif", "#79633f");
    txt("黄河有龙", 65, 174, "bold 71px RiverSerif,serif");
    txt("LOONG OF THE YELLOW RIVER", 68, 213, "24px Georgia", "#7d704d");
    const svg = art(o.art).replace(
      'width="100%" height="100%"',
      'width="600" height="360"',
    );
    const img = new Image();
    const uri = URL.createObjectURL(
      new Blob([svg], { type: "image/svg+xml;charset=utf-8" }),
    );
    try {
      await new Promise((ok, no) => {
        img.onload = ok;
        img.onerror = no;
        img.src = uri;
      });
      g.drawImage(img, 225, 220, 350, 210);
    } finally {
      URL.revokeObjectURL(uri);
    }
    const story = cardStory();
    txt(c.name + "  /  " + story.word + "   ·   " + o.obj, 68, 465, "bold 28px RiverSerif,serif", "#79633f");
    let y = wrap(story.answer, 68, 510, 660, 42, "bold 34px RiverSerif,serif");
    y = wrap(story.detailZh, 68, y+5, 660, 36, "28px serif");
    if (story.enAnswer) y = wrap(story.enAnswer, 68, y+7, 660, 29, "italic 25px Georgia", true);
    wrap(story.detailEn, 68, y+5, 660, 31, "24px Georgia", true);
    g.strokeStyle = "#b5a37b";
    g.beginPath(); g.moveTo(68, 902); g.lineTo(732, 902); g.stroke();
    txt(c.en + "  /  " + story.enWord, 68, 927, "23px Georgia", "#79633f");
    wrap(o.ref, 68, 972, 448, 36, "bold 29px Georgia", true);
    txt("扫码，沿黄河寻访五城", 68, 1081, "26px serif");
    txt("Scan to explore the five cities", 68, 1117, "22px Georgia", "#79633f");
    const qr = new Image();
    qr.src = "assets/journal-return.png";
    await qr.decode();
    g.imageSmoothingEnabled = false;
    g.drawImage(qr, 561, 960, 164, 164);
    cardBlob = await new Promise((r) => can.toBlob(r, "image/png"));
    if (!cardBlob) throw Error("image");
    if (cardURL) URL.revokeObjectURL(cardURL);
    cardURL = URL.createObjectURL(cardBlob);
    cardReady = true;
    render(true);
  } catch {
    toast("图片生成暂未完成，请重试。");
    if (trigger) {
      trigger.disabled = false;
      trigger.textContent = "生成名片 · Create card";
    }
  }
}
async function share() {
  const file = new File(
    [cardBlob],
    cardFileName(),
    { type: "image/png" },
  );
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: "我的 Loong 文化名片" });
    } catch (e) {
      if (e.name !== "AbortError") download();
    }
  } else {
    download();
    toast("请将保存的名片图片分享给朋友。");
  }
}
function openRoute() {
  dialog(
    '<h2>循河寻龙路线</h2><p>沿黄河由西向东，完成本站互动并返回地图，即可解锁下一站。</p><div class="cityline">' +
      cities
        .map((c, i) =>
          btn(
            c.name + (state.earned.includes(i) ? " ✓" : ""),
            "routeCity",
            "pill",
            'data-i="' + i + '" ' + (i > state.unlocked ? "disabled" : " "),
          ),
        )
        .join("") +
      '</div><p class="caption">五城汇印后，翻阅文化图谱，读懂 Dragon 与 Loong，生成双语名片。</p>' +
      bgo("打开寻龙地图", 1),
  );
}
function info(i) {
  const c = cities[i];
  dialog(
    "<h2>" +
      c.name +
      " · " +
      c.tag +
      '</h2><div class="showart">' +
      art(c.art) +
      "</div><p>" +
      c.intro +
      "</p>" +
      (i <= state.unlocked
        ? bgo(state.earned.includes(i) ? "回访这一城" : "开始寻访", i + 2)
        : '<p class="caption">探访上一城并返回地图后开启这一站。</p>'),
  );
}
function action(k, i) {
  switch (k) {
    case "begin":
      begin();
      break;
    case "go":
      go(i);
      break;
    case "routeCity":
      go(i + 2);
      break;
    case "close":
      closeD();
      break;
    case "help":
      helpDialog();
      break;
    case "route":
      openRoute();
      break;
    case "sealInfo":
      info(i);
      break;
    case "replay":
      delete state.work[state.page];
      picked = null;
      save();
      render();
      break;
    case "makeCard":
      makeCard();
      break;
    case "editCard":
      cardReady = false;
      render();
      break;
    case "download":
      download();
      break;
    case "share":
      share();
      break;
  }
}
document.addEventListener("click", (e) => {
  if (performance.now() < skipClickUntil) return;
  const b = e.target.closest("[data-act],[data-city],[data-pick],[data-drop]");
  if (!b || b.disabled) return;
  if (drag) return;
  if (b.hasAttribute("data-city")) navigateRiver?.(Number(b.dataset.city));
  else if (b.hasAttribute("data-act"))
    action(b.dataset.act, Number(b.dataset.i));
  else if (b.hasAttribute("data-pick")) choose(b);
  else place(b.dataset.drop);
});
document.addEventListener("keydown", (e) => {
  if (
    e.target.tagName.toLowerCase() === "g" &&
    (e.key === "Enter" || e.key === " ")
  ) {
    e.preventDefault();
    e.target.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  }
});
document.addEventListener("pointerdown", (e) => {
  if (state.page === 3) return;
  const el = e.target.closest("[data-pick]");
  if (!el || el.disabled || !e.isPrimary || drag) return;
  drag = {
    el,
    key: el.dataset.pick,
    x: e.clientX,
    y: e.clientY,
    id: e.pointerId,
    ghost: null,
  };
  el.setPointerCapture(e.pointerId);
});
document.addEventListener("pointermove", (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.ghost && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) {
    choose(drag.el);
    drag.ghost = document.createElement("span");
    drag.ghost.className = "dragghost";
    if (state.page === 5) drag.ghost.innerHTML = drag.el.innerHTML;
    else drag.ghost.textContent = drag.el.textContent;
    document.body.append(drag.ghost);
  }
  if (drag.ghost) {
    drag.ghost.style.left = e.clientX + "px";
    drag.ghost.style.top = e.clientY + "px";
  }
});
document.addEventListener("pointerup", (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  const d = drag;
  drag = null;
  if (d.ghost) {
    skipClickUntil = performance.now() + 350;
    const hit = document
      .elementFromPoint(e.clientX, e.clientY)
      ?.closest("[data-drop]");
    if (
      state.page === 5 &&
      !motionOff() &&
      d.ghost.animate &&
      hit?.dataset.drop !== d.key
    ) {
      const box = d.el.getBoundingClientRect(),
        ghost = d.ghost;
      const animation = ghost.animate(
        [
          { left: e.clientX + "px", top: e.clientY + "px", opacity: 0.9 },
          {
            left: box.left + box.width / 2 + "px",
            top: box.top + box.height / 2 + "px",
            opacity: 0.35,
          },
        ],
        { duration: 260, easing: "ease-out", fill: "forwards" },
      );
      animation.finished.finally(() => ghost.remove());
    } else d.ghost.remove();
    if (hit) place(hit.dataset.drop);
    else if (state.page === 5) toast("位置不对，再对照线索想想吧");
    else feedback("请放到对应的目标上，也可以点选目标。");
  }
});
document.addEventListener("pointercancel", (e) => {
  if (drag && e.pointerId !== drag.id) return;
  drag?.ghost?.remove();
  drag = null;
});
document.addEventListener("change", (e) => {
  let el = e.target;
  if (el.id === "reduce") {
    state.reduced = el.checked;
    if (finishFlight && motionOff()) finishFlight();
    else if (state.page === 0 && !finishFlight) render();
    else chrome();
    save();
  }
  if (el.id === "cardCity") {
    state.cardCity = Number(el.value);
    state.word = 0;
    state.object = "artifact";
    save();
    render();
  }
  if (el.id === "word") {
    state.word = Number(el.value);
    save();
    render();
  }
  if (el.id === "object") {
    state.object = el.value;
    state.word = 0;
    save();
    render();
  }
});
document.addEventListener("input", ({ target }) => {
  if (target.id !== "cardAnswer" && target.id !== "cardEnglish") return;
  const story = cardStory();
  if (target.id === "cardAnswer") {
    state.cardAnswers ||= {};
    state.cardAnswers[story.draftKey] = target.value.slice(0,40);
    const useDefault = !target.value.trim() || target.value.trim() === "对我来说，龙意味着" + story.word + "。";
    document.querySelector("#customAnswerEnglish").style.display = useDefault ? "none" : "";
  } else {
    state.cardAnswerEnglish ||= {};
    state.cardAnswerEnglish[story.draftKey] = target.value.slice(0,72);
  }
  save();
});
$("#audioBtn").onclick = () => {
  state.sound = !state.sound;
  save();
  chrome();
  JournalAudio.toggle(state.sound);
};
$("#guideBtn").onclick = helpDialog;
$("#sealsBtn").onclick = () =>
  dialog(
    "<h2>五城印记</h2>" +
      cabinetRows() +
      "<p>已收录 " +
      state.seals +
      " / 5 枚文化印记</p>" +
      btn("查看寻龙路线", "route", "subtle"),
  );
$("#closeDialog").innerHTML = icon("close");
$("#closeDialog").onclick = closeD;
$("#dialog").addEventListener("click", (e) => {
  if (e.target === $("#dialog")) {
    const r = e.target.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      closeD();
  }
});
render();

window.addEventListener("pagehide",()=>{if(finishFlight && state.page===0) render();});
