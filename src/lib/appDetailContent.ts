import type { Product, LocalizedText } from "../sanity/lib/types";

type Feature = { title: LocalizedText; body: LocalizedText; image: string };
type Room = {
  hero: string;
  headline: LocalizedText;
  intro: LocalizedText;
  videoHeading: LocalizedText;
  videoBody: LocalizedText;
  featureHeading: LocalizedText;
  features: Feature[];
};
const text = (ko: string, en: string): LocalizedText => ({ ko, en });
const rooms: Record<string, Room> = {
  whentogo: {
    hero: "/apps-art/whentogo/logu.png",
    headline: text("몇 시부터 준비하면\n늦지 않을까요?", "When should I\nget ready?"),
    intro: text("약속 시각과 이동·준비·여유 시간을 입력하세요. 준비 시작과 출발 시각을 한눈에 보고 카운트다운을 켤 수 있어요.", "Enter your appointment, travel time, prep time and buffer. See when to start and leave, then start the countdown."),
    videoHeading: text("오후 6시 약속이라면?", "Meeting at six?"),
    videoBody: text("준비부터 출발까지, 예시로 따라 해 보세요.", "Follow a sample plan from getting ready to leaving."),
    featureHeading: text("시간 계산", "Timing"), features: [],
  },
  calllist: {
    hero: "/apps-art/calllist/logu.png",
    headline: text("여러 곳에 전화할 때,\n한 곳씩 차근차근.", "Many calls to make?\nTake them one at a time."),
    intro: text("이사 견적을 알아볼 때, 회식 장소를 정할 때, 모임 멤버들에게 연락할 때. 전화할 곳을 쭉 등록하고 한 곳씩 전화하며 답변을 남겨보세요. 기록은 이 기기에만 저장돼요.", "Getting moving quotes, finding a restaurant for a team dinner, or calling club members? Make a list, call each number and jot down what you hear. Records stay on this device."),
    videoHeading: text("이사업체 세 곳에 견적 묻기", "Get quotes from three movers"),
    videoBody: text("업체를 등록하고 한 곳씩 전화해 보세요. 견적과 포함 항목을 적고, 전화를 받지 않은 곳만 다시 찾아봐요.", "List the movers, call each one and note the price and what it covers. Then filter for those who didn’t pick up."),
    featureHeading: text("연락 관리", "Calls"), features: [],
  },
  sortnote: {
    hero: "/apps-art/sortnote-room-v1.webp",
    headline: text("적기만 하면,\n정리는 SortNote가.", "Jot it down.\nSortNote sorts it out."),
    intro: text(
      "어떤 내용이든 적기만 하면, 기기에서 일정, 할 일, 아이디어, 노트로 자동 분류해요. 한국어·영어·일본어·스페인어를 지원합니다.",
      "Write a line and SortNote sorts it on your device into schedules, tasks, ideas, or notes. Available in English, Japanese, Spanish, and Korean.",
    ),
    videoHeading: text("소티와 함께\n만나보세요.", "Meet Sorty.\nWatch it sort."),
    videoBody: text("어떤 내용이든 적기만 하면, 일정, 할 일, 아이디어, 노트로 정리돼요. 소티와 함께 짧은 영상으로 확인해 보세요.", "Write one line and SortNote organizes it into schedules, tasks, ideas, or notes. Take a quick look with Sorty."),
    featureHeading: text("기록부터 정리까지", "From capture to clarity"),
    features: [
      { title: text("한 줄로 기록", "Capture in one line"), body: text("떠오르는 순간에 빠르게 남겨요.", "Write a quick note as soon as a thought comes to mind."), image: "/apps-art/sortnote-feature-1.webp" },
      { title: text("메모 자동 분류", "Sort notes automatically"), body: text("기기에서 메모를 분류해 일정과 생각을 한눈에 보여줘요.", "On-device sorting helps you find plans and ideas at a glance."), image: "/apps-art/sortnote-feature-2.webp" },
      { title: text("웹에서도 사용", "Use it on the web"), body: text("브라우저에서도 SortNote를 열 수 있어요.", "Open SortNote in your browser, too."), image: "/apps-art/sortnote-feature-3.webp" },
    ],
  },
  daybybaby: {
    hero: "/apps-art/daybybaby-room-v1.webp",
    headline: text(
      "기록은 가볍게.\n아기의 하루는 오래도록.",
      "Less effort to log.\nMore little moments, kept.",
    ),
    intro: text(
      "아이의 하루를 기록하고, 함께 자라는 순간을 간직해요.",
      "Record your baby's day and keep the moments of growing together.",
    ),
    videoHeading: text(
      "푸리와 먼저\n만나보세요.",
      "Meet Ppuri.\nSee a little day unfold.",
    ),
    videoBody: text(
      "짧은 영상을 통해 DayByBaby가 어떤 앱인지, 푸리와 함께 확인해 보세요.",
      "Take a short look at DayByBaby and discover its everyday features with Ppuri.",
    ),
    featureHeading: text(
      "오늘도, 작지만 특별한 순간들.",
      "Little moments. A day like no other.",
    ),
    features: [
      {
        title: text("간편 입력", "Quick logging"),
        body: text(
          "반복되는 기록은 간편하게. 아이에게 집중할 시간을 더 많이.",
          "Make repeated entries easier. Leave more time for your baby.",
        ),
        image: "/apps-art/daybybaby-quick-v2.webp",
      },
      {
        title: text("하루를 한눈에", "A day at a glance"),
        body: text(
          "수유와 일상의 기록을 한곳에서 돌아보세요.",
          "Look back on feeding and everyday records, all in one place.",
        ),
        image: "/apps-art/daybybaby-daily-v2.webp",
      },
      {
        title: text("함께 남기는 기록", "Memories, together"),
        body: text(
          "함께 자라는 평범한 하루를, 오래 간직할 이야기로.",
          "Keep the ordinary days of growing together as stories to return to.",
        ),
        image: "/apps-art/daybybaby-family-v2.webp",
      },
    ],
  },
  memogrip: {
    hero: "/apps-art/memogrip-room-v3.webp",
    headline: text(
      "한 줄만 적으면,\n폴더별로 깔끔하게.",
      "Jot one line.\nSorted into your folders.",
    ),
    intro: text(
      "일정·생활·아이디어 기본 폴더와 다단계 하위 폴더, #태그로 생각을 구조화하는 메모 워크스페이스입니다.",
      "A folder-and-tag memo workspace powered by collapsible split rails, drag-and-drop, and AI auto-sorting.",
    ),
    videoHeading: text(
      "새로워진 MemoGrip 2.0을\n만나보세요.",
      "Meet the new\nMemoGrip 2.0.",
    ),
    videoBody: text(
      "한 줄 기록부터 분할 폴더·드래그 정리·#태그 탐색까지 살펴보세요.",
      "See one-line capture, split-rail folders, drag-and-drop, and #tag browsing in action.",
    ),
    featureHeading: text(
      "생각은 빠르게, 폴더는 정교하게.",
      "Fast capture. Structured folders.",
    ),
    features: [
      {
        title: text("한 줄 입력 · AI 폴더 정리", "One-line capture & AI folder sort"),
        body: text(
          "분류 고민 없이 바로 적으면 AI가 내 다단계 폴더 경로의 의미를 파악해 자동 정리해요.",
          "Write without sorting first—AI understands your nested folder tree and files each memo automatically.",
        ),
        image: "/apps-art/memogrip-feature-1-v2.webp",
      },
      {
        title: text("분할 폴더 · 드래그 · #태그", "Split-rail folders, drag-drop & #tags"),
        body: text(
          "좌우 분할 레일에서 폴더를 접고 펼치며 드래그로 옮기고, #태그로 폴더를 가로질러 모아보세요.",
          "Collapse or expand your folder rail, drag memos directly into place, and browse #tags across every folder.",
        ),
        image: "/apps-art/memogrip-feature-2.webp",
      },
      {
        title: text("로컬 무료 · 4개 언어 · 3가지 테마", "Local-first, 4 languages & 3 themes"),
        body: text(
          "로그인 없이 기기에서 무료로 시작하고, 쿨 페이퍼·미스트·CLI 터미널 테마를 취향대로 골라 쓰세요.",
          "Start free offline on your device in 4 languages, with Cool Paper, Mist Forest, and Pro CLI Terminal themes.",
        ),
        image: "/apps-art/memogrip-feature-3.webp",
      },
    ],
  },
  goodgo: {
    hero: "/apps-art/goodgo-room-v2.webp",
    headline: text(
      "나서기 전의 하루를,\n조금 더 여유롭게.",
      "A little more calm.\nBefore you head out.",
    ),
    intro: text(
      "날씨, 교통, 준비시간, 준비물.. 모두 져니가 챙겨줘요.",
      "Work back from arrival time to plan preparation and departure.",
    ),
    videoHeading: text(
      "출발하기 전,\n저니와 준비해요.",
      "Before you leave,\ntake a look.",
    ),
    videoBody: text(
      "준비할 시간과 챙길 것들을 모아보세요.",
      "Bring together the time to get ready and the things to take.",
    ),
    featureHeading: text(
      "좋은 출발은, 작은 준비부터.",
      "A good start begins with little preparations.",
    ),
    features: [
      {
        title: text("준비부터 준비하자", "Work backwards"),
        body: text(
          "도착 시간과 이동 시간을 기준으로 준비와 출발 시간을 계산해요.",
          "Calculate preparation and departure from arrival and travel time.",
        ),
        image: "/apps-art/goodgo-feature-1.webp",
      },
      {
        title: text("내 이동 방식으로", "Your way of getting there"),
        body: text(
          "목적지와 이동 방법을 정하고 필요한 이동 시간을 반영해요.",
          "Choose a destination and travel method, then factor in travel time.",
        ),
        image: "/apps-art/goodgo-feature-2.webp",
      },
      {
        title: text("빠뜨리지 않도록", "Don't leave it behind"),
        body: text(
          "날씨와 준비물 체크리스트를 함께 살펴봐요.",
          "Check the weather and your essentials together.",
        ),
        image: "/apps-art/goodgo-feature-3.webp",
      },
    ],
  },
  bookbap: {
    hero: "/apps-art/bookbap-room-v2.webp",
    headline: text(
      "읽은 만큼,\n내 안에 남는 이야기.",
      "Stories you read.\nStories that stay.",
    ),
    intro: text(
      "책과 문장, 나만의 독서 기록을 한곳에 간직해요.",
      "Keep books, meaningful lines, and your own reading history together.",
    ),
    videoHeading: text(
      "나만의 책장을\n만나보세요.",
      "Step into\nyour own bookshelf.",
    ),
    videoBody: text(
      "책을 기록하고 문장을 간직하는 흐름을 소개해요.",
      "Discover a place for recording books and keeping meaningful words.",
    ),
    featureHeading: text(
      "책 한 권이 남기는, 나만의 흔적.",
      "The traces a book leaves in your life.",
    ),
    features: [
      {
        title: text("나만의 책 기록", "Your books"),
        body: text(
          "읽는 책과 독서의 흐름을 기록해요.",
          "Record your books and your reading journey.",
        ),
        image: "/apps-art/bookbap-feature-1.webp",
      },
      {
        title: text("간직하고 싶은 문장", "Words worth keeping"),
        body: text(
          "마음에 남은 문장과 생각을 모아두세요.",
          "Collect the words and thoughts that stay with you.",
        ),
        image: "/apps-art/bookbap-feature-2.webp",
      },
      {
        title: text("책을 찾고 더하기", "Find a book"),
        body: text(
          "ISBN 검색으로 책을 찾아 내 기록에 더해요.",
          "Find books by ISBN and add them to your records.",
        ),
        image: "/apps-art/bookbap-feature-3.webp",
      },
    ],
  },
  callkeep: {
    hero: "/apps-art/callkeep-room-v1.webp",
    headline: text(
      "전화할 사람도,\n다음 할 일도 한곳에.",
      "People to call.\nNext steps, together.",
    ),
    intro: text(
      "프로젝트별로 연락할 사람을 모으고, 통화 결과와 다음 연락을 직접 기록해요.",
      "Group people to call by project, then record each outcome and follow-up yourself.",
    ),
    videoHeading: text(
      "연락이 많은 날도,\n차근차근 이어가도록.",
      "Keep every call moving.",
    ),
    videoBody: text(
      "여러 사람에게 연락하고, 결과와 다음 할 일을 정리하는 CallKeep을 소개해요.",
      "Meet CallKeep: a clear place for calls, outcomes and what comes next.",
    ),
    featureHeading: text(
      "연락의 흐름을 놓치지 않도록.",
      "Keep every conversation on track.",
    ),
    features: [
      {
        title: text("프로젝트별 연락", "Calls by project"),
        body: text(
          "한 프로젝트에 여러 연락 대상을 모아 차례로 관리해요.",
          "Group several people under a project and work through them one by one.",
        ),
        image: "",
      },
      {
        title: text("결과를 직접 기록", "Record each outcome"),
        body: text(
          "전화 후 결과와 메모를 직접 남겨 다음 행동을 정리해요.",
          "After each call, record the result and a note to guide your next step.",
        ),
        image: "",
      },
      {
        title: text("다음 연락까지 관리", "Keep follow-ups in view"),
        body: text(
          "다시 연락할 대상과 예정된 후속 일을 한눈에 살펴봐요.",
          "See who needs another call and keep upcoming follow-ups in view.",
        ),
        image: "",
      },
    ],
  },
};

export function appRoom(product: Product): Room {
  const raw = (product.name || product.displayName)
    .toLowerCase()
    .replace(/[^a-z]/g, "");
  const key =
    (
      {
        bebe: "daybybaby",
        memo: "memogrip",
        allinmemo: "memogrip",
        readygo: "goodgo",
        innerbrary: "bookbap",
      } as Record<string, string>
    )[raw] || raw;
  return (
    rooms[key] || {
      hero: product.localImage || "/apps-art/village-v1.webp",
      headline: text(product.displayName, product.displayName),
      intro: text(product.description, product.description),
      videoHeading: text("영상으로 만나보세요.", "See the story."),
      videoBody: text(
        "작은 순간에서 시작하는 이야기.",
        "A story starting with little moments.",
      ),
      featureHeading: text(
        "일상 곁에 놓인 작은 경험.",
        "Little experiences for everyday life.",
      ),
      features: [],
    }
  );
}
