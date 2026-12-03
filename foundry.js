(() => {
  "use strict";

  const COLD = 740, MAX = 1320, LOW = 1000, HIGH = 1100;
  const STEADY_SECONDS = 3, POUR_SECONDS = 3.2;
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const inBand = t => t >= LOW && t <= HIGH;
  const phases = ["ore", "heat", "pour", "reveal"];

  function readWork(w) {
    const old = w.foundry || {};
    return {
      phase: phases.includes(old.phase) ? old.phase : w.loaded ? "heat" : "ore",
      temp: clamp(Number(old.temp) || COLD, COLD, MAX),
      fill: clamp(Number(old.fill) || 0, 0, 1),
      steady: 0
    };
  }

  function temperatureStep(model, blowing, dt) {
    const before = model.temp;
    const speed = blowing ? (before < 960 ? 152 : 63) : -25;
    model.temp = clamp(before + dt * speed, COLD, MAX);
    if (!inBand(model.temp)) model.steady = 0;
    else {
      const insideTime = inBand(before) ? dt : Math.abs((model.temp - (before < LOW ? LOW : HIGH)) / speed);
      model.steady = Math.min(STEADY_SECONDS, model.steady + insideTime);
    }
    if (model.steady >= STEADY_SECONDS) model.phase = "pour";
  }

  const scene = () => `<svg class="fd-scene" viewBox="0 0 360 198" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="fd-clay" x1="0" y1=".2" x2="1" y2=".6" gradientUnits="objectBoundingBox"><stop stop-color="#81654c"/><stop offset=".3" stop-color="#bd9368"/><stop offset=".54" stop-color="#dbb688"/><stop offset=".81" stop-color="#a77c55"/><stop offset="1" stop-color="#735742"/></linearGradient>
      <linearGradient id="fd-stone"><stop stop-color="#806b53"/><stop offset=".46" stop-color="#bea581"/><stop offset="1" stop-color="#8a7358"/></linearGradient>
      <linearGradient id="fd-fire" x1="0%" x2="0%" y1="0%" y2="100%"><stop class="fd-flame-tip"/><stop offset=".58" class="fd-flame-main"/><stop offset="1" stop-color="#ae4f27"/></linearGradient>
      <radialGradient id="fd-light"><stop class="fd-light-core"/><stop offset=".48" stop-color="#e7aa40" stop-opacity=".48"/><stop offset="1" stop-color="#f0b346" stop-opacity="0"/></radialGradient>
      <linearGradient id="fd-metal"><stop stop-color="#dd7627"/><stop offset=".33" stop-color="#f6bd52"/><stop offset=".64" stop-color="#fff5b0"/><stop offset="1" stop-color="#e3922d"/></linearGradient>
      <pattern id="fd-grog" width="13" height="11" patternUnits="userSpaceOnUse"><path d="M1 4l3-1m4 4h2M9 1h1" fill="none" stroke="#68523c" stroke-width=".7" opacity=".33"/></pattern>
      <pattern id="fd-border" width="10" height="8" patternUnits="userSpaceOnUse"><path d="M0 1h8v5H3V3h3M0 7h10" fill="none" stroke="#ead0a4" stroke-width=".8"/></pattern>
      <clipPath id="fd-mold-cut"><path d="M227 150q21-6 48 0l-5 31q-18 11-38 0z"/></clipPath>
    </defs>
    <g fill="none" stroke="#948668" stroke-linecap="round" opacity=".4">
      <path d="M3 124q19-12 33-11l32-22 20 6 22-12 24 14 20-5 26 12 18-20 13 6 23-21 13 9 18-12 26 15 22-6 21 13 26-6" stroke-width="1"/>
      <path d="M7 131l46-13 28-17 15 4m98-6 30-16 11-12m9 9-15 12m33-20 16 16 18 6m-220 7-19 14m56-7 17 4m178-15 20 5" stroke-width=".7"/>
      <path d="M4 173q52-16 90-10m144 0q46-2 111 10M17 178q32-7 54-6m220 5 42 4"/>
    </g>
    <ellipse class="fd-ambient" cx="156" cy="125" rx="146" ry="91" fill="url(#fd-light)"/>
    <g class="fd-workshop" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="151" cy="175" rx="76" ry="7" fill="#6c5f43" opacity=".18"/>
      <path d="M86 158l17-48q49-13 85-1l19 51-7 13q-52 13-109-1z" fill="url(#fd-stone)" stroke="#665641" stroke-width="1.8"/>
      <path d="M94 137q54 7 104-1m-109 20q53 8 113-1m-91-43-4 22m21-23-1 24m50-26 4 27m2 3 9 16m-73-16-4 18m-16 2-4 12m94-14 5 13" stroke="#7a654d" fill="none" stroke-width="1.3"/>
      <path d="M120 167v-10q0-30 26-31 28 0 30 31v10q-24 7-56 0z" fill="#44392d" stroke="#c4a17a" stroke-width="3"/>
      <ellipse class="fd-hearth" cx="148" cy="158" rx="25" ry="11" fill="url(#fd-light)"/>
      <g class="fd-flames"><path d="M126 165q-8-8 1-20 0 6 4 9 7-9 6-21 6 7 9 14 6-7 8-24 9 10 6 24 4-1 8-11 1 8 1 14 8-4 9-12 5 16-6 27z" stroke="#ac622e" stroke-width=".6" fill="url(#fd-fire)"/><path d="M137 165q-5-6 1-13 1 6 5 7 7-8 9-17 6 8 4 15 2 0 6-6 4 9-3 14z" class="fd-inner-fire"/></g>
      <g class="fd-crucible">
        <path d="M91 69q46-15 95-5l9 2 19-7-5 15-14 9q-3 34-26 45-22 11-48 0-22-12-28-44z" fill="url(#fd-clay)" stroke="#69503a" stroke-width="2"/>
        <path d="M91 69q46-15 95-5l9 2 19-7-5 15-14 9q-3 34-26 45-22 11-48 0-22-12-28-44z" fill="url(#fd-grog)"/>
        <path d="M91 69q46-13 100-2l20-6-4 7-16 6q-52 13-97 2z" fill="#71563c" stroke="#a78660" stroke-width="1.4"/>
        <path d="M97 70q46-10 89-2l12-1-10 5q-48 10-91-2z" fill="#44382c"/>
        <path class="fd-pool" d="M98 70q46-9 89-1l10-2-10 5q-44 9-89-2z" fill="url(#fd-metal)"/>
        <g class="fd-solid" stroke="#7e5535" stroke-width="1.3"><path d="M126 66l5-12 26-5 10 7-5 13-25 3z" fill="#bc8457"/><path d="M131 54l23 5 13-3-10-7z" fill="#dbab73"/><path d="M154 59l-2 12m-21-17 6 18" fill="none"/></g>
        <path d="M96 78q55 12 98-2l-1 7q-47 15-96 2z" fill="#84664a" stroke="#71593f" stroke-width="1"/><path d="M96 78q55 12 98-2l-1 7q-47 15-96 2z" fill="url(#fd-border)"/>
        <path d="M101 92q37 10 85-1m-79 13q8 15 19 20m54-28q-5 16-14 23" fill="none" stroke="#d5b383" stroke-width="1.6"/>
        <path d="M121 101q9-7 13 0t13 0q9-9 22-2m-47 2q4 6 9 2m31-4q3 5 7 1" fill="none" stroke="#7b6247" stroke-width="2"/>
      </g>
      <g class="fd-impact"><path d="M114 58l-8-7m23 0-4-10m36 7 4-9m10 16 9-6" stroke="#e6a642" stroke-width="2.4"/><circle cx="150" cy="45" r="2" fill="#efbc5e"/></g>
      <g class="fd-steam" stroke="#a09472" stroke-width="1.05" fill="none"><path d="M119 53q-8-9 0-17t-1-16m31 28q8-9 1-17t4-16m22 34q-5-8 1-14"/></g>
    </g>
    <g class="fd-mold" stroke="#785d45" stroke-width="1.5" stroke-linejoin="round">
      <ellipse cx="252" cy="188" rx="42" ry="5" fill="#8c7856" stroke="none" opacity=".22"/>
      <path d="M222 146l7 33 6 8 3-8q15 8 29 0l2 9 5-4 7-38q-29-9-59 0z" fill="url(#fd-stone)"/>
      <path d="M223 146q31-11 57 0-27 13-57 0z" fill="#6a523d"/>
      <path d="M229 146q22-7 45 0-19 8-45 0z" fill="#4c3e30"/>
      <g clip-path="url(#fd-mold-cut)"><path class="fd-mold-fill" d="M225 148q25-6 52 0v42h-52z" fill="url(#fd-metal)" stroke="none"/></g>
      <path d="M229 151l7 23m37-24-5 21m-16-19v27" fill="none" stroke="#b99b73" stroke-width="1.3"/>
    </g>
    <g class="fd-stream" fill="none" stroke-linecap="round"><path d="M237 106q14 10 15 41" stroke="#ba7228" stroke-width="6"/><path d="M237 106q14 10 15 41" stroke="#ffd56a" stroke-width="3.5"/><path d="M238 107q10 8 12 22" stroke="#fff4b1" stroke-width="1.2"/><ellipse cx="252" cy="147" rx="9" ry="1.8" fill="#ffdc75"/></g>
    <g class="fd-finished"><svg x="75" y="3" width="185" height="184" viewBox="65 9 174 168">${art("ding").replace(/^<svg[^>]*>|<\/svg>$/g, "")}</svg>
      <path class="fd-dragon-line" d="M130 99q5-6 9-1t8 0l3-3m13 4q4-6 10-3m2 1q4 4 8 0" stroke="#f5d68a" stroke-width="1.5" fill="none"/>
    </g>
  </svg>`;

  function foundryGame(w) {
    const model = readWork(w);
    return `<section class="fd" data-foundry data-phase="${model.phase}" aria-label="铸鼎调火">
      <div class="stagecall">铸鼎调火</div>
      <div class="fd-plate">
        <div class="fd-stage">${scene()}<button type="button" class="fd-vessel-hit" data-foundry-hold="pour" aria-label="长按炉身浇铸"><span>按住炉身</span></button></div>
        <div class="fd-measure" aria-label="炉温"><span class="fd-gauge-title">炉温</span><div class="fd-scale"><i class="fd-bar"><b></b></i><span class="fd-tick hi">过旺<small>＞1200℃</small></span><span class="fd-tick mid">熔铜佳境<small>1000–1100℃</small></span><span class="fd-tick lo">微火<small>＜900℃</small></span></div><output class="fd-reading"></output></div>
      </div>
      <div class="fd-instruments">
        <button type="button" class="fd-ore" data-foundry-ore>${art("copper")}<span>铜料<small>点击或拖入炉口</small></span></button>
        <button type="button" data-foundry-hold="heat" class="fd-control fd-bellows"><svg viewBox="0 0 32 25" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14l12-9 12 4-8 10zM5 15l14 7 8-10M8 14l8 4m-5-7 8 4m-5-6 8 4M2 14l-1 4 5-2"/></g></svg>长按鼓风</button>
        <div class="fd-state"><strong></strong><span></span><i><b></b></i></div>
      </div>
      <div class="fd-message" role="status" aria-live="polite"></div>
    </section>`;
  }

  function mountFoundry(w, onFinish) {
    const root = document.querySelector("[data-foundry]");
    if (!root) return () => {};
    const el = name => root.querySelector("." + name);
    const model = readWork(w);
    const reduced = motionOff();
    root.classList.toggle("fd-reduced", reduced);
    const ore = el("fd-ore"), reading = el("fd-reading"), message = el("fd-message");
    const badge = el("fd-state").querySelector("strong"), counter = el("fd-state").querySelector("span");
    const listeners = [], timers = new Set();
    let frame = 0, last = 0, stopped = false, held = null, drag = null, ghost = null, lastSave = 0;

    const listen = (target, key, fn) => {
      target.addEventListener(key, fn);
      listeners.push(() => target.removeEventListener(key, fn));
    };
    const later = (fn, ms) => {
      const t = setTimeout(() => { timers.delete(t); if (!stopped) fn(); }, ms);
      timers.add(t);
    };
    function persist() {
      const phase = model.phase === "flight" ? "heat" : model.phase;
      w.foundry = {phase, temp: Math.round(model.temp), fill: model.fill};
      w.loaded = phase !== "ore";
      save();
    }
    function note(text) { if (message.textContent !== text) message.textContent = text; }
    function paint() {
      const t = model.temp, p = model.phase;
      const band = t < 900 ? "low" : t < LOW ? "warming" : t <= HIGH ? "ideal" : t <= 1200 ? "high" : "over";
      root.dataset.phase = p;
      root.dataset.fire = band;
      root.classList.toggle("fd-blowing", !!held && p === "heat");
      root.classList.toggle("fd-pouring", !!held && p === "pour");
      const vars = {
        "--fd-temperature": ((t - 650) / (MAX - 650)) * 100 + "%",
        "--fd-melt": p === "ore" || p === "flight" ? 0 : p === "heat" ? clamp((t - 830) / (LOW - 830), 0, 1) : 1,
        "--fd-glow": p === "reveal" ? .25 : .18 + .81 * (t - COLD) / (MAX - COLD),
        "--fd-fire-size": .55 + .75 * (t - COLD) / (MAX - COLD),
        "--fd-fill": (1 - model.fill) * 40 + "px",
        "--fd-progress": (p === "heat" ? model.steady / STEADY_SECONDS : model.fill) * 100 + "%"
      };
      for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v);
      reading.textContent = Math.round(t) + "℃";
      badge.textContent = p === "heat" ? {low:"微火", warming:"炉温渐升", ideal:"熔铜佳境", high:"火力偏高", over:"炉火过旺"}[band] :
        ({ore:"备料",flight:"投料",pour:"铜液入范",reveal:"龙纹成鼎"}[p]);
      counter.textContent = p === "heat" ? "恒温 " + model.steady.toFixed(1) + " / 3 秒" :
        p === "pour" ? "注入 " + Math.round(model.fill * 100) + "%" : "";
      if (p === "ore") note("点击铜料投炉，也可把它拖到炉口。");
      else if (p === "flight") note("铜料正在入炉。");
      else if (p === "heat") {
        if (band === "over") note("炉火过旺，松手降温，待温度回落至佳境。");
        else if (band === "high") note("松开鼓风，等炉温回到 1000–1100℃。");
        else if (band === "ideal") note("已到佳境。交替按住、松开，把炉温稳住 3 秒。");
        else note("铜料已入炉，鼓风升温熔铜。");
      } else if (p === "pour") note("铜已熔好。长按倾斜的炉身，松手可停，再按继续。");
      else note("铜液凝结，龙纹青铜鼎成形。");
    }

    function releaseHold() {
      if (!held) return;
      held = null;
      paint();
      persist();
    }
    function schedule() {
      if (!frame && !stopped && !document.hidden) frame = requestAnimationFrame(tick);
    }
    function tick(now) {
      frame = 0;
      if (stopped || document.hidden) return;
      const dt = last ? Math.min(.12, Math.max(0, (now - last) / 1000)) : 0;
      last = now;
      if (model.phase === "heat") {
        temperatureStep(model, !!held, dt);
        if (model.phase === "pour") {
          held = null;
          persist();
        }
      } else if (model.phase === "pour" && held) {
        model.fill = clamp(model.fill + dt / POUR_SECONDS, 0, 1);
        if (model.fill >= 1) {
          model.phase = "reveal";
          held = null;
          persist();
          later(onFinish, reduced ? 380 : 2300);
        }
      }
      paint();
      if ((model.phase === "heat" && (held || model.temp > COLD)) || (model.phase === "pour" && held)) {
        if (now - lastSave > 1100) { persist(); lastSave = now; }
        schedule();
      } else last = 0;
    }
    function startHold(kind, source, id) {
      if (held || model.phase !== kind) return;
      held = {source, id};
      paint(); schedule();
    }
    function geometry() {
      const box = el("fd-scene").getBoundingClientRect();
      return {x:box.left + box.width * 147 / 360, y:box.top + box.height * 66 / 198,
        radiusX:box.width * .25, radiusY:box.height * .45};
    }
    function ghostAt(x, y) {
      if (!ghost) {
        ghost = document.createElement("div");
        ghost.className = "fd-ore-ghost";
        ghost.setAttribute("aria-hidden","true");
        ghost.innerHTML = art("copper");
        document.body.appendChild(ghost);
      }
      ghost.style.left = x + "px";
      ghost.style.top = y + "px";
      return ghost;
    }
    function removeGhost() { ghost?.remove(); ghost = null; }
    function castOre(x, y) {
      if (model.phase !== "ore") return;
      const dest = geometry();
      if (!Number.isFinite(x)) {
        const r = ore.getBoundingClientRect();
        x = r.left + r.width * .25; y = r.top + r.height / 2;
      }
      model.phase = "flight";
      const g = ghostAt(x, y);
      paint(); persist();
      const dx = dest.x - x, dy = dest.y - y;
      const duration = reduced ? 140 : 630;
      if (g.animate && !reduced) {
        const apex = Math.max(34, Math.abs(dy) * .68);
        const points = Array.from({length:13}, (_, i) => {
          const a = i / 12;
          return {offset:a, transform:`translate(-50%,-50%) translate(${dx*a}px,${dy*a - 4*apex*a*(1-a)}px) rotate(${-30*a}deg) scale(${1 - .58*a})`};
        });
        g.animate(points, {duration, easing:"linear", fill:"forwards"});
      }
      later(() => {
        removeGhost();
        model.phase = "heat";
        root.classList.add("fd-struck");
        paint(); persist();
        later(() => root.classList.remove("fd-struck"), 650);
      }, duration);
    }

    listen(root, "pointerdown", e => {
      if (!e.isPrimary || (e.pointerType === "mouse" && e.button !== 0)) return;
      const hold = e.target.closest("[data-foundry-hold]");
      if (hold && model.phase === hold.dataset.foundryHold) {
        e.preventDefault(); hold.focus({preventScroll:true});
        hold.setPointerCapture?.(e.pointerId);
        startHold(hold.dataset.foundryHold,"pointer",e.pointerId);
      } else if (e.target.closest("[data-foundry-ore]") && model.phase === "ore") {
        e.preventDefault(); ore.focus({preventScroll:true});
        ore.setPointerCapture?.(e.pointerId);
        drag = {id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};
      }
    });
    listen(window, "pointermove", e => {
      if (!drag || e.pointerId !== drag.id) return;
      if (Math.hypot(e.clientX - drag.x,e.clientY - drag.y) > 5) drag.moved = true;
      if (drag.moved) { root.classList.add("fd-dragging"); ghostAt(e.clientX,e.clientY); }
    });
    listen(window, "pointerup", e => {
      if (held?.source === "pointer" && e.pointerId === held.id) releaseHold();
      if (!drag || e.pointerId !== drag.id) return;
      const moved = drag.moved, goal = geometry();
      drag = null; root.classList.remove("fd-dragging");
      if (!moved) castOre();
      else if (Math.abs(e.clientX - goal.x) < goal.radiusX && Math.abs(e.clientY - goal.y) < goal.radiusY) castOre(e.clientX,e.clientY);
      else { removeGhost(); note("铜料还在炉外，请投向炉口，或轻点铜料。"); }
    });
    function cancelInput() {
      releaseHold(); drag = null;
      if (model.phase !== "flight") removeGhost();
      root.classList.remove("fd-dragging");
    }
    listen(window,"pointercancel",cancelInput);
    listen(root,"lostpointercapture", e => {
      if (held?.id === e.pointerId || drag?.id === e.pointerId) cancelInput();
    });
    listen(root,"click", e => {
      if (e.detail === 0 && e.target.closest("[data-foundry-ore]")) castOre();
    });
    listen(root,"keydown", e => {
      const hold = e.target.closest("[data-foundry-hold]");
      if (!hold || ![" ", "Enter"].includes(e.key)) return;
      e.preventDefault(); if (!e.repeat) startHold(hold.dataset.foundryHold,"key",e.key);
    });
    listen(window,"keyup", e => {
      if (held?.source === "key" && held.id === e.key) { e.preventDefault(); releaseHold(); }
    });
    listen(root, "focusout", e => { if (!root.contains(e.relatedTarget)) cancelInput(); });
    listen(window,"blur",cancelInput);
    listen(document,"visibilitychange",() => {
      if (document.hidden) {
        cancelInput(); cancelAnimationFrame(frame); frame = last = 0; model.steady = 0; persist();
      } else if (model.phase === "heat" && model.temp > COLD) schedule();
    });
    paint();
    if (model.phase === "heat" && model.temp > COLD) schedule();
    if (model.phase === "reveal") later(onFinish, reduced ? 380 : 1600);
    return () => {
      stopped = true; cancelAnimationFrame(frame);
      timers.forEach(clearTimeout); listeners.forEach(remove => remove()); removeGhost(); persist();
    };
  }
  window.foundryGame = foundryGame;
  window.mountFoundry = mountFoundry;
})();
