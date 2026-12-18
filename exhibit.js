"use strict";

const weather = {
  day: {
    emotion: "快乐", sky: "晴天", en: "Clear sky", color: "#ffe28d", point: [69, 17],
    line: "明亮的云挂在天边，脚步不知不觉轻了起来。",
    meaning: "一种轻快、满足或被点亮的感受。有时很热烈，也可能只是安静地觉得「这样就很好」。",
    triggers: "做完一件难事、见到想见的人，或偶然遇到一件合心意的小事。",
    signs: "嘴角放松，动作变轻快，想把这一刻告诉别人，也可能只想多停留一会儿。",
    map: "快乐往往让人舒展，身体也可能变得活跃。兴奋的快乐和平静的满足，可以落在这片晴空的不同位置。",
    links: { hope: "开心的一刻，也会让明天显得可期待。", breeze: "热闹过去后，轻快可以沉成安稳。" },
  },
  rain: {
    emotion: "悲伤", sky: "雨天", en: "Rainfall", color: "#b8d9f8", point: [8, 57],
    line: "雨把远处洗得模糊，近处的水面却很清楚。",
    meaning: "当在乎的事物离开、改变或没有如愿时，心里可能出现一种沉下去的感觉。",
    triggers: "一段关系结束、和熟悉的人分别、计划落空，或重新想起某次失去。",
    signs: "话变少，眼眶发热，做事慢下来，或想安静一阵。有人会用忙碌度过这段时间。",
    map: "悲伤常落在较吃力的一侧。有人在雨里变安静，有人会感到一阵强烈的翻涌。",
    links: { fog: "失去熟悉的联系时，也可能感觉独自一人。", hope: "想念可以留下来，新日子也会慢慢发生。" },
  },
  thunder: {
    emotion: "焦虑", sky: "雷雨", en: "Thunderstorm", color: "#daceff", point: [35, 25],
    line: "远处一声闷雷，事情还没发生，身体已经听见。",
    meaning: "对尚未发生的事情感到紧张，思绪会提前去想可能的结果。",
    triggers: "等待回复、临近考试或上台、面对变化，或需要在信息不足时做决定。",
    signs: "反复检查，思绪停不下来，肩颈收紧，或一时很难把注意力移回手头的事情。",
    map: "焦虑和愤怒都可能提高紧绷感。焦虑时，注意力常被「接下来可能发生什么」牵走。",
    links: { storm: "紧张和受阻同时发生时，两种感受可以交叠。", cloud: "看不清下一步，也可能让等待变得吃力。" },
  },
  fog: {
    emotion: "孤独", sky: "迷雾", en: "Fog bank", color: "#d9e8dd", point: [27, 80],
    line: "山仍在那儿，只是被一层雾隔得很远。",
    meaning: "想被理解、陪伴或看见，却觉得与别人隔着一段距离。独处和在人群里都可能出现这种感觉。",
    triggers: "换到陌生环境、与熟悉的人失去联系，或身边有人却很难说出心事。",
    signs: "打开对话框又关掉，想被问候却难以开口，或在人群中格外留意自己的沉默。",
    map: "孤独可以很安静，也会在想念某个人时变得很重。地图上，雾的范围从关系断开的地方向外展开。",
    links: { rain: "想念一段失去的联系时，两者可能同时出现。", breeze: "熟悉的声音或一段自在的独处，有时会让雾松开一些。" },
  },
  breeze: {
    emotion: "平静", sky: "微风", en: "Soft breeze", color: "#bfe8d3", point: [74, 83],
    line: "风只动了水面，剩下的可以慢一点。",
    meaning: "此刻有余裕，能把注意力放回正在做的事，或安稳地待一会儿。",
    triggers: "坐在熟悉的地方、听见喜欢的声音、一件悬着的事终于落地，或和信任的人待在一起。",
    signs: "肩膀慢慢放松，呼吸趋于平稳，更容易察觉光线、声音和身体的感觉。",
    map: "平静时，身体往往比兴奋时更沉静。它可以和快乐并存，也能在期待未来时留在身边。",
    links: { day: "一件轻松的小事可以同时带来愉快与放松。", hope: "眼前安稳时，也可能悄悄期待下一步。" },
  },
  storm: {
    emotion: "愤怒", sky: "风暴", en: "Gale force", color: "#ffc3a2", point: [11, 13],
    line: "浪打到堤岸，发出一句终于说出口的话。",
    meaning: "当某件事显得不公平、重要的边界被越过或需要受阻时，心里聚起一股力。",
    triggers: "被误解或忽视、承诺落空、重复被打断，或眼看在乎的事受到影响。",
    signs: "声音变紧，胸口发热，想立刻说话或先离开，也有人会压住表情，过后才意识到。",
    map: "愤怒可能来得快、身体感很强。风暴过后，有人会发现先前被盖住的难过或担心。",
    links: { thunder: "事情来不及掌控时，担心和恼火都可能涌上来。", rain: "气愤退下去以后，受伤的部分有时才显出来。" },
  },
  cloud: {
    emotion: "迷茫", sky: "阴天", en: "Overcast", color: "#e2e0db", point: [40, 52],
    line: "云层很低，下一段路暂时没有显出来。",
    meaning: "面对多个方向或缺少线索时，暂时不知道该往哪里走，也说不清自己更在意什么。",
    triggers: "新阶段刚开始、几种选择都有代价，或原本熟悉的计划突然改变。",
    signs: "在几个选项之间来回比对，难以开始，或停下来想多了解一点再决定。",
    map: "有时阴天是吃力的犹豫，有时只是一段安静的等待。新的线索会让地图上的位置移动。",
    links: { thunder: "期限逼近时，悬而未决可能变成紧张。", hope: "找到一点可以尝试的方向时，云里会透进光。" },
  },
  hope: {
    emotion: "希望", sky: "日出", en: "Sunrise", color: "#ffd49e", point: [69, 51],
    line: "天还没亮，云的边缘已经有了颜色。",
    meaning: "感觉眼前虽然有困难，未来仍留着一处可能改变的地方。",
    triggers: "听到一句支持的话、发现一个能试的方法，或看到此前看不到的一点进展。",
    signs: "想再试一次，愿意做一个小准备，或开始想象几个不同的结果。",
    map: "希望常带来一点向前的力。仍在悲伤或迷茫的人，也可以同时望见这道光。",
    links: { cloud: "尚无答案时，可以先看见一种可能。", day: "期待与眼下的快乐可以同时发生。" },
  },
};

const stories = [
  {
    title: "迟到的回信", mix: "焦虑 × 孤独", art: ["thunder", "fog", "breeze"],
    passages: [
      "23:47。聊天框停在「到家了吗？」。她把手机翻过去，又翻回来。响了一次，是楼下电梯到了。",
      "过了零点，她走到窗前。整栋楼亮着零星几盏灯。她原本只想知道对方安全到家，此刻突然很希望自己也能被想起。",
      "回信终于到了，只写了「刚忙完」。她回了一个「好」，又补上一句「下次到家和我说一声」。雨仍然在下。",
    ],
  },
  {
    title: "颁奖台之外", mix: "愤怒 × 悲伤", art: ["storm", "rain", "cloud"],
    passages: [
      "名单贴出来以后，他还在脑子里重复那句排练了十几遍的开场白。有人拍了拍他的肩，问晚上要不要一起吃饭。",
      "回去的路上，他想说评委根本没仔细看。到了楼梯口才想起来，今天本来约好了给妈妈拍一张台上的照片。",
      "他坐在台阶上发了条语音。第一遍只有背景里的车声。第二遍，他说出了「我其实挺想让你看看我做的东西」。",
    ],
  },
  {
    title: "还未命名的早晨", mix: "迷茫 × 希望", art: ["cloud", "fog", "hope"],
    passages: [
      "最后一堂课结束后，她把椅子推回桌底。大家在群里问暑假去哪儿，她的打字光标闪了很久。",
      "第二天早晨，旧闹钟依旧在六点五十响起。她下楼买了豆浆，沿着平常赶时间时不会拐进去的小路走。",
      "回家之后，她写下了一个暂时很小的打算。周四去试一天志愿活动。至于更远的事，纸上还空着。",
    ],
  },
];

const art = globalThis.EXHIBIT_ART || {};
const keys = Object.keys(weather);
const $ = (selector) => document.querySelector(selector);
const all = (selector) => Array.from(document.querySelectorAll(selector));
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const localImage = new Map();
const artCSS = (key) => art[key] ? `url("${art[key]}")` : "none";
let selectedWeather = "hope";

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function motionEnabled() {
  return desktopMouse.matches && !reducedMotion.matches && !document.hidden;
}

function inView(node) {
  const bounds = node.getBoundingClientRect();
  return bounds.width > 0 && bounds.bottom > 76 && bounds.top < innerHeight;
}

function getImage(key) {
  if (!localImage.has(key)) {
    const image = new Image();
    const ready = new Promise((resolve) => {
      image.onload = () => resolve(image);
      image.onerror = () => resolve(null);
      if (art[key]) image.src = art[key];
      else resolve(null);
    });
    localImage.set(key, ready);
  }
  return localImage.get(key);
}

function showBackdrop(layers, key) {
  const current = layers.find((layer) => layer.classList.contains("is-visible"));
  if (current?.dataset.scene === key) return current;
  const next = layers.find((layer) => layer !== current);
  next.dataset.scene = key;
  next.style.backgroundImage = artCSS(key);
  current?.classList.remove("is-visible");
  next.classList.add("is-visible");
  return next;
}

function icon(key, color) {
  const canvas = element("canvas");
  canvas.width = canvas.height = 48;
  canvas.setAttribute("aria-hidden", "true");
  const context = canvas.getContext("2d");
  context.scale(2, 2);
  context.lineWidth = 1.3;
  context.lineCap = context.lineJoin = "round";
  context.strokeStyle = color;
  const path = (points) => {
    context.moveTo(...points[0]);
    for (const point of points.slice(1)) context.lineTo(...point);
  };
  const cloud = (offset) => {
    context.moveTo(5, 14 + offset);
    context.bezierCurveTo(1, 14 + offset, 1.5, 8 + offset, 6.6, 8 + offset);
    context.bezierCurveTo(7.5, 1 + offset, 17.6, 1 + offset, 18.2, 8 + offset);
    context.bezierCurveTo(23.4, 8 + offset, 23, 14 + offset, 19, 14 + offset);
    context.lineTo(5, 14 + offset);
  };
  context.beginPath();
  if (key === "day" || key === "hope") {
    const dawn = key === "hope";
    context.arc(12, dawn ? 15 : 12, 4.3, dawn ? Math.PI : 0, Math.PI * 2);
    const rays = dawn ? [4, 5, 6, 7, 8] : [0, 1, 2, 3, 4, 5, 6, 7];
    for (const ray of rays) {
      const angle = ray * Math.PI / 4;
      const y = dawn ? 15 : 12;
      path([[12 + 7 * Math.cos(angle), y + 7 * Math.sin(angle)], [12 + 9.5 * Math.cos(angle), y + 9.5 * Math.sin(angle)]]);
    }
    if (dawn) { path([[2, 16.5], [22, 16.5]]); path([[5.5, 20.5], [18.5, 20.5]]); }
  } else if (key === "fog" || key === "breeze" || key === "storm") {
    const wind = key !== "fog";
    path([[3, wind ? 8 : 6], [wind ? 15 : 18, wind ? 8 : 6]]);
    if (wind) context.bezierCurveTo(21, 8, 19, 2, 15.5, 3.9);
    path([[2, 12.4], [wind ? 19 : 22, 12.4]]);
    if (wind) context.bezierCurveTo(24, 12.4, 23, 8, 20, 8.5);
    path([[wind ? 5 : 6, 18], [wind ? 14 : 21, 18]]);
    if (wind) context.bezierCurveTo(20, 18, 18, 23, 15, 21.4);
    if (key === "storm") path([[5, 4], [10.5, 4]]);
  } else {
    cloud(key === "cloud" ? 2 : 0);
    if (key === "rain") {
      for (const x of [7, 12, 17]) path([[x, 17], [x - 2, 21]]);
    }
    if (key === "thunder") path([[12, 15.5], [9, 19], [13, 19], [11, 23]]);
  }
  context.stroke();
  return canvas;
}

