import { useRef, useState } from 'react'
import { Button, Checkbox, Dialog, Select, Switch, TextField, Alert, RadioGroup } from '@forma-ui/react'
export function Example({ canvas }: { canvas: boolean }) {
  const [error, setError] = useState('')
  const [failed, setFailed] = useState(false)
  const [simulate, setSimulate] = useState(false)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState('')
  const [pending, setPending] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const retry = useRef<HTMLButtonElement>(null)
  const attempt = useRef(0)
  const verb = canvas ? '내보내기' : '예약 요청'
  const label = canvas ? '시안 이름' : '예약자 이름'
  async function save() {
    const id = ++attempt.current
    setBusy(true)
    setFailed(false)
    await new Promise((resolve) => setTimeout(resolve, 650))
    if (id !== attempt.current) return
    setBusy(false)
    if (simulate) {
      setFailed(true)
      requestAnimationFrame(() => retry.current?.focus())
      setSimulate(false)
      return
    }
    setResult(pending)
    setPending('')
  }
  return (
    <div className="fu-stack">
      <h2>{canvas ? 'Canvas Studio' : 'StayFlow'}</h2>
      <p>예시 데이터로 체험합니다. 입력값은 전송하거나 저장하지 않습니다.</p>
      <form
        className="fu-stack"
        noValidate
        onChange={() => setResult('')}
        onSubmit={(e) => {
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          const title = String(data.get('title')).trim()
          if (!title) {
            setError(canvas ? '시안 이름을 입력하세요.' : '예약자 이름을 입력하세요.')
            input.current?.focus()
            return
          }
          setResult('')
          setFailed(false)
          setPending(
            [title, data.get('kind'), data.get('option'), data.get('extra')].filter(Boolean).join(' · '),
          )
        }}
      >
        <TextField
          required
          ref={input}
          label={label}
          name="title"
          maxLength={32}
          error={error}
          onChange={() => {
            setError('')
          }}
        />
        <Select name="kind" label={canvas ? '아트보드' : '객실'}>
          <option>{canvas ? '메인 배너' : '스탠다드 더블'}</option>
          <option>{canvas ? '상품 카드' : '디럭스 트윈'}</option>
        </Select>
        <RadioGroup
          name="option"
          label={canvas ? '파일 형식' : '결제 방식'}
          defaultValue={canvas ? 'PNG' : '현장 결제'}
          options={(canvas ? ['PNG', 'SVG'] : ['현장 결제', '사전 결제']).map((label) => ({
            label,
            value: label,
          }))}
        />
        <Checkbox
          label={canvas ? '배경 포함' : '조식 포함'}
          value={canvas ? '배경 포함' : '조식 포함'}
          name="extra"
        />
        <Switch
          checked={simulate}
          onChange={(e) => setSimulate(e.currentTarget.checked)}
          label="다음 요청에서 오류 재현"
        />
        <Button type="submit">{verb}</Button>
      </form>
      <Dialog
        title={`${verb} 확인`}
        open={!!pending}
        onOpenChange={() => {
          attempt.current++
          setBusy(false)
          setPending('')
        }}
      >
        <div className="fu-stack">
          <p>{pending}</p>
          {failed && <Alert tone="negative">연결이 끊겼습니다. 입력한 내용은 유지됩니다.</Alert>}
          <Button ref={retry} loading={busy} onClick={save}>
            {busy ? '처리 중' : failed ? '다시 시도' : '확인'}
          </Button>
        </div>
      </Dialog>
      {result && (
        <Alert tone="positive">
          {verb} 완료 · {result}
        </Alert>
      )}
    </div>
  )
}
