// 여행 데이터 — 장소/일정을 추가할 때는 이 파일만 수정하면 됩니다.
// approx: true  → 좌표가 대략적인 위치라는 뜻 (정확한 좌표로 바꾸면 approx 줄을 지워주세요)
// 정확한 좌표: 구글지도에서 장소를 우클릭 → 맨 위 숫자(위도, 경도) 클릭하면 복사됩니다.

const TRIP_START = "2027-08-09T11:50:00+09:00";

const FLIGHTS = [
  { date: "2027.08.09", route: "ICN → BCN", time: "11:50 → 19:10", note: "KE915 · 인천 출발, 바르셀로나 도착" },
  { date: "2027.08.19", route: "LIS → BCN", time: "16:30 → 19:20", note: "리스본 출발, 바르셀로나 환승" },
  { date: "2027.08.19", route: "BCN → ICN", time: "20:50 → 16:20 (+1)", note: "바르셀로나 출발, 인천 도착" },
];

const STAYS = [
  { city: "바르셀로나", dates: "8/9 – 8/11", nights: "2박", note: "도착 후 시차 적응, 도시 산책" },
  { city: "팔마 데 마요르카", dates: "8/11 – 8/12", nights: "1박", note: "대성당, 브런치, 타파스" },
  { city: "소예르", dates: "8/12 – 8/13", nights: "1박", note: "소예르 항구, 베르무트" },
  { city: "칼로 데 모로", dates: "8/13 – 8/14", nights: "1박", note: "숨은 해변, 해산물" },
  { city: "포르투", dates: "8/14 – 8/16", nights: "2박", note: "강변 · 서점 · 포트 와인" },
  { city: "리스본", dates: "8/16 – 8/19", nights: "3박", note: "신트라 · 호카 곶 · 카스카이스" },
  { city: "귀국", dates: "8/19", nights: "", note: "리스본 → 바르셀로나 → 인천 (8/20 도착)" },
];

// type: "sight"(관광지, 분홍) | "food"(식당, 붉은색)
// city: palma | soller | calo | (추후 porto, lisboa, barcelona 추가)
const CITIES = {
  palma:  { name: "팔마", center: [39.5696, 2.6502], zoom: 14 },
  soller: { name: "소예르", center: [39.7800, 2.7000], zoom: 12 },
  calo:   { name: "칼로 데 모로", center: [39.3400, 3.1400], zoom: 12 },
  porto:  { name: "포르투", center: [41.1450, -8.6110], zoom: 14 },
  lisboa: { name: "리스본", center: [38.7100, -9.1400], zoom: 12 },
};

