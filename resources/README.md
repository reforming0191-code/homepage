# 자료실(resources) — 새 자료 추가하기

GitHub 웹에서 새 자료를 올리려면 세 단계면 됩니다.

1. `resources/files/` 폴더에 내려받을 파일(예: `my-report.md` 또는 `.pdf`)을 올립니다. (Add file → Upload files)
2. `resources/index.json`의 `items` 배열에 항목 하나를 추가합니다. (연필 아이콘 → Edit)
3. 아래쪽 **Commit changes** 를 누릅니다. 1~2분 뒤 자료실에 나타납니다.

## `resources/index.json` 항목 예시

```json
{
  "id": "my-report",
  "category": "errata",
  "title": "『책 제목』 1판 정오표",
  "issued": "2026-12-26",
  "updated": "2026-12-26",
  "summary": "목록 카드에 보이는 한 줄 요약입니다.",
  "detail": "my-report.html",
  "files": [
    { "label": "정오표 내려받기 (엑셀 .xlsx)", "type": "XLSX", "href": "files/my-report.xlsx" }
  ]
}
```

- `category` 는 같은 파일 맨 위 `categories` 에 있는 `id` 가운데 하나를 씁니다.
  - `editions` 판본 대조 · `errata` 정오표 · `translation-notes` 번역 노트 · `references` 참고 자료
- `detail` 은 `resources/` 안에 만든 상세 HTML 파일 이름입니다. 없애면 카드의 [웹에서 보기] 가 간단한 요약 창으로 열립니다.
- `files` 는 여러 개 넣을 수 있고, 카드에 내려받기 버튼이 그만큼 생깁니다. `href` 는 `resources/` 기준 상대 경로입니다.
- 날짜는 `YYYY-MM-DD` 형식입니다.

## 파일 구성

```
resources/index.html                                    자료실 목록 페이지
resources/index.json                                    자료 목록 데이터 (이 파일만 고치면 됩니다)
resources/resources.js                                  목록·분류 필터·요약 창 동작
resources/sibbes-description-1639-vs-1862.html          첫 자료 상세 페이지
resources/files/sibbes-description-1639-vs-1862-summary.md  첫 자료 내려받기 파일
css/resources.css                                       자료실 전용 스타일
```
