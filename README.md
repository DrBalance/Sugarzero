# sugarzero

sugarzero.co.kr — 한의사 이원천의 당질제한 탐구 기록. Astro 정적 사이트, GitHub Pages 배포.

## 글
- 글 하나 = `src/content/posts/<영문-주소>.md` 파일 하나. DB 없음.
- 글은 보통 VoiceBlog의 **sugarzero 글쓰기 탭**에서 쓰고 발행합니다. 발행하면 이 저장소에 커밋되고, GitHub Actions가 1~2분 뒤 사이트에 반영합니다.
- 머리말: `title, description, date, updated, category, tags, sources, series, order, product_link, draft`
- `draft: true` 인 글은 사이트에 나오지 않습니다.

## 설정
- `src/data/site.ts` — 정체성 문장, 저자, 저서·번역서, 스레드 주소, 문의 주소, 애드센스 스위치
- `src/data/categories.json` — 카테고리 목록과 순서 (VoiceBlog 드롭다운도 이 파일을 읽습니다)

## 페이지
홈(최근 글), 글, 당질제한 가이드(카테고리·연재 목차), 카테고리, 태그, 검색(Pagefind), 소개, 문의, 개인정보처리방침, 이용약관, 사이트맵, robots.txt. 글 페이지의 "PDF로 저장"은 인쇄용 스타일로 메뉴·광고를 숨깁니다.

## 로컬
```
npm install
npm run dev      # 미리보기 (검색은 build 뒤에만 동작)
npm run build    # dist/ 생성 + 검색 색인
```

## 배포
1. Settings → Pages → Source: GitHub Actions
2. 도메인: Settings → Pages → Custom domain에 sugarzero.co.kr, 도메인 업체 DNS에 GitHub Pages 주소 등록
