---
title: "hotd0g: Researcher Publishes iOS Sandbox Escape Zero-Day for iOS 15.0 to 27.3"
slug: "hotdog-ios-sandbox-escape-zero-day-dec-2026"
date: 2026-12-11
type: news
category: news
tags: [apple, ios, sandbox-escape, zero-day, privilege-escalation]
excerpt: "Researcher lostfnm published hotd0g, an iOS app sandbox escape the author calls a zero-day, affecting iOS 15.0 to 27.3 (RC). It chains a missing access check in siriactionsd bookmark resolution with a PhotosFileProvider path traversal, letting an app read and write mobile-owned files under Containers, Media and Library. Reported to Apple on 24 July 2026. No CVE. Not in CISA KEV."
source: "lostfnm (researcher)"
sourceUrl: "https://github.com/lostfnm/hotd0g"
draft: false
---

## Summary

On **11 December 2026** a researcher publishing as **lostfnm** released **hotd0g**, a write-up and code for an app sandbox escape on iOS. The README says it works on **iOS 15.0 to 27.3 (RC)** and that it is a zero-day. The author says the bug was reported to Apple on 24 July 2026 and was still unfixed.

The escape lets an app read and write `/private/var/mobile/Containers`, `/private/var/mobile/Media` and `/private/var/mobile/Library`, and anything mobile-owned under them. The author excludes Keychain, TCC and live Health data. The code was not built or run here.

Status: **Disclosed**, public code, zero-day per the researcher. No CVE assigned. Not in CISA KEV catalog `2026.12.15`, checked 16 December 2026.

## Vulnerability details

Per the researcher's write-up:

- `siriactionsd` runs as `mobile` with sandbox exceptions and exposes the XPC interface `VCVoiceShortcutManagerXPCInterface`.
- Its method `resolveBookmarkData:completion:` resolves bookmark data supplied by the caller and returns a sandboxed URL wrapper. Unlike a similar method in the same interface, it does not check `allowFileBookmarksAccess`.
- The FileProvider identifier inside the bookmark carries an HMAC blob. The author says `siriactionsd` resolves it on a path that never checks the blob, so the provider and item can be swapped.
- Switching the provider to `PhotosFileProvider` and using a `../` path in the item reaches app containers and Media. A `LocalStorage` variant reaches `Library`.

The attack needs an app already running on the device.

## Exploitation status

- **Public code:** yes, in the researcher's repository. Not downloaded, built or validated here.
- **In the wild:** no reports found.
- **Fix:** none announced by Apple at check time. Apple has not commented publicly in sources reviewed here.
- **Confidence:** High that the research was published. Medium on impact, which rests on the researcher's claims.

## Operator actions

1. Limit sideloaded and untrusted apps on managed iPhones and iPads.
2. Keep devices on the latest iOS and watch Apple's security releases for a fix.
3. Treat data in app containers as readable by a malicious app on an affected device until Apple ships a fix.

## Sources

- [lostfnm/hotd0g README (GitHub)](https://github.com/lostfnm/hotd0g)
- [The Register: Researcher forfeits bug bounty, publishes iOS sandbox escape zero day (15 December 2026)](https://www.theregister.com/security/2026/12/15/researcher-forfeits-bug-bounty-publishes-ios-sandbox-escape-zero-day/5316850)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
