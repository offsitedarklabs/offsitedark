---
title: "Cacti 1.2.0 to 1.2.31 Behind nginx Without a File Check: Unauthenticated Admin Account Creation (GHSA-qpc4-4j9q-wc9g)"
slug: "cacti-nginx-php-fpm-auth-bypass-admin-account-dec-2026"
date: 2026-12-28
type: news
category: news
tags: [cacti, nginx, php-fpm, auth-bypass, poc, ghsa-qpc4-4j9q-wc9g]
excerpt: "A Cacti advisory published 27 December 2026 (CVSS 3.1 9.8, or 8.1 if the nginx condition counts as AC:H) lets an unauthenticated user create a permanent Cacti admin account when nginx passes requests to PHP-FPM without checking the PHP file exists. Versions 1.2.0 to 1.2.31 are affected and no fixed release exists. The advisory includes a reproducer. Not in CISA KEV."
source: "Cacti"
sourceUrl: "https://github.com/Cacti/cacti/security/advisories/GHSA-qpc4-4j9q-wc9g"
draft: false
---

## Summary

Cacti published **GHSA-qpc4-4j9q-wc9g** on 27 December 2026. On Cacti **1.2.0 through 1.2.31** (and the develop branch), when nginx hands requests to PHP-FPM without first checking that the requested PHP file exists, a user with no login can open admin pages and create a permanent administrator account. The advisory scores it **CVSS 3.1 9.8 Critical** (`CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H`, CWE-288), or 8.1 if you count the nginx condition as high attack complexity. No release fixes it yet; 1.2.31 is still the latest. No CVE ID was assigned at check time.

Status: **Weaponized**. The advisory itself contains a reproducer. No exploitation in the wild has been reported. Not in CISA KEV catalog `2026.12.23`, checked against the KEV JSON feed on 28 December 2026.

This is a different bug from the [4HTTP2ROOT zero-day](/signals/cacti-4http2root-unpatched-sqli-rce-zero-day) from November.

## Vulnerability details

| ID | Component and mechanism | Severity | Affected | Fixed in |
|----|-------------------------|----------|----------|----------|
| **GHSA-qpc4-4j9q-wc9g** | `include/auth.php` skips the login check for a few page names such as `logout.php`, and `get_current_page()` in `lib/functions.php` takes that name from `SCRIPT_NAME`, which can carry text from the URL path when nginx forwards without a file check | CVSS 3.1 **9.8** Critical (8.1 alternative) | Cacti 1.2.0 to 1.2.31, develop | **None yet** |

- Prerequisites: network access to the Cacti web interface, served by nginx plus PHP-FPM where the PHP location has no file-existence check. No account needed.
- Where the advisory found it: the packaged default server on Rocky Linux 9 (its php.conf; Fedora, CentOS Stream and Alma ship the same text), nginx's own published PHP example, and servers built from the Cacti nginx guide for Rocky 9/10 when the packaged default server stays active on the same web root.
- Setups that blocked it in the researcher's lab: nginx with a file check, PHP-FPM with `cgi.fix_pathinfo=0`, and the EPEL package 1.2.30-2.el9 with its own nginx file.
- Apache httpd setups are not named as affected in the advisory.
- The advisory says it was prepared with AI assistance. The researcher (musicurgy) tested on 1.2.31 in a private lab and did not test plugins or older releases. The report makes no claim of command execution.

## Exploitation status

- **Public PoC:** yes, a reproducer is in the advisory. It was not downloaded, run or validated here.
- **In the wild:** no reports found.
- **KEV:** not listed in catalog `2026.12.23` (checked 28 December 2026).
- **Confidence:** High. The advisory is published on the Cacti project's GitHub repository, and The Hacker News reported the same facts on 28 December 2026.

## Operator actions

1. Restrict who can reach the Cacti web interface until a fix ships.
2. List every nginx server block that can serve Cacti, including the default server, aliases and shared document roots. nginx sends requests that match no server name to the default server, so a forgotten default site can expose Cacti even when the named site is protected.
3. In every PHP location that can serve Cacti, add the file check the advisory gives: `if (!-f $document_root$fastcgi_script_name) { return 404; }`. Setting `cgi.fix_pathinfo=0` in PHP-FPM also blocked it in the lab.
4. Check for compromise: review the Cacti user list for administrator accounts you did not create, and look in nginx access logs for requests to Cacti PHP pages with extra path segments after the `.php` name.
5. Watch the advisory for a fixed release or patch.

## Sources

- [Cacti advisory GHSA-qpc4-4j9q-wc9g](https://github.com/Cacti/cacti/security/advisories/GHSA-qpc4-4j9q-wc9g)
- [The Hacker News: Critical Cacti flaw lets attackers create admin accounts without logging in](https://thehackernews.com/2026/12/critical-cacti-flaw-lets-attackers.html)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
