---
title: "Device-Code Phishing Registers 468 Rogue Entra Devices in 305 Organizations: Delete the Device, Not Just the Password"
slug: "entra-device-code-phishing-rogue-device-registrations-huntress"
date: 2026-12-04
type: news
category: news
tags: [microsoft-365, entra-id, device-code-phishing, roadtools, prt, huntress, persistence, identity]
excerpt: "Huntress reports an active campaign that used device-code phishing to register 468 rogue Windows devices on 326 identities in 305 organizations during November 2026. The devices hold Primary Refresh Tokens that survive password resets. Look for MH- plus 16 hex device names and build 10.0.19041.928. No CVE. Not in CISA KEV."
source: "Huntress"
sourceUrl: "https://www.huntress.com/blog/device-code-phishing-m365-registrations"
draft: false
---

## Summary

Huntress published research on **3 December 2026** about an active **device-code phishing** campaign against Microsoft 365. In November 2026 it saw **468 rogue device registrations on 326 identities in 305 organizations**. After a victim approves the attacker's sign-in code, the attacker registers a Windows device in the victim's Entra ID tenant and gets a **Primary Refresh Token (PRT)**. That token gives single sign-on to Microsoft 365 apps and keeps working after a password reset.

No CVE is involved, so there is nothing to patch and nothing to list in CISA KEV. Status: **Actively Exploited** (Huntress is tracking it as ongoing). Huntress has not named a threat actor.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Scale | Reported by Huntress | 468 registrations, 326 identities, 305 organizations, November 2026. This is Huntress partner telemetry, not a global count |
| Device naming | Reported by Huntress | Most devices are named `MH-` plus 16 uppercase hex characters and report Windows build `10.0.19041.928`, the default hardcoded in the public ROADtools toolkit. No hardware identifiers |
| Access after registration | Reported by Huntress | Sign-ins to Azure Active Directory and Microsoft Office, often followed by OneDrive, SharePoint or Exchange. Huntress says the objective appears to be data theft |
| Data actually taken | Not stated | Huntress does not say what was taken from any organization |
| Lure | Reported by Huntress | An Adobe-protected NDA theme in the cases it analyzed |
| Infrastructure | Reported by Huntress | Device-code sign-ins from residential proxy networks, mostly US and UK, with no IP serving more than two victims. A separate set of five datacenter IPs did scripted sign-ins with `python-requests/2.32.5` |
| Attribution | Not made | Huntress notes the chain matches Microsoft's February 2025 Storm-2372 reporting but says the overlap does not tie the campaign to that or any named actor |
| Related clusters | Reported by Huntress | Two other naming patterns (`DESKTOP-` plus six characters after a username-based device name, and `Device-` or `GraphSpy-Device`) may or may not be the same actor |

## Why a password reset is not enough

The PRT comes from the phished token, not from the password. Huntress says Microsoft invalidates a PRT on a password change only when the token was obtained with the password. A PRT can also satisfy Conditional Access rules that require a registered device. The rogue device has to be deleted.

## Operator actions

1. Search Entra audit logs for device registrations named `MH-` plus 16 hex characters, or with build `10.0.19041.928`, `10.0.19045.2006`, `10.0.19045.0` or `10.0.26100` and no hardware identifiers.
2. Search sign-in logs, interactive and non-interactive, for device-code authentications. A pivot from a normal user agent to `python-requests` or `node` is a Huntress hunt pattern.
3. Search sign-in logs for the five datacenter IPs Huntress lists: `181.214.147.42`, `92.62.251.249`, `37.252.11.196`, `146.103.38.149`, `193.109.193.166`. Do not rely on IP blocklists for the residential proxy sign-ins.
4. If you find a rogue device: delete it in Entra ID, revoke the user's sessions, reset credentials, review registered devices and MFA methods, and check for suspicious inbox rules.
5. Prevention from Huntress: limit who can register or join devices and how many per user, and require MFA to register a device.

## Sources

- [Huntress: M365 Device Code Phishing Campaign Leads to Hundreds of Rogue Entra ID Registrations (3 December 2026)](https://www.huntress.com/blog/device-code-phishing-m365-registrations)
- [BleepingComputer coverage (3 December 2026)](https://www.bleepingcomputer.com/news/security/device-code-phishing-campaign-plants-rogue-devices-in-305-entra-tenants/)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json) (no CVE applies)
