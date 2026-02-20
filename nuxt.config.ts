import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },
  build: {
    transpile: ['vuetify'],
  },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/icon',
    '@pinia/nuxt'
  ],
  pinia: {
    storesDirs: ['./stores/**', './custom-folder/stores/**'],
  },
  runtimeConfig: {
    public: {
      locale: process.env.NUXT_PUBLIC_APP_DEFAULT_LANGUAGE,
    }
  },

  plugins: [
    "~/plugins/vuetify.ts",
    "~/plugins/i18n.config.ts"
  ], 
  
  vite: {
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },
})