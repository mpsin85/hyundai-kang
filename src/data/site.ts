export const SITE = {
  name: '강신명',
  title: '과장',
  dealer: '현대자동차 가경대리점',
  phone: '010-3564-1919',
  phoneHref: 'tel:01035641919',
  smsHref: 'sms:01035641919',
  kakaoHref: 'https://open.kakao.com/o/s49LeF0i',
  years: 12,
  consultCount: '3,200명',
  satisfaction: '4.9',
  intro:
    '자동차 영업 12년, 처음부터 끝까지 고객 입장에서 조건을 계산해 드립니다. 표에 적힌 숫자보다 지금 계약하실 때 실제로 얼마를 아끼는지를 먼저 계산해 안내합니다. 방문이 어려우시면 전화와 카카오톡으로도 충분히 상담 가능합니다.',
};

export interface Benefit {
  title: string;
  description: string;
  models: string;
}

export const BENEFITS: Benefit[] = [
  {
    title: '60개월 무이자',
    description:
      '그랜저·싼타페는 인기사양 무상장착과 택 1, 포터는 중복 조건 없이 무이자가 적용됩니다.',
    models: '그랜저 · 싼타페 · 포터',
  },
  {
    title: 'G80 리미티드 오퍼',
    description:
      '12월 한정으로 할부·렌트·리스 경쟁력을 강화했습니다. 월 26만원대 유예할부부터 가능합니다.',
    models: 'G80 · 12월 한정',
  },
  {
    title: 'KSF 특별조건 200만원',
    description:
      'G80·GV70은 개인·개인사업자 공통 200만원 혜택에 생산월 할인율이 더해집니다.',
    models: 'G80 · GV70',
  },
];

export interface CarCondition {
  model: string;
  badge: string;
  condition: string;
}

export const CONDITIONS: CarCondition[] = [
  {
    model: '그랜저 (GN7)',
    badge: '세단',
    condition: 'KSF 무상장착 140만 + 생산월 100만 + 60개월 무이자 택1',
  },
  {
    model: '싼타페 (MX5)',
    badge: 'SUV',
    condition: 'KSF 무상장착 140만 + 생산월 100만 + 60개월 무이자 택1',
  },
  {
    model: '아반떼 (CN7)',
    badge: '세단',
    condition: '기본 100만 + KSF 무상장착 100만 + 퍼스트 무브 플랜',
  },
  {
    model: '포터2 (AU)',
    badge: '소형트럭',
    condition: 'KSF 100만 + 상생파트너 30만 + 생산월 100만 + 60개월 무이자 택1',
  },
  {
    model: '제네시스 G80',
    badge: '프리미엄',
    condition: 'KSF 특별조건 200만 + 생산월 5% + G80 리미티드 오퍼',
  },
  {
    model: '재네시스 GV70',
    badge: '프리미엄 SUV',
    condition: 'KSF 특별조건 200만 + 생산월 5% + G80 리미티드 오퍼',
  },
];

export interface PopularCar {
  name: string;
  tagline: string;
  benefit: string;
  icon: 'sedan' | 'luxury' | 'suv' | 'truck';
}

export const POPULAR_CARS: PopularCar[] = [
  {
    name: '아반떼(FN)',
    tagline: '가장 많이 선택되는 컴팩트 세단',
    benefit: '이달 혜택 · 최대 280만원',
    icon: 'sedan',
  },
  {
    name: '그랜저(GN7)',
    tagline: '이달 최대 할인 폭, 300만원',
    benefit: '이달 혜택 · 최대 300만원',
    icon: 'luxury',
  },
  {
    name: '싼타페',
    tagline: '60개월 무이자 선택 가능',
    benefit: '이달 혜택 · 260만원 · 무이자는 일부 차량만',
    icon: 'suv',
  },
  {
    name: '포터2',
    tagline: '사업의 시간을 줄여주는 소형 트럭',
    benefit: '이달 혜택 · 이달 출고 조건 상담',
    icon: 'truck',
  },
];

export const CONSULT_STEPS = [
  {
    step: '관심 차종 선택',
    description: '고민 중인 차종을 알려주세요.',
  },
  {
    step: '조건 계산',
    description: '재고·출고일 기준 실제 금액을 계산합니다.',
  },
  {
    step: '1분 통화',
    description: '원하실 때 편하게 연락드립니다.',
  },
];
