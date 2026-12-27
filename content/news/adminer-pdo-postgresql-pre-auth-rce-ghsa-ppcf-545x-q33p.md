---
title: "Adminer Pre-Auth RCE via PDO PostgreSQL Database Name (GHSA-ppcf-545x-q33p)"
slug: "adminer-pdo-postgresql-pre-auth-rce-ghsa-ppcf-545x-q33p"
date: 2026-12-25
type: news
category: news
tags: [adminer, vrana, rce, php, postgresql, ghsa-ppcf-545x-q33p]
excerpt: "Adminer 6.3.3 and earlier allow an unauthenticated visitor to run code on the web server through the PDO PostgreSQL driver (GHSA-ppcf-545x-q33p, CVSS 3.1 9.8). Fixed in 6.3.4. The vendor advisory includes a PoC. Not in CISA KEV."
source: "Adminer"
sourceUrl: "https://github.com/vrana/adminer/security/advisories/GHSA-ppcf-545x-q33p"
draft: false
---

## Summary

Anyone who can open the login page of an affected **Adminer** installation can run code on the web server when the PDO PostgreSQL driver is available. The maintainers published **GHSA-ppcf-545x-q33p** on 25 December 2026 and scored it **CVSS 3.1 9.8 Critical** (`CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H`). The advisory lists no CVE. Upgrade to **6.3.4**. Status: **Weaponized**, based on the proof of concept in the official advisory. Not in CISA KEV catalog `2026.12.23`, checked against the KEV JSON feed on 26 December 2026.

## Vulnerability details

| Advisory | Component and mechanism | Severity | Affected | Fixed in |
|-----|-------------------------|----------|----------|----------|
| **GHSA-ppcf-545x-q33p** | `PgsqlDb::attach()` does not reject a NUL byte in the `db` parameter, so libpq reads the supplied user name as connection options | CVSS 3.1 **9.8** Critical | Adminer 6.3.3 and earlier | **6.3.4** |

Adminer connects to the database before checking the login, and the password rule is applied only after that connection. The injected connection options can make OpenSSL load a file supplied by the visitor as a shared library.

The advisory lists these requirements: the `pdo_pgsql` extension, a connection from the web server to a host controlled by the attacker, a temporary directory that is not mounted `noexec`, and OpenSSL 3.x with engine support. If PHP has both PostgreSQL extensions, the visitor can select PDO. The maintainers say the official Docker image is affected as published. The `login-ip` plugin does not stop the attack.

## Exploitation status

- **Public PoC:** The [official advisory](https://github.com/vrana/adminer/security/advisories/GHSA-ppcf-545x-q33p) includes a Docker-based proof of concept and says the maintainers tested it on 6.3.3. Not verified here.
- **In the wild:** The advisory does not report exploitation in the wild.
- **KEV:** No CVE is listed for this advisory. CISA KEV catalog `2026.12.23` was checked on 26 December 2026.
- **Confidence:** High for the vulnerability and fix, which the advisory and the 6.3.4 release notes both document.

## Operator actions

1. Upgrade to **Adminer 6.3.4**. If you run the Docker image, pull the image again and confirm the running container is 6.3.4.
2. Until then, put HTTP authentication in front of Adminer or reject requests containing `%00` in the query string. The maintainers say they did not test these workarounds.
3. Search access logs for requests with `db=...%00` and `sslkey` in the `username` field.
4. If you find such requests, treat the web server as compromised and rotate credentials it could read.

## Sources

- [Adminer security advisory: GHSA-ppcf-545x-q33p](https://github.com/vrana/adminer/security/advisories/GHSA-ppcf-545x-q33p)
- [Adminer 6.3.4 release notes](https://github.com/vrana/adminer/releases/tag/v6.3.4)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
