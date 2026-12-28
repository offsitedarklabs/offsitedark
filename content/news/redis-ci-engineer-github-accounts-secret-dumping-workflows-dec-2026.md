---
title: "Redis CI Compromise: Two Engineer GitHub Accounts Pushed Secret-Dumping Workflows, Package Signing Key in Reach"
slug: "redis-ci-engineer-github-accounts-secret-dumping-workflows-dec-2026"
date: 2026-12-16
type: news
category: news
tags: [redis, github-actions, ci-cd, supply-chain, credentials, breach]
excerpt: "On 14 December 2026 an attacker used two Redis engineers' GitHub accounts to push 26 secret-dumping workflows to nine Redis repositories in 15 minutes. Two targeted an unprotected environment that signs packages.redis.io APT indexes. No tampered release found. No CVE. Not in CISA KEV."
source: "StepSecurity"
sourceUrl: "https://www.stepsecurity.io/blog/redis-ci-account-compromise-timeline"
draft: false
---

## Summary

If you install Redis from **packages.redis.io**, or build on Redis modules from GitHub, watch for a signing-key change. On **14 December 2026, between 18:45 and 19:00 UTC**, an attacker used two Redis engineers' GitHub accounts against Redis's CI. One account pushed 27 commits to nine repositories: one probe, then 26 workflows that dump every secret the job can see. Aikido disclosed the incident on 16 December. StepSecurity rebuilt the timeline from GitHub's public records.

The serious part is in `redis/memtier_benchmark`. Its only environment, `Build`, had no branch rule and no reviewers, and its 8 December release log shows a job in it importing the private key that signs the packages.redis.io APT indexes. Both attacker workflows in that repo asked for that environment. Whether any secret actually left is not settled. How the attacker got into the two accounts is not public, and Redis had not made a statement at check time.

Status: confirmed incident, as reported by StepSecurity and Aikido. No CVE. Not in CISA KEV.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Were the accounts used? | Confirmed | 27 commits from the first account between 18:45:20 and 18:59:59 UTC; the second created and deleted a branch three times in `RedisLabs/terraform-provider-rediscloud` |
| Which repos? | Confirmed | RediSearch, ftsb, RedisJSON, jsonpath_rs, RedisTimeSeries, redis/docs, memtier_benchmark, redis-benchmarks-specification, vector-db-benchmark |
| Was the APT signing key stolen? | Unknown | It was reachable from the attacker's job. Copying it alone does not let an attacker serve a fake package; that also needs write access to the repository storage, per StepSecurity |
| Tampered releases? | None found | No new Docker image, APT or RPM index, crate, PyPI release or module tag since the attack, per StepSecurity (checked 16 December) |
| Other secrets exposed? | Likely | Public job logs showed an AWS upload key, two GitHub App private keys, a Redis Cloud API key and a PyPI token reachable outside any environment, per StepSecurity. Aikido advises treating the secrets as exposed |
| Link to other attacks? | Same template | The bex-co payloads on 15 December reuse the same job names and log markers. StepSecurity calls that a shared template, not proof of the same operator. See [bex-co/bex compromise](/signals/bex-co-bex-ci-secrets-public-actions-logs-dec-2026) |

## Operator actions

1. If you trust the packages.redis.io APT key (fingerprint `5431 8FA4 052D 1E61 A6B6 F7BB 5F43 49D6 BF53 AA0C`), watch for Redis to rotate it. Until Redis says whether it was exposed, pin package versions and checksums in automated builds or install from your own mirror.
2. Pin Redis container images by digest. StepSecurity notes that the official Redis 8.2 to 8.8 images clone RediSearch, RedisJSON and RedisTimeSeries by git tag, and those tags have no protection rule. All tags still pointed to pre-attack commits on 16 December.
3. For your own GitHub org: put signing keys and publish tokens in environments that limit branches and need a reviewer the committer cannot be. Self-review defeats the rule.
4. List workflow runs per workflow (`/actions/workflows/{id}/runs`), not just per repository. Gaps in run numbers show deleted runs.
5. Indicators from StepSecurity: branch `i27620-secret-audit-20261215`, workflow file `.github/workflows/i27620-secret-audit.yml`, log lines starting `I27620B_` or `I27620E_`, files named `i27620-secret-dump-*.txt`.

## Sources

- [StepSecurity: Redis CI compromise timeline](https://www.stepsecurity.io/blog/redis-ci-account-compromise-timeline)
- [Aikido: Redis GitHub accounts compromised](https://www.aikido.dev/blog/redis-github-accounts-compromised)
- [Redis: install Redis on Linux (APT key instructions)](https://redis.io/docs/latest/operate/oss_and_stack/install/archive/install-redis/install-redis-on-linux/)
- [The Hacker News: Two Redis engineers' GitHub accounts hijacked](https://thehackernews.com/2026/12/two-redis-engineers-github-accounts.html)
