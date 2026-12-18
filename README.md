# Forma UI

StayFlow의 숙소 예약 화면과 Canvas Studio의 시안 편집 화면에 사용할 React 디자인 시스템입니다. 두 제품이 공유하는 입력 방식과 키보드 동작은 패키지에서 관리하고, 제품마다 다른 콘텐츠와 처리 규칙은 앱에 둡니다.

**[컴포넌트 탐색기](https://starzzangna.github.io/forma-ui/)** · [예약 및 시안 내보내기 예시](https://starzzangna.github.io/forma-ui/#examples) · [Storybook](https://starzzangna.github.io/forma-ui/storybook/index.html)

[아키텍처와 설계 결정](docs/architecture.md) · [접근성 검증 기록](docs/accessibility.md) · [컴포넌트 구현](packages/react/src/index.tsx) · [브라우저 테스트](tests/forma.spec.ts)

## 실행하기

Node.js 24, pnpm 11.25.0, Chrome 환경에서 확인했습니다. 외부 API 키나 계정이 필요하지 않습니다.

```sh
pnpm install --frozen-lockfile
pnpm verify
pnpm preview
```

[컴포넌트 탐색기](http://127.0.0.1:4211/)에서 브랜드, 테마, 검색 결과를 바꿔 보세요. 각 카드의 제목을 선택하면 코드와 키보드 사용법을 확인할 수 있습니다. [정적 Storybook](http://127.0.0.1:4211/storybook/index.html)은 같은 서버에 있습니다.

|명령|동작|
|---|---|
|`pnpm dev`|탐색기 개발 서버를 4210 포트에 실행합니다. 개발 중 Storybook 링크를 사용하려면 다음 명령도 별도 터미널에서 실행합니다.|
|`pnpm storybook`|6006 포트에서 Storybook을 실행합니다.|
|`pnpm build`|ESM과 타입 선언을 생성한 뒤 탐색기와 Storybook을 함께 빌드합니다.|
|`pnpm test`|빌드 결과를 전용 포트 4291에 열고 Playwright와 axe로 검증한 뒤 서버를 종료합니다. 변경 후에는 먼저 빌드하세요.|
|`pnpm verify`|린트, 타입 검사, 전체 빌드와 브라우저 테스트를 순서대로 실행합니다.|

Chrome이 없으면 `pnpm exec playwright install chromium`으로 Chromium을 설치하고 환경 변수 `BROWSER_CHANNEL`을 `chromium`으로 설정합니다. CI에서도 이 방식을 사용합니다.

## GitHub Pages 배포

[검증 및 배포 워크플로](.github/workflows/verify.yml)는 PR에서 전체 검사를 실행합니다. `main`에 push하거나 해당 브랜치에서 수동 실행하면 검증을 통과한 `dist`를 GitHub Pages에 배포합니다. Pages의 배포 소스는 GitHub Actions입니다. 별도의 배포 키는 사용하지 않습니다.

탐색기는 상대 경로로 자원을 불러옵니다. Storybook은 같은 빌드의 `dist/storybook`에 포함합니다. 브라우저 테스트에서도 `/forma-ui/` 하위 경로를 사용해 탐색기에서 새 창으로 여는 문서까지 확인합니다.

## 직접 확인할 동작

1. 탐색기에서 Ctrl+K 또는 ⌘K로 검색창에 이동해 ‘라디오’를 검색하세요. 피드백 필터로 결과가 사라지면 검색 조건 초기화로 복구합니다.
2. StayFlow와 Canvas Studio를 전환해 같은 선택 목록의 레이블과 옵션, 디자인 토큰을 비교하세요. 우측 상단의 테마 버튼은 라이트, 다크, 고대비 순으로 전환합니다.
3. [적용 예시](https://starzzangna.github.io/forma-ui/#examples)에서 이름을 비우고 제출해 보세요. 오류가 있는 입력란으로 초점이 이동합니다.
4. 임의의 이름을 입력하고 ‘다음 요청에서 오류 재현’을 켜세요. 내용을 확인한 뒤 다시 시도하면 선택값을 유지한 채 완료됩니다. 처리 중 취소하면 이전 응답은 무시됩니다.

예시는 브라우저 메모리에서만 동작합니다. 실제 예약이나 결제, 파일 생성, 서버 저장은 수행하지 않습니다. 브랜드 전환 시 해당 제품의 예시 폼이 새로 열립니다.

## 컴포넌트 12종

|분류|컴포넌트|공통 동작|
|---|---|---|
|입력|TextField, Select|레이블, 설명과 오류 연결, 폼 데이터 전달|
|선택|Checkbox, Switch, RadioGroup|네이티브 입력 및 제어·비제어 상태|
|조작|Button, Tabs, Dialog|처리 중 비활성화, 키보드 전환, 초점 복귀|
|피드백|Badge, Alert, Toast, Skeleton|상태 문구, 오류 알림, 직접 닫기, 동작 줄이기|

## 다른 앱에 적용하기

React 19와 React DOM 19가 필요합니다. 현재 패키지는 로컬에서만 사용하며 npm에는 공개하지 않았습니다. 같은 pnpm 워크스페이스라면 앱에서 `@forma-ui/react`를 `workspace:*`로 참조합니다. 별도 저장소에서는 아래 명령으로 두 압축 파일을 만들고 대상 앱에 전달합니다.

```sh
pnpm build:ui
pnpm --filter @forma-ui/tokens pack
pnpm --filter @forma-ui/react pack
```

두 파일을 대상 앱의 `vendor`에 복사합니다. 해당 앱의 `pnpm-workspace.yaml`에 아래 항목을 병합한 후 `pnpm add ./vendor/forma-ui-react-0.1.0.tgz`를 실행합니다. 이렇게 하면 React 패키지에서 참조하는 토큰도 로컬 파일로 해석됩니다.

```yaml
overrides:
  '@forma-ui/tokens': file:./vendor/forma-ui-tokens-0.1.0.tgz
```

앱 진입점에서 스타일을 한 번만 불러옵니다. 아래의 두 속성은 같은 컨테이너에 지정하세요. 브랜드는 `stayflow`와 `canvas`, 모드는 `light`, `dark`, `contrast`를 지원합니다.

```tsx
import '@forma-ui/react/styles.css'
import { Button, TextField } from '@forma-ui/react'

export function GuestName() {
  return (
    <section data-forma-brand="stayflow" data-forma-mode="light">
      <TextField name="guest" label="예약자 이름" required />
      <Button type="submit">예약 요청</Button>
    </section>
  )
}
```

Next.js에서는 전역 스타일을 루트 레이아웃에서 불러오고 이벤트 핸들러는 클라이언트 컴포넌트에 둡니다. 별도 Vite 앱에서 두 패키지의 설치와 빌드를 확인했습니다. 실제 두 제품과 Next.js 환경의 통합 검증은 각 앱을 구현할 때 진행합니다.
