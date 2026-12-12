import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'David Boyer',
  description: 'Personal site',
  base: '/',
  themeConfig: {
    nav: [{ text: 'Home', link: '/' }],
    socialLinks: [{ icon: 'github', link: 'https://github.com/mangr3n' }]
  }
})
