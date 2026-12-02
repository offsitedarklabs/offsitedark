---
title: "FreeIPA / IdM November 30 Batch: NT Hash, Lockout, and Principal Issues"
slug: "freeipa-389ds-nov30-2026-batch"
date: 2026-11-30
type: news
category: news
tags: [freeipa, idm, 389-ds, kerberos, ntlm, red-hat, cve-2026-108122, cve-2026-90958, cve-2026-109159, cve-2026-107934]
excerpt: "Red Hat published FreeIPA/IdM CVEs on 2026-11-30 including CVSS 9.8 score all-zero ipaNTHash pass-the-hash (CVE-2026-108122), CVSS 9.1 score SMB lockout bypass (CVE-2026-90958), plus high/critical principal issues. Fixes: see RH CVE pages/errata; not in CISA KEV."
source: "Red Hat"
sourceUrl: "https://access.redhat.com/security/cve/CVE-2026-108122"
draft: false
---

## Summary

On **30 November 2026**, Red Hat’s CVE database surfaced a cluster of **FreeIPA / IdM** (389 Directory Server–backed) issues. Primary pages verified for this card:

| CVE | Score (CNA) | One-line |
|-----|-------------|----------|
| **CVE-2026-108122** | CVSS 3.1 **9.8** Critical | When NT hash generation is disabled, `ipaNTHash` can be written as a predictable **all-zero** value and accepted by Samba passdb → remote NTLM pass-the-hash without a password (worse with AD trust). |
| **CVE-2026-90958** | CVSS 3.1 **9.1** Critical | SMB/NTLM logins with AD-trust/SMB support enabled do not increment lockout counters → unlimited remote password guessing over SMB. |
| **CVE-2026-109159** | CVSS 3.1 **8.2** High | Service-principal / unconstrained-delegation style authorization gap for low-privilege directory entry creators. |
| **CVE-2026-107934** | CVSS 3.1 **9.1** Critical | Kerberos principal uniqueness bypass via whitespace-padded lookalike names (incomplete prior uniqueness fix). |

None of these four were in CISA KEV catalog `2026.11.30` when checked. Fixed package versions vary by RHEL train — use the linked Red Hat CVE pages / RHSA errata rather than inventing NVR pins here.

## Details

**CVE-2026-108122** (Red Hat description, verified): disabling NT hash generation still writes a predictable all-zero `ipaNTHash` on the next password change instead of leaving the attribute unset; FreeIPA’s Samba backend accepts it without validating contents. Statement: only deployments where NT hash generation was **manually disabled**.

**CVE-2026-90958**: requires `ipa-adtrust-install` / AD-trust SMB support on the FreeIPA server.

Earlier related FreeIPA items (e.g. **CVE-2026-13097** krbcanonicalname uniqueness) remain separate; this card indexes the **30 November** publication batch.

## Status

Red Hat CVE records dated **2026-11-30**. Confirm errata availability per subscribed RHEL/IdM channel before closing tickets.

## Mitigation

1. Apply the newest IdM/FreeIPA / `ipa` / `samba` errata from Red Hat for your RHEL major.
2. If you disabled NT hash generation for hardening, reassess immediately against CVE-2026-108122 — that mode is the vulnerable condition.
3. Review AD-trust / SMB exposure; monitor for NTLM pass-the-hash and unbounded SMB auth failures without lockout.
4. Audit recently created service principals for whitespace lookalikes and unexpected unconstrained delegation.

## Sources

- [Red Hat CVE-2026-108122](https://access.redhat.com/security/cve/CVE-2026-108122)
- [Red Hat CVE-2026-90958](https://access.redhat.com/security/cve/CVE-2026-90958)
- [Red Hat CVE-2026-109159](https://access.redhat.com/security/cve/CVE-2026-109159)
- [Red Hat CVE-2026-107934](https://access.redhat.com/security/cve/CVE-2026-107934)
