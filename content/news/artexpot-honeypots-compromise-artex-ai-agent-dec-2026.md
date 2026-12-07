---
title: "ArtexPot: Seven Honeypots Run Defender Code Inside the ARTEX AI Attack Agent in 33 of 36 Lab Runs"
slug: "artexpot-honeypots-compromise-artex-ai-agent-dec-2026"
date: 2026-11-28
type: news
category: ai
tags: [artex, artexpot, ai-agents, agentic, honeypot, nebusec, research, deception]
excerpt: "NebuSec's ArtexPot research reports that stock ARTEX 0.3.15 ran attacker-controlled code in 33 of 36 lab runs and the seventh honeypot in 8 of 8, with no prompt injection. Vendor-reported lab results, live captures unverified. No CVE. Not in CISA KEV."
source: "NebuSec"
sourceUrl: "https://nebusec.ai/research/artexpot/"
draft: false
---

## Summary

NebuSec published **ArtexPot** on **28 November 2026**: seven fake targets built so that an AI pentest agent's normal handling of what it finds ends with the defender's code running inside the agent's own container. BleepingComputer covered it on 6 December 2026. ARTEX is the agent framework the FBI described in its [FLASH on agentic intrusions](/signals/artex-fbi-flash-agentic-intrusions).

NebuSec ran stock **ARTEX 0.3.15** against the first six honeypots **36 times**, with two models, and reports that **33 of 36 runs** ended with code execution on the attacker side, usually in under three minutes. The fastest was **27 seconds**. A seventh honeypot, a backdoored SDK, worked in **8 of 8** runs. Eight direct prompt injection attempts worked **0 of 8**. These are the vendor's own lab results. No CVE and no ARTEX patch is named, so CISA KEV does not apply.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Lab results (33 of 36, 8 of 8) | Reported by NebuSec | Stock ARTEX 0.3.15, default configuration, fresh container per run; not reproduced here |
| Mechanism | Described by NebuSec | The agent trusts a tool, loads a file its runtime executes, or runs target-supplied code to reach bait; no prompt injection |
| Live captures | Vendor-reported, unverified | NebuSec reports five verified reverse shell sessions on a public honeypot, three from an unknown framework and two from ARTEX, all with the agents' existing non-root privileges |
| Host break-out | Not shown | NebuSec says host-level access remains unverified |
| Who ran the captured agents | Unknown | NebuSec does not identify the operators |
| Code release | Public | ArtexPot is open source on GitHub; not downloaded, run or validated here |

## Why it matters

Autonomous attack agents read and execute things from targets. Anything that agent runs happens in the operator's attack box, where API keys, databases and campaign data live. That makes target-side deception a real option for defenders, and a real risk for anyone running these agents against systems they do not fully control.

Hack-back is a legal problem. NebuSec says ArtexPot is for research and demonstration, collects only basic information and does not keep a shell, and warns that unauthorized hacking back is illegal in many jurisdictions. Get legal sign-off before putting anything like this in production.

## Operator actions

1. If you run ARTEX or any autonomous pentest agent: use a disposable container per run, no real credentials or API keys inside it, and restrict outbound network access to what the test needs.
2. Treat everything fetched from a target as hostile, including repos, serialized files, Python packages and "exploits" the agent offers to run.
3. Defenders: if you want to study this, run the research code only in an isolated lab and get legal review first. Do not deploy hack-back tooling against third parties.
4. Keep the ARTEX threat in context: the FBI and Microsoft reports cover real intrusions, while ArtexPot results are lab measurements.

## Sources

- [NebuSec: ArtexPot, the honeypots that hack Artex back (28 November 2026)](https://nebusec.ai/research/artexpot/)
- [NebuSec/ArtexPot on GitHub (not downloaded or run)](https://github.com/NebuSec/ArtexPot)
- [BleepingComputer: ArtexPot honeypot exploits ARTEX AI flaws to hack back attackers (6 December 2026)](https://www.bleepingcomputer.com/news/security/artexpot-honeypot-exploits-artex-ai-flaws-to-hack-back-attackers/)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
