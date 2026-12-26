/**
 * 해외 여행 기록 데이터 파일 (예시)
 *
 * 아래 내용을 본인의 실제 해외 여행 기록에 맞게 수정해 주세요.
 * - country: 국가명 (상단 통계 '방문 국가' 수 계산에 사용됩니다)
 * - lat, lng: 여행지 위도/경도
 */

const TRAVEL_CONFIG = {
  title: "해외 여행 기록 — 靑雲浮生記",
  subtitle: "세계 곳곳에서 마주한 풍경과 기억의 발자취 (예시 데이터)"
};

const TRAVEL_DATA = [
  {
    id: 1,
    order: 1,
    country: "일본",
    title: "일본 도쿄 — 첫 해외여행",
    region: "Japan · Tokyo (신주쿠 · 시부야)",
    period: "2014.07",
    years: "3박 4일",
    lat: 35.6895,
    lng: 139.6917,
    tag: "예시 · 일본",
    summary: "도쿄의 화려한 야경과 골목골목 아기자기한 식당들을 돌아다녔던 첫 해외여행.",
    highlights: ["도쿄타워", "시부야 스크램블", "라멘 투어"],
    image: ""
  },
  {
    id: 2,
    order: 2,
    country: "베트남",
    title: "베트남 다낭 · 호이안",
    region: "Vietnam · Da Nang & Hoi An",
    period: "2018.11",
    years: "4박 5일",
    lat: 16.0544,
    lng: 108.2022,
    tag: "예시 · 베트남",
    summary: "미케 비치의 여유로움과 호이안 올드타운의 등불 야경이 인상적이었던 휴양 여행.",
    highlights: ["호이안 야시장", "바나힐", "쌀국수"],
    image: ""
  },
  {
    id: 3,
    order: 3,
    country: "스위스",
    title: "스위스 인터라켄 · 융프라우",
    region: "Switzerland · Interlaken",
    period: "2023.09",
    years: "6박 8일",
    lat: 46.6863,
    lng: 7.8632,
    tag: "예시 · 스위스",
    summary: "알프스의 만년설과 에메랄드빛 호수를 바라보며 기차 여행을 즐겼던 순간.",
    highlights: ["융프라우요흐", "브리엔츠 호수", "스위스 패스"],
    image: ""
  }
];
