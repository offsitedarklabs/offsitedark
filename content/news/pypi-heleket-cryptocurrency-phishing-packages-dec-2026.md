---
title: "Nine Malicious PyPI Packages Direct Users to a Fake Cryptocurrency Service"
slug: "pypi-heleket-cryptocurrency-phishing-packages-dec-2026"
date: 2026-12-27
type: news
category: news
tags: [pypi, python, malware, supply-chain, phishing]
excerpt: "OpenSSF and GitHub list nine malicious PyPI packages in the 2026-12-heleket-alternative campaign, which directs users to a fake cryptocurrency service. There are no fixed versions; remove the listed packages."
source: "OpenSSF"
sourceUrl: "https://osv.dev/vulnerability/MAL-2026-22367"
draft: false
---

## Summary

Search Python environments for nine malicious PyPI packages that OpenSSF groups under the campaign `2026-12-heleket-alternative`. OpenSSF says the packages are used to phish users to a fake cryptocurrency service. The first OpenSSF record was published at 05:30 CST on 27 December 2026, and GitHub published its advisories at 06:30 CST.

## Vulnerability details

| Package | Malicious versions | OpenSSF record |
|---------|--------------------|----------------|
| `heleket-alternative` | `1.0.0` | [MAL-2026-22367](https://osv.dev/vulnerability/MAL-2026-22367) |
| `heleket-down` | `1.0.0` | [MAL-2026-22368](https://osv.dev/vulnerability/MAL-2026-22368) |
| `heleket-fixtures` | `1.0.0`, `1.0.1`, `1.1.0`, `1.1.1`, `1.1.2` | [MAL-2026-22369](https://osv.dev/vulnerability/MAL-2026-22369) |
| `heleket-invoice-creation` | `1.0.0`, `1.0.1`, `1.0.2`, `1.0.3`, `1.1.0`, `1.1.1`, `1.1.2` | [MAL-2026-22370](https://osv.dev/vulnerability/MAL-2026-22370) |
| `heleket-off` | `1.0.0` | [MAL-2026-22371](https://osv.dev/vulnerability/MAL-2026-22371) |
| `heleket-payment-statuses` | `1.0.0`, `1.0.1`, `1.1.0`, `1.1.1`, `1.1.2` | [MAL-2026-22372](https://osv.dev/vulnerability/MAL-2026-22372) |
| `heleket-sanctions` | `1.0.0` | [MAL-2026-22373](https://osv.dev/vulnerability/MAL-2026-22373) |
| `legacy-heleket-gateway` | `1.0.0`, `1.0.1`, `1.1.0`, `1.1.1`, `1.1.2` | [MAL-2026-22374](https://osv.dev/vulnerability/MAL-2026-22374) |
| `usdt-invoice-no-kyc` | `1.0.1`, `1.1.0`, `1.2.0`, `1.2.1`, `1.3.0`, `1.3.1`, `1.3.2` | [MAL-2026-22375](https://osv.dev/vulnerability/MAL-2026-22375) |

GitHub rates the advisories critical. None of the advisories lists a fixed version. OpenSSF credits w0rmsign with first identifying the packages.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Are the packages malicious? | Reported by OpenSSF and GitHub | Both describe the same nine packages as cryptocurrency phishing. |
| How many people installed them? | Not reported | The advisories give no download or victim counts. |
| Who published them? | Not established | The advisories do not attribute the campaign to a named threat actor. |

## Exploitation status

- **Status:** Disclosed. The packages are documented as malicious, but the advisories do not report confirmed victims.
- **Confidence:** Medium. GitHub's advisories reproduce the OpenSSF records, so they are not independent investigations.
- None of the packages was downloaded or run here.

## Operator actions

1. Search requirements files, lockfiles, virtual environments and container images for the nine package names above.
2. Remove any matches and rebuild the affected environment from reviewed dependencies.
3. Ask users who installed these packages whether they entered wallet details, credentials or payments into a cryptocurrency service linked from them. If they did, secure the affected accounts and wallets.
4. Review proxy and DNS logs for `heleket-invoice-archive[.]net`, a domain listed as an indicator in the OpenSSF record for `heleket-down`.

## Sources

- [OSV: MAL-2026-22367, heleket-alternative](https://osv.dev/vulnerability/MAL-2026-22367)
- [OSV: MAL-2026-22368, heleket-down](https://osv.dev/vulnerability/MAL-2026-22368)
- [GitHub advisory: GHSA-72m5-78pp-8cq3](https://github.com/advisories/GHSA-72m5-78pp-8cq3)
- [OpenSSF malicious packages pull request 2018](https://github.com/ossf/malicious-packages/pull/2018)
