/* Original line illustrations for the Yellow River cultural journey. */
(() => {
  "use strict";
  const ink = "#493d2c",
    dark = "#413c2b",
    sage = "#829078",
    teal = "#37665f",
    ochre = "#b48b4f",
    paper = "#f4ead4";
  let serial = 0;
  const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const path = (d, fill = "none", stroke = ink, width = 1.35, attrs = "") =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${attrs}/>`;
  const circle = (x, y, r, f, s = "none", w = 0.9) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const g = (s, tr, attrs = "") => `<g transform="${tr}" ${attrs}>${s}</g>`;
  const outline = (shape, fill, id) =>
    path(shape, fill) + path(shape, `url(#${id}h)`, "none");
  const shade = (x, y, rx, ry, id) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id}shadow)"/>`;
  const defs = (id) => `<defs>
  <pattern id="${id}h" width="6" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(19)"><path d="M.4 -1V2.8 M3.5 4v3.2" stroke="#443a2b" opacity=".25" stroke-width=".7"/></pattern>
  <pattern id="${id}ru" width="22" height="10" patternUnits="userSpaceOnUse"><path d="M0 1h19v7H4V4h11 M1 10V2" fill="none" stroke="#d5bd89" stroke-width=".9"/></pattern>
  <pattern id="${id}jade" width="21" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)"><rect width="21" height="18" fill="#a6ab84"/><g stroke="#e1cfab" stroke-width=".7" stroke-linejoin="round"><path fill="#497b73" d="M0 0h7L5 6 0 8z"/><path fill="#748f77" d="m7 0 9 .5-2 6-9-.5z"/><path fill="#759e8b" d="M16 .5l5-.5v7l-7-.5z"/><path fill="#57877f" d="m0 8 5-2 4 7-9 1z"/><path fill="#37675e" d="m5 6 9 .5.5 6-5.5.5z"/><path fill="#9aac90" d="m14 6.5 7 .5v8l-6.5-2.5z"/><path fill="#81977f" d="m0 14 9-1-1.5 5H0z"/><path fill="#4c7463" d="m9 13 5.5-.5L21 15v3H7.5z"/></g></pattern>
  <radialGradient id="${id}shadow"><stop stop-color="#554632" stop-opacity=".20"/><stop offset="1" stop-color="#554632" stop-opacity="0"/></radialGradient>
  </defs>`;
  const waves = (x, y, count = 3) =>
    g(
      times(count, (i) =>
        path(
          `M${i * 4} ${i * 3.4}q14 -5 24 -1t26 -1 q9 -3 18 -2`,
          "none",
          "#84968a",
          0.8,
        ),
      ),
      `translate(${x} ${y})`,
    );
  const cloud = (x, y, k = 1) =>
    g(
      path(
        "M0 15q9 -5 16 -2-5 -7 4 -11 11 -5 14 2 9 -6 14 -1 5 4 1 7 10 -1 15 4h-29q-7 -1 -6 -5 1 -3 5 -2 M7 18q20 -3 32 0t29 -2",
        "none",
        "#9b967e",
        1,
      ),
      `translate(${x} ${y}) scale(${k})`,
    );
  const curl = (x, y, flip = 1) =>
    g(
      path(
        "M0 0q6 -5 14 -3 9 4 17 1l3 -4 -8 2q-8 2 -12 -2 -6 -2 -9 1l5 4q3 -2 6 0l6 3-4 4-6 -2 -2 -3 -4 2 -4 -1 M5 9l-4 6 7 -1 2 -4 5 2 4 -2",
        "none",
        "#dfca9b",
        1.7,
      ),
      `translate(${x} ${y}) scale(${flip} 1)`,
    );
  function ding(id) {
    const foot = "M-6 -4q2 15 -1 34l-5 8q6 3 14 0l2 -8 2 -33z";
    const body = "M86 62q-1 35 10 55 8 19 53 22 43 -1 55 -20 13 -22 12 -58z";
    return (
      shade(151, 171, 89, 8, id) +
      g(outline(foot, "#786e50", id), "translate(148 123) scale(.75 .8)") +
      g(outline(foot, sage, id), "translate(103 131)") +
      g(outline(foot, sage, id), "translate(198 131) scale(-1 1)") +
      times(2, (i) =>
        g(
          path(
            "M-7 0l-2 -31q-1 -9 10 -10 10 -1 11 8V0h-6l-1 -30q0 -4 -4 -4 -5 0 -4 5l2 28z",
            "#9a9470",
          ) + path("M-5 -2l-2 -29q0 -5 4 -7", "none", paper, 0.9),
          `translate(${i ? 191 : 106} 62)`,
        ),
      ) +
      outline(body, "#86907a", id) +
      path(
        "M87 64q8 48 19 58 26 20 61 12 33 -3 48 -43-4 35 -18 42-37 19 -76 5-28 -6 -34 -37z",
        "#586653",
        "none",
      ) +
      path("M86 63q62 -12 132 0-37 13 -132 0z", "#686649") +
      path("M84 61q64 -11 135 0v5q-64 10 -135 -1z", "#b29e70") +
      path("M89 71q61 9 124 -1l-1 12q-61 8 -121 0z", "#5e6552") +
      path("M89 71q61 9 124 -1l-1 12q-61 8 -121 0z", `url(#${id}ru)`, "none") +
      path("M94 84q57 10 117 0M96 117q57 20 108 0", "none", "#c1af82", 2) +
      g(curl(0, 0) + curl(72, 0, -1), "translate(115 96)") +
      path("M146 92l5 -5 5 5v24l-5 7 -5 -7z", "#71745c", "#d5be85", 1.3) +
      times(7, (i) =>
        path(`M${103 + i * 15} 123q2 5 4 6`, "none", "#beba93", 1),
      )
    );
  }
  function horse(id, riverScene=false) {
    const body =
      "M81 105q11 -22 43 -23 21 0 35 -8 9 -11 16 -29 6 -13 18 -19l1 -12 8 11 6 1 6 -9 -1 15 2 8 16 10q2 4 -2 8l-9 3 -16 -7q-8 2 -9 11l-1 26q-1 15 -12 25 -12 13 -40 12 -36 8 -54 -5z";
    return (
      (riverScene ? "" : cloud(8, 34, 0.83) +
      cloud(217, 95, 0.8) +
      waves(17, 151, 4) +
      waves(107, 159) +
      waves(211, 146)) +
      path(
        "M94 102q-17 -15 -27 -4 -13 14 -29 9 11 12 28 3 -2 10 -25 16 18 8 34 -8 2 8 -10 12 21 3 29 -20z",
        "#828174",
      ) +
      outline(
        "M102 112l16 11 0 10-19 14 -8 14 -9 1 4 -8 4 -11 14 -14 -14 -6z",
        "#98947d",
        id,
      ) +
      outline(
        "M160 109l13 9 -2 17 17 6 8 -3 6 4-5 5-12 0 -26 -8 1 -16 -13 -6z",
        "#9b9580",
        id,
      ) +
      outline(body, "#d6caa7", id) +
      outline(
        "M93 111q0 15 12 23l17 5 -1 13 -9 8 -5 0 1 4 11 1 9 -8 5 -20 -19 -10 -1 -11",
        "#ccbd96",
        id,
      ) +
      outline(
        "M178 99q7 12 17 12l16 -10 9 8 -2 18 3 5 -4 8 -5 -3 0 -7 2 -6 -1 -10 -6 -3 -17 12q-13 2 -25 -8",
        "#d4c39d",
        id,
      ) +
      path(
        "M188 30q-13 2 -24 20 -5 8 -18 12l9 -1q-8 8 -20 12l11 -1 -13 8 12 -1q19 -3 27 -22z",
        "#656456",
      ) +
      times(7, (i) =>
        path(
          `M${186 - i * 2} ${33 + i * 2}q-5 16 -16 23`,
          "none",
          "#c9bb96",
          0.9,
        ),
      ) +
      path(
        "M195 27q-5 -10 -13 -16 M187 19l2 -9 M202 26q2 -9 9 -14",
        "none",
        ink,
        1.6,
      ) +
      path("M202 36q4 -1 7 2l-6 1z", ink) +
      circle(225, 50, 1.35, ink) +
      path(
        "M195 42q3 8 13 7 M175 68q-3 19 -12 26 M187 79q-4 21 -13 26 M95 108q9 -13 20 -11 M92 102q9 -14 23 -13",
        "none",
        "#7e745b",
        1.1,
      ) +
      g(
        path("M-18 7l7 -20 32 4-5 21z", "#a79566") +
          path("M-15 4l6 -14 27 3-4 15z", "#d5c695") +
          times(7, (i) =>
            circle(
              -8 + (i % 4) * 5,
              -4 + Math.floor(i / 4) * 5,
              1.3,
              i % 2 ? paper : ink,
              ink,
              0.55,
            ),
          ),
        "translate(141 79)", riverScene ? 'class="back-pattern"' : "",
      )
    );
  }
  function jade(id) {
    const body =
      "M67 99q26 -43 59 -47 31 -4 60 18 28 18 50 10 25 -9 42 -32-12 37 -37 47-31 12 -64 -6-27 -16 -49 -11-23 4 -42 34z";
    const head =
      "M32 95l17 -10 15 4 13 -7 18 6-2 14 11 9-1 11-16 12 -31 3 -23 -10 -9 -15z";
    return (
      shade(153, 129, 117, 12, id) +
      path(body, `url(#${id}jade)`, "#616e58", 2) +
      path(
        "M77 101q24 -37 55 -39 29 -2 54 16 49 31 83 -14",
        "none",
        "#c7bb96",
        1.4,
      ) +
      path(head, `url(#${id}jade)`, "#626d56", 2) +
      path("M31 108q12 -13 26 -6l10 4q14 -16 28 -8", "none", "#c2ba95", 2.6) +
      path(
        "M34 116l16 -9 11 6-8 8-12 -1z M72 111l15 -9 9 6-6 6-15 4z",
        "#468478",
        "#d5c398",
        1.8,
      ) +
      circle(49, 114, 4.5, "#ddd0a2", "#59877b", 1.2) +
      circle(83, 110, 4.5, "#ddd0a2", "#59877b", 1.2) +
      path("M61 117l8 -7 4 11-7 6z", "#97a588", "#c4b893", 1) +
      path("M41 127q29 11 54 -9 M46 130q22 7 39 -1", "none", "#c9c09f", 1.25)
    );
  }
  function dotBar(a, b, horiz, n, filled) {
    return g(
      path(`M0 0${horiz ? "H" : "V"}${(n - 1) * 8}`, "none", ink, 0.8) +
        times(n, (i) =>
          circle(
            horiz ? 8 * i : 0,
            horiz ? 0 : 8 * i,
            2.5,
            filled ? ink : paper,
            ink,
            0.9,
          ),
        ),
      `translate(${a} ${b})`,
    );
  }
  function hetu(id) {
    const roll = "M29 42Q87 25 144 39l2 113q-59 -15 -114 1z";
    const square = "M151 39q60 -15 115 0l2 114q-56 -14 -119 -1z";
    return (
      shade(150, 153, 133, 9, id) +
      outline(roll, "#e6d7b2", id) +
      outline(square, "#e6d7b2", id) +
      path(
        "M37 47q53 -14 102 -5l2 103q-52 -10 -103 0z",
        "#eee3ca",
        "#a59b7d",
        0.8,
      ) +
      path(
        "M156 44q47 -13 104 0l3 102q-59 -9 -108 -2z",
        "#eee3ca",
        "#a59b7d",
        0.8,
      ) +
      dotBar(63, 55, true, 7, false) +
      dotBar(83, 65, true, 2, true) +
      dotBar(87, 123, true, 1, false) +
      dotBar(67, 132, true, 6, true) +
      dotBar(51, 66, false, 8, true) +
      dotBar(60, 86, false, 3, false) +
      dotBar(115, 82, false, 4, true) +
      dotBar(124, 63, false, 9, false) +
      dotBar(71, 82, true, 5, true) +
      dotBar(71, 108, true, 5, true) +
      times(5, (i) =>
        circle(
          87 + [-5, 5, 0, -5, 5][i],
          95 + [-5, -5, 0, 5, 5][i],
          2.1,
          paper,
          ink,
        ),
      ) +
      g(
        times(4, (i) =>
          path(`M0 ${i * 23}h72 M${i * 24} 0v69`, "none", "#a79774", 0.7),
        ) +
          [4, 9, 2, 3, 5, 7, 8, 1, 6]
            .map((n, i) =>
              times(n, (j) =>
                circle(
                  (i % 3) * 24 + 7 + (j % 3) * 4.6,
                  Math.floor(i / 3) * 23 + 6 + Math.floor(j / 3) * 4.6,
                  1.45,
                  n % 2 ? paper : ink,
                  ink,
                  0.6,
                ),
              ),
            )
            .join(""),
        "translate(173 59)",
      ) +
      path("M144 40q4 -2 8 -1 M145 150q3 -1 7 0", "none", ink, 1.7)
    );
  }
  function rhino(id) {
    const body =
      "M58 98q-3 -26 15 -40 14 -13 39 -11 17 -11 40 -3 20 5 34 21 11 10 21 8l14 -6 -1 13 11 8 20 2 -7 11 -19 8 -16 2q-16 -2 -27 -8l-11 17 -9 7 -1 21 -11 6 -8 -3 0 -12 5 -18 -33 -2 -9 17 1 15 -14 4 -7 -3 4 -24 -11 -13 -2 15 -7 14 -12 1-2 -5 8 -17z";
    return (
      shade(150, 157, 101, 9, id) +
      path(
        "M63 77q-7 -3 -8 12 2 18 -5 27l-4 1 2 -7q4 -8 3 -21 0 -16 13 -20",
        "#66654f",
      ) +
      outline("M122 115l7 17 -2 16 -8 3 -7 -2 1 -14 -5 -12z", "#727463", id) +
      outline(
        "M176 108l8 17 -1 17 -9 5 -8 -1 1 -9 3 -9 -7 -11z",
        "#686e60",
        id,
      ) +
      outline(body, "#8b8c74", id) +
      path("M230 89q11 -9 14 -26 9 17 -1 31z", "#b8b399") +
      path("M217 77q-6 -5 -4 -12 9 3 11 9z", "#85856c") +
      path("M184 73q2 -13 9 -15 8 7 -1 17z", "#9e9b80") +
      path(
        "M187 70q2 -6 5 -8 M202 85q5 -4 11 -1 M222 101q12 0 20 -7 M221 99l8 -3",
        "none",
        dark,
        1.3,
      ) +
      circle(209, 86, 2.4, dark) +
      circle(236, 92, 1.4, dark) +
      times(9, (i) =>
        path(
          `M${74 + i * 11} ${62 - Math.sin(i * 0.45) * 7}q-9 16 -6 29`,
          "none",
          "#69705e",
          0.8,
        ),
      ) +
      path(
        "M102 55q-14 18 -8 38 2 15 16 26 M151 51q-8 22 -2 35 8 12 24 18 M185 79q-5 12 5 23 M75 88q-8 10 -6 18 M169 64q6 14 18 17",
        "none",
        "#595d4c",
        1.45,
      ) +
      path(
        "M102 58q-11 18 -5 36 M153 55q-6 21 0 31 M182 86l2 9",
        "none",
        "#c3baa0",
        1.1,
      ) +
      times(4, (i) =>
        path(`M${114 + i * 7} 59v13m2 -11 -4 3m0 3h5`, "none", "#c1bba1", 0.85),
      )
    );
  }
  function makeShellParts() {
    const parts = Array(6).fill("");
    const ridge = (part, coords) =>
      coords.forEach(([cx, cy, ang, size]) => {
        parts[part] += g(
          path(
            "M0 0q-4 -1 -6 -7-3 -8 3 -9 4 -6 8 -1 6 -2 7 4 2 7 -12 13z",
            "#e7dcc1",
            "#817b67",
            0.75,
          ) +
            path(
              "M0 -1l-2 -12 M1 -2l3 -13 M2 -2l7 -9",
              "none",
              "#b3a78c",
              0.65,
            ),
          `translate(${cx} ${cy}) rotate(${ang}) scale(${size})`,
        );
      });
    const body = (i) => ({
      x: 63 + i * 5.6,
      y: 104 - 19 * Math.sin(i * 0.16) - i * 0.55,
    });
    for (let i = 0; i < 33; i++) {
      const { x, y } = body(i);
      const part = i < 8 ? 1 : i < 25 ? 3 : 5;
      ridge(part, [[x, y, 45 + 13 * Math.cos(i * 0.34), 0.68 - i * 0.012]]);
      if (i < 26) ridge(part, [[x + 2, y + 4, 62, 0.56 - i * 0.011]]);
    }
    ridge(0, [
      [56, 104, -80, 0.86],
      [48, 102, -89, 0.8],
      [42, 107, -112, 0.73],
      [35, 109, -80, 0.61],
      [49, 94, 12, 0.67],
      [56, 93, -5, 0.68],
      [61, 87, 37, 0.59],
      [69, 84, 37, 0.52],
      [45, 114, 145, 0.55],
      [52, 113, 65, 0.58],
      [61, 107, 28, 0.68],
    ]);
    [
      [93, 82, -1],
      [122, 91, 1],
      [178, 86, -1],
      [193, 98, 1],
    ].forEach(([x, y, s], limb) =>
      ridge(limb < 2 ? 2 : 4,
        timesArray(6, (i) => [
          x + (i < 3 ? i * 2 : 6 + (i - 3) * 5) * s,
          y + i * 3.7 * s,
          i * 15 * s,
          0.55 - i * 0.018,
        ]),
      ),
    );
    return parts;
  }
  function shell(id) {
    const parts=window.ShellParts;
    return shade(151, 117, 113, 17, id) + [1,3,5,0,2,4].map(i=>parts[i]).join("");
  }
  const timesArray = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
  function copper(id) {
    return (
      shade(144, 131, 76, 11, id) +
      path("M73 107l20 -42 105 -14 26 43 -24 25 -99 16z", "#b28356") +
      outline("M94 66l100 -14 10 39 -107 23z", "#ca9e6b", id) +
      outline("M98 115l107 -23 19 2 -24 25 -99 16z", "#8c6c48", id) +
      path(
        "M100 111l96 -20 M77 107l14 -28 M111 128l78 -13",
        "none",
        "#dfbb86",
        1.2,
      ) +
      times(14, (i) =>
        path(
          `M${104 + i * 6} ${78 + (i % 3) * 5 - i * 0.65}l4 -1`,
          "none",
          "#9e794f",
          0.9,
        ),
      )
    );
  }
  function furnace(id) {
    const body =
      "M108 49l2 -15q39 -12 78 0l2 15q-4 21 9 42 24 43 5 62-47 16 -105 0-17 -23 4 -65 11 -19 5 -39z";
    return (
      shade(151, 162, 85, 9, id) +
      outline(body, "#ac8760", id) +
      path("M108 37q42 -13 81 0l-1 6q-42 9 -80 -1z", "#bda176") +
      path("M110 35q38 -10 75 0-36 8 -75 0z", "#554a35") +
      [
        "M110 50q40 9 78 0",
        "M106 81q45 7 89 0",
        "M98 101q52 10 104 0",
        "M94 124q57 9 111 0",
        "M100 148q54 9 103 0",
      ]
        .map((d) => path(d, "none", "#7f684b", 1.5))
        .join("") +
      times(6, (i) =>
        path(
          `M${107 + i * 16} 104l-1 18 M${110 + i * 14} 83l-1 17`,
          "none",
          "#83694a",
          1,
        ),
      ) +
      path(
        "M125 150v-18q0 -22 25 -24 25 0 25 24v18q-25 5 -50 0z",
        "#4c402f",
        "#c1a177",
        3,
      ) +
      path(
        "M135 147q-7 -9 3 -20 0 7 5 7 6 -8 6 -17 12 10 12 19l5 -8q8 13 -4 20z",
        "#c57e3a",
        "#9d602e",
        1,
      ) +
      path("M145 146q0 -4 6 -12 1 5 4 6l3 -3 2 8z", "#f4bd67", "none") +
      path(
        "M124 29q-9 -9 4 -17 M149 29q9 -8 1 -18 M170 30q-4 -6 5 -12",
        "none",
        "#a5a28a",
        1,
      )
    );
  }
  const tree = (x, y, k) =>
    g(
      path("M0 0l1 -16 M1 -13l-4 -4 M1 -15l4 -6", "none", ink, 1.2) +
        path(
          "M-8 -14l4 -5-3 1 5 -6-2 1 5 -9 4 8-2 -1 5 6-3 0 6 5q-8 4 -19 0z",
          "#99a086",
          "#646e56",
          1,
        ) +
        path("M-4 -18l5 -2 M-2 -22l4 -2", "none", "#647057", 0.65),
      `translate(${x} ${y}) scale(${k})`,
    );
  function temple() {
    return (
      path("M-27 10l15 6 36 -8 -14 -6z", "#c6b791") +
      path("M-19 7v-17l17 4v20z M-2 -6l20 -8v21l-20 6z", "#c7b58f") +
      path("M-28 -11q16 -3 25 -13l17 -5q1 9 13 12l-24 11z", "#85816b") +
      times(7, (i) =>
        path(
          `M${i * 3 - 6} ${-22 - i * 0.65}q1 6 9 10`,
          "none",
          "#b8b396",
          0.7,
        ),
      ) +
      times(4, (i) =>
        path(`M${i * 5} ${-5 - i * 1.6}v14`, "none", "#615c47", 1.1),
      ) +
      path("M-12 8V-3l5 1v11z", "#766e54")
    );
  }
  function stele() {
    return (
      path("M-18 9l-3 4 5 3 34 -2 3 -3 -5 -3z", "#aa9c7c") +
      path("M-14 9v-29l4 -5 17 -3 7 4 1 31z", "#c0b596") +
      path("M7 -28l7 4 1 31 -4 3 -1 -33z", "#8d876e") +
      path("M-10 4v-21l4 -4 11 -1 2 3 1 22z", "#a89f80", "#e0d4ae", .8) +
      times(4, i => times(4, j => path(
        `M${-7 + i * 3.6} ${-14 + j * 3.6 - i * .4}v2.3m-1.1 -1.7h2`,
        "none", "#ece0ba", .6,
      )))
    );
  }
  function kaifeng(id, interactive = false) {
    const bank =
      "M-5 116q40 -27 85 -20 53 10 83 -19 21 -22 59 -24 39 -4 83 -29";
    const water =
      "M-5 116q40 -27 85 -20 53 10 83 -19 21 -22 59 -24 39 -4 83 -29v19q-36 31 -83 34 -26 1 -51 25 -33 23 -81 18-59 -10 -95 20z";
    return (
      path("M0 0h300v180H0z", "#ece4ce", "none") +
      times(7, (i) =>
        path(
          `M${-10 + i * 52} 21q11 -8 14 -16l6 8 7 -4 12 13 5 -4 9 5`,
          "none",
          "#a7a68c",
          0.95,
        ),
      ) +
      times(10, (i) =>
        path(
          `M${18 + i * 31} ${27 + (i % 3) * 4}l12 -1 8 1`,
          "none",
          "#acaa90",
          0.65,
        ),
      ) +
      path(water, "#a6b9a8", "#8b9d8d", 0.9) +
      path(bank, "none", "#7d907c", 1.2) +
      (interactive ? "" : times(4, (i) =>
        g(path(bank, "none", "#d5ddc6", 0.65), `translate(0 ${4 + i * 4})`),
      )) +
      path(
        "M-4 155q58 -36 94 -29t80 -11q35 -28 73 -29 20 -2 62 -27",
        "none",
        "#ada482",
        1.15,
        'stroke-dasharray="4 3"',
      ) +
      path(
        "M9 80q42 -15 63 -12t57 -21l18 -2 M107 173q14 -22 25 -33 10 -11 31 -17t58 -23",
        "none",
        "#aa9872",
        1.1,
        'stroke-dasharray="2 2"',
      ) +
      times(5, (i) => tree(15 + i * 9, 68 + (i % 2) * 5, 0.5)) +
      times(5, (i) => tree(173 + i * 7, 40 + (i % 2) * 4, 0.45)) +
      times(6, (i) => tree(242 + i * 8, 136 + (i % 3) * 3, 0.47)) +
      (interactive ? "" :
        g(temple(), "translate(73 59) scale(.9)") +
        g(temple(), "translate(99 65) scale(.46)") +
        g(rhino(id), "translate(177 79) scale(.22)") +
        g(stele(), "translate(151 150) scale(.82)")
      ) +
      times(18, (i) =>
        path(
          `M${9 + ((i * 83) % 282)} ${152 + ((i * 17) % 24)}q2 -3 4 -4m-1 3 3 -2`,
          "none",
          "#a79e81",
          0.8,
        ),
      )
    );
  }
  const art = {
    ding,
    horse,
    riverHorse: id=>horse(id,true),
    jade,
    hetu,
    rhino,
    shell,
    kaifeng,
    kaifengBank: id => kaifeng(id, true),
    kaifengTemple: () => g(temple(), "translate(150 107) scale(3.15)"),
    kaifengStele: () => g(stele(), "translate(150 105) scale(3.1)"),
    copper,
    furnace,
  };
  window.ShellParts = Object.freeze(makeShellParts());
  window.CityArt = (key) => {
    if (!Object.prototype.hasOwnProperty.call(art, key)) return "";
    const id = "hhIllustration" + ++serial + "-";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 180" aria-hidden="true" focusable="false" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">${defs(id)}${art[key](id)}</svg>`;
  };
})();
