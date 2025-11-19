import * as Sentry from "@sentry/nextjs";

export function register() {
  Sentry.init({
    dsn: "https://a7e1bbd0008e19db113fc624b5ebc1c@o45103424829252192.ingest.de.sentry.io/4510342484394064",
    tracesSampleRate: 1.0,
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,
    integrations: [Sentry.replayIntegration()],
  });
}

