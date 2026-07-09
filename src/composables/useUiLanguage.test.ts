import { afterEach, describe, expect, it } from 'vitest'
import { setUiLanguage, t, useUiLanguage } from './useUiLanguage'

describe('useUiLanguage', () => {
  afterEach(() => {
    setUiLanguage('en')
  })

  it('offers Russian as a UI language', () => {
    const { uiLanguageOptions } = useUiLanguage()

    expect(uiLanguageOptions).toContainEqual({ value: 'ru-RU', label: 'Русский' })
  })

  it('translates core Codex Desktop terms into Russian', () => {
    setUiLanguage('ru-RU')

    expect(t('Chats')).toBe('Чаты')
    expect(t('Threads')).toBe('Чаты')
    expect(t('Projects')).toBe('Проекты')
    expect(t('Workspace')).toBe('Рабочая область')
    expect(t('Plan mode')).toBe('Режим планирования')
    expect(t('Fast mode')).toBe('Быстрый режим')
    expect(t('Review')).toBe('Проверка')
  })

  it('falls back to the source text for untranslated Russian strings', () => {
    setUiLanguage('ru-RU')

    expect(t('Untranslated test string')).toBe('Untranslated test string')
  })
})
