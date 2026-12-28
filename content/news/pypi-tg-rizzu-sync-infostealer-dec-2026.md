---
title: "Malicious PyPI Package tg-rizzu-sync Steals Files and Credentials During Installation"
slug: "pypi-tg-rizzu-sync-infostealer-dec-2026"
date: 2026-12-27
type: news
category: news
tags: [pypi, python, malware, stealer, supply-chain, credentials]
excerpt: "OpenSSF and GitHub report that PyPI package tg-rizzu-sync 0.1.0 steals files, environment variables and database contents during installation and sends them to Telegram. There is no fixed version; remove it and rotate exposed secrets."
source: "OpenSSF"
sourceUrl: "https://osv.dev/vulnerability/MAL-2026-22380"
draft: false
---

## Summary

Check Python environments and build logs for `tg-rizzu-sync`. OpenSSF published a malicious package record for version `0.1.0` at 14:05 CST on 27 December 2026, and GitHub published its advisory at 15:30 CST. The package runs automatically when its source distribution is installed.

## Vulnerability details

| Package | Malicious version | Fixed version |
|---------|-------------------|---------------|
| `tg-rizzu-sync` | `0.1.0` | None |

According to the OpenSSF record, the source distribution's `setup.py` replaces the normal install command. During installation it collects source files, configuration files and SQLite database contents. It also reads environment variables with names containing `TOKEN`, `KEY`, `SECRET`, `PASS`, `API`, `DB` or `BOT`, and searches files for Telegram bot tokens.

The package packs up to 1,500 files into an archive named `rizzu_full_data.zip` and uploads the collected data to a hardcoded Telegram bot. OpenSSF groups it under the campaign `2026-12-tg-hosting-utils`. GitHub rates the advisory critical and lists no numeric CVSS score.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Is the package malicious? | Reported by OpenSSF and GitHub | The OpenSSF record contains two separate reports, from Amazon Inspector and kam193. |
| How many people installed it? | Not reported | Neither advisory gives download or victim counts. |
| Who published it? | Not established | The advisories do not name a threat actor. |

## Exploitation status

- **Status:** Disclosed. The package is documented as malicious, but the advisories do not report confirmed victims.
- **Confidence:** Medium. GitHub's advisory reproduces the OpenSSF record.
- The package was not downloaded or run here.

## Operator actions

1. Search requirements files, lockfiles, virtual environments, container images and CI logs for `tg-rizzu-sync` and `tg_rizzu_sync`.
2. Isolate any host where version `0.1.0` was installed. Look for `rizzu_full_data.zip` and review outbound connections to the Telegram Bot API.
3. From a different machine, rotate credentials that were available to the installing user, including tokens and passwords in environment variables, configuration files and databases.
4. Remove the package and rebuild affected environments and images from reviewed dependencies.

## Sources

- [OSV: MAL-2026-22380, tg-rizzu-sync](https://osv.dev/vulnerability/MAL-2026-22380)
- [GitHub advisory: GHSA-9fg5-6w64-94mv](https://github.com/advisories/GHSA-9fg5-6w64-94mv)
- [OpenSSF malicious packages record](https://github.com/ossf/malicious-packages/blob/6f10d04fe615569de865e6d879ba7aaf0c0097ed/osv/malicious/pypi/tg-rizzu-sync/MAL-2026-22380.json)
