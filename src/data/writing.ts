export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  code?: {
    label: string;
    content: string;
  };
}

export interface Article {
  slug: string;
  date: string;
  category: string;
  readingTime: string;
  title: string;
  excerpt: string;
  sections: ArticleSection[];
}

// 빈 데이터베이스를 처음 만들 때만 사용하는 초기 글입니다.
export const articles: Article[] = [
  {
    slug: "hello-zetto",
    date: "2026.12.26",
    category: "일상",
    readingTime: "1분",
    title: "안녕하세요, 제토입니다.",
    excerpt: "앱을 만들고, 가끔 방송을 켜고, 야구는 KIA 타이거즈를 응원합니다.",
    sections: [
      {
        heading: "제토라는 이름으로",
        paragraphs: [
          "안녕하세요. 제토로 활동하는 류태열입니다. 지금은 호남대학교 컴퓨터공학과를 휴학하고 앱 두 개를 만들고 있어요.",
          "하나는 혼자 만드는 일상캘린더, 다른 하나는 CodeCrew에서 만드는 디스코드 앱 ‘다중 라이브 알림’입니다. 이렇게 나란히 적고 보니 둘 다 때가 되면 누군가에게 소식을 전하는 앱이네요. 하나는 약속 시간, 다른 하나는 방송 시작을 알려 줍니다.",
        ],
      },
      {
        heading: "가끔은 제가 방송을 켭니다",
        paragraphs: [
          "방송 알림 앱을 만드는 저도 가끔 치지직이나 유튜브에서 방송을 해요. 좋아하는 스포츠는 야구입니다. 응원하는 팀은 KIA 타이거즈고요.",
          "여기엔 개발하다가 막혔던 일도, 직접 코드를 쓸 때와 AI의 도움을 받을 때의 차이도 적어 보려고요. 그러다 가끔 야구 얘기가 올라오면 그날은 경기가 꽤 재미있었나 보다 해 주세요.",
        ],
      },
    ],
  },
  {
    slug: "calendar-shifts",
    date: "2026.12.26",
    category: "개발",
    readingTime: "1분",
    title: "달력에서 이번 달 예상 급여까지 보기",
    excerpt: "일상캘린더에 아르바이트 일정을 넣으면 무엇을 알 수 있을까요?",
    sections: [
      {
        heading: "이번 주 금요일 저녁, 비어 있나?",
        paragraphs: [
          "예를 들어 이번 주에는 금요일 저녁에 일하고 다음 주에는 토요일에 일한다고 해 볼게요. 친구가 다음 주 금요일에 만나자고 하면 날짜부터 다시 확인하게 되죠.",
          "일상캘린더에서는 근무 일정과 약속을 같은 달력에 표시할 수 있어요. 월간 보기로 어느 날 일하는지 살펴보고, 주간 보기로 바꾸면 일하는 시간 앞뒤로 얼마나 여유가 있는지 보입니다.",
        ],
      },
      {
        heading: "이번 달엔 얼마나 받을까?",
        paragraphs: [
          "근무 일정은 월말에도 쓸모가 있습니다. 등록해 둔 근무를 바탕으로 월별 예상 급여와 지급 예정 내역을 확인할 수 있거든요. 일한 날짜를 세려고 달력의 첫째 주부터 다시 훑을 필요가 없습니다.",
        ],
      },
    ],
  },
  {
    slug: "discord-live-alerts",
    date: "2026.12.26",
    category: "개발",
    readingTime: "1분",
    title: "방송 시작과 다시보기를 다른 채널로 보내는 법",
    excerpt: "다중 라이브 알림으로 디스코드 서버의 방송 공지와 영상 보관함을 나눠 봅니다.",
    sections: [
      {
        heading: "방송을 기다리는 사람에게만 알리기",
        paragraphs: [
          "방송이 시작됐다는 알림은 바로 받고 싶지만, 클립이 올라올 때마다 휴대폰이 울리는 건 부담스러울 수 있어요. CodeCrew에서 만드는 ‘다중 라이브 알림’에서는 알림 종류마다 메시지가 도착할 채널과 멘션할 역할을 따로 정할 수 있습니다.",
          "예를 들어 치지직 라이브는 ‘방송 공지’ 채널에 보내고, 방송 시작 알림을 신청한 역할만 멘션합니다. 다시보기와 클립은 멘션 없이 ‘영상 보관함’ 채널로 보내 두면 나중에 한꺼번에 찾아보기 편해요.",
        ],
      },
      {
        heading: "실제 방송을 기다리지 않고 확인하기",
        paragraphs: [
          "디스코드에서 /알림목록을 입력해 등록한 알림을 확인하세요. 그다음 /알림테스트로 메시지를 보내면 설정한 채널에 잘 도착하는지 미리 확인할 수 있습니다.",
        ],
      },
    ],
  },
];
