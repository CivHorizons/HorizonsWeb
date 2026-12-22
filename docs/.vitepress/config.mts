import { defineConfig, type HeadConfig } from 'vitepress'
import { disabledPages, isDisabled, unlinkDisabled, withoutDisabled } from './disabled'
import { discord, github, repository } from './links'

const title = 'CivHorizons'
const description = 'A civilization server for Hytale. Found towns and nations, make your own laws, trade, and go to war.'

// The Pages workflow sets both from the repository's Pages settings, so the site works at
// civhorizons.github.io/HorizonsWeb and at a custom domain without changes here.
const base = `${process.env.BASE_PATH ?? ''}/`
const siteUrl = process.env.SITE_URL ? `${process.env.SITE_URL.replace(/\/$/, '')}/` : undefined

const head: HeadConfig[] = [
  ['link', { rel: 'icon', type: 'image/png', href: `${base}favicon.png` }],
  ['link', { rel: 'apple-touch-icon', href: `${base}apple-touch-icon.png` }],
  ['meta', { name: 'theme-color', content: '#101a3a' }],
  ['meta', { property: 'og:type', content: 'website' }],
  ['meta', { property: 'og:site_name', content: title }],
]
if (siteUrl) {
  head.push(
    ['meta', { property: 'og:image', content: `${siteUrl}banner.png` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  )
}

export default defineConfig({
  title,
  description,
  lang: 'en-US',
  base,
  head,
  srcExclude: disabledPages.map((page) => `wiki/${page}.md`),
  markdown: { config: unlinkDisabled },
  cleanUrls: true,
  lastUpdated: true,
  appearance: 'dark',
  sitemap: siteUrl ? { hostname: siteUrl } : undefined,

  transformPageData(pageData) {
    // The home page's feature cards link to wiki pages
    for (const feature of pageData.frontmatter.features ?? []) {
      if (isDisabled(feature.link)) delete feature.link
    }

    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push(
      ['meta', { property: 'og:title', content: pageData.title || title }],
      ['meta', { property: 'og:description', content: pageData.description || description }],
    )
  },

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Getting Started', link: '/wiki/getting-started' },
      { text: 'Wiki', link: '/wiki/', activeMatch: '^/wiki/(?!getting-started)' },
    ],

    sidebar: {
      '/wiki/': withoutDisabled([
        {
          text: 'Introduction',
          items: [
            { text: 'Welcome', link: '/wiki/' },
            { text: 'Getting Started', link: '/wiki/getting-started' },
            { text: 'Rules', link: '/wiki/rules' },
            { text: 'The World', link: '/wiki/world' },
          ],
        },
        {
          text: 'Your People',
          items: [
            { text: 'Groups', link: '/wiki/groups' },
            { text: 'Chat', link: '/wiki/chat' },
          ],
        },
        {
          text: 'Your Land',
          items: [
            { text: 'Reinforcement', link: '/wiki/reinforcement' },
            { text: 'Sentries and Sentinels', link: '/wiki/surveillance' },
            { text: 'Aegis', link: '/wiki/aegis' },
          ],
        },
        {
          text: 'Reference',
          items: [
            { text: 'Commands', link: '/wiki/commands' },
            { text: 'Recipes', link: '/wiki/recipes' },
            { text: 'Editing the Wiki', link: '/wiki/editing' },
          ],
        },
      ]),
    },

    outline: [2, 3],
    // The privacy page says that browsers only remember cosmetic preferences, so don't keep the last search
    search: { provider: 'local', options: { disableQueryPersistence: true } },
    editLink: {
      pattern: `${repository}/edit/main/docs/:path`,
      text: 'Edit this page',
    },
    socialLinks: [
      ...(discord ? [{ icon: 'discord', link: discord }] : []),
      { icon: 'github', link: github },
    ],
    footer: {
      message: 'CivHorizons is a community project and is not affiliated with Hypixel Studios.',
      copyright: `<a href="${base}wiki/rules">Rules</a> · <a href="${base}privacy">Privacy</a> · <a href="${base}terms">Terms</a>`,
    },
  },
})
