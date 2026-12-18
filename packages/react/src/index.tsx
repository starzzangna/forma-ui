'use client'
import { useEffect, useId, useRef, useState } from 'react'
import type { ComponentProps, ReactNode, KeyboardEvent } from 'react'

function cls(base: string, extra?: string) {
  return extra ? `${base} ${extra}` : base
}

export function Button({
  children,
  type = 'button',
  variant = 'primary',
  loading = false,
  disabled,
  className,
  ...props
}: ComponentProps<'button'> & { variant?: 'primary' | 'outline' | 'danger'; loading?: boolean }) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cls('fu-button', className)}
      data-variant={variant}
    >
      {loading ? <span className="fu-load" aria-hidden="true" /> : null}
      {children}
    </button>
  )
}
type Field = { label: string; hint?: string; error?: string }
function useField({
  id,
  label,
  hint,
  error,
  'aria-describedby': desc,
  'aria-invalid': invalid,
}: Field & Pick<ComponentProps<'input'>, 'id' | 'aria-invalid' | 'aria-describedby'>) {
  const auto = useId()
  const uid = id ?? auto
  return {
    title: <label htmlFor={uid}>{label}</label>,
    props: {
      id: uid,
      'aria-invalid': error ? true : invalid,
      'aria-describedby': [desc, (error || hint) && `${uid}-note`].filter(Boolean).join(' ') || undefined,
    },
    note: (error || hint) && (
      <span role={error ? 'alert' : undefined} id={`${uid}-note`} className={error ? 'fu-error' : 'fu-hint'}>
        {error || hint}
      </span>
    ),
  }
}
export function TextField({
  label,
  hint,
  error,
  leading,
  ...props
}: Field & ComponentProps<'input'> & { leading?: ReactNode }) {
  const field = useField({ ...props, label, hint, error })
  return (
    <div className="fu-field">
      {field.title}
      <div className="fu-entry">
        {leading && <span aria-hidden="true">{leading}</span>}
        <input {...props} {...field.props} className={cls('fu-input', props.className)} />
      </div>
      {field.note}
    </div>
  )
}
export function Select({ label, hint, error, ...props }: Field & ComponentProps<'select'>) {
  const field = useField({ ...props, label, hint, error })
  return (
    <div className="fu-field">
      {field.title}
      <select {...props} {...field.props} className={cls('fu-input', props.className)} />
      {field.note}
    </div>
  )
}
type Toggle = Omit<ComponentProps<'input'>, 'type' | 'children' | 'role'> & { label: string }
export function Checkbox({ label, ...props }: Toggle) {
  return (
    <label className="fu-choice">
      <input {...props} type="checkbox" />
      {label}
    </label>
  )
}
export function Switch({ label, ...props }: Toggle) {
  const auto = useId()
  const id = props.id ?? auto
  return (
    <label className="fu-choice fu-switch" htmlFor={id}>
      {label}
      {
        // biome-ignore lint/a11y/useAriaPropsForRole: 네이티브 체크박스의 checked가 접근성 트리에 반영됩니다.
        <input {...props} id={id} type="checkbox" role="switch" />
      }
    </label>
  )
}
type Option = { value: string; label: string; disabled?: boolean }
export function RadioGroup({
  label,
  name,
  options,
  value,
  defaultValue,
  onValueChange,
  disabled,
  required,
}: {
  label: string
  name?: string
  options: Option[]
  value?: string
  defaultValue?: string
  onValueChange?: (v: string) => void
  disabled?: boolean
  required?: boolean
}) {
  const uid = useId()
  return (
    <fieldset className="fu-group" disabled={disabled}>
      <legend>{label}</legend>
      {options.map((o) => (
        <label key={o.value} className="fu-choice">
          <input
            type="radio"
            required={required}
            name={name ?? uid}
            disabled={o.disabled}
            value={o.value}
            checked={value === undefined ? undefined : o.value === value}
            defaultChecked={value === undefined ? defaultValue === o.value : undefined}
            onChange={() => onValueChange?.(o.value)}
          />
          {o.label}
        </label>
      ))}
    </fieldset>
  )
}
export function Tabs({
  label,
  items,
  value,
  defaultValue,
  onValueChange,
}: {
  label: string
  items: (Option & { panel: ReactNode })[]
  value?: string
  defaultValue?: string
  onValueChange?: (v: string) => void
}) {
  const uid = useId()
  const [local, setLocal] = useState(defaultValue)
  const enabled = items.filter((o) => !o.disabled)
  const active = enabled.find((o) => o.value === (value ?? local)) ?? enabled[0]
  if (!active) return null
  function choose(next: string) {
    if (value === undefined) setLocal(next)
    onValueChange?.(next)
  }
  function move(e: KeyboardEvent<HTMLButtonElement>, current: string) {
    const i = enabled.findIndex((o) => o.value === current)
    const next = (
      { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: enabled.length - 1 } as Record<string, number>
    )[e.key]
    if (typeof next !== 'number') return
    e.preventDefault()
    const target = enabled[(next + enabled.length) % enabled.length]
    document.getElementById(`${uid}-t${items.indexOf(target)}`)?.focus()
    choose(target.value)
  }
  return (
    <div className="fu-tabs">
      <div role="tablist" aria-label={label}>
        {items.map((o, i) => (
          <button
            type="button"
            role="tab"
            id={`${uid}-t${i}`}
            key={o.value}
            aria-controls={`${uid}-p${i}`}
            aria-selected={active === o}
            disabled={o.disabled}
            tabIndex={active === o ? 0 : -1}
            onClick={() => choose(o.value)}
            onKeyDown={(e) => move(e, o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
      {items.map((o, i) => (
        <div
          role="tabpanel"
          key={o.value}
          id={`${uid}-p${i}`}
          aria-labelledby={`${uid}-t${i}`}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: 탭 다음에 키보드로 본문을 탐색할 수 있어야 합니다.
          tabIndex={0}
          hidden={o !== active}
        >
          {o.panel}
        </div>
      ))}
    </div>
  )
}
type Tone = 'positive' | 'warning' | 'negative' | 'info'
export function Badge({ tone = 'positive', children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className="fu-badge" data-tone={tone}>
      {children}
    </span>
  )
}
export function Alert({ tone = 'info', children }: { tone?: Tone; children: ReactNode }) {
  return (
    <div className="fu-alert" data-tone={tone} role={tone === 'negative' ? 'alert' : 'status'}>
      <span aria-hidden="true">{tone === 'positive' ? '✓' : tone === 'info' ? 'i' : '!'}</span>
      <div>{children}</div>
    </div>
  )
}
export function Dialog({
  open,
  onOpenChange,
  title,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const uid = useId()
  useEffect(() => {
    const el = ref.current
    if (!el || !open) return
    el.showModal()
    return () => el.close()
  }, [open])
  return (
    <dialog
      ref={ref}
      className="fu-dialog"
      aria-labelledby={uid}
      onCancel={(e) => {
        e.preventDefault()
        onOpenChange(false)
      }}
    >
      <div className="fu-head">
        <h2 id={uid}>{title}</h2>
        <button type="button" className="fu-close" aria-label="닫기" onClick={() => onOpenChange(false)}>
          ×
        </button>
      </div>
      {open && children}
    </dialog>
  )
}
export function Toast({ message, onDismiss }: { message: string; onDismiss: () => void }) {
  return (
    <div className="fu-toast" data-visible={Boolean(message)}>
      <span role="status" aria-atomic="true">
        {message}
      </span>
      {message && (
        <button type="button" className="fu-close" aria-label="알림 닫기" onClick={onDismiss}>
          ×
        </button>
      )}
    </div>
  )
}
export function Skeleton({ label = '불러오는 중' }: { label?: string }) {
  return (
    <div className="fu-skeleton" role="status">
      <span className="fu-sr">{label}</span>
      <i />
      <i />
      <i />
    </div>
  )
}
