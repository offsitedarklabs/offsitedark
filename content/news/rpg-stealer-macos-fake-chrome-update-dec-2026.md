---
title: "RPG Stealer Poses as a Chrome Update to Steal Data and Control Macs"
slug: "rpg-stealer-macos-fake-chrome-update-dec-2026"
date: 2026-12-29
type: news
category: news
tags: [apple, macos, malware, stealer, credentials]
excerpt: "Jamf Threat Labs describes RPG Stealer, macOS malware delivered through a command the victim pastes into Terminal. It poses as a Chrome update, steals browser, keychain and wallet data, and gives operators remote access. No patch applies; Apple revoked its signing certificate. Not in CISA KEV."
source: "Jamf Threat Labs"
sourceUrl: "https://www.jamf.com/blog/rpg-stealer-signed-macos-stealer/"
draft: false
---

## Summary

Jamf Threat Labs published its analysis of RPG Stealer on 29 December 2026. The malware combines information theft with remote access on macOS. Jamf ran it against its active command-and-control server.

Status: **Weaponized**. Jamf's report describes working malware and active infrastructure. It does not give a victim count.

## Vulnerability details

- **Delivery:** a ClickFix-style lure persuades the user to paste a `curl` command into Terminal. Files downloaded this way do not receive the quarantine attribute, so Gatekeeper does not evaluate the loader.
- **Signing:** the loader was signed with the Apple Developer ID of DRASA STUDIO LTD (`HFB2HC2T4J`). It was not notarized. Apple revoked the Developer ID after Jamf reported it.
- **Persistence:** the loader unpacks `Chrome.Updater.app` and a watchdog, `System Services.app`, and installs a LaunchAgent named `com.apple.systemservices.launcher`.
- **Permissions:** on macOS 27 and later, the agent shows a fake Google Chrome security update prompt asking for Full Disk Access.
- **Theft and control:** it collects browser and keychain data, wallet data, shell history and credentials for developer tools including Claude Code, Codex, Gemini and GitHub Copilot. Operators get an interactive shell, a SOCKS5 proxy and hidden browser sessions that reuse the victim's cookies.

Indicators listed by Jamf:

- `~/Library/LaunchAgents/com.apple.systemservices.launcher.plist`
- `~/Library/LaunchAgents/Chrome.Updater.plist`
- `~/Library/Application Support/Chrome.Updater/Chrome.Updater.app`
- `~/Library/Application Support/com.apple.systemservices.launcher/System Services.app`
- `~/Library/Logs/Chrome.Updater.log`
- Download and command server `196.251.107[.]17`

## What is confirmed and what is not

| Question | Status | Notes |
|---|---|---|
| Is the malware functional? | Confirmed by Jamf | Jamf documented a live run |
| Was the signing certificate revoked? | Confirmed by Jamf | Removing the payload already installed on a Mac still requires separate action |
| How many Macs are infected? | Unknown | No count in the report |
| Who operates it? | Unknown | Jamf names the malware after branding on its operator panel |

Confidence: Medium. The findings come from Jamf Threat Labs.

## Operator actions

1. Search managed Macs for the file paths above and block `196.251.107[.]17`.
2. If you find the malware, isolate the Mac. Preserve evidence, then rebuild it or remove both applications and both LaunchAgents.
3. From a clean device, change passwords, revoke browser sessions and rotate developer and cloud credentials stored on that Mac. Move cryptocurrency to a wallet created on a clean device.
4. Remind users not to paste commands from websites into Terminal, including commands that claim to install browser updates.

## Sources

- [Jamf Threat Labs: RPG Stealer](https://www.jamf.com/blog/rpg-stealer-signed-macos-stealer/)
- [The Hacker News report](https://thehackernews.com/2026/12/new-macos-rpg-stealer-poses-as-chrome.html)