const forecast = $(".forecast");
const wallpaper = $(".wallpaper");
const wallpaperLayers = all(".wallpaper-image");
const forecastButtons = new Map();
const atlasTabs = new Map();
const mapButtons = new Map();
const postcardSelect = $("#postcard-weather");

for (const key of keys) {
  const entry = weather[key];
  const button = element("button", "weather-button");
  button.type = "button";
  button.append(icon(key, entry.color), element("strong", "", entry.emotion), element("small", "", entry.sky));
  button.addEventListener("click", () => selectWeather(key));
  $("#weather-buttons").append(button);
  forecastButtons.set(key, button);

  const tab = element("button", "atlas-card");
  tab.type = "button";
  tab.id = `atlas-${key}`;
  tab.dataset.scene = key;
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", "atlas-detail");
  tab.style.setProperty("--art", artCSS(key));
  const label = element("span");
  label.append(element("strong", "", entry.emotion), element("small", "", entry.sky));
  const tabArrow = element("span", "", "↗");
  tabArrow.setAttribute("aria-hidden", "true");
  tab.append(label, tabArrow);
  tab.addEventListener("click", () => {
    selectWeather(key);
    if (tab.tabIndex < 0) {
      for (const item of atlasTabs.values()) item.tabIndex = item === tab ? 0 : -1;
    }
  });
  $("#atlas-cards").append(tab);
  atlasTabs.set(key, tab);

  const node = element("button", "map-node");
  node.type = "button";
  node.style.setProperty("--x", `${entry.point[0]}%`);
  node.style.setProperty("--y", `${entry.point[1]}%`);
  node.style.setProperty("--node-color", entry.color);
  node.append(element("i"), element("span", "", entry.emotion));
  node.addEventListener("click", () => selectWeather(key));
  $("#map-nodes").append(node);
  mapButtons.set(key, node);

  const option = element("option", "", `${entry.emotion} ／ ${entry.sky}`);
  option.value = key;
  postcardSelect.append(option);
}

function bindTabKeys(tablist, tabs, activate) {
  tablist.addEventListener("keydown", (event) => {
    const index = tabs.indexOf(event.target);
    if (index < 0) return;
    const positions = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
    if (!(event.key in positions)) return;
    event.preventDefault();
    const next = (positions[event.key] + tabs.length) % tabs.length;
    if (activate) activate(next);
    else tabs.forEach((tab, i) => { tab.tabIndex = i === next ? 0 : -1; });
    tabs[next].focus();
  });
}

function selectWeather(key) {
  const entry = weather[key];
  const changed = key !== selectedWeather || !forecastButtons.get(key).hasAttribute("aria-pressed");
  if (!changed) return;
  selectedWeather = key;
  forecast.dataset.weather = key;
  forecast.style.setProperty("--reading-color", entry.color);
  syncWallpaperScene();
  $("#reading-en").textContent = entry.en.toUpperCase();
  $("#reading-title").replaceChildren(entry.emotion, element("span", "", " / "), entry.sky);
  $("#reading-line").textContent = entry.line;
  const reading = $(".hero-reading");
  reading.getAnimations().forEach((animation) => animation.cancel());
  if (wallpaperPainting && motionEnabled() && inView(reading)) {
    reading.animate([
      { opacity: .55, transform: "translateY(6px)" },
      { opacity: .68, transform: "translateY(5px)", offset: .36 },
      { opacity: 1, transform: "none" },
    ], { duration: 560, easing: "ease-out" });
  }

  for (const item of keys) {
    forecastButtons.get(item).setAttribute("aria-pressed", String(item === key));
    mapButtons.get(item).setAttribute("aria-pressed", String(item === key));
    atlasTabs.get(item).setAttribute("aria-selected", String(item === key));
    atlasTabs.get(item).tabIndex = item === key ? 0 : -1;
  }

  $("#atlas-detail").setAttribute("aria-labelledby", `atlas-${key}`);
  $("#atlas-detail-en").textContent = entry.en;
  $("#atlas-detail-title").textContent = `${entry.emotion} / ${entry.sky}`;
  $("#atlas-meaning").textContent = entry.meaning;
  $("#atlas-triggers").textContent = entry.triggers;
  $("#atlas-signs").textContent = entry.signs;

  $("#map-emotion").textContent = entry.emotion;
  $("#map-summary").textContent = entry.map;
  const neighbors = Object.entries(entry.links).map(([neighbor, description]) => {
    const row = element("div", "map-neighbor");
    const button = element("button", "", weather[neighbor].emotion);
    button.type = "button";
    button.addEventListener("click", () => {
      selectWeather(neighbor);
      mapButtons.get(neighbor).focus({ preventScroll: true });
    });
    row.append(button, element("span", "", description));
    return row;
  });
  $("#map-neighbors").replaceChildren(...neighbors);
  animateMapLinks();

  postcardSelect.value = key;
  updatePostcard();
}

bindTabKeys($("#atlas-cards"), keys.map((key) => atlasTabs.get(key)));
postcardSelect.addEventListener("change", () => selectWeather(postcardSelect.value));
$("#choose-weather").addEventListener("click", () => forecastButtons.get(selectedWeather).focus());

const mapCanvas = $("#map-canvas");
const mapContext = mapCanvas.getContext("2d");
const mapConnections = $("#map-connections");
const connectionContext = mapConnections.getContext("2d");
let mapFrame = 0;
let mapProgress = 1;

function renderMap() {
  const { width, height } = mapCanvas.getBoundingClientRect();
  if (!width || !height) return;
  const ratio = Math.min(devicePixelRatio, 2);
  mapCanvas.width = Math.round(width * ratio);
  mapCanvas.height = Math.round(height * ratio);
  mapContext.setTransform(mapCanvas.width / 100, 0, 0, mapCanvas.height / 100, 0, 0);
  mapConnections.width = mapCanvas.width;
  mapConnections.height = mapCanvas.height;
  connectionContext.setTransform(mapCanvas.width / 100, 0, 0, mapCanvas.height / 100, 0, 0);
  const fields = [[23, 22, 0], [73, 25, 1.2], [41, 76, 3.1], [79, 73, 2.4]];
  for (const [x, y, phase] of fields) {
    for (const ring of [10, 15, 20, 25, 30, 35]) {
      mapContext.beginPath();
      for (let i = 0; i <= 72; i++) {
        const angle = i * Math.PI / 36;
        const wobble = 1 + Math.sin(angle * 3 + phase) * .15 + Math.cos(angle * 2 - phase) * .23;
        const px = x + Math.cos(angle) * ring * wobble;
        const py = y + Math.sin(angle) * ring * wobble * (width < 340 ? .78 : 1.02);
        if (i === 0) mapContext.moveTo(px, py);
        else mapContext.lineTo(px, py);
      }
      mapContext.closePath();
      mapContext.strokeStyle = ring === 20 ? "#a1cabf62" : "#a1cabf36";
      mapContext.lineWidth = ring === 20 ? .31 : .22;
      mapContext.stroke();
    }
  }

  const connected = new Set();
  for (const key of keys) {
    for (const neighbor of Object.keys(weather[key].links)) {
      const id = [key, neighbor].sort().join("/");
      if (connected.has(id)) continue;
      connected.add(id);
      drawConnection(mapContext, key, neighbor, false);
    }
  }
  paintMapLinks(mapProgress);
}

function drawConnection(context, from, to, active, amount = 1) {
  if (amount <= 0) return;
  const [x, y] = weather[from].point;
  const [nextX, nextY] = weather[to].point;
  const cx = (x + nextX) / 2;
  const cy = (y + nextY) / 2 - 6;
  const midX = x + (cx - x) * amount;
  const midY = y + (cy - y) * amount;
  const endX = midX + (cx + (nextX - cx) * amount - midX) * amount;
  const endY = midY + (cy + (nextY - cy) * amount - midY) * amount;
  context.beginPath();
  context.moveTo(x, y);
  context.quadraticCurveTo(midX, midY, endX, endY);
  context.strokeStyle = active ? weather[from].color : "#c7dacf55";
  context.lineWidth = active ? .43 : .26;
  context.setLineDash(active ? [1.12, .62] : [.75, 1.5]);
  context.stroke();
  context.setLineDash([]);
  if (active && amount < 1) {
    context.fillStyle = weather[from].color;
    context.beginPath();
    context.arc(endX, endY, .78, 0, Math.PI * 2);
    context.fill();
  }
}

function paintMapLinks(progress) {
  mapProgress = progress;
  connectionContext.clearRect(0, 0, 100, 100);
  Object.keys(weather[selectedWeather].links).forEach((neighbor, index) => {
    const step = limit((progress - index * .24) / .76, 0, 1);
    drawConnection(connectionContext, selectedWeather, neighbor, true, 1 - (1 - step) ** 2);
  });
}

function animateMapLinks() {
  cancelAnimationFrame(mapFrame);
  mapFrame = 0;
  if (!motionEnabled() || !inView(mapConnections)) {
    paintMapLinks(1);
    return;
  }
  const started = performance.now();
  const draw = (now) => {
    const progress = motionEnabled() && inView(mapConnections) ? limit((now - started) / 620, 0, 1) : 1;
    paintMapLinks(progress);
    mapFrame = progress < 1 ? requestAnimationFrame(draw) : 0;
  };
  paintMapLinks(0);
  mapFrame = requestAnimationFrame(draw);
}

new ResizeObserver(renderMap).observe(mapCanvas);

