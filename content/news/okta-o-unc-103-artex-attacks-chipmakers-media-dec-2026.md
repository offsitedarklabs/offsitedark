---
title: "Okta Tracks State-Aligned O-UNC-103 Using ARTEX AI Framework Against US Chipmakers and Media"
slug: "okta-o-unc-103-artex-attacks-chipmakers-media-dec-2026"
date: 2026-12-21
type: news
category: news
tags: [artex, okta, o-unc-103, ai-agents, identity, threat-intel, actively-exploited]
excerpt: "Okta Threat Intelligence published an advisory on 21 December 2026 tracking active threat cluster O-UNC-103 using the ARTEX agentic offensive framework against US semiconductor makers, federal regulators, and US/UK media. Compromises relied primarily on stolen privileged API, service-account, and session tokens paired with MFA bypass or web access-control gaps."
source: "Okta Threat Intelligence"
sourceUrl: "https://www.okta.com/blog/threat-intelligence/state-aligned-artex-operator-targets-chipmakers-and-newsmakers/"
draft: false
---

## Summary

On 21 December 2026, **Okta Threat Intelligence** published an advisory detailing an active intrusion cluster tracked as **O-UNC-103** that uses agentic offensive frameworks (AOFs), including **ARTEX**, against organizations concentrated in the US semiconductor, federal regulatory, telecom, and US/UK media sectors. Okta assesses that the cluster is likely aligned with the interests of the People's Republic of China (PRC). While earlier reporting covered [FBI FLASH warnings on ARTEX intrusions](/signals/artex-fbi-flash-agentic-intrusions), Okta's identity telemetry highlights a clear operational pattern: in every observed compromise, the attacker's agents already held stolen privileged credentials (API tokens, service account tokens, or session tokens) and combined them with identity misconfigurations such as unintended MFA bypass rules or broken web application access controls. Status: **Actively Exploited**.

## Campaign details

- **Cluster:** `O-UNC-103` (Okta Threat Intelligence; assessed as likely aligned with PRC interests).
- **Tooling:** Agentic offensive frameworks (AOFs), including **ARTEX**.
- **Targeted sectors:** US semiconductor designers, foundries, and hardware suppliers; datacenter and semiconductor software suppliers; rare earth mineral suppliers; AI and quantum computing investment vehicles; US federal regulators; US think-tanks and political organizations; telecommunications carriers; professional services firms; research institutions; and media organizations in the US and UK.
- **Initial access and identity patterns:** Compromises consistently involved pre-existing stolen privileged credentials (API tokens, service-account tokens, or session tokens) alongside identity misconfigurations such as unintended MFA bypass conditions or broken web app access control. Okta notes it did not have direct visibility into how the tokens were originally stolen (historically via infostealers, accidental exposure, or supply-chain compromise).
- **Infrastructure noted by Okta:** Two primary IP addresses drove most attacks: one assigned to **CTG Server Limited (AS152194)** (part of a discontiguous subnet commonly tied to browser automation tools and ARTEX services) and a datacenter IP assigned to **Hostinger Operations UAB (AS47583)**.

## Exploitation status

- **In the wild:** Confirmed active as of December 2026 by Okta Threat Intelligence.
- **Confidence:** High for the activity, targeting, and identity TTPs (primary vendor telemetry from Okta Threat Intelligence); Medium for state attribution (Okta assesses likely PRC-interest alignment).

## Operator actions

1. Audit all privileged API tokens, service-account tokens, and long-lived session tokens; shorten lifetimes, enforce IP/network bindings where supported, and rotate any token with broad scope.
2. Review identity provider MFA policies for unintended bypass rules, legacy protocol fallbacks, or excluded service accounts.
3. Hunt authentication and web application logs for automated or rapid sequential access originating from **AS152194** (CTG Server Limited) and **AS47583** (Hostinger Operations UAB) using valid privileged tokens.
4. Enforce phishing-resistant MFA and strict access controls on exposed administrative web applications.

## Sources

- [Okta Threat Intelligence: State-aligned ARTEX operator targets chipmakers and newsmakers](https://www.okta.com/blog/threat-intelligence/state-aligned-artex-operator-targets-chipmakers-and-newsmakers/)
- [Okta Security Summary: O-UNC-103 / ARTEX](https://sec.okta.com/articles/state-aligned-artex-operator-targets-chipmakers-media/)
