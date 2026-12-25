export type MockupType = "mobile" | "desktop" | "dashboard";
export type ArchitectureType = "sync" | "design-system" | "telemetry";

export interface TroubleshootingItem {
  id: string;
  title: string;
  impactBadge: string;
  problem: string;
  cause: string;
  solution: string;
  code?: {
    filename: string;
    snippet: string;
  };
}

export interface ProjectItem {
  id: string;
  index: string;
  monogram: string;
  logoUrl?: string;
  title: string;
  englishTitle: string;
  subtitle: string;
  period: string;
  role: string;
  team: string;
  category: "프로덕트" | "디자인 시스템" | "개발자 도구";
  mockupType: MockupType;
  architectureType: ArchitectureType;
  detailsPending?: boolean;
  features?: string[];
  overview: string;
  architectureSummary: string;
  metrics: {
    label: string;
    value: string;
  }[];
  troubleshooting: TroubleshootingItem[];
  retrospective: string;
  stack: string[];
  links: {
    live?: string;
    store?: string;
    repo?: string;
  };
}

export interface StackCategory {
  label: string;
  koreanLabel: string;
  description: string;
  primary: string[];
  secondary: string[];
}

export interface ExperienceItem {
  id: string;
  monogram: string;
  logoUrl?: string;
  period: string;
  company: string;
  englishName: string;
  role: string;
  location: string;
  summary: string;
  highlights: string[];
  link?: {
    label: string;
    href: string;
  };
}

export interface EducationItem {
  id: string;
  monogram: string;
  logoUrl?: string;
  period: string;
  title: string;
  englishTitle: string;
  subtitle: string;
  details: string[];
  link?: {
    label: string;
    href: string;
  };
}

export interface CertificationItem {
  id: string;
  monogram: string;
  logoUrl?: string;
  period: string;
  title: string;
  englishTitle: string;
  organization: string;
  details: string[];
}

export interface CoverLetterItem {
  number: string;
  question: string;
  subheading: string;
  paragraphs: string[];
}

export interface ProfileLink {
  label: string;
  display: string;
  href: string;
  external?: boolean;
}

/**
 * 개인 포트폴리오(웹 전체 페이지 + /print A4 PDF)의 단일 데이터 소스입니다.
 * 이 파일만 수정하면 About, Background, Projects, Blog, A4 PDF가 모두 자동 반영됩니다.
 */
function latestFirst(a: { period: string }, b: { period: string }) {
  const ongoing = Number(b.period.includes("현재")) - Number(a.period.includes("현재"));
  return ongoing || b.period.slice(0, 10).localeCompare(a.period.slice(0, 10));
}

const calendarPeriod = "2026.10.29 – 현재 개발 중";
const liveAlertPeriod = "2026.03.25 – 현재 개발 중";

const email = "zetto@kakao.com";