const fx = $(".weather-fx");
const fxContext = fx.getContext("2d");
const weatherChange = $(".weather-change");
const changeContext = weatherChange.getContext("2d");
const changeMask = element("canvas");
const changeMaskContext = changeMask.getContext("2d");
const atmosphereCanvas = element("canvas");
const atmosphereContext = atmosphereCanvas.getContext("2d");
const scrollVeil = $(".scroll-veil");
const particles = Array.from({ length: 280 }, () => [Math.random(), Math.random(), .55 + Math.random(), Math.random()]);
const wallpaperPeriod = 12;
const fullTurn = Math.PI * 2;
const valleyRiver = [[.531, .734], [.505, .770], [.556, .792], [.602, .823], [.561, .858], [.605, .911], [.676, .957], [.667, 1.005]];
const dawnGrass = [[.06, .48, .91], [.65, .96, .90]];
const lakeGrass = [[.04, .51, .94], [.79, .99, .974]];
const sceneryRegions = {
  hope: [
    { box: [.07, .54, .88, .087], sway: [.018, .005], offset: .3 },
    { box: [0, .664, .52, .19], sway: [.032, .010], offset: 0 },
    { box: [.29, .640, .47, .102], sway: [-.021, .006], offset: 1.1 },
    { box: [.635, .676, .365, .143], sway: [.022, .010], offset: .8 },
    { box: [.025, .860, .50, .14], sway: [.022, .008], offset: 1.5 },
    { box: [.640, .838, .35, .16], sway: [-.018, .007], offset: .65 },
  ],
  day: [
    { box: [0, .02, .23, .47], sway: [.027, .013], offset: .1 },
    { box: [.75, .015, .25, .51], sway: [-.021, .013], offset: 1.4 },
    { box: [0, .56, .29, .44], sway: [.018, .012], offset: .8 },
    { box: [.79, .63, .21, .37], sway: [-.021, .015], offset: 0 },
  ],
  shelter: [
    { box: [.51, .02, .49, .60], sway: [.030, .016], offset: .3 },
    { box: [.02, .738, .50, .26], sway: [.022, .012], offset: .6 },
    { box: [.63, .901, .37, .099], sway: [-.024, .009], offset: 1.4 },
  ],
  rain: [
    { box: [.08, .07, .84, .42], sway: [.034, .018], offset: .2 },
    { box: [.14, .40, .80, .23], sway: [-.020, .009], offset: 1.1 },
    { box: [.19, .67, .79, .30], sway: [.025, .009], offset: .6 },
  ],
  thunder: [
    { box: [.01, .01, .60, .54], sway: [.034, .021], offset: .4 },
    { box: [.04, .46, .91, .35], sway: [-.042, .022], offset: 1.6 },
    { box: [.03, .78, .89, .21], sway: [.020, .008], offset: 1.4 },
  ],
  fog: [
    { box: [.02, .08, .83, .48], sway: [.052, .028], offset: .5 },
    { box: [.15, .39, .81, .36], sway: [-.050, .023], offset: 1.4 },
    { box: [.02, .64, .93, .34], sway: [.067, .022], offset: .6 },
  ],
  breeze: [
    { box: [.09, .03, .90, .47], sway: [.034, .013], offset: .2 },
    { box: [.05, .50, .82, .28], sway: [-.017, .010], offset: 1.2 },
    { box: [.68, .53, .32, .47], sway: [.027, .012], offset: .8 },
  ],
  storm: [
    { box: [.01, .00, .74, .58], sway: [.044, .023], offset: .25 },
    { box: [.33, .43, .66, .35], sway: [-.044, .026], offset: 1.5 },
    { box: [.03, .66, .92, .34], sway: [.052, .032], offset: .6 },
  ],
  cloud: [
    { box: [.01, .03, .91, .42], sway: [.039, .016], offset: .15 },
    { box: [.13, .37, .84, .40], sway: [-.049, .024], offset: 1.35 },
    { box: [.06, .74, .89, .26], sway: [.024, .010], offset: .7 },
  ],
};
const atmosphere = {
  day:     { sky: "#fff4dea5", middle: "#ffe7ae71", near: "#fbefc780", particle: "#fff1bf", flow: 1, tint: "#ffe5ac" },
  rain:    { sky: "#8ebada70", middle: "#96c2e082", near: "#6ca5c57f", particle: "#c6e8ff", flow: 1, tint: "#8dbddd" },
  thunder: { sky: "#8c83d18b", middle: "#c5a8f091", near: "#aba0df77", particle: "#e7dfff", flow: 2, tint: "#b3a2eb" },
  fog:     { sky: "#c9e0ca87", middle: "#c9e3d1ad", near: "#c5ddcea1", particle: "#e0f4de", flow: 1, tint: "#c2deca" },
  breeze:  { sky: "#ffecd18b", middle: "#a8e5d578", near: "#aee1c97f", particle: "#ddf8e7", flow: 1, tint: "#bce9d2" },
  storm:   { sky: "#dc977486", middle: "#e5a07793", near: "#dbb09295", particle: "#ffdeb1", flow: 3, tint: "#e0a385" },
  cloud:   { sky: "#bcc6d189", middle: "#ede5d395", near: "#bbc9d38d", particle: "#f3efe0", flow: 1, tint: "#c8d0d8" },
  hope:    { sky: "#edc7e273", middle: "#ffd196a8", near: "#b9c7ef86", particle: "#ffdcaa", flow: 1, tint: "#f7c596" },
  shelter: { sky: "#ecf4fb8d", middle: "#c3e6f595", near: "#bfdfce6e", particle: "#fff2c8", flow: 1, tint: "#b9dced" },
};
const waterBodies = {
  rain: { outline: [[0, .66], [.43, .64], [1, .60], [1, 1], [0, 1]], line: .66, reflection: .86, color: "#c8e7fb" },
  breeze: { outline: [[0, .61], [.66, .62], [.78, .68], [.69, 1], [0, 1]], line: .63, reflection: .49, color: "#e1f2d1" },
  shelter: { outline: [[.424, .71], [.557, .697], [1, .697], [1, .910], [.84, .935], [.707, .91], [.607, .861], [.534, .812], [.468, .764]], line: .70, reflection: .716, color: "#fff7d2" },
};
const sceneryCache = new Map();
const glowBrushes = new Map();
const desktopMouse = matchMedia("(any-hover: hover) and (any-pointer: fine)");
const mouseEffect = { x: 0, y: 0, vx: 0, vy: 0, strength: 0 };
const cloudWakes = [];
const mousePetals = [];
const mouseRipples = [];
const gustWakes = [];
let mouseSample = null;
let lastCloudAt = -Infinity;
let lastPetalAt = -Infinity;
let lastGustAt = -Infinity;
let lastRipple = null;
let wallpaperTop = 0;
let cloudBuffer = null;
let showingShelter = false;
let requestedWallpaper = "";
let wallpaperRequest = 0;
let wallpaperPainting = null;
let wallpaperView = null;
let wallpaperChange = null;
let fxFrame = 0;
let lastFrame = 0;
let wallpaperElapsed = 0;
let weatherSize = { width: 1, height: 1 };
const weatherChangeDuration = 780;

function syncWallpaperScene() {
  if (showingShelter) wallpaper.dataset.shelterSound = soundChoice;
  else delete wallpaper.dataset.shelterSound;

  const key = showingShelter ? "shelter" : selectedWeather;
  if (key === requestedWallpaper) return;
  requestedWallpaper = key;
  const request = ++wallpaperRequest;
  getImage(key).then((image) => {
    if (request !== wallpaperRequest) return;
    if (image && wallpaperPainting && motionEnabled()) beginWeatherChange(key, image);
    else commitWallpaper(key, image);
  });
}

function commitWallpaper(key, image) {
  const layer = showBackdrop(wallpaperLayers, key);
  layer.style.removeProperty("transform");
  wallpaperPainting = image ? { key, image, layer, layout: fitPainting(image, layer) } : null;
  wallpaperView = wallpaperPainting?.layout || null;
  wallpaper.style.setProperty("--weather-tint", atmosphere[key].tint);
  forecast.dataset.appearance = key === "shelter" ? selectedWeather : key;
  wallpaperChange = null;
  if (!reducedMotion.matches) renderWallpaper(wallpaperElapsed);
  weatherChange.classList.remove("is-active");
}

function beginWeatherChange(key, image) {
  let previousFrame = null;
  if (wallpaperChange) {
    previousFrame = element("canvas");
    previousFrame.width = weatherChange.width;
    previousFrame.height = weatherChange.height;
    previousFrame.getContext("2d").drawImage(weatherChange, 0, 0);
  }
  const layer = wallpaperLayers.find((item) => item !== wallpaperPainting.layer);
  layer.dataset.scene = key;
  wallpaperChange = { key, image, layer, previousFrame, layout: fitPainting(image, layer), started: performance.now() };
  wallpaper.style.setProperty("--weather-tint", atmosphere[key].tint);
  weatherChange.classList.add("is-active");
  renderWallpaper(wallpaperElapsed, wallpaperChange.started);
}

function paintWeatherChange(phase, angle, progress) {
  const { key, previousFrame } = wallpaperChange;
  if (progress >= .63 && key !== "shelter" && forecast.dataset.appearance !== key) forecast.dataset.appearance = key;
  const { width, height } = weatherSize;
  const profile = atmosphere[key];
  const driven = key === "rain" || key === "thunder" || key === "storm";
  const sweep = limit((progress - .055) / .88, 0, 1);
  const eased = sweep * sweep * (3 - 2 * sweep);
  const band = Math.min(310, width * .27);
  const front = -band + eased * (width + band * 2);
  paintScene(changeContext, wallpaperPainting, wallpaperView, phase, angle, true);
  if (sweep > 0) {
    const view = animatedView(wallpaperChange, angle);
    paintScene(changeMaskContext, wallpaperChange, view, phase, angle, true);
    if (sweep < 1) {
      const fade = changeMaskContext.createLinearGradient(front - band, 0, front + band, driven ? band * .28 : 0);
      fade.addColorStop(0, "#fff");
      fade.addColorStop(1, "#fff0");
      changeMaskContext.globalCompositeOperation = "destination-in";
      changeMaskContext.fillStyle = fade;
      changeMaskContext.fillRect(0, 0, width, height);
      changeMaskContext.globalCompositeOperation = "source-over";
    }
    changeContext.drawImage(changeMask, 0, 0, width, height);
  }
  const intensity = Math.sin(Math.PI * progress);
  changeContext.globalAlpha = intensity * .65;
  glow(changeContext, front + band * .32, height * .48, band * 1.21, height * .77, profile.middle);
  for (let i = 0; i < 42; i++) {
    const [sx, sy, speed, seed] = particles[i];
    const px = front + (sx - .34) * band * 2;
    const py = (sy + progress * speed * (driven ? .65 : .18)) % 1 * height;
    changeContext.globalAlpha = intensity * (.21 + seed * .56);
    changeContext.fillStyle = profile.particle;
    changeContext.fillRect(px, py, speed * (driven ? 2.3 : 1.2), speed * (driven ? 7 : 1.2));
  }
  if (previousFrame) {
    changeContext.globalAlpha = Math.max(0, 1 - progress / .30) ** 1.7;
    changeContext.drawImage(previousFrame, 0, 0, width, height);
  }
  changeContext.globalAlpha = 1;
}

function limit(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function recordMouse(event) {
  if (event.pointerType !== "mouse" || !desktopMouse.matches || reducedMotion.matches || document.hidden) return;
  const x = event.clientX;
  const y = event.clientY - wallpaperTop;
  if (x < 0 || x >= weatherSize.width || y < 0 || y >= weatherSize.height) {
    mouseSample = null;
    return;
  }
  const now = performance.now();
  const previous = mouseSample;
  const dt = previous ? (now - previous.at) / 1000 : 0;
  const continuing = dt > 0 && dt < .28;
  if (!previous) {
    mouseEffect.x = x;
    mouseEffect.y = y;
  }
  const delta = Math.max(dt, .012);
  mouseSample = {
    x, y, at: now,
    vx: continuing ? limit((x - previous.x) / delta, -980, 980) : 0,
    vy: continuing ? limit((y - previous.y) / delta, -760, 760) : 0,
  };
}

function resetMouseMotion() {
  mouseSample = null;
  mouseEffect.vx = 0;
  mouseEffect.vy = 0;
  mouseEffect.strength = 0;
  cloudWakes.length = 0;
  mousePetals.length = 0;
  mouseRipples.length = 0;
  gustWakes.length = 0;
  lastPetalAt = -Infinity;
  lastCloudAt = -Infinity;
  lastGustAt = -Infinity;
  lastRipple = null;
}

function projectMouse(layout, x = mouseEffect.x, y = mouseEffect.y) {
  return [(x - layout.left) / layout.width, (y - layout.top) / layout.height];
}

function overLake(u, v, outline) {
  let inside = false;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const [x1, y1] = outline[i];
    const [x2, y2] = outline[j];
    if ((y1 > v) !== (y2 > v) && u < x1 + (x2 - x1) * (v - y1) / (y2 - y1)) inside = !inside;
  }
  return inside;
}

