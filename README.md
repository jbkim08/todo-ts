# Advanced Todo App 🚀

![스크린샷](./docs/modal.gif)

TypeScript와 React를 활용한 직관적인 할 일 관리 애플리케이션입니다. 드래그 앤 드롭을 통한 순서 변경, 우선순위 설정, 로컬 스토리지 연동 등 현대적인 기능을 제공합니다.

![스크린샷](./docs/drag.gif)

## ✨ 주요 기능

- **할 일 관리 (CRUD)**: 할 일을 추가, 수정, 삭제하고 완료 상태를 토글할 수 있습니다.
- **드래그 앤 드롭**: `@hello-pangea/dnd`를 사용하여 간편하게 할 일의 순서를 변경할 수 있습니다.
- **필터링**: 전체, 진행 중, 완료됨 상태별로 할 일을 나누어 볼 수 있습니다.
- **데이터 보존**: `localStorage`를 사용하여 브라우저를 새로고침하거나 닫아도 데이터가 유지됩니다.
- **반응형 디자인**: Tailwind CSS를 활용하여 모바일과 데스크탑 모두에서 최적화된 UX를 제공합니다.
- **우선순위 설정**: 할 일마다 우선순위를 부여하여 중요도를 한눈에 파악할 수 있습니다.

## 🛠 기술 스택

- **Framework**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Build Tool**: Vite
- **Library**: @hello-pangea/dnd (Drag & Drop)

## 🚀 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

### 빌드

```bash
npm run build
```

## 📁 프로젝트 구조

```text
src/
├── components/      # UI 컴포넌트 (TodoInput, TodoItem, TodoList 등)
├── types/           # TypeScript 타입 정의
├── App.tsx          # 메인 애플리케이션 로직 및 상태 관리
├── main.tsx         # 엔트리 포인트
└── index.css        # 글로벌 스타일 및 Tailwind 설정
```

## 📝 라이선스

이 프로젝트는 학습 및 포트폴리오 목적으로 제작되었습니다.
