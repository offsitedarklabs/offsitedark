---
title: "Julia CI Secrets Stolen Again: AWS Keys, PyPI Tokens and an R2 Key After a Reused Sealing Key Leaked"
slug: "julia-ci-secrets-compromise-aws-pypi-tokens-dec-2026"
date: 2026-12-16
type: news
category: news
tags: [julia, ci-cd, supply-chain, credentials, aws, pypi, breach]
excerpt: "Julia's maintainers disclosed on 16 December 2026 that an attacker obtained live CI secrets: four AWS access keys, two PyPI tokens, an SSH deploy key and a Cloudflare R2 key. A sealing key leaked in May had been reused. No tampered artifacts found. Old Julia builds may fail OS signature checks after key revocation. No CVE. Not in CISA KEV."
source: "Julia"
sourceUrl: "https://discourse.julialang.org/t/security-advisory-no-user-action-required-wide-scale-compromise-of-ci-secrets/143871"
draft: false
---

## Summary

The Julia project posted a security advisory on **16 December 2026 (02:15 UTC)** about "a wide-scale compromise of CI secrets" by what it calls "an AI-assisted malicious threat actor." The trigger was a report from turbopuffer's security team that an IAM user from Julia's AWS account had tried to access their systems. That user was only used for testing CI scripts, and its repository held an accidentally committed copy of the key that seals its CI secrets.

While scanning for more leaks, the team found a bigger problem. The sealing key for Julia's base CI, the one compromised in May, had also been reused for ecosystem-wide secrets and leaked in the output of the SciML benchmarks repository. The team says it had been "under the mistaken impression that these keys were separate."

The maintainers say the access is mitigated and they do not believe users need to act. They cannot rule out that package server access logs were copied.

Status: confirmed incident, from the project's own advisory. No CVE. Not in CISA KEV.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Which live secrets were taken? | Confirmed | 4 AWS IAM access keys, 2 PyPI publishing tokens, 1 SSH deploy key, 1 Cloudflare R2 access key, the package server HLL key. All revoked |
| Were the AWS keys used? | Attempted | 154 to 205 API calls per key, mostly data collection or AWS Bedrock inference. Nearly all failed on narrow IAM scopes |
| Were the PyPI tokens used? | No | Live tokens for `enzyme-ad` and `enzyme-jax`. Logs show no use |
| Was the deploy key used? | Yes | Branches with GitHub Actions scripts in SciMLBenchmarksOutput and privilege escalation attempts. The repo's Codecov upload token was taken |
| Were package server artifacts changed? | Not found | The R2 key could in theory overwrite artifacts. A comparison with the upstream S3 store found no differences. Logs cannot show whether it was tried |
| Were package server logs stolen? | Unknown | One S3 key could read raw logs (request IPs and stats, last 30 days). Logging is not enough to tell |
| Who is behind it? | Not named | Rotating IPs from what appear to be compromised home routers. Scripts match an earlier, failed AI-assisted campaign against Julia's hosted CI |

## Operator actions

1. The project revoked a GPG key and asked Apple to revoke a code signing certificate carried over from base CI. Older Julia binaries may fail signature checks or be blocked by the OS. Move to a current supported release and use the new key in Julia's [download verification instructions](https://julialang.org/downloads/manual-downloads/).
2. If you consume `enzyme-ad` or `enzyme-jax` from PyPI, there is no sign of a malicious release, but pin versions and hashes as usual.
3. For your own CI: a sealing or encryption key that was ever exposed must be treated as burned everywhere it is used. Inventory reuse before you decide a rotation is complete.
4. Scope cloud keys used by CI to the one bucket or action they need. That is what stopped most of the AWS calls here.
5. Related: [Redis CI compromise](/signals/redis-ci-engineer-github-accounts-secret-dumping-workflows-dec-2026) and [bex-co/bex compromise](/signals/bex-co-bex-ci-secrets-public-actions-logs-dec-2026), the same week.

## Sources

- [Julia security advisory: wide-scale compromise of CI secrets](https://discourse.julialang.org/t/security-advisory-no-user-action-required-wide-scale-compromise-of-ci-secrets/143871)
- [Julia PSA from June 2026: all CI services temporarily halted](https://discourse.julialang.org/t/psa-all-ci-services-temporarily-halted/137559)
- [Julia manual downloads and verification](https://julialang.org/downloads/manual-downloads/)
- [The Hacker News: Hackers breach Julia programming language CI systems](https://thehackernews.com/2026/12/hackers-breach-julia-programming.html)
