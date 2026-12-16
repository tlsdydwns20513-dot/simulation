export type EraId = '1960s' | '1970s' | '1980s' | '1990s' | '2000s' | '2010s' | '2020s';

export type CityLayerCategory = 'all' | 'industry' | 'housing' | 'transport';

export interface CityHotspot {
  id: string;
  eraId: EraId;
  yearMin: number;
  yearMax: number;
  label: string;
  category: Exclude<CityLayerCategory, 'all'>;
  x: number; // percentage 0-100 on simulation stage
  y: number; // percentage 0-100 on simulation stage
  whatIsIt: string;
  howItChangedLife: string;
  textbookFact: string;
}

export interface KeyEventItem {
  year: number;
  title: string;
  detail: string;
}

export interface GlossaryItem {
  term: string;
  meaning: string;
}

export interface EraData {
  id: EraId;
  decadeLabel: string;
  startYear: number;
  endYear: number;
  representativeYear: number;
  title: string;
  curriculumFocus: string;
  summary: string;
  textbookPoint: string;
  illustrationUrl: string;
  illustrationAlt: string;
  exports: string[];
  dailyLife: {
    housing: string;
    work: string;
    transport: string;
    everydayItem: string;
  };
  keyEvents: KeyEventItem[];
  glossary: GlossaryItem[];
}

