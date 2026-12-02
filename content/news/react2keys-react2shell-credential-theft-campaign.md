---
title: "React2Keys: React2Shell Campaign Steals Cloud, AI, and Crypto Credentials"
slug: "react2keys-react2shell-credential-theft-campaign"
date: 2026-11-30
type: news
category: news
tags: [react2shell, react2keys, nextjs, credential-theft, campaign, cve-2025-55182]
excerpt: "CloudSEK tracks React2Keys, an automated React2Shell (CVE-2025-55182) campaign harvesting 50,000+ AI/cloud/database/payment/crypto keys across 19K+ victims and 400+ orgs. Parent CVE is Listed in CISA KEV; this campaign card is not in CISA KEV."
source: "CloudSEK"
sourceUrl: "https://www.cloudsek.com/blog/react2keys-react2shell-ai-powered-credential-theft"
draft: false
---

## Summary

On **30 November 2026**, **CloudSEK** published **React2Keys**, a fully automated credential-harvesting operation built on **React2Shell** (**CVE-2025-55182**, already in **CISA KEV** with known ransomware use — see our [React2Shell Signal](/signals/react2shell-cve-2025-55182)). CloudSEK’s title-line scope is **50,000+** AI, cloud, database, payment, registrar, and crypto keys from **19K+** victims, with CI/CD, cloud, and AI infrastructure tied to **400+** organizations in their executive summary.

Initial access is an unauthenticated Server Actions / React Flight POST that yields code execution in the Node.js process. Follow-on stages fingerprint the runtime, harvest env vars and secret files, pivot into cloud metadata/identity, databases, git archives, vaults, and LLM/crypto key validation, then plant SSH persistence. CloudSEK also notes a separate WordPress chain (CVE-2026-63030 / CVE-2026-60137) sharing harvesting/alerting — see [WP2Shell](/signals/wp2shell-wordpress-sqli-rce-cve-2026-63030) for the WordPress CVE already indexed here.

OFFSITE.DARK attributes victim counts and tradecraft to CloudSEK’s report. We do not reproduce payloads.

## Details (CloudSEK-attributed)

1. **Discover:** Poll Certificate Transparency logs; fingerprint Next.js; attempt origin discovery when edge filters block probes.
2. **Access:** Weaponized React Flight object against Server-Action-reachable routes (**CVE-2025-55182**).
3. **Harvest:** Match env vars to credential patterns; read `.env*`, cloud credential files, SSH keys, Kubernetes service-account material.
4. **Pivot:** AWS metadata / IRSA / EKS Pod Identity; Azure IMDS; GCP service-account OAuth; runtime DB drivers; git archive exfil; secrets-manager gateway abuse; LLM and crypto key live-validation.
5. **Persist:** Append an attacker SSH public key to `authorized_keys` (CloudSEK publishes detection content for that key).

CloudSEK recovered a large exfiltration log, per-victim folders, and tooling inventory from adversary infrastructure engagement, and launched [exposure.cloudsek.com/react2keys](https://exposure.cloudsek.com/react2keys) for domain/email exposure checks.

## Status

- Base vulnerability **CVE-2025-55182** remains on CISA KEV (added **5 December 2025**).
- This Signal covers the **campaign**, not a new CVE.

## Mitigation

1. Patch React Server Components / Next.js per the [React advisory](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components) and our [React2Shell Signal](/signals/react2shell-cve-2025-55182).
2. Assume host secrets are burned: rotate cloud keys, AI provider keys, DB credentials, registrar/payment tokens, and vault gateway credentials reachable from the app.
3. Audit `authorized_keys`, cron, unusual cloud identity/token use (IRSA, managed identity), and CloudTrail / AI-platform logs.
4. Use CloudSEK’s exposure check if you need a domain-scoped starting point; treat a clean result as non-exhaustive.

## Related Signals

- [React2Shell CVE-2025-55182](/signals/react2shell-cve-2025-55182)
- [WP2Shell CVE-2026-63030](/signals/wp2shell-wordpress-sqli-rce-cve-2026-63030)

## Sources

- [CloudSEK — React2Keys campaign](https://www.cloudsek.com/blog/react2keys-react2shell-ai-powered-credential-theft)
- [React — RSC critical vulnerability](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components)
