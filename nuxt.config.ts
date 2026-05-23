// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: ['~/assets/styles.css'],
  
  devtools: { enabled: true },

   modules: [
    '@tresjs/nuxt'
  ]
})