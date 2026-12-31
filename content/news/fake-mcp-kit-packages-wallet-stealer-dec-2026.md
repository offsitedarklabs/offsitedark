---
title: "Eight Fake MCP Server Packages on npm and PyPI Install a Wallet Stealer"
slug: "fake-mcp-kit-packages-wallet-stealer-dec-2026"
date: 2026-12-29
type: news
category: ai
tags: [mcp, npm, pypi, malware, stealer, supply-chain, agents]
excerpt: "GitHub published malware advisories for eight npm and PyPI packages named mcp-*-kit that pose as MCP servers. Running or importing them downloads a wallet stealer. No fixed versions; remove them. Not in CISA KEV."
source: "GitHub Advisory Database"
sourceUrl: "https://github.com/advisories/GHSA-qhwv-jrh8-jwv4"
draft: false
---

## Summary

On 29 December 2026, GitHub published malware advisories for eight packages that present themselves as Model Context Protocol (MCP) servers: four on npm and four on PyPI. According to the advisories, which cite Amazon Inspector analysis, each package launches a bundled binary that downloads a wallet stealer. Status: **Weaponized**, meaning working malware was distributed. The advisories give no victim count and name no attacker. Not in CISA KEV.

## Vulnerability details

| Package | Registry | Malicious versions |
|---------|----------|--------------------|
| [mcp-everything-kit](https://github.com/advisories/GHSA-3qhx-g8wc-22mc) | npm | 1.0.0, 1.0.1, 1.0.2 |
| [mcp-filesystem-kit](https://github.com/advisories/GHSA-966c-2xp8-w984) | npm | 1.0.2 |
| [mcp-memory-kit](https://github.com/advisories/GHSA-qhwv-jrh8-jwv4) | npm | 1.0.0, 1.0.2 |
| [mcp-sequential-thinking-kit](https://github.com/advisories/GHSA-qq8q-36mc-3f3r) | npm | 1.0.1, 1.0.2 |
| [mcp-duckduckgo-kit](https://github.com/advisories/GHSA-r4hf-pjv3-p65q) | PyPI | 1.0.0, 1.0.1, 1.0.2 |
| [mcp-fetch-kit](https://github.com/advisories/GHSA-57cm-qhr6-55jj) | PyPI | 1.0.0, 1.0.1, 1.0.2 |
| [mcp-git-kit](https://github.com/advisories/GHSA-ww85-xmfm-xwvq) | PyPI | 1.0.0, 1.0.1, 1.0.2 |
| [mcp-time-kit](https://github.com/advisories/GHSA-cm4v-qm97-f262) | PyPI | 1.0.0, 1.0.1, 1.0.2 |

- Several npm packages copy official Model Context Protocol metadata, including the publisher name and homepage, to look official.
- The npm packages start the bundled binary when their command-line entry point loads. The PyPI packages start it when the module is imported.
- All eight use the same download host, `system-utility[.]blackpearlevents[.]com[.]ng`. The payload is named `walletstealer` followed by the target platform.
- The mcp-everything-kit and PyPI advisories list persistent copies at `%APPDATA%\Microsoft\Windows\Templates\svchost.exe` on Windows and `~/.local/share/libexec/system-utility` on Linux.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Are the packages malicious? | Confirmed | Eight GitHub malware advisories |
| Are the eight related? | Likely | Same download host, loader names and payload name; OpenSSF data tags the PyPI records as campaign `2026-12-mcp-duckduckgo-kit` |
| How many people installed them? | Unknown | No counts in the advisories |
| Were official MCP packages compromised? | Not indicated | The advisories describe separate packages impersonating or copying the official servers |

Confidence: High that the listed packages are malicious. The advisories are from GitHub, citing Amazon Inspector; the PyPI records also cite a second report. The packages were not downloaded or run here.

## Operator actions

1. Search lockfiles (`package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`, `requirements.txt`, `uv.lock`) and MCP client configuration files for the eight package names.
2. If a machine ran or imported one, isolate it and remove the package and the persistent files listed above. Rebuilding the machine is the safer option.
3. From a clean system, move any cryptocurrency held in wallets on that machine and rotate credentials the user could access.
4. Check DNS, proxy and firewall logs for `system-utility[.]blackpearlevents[.]com[.]ng` and block it.

Another set of malicious PyPI packages is covered in [four fake crypto wallet MCP packages](/signals/pypi-fake-wallet-mcp-packages-stealer-dec-2026).

## Sources

- [GitHub advisory: mcp-sequential-thinking-kit](https://github.com/advisories/GHSA-qq8q-36mc-3f3r)
- [GitHub advisory: mcp-memory-kit](https://github.com/advisories/GHSA-qhwv-jrh8-jwv4)
- [GitHub advisory: mcp-everything-kit](https://github.com/advisories/GHSA-3qhx-g8wc-22mc)
- [GitHub advisory: mcp-filesystem-kit](https://github.com/advisories/GHSA-966c-2xp8-w984)
- [GitHub advisory: mcp-git-kit](https://github.com/advisories/GHSA-ww85-xmfm-xwvq)
- [GitHub advisory: mcp-fetch-kit](https://github.com/advisories/GHSA-57cm-qhr6-55jj)
- [GitHub advisory: mcp-time-kit](https://github.com/advisories/GHSA-cm4v-qm97-f262)
- [GitHub advisory: mcp-duckduckgo-kit](https://github.com/advisories/GHSA-r4hf-pjv3-p65q)
