---
title: "LiteLLM Proxy: Any Virtual Key Can Take Admin Control and Read Provider API Keys"
slug: "litellm-proxy-virtual-key-admin-takeover-credential-theft-dec-2026"
date: 2026-12-18
type: news
category: ai
tags: [litellm, berriai, llm-gateway, privilege-escalation, credentials, ssrf, ghsa-6g5v-v6mm-qqfv]
excerpt: "Five LiteLLM proxy advisories published 18 December 2026, none with a CVE ID. GHSA-6g5v-v6mm-qqfv (CVSS 3.1 9.9) lets a caller with any virtual key bypass body checks and read the master key and provider API keys, and GHSA-w3rf-r5cc-8jcg (CVSS 3.1 8.8) escalates any valid key to proxy_admin. Fixed in 1.108.33, 1.112.9, 1.113.7 and 1.114.1. No reported exploitation. Not in CISA KEV."
source: "BerriAI"
sourceUrl: "https://github.com/BerriAI/litellm/security/advisories/GHSA-6g5v-v6mm-qqfv"
draft: false
---

## Summary

If you run the **LiteLLM proxy** as your AI gateway, upgrade to a fixed release on your branch. On **18 December 2026** the maintainers published five security advisories. The worst, **GHSA-6g5v-v6mm-qqfv** (**CVSS 3.1 9.9** Critical), lets a caller holding any valid virtual key, even one limited to a single model, bypass the request body checks and read the proxy's master key, database URL, cloud credentials and provider API keys. With the master key the caller has full admin access to the proxy.

None of the five advisories has a CVE ID. The advisories do not say whether any of the flaws were exploited. These advisories have no CVE IDs, so there is no CVE entry to match in CISA KEV. No LiteLLM CVE was added in catalog `2026.12.17` (checked 18 December 2026). Not in CISA KEV.

Status: **Disclosed**.

## Vulnerability details

| Advisory | What it allows | CVSS 3.1 | Fixed in |
|----------|----------------|----------|----------|
| **GHSA-6g5v-v6mm-qqfv** | A form `Content-Type` written in mixed case makes the authentication step read the body as empty while the route handler reads it as JSON, so body checks are skipped. Any virtual key can redirect provider requests and read the provider key, internal hosts, and environment variables including the master key | **9.9** Critical | 1.108.33, 1.112.9, 1.113.7, 1.114.1 |
| **GHSA-w3rf-r5cc-8jcg** | Spend-log query injection lets any valid key create a `proxy_admin` user and key; a `custom_code` guardrail can then escape its sandbox and run commands as the proxy process | **8.8** High | 1.108.33, 1.112.9, 1.113.7, 1.114.1 |
| **GHSA-pr9m-xfj5-j534** | The unauthenticated path to the GHSA-w3rf-r5cc-8jcg injection, reached by a request that failed authentication. The project says it is not a separate vulnerability | **9.8** Critical | 1.108.21, 1.111.1 |
| **GHSA-9wxp-g93x-vmcv** | Unauthenticated requests can add arbitrary spend to the ledger through a guardrail cost in request metadata. With `litellm_settings.max_budget` set, this can make the proxy reject every key until the budget resets | **8.2** High | 1.108.33, 1.112.9, 1.113.7, 1.114.1 |
| **GHSA-p8hg-wgxh-3m7x** | OAuth token and registration endpoints taken from an MCP server's discovery document let unauthenticated callers make the proxy request internal or cloud metadata hosts | **7.5** High | 1.108.33, 1.112.9, 1.113.7, 1.114.1 |

- Affected ranges for the four main advisories: before 1.108.33; 1.109.0 to before 1.112.9; 1.113.0 to before 1.113.7; 1.114.0 to before 1.114.1.
- **1.114.0 is affected.** A proxy that upgraded to 1.114.0 for the 16 December advisories still needs 1.114.1.
- 1.108.21 and 1.111.1 closed only the unauthenticated route. A proxy on either is still affected by the other issues.
- Four advisories say the issues were under a two-week embargo, with fixes only in private registry images. Deployments on `v1.108.23-lts-enterprise.1`, `v1.112.1-enterprise.1` or a later private image already have the fix.
- GHSA-w3rf-r5cc-8jcg and GHSA-9wxp-g93x-vmcv need a database. GHSA-p8hg-wgxh-3m7x needs an OAuth MCP server that relies on discovery.

## Exploitation status

- **Public PoC:** none verified here.
- **In the wild:** the advisories do not say.
- **Confidence:** High. The project advisories are the primary source and agree with each other.

## Operator actions

1. Upgrade to **1.108.33**, **1.112.9**, **1.113.7** or **1.114.1**, matching your branch.
2. Until you can upgrade, the advisories list stopgaps:
   - Reject requests whose `Content-Type` media type is not lowercase at the reverse proxy or load balancer in front of LiteLLM.
   - Set `disable_spend_logs: true` and `disable_error_logs: true` under `general_settings`, and avoid the `custom_code` guardrail.
   - Set OAuth endpoints explicitly on each OAuth MCP server, and remove MCP servers you do not run or trust.
3. Do not set `general_settings.parse_request_body_like_route` to `false`. The advisory says this restores the old body reading and brings GHSA-6g5v-v6mm-qqfv back.
4. Look for `proxy_admin` users or keys you did not create, and rotate the master key, salt key and provider API keys if you find any or cannot rule it out. The advisories do not say whether upgrading removes access an attacker already gained.

## Sources

- [LiteLLM GHSA-6g5v-v6mm-qqfv: mixed-case Content-Type bypass](https://github.com/BerriAI/litellm/security/advisories/GHSA-6g5v-v6mm-qqfv)
- [LiteLLM GHSA-w3rf-r5cc-8jcg: spend-log query injection to proxy_admin](https://github.com/BerriAI/litellm/security/advisories/GHSA-w3rf-r5cc-8jcg)
- [LiteLLM GHSA-pr9m-xfj5-j534: unauthenticated path to the injection](https://github.com/BerriAI/litellm/security/advisories/GHSA-pr9m-xfj5-j534)
- [LiteLLM GHSA-9wxp-g93x-vmcv: spend forgery](https://github.com/BerriAI/litellm/security/advisories/GHSA-9wxp-g93x-vmcv)
- [LiteLLM GHSA-p8hg-wgxh-3m7x: MCP OAuth discovery SSRF](https://github.com/BerriAI/litellm/security/advisories/GHSA-p8hg-wgxh-3m7x)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
- Related: [LiteLLM Enterprise proxy unauthenticated file read (CVE-2026-145672)](/signals/litellm-enterprise-unauth-file-read-master-key-cve-2026-145672)
