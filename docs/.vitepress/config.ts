import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'David Boyer',
  description: 'Personal site',
  base: '/',
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Cairn', link: '/cairn/' }
    ],
    sidebar: {
      '/cairn/': [
        { text: 'Overview', link: '/cairn/' },
        { text: 'The cognitive exoskeleton', link: '/cairn/exoskeleton' },
        { text: 'Parasitic or symbiotic?', link: '/cairn/symbiosis' },
        { text: 'The inception prompt', link: '/cairn/inception' },
        { text: 'Exposure & privacy', link: '/cairn/privacy' },
        { text: 'What a repo is', link: '/cairn/repo' },
        { text: 'Tools & environments', link: '/cairn/tools' },
        { text: 'Glossary', link: '/cairn/glossary' }
      ]
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/mangr3n' }]
  }
})
