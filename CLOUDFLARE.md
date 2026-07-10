# Cloudflare Pages Integration & Compatibility

The SiloMusic Developer Portal is fully compatible with **Cloudflare Pages** and utilizes its static hosting infrastructure.

## Runtime Compatibility

Cloudflare Pages compiles static Next.js assets. Our portal is built edge-first:
* **Zero Node.js Server Requirements**: Data fetching is handled entirely on the client side using standard Fetch APIs.
* **No Node Runtime APIs**: Avoids unsupported filesystem (`fs`) or native stream APIs in client scripts, preventing build-time errors.
* **Compatibility Flags**: Set `nodejs_compat` compatibility flag in wrangler configurations to support React hydration utilities.

## Configuration File: `wrangler.toml`

The project utilizes `wrangler.toml` to declare edge settings:
```toml
name = "silomusic-portal"
compatibility_date = "2026-07-10"
compatibility_flags = ["nodejs_compat"]
```

## Cloudflare Cache Optimization

To optimize page loading latency across Cloudflare's network:
1. **Asset Cache Headers**: Cloudflare automatically caches javascript and CSS bundles at the edge forever using unique build hashes.
2. **CDN Static Fallbacks**: Ensure sitemaps and robots rules are indexed statically, which this Next.js compilation outputs by default.
