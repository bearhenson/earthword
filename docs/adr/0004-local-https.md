0004. Trusted HTTPS for local device testing

Date: 2026-12-20 · Status: Accepted for local testing

## Context

Scott reviews Earthword on his iPhone 13 mini, iPad mini 6 and MacBook Air before releasing changes. A Wi-Fi HTTP address is not a secure browser origin, so layout-only testing cannot reliably exercise clipboard, native sharing and home-screen behavior.

## Decision

Use mkcert to issue a local server certificate, trust its development CA on Scott's testing devices and serve only public game assets with tools/serve.py on port 8443. Keep all certificate material outside Git. Notion remains the master of the setup instructions in docs/LOCAL-HTTPS.md.

## Consequences

There is one manual trust installation per device. The CA private key must be protected; only its public certificate is transferred. The preview stays on the local network without a public tunnel. Python's standard library serves the preview, and mkcert is a development-only certificate tool. The game still needs no runtime dependency, backend or build step, and production remains GitHub Pages. Real-device acceptance is recorded separately from successful Mac HTTPS checks.
