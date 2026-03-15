export interface Review {
  id: string;
  name: string;
  type: string;
  content: string;
}

export const reviews: Review[] = [
  {
    id: "1",
    name: "김○○ 대표",
    type: "창고 임대",
    content:
      "법률 검토까지 꼼꼼하게 도와주셔서 안심하고 계약했습니다. 용도지역 문제를 미리 짚어주셔서 큰 도움이 되었습니다.",
  },
  {
    id: "2",
    name: "이○○ 사장",
    type: "공장 매매",
    content:
      "여러 곳을 비교해주시고, 현장까지 직접 동행해주셔서 신뢰가 갔습니다. 인허가 관련 조언도 정확했습니다.",
  },
  {
    id: "3",
    name: "박○○ 이사",
    type: "토지 매매",
    content:
      "농지전용 절차가 복잡했는데, 처음부터 끝까지 함께 진행해주셔서 수월하게 마무리할 수 있었습니다.",
  },
  {
    id: "4",
    name: "최○○ 대표",
    type: "공장 임대",
    content:
      "급하게 공장을 구해야 했는데, 빠르게 맞춤 매물을 추천해주셔서 일주일 만에 계약 완료했습니다.",
  },
];
