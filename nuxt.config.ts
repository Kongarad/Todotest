// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // ใช้ modules แทน buildModules (Nuxt 3)
  modules: ['@nuxtjs/tailwindcss'],

  // ลบ css และ tailwindcss config ออก
  // module จะจัดการให้อัตโนมัติ
})