---
title: "Malicious Dagster Releases on PyPI Steal Credentials at Python Startup"
slug: "dagster-pypi-supply-chain-jan-2027"
date: 2027-01-02
type: news
category: news
tags: [dagster, pypi, python, supply-chain, malware, stealer, credentials]
excerpt: "An attacker published malicious versions of 16 Dagster packages to PyPI on 2 January 2027. Version 1.13.36 and version 0.29.36 of the affected packages steal credentials whenever Python starts. Rebuild with 1.13.35 or 0.29.35 and rotate credentials. No CVE was announced. Not in CISA KEV."
source: "Dagster"
sourceUrl: "https://github.com/dagster-io/dagster/security/advisories/GHSA-vhwq-q294-44mf"
draft: false
---

## Summary

Anyone who installed Dagster version `1.13.36` or an integration package version `0.29.36` should treat that machine's reachable credentials as stolen. Dagster says an attacker published malicious versions of 16 Dagster packages to PyPI on 2 January 2027 between 8:11 and 8:13 AM CST (14:11 to 14:13 UTC). The malicious code can run whenever Python starts, even if the program never uses Dagster. Status: **Weaponized**. No CVE was announced. Not in CISA KEV.

## What is confirmed and what is not

| Question | Status | Notes |
|---|---|---|
| Which packages are affected? | Confirmed by Dagster | Version 1.13.36 of `dagster`, `dagster-cloud`, `dagster-cloud-cli`, `dagster-pipes`, `dagster-webserver`, `dagster-shared`, `dagster-graphql` and `dagster-dg-cli`. Version 0.29.36 of `dagster-airlift`, `dagster-aws`, `dagster-databricks`, `dagster-dbt`, `dagster-dlt`, `dagster-duckdb`, `dagster-k8s` and `dagster-snowflake` |
| Are the releases still on PyPI? | Deleted | Dagster says they were yanked by 8:45 AM CST and deleted by 8:58 AM CST. Copies may remain in mirrors, caches and container images. Lock files that recorded a direct download URL may still install them |
| What does the code collect? | Confirmed by Dagster and reported by Amazon Inspector | Environment variables, cloud credentials, SSH keys, Git and GitHub credentials, Kubernetes and Docker credentials, package registry credentials and shell history |
| How did the attacker publish them? | Unknown | Dagster's advisory says its investigation is ongoing |
| Who carried out the attack? | Unknown | Neither source names a threat actor |
| How many machines are affected? | Unknown | No count was published |

## Exploitation status

- **Status:** Weaponized. Malicious packages were distributed through the official PyPI packages. Neither source gives a number of victims.
- **Execution:** reported by Amazon Inspector in OSV record MAL-2027-19. A non-standard `_dagster_runtime.pth` file loads the code at every Python interpreter start. Amazon Inspector says the code also queries cloud metadata services and sends collected data to a public topic on `ntfy[.]sh`.
- **Files:** check `site-packages` for `_dagster_runtime.pth` (SHA-256 `4968c488df59a7bf443eea88b76201d7a28a5209b7db439643ea914aac6ac1f1`) and `_dagster_runtime.py` (SHA-256 `8ba07a1bfe12c9e47cba6381a6379e8d000cd688ac2c6fb23b0ce6b5831ab9a5`).
- **Temporary file:** a hidden file in the system temporary folder named `.dgr_` followed by 12 letters and numbers indicates the code ran. Its absence does not prove the code did not run.
- **KEV:** not in CISA KEV catalog `2026.12.31`, checked 2 January 2027.
- **Confidence:** High. Dagster's advisory and Amazon Inspector's analysis agree on the affected dagster release and the credential theft.

## Operator actions

1. Do not run Python in an environment you suspect is affected. Starting the interpreter can trigger the code.
2. Search Python environments, lock files, container images, package mirrors and build logs from 8:11 AM CST on 2 January 2027 for the versions and files above.
3. Check network logs for unexpected connections to `ntfy[.]sh`. That service is legitimate, so a connection alone does not prove compromise.
4. If an affected version was installed, isolate the machine or stop the build system. Save logs first if possible. Uninstalling the package is not enough.
5. From a clean machine, revoke and replace every credential the machine or build system could reach. Review cloud, source control and package registry logs.
6. Remove the affected versions from lock files, mirrors and build caches. Rebuild environments and images from scratch using `1.13.35` or `0.29.35`.

Related: [Malicious PyPI package voidx-helper](/signals/pypi-voidx-helper-credential-stealing-package-jan-2027) is a separate credential-stealing package.

## Sources

- [Dagster security advisory GHSA-vhwq-q294-44mf](https://github.com/dagster-io/dagster/security/advisories/GHSA-vhwq-q294-44mf)
- [OSV MAL-2027-19: Amazon Inspector analysis](https://osv.dev/vulnerability/MAL-2027-19)
- [GitHub advisory GHSA-qhwm-8qx8-fm2p](https://github.com/advisories/GHSA-qhwm-8qx8-fm2p)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
