---
title: "Ledger SDK Nonce Bias Lets Attackers Recover Keys: Bitcoin Taproot and 7 More Device Apps"
slug: "ledger-sdk-nonce-bias-taproot-key-recovery-dec-2026"
date: 2026-12-11
type: news
category: news
tags: [ledger, hardware-wallet, bitcoin, cryptocurrency, credentials, zero-day]
excerpt: "A randomness API in the Ledger SDK produced slightly biased one-time signature secrets, so enough signatures from one key can reveal it. Taproot accounts that sent bitcoin with Bitcoin app before 2.6.0 must update and move funds; Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi and Solar apps are also fixed. Ledger reports about 1 BTC moved consistent with exploitation. No CVE. Not in CISA KEV."
source: "Ledger"
sourceUrl: "https://support.ledger.com/article/Ledger-security-update-Bitcoin-Taproot"
draft: false
---

## Summary

On **11 December 2026** Ledger told owners of its hardware wallets to update and then move funds. A randomness API in the **Ledger SDK**, the shared code that device apps call when they sign, produced one-time secret values (nonces) that "were not as uniformly distributed as they could be". Ledger says: "The bias is small but with enough signatures from the same key, it can be exploited to recover that key."

The first warning covered **Bitcoin Taproot**. If you sent bitcoin from a Taproot account (addresses starting `bc1p`) with a Ledger Bitcoin app **older than 2.6.0**, Ledger says "your whole account may be at risk". Later the same day Ledger said its investigation was complete and named **seven more device apps** hit by the same root cause: **Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi and Solar**. Fixes are out.

Ledger says the hardware random number generator in the Secure Element is not the cause; the fault is in how the SDK turned its output into values in the required range. The **24-word recovery phrase** and its generation are not affected.

Updating stops new biased signatures. It does not protect a key that already signed: old signatures stay public on chain. That is why the instruction is update first, then move funds. No CVE has been assigned, so CISA KEV does not apply.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Nonce bias in the Ledger SDK randomness API | Confirmed by Ledger | Small bias, key recoverable "with enough signatures from the same key" |
| Bitcoin Taproot exposure | Confirmed by Ledger | `bc1p` accounts that sent with Bitcoin app before 2.6.0. Native SegWit (`bc1q`), SegWit (`3...`), Legacy and receive-only Taproot accounts not affected |
| Seven more apps | Confirmed by Ledger | Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi, Solar. Ledger_Support's step-by-step post also lists Decred; Ledger's main post does not |
| Fixed versions | Confirmed by Ledger | Bitcoin app 2.6.0. Ledger OS: Stax 1.11.2, Flex 1.7.2, Nano Gen5 1.2.2, Nano X 2.8.2, Nano S Plus 1.7.2 |
| Signatures needed to recover a key | Not stated by Ledger | Galaxy Research says a key appeared exposed after about 55 signed inputs from one address (reported by The Hacker News) |
| Thefts | Reported, not proven per device | Ledger: about 1 BTC in transactions "consistent with potential exploitation". Galaxy Research: 25 matching withdrawals worth 5.67 BTC. Bitquery: 422 Taproot addresses emptied since the public warning. Counts use different methods and cannot be added |
| Thefts via the seven other apps | Not stated | Neither Ledger nor the on-chain counts cover them |
| When the Bitcoin app changed | Public record | The BIP-340 conformance change ([PR #574](https://github.com/LedgerHQ/app-bitcoin/pull/574)) was opened 8 October and merged 19 October 2026. The 2.6.0 changelog is dated 12 November and does not mention it |
| Technical report | Promised, not published | As of 12 December |

## Why it matters

ECDSA and Schnorr signatures leak the private key if the nonce is predictable or biased enough, and lattice attacks on biased nonces are well known. Here the weak point was a conversion step in shared SDK code, so one bug reached every app that used that API. The fix is the easy part. The hard part is that anyone who signed many times from one address before the update has already published the material an attacker needs, and the only remedy is to move the funds to a key that never signed with the biased code.

Ledger says it will never DM you, send an update link, or ask for your 24-word phrase. Expect phishing that copies this incident.

## Operator and user actions

1. Update only through **Ledger Wallet** (My Ledger). Install the Ledger OS update first if prompted and confirm on the device screen that it is genuine.
2. **Bitcoin Taproot** (Nano S Plus, Nano X, Nano Gen5, Flex, Stax): update the Bitcoin app to **2.6.0**, then move Taproot funds. Ledger recommends a **new 24-word recovery phrase** generated on the updated device; at minimum a different Bitcoin account or a `bc1q` address. The next address in the same Taproot account is not enough. Verify the destination on the device screen.
3. **Nano S**: move Taproot funds now to a Native SegWit (`bc1q`) account with a fee high enough to confirm quickly, and do not use Taproot on that account again.
4. **Ordinals, inscriptions, Runes**: move them first to a new recovery phrase with an Ordinals-aware wallet, then move the remaining BTC, or they can be lost.
5. **Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi, Solar**: update Ledger OS, reinstall the apps, check each shows the latest version. If you signed many transactions from the same address with one of them, move those funds to a new account created after the update.
6. Stop reusing addresses. Every reuse piles more signatures onto one key.

## Sources

- [Ledger: Ledger security update, Bitcoin Taproot (last updated 11 December 2026)](https://support.ledger.com/article/Ledger-security-update-Bitcoin-Taproot)
- [Ledger Support on X: how to update your Ledger device and secure your funds (11 December 2026)](https://x.com/Ledger_Support/status/2131442249582145600)
- [LedgerHQ/app-bitcoin PR #574: Improve BIP-340 conformance](https://github.com/LedgerHQ/app-bitcoin/pull/574)
- [LedgerHQ/app-bitcoin 2.6.0 changelog](https://github.com/LedgerHQ/app-bitcoin/blob/2.6.0/CHANGELOG.md)
- [The Hacker News: Ledger urges affected users to move funds (12 December 2026)](https://thehackernews.com/2026/12/ledger-urges-affected-users-to-move.html)
