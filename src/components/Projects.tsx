import { motion } from 'framer-motion';
import styles from './Projects.module.css';

interface PLink { label: string; href: string; type: 'github' | 'youtube' | 'demo'; }

interface Decision { title: string; body: string; }

interface Trouble {
  title: string;
  problem: string;
  cause: string;
  solution: string;
  result: string;
}

interface Project {
  number: string;
  title: string;
  subtitle: string;
  events: string[];
  desc: string;
  role: string[];
  decisions?: Decision[];
  troubleshooting?: Trouble[];
  tags: string[];
  links: PLink[];
}

interface MiniProject {
  title: string;
  year: string;
  event: string;
  tags: string[];
  links: PLink[];
  award?: string;
}

const MINI_PROJECTS: MiniProject[] = [
  {
    title: '아동 안전을 위한 인공지능 모니터링 시스템',
    year: '2021',
    event: '2021년도 대한전기학회 산업전기위원회 추계학술대회',
    tags: ['Python', 'Raspberry Pi', 'Google Cloud API', 'AWS IoT', 'MQTT'],
    links: [],
  },
  {
    title: '학생 안전 관리 시스템 (DREAMY)',
    year: '2021',
    event: '2021년 이브와 ICT멘토링',
    award: '2021 이브와 공모전 입선 🏆',
    tags: ['Node.js', 'MySQL', 'MQTT', 'Vue.js', 'Arduino ESP32'],
    links: [{ label: 'YouTube', href: 'https://www.youtube.com/watch?v=7rJORjFjFyQ', type: 'youtube' }],
  },
];

