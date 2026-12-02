---
title: "AI Agent Fail-Open Cluster: OpenHands, letta-code, Neovate, Plandex, Kode-CLI, MassGen, PentAGI, GoClaw, PicoClaw, Pentest-Swarm"
slug: "ai-agent-fail-open-cluster-nov-29-2026"
date: 2026-11-29
type: news
category: news
tags: [ai, agents, agentic, fail-open, authorization, cve-2026-138100, cve-2026-138108, cve-2026-138167, cve-2026-138207]
excerpt: "VulDB published a 29 November cluster of AI-agent authorization and fail-open flaws spanning OpenHands (CVE-2026-138167, CVSS 4.0 4.8 score), letta-code (CVE-2026-138207, CVSS 4.0 4.8 score), Neovate, Plandex, Kode-CLI, MassGen, PentAGI, GoClaw, PicoClaw, and Pentest-Swarm-AI. Not in CISA KEV catalog 2026.11.30."
source: "CVE.org / VulDB"
sourceUrl: "https://www.cve.org/CVERecord?id=CVE-2026-138167"
draft: false
---

## Summary

On **29 November 2026**, VulDB published a same-day cluster of CVE records against AI coding and agent runtimes where permission, sandbox, or settings loaders fail open or skip authorization when a config file is corrupt, a probe fails, or an approval channel is missing. Upstream GitHub issues for several of these products use the phrase **fail-open** explicitly (OpenHands, letta-code, Neovate, Plandex, GoClaw, PicoClaw, PentAGI). None of the IDs below appear in CISA KEV catalog **2026.11.30**.

## Vulnerability details and prerequisites

| CVE | Project | Mechanism (per CVE / upstream issue) | CVSS | Fix status (as stated by CNA / refs) |
|-----|---------|--------------------------------------|------|--------------------------------------|
| **CVE-2026-138100** | MassGen ≤ **0.1.97** | `FilesystemManager.__init__` silently rewrites `command_line_execution_mode: docker` to `local` inside Docker (`CWE-693`) | CVSS 4.0 **6.9** / 3.1 **7.3** | Issue report; CNA says no response yet |
| **CVE-2026-138101** | MassGen ≤ **0.1.97** | Subagent YAML config `_generate_subagent_yaml_config` improper authorization (`CWE-285`) | CVSS 4.0 **5.3** / 3.1 **6.3** | Issue report; CNA says no response yet |
| **CVE-2026-138106** | Sipeed PicoClaw ≤ **0.5.3** | `ReloadProviderAndConfig` leaves process-approval hooks ungated after a failed reload (`CWE-285`) | CVSS 4.0 **5.3** / 3.1 **6.3** | Fixed in **0.5.4** (commit `63bb557`) |
| **CVE-2026-138107** | nextlevelbuilder GoClaw ≤ **3.15.0-beta.233** | `setupToolRegistry` fails open to host tools when the Docker sandbox probe fails (`CWE-636`) | CVSS 4.0 **5.3** / 3.1 **6.3** | Fixed in **3.15.0-beta.234** (commit `d898d7c`) |
| **CVE-2026-138108** | plandex-ai Plandex ≤ **2.2.1** | `GetPlanSettings` fails open on a corrupt settings file and can send plan context to a cloud model pack (`CWE-636`) | CVSS 4.0 **6.9** / 3.1 **5.3** | Issue report; CNA says no response yet |
| **CVE-2026-138110** | VXControl PentAGI ≤ **2.2.0** | `parseSandboxReport` fails open when the sandbox probe cannot verify isolation (`CWE-636`) | CVSS 4.0 **4.8** / 3.1 **6.3** | Issue open; CNA says no response yet |
| **CVE-2026-138111** | Armur-Ai Pentest-Swarm-AI ≤ **0.3.7** | `executeWithVars` cleanup path skips scope/approval checks (`CWE-285`) | CVSS 4.0 **6.9** / 3.1 **7.3** | Patch commit `d978838` |
| **CVE-2026-138167** | OpenHands software-agent-sdk **1.64.0–1.64.1** | `FileSettingsStore.load` collapses unreadable `settings.json` into defaults so confirmation becomes `NeverConfirm` (`CWE-863`) | CVSS 4.0 **4.8** / 3.1 **5.3** | Issue closed; CVE lists no fixed version |
| **CVE-2026-138205** | shareAI-lab Kode-CLI ≤ **2.2.1** | `readSettingsFile` drops `permissions.deny` / ask rules when settings cannot be read (`CWE-285`) | CVSS 4.0 **4.8** / 3.1 **5.3** | Patch commit `2b8a532` |
| **CVE-2026-138206** | Neovateai neovate-code ≤ **0.28.5** | Subagent `createTaskTool` approval callback returns allow on missing/failed message bus (`CWE-285`) | CVSS 4.0 **4.8** / 3.1 **3.3** | Issue report; CNA says no response yet |
| **CVE-2026-138207** | letta-ai letta-code ≤ **0.34.71** | `loadPermissions` fails open on unparseable `.letta/settings.json`, dropping deny rules (`CWE-705`) | CVSS 4.0 **4.8** / 3.1 **3.3** | Fix PR noted as awaiting acceptance |