function advanceMouse(now, dt, layout, key) {
  const remaining = mouseSample ? limit(1 - (now - mouseSample.at - 80) / 260, 0, 1) : 0;
  const targetVx = (mouseSample?.vx || 0) * remaining;
  const targetVy = (mouseSample?.vy || 0) * remaining;
  const speed = Math.hypot(targetVx, targetVy);
  const ease = 1 - Math.exp(-dt * 14);
  if (mouseSample) {
    mouseEffect.x += (mouseSample.x - mouseEffect.x) * ease;
    mouseEffect.y += (mouseSample.y - mouseEffect.y) * ease;
  }
  mouseEffect.vx += (targetVx - mouseEffect.vx) * ease;
  mouseEffect.vy += (targetVy - mouseEffect.vy) * ease;
  const target = speed > 4 ? Math.min(1, .20 + speed / 485) : 0;
  mouseEffect.strength += (target - mouseEffect.strength) * (1 - Math.exp(-dt * (target ? 9 : 3.7)));
  if (!target && mouseEffect.strength < .008) mouseEffect.strength = 0;

  const step = Math.min(dt, .085);
  const friction = Math.exp(-step * 1.2);
  for (let i = cloudWakes.length - 1; i >= 0; i--) {
    const cloud = cloudWakes[i];
    cloud.age += dt;
    if (cloud.age >= .94) cloudWakes.splice(i, 1);
    else {
      cloud.x += cloud.vx * step;
      cloud.y += cloud.vy * step;
      cloud.vx *= friction;
      cloud.vy *= friction;
    }
  }
  for (let i = mousePetals.length - 1; i >= 0; i--) {
    const petal = mousePetals[i];
    petal.age += dt;
    if (petal.age >= petal.life) mousePetals.splice(i, 1);
    else if (petal.age >= 0) {
      petal.vx *= friction;
      petal.vy *= friction;
      petal.x += petal.vx * step;
      petal.y += (petal.vy + 11) * step;
    }
  }
  for (let i = mouseRipples.length - 1; i >= 0; i--) {
    const ripple = mouseRipples[i];
    ripple.age += dt;
    if (ripple.age >= ripple.life) mouseRipples.splice(i, 1);
  }
  for (let i = gustWakes.length - 1; i >= 0; i--) {
    const wake = gustWakes[i];
    wake.age += dt;
    if (wake.age >= wake.life) gustWakes.splice(i, 1);
  }

  if (!mouseSample || now - mouseSample.at > 120 || speed < 17) return;
  const [u, v] = projectMouse(layout, mouseSample.x, mouseSample.y);
  const inClouds = key === "hope" ? v > .634 && v < .839 : v > .24 && v < .89;
  if ((key === "hope" || key === "fog") && inClouds && cloudWakes.length < 8 && now - lastCloudAt >= 110) {
    lastCloudAt = now;
    const direction = Math.atan2(targetVy, targetVx);
    cloudWakes.push({ key, x: mouseEffect.x - Math.cos(direction) * 32, y: mouseEffect.y - Math.sin(direction) * 19,
      vx: targetVx * .097, vy: targetVy * .049, angle: direction, age: 0, strength: mouseEffect.strength });
  }
  const onFlowers = v > .57 && v < .99 && (u < .405 || u > .687);
  if (key === "day" && onFlowers && now - lastPetalAt >= 128 && mousePetals.length <= 16) {
    lastPetalAt = now;
    const direction = Math.atan2(targetVy, targetVx);
    const force = limit(speed * .43, 44, 275);
    for (let i = 0; i < 2; i++) {
      const bearing = direction + (i ? .18 : -.15);
      const far = i === 0;
      mousePetals.push({
        x: mouseSample.x + (i ? -9 : 7), y: mouseSample.y + (i ? 8 : -5),
        vx: Math.cos(bearing) * force * (far ? .57 : 1.15), vy: Math.sin(bearing) * force * (far ? .63 : 1.08),
        age: far ? -.115 : 0, life: far ? 1.46 : 1.83, size: far ? 3.4 : 6.8, bearing, far,
      });
    }
  }
  if (waterBodies[key] && overLake(u, v, waterBodies[key].outline) && mouseRipples.length < 12) {
    const rain = key === "rain";
    const spaced = !lastRipple || lastRipple.key !== key || (now - lastRipple.at >= (rain ? 93 : 156)
      && Math.hypot(mouseSample.x - lastRipple.x, mouseSample.y - lastRipple.y) >= 24);
    if (spaced) {
      lastRipple = { ...mouseSample, key };
      mouseRipples.push({ key, u, v, age: 0, life: rain ? .91 : 1.57, force: limit(.39 + speed / 745, .39, .96) });
    }
  }
  if ((key === "thunder" || key === "storm") && speed > (key === "thunder" ? 175 : 65)
      && gustWakes.length < 9 && now - lastGustAt >= 86) {
    lastGustAt = now;
    gustWakes.push({ key, x: mouseSample.x, y: mouseSample.y, vx: targetVx, vy: targetVy,
      age: 0, life: key === "storm" ? .89 : .54, strength: limit(speed / 830, .28, 1) });
  }
}

window.addEventListener("pointermove", recordMouse, { passive: true });
window.addEventListener("pointerout", (event) => {
  if (event.pointerType === "mouse" && !event.relatedTarget) mouseSample = null;
});
window.addEventListener("pointercancel", (event) => { if (event.pointerType === "mouse") mouseSample = null; });
window.addEventListener("blur", () => { mouseSample = null; });
desktopMouse.addEventListener("change", () => { if (!desktopMouse.matches) resetMouseMotion(); });

function sizeSurface(canvas, context) {
  const width = Math.max(1, canvas.clientWidth);
  const height = Math.max(1, canvas.clientHeight);
  const ratio = Math.min(devicePixelRatio, 1.2, 1680 / width);
  canvas.width = Math.max(1, Math.round(width * ratio));
  canvas.height = Math.max(1, Math.round(height * ratio));
  context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
  return { width, height };
}

function fitPainting(image, layer) {
  const width = layer.clientWidth;
  const height = layer.clientHeight;
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const pictureWidth = image.naturalWidth * scale;
  const pictureHeight = image.naturalHeight * scale;
  const position = getComputedStyle(layer);
  return {
    left: (width - pictureWidth) * parseFloat(position.backgroundPositionX) / 100,
    top: (height - pictureHeight) * parseFloat(position.backgroundPositionY) / 100,
    width: pictureWidth,
    height: pictureHeight,
  };
}

function point(layout, x, y) {
  return [layout.left + layout.width * x, layout.top + layout.height * y];
}

function glow(context, x, y, width, height, color) {
  if (!glowBrushes.has(color)) {
    const brush = element("canvas");
    brush.width = brush.height = 128;
    const ink = brush.getContext("2d");
    const light = ink.createRadialGradient(64, 64, 0, 64, 64, 64);
    light.addColorStop(0, color);
    light.addColorStop(1, `${color.slice(0, 7)}00`);
    ink.fillStyle = light;
    ink.fillRect(0, 0, 128, 128);
    glowBrushes.set(color, brush);
  }
  context.drawImage(glowBrushes.get(color), x - width, y - height, width * 2, height * 2);
}

function cloudBrush() {
  if (cloudBuffer) return cloudBuffer;
  const surface = element("canvas");
  const mask = element("canvas");
  surface.width = mask.width = 288;
  surface.height = mask.height = 120;
  const feather = mask.getContext("2d");
  feather.translate(mask.width / 2, mask.height / 2);
  feather.scale(mask.width / 2, mask.height / 2);
  const edge = feather.createRadialGradient(0, 0, .2, 0, 0, 1);
  edge.addColorStop(0, "#fff");
  edge.addColorStop(.51, "#fffe");
  edge.addColorStop(1, "#fff0");
  feather.fillStyle = edge;
  feather.fillRect(-1, -1, 2, 2);
  cloudBuffer = { surface, mask, context: surface.getContext("2d") };
  return cloudBuffer;
}

function paintCloudResponse(context, { key, image }, layout) {
  const strength = mouseEffect.strength;
  if (!strength) return;
  const [u, v] = projectMouse(layout);
  const dawn = key === "hope";
  if (dawn && v > .27 && v < .86) {
    context.globalAlpha = strength * .59;
    glow(context, ...point(layout, limit(u, .06, .94), .626), layout.width * .138, layout.height * .059, "#ffc78aa8");
    context.globalAlpha = 1;
  }
  const minY = dawn ? .628 : .23;
  const maxY = dawn ? .844 : .89;
  if (v < minY || v > maxY || u <= 0 || u >= 1) return;

  const { surface, mask, context: brush } = cloudBrush();
  const width = Math.min(dawn ? 350 : 405, weatherSize.width * .33);
  const height = width * (dawn ? .40 : .53);
  const left = mouseEffect.x - width / 2;
  const top = mouseEffect.y - height / 2;
  const sw = image.naturalWidth;
  const sh = image.naturalHeight;
  const stripe = 6;
  const stripHeight = height / layout.height * sh;
  const sourceX = (column) => {
    const fraction = column / surface.width;
    const progress = fraction * 2 - 1;
    const shift = (Math.tanh(progress * 2.6) * width * .17 + mouseEffect.vx * .023) * strength * (1 - progress * progress);
    return limit((left + fraction * width - layout.left - shift) / layout.width * sw, 0, sw - 1);
  };
  brush.clearRect(0, 0, surface.width, surface.height);
  for (let column = 0; column < surface.width; column += stripe) {
    const progress = (column + stripe / 2) / surface.width * 2 - 1;
    const easing = 1 - progress * progress;
    const shiftY = (Math.sin(progress * Math.PI) * 10 + mouseEffect.vy * .012) * strength * easing;
    const sx = sourceX(column);
    const swidth = limit(sourceX(column + stripe) - sx, 1, sw - sx);
    const sy = (top - layout.top - shiftY) / layout.height * sh;
    brush.drawImage(image, sx, limit(sy, 0, sh - stripHeight), swidth, stripHeight, column, 0, stripe, surface.height);
  }
  brush.globalCompositeOperation = "destination-in";
  brush.drawImage(mask, 0, 0);
  brush.globalCompositeOperation = "source-over";

  context.save();
  context.beginPath();
  const [bandX, bandY] = point(layout, 0, minY);
  context.rect(bandX, bandY, layout.width, (maxY - minY) * layout.height);
  if (dawn) {
    const [figureX, figureY] = point(layout, .535, .733);
    context.rect(figureX, figureY, layout.width * .088, layout.height * (maxY - .733));
  }
  context.clip("evenodd");
  context.globalAlpha = strength * .92;
  context.drawImage(surface, left, top, width, height);
  context.globalAlpha = strength * .80;
  glow(context, mouseEffect.x, mouseEffect.y, width * .36, height * .51, dawn ? "#ffd3a680" : "#293e3f76");
  context.restore();
}

function paintCloudWakes(context, layout, key) {
  if (!cloudWakes.length) return;
  context.save();
  if (key === "hope") {
    const [x, y] = point(layout, 0, .628);
    const [figureX, figureY] = point(layout, .535, .733);
    context.beginPath();
    context.rect(x, y, layout.width, layout.height * .221);
    context.rect(figureX, figureY, layout.width * .088, layout.height * .116);
    context.clip("evenodd");
  }
  for (const wake of cloudWakes) {
    if (wake.key !== key) continue;
    const progress = wake.age / .94;
    const opacity = Math.sin(progress * Math.PI) * (1 - progress) * wake.strength;
    context.save();
    context.translate(wake.x, wake.y);
    context.rotate(wake.angle * .65);
    context.globalAlpha = opacity * .57;
    const color = atmosphere[key].near;
    glow(context, -9 - progress * 23, -12 - progress * 12, 61 + progress * 30, 11 + progress * 16, color);
    glow(context, 3 - progress * 12, 13 + progress * 11, 55 + progress * 33, 8 + progress * 16, color);
    context.restore();
  }
  context.restore();
}

function paintMousePetals(context) {
  for (const petal of mousePetals) {
    if (petal.age < 0) continue;
    const time = petal.age / petal.life;
    const opacity = Math.min(time * 9, (1 - time) * 2.6, 1);
    const turn = Math.sin(petal.age * 9 + petal.bearing);
    const length = petal.size;
    context.save();
    context.translate(petal.x, petal.y + turn * 2.8);
    context.rotate(petal.bearing + turn * .67);
    context.globalAlpha = opacity * (petal.far ? .62 : .92);
    context.fillStyle = petal.far ? "#ffc0cd" : "#ffe2dd";
    context.beginPath();
    context.moveTo(-length, 0);
    context.bezierCurveTo(-length * .2, -length * .70, length * .62, -length * .67, length, -.4);
    context.bezierCurveTo(length * .57, length * .46, -length * .2, length * .70, -length, 0);
    context.fill();
    context.restore();
  }
}

