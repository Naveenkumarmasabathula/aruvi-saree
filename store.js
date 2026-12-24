const $ = (id) => document.getElementById(id);
const money = (n) => "₹" + n.toLocaleString("en-IN");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const range = (n) => Array.from({ length: n }, (_, i) => i);
function portrait(i) {
  const n = i % 8;
  return `<span class="frame"><span class="portrait sheet${Math.floor(n / 4)}" style="background-position:${(n % 2) * 100}% ${n % 4 > 1 ? 100 : 0}%"></span></span>`;
}
const names = [
  "Magenta Shot",
  "Turquoise Tide",
  "Arakku",
  "Marigold",
  "Temple Wine",
  "Sandalwood",
  "Lotus Pink",
  "Indigo",
];
const shades = [
  "#a61070",
  "#087477",
  "#98192a",
  "#ed8c20",
  "#5d1431",
  "#ddbf87",
  "#e83377",
  "#1b2855",
];
const types = [
  "Kanjivaram",
  "Banarasi",
  "Bridal",
  "Linen",
  "Soft silk",
  "Organza",
];
const goods = range(42).map((i) => ({
  name: names[i % 8] + " " + types[((i % 8) + Math.floor(i / 8)) % 6],
  price:
    [29800, 19400, 38700, 8900, 28000, 15900, 20500, 22000][i % 8] +
    Math.floor(i / 8) * 800,
  photo: portrait(i),
  color: names[i % 8],
}));
function button(label, action) {
  return `<button onclick="${action}">${label}</button>`;
}
function show(html) {
  $("detail").innerHTML = html;
  if (!$("drawer").open) $("drawer").showModal();
}
const cart = JSON.parse(localStorage.getItem("silkBag") || "[]");
const wish = new Set(JSON.parse(localStorage.getItem("silkWish") || "[]"));
function sync() {
  localStorage.setItem("silkBag", JSON.stringify(cart));
  localStorage.setItem("silkWish", JSON.stringify([...wish]));
  $("bag").innerHTML =
    '<svg viewBox="0 0 24 24"><path d="M4 7h16l1 15H3L4 7ZM8 9V5a4 4 0 018 0v4"/></svg><span>Bag</span> (' +
    cart.length +
    ")";
  $("saved").innerHTML =
    '<svg viewBox="0 0 24 24"><path d="M12 21L3 12C-3 4 7 -1 12 6C17 -1 27 4 21 12Z"/></svg>' +
    (wish.size || "");
  document
    .querySelectorAll("[data-heart]")
    .forEach(
      (el) => (el.textContent = wish.has(+el.dataset.heart) ? "♥" : "♡"),
    );
}
function save(i) {
  if (wish.has(i)) wish.delete(i);
  else wish.add(i);
  sync();
}
$("saved").onclick = () =>
  show(
    "<h2>Wishlist</h2>" +
      ([...wish]
        .map(
          (i) =>
            goods[i].photo +
            goods[i].name +
            button("Add " + money(goods[i].price), "add(" + i + ")") +
            button("Remove", "save(" + i + ");showSaved()"),
        )
        .join("") || "Save a saree with ♡"),
  );
function add(i, name = goods[i].name, price = goods[i].price) {
  cart.push({ i, name, price });
  sync();
  viewBag();
}
function viewBag() {
  show(
    "<h2>Your bag</h2>" +
      cart
        .map(
          ({ i, name, price }, j) =>
            `<div class="row"><div style="width:52px">${goods[i].photo}</div>${name} · ${money(price)}${button("Remove", "cart.splice(" + j + ",1);sync();viewBag()")}</div>`,
        )
        .join("") +
      (cart.length
        ? "<h3>Total " + money(cart.reduce((s, p) => s + p.price, 0)) + "</h3>"
        : "Your bag is empty.") +
      "<p>Demo store · No payments or orders</p>",
  );
}
$("bag").onclick = viewBag;
sync();
const sections = [
  "moods",
  "look",
  "muse",
  "shop",
  "rack",
  "reels",
  "bridal",
  "loom",
];
$("links").innerHTML = sections
  .map(
    (s, i) =>
      `<a href="#${s}">${["Moods", "Try the look", "Muse", "Sarees", "Rack", "Stories", "Bridal", "Loom"][i]}</a>`,
  )
  .join("");