const PLACES = [
  // ── 팔마
  { id: "p1", city: "palma", type: "sight", name: "Catedral-Basílica de Santa María de Mallorca", ko: "팔마 대성당", lat: 39.5675, lng: 2.6483 },
  { id: "p2", city: "palma", type: "food", meal: "브런치", name: "Nala Brunch & Coffee", hours: "월–금 08:30–15:30 · 토–일 09:00–15:00", lat: 39.5700, lng: 2.6470, approx: true },
  { id: "p3", city: "palma", type: "food", meal: "브런치", name: "Brunchit Palma de Mallorca", hours: "매일 09:00–16:00", lat: 39.5722, lng: 2.6505, approx: true },
  { id: "p4", city: "palma", type: "food", meal: "간식", name: "Artello Gelato", hours: "월–목·토–일 11:30–22:00 · 금 11:30–20:10", menu: "피스타치오, 헤이즐넛·초콜릿 조합, 흑임자·바닐라 등 시즌 및 클래식 젤라토", lat: 39.5690, lng: 2.6512, approx: true },
  { id: "p5", city: "palma", type: "food", meal: "저녁", name: "Bar Espanya", hours: "화–목 18:30–00:00 · 금–토 13:00–16:00 / 18:30–00:00 · 월·일 휴무", menu: "크로켓, 토르티야 데 파타타스(스페인 감자 오믈렛), 미니 버거 등 클래식 타파스와 로컬 맥주·와인", lat: 39.5712, lng: 2.6425, approx: true },
  { id: "p6", city: "palma", type: "food", meal: "저녁", name: "La Malvasia", hours: "월–토 11:30–23:00 · 일 휴무", tip: "붐비는 편이라 점심·저녁 모두 사전 예약 권장", lat: 39.5742, lng: 2.6490, approx: true },
  // ── 소예르
  { id: "s1", city: "soller", type: "sight", name: "Port de Sóller", ko: "소예르 항구", lat: 39.7950, lng: 2.6925 },
  { id: "s2", city: "soller", type: "food", meal: "브런치", name: "Tres Llunes", hours: "매일 09:00–15:30", lat: 39.7672, lng: 2.7150, approx: true },
  { id: "s3", city: "soller", type: "food", meal: "간식", name: "Ca'n Pau Gelats Artesans", hours: "월·수–일 10:30–20:00 · 화 휴무", lat: 39.7665, lng: 2.7162, approx: true },
  { id: "s4", city: "soller", type: "food", meal: "점심", name: "Do de Pit Sóller", hours: "화–목 13:00–15:30 / 19:00–21:30 · 금 13:00–15:30 / 19:00–22:00 · 토 13:30–15:30 / 19:00–22:00 · 월·일 휴무", lat: 39.7660, lng: 2.7148, approx: true },
  { id: "s5", city: "soller", type: "food", meal: "저녁", name: "Boca Fina Restaurante Vermuteria Soller", hours: "수·금–일 12:00–22:30 · 목 12:00–03:00 · 월·화 휴무", menu: "참치 타르타르 브리오슈, 꼴뚜기 먹물 요리, 소꼬리 요리, 로컬 올리브·오렌지 스프리츠, 다양한 베르무트·마요르카 레드 와인", lat: 39.7676, lng: 2.7158, approx: true },
  // ── 칼로 데 모로
  { id: "c1", city: "calo", type: "sight", name: "Caló del Moro", ko: "칼로 데 모로", lat: 39.3270, lng: 3.1640 },
  { id: "c2", city: "calo", type: "food", meal: "브런치", name: "Brasserie Flor Santanyi", hours: "정보 추가 예정", lat: 39.3545, lng: 3.1285, approx: true },
  { id: "c3", city: "calo", type: "food", meal: "브런치", name: "Grá Irish Gastropub", hours: "목–금 19:00–21:30 · 토 11:00–14:00 · 일 13:00–16:00", lat: 39.3535, lng: 3.1300, approx: true },
  { id: "c4", city: "calo", type: "food", meal: "점심", name: "Retroway", hours: "월·수–금·일 12:30–21:00 · 토 12:30–22:00 · 화 휴무", menu: "비트 라비올리, 버섯 리조또, 레드 새우 커리, 홈메이드 레모네이드, 와인·맥주·칵테일", lat: 39.3550, lng: 3.1295, approx: true },
  { id: "c5", city: "calo", type: "food", meal: "저녁", name: "Rincón de Pepe", hours: "월·목–일 13:00–22:30 · 화·수 휴무", menu: "해산물 파에야, 홍합·조개·오징어 등 해산물 요리, 양고기 요리, 와인·맥주", lat: 39.3528, lng: 3.1275, approx: true },
  // ── 포르투 (ticket: true → 사전 예매 권장)
  { id: "o1", city: "porto", type: "sight", name: "Estação de São Bento", ko: "상벤투역", lat: 41.1457, lng: -8.6104 },
  { id: "o2", city: "porto", type: "sight", name: "Sé do Porto", ko: "포르투 대성당", lat: 41.1427, lng: -8.6112 },
  { id: "o3", city: "porto", type: "sight", name: "Cais da Ribeira", ko: "카이스 다 히베이라", lat: 41.1406, lng: -8.6111 },
  { id: "o4", city: "porto", type: "sight", name: "Ponte Dom Luís I", ko: "동 루이스 1세 다리", lat: 41.1399, lng: -8.6094 },
  { id: "o5", city: "porto", type: "sight", name: "Mosteiro da Serra do Pilar", ko: "세하 두 필라르 수도원", lat: 41.1380, lng: -8.6027 },
  { id: "o6", city: "porto", type: "sight", name: "Livraria Lello", ko: "렐루 서점", ticket: true, lat: 41.1470, lng: -8.6146 },
  { id: "o7", city: "porto", type: "sight", name: "Torre dos Clérigos", ko: "클레리구스 탑", lat: 41.1458, lng: -8.6146 },
  { id: "o8", city: "porto", type: "sight", name: "Mercado do Bolhão", ko: "볼량 시장", lat: 41.1488, lng: -8.6044 },
  { id: "o9", city: "porto", type: "sight", name: "Rua de Santa Catarina", ko: "산타 카타리나 거리", lat: 41.1475, lng: -8.6068, approx: true },
  { id: "o10", city: "porto", type: "sight", name: "Vila Nova de Gaia (Port wine cellars)", ko: "빌라 노바 드 가이아 (포트 와인 와이너리)", lat: 41.1370, lng: -8.6130, approx: true },
  { id: "o11", city: "porto", type: "sight", name: "Capela das Almas", ko: "알마스 성당", lat: 41.1478, lng: -8.6071 },
  { id: "o12", city: "porto", type: "sight", name: "Palácio da Bolsa", ko: "볼사 궁전", ticket: true, lat: 41.1410, lng: -8.6154 },
  // ── 리스본
  { id: "l1", city: "lisboa", type: "sight", name: "Praça do Comércio", ko: "코메르시우 광장", lat: 38.7076, lng: -9.1364 },
  { id: "l2", city: "lisboa", type: "sight", name: "Arco da Rua Augusta", ko: "아우구스타 개선문", lat: 38.7109, lng: -9.1368 },
  { id: "l3", city: "lisboa", type: "sight", name: "Miradouro de Santa Luzia", ko: "산타루지아 전망대", lat: 38.7131, lng: -9.1296 },
  { id: "l4", city: "lisboa", type: "sight", name: "Miradouro das Portas do Sol", ko: "포르타스 두 솔 전망대", lat: 38.7116, lng: -9.1301 },
  { id: "l5", city: "lisboa", type: "sight", name: "Mosteiro dos Jerónimos", ko: "제로니무스 수도원", ticket: true, lat: 38.6979, lng: -9.2068 },
  { id: "l6", city: "lisboa", type: "sight", name: "Torre de Belém", ko: "벨렝탑", lat: 38.6916, lng: -9.2160 },
  { id: "l7", city: "lisboa", type: "sight", name: "Padrão dos Descobrimentos", ko: "발견기념비", lat: 38.6937, lng: -9.2059 },
  { id: "l8", city: "lisboa", type: "sight", name: "LX Factory", ko: "LX 팩토리", lat: 38.7033, lng: -9.1783 },
  { id: "l9", city: "lisboa", type: "sight", name: "Time Out Market Lisboa", ko: "타임아웃 마켓", lat: 38.7068, lng: -9.1458 },
  { id: "l10", city: "lisboa", type: "sight", name: "Rua Nova do Carvalho (Pink Street)", ko: "핑크 스트리트", lat: 38.7063, lng: -9.1447, approx: true },
  { id: "l11", city: "lisboa", type: "sight", name: "Palácio da Pena", ko: "페나 궁전 (신트라)", ticket: true, lat: 38.7876, lng: -9.3906 },
  { id: "l12", city: "lisboa", type: "sight", name: "Quinta da Regaleira", ko: "헤갈레이라 별장 (신트라)", lat: 38.7960, lng: -9.3956 },
  { id: "l13", city: "lisboa", type: "sight", name: "Cabo da Roca", ko: "호카 곶", lat: 38.7804, lng: -9.4989 },
  { id: "l14", city: "lisboa", type: "sight", name: "Cascais", ko: "카스카이스", lat: 38.6979, lng: -9.4215, approx: true },
  { id: "l15", city: "lisboa", type: "sight", name: "Chiado, Lisboa (Tram 28)", ko: "28번 트램 & 시아두 지구", lat: 38.7107, lng: -9.1424, approx: true },
];

