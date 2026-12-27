/**
 * 破關記 · 끝을 본 이야기들 — 게임 클리어 기록 데이터 파일
 *
 * - series: 상단 분류 필터 버튼 생성에 사용됩니다.
 * - releaseYear: 원작 출시 연도
 */

const GAMES_CONFIG = {
  title: "破關記 · 끝을 본 이야기들",
  subtitle: "클리어 및 플레이 완료 게임 목록"
};

const GAMES_DATA = [
  // ── 액션 · 어드벤처 ──
  {
    id: 1,
    title: "슈퍼 마리오브라더스",
    originalTitle: "Super Mario Bros.",
    series: "액션 · 어드벤처",
    developer: "닌텐도",
    releaseYear: "1985",
    status: "클리어",
    tags: ["플랫포머", "패미컴", "80년대 고전"]
  },
  {
    id: 2,
    title: "젤다의 전설 브레스 오브 더 와일드",
    originalTitle: "The Legend of Zelda: Breath of the Wild",
    series: "액션 · 어드벤처",
    developer: "닌텐도",
    releaseYear: "2017",
    status: "클리어",
    tags: ["오픈월드", "Nintendo Switch", "액션 어드벤처"]
  },
  {
    id: 3,
    title: "젤다의 전설 티어스 오브 더 킹덤",
    originalTitle: "The Legend of Zelda: Tears of the Kingdom",
    series: "액션 · 어드벤처",
    developer: "닌텐도",
    releaseYear: "2023",
    status: "클리어",
    tags: ["오픈월드", "Nintendo Switch", "액션 어드벤처"]
  },
  {
    id: 4,
    title: "세키로: 섀도우 다이 트와이스",
    originalTitle: "Sekiro: Shadows Die Twice",
    series: "액션 · 어드벤처",
    developer: "프롬 소프트웨어",
    releaseYear: "2019",
    status: "클리어",
    tags: ["액션", "패링", "고난이도"]
  },
  {
    id: 5,
    title: "스텔라 블레이드",
    originalTitle: "Stellar Blade",
    series: "액션 · 어드벤처",
    developer: "시프트업",
    releaseYear: "2024",
    status: "클리어",
    tags: ["액션 어드벤처", "PS5", "시프트업"]
  },

  // ── 삼국지 · 영걸전 ──
  {
    id: 6,
    title: "삼국지 IV",
    originalTitle: "三國志 IV",
    series: "삼국지 · 영걸전",
    developer: "코에이",
    releaseYear: "1994",
    status: "클리어",
    tags: ["역사 시뮬레이션", "코에이", "천하통일"]
  },
  {
    id: 7,
    title: "삼국지 V",
    originalTitle: "三國志 V",
    series: "삼국지 · 영걸전",
    developer: "코에이",
    releaseYear: "1995",
    status: "클리어",
    tags: ["역사 시뮬레이션", "코에이", "천하통일"]
  },
  {
    id: 8,
    title: "삼국지 VII",
    originalTitle: "三國志 VII",
    series: "삼국지 · 영걸전",
    developer: "코에이",
    releaseYear: "2000",
    status: "클리어",
    tags: ["장수제", "코에이", "역사 시뮬레이션"]
  },
  {
    id: 9,
    title: "삼국지 VIII",
    originalTitle: "三國志 VIII",
    series: "삼국지 · 영걸전",
    developer: "코에이",
    releaseYear: "2001",
    status: "클리어",
    tags: ["장수제", "코에이", "역사 시뮬레이션"]
  },
  {
    id: 10,
    title: "삼국지 X",
    originalTitle: "三國志 X",
    series: "삼국지 · 영걸전",
    developer: "코에이",
    releaseYear: "2004",
    status: "클리어",
    tags: ["장수제", "코에이", "역사 시뮬레이션"]
  },
  {
    id: 11,
    title: "삼국지 13",
    originalTitle: "三國志 13",
    series: "삼국지 · 영걸전",
    developer: "코에이 테크모",
    releaseYear: "2016",
    status: "클리어",
    tags: ["장수제", "코에이 테크모", "역사 시뮬레이션"]
  },
  {
    id: 12,
    title: "삼국지 영걸전",
    originalTitle: "三國志英傑傳",
    series: "삼국지 · 영걸전",
    developer: "코에이",
    releaseYear: "1995",
    status: "클리어",
    tags: ["SRPG", "영걸전 시리즈", "유비"]
  },
  {
    id: 13,
    title: "삼국지 공명전",
    originalTitle: "三國志孔明傳",
    series: "삼국지 · 영걸전",
    developer: "코에이",
    releaseYear: "1996",
    status: "클리어",
    tags: ["SRPG", "영걸전 시리즈", "제갈량"]
  },
  {
    id: 14,
    title: "삼국지 조조전",
    originalTitle: "三國志曹操傳",
    series: "삼국지 · 영걸전",
    developer: "코에이",
    releaseYear: "1998",
    status: "클리어",
    tags: ["SRPG", "영걸전 시리즈", "조조"]
  },

  // ── 노부나가의 야망 ──
  {
    id: 15,
    title: "노부나가의 야망: 천상기",
    originalTitle: "信長の野望·天翔記",
    series: "노부나가의 야망",
    developer: "코에이",
    releaseYear: "1994",
    status: "클리어",
    tags: ["역사 시뮬레이션", "코에이", "전국시대"]
  },
  {
    id: 16,
    title: "노부나가의 야망: 장성록",
    originalTitle: "信長の野望·将星録",
    series: "노부나가의 야망",
    developer: "코에이",
    releaseYear: "1997",
    status: "클리어",
    tags: ["역사 시뮬레이션", "코에이", "모형정원 내정"]
  },
  {
    id: 17,
    title: "노부나가의 야망: 창조",
    originalTitle: "信長の野望·創造",
    series: "노부나가의 야망",
    developer: "코에이 테크모",
    releaseYear: "2013",
    status: "클리어",
    tags: ["역사 시뮬레이션", "코에이 테크모", "천하통일"]
  },

  // ── 푸른 늑대와 흰 암사슴 ──
  {
    id: 18,
    title: "푸른 늑대와 흰 암사슴: 원조비사",
    originalTitle: "蒼き狼と白き牝鹿·元朝秘史",
    series: "푸른 늑대와 흰 암사슴",
    developer: "코에이",
    releaseYear: "1992",
    status: "클리어",
    tags: ["역사 시뮬레이션", "코에이", "유라시아"]
  },
  {
    id: 19,
    title: "징기스칸: 푸른 늑대와 흰 암사슴 IV",
    originalTitle: "チンギスハーン·蒼き狼と白き牝鹿 IV",
    series: "푸른 늑대와 흰 암사슴",
    developer: "코에이",
    releaseYear: "1998",
    status: "클리어",
    tags: ["역사 시뮬레이션", "코에이", "세계정복"]
  },

  // ── 대항해시대 ──
  {
    id: 20,
    title: "대항해시대 II",
    originalTitle: "大航海時代 II",
    series: "대항해시대",
    developer: "코에이",
    releaseYear: "1993",
    status: "클리어",
    tags: ["해양 모험", "교역·탐험", "코에이"]
  },
  {
    id: 21,
    title: "대항해시대 III: 코스타 델 솔",
    originalTitle: "大航海時代 III Costa del Sol",
    series: "대항해시대",
    developer: "코에이",
    releaseYear: "1996",
    status: "클리어",
    tags: ["해양 모험", "발견물 탐험", "코에이"]
  },
  {
    id: 22,
    title: "대항해시대 IV: 포르토 에스타도",
    originalTitle: "大航海時代 IV PORTO ESTADO",
    series: "대항해시대",
    developer: "코에이",
    releaseYear: "1999",
    status: "클리어",
    tags: ["해양 모험", "패자의 증표", "코에이"]
  },

  // ── 에이지 오브 엠파이어 ──
  {
    id: 23,
    title: "에이지 오브 엠파이어",
    originalTitle: "Age of Empires",
    series: "에이지 오브 엠파이어",
    developer: "앙상블 스튜디오",
    releaseYear: "1997",
    status: "클리어",
    tags: ["RTS", "고대 문명", "앙상블 스튜디오"]
  },
  {
    id: 24,
    title: "에이지 오브 엠파이어 II: 에이지 오브 킹스",
    originalTitle: "Age of Empires II: The Age of Kings",
    series: "에이지 오브 엠파이어",
    developer: "앙상블 스튜디오",
    releaseYear: "1999",
    status: "클리어",
    tags: ["RTS", "중세 전략", "앙상블 스튜디오"]
  },
  {
    id: 25,
    title: "에이지 오브 엠파이어 III",
    originalTitle: "Age of Empires III",
    series: "에이지 오브 엠파이어",
    developer: "앙상블 스튜디오",
    releaseYear: "2005",
    status: "클리어",
    tags: ["RTS", "대항해·근대", "앙상블 스튜디오"]
  },
  {
    id: 26,
    title: "에이지 오브 엠파이어 IV",
    originalTitle: "Age of Empires IV",
    series: "에이지 오브 엠파이어",
    developer: "렐릭 엔터테인먼트",
    releaseYear: "2021",
    status: "클리어",
    tags: ["RTS", "역사 캠페인", "렐릭"]
  },

  // ── 시드 마이어의 문명 (II ~ VI) ──
  {
    id: 27,
    title: "시드 마이어의 문명 II",
    originalTitle: "Sid Meier's Civilization II",
    series: "문명",
    developer: "마이크로프로즈",
    releaseYear: "1996",
    status: "클리어",
    tags: ["4X", "턴제 전략", "마이크로프로즈"]
  },
  {
    id: 28,
    title: "시드 마이어의 문명 III",
    originalTitle: "Sid Meier's Civilization III",
    series: "문명",
    developer: "파이락시스 게임즈",
    releaseYear: "2001",
    status: "클리어",
    tags: ["4X", "턴제 전략", "파이락시스"]
  },
  {
    id: 29,
    title: "시드 마이어의 문명 IV",
    originalTitle: "Sid Meier's Civilization IV",
    series: "문명",
    developer: "파이락시스 게임즈",
    releaseYear: "2005",
    status: "클리어",
    tags: ["4X", "턴제 전략", "파이락시스"]
  },
  {
    id: 30,
    title: "시드 마이어의 문명 V",
    originalTitle: "Sid Meier's Civilization V",
    series: "문명",
    developer: "파이락시스 게임즈",
    releaseYear: "2010",
    status: "클리어",
    tags: ["4X", "육각 타일", "파이락시스"]
  },
  {
    id: 31,
    title: "시드 마이어의 문명 VI",
    originalTitle: "Sid Meier's Civilization VI",
    series: "문명",
    developer: "파이락시스 게임즈",
    releaseYear: "2016",
    status: "클리어",
    tags: ["4X", "특수지구", "파이락시스"]
  },

  // ── 역전재판 (1~6) ──
  {
    id: 32,
    title: "역전재판 123 나루호도 셀렉션",
    originalTitle: "역전재판: 소생하는 역전 · 역전재판 2 · 역전재판 3",
    series: "역전재판",
    developer: "캡콤",
    releaseYear: "2001~2004",
    status: "전편 클리어",
    tags: ["법정 추리", "어드벤처", "캡콤"]
  },
  {
    id: 33,
    title: "역전재판 456 오도로키 셀렉션",
    originalTitle: "역전재판 4 · 역전재판 5 · 역전재판 6",
    series: "역전재판",
    developer: "캡콤",
    releaseYear: "2007~2016",
    status: "전편 클리어",
    tags: ["법정 추리", "어드벤처", "캡콤"]
  },

  // ── 패러독스 대전략 ──
  {
    id: 34,
    title: "유로파 유니버설리스 II",
    originalTitle: "Europa Universalis II",
    series: "패러독스 대전략",
    developer: "패러독스 엔터테인먼트",
    releaseYear: "2001",
    status: "플레이 완주",
    tags: ["대전략", "근세사", "패러독스"]
  },
  {
    id: 35,
    title: "유로파 유니버설리스 IV",
    originalTitle: "Europa Universalis IV",
    series: "패러독스 대전략",
    developer: "패러독스 디벨롭먼트 스튜디오",
    releaseYear: "2013",
    status: "플레이 완주",
    tags: ["대전략", "근세사", "패러독스"]
  },
  {
    id: 36,
    title: "빅토리아: 해가 지지 않는 제국",
    originalTitle: "Victoria: An Empire Under the Sun",
    series: "패러독스 대전략",
    developer: "패러독스 엔터테인먼트",
    releaseYear: "2003",
    status: "플레이 완주",
    tags: ["대전략", "19세기", "패러독스"]
  },
  {
    id: 37,
    title: "빅토리아 II",
    originalTitle: "Victoria II",
    series: "패러독스 대전략",
    developer: "패러독스 디벨롭먼트 스튜디오",
    releaseYear: "2010",
    status: "플레이 완주",
    tags: ["대전략", "산업혁명", "패러독스"]
  },
  {
    id: 38,
    title: "빅토리아 3",
    originalTitle: "Victoria 3",
    series: "패러독스 대전략",
    developer: "패러독스 디벨롭먼트 스튜디오",
    releaseYear: "2022",
    status: "플레이 완주",
    tags: ["대전략", "경제·정치", "패러독스"]
  },
  {
    id: 39,
    title: "하츠 오브 아이언 IV",
    originalTitle: "Hearts of Iron IV",
    series: "패러독스 대전략",
    developer: "패러독스 디벨롭먼트 스튜디오",
    releaseYear: "2016",
    status: "플레이 완주",
    tags: ["대전략", "제2차 세계대전", "패러독스"]
  },

  // ── 도시 건설 · 생활 시뮬레이션 ──
  {
    id: 40,
    title: "심시티 2000",
    originalTitle: "SimCity 2000",
    series: "도시 · 생활 시뮬레이션",
    developer: "맥시스",
    releaseYear: "1993",
    status: "플레이 완주",
    tags: ["도시 건설", "맥시스", "90년대 고전"]
  },
  {
    id: 41,
    title: "심시티 3000",
    originalTitle: "SimCity 3000",
    series: "도시 · 생활 시뮬레이션",
    developer: "맥시스",
    releaseYear: "1999",
    status: "플레이 완주",
    tags: ["도시 건설", "맥시스", "재즈 OST"]
  },
  {
    id: 42,
    title: "시티즈: 스카이라인",
    originalTitle: "Cities: Skylines",
    series: "도시 · 생활 시뮬레이션",
    developer: "콜로설 오더",
    releaseYear: "2015",
    status: "플레이 완주",
    tags: ["도시 건설", "교통 설계", "샌드박스"]
  },
  {
    id: 43,
    title: "심즈",
    originalTitle: "The Sims",
    series: "도시 · 생활 시뮬레이션",
    developer: "맥시스",
    releaseYear: "2000",
    status: "플레이 완주",
    tags: ["인생 시뮬레이션", "맥시스", "하우징"]
  },
  {
    id: 44,
    title: "심즈 2",
    originalTitle: "The Sims 2",
    series: "도시 · 생활 시뮬레이션",
    developer: "맥시스",
    releaseYear: "2004",
    status: "플레이 완주",
    tags: ["인생 시뮬레이션", "맥시스", "3D"]
  },
  {
    id: 45,
    title: "심즈 3",
    originalTitle: "The Sims 3",
    series: "도시 · 생활 시뮬레이션",
    developer: "맥시스",
    releaseYear: "2009",
    status: "플레이 완주",
    tags: ["인생 시뮬레이션", "오픈 월드", "맥시스"]
  },
  {
    id: 46,
    title: "심즈 4",
    originalTitle: "The Sims 4",
    series: "도시 · 생활 시뮬레이션",
    developer: "맥시스",
    releaseYear: "2014",
    status: "플레이 완주",
    tags: ["인생 시뮬레이션", "건축", "맥시스"]
  },

  // ── 클래식 RTS ──
  {
    id: 47,
    title: "워크래프트 II: 타이드 오브 다크니스",
    originalTitle: "Warcraft II: Tides of Darkness",
    series: "클래식 RTS",
    developer: "블리자드 엔터테인먼트",
    releaseYear: "1995",
    status: "클리어",
    tags: ["RTS", "블리자드", "90년대 고전"]
  },
  {
    id: 48,
    title: "커맨드 앤 컨커: 레드 얼럿",
    originalTitle: "Command & Conquer: Red Alert",
    series: "클래식 RTS",
    developer: "웨스트우드 스튜디오",
    releaseYear: "1996",
    status: "클리어",
    tags: ["RTS", "웨스트우드", "대체역사"]
  },
  {
    id: 49,
    title: "임진록",
    originalTitle: "Imjinrok",
    series: "클래식 RTS",
    developer: "HQ팀 · 조이온",
    releaseYear: "1997",
    status: "클리어",
    tags: ["RTS", "국산 고전", "임진왜란"]
  },
  {
    id: 50,
    title: "스타크래프트",
    originalTitle: "StarCraft",
    series: "클래식 RTS",
    developer: "블리자드 엔터테인먼트",
    releaseYear: "1998",
    status: "클리어",
    tags: ["RTS", "블리자드", "브루드 워"]
  },
  {
    id: 51,
    title: "커맨드 앤 컨커: 레드 얼럿 2",
    originalTitle: "Command & Conquer: Red Alert 2",
    series: "클래식 RTS",
    developer: "웨스트우드 퍼시픽",
    releaseYear: "2000",
    status: "클리어",
    tags: ["RTS", "웨스트우드", "유리의 복수"]
  },

  // ── 스포츠 ──
  {
    id: 52,
    title: "FIFA 시리즈",
    originalTitle: "EA SPORTS FIFA Series",
    series: "스포츠",
    developer: "EA 스포츠",
    releaseYear: "1993~",
    status: "시리즈 완주",
    tags: ["축구", "스포츠", "EA 스포츠"]
  },
  {
    id: 53,
    title: "위닝 일레븐 시리즈",
    originalTitle: "Winning Eleven (Pro Evolution Soccer) Series",
    series: "스포츠",
    developer: "코나미",
    releaseYear: "1995~",
    status: "시리즈 완주",
    tags: ["축구", "마스터 리그", "코나미"]
  },

  // ── 코만도스 ──
  {
    id: 54,
    title: "코만도스: 적진 후방으로",
    originalTitle: "Commandos: Behind Enemy Lines",
    series: "코만도스",
    developer: "파이로 스튜디오",
    releaseYear: "1998",
    status: "클리어",
    tags: ["실시간 전술", "잠입", "파이로 스튜디오"]
  },
  {
    id: 55,
    title: "코만도스 2: 용기의 대가",
    originalTitle: "Commandos 2: Men of Courage",
    series: "코만도스",
    developer: "파이로 스튜디오",
    releaseYear: "2001",
    status: "클리어",
    tags: ["실시간 전술", "잠입", "파이로 스튜디오"]
  },
  {
    id: 56,
    title: "코만도스 3: 데스티네이션 베를린",
    originalTitle: "Commandos 3: Destination Berlin",
    series: "코만도스",
    developer: "파이로 스튜디오",
    releaseYear: "2003",
    status: "클리어",
    tags: ["실시간 전술", "잠입", "파이로 스튜디오"]
  }
];