export const profile = {
  brand: "ZETTO",
  name: "Zetto",
  koreanName: "제토",
  realName: "류태열",
  handle: "@zetto",
  serialId: "DEV-2026-KR",
  /**
   * 프로필 사진을 넣고 싶다면 public/ 폴더에 저장 후 "/avatar.jpg"처럼 경로를 입력해 주세요.
   * 비워 두면 기본 모노그램 아바타가 표시됩니다.
   */
  avatarUrl: "/images/portrait.jpg",
  dailyPhoto: "/images/daily.jpg",
  role: "App Developer",
  koreanRole: "앱 개발자",
  location: "Seoul, KR",
  timezone: "UTC+9",
  availability: "포트폴리오를 채워 가고 있습니다",
  email,
  // 소개 초안: 실제 경험과 선호에 맞게 자유롭게 다듬어 주세요.
  summaryLead:
    "직접 코드를 작성하고 필요에 따라 AI를 활용하며 서비스를 개발합니다. 아이디어를 실제로 사용할 수 있는 제품으로 만드는 것을 좋아합니다.",
  aboutBio: [
    "현재 호남대학교 컴퓨터공학과 휴학 중입니다. 개인 프로젝트로 일상캘린더를 만들고, CodeCrew에서 디스코드 앱 ‘다중 라이브 알림’을 개발하고 있습니다.",
    "가끔은 치지직과 유튜브에서 직접 방송도 합니다. 좋아하는 스포츠는 야구이고, KIA 타이거즈를 응원합니다.",
    "완성된 결과뿐 아니라 그 과정에서 했던 고민과 선택도 함께 남기려 합니다. 프로젝트의 시작부터 막혔던 지점, 바꿔 본 방법까지 차근차근 정리해 나가겠습니다.",
  ],
  coreStrengths: [
    {
      label: "01 · 직접 만드는 공간",
      text: "소개, 이력, 프로젝트, 글을 한곳에서 볼 수 있도록 개인 포트폴리오를 만들고 있습니다.",
    },
    {
      label: "02 · 과정을 담는 기록",
      text: "무엇을 만들었는지와 함께 왜 그렇게 만들었는지도 설명하는 공간을 지향합니다.",
    },
    {
      label: "03 · 조금씩 채우는 소개",
      text: "경험과 작업을 하나씩 정리하며, 지금의 저를 보여 줄 수 있는 내용으로 업데이트해 나갑니다.",
    },
  ],
  cardHighlights: [
    { label: "공간", value: "Portfolio" },
    { label: "상태", value: "작성 중" },
  ],
  coreStack: ["TypeScript", "Next.js", "React / Native", "Node.js"],
  links: [
    { label: "Instagram", display: "@zetto06", href: "https://www.instagram.com/zetto06/", external: true },
    { label: "GitHub", display: "github.com/zetto21", href: "https://github.com/zetto21", external: true },
    { label: "Email", display: email, href: `mailto:${email}`, external: false },
  ] satisfies ProfileLink[],

  /* ================= 경력 (Experience) ================= */
  experiences: ([
  {
    "id": "daily-calendar",
    "logoUrl": "/images/projects/ilsang-calendar.png",
    "monogram": "DC",
    "period": calendarPeriod,
    "company": "일상캘린더",
    "englishName": "",
    "role": "앱 개발자 · 개인 프로젝트",
    "location": "",
    "summary": "약속과 근무 일정을 한곳에서 관리하고 월별 예상 급여를 확인할 수 있는 앱을 개발하고 있습니다.",
    "highlights": [
      "월간·주간·일간·목록 보기와 반복 일정, 기념일 관리",
      "기기 간 실시간 동기화와 Apple Watch·Wear OS 위젯 지원"
    ]
  },
  {
    "id": "discord-multi-live",
    "logoUrl": "/images/projects/discord-multi-live.png",
    "monogram": "DL",
    "period": liveAlertPeriod,
    "company": "다중 라이브 알림",
    "englishName": "",
    "role": "디스코드 앱 개발자 · CodeCrew",
    "location": "",
    "summary": "8개 플랫폼의 방송과 커뮤니티 소식을 디스코드 채널별로 나눠 보내는 앱을 개발하고 있습니다.",
    "highlights": [
      "알림 유형별 채널과 역할 멘션 설정, 웹 대시보드와 디스코드 명령어 지원"
    ]
  },
  {
    id: "nuri-ansim-dari",
    monogram: "누리",
    period: "2025.11.17 – 2025.12.15",
    company: "누리안심다리 (비영리단체)",
    logoUrl: "/images/nurisafe.png",
    link: { label: "공식 홈페이지", href: "https://www.nurisafe.org/" },
    englishName: "",
    role: "웹사이트 개발자",
    location: "",
    summary: "누리안심다리는 SNS에서 정서적 어려움을 겪는 아동·청소년과 청년에게 먼저 다가가 도움을 제공하고, 사이버 범죄 피해를 예방하는 비영리단체입니다.",
    highlights: [],
  }
] as ExperienceItem[]).sort(latestFirst),

  /* ================= 학력 (Education) ================= */
  education: [
  {
    "id": "honam-university",
    "logoUrl": "/images/honam-emblem.png",
    "monogram": "HU",
    "period": "2025.03.04 – 현재",
    "title": "호남대학교",
    "englishTitle": "",
    "subtitle": "컴퓨터공학과 · 휴학 중",
    "details": [
      "컴퓨터공학과 휴학 중"
    ]
  },
  {
    "id": "gokseong-high-school",
    "logoUrl": "/images/gokseong-badge.svg",
    "monogram": "GH",
    "period": "2022.03.04 – 2025.02.05",
    "title": "곡성고등학교",
    "englishTitle": "",
    "subtitle": "일반 · 졸업",
    "details": [
      "곡성고등학교(일반) 졸업"
    ]
  }
].sort(latestFirst) satisfies EducationItem[],

  /* ================= 활동 및 자격 (Activities & Certifications) ================= */
  certifications: [
    {
      id: "sde-meetup",
      monogram: "DE",
      period: "2023 — 현재",
      title: "Seoul Design Engineering",
      englishTitle: "Tech Community",
      organization: "오거나이저 · 발표자",
      details: [
        "웹/모바일 성능 프로파일링 및 디자인 시스템 아키텍처 주제로 8회 세미나 발표",
        "프론트엔드 개발자와 프로덕트 디자이너가 함께 참여하는 월간 코드·UI 리뷰 운영",
      ],
    },
    {
      id: "aws-cert",
      monogram: "AW",
      period: "2021.08",
      title: "AWS Certified Developer · 정보처리기사",
      englishTitle: "Certifications",
      organization: "Amazon Web Services · 한국산업인력공단",
      details: [
        "클라우드 서버리스 배포, CI/CD 자동화 및 관계형 데이터베이스 모델링 실무 역량 검증",
      ],
    },
  ] satisfies CertificationItem[],

  /* ================= 기술 스택 (Technologies) ================= */
  stackCategories: [
    {
      label: "Frontend & Mobile",
      koreanLabel: "프론트엔드 · 모바일",
      description: "사용자 접점의 반응성과 타입 안정성 중심",
      primary: ["TypeScript", "React 19", "Next.js", "React Native", "Tailwind CSS"],
      secondary: ["Kotlin", "WebView Bridge", "SVG", "WAI-ARIA"],
    },
    {
      label: "Backend & Data",
      koreanLabel: "백엔드 · 데이터",
      description: "예측 가능한 API 설계와 오프라인·실시간 동기화",
      primary: ["Node.js", "PostgreSQL", "SQLite", "IndexedDB", "Drizzle"],
      secondary: ["REST / GraphQL", "Redis", "WebSockets", "Yjs CRDT"],
    },
    {
      label: "Infra & Tooling",
      koreanLabel: "인프라 · 도구",
      description: "자동화된 검증과 배포 후 실사용자 관측 가능성",
      primary: ["GitHub Actions", "Playwright", "Vitest", "Docker"],
      secondary: ["Vercel", "Cloudflare Workers", "Storybook", "Figma"],
    },
  ] satisfies StackCategory[],

  /* ================= 대표 프로젝트 ================= */
  projects: ([
  {
    "id": "daily-calendar",
    "logoUrl": "/images/projects/ilsang-calendar.png",
    "index": "01",
    "monogram": "DC",
    "title": "일상캘린더",
    "englishTitle": "",
    "subtitle": "웹과 앱에서 약속과 근무 일정을 한눈에 보는 개인 일정 관리 서비스",
    "period": calendarPeriod,
    "role": "개발자",
    "team": "개인 프로젝트",
    "category": "프로덕트",
    "mockupType": "mobile",
    "architectureType": "sync",
    "detailsPending": true,
    "overview": "일상캘린더는 수업, 아르바이트, 개인 약속을 한 달력에 모아 하루를 계획하는 앱입니다. 예를 들어 친구와 저녁 약속을 잡을 때 주간 시간표에서 수업과 근무가 없는 날을 찾고, 컴퓨터에서 약속을 등록한 뒤 외출 중에는 휴대폰으로 알림을 받을 수 있습니다.",
    "features": [
      "월간 달력에서 한 달의 약속을 살펴보고, 주간 시간표에서 빈 시간을 찾거나 오늘 일정을 목록으로 확인할 수 있습니다.",
      "근무 일정을 등록하면 월별 예상 급여와 지급 예정 내역도 함께 확인할 수 있습니다.",
      "‘금요일 오후 3시 회의’처럼 문장으로 일정을 입력하고, 매주 반복되는 약속이나 기념일 디데이를 등록할 수 있습니다.",
      "같은 계정으로 로그인한 기기에는 일정 변경 사항이 실시간으로 반영됩니다. 앱에서는 CalDAV로 연결한 캘린더 중 원하는 항목만 골라 주기적으로 동기화할 수 있습니다.",
      "휴대폰에서 일정 시작과 종료 알림을 받고, Apple Watch와 Wear OS 위젯에서 근무 급여와 디데이를 확인할 수 있습니다.",
      "개발자 콘솔에서 개인 API 토큰과 읽기 전용 ICS 구독 링크를 발급할 수 있습니다. 외부 서비스 연동을 위한 MCP 사용 가이드도 제공합니다."
    ],
    "architectureSummary": "",
    "metrics": [],
    "troubleshooting": [],
    "retrospective": "",
    "stack": ["Rust", "Next.js", "HTML", "Flutter", "CalDAV", "MCP"],
    "links": { "live": "https://www.ilsangcal.com/", "store": "https://www.ilsangcal.com/download/" }
  },
  {
    "id": "discord-multi-live",
    "logoUrl": "/images/projects/discord-multi-live.png",
    "index": "02",
    "monogram": "DL",
    "title": "다중 라이브 알림",
    "englishTitle": "",
    "subtitle": "방송 시작부터 카페 새 글까지, 8개 플랫폼 소식을 모아 보내는 디스코드 앱",
    "period": liveAlertPeriod,
    "role": "개발자",
    "team": "CodeCrew",
    "category": "프로덕트",
    "mockupType": "desktop",
    "architectureType": "sync",
    "detailsPending": true,
    "overview": "여러 스트리머의 팬 커뮤니티를 운영할 때, 방송이 시작되거나 새 영상이 올라올 때마다 관리자가 직접 링크를 공유할 필요가 없습니다. 앱이 등록한 스트리머와 게시판을 60초마다 확인해 지정한 디스코드 채널에 소식을 전합니다.",
    "features": [
      "치지직, SOOP, 트위치, 씨미, 유튜브, 킥의 방송과 영상 소식에 더해 네이버 카페의 새 글과 네이버 게임 라운지의 패치 노트도 받아볼 수 있습니다.",
      "방송 시작은 공지 채널로, 다시보기와 클립은 보관 채널로 보낼 수 있습니다. 알림마다 메시지 문구와 멘션할 역할을 따로 정할 수 있습니다.",
      "서버 관리자는 웹 대시보드에서 키워드 필터와 알림을 쉬는 시간대를 설정하고, 발송 기록을 확인할 수 있습니다.",
      "디스코드 안에서도 /알림목록으로 등록 내역을 확인하고 /알림테스트로 메시지가 원하는 채널에 도착하는지 점검할 수 있습니다."
    ],
    "architectureSummary": "",
    "metrics": [],
    "troubleshooting": [],
    "retrospective": "",
    "stack": ["Rust", "TypeScript", "Next.js"],
    "links": { "live": "https://multinti.codecrew.kr/" }
  }
] as ProjectItem[]).sort(latestFirst),

  /* ================= 자기소개서 (About) ================= */
  coverLetter: [
    {
      number: "01",
      question: "이 공간을 만든 이유",
      subheading: "작업과 생각을 한곳에 모으고 싶습니다.",
      paragraphs: [
        "프로젝트를 소개하고 그 안에서 했던 선택을 설명할 수 있는 공간을 만들고 있습니다. 결과 화면과 함께 작업의 배경과 과정도 읽을 수 있도록 정리하려 합니다.",
      ],
    },
    {
      number: "02",
      question: "앞으로 남길 기록",
      subheading: "작은 시도부터 하나씩 쌓아 가겠습니다.",
      paragraphs: [
        "만드는 과정에서 새롭게 알게 된 것, 예상과 달랐던 점, 다시 시도해 보고 싶은 방법을 기록하려 합니다. 시간이 지난 뒤에도 당시의 선택을 이해할 수 있는 글을 남기는 것이 목표입니다.",
      ],
    },
    {
      number: "03",
      question: "직접 채울 나의 이야기",
      subheading: "가장 나다운 경험을 더할 자리입니다.",
      paragraphs: [
        "[직접 작성] 가장 애정을 쏟은 프로젝트 하나를 골라 시작한 이유, 맡은 역할, 기억에 남는 문제와 배운 점을 적어 주세요.",
        "[직접 작성] 앞으로 만들고 싶은 것과 함께 일할 때 중요하게 생각하는 것을 적어 주세요.",
      ],
    },
  ] satisfies CoverLetterItem[],
};
