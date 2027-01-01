---
title: "Malicious PyPI Package voidx-helper Steals Tokens and Source Files During Installation"
slug: "pypi-voidx-helper-credential-stealing-package-jan-2027"
date: 2027-01-01
type: news
category: news
tags: [pypi, python, malware, stealer, supply-chain, credentials]
excerpt: "OpenSSF recorded voidx-helper 1.0.0 on PyPI as malicious. Installing it from source collects process environment data, tokens and Python files and sends them through Telegram. Remove it and rotate exposed credentials. Weaponized. Not in CISA KEV."
source: "OpenSSF"
sourceUrl: "https://osv.dev/vulnerability/MAL-2027-9"
draft: false
---

## Summary

Remove **voidx-helper** `1.0.0` from any Python environment that has it and rotate credentials that were available when it was installed. OpenSSF published advisory MAL-2027-9 on 1 January 2027 at 10:23 AM CST. The package steals data during installation from its source distribution. Status: **Weaponized**. Not in CISA KEV catalog `2026.12.31`, checked against the KEV JSON feed on 1 January 2027.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Which version is affected? | Confirmed by OpenSSF | PyPI `voidx-helper` 1.0.0 |
| When does it run? | Confirmed by Amazon Inspector and a second reporter | During a default pip installation of the source distribution |
| What does it collect? | Reported by Amazon Inspector | Host identifiers, environment variables and command lines of other processes, tokens, and Python source files |
| Where is the data sent? | Reported by Amazon Inspector | Through the Telegram Bot API to a fixed collector |
| How many installations occurred? | Not known | The advisory gives no counts |

## Details

Amazon Inspector reports that the package reads other processes' environment data and searches it, along with files on the host, for sensitive information. It writes collected data to `/tmp/void_env.txt` and bundles Python source files into `/tmp/void_all_python.zip` before uploading both. It looks in directories including `/app`, `/root`, `/home`, `/opt` and `/var/lib/panel`.

Amazon Inspector says the code runs when the source distribution is built on Linux, macOS and Windows. OpenSSF classifies the package as an infostealer and associates it with the campaign label `2026-12-ishanx-helper`.

Confidence is **High**: Amazon Inspector and a second reporter, kam193, independently describe the malicious behavior in the OpenSSF record. The package itself was not downloaded or run here.

Separate malicious packages recorded the same day are covered in [cryptonia and kryptonia](/signals/npm-pypi-cryptonia-kryptonia-malicious-packages-jan-2027).

## Operator actions

1. Search Python requirements files, lockfiles, virtual environments, package caches and CI logs for `voidx-helper`.
2. Remove the package and its cached source distributions. No fixed version exists.
3. Preserve evidence, then check affected hosts for `/tmp/void_env.txt` and `/tmp/void_all_python.zip`, and review logs for unexpected connections to `api.telegram.org` during builds.
4. Rotate every credential that the affected host or other processes on it could access, including CI secrets and cloud credentials.
5. Rebuild affected environments from a known clean dependency list.

## Sources

- [OSV: MAL-2027-9, voidx-helper on PyPI](https://osv.dev/vulnerability/MAL-2027-9)
- [OpenSSF malicious packages record](https://github.com/ossf/malicious-packages/blob/main/osv/malicious/pypi/voidx-helper/MAL-2027-9.json)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
