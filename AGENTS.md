# MENTICK-CLIENT 작업 가이드

Mentick-CLIENT는 React, TypeScript, Vite를 사용합니다. 패키지 매니저는 `pnpm`입니다. 작업을 시작할 때 변경 대상 주변의 코드와 설정을 먼저 확인합니다.

## 프로젝트 구조

| 경로 | 역할 |
| --- | --- |
| `src/main.tsx` | 앱 진입점 |
| `src/app` | 라우팅, 전역 Provider, 공통 레이아웃 등 앱 전체 구성 |
| `src/pages` | 라우트에 대응하는 화면 구성 |
| `src/features` | 인증, 녹음 등 기능별 사용자 동작과 로직 |
| `src/shared` | 여러 화면이나 기능에서 재사용하는 UI, API, 훅, 유틸 등 |

레이어 간 import는 표에 나온 하위 레이어로만 허용하며, 중간 레이어는 건너뛰어도 됩니다.

| 현재 레이어 | 직접 import할 수 있는 다른 레이어 |
| --- | --- |
| `app` | `pages`, `features`, `shared` |
| `pages` | `features`, `shared` |
| `features` | `shared` |
| `shared` | 없음 |

- `src/` 내부 모듈을 import할 때는 `@app`, `@pages`, `@features`, `@shared` 절대 경로 별칭을 사용합니다.
- `pages`와 `features`에서는 같은 레이어의 다른 슬라이스를 직접 import하지 않습니다.
- 특정 화면의 상태나 데이터 가공 로직은 그 화면이나 기능에 둡니다. `shared`에는 여러 곳에서 재사용할 수 있는 코드가 들어갑니다.
- 페이지를 이동할 때는 [라우트 설정](src/shared/config/route-path.ts)의 `ROUTE_PATH`를 `@shared/config/route-path`에서 가져와 사용합니다. 새 경로가 필요하면 `ROUTE_PATH`에 먼저 등록합니다.

## 코드 컨벤션

- 폴더명과 파일명은 컴포넌트 파일을 포함해 `kebab-case`로 작성합니다. React 컴포넌트명과 타입명은 `PascalCase`, 함수와 변수는 `camelCase`, 상수는 `UPPER_SNAKE_CASE`를 사용합니다.
- 함수는 화살표 함수로 작성하고 Named Export를 기본으로 사용합니다. 함수명은 `getUserInfo`처럼 동작이 드러나게 짓습니다. 이벤트 핸들러는 `handleSubmit`처럼 이름을 짓고, 상태는 `isLoading`, 존재 여부는 `hasEmail`처럼 표현합니다.
- 객체 형태의 타입은 가능하면 `interface`로 정의합니다. 유니언, 튜플, 리터럴 등은 `type`을 사용하고, 컴포넌트 Props 타입 이름은 `HeaderProps`처럼 `Props`로 끝냅니다.
- 변수는 `const`를 우선 사용하고 재할당이 필요할 때 `let`을 사용합니다. 문자열 조합에는 템플릿 리터럴을 쓰고, 필요한 속성은 구조 분해 할당으로 가져옵니다. 배열은 스프레드로 복사하고 반복 작업에는 목적에 맞는 배열 메서드를 사용합니다.
- 동적 리스트의 React `key`에는 안정적이고 고유한 ID를 사용합니다. 순서와 개수가 고정된 리스트에는 `index`를 사용할 수 있습니다.
- 레이아웃용 래퍼가 필요하면 `div`를 사용하고, 래퍼에 이름을 붙일 때는 `container`로 통일합니다. 래퍼가 필요 없으면 Fragment를 사용하고, 자식이 없는 JSX 요소에는 self-closing 태그를 사용합니다.
- 콘텐츠와 동작에 맞는 시맨틱 요소를 사용합니다. 페이지의 `h1`은 하나로 유지하고 헤딩 레벨을 순서대로 씁니다. 키보드 조작과 포커스 표시를 확인하고, 아이콘 버튼의 이름과 상태 및 폼 레이블·오류 안내를 보조 기술에도 전달합니다.

## 이슈, 커밋과 PR

- 이슈 초안을 작성할 때 작업 유형에 맞는 [기능](.github/ISSUE_TEMPLATE/feature.yml), [버그 수정](.github/ISSUE_TEMPLATE/fix.yml), [리팩터링](.github/ISSUE_TEMPLATE/refactor.yml) 템플릿을 열어 제목 접두사와 필수 항목을 따릅니다.
- 작업 브랜치는 `develop`에서 분기하고 `<type>/<작업명>/#<이슈번호>` 형식으로 이름을 짓습니다. 예를 들어 `init/ai-agent-setting/#33`처럼 작성합니다.
- 커밋 메시지는 `type: 메시지` 형식을 사용합니다. 초기 설정에는 `init`, 기능에는 `feat`, 버그 수정에는 `fix`, 구조 개선에는 `refactor`, 그 외 설정 정리에는 `chore`를 주로 사용합니다.
- PR 제목은 `[Init] 작업 설명`, `[Feat] 작업 설명`, `[Fix] 작업 설명`처럼 `[Type]`으로 시작합니다. 하나의 PR에는 가능한 한 하나의 작업을 담습니다.
- PR 본문은 [PR 템플릿](.github/PULL_REQUEST_TEMPLATE.md)을 따릅니다. 관련 이슈, 변경 이유와 작업 내용, 검증 방법과 결과를 남깁니다. 도구를 처음 도입할 때는 어떤 도구인지와 Mentick에 도입한 이유도 적습니다.
- 리뷰는 부드럽고 구체적으로 작성합니다. 구현 의도가 궁금하면 질문하고, 개선을 제안할 때는 이유를 함께 설명합니다. PR은 팀원 두 명 이상에게 승인을 받은 뒤 병합합니다.
- 커밋, 푸시, 이슈·PR 등록은 요청받았을 때 진행합니다. 초안 작성 요청에는 복사할 수 있는 내용을 제공합니다.

## 로컬 검증

- `pnpm dev`로 앱을 실행해 변경된 화면과 동작을 확인합니다.
- 코드 변경 후 관련 검증을 실행합니다. `pnpm lint`는 린트, `pnpm build`는 타입 검사와 빌드에 사용합니다.
- 현재 브랜치의 `package.json`에 등록된 테스트 스크립트를 사용합니다. 스크립트가 없으면 테스트를 실행할 수 없었던 이유를 남깁니다.
- `src/` 아래 Vitest 테스트는 `pnpm test`로 watch 모드에서 실행하거나 `pnpm test:run`으로 한 번 실행합니다.
- `e2e/` 아래 Playwright 테스트를 추가하거나 수정했으면 `pnpm e2e`로 확인합니다.
- 작업을 마칠 때 변경 내용과 실제로 실행한 검증 결과를 공유합니다. 확인이 남은 항목이 있으면 함께 적습니다.
