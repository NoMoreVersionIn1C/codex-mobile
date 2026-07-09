import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

describe('App header actions', () => {
  it('places the fullscreen action after the branch dropdown so it is right-aligned', () => {
    const source = readFileSync(resolve(process.cwd(), 'src/App.vue'), 'utf8')
    const actionsStart = source.indexOf('<template #actions>')
    const actionsEnd = source.indexOf('</template>', actionsStart)
    const actionsTemplate = source.slice(actionsStart, actionsEnd)

    expect(actionsTemplate.indexOf('class="content-header-branch-dropdown"')).toBeGreaterThan(-1)
    expect(actionsTemplate.indexOf('class="content-header-fullscreen-button"')).toBeGreaterThan(
      actionsTemplate.indexOf('class="content-header-branch-dropdown"'),
    )
  })
})
