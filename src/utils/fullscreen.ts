export type FullscreenElement = {
  requestFullscreen?: () => Promise<void>
}

export type FullscreenDocument = {
  fullscreenElement?: FullscreenElement | null
  documentElement?: FullscreenElement
  exitFullscreen?: () => Promise<void>
}

export type FullscreenToggleResult = 'entered' | 'exited' | 'unsupported'

function getDocument(doc?: FullscreenDocument): FullscreenDocument | null {
  if (doc) return doc
  if (typeof document === 'undefined') return null
  return document
}

export function isFullscreenSupported(doc?: FullscreenDocument): boolean {
  const fullscreenDocument = getDocument(doc)
  return typeof fullscreenDocument?.documentElement?.requestFullscreen === 'function'
}

export function isFullscreenActive(doc?: FullscreenDocument): boolean {
  return Boolean(getDocument(doc)?.fullscreenElement)
}

export async function toggleFullscreen(
  target?: FullscreenElement,
  doc?: FullscreenDocument,
): Promise<FullscreenToggleResult> {
  const fullscreenDocument = getDocument(doc)
  if (!fullscreenDocument) return 'unsupported'

  if (fullscreenDocument.fullscreenElement) {
    if (typeof fullscreenDocument.exitFullscreen !== 'function') return 'unsupported'
    await fullscreenDocument.exitFullscreen()
    return 'exited'
  }

  const fullscreenTarget = target ?? fullscreenDocument.documentElement
  if (typeof fullscreenTarget?.requestFullscreen !== 'function') return 'unsupported'

  await fullscreenTarget.requestFullscreen()
  return 'entered'
}
