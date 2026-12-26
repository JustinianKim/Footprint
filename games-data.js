/**
 * 게임 클리어 기록 데이터 파일 (예시)
 *
 * 아래 내용을 본인의 실제 게임 클리어 기록에 맞게 수정해 주세요.
 * - platform: PC, PS5, Switch, Xbox 등 (상단 플랫폼 필터 버튼이 자동 생성됩니다)
 * - isPerfect: true로 설정하면 '100% / 플래티넘' 통계에 집계됩니다.
 */

const GAMES_CONFIG = {
  title: "게임 클리어 기록 — 靑雲浮生記",
  subtitle: "엔딩을 본 명작들과 플레이의 추억 (예시 데이터)"
};

const GAMES_DATA = [
  {
    id: 1,
    title: "젤다의 전설: 티어스 오브 더 킹덤",
    platform: "Switch",
    clearDate: "2023.08",
    playtime: "115시간",
    rating: "★★★★★",
    isPerfect: false,
    summary: "하늘·지상·지저를 넘나드는 압도적인 자유도와 조나우 기어 조합의 재미가 최고였던 작품.",
    tags: ["오픈월드", "엔딩 클리어"]
  },
  {
    id: 2,
    title: "엘든 링 (Elden Ring)",
    platform: "PC",
    clearDate: "2024.02",
    playtime: "98시간",
    rating: "★★★★★",
    isPerfect: true,
    summary: "수많은 트라이 끝에 모든 주요 보스를 격파하고 도전과제 100%까지 달성.",
    tags: ["소울라이크", "도전과제 100%"]
  },
  {
    id: 3,
    title: "발더스 게이트 3",
    platform: "PC",
    clearDate: "2024.11",
    playtime: "140시간",
    rating: "★★★★★",
    isPerfect: false,
    summary: "매 순간 선택에 따라 달라지는 스토리와 동료들과의 서사가 깊게 남았던 RPG.",
    tags: ["CRPG", "스토리 명작"]
  },
  {
    id: 4,
    title: "아스트로 봇 (ASTRO BOT)",
    platform: "PS5",
    clearDate: "2025.01",
    playtime: "18시간",
    rating: "★★★★☆",
    isPerfect: true,
    summary: "듀얼센스 진동을 가장 잘 활용한 유쾌한 플랫포머. 플래티넘 트로피 획득.",
    tags: ["플랫포머", "플래티넘"]
  }
];
