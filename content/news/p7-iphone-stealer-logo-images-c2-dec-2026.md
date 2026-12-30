---
title: "P7 iPhone Stealer Hides Command Servers in Brand Logo Images"
slug: "p7-iphone-stealer-logo-images-c2-dec-2026"
date: 2026-12-29
type: news
category: news
tags: [apple, ios, malware, stealer, darksword, coruna]
excerpt: "iVerify reports that the P7 iPhone stealer reads its command server list from brand logo images in cloud storage. Thousands of infected iPhones in more than 90 countries sent data to servers shared with a second stealer. Update iOS. Not in CISA KEV."
source: "iVerify"
sourceUrl: "https://www.iverify.com/blog/iphone-stealer-hides-server-list-nike-facebook-telegram-logos"
draft: false
---

## Summary

iVerify reported on 29 December 2026 on an active campaign using P7, an iPhone stealer delivered by an exploit kit derived from DarkSword. P7 steals saved passwords, cryptocurrency wallet data and WeChat messages. iVerify observed network traffic in late December from infected iPhones and identified thousands of infected devices across more than 90 countries and territories.

Status: **Actively Exploited**, based on iVerify's observations. No specific CVE is named for this campaign.

## Vulnerability details

- Earlier versions of P7 stored the server address in the malware. The new version downloads a 512 by 512 PNG image, copies of Nike, Facebook or Telegram logos, and reads an encrypted server list from the image pixels.
- The images were stored in 25 buckets: six on Amazon Web Services, six on Alibaba Cloud and 13 on Tencent Cloud. iVerify says Report URI recovered the stealer and first decoded the images.
- The same servers collect data from a second stealer on older iPhones, which iVerify links to the Coruna exploit kit with high confidence.
- AWS disabled its six buckets. The 19 Alibaba and Tencent buckets were still online when iVerify published.
- Each image represents a channel or customer account. iVerify and Report URI identified 36 such channels in total.

## What is confirmed and what is not

| Question | Status | Notes |
|---|---|---|
| Are iPhones infected? | Confirmed by iVerify | iVerify observed traffic to upload servers and assesses with high confidence that most comes from infected phones |
| Who operates the campaign? | Not named | iVerify assesses with moderate confidence that the actor is financially motivated and likely based in mainland China |
| Are all buckets offline? | No | Alibaba and Tencent buckets remained online at publication |

Confidence: High that the campaign exists. iVerify and Report URI decoded the same server lists independently.

## Operator actions

1. Require iOS 27.3.1, or iOS 18.7.13 on iPhones that cannot run iOS 27. Older iPhones need iOS 16.7.16 or iOS 15.8.8.
2. Search DNS and proxy logs from 19 June 2026 onward for the 25 bucket hostnames in iVerify's report. A match from an iPhone strongly suggests the stealer ran. No match does not clear a phone, because some related stealers use public DNS resolvers directly.
3. Block the listed servers and exact bucket hostnames. Do not block the shared Amazon, Alibaba or Tencent parent domains.
4. On managed networks, block or log direct DNS queries from phones to outside resolvers. Check for HTTPS connections from iPhones to ports 20110 and 20120.
5. Treat a match as a compromise. Change passwords from another device and move cryptocurrency to a new wallet with a new recovery phrase, created on a clean device.
6. iVerify says restarting the phone stops the iOS 18 stealer but does not undo theft that already happened.

Related: [Optimizely Web Experimentation incident](/signals/optimizely-web-experimentation-cve-2026-132224), which also mentions Coruna and DarkSword exploit chains.

## Sources

- [iVerify: iPhone Stealer Hides Its Server List](https://www.iverify.com/blog/iphone-stealer-hides-server-list-nike-facebook-telegram-logos)
- [The Hacker News report](https://thehackernews.com/2026/12/thousands-of-iphones-infected-with.html)
