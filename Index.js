<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>우리의 신혼여행 · 포르투갈 & 스페인</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css">
<style>
:root{
  --cobalt:#1F3F8F; --navy:#0E2A5C; --wash:#F6F8FB; --ink:#17203A;
  --rose:#E8739A; --red:#C8283C; --gold:#E3B55B; --line:#D5DDEC; --muted:#5B6785;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--wash);color:var(--ink);font:400 16px/1.7 "Noto Sans KR",system-ui,sans-serif}
h1,h2,h3{font-family:"Gowun Batang",serif;font-weight:700;line-height:1.3;margin:0}
a{color:var(--cobalt)}
:focus-visible{outline:3px solid var(--gold);outline-offset:2px}

.hero{position:relative;color:#fff;text-align:center;padding:88px 20px 72px;background-color:var(--cobalt);
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='none' stroke='%23ffffff' stroke-opacity='.16' stroke-width='1.5'%3E%3Cpath d='M40 6 L74 40 L40 74 L6 40Z'/%3E%3Ccircle cx='40' cy='40' r='13'/%3E%3Cpath d='M40 27v26M27 40h26'/%3E%3C/g%3E%3Ccircle cx='0' cy='0' r='6' fill='%23fff' fill-opacity='.12'/%3E%3Ccircle cx='80' cy='0' r='6' fill='%23fff' fill-opacity='.12'/%3E%3Ccircle cx='0' cy='80' r='6' fill='%23fff' fill-opacity='.12'/%3E%3Ccircle cx='80' cy='80' r='6' fill='%23fff' fill-opacity='.12'/%3E%3C/svg%3E")}
.hero::after{content:"";position:absolute;inset:auto 0 0 0;height:14px;background:repeating-linear-gradient(90deg,var(--gold) 0 24px,var(--rose) 24px 48px)}
.hero h1{font-size:clamp(2rem,6vw,3.6rem);letter-spacing:.01em}
.hero .route{margin:14px 0 0;font-family:"Gowun Batang",serif;font-size:clamp(1rem,2.6vw,1.35rem);opacity:.92}
.dday{display:inline-block;margin-top:34px;padding:14px 30px;background:rgba(255,255,255,.96);color:var(--navy);border-radius:999px;box-shadow:0 8px 24px rgba(8,20,50,.3)}
.dday b{font-family:"Gowun Batang",serif;font-size:1.9rem;color:var(--red);margin:0 6px}

nav{position:sticky;top:0;z-index:1000;background:var(--navy);display:flex;justify-content:center;gap:4px;padding:6px;overflow-x:auto}
nav a{color:#fff;text-decoration:none;padding:8px 16px;border-radius:8px;white-space:nowrap}
nav a:hover{background:rgba(255,255,255,.14)}

section{max-width:1080px;margin:0 auto;padding:56px 20px 8px}
section h2{font-size:1.8rem;color:var(--navy);margin-bottom:6px}
section>p.lead{margin:0 0 26px;color:var(--muted)}

.flights{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px;margin-bottom:34px}
.ticket{background:#fff;border:1px solid var(--line);border-left:6px solid var(--cobalt);border-radius:6px 16px 16px 6px;padding:16px 18px}
.ticket .d{color:var(--muted);font-size:.9rem}
.ticket .r{font-family:"Gowun Batang",serif;font-size:1.35rem;color:var(--navy)}
.ticket .t{font-weight:500}
.ticket .n{color:var(--muted);font-size:.9rem}
.timeline{list-style:none;margin:0;padding:0 0 0 26px;border-left:3px dotted var(--cobalt)}
.timeline li{position:relative;padding:0 0 22px 22px}
.timeline li::before{content:"";position:absolute;left:-36px;top:6px;width:16px;height:16px;border-radius:50%;background:var(--rose);border:3px solid var(--wash);box-shadow:0 0 0 2px var(--rose)}
.timeline li.pending::before{background:var(--wash);box-shadow:0 0 0 2px var(--gold)}
.timeline .c{font-family:"Gowun Batang",serif;font-size:1.2rem;color:var(--navy)}
.timeline .m{color:var(--muted);font-size:.92rem}
.timeline .pend{color:var(--muted);font-style:italic}

.controls{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}
.chip{border:1.5px solid var(--cobalt);background:#fff;color:var(--cobalt);padding:7px 16px;border-radius:999px;font:500 .95rem "Noto Sans KR";cursor:pointer}
.chip[aria-pressed="true"]{background:var(--cobalt);color:#fff}
.legend{display:flex;gap:18px;align-items:center;margin-left:auto;font-size:.92rem}
.legend i{display:inline-block;width:14px;height:14px;border-radius:50%;margin-right:6px;vertical-align:-2px;border:2px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.25)}
#map{height:460px;border-radius:18px;border:1px solid var(--line);box-shadow:0 10px 30px rgba(14,42,92,.14)}
.pin{width:26px;height:26px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,.4)}
.pin.sight{background:var(--rose)} .pin.food{background:var(--red)}
.pin.approx{opacity:.8}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;margin-top:22px}
.card{text-align:left;background:#fff;border:1px solid var(--line);border-top:5px solid var(--red);border-radius:14px;padding:16px 18px;cursor:pointer;font:inherit;color:inherit}
.card.sight{border-top-color:var(--rose)}
.card:hover{border-color:var(--cobalt)}
.card .tag{display:inline-block;font-size:.8rem;padding:1px 10px;border-radius:999px;color:#fff;background:var(--red)}
.card.sight .tag{background:var(--rose)}
.card h3{font-size:1.12rem;margin:8px 0 4px;color:var(--navy)}
.card p{margin:4px 0;font-size:.9rem;color:var(--muted)}
.card .menu{color:var(--ink)}
.leaflet-popup-content{font-family:"Noto Sans KR",sans-serif;line-height:1.5}
.leaflet-popup-content b{font-family:"Gowun Batang",serif;font-size:1.05rem}

footer{margin-top:64px;padding:34px 20px;text-align:center;background:var(--navy);color:#cfd8ee;font-family:"Gowun Batang",serif}
@media (max-width:600px){#map{height:380px}.legend{margin-left:0}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
</style>
</head>
<body>

<header class="hero">
  <h1>우리의 신혼여행</h1>
  <p class="route">Porto · Lisboa · Barcelona · Mallorca</p>
  <div class="dday" aria-live="polite">출발까지 <b id="dday">–</b>일</div>
</header>

<nav aria-label="바로가기">
  <a href="#plan">일정</a>
  <a href="#places">지도 · 장소</a>
</nav>

<main>
<section id="plan">
  <h2>일정</h2>
  <p class="lead">2027년 8월 9일 – 8월 19일 · 항공편과 도시별 체류</p>
  <div class="flights" id="flights"></div>
  <ol class="timeline" id="timeline"></ol>
</section>

<section id="places">
  <h2>지도 · 가볼 곳과 식당</h2>
  <p class="lead">카드를 누르면 지도가 해당 위치로 이동합니다. 팝업의 링크로 구글지도 앱을 바로 열 수 있어요.</p>
  <div class="controls" id="cityChips"></div>
  <div class="controls">
    <button class="chip" data-type="all" aria-pressed="true">전체</button>
    <button class="chip" data-type="sight" aria-pressed="false">관광지</button>
    <button class="chip" data-type="food" aria-pressed="false">식당</button>
    <span class="legend"><span><i style="background:var(--rose)"></i>관광지</span><span><i style="background:var(--red)"></i>식당</span></span>
  </div>
  <div id="map" role="application" aria-label="장소 지도"></div>
  <div class="cards" id="cards"></div>
</section>
</main>

<footer>Buen viaje · Boa viagem</footer>

<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"></script>
<script src="data.js"></script>
<script>
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const gmaps = (p) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(p.name + " " + (CITIES[p.city]?.name || ""));

const days = Math.ceil((new Date(TRIP_START) - new Date()) / 86400000);
$("#dday").textContent = days > 0 ? days : (days === 0 ? "D-Day" : "여행 중");

$("#flights").innerHTML = FLIGHTS.map(f => `<div class="ticket"><div class="d">${esc(f.date)}</div><div class="r">${esc(f.route)}</div><div class="t">${esc(f.time)}</div><div class="n">${esc(f.note)}</div></div>`).join("");
$("#timeline").innerHTML = STAYS.map(s => `<li class="${s.pending ? "pending" : ""}"><div class="c">${esc(s.city)}</div><div class="m">${esc(s.dates)}${s.nights ? " · " + esc(s.nights) : ""}</div>${s.pending ? '<div class="pend">일정 작성 중</div>' : '<div>' + esc(s.note) + '</div>'}</li>`).join("");

const map = L.map("map", { scrollWheelZoom: false }).setView([39.65, 2.9], 8);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(map);
const markers = {};
PLACES.forEach(p => {
  const icon = L.divIcon({ className: "", html: `<div class="pin ${p.type}${p.approx ? " approx" : ""}"></div>`, iconSize: [26, 26], iconAnchor: [13, 26], popupAnchor: [0, -28] });
  const pop = `<b>${esc(p.ko || p.name)}</b>${p.ko ? "<br>" + esc(p.name) : ""}${p.hours ? "<br>🕒 " + esc(p.hours) : ""}${p.menu ? "<br>🍽 " + esc(p.menu) : ""}${p.approx ? "<br><small>※ 위치는 대략적입니다</small>" : ""}<br><a href="${gmaps(p)}" target="_blank" rel="noopener">구글지도에서 열기</a>`;
  markers[p.id] = L.marker([p.lat, p.lng], { icon, title: p.name }).bindPopup(pop);
});

let city = "all", type = "all";
$("#cityChips").innerHTML = [["all", "전체 지역"], ...Object.entries(CITIES).map(([k, v]) => [k, v.name])]
  .map(([k, n]) => `<button class="chip" data-city="${k}" aria-pressed="${k === "all"}">${esc(n)}</button>`).join("");

function render() {
  const list = PLACES.filter(p => (city === "all" || p.city === city) && (type === "all" || p.type === type));
  Object.values(markers).forEach(m => map.removeLayer(m));
  list.forEach(p => markers[p.id].addTo(map));
  $("#cards").innerHTML = list.map(p => `<button class="card ${p.type}" data-id="${p.id}">
    <span class="tag">${p.type === "sight" ? "관광지" : esc(p.meal || "식당")}</span>
    <h3>${esc(p.ko || p.name)}</h3>${p.ko ?
