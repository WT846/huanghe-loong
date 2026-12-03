// Local English reading support. Only changed text nodes are revisited during games.
(() => {
  const instructions = [
    "Follow the Yellow River through five cities in Henan, China. Collect five rubbings, then share a story in your own words.",
    "Tap an open city, or slide the dragon along the gold river. Finish each activity and return to unlock the next city.",
    "Tap the copper. Hold the bellows to heat it and release to cool. Stay at 1000–1100°C for three seconds, then hold the furnace to pour.",
    "Tap to unroll the legend. Read at your own pace, then tap the turquoise chip. Rotate it to fit the outline and hold to set it in place.",
    "Match each pair of dots with its direction. South is at the top. Then fill the three missing numbers in the square.",
    "Place the temple, iron rhino and inscription on their matching outlines. You can also tap an object and then its place.",
    "Fit the six groups of shells into the dragon outline. Tap a piece, then tap its matching space.",
    "Fit all five city seals into one dragon. Match the shapes and textures.",
    "Tap a city to revisit its Henan story in English.",
    "Explore three ways to name the Chinese dragon in English, then tap a theme to read about its roots.",
    "When you see the word DRAGON, which image comes to mind first?",
    "Slide to compare the dragons. Explore how each tradition tells its stories.",
    "Brush or tap the dragon to reveal the question. Your answer goes on your card.",
    "Choose a city, an object and a word. Personalise your answer, save your card and share it with a friend."
  ];
  const translations = new Map(Object.entries({
    ...window.gameEnglish,
    "当中国龙进入英语世界，Dragon 成为人们熟悉的对应表达。但一个词语在不同文化语境中，可能唤起不同的形象与联想。语言完成了转换，文化内涵是否也被完整传递？":"Dragon is a familiar English word. But does it bring the same creature to mind when a story travels from Henan?",
    "Dragon · 英语中的惯用译名":"Dragon · Familiar English term",
    "Loong · 音译路径":"Loong · A name that echoes Chinese",
    "Chinese Dragon · 解释性表达":"Chinese dragon · Naming the tradition",
    "传播优势　英语受众熟悉，容易建立初步认知。":"Already familiar to many English speakers.",
    "理解挑战　可能唤起英语故事里已有的龙形象。":"Readers may picture the dragons they know from other stories.",
    "传播优势　提示汉语读音，突出中国龙的文化身份。":"Echoes the Chinese sound and signals a distinct cultural tradition.",
    "理解挑战　首次接触这个词的读者需要发音和故事的帮助。":"First-time readers may need a pronunciation cue and a story.",
    "传播优势　借助熟悉的词汇，点明中国文化指向。":"A familiar word with a clear reference to China.",
    "理解挑战　还需要历史、神话和地方故事说明具体含义。":"A local story still helps explain what the creature means.",
    "常与江河、云雨、农业生产和自然秩序相连。":"Often linked with rivers, rain, farming and the rhythms of nature.",
    "在不同传说中，与荒野、洞穴、水域、宝藏及自然力量相连。":"Different tales link dragons with wild places, caves, waters or treasures.",
    "常见于祥瑞、护佑、神异和礼制等叙事。":"Dragons can herald good fortune, offer protection or appear in rituals.",
    "在部分故事中是英雄面对的挑战，也可能是守护者或智慧生灵。":"Some challenge a hero. Others guard, guide or offer wisdom.",
    "联系着自然观念、文明记忆、礼制和共同文化认同。":"The loong connects ideas about nature with ritual and shared memory.",
    "在不同文学、宗教和民间传统中，承载力量、挑战、守护和智慧等多种意义。":"Across European traditions dragons can suggest power, challenge, protection or wisdom.",
    "河南龙文化探索":"Dragon lore of Henan, China", "一条河，如何写出一个中国符号？":"How did one river shape a Chinese symbol?",
    "你印象中的龙是什么？":"What comes to mind when you picture a dragon?",
    "点水寻龙":"Awaken the river","指南":"Guide","印记":"Seals","怎么玩":"How to play","知道了":"Got it","寻龙指南":"Field guide",
    "声音开":"Sound on","声音关":"Sound off","减少动画":"Reduce motion","寻龙地图":"River map","循黄河，寻五城龙迹":"Five cities along the Yellow River",
    "从三门峡向东出发，在五座城里寻找龙留下的线索。":"Travel east from Sanmenxia, looking for traces of the loong in five cities.",
    "沿金线拖动游龙，或点选已开放的城市。":instructions[1],"请先完成前一座城市的寻访":"Finish the previous city first.",
    "返回地图":"Return to map","回到地图":"Return to map","地图":"Map","上一页":"Back","序卷":"Cover","留在此页":"Stay here","已收录至五城印记集册":"Added to your collection",
    "开启五城汇印":"Combine the five seals","五城印记已集齐，可以开启汇印。":"All five seals collected. Combine them into one dragon.",
    "重拼":"Try again","再体验":"Play again","翻开文化图谱":"Explore the stories","汇印":"Seals","读懂龙的名字":"Explore the name","说说你的联想":"Picture a dragon",
    "探索两种龙的文化世界 →":"Explore two traditions →","轻拂龙影，读懂它的寓意 →":"What does a dragon mean to you? →","制作我的名片":"Make my card",
    "看到 DRAGON，你最先想到哪一种形象？":instructions[10],"东方长身龙":"Chinese loong","西方翼龙":"Winged dragon","我想到的是另一种龙":"I picture another dragon",
    "中国龙，为什么译作 Dragon？":"Why do we say “dragon” in English?","中国龙，承载着什么？":"What does the loong represent?",
    "传播优势":"What it conveys","理解挑战":"What needs context","自然关系":"Nature","故事角色":"Story roles","文化寓意":"Meanings",
    "我们一眼就能看见，龙有没有翅膀。":"You can see at a glance whether a dragon has wings.",
    "要知道它承载着怎样的愿望，得听讲述它的人慢慢说。":"To discover the hopes it carries, listen to the people who tell its story.",
    "下一张名片，留下你的回答。":"Your next card carries your answer.","用指尖轻拂龙影，看看纸上留下了什么。":instructions[12],
    "在不同的欧洲文学、神话和民间传说中，拥有多种形象与角色。":"In European stories a dragon may challenge a hero or guard a treasure.",
    "在一些欧洲故事里，龙是英雄的对手；在另一些故事里，它也可能是守护者。":"In some European tales a dragon challenges a hero. In others, it is a guardian.",
    "查看寻龙路线":"View route","保存图片":"Save image","分享名片":"Share card","重新选择":"Edit card","生成双语名片":"Create bilingual card"
  }));
  help.forEach((line,i)=>translations.set(line,instructions[i]));
  cities.forEach(c=>{
    [[c.intro,c.english],[c.name,c.en],["寻访"+c.name,"Visit "+c.en],[c.seal,c.en+" rubbing"],[c.obj,c.ref]].forEach(([k,v])=>translations.set(k,v));
  });
  const button=document.getElementById("languageBtn");
  let enabled;
  try { enabled=localStorage.getItem("loong-reading-language") || ""; } catch { enabled=""; }
  enabled=enabled ? enabled==="en" : !navigator.language.toLowerCase().startsWith("zh");
  function translate(node) {
    if(node.nodeType===3){
      const original=node.data.trim(), en=translations.get(original);
      if(en && en!==original && node.parentElement && !node.parentElement.closest('svg,script,style,textarea,[contenteditable]')) node.data=node.data.replace(original,en);
    } else if(node.nodeType===1 && !node.matches('svg,script,style,textarea')) {
      node.childNodes.forEach(translate);
    }
  }
  function guide(){
    const area=document.querySelector(".inside .body");
    if(!area || area.querySelector(".english-hint"))return;
    const note=document.createElement("p");note.className="english-hint";note.lang="en";note.textContent=instructions[state.page];area.prepend(note);
  }
  function label(){button.textContent=enabled?"中文":"EN";button.setAttribute("aria-label",enabled?"切换到中文":"Show English guide");}
  button.onclick=()=>{
    try {localStorage.setItem("loong-reading-language",enabled?"zh":"en");}catch{}
    location.reload();
  };
  label();
  if(enabled){
    document.documentElement.classList.add("english-reading");guide();translate(document.body);
    new MutationObserver(changes=>{
      for(const change of changes){
        if(change.type==="characterData")translate(change.target);
        else change.addedNodes.forEach(translate);
      }
      if(changes.some(c=>c.target.id==="page"))guide();
    }).observe(document.body,{subtree:true,childList:true,characterData:true});
  }
})();
