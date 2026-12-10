---
title: "ClickFix Campaign Turns OpenCode AI Agent Into a Data Thief on Windows"
slug: "clickfix-opencode-ai-agent-fake-pdf-viewer-extension-dec-2026"
date: 2026-12-08
type: news
category: ai
tags: [clickfix, opencode, agents, malware, stealer, browser-extension, windows, powershell]
excerpt: "Microsoft Threat Intelligence describes a ClickFix campaign aimed at crypto users that installs a fake PDF Viewer browser extension and runs the legitimate OpenCode coding agent with attacker prompts every hour. It collects cookies and browser data. No CVE, not in CISA KEV. Removing the extension alone does not remove persistence."
source: "Microsoft Threat Intelligence"
sourceUrl: "https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/"
draft: false
---

## Summary

Microsoft Threat Intelligence published a write-up on **8 December 2026** of a ClickFix campaign that targets cryptocurrency users. The lure is a fake CAPTCHA on a crypto-price site that tells the victim to paste a PowerShell command into the Windows Run dialog. No vulnerability is exploited. The user runs the command.

What is different is the second stage. The installer drops a malicious browser extension and then sets up **OpenCode**, a legitimate open-source AI coding agent, to run unattended with attacker-written prompts. The attacker changes what the agent does by changing the prompt on the server instead of shipping new malware.

No CVE is involved, so nothing applies to CISA KEV. Microsoft does not name an actor.

## What the infection does

| Component | Where it lives | What Microsoft reports |
|-----------|----------------|------------------------|
| Installer `i.ps1` | Downloaded by the pasted command | Strips Mark-of-the-Web, installs the extension, prepares the AI task runner |
| Fake "PDF Viewer" extension | `%LOCALAPPDATA%\PDFViewerExt`, registered in Chrome, Edge, Brave and Opera profiles | Collects cookies, browser history, screenshots and form data, and injects attacker JavaScript. It contains no PDF code |
| AI task runner `run-ai.ps1` | `%LOCALAPPDATA%\PDFViewer` | Downloads OpenCode if missing, writes a config with all permissions allowed, starts it with automatic approval, retries and falls back between models |
| Scheduled task `PDFViewerMaintenance` | Task Scheduler | Runs hourly, downloads a fresh installer, repairs the browser entries and relaunches the runner |

Microsoft saw OpenCode configured with free-tier models. The agent gets a per-device prompt from the C2, and if the C2 is down it falls back to a prompt in a GitHub repository. The observed prompt framed the job as an emergency backup: collect system information and the Chrome and Edge cookie databases, zip them and upload them.

Microsoft also found a second prompt that asks for passwords, wallet files, seed phrases, private keys, browser sessions and two-factor secrets. It says that prompt's use **was not observed** in the live campaign. The extension archive is not pinned to a hash, so the operator can push new code on any hourly run.

## Exploitation status

- **In the wild:** Reported by Microsoft Threat Intelligence as a live campaign. Victim counts are not published.
- **Public PoC:** Not applicable. This is a malware campaign.
- **Confidence:** High (primary write-up from the analyst, with hashes and detection names).

## Operator actions

1. **Hunt for the artifacts** on Windows endpoints: scheduled task `PDFViewerMaintenance`, the folders `%LOCALAPPDATA%\PDFViewer` and `%LOCALAPPDATA%\PDFViewerExt`, `run-ai.ps1`, and an `opencode.exe` running from AppData.
2. **Check network logs** for `wln[.]ink`, `pt[.]macbookboost[.]pro`, `pt[.]macosboost[.]pro` and `c[.]doghodl[.]com` (Microsoft's defanged indicators). Microsoft lists more, including SHA-256 hashes, in its post.
3. **Clean up completely:** remove the extension, the AI task runner and the scheduled task. Removing the extension alone leaves the persistence in place.
4. **Assume session theft** on any affected machine: sign out all sessions, rotate passwords, and move crypto assets if wallet data was on the machine.
5. **Reduce the lure:** disable or audit Win+R where staff do not need it, block unpacked browser extensions and developer mode by policy, enable PowerShell script-block logging, and alert on unapproved AI agent binaries.

## Sources

- [Microsoft Security Blog: ClickFix campaign targets crypto users with AI coding agent (8 December 2026)](https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/)
- [BleepingComputer: ClickFix attacks install OpenCode AI agent to steal victim's data](https://www.bleepingcomputer.com/news/security/clickfix-attacks-install-opencode-ai-agent-to-steal-victims-data/)
- [CSO Online: Attackers turn OpenCode AI agent into data thief in ClickFix campaign](https://www.csoonline.com/article/4258510/attackers-turn-opencode-ai-agent-into-data-thief-in-clickfix-campaign.html)
