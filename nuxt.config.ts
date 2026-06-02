export default defineNuxtConfig({
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
  ],

  css: ['~/assets/css/tailwind.css'],

  runtimeConfig: {
    databaseUrl: process.env.DATABASE_URL || '',
    mailtrapApiToken: process.env.MAILTRAP_API_TOKEN || '',
    contactFromEmail: process.env.CONTACT_FROM_EMAIL || '',
    contactFromName: process.env.CONTACT_FROM_NAME || 'Numeone Website',
    contactToEmail: process.env.CONTACT_TO_EMAIL || '',
    contactRecaptchaSecret: process.env.CONTACT_RECAPTCHA_SECRET || '',
  },

  app: {
    head: {
      title: 'Numéone - Développez votre visibilité en ligne',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Numéone accompagne les entrepreneurs et les PME dans leur transition numérique' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon-principal.svg' }
      ]
    }
  },

  compatibilityDate: '2025-12-02'
})
