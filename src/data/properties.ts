export interface Property {
  id: string;
  type: "공장" | "창고" | "토지";
  title: string;
  location: string;
  landArea: string;
  buildingArea?: string;
  price: string;
  transactionType: "매매" | "임대";
  features: string[];
  zoning: string;
  description: string;
}

export const properties: Property[] = [
  {
    id: "1",
    type: "공장",
    title: "안성시 공도읍 공장 500평",
    location: "경기도 안성시 공도읍",
    landArea: "1,650㎡ (500평)",
    buildingArea: "990㎡ (300평)",
    price: "매매가 15억",
    transactionType: "매매",
    features: ["주차 10대 가능", "전기 증설 완료", "3상 전력"],
    zoning: "계획관리지역",
    description:
      "공도IC 5분 거리, 대형 차량 진입 용이. 천장고 8m, 오버헤드 크레인 설치 가능.",
  },
  {
    id: "2",
    type: "창고",
    title: "이천시 물류창고 300평",
    location: "경기도 이천시 마장면",
    landArea: "1,320㎡ (400평)",
    buildingArea: "990㎡ (300평)",
    price: "보증금 5,000만 / 월 350만",
    transactionType: "임대",
    features: ["상온 창고", "도크 2개", "CCTV 완비"],
    zoning: "계획관리지역",
    description:
      "이천IC 10분. 물류 허브 최적 위치. 바닥 하중 5톤/㎡, 지게차 운용 가능.",
  },
  {
    id: "3",
    type: "토지",
    title: "평택시 산업용지 1,000평",
    location: "경기도 평택시 청북읍",
    landArea: "3,305㎡ (1,000평)",
    price: "매매가 20억",
    transactionType: "매매",
    features: ["도로 접면 20m", "평탄 지형", "즉시 개발 가능"],
    zoning: "일반공업지역",
    description:
      "평택항 인접 산업용지. 공장 신축 허가 용이. 대형 제조업체 밀집 지역.",
  },
  {
    id: "4",
    type: "공장",
    title: "화성시 제조공장 800평",
    location: "경기도 화성시 향남읍",
    landArea: "2,640㎡ (800평)",
    buildingArea: "1,650㎡ (500평)",
    price: "매매가 28억",
    transactionType: "매매",
    features: ["사무실 포함", "식당·숙소 완비", "환경 허가 완료"],
    zoning: "일반공업지역",
    description:
      "향남IC 3분. 제조업 즉시 가동 가능한 올인원 공장. 직원 편의시설 완비.",
  },
  {
    id: "5",
    type: "창고",
    title: "용인시 상온창고 200평",
    location: "경기도 용인시 처인구",
    landArea: "660㎡ (200평)",
    buildingArea: "495㎡ (150평)",
    price: "보증금 3,000만 / 월 200만",
    transactionType: "임대",
    features: ["층고 6m", "화물 엘리베이터", "24시간 출입"],
    zoning: "계획관리지역",
    description:
      "용인IC 15분. 이커머스 풀필먼트 최적. 소규모 물류 운영에 적합.",
  },
  {
    id: "6",
    type: "토지",
    title: "여주시 농업용지 2,000평",
    location: "경기도 여주시 대신면",
    landArea: "6,611㎡ (2,000평)",
    price: "매매가 8억",
    transactionType: "매매",
    features: ["농지전용 가능", "도로 접면", "수도권 접근성"],
    zoning: "농림지역",
    description:
      "농지전용 허가 후 창고·공장 건축 가능. 여주IC 10분 거리.",
  },
];
