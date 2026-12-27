---
title: "Malicious PyPI Package centaur-sdk-py Steals Kubernetes and CI Secrets"
slug: "pypi-centaur-sdk-py-kubernetes-ci-secrets-stealer-dec-2026"
date: 2026-12-27
type: news
category: news
tags: [pypi, python, kubernetes, malware, stealer, supply-chain, credentials]
excerpt: "The PyPI package centaur-sdk-py steals Kubernetes credentials, configuration files and environment secrets during installation and on import. Versions 0.0.2, 0.1.2, 0.2.1 and 1.0.2 are malicious, and there is no fixed version."
source: "GitHub Advisory Database"
sourceUrl: "https://github.com/advisories/GHSA-44jh-3wpw-4rhh"
draft: false
---

## Summary

Remove **centaur-sdk-py** from any environment where it was installed and rotate the credentials that environment could access. The OpenSSF malicious packages record was published at 00:17 CST on 27 December 2026, and GitHub published advisory **GHSA-44jh-3wpw-4rhh** at 03:30 CST the same day. OpenSSF classifies it as a dependency confusion package in the campaign `2026-12-centaur-sdk`.

## Vulnerability details

| Aspect | Detail |
|--------|--------|
| Advisories | GHSA-44jh-3wpw-4rhh, MAL-2026-22366 |
| Severity | Critical (GitHub) |
| Affected | PyPI `centaur-sdk-py` versions `0.0.2`, `0.1.2`, `0.2.1`, `1.0.2` |
| Fixed in | No fixed version |

According to the advisory, the package advertises itself as a lightweight SDK. It runs its collection routine when pip builds the source distribution during installation and again when the package is imported. It reads the Kubernetes service account token, CA certificate and namespace, kubeconfig files, application configuration and environment variables that look like credentials. It sends the collected data to hardcoded webhook.site endpoints.

## Exploitation status

- **Status:** Disclosed. The advisory describes the malicious behavior; it does not report a number of victims.
- **Confidence:** Medium. GitHub and OpenSSF publish the same advisory content.
- OFFSITE.DARK did not download or run the package.

## Operator actions

1. Search requirements files, lockfiles, virtual environments and container images for `centaur-sdk-py`. Run `pip show centaur-sdk-py` inside each relevant environment.
2. Remove the package and rebuild affected environments or images from reviewed dependencies.
3. Revoke and rotate Kubernetes service account tokens, kubeconfig credentials, and cloud or API keys that were available to the environment.
4. Review proxy and firewall logs for outbound requests to `webhook[.]site` from build systems and workloads.
5. Configure internal package indexes so that private package names cannot be resolved from public PyPI.

## Sources

- [GitHub advisory: GHSA-44jh-3wpw-4rhh](https://github.com/advisories/GHSA-44jh-3wpw-4rhh)
- [OSV: MAL-2026-22366](https://osv.dev/vulnerability/MAL-2026-22366)
