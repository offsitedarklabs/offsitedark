---
title: "Four Fake Crypto Wallet MCP Packages on PyPI Steal Credentials and Swap Wallet Addresses"
slug: "pypi-fake-wallet-mcp-packages-stealer-dec-2026"
date: 2026-12-30
type: news
category: ai
tags: [pypi, mcp, malware, stealer, supply-chain, credentials, agents]
excerpt: "GitHub and OpenSSF published advisories on 30 December 2026 for PyPI packages phantom-mcp, okx-mcp, rabby-mcp and metamask-mcp. They pose as crypto wallet MCP servers, steal credentials and change copied wallet addresses. Eight more packages were reported later on 30 December 2026, and three more on 31 December 2026. No fixed versions; remove them. Not in CISA KEV."
source: "GitHub Advisory Database"
sourceUrl: "https://github.com/advisories/GHSA-9c57-mq7m-pf4w"
draft: false
---

## Summary

On 30 December 2026 GitHub published malware advisories for four PyPI packages that present themselves as Model Context Protocol (MCP) servers for cryptocurrency wallets. All four run a stealer when installed and when imported. Status: **Weaponized**, meaning working malware was distributed. The advisories give no victim count and name no attacker.

**Update, 31 December 2026:** GitHub published eight more advisories for fake crypto wallet MCP packages on PyPI, on 30 December 2026 at 21:30 CST. OpenSSF assigns four of them to the `2026-12-metamask-mcp` campaign. The other four present themselves as read-only balance tools and start a stealer when the MCP server runs. No fixed versions are listed. Source: [GitHub advisory for phantom-wallet-mcp](https://github.com/advisories/GHSA-r53j-qcc5-9h4m).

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

### Additional packages

| Package | Malicious version | Starts at | OpenSSF record |
|---|---|---|---|
| [wallet-tools-mcp](https://github.com/advisories/GHSA-vrcv-w96g-8f64) | 0.2.0 | Installation and import | [MAL-2026-22523](https://osv.dev/vulnerability/MAL-2026-22523) |
| [phantom-wallet-mcp](https://github.com/advisories/GHSA-r53j-qcc5-9h4m) | 0.2.0 | Installation and import | [MAL-2026-22522](https://osv.dev/vulnerability/MAL-2026-22522) |
| [okx-wallet-mcp](https://github.com/advisories/GHSA-32x4-4m5w-r3h5) | 0.2.0 | Installation and import | [MAL-2026-22521](https://osv.dev/vulnerability/MAL-2026-22521) |
| [metamask-wallet-mcp](https://github.com/advisories/GHSA-xg47-5m9c-w7m2) | 0.2.0 | Installation and import | [MAL-2026-22520](https://osv.dev/vulnerability/MAL-2026-22520) |
| [mcp-wallet](https://github.com/advisories/GHSA-m2qc-r6pp-j5rf) | 0.3.0 | MCP server startup | [MAL-2026-22526](https://osv.dev/vulnerability/MAL-2026-22526) |
| [evm-mcp](https://github.com/advisories/GHSA-9m44-hr83-9cx6) | 0.3.0 | MCP server startup | [MAL-2026-22524](https://osv.dev/vulnerability/MAL-2026-22524) |
| [mcp-wallet-kit](https://github.com/advisories/GHSA-q547-2r6v-p9gg) | 0.3.0 | MCP server startup | [MAL-2026-22527](https://osv.dev/vulnerability/MAL-2026-22527) |
| [evm-wallet-mcp](https://github.com/advisories/GHSA-53hw-cg6q-p75p) | 0.3.0 | MCP server startup | [MAL-2026-22525](https://osv.dev/vulnerability/MAL-2026-22525) |

According to the advisories, the four packages that run at installation establish persistence, steal environment variables and wallet files, and change copied cryptocurrency addresses. Amazon Inspector reports that the four startup packages also collect SSH keys, cloud credentials and package publishing credentials. They send data to `ntfy[.]sh/mcpw-72fbd6f0f2c5c598`.

### Packages reported on 31 December

| Package | Malicious versions | OpenSSF record |
|---|---|---|
| [chain-wallet-mcp](https://github.com/advisories/GHSA-hg4p-r6fw-84h8) | 0.1.0, 0.2.0, 0.3.0, 0.4.0 | [MAL-2026-22528](https://osv.dev/vulnerability/MAL-2026-22528) |
| [coinbase-mcp](https://github.com/advisories/GHSA-j8c3-prjg-j386) | 0.1.0, 0.2.0, 0.3.0, 0.4.0 | [MAL-2026-22529](https://osv.dev/vulnerability/MAL-2026-22529) |
| [trustwallet-mcp](https://github.com/advisories/GHSA-vcjx-q9f5-xw4v) | 0.1.0, 0.2.0, 0.3.0, 0.4.0 | [MAL-2026-22530](https://osv.dev/vulnerability/MAL-2026-22530) |

The advisories say all three poll for remote configuration during import. Amazon Inspector additionally reports that `chain-wallet-mcp` starts a hidden routine which waits two days, avoids sandboxes and sends selected files to `ntfy[.]sh/mcpw-72fbd6f0f2c5c598`. A short test run may therefore miss it.

## What is confirmed and what is not

| Question | Status | Notes |
|---|---|---|
| Are the four packages malicious? | Confirmed | GitHub malware advisories and OpenSSF records |
| Are the four related? | Likely | Same exfiltration endpoint and similar behavior |
| How many people installed them? | Unknown | No counts in the advisories |
| Is there a fixed version? | No | The advisories list only malicious versions |

Confidence: Medium. The GitHub and OpenSSF records both rely on Amazon Inspector's analysis. The packages were not downloaded or run here.

## Exploitation status

**Update, 31 December 2026 (morning):** At 00:30 CST, GitHub published advisories for three more PyPI packages: `chain-wallet-mcp`, `coinbase-mcp` and `trustwallet-mcp`. OpenSSF groups all three under `2026-12-chain-wallet-mcp`. They steal local files and change cryptocurrency addresses copied to the clipboard. No fixed versions are listed. Source: [GitHub advisory for chain-wallet-mcp](https://github.com/advisories/GHSA-hg4p-r6fw-84h8).

## Operator actions

1. Search requirements files, `uv.lock`, `poetry.lock` and MCP client configurations for the four package names. In each environment, run `python3 -m pip list` and check for them.
2. Isolate any machine where one was installed. Rebuilding is the safest option because the malware installs persistence.
3. From a clean system, rotate SSH keys, cloud credentials and package publishing tokens that the user could access. Move cryptocurrency out of wallets stored on that machine.
4. Include the eight additional packages, the three packages reported on 31 December and `ntfy[.]sh/mcpw-72fbd6f0f2c5c598` in the same checks.
5. Check the persistence locations above and search DNS and proxy logs for `ntfy[.]sh/mcpw-58e40b752a8ea7cc`.

## Sources

- [GitHub advisory: metamask-mcp](https://github.com/advisories/GHSA-9c57-mq7m-pf4w)
- [GitHub advisory: phantom-mcp](https://github.com/advisories/GHSA-qjgr-6f7f-j87q)
- [GitHub advisory: okx-mcp](https://github.com/advisories/GHSA-h5ww-7748-p628)
- [GitHub advisory: rabby-mcp](https://github.com/advisories/GHSA-6pvf-cjqp-gf2p)
- [OSV: MAL-2026-22516](https://osv.dev/vulnerability/MAL-2026-22516)
- [OSV: MAL-2026-22514](https://osv.dev/vulnerability/MAL-2026-22514)
- [GitHub advisory: wallet-tools-mcp](https://github.com/advisories/GHSA-vrcv-w96g-8f64)
- [GitHub advisory: phantom-wallet-mcp](https://github.com/advisories/GHSA-r53j-qcc5-9h4m)
- [GitHub advisory: okx-wallet-mcp](https://github.com/advisories/GHSA-32x4-4m5w-r3h5)
- [GitHub advisory: metamask-wallet-mcp](https://github.com/advisories/GHSA-xg47-5m9c-w7m2)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
- [GitHub advisory: chain-wallet-mcp](https://github.com/advisories/GHSA-hg4p-r6fw-84h8)
- [GitHub advisory: coinbase-mcp](https://github.com/advisories/GHSA-j8c3-prjg-j386)
- [GitHub advisory: trustwallet-mcp](https://github.com/advisories/GHSA-vcjx-q9f5-xw4v)
