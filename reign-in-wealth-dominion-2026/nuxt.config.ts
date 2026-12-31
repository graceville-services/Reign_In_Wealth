import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',

  devtools: {
    enabled: false,
  },

  css: [
    '~/assets/css/main.css',
  ],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  routeRules: {
    '/experience': { redirect: '/#experience' },
    '/people': { redirect: '/#host' },
    '/faq': { redirect: '/#faq' },
    '/support': { redirect: '/#support' },
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      script: [
        {
          innerHTML: `
            if (!location.pathname.startsWith('/tickets/success')) {
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;
            n.version='2.0';n.queue=[];
            t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)
            }(window,document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');

            fbq('init', '173620526693295');
            fbq('track', 'PageView');
            }
          `,
        },
      ],
      link: [
        { rel: 'icon', href: '/harvest.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/images/logo.png' },
      ],
      meta: [
        { name: 'theme-color', content: '#042a20' },
        { name: 'author', content: 'Reign in Wealth' },
      ],
    },
  },

  runtimeConfig: {
    public: {
      siteUrl: 'https://reigninwealthconference.com',
      conferenceVenue: '',
      conferenceHotelName: '',
      conferenceHotelAddress: '',
      conferenceHotelRate: '',
      conferenceHotelBookingInfo: '',
      conferenceHotelUrl: '',
      conferenceSchoolUrl: '',
      conferenceVipReviewsUrl: '',
    },
  },
})
