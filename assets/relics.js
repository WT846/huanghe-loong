(() => {
  "use strict";

  // Adjacent segments share the same curved seam in reverse order.
  const dragonParts = [
    {
      name: "濮阳 · 蚌塑龙首",
      v: "12 5 146 193",
      color: "#e9d4a2",
      ink: "#66513a",
      pattern: "pearl",
      shape:
        "M114 86 Q119 76 124 70 Q132 72 137 77 Q130 82 137 85 Q142 87 142 92 L136 102 Q130 104 125 109 Q118 116 119 125 Q111 122 105 124 Q96 123 93 129 Q85 135 72 136 Q65 137 57 135 L45 137 Q35 138 32 133 L42 132 L35 130 Q29 131 24 124 Q19 119 26 113 L32 107 Q39 106 47 107 Q54 104 59 99 L67 91 L73 82 Q86 73 100 78 L111 74 Z",
      detail: `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path fill="#d9bd80" d="M92 80Q83 65 84 51L71 37 82 44 80 27Q87 37 89 49L95 60 97 51 101 43 102 54 97 69 104 80Z"/>
        <path fill="#e7cb8d" d="M103 79Q108 65 116 57L121 37 128 24 126 43 132 38 140 22 139 39 130 50 124 53 119 64 137 61 151 47 146 61 135 68 119 70 113 82Z"/>
        <path fill="#e1c38e" d="M99 81L110 71 122 70 115 80 130 76 125 89 114 97 108 109 110 119 103 115 99 126 94 118"/>
        <path d="M121 83L110 91 106 101M118 93L112 103M103 89L98 97"/>
        <path fill="#e8ce96" d="M48 128Q65 131 78 121L87 116Q87 124 77 129Q65 137 46 135L38 134Z"/>
        <path fill="#f6e7c4" d="M42 122L47 132 49 123M57 123L60 129 65 121"/>
        <path d="M26 119Q28 110 38 112L45 115 62 111Q70 104 79 103M64 106Q70 96 81 96M68 94Q78 84 90 87L94 84"/>
        <path fill="#f6eace" d="M72 99Q81 90 91 95Q88 101 78 102Z"/><circle cx="83" cy="98" r="2.2" fill="#392f27"/>
        <path d="M69 88Q80 78 93 84M91 103Q88 110 82 113M90 107L92 111M28 119L32 117 35 118"/>
        <path d="M37 114C14 100 12 79 27 72C37 67 43 74 38 78M33 116C12 108 7 97 9 91M47 131C31 143 21 166 35 173Q46 176 49 164M66 133C45 155 63 165 51 183M83 130Q83 143 73 151L75 142 64 154 66 145"/>
      </g>`,
    },
    {
      name: "开封 · 铁犀水纹",
      v: "120 12 110 172",
      color: "#819a92",
      ink: "#324f4d",
      pattern: "water",
      shape:
        "M124 70 C145 44 162 24 189 27 Q207 28 216 42 Q212 47 215 52 Q225 53 222 60 L216 69 Q210 69 206 72 C195 49 179 50 166 64 Q148 84 136 102 L142 92 Q142 87 137 85 Q130 82 137 77 Q132 72 124 70Z",
      detail: `<g stroke-linejoin="round" stroke-linecap="round">
        <path fill="#859b8d" d="M133 60L131 47 140 53 141 39 150 45 152 31 163 37 169 20 177 28 185 16 191 27 204 19 203 29Q169 19 133 60Z"/>
        <path fill="#94ab9b" d="M158 72Q153 89 162 100L177 111Q182 117 175 133L181 139 190 138 197 142 185 144 194 148 190 150 179 146 184 153 181 157 174 148 169 150 162 154 164 149 170 143 168 138 169 122 153 114Q136 105 139 94Z"/>
        <path fill="none" d="M145 96Q143 105 156 111L171 120 173 132M144 101L151 102M173 142L179 146M157 78Q166 59 178 55M137 88Q150 62 169 50"/>
        <path fill="#d9c38c" d="M157 54Q157 49 163 47L171 44 178 44 184 40 187 43 193 42 188 46 181 48 179 53 176 53 176 49 168 52 165 56 161 57 163 52Z"/>
      </g>`,
    },
    {
      name: "郑州 · 河图点阵",
      v: "198 29 130 169",
      color: "#e4c990",
      ink: "#705935",
      pattern: "dots",
      shape:
        "M216 42 C233 59 231 82 243 105 C258 135 276 157 303 148 Q309 151 310 157 Q316 155 321 160 Q318 165 317 171 C276 196 236 166 217 128 C206 106 215 91 206 72 Q210 69 216 69 L222 60 Q225 53 215 52 Q212 47 216 42Z",
      detail: `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path fill="#c9a46b" d="M224 52L231 48 230 63 238 61 235 78 243 77 240 93 247 92 247 109 253 108 256 123 263 121 267 135 273 132 279 142 288 137 292 148 301 141 304 148Q269 161 243 105Q230 77 224 52Z"/>
        <path d="M217 76Q222 102 227 118Q242 158 271 170Q290 178 309 168M222 109L226 104M225 119L230 113M231 131L235 125M238 143L242 136M247 153L251 147M260 163L263 156M272 169L275 163M286 172L288 166"/>
      </g>`,
    },
    {
      name: "洛阳 · 绿松石镶嵌",
      v: "291 54 121 152",
      color: "#74a59a",
      ink: "#315c56",
      pattern: "jade",
      shape:
        "M303 148 C329 137 335 103 355 85 C368 71 389 66 409 75 Q405 83 409 86 Q416 88 414 93 Q409 96 406 103 C393 94 381 97 370 109 C356 125 348 155 317 171 Q318 165 321 160 Q316 155 310 157 Q309 151 303 148Z",
      detail: `<g stroke-linecap="round" stroke-linejoin="round">
        <path fill="#7aa193" d="M310 145L311 135 320 137 319 124 328 127 329 114 336 116 336 102 344 102 344 89 354 90 356 76 363 80 367 68 373 73 381 62 388 69 398 63 399 72Q371 65 352 87Q330 121 310 145Z"/>
        <path fill="#84ab9d" d="M350 137Q351 143 345 153L330 168Q326 174 337 179L360 180 369 186 378 184 387 187 374 190 383 194 380 196 369 192 372 198 368 201 361 191 353 190 345 193 347 189 353 186 332 186Q315 184 317 174L323 164 331 157 336 147Z"/>
        <path fill="none" d="M339 152L330 165Q317 177 329 181L346 182M363 187L370 191M324 159Q341 146 349 129M354 121Q365 94 389 88"/>
        <path fill="#d5c78d" d="M373 82Q382 78 388 78L392 81 398 78 399 81 394 85 390 85 388 89 384 89 385 86 382 86 377 90 374 90 378 84Z"/>
      </g>`,
    },
    {
      name: "三门峡 · 青铜云尾",
      v: "397 24 126 123",
      color: "#bb915d",
      ink: "#6c4d31",
      pattern: "bronze",
      shape:
        "M409 75 C432 83 444 104 463 101 C482 98 484 77 476 64 Q468 54 451 60 Q453 51 463 49 Q450 46 444 53 Q450 37 468 39 Q461 31 451 32 Q473 24 489 40 Q495 46 496 54 Q500 46 498 39 Q512 53 505 72 C511 102 492 130 465 132 C442 134 425 115 406 103 Q409 96 414 93 Q416 88 409 86 Q405 83 409 75Z",
      detail: `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path fill="#b88c54" d="M421 81L430 76 432 87 441 83 445 94 453 89 457 99 467 91 464 101Q448 105 421 81Z"/>
        <path d="M419 99Q443 125 465 125Q484 125 495 105M471 45Q487 49 491 65Q498 83 485 100M477 49L484 51M489 57L492 54M457 53Q473 46 484 66"/>
        <path d="M433 108L440 110 443 117M451 119L459 118 464 123M473 122L477 117"/>
      </g>`,
    },
  ];

  // Reconstruction of a side-on shell mosaic, built from hand-placed shell rows.
  // Hit regions follow the original illustration in its native 300 × 180 coordinates.
  const shellParts = [
    ["龙首","13 71 74 60","M27 109 Q37 88 70 79 M36 108 L51 119 67 109"],
    ["龙颈","54 68 61 50","M64 104 Q86 84 103 81"],
    ["前足","60 51 94 68","M93 82 L86 71 78 63 M122 91 L130 103 143 112"],
    ["龙身","100 63 111 52","M109 82 Q135 69 162 83 T199 103"],
    ["后足","146 55 76 74","M178 86 L170 74 158 66 M193 98 L201 110 215 118"],
    ["龙尾","196 91 58 26","M204 104 Q226 109 245 103"],
  ];

  function shellAssembly(parts) {
    const placed = new Set(parts);
    return root("12 47 246 88","西水坡蚌塑龙拼合示意",[1,3,5,0,2,4].map(i=>{
      const [name,,hit]=shellParts[i];
      return `<g role="button" tabindex="0" data-drop="${i}" aria-label="${name}，${placed.has(i)?"已归位":"待归位"}"><title>${name}</title><path d="${hit}" fill="none" stroke="transparent" stroke-width="11" stroke-linecap="round"/><g opacity="${placed.has(i)?1:.38}">${window.ShellParts[i]}</g></g>`;
    }).join(""));
  }
  let serial = 0;
  const root = (viewBox, label, body) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-label="${label}" style="display:block;overflow:visible">${body}</svg>`;
  const numeral = ["一", "二", "三", "四", "五", "六"];

  function definitions(id) {
    return `<defs>
      <pattern id="${id}pearl" width="15" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-17)"><path d="M0 2Q3 9 7.5 9Q13 9 15 2M-7.5-3Q-4 4 0 4Q5 4 7.5-3M7.5-3Q11 4 15 4" fill="none" stroke="#856f4b" stroke-width=".7"/><path d="M3 2Q5 6 7 7M5 1L8 6M9 1L8.5 6M12 2L10 6" fill="none" stroke="#f5e9c2" stroke-width=".85"/></pattern>
      <pattern id="${id}water" width="28" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)"><path d="M-7 3Q0-1 7 3T21 3T35 3M-5 6Q2 2 9 6T23 6T37 6M1 10Q8 7 13 9" fill="none" stroke="#d8ccaa" stroke-width=".95"/></pattern>
      <pattern id="${id}dots" width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(-22)"><path d="M3 3H12M3 11H12M3 3V11" stroke="#705933" stroke-width=".8"/><g stroke="#715a35" stroke-width=".85"><circle cx="3" cy="3" r="2.1" fill="#4b4537"/><circle cx="12" cy="3" r="2.1" fill="#f7ebce"/><circle cx="3" cy="11" r="2.1" fill="#f5e9c6"/><circle cx="12" cy="11" r="2.1" fill="#504b3d"/></g></pattern>
      <pattern id="${id}jade" width="28" height="19" patternUnits="userSpaceOnUse" patternTransform="rotate(23)"><g stroke="#4b6559" stroke-width="1"><path d="M0 0H9L11 8 1 9Z" fill="#91b4a8"/><path d="M9 0H19L18 7 11 8Z" fill="#558f88"/><path d="M19 0H28V10L18 7Z" fill="#9cbeae"/><path d="M0 10L11 8 9 19H0Z" fill="#5f9a92"/><path d="M11 8L18 7 22 19H9Z" fill="#b3c2a8"/><path d="M18 7L28 10V19H22Z" fill="#739f94"/></g></pattern>
      <pattern id="${id}bronze" width="21" height="19" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><path d="M0 2H17V15H5V6H13V11H9V9M1 18H20V0" fill="none" stroke="#795937" stroke-width="1.3"/><path d="M2 3H16" stroke="#e7cb92" stroke-width=".8"/></pattern>
      <pattern id="${id}shells" width="21" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)"><rect width="21" height="17" fill="#a69372"/><g stroke="#857459" stroke-width=".6">
        <path d="M.3 4.1Q.4 1 4 .5Q8.5-.4 9.5 2.4Q10.7 5.6 8.5 8.1Q7.7 9.1 5.9 8.6Q1.3 7 .3 4.1Z" fill="#ded2ad"/>
        <path d="M11.6 1Q15-.8 19.2 1.5Q22.3 3.9 19.8 7.1Q18.6 9 16.5 8.6Q12.4 6.8 11 4.8Q10 2.5 11.6 1Z" fill="#eee4c8"/>
        <path d="M2.5 10.7Q5.7 7.8 10.6 9.1Q14 10.1 13.1 13.1Q12.3 16.6 10.3 16.9Q7.7 17.1 4.3 14.9Q.9 13.7 2.5 10.7Z" fill="#e4d8b7"/>
        <path d="M14 10.9Q16.4 8.6 20.1 9.3Q23.7 11 22.6 13Q21 16.4 19.3 16.4Q16 16.5 14.4 14.5Q12.4 12.5 14 10.9Z" fill="#d2c39e"/></g>
        <path d="M2 3Q5 2 7 7M4 1.5Q7 2 8 6M12 2Q17 2 18 7M5 10Q9 10 10 15M7 9.6Q11 10 11.5 13.6M15 11Q18 10 19 15" stroke="#f9f0d5" stroke-width=".7" fill="none"/></pattern>
    </defs>`;
  }

  function art(type, index, active, id) {
    const d = type === "dragon" ? dragonParts[index] : shellParts[index];
    const tone = active ? d.ink || "#806b51" : "#a69d82";
    const outline = `<path d="${d.shape}" fill="${active ? d.color || "#d8caa8" : "#e2ddcb"}" stroke="${tone}" stroke-width="${active ? 1.9 : 1.3}" ${active ? "" : 'stroke-dasharray="4 3"'} />`;
    const pattern = `<path d="${d.shape}" fill="url(#${id}${d.pattern || "shells"})" opacity="${active ? 1 : 0.18}"/>`;
    let decoration = d.detail || "";
    if (type === "shell" && index === 0) {
      decoration =
        '<path d="M35 113Q49 123 66 122Q79 121 91 112" fill="none"/><circle cx="86" cy="92" r="4.3" fill="#7b7056"/><path d="M81 89Q86 84 93 88" fill="none"/>';
    }
    return `${outline}${pattern}<g stroke="${tone}" stroke-width="1.5" opacity="${active ? 1 : 0.36}">${decoration}</g>`;
  }

  function assembly(type, parts) {
    const dragon = type === "dragon";
    const pieces = dragon ? dragonParts : shellParts;
    const placed = new Set(parts || []);
    const id = "relic" + ++serial + "-";
    const targets = pieces
      .map((d, i) => {
        const active = placed.has(i);
        // Transparent extra stroke makes narrow seams and shell limbs easier to hit.
        return `<g data-drop="${i}" tabindex="0" role="button" aria-label="${d.name}，${active ? "已归位" : "待归位"}" style="cursor:pointer"><title>第${numeral[i]}片 · ${d.name}</title><path d="${d.shape}" stroke="transparent" stroke-width="15" fill="transparent"/>${art(type, i, active, id)}</g>`;
      })
      .join("");
    return root(
      dragon ? "0 6 525 203" : "10 31 499 164",
      dragon ? "五城纹样游龙拼图" : "西水坡蚌塑龙拼合示意",
      definitions(id) + targets,
    );
  }

  function piece(type, index) {
    if(type === "shell") {
      const part=shellParts[index];
      return part ? root(part[1],part[0],window.ShellParts[index]) : "";
    }
    const collection = dragonParts;
    const d = collection[index];
    if (!d) return "";
    const id = "relic" + ++serial + "-";
    return root(d.v, d.name, definitions(id) + art(type, index, true, id));
  }

  window.RelicArt = Object.freeze({
    dragon: (parts) => assembly("dragon", parts),
    shell: shellAssembly,
    piece,
  });
})();
