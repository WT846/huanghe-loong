/* Huilong Temple, Iron Rhino and inscription: three objects on a historical riverbank. */
(() => {
  "use strict";

  const sites = [
    { name: "回龙庙", mark: "庙", art: "kaifengTemple", clue: "河岸屋脊高耸，百姓在此祈愿安澜。" },
    { name: "镇河铁犀", mark: "犀", art: "rhino", clue: "镇河神兽立于堤岸，镇守黄河水患。" },
    { name: "铭文碑", mark: "铭", art: "kaifengStele", clue: "铭文铸于脊背，刻下安居祈愿。" },
  ];
  const numerals = ["一", "二", "三"];
  let drawingId = 0;

  // Sample the four Bézier bends used by the base map. Every crest follows the bank.
  const bends = [
    [[-5,116],[35,89],[80,96]], [[80,96],[133,106],[163,77]],
    [[163,77],[184,55],[222,53]], [[222,53],[261,49],[305,24]],
  ];
  const spine = bends.flatMap((segment, index) =>
    Array.from({length: 26}, (_, step) => {
      const t = step / 25, u = 1 - t;
      return [0,1].map(axis =>
        u*u*segment[0][axis] + 2*u*t*segment[1][axis] + t*t*segment[2][axis]);
    }).slice(index ? 1 : 0)
  );
  function waterline(amplitude, offset, phase) {
    return spine.map(([x,y], i) => {
      const rise = amplitude * (Math.sin(x/9 + phase) + .34*Math.sin(x/4.7 + phase*2));
      return (i ? "L" : "M") + x.toFixed(1) + " " + (y + rise + offset).toFixed(1);
    }).join("");
  }
  function riverSurface(count) {
    const strength = [3.15, 2, .92, 0][count];
    const id = "kaifeng-water-" + ++drawingId;
    const water = "M-5 116q40 -27 85 -20 53 10 83 -19 21 -22 59 -24 39 -4 83 -29v19q-36 31 -83 34 -26 1 -51 25 -33 23 -81 18-59 -10 -95 20z";
    const crests = [4, 8, 12, 16].map((offset, index) => {
      const phase = index * .45;
      return `<path class="kf-crest" d="${waterline(strength, offset, phase)}" stroke="${index % 2 ? "#dce4c8" : "#eaf0d9"}" stroke-width="${index === 2 ? 1.35 : .85}"/>`;
    }).join("");
    return `<svg class="kf-water" viewBox="0 0 300 180" preserveAspectRatio="none" aria-hidden="true">
      <defs><clipPath id="${id}"><path d="${water}"/></clipPath></defs>
      <g clip-path="url(#${id})" fill="none"><g class="kf-current">${crests}</g></g>
    </svg>`;
  }

  function clueList(w) {
    return `<aside class="kf-clues" aria-label="河岸线索"><h3>线索</h3><ol>${sites.map((site,i) =>
      `<li class="${w.placed.includes(i) ? "is-found" : ""}"><span class="kf-clue-index">${numerals[i]}</span><span>${site.clue}</span></li>`
    ).join("")}</ol></aside>`;
  }
  function mapSite(site, i, w) {
    const done = w.placed.includes(i);
    const recent = done && w.placed[w.placed.length - 1] === i;
    return `<button type="button" class="kf-site kf-site-${i}${done ? " is-found" : ""}${recent ? " kf-new" : ""}" data-drop="${i}" aria-label="${site.name}轮廓，${done ? "已归位" : "待归位"}"${done ? " disabled" : ""}>
      <span class="kf-site-art">${CityArt(site.art)}</span><span class="kf-site-mark">${site.mark}${done ? " ✓" : ""}</span>
    </button>`;
  }
  function riverMap(w) {
    const count = w.placed.length;
    const base = CityArt("kaifengBank").replace('preserveAspectRatio="xMidYMid meet"', 'preserveAspectRatio="none"');
    return `<div class="kf-layout">${clueList(w)}<div class="kf-map" data-level="${count}">
      ${base}${riverSurface(count)}
      <span class="kf-map-title" aria-hidden="true">开封府 · 黄河堤</span>
      ${sites.map((site,i) => mapSite(site,i,w)).join("")}
    </div></div><div class="kf-legend"><span>历史河堤示意 · 非实际比例</span><span>${["河水起伏","水势渐缓","微波轻漾","河面平静"][count]}　${count}/3</span></div>`;
  }
  function tray(w) {
    return `<div class="kf-tray" aria-label="待归位图标">${[2,0,1].map(i => {
      const done = w.placed.includes(i);
      return token(i, CityArt(sites[i].art) + '<span>' + sites[i].name + (done ? " ✓" : "") + '</span>', done, "kf-token");
    }).join("")}</div>`;
  }
  // "安若泰山，固如磐石" is a passage from Yu Qian's inscription on the iron rhinoceros.
  function inscription() {
    const rows = ["安若泰山","固如磐石"];
    const glyphs = rows.map((row, r) => Array.from(row).map((char, c) =>
      `<text x="${95+c*13}" y="${72+r*14}" class="kf-glyph" style="--order:${r*4+c}">${char}</text>`
    ).join("")).join("");
    const rhino = CityArt("rhino").replace('viewBox="0 0 300 180"', 'viewBox="75 38 166 72"').replace("</svg>",
      `<g transform="rotate(-4 115 80)"><rect x="89" y="60" width="58" height="31" rx="3" fill="#626a52" stroke="#c3b47e" stroke-width=".75"/>${glyphs}</g></svg>`);
    return `<figure class="kf-rubbing"><div>${rhino}</div><figcaption>犀背铭文节选<br><strong>安若泰山，固如磐石。</strong></figcaption></figure>`;
  }
  window.kaifengGame = w => `<section class="kf-game">${stage("依图归位，平息河波")}${riverMap(w)}${tray(w)}${statusLine()}</section>`;
  window.kaifengFinal = w => `<section class="kf-game kf-final">${stage("三物归位，黄河安澜")}${riverMap(w)}${inscription()}</section>`;
})();
