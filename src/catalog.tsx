import { useState, useRef } from 'react'
import {
  Alert,
  Badge,
  Button,
  Checkbox,
  Dialog,
  RadioGroup,
  Select,
  Skeleton,
  Switch,
  Tabs,
  TextField,
  Toast,
} from '@forma-ui/react'
import { ArrowRight, MapPin, Plus, Save } from 'lucide-react'
export const catalog = {
  Button: [
    '버튼',
    '클릭으로 작업을 실행합니다. 처리 중에는 중복 실행을 막습니다.',
    '<Button variant="primary">저장하기</Button>',
    'Enter 또는 Space로 실행합니다. 폼을 전송할 때만 type="submit"을 지정하세요.',
  ],
  TextField: [
    '텍스트 입력',
    '레이블과 도움말, 오류 메시지를 입력란에 연결합니다.',
    '<TextField label="여행지" placeholder="도시를 입력하세요" />',
    'Tab으로 이동하고 레이블을 눌러도 입력란에 초점이 갑니다. 오류에는 해결 방법을 적어 주세요.',
  ],
  Select: [
    '선택 목록',
    '한 가지 값을 고를 때 운영체제의 선택 목록을 활용합니다.',
    '<Select label="객실"><option>스탠다드</option></Select>',
    '방향키로 옵션을 선택하세요. 선택 직후 예고 없이 화면을 이동하지 마세요.',
  ],
  Checkbox: [
    '체크박스',
    '서로 독립된 조건을 여러 개 선택할 수 있습니다.',
    '<Checkbox label="조식 포함" defaultChecked />',
    'Tab으로 항목을 이동하고 Space로 선택합니다.',
  ],
  RadioGroup: [
    '라디오 그룹',
    '한 그룹 안에서 하나의 옵션을 고릅니다.',
    '<RadioGroup label="결제 방식" options={[{value:"now", label:"바로 결제"}, {value:"later", label:"현장 결제"}]} />',
    '그룹 이름을 제공하고 방향키로 선택을 옮깁니다.',
  ],
  Switch: [
    '스위치',
    '설정 하나를 바로 켜거나 끕니다.',
    '<Switch label="예약 알림" defaultChecked />',
    'Space로 켜고 끕니다. 상태에 따라 레이블을 바꾸지 마세요.',
  ],
  Tabs: [
    '탭',
    '같은 영역에 연관된 내용을 나눠 표시합니다.',
    '<Tabs label="상세" items={[{value:"info", label:"정보", panel:"객실 정보"}, {value:"faq", label:"문의", panel:"자주 묻는 질문"}]} />',
    '좌우 방향키를 눌러 전환하거나 Home과 End로 처음과 끝을 선택합니다. Tab으로 본문에 진입합니다.',
  ],
  Badge: [
    '배지',
    '간결한 텍스트와 색으로 상태를 구분합니다.',
    '<Badge tone="positive">예약 완료</Badge>',
    '읽기 전용 표시입니다. 색 이외에도 텍스트로 상태를 알려 주세요.',
  ],
  Alert: [
    '안내 메시지',
    '변경된 정보와 복구 방법을 화면에 계속 표시합니다.',
    '<Alert tone="warning">마감이 임박했습니다.</Alert>',
    '일반 안내는 status로, 즉시 알려야 하는 오류는 alert로 전달합니다.',
  ],
  Dialog: [
    '대화상자',
    '현재 작업에 집중할 수 있도록 배경 조작을 제한합니다.',
    '<Dialog open={open} onOpenChange={setOpen} title="변경 확인">저장할까요?</Dialog>',
    'Tab과 Shift+Tab으로 내부를 이동합니다. Esc로 닫고 이전 버튼으로 돌아갑니다.',
  ],
  Toast: [
    '토스트',
    '작업 결과를 현재 화면에서 짧게 전달합니다.',
    '<Toast message={message} onDismiss={() => setMessage("")} />',
    '메시지가 없을 때도 컴포넌트를 유지하세요. 닫기 버튼을 제공하고 자동으로 사라지지 않습니다.',
  ],
  Skeleton: [
    '로딩 표시',
    '콘텐츠가 준비되는 동안 로딩 상태를 알립니다.',
    '<Skeleton label="상품을 불러오는 중" />',
    '화면 읽기 도구를 위해 불러오는 대상을 명시하세요. 동작 줄이기 설정에서는 애니메이션이 멈춥니다.',
  ],
} as const
export type Key = keyof typeof catalog
export const keys = Object.keys(catalog) as Key[]
export function Demo({ name, canvas = false }: { name: Key; canvas?: boolean }) {
  const [active, setActive] = useState(false)
  const [message, setMessage] = useState('')
  const trigger = useRef<HTMLButtonElement>(null)
  switch (name) {
    case 'Button':
      return (
        <div className="fu-row">
          <Button variant="outline" onClick={() => setMessage('취소했습니다.')}>
            취소
          </Button>
          <Button
            onClick={() => setMessage(canvas ? '시안을 저장했습니다.' : '다음 단계로 이동할 수 있습니다.')}
          >
            {canvas ? (
              <>
                <Save size={16} /> 저장하기
              </>
            ) : (
              <>
                다음 단계 <ArrowRight size={16} />
              </>
            )}
          </Button>
          <span className="fu-sr" role="status">
            {message}
          </span>
          {message && <small aria-hidden="true">{message}</small>}
        </div>
      )
    case 'TextField':
      return (
        <TextField
          label={canvas ? '프로젝트 이름' : '여행지'}
          leading={canvas ? undefined : <MapPin size={17} />}
          placeholder={canvas ? '시안 이름을 입력하세요' : '도시 또는 숙소 검색'}
        />
      )
    case 'Select':
      return (
        <Select label={canvas ? '화면 크기' : '객실 유형'}>
          {(canvas
            ? ['데스크톱', '태블릿', '모바일']
            : ['스탠다드 더블', '디럭스 트윈', '패밀리 스위트']
          ).map((x) => (
            <option key={x}>{x}</option>
          ))}
        </Select>
      )
    case 'Checkbox':
      return (
        <div>
          <Checkbox label={canvas ? '가이드 표시' : '조식 포함'} defaultChecked />
          <Checkbox label={canvas ? '눈금자 표시' : '무료 취소 가능'} />
        </div>
      )
    case 'RadioGroup':
      return (
        <RadioGroup
          label={canvas ? '내보내기 형식' : '결제 방식'}
          defaultValue="one"
          options={[
            { value: 'one', label: canvas ? 'PNG' : '바로 결제' },
            { value: 'two', label: canvas ? 'SVG' : '현장 결제' },
          ]}
        />
      )
    case 'Switch':
      return (
        <div className="fu-stack">
          <Switch label={canvas ? '자동 저장' : '예약 알림'} defaultChecked />
          <Switch label={canvas ? '격자 맞춤' : '혜택 알림'} />
        </div>
      )
    case 'Tabs':
      return (
        <Tabs
          label={canvas ? '편집' : '숙소'}
          items={(canvas ? ['디자인', '속성', '기록'] : ['객실', '시설', '후기']).map((label, i) => ({
            value: label,
            label,
            panel: (canvas
              ? ['색상 및 글꼴', '크기 및 위치', '최근 변경 사항']
              : ['스탠다드 더블 · 2인', '수영장 · 라운지', '평점 4.8 · 후기 42개'])[i],
          }))}
        />
      )
    case 'Badge':
      return (
        <div className="fu-row">
          <Badge>{canvas ? '게시됨' : '예약 완료'}</Badge>
          <Badge tone="warning">{canvas ? '검토 중' : '대기 중'}</Badge>
          <Badge tone="negative">{canvas ? '반려' : '취소'}</Badge>
        </div>
      )
    case 'Alert':
      return (
        <Alert tone="info">
          {canvas ? '이전 버전을 복원할 수 있습니다.' : '체크인은 오후 3시부터 가능합니다.'}
        </Alert>
      )
    case 'Dialog':
      return (
        <div className="fu-row">
          <Button variant="outline" onClick={() => setActive(true)}>
            <Plus size={16} />
            {canvas ? '새 페이지' : '요청 추가'}
          </Button>
          <Dialog open={active} onOpenChange={setActive} title={canvas ? '새 페이지' : '요청 추가'}>
            <form
              className="fu-stack"
              onSubmit={(e) => {
                e.preventDefault()
                setMessage(String(new FormData(e.currentTarget).get('content')))
                setActive(false)
              }}
            >
              <TextField
                name="content"
                label={canvas ? '페이지 이름' : '요청 사항'}
                required
                maxLength={40}
              />
              <Button type="submit">추가하기</Button>
            </form>
          </Dialog>
          {message && <small role="status">{message}</small>}
        </div>
      )
    case 'Toast':
      return (
        <div className="fu-stack">
          <Button ref={trigger} variant="outline" onClick={() => setMessage('변경 사항을 저장했습니다.')}>
            알림 표시
          </Button>
          <Toast
            message={message}
            onDismiss={() => {
              setMessage('')
              requestAnimationFrame(() => trigger.current?.focus())
            }}
          />
        </div>
      )
    case 'Skeleton':
      return <Skeleton />
  }
}
