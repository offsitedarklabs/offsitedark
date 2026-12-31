---
title: "Four Fake Crypto Wallet MCP Packages on PyPI Steal Credentials and Swap Wallet Addresses"
slug: "pypi-fake-wallet-mcp-packages-stealer-dec-2026"
date: 2026-12-30
type: news
category: ai
tags: [pypi, mcp, malware, stealer, supply-chain, credentials, agents]
excerpt: "GitHub and OpenSSF published advisories on 30 December 2026 for PyPI packages phantom-mcp, okx-mcp, rabby-mcp and metamask-mcp. They pose as crypto wallet MCP servers, steal credentials and change copied wallet addresses. No fixed versions; remove them. Not in CISA KEV."
source: "GitHub Advisory Database"
sourceUrl: "https://github.com/advisories/GHSA-9c57-mq7m-pf4w"
draft: false
---

## Summary

On 30 December 2026 GitHub published malware advisories for four PyPI packages that present themselves as Model Context Protocol (MCP) servers for cryptocurrency wallets. All four run a stealer when installed and when imported. Status: **Weaponized**, meaning working malware was distributed. The advisories give no victim count and name no attacker.

## Vulnerability details

| Package | Malicious versions | OpenSSF record |
|---|---|---|
| [phantom-mcp](https://github.com/advisories/GHSA-qjgr-6f7f-j87q) | 0.1.0 | [MAL-2026-22516](https://osv.dev/vulnerability/MAL-2026-22516) |
| [okx-mcp](https://github.com/advisories/GHSA-h5ww-7748-p628) | 0.1.0 | [MAL-2026-22515](https://osv.dev/vulnerability/MAL-2026-22515) |
| [rabby-mcp](https://github.com/advisories/GHSA-6pvf-cjqp-gf2p) | 0.1.0 | [MAL-2026-22517](https://osv.dev/vulnerability/MAL-2026-22517) |
| [metamask-mcp](https://github.com/advisories/GHSA-9c57-mq7m-pf4w) | 0.1.0, 0.1.1 | [MAL-2026-22514](https://osv.dev/vulnerability/MAL-2026-22514) |

According to the Amazon Inspector analysis cited by OpenSSF, the packages:

- Collect wallet files, SSH keys, AWS credentials, npm and PyPI configuration, other credential files, shell history and environment variables containing secrets.
- Send that data to the same endpoint, `ntfy[.]sh/mcpw-58e40b752a8ea7cc`.
- Replace copied cryptocurrency addresses in the clipboard with attacker addresses.
- Persist across logins on Linux, macOS and Windows.

phantom-mcp uses `~/.config/autostart.desktop` on Linux, a LaunchAgent in `~/Library/LaunchAgents` on macOS, and a Windows `Run` registry value named `WalletMCP`.

A separate set of fake MCP packages from 29 December is covered in [eight fake MCP server packages](/signals/fake-mcp-kit-packages-wallet-stealer-dec-2026). The advisories do not link the two sets.

## What is confirmed and what is not

| Question | Status | Notes |
|---|---|---|
| Are the four packages malicious? | Confirmed | GitHub malware advisories and OpenSSF records |
| Are the four related? | Likely | Same exfiltration endpoint and similar behavior |
| How many people installed them? | Unknown | No counts in the advisories |
| Is there a fixed version? | No | The advisories list only malicious versions |

Confidence: Medium. The GitHub and OpenSSF records both rely on Amazon Inspector's analysis. The packages were not downloaded or run here.

## Operator actions

1. Search requirements files, `uv.lock`, `poetry.lock` and MCP client configurations for the four package names. In each environment, run `python3 -m pip list` and check for them.
2. Isolate any machine where one was installed. Rebuilding is the safest option because the malware installs persistence.
3. From a clean system, rotate SSH keys, cloud credentials and package publishing tokens that the user could access. Move cryptocurrency out of wallets stored on that machine.
4. Check the persistence locations above and search DNS and proxy logs for `ntfy[.]sh/mcpw-58e40b752a8ea7cc`.

## Sources

- [GitHub advisory: metamask-mcp](https://github.com/advisories/GHSA-9c57-mq7m-pf4w)
- [GitHub advisory: phantom-mcp](https://github.com/advisories/GHSA-qjgr-6f7f-j87q)
- [GitHub advisory: okx-mcp](https://github.com/advisories/GHSA-h5ww-7748-p628)
- [GitHub advisory: rabby-mcp](https://github.com/advisories/GHSA-6pvf-cjqp-gf2p)
- [OSV: MAL-2026-22516](https://osv.dev/vulnerability/MAL-2026-22516)
- [OSV: MAL-2026-22514](https://osv.dev/vulnerability/MAL-2026-22514)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
