const Luoyang = (() => {
  const chip = "M-24 -12 L6 -23 L25 -5 L16 20 L-10 24 L-26 8 Z";
  function wrapped(degrees) { return (degrees % 360 + 360) % 360; }

  function page(work) {
    if (!work.placed.includes(0)) return stage("上卷 · 河洛传说") +
      '<div class="luo-scroll" data-open="1"><div class="luo-picture">'+art("horse")+'</div><div class="luo-paper"><i class="luo-spindle"></i></div><span class="luo-hint" aria-hidden="true">轻点展开</span><button class="luo-roller" type="button" aria-label="点击展开龙马画卷"></button></div><p class="luo-line" aria-live="polite"></p><button class="luo-next" type="button" hidden><svg viewBox="-30 -30 60 60" aria-hidden="true"><path fill="#699b89" stroke="#365d50" d="'+chip+'"/></svg>轻点玉片，翻开下卷</button>';
    return stage("下卷 · 二里头出土实物") + '<p>绿松石龙形器上的镶片，留下了二里头工匠拼合龙形的实物证据。</p>' +
      '<div class="luo-bench"><div class="luo-relic">'+art("jade").replace("</svg>",'<path class="luo-gap" d="'+chip+'" transform="translate(130 62) scale(.31)" fill="#514b36" stroke="#ad9a6a" stroke-width="2"/></svg>')+'</div><svg class="luo-dial" viewBox="-55 -55 110 110" role="slider" tabindex="0" aria-label="转动玉片角度" aria-valuemin="0" aria-valuemax="359"><circle r="51" fill="#eee6cb" stroke="#ab996d"/><circle r="44" fill="none" stroke="#c5b58d" stroke-dasharray="1 6"/><path d="'+chip+'" fill="#524c34" stroke="#ab8543" stroke-width="2"/><g class="luo-chip"><path d="'+chip+'" fill="#65998c" stroke="#365e54" stroke-width="1.2"/><path d="m-20 -10 11 13 12-6 5-15 M-9 3l-2 16M3-3l16 1" fill="none" stroke="#a8b599" stroke-width="1"/></g></svg></div><p class="luo-line" aria-live="polite"></p><div class="luo-tools"><button class="quiet" data-turn>转动玉片 ↻</button><button class="primary" data-press>按住嵌入</button></div>';
  }

  function mount(work) {
    const line=$(".luo-line"),roller=$(".luo-roller");
    let frame=0,timer=0;
    function complete(part){
      if (!work.placed.includes(part)) work.placed.push(part);
      save();
      if(work.placed.length===2) finish(); else render();
    }
    if(roller){
      const scroll=roller.parentElement, next=$(".luo-next");
      next.onclick=()=>complete(0);
      const initial=Math.max(0,Math.min(100,Number(work.roll)||0))/100;
      function paint(progress){
        scroll.style.setProperty("--roll",progress*100+"%");
        scroll.style.setProperty("--diameter",(25-9*progress)+"px");
        scroll.style.setProperty("--grain",(-140*progress)+"px");
        scroll.style.setProperty("--curl",(12-8*progress)+"px");
        scroll.dataset.open = progress < .04 ? "1" : "0";
        const caption=progress<.24?"轻点卷轴，展开龙马画卷。":progress<.68?"相传黄河泛起波纹，一匹龙马踏浪而出。":"龙马背负图纹，后人称之为河图。";
        if(line.textContent!==caption) line.textContent=caption;
      }
      function openScroll(){
        if(roller.disabled)return;
        roller.disabled=true;
        const start=performance.now();
        const duration=motionOff()?0:2900*(1-initial);
        function step(now){
          const t=duration?Math.min(1,(now-start)/duration):1;
          paint(initial+(1-initial)*t*t*(3-2*t));
          if(t<1)frame=requestAnimationFrame(step);
          else {work.roll=100;save();next.hidden=false;line.textContent="相传龙马从黄河踏浪而出，背负图纹，后人称之为河图。";}
        }
        step(start);
      }
      paint(initial);
      roller.onclick=openScroll;
      if(initial===1)openScroll();
    }else{
      const dial=$(".luo-dial"),press=$("[data-press]"),turn=$("[data-turn]");
      let angle=work.jadeAngle??105,previous=null,pointer=null,held=false;
      function aligned(){return Math.min(angle,360-angle)<=10}
      function draw(){
        dial.querySelector(".luo-chip").setAttribute("transform","rotate("+angle+")");
        dial.setAttribute("aria-valuenow",Math.round(angle)%360);
        dial.classList.toggle("aligned",aligned());
        line.textContent=aligned()?"边角吻合。按住玉片，或按住「嵌入」，使它落入龙身。":"沿圆盘转动玉片，让尖角与深色缺口重合。";
      }
      function setAngle(value){angle=wrapped(value);work.jadeAngle=angle;draw()}
      function bearing(e){const r=dial.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI}
      function release(){if(!held)return;held=false;cancelAnimationFrame(frame);press.style.removeProperty("--fill");line.textContent="松手了。再按住片刻，即可嵌入。";}
      function hold(){
        if(held||press.disabled)return;
        if(!aligned()){line.textContent="玉片边角还没对齐，再转一下。";return}
        held=true;const start=performance.now();
        function advance(now){
          if(!held)return;
          const t=Math.min(1,(now-start)/650);
          press.style.setProperty("--fill",t*100+"%");
          if(t<1){frame=requestAnimationFrame(advance);return}
          held=false;press.disabled=true;turn.disabled=true;dial.classList.add("inlaid");$(".luo-relic").classList.add("whole");
          line.textContent="玉片归位。二里头工匠用绿松石片镶嵌出龙形。";
          if(!motionOff()){
            const origin=dial.querySelector(".luo-chip").getBoundingClientRect(),gap=$(".luo-gap").getBoundingClientRect();
            const copy=document.createElementNS("http://www.w3.org/2000/svg","svg");
            copy.setAttribute("viewBox","-29 -26 58 52");copy.innerHTML=dial.querySelector(".luo-chip").innerHTML;
            copy.style.cssText="position:fixed;pointer-events:none;z-index:6;left:"+origin.left+"px;top:"+origin.top+"px;width:"+origin.width+"px;height:"+origin.height+"px";
            $(".luo-bench").append(copy);
            copy.animate?.([{transform:"none"},{transform:"translate("+(gap.x+gap.width/2-origin.x-origin.width/2)+"px,"+(gap.y+gap.height/2-origin.y-origin.height/2)+"px) scale("+gap.width/origin.width+")"}],{duration:500,fill:"forwards",easing:"ease-in-out"});
          }
          work.placed.push(1);save();timer=setTimeout(()=>complete(1),motionOff()?0:750);
        }
        frame=requestAnimationFrame(advance);
      }
      dial.onpointerdown=e=>{
        if(pointer!==null||press.disabled||e.button!==0)return;
        pointer=e.pointerId;dial.setPointerCapture(pointer);
        const r=dial.getBoundingClientRect();
        if(aligned() && Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)<r.width*.22){hold();return}
        previous=bearing(e);
      };
      dial.onpointermove=e=>{if(pointer!==e.pointerId||previous===null)return;const now=bearing(e);setAngle(angle+now-previous);previous=now};
      dial.onlostpointercapture=()=>{pointer=null;previous=null;release();save()};
      turn.onclick=()=>{if(!held){setAngle(Math.round(angle/15)*15+15);save()}};
      dial.onkeydown=e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key)||held||press.disabled)return;e.preventDefault();setAngle(angle+(e.key==='ArrowLeft'?-5:5));save()};
      press.onpointerdown=e=>{if(e.button===0&&pointer===null){press.setPointerCapture(e.pointerId);hold()}};
      press.onlostpointercapture=release;
      press.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)hold()}};
      press.onkeyup=press.onblur=release;
      draw();
    }
    return ()=>{cancelAnimationFrame(frame);clearTimeout(timer)};
  }
  return {page,mount};
})();
