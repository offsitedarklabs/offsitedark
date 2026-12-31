---
title: "Anthropic and OpenAI Confirm Their Models Found Weaknesses in Internet Cryptography Behind NSA's Post-Quantum Push"
slug: "anthropic-openai-cryptography-weaknesses-nsa-pqc-dec-2026"
date: 2026-12-02
type: news
category: ai
tags: [anthropic, openai, nsa, cryptography, post-quantum, chrome, tls]
excerpt: "On 5 December Anthropic and OpenAI said their models found weaknesses in cryptography protecting the internet. On 30 December US agencies named the algorithms to replace first, including DSA, older Diffie-Hellman groups, P-256 and Ed25519. No public attack reported. No CVE. Not in CISA KEV."
source: "Anthropic and OpenAI"
sourceUrl: "https://www.anthropic.com/news/joint-statement-cryptography"
draft: false
---

## Summary

**Update, 30 December 2026:** ODNI, ONCD, NSA, CISA and NIST published a [follow-up joint statement](https://www.cisa.gov/news-events/news/usg-follow-joint-statement-post-quantum-cryptography) naming the algorithms to migrate from first. DSA, deprecated Diffie-Hellman groups (such as IKE groups 22, 23 and 24) and elliptic curve pairing-based cryptography are described as the most vulnerable and should be mitigated immediately. The agencies also call for a quick transition away from prime field elliptic curves other than P-384 and P-521, giving ECDH P-256, ECDSA P-256 and Ed25519 as examples.

On **5 December 2026** Anthropic and OpenAI published the same joint statement on both of their sites. While testing unreleased models in recent months, researchers at each lab **separately** found weaknesses in some of the cryptography that protects the internet. The statement says the weaknesses sit "in the underlying mathematics and have always existed", that they do not affect NIST's post-quantum standards, and that they are not an immediate threat to the public.

Both labs reported the findings to the US government and say the government referred to them in its **2 December** announcement. That is NSA's press release telling National Security Systems (NSS) owners, operators and vendors to "immediately accelerate" the move to post-quantum cryptography (PQC), which cites "recent discoveries that impact the security of some cryptographic systems currently in use" disclosed by frontier AI companies.

Neither the labs nor NSA name the affected algorithms. Both labs are moving their own systems to PQC in the **first half of 2027** instead of over several years, with critical systems finishing earlier. They are not publishing methods or discovery timelines, and say they have added safeguards so their models do not help build attacks on widely used cryptography.

Status: disclosure without technical detail. No CVE, no advisory against a product, nothing for CISA KEV.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| AI models at Anthropic and OpenAI found weaknesses in deployed cryptography | Confirmed by both labs | Joint statement, 5 December 2026 |
| These are the discoveries behind NSA's 2 December PQC push | Confirmed by both labs | NSA's release says frontier AI companies disclosed discoveries; it does not name them |
| Which algorithms | Named by US agencies on 30 December | DSA, deprecated Diffie-Hellman groups, pairing-based cryptography, and prime field elliptic curves other than P-384 and P-521. The 5 December statement from the labs did not name them |
| NIST PQC standards affected | No, per both labs | The statement says the new standards rely on different math |
| Related to Anthropic's lattice cryptography papers | No, per both labs | The statement says they are unrelated |
| Chrome's ECDSA P-256 CA distrust is connected | Not confirmed | Google's 3 December post cites "increased urgency" and "emerging attacks" but does not mention the labs |
| A public attack or exploit | None reported | The labs say there is no immediate threat to the public |

## The Chrome deadline that does exist

Separately, Chrome's security team said on **3 December 2026** that from **15 March 2027** Chrome intends to stop trusting certification authority keys that use **ECDSA P-256** (secp256r1). Sites whose certificates chain to a P-256 CA will get a full-page interstitial unless they install a replacement issued by a CA that does not use a P-256 key, ideally one that is CNSA 1.0 compliant. Google also asks operators to move their own server keys off P-256 and to enable hybrid ML-KEM key agreement (`X25519MLKEM768`). This is a dated, concrete change, whatever its cause.

## Operator actions

The 30 December statement says to migrate to NIST's post-quantum standards on an accelerated timeline. As an interim step, use algorithms that remain approved in NIST's revised cryptographic guidelines. National security systems should use CNSA 2.0, or CNSA 1.0 until CNSA 2.0 is possible. The agencies say to prioritize high-value assets, long-lived sensitive data, keys used for trust infrastructure and authentication, and internet-facing systems.

1. Check every certificate chain you serve for an ECDSA P-256 CA certificate (root, intermediate or cross-sign). `openssl s_client -connect host:443 -showcerts` and `openssl x509 -noout -text` on each CA cert show `ASN1 OID: prime256v1` for P-256. Talk to your CA or host about a replacement chain before 15 March 2027.
2. Turn on hybrid `X25519MLKEM768` key exchange where your TLS stack supports it.
3. Follow NSA's three steps even outside NSS: inventory cryptographic dependencies (public-key algorithms, signatures, firmware validation), assess risk, triage. Put firmware signing and hardware roots of trust first, because they are the hardest to change after purchase.
4. Ask vendors for their PQC roadmap and write CNSA 2.0 or PQC support into new purchases.
5. Use the list in the 30 December government statement rather than rumours about which algorithm "broke".

## Sources

- [Anthropic: Joint statement from Anthropic and OpenAI on recent advances in cryptography (5 Dec 2026)](https://www.anthropic.com/news/joint-statement-cryptography)
- [OpenAI: Joint statement from OpenAI and Anthropic on recent advances in cryptography (5 Dec 2026)](https://openai.com/index/joint-statement-recent-advances-cryptography/)
- [NSA: Advises immediate transition to post-quantum cryptography (2 Dec 2026)](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)
- [Google Chrome Security: Keeping HTTPS connections safe in Chrome (3 Dec 2026)](https://blog.google/security/keeping-https-connections-safe-in-chrome/)
- [BleepingComputer: Anthropic, OpenAI confirm flaws in cryptography securing the internet](https://www.bleepingcomputer.com/news/security/anthropic-openai-confirm-flaws-in-cryptography-securing-the-internet/)
- [CISA: USG Follow-Up Joint Statement on Post Quantum Cryptography (30 Dec 2026)](https://www.cisa.gov/news-events/news/usg-follow-joint-statement-post-quantum-cryptography)
- [NIST: USG Follow-Up Joint Statement on Post Quantum Cryptography (30 Dec 2026)](https://www.nist.gov/news-events/news/2026/12/usg-follow-joint-statement-post-quantum-cryptography)
