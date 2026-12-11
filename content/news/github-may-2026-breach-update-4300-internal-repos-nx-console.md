---
title: "GitHub Closes Out the May Breach: About 4,300 Internal Repos Copied via Malicious Nx Console 18.95.0"
slug: "github-may-2026-breach-update-4300-internal-repos-nx-console"
date: 2026-12-10
type: news
category: news
tags: [github, nx-console, vscode, supply-chain, breach, credentials, github-actions, ghes]
excerpt: "GitHub's 10 December report says an attacker used a GitHub CLI OAuth token stolen by the malicious Nx Console v18.95.0 extension on 18 May 2026 to copy about 4,300 internal repositories, up from 3,800. Some held limited customer contact details. GitHub found no evidence customer repos were accessed. No CVE, not in CISA KEV."
source: "GitHub"
sourceUrl: "https://blog.github.com/security/update-on-the-may-2026-github-security-incident/"
draft: false
---

## Summary

On **10 December 2026** GitHub published its closing report on the May 2026 incident. The attacker did not break into GitHub. A GitHub employee's VS Code auto-updated **Nx Console** (`nrwl.angular-console`) to the malicious **v18.95.0** on **18 May 2026**. GitHub says the extension took the employee's GitHub CLI OAuth token at about 15:21 UTC and sent it to attacker infrastructure.

With that token GitHub says the attacker pushed workflows to internal repos that printed their secrets, then deleted the runs. GitHub counts **11 internal repositories** used this way. Between 16:48 and 17:47 UTC the attacker downloaded 3,566 private internal repositories as archives. Cloning with bot credentials from the first workflows brought the total to **about 4,300**, revised up from about 3,800 in May.

No CVE is involved, so nothing applies to CISA KEV.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Entry point | Confirmed by GitHub | Nx Console v18.95.0, published to the VS Code Marketplace on 18 May as part of a wider supply-chain attack on the Nx ecosystem |
| Repos copied | GitHub: about 4,300 internal repos | Earlier estimate about 3,800 |
| Secrets exposed | GitHub: secrets available to workflows in 11 internal repos | Audit logs let GitHub identify exactly which, despite deleted run logs |
| Follow-on activity | GitHub: 19 and 20 May | Internal API and Slack queried with an automation token and Slack bot tokens. Canary tokens raised the alert |
| Customer repos, orgs, enterprises | No evidence of access, per GitHub | GitHub says no customer-hosted data was impacted |
| Customer information in the copied repos | Confirmed by GitHub | Limited operational and administrative data, sometimes names and business contact details. Affected enterprise customers were notified on 10 December |
| GHES update-package signing key | Rotated by GitHub in May | Guidance for GHES admins to rotate GPG public keys was published 26 May 2026 |
| Contained | GitHub: 23 May 2026 | Automated detection fired 16:45 UTC on 18 May, about 85 minutes after the token theft |
| Attribution | Not stated in GitHub's report | |

## Why it matters

The first stolen item was one developer token from one editor extension that updates itself. That was enough to run code in CI and pull thousands of private repos. If your developers run VS Code extensions with auto-update and a logged-in `gh` CLI, the same path exists on your machines.

## Operator actions

1. Check whether Nx Console **v18.95.0** was ever installed on any developer machine. If it was, follow the Nx advisory and rotate every credential that was available on that machine.
2. GHES admins: confirm you followed GitHub's 26 May 2026 guidance to rotate GPG public keys on your instance.
3. If your security contact got a notice from GitHub on 10 December, follow it. GitHub says no notice means its review found no customer-provided information tied to your organization.
4. Reduce the blast radius of a stolen CLI token: prefer short-lived, narrowly scoped tokens, review who can push workflow files, and alert on workflow-run deletions combined with bulk archive downloads, which is how GitHub's own detection caught this.

## Sources

- [GitHub: Update on the May 2026 GitHub security incident, 10 December 2026](https://blog.github.com/security/update-on-the-may-2026-github-security-incident/)
- [BleepingComputer: GitHub says hackers breached 4,300 internal repos in May incident, 11 December 2026](https://www.bleepingcomputer.com/news/security/github-says-hackers-breached-4-300-internal-repos-in-may-incident/)
