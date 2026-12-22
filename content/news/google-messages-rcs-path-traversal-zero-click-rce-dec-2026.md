---
title: "Google Messages: RCS Attachment Path Traversal Chained to Zero-Click Code Execution"
slug: "google-messages-rcs-path-traversal-zero-click-rce-dec-2026"
date: 2026-12-21
type: news
category: news
tags: [google, google-messages, android, rcs, path-traversal, rce, zero-click]
excerpt: "Researcher Gabriele Digregorio chained an RCS attachment path traversal in Google Messages into zero-click native code execution inside the app, tested on a Pixel 9 Pro XL. By his analysis the entry point is fixed for everyone from version code 328483063. No CVE or CVSS score is assigned, and no in-the-wild use is reported."
source: "Tower of Hanoi"
sourceUrl: "https://towerofhanoi.it/writeups/google-messages-rcs-rce/"
draft: false
---

## Summary

Update **Google Messages** from the Play Store. On 21 December 2026, Gabriele Digregorio published a chain that turns crafted RCS messages into native code execution inside the app, with no tap from the victim. It starts with a path traversal: the app saved an incoming attachment under the sender's filename without removing path characters.

He reports that the entry point is closed in current builds. The PoC code is private for now, but he plans to publish it in the coming weeks. Status: **Disclosed**.

## How the chain works

1. A crafted RCS attachment filename writes files outside the attachment folder. Incoming attachments download in the background by default.
2. The planted files include forged settings for the on-device spam classifier.
3. When Android next starts the app process, it loads those settings.
4. A message from a non-contact triggers the classifier, which loads the planted components.
5. Code runs in the embedded TinyScheme interpreter. A heap out-of-bounds write then takes it to native code.

The result is code execution **inside the Google Messages process**. The write-up does not claim a sandbox escape or full device takeover. The attacker needs a working RCS identity and must send through the RCS service directly.

## What was fixed

These version codes are the researcher's best-effort reconstruction from 47 public builds, made with an LLM's help. He asked Google to confirm them and got no reply.

| Part of the chain | Changed? | Version code |
|-------------------|----------|--------------|
| Attachment filename traversal | Yes | `323428063` behind a flag, `328483063` for everyone |
| TinyScheme component | Yes, now rejected | `329290063` |
| Old TensorFlow Lite component format | Yes, now rejected | `329290063` |
| Second path traversal, in Mobile Data Download | No | Still present |
| `STRING_PROJECTION` memory corruption | No | Still present |

The two remaining bugs were reached through the entry point that is now closed. They would matter again if someone finds another way to write files into the app's storage.

## Exploitation status

- **In the wild:** none reported.
- **Public PoC:** not released at check time. The write-up is detailed.
- **Tested on:** Pixel 9 Pro XL, Android 17, Google Messages version code `322065063`. The traversal was also confirmed statically in one Wear OS build.
- **CVE:** none assigned. The researcher asked Google and got no answer.
- **Confidence:** Medium. There is one primary source, and he says Google accepted the report on 23 September and paid a $5,000 novelty bonus.

## Operator actions

1. Update Google Messages to version code **329290063** or later. It has both the entry-point fix and the component changes.
2. Check a device with `adb shell dumpsys package com.google.android.apps.messaging | grep versionCode`.
3. In MDM, force the app update. This fix ships through the Play Store, not the monthly Android patch, so patch level tells you nothing here.
4. If you cannot update a high-risk device, turning off RCS chats should remove the delivery path. That is our reading of the chain, not Google guidance.

## Sources

- [Tower of Hanoi: From RCS Path Traversal to Zero-Click RCE in Google Messages](https://towerofhanoi.it/writeups/google-messages-rcs-rce/)
- [The Hacker News: Researcher chains RCS attachment flaw to zero-click code execution](https://thehackernews.com/2026/12/researcher-chains-rcs-attachment-flaw.html)