export interface QuizQuestion {
  id: string;
  eraId: EraId;
  question: string;
  hint: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const ERAS: EraData[] = [
  {
    id: '1960s',
    decadeLabel: '1960년대',
    startYear: 1960,
    endYear: 1969,
    representativeYear: 1965,
    title: '경공업으로 시작한 경제 개발',
    curriculumFocus: '6학년 사회 · 경제개발 5개년 계획과 경공업 중심 성장',
    summary:
      '전쟁 이후 가난에서 벗어나기 위해 정부가 경제개발 5개년 계획을 세우고, 적은 자본으로도 많은 일자리를 만들 수 있는 가발·섬유·신발 같은 경공업을 키웠어요.',
    textbookPoint:
      '농촌에서 일자리를 찾아 도시로 떠나는 사람들이 늘어나면서(이촌향도) 서울과 큰 도시의 인구가 빠르게 늘기 시작했어요.',
    illustrationUrl: '/src/assets/images/era_1960_1970_korea_1797412164756.jpg',
    illustrationAlt: '1960~1970년대 고속도로와 초기 공장, 낮은 아파트가 함께 보이는 한국 도시 일러스트',
    exports: ['가발', '섬유·의류', '합판·신발'],
    dailyLife: {
      housing: '초가집, 기와집, 판잣집이 많았고 도시 변두리에 작은 집들이 모였어요.',
      work: '농업이 가장 많았지만 섬유·가발 공장에서 일하는 노동자가 크게 늘었어요.',
      transport: '비포장도로가 많았고, 시내버스와 자전거·손수레를 주로 이용했어요.',
      everydayItem: '라디오를 온 가족이 모여 들었고, 연탄을 때서 난방과 요리를 했어요.',
    },
    keyEvents: [
      { year: 1962, title: '제1차 경제개발 5개년 계획 시작', detail: '나라 경제를 계획적으로 키우기 위해 발전소와 공장을 짓기 시작했어요.' },
      { year: 1964, title: '수출 1억 달러 달성', detail: '가발과 옷, 합판 등을 외국에 팔아 처음으로 수출 1억 달러를 넘겼어요.' },
      { year: 1968, title: '경부고속도로 착공', detail: '서울과 부산을 잇는 우리나라 첫 장거리 고속도로 공사를 시작했어요.' },
    ],
    glossary: [
      { term: '경제개발 5개년 계획', meaning: '정부가 5년마다 목표를 세워 나라의 산업과 경제를 체계적으로 발전시킨 계획이에요.' },
      { term: '경공업', meaning: '섬유, 신발, 가발, 식료품처럼 가볍고 생활에 가까운 물건을 만드는 공업이에요.' },
      { term: '이촌향도', meaning: '농촌을 떠나 일자리와 교육 기회가 많은 도시로 사람들이 이동하는 현상이에요.' },
    ],
  },
  {
    id: '1970s',
    decadeLabel: '1970년대',
    startYear: 1970,
    endYear: 1979,
    representativeYear: 1975,
    title: '중화학 공업 육성과 한강의 기적',
    curriculumFocus: '6학년 사회 · 중화학 공업 발전과 국토·교통망 확충',
    summary:
      '경부고속도로가 열리고 철강, 배(조선), 자동차, 석유화학 같은 중화학 공업을 본격적으로 키워 수출 100억 달러를 이루었어요.',
    textbookPoint:
      '1974년 서울 지하철 1호선이 개통되고, 도시에 5층짜리 아파트 단지가 들어서면서 도시 생활 모습이 크게 달라졌어요.',
    illustrationUrl: '/src/assets/images/era_1960_1970_korea_1797412164756.jpg',
    illustrationAlt: '1970년대 경부고속도로와 제철소, 초기 아파트가 자리 잡은 발전 풍경',
    exports: ['철강', '선박(조선)', '섬유·초기 전자제품'],
    dailyLife: {
      housing: '농촌의 초가집이 지붕 개량으로 바뀌고, 도시에 초기 아파트 단지가 생겼어요.',
      work: '제철소, 조선소, 자동차 공장 등 큰 공장과 건설 현장에서 일하는 사람이 많아졌어요.',
      transport: '경부고속도로 개통, 서울 지하철 1호선 개통, 국산 자동차(포니)가 달렸어요.',
      everydayItem: '집집마다 흑백 텔레비전과 선풍기, 전기밥솥이 보급되기 시작했어요.',
    },
    keyEvents: [
      { year: 1970, title: '경부고속도로 전 구간 개통', detail: '서울에서 부산까지 이동 시간이 크게 줄어 물건과 사람이 빠르게 오갔어요.' },
      { year: 1973, title: '포항종합제철 1기 준공', detail: '산업의 쌀이라 불리는 철을 직접 생산해 자동차·배 산업의 바탕이 되었어요.' },
      { year: 1974, title: '서울 지하철 1호선 개통', detail: '땅 밑으로 달리는 전철이 생겨 많은 시민이 빠르게 출퇴근할 수 있었어요.' },
      { year: 1977, title: '수출 100억 달러 달성', detail: '중화학 공업 성장에 힘입어 세계가 놀랄 만큼 빠르게 수출이 늘었어요.' },
    ],
    glossary: [
      { term: '중화학 공업', meaning: '철강, 기계, 조선, 자동차, 석유화학처럼 무겁고 큰 기술과 자본이 필요한 공업이에요.' },
      { term: '한강의 기적', meaning: '전쟁의 어려움을 딛고 짧은 기간 안에 눈부신 경제 발전을 이룬 모습을 뜻해요.' },
      { term: '새마을 운동', meaning: '1970년대에 농촌 환경을 고치고 소득을 높이기 위해 전국적으로 펼친 운동이에요.' },
    ],
  },
  {
    id: '1980s',
    decadeLabel: '1980년대',
    startYear: 1980,
    endYear: 1989,
    representativeYear: 1986,
    title: '첨단 기술 산업 시작과 88 서울 올림픽',
    curriculumFocus: '6학년 사회 · 전자·반도체 산업 도약과 국제 행사 개최',
    summary:
      '반도체·컴퓨터·컬러TV 같은 기술 중심 산업이 빠르게 자랐고, 1988년 서울 올림픽을 성공적으로 열어 대한민국을 세계에 널리 알렸어요.',
    textbookPoint:
      '국민 소득이 늘면서 자가용(마이카)과 컬러TV, 세탁기, 전화기가 가정에 널리 퍼지고 15층 안팎의 대단지 아파트가 많아졌어요.',
    illustrationUrl: '/src/assets/images/era_1980_1990_korea_1797412164768.jpg',
    illustrationAlt: '1980년대 한강변 63빌딩과 올림픽 주경기장, 대단지 아파트가 어우러진 서울 풍경',
    exports: ['반도체·전자제품', '자동차', '선박·섬유'],
    dailyLife: {
      housing: '15층 이상의 대단지 고층 아파트가 서울과 큰 도시에 크게 늘어났어요.',
      work: '공장뿐 아니라 연구소, 무역 회사, 백화점 같은 서비스업 일자리가 크게 늘었어요.',
      transport: '집집마다 승용차를 갖는 "마이카 시대"가 열리고 지하철 노선이 더 넓어졌어요.',
      everydayItem: '컬러 텔레비전, VTR, 전자레인지, 가정용 컴퓨터가 보급되기 시작했어요.',
    },
    keyEvents: [
      { year: 1983, title: '반도체 메모리 개발 성공', detail: '우리나라 기술로 반도체를 만들어 첨단 전자 산업의 문을 열었어요.' },
      { year: 1985, title: '여의도 63빌딩 완공', detail: '당시 아시아에서 가장 높은 빌딩이 세워져 도시의 스카이라인이 높아졌어요.' },
      { year: 1988, title: '제24회 서울 올림픽 개최', detail: '한강 정비와 지하철 확충 등 도시 모습이 한 단계 발전하고 국제 위상이 높아졌어요.' },
    ],
    glossary: [
      { term: '3저 호황', meaning: '기름값(저유가)·이자(저금리)·원화 가치(저달러)가 낮아 우리나라 수출이 크게 늘었던 시기예요.' },
      { term: '반도체', meaning: '컴퓨터, 스마트폰, 가전제품의 두뇌 역할을 하는 아주 작은 전자 부품이에요.' },
      { term: '마이카 시대', meaning: '국민 소득이 높아지면서 일반 가정에서도 자가용 자동차를 많이 타게 된 시대를 말해요.' },
    ],
  },
  {
    id: '1990s',
    decadeLabel: '1990년대',
    startYear: 1990,
    endYear: 1999,
    representativeYear: 1996,
    title: '정보화·세계화와 외환 위기 극복',
    curriculumFocus: '6학년 사회 · 세계화·정보화 사회 진입과 1997년 IMF 외환 위기 극복',
    summary:
      '인터넷과 휴대전화가 퍼지며 정보화 시대가 열렸고 OECD에 가입했지만, 1997년 외환 위기를 맞자 온 국민이 금 모으기 운동으로 힘을 모아 이겨냈어요.',
    textbookPoint:
      '수도권에 분당·일산 같은 1기 신도시가 만들어지고 테헤란로에 유리 고층 빌딩과 IT 벤처 기업들이 늘어났어요.',
    illustrationUrl: '/src/assets/images/era_1980_1990_korea_1797412164768.jpg',
    illustrationAlt: '1990년대 신도시 고층 아파트와 정보통신 빌딩이 늘어난 도시 모습',
    exports: ['반도체', '자동차', '정보통신 기기·선박'],
    dailyLife: {
      housing: '신도시에 20~30층 고층 아파트가 빽빽이 들어서고 대형 할인마트가 생겼어요.',
      work: '컴퓨터로 일하는 사무직과 벤처 기업, IT·서비스업 일자리가 크게 늘었어요.',
      transport: '도시 외곽을 잇는 순환도로와 광역 버스, 지하철이 촘촘해졌어요.',
      everydayItem: '집집마다 컴퓨터와 인터넷, 삐삐와 폴더형 휴대전화가 빠르게 퍼졌어요.',
    },
    keyEvents: [
      { year: 1991, title: '1기 신도시 입주 시작', detail: '분당·일산 등에 계획된 주거 도시가 만들어져 많은 가족이 새 아파트로 옮겼어요.' },
      { year: 1996, title: 'OECD(경제협력개발기구) 가입', detail: '선진국들의 경제 모임에 가입하며 세계 속 한국 경제의 위상이 커졌어요.' },
      { year: 1997, title: 'IMF 외환 위기 발생', detail: '외화가 부족해 큰 경제 어려움을 겪고 많은 기업과 가정이 힘든 시기를 보냈어요.' },
      { year: 1998, title: '금 모으기 운동 전개', detail: '국민들이 집의 돌반지와 금붙이를 모아 나라 빚을 갚는 데 힘을 보탰어요.' },
    ],
    glossary: [
      { term: '외환 위기(IMF)', meaning: '1997년 나라에 외국 돈(달러)이 부족해져 국제통화기금(IMF)의 도움을 받아야 했던 경제 위기예요.' },
      { term: '금 모으기 운동', meaning: '외환 위기를 극복하기 위해 온 국민이 자발적으로 금을 모아 나라 경제를 살린 시민 운동이에요.' },
      { term: '정보화 사회', meaning: '컴퓨터와 인터넷으로 정보와 지식을 빠르게 주고받으며 가치가 만들어지는 사회예요.' },
    ],
  },
  {
    id: '2000s',
    decadeLabel: '2000년대',
    startYear: 2000,
    endYear: 2009,
    representativeYear: 2005,
    title: 'IT 강국 도약과 생태 도시로의 변화',
    curriculumFocus: '6학년 사회 · 초고속 인터넷·KTX 개통과 삶의 질을 높이는 도시 변화',
    summary:
      '세계 최고 수준의 초고속 인터넷과 휴대전화·디스플레이 기술로 IT 강국이 되었고, 2004년 KTX 개통으로 전국이 반나절 생활권이 되었어요.',
    textbookPoint:
      '청계천을 자연 하천으로 복원하고 한강 공원을 가꾸는 등 회색 콘크리트 도시에서 사람과 자연이 함께 숨 쉬는 도시로 바뀌기 시작했어요.',
    illustrationUrl: '/src/assets/images/era_2000_2010_korea_1797412165307.jpg',
    illustrationAlt: '2000년대 KTX 고속열차와 복원된 도심 하천 산책로가 어우러진 현대 도시 일러스트',
    exports: ['반도체·LCD 디스플레이', '휴대전화', '자동차·선박'],
    dailyLife: {
      housing: '초고층 주상복합 아파트가 등장하고, 아파트 단지 안에 공원과 놀이터가 잘 꾸며졌어요.',
      work: '온라인 쇼핑, 게임, 디지털 콘텐츠 등 인터넷을 활용한 산업이 크게 성장했어요.',
      transport: '시속 300km로 달리는 KTX 고속철도가 개통되어 서울과 부산을 2시간대에 오가요.',
      everydayItem: '초고속 인터넷, MP3 플레이어, 디지털 카메라, 내비게이션을 널리 사용했어요.',
    },
    keyEvents: [
      { year: 2001, title: 'IMF 구제금융 조기 상환 완료', detail: '국민들의 노력으로 예정보다 약 3년 일찍 빌린 돈을 모두 갚았어요.' },
      { year: 2002, title: '2002 한일 월드컵 개최', detail: '온 국민이 함께 응원하며 대한민국의 역동적인 모습을 세계에 보여주었어요.' },
      { year: 2004, title: 'KTX 고속철도 개통', detail: '전국 주요 도시가 빠르고 편리하게 연결되어 교류가 훨씬 활발해졌어요.' },
      { year: 2005, title: '청계천 생태 하천 복원', detail: '덮여 있던 콘크리트 고가도로를 걷어내고 맑은 물이 흐르는 시민 휴식 공간을 만들었어요.' },
    ],
    glossary: [
      { term: '반나절 생활권', meaning: 'KTX 고속철도와 고속도로 덕분에 전국 어디든 반나절 안에 오갈 수 있게 된 생활 범위예요.' },
      { term: '자유 무역 협정(FTA)', meaning: '나라와 나라 사이에 관세(세금)를 줄이거나 없애 자유롭게 물건을 사고팔기로 한 약속이에요.' },
      { term: '한류', meaning: '한국의 드라마, 음악, 영화 등 문화 콘텐츠가 세계 여러 나라에서 사랑받는 현상이에요.' },
    ],
  },
  {
    id: '2010s',
    decadeLabel: '2010년대',
    startYear: 2010,
    endYear: 2019,
    representativeYear: 2016,
    title: '스마트폰 일상화와 K-콘텐츠 세계화',
    curriculumFocus: '6학년 사회 · 무역 1조 달러 달성, 모바일 경제와 문화 산업 성장',
    summary:
      '세계에서 9번째로 무역 규모 1조 달러를 달성했고, 스마트폰 앱으로 쇼핑·결제·배달을 하는 모바일 경제와 K-POP·영화 같은 문화 산업이 세계를 누볐어요.',
    textbookPoint:
      '123층 롯데월드타워처럼 도시 건물이 더욱 높아지는 한편, 도시 재생과 전기차·태양광 같은 친환경 에너지도 늘어나기 시작했어요.',
    illustrationUrl: '/src/assets/images/era_2000_2010_korea_1797412165307.jpg',
    illustrationAlt: '2010년대 초고층 빌딩과 공원, 고속철도가 어우러진 대한민국 도시 풍경',
    exports: ['메모리 반도체', '자동차·전기차 부품', 'K-콘텐츠·화장품·바이오'],
    dailyLife: {
      housing: '스마트 홈 기능과 공원형 단지를 갖춘 아파트, 도시 재생으로 새로 꾸민 동네가 늘었어요.',
      work: '앱 개발자, 온라인 판매자, 영상·음악 크리에이터 등 새로운 직업이 많이 생겼어요.',
      transport: '버스 도착 안내 시스템, 공유 자전거, 전기자동차와 충전소가 도시 곳곳에 생겼어요.',
      everydayItem: '손안의 컴퓨터인 스마트폰 하나로 길 찾기, 결제, 공부를 모두 해결하게 되었어요.',
    },
    keyEvents: [
      { year: 2011, title: '무역 1조 달러 달성', detail: '수출과 수입을 합쳐 1조 달러를 넘기며 세계적인 무역 강국이 되었어요.' },
      { year: 2014, title: '전기차·신재생 에너지 확산', detail: '환경을 지키기 위해 태양광 발전과 전기자동차 보급이 본격화되었어요.' },
      { year: 2017, title: '롯데월드타워 개장 (123층)', detail: '국내에서 가장 높은 초고층 빌딩이 세워져 현대 도시의 기술력을 보여주었어요.' },
    ],
    glossary: [
      { term: '무역 1조 달러', meaning: '한 해 동안 외국에 판 물건(수출)과 사 온 물건(수입) 금액을 합해 1조 달러가 넘은 기록이에요.' },
      { term: '플랫폼 경제', meaning: '스마트폰 앱이나 온라인 장터처럼 사람과 서비스를 연결해 가치를 만드는 경제예요.' },
      { term: '도시 재생', meaning: '오래된 동네를 모두 허물지 않고, 주민과 지역 문화를 살리면서 새롭게 고쳐 나가는 일이에요.' },
    ],
  },
  {
    id: '2020s',
    decadeLabel: '2020년대',
    startYear: 2020,
    endYear: 2025,
    representativeYear: 2024,
    title: '인공지능(AI)·친환경·미래 첨단 경제',
    curriculumFocus: '6학년 사회 · 디지털 전환, 탄소 중립과 지속 가능한 미래 경제',
    summary:
      '인공지능(AI), 로봇, 이차전지, 바이오, 우주항공(누리호) 같은 첨단 산업이 중심이 되고, 지구 환경을 지키는 탄소 중립과 친환경 스마트 도시를 만들어 가고 있어요.',
    textbookPoint:
      '경제 성장만큼 환경 보호, 일과 삶의 균형, 이웃과 함께 나누는 지속 가능한 발전이 중요해졌어요.',
    illustrationUrl: '/src/assets/images/era_2020_future_korea_1797412165954.jpg',
    illustrationAlt: '2020년대 옥상 정원과 태양광 패널, 자율주행 전기버스가 달리는 친환경 스마트 도시 일러스트',
    exports: ['AI용 고성능 반도체', '전기차·이차전지', '바이오·K-컬처·방산'],
    dailyLife: {
      housing: '태양광과 에너지 절약 기술, 옥상 정원을 갖춘 친환경 스마트 건물이 늘고 있어요.',
      work: '인공지능(AI)과 로봇을 활용해 더 안전하고 창의적인 일을 하는 시대가 되었어요.',
      transport: '전기·수소버스와 자율주행 셔틀이 달리고, 도심 항공 모빌리티(UAM)도 연구·시험 중이에요.',
      everydayItem: '태블릿과 AI 학습 도구, 무인 주문기(키오스크), 모바일 결제가 일상이 되었어요.',
    },
    keyEvents: [
      { year: 2021, title: 'UNCTAD 선진국 지위 공식 인정', detail: '원조를 받던 나라에서 세계 경제를 이끄는 선진국으로 공식 인정받았어요.' },
      { year: 2022, title: '한국형 발사체 누리호 발사 성공', detail: '우리 기술로 만든 우주 로켓을 쏘아 올려 우주항공 산업의 새 문을 열었어요.' },
      { year: 2024, title: '탄소 중립·AI·그린 시티 전환 가속', detail: '친환경 에너지와 인공지능 기술을 결합해 더 깨끗하고 편리한 도시를 만들고 있어요.' },
    ],
    glossary: [
      { term: '지속 가능한 발전', meaning: '오늘날 우리만 잘사는 것이 아니라 미래 세대와 자연환경까지 함께 지키며 발전하는 것이에요.' },
      { term: '탄소 중립', meaning: '이산화탄소 배출량을 최대한 줄이고 숲이나 기술로 흡수해 실질적 배출량을 0으로 만드는 노력이에요.' },
      { term: '첨단 미래 산업', meaning: '인공지능(AI), 로봇, 바이오, 우주항공, 이차전지처럼 높은 기술이 필요한 새로운 산업이에요.' },
    ],
  },
];

export const CITY_HOTSPOTS: CityHotspot[] = [
  // 1960s
  {
    id: 'hs-1960-thatch',
    eraId: '1960s',
    yearMin: 1960,
    yearMax: 1969,
    label: '초가집과 골목 마을',
    category: 'housing',
    x: 20,
    y: 72,
    whatIsIt: '1960년대 도시 외곽과 시골에 많았던 낮은 초가집·단층 집이에요.',
    howItChangedLife: '전기와 수도가 부족해 연탄을 때고 공동 우물을 쓰던 소박한 생활을 했어요.',
    textbookFact: '1960년대 말 일자리를 찾아 도시로 온 사람들이 늘어나며 주거 문제가 큰 과제가 되었어요.',
  },
  {
    id: 'hs-1960-textile',
    eraId: '1960s',
    yearMin: 1960,
    yearMax: 1969,
    label: '가발·섬유 공장',
    category: 'industry',
    x: 68,
    y: 66,
    whatIsIt: '옷감, 신발, 가발을 만들어 외국에 수출하던 1960년대 대표 경공업 공장이에요.',
    howItChangedLife: '많은 젊은이들이 공장에서 일하며 돈을 벌어 가족을 돕고 나라 경제를 일으켰어요.',
    textbookFact: '자본이 적고 일손이 풍부했던 1960년대에는 경공업이 수출의 중심이었어요.',
  },
  {
    id: 'hs-1960-road',
    eraId: '1960s',
    yearMin: 1960,
    yearMax: 1969,
    label: '흙길과 시내버스',
    category: 'transport',
    x: 47,
    y: 84,
    whatIsIt: '아스팔트가 깔리기 전 비포장 흙길 위를 달리던 초기 버스와 자전거·손수레예요.',
    howItChangedLife: '도시간 이동에 하루 종일 걸릴 만큼 교통이 불편해 1968년 경부고속도로 공사를 시작했어요.',
    textbookFact: '고속도로 건설은 물건과 사람을 빠르게 실어 날라 경제 발전의 밑바탕이 되었어요.',
  },

  // 1970s
  {
    id: 'hs-1970-steel',
    eraId: '1970s',
    yearMin: 1970,
    yearMax: 1979,
    label: '제철소와 조선소',
    category: 'industry',
    x: 78,
    y: 60,
    whatIsIt: '뜨거운 쇳물로 철을 만들고 큰 배를 짓는 1970년대 중화학 공업 단지예요.',
    howItChangedLife: '우리 손으로 철과 배, 기계를 만들면서 수출이 100억 달러까지 껑충 뛰었어요.',
    textbookFact: '정부는 1973년부터 중화학 공업 육성 선언을 통해 철강·조선·자동차·화학 산업을 키웠어요.',
  },
  {
    id: 'hs-1970-apt',
    eraId: '1970s',
    yearMin: 1970,
    yearMax: 1979,
    label: '5층 주공아파트',
    category: 'housing',
    x: 24,
    y: 64,
    whatIsIt: '도시에 모인 많은 가족이 살 수 있도록 5층 높이로 지은 초기 아파트 단지예요.',
    howItChangedLife: '집 안에 수세식 화장실과 수도, 난방이 갖추어져 생활이 훨씬 편리해졌어요.',
    textbookFact: '1970년대부터 한강 주변과 강남 지역에 아파트 단지가 본격적으로 생겨났어요.',
  },
  {
    id: 'hs-1970-subway',
    eraId: '1970s',
    yearMin: 1970,
    yearMax: 1979,
    label: '경부고속도로·지하철 1호선',
    category: 'transport',
    x: 50,
    y: 84,
    whatIsIt: '1970년 개통한 경부고속도로와 1974년 달리기 시작한 서울 지하철 1호선, 국산차 포니예요.',
    howItChangedLife: '출퇴근과 전국 이동 시간이 반 이상 줄어들어 사람들의 생활 범위가 넓어졌어요.',
    textbookFact: '도로와 철도 같은 사회 간접 자본(SOC)은 공장이 물건을 실어 나르는 데 꼭 필요했어요.',
  },

  // 1980s
  {
    id: 'hs-1980-63',
    eraId: '1980s',
    yearMin: 1980,
    yearMax: 1989,
    label: '63빌딩과 반도체 연구소',
    category: 'industry',
    x: 68,
    y: 44,
    whatIsIt: '1985년 완공된 국내 최고층 63빌딩과 첨단 반도체 기술을 개발하던 연구·산업 건물이에요.',
    howItChangedLife: '컴퓨터·컬러TV·반도체 같은 기술 산업이 커지며 일자리의 수준도 함께 높아졌어요.',
    textbookFact: '1980년대에는 경공업·중화학 공업을 넘어 반도체·전자 같은 기술 집약 산업이 자랐어요.',
  },
  {
    id: 'hs-1980-olympic',
    eraId: '1980s',
    yearMin: 1980,
    yearMax: 1989,
    label: '88 서울 올림픽 주경기장',
    category: 'housing',
    x: 44,
    y: 62,
    whatIsIt: '1988년 세계 160개 나라 선수들이 모였던 서울 올림픽 주경기장과 대단지 아파트예요.',
    howItChangedLife: '한강 공원이 만들어지고 거리가 깨끗하게 정비되어 시민들의 여가 생활이 풍부해졌어요.',
    textbookFact: '88 서울 올림픽을 계기로 대한민국의 발전된 모습이 전 세계에 알려졌어요.',
  },
  {
    id: 'hs-1980-mycar',
    eraId: '1980s',
    yearMin: 1980,
    yearMax: 1989,
    label: '마이카(자가용) 물결',
    category: 'transport',
    x: 54,
    y: 85,
    whatIsIt: '넓어진 도로 위를 가득 채운 국산 승용차들과 늘어난 지하철 노선이에요.',
    howItChangedLife: '가족들이 주말에 자가용을 타고 여행을 떠나는 새로운 생활 문화가 생겨났어요.',
    textbookFact: '소득 증가와 자동차 생산 기술 발전 덕분에 일반 가정에서도 자동차를 많이 사게 되었어요.',
  },

  // 1990s
  {
    id: 'hs-1990-venture',
    eraId: '1990s',
    yearMin: 1990,
    yearMax: 1999,
    label: 'IT 벤처 빌딩과 금 모으기',
    category: 'industry',
    x: 72,
    y: 46,
    whatIsIt: '인터넷·정보통신 기업들이 모인 유리 빌딩과 1997년 외환 위기 때 국민이 참여한 금 모으기예요.',
    howItChangedLife: '인터넷과 휴대전화가 빠르게 퍼졌고, 경제 위기도 온 국민의 힘으로 극복해 냈어요.',
    textbookFact: '1997년 외환 위기 때 국민들이 자발적으로 금을 모아 나라의 빚을 갚는 데 큰 힘을 보탰어요.',
  },
  {
    id: 'hs-1990-newtown',
    eraId: '1990s',
    yearMin: 1990,
    yearMax: 1999,
    label: '1기 신도시 고층 아파트',
    category: 'housing',
    x: 22,
    y: 52,
    whatIsIt: '분당·일산 등에 학교, 공원, 상가가 함께 계획되어 세워진 25층 안팎의 고층 아파트예요.',
    howItChangedLife: '집 부족 문제를 해결하고 도시 주변에 쾌적한 주거 공간이 넓어졌어요.',
    textbookFact: '대도시 인구가 늘어나자 정부는 계획적으로 도로와 공원을 갖춘 신도시를 건설했어요.',
  },
  {
    id: 'hs-1990-info',
    eraId: '1990s',
    yearMin: 1990,
    yearMax: 1999,
    label: '신도시 도로망과 광역교통',
    category: 'transport',
    x: 48,
    y: 84,
    whatIsIt: '서울과 신도시를 빠르게 연결하는 넓은 도로와 도시 외곽 순환 고속도로예요.',
    howItChangedLife: '신도시에 살면서 도심으로 출퇴근하거나 통학하는 생활 방식이 자리 잡았어요.',
    textbookFact: '1990년대에는 교통망과 초고속 통신망이 함께 깔리며 정보화 사회가 본격화되었어요.',
  },

  // 2000s
  {
    id: 'hs-2000-ktx',
    eraId: '2000s',
    yearMin: 2000,
    yearMax: 2009,
    label: 'KTX 고속철도',
    category: 'transport',
    x: 48,
    y: 72,
    whatIsIt: '2004년 개통해 시속 300km로 전국을 달리는 우리나라의 고속열차예요.',
    howItChangedLife: '서울에서 부산까지 2시간 40분대에 도착해 전국이 반나절 생활권이 되었어요.',
    textbookFact: 'KTX 개통은 지역 간 교류를 늘리고 우리나라 철도 기술 수준을 세계에 알렸어요.',
  },
  {
    id: 'hs-2000-stream',
    eraId: '2000s',
    yearMin: 2000,
    yearMax: 2009,
    label: '청계천 생태 복원',
    category: 'housing',
    x: 34,
    y: 66,
    whatIsIt: '회색 고가도로를 없애고 맑은 물과 산책로, 초록 식물을 되살린 도심 생태 하천이에요.',
    howItChangedLife: '자동차 중심의 도시에서 사람이 걷고 쉬기 좋은 친환경 도시로 바뀌기 시작했어요.',
    textbookFact: '2000년대에는 경제 성장뿐 아니라 환경과 시민의 삶의 질을 높이는 도시 변화가 이루어졌어요.',
  },
  {
    id: 'hs-2000-it',
    eraId: '2000s',
    yearMin: 2000,
    yearMax: 2009,
    label: 'IT·디스플레이 수출 타워',
    category: 'industry',
    x: 74,
    y: 44,
    whatIsIt: '반도체, 휴대전화, LCD 화면, 온라인 게임 등 IT 기술을 이끈 첨단 산업 빌딩이에요.',
    howItChangedLife: '세계 최고 수준의 초고속 인터넷으로 온라인 쇼핑과 디지털 문화가 일상이 되었어요.',
    textbookFact: '2000년대 한국은 IT 강국으로 자리매김하고 드라마·음악 등 한류가 세계로 퍼졌어요.',
  },

  // 2010s
  {
    id: 'hs-2010-lotte',
    eraId: '2010s',
    yearMin: 2010,
    yearMax: 2019,
    label: '초고층 랜드마크(123층)',
    category: 'industry',
    x: 74,
    y: 34,
    whatIsIt: '2017년 완공된 123층 높이의 초고층 빌딩으로 첨단 건축·문화·관광의 중심지예요.',
    howItChangedLife: '스마트폰 결제, K-콘텐츠 공연, 온라인 플랫폼 서비스가 일상 속에 깊숙이 들어왔어요.',
    textbookFact: '2011년 무역 1조 달러를 달성하며 세계 9번째 무역 대국으로 성장했어요.',
  },
  {
    id: 'hs-2010-solar',
    eraId: '2010s',
    yearMin: 2010,
    yearMax: 2019,
    label: '친환경 공원 아파트·태양광',
    category: 'housing',
    x: 24,
    y: 52,
    whatIsIt: '지상에 차가 없는 공원형 아파트 단지와 건물 옥상에 설치된 태양광 발전 패널이에요.',
    howItChangedLife: '어린이들이 단지 안에서 안전하게 뛰놀고, 재생 에너지를 직접 만드는 집이 늘었어요.',
    textbookFact: '기후 변화에 대응하기 위해 신재생 에너지와 친환경 주거 환경이 중요해졌어요.',
  },
  {
    id: 'hs-2010-ev',
    eraId: '2010s',
    yearMin: 2010,
    yearMax: 2019,
    label: '전기자동차와 공유 자전거',
    category: 'transport',
    x: 50,
    y: 85,
    whatIsIt: '기름 대신 전기로 달리는 자동차와 도시 곳곳에서 빌려 타는 공유 자전거 도로예요.',
    howItChangedLife: '자동차 매연이 줄고, 스마트폰 앱으로 버스·지하철·자전거를 쉽게 연결해 타요.',
    textbookFact: '친환경 교통수단 확대는 대기 오염을 줄이고 미래 자동차 산업을 키우는 힘이 되었어요.',
  },

  // 2020s
  {
    id: 'hs-2020-green',
    eraId: '2020s',
    yearMin: 2020,
    yearMax: 2025,
    label: '수직 정원·AI 스마트 빌딩',
    category: 'industry',
    x: 74,
    y: 36,
    whatIsIt: '건물 벽면과 옥상에 나무를 심고 AI가 에너지를 아껴 쓰는 미래형 스마트 빌딩이에요.',
    howItChangedLife: '인공지능, 로봇, 바이오, 우주항공(누리호) 같은 첨단 산업이 우리 경제를 이끌어요.',
    textbookFact: '대한민국은 2021년 선진국으로 공식 인정받고 탄소 중립과 첨단 기술 발전을 함께 추진해요.',
  },
  {
    id: 'hs-2020-ecohome',
    eraId: '2020s',
    yearMin: 2020,
    yearMax: 2025,
    label: '탄소 중립 스마트 주거 단지',
    category: 'housing',
    x: 24,
    y: 52,
    whatIsIt: '태양광·풍력 에너지를 쓰고 미세먼지를 줄이는 도시 숲으로 둘러싸인 주거 단지예요.',
    howItChangedLife: '집 안 가전제품을 AI로 관리하고 깨끗한 공원과 한강 숲을 가까이에서 누려요.',
    textbookFact: '미래 세대를 위해 환경을 지키며 발전하는 "지속 가능한 발전"이 핵심 목표예요.',
  },
  {
    id: 'hs-2020-uam',
    eraId: '2020s',
    yearMin: 2020,
    yearMax: 2025,
    label: '자율주행 셔틀과 도심 항공(UAM)',
    category: 'transport',
    x: 52,
    y: 84,
    whatIsIt: '스스로 운전하는 전기 자율주행 버스, 그리고 하늘을 날아 이동하는 도심 항공(UAM)이에요.',
    howItChangedLife: '교통 체증과 배기가스를 줄이면서 누구나 더 안전하고 편리하게 이동할 수 있어요.',
    textbookFact: '이차전지, 자율주행 AI, 친환경 모빌리티는 2020년대 우리나라의 대표 성장 산업이에요.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    eraId: '1960s',
    question: '1960년대 우리나라가 경제 발전을 시작할 때, 주로 외국에 만들어 판 물건(경공업)은 무엇일까요?',
    hint: '적은 돈과 많은 일손으로 만들 수 있는 생활용품이었어요.',
    options: ['반도체와 스마트폰', '가발, 섬유(옷), 신발', '대형 유조선과 자동차', '인공지능 로봇'],
    correctIndex: 1,
    explanation: '1960년대에는 자본과 기술이 부족했지만 일할 사람이 많아 가발, 섬유, 합판, 신발 같은 경공업 제품을 수출했어요.',
  },
  {
    id: 'q2',
    eraId: '1960s',
    question: '1960~70년대 농촌을 떠나 일자리를 찾아 도시로 사람들이 모여든 현상을 무엇이라고 부르나요?',
    hint: '교과서에 나오는 네 글자 한자어예요!',
    options: ['탄소 중립', '이촌향도', '3저 호황', '도시 재생'],
    correctIndex: 1,
    explanation: '농촌을 떠나(이촌) 도시로 향한다(향도)는 뜻의 "이촌향도" 현상으로 서울과 대도시 인구가 빠르게 늘었어요.',
  },
  {
    id: 'q3',
    eraId: '1970s',
    question: '1970년대에 우리나라가 집중적으로 키운 "중화학 공업"에 알맞지 않은 것은 무엇인가요?',
    hint: '철, 배, 자동차처럼 크고 무거운 산업을 떠올려 보세요.',
    options: ['포항 제철소(철강)', '울산 조선소(선박)', '석유화학 공업', '가발·봉제 공장'],
    correctIndex: 3,
    explanation: '가발과 봉제 공장은 1960년대 중심이었던 경공업이고, 1970년대에는 철강·조선·자동차·석유화학 같은 중화학 공업을 키웠어요.',
  },
  {
    id: 'q4',
    eraId: '1970s',
    question: '1970년 개통되어 서울과 부산을 빠르게 연결하고 물건 운반을 도운 도로는 무엇인가요?',
    hint: '우리나라 산업 발전의 대동맥이라고 불렸어요.',
    options: ['경부고속도로', '청계천 산책로', 'KTX 고속철도', '제주 올레길'],
    correctIndex: 0,
    explanation: '1970년 전 구간이 개통된 경부고속도로 덕분에 물자와 사람이 빠르게 이동하며 경제가 크게 성장했어요.',
  },
  {
    id: 'q5',
    eraId: '1980s',
    question: '1980년대 우리나라의 경제 발전을 세계에 알리는 큰 계기가 된 국제 행사는 무엇인가요?',
    hint: '1988년 서울 잠실 주경기장에서 열렸어요.',
    options: ['2002 한일 월드컵', '1988 서울 올림픽', '평창 동계 올림픽', '대전 엑스포'],
    correctIndex: 1,
    explanation: '1988년 서울 올림픽을 성공적으로 개최하면서 대한민국의 국제적 위상이 높아지고 도시 환경도 발전했어요.',
  },
  {
    id: 'q6',
    eraId: '1990s',
    question: '1997년 외환 위기(IMF) 때 우리나라 국민들이 경제 어려움을 이겨내기 위해 자발적으로 참여한 운동은?',
    hint: '집에 있던 돌반지 등을 모아 나라 빚을 갚는 데 보탰어요.',
    options: ['금 모으기 운동', '새마을 운동', '독립 만세 운동', '나무 심기 운동'],
    correctIndex: 0,
    explanation: '온 국민이 참여한 금 모으기 운동과 절약 노력 덕분에 예정보다 훨씬 빨리 외환 위기를 극복할 수 있었어요.',
  },
  {
    id: 'q7',
    eraId: '2000s',
    question: '2004년 개통되어 우리나라를 "반나절 생활권"으로 만들어 준 교통수단은 무엇인가요?',
    hint: '시속 300km로 달리는 파란색과 흰색의 빠른 기차예요.',
    options: ['서울 지하철 1호선', 'KTX 고속철도', '국산 자동차 포니', '시내버스'],
    correctIndex: 1,
    explanation: 'KTX 고속철도가 개통되면서 서울에서 부산·광주 등 먼 도시도 두세 시간 만에 오갈 수 있게 되었어요.',
  },
  {
    id: 'q8',
    eraId: '2000s',
    question: '2000년대 이후 대도시 변화의 모습으로 알맞은 것은 무엇인가요?',
    hint: '콘크리트 도로를 걷어내고 자연 하천을 살린 사례를 생각해 보세요.',
    options: [
      '모든 공원을 없애고 공장만 지었어요.',
      '청계천 복원처럼 사람과 자연이 함께 쉬는 생태 공간을 늘렸어요.',
      '초가집이 도시 가운데에 다시 많이 지어졌어요.',
      '자동차 도로를 모두 비포장 흙길로 바꾸었어요.',
    ],
    correctIndex: 1,
    explanation: '2000년대에는 청계천 복원과 한강 공원 정비처럼 도시 안에서 시민들이 자연을 누릴 수 있는 친환경 변화가 시작되었어요.',
  },
  {
    id: 'q9',
    eraId: '2010s',
    question: '2011년 우리나라가 세계에서 9번째로 달성한 무역 기록은 무엇인가요?',
    hint: '수출과 수입을 합친 금액이 아주 큰 단위를 넘었어요.',
    options: ['무역 1억 달러', '무역 100억 달러', '무역 1조 달러', '무역 100달러'],
    correctIndex: 2,
    explanation: '2011년 우리나라는 수출과 수입을 합쳐 무역 규모 1조 달러를 달성하며 세계적인 무역 강국이 되었어요.',
  },
  {
    id: 'q10',
    eraId: '2020s',
    question: '2020년대 대한민국 경제와 도시가 추구하는 가장 중요한 방향은 무엇인가요?',
    hint: '미래 세대와 자연을 함께 지키는 발전을 뜻해요.',
    options: [
      '석탄 공장을 계속 늘리는 것',
      '인공지능(AI) 등 첨단 기술과 친환경 탄소 중립을 함께 이루는 지속 가능한 발전',
      '인터넷과 스마트폰 사용을 모두 멈추는 것',
      '다시 경공업 중심 사회로 돌아가는 것',
    ],
    correctIndex: 1,
    explanation: '2020년대에는 AI·이차전지·우주항공 같은 첨단 산업과 탄소 중립·친환경 도시를 함께 가꾸는 지속 가능한 발전을 추구하고 있어요.',
  },
];