// 날짜별 일정. [이름, 장소id] — 장소id가 있으면 누를 때 지도로 이동합니다. ticket은 data의 ticket 값으로 자동 표시됩니다.
const ITINERARY = [
  { date: "8/9 (월)", city: "인천 → 바르셀로나", slots: [["출발", [["KE915 · 11:50 ICN → 19:10 BCN"]]]] },
  { date: "8/10 (화)", city: "바르셀로나", slots: [["하루", [["바르셀로나 자유 일정"]]]] },
  { date: "8/11 (수)", city: "팔마 데 마요르카", slots: [["하루", [["팔마 대성당", "p1"]]]] },
  { date: "8/12 (목)", city: "소예르", slots: [["하루", [["소예르 항구", "s1"]]]] },
  { date: "8/13 (금)", city: "칼로 데 모로", slots: [["하루", [["칼로 데 모로", "c1"]]]] },
  { date: "8/14 (토)", city: "포르투 Day 1", slots: [
    ["오전", [["상벤투역", "o1"], ["포르투 대성당", "o2"]]],
    ["오후", [["카이스 다 히베이라", "o3"]]],
    ["저녁", [["동 루이스 1세 다리", "o4"], ["세하 두 필라르 수도원", "o5"]]] ] },
  { date: "8/15 (일)", city: "포르투 Day 2", slots: [
    ["오전", [["렐루 서점", "o6"], ["클레리구스 탑", "o7"]]],
    ["오후", [["볼량 시장", "o8"], ["산타 카타리나 거리", "o9"]]],
    ["저녁", [["빌라 노바 드 가이아 (포트 와인 와이너리)", "o10"]]] ] },
  { date: "8/16 (월)", city: "포르투 Day 3 → 리스본 Day 1", slots: [
    ["포르투 오전", [["알마스 성당", "o11"], ["볼사 궁전", "o12"]]],
    ["리스본 오후", [["코메르시우 광장", "l1"], ["아우구스타 개선문", "l2"]]],
    ["해 질 녘 ~ 밤", [["산타루지아 전망대", "l3"], ["포르타스 두 솔 전망대", "l4"]]] ] },
  { date: "8/17 (화)", city: "리스본 Day 2", slots: [
    ["오전", [["제로니무스 수도원", "l5"], ["벨렝탑", "l6"], ["발견기념비", "l7"]]],
    ["오후", [["LX 팩토리", "l8"]]],
    ["저녁", [["타임아웃 마켓", "l9"], ["핑크 스트리트", "l10"]]] ] },
  { date: "8/18 (수)", city: "리스본 Day 3", slots: [
    ["오전", [["신트라 · 페나 궁전", "l11"], ["신트라 · 헤갈레이라 별장", "l12"]]],
    ["오후", [["호카 곶", "l13"]]],
    ["늦은 오후 ~ 저녁", [["카스카이스", "l14"]]] ] },
  { date: "8/19 (목)", city: "리스본 Day 4 → 귀국", warn: "오후 12시에는 리스본 공항으로 출발!", slots: [
    ["오전", [["28번 트램 & 시아두 지구", "l15"]]],
    ["이동", [["16:30 LIS → 19:20 BCN"], ["20:50 BCN → 16:20 ICN (8/20 도착)"]]] ] },
];

const NOTICE = "8월 극성수기에는 렐루 서점, 볼사 궁전, 제로니무스 수도원, 페나 궁전의 현장 대기가 매우 깁니다. 한국에서 미리 시간 지정 티켓을 예매하세요.";
