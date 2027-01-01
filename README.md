# Reforming 출판사 홈페이지

영어 판본을 현대 한국어로 옮긴 개혁주의 요리문답과 청교도 고전을 **소개하는** 정적 웹사이트입니다.
출판사 소개, 도서 안내(카탈로그·무료 미리보기), 자료실, 신간 소식, 문의를 담습니다.
**가격·결제·회원가입 기능은 없습니다.** 책은 출간되면 주요 서점을 통해 만나보시게 됩니다.

HTML·CSS·자바스크립트만으로 돌아가서 GitHub Pages, Netlify, Cloudflare Pages 어디에나 **무료로**, **HTTPS 주소로** 올릴 수 있습니다.

- **도서 안내**: 분류(전체·요리문답·청교도 고전·출간 예정)와 검색, 책마다 판형(EPUB 또는 PDF)과 상태(출간 예정·번역 중), 책 소개·목차·무료 미리보기
- **자료실**: 판본 대조 보고서·정오표·번역 노트·참고 자료를 분류별로 보고 웹에서 보거나 내려받기 — 자료 목록은 `resources/index.json` 한 파일에서 고칩니다 (아래 `resources/README.md`)
- **신간 소식 · 공지**
- **문의**: `reformingforb@gmail.com` — 메일 쓰기, 주소 복사, 저작권·인용 안내
- 추적 도구·쿠키·광고·외부 글꼴·외부 스크립트: **하나도 없음**
- 모든 내용은 **`js/catalog-data.js` 한 파일**에서 고칩니다. (HTML·CSS는 건드리지 않으셔도 됩니다)

---

## 1. 파일 구성

```
index.html                홈페이지 본문 (그대로 두세요)
404.html                  없는 주소로 들어왔을 때 보이는 페이지
css/style.css             디자인 (색·글꼴은 맨 위 :root 에 모여 있음)
js/catalog-data.js        ★ 내용 전부 — 출판사 정보 / 분류 / 책 / 소식
js/app.js                 화면 동작 (그대로 두세요)
assets/favicon.svg        탭에 보이는 작은 아이콘
assets/logo-black.png     ★ 공식 로고(검정) — 밝은 배경. 헤더에 쓰입니다 (높이 22px, 모바일 18px)
assets/logo-white.png     ★ 공식 로고(흰색) — 어두운 배경. 푸터에 쓰입니다 (높이 22px)
assets/logo-gray.png      공식 로고(회색) — 보조용(지금은 쓰지 않음)
css/resources.css         자료실 전용 스타일 (자료 카드·상세 페이지)
resources/index.html      자료실 목록 페이지
resources/index.json      ★ 자료실 목록 내용 — 자료 추가·편집은 이 파일에서
resources/resources.js    자료실 목록·분류 필터 동작
resources/files/          자료실 내려받기 파일
resources/README.md       자료실에 새 자료 올리는 방법 (3단계)
.nojekyll                 GitHub Pages 가 폴더를 그대로 올리도록 하는 빈 파일
README.md                 이 파일
```

> 파일 이름과 폴더 위치를 바꾸면 페이지가 깨집니다. 그대로 두고 내용만 고쳐 주세요.

---

## 2. 배포 — GitHub Pages

1. 저장소: `https://github.com/reformingforb/reformingforb.github.io` (**Public**)
2. 이 폴더의 파일을 저장소 `main` 브랜치에 올립니다.
   ```bash
   cd reforming-website
   git add -A
   git commit -m "홈페이지 문구·도서 목록 정리"
   git push origin main
   ```
3. 저장소 → **Settings → Pages** → Source: `Deploy from a branch` → Branch: `main` / `/ (root)` → Save.
4. 1~2분 뒤 `https://reformingforb.github.io/` 로 열립니다. **HTTPS는 자동**입니다.

### Netlify · Cloudflare Pages (비공개 저장소로 두고 싶을 때)

- **Netlify**: app.netlify.com → Add new site → Import an existing project → 저장소 선택 → Build command 비움 / Publish directory `/` → Deploy.
- **Cloudflare Pages**: dash.cloudflare.com → Workers & Pages → Create → Pages → Connect to Git → 같은 설정.
- 두 곳 모두 폴더를 **끌어다 놓는 것만으로** 배포되는 화면(Netlify Drop)도 있습니다. 빌드 설정이 필요 없습니다.

### 내 도메인 붙이기 (나중에)

`reforming.co.kr` 같은 도메인을 사서 Custom domain 에 넣으면 HTTPS 인증서가 자동으로 발급됩니다.

---

## 3. 내용 고치기 — `js/catalog-data.js` 한 파일

### 3-1. 출판사 정보

```js
site: {
  name: "Reforming",
  taglineShort: "개혁주의 고전 · 요리문답",
  philosophy: "저작권이 만료된 …",          // 히어로의 소개 문장
  statusNote: "설립 준비 중 — …",           // 히어로 아래 작은 문장
  email: "reformingforb@gmail.com",        // 문의·오탈자 제보가 모두 이 주소로 옵니다
  demoBanner: true                         // 위쪽 안내 띠를 감추려면 false
}
```

