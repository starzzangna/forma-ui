import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readFileSync } from 'node:fs'

async function scan(page: Page, scope?: string) {
  const axe = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
  if (scope) axe.include(scope)
  const { violations } = await axe.analyze()
  expect(
    violations.map((v) => [v.id, v.nodes.map((n) => [n.target, n.failureSummary])]),
    page.url(),
  ).toEqual([])
}
const go = async (page: Page, url = '/') => {
  await page.goto(`.${url}`)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.evaluate(() => document.fonts.ready.then(() => true))
}
test('하위 경로에서 탐색기와 새 창의 Storybook 문서가 함께 열림', async ({ page }) => {
  await go(page)
  await expect(page.locator('link[rel=icon]')).toHaveAttribute('href', './forma.svg')
  const [book] = await Promise.all([
    page.waitForEvent('popup'),
    page.getByRole('link', { name: /Storybook/ }).click(),
  ])
  await expect(book).toHaveURL(/\/forma-ui\/storybook\/index\.html/)
  const preview = book.frameLocator('#storybook-preview-iframe')
  await expect(preview.locator('#storybook-docs > *, #storybook-root > *').first()).toBeVisible({
    timeout: 20000,
  })
})
test('모바일 키보드로 두 브랜드를 전환하고 탭 탐색', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await go(page)
  const canvas = page.getByRole('button', { name: 'Canvas Studio' })
  await canvas.press('Space')
  await expect(canvas).toHaveAttribute('aria-pressed', 'true')
  await expect(canvas).toBeFocused()
  await page.getByRole('tab').first().press('ArrowRight')
  await expect(page.getByRole('tab').nth(1)).toBeFocused()
  await expect(page.getByRole('tab').nth(1)).toHaveAttribute('aria-selected', 'true')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  await page.getByRole('button', { name: 'StayFlow' }).press('Enter')
  await expect(canvas).toHaveAttribute('aria-pressed', 'false')
})
for (const width of [320, 390, 768, 1440]) {
  test(`화면 너비 ${width}px와 키보드 검색, 빈 화면 복구`, async ({ page }) => {
    await page.setViewportSize({ width, height: 860 })
    await go(page)
    await expect(page.getByRole('article')).toHaveCount(12)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    await page.keyboard.press('Control+k')
    const search = page.getByRole('searchbox')
    await expect(search).toBeFocused()
    await search.fill('라디오')
    await expect(page.getByRole('article')).toHaveCount(1)
    await page.getByRole('button', { name: '피드백' }).click()
    await page.getByRole('button', { name: '검색 조건 초기화' }).click()
    await expect(search).toBeFocused()
    await expect(page.getByRole('article')).toHaveCount(12)
    await page.getByRole('link', { name: 'TextField 텍스트 입력' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('TextField')
    await expect(page.getByRole('textbox')).toBeEditable()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    await page.goBack()
    await expect(page.getByRole('article')).toHaveCount(12)
  })
}
for (const canvas of [false, true]) {
  test(`${canvas ? 'Canvas Studio' : 'StayFlow'} 세 모드 대비와 토큰`, async ({ page }) => {
    await go(page)
    if (canvas) await page.getByRole('button', { name: 'Canvas Studio' }).click()
    for (const k of ['다크', '고대비', '라이트']) {
      await scan(page)
      await page.getByRole('button', { name: `${k} 모드로 전환` }).click()
    }
    await page.getByRole('link', { name: '디자인 토큰' }).click()
    await expect(page.getByText(canvas ? '#6943c3' : '#06775c', { exact: true }).first()).toBeVisible()
    await scan(page)
  })
  test(`${canvas ? '시안' : '예약'} 폼 검증, 취소, 오류 후 재시도`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 })
    await go(page, '/#examples')
    if (canvas) await page.getByRole('button', { name: 'Canvas Studio' }).click()
    const field = page.getByRole('textbox')
    const submit = page.getByRole('button', { name: canvas ? '내보내기' : '예약 요청' })
    await submit.click()
    await expect(field).toBeFocused()
    await expect(field).toHaveAccessibleDescription(/입력하세요/)
    await scan(page)
    await field.fill('예시 문서')
    await page.getByRole('combobox').selectOption({ index: 1 })
    await page.getByRole('radio').first().focus()
    await page.keyboard.press('ArrowRight')
    await expect(page.getByRole('radio').last()).toBeChecked()
    await page.getByRole('checkbox').check()
    const toggle = page.getByRole('switch')
    await toggle.focus()
    await page.keyboard.press('Space')
    await expect(toggle).toBeChecked()
    await page.keyboard.press('Tab')
    await expect(submit).toBeFocused()
    await page.keyboard.press('Enter')
    const modal = page.getByRole('dialog')
    await expect(modal).toBeVisible()
    await expect(modal).toContainText(
      canvas ? '상품 카드 · SVG · 배경 포함' : '디럭스 트윈 · 사전 결제 · 조식 포함',
    )
    await expect(modal.getByRole('button', { name: '닫기' })).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(submit).toBeFocused()
    await expect(field).toHaveValue('예시 문서')
    await submit.click()
    await modal.getByRole('button', { name: '확인' }).click()
    await expect(modal.getByRole('button', { name: '처리 중' })).toBeDisabled()
    await expect(modal.getByRole('alert')).toBeVisible()
    await expect(modal.getByRole('button', { name: '다시 시도' })).toBeFocused()
    await scan(page, 'dialog')
    await modal.getByRole('button', { name: '다시 시도' }).click()
    await expect(modal).not.toBeVisible()
    await expect(page.getByRole('status')).toContainText('완료 · 예시 문서')
    await expect(submit).toBeFocused()
    await scan(page)
  })
}
test('탭 순환, 대화상자와 알림의 초점 복귀', async ({ page }) => {
  await go(page)
  const tabs = page.getByRole('tab')
  await tabs.first().focus()
  for (const [key, index] of [
    ['ArrowLeft', 2],
    ['Home', 0],
    ['ArrowRight', 1],
    ['End', 2],
  ] as const) {
    await page.keyboard.press(key)
    await expect(tabs.nth(index)).toBeFocused()
    await expect(tabs.nth(index)).toHaveAttribute('aria-selected', 'true')
  }
  await page.keyboard.press('Tab')
  await expect(page.getByRole('tabpanel')).toBeFocused()
  const trigger = page.getByRole('button', { name: '요청 추가' })
  await trigger.click()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('textbox', { name: '요청 사항' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  const toast = page.getByRole('button', { name: '알림 표시' })
  await toast.click()
  await page.getByRole('button', { name: '알림 닫기' }).click()
  await expect(toast).toBeFocused()
})
test('동작 줄이기와 강제 색상', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce', forcedColors: 'active' })
  await go(page)
  await expect(page.locator('.fu-skeleton i').first()).toHaveCSS('animation-name', 'none')
  await page.getByRole('switch').first().press('Space')
  await expect(page.getByRole('switch').first()).not.toBeChecked()
})
test('시안 내보내기 도중 취소하면 완료 메시지가 생기지 않음', async ({ page }) => {
  await go(page, '/#examples')
  await page.getByRole('button', { name: 'Canvas Studio' }).click()
  await page.getByRole('textbox').fill('예시')
  await page.getByRole('button', { name: '내보내기' }).click()
  await page.clock.install()
  await page.getByRole('button', { name: '확인' }).click()
  await page.keyboard.press('Escape')
  await page.clock.fastForward(1000)
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.getByRole('status')).toHaveCount(0)
  await expect(page.getByRole('textbox')).toHaveValue('예시')
})
const index = JSON.parse(readFileSync('dist/storybook/index.json', 'utf8')) as {
  entries: Record<string, { id: string; type: string }>
}
for (const { id, type } of Object.values(index.entries)) {
  if (type !== 'story') continue
  test(`Storybook ${id}`, async ({ page }) => {
    await go(page, `/storybook/iframe.html?id=${id}&viewMode=story`)
    await expect(page.locator('.fu-story main')).toBeVisible()
    await scan(page, '.fu-story')
    if (id === 'navigation-tabs--default') {
      await page.getByRole('tab').first().press('ArrowRight')
      await expect(page.getByRole('tab').last()).toBeFocused()
    }
  })
}
