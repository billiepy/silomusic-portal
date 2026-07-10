# Environmental Variables Reference

Configure environment parameters inside a local `.env.local` file or define them within your Cloudflare Pages dashboard under **Build Settings** → **Environment Variables**.

## Public Environment Variables

These variables are compiled into client-side code bundles. They must always begin with the `NEXT_PUBLIC_` prefix.

| Variable Name | Required | Default Value | Description |
| ------------- | -------- | ------------- | ----------- |
| `NEXT_PUBLIC_API_BASE_URL` | Yes | `https://api.silomusic.com` | Base URL of the SiloMusic API backend. |
| `NEXT_PUBLIC_PORTAL_NAME` | No | `SiloMusic` | Brand name displayed throughout layout headings. |
| `NEXT_PUBLIC_SUPPORT_URL` | No | `https://support.silomusic.com` | Redirection link for opening billing support tickets. |
| `NEXT_PUBLIC_STATUS_URL` | No | `https://status.silomusic.com` | Target address of the API status health monitor page. |
| `NEXT_PUBLIC_DOCS_URL` | No | `https://docs.silomusic.com` | Root documentation address link. |

## Telemetry & Analytics Settings

To enable monitoring and user tracking metrics:

| Variable Name | Required | Default Value | Description |
| ------------- | -------- | ------------- | ----------- |
| `NEXT_PUBLIC_TELEMETRY_ENABLED` | No | `false` | Set to `true` to activate client-side monitoring. |
| `NEXT_PUBLIC_SENTRY_DSN` | No | *None* | Sentry project logging endpoint. |
| `NEXT_PUBLIC_POSTHOG_TOKEN` | No | *None* | PostHog telemetry capture token. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | No | *None* | Google Analytics tracking measurement ID. |

## Sample Local Configuration

Create a file named `.env.local` at the root level of your project containing:
```bash
NEXT_PUBLIC_API_BASE_URL=https://api.silomusic.com
NEXT_PUBLIC_PORTAL_NAME=SiloMusic
NEXT_PUBLIC_SUPPORT_URL=https://support.silomusic.com
NEXT_PUBLIC_TELEMETRY_ENABLED=false
```
