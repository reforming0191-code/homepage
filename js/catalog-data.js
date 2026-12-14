/* ============================================================
   Reforming 홈페이지 — 내용 편집 파일
   ------------------------------------------------------------
   이 파일만 고치면 홈페이지 내용이 바뀝니다. (HTML·CSS는 건드리지 않으세요)

   1) 아래 site      : 출판사 이름, 이메일, 사업자 정보
   2) 아래 books     : 책 목록 (가격·소개·목차·미리보기·구매 링크)
   3) 아래 notices   : 신간 소식·공지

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
    philosophy: "저작권이 만료된 개혁주의 교리문답과 청교도 고전을, 오늘의 한국어로 정직하게 옮깁니다.",
    statusNote: "설립 준비 중 — 첫 책의 출간을 준비하고 있습니다.",
    email: "[이메일]",                    // 예: "hello@reforming.kr"
    bizOwner: "[대표자명]",
    bizOwnerLabel: "상호",
    bizOwnerLabel2: "대표",
    bizRegNo: "[사업자등록번호(미정)]",
    bizMailNo: "[통신판매업신고번호(미정)]",
    bizAddr: "[사업장 주소(미정)]",        // 집 주소는 절대 넣지 마세요.
    demoBanner: true,                     // 실제로 공개할 때는 false 로 바꾸면 위쪽 안내 띠가 사라집니다.
    currency: "원"
  },

  /* ---------- 2. 구매 정책 문구 (확정되면 채워 주세요) ---------- */
  policies: {
    downloadWindow: "다운로드 링크 유효기간 — [확정 예정]",
    deviceLimit: "[기기 수 제한 — 확정 예정]"
  },

  /* ---------- 3. 분류 버튼 ---------- */
  filters: [
    { id: "all",       label: "전체" },
    { id: "catechism", label: "교리문답" },
    { id: "puritan",   label: "청교도 고전" },
    { id: "on-sale",   label: "판매 중" },
    { id: "upcoming",  label: "출간 예정" }
  ],

  /* ---------- 4. 책 목록 ---------- */
  /* status: "on-sale"(판매 중) | "upcoming"(출간 예정) | "editing"(교정·편집 중) | "translating"(번역 중)
     theme : "navy" | "forest" | "burgundy" | "ink" | "slate"
     stores: 출간 후 서점 링크가 생기면 주소를 넣으세요. 비워 두면 "출간 후 연결"로 표시됩니다. */
  books: [
    {
      id: "heidelberg-1563",
      title: "하이델베르크 교리문답",
      subtitle: "1563년 원전 직역판",
      author: "자카리아스 우르시누스 · 카스파르 올레비아누스",
      authorEn: "Zacharias Ursinus & Caspar Olevianus",
      originalTitle: "Heidelberger Katechismus",
      year: "1563",
      originalLang: "독일어 · 라틴어",
      category: "catechism",
      status: "upcoming",
      price: 12900,
      priceNote: "EPUB 3.0 + PDF 합본",
      pages: "약 240쪽",
      trim: "신국판 152×225mm",
      theme: "navy",
      pattern: "frame",
      summary: "129문 129답. 1563년 독일어판과 라틴어판을 대조해 옮긴 직역판.",
      description: "‘너의 유일한 위로는 무엇인가’라는 첫 물음으로 시작해, 인간의 비참과 구원, 그리고 감사의 삶을 52주에 걸쳐 읽도록 짜인 문답입니다. 이 판은 1563년 독일어판과 라틴어판을 나란히 놓고 대조해 옮긴 직역으로, 오늘의 문장으로 다듬되 원문의 순서와 강조는 그대로 두었습니다.",
      toc: [
        "옮긴이의 말",
        "일러두기 — 1563년 원전과 이 판본에 대하여",
        "제1부 인간의 비참 (1~11문)",
        "제2부 인간의 구원 (12~85문)",
        "제3부 감사의 삶 (86~129문)",
        "주 — 원문 대조와 역자 노트",
        "부록 — 1563년 라틴어 원문"
      ],
      buyUrl: "",                       // 판매 페이지 주소를 넣으면 구매 버튼이 열립니다.
      stores: { kyobo: "", yes24: "", aladin: "", milli: "" },
      sample: [
        { type: "h", text: "일러두기 — 이 판본에 대하여" },
        { type: "p", text: "이 번역은 1563년 하이델베르크에서 나온 독일어 초판과 그해에 함께 인쇄된 라틴어판을 저본으로 삼았다. 두 판본의 문장이 갈리는 곳은 라틴어판을 본문에 두고, 독일어판의 표현을 각주로 밝혔다. 문항 번호와 52주 편성은 원판을 그대로 따랐다." },
        { type: "q", text: "제1문. 너의 유일한 위로는 무엇인가?" },
        { type: "a", text: "나는 살아도 죽어도 나 자신의 것이 아니라, 신실하신 구주 예수 그리스도의 것입니다. 그분은 자기 피로 내 모든 죄의 값을 다 치르시고, 마귀의 모든 권세에서 나를 건져내어, 하늘 아버지의 뜻이 아니면 내 머리털 하나도 떨어지지 않도록 지키십니다. 그분은 또한 성령으로 내게 확신을 주셔서, 이제 내가 온 마음으로 기꺼이 그분을 위해 살게 하십니다." },
        { type: "q", text: "제2문. 이 위로 가운데서 살고 죽으려면 무엇을 알아야 하는가?" },
        { type: "a", text: "세 가지입니다. 첫째, 내 죄와 비참이 얼마나 큰지. 둘째, 내가 어떻게 그 모든 죄와 비참에서 구원받는지. 셋째, 이 구원에 대해 하나님께 어떻게 감사해야 하는지." },
        { type: "note", text: "미리보기는 여기까지입니다. 본문 전체와 원문 대조 주는 전자책에서 보실 수 있습니다." }
      ]
    },
    {
      id: "wsc-1647",
      title: "웨스트민스터 소요리문답",
      subtitle: "1647년 원문 · 문답별 해설",
      author: "웨스트민스터 총회",
      authorEn: "Westminster Assembly",
      originalTitle: "The Shorter Catechism",
      year: "1647",
      originalLang: "영어",
      category: "catechism",
      status: "editing",
      price: 14900,
      priceNote: "EPUB 3.0 + PDF 합본",
      pages: "약 320쪽",
      trim: "신국판 152×225mm",
      theme: "forest",
      pattern: "rule",
      summary: "107문 107답에 성경 근거와 짧은 해설을 붙인 학습판.",
      description: "107문 107답으로 신앙의 뼈대를 세우는 소요리문답입니다. 1647년 원문을 옮기고, 문답마다 성경 근거 구절과 짧은 해설을 붙였습니다. 처음 교리를 배우는 성도와 자녀 교육에 쓰기 좋도록 문장을 짧게 끊고, 어려운 낱말은 각주로 풀었습니다.",
      toc: [
        "머리말",
        "소요리문답을 읽는 법",
        "제1부 하나님은 누구신가 (1~12문)",
        "제2부 하나님의 뜻과 우리의 죄 (13~38문)",
        "제3부 은혜의 수단 (39~107문)",
        "문답별 성경 근거",
        "부록 — 1647년 원문"
      ],
      buyUrl: "",
      stores: { kyobo: "", yes24: "", aladin: "", milli: "" },
      sample: [
        { type: "h", text: "소요리문답을 읽는 법" },
        { type: "p", text: "문답은 외우기 위한 글이 아니라, 물음과 답을 오가며 스스로에게 묻기 위한 글입니다. 하루에 한 문항씩, 답을 소리 내어 읽고 그 근거 구절을 함께 펴 보시길 권합니다." },
        { type: "q", text: "제1문. 사람의 첫째 되는 목적은 무엇인가?" },
        { type: "a", text: "사람의 첫째 되는 목적은 하나님을 영화롭게 하고, 그분을 영원토록 즐거워하는 것입니다." },
        { type: "q", text: "제2문. 하나님께서 우리에게 주신 규칙은 무엇인가?" },
        { type: "a", text: "하나님께서 우리에게 주신 규칙은 그분의 말씀, 곧 성경에 기록된 것입니다. 성경은 우리가 어떻게 하나님을 영화롭게 하고 즐거워해야 하는지 가르쳐 줍니다." },
        { type: "note", text: "미리보기는 여기까지입니다." }
      ]
    },
    {
      id: "wlc-1647",
      title: "웨스트민스터 대요리문답",
      subtitle: "1647년 원문 · 주제별 정리",
      author: "웨스트민스터 총회",
      authorEn: "Westminster Assembly",
      originalTitle: "The Larger Catechism",
      year: "1647",
      originalLang: "영어",
      category: "catechism",
      status: "translating",
      price: 16900,
      priceNote: "EPUB 3.0 + PDF 합본",
      pages: "약 420쪽",
      trim: "신국판 152×225mm",
      theme: "ink",
      pattern: "arch",
      summary: "196문으로 신앙과 삶의 전 범위를 다루는 대요리문답.",
      description: "소요리문답이 가족과 초신자를 위한 문답이라면, 대요리문답은 강단과 교리 교육을 위해 더 넓고 세밀하게 묻습니다. 이 판은 196문 전체를 옮기고, 문답마다 성경 근거를 달아 한 권으로 교리 공부를 마칠 수 있게 구성했습니다.",
      toc: [
        "옮긴이의 말",
        "대요리문답을 어떻게 쓸 것인가",
        "제1부 — 사람의 목적과 성경 (1~5문)",
        "제2부 — 하나님과 그분의 사역 (6~90문)",
        "제3부 — 하나님의 법과 예배 (91~153문)",
        "제4부 — 은혜의 수단 (154~196문)",
        "성경 근거 색인",
        "부록 — 1647년 원문"
      ],
      buyUrl: "",
      stores: { kyobo: "", yes24: "", aladin: "", milli: "" },
      sample: [
        { type: "h", text: "대요리문답을 어떻게 쓸 것인가" },
        { type: "p", text: "196문은 한 번에 읽기에는 무겁습니다. 주제별로 묶어 한 주에 한 묶음씩 읽으면 한 해 안에 한 바퀴를 돌 수 있습니다." },
        { type: "q", text: "제1문. 사람의 첫째 되고 가장 높은 목적은 무엇인가?" },
        { type: "a", text: "사람의 첫째 되고 가장 높은 목적은 하나님을 영화롭게 하며, 그분을 영원히 온전히 즐거워하는 것입니다." },
        { type: "note", text: "미리보기는 여기까지입니다. 번역 중인 부분은 출간 전에 함께 공개됩니다." }
      ]
    },
    {
      id: "pilgrims-progress",
      title: "천로역정",
      subtitle: "1678년 초판 · 1부와 2부",
      author: "존 번연",
      authorEn: "John Bunyan",
      originalTitle: "The Pilgrim’s Progress",
      year: "1678",
      originalLang: "영어",
      category: "puritan",
      status: "translating",
      price: 13900,
      priceNote: "EPUB 3.0 + PDF 합본",
      pages: "약 360쪽",
      trim: "신국판 152×225mm",
      theme: "burgundy",
      pattern: "frame",
      summary: "그리스도인의 여정을 우의로 그린 청교도 문학의 고전.",
      description: "무거운 짐을 진 한 사람이 무덤 너머의 문을 향해 길을 떠납니다. 1678년 초판을 저본으로 삼아 1부와 2부를 함께 옮겼습니다. 각 장의 우의가 뜻하는 바를 옮긴이가 해설로 덧붙여, 처음 읽는 독자도 인물과 지명의 의미를 놓치지 않도록 했습니다.",
      toc: [
        "옮긴이의 말 — 우의로 읽는 신앙의 지도",
        "1부 — 그리스도인의 여정",
        "2부 — 그리스도인의 아내와 아이들의 여정",
        "원문 주석",
        "부록 — 1678년 초판 서문"
      ],
      buyUrl: "",
      stores: { kyobo: "", yes24: "", aladin: "", milli: "" },
      sample: [
        { type: "h", text: "1부 — 그리스도인의 여정 · 첫머리" },
        { type: "p", text: "내가 이 세상이라는 광야를 걷다가 한 곳에 이르러, 거기에 있는 굴에서 잠이 들었다. 자는 동안 꿈을 꾸었다. 꿈에 누더기를 걸친 한 사람이 서서 집을 등지고 손에 책을 든 채 등에 큰 짐을 지고 있었다." },
        { type: "p", text: "그가 책을 펴 읽다가 어느 대목에서 울기 시작하더니, 더는 견디지 못하고 소리 높여 외쳤다. “내가 어찌하면 좋단 말인가?”" },
        { type: "note", text: "미리보기는 여기까지입니다. 번역 중인 장은 출간 전에 차례로 공개합니다." }
      ]
    },
    {
      id: "glory-of-christ",
      title: "그리스도의 영광",
      subtitle: "1684년 원문 · 묵상집",
      author: "존 오웬",
      authorEn: "John Owen",
      originalTitle: "The Glory of Christ",
      year: "1684",
      originalLang: "영어",
      category: "puritan",
      status: "upcoming",
      price: 11900,
      priceNote: "EPUB 3.0 + PDF 합본",
      pages: "약 200쪽",
      trim: "신국판 152×225mm",
      theme: "slate",
      pattern: "rule",
      summary: "오웬이 세상을 떠나며 남긴 마지막 묵상.",
      description: "존 오웬이 마지막 병상에서 완성해 남긴 묵상입니다. 그리스도의 인격과 사역을 보는 일이 어떻게 신자의 현재를 바꾸는지를, 짧은 장으로 나누어 차분하게 따라갑니다. 원문의 긴 문장은 호흡 단위로 끊되, 논의의 결론은 그대로 옮겼습니다.",
      toc: [
        "옮긴이의 말",
        "제1장 — 그리스도의 영광을 보는 일에 대하여",
        "제2장 — 그리스도의 인격에 나타난 영광",
        "제3장 — 중보자로서의 영광",
        "제4장 — 영광의 미리보기와 지금 우리에게 주어진 은혜",
        "주 — 원문 대조"
      ],
      buyUrl: "",
      stores: { kyobo: "", yes24: "", aladin: "", milli: "" },
      sample: [
        { type: "h", text: "옮긴이의 말" },
        { type: "p", text: "오웬은 이 책을 마지막 병상에서 마쳤습니다. 문장에는 마무리하는 사람의 느긋함이 있고, 주제에는 처음 믿는 사람의 설렘이 있습니다. 그래서 이 책은 신학 논문이 아니라 묵상집으로 읽힙니다." },
        { type: "p", text: "옮기면서 가장 어려웠던 것은 오웬의 긴 문장이었습니다. 한 문장을 네 문장으로 나누고, 괄호 안에 숨은 주어를 밖으로 꺼내 놓았습니다. 원문의 구조를 확인하려는 독자를 위해 장 번호와 단락 번호를 함께 두었습니다." },
        { type: "note", text: "미리보기는 여기까지입니다." }
      ]
    },
    {
      id: "saints-everlasting-rest",
      title: "성도의 영원한 안식",
      subtitle: "1650년 원문 · 발췌하지 않은 축약판",
      author: "리처드 백스터",
      authorEn: "Richard Baxter",
      originalTitle: "The Saints’ Everlasting Rest",
      year: "1650",
      originalLang: "영어",
      category: "puritan",
      status: "editing",
      price: 15900,
      priceNote: "EPUB 3.0 + PDF 합본",
      pages: "약 380쪽",
      trim: "신국판 152×225mm",
      theme: "forest",
      pattern: "frame",
      summary: "하늘의 안식을 묵상하며 이 땅의 수고를 견디게 하는 책.",
      description: "백스터가 병중에 죽음을 바라보며 쓴 책입니다. 본래 네 권으로 나뉜 원문 가운데 중복되는 부분과 당대의 논쟁만 덜어 내고, 묵상의 흐름은 끊지 않았습니다. 덜어 낸 곳은 일러두기에 위치를 밝혀 두었습니다.",
      toc: [
        "옮긴이의 말",
        "일러두기 — 덜어 낸 부분에 대하여",
        "제1부 — 안식은 누구의 것인가",
        "제2부 — 왜 안식을 묵상해야 하는가",
        "제3부 — 어떻게 묵상할 것인가",
        "제4부 — 안식을 향한 사모함에 대하여",
        "주 — 원문 대조"
      ],
      buyUrl: "",
      stores: { kyobo: "", yes24: "", aladin: "", milli: "" },
      sample: [
        { type: "h", text: "일러두기 — 덜어 낸 부분에 대하여" },
        { type: "p", text: "원문 네 권 가운데 제3부 후반과 제4부 전반에는 당대 청교도 논쟁에 대한 긴 응답이 붙어 있습니다. 이 판에서는 그 부분을 덜어 내고 위치를 밝혔습니다. 묵상과 기도의 문장은 한 줄도 덜어 내지 않았습니다." },
        { type: "p", text: "백스터의 문장은 성경 구절을 잇는 방식으로 길게 흐릅니다. 옮긴이는 그 흐름을 유지하되, 문장 부호만 오늘의 관행에 맞게 고쳤습니다." },
        { type: "note", text: "미리보기는 여기까지입니다." }
      ]
    },
    {
      id: "doctrine-of-repentance",
      title: "회개의 교리",
      subtitle: "1668년 원문 · 일곱 설교",
      author: "토마스 왓슨",
      authorEn: "Thomas Watson",
      originalTitle: "The Doctrine of Repentance",
      year: "1668",
      originalLang: "영어",
      category: "puritan",
      status: "translating",
      price: 11900,
      priceNote: "EPUB 3.0 + PDF 합본",
      pages: "약 190쪽",
      trim: "신국판 152×225mm",
      theme: "ink",
      pattern: "rule",
      summary: "회개의 여섯 요소를 차례로 풀어 내는 짧고 단단한 설교.",
      description: "왓슨은 회개를 감정의 문제가 아니라 향방의 문제로 풀어 냅니다. 일곱 편의 설교에서 회개의 요소를 하나씩 세우고, 같은 성경 본문을 거듭 확인시킵니다. 짧은 문장과 비유가 많아 처음 읽기에도 부담이 적습니다.",
      toc: [
        "옮긴이의 말",
        "제1설교 — 회개란 무엇인가",
        "제2설교 — 회개의 요소 ① 이신론적 지식",
        "제3설교 — 회개의 요소 ② 복음의 은혜 깨달음",
        "제4설교 — 회개의 요소 ③ 슬픔",
        "제5설교 — 회개의 요소 ④ 수치와 배반",
        "제6설교 — 회개의 요소 ⑤ 회심과 열매",
        "제7설교 — 시급한 부름"
      ],
      buyUrl: "",
      stores: { kyobo: "", yes24: "", aladin: "", milli: "" },
      sample: [
        { type: "h", text: "제1설교 — 회개란 무엇인가 · 첫머리" },
        { type: "p", text: "회개는 간단히 말해 마음의 향방이 바뀌는 일입니다. 성경은 그것을 돌아섬이라고 부릅니다. 돌아섬에는 두 가지가 함께 있습니다. 지금 가던 길을 떠나는 일과, 다른 길로 들어서는 일입니다." },
        { type: "note", text: "미리보기는 여기까지입니다." }
      ]
    }
  ],

  /* ---------- 5. 소식 ---------- */
  /* date 는 "YYYY-MM-DD" 형식. isSample: true 이면 [샘플] 표시가 붙습니다. */
  notices: [
    {
      date: "2026-12-14",
      title: "Reforming 홈페이지를 열었습니다",
      isSample: true,
      body: "출간 준비 상황과 새 소식을 이곳에 올립니다. 홈페이지에서 직접 전자책을 살 수 있도록 판매 페이지도 함께 준비하고 있습니다. 아직 판매 중인 책은 없습니다."
    },
    {
      date: "2026-12-10",
      title: "첫 책, 하이델베르크 교리문답 원전 직역판을 준비합니다",
      isSample: true,
      body: "1563년 독일어판과 라틴어판을 대조해 옮기는 작업을 하고 있습니다. 문항 번호와 52주 편성은 원판을 그대로 따르고, 갈리는 문장은 각주로 밝힙니다. 출간 일정이 정해지면 이곳에 다시 알립니다."
    },
    {
      date: "2026-12-05",
      title: "전자책은 EPUB과 PDF 두 가지로 냅니다",
      isSample: true,
      body: "EPUB 3.0은 화면 폭에 맞춰 글이 흐르고 글자 크기를 바꿀 수 있습니다. PDF는 인쇄본과 같은 조판으로 쪽 번호와 각주 위치가 유지됩니다. 한 권을 사면 두 파일을 함께 받으십니다."
    },
    {
      date: "2026-11-28",
      title: "오탈자 제보 창구를 열었습니다",
      isSample: true,
      body: "책 이름, 판형, 위치, 해당 문장을 적어 메일로 보내 주시면 원문과 대조해 확인합니다. 고친 내역은 다음 판에 반영하고 이곳에 공개합니다."
    }
  ]
};
