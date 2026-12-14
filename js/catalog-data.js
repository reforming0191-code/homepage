/* ============================================================
   Reforming 홈페이지 — 내용 편집 파일
   ------------------------------------------------------------
   이 파일만 고치면 홈페이지 내용이 바뀝니다. (HTML·CSS는 건드리지 않으세요)

   1) 아래 site      : 출판사 이름, 이메일, 사업자 정보
   2) 아래 viewer    : 전용 뷰어 버전·내려받기 주소·변경 내역
   3) 아래 books     : 책 목록 (판형·소개·목차·미리보기·구매 링크)
   4) 아래 notices   : 신간 소식·공지

   * 번역 방향: 영어로 된 판본을 현대어 한국어로 옮깁니다.
     원어 사본만 옮긴다는 식의 표현이나, 모든 판본을 문장마다 나란히 대조한다는 약속은 쓰지 않습니다.
   * 판매를 시작하려면 책마다 status 를 "on-sale" 로 바꾸고
     buyUrl 에 판매 페이지 주소(스마트스토어·Gumroad·Littly 등)를 넣으세요.
     그러면 카드와 상세 화면에 "전자책 구매하기" 버튼이 나타납니다.
   * 아래 값 중 [ ] 로 표시된 곳은 실제 정보로 바꿔 주세요.
   ============================================================ */

