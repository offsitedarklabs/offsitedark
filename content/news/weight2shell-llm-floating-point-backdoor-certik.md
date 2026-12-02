---
title: "Weight2Shell: CertiK Shows Floating-Point Drift Can Gate LLM Backdoors"
slug: "weight2shell-llm-floating-point-backdoor-certik"
date: 2026-11-25
type: news
category: news
tags: [weight2shell, llm, backdoor, floating-point, certik, ai-security]
excerpt: "CertiK’s Weight2Shell research (25 Nov 2026) shows floating-point differences across GPUs/CPUs can gate open-weight LLM backdoors so the same weights refuse on one device and act on another; not in CISA KEV."
source: "CertiK"
sourceUrl: "https://www.certik.com/resources/blog/weight2shell-how-floating-point-differences-can-trigger-llm-backdoors"
draft: false
---

## Summary

On **25 November 2026**, **CertiK** published **Weight2Shell**: research showing that **floating-point differences** between accelerators (their experiments include A100 vs Mac) can be used as a **gate** for open-weight LLM backdoors. The same weight file may refuse or behave benignly on one machine and take a malicious action path on another — undermining the assumption that “identical weights ⇒ identical model.”

This is a **research demonstration**, not a CVE against a named product line. Relevance rises as more teams self-host open-weight models that drive agents with tool/command execution.

## Details

CertiK walks through reproducible floating-point differences, neuron-level gating, training a gate that changes refusal vs action, and an experiment path from answer-shaping to tool-request suppression/activation. Audit guidance in the post: evaluate the model **on the hardware where it will run**, not only on a lab GPU.

OFFSITE.DARK does not reproduce training recipes or backdoor payloads.

## Status

Primary source is CertiK’s **25 November 2026** blog. No CISA KEV entry applies.

## Mitigation

1. For agentic / tool-using deployments, security-evaluate models on **production inference hardware**.
2. Prefer signed, provenance-tracked weights; treat untrusted fine-tunes as high risk.
3. Constrain tool permissions and require human approval for high-impact actions regardless of model “alignment” claims.

## Sources

- [CertiK — Weight2Shell](https://www.certik.com/resources/blog/weight2shell-how-floating-point-differences-can-trigger-llm-backdoors)
