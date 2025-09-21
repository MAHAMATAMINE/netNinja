import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  css: ['@/assets/css/main.css'], // <-- your Tailwind styles
  modules: [
    
    '@nuxt/eslint',
    
  ],
  app: {
    head: {
      title: 'Dojo Ecommerce',
      meta: [
        {name:'description', content:'Everything about nuxt3'}
      ],
      link: [
        {rel: 'stylesheet', href:'https://fonts.googleapis.com/icon?family=Material+Icons'}
      ]
    }
  }
})
