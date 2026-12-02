---
title: "RabbitMQ OAuth2 Token Proxy Allows Anonymous Privileged Token Minting (GHSA-cfvg-5q96-8mhm)"
slug: "rabbitmq-oauth2-token-proxy-ghsa-cfvg-5q96-8mhm"
date: 2026-11-27
type: news
category: news
tags: [rabbitmq, oauth2, auth-bypass, management-plugin, ghsa-cfvg-5q96-8mhm]
excerpt: "CVSS 4.0 9.1 Critical score unauthenticated OAuth2 token-endpoint proxy in RabbitMQ management; CVE pending. Fixed in 4.4.1 and 4.3.8; advisory also lists 4.2.13; not in CISA KEV."
source: "RabbitMQ"
sourceUrl: "https://github.com/rabbitmq/rabbitmq-server/security/advisories/GHSA-cfvg-5q96-8mhm"
draft: false
---

## Summary

On **27 November 2026**, RabbitMQ published **GHSA-cfvg-5q96-8mhm**: the management plugin exposes `/js/oidc-oauth/token-endpoint/<resource-server-id>` **without caller authentication**. On OAuth2-configured brokers, an anonymous peer can make the broker act as a confidential OAuth2 client, mint a JWT (including attacker-chosen `scope` on permissive providers), and use that token against the management API and AMQP 0-9-1 (SASL PLAIN password position).

Official advisory severity is **Critical**, **CVSS 4.0 score 9.1** (`CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N`). **No CVE ID** was assigned on the advisory when checked. OFFSITE.DARK indexes the vendor GHSA; we do not reproduce token-minting requests.

## Details

- **Unauthenticated proxy:** `rabbit_mgmt_oauth_token_proxy` forwards the request body to the provider token endpoint and does not implement the `is_authorized/3` callback used by authenticated management resources.
- **Client secret injection:** When the caller omits it, the broker appends configured `management.oauth_client_secret`; other form parameters (including `scope`) are relayed.
- **Affected ranges (advisory):** `>= 4.4.0, < 4.4.1`; `>= 4.3.3, < 4.3.8`; `>= 4.2.9, < 4.2.13`.
- **Fix:** PR **#17937** restricts relaying to `authorization_code` / `refresh_token` grant types; ships in **4.4.1**. Related 4.3/4.2 trains list **4.3.8** and **4.2.13**.

## Status

- GitHub tags **v4.4.1** and **v4.3.8** were published **16 November 2026**.
- As of this writing, a **v4.2.13** tag was **not** present on `rabbitmq/rabbitmq-server` (latest observed 4.2.x tag still **v4.2.9**). Treat the 4.2.13 fix as advisory-listed; 4.2.x operators should prefer **4.3.8** or **4.4.1** until that tag appears.
- Not in CISA KEV catalog `2026.11.30`.

## Mitigation

1. Upgrade RabbitMQ to **4.4.1** or **4.3.8** (or **4.2.13** once the release tag is available).
2. Until patched: do not expose the management UI / OAuth token proxy to untrusted networks; restrict management listeners to admin networks.
3. Review OAuth2 provider grant policies so `client_credentials` / password grants cannot mint administrator scopes even if proxied.
4. Hunt management and AMQP auth logs for unexpected token use after anonymous access to the token-endpoint path.

## Sources

- [RabbitMQ GHSA-cfvg-5q96-8mhm](https://github.com/rabbitmq/rabbitmq-server/security/advisories/GHSA-cfvg-5q96-8mhm)
- [RabbitMQ 4.4.1 release](https://github.com/rabbitmq/rabbitmq-server/releases/tag/v4.4.1)
- [RabbitMQ 4.3.8 release](https://github.com/rabbitmq/rabbitmq-server/releases/tag/v4.3.8)
