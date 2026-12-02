/**
 * 면접대비 페이지에서 쓰는 일정 정보. 크롤링 대상이 아니라 사람이 각 대학 모집요강/입학처
 * 공지를 직접 확인해서 입력하는 고정 참고자료다 (2026-09-12 기준 사용자 제공).
 * 값이 없는 항목은 null로 두면 카드에 "미정" 으로 표시되고, 대학이 명시적으로 해당 단계가
 * 없다고 안내한 경우는 문자열 "없음"을 그대로 넣어 구분한다.
 *
 * waitlist: 최근 3개년(2024~2026학년도) 추합(충원합격) 현황. count=충원 인원, capacity=모집인원,
 * rate=추합율(%)=충원÷모집. 확인되지 않은 값은 null(카드에 "미확인"/"자료 없음"으로 표시).
 */
const INTERVIEW_INFO = [
  {
    university: "숙명여자대학교",
    department: "일본학과",
    admissionType: "숙명인재(면접형)",
    waitlist: [
      { year: 2024, capacity: 16, count: 16, rate: 100 },
      { year: 2025, capacity: 16, count: 9, rate: 56 },
      { year: 2026, capacity: 16, count: 20, rate: 125 },
    ],
    finalCapacity: 16, // 접수 마감 시점 모집인원
    finalApplicants: 177, // 최종 지원인원
    finalRatio: 11.06, // 최종 경쟁률(:1)
    multiplier: 4, // 1차(서류) 합격 배수: 모집인원의 4배수를 면접 대상으로 선발
    homepageUrl: "https://admission.sookmyung.ac.kr/admission/html/main/main.asp",
    locationUrl: "https://kko.to/AgLxS1Y_CY",
    step1Announce: "11월 19일(목) 18시",
    step1SortKey: 1119,
    step2Payment: "11월 20일(금) 17시 (25,000원)",
    examRoomNotice: "11월 24일(화) 17시",
    interviewDate: "11월 28일(토)",
    finalAnnounce: "12월 18일(금) 17시",
    additionalAnnounce: "12월 24일(목) ~ 12월 29일(화) 18시",
    docScore: "진로 45 / 탐구 35 / 공동체 20 (학업 독립항목 無)",
    interviewScore: "진로역량 + 의사소통·태도 (30%)",
    note: null,
  },
  {
    university: "한국외국어대학교",
    department: "태국학과",
    admissionType: "면접형",
    waitlist: [
      { year: 2024, capacity: 4, count: 0, rate: 0 },
      { year: 2025, capacity: 3, count: 1, rate: 33 },
      { year: 2026, capacity: 4, count: 2, rate: 50 },
    ],
    finalCapacity: 5, // 접수 마감 시점 모집인원
    finalApplicants: 37, // 최종 지원인원
    finalRatio: 7.4, // 최종 경쟁률(:1)
    multiplier: 3,
    homepageUrl: "https://adms.hufs.ac.kr/index.do",
    locationUrl: "https://kko.to/7rYXtPQjA5",
    step1Announce: "11월 16일(월)",
    step1SortKey: 1116,
    step2Payment: "없음 (1차 탈락시 10,000원 환불됨)",
    examRoomNotice: "11월 16일(월)",
    interviewDate: "11월 21일(토)",
    finalAnnounce: "12월 18일(금)",
    additionalAnnounce: "12월 24일(목) ~ 12월 29일(화)",
    docScore: "학업 30 / 진로 50 / 공동체 20",
    interviewScore: "진로개발 60 / 협력소통 40 (50%) · 2027 학업 항목 삭제",
    note: null,
  },
  {
    university: "숭실대학교",
    department: "일어일문",
    admissionType: "SSU미래인재(면접형)",
    waitlist: [
      { year: 2024, capacity: null, count: null, rate: 50 },
      { year: 2025, capacity: null, count: null, rate: 89 },
      { year: 2026, capacity: 9, count: 6, rate: 67 },
    ],
    finalCapacity: 10, // 접수 마감 시점 모집인원
    finalApplicants: 295, // 최종 지원인원
    finalRatio: 29.5, // 최종 경쟁률(:1)
    multiplier: 3,
    homepageUrl: "https://iphak.ssu.ac.kr/",
    locationUrl: "https://kko.to/vMKOBL4M54",
    step1Announce: "11월 23일(월)",
    step1SortKey: 1123,
    step2Payment: "없음 (1차 탈락시 20,000원 환불됨)",
    examRoomNotice: "없음",
    interviewDate: "11월 27일(금)",
    finalAnnounce: "12월 18일(금) 10시",
    additionalAnnounce: "12월 24일(목) ~ 12월 29일(화)",
    docScore: "학업 30 / 진로 50 / 공동체 20",
    interviewScore: "전공적합성 50 / 잠재력 50 (50%) · 학업 無",
    note: null,
  },
  {
    university: "건국대학교(서울)",
    department: "일어교육과",
    admissionType: "KU자기추천",
    waitlist: [
      { year: 2024, capacity: 16, count: 7, rate: 44 },
      { year: 2025, capacity: 16, count: 8, rate: 50 },
      { year: 2026, capacity: 16, count: 5, rate: 31 },
    ],
    finalCapacity: 19, // 접수 마감 시점 모집인원
    finalApplicants: 175, // 최종 지원인원
    finalRatio: 9.21, // 최종 경쟁률(:1)
    multiplier: 3,
    homepageUrl: "https://www.konkuk.ac.kr/admission/37857/subview.do",
    locationUrl: "https://kko.to/jMsX1xhZrt",
    step1Announce: "11월 20일(금) 14시",
    step1SortKey: 1120,
    step2Payment: "11월 23일(월) 14시 (25,000원)",
    examRoomNotice: "없음",
    interviewDate: "12월 5일(토)",
    finalAnnounce: "12월 18일(금) 14시",
    additionalAnnounce: "12월 24일(목) 10시 ~ 12월 29일(화) 18시",
    docScore: "학업 30 / 진로 40 / 공동체 30",
    interviewScore: "학업 30(탐구력만) / 진로 40 / 공동체 30 (30%)",
    note: null,
  },
  {
    university: "국민대학교",
    department: "동아시아국제학부",
    admissionType: "국민프런티어",
    waitlist: [
      { year: 2024, capacity: null, count: null, rate: null },
      { year: 2025, capacity: null, count: null, rate: null },
      { year: 2026, capacity: 25, count: 24, rate: 96 },
    ],
    finalCapacity: 25, // 접수 마감 시점 모집인원
    finalApplicants: 297, // 최종 지원인원
    finalRatio: 11.88, // 최종 경쟁률(:1)
    multiplier: 3,
    homepageUrl: "https://admission.kookmin.ac.kr/intro.html",
    locationUrl: "https://kko.to/3a8uR6AjKE",
    step1Announce: "11월 17일(화) 14시",
    step1SortKey: 1117,
    step2Payment: "없음 (1차 탈락시 20,000원 환불됨)",
    examRoomNotice: "없음",
    interviewDate: "11월 22일(일)",
    finalAnnounce: "12월 18일(금) 17시",
    additionalAnnounce: "12월 24일(목) ~ 12월 29일(화) 18시",
    docScore: "학업 30 / 진로 40 / 공동체 30",
    interviewScore: "서류기반 면접 (30%) · 역전율 인문 46.4%",
    note: null,
  },
  {
    university: "한국외국어대학교",
    department: "이란학과",
    admissionType: "서류형",
    waitlist: [
      { year: 2024, capacity: 6, count: 2, rate: 33 },
      { year: 2025, capacity: 4, count: 1, rate: 25 },
      { year: 2026, capacity: 5, count: 2, rate: 40 },
    ],
    finalCapacity: 5, // 접수 마감 시점 모집인원
    finalApplicants: 46, // 최종 지원인원
    finalRatio: 9.2, // 최종 경쟁률(:1)
    multiplier: null, // 서류형은 1차/2차 배수 구분이 없어 1차 경쟁률 계산 대상에서 제외
    homepageUrl: "https://adms.hufs.ac.kr/index.do",
    locationUrl: "https://kko.to/7rYXtPQjA5",
    step1Announce: "없음",
    step1SortKey: Infinity, // 서류형은 1차 발표가 없어 정렬상 항상 맨 뒤로 보낸다
    step2Payment: "없음",
    examRoomNotice: "없음",
    interviewDate: "없음",
    finalAnnounce: "12월 18일(금)",
    additionalAnnounce: "12월 24일(목) ~ 12월 29일(화)",
    docScore: "학업 50 / 진로 30 / 공동체 20",
    interviewScore: "면접 없음",
    note: "서류형 전형 - 면접 없음",
  },
];

function getInterviewInfo(university, department) {
  const uni = (university || "").replace(/\s*U$/, "").trim();
  return (
    INTERVIEW_INFO.find((e) => e.university === uni && department.includes(e.department)) || {
      multiplier: null,
      waitlist: [],
      finalCapacity: null,
      finalApplicants: null,
      finalRatio: null,
      homepageUrl: null,
      locationUrl: null,
      step1Announce: null,
      step1SortKey: Infinity,
      step2Payment: null,
      examRoomNotice: null,
      interviewDate: null,
      finalAnnounce: null,
      additionalAnnounce: null,
      docScore: null,
      interviewScore: null,
      note: null,
    }
  );
}
