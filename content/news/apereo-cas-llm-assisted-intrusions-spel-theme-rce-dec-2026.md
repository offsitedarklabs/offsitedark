---
title: "Apereo CAS: LLM-Assisted Actor Breached Three SSO Deployments and Stole About 9,000 TOTP Seeds"
slug: "apereo-cas-llm-assisted-intrusions-spel-theme-rce-dec-2026"
date: 2026-12-07
type: news
category: news
tags: [apereo, cas, sso, rce, spel-injection, ai-assisted-attack, mfa, credentials]
excerpt: "CrowdStrike reports an LLM-assisted actor compromised three Apereo CAS single sign-on deployments between 4 and 9 October 2026, likely through an unauthenticated SpEL injection via a crafted theme header that has no CVE. About 9,000 TOTP seeds, SAML and OAuth signing keys and Kerberos keytabs were stolen in one case. Fixed in CAS 7.3.8.3. No CVE, no CVSS. Not in CISA KEV."
source: "CrowdStrike"
sourceUrl: "https://www.crowdstrike.com/en-us/blog/crowdstrike-observed-llm-assisted-campaign-against-apereo-cas/"
draft: false
---

## Summary

On **7 December 2026**, CrowdStrike Counter Adversary Operations reported three compromises of **Apereo Central Authentication Service (CAS)**, the open-source single sign-on server, between **4 and 9 October 2026**. The targets were a U.S. logistics company, a multinational insurance company and a U.S. insurance company. CrowdStrike describes the activity as a "human-guided agentic attack": the operator steered an LLM-assisted agent that issued commands at machine speed, with pauses of up to 8 to 21 minutes where a human stepped in.

The likely entry point is an **unauthenticated Spring Expression Language (SpEL) injection** in CAS that Apereo disclosed on **8 September 2026**. It has **no CVE**, so scanners and patch programs that key on CVE IDs can miss it. It is fixed in **CAS 7.3.8.3**.

Status: **Actively Exploited** (reported by CrowdStrike). Not in CISA KEV catalog `2026.12.07`, checked on 7 December 2026.

## Vulnerability details

| Item | Detail |
|------|--------|
| Product | Apereo CAS 7.3.x |
| Mechanism | A crafted `theme` header sent to the public login endpoint becomes part of a view name, reaches Thymeleaf and can invoke Thymeleaf's Webflow expression parser, which turns it into unrestricted Spring expression evaluation and command execution |
| Privileges | Runs as the CAS service account |
| Prerequisites | None. Apereo: no credentials, secrets, user interaction, optional modules, writable files or outbound connection. Custom themes are not required: "You are affected if you simply run CAS." |
| Fixed in | **7.3.8.3** (patch releases 8 September 2026) |
| CVE / CVSS | None assigned. CrowdStrike asked Apereo to request one |

## What the attacker did after entry

- **Case 1, U.S. logistics company (4 October):** dumped LDAP with stolen admin credentials, overwrote four account passwords, generated SSO tickets for six downstream applications, and tried a kernel local privilege escalation and container escape (CVE-2026-52910) three times. CrowdStrike found no evidence that escape worked.
- **Case 2, multinational insurer (5 October):** exfiltrated about **9,000 TOTP seeds** from an Oracle MFA database, plus Kerberos keytabs, SAML signing keys and OAuth/JWT signing material. CrowdStrike notes this is what is needed to forge authentication tokens and bypass MFA across the systems CAS federates. The attacker planted an SSH key with the comment `root@blackfyre` and tried reverse tunnels to `84.75.40[.]95`.
- **Case 3, U.S. insurer (9 October):** three load-balanced CAS nodes. In one 74-minute session, with no C2 and no persistence, the operator reverse-engineered a proprietary encryption class in under six minutes to decrypt stored credentials, pivoted into Active Directory, Kerberoasted six service accounts, extracted a LAPS password and took a wildcard TLS certificate private key.

CrowdStrike assesses with moderate confidence that the actor used a custom or fine-tuned model with cyber capabilities. A few language artifacts suggest a Turkish-speaking operator. It does not attribute the activity to a named adversary.

## Exploitation status

**Update, 9 December 2026:** CISA added the kernel bug from Case 1, CVE-2026-52910, to KEV on 9 December (catalog `2026.12.09`, due 12 December). See [the Linux kernel Signal](/signals/linux-kernel-bpf-reuseport-uaf-lpe-kev-cve-2026-52910). Source: [CISA alert](https://www.cisa.gov/news-events/alerts/2026/12/09/cisa-adds-six-known-exploited-vulnerabilities-catalog).

- **In the wild:** three intrusions in October 2026, reported by CrowdStrike on 7 December 2026.
- **Public PoC:** none checked for this Signal.
- **CVE:** none assigned.
- **KEV:** not listed (no CVE).
- **Confidence:** High. CrowdStrike's report and Apereo's own disclosure agree on the bug and the fix.

## Operator actions

From CrowdStrike's recommendations:

1. **Update Apereo CAS to 7.3.8.3 or later.** In your overlay, set `cas.version` in `gradle.properties` and rebuild.
2. Restrict outbound access from CAS instances with egress allowlists.
3. Monitor for anomalous child processes spawned by the Java CAS process.
4. Consider minimal containers with only the runtime dependencies CAS needs, and disable or restrict interpreters such as JShell and Python where they are not needed.

If you ran CAS 7.3.x below 7.3.8.3 and it was exposed, treat the secrets it holds as exposed: TOTP seeds, SAML and OAuth/JWT signing keys, Kerberos keytabs and LDAP bind credentials. Rotate them and review LDAP and Active Directory for changed passwords and new SSH keys. Look for the SSH key comment `root@blackfyre`.

## Sources

- [CrowdStrike: LLM-Assisted Campaign Against Apereo CAS Demonstrates Iterative AI Capabilities (7 December 2026)](https://www.crowdstrike.com/en-us/blog/crowdstrike-observed-llm-assisted-campaign-against-apereo-cas/)
- [Apereo Community Blog: CAS Vulnerability Disclosure (8 September 2026)](https://apereo.github.io/2026/09/08/vuln/)
- [The Hacker News: AI-Assisted Hacker Breaches Apereo CAS Servers, Steals About 9,000 MFA Secrets](https://thehackernews.com/2026/12/ai-assisted-hacker-breaches-apereo-cas.html)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
