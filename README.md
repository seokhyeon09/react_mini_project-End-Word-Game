# react-end-word-game (웹 기반 끝말잇기 게임)

React의 핵심 Hook을 활용하여 구현한 웹 기반 끝말잇기 게임입니다. 사용자의 입력에 따라 즉각적으로 반응하는 동적인 UI를 경험할 수 있으며, 직관적이고 끊김 없는 게임 플레이 환경을 제공하는 데 중점을 두었습니다.

## Links
- **배포 주소:** https://react-end-word-game.vercel.app/
- **GitHub 저장소:** https://github.com/seokhyeon09/react-end-word-game

## Tech Stack (사용 기술)
- **Framework & Build Tool:** React 19, Vite
- **Language:** JavaScript
- **Styling:** SCSS (sass-embedded)
- **Linting:** ESLint

## Key Features (주요 기능)
- **초기 자동 포커스 (UX 개선):** useEffect Hook을 사용하여 컴포넌트가 처음 마운트(렌더링)될 때, 입력창(Input)에 자동으로 포커스가 가도록 구현하여 사용자가 접속 즉시 게임을 시작할 수 있게 편의성을 높였습니다.
- **실시간 게임 상태 관리:** useState를 통해 게임의 핵심 데이터인 '현재 제시어(word)', '사용자 입력값(userInput)', '결과 안내 문구(message)'의 상태를 독립적으로 관리합니다.
- **즉각적인 피드백 및 재렌더링:** 사용자가 단어를 제출하면 내부 로직(제시어의 끝 글자와 입력 단어의 첫 글자 비교)을 통해 정답 여부를 판별합니다. 결과에 따라 상태(State)가 업데이트되며 즉각적으로 화면이 재렌더링되어 사용자에게 '성공/실패' 메시지가 표시됩니다.

## 느낀점 / 개선할 점
- **느낀점:** 상태(State) 관리와 컴포넌트 생명주기(Lifecycle)의 개념을 실제 프로젝트에 적용하며 깊이 이해할 수 있었습니다. 특히 useEffect를 활용해 DOM 요소에 직접 접근하고, useState의 값 변경에 따라 화면이 자연스럽게 업데이트되는 리액트의 선언적 렌더링 방식을 체감했습니다.
- **개선할 점:** 현재는 이전 단어의 끝 글자와 입력 단어의 첫 글자가 일치하는지 형태적인 조건만 검사하고 있습니다. 향후 기회가 된다면 국립국어원이나 한글사전의 오픈 API를 연동하여, 사용자가 입력한 단어가 실제 존재하는 표준어인지까지 검증하는 기능을 추가해 게임의 완성도를 한층 더 높여보고 싶습니다.

## Getting Started (로컬 실행 방법)

1. 저장소 클론 (Clone the repository)
git clone https://github.com/seokhyeon09/react-end-word-game

2. 패키지 설치 (Install dependencies)
npm install

3. 개발 서버 실행 (Run the dev server)
npm run dev
