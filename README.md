# Reforming 출판사 홈페이지

영어 판본을 현대어 한국어로 옮긴 전자책(EPUB 또는 PDF)을 소개하고 **홈페이지에서 바로 팔 수 있는** 정적 웹사이트입니다.
전자책은 파일로 넘기지 않고 **Reforming 전용 뷰어**에서 열람하며, 그 뷰어(윈도우 PC·안드로이드)도 이 홈페이지에서 바로 내려받습니다.
HTML·CSS·자바스크립트만으로 돌아가서 GitHub Pages, Netlify, Cloudflare Pages 어디에나 **무료로**, **HTTPS 주소로** 올릴 수 있습니다.

- **전자책 서점**: 책 목록·검색·분류, 책마다 EPUB/PDF 판형 표시, 가격, 무료 미리보기, 판매 페이지로 이어지는 구매 단추
- **구매·이용 안내**, **전용 뷰어 다운로드(PC·APK)**, **이용약관·환불·개인정보 처리방침** 초안
- **로그인 · 내 서재 (Supabase 무료 플랜)**: 가입한 독자가 구입한 책을 모아 보고 다시 내려받기 — **주소·키 입력 완료**, `supabase_schema.sql` 실행만 남았습니다
- 추적 도구·쿠키·광고·외부 글꼴: **하나도 없음**
- 결제: 스마트스토어·Gumroad·Littly 같은 **바깥 판매 페이지로 연결**하는 방식 (카드 정보를 홈페이지가 받지 않습니다)
- 모든 내용은 **`js/catalog-data.js` 한 파일**에서 고칩니다. (HTML·CSS는 건드리지 않으셔도 됩니다)

---

## 1. 파일 구성

```
index.html                홈페이지 본문 (그대로 두세요)
404.html                  없는 주소로 들어왔을 때 보이는 페이지
downloads/
  ReformingViewer_PC.zip  ★ 윈도우 PC용 전용 뷰어 (압축을 풀고 실행하기.bat)
  ReformingViewer.apk     ★ 안드로이드 폰용 전용 뷰어 (폰에서 바로 설치)
  viewer-version.json     뷰어 버전 정보 (자동 업데이트 확인용)
css/style.css             디자인 (색·글꼴은 맨 위 :root 에 모여 있음)
js/catalog-data.js        ★ 내용 전부 — 출판사 정보 / 전용 뷰어 / 책 / 가격 / 소식
js/supabase-config.js     ★ Supabase 주소와 publishable 키 (이미 입력됨)
js/app.js                 화면 동작 (그대로 두세요)
js/auth.js                로그인·내 서재 동작 (그대로 두세요)
js/vendor/
  supabase-2.120.0.js     Supabase 공식 JS (직접 넣어 둔 파일, 버전 고정)
supabase_schema.sql       ★ Supabase 표·RLS 정책 (SQL Editor 에 붙여 실행)
assets/favicon.svg        탭에 보이는 작은 아이콘
assets/logo-black.png     ★ 공식 로고(검정) — 밝은 배경. 헤더에 쓰입니다
assets/logo-white.png     ★ 공식 로고(흰색) — 어두운 배경. 푸터에 쓰입니다
assets/logo-gray.png      공식 로고(회색) — 보조용(지금은 쓰지 않음)
README.md                 이 파일
```

> 파일 이름과 폴더 위치를 바꾸면 페이지가 깨집니다. 그대로 두고 내용만 고쳐 주세요.
> `js/vendor/supabase-2.120.0.js` 는 supabase-js **2.120.0** 공식 배포본(UMD)입니다.
> SHA-256: `41d8bb734a812c41b876a55beb410fe817b5f3910effa2c0cae5199efdd1e474`
> (CDN을 쓰지 않고 파일로 넣어 두었기 때문에, 사이트는 외부 서버를 부르지 않습니다.)

---

## 2. 3분 배포 — GitHub Pages (가장 간단)

1. GitHub에서 **New repository** → 이름 예: `homepage` → **Public** 선택 → Create.
   (무료 계정은 Pages를 공개 저장소에서만 쓸 수 있습니다. 코드가 공개되어도 개인정보와 비밀 키는 들어 있지 않습니다.)