window.SITE_DATA = {

  /* ---------- 1. 출판사 기본 정보 ---------- */
  site: {
    name: "Reforming",
    taglineShort: "개혁주의 고전 · 교리문답",
    philosophy: "저작권이 만료된 개혁주의 교리문답과 청교도 고전을, 영어 판본에서 오늘의 한국어로 옮깁니다.",
    statusNote: "설립 준비 중 — 첫 책의 출간을 준비하고 있습니다.",
    email: "reformingforb@gmail.com",
    bizOwner: "[대표자명]",
    bizOwnerLabel: "상호",
    bizOwnerLabel2: "대표",
    bizRegNo: "[사업자등록번호(미정)]",
    bizMailNo: "[통신판매업신고번호(미정)]",
    bizAddr: "[사업장 주소(미정)]",        // 집 주소는 절대 넣지 마세요.
    demoBanner: true,                     // 실제로 공개할 때는 false 로 바꾸면 위쪽 안내 띠가 사라집니다.
    currency: "원"
  },

  /* ---------- 2. 전용 뷰어 (홈페이지에서 바로 내려받기) ----------
     뷰어를 새로 만들면 downloads/ 의 파일을 바꾸고
     아래 version·updatedAt·changelog 만 고치면 홈페이지에 바로 반영됩니다. */
  viewer: {
    version: "v1.0.0",
    updatedAt: "2026-12-14",
    pcUrl: "./downloads/ReformingViewer_PC.zip",
    apkUrl: "./downloads/ReformingViewer.apk",
    pcSize: "약 10.6MB",
    apkSize: "약 10.6MB",
    changelog: "v1.0.0 (2026-12-14) — 첫 배포. EPUB 2.0·3.0, PDF, TXT/MD 열람, 내장 나눔글꼴 8종, 글꼴 추가, 목차·찾기·책갈피·형광펜·메모, 읽어주기(TTS), 전용 암호책(.rfbook) 지원."
  },

  /* ---------- 3. 구매 정책 문구 (확정되면 채워 주세요) ---------- */
  policies: {
    viewerAccess: "구입한 책은 전용 뷰어의 내 서재에 남아 있어, 다시 열어 보실 수 있습니다."
  },

  /* ---------- 4. 분류 버튼 ---------- */
  filters: [
    { id: "all",       label: "전체" },
    { id: "catechism", label: "교리문답" },
    { id: "puritan",   label: "청교도 고전" },
    { id: "workbook",  label: "교재" },
    { id: "on-sale",   label: "판매 중" },
    { id: "upcoming",  label: "출간 예정" }
  ],

  /* ---------- 5. 책 목록 ---------- */
  /* status  : "on-sale"(판매 중) | "upcoming"(출간 예정) | "editing"(교정·편집 중) | "translating"(번역 중)
     formats : 책마다 "EPUB" 또는 "PDF" 하나 (둘 다 넣지 않습니다)
     theme   : "navy" | "forest" | "burgundy" | "ink" | "slate"
     stores  : 서점 링크가 생기면 주소를 넣으세요. 비워 두면 "출간 후 연결"로 표시됩니다. */
  books: [
    {
      id: "sibbes-works-1",
      title: "리차드 십스 전집 1권",
      subtitle: "1862년 편집본 · 상한 갈대 외",
      author: "리차드 십스",
      authorEn: "Richard Sibbes",
      originalTitle: "The Complete Works of Richard Sibbes, Vol. 1",
      year: "1862",
      originalLang: "영어",
      category: "puritan",
      status: "translating",
      formats: ["EPUB"],
      priceNote: "전용 뷰어 열람",
      pages: "약 500쪽",
      theme: "burgundy",
      pattern: "frame",
      summary: "십스의 대표작이 모인 전집 1권. 『상한 갈대』와 『영혼의 갈등』이 실려 있습니다.",
      description: "알렉산더 그로사트가 1862년에 엮은 전집 가운데 첫 권을 옮깁니다. 『그리스도에 대한 설명』, 『상한 갈대와 연기 나는 삼』, 『영혼의 갈등과 믿음으로 얻는 승리』처럼 오늘도 많이 읽히는 글들이 이 권에 모여 있습니다. 십스의 문장은 성경 구절을 따라 길게 이어지므로, 호흡 단위로 문장을 나누고 오늘 쓰지 않는 말은 각주로 풀어 현대어로 옮깁니다.",
      toc: [
        "옮긴이의 말",
        "일러두기 — 1862년 그로사트 편집본에 대하여",
        "그리스도에 대한 설명 (마태복음 12:18)",
        "상한 갈대와 연기 나는 삼 (마태복음 12:20)",
        "악인의 칼 (시편 42:10)",
        "영혼의 갈등과 믿음으로 얻는 승리 (시편 42:11)",
        "환난 날 성도의 안전 (시편 7:14)",
        "그리스도가 가장 좋으신 분 (빌립보서 1:23~24)",
        "그리스도께서 사람의 죄를 위하여 받으신 고난 (마태복음 27:46)",
        "교회의 심방 — 베드로전서 4:17~19 강해",
        "역자 노트"
      ],
      buyUrl: "",
      stores: { kyobo: "", yes24: "", aladin: "", milli: "" },
      sample: [
        { type: "h", text: "일러두기 — 이 판본에 대하여" },
        { type: "p", text: "이 번역은 1862년 그로사트가 엮은 The Complete Works of Richard Sibbes 제1권을 저본으로 삼아, 영어 문장을 오늘의 한국어로 옮긴 것입니다. 원문에 없는 제목과 소제목은 넣지 않았고, 옮기면서 뜻을 보태야 했던 곳은 각주로 밝혔습니다." },
        { type: "p", text: "십스가 쓰던 17세기 영어는 한 문장이 여러 절로 이어집니다. 이 판에서는 한 문장을 호흡 단위로 나누고, 오늘 쓰지 않는 낱말은 괄호 대신 각주에 풀이했습니다." },
        { type: "note", text: "본문 미리보기는 번역이 끝나는 대로 이곳에 올립니다. 지금은 일러두기까지만 보실 수 있습니다." }
      ]
    },
    {
      id: "sibbes-works-2",
      title: "리차드 십스 전집 2권",
      subtitle: "1862년 편집본 · 아가서 강해 외",
      author: "리차드 십스",
      authorEn: "Richard Sibbes",
      originalTitle: "The Complete Works of Richard Sibbes, Vol. 2",
      year: "1862",
      originalLang: "영어",
      category: "puritan",
      status: "upcoming",
      formats: ["EPUB"],
      priceNote: "전용 뷰어 열람",
      pages: "약 480쪽",
      theme: "forest",
      pattern: "rule",
      summary: "『활짝 열린 마음』과 『돌아온 배교자』가 실린 2권.",
      description: "1권을 마친 뒤 이어서 옮길 전집 2권입니다. 아가서 5~6장을 스무 편의 설교로 풀어 낸 『활짝 열린 마음』, 호세아 14장을 열여섯 편으로 나눈 『돌아온 배교자』, 그리고 『하나님을 향한 숨결』이 실려 있습니다. 돌아오는 일과 사랑의 언어를 다루는 글들이라, 현대어로 옮길 때도 설교의 온도를 그대로 살리는 쪽으로 다듬습니다.",
      toc: [
        "옮긴이의 말",
        "활짝 열린 마음 — 아가서 5:1~6:3 강해 (스무 편)",
        "그리스도를 향한 신부의 간절한 소망 (아가서 1:2)",
        "하나님을 향한 숨결 (시편 27:4)",
        "돌아온 배교자 — 호세아 14:1~9 강해 (열여섯 편)",
        "그리스도와 교회의 혼인 잔치 (이사야 25:6~9)",
        "역자 노트"
      ],
      buyUrl: "",
      stores: { kyobo: "", yes24: "", aladin: "", milli: "" },
      sample: [
        { type: "h", text: "전집을 옮기는 순서" },
        { type: "p", text: "전집은 1권부터 차례대로 옮겨 출간합니다. 한 권을 마치고 다음 권으로 넘어가므로, 권마다 옮긴이의 말과 일러두기를 따로 붙입니다." },
        { type: "p", text: "2권은 1권이 나온 뒤 이어서 작업합니다. 출간 일정이 정해지면 소식란에 알립니다." },
        { type: "note", text: "본문 미리보기는 번역이 끝나는 대로 이곳에 올립니다." }
      ]
    },
    {
      id: "sibbes-works-3",
      title: "리차드 십스 전집 3권",
      subtitle: "1862년 편집본 · 고린도후서 1장 강해",
      author: "리차드 십스",
      authorEn: "Richard Sibbes",
      originalTitle: "The Complete Works of Richard Sibbes, Vol. 3",
      year: "1862",
      originalLang: "영어",
      category: "puritan",
      status: "upcoming",
      formats: ["PDF"],
      priceNote: "전용 뷰어 열람",
      pages: "약 520쪽",
      theme: "ink",
      pattern: "arch",
      summary: "고린도후서 1장을 구절마다 풀어 낸 강해 한 편으로 이루어진 권.",
      description: "전집 3권은 고린도후서 1장 강해 한 편으로 채워져 있습니다. 바울이 받은 위로가 어떻게 성도의 위로가 되는지를 구절마다 따라갑니다. 절 단위로 표를 나누어 조판해야 읽기 편한 책이라 PDF 판형으로 냅니다.",
      toc: [
        "옮긴이의 말",
        "고린도후서 1장 강해 — 첫머리",
        "1~2절 문안과 축복",
        "3~7절 환난 중의 위로",
        "8~11절 사망의 위협과 건지심",
        "12~17절 바울의 변명과 마음의 진실",
        "18~24절 약속의 신실하심",
        "역자 노트"
      ],
      buyUrl: "",
      stores: { kyobo: "", yes24: "", aladin: "", milli: "" },
      sample: [
        { type: "h", text: "이 권의 판형에 대하여" },
        { type: "p", text: "3권은 절 단위 강해라서 장이 길고 인용이 많습니다. 쪽 번호와 각주 위치가 그대로 유지되도록 PDF로 조판해 전용 뷰어에서 열람하실 수 있게 합니다." },
        { type: "note", text: "본문 미리보기는 번역이 끝나는 대로 이곳에 올립니다." }
      ]
    },
    {
      id: "heidelberg-1572-en",
      title: "하이델베르크 교리문답 영어 초판본",
      subtitle: "1572년 런던판 · 현대어 번역",
      author: "자카리아스 우르시누스 · 카스파르 올레비아누스",
      authorEn: "Zacharias Ursinus & Caspar Olevianus",
      originalTitle: "A Cathechisme for Children (William Turner, London, 1572)",
      year: "1572",
      originalLang: "영어",
      category: "catechism",
      status: "upcoming",
      formats: ["PDF"],
      priceNote: "전용 뷰어 열람",
      pages: "약 120쪽",
      theme: "navy",
      pattern: "frame",
      summary: "1563년 교리문답을 영어로 옮긴 첫 판을 현대어 한국어로 옮깁니다.",
      description: "1563년 하이델베르크에서 나온 교리문답은 1572년 런던에서 윌리엄 터너의 손으로 처음 영어가 되었습니다. 이 판은 그 영어 초판본을 저본으로 삼아 129문 129답을 현대어 한국어로 옮깁니다. 옛 영어의 표기와 문장 부호는 오늘의 관행으로 고치고, 옮기면서 뜻이 갈리는 곳은 각주에 영어 원문을 함께 두었습니다.",
      toc: [
        "옮긴이의 말",
        "일러두기 — 1572년 런던판에 대하여",
        "제1부 인간의 비참 (1~11문)",
        "제2부 인간의 구원 (12~85문)",
        "제3부 감사의 삶 (86~129문)",
        "52주 읽기 편성",
        "각주 — 영어 원문과 옮긴이 노트"
      ],
      buyUrl: "",
      stores: { kyobo: "", yes24: "", aladin: "", milli: "" },
      sample: [
        { type: "h", text: "일러두기 — 1572년 런던판에 대하여" },
        { type: "p", text: "이 번역은 1572년 런던에서 리처드 존스가 찍어 낸 A Cathechisme for Children 을 저본으로 삼았습니다. 1572년 영어판의 문장을 따라갔고, 다른 옛 판본과 문장이 갈리는 곳은 각주에 밝혔습니다." },
        { type: "p", text: "1572년 활자본의 긴 s(ſ)와 줄임표는 오늘의 철자로 풀었고, 문항 번호와 52주 편성은 원판 그대로 두었습니다." },
        { type: "note", text: "본문 미리보기는 번역이 끝나는 대로 이곳에 올립니다." }
      ]
    },
    {
      id: "heidelberg-workbook",
      title: "하이델베르크 교리문답 교재",
      subtitle: "문항별 해설 · 성경 근거 · 복습 문제",
      author: "Reforming",
      authorEn: "Reforming",
      originalTitle: "",
      year: "2026",
      originalLang: "한국어",
      sourceLabel: "엮은 때",
      category: "workbook",
      status: "upcoming",
      formats: ["EPUB"],
      priceNote: "전용 뷰어 열람",
      pages: "약 240쪽",
      theme: "slate",
      pattern: "rule",
      summary: "교리문답을 한 학기 수업에 쓸 수 있도록 엮은 교재.",
      description: "교리문답을 혼자 읽는 데서 멈추지 않도록, 문항마다 짧은 해설과 성경 근거, 스스로 확인하는 복습 문제를 붙였습니다. 한 주에 한 묶음씩, 한 학기에 129문을 한 바퀴 돌 수 있게 짰습니다. 과외와 소그룹에서 바로 쓸 수 있도록 인쇄용 학습지를 함께 넣습니다.",
      toc: [
        "머리말 — 교재를 쓰는 법",
        "1과 교리문답과 만나기 (1~5문)",
        "2과 인간의 비참 (6~11문)",
        "3과 구원의 구조 (12~25문)",
        "4과 참된 믿음 (26~33문)",
        "5과 성부와 성자 (34~52문)",
        "6과 성령과 교회 (53~85문)",
        "7과 감사의 삶 (86~129문)",
        "복습 문제 정답",
        "인쇄용 학습지"
      ],
      buyUrl: "",
      stores: { kyobo: "", yes24: "", aladin: "", milli: "" },
      sample: [
        { type: "h", text: "교재를 쓰는 법" },
        { type: "p", text: "교재는 교리문답 본문 옆에 두고 쓰도록 만들었습니다. 한 과는 문항 다섯에서 스물네 개로 나뉘고, 각 문항은 본문 → 해설 → 성경 근거 → 복습 문제 순서로 이어집니다." },
        { type: "p", text: "수업에서는 본문을 소리 내어 읽고, 해설은 함께 읽은 뒤, 복습 문제로 이해를 확인합니다. 정답은 뒤쪽에 모아 두었습니다." },
        { type: "note", text: "본문 미리보기는 편집이 끝나는 대로 이곳에 올립니다." }
      ]
    }
  ],

  /* ---------- 6. 소식 ---------- */
  /* date 는 "YYYY-MM-DD" 형식. isSample: true 이면 [샘플] 표시가 붙습니다. */
  notices: [
    {
      date: "2026-12-14",
      title: "전자책은 Reforming 전용 뷰어로 읽습니다",
      isSample: true,
      body: "구입한 책은 파일로 따로 드리지 않고, 홈페이지에서 내려받으실 수 있는 Reforming 전용 뷰어(윈도우 PC·안드로이드)에서 열람하십니다. 책마다 EPUB 또는 PDF 가운데 한 가지로 내며, 뷰어는 두 판형을 모두 엽니다. 맥과 아이폰용 뷰어는 준비 중입니다."
    },
    {
      date: "2026-12-14",
      title: "Reforming 홈페이지를 열었습니다",
      isSample: true,
      body: "출간 준비 상황과 새 소식을 이곳에 올립니다. 아직 판매 중인 책은 없고, 첫 책의 출간을 준비하고 있습니다. 문의는 reformingforb@gmail.com 으로 보내 주세요."
    },
    {
      date: "2026-12-12",
      title: "리차드 십스 전집을 순서대로 옮깁니다",
      isSample: true,
      body: "청교도 고전으로는 리차드 십스의 전집을 1권부터 차례로 번역해 출간합니다. 전집 1권에는 『상한 갈대』와 『영혼의 갈등』이 실려 있습니다. 영어 문장을 현대어 한국어로 옮기고, 옮긴 곳은 일러두기와 각주에 밝힙니다."
    },
    {
      date: "2026-12-10",
      title: "하이델베르크 교리문답 영어 초판본과 교재를 준비합니다",
      isSample: true,
      body: "교리문답은 1572년 런던에서 영어로 처음 나온 판을 저본으로 삼아 현대어로 옮깁니다. 함께 쓰실 교재도 문항별 해설과 성경 근거, 복습 문제로 엮고 있습니다. 출간 일정이 정해지면 다시 알립니다."
    }
  ]
};
