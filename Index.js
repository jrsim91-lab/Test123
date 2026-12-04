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
  { city: "포르투 · 리스본", dates: "8/14 이후 – 8/19", nights: "", note: "일정 작성 중", pending: true },
];

// type: "sight"(관광지, 분홍) | "food"(식당, 붉은색)
// city: palma | soller | calo | (추후 porto, lisboa, barcelona 추가)
const CITIES = {
  palma:  { name: "팔마", center: [39.5696, 2.6502], zoom: 14 },
  soller: { name: "소예르", center: [39.7800, 2.7000], zoom: 12 },
  calo:   { name: "칼로 데 모로", center: [39.3400, 3.1400], zoom: 12 },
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
];
