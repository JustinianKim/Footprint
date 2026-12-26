# 나의 이사 발자취 (Footprint)

태어나서 지금까지 살았던 집과 이동 경로를 **타임라인 + 지도**로 한눈에 볼 수 있는 정적 웹페이지입니다.

## 1. 내 기록으로 수정하기

[`data.js`](./data.js) 파일을 열어서 아래 항목을 본인의 기록에 맞게 수정하세요.

- `PROFILE_CONFIG`: 페이지 제목, 부제목, 작성자 이름
- `MOVES_DATA`: 이사 기록 목록 (시간순)
  - `title`: 카드 제목 (예: `"첫 번째 집 — 서울 마포구"`)
  - `region`: 시/구/동 단위 지역명 (**개인정보 보호를 위해 상세 주소·호수는 적지 않는 것을 권장합니다**)
  - `period`, `years`: 거주 기간 및 햇수
  - `lat`, `lng`: 위도, 경도 (구글 지도/카카오맵에서 원하는 동네 위치를 우클릭하면 복사 가능)
  - `summary`, `highlights`: 기억에 남는 일이나 키워드
  - `image`: 사진 파일 경로 (선택사항, 예: `"images/house1.jpg"`)

> 수정한 뒤 [`index.html`](./index.html)을 브라우저로 바로 열면 별도 서버 없이도 결과를 확인할 수 있습니다.

## 2. GitHub에 올리고 무료 웹사이트로 공개하기 (GitHub Pages)

1. [GitHub](https://github.com)에서 새 저장소(Repository)를 만듭니다. (예: `footprint`, **Public** 선택)
2. 이 폴더에서 아래 명령어를 순서대로 실행하거나, GitHub 웹에서 파일(`index.html`, `styles.css`, `app.js`, `data.js`, `README.md`)을 직접 업로드합니다.

```bash
git init
git add .
git commit -m "Add moving history webpage"
git branch -M main
git remote add origin https://github.com/<본인아이디>/<저장소이름>.git
git push -u origin main
```

3. GitHub 저장소 페이지에서 **Settings** → **Pages**로 이동합니다.
4. **Build and deployment**의 Source를 `Deploy from a branch`로 두고, Branch를 `main` / `(root)`로 선택한 뒤 **Save**를 누릅니다.
5. 1~2분 후 상단에 표시되는 `https://<본인아이디>.github.io/<저장소이름>/` 주소로 접속할 수 있습니다.