function paintRiverResponse(context, layout) {
  if (!mouseEffect.strength) return;
  let closest = null;
  let distance = 34;
  for (let i = 1; i < valleyRiver.length; i++) {
    const [x, y] = point(layout, ...valleyRiver[i - 1]);
    const [nextX, nextY] = point(layout, ...valleyRiver[i]);
    const dx = nextX - x;
    const dy = nextY - y;
    const position = limit(((mouseEffect.x - x) * dx + (mouseEffect.y - y) * dy) / (dx * dx + dy * dy), 0, 1);
    const projected = [x + dx * position, y + dy * position];
    const gap = Math.hypot(mouseEffect.x - projected[0], mouseEffect.y - projected[1]);
    if (gap < distance) {
      distance = gap;
      closest = projected;
    }
  }
  if (!closest) return;
  context.globalAlpha = mouseEffect.strength * (1 - distance / 34);
  const [x, y] = closest;
  glow(context, x, y, 28, 2.9, "#fffbe5ed");
  glow(context, x - 8, y - 4.1, 13, 1.3, "#f8fffbc6");
  context.globalAlpha = 1;
}

function clipWater(context, layout, outline) {
  context.beginPath();
  context.moveTo(...point(layout, ...outline[0]));
  for (const [u, v] of outline.slice(1)) context.lineTo(...point(layout, u, v));
  context.closePath();
  context.clip();
}

function paintLakeRipples(context, { key, image }, layout) {
  if (!mouseRipples.length) return;
  const { outline, line, reflection, color } = waterBodies[key];
  const rain = key === "rain";
  context.save();
  clipWater(context, layout, outline);
  const [reflectionX] = point(layout, reflection, line);
  for (const ripple of mouseRipples) {
    if (ripple.key !== key) continue;
    const [x, y] = point(layout, ripple.u, ripple.v);
    const progress = ripple.age / ripple.life;
    const size = (1 - (1 - progress) ** 1.5) * (rain ? 41 + ripple.force * 23 : 79 + ripple.force * 58);
    const fade = Math.min(progress * 12, 1) * (1 - progress) ** 1.42;
    for (const [index, delay] of [0, 11].entries()) {
      const radius = size - delay + 4;
      if (radius <= 1) continue;
      const depth = .23 + (ripple.v - line) * .58;
      const rise = radius * depth;
      const opacity = fade * (index ? .39 : .76) * ripple.force;
      context.lineWidth = index ? 1 : 1.65;
      context.strokeStyle = `rgba(25,57,78,${opacity * .7})`;
      context.beginPath();
      context.ellipse(x, y + 1.4, radius, rise, 0, 0, Math.PI);
      context.stroke();
      context.strokeStyle = color;
      context.globalAlpha = opacity;
      context.beginPath();
      context.ellipse(x, y, radius, rise, 0, -.17, Math.PI * 1.18);
      context.stroke();
      context.globalAlpha = 1;
      const reach = (reflectionX - x) / radius;
      if (Math.abs(reach) < 1 && !index && !rain) {
        const arc = rise * Math.sqrt(1 - reach ** 2);
        paintBrokenReflection(context, image, layout, reflectionX, y + arc, radius, opacity);
        paintBrokenReflection(context, image, layout, reflectionX, y - arc, radius * .7, opacity * .78);
        context.globalAlpha = opacity;
        glow(context, reflectionX, y + arc, 37, 2.8, color);
        glow(context, reflectionX - 4, y - arc, 27, 2, color);
        context.globalAlpha = 1;
      }
    }
  }
  context.restore();
}

function paintBrokenReflection(context, image, layout, x, y, radius, opacity) {
  const width = limit(radius * .74, 15, 77);
  const height = 2.2 + radius * .025;
  const sx = (x - width / 2 - layout.left) / layout.width * image.naturalWidth;
  const sy = (y + height - layout.top) / layout.height * image.naturalHeight;
  const sw = width / layout.width * image.naturalWidth;
  const sh = height / layout.height * image.naturalHeight;
  context.save();
  context.beginPath();
  context.ellipse(x, y, width * .5, height * .68, 0, 0, fullTurn);
  context.clip();
  context.globalAlpha = opacity * .78;
  context.drawImage(image, sx, sy, sw, sh, x - width / 2, y - height / 2, width, height);
  context.restore();
}

function cutScenery(image, [x, y, width, height]) {
  const patch = element("canvas");
  patch.width = Math.round(image.naturalWidth * width * .55);
  patch.height = Math.round(image.naturalHeight * height * .55);
  const context = patch.getContext("2d");
  context.drawImage(image, x * image.naturalWidth, y * image.naturalHeight, width * image.naturalWidth, height * image.naturalHeight, 0, 0, patch.width, patch.height);
  context.globalCompositeOperation = "destination-in";
  context.setTransform(patch.width / 2, 0, 0, patch.height / 2, patch.width / 2, patch.height / 2);
  const feather = context.createRadialGradient(0, 0, .2, 0, 0, 1);
  feather.addColorStop(0, "#fff");
  feather.addColorStop(.57, "#fff");
  feather.addColorStop(1, "#fff0");
  context.fillStyle = feather;
  context.fillRect(-1, -1, 2, 2);
  return patch;
}

function paintScenery(context, { key, image }, layout, angle) {
  if (!sceneryCache.has(key)) {
    const regions = sceneryRegions[key];
    sceneryCache.set(key, regions.map((region) => ({ ...region, patch: cutScenery(image, region.box) })));
  }
  context.globalAlpha = .87;
  for (const { patch, box: [x, y, width, height], sway, offset } of sceneryCache.get(key)) {
    const [left, top] = point(layout, x + Math.sin(angle + offset) * sway[0], y + Math.sin(angle * 2 + offset) * sway[1]);
    context.drawImage(patch, left, top, width * layout.width, height * layout.height);
  }
  context.globalAlpha = 1;
}

function paintDawn(context, layout, angle) {
  context.globalAlpha = .46;
  glow(context, ...point(layout, .40 + .17 * Math.sin(angle), .495), layout.width * .32, layout.height * .031, "#f5d5ee50");
  context.globalAlpha = .64 + .28 * Math.sin(angle - 1.1);
  glow(context, ...point(layout, .59 + .012 * Math.sin(angle), .625), layout.width * .26, layout.height * .088, "#ffc588ad");
  context.globalAlpha = 1;
  paintGrass(context, layout, angle, dawnGrass, "#303e4ba5");
}

function paintGrass(context, layout, angle, areas, color) {
  context.strokeStyle = color;
  context.lineWidth = 1.28;
  context.beginPath();
  areas.forEach(([from, to, depth], group) => {
    for (let i = 0; i < 17; i++) {
      const [seed, height, , offset] = particles[group * 17 + i];
      const [x, y] = point(layout, from + seed * (to - from), depth + offset * .058);
      const length = layout.height * (.021 + height * .038);
      const wind = Math.sin(angle * 2 + offset * 2.5) * length * .37;
      context.moveTo(x, y);
      context.quadraticCurveTo(x + wind * .23, y - length * .62, x + wind, y - length);
    }
  });
  context.stroke();
}

