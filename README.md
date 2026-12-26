# 靑雲浮生記 (청운부생기) — Personal Life Archive

**靑雲(김민성, 1985.03.02~)** 의 삶과 발자취를 기록하는 정적 웹 아카이브입니다.

- **웹사이트 (GitHub Pages):** https://justiniankim.github.io/Footprint/
- **저장소:** `https://github.com/JustinianKim/Footprint` (`main` 브랜치 자동 배포)

---

## 1. 페이지 및 파일 구성

| 메뉴 | 페이지 | 데이터 파일 | 설명 |
| --- | --- | --- | --- |
| **메인 홈** | [`index.html`](./index.html) | `home.css` | 4개 카테고리 메뉴 및 전체 요약 통계 |
| **桑梓記 · 머물렀던 자리들** | [`moves.html`](./moves.html) | [`data.js`](./data.js), `app.js` | 거주 이전 타임라인 + 지도 (실제 이사 26곳) |
| **浪遊記 · 바다 건너 닿은 곳** | [`travel.html`](./travel.html) | [`travel-data.js`](./travel-data.js), `travel-app.js` | 해외 여행 타임라인 + 세계 지도 (현재 예시 데이터) |
| **問字記 · 익혀온 말과 글** | [`languages.html`](./languages.html) | [`languages-data.js`](./languages-data.js) | 언어 학습·자격증 기록 (현재 예시 데이터) |
| **破關記 · 끝을 본 이야기들** | [`games.html`](./games.html) | [`games-data.js`](./games-data.js) | 게임 클리어·플레이 기록 (현재 예시 데이터) |

---

## 2. 데이터 수정 및 관리 원칙

다른 PC나 새 대화에서 작업을 이어갈 때 아래 규칙을 유지해 주세요.

1. **개인정보 보호 (Public 저장소):**
   - 거주지 주소는 **도로명/지번·아파트 단지명·동(棟) 번호까지만** 표기하고, **호수(예: 1803호)·주민등록번호·군번·가족 성명** 등 민감 정보는 절대 넣지 않습니다.
2. **거주 이전 집계 기준 (`data.js`):**
   - 실제 거주지 이동(`출생등록`, `전입`)만 항목으로 등록합니다.
   - `행정구역변경`, `도로명주소 전환`, `구획정리`, `통반변경`, `명칭변경`, `세대주변경` 등 실제 이사가 아닌 행정 변동은 별도 항목으로 세지 않고 해당 시기 `summary`에만 참고로 적습니다.
3. **지도 타일 및 좌표 (`app.js`, `travel-app.js`):**
   - Leaflet 기반이며, **OpenStreetMap**을 기본으로 사용하고 타일 로딩 오류 시 **Esri 지도**로 자동 전환(폴백)됩니다.
   - 지도 핀 위치는 주소 텍스트가 아니라 각 항목의 `lat`, `lng`(WGS84 위도·경도) 좌표를 직접 사용합니다.
4. **캐시 무효화:**
   - GitHub Pages 정적 파일 캐시 때문에 수정이 바로 보이지 않을 수 있으므로, `.js`나 `.css`를 수정할 때는 연결된 HTML 파일의 `?v=숫자` 쿼리를 함께 올려줍니다.

---

## 3. 배포 방법

이 폴더에서 수정 후 `main` 브랜치로 푸시하면 GitHub Pages가 1~2분 내에 자동 갱신됩니다.

```bash
git add .
git commit -m "Update archive data"
git push
```