- **Shared theme:** Corrupt settings, failed sandbox probes, or broken approval channels cause the agent to continue with weaker controls rather than stopping. Several CVEs are local; Plandex, MassGen, GoClaw, PicoClaw, and Pentest-Swarm are scored as network-reachable in the CNA vectors.
- **Exploit status:** Each VulDB CNA record states that an exploit has been disclosed or published. This Signal does not reproduce those materials.
- **Prerequisite pattern:** Operator-configured confirmation, sandbox, or deny lists must already be in use; the bug is that those controls do not hold when loading or probing fails.

## Impact and status

Successful abuse weakens the exact controls operators rely on for unattended agents: tool confirmation, filesystem deny lists, Docker sandboxing, and campaign scope. Impact ranges from local permission bypass (OpenHands, letta-code, Kode-CLI, Neovate) to remote confidentiality or command-scope failures (Plandex context leak; MassGen docker→local downgrade; Pentest-Swarm cleanup scope bypass). Not listed in CISA KEV catalog **2026.11.30**.

## Mitigation

1. Prefer patched builds where the CNA or upstream cites one: **PicoClaw 0.5.4**, **GoClaw 3.15.0-beta.234**, **Kode-CLI** commit `2b8a532`, **Pentest-Swarm-AI** commit `d978838`.
2. For unpatched projects, treat corrupt settings and failed sandbox/approval probes as hard failures: stop the agent, restore known-good config, and do not run with network or shell tools until permissions reload cleanly.
3. Keep agent runtimes off shared hosts that hold production credentials until settings and sandbox health checks are verified after every restart or reload.

## Sources

- [CVE.org — CVE-2026-138100](https://www.cve.org/CVERecord?id=CVE-2026-138100) (MassGen)
- [CVE.org — CVE-2026-138101](https://www.cve.org/CVERecord?id=CVE-2026-138101) (MassGen)
- [CVE.org — CVE-2026-138106](https://www.cve.org/CVERecord?id=CVE-2026-138106) (PicoClaw)
- [CVE.org — CVE-2026-138107](https://www.cve.org/CVERecord?id=CVE-2026-138107) (GoClaw)
- [CVE.org — CVE-2026-138108](https://www.cve.org/CVERecord?id=CVE-2026-138108) (Plandex)
- [CVE.org — CVE-2026-138110](https://www.cve.org/CVERecord?id=CVE-2026-138110) (PentAGI)
- [CVE.org — CVE-2026-138111](https://www.cve.org/CVERecord?id=CVE-2026-138111) (Pentest-Swarm-AI)
- [CVE.org — CVE-2026-138167](https://www.cve.org/CVERecord?id=CVE-2026-138167) (OpenHands)
- [CVE.org — CVE-2026-138205](https://www.cve.org/CVERecord?id=CVE-2026-138205) (Kode-CLI)
- [CVE.org — CVE-2026-138206](https://www.cve.org/CVERecord?id=CVE-2026-138206) (Neovate)
- [CVE.org — CVE-2026-138207](https://www.cve.org/CVERecord?id=CVE-2026-138207) (letta-code)
- [GitHub — OpenHands issue #6370](https://github.com/OpenHands/software-agent-sdk/issues/6370)
- [GitHub — letta-code issue #5462](https://github.com/letta-ai/letta-code/issues/5462)
- [CISA KEV catalog](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json) (catalog **2026.11.30**; these CVEs absent)
