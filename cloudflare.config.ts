import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'lekharya-app',
    compatibilityDate: '2027-01-01',
    assets: {
      notFoundHandling: 'single-page-application',
    },
  },
})