> `email` 에 `@` 가 들어간 진짜 주소를 넣으면 '메일 쓰기'와 푸터의 주소가 그 주소로 연결됩니다.

### 3-2. 책 한 권 추가하기

`books: [ ... ]` 안에 아래 한 덩어리를 복사해 넣고 값만 바꾸면 카드·상세 화면·미리보기가 자동으로 생깁니다.

```js
{
  id: "wsc-korean-2027",                 // 겹치지 않는 영문 이름
  title: "웨스트민스터 소요리문답",
  subtitle: "1647년 원문 · 문답별 해설",
  author: "웨스트민스터 총회",
  authorEn: "Westminster Assembly",
  originalTitle: "The Shorter Catechism",
  year: "1647",
  originalLang: "영어",
  category: "catechism",                 // catechism(요리문답) / puritan(청교도 고전)
  status: "upcoming",                    // upcoming(출간 예정) / editing(교정·편집 중) / translating(번역 중)
  formats: ["EPUB"],                     // 책마다 "EPUB" 또는 "PDF" 하나만 (둘 다 넣지 않습니다)
  pages: "약 320쪽",
  theme: "forest",                       // 표지 색: navy / forest / burgundy / ink / slate
  pattern: "rule",                       // 표지 무늬: frame / rule / arch
  summary: "한 줄 소개",
  description: "책 소개 문단",
  toc: ["옮긴이의 말", "제1장 …"],        // 목차
  stores: { kyobo: "", yes24: "", aladin: "", milli: "" },  // 서점 링크가 생기면 주소를 넣습니다
  sample: [                              // 무료 미리보기 (없애려면 이 줄을 지우세요)
    { type: "h", text: "소제목" },
    { type: "p", text: "본문 문단" },
    { type: "note", text: "안내 문장" }
  ]
}
```

- `stores` 가 모두 비어 있으면 상세 화면에 "출간되면 주요 서점을 통해 만나보실 수 있습니다" 안내가 나옵니다.
  서점 주소를 하나라도 넣으면 그 서점 링크가 나옵니다.
- `sample` 의 `type` 은 `h`(소제목), `p`(문단), `q`(질문), `a`(답), `note`(작은 안내) 가운데 고르면 됩니다.
- 가격·결제·구매 링크 항목은 **일부러 두지 않았습니다.** 홈페이지는 소개와 문의용입니다.

### 3-3. 소식

```js
notices: [
  { date: "2026-12-14", title: "제목", body: "내용" }
]
```
`date` 는 `YYYY-MM-DD` 형식입니다. 최근 날짜가 위에 옵니다.

### 3-4. 자료실에 새 자료 올리기

1. `resources/files/` 에 파일을 올립니다.
2. `resources/index.json` 의 `items` 배열에 항목을 하나 더합니다.
3. 저장(Commit)하면 1~2분 뒤 자료실에 나타납니다.

자세한 항목 예시는 `resources/README.md` 를 보세요.

### 3-5. 분류 버튼

`filters` 배열에서 이름을 바꾸거나 줄일 수 있습니다. `id` 는 `all`, `upcoming`, 또는 책의 `category` 값과 맞춰야 합니다.

---

## 4. 고친 뒤에 꼭 하기 — 캐시 올리기

브라우저가 예전 파일을 기억하므로, 파일을 고친 뒤에는 `index.html` 과 `404.html` 안의 `?v=` 날짜를 올려 주세요.

```html
<link rel="stylesheet" href="./css/style.css?v=20261215c">
<script src="./js/catalog-data.js?v=20261215c"></script>
<script src="./js/app.js?v=20261215c"></script>
```

숫자나 글자를 바꾸기만 하면 됩니다. (예: `20261214f` → `20261215a`)

---

## 5. 확인한 것

- 데스크톱 1280px·모바일 375px 화면에서 콘솔 오류 0건, 가로 넘침 0건
- 로그인·회원·서재·구매·가격·뷰어·통신판매업 관련 문구가 남아 있지 않음
- 상대 경로만 사용 (`./`) — 사이트 루트(`https://reformingforb.github.io/`)에서 동작

---

## 6. 자주 묻는 것

**책 표지 사진을 넣을 수 있나요?**
지금은 CSS로 만든 표지(색 + 무늬 + 제목)를 씁니다. 실제 표지 이미지를 쓰려면 `assets/` 에 넣고 `js/app.js` 의 `buildCover` 를 바꾸면 됩니다.

**홈페이지에서 책을 팔 수는 없나요?**
지금 구성은 소개·문의용입니다. 판매를 붙이려면 외부 판매 페이지(스마트스토어·리틀리 등) 주소를 책마다 연결하는 방식이 가장 간단합니다.

**개인정보를 받나요?**
홈페이지는 쿠키도, 접속 기록도, 입력 폼도 쓰지 않습니다. 문의 메일을 보내실 때 적어 주신 주소와 내용만 문의 응대에 씁니다.
