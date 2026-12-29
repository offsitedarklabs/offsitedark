---
title: "Livewire 4.3.2 to 4.4.13: Unauthenticated PHP Code Execution Through Paginated Components (GHSA-cj62-77f8-5j8p)"
slug: "livewire-paginated-components-unauthenticated-rce-ghsa-cj62-77f8-5j8p"
date: 2026-12-29
type: news
category: news
tags: [livewire, laravel, php, rce, deserialization, ghsa-cj62-77f8-5j8p]
excerpt: "GHSA-cj62-77f8-5j8p (Critical, no CVE) lets an unauthenticated attacker instantiate arbitrary classes in Livewire 4.3.2 through 4.4.13 through any component that uses WithPagination, exposing APP_KEY and running PHP code. Fixed in 4.4.14, no workaround. No reported exploitation. Not in CISA KEV."
source: "Livewire GitHub Security Advisory"
sourceUrl: "https://github.com/livewire/livewire/security/advisories/GHSA-cj62-77f8-5j8p"
draft: false
---

## Summary

If a Laravel app runs **Livewire 4.3.2 through 4.4.13**, upgrade `livewire/livewire` to **4.4.14** now. Livewire's advisory **GHSA-cj62-77f8-5j8p**, rated **Critical**, says an unauthenticated attacker can get the server to sign crafted data that Livewire later trusts as type information during a component update. That lets the attacker instantiate objects of arbitrary classes. With classes that ship with Laravel, Livewire says this can expose the app's `APP_KEY` and configuration, read database records and run arbitrary PHP code. There is no workaround. Status: **Disclosed**. Not in CISA KEV.

## Vulnerability details

| ID | Mechanism | Severity | Affected | Fixed in |
|----|-----------|----------|----------|----------|
| **GHSA-cj62-77f8-5j8p** | Attacker-influenced signed data is trusted as type information on component update, so arbitrary classes get instantiated (CWE-470, CWE-915) | **Critical** (GitHub advisory; no CVSS vector published) | `livewire/livewire` `>= 4.3.2, < 4.4.14` | **4.4.14** |

- An app is affected if an attacker can reach any Livewire component that uses the `WithPagination` trait. That includes components behind open registration.
- No special configuration is needed. Apps in production mode are affected.
- Livewire 3.x and 4.0.0 through 4.3.1 are not affected.
- No CVE ID at check time (29 December 2026), so there is no CVE or NVD record.
- Reported by kryzi (@lukmanazri) and @vicevirus. Published by calebporzio on 29 December 2026.

## Exploitation status

- **Public PoC:** none referenced by the advisory.
- **In the wild:** the advisory does not report exploitation.
- **KEV:** not listed (no CVE ID).
- **Confidence:** High for the facts above, taken from the maintainer's own advisory.

## Operator actions

1. Check the installed version: `composer show livewire/livewire`. Anything from 4.3.2 up to 4.4.13 needs the update.
2. Upgrade: `composer update livewire/livewire` and confirm 4.4.14 or later is in `composer.lock`.
3. Find exposure: `grep -rn "WithPagination" app/` lists the components that make an app reachable.
4. If the app was reachable before you upgraded, Livewire says to rotate `APP_KEY` and every credential in your configuration: database, mail and third-party services. Rotating `APP_KEY` invalidates existing sessions and encrypted values, so plan for that.

## Sources

- [Livewire advisory GHSA-cj62-77f8-5j8p, 29 December 2026](https://github.com/livewire/livewire/security/advisories/GHSA-cj62-77f8-5j8p)
- [Livewire releases](https://github.com/livewire/livewire/releases)
- [The Hacker News: Laravel Livewire patches critical flaw](https://thehackernews.com/2026/12/laravel-livewire-patches-critical-flaw.html)
