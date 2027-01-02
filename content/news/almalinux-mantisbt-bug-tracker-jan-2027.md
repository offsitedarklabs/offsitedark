---
title: "AlmaLinux Bug Tracker Compromised Through Unpatched MantisBT Flaw"
slug: "almalinux-mantisbt-bug-tracker-jan-2027"
date: 2027-01-01
type: news
category: news
tags: [almalinux, mantisbt, bug-tracker, breach, zero-day, credentials]
excerpt: "AlmaLinux says attackers compromised its public bug tracker through a MantisBT flaw that it believes was previously unreported. AlmaLinux limits the impact to the bug tracker and reset passwords for users who had signed in to it. No fix is announced. Actively Exploited. Not in CISA KEV."
source: "AlmaLinux"
sourceUrl: "https://status.almalinux.org/incidents/3e179f55-579c-4ff1-88aa-f2ade2ab038d"
draft: false
---

## Summary

People who signed in to AlmaLinux's public bug tracker need to reset their AlmaLinux password. AlmaLinux reported on 1 January 2027 that attackers compromised `bugs.almalinux.org` through a flaw in MantisBT. AlmaLinux privately disclosed the flaw to the MantisBT team and believes it had not been reported before, so it could not have been patched. Status: **Actively Exploited**. No CVE was announced. Not in CISA KEV.

## What is confirmed and what is not

| Question | Status | Notes |
|---|---|---|
| How was the compromise found? | Reported by AlmaLinux | Anthropic contacted AlmaLinux Security and shared evidence, including details of a systematic attempt to compromise more systems from that server |
| Did the attackers move further? | No evidence found by AlmaLinux | After reviewing the build system, git server, accounts system and related systems, AlmaLinux still limits the access and impact to `bugs.almalinux.org` |
| Were user accounts compromised? | No indication | AlmaLinux saw no indication that any user account on the bug tracker server was compromised |
| Were passwords reset? | Confirmed by AlmaLinux | AlmaLinux randomized the `accounts.almalinux.org` password for every account that had logged in to the bug tracker and emailed affected users |
| Was tracker data viewed or copied? | Unknown | AlmaLinux does not say |
| Which MantisBT versions are affected? | Unknown | No versions or CVE ID were given. AlmaLinux will not describe the attack until a patch is released |

## Exploitation status

- **Status:** Actively Exploited. AlmaLinux confirms the compromise and the attempted lateral movement.
- **Fix:** no fix is announced. AlmaLinux will keep the bug tracker offline until it rebuilds the system.
- **Other systems:** `git.almalinux.org` was cleared and is back online. `build.almalinux.org` was cleared but remains offline while AlmaLinux patches known attack vectors. `openqa.almalinux.org` also appears clear and remains offline until the following week.
- **KEV:** not in CISA KEV catalog `2026.12.31`, checked 2 January 2027.
- **Confidence:** Medium. One primary source, AlmaLinux's incident page.

## Operator actions

1. If you signed in to `bugs.almalinux.org`, reset your password at `accounts.almalinux.org`. Go to the site directly rather than through an unexpected message.
2. If you reused that password elsewhere, change it there too.
3. MantisBT operators: restrict access to your tracker to trusted users or networks where possible, review web and application logs for unexpected activity, and watch for a MantisBT security release. This is a precaution; AlmaLinux has not said which configurations are affected.
4. To report an AlmaLinux bug while the tracker is offline, use the development channel on `chat.almalinux.org`.

## Sources

- [AlmaLinux Status: systems offline for investigation](https://status.almalinux.org/incidents/3e179f55-579c-4ff1-88aa-f2ade2ab038d)
- [MantisBT security advisories](https://github.com/mantisbt/mantisbt/security/advisories)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
