# Production Deployment Guide

This guide details instructions for preparing and deploying the **SiloMusic Developer Portal** to production environments.

## Prerequisite Checks

Ensure the following environmental parameters are prepared:
1. Production backend URL of your SiloMusic API.
2. A Cloudflare dashboard account (Free tier supported).
3. Access rights to configure DNS names and SSL certificates on your target domain.

## Deployment Target: Cloudflare Pages

Cloudflare Pages is the recommended target because Next.js compiles to standard static resources:

### Method 1: Git-Backed Automatic Deployments (Recommended)
1. Commit and push this portal repository to **GitHub**.
2. Log into the [Cloudflare Dashboard](https://dash.cloudflare.com/) and navigate to **Workers & Pages**.
3. Select **Create application** → **Pages** → **Connect to Git**.
4. Choose this repository.
5. In **Build Settings**, select:
   * **Framework preset**: `Next.js`
   * **Build command**: `pnpm build`
   * **Build output directory**: `.next`
   * **Node.js Version**: `20` or higher
6. Under **Environment variables**, define the configurations outlined in [ENVIRONMENT.md](ENVIRONMENT.md).
7. Save and Deploy.

### Method 2: Manual Wrangler CLI Deployments
To deploy directly from your local console:
```bash
# Authenticate wrangler CLI
npx wrangler login

# Package production bundle
pnpm build

# Deploy assets using wrangler
npx wrangler pages deploy .next --project-name=silomusic-portal
```

## Production Security Checklists

Before finalizing production endpoints, audit:
1. **SSL/TLS Mode**: Ensure Cloudflare SSL setting is set to **Full (Strict)** to guarantee secure transport headers.
2. **CSP Rules**: Validate Content Security Policy headers to reject unauthorized script sources.
3. **Session Cookies**: Verify backend authentication tokens are stored securely and pass `HttpOnly; Secure; SameSite=Strict` settings.
