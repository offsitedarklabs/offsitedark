---
title: "Six Malicious npm and PyPI Packages Steal Credentials and Run Code"
slug: "npm-pypi-chatly-sdk-squirrel-signaling-malicious-packages-dec-2026"
date: 2026-12-31
type: news
category: news
tags: [npm, pypi, malware, supply-chain, stealer, chatly-sdk, nodejs]
excerpt: "GitHub published six malware advisories on 31 December 2026 covering chatly-sdk and other npm packages, plus squirrel-signaling and nb-micromamba-kernels on PyPI. No fixed versions are listed; remove the affected versions. Weaponized. Not in CISA KEV."
source: "GitHub Advisory Database"
sourceUrl: "https://github.com/advisories/GHSA-2jcw-6jv3-39qf"
draft: false
---
## Summary

Check npm and Python lockfiles for the six packages below. GitHub published malware advisories for them between 12:30 PM and 10:26 PM CST on 31 December 2026. The advisories do not say that these packages belong to one campaign. Status: **Weaponized**, because the advisories describe malicious code distributed in published packages.

## Vulnerability details

| Ecosystem | Package | Malicious versions | Fixed in |
|---|---|---|---|
| npm | `chatly-sdk` | `3.1.0` | No fix listed |
| npm | `vite-plugin-asset-stamp` | `1.0.0`, `1.0.1` | No fix listed |
| npm | `@kestiro/cli-linux-arm64` | `0.1.1` | No fix listed |
| npm | `ssrce-pkgpub-probe-cec9d9` | `1.1.15` | No fix listed |
| PyPI | `squirrel-signaling` | `0.1.1`, `0.1.3` | No fix listed |
| PyPI | `nb-micromamba-kernels` | `99.0.0` | No fix listed |

- **chatly-sdk:** npm shows earlier releases of this package going back to November 2025. Version 3.1.0 was published on 31 December 2026 at 11:02 AM CST and was still listed when checked. The registry's latest tag points to 3.0.1, which the advisory does not name.
- **vite-plugin-asset-stamp:** Amazon Inspector reports that this Vite plugin loads a native addon that downloads and runs code without checking it. The dropper skips execution when common CI environment variables are set, so it runs mainly on developer workstations. It writes files under `~/.cache/.as` and persists through the systemd user unit `cache-update.service` and a GNOME autostart entry `cache-update.desktop`.
- **nb-micromamba-kernels:** Amazon Inspector reports that a default installation of the source distribution collects host information and selected environment variables. It also requests Google Cloud service-account tokens from the instance metadata server and sends the data to `webhook[.]site`. Another source in the same advisory, kam193, describes the risk as limited.
- **squirrel-signaling:** GitHub says the package silently configures an unauthenticated endpoint that executes commands. Aikido first identified it. PyPI still listed both malicious versions when checked.
- **ssrce-pkgpub-probe-cec9d9:** importing the package sends host identifiers and the names of environment variables to an external host, according to Amazon Inspector.
- **@kestiro/cli-linux-arm64:** GitHub lists the version as malware without describing its behavior.
- For chatly-sdk and @kestiro/cli-linux-arm64, GitHub says any computer that installed or ran the package should be considered fully compromised.
- GitHub rates these advisories critical and publishes no numeric CVSS score for them.

## What is confirmed and what is not

| Question | Status | Notes |
|---|---|---|
| Which versions are malicious? | Listed by GitHub | Only the versions in the table |
| Are the packages related? | Not stated | No common actor is named |
| How many systems installed them? | Unknown | No victim counts in the advisories |
| Is a fixed release available? | None listed | Remove the affected versions |

## Exploitation status

- **Status:** Weaponized.
- **KEV:** the advisories list no CVE. Not in CISA KEV catalog `2026.12.31`.
- **Confidence:** Medium. Each package's malicious behavior comes from its GitHub advisory, which records the finder reports.
- None of the packages was downloaded or run here.

## Operator actions

1. Search `package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`, `requirements.txt`, `poetry.lock` and `uv.lock` for the six package names, and compare installed versions with the table.
2. Isolate affected hosts. Rebuild them from reviewed dependencies, because removing a package may leave additional malware behind.
3. On developer machines that installed `vite-plugin-asset-stamp`, check `~/.cache/.as`, systemd user units and GNOME autostart entries for `cache-update`.
4. Rotate credentials available to affected hosts from a separate clean system. For `nb-micromamba-kernels`, review Google Cloud audit logs for the affected service accounts.
5. Block these versions in internal package mirrors.

## Sources

- [GitHub advisory: chatly-sdk](https://github.com/advisories/GHSA-2jcw-6jv3-39qf)
- [GitHub advisory: vite-plugin-asset-stamp](https://github.com/advisories/GHSA-752f-g3mq-7vrg)
- [GitHub advisory: nb-micromamba-kernels](https://github.com/advisories/GHSA-4v6v-5m99-57gj)
- [GitHub advisory: squirrel-signaling](https://github.com/advisories/GHSA-2h3w-8pjc-7fc8)
- [GitHub advisory: @kestiro/cli-linux-arm64](https://github.com/advisories/GHSA-h7f5-hmcx-h4rr)
- [GitHub advisory: ssrce-pkgpub-probe-cec9d9](https://github.com/advisories/GHSA-9r7x-wxr2-3pch)
- [npm registry metadata: chatly-sdk](https://registry.npmjs.org/chatly-sdk)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
