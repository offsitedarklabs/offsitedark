---
title: "RabbitMQ OAuth2 Token Proxy Allows Anonymous Privileged Token Minting (CVE-2026-144233, GHSA-cfvg-5q96-8mhm)"
slug: "rabbitmq-oauth2-token-proxy-ghsa-cfvg-5q96-8mhm"
date: 2026-11-27
type: news
category: news
tags: [rabbitmq, oauth2, auth-bypass, management-plugin, cve-2026-144233, ghsa-cfvg-5q96-8mhm]
excerpt: "CVE-2026-144233, CVSS 4.0 9.1 Critical score: unauthenticated OAuth2 token-endpoint proxy in RabbitMQ management lets anyone mint broker tokens. CVE assigned 3 December 2026. Fixed in 4.4.1 and 4.3.8; advisory also lists 4.2.13; no reported exploitation; not in CISA KEV."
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

**Update, 3 December 2026:** The advisory now has a CVE. VulnCheck, as CNA, published **CVE-2026-144233** on 3 December 2026 at 15:58 UTC (09:58 CST), referencing GHSA-cfvg-5q96-8mhm. The record carries the same CVSS 4.0 vector and score (9.1) plus a CVSS 3.1 score of 7.4 (`CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N`). The CISA ADP SSVC entry on the record marks Exploitation as `poc`. The GitHub advisory itself still shows no CVE ID, and a `v4.2.13` tag is still not on `rabbitmq/rabbitmq-server`, so the 4.3.8 or 4.4.1 advice for 4.2.x below stands. No exploitation reported. Not in CISA KEV catalog `2026.11.30`, checked on 3 December 2026. Track it in scanners and tickets as CVE-2026-144233.

The same day VulnCheck also assigned CVEs to two older RabbitMQ advisories from 18 August 2026, with scores well above the vendor's: **CVE-2026-144253** ([GHSA-27gv-h5q6-cpwg](https://github.com/rabbitmq/rabbitmq-server/security/advisories/GHSA-27gv-h5q6-cpwg), policymaker-tagged user to code execution; vendor CVSS 4.0 2.3, VulnCheck CVSS 4.0 7.7) and **CVE-2026-144254** ([GHSA-3526-xvv4-q9mr](https://github.com/rabbitmq/rabbitmq-server/security/advisories/GHSA-3526-xvv4-q9mr), administrator to code execution; vendor CVSS 4.0 5.9, VulnCheck CVSS 4.0 7.5). Both need a management account, and both are fixed in 3.13.19, 4.0.24, 4.1.15, 4.2.10 and 4.3.5. If you are on 4.3.8 or 4.4.1 for the token proxy fix, you already have those.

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
- [CVE record: CVE-2026-144233 (MITRE)](https://cveawg.mitre.org/api/cve/CVE-2026-144233)
- [NVD: CVE-2026-144233](https://nvd.nist.gov/vuln/detail/CVE-2026-144233)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
