---
title: "Apache Struts S2-079 through S2-088 (6.13.0 / 7.5.0)"
slug: "apache-struts-s2-079-through-s2-088"
date: 2026-11-20
type: news
category: news
tags: [apache, struts, s2-086, s2-081, cve-2026-133642, cve-2026-133637]
excerpt: "Apache Struts published S2-079–S2-088; standouts are path-mapping bypass CVE-2026-133642 (S2-086, Important) and Bean Validation expression CVE-2026-133637 (S2-081, Moderate). Fixed in 6.13.0 and 7.5.0. Not in CISA KEV."
source: "Apache Struts"
sourceUrl: "https://cwiki.apache.org/confluence/display/WW/S2-086"
draft: false
---

## Summary

Apache Struts security bulletins **S2-079** through **S2-088** (wiki pages updated **20 November 2026**) assign CVE IDs **CVE-2026-133636**–**CVE-2026-133644** plus **CVE-2026-133649**. Recommended fix lines: **Struts 7.5.0** or **6.13.0** on the 6.x maintenance line. Digest focus: **S2-086 / CVE-2026-133642** (Important — path-based access-control bypass) and **S2-081 / CVE-2026-133637** (Moderate — possible RCE via Bean Validation plugin messages). Numeric CVSS was not published on the bulletin pages checked. **Not in CISA KEV** (catalog 2026.11.30).

## Bulletin map

| Bulletin | CVE | Max rating | Impact (bulletin) |
|----------|-----|------------|-------------------|
| S2-079 | CVE-2026-133649 | Low | HTTP method restriction on action class not enforced |
| S2-080 | CVE-2026-133636 | Low | Fetch Metadata interceptor accepts cross-site requests it should reject |
| **S2-081** | **CVE-2026-133637** | **Moderate** | **Bean Validation plugin may evaluate a validation message carrying a submitted value as an expression (possible RCE). Apps without the plugin unaffected; Struts 7 default OGNL allowlist on.** |
| S2-082 | CVE-2026-133638 | Moderate | Execute-and-Wait can make Token interceptor accept a token the app did not issue |
| S2-083 | CVE-2026-133639 | Low | Javatemplates plugin XSS via unescaped tag attributes |
| S2-084 | CVE-2026-133640 | Moderate | DoS via decimal type-conversion expansion |
| S2-085 | CVE-2026-133641 | Moderate | DoS via decimal expansion in number tag / localized messages |
| **S2-086** | **CVE-2026-133642** | **Important** | **Action mapped from a path that differs from the path the servlet container authorized (bypass of front-door URL patterns / excludePattern).** |
| S2-087 | CVE-2026-133643 | Low | doubleselect tag XSS into page script |
| S2-088 | CVE-2026-133644 | Low | HTTP method restriction on an action’s default method not enforced |

## Mitigation

Upgrade to **Struts 7.5.0** or at least **6.13.0**. S2-086 has no configuration-only workaround per the bulletin. For S2-081, apps that cannot upgrade immediately should give every Bean Validation constraint whose message includes the submitted value an explicit message key in application resources (bulletin workaround).

## Sources

- [S2-086 / CVE-2026-133642](https://cwiki.apache.org/confluence/display/WW/S2-086)
- [S2-081 / CVE-2026-133637](https://cwiki.apache.org/confluence/display/WW/S2-081)
- [Struts Security Bulletins index](https://cwiki.apache.org/confluence/display/WW/Security+Bulletins)
- [CVE-2026-133642](https://cveawg.mitre.org/api/cve/CVE-2026-133642)
- [CVE-2026-133637](https://cveawg.mitre.org/api/cve/CVE-2026-133637)