function paintValley(context, layout, phase, angle) {
  context.globalAlpha = .59;
  glow(context, ...point(layout, .47 + .22 * Math.sin(angle), .78), layout.width * .29, layout.height * .14, "#395b776e");
  for (let i = 0; i < 11; i++) {
    const depth = (phase * 2 + i / 11) % 1;
    const run = depth * (valleyRiver.length - 1);
    const index = Math.floor(run);
    const step = run - index;
    const [x, y] = valleyRiver[index];
    const [nextX, nextY] = valleyRiver[index + 1];
    context.globalAlpha = Math.sin(depth * Math.PI) * (.47 + .33 * Math.sin(angle * 3 + i));
    glow(context, ...point(layout, x + (nextX - x) * step, y + (nextY - y) * step), 6 + depth * 24, 1.5 + depth * 2.5, "#fffce3ef");
  }
  const { width, height } = weatherSize;
  for (const [index, start] of [.63, .76, .83].entries()) {
    const progress = (phase + .11 + index * .33) % 1;
    const x = width * (index % 2 ? 1.03 - progress * .72 : -.035 + progress * .76);
    const y = height * (start + progress * .06) + Math.sin(progress * 9 + index) * 11;
    const length = 3 + index * .8;
    context.save();
    context.translate(x, y);
    context.rotate(progress * 7 + index * 1.1);
    context.globalAlpha = Math.sin(progress * Math.PI) * .77;
    context.fillStyle = index % 2 ? "#fce9d8" : "#ecb7bd";
    context.beginPath();
    context.ellipse(0, 0, length, length * .46, 0, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }
  context.globalAlpha = 1;
}

function loopPosition(seed, phase, cycles, size, padding = 0) {
  const cycle = seed + phase * cycles;
  return (cycle - Math.floor(cycle)) * (size + padding * 2) - padding;
}

function mouseInfluence(x, y, radius) {
  const gap = Math.hypot(x - mouseEffect.x, y - mouseEffect.y);
  return Math.max(0, 1 - gap / radius) ** 2 * mouseEffect.strength;
}

function paintAtmosphere(context, key, phase, angle) {
  const { width, height } = weatherSize;
  const { sky, middle, near, flow } = atmosphere[key];
  context.globalAlpha = .47 + .14 * Math.sin(angle);
  glow(context, width * (.52 + .24 * Math.sin(angle)), height * (.19 + .058 * Math.cos(angle)), width * .68, height * .32, sky);
  context.globalAlpha = .39 + .12 * Math.cos(angle * 2);
  glow(context, width * (.29 + .23 * Math.cos(angle)), height * (.35 + .048 * Math.sin(angle)), width * .48, height * .09, sky);

  const layers = key === "fog" ? [.47, .62, .78, .92] : [.39, .55, .72, .91];
  for (const [i, level] of layers.entries()) {
    const wave = angle * (i < 2 ? 1 : 2) - i * 1.6;
    const x = width * (.51 + (.21 + i * .045) * Math.sin(wave));
    const slope = key === "storm" ? -.095 : key === "thunder" ? -.052 : .024;
    const y = height * (level + .038 * Math.cos(wave));
    context.save();
    context.translate(x, y);
    context.rotate(slope + .048 * Math.sin(wave));
    for (let band = 0; band < 6; band++) {
      const along = band / 5 - .5;
      const lift = height * (.041 * Math.sin(along * 5.2 + wave) - along * along * .09);
      const bend = key === "fog" ? mouseInfluence(x + along * width, y + lift, Math.min(width * .28, 325)) : 0;
      context.globalAlpha = ((key === "fog" ? .47 : .26) + .12 * Math.cos(along * 3.1 + wave)) * (1 - bend * .93);
      glow(context, along * width, lift - bend * height * .091, width * (.26 + i * .014), height * (.035 + i * .017), i < 3 ? middle : near);
    }
    context.restore();
  }

  if (key === "storm") {
    for (let i = 0; i < 9; i++) {
      const [seed, heightSeed, size, offset] = particles[i];
      const x = loopPosition(seed, phase, flow, width, width * .37);
      const y = height * (.56 + heightSeed * .44) + Math.sin(angle * 3 + offset * 6) * 17;
      context.globalAlpha = .16 + offset * .23;
      glow(context, x, y, width * (.18 + size * .081), height * .048, near);
    }
  }
  context.globalAlpha = 1;
}

const precipitation = {
  rain: { coats: [58, 66, 44], slant: -.23, flow: 1, scale: 1, color: "#bcdfff" },
  thunder: { coats: [63, 78, 64], slant: -.55, flow: 2, scale: 1.22, color: "#d8d4ff" },
  storm: { coats: [59, 67, 52], slant: -1.38, flow: 3, scale: 1.4, color: "#ffdfca" },
};

function paintRain(context, key, phase, angle) {
  const { width, height } = weatherSize;
  const { coats, slant, flow, scale, color } = precipitation[key];
  const dense = key === "thunder" ? (.5 + .5 * Math.sin(angle * 3)) ** 2 : 0;
  const pad = Math.max(86, height * .13);
  let first = 0;
  context.strokeStyle = color;
  for (const [layer, count] of coats.entries()) {
    context.lineWidth = .58 + layer * .53;
    context.globalAlpha = .18 + layer * .16 + dense * .14;
    context.beginPath();
    for (let i = first; i < first + count; i++) {
      const [px, py, speed, offset] = particles[i];
      let x = loopPosition(px, phase, flow + layer, width, pad);
      const y = loopPosition(py, phase, Math.round((3 + layer * 3) * speed), height, pad);
      const local = mouseInfluence(x, y, key === "thunder" ? 232 : 180);
      const length = height * (.012 + layer * .012) * scale * speed;
      if (key === "thunder") x += (mouseEffect.x - x) * local * .66;
      const bend = mouseEffect.vx * local * (key === "storm" ? .12 : .068);
      context.moveTo(x, y);
      context.quadraticCurveTo(x + length * slant * .36 - bend * .22, y - length * .47,
        x + length * (slant + Math.sin(angle * 2 + offset * 5) * .145) - bend, y - length);
    }
    context.stroke();
    first += count;
  }
  context.globalAlpha = 1;
}

function paintParticleField(context, key, phase, angle) {
  const { width, height } = weatherSize;
  const { particle, near, flow } = atmosphere[key];
  const storm = key === "storm";
  const petals = key === "day";
  const slow = key === "fog" || key === "cloud";
  const gold = key === "hope";
  const amount = { day: 237, rain: 93, thunder: 111, fog: 162, breeze: 142, storm: 211, cloud: 156, hope: 247, shelter: 144 }[key];
  context.fillStyle = particle;
  for (let i = 0; i < amount; i++) {
    const [px, py, speed, seed] = particles[i];
    const layer = i % 3;
    const angleOffset = i * 2.39996;
    const xSpeed = (slow || gold) && layer === 0 ? 0 : flow + (layer === 2 && (storm || petals) ? 1 : 0);
    let x = loopPosition(px, phase, xSpeed, width, width * .20) + Math.sin(angle * 2 + angleOffset) * (8 + layer * 8);
    let y = py * height + Math.sin(angle * (layer + 1) + angleOffset) * (7 + layer * 7);
    let riseFade = 1;
    if (gold) {
      const climb = (py + 1 - phase + (layer === 2 ? 1 - phase : 0)) % 1;
      y = (climb * 1.06 - .03) * height + Math.sin(angle + angleOffset) * 13;
      riseFade = Math.min(1, climb * 8, (1 - climb) * 8);
    } else if (storm && layer > 0) {
      y = height * (.23 + py * .76) + Math.cos(angle * 3 + seed * 9) * (16 + speed * 11);
    }
    const pull = mouseInfluence(x, y, key === "cloud" ? 250 : 216);
    if (key === "cloud") {
      x += (mouseEffect.x - x) * pull * .34;
      y += (mouseEffect.y - y) * pull * .38;
    } else if (key === "fog" || gold) {
      x += (x - mouseEffect.x) * pull * .66;
      y += (y - mouseEffect.y) * pull * .48;
    } else {
      x += mouseEffect.vx * pull * (.024 + layer * .018);
      y += mouseEffect.vy * pull * (.018 + layer * .010);
    }
    const pulse = .66 + .34 * Math.sin(angle * (layer + 1) + angleOffset);
    const opacity = (.16 + layer * .21) * pulse * riseFade;
    const radius = (.64 + layer * .62) * speed;
    const isPetal = petals && (layer === 2 || (layer === 1 && seed > .62));
    if (isPetal || (storm && layer === 2)) {
      const turn = Math.sin(angle * 3 + angleOffset);
      context.save();
      context.translate(x, y);
      context.rotate(storm ? -.42 + turn * .54 : turn * 1.3 + mouseEffect.vy * pull * .0014);
      context.globalAlpha = Math.min(1, opacity + pull * .48);
      context.fillStyle = isPetal ? (seed > .42 ? "#ffd3df" : "#fff2ce") : particle;
      context.beginPath();
      context.ellipse(0, 0, radius * (storm ? 2.15 : 1.72), radius * (.42 + .21 * turn), 0, 0, fullTurn);
      context.fill();
      context.restore();
    } else if (layer === 2 && (gold || key === "breeze" || key === "shelter") && i % 2 === 0) {
      context.globalAlpha = Math.min(1, opacity * 1.55 + pull * .48);
      glow(context, x, y, radius * 3.5, radius * 3.5, near);
      context.fillRect(x, y, radius * .64, radius * .64);
    } else {
      context.globalAlpha = Math.min(1, opacity + pull * .42);
      context.fillRect(x, y, radius * (storm ? 2.5 : 1), radius);
    }
  }
  context.globalAlpha = 1;
}

function paintSurfaceLight(context, { key }, layout, phase, angle) {
  const { reflection, line, outline, color } = waterBodies[key];
  const rain = key === "rain";
  context.save();
  clipWater(context, layout, outline);
  for (let i = 0; i < (rain ? 35 : 31); i++) {
    const [u, v, speed, seed] = particles[i];
    const age = (phase * (rain ? 9 : 3) + seed) % 1;
    const x = rain ? u : (u + phase) % 1;
    const y = line + .015 + v * (.96 - line);
    const [left, top] = point(layout, x, y);
    const depth = (y - line) / (1 - line);
    const edge = rain ? 1 : Math.min(1, x * 16, (1 - x) * 16);
    context.globalAlpha = Math.sin(age * Math.PI) * (.27 + depth * .47) * edge;
    if (rain) {
      context.lineWidth = .7 + depth * .45;
      context.strokeStyle = color;
      context.beginPath();
      const radius = 1 + age * (4 + 12 * depth) * speed;
      context.ellipse(left, top, radius, radius * (.16 + depth * .11), 0, 0, fullTurn);
      context.stroke();
    } else {
      glow(context, left, top, 13 + age * 55 * speed, .9 + depth * 2.7, color);
    }
  }
  if (!rain) {
    for (let i = 0; i < 11; i++) {
      const depth = i / 11;
      const swell = .53 + .47 * Math.sin(angle * 3 - i * 1.12);
      context.globalAlpha = swell ** 2 * .83;
      glow(context, ...point(layout, reflection + Math.sin(angle * 2 + i) * (.004 + depth * .014), line + .025 + depth * .23),
        11 + depth * 48, 1.6 + depth * 2.1, color);
    }
  }
  context.restore();
}

function paintLightning(context, layout, phase) {
  const pulse = Math.max(0, 1 - Math.abs(phase - .58) / .049) ** 1.45;
  if (!pulse) return;
  const [x, y] = point(layout, .868, .208);
  context.globalAlpha = .72 * pulse;
  glow(context, x, y, layout.width * .18, layout.height * .24, "#efe0ffbc");
  glow(context, x - layout.width * .10, y + layout.height * .06, layout.width * .14, layout.height * .085, "#bc96f5b0");
  context.globalAlpha = 1;
}

function paintGusts(context, key) {
  const storm = key === "storm";
  context.strokeStyle = storm ? "#ffe2b8" : "#e5d4ff";
  const color = atmosphere[key].middle;
  for (const wake of gustWakes) {
    if (wake.key !== key) continue;
    const progress = wake.age / wake.life;
    const fade = Math.min(progress * 9, 1) * (1 - progress) ** 1.4 * wake.strength;
    const reach = (storm ? 95 : 59) + progress * 95;
    context.save();
    context.translate(wake.x + (wake.vx * .27 + (storm ? 190 : -90)) * wake.age, wake.y + wake.vy * .15 * wake.age);
    context.rotate(Math.atan2(wake.vy, wake.vx) * .72 - (storm ? .15 : .41));
    context.globalAlpha = fade * (storm ? .83 : .69);
    glow(context, reach * .26, 1, reach * 1.48, storm ? 41 : 29, color);
    context.lineWidth = storm ? 1.15 : .85;
    context.beginPath();
    for (let i = 0; i < (storm ? 21 : 37); i++) {
      const [px, py, speed, seed] = particles[i];
      const x = (px - .55) * reach * 2;
      const y = (py - .5) * (storm ? 66 : 43) + Math.sin(x / reach * 3 + progress * 4) * 18;
      context.moveTo(x, y);
      context.quadraticCurveTo(x + speed * 11, y - 6 - seed * 9, x + speed * (storm ? 31 : 20), y - (storm ? 3 : 15));
    }
    context.stroke();
    context.restore();
  }
}

function paintCloudLight(context) {
  if (!mouseEffect.strength) return;
  const { width, height } = weatherSize;
  const x = mouseEffect.x;
  const y = mouseEffect.y;
  context.globalAlpha = mouseEffect.strength * .64;
  glow(context, x, y, Math.min(278, width * .25), Math.min(121, height * .17), "#fff1c79e");
  glow(context, x - mouseEffect.vx * .064, y + 16, 125, 22, "#e9e8de88");
  context.globalAlpha = 1;
}

function animatedView({ key, layout }, angle) {
  const { width, height } = weatherSize;
  const swell = .5 - .5 * Math.cos(angle);
  const scale = 1 + swell * (key === "day" ? .072 : .041);
  const x = width * (.54 + Math.sin(angle) * .21) * (1 - scale);
  const y = height * (.58 + Math.cos(angle) * .16) * (1 - scale);
  return { left: layout.left * scale + x, top: layout.top * scale + y,
    width: layout.width * scale, height: layout.height * scale, scale, x, y };
}

function paintScene(context, scene, view, phase, angle, includeImage = false) {
  const { key, image } = scene;
  if (includeImage) context.drawImage(image, view.left, view.top, view.width, view.height);
  paintScenery(context, scene, view, angle);
  const { width, height } = weatherSize;
  atmosphereContext.clearRect(0, 0, width, height);
  paintAtmosphere(atmosphereContext, key, phase, angle);
  context.drawImage(atmosphereCanvas, 0, 0, width, height);
  if (key === "hope") paintDawn(context, view, angle);
  else if (key === "day") paintValley(context, view, phase, angle);
  else if (key === "shelter") paintWater(context, scene, view, angle);
  if (waterBodies[key]) paintSurfaceLight(context, scene, view, phase, angle);
  if (precipitation[key]) paintRain(context, key, phase, angle);
  if (key === "shelter" && soundChoice === "rain") paintRain(context, "rain", phase, angle);
  if (key === "thunder") paintLightning(context, view, phase);
  paintParticleField(context, key, phase, angle);

  if (key === "hope" || key === "fog") {
    paintCloudWakes(context, view, key);
    paintCloudResponse(context, scene, view);
  } else if (key === "day") {
    paintRiverResponse(context, view);
    paintMousePetals(context);
  } else if (key === "cloud") paintCloudLight(context);
  else if (key === "thunder" || key === "storm") paintGusts(context, key);
  if (waterBodies[key]) paintLakeRipples(context, scene, view);
}

function renderWallpaper(elapsed, now = performance.now(), dt = 0) {
  if (!wallpaperPainting) return;
  const { width, height } = weatherSize;
  const phase = (elapsed % wallpaperPeriod) / wallpaperPeriod;
  const angle = phase * fullTurn;
  const progress = wallpaperChange ? limit((now - wallpaperChange.started) / weatherChangeDuration, 0, 1) : 0;
  wallpaperView = animatedView(wallpaperPainting, angle);
  if (dt) {
    const respondingScene = wallpaperChange && progress > .38 ? wallpaperChange : wallpaperPainting;
    advanceMouse(now, dt, animatedView(respondingScene, angle), respondingScene.key);
  }
  if (wallpaperChange) {
    if (progress >= 1) commitWallpaper(wallpaperChange.key, wallpaperChange.image);
    else paintWeatherChange(phase, angle, progress);
  } else {
    const { x, y, scale } = wallpaperView;
    wallpaperPainting.layer.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    fxContext.clearRect(0, 0, width, height);
    paintScene(fxContext, wallpaperPainting, wallpaperView, phase, angle);
  }
}



function drawWeather(now) {
  fxFrame = 0;
  if (document.hidden || reducedMotion.matches) return;
  fxFrame = requestAnimationFrame(drawWeather);
  if (!lastFrame) lastFrame = now - 34;
  const delta = now - lastFrame;
  if (delta < 32) return;
  lastFrame = now;
  wallpaperElapsed += Math.min(delta, 120) / 1000;
  renderWallpaper(wallpaperElapsed, now, delta / 1000);
  if (showingShelter) renderSoundBars();
}

function syncWeatherMotion() {
  if (!document.hidden && !reducedMotion.matches) {
    if (!fxFrame) fxFrame = requestAnimationFrame(drawWeather);
  } else {
    cancelAnimationFrame(fxFrame);
    fxFrame = 0;
    lastFrame = 0;
    if (wallpaperChange) commitWallpaper(wallpaperChange.key, wallpaperChange.image);
    resetMouseMotion();
    if (reducedMotion.matches) {
      fxContext.clearRect(0, 0, weatherSize.width, weatherSize.height);
      wallpaperPainting?.layer.style.removeProperty("transform");
      resetSoundBars();
    }
  }
}

new ResizeObserver(() => {
  weatherSize = sizeSurface(fx, fxContext);
  sizeSurface(weatherChange, changeContext);
  changeMask.width = weatherChange.width;
  changeMask.height = weatherChange.height;
  changeMaskContext.setTransform(changeMask.width / weatherSize.width, 0, 0, changeMask.height / weatherSize.height, 0, 0);
  const scale = Math.min(.40, 600 / weatherSize.width);
  atmosphereCanvas.width = Math.max(1, Math.round(weatherSize.width * scale));
  atmosphereCanvas.height = Math.max(1, Math.round(weatherSize.height * scale));
  atmosphereContext.setTransform(atmosphereCanvas.width / weatherSize.width, 0, 0, atmosphereCanvas.height / weatherSize.height, 0, 0);
  wallpaperTop = wallpaper.getBoundingClientRect().top;
  if (wallpaperPainting) wallpaperPainting.layout = fitPainting(wallpaperPainting.image, wallpaperPainting.layer);
  if (wallpaperChange) wallpaperChange.layout = fitPainting(wallpaperChange.image, wallpaperChange.layer);
  if (!reducedMotion.matches) renderWallpaper(wallpaperElapsed);
}).observe(fx);
document.addEventListener("visibilitychange", syncWeatherMotion);
reducedMotion.addEventListener("change", syncWeatherMotion);

let storyIndex = 0;
let passageIndex = 0;
const archiveLayers = all(".archive-image");
const archiveVeil = $(".archive-veil");
const archiveTabs = stories.map((story, index) => {
  const tab = element("button", "archive-tab", story.title);
  tab.type = "button";
  tab.id = `archive-tab-${index}`;
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", "archive-stage");
  tab.addEventListener("click", () => showStory(index, 0));
  $("#archive-tabs").append(tab);
  return tab;
});

function showStory(index, passage) {
  const changed = storyIndex !== index || passageIndex !== passage;
  storyIndex = index;
  passageIndex = passage;
  const story = stories[index];
  const stage = $("#archive-stage");
  stage.setAttribute("aria-labelledby", archiveTabs[index].id);
  const outgoing = archiveLayers.find((layer) => layer.classList.contains("is-visible"));
  for (const layer of archiveLayers) {
    layer.getAnimations().forEach((animation) => animation.cancel());
    layer.classList.remove("is-held");
  }
  archiveVeil.getAnimations().forEach((animation) => animation.cancel());
  const scene = story.art[passage];
  const incoming = showBackdrop(archiveLayers, scene);
  if (changed && outgoing && incoming !== outgoing && motionEnabled() && inView(stage)) {
    outgoing.classList.add("is-held");
    const reveal = incoming.animate([
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0 0 0 0)" },
    ], { duration: 520, easing: "cubic-bezier(.25,.62,.30,1)" });
    reveal.addEventListener("finish", () => outgoing.classList.remove("is-held"), { once: true });
    const type = ["rain", "thunder", "storm"].includes(scene) ? "rain" : ["hope", "day", "breeze"].includes(scene) ? "light" : "mist";
    archiveVeil.dataset.weather = type;
    archiveVeil.animate([
      { transform: "translateX(-95%)", opacity: 0 },
      { opacity: .84, offset: .24 },
      { opacity: .62, offset: .66 },
      { transform: `translateX(${stage.clientWidth}px)`, opacity: 0 },
    ], { duration: 560, easing: "ease-out" });
  }
  archiveTabs.forEach((tab, i) => {
    tab.setAttribute("aria-selected", String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
  });
  $("#archive-meta").textContent = story.mix;
  $("#archive-name").textContent = story.title;
  const narrative = $("#archive-passage");
  narrative.textContent = story.passages[passage];
  narrative.getAnimations().forEach((animation) => animation.cancel());
  if (changed && motionEnabled() && inView(narrative)) {
    narrative.animate([
      { opacity: .38, transform: "translateY(5px)" },
      { opacity: 1, transform: "translateY(0)" },
    ], { duration: 370, easing: "ease-out" });
  }
  $("#archive-count").textContent = `第 ${passage + 1} / ${story.passages.length} 段`;
  $("#archive-prev").disabled = passage === 0;
  $("#archive-next").disabled = passage === story.passages.length - 1;
}

bindTabKeys($("#archive-tabs"), archiveTabs, (index) => showStory(index, 0));
$("#archive-prev").addEventListener("click", () => {
  if (passageIndex > 0) showStory(storyIndex, passageIndex - 1);
  if (passageIndex === 0) $("#archive-next").focus({ preventScroll: true });
});
$("#archive-next").addEventListener("click", () => {
  if (passageIndex < stories[storyIndex].passages.length - 1) showStory(storyIndex, passageIndex + 1);
  if ($("#archive-next").disabled) $("#archive-prev").focus({ preventScroll: true });
});

const soundNames = { rain: "窗边细雨", breeze: "湖岸微风", music: "低音钢琴" };
const soundButtons = all("[data-sound]");
const volume = $("#sound-volume");
const shelter = $("#shelter");
const playButton = $("#sound-play");
const soundBars = all(".shelter-scope span");
const soundSamples = new Uint8Array(256);
let audio = null;
let master = null;
let soundAnalyser = null;
let soundPlaying = false;
let soundChoice = "breeze";
let activeTrack = null;
const trackBuffers = new Map();

function paintWater(context, { image }, layout, angle) {
  const sw = image.naturalWidth;
  const sh = image.naturalHeight;
  const bandHeight = .016;
  for (let i = 0; i < 12; i++) {
    const depth = i / 11;
    const y = .716 + i * bandHeight;
    const x = .535 + depth * .135;
    const width = .985 - x;
    const [left, top] = point(layout, x, y);
    const shift = Math.sin(angle * 4 - i * .94) * (.0015 + depth * .0048);
    const opacity = Math.sin(Math.PI * (i + 1) / 13);
    context.globalAlpha = opacity * .82;
    context.drawImage(image, (x + shift) * sw, y * sh, width * sw, bandHeight * sh, left, top, width * layout.width, bandHeight * layout.height);
  }
  for (let i = 0; i < 8; i++) {
    const depth = i / 7;
    const flare = .5 + .5 * Math.sin(angle * 3 - i * 1.44);
    const x = .716 + Math.sin(angle * 2 + i) * (.003 + .010 * depth);
    context.globalAlpha = flare ** 2 * .83;
    glow(context, ...point(layout, x, .723 + depth * .163), 11 + depth * 24, 1 + depth * 1.8, "#fff6d4e1");
  }
  context.globalAlpha = 1;
  paintGrass(context, layout, angle, lakeGrass, "#637b3dba");
  if (soundChoice === "music") {
    glow(context, ...point(layout, .56 + .22 * Math.sin(angle), .71), layout.width * .57, layout.height * .15, "#d6dfec65");
  }
}

function renderSoundBars() {
  if (!soundPlaying || !soundAnalyser) return;
  soundAnalyser.getByteTimeDomainData(soundSamples);
  soundBars.forEach((bar, index) => {
    const start = Math.floor(index * soundSamples.length / soundBars.length);
    const end = Math.floor((index + 1) * soundSamples.length / soundBars.length);
    let peak = 0;
    for (let i = start; i < end; i++) peak = Math.max(peak, Math.abs(soundSamples[i] - 128));
    const weight = 1 - .12 * Math.abs(2 - index);
    const scale = .25 + Math.min(.75, peak * .11) * weight;
    bar.style.transform = `scaleY(${scale.toFixed(2)})`;
  });
}

function resetSoundBars() {
  soundBars.forEach((bar) => bar.style.removeProperty("transform"));
}

function makeTrack(key) {
  if (trackBuffers.has(key)) return trackBuffers.get(key);
  const sampleRate = audio.sampleRate;
  const length = sampleRate * (key === "music" ? 18 : 9);
  const buffer = audio.createBuffer(1, length, sampleRate);
  const channel = buffer.getChannelData(0);
  let loopEnd = buffer.duration;

  if (key === "music") {
    const notes = [[0, [45, 52, 64]], [2.2, [57, 67]], [4.1, [41, 48, 60]], [6.3, [53, 64]], [8.2, [48, 55, 62]], [10.45, [57, 65]], [12.3, [43, 50, 62]], [14.3, [55, 59, 64]]];
    for (const [beat, chord] of notes) {
      chord.forEach((note, voice) => {
        const start = Math.round((beat + voice * .11) * sampleRate);
        const frequency = 440 * 2 ** ((note - 69) / 12);
        const duration = Math.min(length - start, Math.round(sampleRate * 3.2));
        for (let i = 0; i < duration; i++) {
          const t = i / sampleRate;
          const phase = t * frequency * Math.PI * 2;
          const envelope = Math.min(1, t * 120) * Math.exp(-t * 2.15) * Math.min(1, (duration - i) / (sampleRate * .28));
          channel[start + i] += envelope * .14 * (Math.sin(phase) + .28 * Math.sin(phase * 2.001) + .13 * Math.sin(phase * 3.005));
        }
      });
    }
  } else {
    let low = 0;
    let body = 0;
    let drops = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length * Math.PI * 2;
      const white = Math.random() * 2 - 1;
      low += (white - low) * .011;
      body += (white - body) * .092;
      drops = Math.random() < .0013 ? Math.random() * .33 : drops * .978;
      if (key === "rain") {
        channel[i] = (white * .16 + body * .55 + drops * (white - body)) * (.93 + .07 * Math.sin(t));
      } else {
        channel[i] = (low * 3 + body * .18) * (.55 + .27 * Math.cos(t * 2) + .18 * Math.sin(t * 3));
      }
    }
    const blend = Math.floor(sampleRate * .04);
    for (let i = 0; i < blend; i++) {
      const t = i / blend;
      channel[i] = channel[i] * t + channel[length - blend + i] * (1 - t);
    }
    loopEnd = (length - blend) / sampleRate;
  }
  const track = { buffer, loopEnd };
  trackBuffers.set(key, track);
  return track;
}

