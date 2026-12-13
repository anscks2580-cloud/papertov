/* ==========================================================================
   PAPERTOV — 사이트 콘텐츠 데이터 (2026-12 전체 개편)
   --------------------------------------------------------------------------
   이 파일 하나만 고치면 제작 사례, 가격, 제작 과정, 자주 묻는 질문, 문의 정보가
   모두 바뀝니다. 화면 코드(app.js)는 건드릴 필요가 없습니다.

   · 문자열은 '작은따옴표' 안에 씁니다. 따옴표 안에 ' 를 써야 하면 \' 로 씁니다.
   · 항목을 지우면 화면에서도 사라지고, 비워 두면('') 해당 부분이 표시되지 않습니다.
   ========================================================================== */

window.PAPERTOV_DATA = {

  /* ------------------------------------------------------------------ 브랜드 */
  brand: {
    name: '페이퍼토브',
    nameEn: 'PAPERTOV',
    owner: '송우찬, 송문찬',
    bizNumber: '574-01-04407',
    address: '',
    year: 2026,
  },

  /* ------------------------------------------------------------------ 문의 */
  contact: {
    email: '',
    phone: '',
    kakaoUrl: '',
    instagram: '',
    hours: '평일 10:00 – 19:00',
    responseNote: '남겨주신 연락처로 영업일 기준 하루 안에 연락드립니다.',
    telegramEndpoint: 'https://papertov-telegram.anscks2580.workers.dev',
    web3formsKey: '',
    mailSubject: '[페이퍼토브] 새 제작 문의',

    // 문의 폼 '업종' 선택지
    industries: ['교육·학원', '웨딩·스냅', '자동차 딜러', '필라테스·피트니스', '식품·반려동물', '패션·뷰티', '기타'],
    // 문의 폼 '필요한 것' 선택지 (여러 개 고를 수 있음)
    needs: ['홈페이지', '관리 시스템', '앱', '아직 잘 모르겠어요'],
  },

  /* ------------------------------------------------------------- 시연
     직접 눌러 볼 수 있는 시연 페이지. 비우면 시연 버튼이 사라집니다. */
  demo: {
    url: 'demo/snap/',
    label: '웨딩 스냅 계약 시스템 시연',
  },

  /* ------------------------------------------------------------- 제작 사례
     public: false 면 데이터만 남고 어디에도 보이지 않습니다.
     layers: 이 작업에 들어간 것 — 'web'(홈페이지), 'system'(관리 시스템), 'app'(앱)
     demo  : 직접 눌러 볼 수 있는 시연 주소 (선택)
     나머지 항목은 이전과 같습니다 (images, overview, palette, fonts, stack 등).
     ------------------------------------------------------------------------ */
  portfolio: [
    {
      id: 'math-academy',
      public: true,
      layers: ['web', 'system', 'app'],
      industry: '교육·학원',
      category: 'EDUCATION',
      categoryKo: '수학학원',
      title: 'Math Academy Platform',
      subtitle: '학원 홈페이지, 운영 시스템, 학생·학부모 앱',
      year: 2026,
      url: '',
      demo: '',
      screen: 'masked',
      screenNote: '학원명·연락처·주소를 가린 데모 화면입니다.',
      images: {
        label: '첫 화면',
        desktop: 'assets/img/portfolio/math-academy/desktop.webp',
        mobile: 'assets/img/portfolio/math-academy/mobile.webp',
        screens: [
          { label: '학원 소개', desktop: 'assets/img/portfolio/math-academy/about-desktop.webp', mobile: 'assets/img/portfolio/math-academy/about-mobile.webp' },
        ],
      },
      summary: '홈페이지로 시작해 학원 운영 전체를 옮겨 온 작업입니다. 상담 신청부터 출결, 숙제, 동영상 강의, 주간·월말 보고서까지 학원에서 매일 하는 일을 홈페이지 안에서 처리하고, 학생과 학부모는 앱으로 알림을 받습니다.',
      overview: {
        brand: '중등·고등 수학 전문 학원, 2개 관 운영',
        purpose: '흩어져 있던 학원 업무를 한 시스템으로 모으고, 학부모에게 바로 알리기',
        features: [
          '학원 소개, 입학 안내, 커리큘럼, 상담 신청 홈페이지',
          '원장, 관리부, 선생님, 조교, 학생, 학부모 역할별 로그인',
          '출결 패드 등원·하원 체크와 학부모 알림',
          '반별 시간표, 숙제·진도 입력과 숙제 체크',
          '동영상 강의 배정과 시청 진행률 관리',
          '주간성취도·월말보고서 작성과 학부모 발송',
          '학생·학부모 앱 (앱스토어·플레이스토어 출시, 숙제·출결 알림)',
        ],
        design: '흰 바탕에 학원 색을 포인트로, 업무 화면은 작고 촘촘하게',
      },
      palette: [
        { name: 'White', hex: '#FFFFFF' },
        { name: 'Gold', hex: '#F0C040' },
        { name: 'Ink', hex: '#1A1A1E' },
      ],
      fonts: ['Pretendard', '고운돋움'],
      stack: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'Cloud Functions', 'Vimeo API', 'Capacitor'],
    },
    {
      id: 'wedding-snap',
      public: true,
      layers: ['web', 'system', 'app'],
      industry: '웨딩·스냅',
      category: 'WEDDING',
      categoryKo: '웨딩 스냅',
      title: 'Wedding Snap Studio',
      subtitle: '촬영 브랜드 홈페이지와 계약 관리 시스템',
      year: 2026,
      url: '',
      demo: 'demo/snap/',
      screen: 'masked',
      screenNote: '브랜드명을 바꾸고 촬영 사진을 흐리게 처리한 데모 화면입니다.',
      images: {
        label: '갤러리',
        desktop: 'assets/img/portfolio/wedding-snap/desktop.webp',
        mobile: 'assets/img/portfolio/wedding-snap/mobile.webp',
        screens: [
          { label: '첫 화면', desktop: 'assets/img/portfolio/wedding-snap/home-desktop.webp', mobile: 'assets/img/portfolio/wedding-snap/home-mobile.webp' },
          { label: '상품 안내', desktop: 'assets/img/portfolio/wedding-snap/package-desktop.webp', mobile: 'assets/img/portfolio/wedding-snap/package-mobile.webp' },
        ],
      },
      summary: '사진이 먼저 보이는 갤러리 홈페이지 뒤에 계약 관리 시스템을 붙였습니다. 휴대폰으로 계약서를 만들어 링크로 보내면 고객이 직접 확인하고 서명하고, 서명된 계약서는 보관함과 예식 달력에 자동으로 들어갑니다.',
      overview: {
        brand: '웨딩 서브스냅·돌잔치 촬영 브랜드',
        purpose: '예약 문의부터 계약, 잔금, 예식 전 설문까지 휴대폰 하나로',
        features: [
          '웨딩홀별 갤러리, 상품 안내, 예약 안내, 이용 규정 페이지',
          '계약서 작성 → 고객 링크 → 고객 서명 → 보관함 자동 저장',
          '계약 확정 시 예식 달력 표시, 같은 날짜 중복 알림',
          '잔금 정산일 자동 계산과 매주 메신저 알림',
          '예식 전 고객 설문, 감사 카드 자동 제작',
          '사진 비율이 달라도 같은 자리에 들어가는 워터마크 도구',
          '첫 화면이 예식 달력인 관리자 앱',
        ],
        design: '클래식 세리프와 기하학 산세리프, 사진을 방해하지 않는 낮은 채도',
      },
      palette: [
        { name: 'Paper', hex: '#FBFAF7' },
        { name: 'Taupe', hex: '#9B8E7A' },
        { name: 'Ink', hex: '#1C1A17' },
      ],
      fonts: ['Cormorant Garamond', 'Jost', 'Noto Sans KR'],
      stack: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'Telegram Bot', 'Capacitor'],
    },
    {
      id: 'bmw-dealer',
      public: true,
      layers: ['web', 'system'],
      industry: '자동차 딜러',
      category: 'AUTOMOTIVE',
      categoryKo: '수입차 딜러',
      title: 'Import Car Dealer Platform',
      subtitle: '공식 딜러 홈페이지와 재고·보조금 관리',
      year: 2026,
      url: '',
      demo: '',
      screen: 'masked',
      screenNote: '브랜드명·딜러 이름·연락처·주소를 바꾼 데모 화면입니다. 실차 사진 자리는 딜러가 관리자 모드에서 직접 올리는 영역이라 비워 두었습니다.',
      images: {
        desktop: 'assets/img/portfolio/bmw-dealer/desktop.webp',
        mobile: 'assets/img/portfolio/bmw-dealer/mobile.webp',
        screens: [],
      },
      summary: '차를 고르기 전에 딜러를 먼저 믿게 만드는 홈페이지입니다. 재고 엑셀 파일을 올리면 즉시 출고 차량표가 자동으로 정리되고, 프로모션·사진·보조금 표는 딜러가 관리자 모드에서 직접 바꿉니다.',
      overview: {
        brand: '수입차 공식 딜러, 개인 세일즈 컨설턴트',
        purpose: '견적·시승 상담 전에 필요한 정보를 먼저 보여주고 상담 신청으로 연결',
        features: [
          '딜러 프로필과 유튜브 채널 영상 연동',
          '이달의 프로모션, 트림별 실차 사진 갤러리',
          '엑셀 재고 파일 업로드로 즉시 출고 차량표 자동 정리',
          '지역별 전기차 보조금 표 (엑셀 업로드로 갱신)',
          '서비스센터 입고 신청, 견적·상담 신청 접수',
          '관리자 모드에서 사진·문구·프로모션 직접 수정',
        ],
        design: '네이비 바탕에 블루 포인트, 표·검색·카드 중심으로 정돈',
      },
      palette: [
        { name: 'Navy', hex: '#0A1628' },
        { name: 'Paper', hex: '#F5F4F0' },
        { name: 'Blue', hex: '#5AA9E6' },
      ],
      fonts: ['Pretendard 계열 고딕', '세리프 영문 타이틀'],
      stack: ['HTML', 'CSS', 'JavaScript', 'Firebase Auth', 'Firestore', 'SheetJS'],
    },
    {
      id: 'pilates-arch',
      public: true,
      layers: ['web'],
      industry: '필라테스·피트니스',
      category: 'FITNESS',
      categoryKo: '필라테스',
      title: 'Arch Pilates Studio',
      subtitle: '소규모 프라이빗·그룹 필라테스 스튜디오',
      year: 2026,
      url: '',
      demo: '',
      screen: 'masked',
      screenNote: '상호·지역·강사 이름·리뷰 아이디를 가린 데모 화면입니다.',
      images: {
        desktop: 'assets/img/portfolio/pilates-arch/desktop.webp',
        mobile: 'assets/img/portfolio/pilates-arch/mobile.webp',
        screens: [],
      },
      summary: '아치형 도어와 베이지 톤 인테리어를 그대로 화면으로 옮긴 스튜디오 홈페이지입니다. 공간, 티칭 원칙, 프로그램, 시간표, 예약 안내를 차례로 보여주고 상담으로 이어지게 했습니다.',
      overview: {
        brand: '소규모 프라이빗·그룹 필라테스 스튜디오',
        purpose: '공간의 분위기와 수업의 전문성을 먼저 보여주고 체험·상담 문의로 연결',
        features: [
          '스튜디오 사진과 아치형 프레임으로 공간 소개',
          '목적별 추천 (재활, 산전산후, 체력증진, 다이어트)',
          '개인·듀엣·그룹 수업 구성과 주간 시간표',
          '카카오톡 상담 연결, 리뷰 직접 추가·수정',
        ],
        design: '크림·베이지 바탕에 골드 라인, 명조 제목과 아치 형태를 반복',
      },
      palette: [
        { name: 'Cream', hex: '#F7F2E7' },
        { name: 'Gold', hex: '#B7935F' },
        { name: 'Ink', hex: '#3E3529' },
      ],
      fonts: ['Noto Serif KR', 'Pretendard'],
      stack: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      id: 'dog-bakery',
      public: true,
      layers: ['web'],
      industry: '식품·반려동물',
      category: 'PET BAKERY',
      categoryKo: '수제간식 브랜드',
      title: 'Handmade Dog Bakery',
      subtitle: '강아지 케이크·수제간식 브랜드',
      year: 2026,
      url: '',
      demo: '',
      screen: 'masked',
      screenNote: '상호·대표자·연락처를 바꾼 데모 화면입니다.',
      images: {
        label: '첫 화면',
        desktop: 'assets/img/portfolio/dog-bakery/desktop.webp',
        mobile: 'assets/img/portfolio/dog-bakery/mobile.webp',
        screens: [
          { label: '수제간식', desktop: 'assets/img/portfolio/dog-bakery/menu-desktop.webp', mobile: 'assets/img/portfolio/dog-bakery/menu-mobile.webp' },
          { label: '케이크 크기', desktop: 'assets/img/portfolio/dog-bakery/cakes-desktop.webp', mobile: 'assets/img/portfolio/dog-bakery/cakes-mobile.webp' },
          { label: '리뷰', desktop: 'assets/img/portfolio/dog-bakery/reviews-desktop.webp', mobile: 'assets/img/portfolio/dog-bakery/reviews-mobile.webp' },
        ],
      },
      summary: '직접 만든다는 걸 믿게 하는 것이 핵심이었습니다. 브랜드 컬러인 노랑과 우드 브라운으로 밝고 둥근 화면을 만들고, 수제 이야기·케이크·수제간식·리뷰를 페이지별로 나눴습니다.',
      overview: {
        brand: '강아지 케이크·수제간식 공방',
        purpose: '수제 간식을 만드는 원칙을 보여주고 케이크 주문·상품 구매 문의로 연결',
        features: [
          '수제 이야기, 케이크, 수제간식, 리뷰, 클래스, 오시는 길 페이지',
          '반려견 실루엣으로 비교하는 케이크 크기 안내',
          '수제간식 메뉴와 스마트스토어 연결',
          '카카오톡·인스타그램·스마트스토어 플로팅 버튼',
        ],
        design: '브랜드 컬러 노랑과 우드 브라운, 밝은 톤의 둥근 형태',
      },
      palette: [
        { name: 'Yellow', hex: '#FFD900' },
        { name: 'Wood', hex: '#804C37' },
        { name: 'Butter', hex: '#FFF6CC' },
      ],
      fonts: ['Gowun Batang', 'Gowun Dodum', 'Cormorant Garamond'],
      stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    },

    /* ----- 비공개: public 을 true 로 바꾸면 바로 나타납니다 ----- */
    {
      id: 'benz-dealer',
      public: false,
      layers: ['web'],
      industry: '자동차 딜러',
      category: 'AUTOMOTIVE',
      categoryKo: '수입차 딜러',
      title: 'Mercedes-Benz Dealer',
      subtitle: '공식 딜러 세일즈 컨설턴트 홈페이지',
      year: 2026,
      url: '',
      demo: '',
      screen: 'masked',
      screenNote: '딜러 이름·연락처·주소를 바꾼 데모 화면입니다.',
      images: {
        desktop: 'assets/img/portfolio/benz-dealer/desktop.webp',
        mobile: 'assets/img/portfolio/benz-dealer/mobile.webp',
        screens: [],
      },
      summary: '차를 고르기 전에 사람을 먼저 믿게 만드는 딜러 홈페이지입니다. 브론즈 컬러와 명조체로 프리미엄 세단의 무게감을 담았습니다.',
      overview: {
        brand: '수입차 공식 딜러, 개인 세일즈 컨설턴트',
        purpose: '유튜브로 알게 된 고객이 신뢰를 갖고 상담 신청까지 이어지도록',
        features: ['좌우로 나뉜 첫 화면과 차량 프로모션 소개', '유튜브 채널 영상 연동', '상담 신청 폼, 이메일로 바로 접수'],
        design: '브론즈 포인트와 명조체 헤드라인, 쇼룸처럼 차분한 여백',
      },
      palette: [
        { name: 'Ivory', hex: '#F5F1EA' },
        { name: 'Charcoal', hex: '#23211E' },
        { name: 'Bronze', hex: '#A07A4C' },
      ],
      fonts: ['Fraunces', 'Noto Serif KR', 'Work Sans'],
      stack: ['HTML', 'CSS', 'JavaScript', 'Web3Forms', 'GitHub Pages'],
    },
  ],

  /* ------------------------------------------------------------- 제작 과정 */
  process: [
    { title: '상담', desc: '업종과 고객, 지금 손으로 하고 있는 일을 먼저 듣습니다. 홈페이지로 충분한지, 관리 시스템이나 앱까지 필요한지 함께 정합니다.', output: '제작 범위와 일정' },
    { title: '자료 분석', desc: '로고, 사진, 인스타그램, 지금 쓰는 엑셀과 종이 양식을 살펴보고 화면과 데이터 구조를 정합니다.', output: '컬러, 서체, 업무 흐름' },
    { title: '디자인', desc: '첫 화면과 가장 자주 쓸 관리 화면부터 시안으로 보여드립니다. 방향이 다른 시안을 함께 준비합니다.', output: '시안' },
    { title: '개발', desc: '확정된 디자인을 직접 코드로 옮기고 로그인, 데이터 저장, 알림을 연결합니다.', output: '작동하는 홈페이지와 시스템' },
    { title: '실사용 테스트', desc: '실제 업무 하루치를 넣어 보고 휴대폰에서 다시 확인합니다. 앱은 설치해서 알림까지 받아 봅니다.', output: '수정 목록' },
    { title: '오픈과 관리', desc: '도메인을 연결해 오픈하고, 쓰면서 생기는 요청은 같은 사람이 이어서 고칩니다.', output: '오픈, 월 관리' },
  ],

  /* ------------------------------------------------------------- 가격 */
  pricing: {
    note: 'VAT 별도. 도메인과 서버 사용료가 생기는 경우 별도이며, 정확한 견적은 상담 후 안내드립니다.',
    plans: [
      {
        id: 'basic',
        name: '홈페이지',
        label: '업체를 소개하는 반응형 홈페이지',
        price: '99',
        unit: '만 원부터',
        maintenance: '월 5만 원',
        period: '약 2주',
        features: [
          '업종에 맞춘 맞춤 디자인',
          '원페이지 또는 5페이지 이내',
          'PC, 태블릿, 휴대폰 반응형',
          '전화, 카카오톡, 인스타그램 연결',
          '상담 신청 접수와 알림',
          '검색 등록, 도메인 연결',
        ],
      },
      {
        id: 'standard',
        name: '홈페이지 + 로그인',
        label: '회원과 관리자가 들어오는 홈페이지',
        price: '149',
        unit: '만 원부터',
        maintenance: '월 7만 원',
        period: '약 3주',
        features: [
          '홈페이지 구성 전체',
          '회원·관리자 로그인',
          '비공개 페이지 (계약서, 자료실 등)',
          '갤러리, 공지 게시판',
        ],
      },
      {
        id: 'system',
        name: '관리 시스템',
        label: '매일 하는 업무를 홈페이지 안에서',
        price: '199',
        unit: '만 원부터',
        maintenance: '월 10만 원',
        period: '약 4–6주',
        featured: true,
        features: [
          '홈페이지 + 로그인 구성 전체',
          '사진, 문구, 가격 직접 수정',
          '데이터 저장과 역할별 화면',
          '예약·계약·출결 같은 업종 맞춤 업무',
          '엑셀 업로드, 자동 문서 만들기',
        ],
      },
    ],
    // 앱 추가 (어떤 구성에든 더할 수 있음)
    addons: [
      { name: '홈 화면 설치 앱', desc: '스토어 심사 없이 휴대폰 홈 화면에 아이콘으로 설치합니다. 열면 바로 로그인 화면이나 달력이 나옵니다.', price: '30만 원부터' },
      { name: '스토어 정식 앱', desc: '업체 이름으로 앱스토어·플레이스토어에 출시합니다. 앱 알림(푸시)을 보낼 수 있습니다.', price: '100만 원부터' },
    ],
    // 업종별로 미리 만들어 둔 구성
    packages: [
      { name: '웨딩 스냅 계약 시스템', desc: '계약서 작성, 고객 서명, 보관함, 예식 달력', price: '69만 원부터', link: 'demo/snap/', linkLabel: '시연해 보기' },
      { name: '학원 관리 시스템', desc: '홈페이지, 상담 접수, 영상 강의, 출결·숙제·보고서, 학부모 앱', price: '단계별 상담', link: '', linkLabel: '' },
    ],
  },

  /* ------------------------------------------------------------- 약속 */
  promises: [
    { title: '처음부터 직접 만듭니다', desc: '구매한 템플릿에 내용만 바꿔 넣지 않습니다. 화면과 데이터 구조부터 직접 설계합니다.' },
    { title: '만든 사람이 끝까지 답합니다', desc: '상담한 사람이 디자인하고 개발합니다. 중간에 담당자가 바뀌지 않습니다.' },
    { title: '쓰면서 같이 고칩니다', desc: '관리 시스템은 써 봐야 필요한 게 보입니다. 오픈 뒤 요청을 이어서 반영합니다.' },
    { title: '직접 고칠 수 있게 만듭니다', desc: '자주 바뀌는 내용은 관리 화면에서 바꿀 수 있게 만들고 사용법을 알려드립니다.' },
  ],

  /* ------------------------------------------------------------- 후기 (실제 고객 후기만) */
  reviews: [],

  /* ------------------------------------------------------------- 자주 묻는 질문 */
  faq: [
    { q: '홈페이지만 먼저 만들고, 관리 시스템은 나중에 붙일 수 있나요?', a: '네. 처음부터 나중에 붙일 수 있는 구조로 만듭니다. 홈페이지로 시작해서 필요한 업무가 생길 때 하나씩 더하는 분이 많습니다.' },
    { q: '관리 시스템으로 어떤 일까지 할 수 있나요?', a: '지금 엑셀이나 종이, 카톡으로 하고 있는 일이면 대부분 옮길 수 있습니다. 상담 접수, 계약서와 서명, 예약 달력, 출결, 숙제, 재고표, 보고서 발송 같은 일을 이미 만들어 운영하고 있습니다.' },
    { q: '앱은 꼭 앱스토어에 올려야 하나요?', a: '아닙니다. 홈 화면 설치 앱은 심사 없이 바로 쓸 수 있습니다. 업체 이름으로 스토어에 올리고 앱 알림까지 보내고 싶을 때 정식 앱으로 출시합니다.' },
    { q: '홈페이지를 고치면 앱도 따로 고쳐야 하나요?', a: '같은 데이터를 쓰도록 만들기 때문에 관리 화면에서 바꾼 내용은 홈페이지와 앱에 함께 반영됩니다.' },
    { q: '제작 기간은 얼마나 걸리나요?', a: '홈페이지는 보통 2주 안팎, 관리 시스템은 4–6주가 걸립니다. 스토어 정식 앱은 심사 기간이 더해집니다.' },
    { q: '사진이나 문구가 아직 준비되지 않았어요.', a: '괜찮습니다. 가지고 계신 자료를 보고 필요한 사진과 문구 목록을 정리해 드리고, 문구는 함께 다듬습니다.' },
    { q: '네이버와 구글 검색에 나오게 할 수 있나요?', a: '네이버 서치어드바이저와 구글 서치 콘솔 등록, 검색 결과와 공유 미리보기 설정까지 해 드립니다.' },
  ],
};
