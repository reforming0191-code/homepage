/* ============================================================
   Reforming 홈페이지 — 내용 편집 파일
   ------------------------------------------------------------
   이 파일만 고치면 홈페이지 내용이 바뀝니다. (HTML·CSS는 건드리지 마세요)

   1) 아래 site      : 출판사 이름, 이메일, 상단 안내 띠
   2) 아래 filters   : 분류 버튼
   3) 아래 books     : 책 목록 (판형·소개·목차·미리보기)
   4) 아래 notices   : 신간 소식·공지

   * 번역 방향: 영어로 된 판본을 현대 한국어로 옮깁니다.
     원어 사본만 옮긴다는 식의 표현이나, 모든 판본을 문장마다 나란히 대조한다는 약속은 쓰지 않습니다.
   * 이 홈페이지는 출판사 소개와 도서 안내, 문의만 담습니다.
     책을 파는 곳이 아니라 소식을 알리는 곳이므로 가격·결제 관련 항목은 넣지 않습니다.
     서점에 책이 올라가면 book.stores 에 주소를 넣으세요. 비워 두면
     "출간되면 주요 서점을 통해 만나보실 수 있습니다" 안내가 나옵니다.
   ============================================================ */

window.SITE_DATA = {

  /* ---------- 1. 출판사 기본 정보 ---------- */
  site: {
    name: "Reforming",
    taglineShort: "개혁주의 고전 · 교리문답",
    philosophy: "저작권이 만료된 개혁주의 교리문답과 청교도 고전을, 영어 판본에서 오늘의 한국어로 옮깁니다.",
    statusNote: "설립 준비 중",
    email: "reformingforb@gmail.com",
    demoBanner: true                      // 위쪽 안내 띠를 감추려면 false 로 바꾸세요.
  },

  /* ---------- 2. 분류 버튼 ---------- */
  filters: [
    { id: "all",       label: "전체" },
    { id: "catechism", label: "교리문답" },
    { id: "puritan",   label: "청교도 고전" },
    { id: "upcoming",  label: "출간 예정" }
  ],

  /* ---------- 3. 책 목록 ---------- */
  /* status  : "upcoming"(출간 예정) | "editing"(교정·편집 중) | "translating"(번역 중)
     category: "catechism"(교리문답) | "puritan"(청교도 고전)
     formats : 책마다 "EPUB" 또는 "PDF" 하나 (둘 다 넣지 않습니다)
     theme   : "navy" | "forest" | "burgundy" | "ink" | "slate"
     stores  : 서점 링크가 생기면 주소를 넣으세요. 비워 두면 서점 안내 문장이 나옵니다.
     previewReady : true 이면 [무료 미리보기] 배지·단추가 뜽니다.
                    sample 에 본문 샘플 번역을 실제로 넣은 뒤에 true 로 바꾸세요.
                    false 이면 배지가 없고, 단추는 [이 책에 대하여] 로 나갑니다. */
  books: [
    {
      id: "sibbes-description-of-christ",
      title: "그리스도에 대한 묘사",
      subtitle: "1639년 런던 초판 · 『상한 갈대』로 이어지는 세 편의 설교",
      author: "리차드 십스",
      authorEn: "Richard Sibbes",
      originalTitle: "A Description of Christ, in Three Sermons",
      year: "1639",
      originalLang: "영어",
      category: "puritan",
      status: "upcoming",
      formats: ["EPUB"],
      pages: "약 100쪽",
      theme: "burgundy",
      pattern: "arch",
      summary: "마태복음 12:18로 그리스도를 그린 세 편의 설교. 『상한 갈대』의 첫머리가 되는 글입니다.",
      description: "리차드 십스가 마태복음 12:18을 따라 전한 세 편의 설교입니다. 그리스도께서 하나님께 가까우신 분, 부르심을 받으신 분, 성령으로 기름 부음 받으신 분, 그 부르심을 끝까지 이루신 분이라는 네 가지로 그리스도를 그려 냅니다. 1639년 런던에서 『신적 빛의 광선』(Beams of Divine Light)에 실려 처음 나왔고, 뒤에 이어지는 『상한 갈대』의 첫머리 설교가 됩니다. 영어 판본의 문장을 현대 한국어로 옮깁니다.",
      toc: [
        "옮긴이의 말",
        "하나님께 가까운 그리스도",
        "그리스도의 부르심",
        "그리스도의 자격 — 성령의 기름 부으심",
        "그리스도께서 부르심을 이루심"
      ],
      stores: { kyobo: "", yes24: "", aladin: "", milli: "" },
      // 본문 샘플 번역이 아직 없습니다 — [무료 미리보기] 대신 [이 책에 대하여] 로 나갑니다.
      previewReady: false,
      sample: [
        { type: "h", text: "이 책에 대하여" },
        { type: "p", text: "이 번역은 리차드 십스가 마태복음 12:18을 따라 전한 세 편의 설교를 옮긴 것입니다. 이 설교는 1639년 런던에서 『신적 빛의 광선』(Beams of Divine Light)에 실려 처음 나왔고, 십스가 세상을 떠난 뒤에 인쇄되었습니다. 뒤에 이어지는 『상한 갈대』는 바로 이 설교들에서 시작합니다." },
        { type: "note", text: "본문 미리보기는 번역이 끝나는 대로 이곳에 올립니다." }
      ]
    },
    {
      id: "heidelberg-1572-en",
      title: "하이델베르크 요리문답 영어 초판본",
      subtitle: "1572년 런던판 · 현대어 번역",
      author: "자카리아스 우르시누스 · 카스파르 올레비아누스",
      authorEn: "Zacharias Ursinus & Caspar Olevianus",
      originalTitle: "A Catechisme for Children (William Turner, London, 1572)",
      year: "1572",
      originalLang: "영어",
      category: "catechism",
      status: "upcoming",
      formats: ["PDF"],
      pages: "약 120쪽",
      theme: "navy",
      pattern: "frame",
      summary: "1563년 교리문답을 영어로 옮긴 첫 판을 현대 한국어로 옮깁니다.",
      description: "1563년 하이델베르크에서 나온 교리문답은 1572년 런던에서 윌리엄 터너의 손으로 처음 영어가 되었습니다. 이 판은 그 영어 초판본을 저본으로 삼아 129문 129답을 현대 한국어로 옮깁니다.",
      toc: [
        "옮긴이의 말",
        "제1부 인간의 비참 (1~11문)",
        "제2부 인간의 구원 (12~85문)",
        "제3부 감사의 삶 (86~129문)",
        "52주 읽기 편성"
      ],
      stores: { kyobo: "", yes24: "", aladin: "", milli: "" },
      // 본문 샘플 번역이 아직 없습니다 — [무료 미리보기] 대신 [이 책에 대하여] 로 나갑니다.
      previewReady: false,
      sample: [
        { type: "h", text: "이 책에 대하여" },
        { type: "p", text: "이 번역은 1572년 런던에서 리처드 존스가 찍어 낸 A Catechisme for Children 을 저본으로 삼았습니다. 윌리엄 터너가 라틴어에서 영어로 옮긴 첫 판이며, 이 판의 문장을 따라갔습니다." },
        { type: "p", text: "1572년 활자본의 긴 s(ſ)와 줄임표는 오늘의 철자로 풀었고, 문항 번호와 52주 편성은 원판 그대로 두었습니다." },
        { type: "note", text: "본문 미리보기는 번역이 끝나는 대로 이곳에 올립니다." }
      ]
    }
  ],

  /* ---------- 4. 소식 ---------- */
  /* date 는 "YYYY-MM-DD" 형식. */
  notices: [
    {
      date: "2026-12-14",
      title: "Reforming 홈페이지를 열었습니다",
      body: "출간 준비 상황과 새 소식을 이곳에 올립니다. 아직 세상에 나온 책은 없고, 첫 책의 출간을 준비하고 있습니다. 문의는 reformingforb@gmail.com 으로 보내 주세요."
    },
    {
      date: "2026-12-14",
      title: "책마다 EPUB 또는 PDF 한 가지 판형으로 냅니다",
      body: "책의 성격에 따라 EPUB과 PDF 가운데 읽기 좋은 판형 하나를 골라 냅니다. EPUB은 글자 크기와 글꼴을 바꿀 수 있고, PDF는 인쇄본과 같은 조판과 쪽 번호가 그대로 남습니다. 책마다 어느 판형인지는 도서 안내에서 확인하실 수 있습니다."
    },
    {
      date: "2026-12-12",
      title: "청교도 고전 — 리차드 십스 『그리스도에 대한 묘사』를 옮깁니다",
      body: "1639년 런던에서 나온 세 편의 설교를 EPUB으로 냅니다. 마태복음 12:18을 따라 그리스도를 그린 글로, 뒤에 이어지는 『상한 갈대』의 첫머리 설교입니다. 영어 판본의 문장을 현대 한국어로 옮깁니다."
    },
    {
      date: "2026-12-10",
      title: "교리문답 — 『하이델베르크 요리문답 영어 초판본』을 옮깁니다",
      body: "1572년 런던에서 윌리엄 터너가 라틴어에서 영어로 처음 옮긴 판을 저본으로 삼아 PDF로 냅니다. 129문 129답을 그대로 살려 현대 한국어로 옮깁니다. 출간 일정이 정해지면 다시 알립니다."
    }
  ]
};
