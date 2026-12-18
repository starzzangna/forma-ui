import { StrictMode, useEffect, useState, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowUpRight,
  ArrowLeft,
  BookOpen,
  Check,
  Code2,
  Copy,
  Eclipse,
  Layers3,
  Moon,
  Search,
  Sun,
  Hotel,
  X,
  MousePointerClick,
  TextCursorInput,
  ListFilter,
  SquareCheck,
  CircleDot,
  ToggleRight,
  PanelsTopLeft,
  Tag,
  Info,
  PanelsLeftBottom,
  MessageSquare,
  Loader,
  LayoutGrid,
  Shapes,
  Bell,
  PanelTop,
} from 'lucide-react'
import { Button, TextField, Alert } from '@forma-ui/react'
import { keys, Demo, catalog, type Key } from './catalog'
import { Example } from './examples'
import './shared.css'
import './site.css'

const icons = [
  MousePointerClick,
  TextCursorInput,
  ListFilter,
  SquareCheck,
  CircleDot,
  ToggleRight,
  PanelsTopLeft,
  Tag,
  Info,
  PanelsLeftBottom,
  MessageSquare,
  Loader,
]
const groups = {
  전체: keys,
  입력: ['TextField', 'Select', 'Checkbox', 'RadioGroup', 'Switch'],
  동작: ['Button', 'Dialog', 'Tabs'],
  피드백: ['Badge', 'Alert', 'Toast', 'Skeleton'],
} as const
type Category = keyof typeof groups
const modes = ['light', 'dark', 'contrast'] as const
const modeLabels = ['라이트', '다크', '고대비']
const pages = [
  ['components', '컴포넌트'],
  ['tokens', '디자인 토큰'],
  ['examples', '적용 예시'],
]
const storyURL = import.meta.env.DEV ? 'http://127.0.0.1:6006/' : './storybook/index.html'
function App() {
  const [route, setRoute] = useState(location.hash.slice(1) || 'components')
  const selected = keys.find((k) => k === route)
  const page = pages.find(([k]) => k === route)?.[0] ?? 'components'
  const [canvas, brand] = useState(false)
  const [mode, theme] = useState(0)
  const [category, filter] = useState<Category>('전체')
  const [search, query] = useState('')
  const searchField = useRef<HTMLInputElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const first = useRef(true)
  const results = keys.filter(
    (k) =>
      (groups[category] as readonly Key[]).includes(k) &&
      (k + catalog[k][0]).toLowerCase().includes(search.trim().toLowerCase()),
  )
  const [feedback, report] = useState('')
  const heading = selected ?? pages.find(([k]) => k === page)?.[1]
  useEffect(() => {
    function navigate() {
      setRoute(location.hash.slice(1) || 'components')
      report('')
    }
    function shortcut(e: KeyboardEvent) {
      if (
        e.key.toLowerCase() === 'k' &&
        (e.ctrlKey || e.metaKey) &&
        !e.altKey &&
        !(e.target as HTMLElement).closest('input,textarea,select,dialog,[contenteditable]') &&
        searchField.current
      ) {
        e.preventDefault()
        searchField.current.focus()
      }
    }
    window.addEventListener('hashchange', navigate)
    window.addEventListener('keydown', shortcut)
    return () => {
      window.removeEventListener('hashchange', navigate)
      window.removeEventListener('keydown', shortcut)
    }
  }, [])
  useEffect(() => {
    document.title = `${heading} – Forma UI`
    if (first.current) first.current = false
    else {
      window.scrollTo(0, 0)
      title.current?.focus({ preventScroll: true })
    }
  }, [heading])
  const reset = () => {
    filter('전체')
    query('')
    searchField.current?.focus()
  }
  const ModeIcon = [Sun, Moon, Eclipse][mode]
  const nav = (
    <nav aria-label="주 메뉴">
      {pages.map(([id, label]) => (
        <a key={id} href={`#${id}`} aria-current={page === id ? 'page' : undefined}>
          {label}
        </a>
      ))}
    </nav>
  )
  const code = selected ? `import { ${selected} } from "@forma-ui/react"\n\n${catalog[selected][2]}` : ''
  return (
    <div
      className="site fu-demo"
      data-forma-brand={canvas ? 'canvas' : 'stayflow'}
      data-forma-mode={modes[mode]}
    >
      <button type="button" className="skip" onClick={() => title.current?.focus()}>
        본문 바로가기
      </button>
      <header>
        <div className="wrap bar">
          <a href="#components" className="wordmark" aria-label="Forma UI 홈">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
              <path d="M2 2h30l-6 8H2zm0 10h22l-6 8H2zm0 10h14l-6 8H2z" />
            </svg>
            Forma UI
          </a>
          {nav}
          <div className="utilities">
            <button
              type="button"
              className="theme"
              aria-label={`${modeLabels[(mode + 1) % 3]} 모드로 전환`}
              title={`${modeLabels[(mode + 1) % 3]} 모드로 전환`}
              onClick={() => theme((mode + 1) % 3)}
            >
              <ModeIcon size={19} />
            </button>
            <a
              className="storybook"
              href={storyURL}
              target="_blank"
              rel="noreferrer"
              aria-label="Storybook 새 창에서 열기"
            >
              <BookOpen size={16} />
              Storybook <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </header>
      <main id="content" className="wrap">
        {selected && (
          <a className="back" href="#components">
            <ArrowLeft size={16} /> 컴포넌트 목록
          </a>
        )}
        <div className="intro">
          <div>
            <h1 ref={title} tabIndex={-1}>
              {heading}
              {!selected && page === 'components' && <span>{keys.length}</span>}
            </h1>
            <p>
              {selected
                ? catalog[selected][1]
                : page === 'tokens'
                  ? '두 브랜드의 색상과 간격, 모서리 값을 비교하세요.'
                  : page === 'examples'
                    ? '브랜드를 바꿔 예약과 시안 편집에 쓰이는 폼을 체험하세요.'
                    : '브랜드를 전환하고 각 컴포넌트의 동작을 직접 확인하세요.'}
            </p>
          </div>
          <fieldset className="brands" aria-label="브랜드 선택">
            <button type="button" aria-pressed={!canvas} onClick={() => brand(false)}>
              <Hotel size={16} />
              StayFlow
            </button>
            <button type="button" aria-pressed={canvas} onClick={() => brand(true)}>
              <Layers3 size={16} />
              Canvas Studio
            </button>
          </fieldset>
        </div>
        {selected ? (
          <div className="details">
            <section className="card">
              <h2>미리보기</h2>
              <div className="stage">
                <div className="demo">
                  <Demo name={selected} canvas={canvas} key={`${selected}-${canvas}`} />
                </div>
              </div>
            </section>
            <section className="card info">
              <h2>
                <Code2 size={18} />
                사용 예시
                <Button
                  variant="outline"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(code)
                      report('복사했습니다.')
                    } catch {
                      report('코드를 선택해 직접 복사하세요.')
                    }
                  }}
                >
                  {feedback === '복사했습니다.' ? <Check size={14} /> : <Copy size={14} />}복사
                </Button>
              </h2>
              <pre>
                <code>{code}</code>
              </pre>
              <small role="status">{feedback}</small>
              <h2>키보드와 접근성</h2>
              <p>{catalog[selected][3]}</p>
            </section>
          </div>
        ) : page === 'examples' ? (
          <div className="card example" key={String(canvas)}>
            <Example canvas={canvas} />
          </div>
        ) : page === 'tokens' ? (
          <Tokens canvas={canvas} mode={mode} />
        ) : (
          <>
            <div className="tools">
              <div className="search">
                <TextField
                  type="search"
                  aria-keyshortcuts="Control+k Meta+k"
                  label="컴포넌트 검색"
                  ref={searchField}
                  leading={<Search size={18} />}
                  placeholder="이름으로 검색"
                  value={search}
                  onChange={(e) => query(e.target.value)}
                />
                {search ? (
                  <button
                    type="button"
                    aria-label="검색어 지우기"
                    onClick={() => {
                      query('')
                      searchField.current?.focus()
                    }}
                  >
                    <X size={16} />
                  </button>
                ) : (
                  <kbd>Ctrl K</kbd>
                )}
              </div>
              <fieldset className="filters" aria-label="컴포넌트 유형">
                {(Object.keys(groups) as Category[]).map((k, i) => {
                  const Icon = [LayoutGrid, Shapes, PanelTop, Bell][i]
                  return (
                    <button type="button" aria-pressed={k === category} key={k} onClick={() => filter(k)}>
                      <Icon size={15} />
                      {k}
                    </button>
                  )
                })}
              </fieldset>
            </div>
            <span className="fu-sr" role="status">
              검색 결과 {results.length}개
            </span>
            <div className="grid">
              {results.map((name) => {
                const Icon = icons[keys.indexOf(name)]
                return (
                  <article className="card" key={name}>
                    <h2>
                      <a href={`#${name}`}>
                        <Icon size={18} />
                        {name}
                        <span>{catalog[name][0]}</span>
                        <ArrowUpRight size={17} />
                      </a>
                    </h2>
                    <div className="stage">
                      <div className="demo">
                        <Demo name={name} canvas={canvas} key={String(canvas)} />
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
            {!results.length && (
              <div className="empty">
                <Alert>조건에 맞는 컴포넌트가 없습니다.</Alert>
                <Button variant="outline" onClick={reset}>
                  검색 조건 초기화
                </Button>
              </div>
            )}
          </>
        )}
      </main>
      <footer className="wrap">
        Forma UI <span>v0.1.0</span>
      </footer>
    </div>
  )
}
function Tokens({ canvas, mode }: { canvas: boolean; mode: number }) {
  const root = useRef<HTMLDivElement>(null)
  const [values, setValues] = useState<string[]>([])
  const names = [
    'accent',
    'on-accent',
    'selected',
    'surface',
    'text',
    'muted',
    'focus',
    'negative',
    'positive',
    'warning',
    'info',
    'radius',
    'space-1',
    'space-2',
    'space-3',
    'space-4',
    'space-6',
    'space-8',
  ]
  useEffect(() => {
    if (!root.current) return
    const style = getComputedStyle(root.current)
    setValues(names.map((n) => style.getPropertyValue(`--fu-${n}`).trim()))
  }, [canvas, mode])
  return (
    <div className="grid" ref={root}>
      {names.map((n, i) => (
        <div className="card token" key={n}>
          <span
            style={
              n.startsWith('space')
                ? { width: values[i] }
                : n === 'radius'
                  ? { borderRadius: values[i] }
                  : { background: values[i] }
            }
          />
          <code>--fu-{n}</code>
          <small>{values[i]}</small>
        </div>
      ))}
    </div>
  )
}
const container = document.getElementById('root')
if (!container) throw new Error('앱을 표시할 영역이 없습니다.')
createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
