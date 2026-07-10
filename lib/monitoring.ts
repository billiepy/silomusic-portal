// central telemetry and monitoring manager for SiloMusic Developer Portal
// Supports: Sentry, Cloudflare Web Analytics, PostHog, Google Analytics
// Disabled by default (controlled via environment variables)

interface TelemetryConfig {
  sentryDsn?: string;
  posthogToken?: string;
  gaMeasurementId?: string;
  enabled: boolean;
}

const config: TelemetryConfig = {
  sentryDsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  posthogToken: process.env.NEXT_PUBLIC_POSTHOG_TOKEN,
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  enabled: process.env.NEXT_PUBLIC_TELEMETRY_ENABLED === "true",
};

export const monitoring = {
  init() {
    if (!config.enabled || typeof window === "undefined") {
      return;
    }

    console.info("SiloMusic Telemetry service initializing...");
    
    // Future Sentry loader placeholder
    if (config.sentryDsn) {
      // Sentry.init({ dsn: config.sentryDsn });
    }

    // Future PostHog loader placeholder
    if (config.posthogToken) {
      // posthog.init(config.posthogToken);
    }
  },

  trackPageView(url: string) {
    if (!config.enabled) return;
    
    console.debug(`[Telemetry] PageView: ${url}`);
    
    // Dispatch to GA
    if (config.gaMeasurementId && (window as any).gtag) {
      (window as any).gtag("config", config.gaMeasurementId, {
        page_path: url,
      });
    }

    // Dispatch to PostHog
    if (config.posthogToken) {
      // posthog.capture('$pageview', { url });
    }
  },

  trackEvent(name: string, properties?: Record<string, any>) {
    if (!config.enabled) return;

    console.debug(`[Telemetry] Event: ${name}`, properties);

    // Dispatch to PostHog
    if (config.posthogToken) {
      // posthog.capture(name, properties);
    }

    // Dispatch to GA
    if (config.gaMeasurementId && (window as any).gtag) {
      (window as any).gtag("event", name, properties);
    }
  },

  trackError(error: Error | string, context?: Record<string, any>) {
    // We log errors to console regardless of telemetry settings for developer feedback
    console.error(`[Telemetry] Error captured:`, error, context);

    if (!config.enabled) return;

    // Dispatch to Sentry
    if (config.sentryDsn) {
      // Sentry.captureException(error, { extra: context });
    }
  },
};

export default monitoring;
