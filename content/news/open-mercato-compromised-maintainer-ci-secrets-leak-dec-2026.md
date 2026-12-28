---
title: "Open Mercato Maintainer Account Used to Leak CI Secrets and Signing Keys"
slug: "open-mercato-compromised-maintainer-ci-secrets-leak-dec-2026"
date: 2026-12-27
type: news
category: news
tags: [open-mercato, cezar, supply-chain, credentials, npm, github-actions]
excerpt: "StepSecurity reports that a compromised Open Mercato maintainer account was used on 26 December 2026 to print 32 CI secrets, including npm publish tokens and code-signing material, into public job logs. Pause automatic updates and pin reviewed versions."
source: "StepSecurity"
sourceUrl: "https://www.stepsecurity.io/blog/open-mercato-ci-incident-maintainer-account-ci-secrets-npm"
draft: false
---

## Summary

On 26 December 2026, an attacker used an Open Mercato maintainer account with write access to open pull requests in six repositories. Each pull request added or changed a GitHub Actions workflow that printed CI secrets into the public job log, encoded so that GitHub's log masking would not hide them. The pull requests were closed and their branches deleted, but the logs remained. StepSecurity, which detected the activity, published its findings on 27 December 2026.

Open Mercato is an open source framework for building business applications. Cezar is its AI coding workspace, distributed as npm packages and a desktop app, and Loredesk is a related project. Status: **Actively Exploited** (Medium confidence, based on StepSecurity's report). No CVE has been assigned.

## What is confirmed and what is not

| Question | Status | Notes |
|-----|--------|-------|
| When did it happen? | Confirmed by StepSecurity | The pull requests were opened between 09:24 and 13:45 CST (15:24 to 19:45 UTC) on 26 December 2026. |
| What leaked? | Confirmed by StepSecurity | 32 non-empty CI secrets across four repositories, including npm publish tokens, the private key of the GitHub App that runs releases, Apple, SignPath and Tauri code-signing material, and Cloudflare and GitHub Container Registry tokens. A workflow in a fifth repository printed the SSH key of a deployment server. |
| Was AWS accessed? | Not through the observed attempts | StepSecurity verified 17 attempts to log in to AWS with GitHub OIDC tokens. AWS denied all of them. |
| Were packages published during the incident? | Confirmed | The attacker's pull request produced version `0.22.0-pr3162.8764` of `cezar-cli`, `cezar-run` and `@open-mercato/cezar`, tagged `pr-3162`. The npm registry lists all three as published on 26 December 2026. |
| Were malicious packages shipped? | Not observed | StepSecurity had not seen a malicious version as of 18:55 CST on 26 December 2026. The attacker's pull request changed only a workflow file, but StepSecurity did not audit the published files. |
| Have the credentials been rotated? | Not stated | StepSecurity advises waiting until the maintainers confirm containment and rotation. |

The workflows ran with repository secrets before anyone reviewed the pull requests, because the branches were inside the same repositories rather than forks.

## Operator actions

1. Check lockfiles for Open Mercato, Cezar and Loredesk packages:

```bash
grep -nHE '@open-mercato/|cezar-(cli|run)|loredesk' package-lock.json npm-shrinkwrap.json pnpm-lock.yaml yarn.lock 2>/dev/null
```

2. Pause automatic updates for `@open-mercato/*`, `cezar-cli`, `cezar-run` and `loredesk`. Stay on reviewed, pinned versions until the maintainers confirm the account is contained, the publishing credentials are rotated and releases from the incident period are reviewed.
3. Remove or avoid the `0.22.0-pr3162.8764` preview builds.
4. Hold updates to the Cezar desktop app, including installs through `open-mercato/homebrew-tap`, until the signing secrets and the release GitHub App key are confirmed rotated.
5. If you maintain a GitHub organization, review short-lived pull requests that changed workflow files. Move publishing and signing secrets into GitHub environments restricted to protected branches and tags, with an independent reviewer.

A valid package signature or provenance attestation shows where a package was built. The preview builds from the attacker's pull request also carried a valid provenance attestation.

## Sources

- [StepSecurity: Open Mercato CI Incident](https://www.stepsecurity.io/blog/open-mercato-ci-incident-maintainer-account-ci-secrets-npm)
- [npm registry metadata: cezar-cli](https://registry.npmjs.org/cezar-cli)
- [npm registry metadata: cezar-run](https://registry.npmjs.org/cezar-run)