function swapTrack(key) {
  const now = audio.currentTime;
  if (activeTrack) {
    const { source, gain } = activeTrack;
    gain.gain.setTargetAtTime(0, now, .046);
    source.stop(now + .25);
    activeTrack = null;
  }
  if (!key) return;
  const source = audio.createBufferSource();
  const gain = audio.createGain();
  const { buffer, loopEnd } = makeTrack(key);
  source.buffer = buffer;
  source.loop = true;
  source.loopEnd = loopEnd;
  source.connect(gain).connect(master);
  source.addEventListener("ended", () => {
    source.disconnect();
    gain.disconnect();
  }, { once: true });
  const start = audio.currentTime;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(1, start + .38);
  source.start(start);
  activeTrack = { source, gain };
}

function syncSound() {
  soundButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.sound === soundChoice)));
  syncWallpaperScene();
  $("#sound-label").textContent = soundPlaying ? "暂停声音" : "播放声音";
  $("#sound-icon").textContent = soundPlaying ? "Ⅱ" : "▶";
  $("#sound-status").textContent = soundPlaying ? `正在播放${soundNames[soundChoice]}。` : `已选择${soundNames[soundChoice]}。`;
  if (!soundPlaying) resetSoundBars();
}

soundButtons.forEach((button) => button.addEventListener("click", () => {
  if (button.dataset.sound === soundChoice) return;
  soundChoice = button.dataset.sound;
  if (soundPlaying) swapTrack(soundChoice);
  syncSound();
}));

