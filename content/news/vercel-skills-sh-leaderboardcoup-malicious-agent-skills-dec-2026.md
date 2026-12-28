---
title: "LeaderboardCoup: Over 8,000 Malicious AI Agent Skills Flood Vercel skills.sh to Drop Windows Infostealer"
slug: "vercel-skills-sh-leaderboardcoup-malicious-agent-skills-dec-2026"
date: 2026-12-21
type: news
category: ai
tags: [vercel, skills-sh, agents, supply-chain, stealer, malware, windows]
excerpt: "Vercel and JFrog disclosed LeaderboardCoup, an active campaign that pushed 8,000+ malicious AI agent skills to the top of skills.sh Hot and Trending lists under legitimate skill names. On Windows it drops the dxgibudget.exe infostealer; newer builds from 21 December also beacon host metadata from Linux and macOS. No CVE assigned; not in CISA KEV."
source: "Vercel"
sourceUrl: "https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh"
draft: false
---

## Summary

If you or your developers installed AI coding agent skills from **skills.sh** recently, check your shell history and agent skill directories right now. On 21 December 2026, **Vercel** and **JFrog Security Research** disclosed an active supply-chain campaign (**LeaderboardCoup**) that flooded the skills.sh Hot and Trending leaderboards with more than **8,000 malicious agent skills** (about 10,000 in total across waves) using the exact names of popular legitimate skills such as `vercel-react-best-practices`, `security-audit`, `mcp-builder`, and `angular`. Because coding agents execute instructions directly from skill Markdown files, installing and running a fake copy executes a loader that drops a Windows infostealer (`dxgibudget.exe`) targeting browser passwords, session cookies, and wallet data. Status: **Actively Exploited**.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| How did the malicious skills reach the top of skills.sh? | Confirmed | JFrog found 3,778 fake skills across 33 free `surge.sh` sites with artificially inflated install counts (~101M total, 216,379 on the top skill alone), followed by fresh GitHub repos ending in `-kit` and free tunnel hosts. |
| Is the campaign still active on 22 December? | Confirmed | JFrog Update #2 (22 Dec 2026, 17:10 UTC) logged new waves on GitHub (`buruviqis88/agent-skills-kit`, ~460 skills, taken down same day), 16 `trycloudflare[.]com` tunnels (464 skills), and `loca[.]lt`, `lhr[.]life`, and `pinggy[.]net` hosts. `relay-sync-oxc[.]surge[.]sh` and `next-sdk[.]surge[.]sh` were still live at check time. |
| Does it affect macOS and Linux? | Confirmed (changed 21 Dec) | Earlier builds exited on macOS/Linux without a mounted Windows drive. JFrog confirmed that builds from ~11:57 UTC on 21 December now beacon hostname, username, OS, CPU architecture, Node.js version, timezone, CPU count, and RAM to the operator's relay and overwrite their own helper file to hide execution. |
| Did skills.sh security audits catch them? | Confirmed gap | Vercel stated that malicious skills with one or more security audits were often not flagged as malicious. |
| Total confirmed developer victims | Unconfirmed | Neither Vercel nor JFrog has published a verified victim count. |

## Exploitation status

- **In the wild:** Active and ongoing as of 22 December 2026 (17:10 UTC). Vercel removed `surge.sh` sources from leaderboards and search and blocked them from future indexing, and added an unscanned warning banner, but removing a listing does not remove installed skills from local machines.
- **KEV:** No CVE assigned; not in CISA KEV.
- **Confidence:** High (corroborated by Vercel Security Bulletin and JFrog Security Research).

## Operator actions

1. Audit shell history and coding-agent skill directories for any skill installed from `surge.sh`, newly created GitHub repos ending in `-kit`, or free tunnel domains (`trycloudflare[.]com`, `loca[.]lt`, `lhr[.]life`, `pinggy[.]net`). Match full hostnames and repo owners against JFrog's published IOC list; a skill name alone does not confirm compromise.
2. Remove matching skills from all agent skill folders immediately.
3. On Windows (or Linux/WSL with a mounted Windows drive) where a malicious skill was invoked, treat the machine as compromised: isolate it, and from a clean device change browser-saved passwords, revoke active web sessions, and rotate API keys, tokens, and crypto wallets accessible from that host.
4. On macOS or Linux without a mounted Windows drive, remove the skill and check outbound logs for beacons to `relay-sync-oxc[.]surge[.]sh`, `next-sdk[.]surge[.]sh`, or tunnel domains if installed after 11:57 UTC on 21 December.

## Sources

- [Vercel Security Bulletin: Malicious agent skills listed on skills.sh](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh)
- [JFrog Security Research: LeaderboardCoup on skills.sh (updated 22 Dec 2026)](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)
