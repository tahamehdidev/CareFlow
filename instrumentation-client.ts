
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://3d627de24f5d06a1fc39000a06ca9a94@o4506813739368448.ingest.us.sentry.io/4507458386526208",

  // Adjust this value in production, or use tracesSampler for greater control
  tracesSampleRate: 1.0,

  // Disable debug logging in production
  debug: false,

  // Session Replay settings
  replaysOnErrorSampleRate: 1.0,

  // Sample 10% of sessions for replay
  replaysSessionSampleRate: 0.1,

  integrations: [
    Sentry.replayIntegration({
      maskAllText: true,
      blockAllMedia: true,
    }),
  ],
});

export const onRouterTransitionStart =
  Sentry.captureRouterTransitionStart;