const PROJECTS: Project[] = [
  {
    number: '01',
    title: 'AI 기반 협업형 여행 관리 플랫폼 (TripMoa)',
    subtitle: '팀 프로젝트',
    events: ['2026.12 완료'],
    desc: '여행 일정 자동 생성·관리부터 동행자 매칭, 정산까지 여행의 전 과정을 동행자와 함께 관리할 수 있는 AI 기반 협업형 여행 관리 플랫폼입니다.',
    role: [
      'AI 일정 생성 서버 개발 (FastAPI) — 다중 숙소·출발지·고정 방문 장소를 날짜별 기준점으로 장소를 배정하고, 여행 페이스·일일 활동 시간·식사 시간대를 반영해 하루 일정을 생성. 최근접 이웃 + 2-opt로 동선을 최적화해 이동 거리 30% 이상 단축',
      '외부 API 연동 — NAVER 장소 검색·지도 API와 ODsay 대중교통 길찾기 연동, ODsay 호출 한도 관리와 직선거리 폴백 구현, 종료 시간 초과 시 고정 방문을 유지한 채 일정을 재계산하는 API 개발',
      'Spring Boot 일정 도메인 개발 — 일차·일정 노드 타임라인 CRUD·정렬·이동, AI 서버 연동 클라이언트, 일정 자동 계산·편집 API, 지출·바우처와 일정 노드 연결',
      '실시간 협업 기능 개발 — STOMP WebSocket 인증과 여행 변경 알림 발행, 프론트 실시간 동기화, AI 생성 중 동시 편집 잠금과 이전 일정 되돌리기',
      '프론트엔드 개발 (React/TypeScript) — AI 일정 생성 설정 입력·검증 모달, 일정 타임라인(DayAll·DayDetail) 화면, 공통 UI·디자인 시스템 정리',
      'CI/CD 구축 — AI·백엔드·프론트 3개 레포에 GitHub Actions CI와 EC2 자동 배포 적용',
    ],
    decisions: [
      {
        title: '체류시간을 장소명 키워드로 세분화',
        body: '"관광지" 한 카테고리 안에도 궁궐처럼 오래 머무는 곳과 전망대처럼 잠깐 들르는 곳의 편차가 커서, 카테고리 하나로 처리하면 하루 일정의 과부하 판단이 부정확해집니다. 새 데이터나 API 없이 이미 가진 장소명만으로 체류시간을 세분화했습니다.',
      },
      {
        title: '실시간 동기화에서 내 변경 알림은 걸러서 중복 반영 방지',
        body: 'REST 요청에 탭별 X-Client-Id를 실어 보내고 서버가 이를 변경 이벤트의 originId로 돌려주면, 같은 탭이 이미 화면에 반영한 변경은 구독 처리에서 제외합니다. STOMP 연결 시에는 액세스 토큰을 검증하고 사용자 정보를 세션에 연결합니다.',
      },
      {
        title: '종료 시간 초과 시 고정 방문을 유지하고 일반 장소만 제외해 재계산',
        body: '사용자가 시간·날짜를 직접 고정한 방문 장소는 유지하고, 하루 종료 시간을 넘기는 경우 일반 장소를 제외한 뒤 시간표를 다시 계산합니다.',
      },
    ],
    troubleshooting: [
      {
        title: 'ODsay 무료 한도(하루 30건) 대응',
        problem: '대중교통 경로를 무료 플랜(하루 30건)으로 조회해야 해서, 호출이 몰리거나 외부 API가 장애일 때 일정 생성이 지연되거나 실패할 수 있었습니다.',
        cause: '초기에는 한도를 하루 1,000건으로 가정하고 조회 결과를 캐시하는 방식으로 설계했지만, 실제 무료 한도는 30건이었고 약관상 결과 데이터의 저장(캐시 포함)도 금지되어 있었습니다.',
        solution: '캐시를 제거하고 결과를 저장하지 않도록 바꿨습니다. 하루 총량은 한도의 90%로 제한하고, 일정 생성 1회당 호출 상한과 연속 실패 3회 시 10분 쿨다운을 두었으며, 사용량은 파일에 보관해 재시작 후에도 이어지게 했습니다. 일정 생성 중에는 ODsay를 기본 호출하지 않고, 사용자가 구간을 선택할 때 실시간으로 조회합니다.',
        result: '한도 소진이나 외부 API 장애가 있어도 일정 생성이 중단되지 않고 직선거리 추정으로 폴백해 완료됩니다.',
      },
      {
        title: 'AI 일정 생성 중 다른 멤버의 수정이 사라지는 문제',
        problem: 'AI 일정 생성은 일정 전체를 새로 만들어 덮어쓰기 때문에, 생성 중에 다른 멤버가 일정을 고치면 그 수정이 안내 없이 사라질 수 있었습니다.',
        cause: '생성 작업과 편집 작업이 같은 일정 데이터를 동시에 바꿀 수 있는 구조였습니다.',
        solution: '여행별 "생성 중" 상태를 두고, 생성 중에는 일정 구조를 바꾸는 편집을 409로 즉시 거절하면서 누가 생성 중인지 안내했습니다(메모는 유지되므로 허용). 덮어쓰기 전에 스냅샷을 저장해 이전 일정으로 되돌리기도 지원했습니다.',
        result: '생성 중 다른 멤버의 수정이 소실되지 않고, 생성 결과가 마음에 들지 않으면 이전 일정으로 복구할 수 있습니다. 상태를 서버 메모리에 두기 때문에 서버 1대 구성을 전제로 합니다.',
      },
      {
        title: '부자연스러운 일정이 생성되던 알고리즘 문제',
        problem: '생성된 일정에서 동선이 지그재그로 튀고, 같은 지역의 장소가 여러 날에 흩어지며, 맛집·카페가 연달아 배치되는 등 부자연스러운 결과가 나왔습니다.',
        cause: '방문 순서를 카테고리 고정 패턴과 입력 순서대로 정해 위·경도를 고려하지 않았고, 날짜 배정은 장소 개수만 맞추는 라운드로빈이라 지역이 분산되었습니다. 또한 장소 분류가 부분 문자열 키워드에 의존해 "기차역"이 "차" 키워드 때문에 카페로 분류되는 오분류도 있었습니다.',
        solution: '방문 순서를 최근접 이웃 + 2-opt 기반 거리 순으로 바꾸고 카테고리 쏠림만 별도로 보정했습니다. 날짜 배정은 지리적 군집으로 같은 지역을 같은 날에 묶고, 하루 식사 슬롯 수와 페이스별 카페 상한을 넘는 장소는 미리 제외했습니다. 분류는 호텔·교통 키워드를 먼저 검사하도록 순서를 조정했습니다.',
        result: '이전 방식의 동선이 같은 6곳 기준 약 4.8배 멀었던 문제를 거리 기반 정렬로 해소했습니다.',
      },
      {
        title: '동시 요청 시 불필요하게 로그아웃되던 문제',
        problem: '여러 탭이나 동시 요청이 같은 리프레시 토큰으로 재발급을 요청하면, 먼저 처리된 요청이 토큰을 교체한 뒤 나머지가 "존재하지 않는 토큰"으로 실패해 사용자가 불필요하게 로그아웃될 수 있었습니다.',
        cause: '리프레시 토큰을 재발급할 때마다 교체하는 로테이션 방식이라, 동시에 들어온 요청 중 하나만 유효한 토큰을 쓸 수 있었습니다.',
        solution: '재발급 조회에 비관적 락을 걸어 같은 토큰의 동시 요청을 순서대로 처리하고, 교체된 직전 토큰을 20초 동안만 유효하게 보관해 뒤늦게 온 요청에는 이미 발급된 최신 토큰을 돌려줬습니다. 운영(HTTPS)에서 로그아웃 쿠키가 지워지지 않던 문제도 발급 때와 같은 secure·sameSite 속성으로 삭제하도록 고쳤습니다.',
        result: '동시 재발급 요청에서도 세션이 유지되고, 운영 환경에서 로그아웃이 정상 동작합니다.',
      },
    ],
    tags: ['Python', 'FastAPI', 'Spring Boot', 'React', 'TypeScript', 'STOMP', 'NAVER API', 'ODsay API', 'Docker', 'GitHub Actions'],
    links: [
      { label: 'GitHub', href: 'https://github.com/TripMoa', type: 'github' },
      { label: '시연 영상', href: 'https://youtu.be/e-zc3VgjEa8', type: 'youtube' },
    ],
  },
  {
    number: '02',
    title: 'LG Aimers 9기 해커톤 — 투구 제구 성공 확률 예측',
    subtitle: '팀 프로젝트(5인) · Phase 2 해커톤',
    events: ['LG Aimers 9기 (LG AI연구원)', 'Private 리더보드 494위'],
    desc: 'LG 트윈스 데이터분석팀이 출제한 과제로, 2019~2024 시즌 투구 데이터를 학습해 2025 시즌(정답 비공개) 투구의 제구 성공 확률을 예측하는 모델을 개발했습니다. 최종 Private 점수 969.63511로 494위를 기록했습니다(총 제출 48회).',
    role: [
      '투구 단위 피처 설계 — 투수 최근 경기 흐름, 투수·타자 매치업 차이, 구종 분포 엔트로피, 카운트·주자·후반 이닝·2아웃을 합친 압박 점수, 월·카운트·이닝별 Trackman 구속·회전수·무브먼트 집계, 클러치·주자 있을 때·후반 이닝 조건부 제구 성공률 등 46개 피처',
      '시간 누수 방지 — 집계 피처를 시즌·월 기준 과거 시점 값만 쓰도록 결합하고, 테스트 각 행을 독립적으로 예측하도록 룩업을 학습 시점에 미리 계산해 정적 파일로 사용',
      'LightGBM·CatBoost 시드 앙상블과 로지스틱 회귀 스태킹으로 추론 파이프라인 구성, 팀원의 하이퍼파라미터·ID 피처 레시피와 결합',
    ],
    decisions: [
      {
        title: '집계 피처는 과거 시점 값만 결합해 미래 정보 차단',
        body: '투수·타자의 누적 성공률이나 Trackman 집계를 그대로 붙이면 같은 시점·미래 데이터가 섞일 수 있어서, 시즌과 월을 하나의 시간 키로 만들어 backward as-of 결합(같은 시점은 제외)으로 직전까지의 값만 쓰도록 했습니다.',
      },
      {
        title: '테스트 행을 독립적으로 예측하도록 룩업을 사전 계산',
        body: '추론 시 다른 테스트 행이나 전체 분포를 참조하지 않도록, 학습 데이터와 제공된 Trackman 과거 로그만으로 집계를 미리 계산해 정적 파일로 저장했습니다. 추론 스크립트는 각 행 자신의 값으로 조회하고 예측만 합니다.',
      },
      {
        title: 'LightGBM과 CatBoost를 각각 10개 시드로 앙상블한 뒤 스태킹',
        body: '두 모델의 예측을 시드별로 평균해 분산을 줄이고, 두 모델의 logit과 카운트 압박 지표를 입력으로 로지스틱 회귀 메타모델을 학습시켜 최종 확률을 만들었습니다.',
      },
    ],
    tags: ['Python', 'LightGBM', 'CatBoost', 'pandas', 'Stacking', 'Trackman'],
    links: [
      { label: 'GitHub', href: 'https://github.com/lgamiers9/controlcast', type: 'github' },
    ],
  },
  {
    number: '03',
    title: 'AI기반 회의록 관리 시스템 (DialoG)',
    subtitle: '팀 프로젝트',
    events: ['이젠아카데미DX교육센터 백엔드 웹개발자 부트캠프'],
    desc: '회의 내용을 실시간 텍스트화하고, 회의록·일정을 자동 생성하며 챗봇으로 회의 내용을 검색·질의할 수 있는 웹 서비스입니다.',
    role: [
      '실시간 STT 서버 개발 — 브라우저 AudioWorklet이 48kHz 입력을 16kHz Int16 PCM으로 변환해 WebSocket으로 전송하고, 서버에서 10ms(320B) 프레임으로 분할해 CLOVA Speech gRPC로 스트리밍',
      '화자 구분(Diarization) 구현 — 회의 종료 후 녹음본을 Object Storage에 업로드하고 CLOVA 장문 인식(비동기)으로 최대 10인 화자를 분리, 결과 JSON을 받아 화자별 발화와 발언 비율 산출',
      '프론트엔드 기본 구조 설계 — 서비스 페이지 9개의 HTML/CSS/JS 구조 설계, 실시간 음성 녹음·STT 처리 화면 구현',
      '배포 환경 구성 — AI 서버 Dockerfile 작성, Docker Compose로 AI·백엔드·프론트·Redis·Caddy 구성(AWS RDS 연동), Caddy에 AI 서버 라우트 추가',
      'Spring Boot 백엔드와 STT·화자 분석 서버 연동',
    ],
    decisions: [
      {
        title: 'STT와 화자 구분을 2단계로 분리',
        body: 'CLOVA Speech 스트리밍(gRPC) 응답에는 화자 정보가 없어서, 실시간 자막은 스트리밍으로 처리하고 회의 종료 후 녹음본을 Object Storage에 올려 장문 인식(비동기)으로 화자를 분석하도록 나눴습니다. 업로드 완료 이벤트가 끝난 뒤에 종료 신호를 보내, 분석 요청 시점에 파일이 항상 존재하도록 순서를 보장했습니다.',
      },
      {
        title: '브라우저에서 16kHz PCM으로 변환 후 서버에서 10ms 프레임 분할',
        body: '브라우저 마이크 입력(48kHz)을 AudioWorklet에서 16kHz Int16 PCM으로 변환해 WebSocket으로 보내고, 서버는 임의 크기로 도착하는 청크를 버퍼에 쌓아 정확히 10ms(320B) 단위로 잘라 gRPC에 전달합니다. 서버 마이크(PyAudio) 방식에서 브라우저 입력 방식으로 구조를 변경했습니다.',
      },
      {
        title: 'DB를 MySQL 컨테이너에서 AWS RDS로 전환',
        body: 'Compose의 MySQL 컨테이너 대신 RDS를 사용하도록 구성하고, Redis에는 헬스체크를 두어 AI 서버가 Redis 정상 기동 이후에만 시작되도록 했습니다.',
      },
    ],
    troubleshooting: [
      {
        title: '배포 환경에서 실시간 STT가 동작하지 않던 문제',
        problem: '로컬에서는 실시간 STT가 정상 동작했지만, 배포 후에는 음성 인식이 시작되지 않았습니다.',
        cause: 'WebSocket 주소가 ws://localhost:8000으로 하드코딩되어 있어, 배포 환경에서는 브라우저가 사용자 PC의 localhost로 접속을 시도했고 HTTPS 페이지의 ws:// 연결은 차단되었습니다. 또한 리버스 프록시에 AI 서버로 가는 경로가 없어 요청이 도달하지 못했습니다.',
        solution: '페이지 프로토콜에 따라 ws/wss를 선택하고 location.host 기준 상대 경로로 변경했습니다. Caddy 리버스 프록시에 AI 서버 라우트(/ws, /api/analyze)를 추가해 해당 요청을 AI 서버로 전달했습니다.',
        result: '배포 환경에서 실시간 STT와 화자 분석이 동작하게 되었습니다.',
      },
      {
        title: '실시간 인식 결과의 문장이 끊기거나 붙던 문제',
        problem: '인식 결과에서 문장이 중간에 끊기거나 여러 문장이 길게 붙어 회의록 가독성이 떨어졌습니다.',
        cause: 'CLOVA 스트리밍은 문장이 아닌 끝점(EPD) 기준 단위로 응답하고, 분할 임계값(무음·지속시간·음절)의 기본값이 모두 미사용(0)이라 문장 경계를 앱에서 직접 판단해야 했습니다.',
        solution: '무음 700ms·최대 발화 8초·음절 80개 기준의 semanticEpd를 설정하고, 문장부호를 우선으로 길이 조건을 결합한 종결 판정 로직으로 재설계했습니다. 최소 길이를 2자에서 5자로 올리고 끊김 판정에 길이 조건을 추가했으며, 임계값은 환경변수로 분리해 코드 수정 없이 조정할 수 있게 했습니다.',
        result: '문장 중간 끊김과 과도하게 붙는 현상이 줄었습니다.',
      },
    ],
    tags: ['Python', 'FastAPI', 'CLOVA Speech', 'WebSocket', 'gRPC', 'AudioWorklet', 'Object Storage', 'Spring Boot', 'Docker', 'Nginx', 'AWS EC2'],
    links: [
      { label: 'GitHub',    href: 'https://github.com/DialoG1125',               type: 'github'  },
      { label: 'YouTube',   href: 'https://www.youtube.com/watch?v=CXcnrlnhUwg', type: 'youtube' },
    ],
  },
  {
    number: '04',
    title: '협동로봇 기반 객체 인식을 활용한 결제 및 포장 지원 로봇시스템',
    subtitle: '팀 프로젝트',
    events: ['2024년도 한국생산제조학회 추계학술대회', '2024 로보월드', '2024 CO-SHOW'],
    desc: 'YOLOv4·CRNN으로 상품을 인식하고, 키오스크 결제부터 로봇 팔 포장까지 전 과정을 자동화한 협동로봇 시스템입니다.',
    role: [
      'React 기반 키오스크 개발 — 상품 이동·인식·결제·수령·종료 5단계 화면 흐름과 합계·매출 반영, 인식된 상품 목록과 합계를 실시간으로 표시',
      'Node.js 연동 서버 개발 — 객체 인식 서버·고객 등록 키오스크·로봇·키오스크를 REST API와 Socket.IO로 연결, 손글씨 닉네임 인증으로 고객 확인 (인식 모델은 타 팀원 담당)',
      'UR3e 협동로봇 제어 — 컨트롤러에 TCP로 URScript를 전송해 이동·그리퍼 동작을 제어하고, 키오스크 단계 전환에 맞춰 로봇 동작을 실행',
      '관리자 대시보드(ShopEZ3) 개발 — React와 Chart.js로 재고 수량·일일 매출·일일 누적 고객 수·대기 고객을 표시하고, 키오스크 결제 데이터(재고 차감·매출 누적)를 연동하는 Node.js 관리 서버 구현',
      '팀장으로 일정·역할 분배 총괄',
    ],
    decisions: [
      {
        title: '전시를 거치며 고객 인증 방식을 글자 인식으로 고도화 (로보월드 → CO-SHOW)',
        body: '로보월드에서는 스티커와 이름 입력으로 고객을 인식하는 방식으로 시연했고, 이후 CO-SHOW에서는 글자(손글씨) 인식 기반 고객 인증으로 발전시켰습니다. 손글씨로 쓴 닉네임의 인식 결과를 받아 고객 등록 키오스크 서버에 조회해 고객을 확인하고, 확인된 고객이 결제 단계로 이어지도록 서버와 키오스크를 연동했습니다.',
      },
      {
        title: '키오스크 단계 전환과 로봇 동작을 REST로 연결',
        body: '키오스크가 각 단계에 진입하면 로봇 서버의 단계별 엔드포인트를 호출하고, 서버는 해당 로봇 스크립트를 실행한 뒤 완료 상태를 응답합니다. 로봇 제어(UR3e 컨트롤러로 URScript 전송)를 서버 쪽에 두어 화면 코드와 분리했습니다.',
      },
      {
        title: '인식 결과를 Socket.IO 이벤트로 실시간 전달',
        body: '인식 서버가 보낸 클래스 ID 목록(줄바꿈·쉼표 구분, 종료 마커 포함)을 서버가 숫자 배열로 파싱·검증해 상품별로 이벤트를 발행하고, 키오스크는 이를 받아 인식 목록과 합계를 즉시 갱신합니다.',
      },
      {
        title: '인증된 고객은 한 번 조회 후 초기화',
        body: '손글씨로 인증된 닉네임을 고객 등록 키오스크 서버에 조회해 고객을 확인하고, 응답 후에는 서버에 저장한 고객 정보를 비우고 등록 서버에 삭제를 요청해 같은 고객 정보가 중복 전송되지 않게 했습니다.',
      },
    ],
    troubleshooting: [
      {
        title: '키오스크 화면이 로봇 동작보다 먼저 넘어가던 문제',
        problem: '키오스크 화면이 로봇 동작이 끝나기 전에 다음 단계로 넘어가, 화면 안내와 로봇 동작이 어긋났습니다.',
        cause: '화면 전환과 로봇 동작이 서로의 진행 상태를 알지 못했습니다.',
        solution: '로봇 서버가 로봇 스크립트 실행이 끝난 뒤에 완료 상태(completed)를 응답하도록 하고, 키오스크는 음성 안내와 로봇 호출을 병렬로 실행하되, 음성 안내와 로봇 완료 응답이 모두 끝난 뒤에만 다음 화면으로 이동하게 했습니다. 포장 종료 화면처럼 순서가 필요 없는 구간은 완료를 기다리지 않도록 구분했습니다.',
        result: '화면 안내와 로봇 동작이 단계별로 맞물려 진행됩니다. 다만 완료 신호는 로봇의 실제 상태가 아니라 동작 스크립트의 종료 기준이라, 아래 동작 시간 보정과 함께 맞췄습니다.',
      },
      {
        title: '그리퍼 동작 시간과 좌표 보정',
        problem: '그리퍼가 상품을 제대로 잡지 못하거나 동작이 겹치는 경우가 있었습니다.',
        cause: '로봇 컨트롤러에 명령을 보낸 뒤 정해진 시간만큼 기다렸다가 다음 동작을 실행하는 방식이라, 그리퍼 열기·닫기와 관절 이동에 필요한 시간이 부족하면 동작이 끝나기 전에 다음 명령이 실행되었습니다.',
        solution: '그리퍼 열기·닫기와 관절 이동의 대기 시간을 실제 동작으로 반복 테스트하며 조정하고, 그립 직전·그립 후 상승 같은 중간 위치를 두어 좌표를 보정했습니다. 카메라 촬영 위치에서 캐리어 위로 복귀하는 구간은 대기 시간이 3초 이하이면 충돌이 발생해 4초로 설정했습니다.',
        result: '이동·그립·포장 동작이 안정적으로 이어지도록 보정했습니다.',
      },
    ],
    tags: ['React', 'Node.js', 'Express', 'Socket.IO', 'Chart.js', 'UR3e', 'YOLOv4', 'CRNN', 'Axios'],
    links: [
      { label: '2024 로보월드 · 고객 인식', href: 'https://www.youtube.com/watch?v=K_iIgnoDD0o', type: 'youtube' },
      { label: '2024 CO-SHOW · 글자 인식', href: 'https://www.youtube.com/watch?v=814huLgABlY',  type: 'youtube' },
    ],
  },
  {
    number: '05',
    title: 'Robot Arm 센싱을 통한 AI 예지보전 솔루션 개발 및 구현',
    subtitle: '팀 프로젝트',
    events: ['산학연계 SW프로젝트', '2024년 대한산업공학회 추계학술대회', 'SW등록 C-2024-040063'],
    desc: '산업용 로봇 팔(UR3e)의 6축 센서 데이터를 CAE+GRU 모델로 분석해 이상 동작을 실시간으로 탐지·시각화하는 AI 솔루션입니다.',
    role: [
      '센서 데이터 수집 환경 구축 — WISE-2410·EVA-2210 장비를 UR3e 컨트롤러에 연결해 Modbus/TCP로 6축 센서 데이터(진동·전류·속도·위치·온도)를 실시간 수집, 3일간 일일 6시간 반복 동작으로 학습 데이터 확보',
      'WISE-PaaS/Dashboard 구성 — SingleStat·Graph·Thermometer 패널로 센서 데이터와 이상 탐지 현황(정상·주의·이상) 시각화 (AI 모델: 타 팀원 담당, CAE MSE 0.0095 / GRU MSE 0.00004 달성)',
      'AWS EC2에 Flask 서버와 MySQL 배포',
      'LINE 실시간 알림 연동 (WISE-PaaS/Notification) — 이상 감지 시 담당자에게 즉시 푸시 발송, 팀장으로 일정·역할 분배 총괄',
    ],
    tags: ['Python', 'Flask', 'MySQL', 'TensorFlow', 'CAE', 'GRU', 'WISE-PaaS', 'Modbus', 'AWS EC2'],
    links: [
      { label: 'GitHub',  href: 'https://github.com/nwkim6294/KW_Aius',          type: 'github'  },
      { label: 'YouTube', href: 'https://www.youtube.com/watch?v=b-ltp2Gh6-s',   type: 'youtube' },
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.label}>// 프로젝트</p>
        <h2 className={styles.title}>참여한 프로젝트입니다.</h2>

        <div className={styles.list}>
          {PROJECTS.map((p) => (
            <motion.article
              key={p.number}
              className={styles.card}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className={styles.num}>{p.number}</span>

              <div className={styles.info}>
                <div className={styles.eventRow}>
                  {p.events.map((e) => (
                    <span
                      key={e}
                      className={`${styles.event} ${e.includes('진행중') ? styles.eventInProgress : ''}`}
                    >{e}</span>
                  ))}
                </div>
                <h3 className={styles.cardTitle}>{p.title}</h3>
                <p className={styles.cardSub}>{p.subtitle}</p>
                <p className={styles.desc}>{p.desc}</p>

                {/* 담당 역할 */}
                <div className={styles.roleBox}>
                  <span className={styles.roleLabel}>담당 역할</span>
                  <ul className={styles.roleList}>
                    {p.role.map((r, i) => {
                      const [head, ...rest] = r.split(' — ');
                      return rest.length > 0 ? (
                        <li key={i}>
                          <strong>{head}</strong>
                          <span>{rest.join(' — ')}</span>
                        </li>
                      ) : (
                        <li key={i}><strong>{r}</strong></li>
                      );
                    })}
                  </ul>
                </div>

                {/* 기술 선택 근거 */}
                {p.decisions && (
                  <details className={styles.fold}>
                    <summary>
                      <span className={styles.foldTitle}>기술 선택 근거</span>
                      <span className={styles.foldCount}>{p.decisions.length}</span>
                    </summary>
                    <ul className={styles.decisionList}>
                      {p.decisions.map((d) => (
                        <li key={d.title}>
                          <strong>{d.title}</strong>
                          <p>{d.body}</p>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}

                {/* 트러블슈팅 */}
                {p.troubleshooting && (
                  <details className={styles.fold}>
                    <summary>
                      <span className={styles.foldTitle}>트러블슈팅</span>
                      <span className={styles.foldCount}>{p.troubleshooting.length}</span>
                    </summary>
                    <div className={styles.foldBody}>
                      {p.troubleshooting.map((t) => (
                        <div key={t.title} className={styles.trouble}>
                          <strong>{t.title}</strong>
                          <dl>
                            <dt>문제</dt><dd>{t.problem}</dd>
                            <dt>원인</dt><dd>{t.cause}</dd>
                            <dt>해결</dt><dd>{t.solution}</dd>
                            <dt>결과</dt><dd>{t.result}</dd>
                          </dl>
                        </div>
                      ))}
                    </div>
                  </details>
                )}

                {/* 기술 태그 */}
                <div className={styles.tags}>
                  {p.tags.map((t) => <span key={t} className={styles.tag}>{t}</span>)}
                </div>

                {/* 링크 */}
                {p.links.length > 0 && (
                  <div className={styles.links}>
                    {p.links.map((l) => (
                      <a
                        key={l.label}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className={styles[l.type]}
                      >
                        {l.type === 'youtube' ? '▶ ' : l.type === 'github' ? '↗ ' : '→ '}
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* 기타 프로젝트 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={styles.miniSection}
        >
          <p className={styles.miniLabel}>// 기타 프로젝트</p>
          <div className={styles.miniGrid}>
            {MINI_PROJECTS.map((p) => (
              <div key={p.title} className={styles.miniCard}>
                <div className={styles.miniTop}>
                  <span className={styles.miniYear}>{p.year}</span>
                  {p.award && <span className={styles.miniAward}>{p.award}</span>}
                </div>
                <p className={styles.miniTitle}>{p.title}</p>
                <p className={styles.miniEvent}>{p.event}</p>
                <div className={styles.miniTags}>
                  {p.tags.map((t) => <span key={t} className={styles.miniTag}>{t}</span>)}
                </div>
                {p.links.length > 0 && (
                  <div className={styles.miniLinks}>
                    {p.links.map((l) => (
                      <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={styles[l.type]}>
                        ▶ {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
