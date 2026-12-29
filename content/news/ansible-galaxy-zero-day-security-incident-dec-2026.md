---
title: "Ansible Galaxy Offline After Security Incident; Lava Reports Zero-Day Compromise"
slug: "ansible-galaxy-zero-day-security-incident-dec-2026"
date: 2026-12-28
type: news
category: news
tags: [ansible, ansible-galaxy, red-hat, supply-chain, breach, zero-day]
excerpt: "Ansible Galaxy has been offline since 26 December 2026 after a confirmed security incident. StepSecurity recovered the attacker's 7 December uploads, built to run in Galaxy's import worker and reach its credentials, database and users' GitHub OAuth tokens, and found no tampered collection in 1,026 versions. No CVE. Not in CISA KEV."
source: "Ansible Community"
sourceUrl: "https://forum.ansible.com/t/galaxy-ansible-com-currently-down/47041"
draft: false
---

## Summary

The Ansible Community confirmed on 28 December 2026 that a security incident affects Ansible Community Galaxy, the public registry for Ansible collections and roles. `galaxy.ansible.com` has been offline since 26 December 2026. The community rotated credentials and invalidated all Galaxy sessions, and the site will stay offline during the investigation.

Lava reported the same day that it discovered on 26 December that an attacker had exploited a zero-day to compromise Galaxy's production infrastructure. Lava dates the attack to 7 December 2026 and says it reported the compromise to Red Hat Product Security on 26 December.

Status: **Actively Exploited**.

**Update, 29 December 2026:** StepSecurity published its analysis on 28 December. A public mirror kept the attacker's own uploads from 7 December: code built to run inside Galaxy's import worker during upload and aimed at Galaxy's cloud and cluster credentials, its database, and the GitHub OAuth tokens of Galaxy users. StepSecurity's root cause, from public evidence, is that the importer ran `ansible-doc` on uploaded collections, which executes their Python code; it says Red Hat turned this off on 27 December. Red Hat has not published a root cause. StepSecurity checked 1,026 collection versions published between 7 and 26 December and found no malicious change to any collection a user would install, and calls this not an all-clear. Nothing published shows a GitHub token was taken or used. Galaxy was still offline at check time. Source: [StepSecurity](https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure).

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Did Ansible Galaxy have a security incident? | Confirmed | Ansible Community forum post, updated 28 December 2026 at 08:20 CST |
| How did the attacker get in? | Reported by Lava | Lava says a critical zero-day was used. Technical details are withheld while disclosure is coordinated with Red Hat. |
| Were malicious collections distributed? | Not found so far | StepSecurity found no malicious change in 1,026 recovered versions; Red Hat has not confirmed either way. |
| What did the attacker's code target? | Reported by StepSecurity | Galaxy's cloud and cluster credentials, database, and users' GitHub OAuth tokens |
| Did Lava or the Ansible team name a tampered collection? | No | Lava warns of the risk of malicious updates. Neither source names a tampered collection or role. |
| When will Galaxy return? | Not stated | The site remains offline during forensic analysis, remediation and validation. |

Confidence: **High** that the incident occurred. The zero-day and the 7 December start date come from Lava.

## Operator actions

1. List the collections downloaded from Ansible Galaxy since 7 December 2026. Include downloads by CI/CD pipelines and copies held in internal artifact repositories, mirrors and proxies.
2. Preserve build logs, downloaded archives and cached artifacts.
3. Compare saved archives against the SHA-256 checksums recorded when you approved each release. A fresh download only shows what the registry serves now. If you only have installed files, compare them with a trusted copy from an approved build.
4. For signed collections, verify the manifest with a signing key you trust.
5. If a difference cannot be explained, treat the systems where that collection ran as potentially compromised and rotate the credentials available to your automation. Lava notes that repackaging can also change a checksum.
6. Do not re-download from Galaxy when it returns until Red Hat says which versions, if any, were affected. Keep the copies you have and do not purge or re-sync mirrors and caches yet.
7. If you ever signed in to Galaxy with GitHub, revoke the "Ansible Galaxy" entry under GitHub Settings, Applications, Authorized OAuth Apps, and rotate Galaxy API tokens used for publishing.
8. Expect Galaxy users to sign in again when the service returns, because all sessions were invalidated.

## Sources

- [StepSecurity: Ansible Galaxy compromise, what we verified](https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure)
- [Ansible Community Forum: Galaxy.ansible.com currently down](https://forum.ansible.com/t/galaxy-ansible-com-currently-down/47041)
- [Lava: Lava Research Team Uncovers Major Breach of Ansible's Official Registry](https://lava.security/blog/ansible-galaxy-compromise)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