2. 이 폴더 안의 파일들을 저장소에 올립니다.
   - 웹에서: **Add file → Upload files** → `index.html`, `404.html`, `css`, `js`, `assets`, `supabase_schema.sql`, `README.md` 를 끌어다 놓고 Commit.
   - 명령으로:
     ```bash
     cd reforming-website
     git init -b main
     git add .
     git commit -m "Reforming 홈페이지"
     git remote add origin https://github.com/reforming0191-code/homepage.git
     git push -u origin main
     ```
3. 저장소 → **Settings → Pages** → Source: `Deploy from a branch` → Branch: `main` / `/ (root)` → Save.
4. 1~2분 뒤 `https://reforming0191-code.github.io/homepage/` 로 열립니다. **HTTPS는 자동**입니다.

### Netlify · Cloudflare Pages (비공개 저장소로 두고 싶을 때)

- **Netlify**: app.netlify.com → Add new site → Import an existing project → 저장소 선택 → Build command 비움 / Publish directory `/` → Deploy. 주소는 `https://원하는이름.netlify.app`.
- **Cloudflare Pages**: dash.cloudflare.com → Workers & Pages → Create → Pages → Connect to Git → 같은 설정. 주소는 `https://원하는이름.pages.dev`.
- 두 곳 모두 폴더를 **끌어다 놓는 것만으로** 배포되는 화면(Netlify Drop)도 있습니다. 빌드 설정이 필요 없습니다.

### 내 도메인 붙이기 (나중에)

`reforming.co.kr` 같은 도메인을 사서 Custom domain 에 넣으면 HTTPS 인증서가 자동으로 발급됩니다.

---

## 3. 내용 고치기 — `js/catalog-data.js` 한 파일

### 3-1. 출판사 정보

```js
site: {
  name: "Reforming",                       // 로고와 푸터에 나오는 이름
  taglineShort: "개혁주의 고전 · 교리문답",
  philosophy: "저작권이 만료된 …",           // 히어로의 소개 문장
  statusNote: "설립 준비 중 — …",
  email: "reformingforb@gmail.com",        // 문의·환불·오탈자 제보가 모두 이 주소로 옵니다
  bizOwner: "[대표자명]",
  bizRegNo: "[사업자등록번호(미정)]",
  bizMailNo: "[통신판매업신고번호(미정)]",
  bizAddr: "[사업장 주소(미정)]",            // ★ 집 주소는 절대 넣지 마세요
  demoBanner: true                         // 공개할 때 false 로 바꾸면 위쪽 '초안' 띠가 사라집니다
}
```

> `email` 에 `@` 가 들어간 진짜 주소를 넣으면 '메일 쓰기'와 '출간 알림 신청'이 그 주소로 연결됩니다.

### 3-2. 책 한 권 추가하기

`books: [ ... ]` 안에 아래 한 덩어리를 복사해 넣고 값만 바꾸면 카드·상세 화면·미리보기·구매 단추가 자동으로 생깁니다.

```js
{
  id: "wsc-korean-2027",                 // 겹치지 않는 영문 이름. Supabase books.slug 와 같게!
  title: "웨스트민스터 소요리문답",
  subtitle: "1647년 원문 · 문답별 해설",
  author: "웨스트민스터 총회",
  authorEn: "Westminster Assembly",
  originalTitle: "The Shorter Catechism",
  year: "1647",
  originalLang: "영어",
  category: "catechism",                 // catechism(교리문답) / puritan(청교도 고전) / workbook(교재)
  status: "on-sale",                     // on-sale / upcoming / editing / translating
  formats: ["EPUB"],                     // 책마다 "EPUB" 또는 "PDF" 하나만 (둘 다 넣지 않습니다)
  price: 14900,                          // 숫자만. 화면에는 14,900원
  priceNote: "전용 뷰어 열람",
  pages: "약 320쪽",
  theme: "forest",                       // 표지 색: navy / forest / burgundy / ink / slate
  pattern: "rule",                       // 표지 무늬: frame / rule / arch
  summary: "한 줄 소개",
  description: "상세 화면의 책 소개 (두세 문단)",
  toc: ["머리말", "제1부 …", "부록 — 1647년 원문"],
  buyUrl: "https://smartstore.naver.com/...",   // ★ 판매 페이지 주소
  stores: { kyobo: "", yes24: "", aladin: "", milli: "" },
  sample: [
    { type: "h",    text: "일러두기" },
    { type: "p",    text: "본문 문단" },
    { type: "q",    text: "제1문. 질문" },
    { type: "a",    text: "답" },
    { type: "note", text: "미리보기는 여기까지입니다." }
  ]
}
```

