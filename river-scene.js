// The cover and the interactive map share this SVG, its coordinates and its river path.
function mountRiverScene(svg, reduced) {
  const NS = "http://www.w3.org/2000/svg";
  const make = (tag, attrs, parent) => {
    const el = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([name, value]) =>
      el.setAttribute(name, value),
    );
    parent.appendChild(el);
    return el;
  };
  const route = svg.querySelector(".river");
  const length = route.getTotalLength();
  const samples = Array.from({ length: 321 }, (_, i) =>
    route.getPointAtLength((length * i) / 320),
  );
  const overlay = make(
    "g",
    { class: "river-atmosphere", "aria-hidden": "true" },
    svg,
  );
  const land = make(
    "g",
    { fill: "none", stroke: "#91896a", "stroke-linecap": "round" },
    overlay,
  );
  // Nested contours, rendered as a surveyor's ink wash seen from above.
  for (const [cx, cy, rx, ry] of [
    [40, 72, 66, 24],
    [164, 57, 76, 20],
    [470, 222, 78, 29],
    [278, 250, 100, 30],
    [65, 250, 81, 21],
  ]) {
    for (let k = 1; k <= 9; k++) {
      const pts = Array.from({ length: 101 }, (_, j) => {
        const a = (j * Math.PI) / 50,
          f =
            (k / 9) *
            (1 +
              0.14 * Math.sin(3 * a + cx) +
              0.1 * Math.sin(5 * a + (0.4 * k) / 9) +
              0.04 * Math.cos(11 * a));
        return [
          cx + rx * f * Math.cos(a),
          cy + ry * f * Math.sin(a) + 0.14 * rx * f * Math.cos(a),
        ];
      });
      make(
        "path",
        {
          d:
            "M" +
            pts.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L") +
            "Z",
          "stroke-width": k % 3 === 0 ? 0.72 : 0.4,
          opacity: 0.56 - k * 0.025,
        },
        land,
      );
    }
  }
  const water = make("g", { fill: "none", "stroke-linecap": "round" }, overlay);
  for (const [width, color, opacity] of [
    [21, "#9d8853", 0.38],
    [19, "#c8ad70", 0.92],
    [14, "#e7ce8e", 1],
    [8, "#b08e4e", 0.42],
    [4, "#f7e4b0", 0.95],
  ]) {
    make(
      "path",
      {
        d: route.getAttribute("d"),
        stroke: color,
        "stroke-width": width,
        opacity,
      },
      water,
    );
  }
  for (const [dy, dashes] of [
    [-4, "17 11 2 38"],
    [2, "32 18 7 27"],
    [5, "9 16 3 12"],
  ]) {
    make(
      "path",
      {
        class: "river-current",
        d: route.getAttribute("d"),
        transform: "translate(0 " + dy + ")",
        stroke: "#fff4cb",
        "stroke-width": 1.1,
        "stroke-dasharray": dashes,
      },
      water,
    );
  }
  const markers = [...svg.querySelectorAll(".mapnode")];
  const imprint = make(
    "path",
    {
      class: "river-imprint",
      d: route.getAttribute("d"),
      pathLength: 1,
      fill: "none",
      stroke: "#9a712e",
      "stroke-width": 2.6,
      "stroke-linecap": "round",
      "stroke-dasharray": "1 1",
      "stroke-dashoffset": 1,
    },
    overlay,
  );
  const mist = make("g", { "pointer-events": "none" }, overlay);
  const defs = svg.querySelector("defs");
  defs.insertAdjacentHTML(
    "beforeend",
    '<radialGradient id="riverFog"><stop stop-color="#fffced" stop-opacity=".85"/><stop offset="1" stop-color="#fffced" stop-opacity="0"/></radialGradient>',
  );
  for (const [x, y, scale, delay] of [
    [108, 83, 1, 0],
    [342, 100, 0.72, -9],
    [256, 218, 1.1, -16],
  ]) {
    const wrapper = make(
      "g",
      { transform: "translate(" + x + " " + y + ") scale(" + scale + ")" },
      mist,
    );
    const cloud = make(
      "g",
      { class: "river-mist", style: "animation-delay:" + delay + "s" },
      wrapper,
    );
    cloud.innerHTML =
      '<ellipse rx="79" ry="15" fill="url(#riverFog)"/><path d="M-53 3 Q-33 2 -26 -3 Q-18 -9 -8 -5 Q1 -3 5 -7 Q13 -15 25 -11 Q36 -7 27 -4 Q21 -3 22 -7 M-30 7 Q-11 5 -4 0 Q3 -3 11 -1 Q24 4 34 0 Q45 -5 58 -3" fill="none" stroke="#a09571" opacity=".62" stroke-width=".8"/>';
  }
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const ease = (x) => {
    x = clamp(x);
    return x * x * (3 - 2 * x);
  };
  const mix = (a, b, t) => a + (b - a) * t;
  function point(u) {
    const at = clamp(u) * 320,
      i = Math.min(319, Math.floor(at)),
      a = samples[i],
      b = samples[i + 1];
    return { x: mix(a.x, b.x, at - i), y: mix(a.y, b.y, at - i) };
  }
  // Paint both halves of every mesh cell from the same complete illustration.
  // The rightmost cells share one tangent so horns, eyes and whiskers stay together.
  const artWidth = 1200, artHeight = 400, baseline = 249, cellCount = 32;
  const cellWidth = artWidth / cellCount, scale = 0.262;
  const meshDefs = make("defs", {}, overlay);
  make("image", {
    id: "cover-whole-loong", href: "assets/profile-dragon.webp",
    width: artWidth, height: artHeight,
  }, meshDefs);
  const dragon = make("g", { class: "whole-flying-loong", opacity: 0 }, overlay);
  const cells = Array.from({length: cellCount}, (_, i) => {
    const x = i * cellWidth, right = x + cellWidth;
    return [
      [[x,0], [right,0], [right,artHeight]],
      [[x,0], [right,artHeight], [x,artHeight]],
    ].map((corners, half) => {
      const id = "flight-cell-" + i + "-" + half;
      const clip = make("clipPath", {id}, meshDefs);
      // Subpixel overlap prevents antialiasing the joins into fine white lines.
      const cx = corners.reduce((v,p)=>v+p[0]/3,0);
      const cy = corners.reduce((v,p)=>v+p[1]/3,0);
      make("polygon", {points:corners.map(([a,b])=>
        (a + Math.sign(a-cx)*.85) + "," + (b + Math.sign(b-cy)*.85)).join(" ")}, clip);
      const piece = make("g", {}, dragon);
      make("use", {href:"#cover-whole-loong","clip-path":"url(#"+id+")"}, piece);
      return piece;
    });
  });
  const flightPath = make("path", {
    d:"M-35 168 C90 164 229 172 337 161 C385 156 425 132 418 100 C409 48 329 52 260 80 C202 103 194 148 237 159 C303 177 364 128 357 85 C352 56 325 37 293 24",
    fill:"none",stroke:"none",
  }, meshDefs);
  const flightLength = flightPath.getTotalLength();
  const flightSamples = Array.from({length:601}, (_,i)=>
    flightPath.getPointAtLength(i*flightLength/600));
  function flightPoint(distance) {
    const at=clamp(distance/flightLength)*600;
    const i=Math.min(599,Math.floor(at)), a=flightSamples[i], b=flightSamples[i+1];
    return [mix(a.x,b.x,at-i),mix(a.y,b.y,at-i)];
  }
  // Locate the actual join with the airborne arc, allowing for Bézier arc length.
  let launchIndex=0;
  for(let i=1;i<600;i++) {
    const p=flightSamples[i], prev=flightSamples[launchIndex];
    if(Math.hypot(p.x-337,p.y-161)<Math.hypot(prev.x-337,prev.y-161))launchIndex=i;
  }
  const launchDistance=flightLength*launchIndex/600;
  const streams = Array.from({length:3},(_,i)=>make("path",{
    fill:"none",stroke:i===1?"#f4d999":"#aa813c","stroke-width":i===1?2:1,
    opacity:0,"stroke-linecap":"round",
  },overlay));
  // Return the stroke to the first city using the same coordinate system as mapArt().
  const [startX,startY] = nodes[0];
  let westIndex=0;
  samples.forEach((p,i)=>{
    if(Math.hypot(p.x-startX,p.y-startY)<Math.hypot(samples[westIndex].x-startX,samples[westIndex].y-startY))westIndex=i;
  });
  const west=westIndex/320;
  const rippleCenter=point(.42);
  const ripples=Array.from({length:3},()=>make("ellipse",{
    fill:"none",stroke:"#b49957","stroke-width":.9,
    transform:"translate("+rippleCenter.x+" "+rippleCenter.y+") rotate(-12)",
  },water));
  const sparks=Array.from({length:(navigator.hardwareConcurrency||4)<=4?14:30},(_,i)=>
    make("circle",{r:.55+(i%4)*.19,fill:i%3?"#f6deb0":"#b08a4e"},overlay));
  const currentLines=Array.from(water.querySelectorAll(".river-current"));
  currentLines.forEach(p=>p.style.animation="none");
  const clouds=Array.from(mist.querySelectorAll(".river-mist"));
  clouds.forEach(p=>p.style.animation="none");
  const dock=make("circle",{cx:startX,cy:startY,r:5,fill:"#eecb77",opacity:0},overlay);
  let nextCue=0;
  function pose(t, clock) {
    const forming=ease((t-1.2)/1.8), flightPhase=ease((t-4.8)/2.7);
    const returning=ease((t-7.5)/1.3);
    const energy=ease(t/2.8), fadeWater=1-ease((t-8.8)/1.7);
    currentLines.forEach((p,i)=>p.setAttribute("stroke-dashoffset",-clock*(3+i)-t*t*1.3));
    clouds.forEach((p,i)=>p.setAttribute("transform","translate("+Math.sin(clock*.15+i)*2+" "+(-energy*i)+")"));
    ripples.forEach((r,i)=>{
      const phase=(clock*.48+i/3)%1;
      r.setAttribute("rx",3+phase*23);r.setAttribute("ry",1+phase*7);
      r.setAttribute("opacity",(1-phase)*(.18+.48*Math.sin(Math.PI*ease(t/3))+.55*Math.sin(Math.PI*ease((t-4.8)/1.3)))*fadeWater);
    });
    const waterSpan=.73;
    if (forming===0 || returning===1) {
      dragon.setAttribute("opacity",0);
      streams.forEach(line=>line.setAttribute("opacity",0));
      sparks.forEach((dot,i)=>{
        const r=point(west+waterSpan*((clock*.035+i/sparks.length)%1));
        dot.setAttribute("cx",r.x); dot.setAttribute("cy",r.y);
        dot.setAttribute("opacity",.36*fadeWater);
      });
      return;
    }
    const headDistance=mix(launchDistance,flightLength,flightPhase);
    // Pin the face to its neck. Each following joint samples an earlier point on the arc.
    const neckX=925;
    const faceReveal=ease((t-1.2)/1.15);
    const emergenceAt=x=>mix(forming,faceReveal,ease((x-760)/(neckX-760)));
    function joint(x) {
      const sampleX=Math.min(x,neckX);
      const d=headDistance-(neckX-sampleX)*scale;
      const p=flightPoint(d), a=flightPoint(d-1), b=flightPoint(d+1);
      const angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
      const c=Math.cos(angle), s=Math.sin(angle);
      const trailing=(neckX-sampleX)/neckX;
      const sway=Math.sin(sampleX*.009-t*2.0)*(2.2+6*flightPhase)*trailing;
      const tailReturn=ease((t-7.5-.25*trailing)/(1.05));
      const extension=(x-sampleX)*scale;
      const rx=p[0]+extension*c-sway*s, ry=p[1]+extension*s+sway*c;
      const source=point(west+waterSpan*x/artWidth);
      const target=point(west+waterSpan*(1-x/artWidth));
      const emergence=emergenceAt(x);
      const cx=mix(mix(source.x,rx,emergence),target.x,tailReturn);
      const cy=mix(mix(source.y,ry,emergence),target.y,tailReturn);
      const thickness=(.07+.93*emergence)*(1-tailReturn);
      const nx=-s*scale*thickness, ny=c*scale*thickness;
      // Flex the lower mesh edge subtly at the leg roots; leave the eyes and snout rigid.
      const legSwing=Math.sin(t*3.4-x*.012)*Math.sin(Math.PI*x/neckX)**2
        * (x<neckX?3.2:0)*forming*(1-tailReturn);
      const whisker=x>1075?Math.sin(t*3.7)*2.2*(x-1075)/125*forming*(1-tailReturn):0;
      return [cx-nx*baseline,cy-ny*baseline+whisker,
        cx+nx*(artHeight-baseline)+legSwing,cy+ny*(artHeight-baseline),cx,cy];

    }
    const joints=Array.from({length:cellCount+1},(_,i)=>joint(i*cellWidth));
    dragon.setAttribute("opacity",faceReveal*(1-returning));
    sparks.forEach((dot,i)=>{
      const u=(clock*.035+i/sparks.length+t*t*.004)%1;
      const r=point(west+u*waterSpan), j=joints[Math.round(u*cellCount)];
      const follow=forming*(1-returning);
      dot.setAttribute("cx",mix(r.x,j[4],follow));
      dot.setAttribute("cy",mix(r.y,j[5]+3*Math.sin(u*39),follow));
      dot.setAttribute("opacity",(.28+.54*Math.sin(Math.PI*u))*(1-.72*follow)*fadeWater);
    });
    cells.forEach(([up,down],i)=>{
      const p=joints[i], r=joints[i+1], x=i*cellWidth;
      if (!forming || returning===1) return;
      const segmentOpacity=emergenceAt((i+.5)*cellWidth)/faceReveal;
      up.setAttribute("opacity",segmentOpacity);
      down.setAttribute("opacity",segmentOpacity);
      function matrix(piece, ax,ay,bx,by,tx,ty){
        piece.setAttribute("transform","matrix("+[ax,ay,bx,by,tx-ax*x,ty-ay*x].join(" ")+")");
      }
      matrix(up,(r[0]-p[0])/cellWidth,(r[1]-p[1])/cellWidth,
        (r[2]-r[0])/artHeight,(r[3]-r[1])/artHeight,p[0],p[1]);
      const xx=(r[2]-p[2])/cellWidth, yy=(r[3]-p[3])/cellWidth;
      matrix(down,xx,yy,(p[2]-p[0])/artHeight,(p[3]-p[1])/artHeight,p[0],p[1]);
    });
    streams.forEach((line,k)=>{
      const glint=Math.max(Math.sin(Math.PI*forming),Math.sin(Math.PI*returning));
      line.setAttribute("opacity",glint*.9);
      if(glint>.001) line.setAttribute("d","M"+joints.map(p=>p[4]+","+(p[5]+(k-1)*2)).join(" L"));
    });
  }

  let start = performance.now(),
    flight = null,
    frame,
    last = -100,
    active = true;
  function draw(now) {
    if (!active || !svg.isConnected) return;
    const t = (now - start) / 1000,
      progress = flight ? clamp((now - flight.start) / 10500) : 0;
    const reveal = ease((progress * 10.5 - 8.8) / 1.7);
    const seconds=progress*10.5;
    pose(seconds, Math.max(0,t));
    const cueTimes=[0,1.2,4.8,9.8];
    if(flight && nextCue<cueTimes.length && seconds>=cueTimes[nextCue]){
      JournalAudio.flightCue(nextCue++);
    }
    dock.setAttribute("opacity",Math.sin(Math.PI*ease((seconds-9.1)/1.4)));
    dock.setAttribute("r",3+6*ease((seconds-9.1)/1.4));
    imprint.setAttribute(
      "stroke-dashoffset",
      1 - ease((progress - 0.12) / 0.56),
    );
    imprint.style.opacity = String(
      ease((progress - 0.12) / 0.24) * (1 - ease((progress - 0.74) / 0.22)),
    );
    water.style.opacity = String(
      0.76 + 0.2 * Math.sin(Math.PI * progress) - 0.76 * reveal,
    );
    land.style.opacity = String(0.75 * (1 - reveal));
    mist.style.opacity = String(1 - ease((progress - 0.34) / 0.39));
    svg.style.setProperty("--map-ink", reveal);
    svg.style.setProperty("--map-letters", ease((progress - 0.82) / 0.16));
    markers.forEach((node, i) => {
      const phase = ease((seconds - 8.95 - i * .18) / .78);
      node.style.opacity = String(phase);
      node.querySelector(".node-halo").style.opacity = String(
        0.55 * Math.sin(Math.PI * phase),
      );
    });
    const lift=14*ease((seconds-4.8)/2.7)*(1-reveal);
    const v = [
      mix(5, 0, reveal),
      mix(16, 0, reveal)-lift,
      mix(474, 490, reveal),
      mix(272, 475, reveal)+lift,
    ];
    svg.setAttribute("viewBox", v.join(" "));
    if (flight) {
      flight.place(progress, reveal);
      if (progress >= 1) {
        flight.finish();
        return;
      }
    }
  }
  function tick(now) {
    if (!active || !svg.isConnected) return;
    if (now - last >= (flight ? 15 : 65)) {
      last = now;
      draw(now);
    }
    if (active) frame = requestAnimationFrame(tick);
  }
  draw(start);
  if (!reduced) frame = requestAnimationFrame(tick);
  return {
    fly(place, finish) {
      flight = { start: performance.now(), place, finish };
      if (frame === undefined) frame = requestAnimationFrame(tick);
    },
    stop() {
      active = false;
      if (frame !== undefined) cancelAnimationFrame(frame);
      overlay.remove();
      markers.forEach((node) => {
        node.style.removeProperty("opacity");
        node.querySelector(".node-halo").style.opacity = "0";
      });
    },
  };
}
