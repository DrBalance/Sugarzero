// 사이트 전체 설정. 정체성 문장·연락처 등은 확정되면 여기만 고칩니다.
export const site = {
  name: 'sugarzero',
  title: 'sugarzero · 당질제한 탐구 기록',
  description: '한의사 이원천의 당질제한 탐구 기록',
  // 정체성 한 문장 (확정 후 입력). 소개 페이지와 저자 박스에 똑같이 쓰입니다.
  identity: '',
  author: {
    name: '이원천',
    role: '한의사',
    career: '17년 경력',
    // 저서·번역서 목록 (확정 후 입력)
    books: [] as { title: string; kind: '저서' | '번역서'; url?: string }[],
  },
  // 한의원 링크는 소개 페이지 한 곳에만 둡니다
  clinic: { name: '아침나라 한의원', url: 'https://morningnara.com' },
  threadsUrl: '', // 스레드 프로필 주소 (입력하면 글 끝에 링크가 붙습니다)
  contactEmail: '', // 문의 주소 (입력하면 문의 페이지에 보입니다)
  adsense: {
    enabled: false, // 승인 후 true
    client: '', // ca-pub-...
  },
};