- `sample` 을 지우면 '무료 미리보기' 단추가 사라집니다. `type` 은 `h`, `p`, `q`, `a`, `note` 다섯 가지.
- `formats` 는 카드와 상세 화면의 '판형'에 그대로 나옵니다. EPUB은 글자 크기를 바꾸는 책, PDF는 조판을 그대로 두어야 하는 책에 쓰세요.
- 번역 소개 문구는 "영어 판본을 현대어 한국어로 옮긴다"까지만 씁니다. 원어 사본을 그대로 옮긴다는 식의 표현이나, 모든 판본을 문장마다 나란히 대조한다는 약속은 쓰지 마세요.
- 책을 지우려면 그 `{ ... },` 덩어리를 통째로 지우면 됩니다.

### 3-3. 소식 추가

```js
{ date: "2027-01-10", title: "하이델베르크 교리문답 출간", isSample: false, body: "본문 내용" }
```

`isSample: true` 는 제목 옆에 `샘플` 표시를 붙입니다.

### 3-4. 전용 뷰어 버전 올리기 (업데이트)

새 뷰어를 만들었을 때는 **파일과 숫자만 바꾸면** 홈페이지에 곧바로 반영됩니다.

1. `downloads/ReformingViewer_PC.zip`, `downloads/ReformingViewer.apk` 를 새 파일로 바꿉니다.
2. `js/catalog-data.js` 의 `viewer` 를 고칩니다.
   ```js
   viewer: {
     version: "v1.0.1",              // 화면에 '최신 버전'으로 표시
     updatedAt: "2026-12-20",        // '업데이트' 날짜
     pcUrl: "./downloads/ReformingViewer_PC.zip",
     apkUrl: "./downloads/ReformingViewer.apk",
     pcSize: "약 10.6MB",
     apkSize: "약 10.6MB",
     changelog: "v1.0.1 (2026-12-20) — 무엇이 바뀌었는지 한 줄로 적습니다."
   }
   ```
3. `downloads/viewer-version.json` 의 `version`·`updatedAt`·`notes` 도 같은 값으로 맞춥니다.
   (나중에 PC 뷰어에 `업데이트.bat` 같은 자동 확인 기능을 붙일 때 이 파일을 읽습니다.)
4. 커밋·푸시하면 1~2분 뒤 사이트에 새 버전·변경 내역이 보입니다.

> 안드로이드 APK는 같은 서명 키로 계속 빌드해야 덮어쓰기 설치가 됩니다. PC 뷰어는 사용자 자료를
> `data/`·`user_fonts/` 에 두므로 새 zip으로 바꿔도 내 서재·책갈피·메모·추가 글꼴이 그대로 남습니다.

---

## 4. 판매 시작하기 (가장 중요한 3줄)

1. 판매할 곳을 하나 정합니다 — **네이버 스마트스토어**, **Gumroad**, **Littly**, **Lemon Squeezy**, **토스/포트원 결제 링크** 등.
   정적 홈페이지에는 카드 결제 기능이 없으므로, 결제는 그 판매 페이지가 담당하고 홈페이지는 **연결만** 합니다.
2. 그 책의 `status` 를 `"on-sale"` 로, `buyUrl` 에 판매 페이지 주소를 넣습니다.
   ```js
   status: "on-sale",
   buyUrl: "https://smartstore.naver.com/reforming/products/1234567890",
   ```
3. 저장하고 다시 올리면 카드와 상세 화면에 **`전자책 구매하기`** 단추가 나타납니다(새 탭).

서점에도 함께 내실 때는 `stores` 의 각 칸에 교보문고·예스24·알라딘·밀리의 서재 주소를 넣으세요. 비워 두면 `출간 후 연결` 로 표시됩니다.

---

## 5. Supabase 연결 — 로그인과 내 서재 (무료)

