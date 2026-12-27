/**
 * 破關記 · 끝을 본 이야기들 — 게임 클리어 기록 데이터 파일
 *
 * - series: 상단 분류 필터 버튼 생성에 사용됩니다.
 * - releaseYear: 원작 출시 연도
 */

const GAMES_CONFIG = {
  title: "破關記 · 끝을 본 이야기들",
  subtitle: "1980년대 패미컴부터 현대의 명작까지, 엔딩을 본 게임들의 기록"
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
    summary: "80년대 게임의 전설. 횡스크롤 플랫포머의 원형을 완성한 닌텐도의 대표작 클리어.",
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
    summary: "광활한 하이랄 대지를 자유롭게 탐험하며 오픈월드의 기준을 새로 쓴 명작 클리어.",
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
    summary: "하늘·지상·지저를 넘나드는 압도적 스케일과 울트라핸드 조합의 재미를 끝까지 완주.",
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
    summary: "칼과 칼이 부딪히는 팽팽한 패링(튕겨내기) 액션의 정점을 돌파하며 엔딩 클리어.",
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
    summary: "스타일리시한 전투와 묵직한 타격감, 매력적인 사운드트랙이 돋보인 액션 어드벤처 클리어.",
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
    summary: "특수능력 시스템과 웅장한 공성전으로 90년대 PC방을 풍미했던 고전 전략 명작 클리어.",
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
    summary: "명성 시스템, 진형 전투, 그리고 불후의 명곡 OST로 사랑받은 삼국지 시리즈 대표작 클리어.",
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
    summary: "군주뿐 아니라 재야·일반 장수로도 플레이할 수 있는 장수제의 문을 연 작품 클리어.",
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
    summary: "풍부한 전 연대 시나리오와 결혼·의형제·방랑군 시스템이 돋보인 장수제 명작 클리어.",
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
    summary: "자유도 높은 장수제와 설전·전역 전투를 결합해 깊은 몰입감을 준 작품 클리어.",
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
    summary: "시리즈 30주년 기념작. 인연(반) 시스템과 실시간 부대 지휘로 완성한 장수제 클리어.",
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
    summary: "유비의 일대기를 따라가며 턴제 SRPG의 정수를 보여준 영걸전 시리즈의 효시 클리어.",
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
    summary: "제갈량의 시선으로 삼고초려부터 오장원, 그리고 가상 북벌까지 써 내려간 SRPG 클리어.",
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
    summary: "사실 모드와 가상 모드의 절묘한 분기, 완성도 높은 전투 밸런스를 자랑하는 불후의 SRPG 클리어.",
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
    summary: "전국시대 다국 동시 전투와 장수 육성 시스템으로 높은 완성도를 인정받은 고전 명작 클리어.",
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
    summary: "일본 열도 한 장의 맵 위에서 직접 성을 쌓고 땅을 개간하는 箱庭(모형정원) 내정의 명작 클리어.",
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
    summary: "시리즈 30주년 기념작. 전국전(역사 이벤트)과 광활한 3D 전국 지도로 천하통일 달성.",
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
    summary: "유라시아 대륙을 무대로 몽골 제국과 세계 제패를 겨루는 대서사 전략 게임 클리어.",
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
    summary: "문화권별 특색과 교역·도시 건설, 세계 정복의 스케일을 집대성한 시리즈 최종작 클리어.",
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
    summary: "6인의 주인공과 칸노 요코의 명곡, 그리고 7대양을 누비는 낭만으로 기억되는 불후의 명작 클리어.",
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
    summary: "도서관 단서 추리와 역사적 대발견에 집중한 높은 자유도의 탐험 시뮬레이션 클리어.",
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
    summary: "7대양의 패자의 증표를 모아 바다의 제패를 이루는 시리즈의 화려한 정점 클리어.",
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
    summary: "석기시대에서 철기시대까지 문명을 발전시키는 실시간 역사 전략(RTS)의 시작점 클리어.",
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
    summary: "잔 다르크, 살라딘, 징기스칸 캠페인과 성주·왕정 시대의 전략적 완성도를 정립한 RTS 전설 클리어.",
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
    summary: "신대륙 개척과 본국 도시(홈 시티) 카드 시스템을 도입한 근대 배경 RTS 클리어.",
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
    summary: "다큐멘터리풍 역사 캠페인과 비대칭 문명 설계로 계승·발전시킨 최신 정통 RTS 클리어.",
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
    summary: "원로원 영상과 불가사의 영화가 인상적이었던 고전 4X 턴제 전략 명작 클리어.",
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
    summary: "국경선·문화권과 전략 자원 개념이 정립되며 '한 턴만 더'의 중독성을 굳힌 작품 클리어.",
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
    summary: "바바 예투(Baba Yetu)의 선율과 함께 종교·위인 시스템을 꽃피운 시리즈 최고 명작 클리어.",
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
    summary: "육각 타일과 1타일 1유닛 시스템으로 전술적 깊이를 완전히 탈바꿈시킨 문명 V 클리어.",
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
    summary: "특수지구(디스트릭트) 배치와 유레카 시스템으로 도시 설계의 재미를 극대화한 문명 VI 클리어.",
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
    summary: "나루호도 류이치의 법정 3부작 전편 클리어. 절체절명의 위기를 뒤집는 '이의 있음!'의 쾌감.",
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
    summary: "오도로키 호스케의 성장과 나루호도 법률사무소의 새로운 법정 서사 3부작 전편 클리어.",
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
    summary: "1419년부터 1820년까지 근세 세계사를 무대로 외교와 식민 개척을 펼친 초기 패러독스 대전략 명작.",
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
    summary: "전 세계 수백 개 국가로 대항해시대부터 나폴레옹 시대까지 역사를 새로 쓰는 대전략의 결정판.",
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
    summary: "산업혁명과 제국주의 시대, 인구(POP)와 경제·정치를 세밀하게 다룬 초대 빅토리아.",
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
    summary: "세계 시장, 세력권, 산업화의 치열한 경쟁을 깊이 있게 구현한 빅토리아 시리즈의 인기작.",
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
    summary: "전면 개편된 경제·무역·정치 시스템으로 사회를 설계하는 최신 빅토리아 시리즈.",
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
    summary: "제2차 세계대전의 전선과 생산, 중점 트리를 지휘하는 현대 대전략 시뮬레이션의 대표작.",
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
    summary: "아이소메트릭 쿼터뷰와 지하철·수도관 시스템으로 도시 건설 장르의 기틀을 세운 고전.",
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
    summary: "재즈 선율과 세밀한 도심 그래픽, 이웃 도시 거래 시스템으로 사랑받은 심시티 대표작.",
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
    summary: "자유로운 도로 설계와 교통 흐름 관리로 현대 도시 건설 시뮬레이션의 왕좌를 이어받은 작품.",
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
    summary: "가상 인물의 일상과 집 짓기를 처음 선보이며 전 세계를 사로잡은 인생 시뮬레이션의 시초.",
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
    summary: "3D 그래픽 전환과 세대 계승, 유전·열망 시스템을 도입한 심즈 시리즈의 황금기.",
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
    summary: "로딩 없는 오픈 월드 마을과 특성·스타일 도구로 무한한 자유도를 구현한 작품.",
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
    summary: "감정 시스템과 직관적인 건축·심 만들기 기능으로 오랜 기간 즐긴 최신 심즈.",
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
    summary: "휴먼과 오크의 해전·공중전까지 아우르며 블리자드 RTS의 황금기를 연 고전 명작 클리어.",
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
    summary: "연합군과 소련군의 대체역사 전쟁, 실사 컷신과 'Hell March'가 강렬했던 RTS 명작 클리어.",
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
    summary: "임진왜란을 배경으로 조선·일본·명 3국의 전투를 다룬 국산 실시간 전략 게임의 대표작 클리어.",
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
    summary: "테란·저그·프로토스 3종족의 완벽한 비대칭 밸런스와 영웅 서사를 모두 정복한 불후의 명작.",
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
    summary: "유쾌하면서도 박진감 넘치는 병기들과 빠른 템포의 전투로 2000년대 초반을 수놓은 RTS 클리어.",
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
    summary: "커리어 모드와 방대한 라이선스로 오랜 세월 함께한 축구 게임의 양대 산맥.",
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
    summary: "마스터 리그와 쫀득한 조작감으로 친구들과 밤새워 즐겼던 추억의 축구 게임 시리즈.",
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
    summary: "적의 시야각을 피해 정교한 잠입·암살 퍼즐을 풀어내던 실시간 전술(RTT)의 전설 클리어.",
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
    summary: "회전 가능한 실내외 3D 배경과 대폭 확장된 액션으로 시리즈 최고 명작으로 꼽히는 2편 클리어.",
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
    summary: "스탈린그라드·노르망디·베를린을 잇는 긴박한 전장 임무를 완수한 3편 클리어.",
    tags: ["실시간 전술", "잠입", "파이로 스튜디오"]
  }
];
