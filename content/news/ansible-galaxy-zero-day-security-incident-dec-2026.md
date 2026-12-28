---
title: "Ansible Galaxy Offline After Security Incident; Lava Reports Zero-Day Compromise"
slug: "ansible-galaxy-zero-day-security-incident-dec-2026"
date: 2026-12-28
type: news
category: news
tags: [ansible, ansible-galaxy, red-hat, supply-chain, breach, zero-day]
excerpt: "The Ansible Community confirmed a security incident on Ansible Galaxy, took the site offline, rotated credentials and invalidated all sessions. Lava reports that an attacker used a zero-day on 7 December 2026 and advises checking collections downloaded since then. No CVE published. Not in CISA KEV."
source: "Ansible Community"
sourceUrl: "https://forum.ansible.com/t/galaxy-ansible-com-currently-down/47041"
draft: false
---

## Summary

The Ansible Community confirmed on 28 December 2026 that a security incident affects Ansible Community Galaxy, the public registry for Ansible collections and roles. `galaxy.ansible.com` has been offline since 26 December 2026. The community rotated credentials and invalidated all Galaxy sessions, and the site will stay offline during the investigation.

Lava reported the same day that it discovered on 26 December that an attacker had exploited a zero-day to compromise Galaxy's production infrastructure. Lava dates the attack to 7 December 2026 and says it reported the compromise to Red Hat Product Security on 26 December.

Status: **Actively Exploited**.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Did Ansible Galaxy have a security incident? | Confirmed | Ansible Community forum post, updated 28 December 2026 at 08:20 CST |
| How did the attacker get in? | Reported by Lava | Lava says a critical zero-day was used. Technical details are withheld while disclosure is coordinated with Red Hat. |
| Were malicious collections distributed? | Not confirmed | Lava warns of the risk of malicious updates. Neither source names a tampered collection or role. |
| When will Galaxy return? | Not stated | The site remains offline during forensic analysis, remediation and validation. |

Confidence: **High** that the incident occurred. The zero-day and the 7 December start date come from Lava.

## Operator actions

1. List the collections downloaded from Ansible Galaxy since 7 December 2026. Include downloads by CI/CD pipelines and copies held in internal artifact repositories, mirrors and proxies.
2. Preserve build logs, downloaded archives and cached artifacts.
3. Compare saved archives against the SHA-256 checksums recorded when you approved each release. A fresh download only shows what the registry serves now. If you only have installed files, compare them with a trusted copy from an approved build.
4. For signed collections, verify the manifest with a signing key you trust.
5. If a difference cannot be explained, treat the systems where that collection ran as potentially compromised and rotate the credentials available to your automation. Lava notes that repackaging can also change a checksum.
6. Expect Galaxy users to sign in again when the service returns, because all sessions were invalidated.

## Sources

- [Ansible Community Forum: Galaxy.ansible.com currently down](https://forum.ansible.com/t/galaxy-ansible-com-currently-down/47041)
- [Lava: Lava Research Team Uncovers Major Breach of Ansible's Official Registry](https://lava.security/blog/ansible-galaxy-compromise)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