로그인과 '내 서재'는 **Supabase 무료 플랜**으로 돌아갑니다. 서버를 따로 만들 필요가 없고, 카드 등록도 필요 없습니다.

**지금 상태: 주소와 키는 이미 넣어 두었습니다.**

```js
url:  "https://dllugyseyfstrwvtzcjp.supabase.co"
key:  "sb_publishable_…"   (publishable 키 — 공개되어도 되는 키입니다)
```

### ★ 남은 일은 딱 하나 — SQL 한 번 실행

1. Supabase 대시보드(https://supabase.com/dashboard) → 해당 프로젝트 → 왼쪽 **SQL Editor** → **New query**.
2. 이 폴더의 **`supabase_schema.sql`** 내용을 통째로 복사해 붙여 넣고 **RUN**.
3. 왼쪽 **Table Editor** 에 `books`, `orders`, `user_library` 세 표가 보이면 끝입니다.

> 지금 홈페이지에서 로그인을 눌러도 서재가 비어 있거나 ‘서재를 불러오지 못했습니다’가 나올 수 있습니다. **표가 아직 없어서** 그렇습니다(Supabase가 `PGRST205: Could not find the table` 이라고 답합니다). 위 SQL을 한 번 실행하면 바로 켜집니다.

### 그 다음 (배포 후 한 번)
**Authentication → URL Configuration** 에서
- **Site URL**: 배포한 주소 (예: `https://reforming0191-code.github.io/homepage/`)
- **Redirect URLs**: 같은 주소 한 줄 추가

이걸 비워 두면 가입 확인 메일의 링크가 `localhost` 로 갑니다. `localhost:8000` 에서도 테스트하실 거라면 `http://localhost:8000/**` 도 함께 넣어 주세요.

**Authentication → Providers → Email** 의 *Confirm email* 이 켜져 있으면 가입 후 메일의 링크를 눌러야 로그인됩니다(그게 안전합니다).

### 확인
배포한 주소에서 오른쪽 위 **로그인** → **회원가입** → 메일 확인 → 로그인 → **내 서재**.
서재가 비어 있다고 나오면 정상입니다(아직 산 책이 없으니까요).

### 키에 대하여
| 키 | 어디에 | 공개해도 되나 |
| --- | --- | --- |
| `sb_publishable_…` (publishable) | `js/supabase-config.js` | **됩니다.** 원래 브라우저에 넣는 키입니다. 실제 보호는 RLS 정책 |
| `sb_secret_…` / `service_role` | Edge Function 환경 변수, SQL Editor | **절대 안 됩니다.** 이 키가 있으면 RLS 를 통과해 모든 데이터를 읽고 쓸 수 있습니다 |

### 테스트와 실제 판매는 다릅니다 (RLS)

| | 테스트할 때 | 실제 판매할 때 |
| --- | --- | --- |
| 서재에 책 넣기 | Supabase **SQL Editor** 에서 직접 INSERT (아래 예시) | **결제 웹훅 / Edge Function** 이 service_role 로 INSERT |
| 브라우저에서 넣기 | **안 됩니다** (일부러 막아 둠) | **안 됩니다** (같은 이유) |
| 이유 | 로그인한 사람이 스스로 '구매 완료'를 만들 수 있으면 서재가 의미가 없습니다 | 같은 이유 |

테스트용 INSERT 는 `supabase_schema.sql` 맨 아래 9번 블록에 주석으로 들어 있습니다.
`Authentication → Users` 에서 내 계정 id 를 복사해 `<USER_UUID>` 자리에 넣고 실행하세요.

실제 판매에서는:
1. 판매처(스마트스토어·Gumroad 등)의 **결제 완료 웹훅**을 받습니다.
2. **Edge Function** 하나를 만들어, 서명을 검증한 뒤 service_role 키로 `orders`(status='paid')와 `user_library` 에 기록합니다.
   (service_role 키는 Edge Function 환경 변수에만 둡니다.)
3. 전자책은 홈페이지가 파일로 내려주지 않습니다. 결제가 확인되면 `user_library` 에 **열람 권한 한 줄**만 넣고,
   독자는 전용 뷰어에서 그 책을 엽니다. (서재 화면에는 '전용 뷰어에서 열람' 단추가 나옵니다.)

이 단계까지 가면 "결제하면 자동으로 서재에 들어오는" 구조가 완성됩니다. 웹훅·Edge Function 작성이 필요하면 요청해 주세요.

---

## 6. 보안 정리

- **키**: 홈페이지에는 publishable 키(`sb_publishable_…`)만 있습니다. secret·service_role 키는 SQL·서버에만. (`js/` 폴더 전체에서 `sb_secret`·`service_role` 글자가 나오면 잘못된 것입니다.)
- **RLS**: `books` 는 공개 읽기, `orders`·`user_library` 는 `auth.uid() = user_id` 인 행만 읽기. **쓰기 정책은 아예 없음** → 브라우저에서 INSERT/UPDATE/DELETE 불가.
- **권한**: `revoke all` 후 `grant select` 만 주었습니다. 새 표에도 기본 쓰기 권한이 붙지 않게 `alter default privileges` 로 막아 두었습니다.
- **XSS**: 화면에 넣는 모든 글자는 `textContent` 로만 다룹니다. 책 제목에 코드가 섞여도 실행되지 않습니다.
- **외부 의존**: Supabase JS를 CDN에서 부르지 않고 `js/vendor/` 에 넣어 두었습니다(버전 고정, 해시 위 README 1절). 외부 글꼴·이미지·분석 도구 없음.
- **쿠키**: 사이트는 쿠키를 쓰지 않습니다. 로그인 상태는 브라우저 `localStorage` 에 Supabase가 저장합니다.
- **referrer**: `strict-origin-when-cross-origin` 으로 두어 다른 곳에 주소가 새지 않게 했습니다.
- **선택: CSP**. `index.html` 맨 위 주석에 CSP 예시가 있습니다. Supabase 주소만 `connect-src` 에 넣어 쓰면 됩니다(주석 처리된 상태).

---

## 7. 판매 전에 채워야 할 것 (체크리스트)

- [ ] **통신판매업 신고** — 전자책을 파는 순간 신고 대상입니다. 정부24/관할 구청에서 신고하고 **통신판매업신고번호**를 `bizMailNo` 에 넣으세요.
- [ ] **사업자등록** — 출판업은 면세 사업입니다. 기존 과외 사업자와 별도로 등록하는 순서는 1월에 다시 안내드린 내용을 참고하세요.
- [ ] **대표자·주소** — `bizOwner`, `bizAddr`. **사업장 주소만**. 집 주소는 넣지 마세요(비상주 사무실 주소 사용).
- [x] **이메일** — `site.email` = `reformingforb@gmail.com` (판매·환불·오탈자 문의가 모두 이 주소로 옵니다)
- [ ] **전용 뷰어 파일** — 뷰어를 새로 빌드했으면 `downloads/` 의 zip·apk와 `viewer.version` 을 함께 올리세요.
- [ ] **약관의 `[시행일(미정)]`** — 실제 공개일로 채우세요.
- [ ] **다운로드 링크 유효기간·기기 수** — 판매 페이지 정책과 같게 `policies` 를 채우세요.
- [ ] **초안 띠 끄기** — `demoBanner: false`.
- [ ] **Supabase URL·키** — 이미 넣어 두었습니다. 바꿀 때만 `js/supabase-config.js`
- [ ] **`supabase_schema.sql` 실행** — Supabase SQL Editor에서 한 번 (아직 안 하셨다면 이것부터)
- [ ] **Supabase Auth URL** — Site URL / Redirect URLs 에 배포 주소

> 약관·환불·개인정보 문서는 **초안**입니다. 판매를 시작하시면 판매 페이지(스마트스토어 등)의 정책과 문구가 서로 어긋나지 않게 한 번 맞춰 주세요.

---

## 8. 개인정보·보안 원칙 (지킨 것)

- 집 주소, 개인 휴대폰 번호, 실명은 **한 곳에도 들어 있지 않습니다.** `[ ]` 자리만 남겨 두었습니다.
- 계좌번호·카드번호는 홈페이지에 넣지 마세요. 결제는 판매 페이지에서만 이루어집니다.
- 방문자 정보를 모으는 코드(구글 애널리틱스, 픽셀, 쿠키)가 **없습니다.**
- 외부에서 불러오는 스크립트·글꼴·이미지가 **없습니다.**
- 바깥 링크는 모두 `rel="noopener noreferrer"` 로 열립니다.

---

## 9. 내 컴퓨터에서 미리 보기

`index.html` 을 두 번 눌러 브라우저로 열어도 대부분 그대로 보입니다. 로그인·서재·검색까지 똑같이 확인하려면 폴더에서 아래를 실행하고 `http://localhost:8000` 을 엽니다.

```bash
cd reforming-website
python3 -m http.server 8000
```

휴대폰에서 보려면 같은 와이파이에서 `http://컴퓨터IP:8000`.

> 로그인 테스트를 `localhost` 에서 할 때는 Supabase **Authentication → URL Configuration → Redirect URLs** 에 `http://localhost:8000/**` 도 함께 넣어 주세요.

---

## 10. 색·글꼴 바꾸기

`css/style.css` 맨 위 `:root` 에 색이 모여 있습니다.

```css
--navy: #182a3d;        /* 머리글, 구매 단추, 표지 기본색 */
--gold: #9d7c45;        /* 작은 제목, 장식선 */
--paper: #fbf7ef;       /* 바탕색 (아이보리) */
```

글꼴은 `--serif`(제목)와 `--sans`(본문)에 있습니다. 컴퓨터·휴대폰에 이미 있는 글꼴만 씁니다(나눔명조 → 노토 세리프 → 바탕 순).

---

## 11. 자주 막히는 곳

| 증상 | 확인할 것 |
| --- | --- |
| 구매 단추가 '출간 알림 신청'으로만 보임 | 그 책의 `status` 가 `"on-sale"` 인지, `buyUrl` 이 비어 있지 않은지 |
| 로그인 단추를 눌렀는데 안내만 나옴 | `js/supabase-config.js` 의 `url`·`anonKey` 가 채워졌는지 |
| 가입했는데 로그인이 안 됨 | 확인 메일의 링크를 눌렀는지, Supabase Auth URL 설정이 맞는지 |
| 내 서재에 '서재를 불러오지 못했습니다' | `supabase_schema.sql` 을 실행했는지, RLS 정책이 있는지 |
| 콘솔에 `PGRST205` 또는 `Could not find the table 'public.books'` | 스키마를 아직 안 돌린 것입니다. SQL Editor에서 `supabase_schema.sql` 실행 |
| `Invalid API key` / 401 | `js/supabase-config.js` 의 주소·키가 맞는지(복사할 때 빈칸·줄바꿈이 들어가지 않았는지) |
| 내 서재가 계속 비어 있음 | 정상일 수 있습니다. 테스트는 SQL Editor 로 `user_library` 에 한 줄 넣어 확인 |
| '메일 쓰기'가 안 열림 | `site.email` 에 실제 주소를 넣었는지 |
| 책이 목록에 안 보임 | `books` 안 쉼표, `id` 중복 |
| 화면이 하얗게만 나옴 | F12 → Console. `catalog-data.js` 문법 오류일 가능성 |
| GitHub Pages 주소가 404 | Settings → Pages 의 Branch(`main` / `/ (root)`), `index.html` 위치 |
| 수정했는데 그대로 | Ctrl+Shift+R 새로고침. 배포 반영에 1~2분 |
| 고친 화면이 예전 모습으로 계속 보임 | `index.html` 아래쪽 `./css/style.css?v=20261214c`, `./js/…js?v=20261214c` 의 날짜를 `20261215` 처럼 한 단계 올리면 브라우저가 새 파일을 받습니다 |

---

## 12. 다음에 붙이면 좋은 것

- **웹훅 자동화**: 결제 완료 → 서재 자동 추가 (Edge Function). 판매를 시작할 때 가장 먼저 필요합니다.
- **도서별 상세 페이지 분리** — 검색 노출(SEO)에 유리합니다.
- **뉴스레터** 링크(스티비 등) — 소식란 아래 단추 하나로.
- **검색 엔진 등록** — Google Search Console / 네이버 서치어드바이저.
- **뷰어 자동 업데이트** — `downloads/viewer-version.json` 을 읽어 새 버전을 알려 주는 `업데이트.bat`.
