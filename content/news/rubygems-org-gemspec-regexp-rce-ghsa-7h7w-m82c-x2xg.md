---
title: "RubyGems.org gemspec !ruby/regexp RCE (GHSA-7h7w-m82c-x2xg)"
slug: "rubygems-org-gemspec-regexp-rce-ghsa-7h7w-m82c-x2xg"
date: 2026-11-26
type: news
category: news
tags: [rubygems, ruby, rce, supply-chain, ghsa-7h7w-m82c-x2xg]
excerpt: "Authenticated RubyGems.org gem push accepted !ruby/regexp gemspec tags and compiled attacker regexes before ownership checks. Critical GHSA; RCE shown on Ruby 4.0.9 in local tests. Not in CISA KEV."
source: "RubyGems.org"
sourceUrl: "https://github.com/rubygems/rubygems.org/security/advisories/GHSA-7h7w-m82c-x2xg"
draft: false
---

## Summary

On **26 November 2026** RubyGems.org published **[GHSA-7h7w-m82c-x2xg](https://github.com/rubygems/rubygems.org/security/advisories/GHSA-7h7w-m82c-x2xg)**: Critical authenticated remote code execution in the gem-push path. `GemValidator` ignored the `!ruby/regexp` YAML tag during schema validation; Psych then deserialized attacker-controlled regular expressions. Any account with a push-capable API key could hit `POST /api/v1/gems` before gem-name ownership checks. On **Ruby 4.0.9**, chaining with a regexp-compiler memory-corruption bug achieved RCE in **local testing** (advisory). No CVE ID is stated on the advisory page checked. No numeric CVSS string was published on that page (severity: Critical). **Not in CISA KEV** (catalog 2026.11.30).

## Details

Fix: remove `!ruby/regexp` from ignored tags so validation rejects regexp-tagged fields with HTTP 422 before deserialization. Advisory states a review of production telemetry and **29,100** gems published **5 October–4 November 2026** found **no direct evidence of exploitation**, while noting log retention limits cannot fully rule out earlier attempts. Patched versions field shows server-side remediation (advisory “Patched versions: None” for the package coordinate — the service was fixed in place).

## Mitigation

No end-user gem install action remediates the hosted validator; operators of **private RubyGems.org mirrors / forks** should ensure the same `!ruby/regexp` rejection is present. Rotate push API keys if compromise of the upload workers is suspected in your threat model. Official RubyGems.org reports the service-side fix landed with the advisory.

## Sources

- [GHSA-7h7w-m82c-x2xg](https://github.com/rubygems/rubygems.org/security/advisories/GHSA-7h7w-m82c-x2xg)
