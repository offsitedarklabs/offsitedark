---
title: "GL.iNet GoodCloud Compromise: Vendor Confirms the Root Reverse Shells on Customer Routers Were Its Own"
slug: "glinet-goodcloud-router-kvm-compromise-reverse-shells-nov-2026"
date: 2026-11-20
type: news
category: news
tags: [gl-inet, goodcloud, routers, breach, malware, command-injection, supply-chain]
excerpt: "An unauthorized party abused GL.iNet's GoodCloud remote management service in November 2026 to send commands to routers and remote KVMs and plant malware. On 4 December GL.iNet confirmed that reverse shells to 170.39.226.219 on 20 and 21 November were its own remediation. Update firmware, reflash suspect devices, rotate keys. No CVE ID confirmed here. Not in CISA KEV."
source: "GL.iNet"
sourceUrl: "https://www.gl-inet.com/blogs/blog/goodcloud-security-incident-timeline-and-update-2026-12-04"
draft: false
---

## Summary

If you own a **GL.iNet** router or remote KVM that was ever connected to **GoodCloud**, update it and treat it as possibly touched. GL.iNet says an unauthorized party exploited a vulnerability in GoodCloud, its remote management service, to send unauthorized commands to some connected routers and remote KVMs, and that malware was found on some of them. Its own log review traces the first unauthorized activity to **19 November 2026 01:32 UTC**. It fixed a "permission configuration error" in GoodCloud's messaging service on **20 November 05:44 UTC** and issued its first security notice that evening.

The new part, from GL.iNet's **4 December 2026** timeline: the root reverse shells that customers and researchers found calling out to `170.39.226[.]219` were GL.iNet's own investigation and remediation, not the attacker. GL.iNet says it should have said so earlier.

Status: confirmed incident, device count still under investigation. No CVE ID confirmed here, so nothing applies to CISA KEV.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Unauthorized commands sent to devices through GoodCloud | Confirmed by GL.iNet | Routes included the KVM remote terminal service and a router management component used by AstroWarp/SD-WAN |
| Malware on routers and KVMs | Confirmed by GL.iNet | GL.iNet says malware counts and "received unauthorized commands" counts are separate and should not be added up |
| How many devices | Not disclosed | Still under investigation |
| Reverse shells to `170.39.226[.]219` between 20 Nov 19:13 UTC and 21 Nov 12:57 UTC | GL.iNet's own activity, per GL.iNet | Device-initiated TCP to ports `5088`, `30000-46005`, `50000` or `50001`. Port 5088 was used for device repair |
| How GL.iNet reached the routers | Reported by RemoteToHome, not stated by GL.iNet | RemoteToHome says it was the same router flaw the attacker used: a command placed in the address field of a GoodCloud `virtual_ip_info` message, run as root |
| Shells were unencrypted and hijackable | Reported by RemoteToHome | It says the shells were plain text, kept redialing for days on routers that were not restarted, and showed in its lab that one redirect rule on the path returns a root shell. It reports no evidence that anyone did this |
| Older `urandom_seed` malware | Under investigation | GL.iNet released firmware for 10 router models on 1 December for a suspected infection path; relationship to the November incident is not established |
| Computers behind affected KVMs | Under review by GL.iNet | |
| Attribution | Not disclosed | GL.iNet says it notified US law enforcement and is engaging with CISA |

One detail matters for anyone who thinks they were never exposed: GL.iNet says some KVM models have cloud services **enabled by default, even before the device is linked to a cloud account**. No linked account does not prove the device never talked to GoodCloud.

## Why it matters

A cloud management plane that can push root commands to every enrolled device is a single point of compromise for all of them. Here it was used twice: once by the attacker, and once by the vendor to clean up, apparently through the same unchecked command path. If the RemoteToHome analysis holds, the cloud-side fix on 20 November did not close the flaw in the router client itself, which is why the firmware updates matter more than the cloud fix.

It also wrecks simple detection. An IOC list that says "170.39.226[.]219 equals attacker" now produces true hits and vendor hits. Use the time window and ports GL.iNet published to split them, and treat anything outside that window as unexplained.

## Operator actions

1. Update every GL.iNet router and KVM to the minimum firmware listed in GL.iNet's security notice for your exact model.
2. If the device was ever connected to GoodCloud: after updating, change the admin password and replace VPN keys, SSH keys and any other credentials stored on or reachable from it.
3. If you know or suspect access: disconnect it if safe, reinstall official firmware **without keeping settings**, configure it fresh with new credentials, and do not restore a backup taken from the device. GL.iNet warns that an update with settings kept may not remove an attacker's changes.
4. KVM owners: check the attached computer for unfamiliar accounts, software, browser extensions and startup items, and run a full scan.
5. If you do not need GoodCloud, turn off cloud services on the device.
6. Review logs for connections to `170.39.226[.]219`. Inside 20 Nov 19:13 UTC to 21 Nov 12:57 UTC on the listed ports: GL.iNet says that was it. Outside that window: investigate. A clean result from a community check tool does not prove the device is clean.

## Sources

- [GL.iNet: GoodCloud Security Incident, Timeline and Update (4 December 2026)](https://www.gl-inet.com/blogs/blog/goodcloud-security-incident-timeline-and-update-2026-12-04)
- [GL.iNet Community: GoodCloud Security Incident announcement](https://forum.gl-inet.com/t/goodcloud-security-incident-timeline-and-update/73605)
- [RemoteToHome Consulting: gl-security-incident-2026 findings](https://github.com/RemoteToHome-io/gl-security-incident-2026)
- [RemoteToHome Consulting: router reverse shell analysis](https://github.com/RemoteToHome-io/gl-security-incident-2026/blob/main/docs/router-reverse-shell.md)
- [BleepingComputer: GL.iNet admits using reverse shells on routers during breach response (5 December 2026)](https://www.bleepingcomputer.com/news/security/glinet-admits-using-reverse-shells-on-routers-during-breach-response/)