$("menu").onclick = () => $("links").classList.toggle("open");
$("links").onclick = () => $("links").classList.remove("open");
let hero = 0;
function feature(n) {
  hero = (n + 8) % 8;
  const i = hero;
  $("campaign").innerHTML = portrait(i);
  $("page").innerHTML = "0" + (i + 1) + " <b></b> 08";
  $("buy").innerHTML =
    "<span>" +
    goods[i].name +
    "<br><small>" +
    money(goods[i].price) +
    '</small></span><span class="plus">＋</span>';
  $("buy").onclick = () => product(i);
}
function product(i) {
  const p = goods[i];
  show(
    p.photo +
      "<h3>" +
      p.name +
      "</h3><p>" +
      money(p.price) +
      " · Saree with blouse fabric</p><p>Dry clean only. Store folded in soft cotton, away from direct sunlight.</p>" +
      button("Add to bag", "add(" + i + ")") +
      '<button aria-label="Save this saree" data-heart="' +
      i +
      '" onclick="save(' +
      i +
      ')">♡</button>',
  );
  sync();
}
swipe($("campaign"), featureSwipe);
function featureSwipe(d) {
  feature(hero + d);
}
feature(0);
$("arches").innerHTML = [
  "Wedding",
  "Temple",
  "Evening",
  "Festival",
  "Everyday",
  "Design your own",
]
  .map(
    (s, i) =>
      `<a style="--shade:${shades[i]}" href="#${["bridal", "look", "muse", "shop", "rack", "loom"][i]}">${goods[[2, 1, 4, 3, 6, 7][i]].photo}${s} ↗</a>`,
  )
  .join("");
let arch = 0;
function openArch(i) {
  Array.from($("arches").children).forEach((a, j) =>
    a.classList.toggle("active", i === j),
  );
}
openArch(0);
$("arches").onpointerover = (e) => {
  const a = e.target.closest("a");
  if (a) openArch([...$("arches").children].indexOf(a));
};
function swipe(el, fn) {
  let start;
  el.ontouchstart = (e) => (start = e.touches[0].clientX);
  el.ontouchend = (e) => {
    const dx = start - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 40) fn(Math.sign(dx));
  };
}
let lookIndex = 1;
function lookAt(step) {
  lookIndex = (lookIndex + step + 8) % 8;
  const i = lookIndex,
    p = goods[i];
  $("model").innerHTML = p.photo;
  $("outfit").textContent = p.name;
  const pieces = [
    [p.name, p.price],
    ["Silk blouse", 1900],
    ["Pearl choker", 8900],
    ["Jhumkas", 4100],
    ["Bangles", 3400],
    ["Zari belt", 6400],
  ];
  $("pieces").replaceChildren();
  pieces.forEach(([name, price], j) => {
    const b = document.createElement("button");
    b.innerHTML = name + "<span>" + money(price) + " ＋</span>";
    b.onclick = () => add(i, name, price);
    const photo = $("model").firstChild;
    b.onmouseenter = b.onfocus = () => {
      photo.style.transformOrigin = "50% " + [60, 30, 22, 15, 48, 41][j] + "%";
      photo.style.transform = "scale(1.8)";
    };
    b.onmouseleave = b.onblur = () => (photo.style.transform = "");
    $("pieces").append(b);
  });
  const price = Math.round(0.9 * pieces.reduce((v, p) => v + p[1], 0));
  $("bundle").textContent = "Full look · " + money(price) + " (10% off)";
  $("bundle").onclick = () => add(i, p.name + " · Six-piece look", price);
}
lookAt(0);
swipe($("model"), lookAt);
let current = 2;
function slide(d) {
  current = (current + d + 8) % 8;
  $("silk").innerHTML = [-1, 0, 1]
    .map((o) => goods[(current + o + 8) % 8].photo)
    .join("");
  $("silkBuy").textContent = goods[current].name + " ＋";
  $("silkBuy").onclick = () => add(current);
}
slide(0);
swipe($("silk"), slide);
if (!reduced)
  setInterval(() => {
    if (!$("arches").matches(":hover,:focus-within")) openArch(++arch % 6);
    if (!$("muse").matches(":hover,:focus-within")) slide(1);
  }, 4500);
const filters = [
  ["All styles", ...types],
  ["All colours", ...names],
  ["Any price", "Below ₹20,000", "₹20,000 and up"],
];
$("filters").innerHTML = filters
  .map(
    (list) =>
      `<select aria-label="${list[0]}">${list.map((s) => "<option>" + s + "</option>").join("")}</select>`,
  )
  .join("");
