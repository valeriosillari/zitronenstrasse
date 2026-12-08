import * as Sentry from '@sentry/nuxt'

Sentry.init({
    dsn: 'https://aaac6a81233cf1b8be79817995caa963@o4512560662970368.ingest.de.sentry.io/4512562647007312',
    environment:
        process.env.VERCEL_ENV === 'production'
            ? 'PROD'
            : process.env.VERCEL_ENV === 'preview'
              ? 'PREVIEW'
              : process.env.SENTRY_ENVIRONMENT || 'development',

    // We recommend adjusting this value in production, or using tracesSampler
    // for finer control
    tracesSampleRate: 1.0,

    dataCollection: {
        // To disable sending user data and HTTP bodies, uncomment the lines below. For more info visit:
        // https://docs.sentry.io/platforms/javascript/guides/nuxt/configuration/options/#dataCollection
        // userInfo: false,
        // httpBodies: [],
    },

    // Setting this option to true will print useful information to the console while you're setting up Sentry.
    debug: false,
})
