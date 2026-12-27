/**
 * 世譜記 · 대를 이어 내려온 계보 — 가계도 데이터 파일 (예시)
 *
 * - 공개 저장소이므로 가족 실명·생년월일·민감정보는 넣지 않고
 *   호칭/관계나 호(號), 본관, 세대 정보 중심으로 기록하는 것을 권장합니다.
 * - generation: 세대 구분 (필터 및 계보 트리 정렬에 사용됩니다)
 * - branch: 계통 (예: 본가, 외가, 본인/직계 등)
 * - parentIds: 상위 세대 id 배열 (가계도 트리 연결선 표시에 사용됩니다)
 */

const FAMILY_CONFIG = {
  title: "世譜記 · 대를 이어 내려온 계보",
  subtitle: "선조로부터 나에게로 이어진 뿌리와 혈연의 기록 (예시)"
};

const FAMILY_DATA = [
  {
    id: 1,
    generation: "1대 · 조부모",
    genOrder: 1,
    branch: "본가",
    relation: "조부",
    name: "조부 (예시)",
    years: "—",
    origin: "본관 / 고향 입력",
    summary: "가문의 뿌리가 시작된 조부 세대. 원하시는 범위(호칭, 본관, 고향, 기억 등)로 자유롭게 수정해 주세요.",
    tags: ["본가", "1대"],
    parentIds: []
  },
  {
    id: 2,
    generation: "1대 · 조부모",
    genOrder: 1,
    branch: "본가",
    relation: "조모",
    name: "조모 (예시)",
    years: "—",
    origin: "본관 / 고향 입력",
    summary: "조부와 함께 가정을 일구신 조모 세대.",
    tags: ["본가", "1대"],
    parentIds: []
  },
  {
    id: 3,
    generation: "1대 · 조부모",
    genOrder: 1,
    branch: "외가",
    relation: "외조부",
    name: "외조부 (예시)",
    years: "—",
    origin: "본관 / 고향 입력",
    summary: "외가의 뿌리가 된 외조부 세대.",
    tags: ["외가", "1대"],
    parentIds: []
  },
  {
    id: 4,
    generation: "1대 · 조부모",
    genOrder: 1,
    branch: "외가",
    relation: "외조모",
    name: "외조모 (예시)",
    years: "—",
    origin: "본관 / 고향 입력",
    summary: "외조부와 함께 외가를 일구신 외조모 세대.",
    tags: ["외가", "1대"],
    parentIds: []
  },
  {
    id: 5,
    generation: "2대 · 부모",
    genOrder: 2,
    branch: "본가",
    relation: "부",
    name: "아버지 (예시)",
    years: "—",
    origin: "",
    summary: "조부모 세대로부터 이어진 아버지.",
    tags: ["본가", "2대"],
    parentIds: [1, 2]
  },
  {
    id: 6,
    generation: "2대 · 부모",
    genOrder: 2,
    branch: "외가",
    relation: "모",
    name: "어머니 (예시)",
    years: "—",
    origin: "",
    summary: "외조부모 세대로부터 이어진 어머니.",
    tags: ["외가", "2대"],
    parentIds: [3, 4]
  },
  {
    id: 7,
    generation: "3대 · 본인",
    genOrder: 3,
    branch: "직계",
    relation: "본인",
    name: "靑雲 (김민성)",
    years: "1985.03.02 ~",
    origin: "서울 도봉구 도봉동 출생",
    summary: "부모님으로부터 이어져 靑雲浮生記를 기록하는 당사자.",
    tags: ["본인", "3대"],
    isSelf: true,
    parentIds: [5, 6]
  }
];
