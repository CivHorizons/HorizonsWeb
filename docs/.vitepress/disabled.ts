import type { DefaultTheme, MarkdownRenderer } from 'vitepress'

/**
 * Wiki pages that aren't published yet. They are left out of the site and the sidebar, and links to them show as plain
 * text. Remove a page from the list to publish it.
 */
export const disabledPages = [
  'world',
  'groups',
  'chat',
  'reinforcement',
  'surveillance',
  'aegis',
  'commands',
  'recipes',
  'editing',
]

/** Whether [link], such as `./groups#roles` or `/wiki/groups`, goes to a disabled page. */
export function isDisabled(link: string | undefined): boolean {
  const page = link?.match(/^(?:\.\/|\/wiki\/)([\w-]+)(?:\.md)?(?:#.*)?$/)?.[1]
  return page !== undefined && disabledPages.includes(page)
}

/** The sidebar without disabled pages, or sections left empty by them. */
export function withoutDisabled(sections: DefaultTheme.SidebarItem[]): DefaultTheme.SidebarItem[] {
  return sections
    .map((section) => ({ ...section, items: section.items?.filter((item) => !isDisabled(item.link)) }))
    .filter((section) => section.items?.length)
}

/** Turns Markdown links to disabled pages into plain text. */
export function unlinkDisabled(md: MarkdownRenderer) {
  md.core.ruler.push('unlink-disabled', (state) => {
    for (const block of state.tokens) {
      let unlinking = false
      block.children = block.children?.filter((token) => {
        if (token.type === 'link_open' && isDisabled(token.attrGet('href') ?? undefined)) {
          unlinking = true
          return false
        }
        if (token.type === 'link_close' && unlinking) {
          unlinking = false
          return false
        }
        return true
      }) ?? null
    }
  })
}
