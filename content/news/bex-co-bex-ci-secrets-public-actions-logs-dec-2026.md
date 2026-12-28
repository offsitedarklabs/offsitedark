---
title: "bex-co/bex Compromise: Malicious Commits Dumped CI Secrets Into Public GitHub Actions Logs"
slug: "bex-co-bex-ci-secrets-public-actions-logs-dec-2026"
date: 2026-12-15
type: news
category: news
tags: [bex, github-actions, ci-cd, supply-chain, credentials, kubernetes]
excerpt: "On 15 December 2026 an attacker pushed commits directly to main in bex-co/bex under the maintainer's identity and edited CI scripts that run with production credentials. Secrets went to 109.238.87[.]4 and, later, into the repository's public Actions logs after the log redactor was patched. No package was involved. No CVE. Not in CISA KEV."
source: "StepSecurity"
sourceUrl: "https://www.stepsecurity.io/blog/bex-co-bex-compromise"
draft: false
---

## Summary

**bex-co/bex**, an open source self-hosted deployment platform with about 2,000 GitHub stars, had malicious commits pushed straight to its `main` branch on **15 December 2026**. StepSecurity and Socket both analyzed the attack. The target was not a package. The attacker edited shell scripts that the project's own GitHub Actions workflows already run with production credentials, and used the public build logs as an exfiltration channel.

The commits were authored as the maintainer and pushed by the GitHub account `puncsky`, the primary maintainer. StepSecurity says this shows which credential was used, not who held it. None of the commits were signed.

## Attack stages

StepSecurity describes three stages over about two and a half hours (UTC):

1. **Network exfiltration.** A hook named "i126 temporary diagnostic hook" serialized the runner environment and the production kubeconfig, compressed and Base64-encoded them, and POSTed them to `109.238.87[.]4:46001`.
2. **Public logs.** The second stage made no network connection. It printed encoded secrets into the repository's public Actions logs and patched the project's own log redactor so they got through.
3. **GitHub App.** The third stage used the organization's GitHub App (`bex-co[bot]`) to push dedicated secret-dumping workflows on short-lived branches.

Socket adds that at 09:26 UTC the operator first committed a harmless text file to test whether a push-time gate added that morning would stop it. That gate is a client-side pre-push hook, not an access control. Socket saw seven commits in a 47-minute sequence. StepSecurity said the second-stage code was still on `main` at the time of writing.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Malicious commits on main | Confirmed by StepSecurity and Socket | Direct pushes, unsigned |
| CI secrets exposed | Confirmed by both | Environment, kubeconfig, public logs |
| Maintainer account used | Confirmed by both | Who held the credential is not established |
| Package or release artifact affected | No, per StepSecurity | Target was CI secrets |

## Operator actions

1. If you run bex from this repository, rotate production credentials and kubeconfigs used by its workflows, and review cluster audit logs.
2. For any public repository: treat Actions logs as public. Check that log masking still works and that workflows do not print secrets.
3. Require signed commits and pull request review on protected branches, and enforce branch protection for admins and maintainers.
4. Review direct pushes to default branches and short-lived branches created by GitHub Apps.
5. Block or alert on `109.238.87[.]4`.

Related: the [Redis CI compromise](/signals/redis-ci-engineer-github-accounts-secret-dumping-workflows-dec-2026) a day earlier used payloads with the same job names and log markers, per StepSecurity. That is a shared template, not proof of the same operator.

## Sources

- [StepSecurity: bex-co/bex Compromised, CI Secrets Exfiltrated Through Public GitHub Actions Logs (15 December 2026)](https://www.stepsecurity.io/blog/bex-co-bex-compromise)
- [Socket: Bex Supply Chain Attack Exfiltrates Cloud and Kubernetes Credentials Through Public GitHub Actions Logs (15 December 2026)](https://socket.dev/blog/bex-compromise)