function catalog() {
  const [type, color, price] = $("filters").children;
  const ids = range(42).filter((i) => {
    const p = goods[i];
    return (
      (!type.selectedIndex || p.name.endsWith(type.value)) &&
      (!color.selectedIndex || p.color === color.value) &&
      (!price.selectedIndex || (price.selectedIndex === 1) === p.price < 20000)
    );
  });
  $("count").textContent = ids.length + " sarees";
  $("catalog").innerHTML =
    ids
      .map(
        (i) =>
          `<article><button class="inspect" aria-label="View ${goods[i].name}" onclick="product(${i})">${goods[i].photo}</button><h3>${goods[i].name}</h3><div class="row">${money(goods[i].price)}${button("Add +", "add(" + i + ")")}<button aria-label="Save ${goods[i].name}" data-heart="${i}" onclick="save(${i})">♡</button></div></article>`,
      )
      .join("") || button("No matches · Clear filters", "clearAll()");
  $("catalog").scrollLeft = 0;
  sync();
}
function clearAll() {
  for (const s of $("filters").children) s.selectedIndex = 0;
  catalog();
}
function moveByCard(d) {
  const el = $("catalog"),
    end = el.scrollWidth - el.clientWidth;
  el.scrollTo({
    left:
      d > 0 && el.scrollLeft >= end - 1
        ? 0
        : d < 0 && el.scrollLeft < 1
          ? end
          : el.scrollLeft + d * (el.firstChild.offsetWidth + 16),
    behavior: reduced ? "instant" : "smooth",
  });
}
$("filters").onchange = catalog;
catalog();
function showSaved() {
  $("saved").click();
}
const garments = range(25).map((i) => {
  const type = ["Saree", "Blouse", "Half saree"][i % 3];
  const photo = `<span class="hanger" style="--shade:${shades[i % 8]}"><span class="garment ${type === "Blouse" ? "blouse" : ""}"></span></span>`;
  return {
    type,
    photo,
    name: names[i % 8] + " " + type + " · " + (i + 1),
    price: type === "Blouse" ? 1900 + i * 100 : goods[i].price,
  };
});
function rack() {
  $("rail").innerHTML = garments
    .map((g, i) =>
      !$("kind").selectedIndex || g.type === $("kind").value
        ? button(g.photo + g.name, "inspectPiece(" + i + ")")
        : "",
    )
    .join("");
}
function inspectPiece(i) {
  const g = garments[i];
  show(
    g.photo +
      "<h3>" +
      g.name +
      "</h3>" +
      (g.type === "Saree"
        ? "Free size"
        : '<select aria-label="Size" id="size"><option>S</option><option>M</option><option>L</option><option>XL</option></select>') +
      '<button id="pick">Add · ' +
      money(g.price) +
      "</button>",
  );
  $("pick").onclick = () =>
    add(i, g.name + " " + ($("size")?.value || ""), g.price);
}
$("kind").onchange = rack;
rack();
const stories = [
  "The rose hour",
  "Peacock blue",
  "The ceremony",
  "Morning light",
  "After dusk",
];
$("stories").innerHTML = stories
  .map((name, i) => button(portrait(i) + name, "story(" + i + ")"))
  .join("");
let timer;
function story(i) {
  clearTimeout(timer);
  const name = stories[i];
  show(
    '<div id="still">' +
      portrait(i) +
      "</div><h3>" +
      name +
      "</h3>" +
      button("←", "story(" + ((i + 4) % 5) + ")") +
      button("Add " + money(goods[i].price), "add(" + i + ")") +
      button("→", "story(" + ((i + 1) % 5) + ")") +
      '<button id="pause">Pause</button>',
  );
  const play = () => {
    timer = setTimeout(() => {
      if ($("still") && $("drawer").open) story((i + 1) % 5);
    }, 6000);
  };
  let playing = !reduced;
  if (playing) play();
  else $("pause").textContent = "Play";
  $("pause").onclick = () => {
    playing = !playing;
    clearTimeout(timer);
    if (playing) play();
    $("pause").textContent = playing ? "Pause" : "Play";
    $("still").firstChild.style.animationPlayState = playing
      ? "running"
      : "paused";
  };
  swipe($("still"), (d) => story((i + d + 5) % 5));
}
$("drawer").onclose = () => clearTimeout(timer);
$("lights").innerHTML = range(7)
  .map((i) => button(i + 1, "light(" + i + ")"))
  .join("");
function light(i) {
  const id = [2, 9, 15, 16, 22, 29, 36][i];
  Array.from($("lights").children).forEach((b, j) =>
    b.setAttribute("aria-pressed", i === j),
  );
  $("lamps").innerHTML = portrait(id);
  $("bride").textContent =
    goods[id].name + " · " + money(goods[id].price) + " ＋";
  $("bride").onclick = () => add(id);
}
light(0);
$("choices").innerHTML = ["Border", "Body", "Pallu"]
  .map(
    (part, i) =>
      `<label>${part}<select>${goods
        .slice(0, 8)
        .map(
          (g, j) =>
            `<option value="${j}" ${i === j ? "selected" : ""}>${g.name}</option>`,
        )
        .join("")}</select></label>`,
  )
  .join("");
function weave() {
  const ids = Array.from(
    $("choices").querySelectorAll("select"),
    (s) => +s.value,
  );
  ids.forEach((id, i) =>
    $("cloth").style.setProperty("--" + "abc"[i], shades[id]),
  );
  if (!reduced)
    $("cloth").animate(
      [{ clipPath: "inset(0 0 90%)" }, { clipPath: "inset(0)" }],
      600,
    );
  const price = Math.round(
    0.9 * ids.reduce((sum, i) => sum + goods[i].price, 0),
  );
  $("weave").textContent = "Add all three · " + money(price);
  $("weave").onclick = () =>
    add(ids[1], "Trio · " + ids.map((i) => names[i]).join(" / "), price);
}
$("choices").onchange = weave;
$("reset").onclick = () => {
  Array.from($("choices").querySelectorAll("select")).forEach(
    (s, i) => (s.selectedIndex = i),
  );
  weave();
};
weave();