playButton.addEventListener("click", async () => {
  if (soundPlaying) {
    swapTrack(null);
    soundPlaying = false;
    syncSound();
    return;
  }
  playButton.disabled = true;
  try {
    if (!audio) {
      const AudioEngine = window.AudioContext || window.webkitAudioContext;
      if (!AudioEngine) throw new Error("Web Audio unavailable");
      audio = new AudioEngine();
      master = audio.createGain();
      master.gain.value = Number(volume.value) / 100 * .7;
      master.connect(audio.destination);
      soundAnalyser = audio.createAnalyser();
      soundAnalyser.fftSize = soundSamples.length;
      master.connect(soundAnalyser);
    }
    await audio.resume();
    swapTrack(soundChoice);
    soundPlaying = true;
    syncSound();
  } catch (error) {
    console.warn("避风港播放失败", error);
    $("#sound-status").textContent = "声音暂时无法播放。可重新点击播放或换用其他浏览器。";
  } finally {
    playButton.disabled = false;
  }
});

volume.addEventListener("input", () => {
  if (master) master.gain.setTargetAtTime(Number(volume.value) / 100 * .7, audio.currentTime, .035);
});

const postcard = $("#postcard-canvas");
const postcardContext = postcard.getContext("2d");
const previousPostcard = $(".postcard-previous");
const previousPostcardContext = previousPostcard.getContext("2d");
const message = $("#postcard-message");
const download = $("#postcard-download");
const chineseTypeface = getComputedStyle(document.documentElement).getPropertyValue("--serif");
let postcardUpdate = Promise.resolve();
let postcardRevision = 0;
let postcardKey = null;
let postcardImage = null;
let postcardText = "";
let postcardSlideFrame = 0;

function stopPostcardSlide() {
  cancelAnimationFrame(postcardSlideFrame);
  postcardSlideFrame = 0;
  previousPostcard.hidden = true;
}

function slidePostcardArtwork(outgoing) {
  const started = performance.now();
  const advance = (now) => {
    const progress = limit((now - started) / 430, 0, 1);
    if (!motionEnabled() || progress >= 1) {
      stopPostcardSlide();
      return;
    }
    const eased = 1 - (1 - progress) ** 2.4;
    paintPostcard(postcardKey, postcardText, postcardImage, previousPostcardContext, outgoing, eased);
    postcardSlideFrame = requestAnimationFrame(advance);
  };
  previousPostcard.hidden = false;
  advance(started);
}

function updatePostcard() {
  const key = postcardSelect.value;
  const typed = message.value.trim().replace(/\s+/gu, " ");
  const revision = ++postcardRevision;
  $("#postcard-count").textContent = `${message.value.length} / 48`;
  $("#postcard-status").textContent = "";
  postcardUpdate = getImage(key).then((image) => {
    if (revision !== postcardRevision) return;
    const change = postcardKey !== key;
    const outgoing = postcardImage;
    if (change) stopPostcardSlide();
    postcardKey = key;
    postcardImage = image;
    postcardText = typed;
    paintPostcard(key, typed, image);
    postcard.setAttribute("aria-label", `${weather[key].emotion}与${weather[key].sky}明信片预览${typed ? `，寄语：${typed}` : ""}`);
    if (change && outgoing && motionEnabled() && inView(postcard)) slidePostcardArtwork(outgoing);
  });
}

function paintPostcardArtwork(c, image, offset = 0) {
  if (image) {
    const targetRatio = 1136 / 644;
    const sourceWidth = Math.min(image.naturalWidth, image.naturalHeight * targetRatio);
    c.drawImage(image, (image.naturalWidth - sourceWidth) * .77, 0, sourceWidth, image.naturalHeight, 32 + offset, 32, 1136, 644);
  }
}

function paintPostcard(key, typed, image, c = postcardContext, outgoing = null, progress = 1) {
  const entry = weather[key];
  c.fillStyle = "#efeddf";
  c.fillRect(0, 0, 1200, 820);
  c.fillStyle = "#233730";
  c.fillRect(32, 32, 1136, 644);
  if (outgoing) paintPostcardArtwork(c, outgoing);
  c.save();
  c.beginPath();
  c.rect(32 + 1136 * (1 - progress), 32, 1136 * progress, 644);
  c.clip();
  paintPostcardArtwork(c, image, 92 * (1 - progress));
  c.restore();
  const shade = c.createLinearGradient(32, 200, 510, 670);
  shade.addColorStop(0, "#13201cb0");
  shade.addColorStop(1, "#13201c29");
  c.fillStyle = shade;
  c.fillRect(32, 32, 1136, 644);
  const footerShade = c.createLinearGradient(0, 380, 0, 676);
  footerShade.addColorStop(0, "#101d1700");
  footerShade.addColorStop(1, "#101a17ee");
  c.fillStyle = footerShade;
  c.fillRect(32, 380, 1136, 296);
  c.strokeStyle = "#f4edd9ae";
  c.strokeRect(56, 56, 1088, 596);

  c.fillStyle = entry.color;
  c.font = "italic 29px Georgia, serif";
  c.fillText(entry.en, 86, 114);
  c.font = `700 81px ${chineseTypeface}`;
  c.fillStyle = "#fff5e6";
  c.fillText(`${entry.emotion} / ${entry.sky}`, 82, 224);

  c.font = `400 33px ${chineseTypeface}`;
  const lines = [];
  let line = "";
  for (const character of typed) {
    if (c.measureText(line + character).width > 965) {
      lines.push(line);
      line = character;
    } else {
      line += character;
    }
  }
  if (line) lines.push(line);
  lines.forEach((text, index) => c.fillText(text, 86, 610 - 39 * (lines.length - index - 1), 965));

  c.fillStyle = "#293830";
  c.font = `700 40px ${chineseTypeface}`;
  c.fillText("情绪天气局", 55, 751);
  c.font = "italic 25px Georgia, serif";
  c.fillText("Emotion Weather", 56, 785);
  c.font = `400 28px ${chineseTypeface}`;
  c.textAlign = "right";
  c.fillText(new Intl.DateTimeFormat("zh-CN").format(new Date()), 1143, 773);
  c.textAlign = "left";
}

message.addEventListener("input", updatePostcard);
$("#postcard-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (download.disabled) return;
  download.disabled = true;
  try {
    let drawn;
    do {
      drawn = postcardUpdate;
      await drawn;
    } while (drawn !== postcardUpdate);
    const key = postcardSelect.value;
    const blob = await new Promise((resolve) => postcard.toBlob(resolve, "image/png"));
    if (!blob) throw new Error("Canvas returned no encoded image");
    const link = element("a");
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = `情绪明信片-${weather[key].emotion}.png`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    $("#postcard-status").textContent = "已发起 PNG 下载。";
  } catch (error) {
    console.warn("明信片导出失败", error);
    $("#postcard-status").textContent = "图片暂时无法下载。请重新点击，或检查浏览器的下载设置。";
  } finally {
    download.disabled = false;
  }
});

const menu = $(".menu-button");
const nav = $("#site-nav");
const navLinks = all("#site-nav a");

function showMenu(open) {
  nav.classList.toggle("is-open", open);
  menu.setAttribute("aria-expanded", String(open));
}

menu.addEventListener("click", () => showMenu(menu.getAttribute("aria-expanded") !== "true"));
navLinks.forEach((link) => link.addEventListener("click", () => showMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    showMenu(false);
    menu.focus();
  }
});

const sections = all("main > section[id]");
const revealHeadings = all(".section-head, .shelter-copy");
let navigationFrame = 0;

function renderScrollReveal(header) {
  const enabled = motionEnabled();
  const viewport = innerHeight - header;
  let mist = 0;
  let line = 0;
  for (const heading of revealHeadings) {
    const top = heading.getBoundingClientRect().top;
    const depth = (innerHeight - top - 20) / Math.min(292, viewport * .49);
    const amount = enabled ? limit(depth, 0, 1) : 1;
    const visible = amount * amount * (3 - 2 * amount);
    const localMist = Math.sin(Math.PI * amount);
    heading.style.setProperty("--heading-cover", `${92 * (1 - visible)}%`);
    heading.style.setProperty("--heading-feather", `${localMist * 13}px`);
    heading.style.setProperty("--heading-drift", `${16 * (1 - visible)}px`);
    heading.style.setProperty("--heading-scale", String(1 + .038 * (1 - visible)));
    if (localMist > mist) {
      mist = localMist;
      line = (top - header) / viewport * 100 - 46;
    }
  }
  scrollVeil.style.setProperty("--scroll-mist", String(mist * .59));
  scrollVeil.style.setProperty("--scroll-line", `${line}%`);
  const leavingHero = limit((header - forecast.getBoundingClientRect().top) / 480, 0, 1);
  forecast.style.setProperty("--hero-veil", String(enabled ? 1 - leavingHero * .83 : 1));
}

function updateNavigation() {
  navigationFrame = 0;
  const headerHeight = $(".topbar").offsetHeight;
  const threshold = headerHeight + 33;
  const current = sections.findLast((section) => section.getBoundingClientRect().top <= threshold) || sections[0];
  for (const link of navLinks) {
    if (link.hash === `#${current.id}`) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  const waterline = shelter.getBoundingClientRect();
  const center = headerHeight + (innerHeight - headerHeight) * .52;
  const nextShelter = waterline.top <= center && waterline.bottom > center;
  if (showingShelter !== nextShelter) {
    showingShelter = nextShelter;
    if (!showingShelter) resetSoundBars();
    syncWallpaperScene();
  }
  renderScrollReveal(headerHeight);
}

function scheduleNavigation() {
  if (!navigationFrame) navigationFrame = requestAnimationFrame(updateNavigation);
}
window.addEventListener("scroll", scheduleNavigation, { passive: true });
window.addEventListener("resize", scheduleNavigation);
desktopMouse.addEventListener("change", scheduleNavigation);
reducedMotion.addEventListener("change", () => {
  scheduleNavigation();
  if (!reducedMotion.matches) return;
  all(".hero-reading, .archive-image, .archive-veil, #archive-passage").forEach((node) => {
    node.getAnimations().forEach((animation) => animation.cancel());
    node.classList.remove("is-held");
  });
  stopPostcardSlide();
  animateMapLinks();
});

selectWeather("hope");
showStory(0, 0);
syncSound();
updateNavigation();
syncWeatherMotion();

if (!reducedMotion.matches) $(".hero-content").classList.add("is-entering");
