---
title: "Malicious cryptonia and kryptonia Packages on npm and PyPI Run Bundled Windows Executables"
slug: "npm-pypi-cryptonia-kryptonia-malicious-packages-jan-2027"
date: 2027-01-01
type: news
category: news
tags: [npm, pypi, nodejs, python, malware, supply-chain]
excerpt: "OpenSSF recorded malicious versions of cryptonia on npm and PyPI and kryptonia on npm. Importing any of them starts an unsigned Windows executable. Remove the packages; there is no fixed version. Weaponized. Not in CISA KEV."
source: "OpenSSF"
sourceUrl: "https://osv.dev/vulnerability/MAL-2027-6"
draft: false
---

## Summary

Check developer machines and build systems for **cryptonia** and **kryptonia**. The OpenSSF malicious packages database recorded three malicious package versions on 1 January 2027, across npm and PyPI. Each one starts a bundled executable as soon as it is imported. Status: **Weaponized**. Not in CISA KEV catalog `2026.12.31`, checked against the KEV JSON feed on 1 January 2027.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Which packages are affected? | Confirmed by OpenSSF | npm `cryptonia` 0.1.0 (MAL-2027-6), npm `kryptonia` 0.1.0 (MAL-2027-7), PyPI `cryptonia` 0.0.1 (MAL-2027-8) |
| When does the code run? | Confirmed by Amazon Inspector | Loading any of the three packages starts its bundled executable without a prompt |
| What does the executable do? | Partly confirmed | Amazon Inspector could not determine the full behavior of the npm binary. It assessed the PyPI binary as consistent with collecting host secrets and sending them through Telegram |
| Are the npm packages related? | Same files | Both npm advisories list the same SHA-256 for their bundled executable |
| How many people installed them? | Not known | The advisories give no download or victim counts |
| Who published them? | Not known | The advisories do not attribute the packages |

## Details

Both npm packages contain an unsigned, 2.5 MB Windows executable written in Go and provide no other functionality. The PyPI package contains a docstring claiming its executable runs only when explicitly requested, but Amazon Inspector found that importing the package runs it immediately. That executable references browser cookie data, usernames and passwords, `.env` file reading, and the Telegram Bot API.

The two npm advisories list this SHA-256 for the bundled executable:

```text
c6aec3f198f6c5f6e690e98bd4a4020f8b400410ab0819a9a10cb38aebdb8194
```

Confidence is **Medium**: Amazon Inspector's findings are the basis for all three OpenSSF records. The packages were not downloaded or run here.

A separate malicious PyPI package recorded the same day, [voidx-helper](/signals/pypi-voidx-helper-credential-stealing-package-jan-2027), runs during installation. No link between that package and these ones is reported.

## Operator actions

1. Search `package.json`, `package-lock.json`, other JavaScript lockfiles, Python requirements files and Python lockfiles for `cryptonia` and `kryptonia`. Check dependency caches and installed environments too.
2. Remove the packages and delete cached copies. There is no fixed version.
3. Isolate Windows hosts where the packages were imported. Look for unexpected `setup.exe` processes started by Node.js or Python.
4. On exposed hosts, rotate credentials and end browser sessions, including sessions saved in browser cookies. Rebuild the host or environment from a known clean state.

## Sources

- [OSV: MAL-2027-6, cryptonia on npm](https://osv.dev/vulnerability/MAL-2027-6)
- [OSV: MAL-2027-7, kryptonia on npm](https://osv.dev/vulnerability/MAL-2027-7)
- [OSV: MAL-2027-8, cryptonia on PyPI](https://osv.dev/vulnerability/MAL-2027-8)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
