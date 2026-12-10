---
title: "Zveare Discloses Broken Authorization in Border and Immigration Systems of Six Countries, Nigeria Worst Hit"
slug: "zveare-god-mode-at-the-border-six-countries-immigration-systems-dec-2026"
date: 2026-12-10
type: news
category: news
tags: [zveare, black-hat-europe, nigeria, border-control, passports, auth-bypass, info-disclosure, disclosure]
excerpt: "Researcher Eaton Zveare disclosed broken authorization in passport, visa and border systems in Nigeria, Ethiopia, Fiji, Ghana, Sri Lanka and Zambia at Black Hat Europe on 10 December 2026. He says all flaws are fixed and found signs others got in first in Nigeria and Sri Lanka. Coordinated disclosure, not a criminal leak. No CVE assigned. Not in CISA KEV."
source: "Eaton Zveare"
sourceUrl: "https://eaton-works.com/2026/12/10/god-mode-at-the-border/"
draft: false
---

## Summary

On **10 December 2026**, independent researcher **Eaton Zveare** presented "God Mode at the Border" at Black Hat Europe in London and published a write-up of the same name. He found broken authorization in the passport, visa and immigration systems of **Nigeria, Ethiopia, Fiji, Ghana, Sri Lanka and Zambia**. Nigeria was the worst affected. Zveare says every flaw is now fixed and that there is no active threat.

This is a coordinated vulnerability disclosure by a researcher. It is not a criminal group dumping stolen data. vx-underground posted "Nigeria's border control system compromised" the same afternoon, and the Telegraph headlined it as hackers posting passports. Neither wording matches the sources: the images and the findings come from Zveare's own write-up, and no criminal actor has claimed a breach of these systems.

**Status: Disclosed.** **Confidence: High** for the technical findings and the scale figures (the researcher's own write-up agrees with WIRED, TechCrunch and Businessday NG). Confidence is lower for what any individual record contained and for any passport image circulating on X, covered below.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| What was found | Disclosed by Zveare | Missing or client-side-only authorization in back offices and APIs, so a normal browser plus edited page code was enough |
| Were the flaws fixed | Stated by Zveare | Fiji CERT told WIRED the matters raised "have been addressed." The other countries have not commented |
| Did someone else get in first | Signs found, actor unknown | Nigeria's BMIS AI assistant logs and a defacement in Sri Lanka's RCMS. See below |
| Were affected people told | Not stated | None of the six countries said whether people will be notified (WIRED) |
| Official responses | Mostly silent | NIS and ngCERT did not answer WIRED, and an NIS official told Punch he had not seen the research. The UK Government statement is below |
| Are the passport images on X genuine | Not established | See "The passport images" below |
| Was data copied in bulk | Not known | Zveare shows access, not exfiltration by anyone else |

## What Zveare found in Nigeria

All figures are Zveare's, repeated by WIRED, TechCrunch or Businessday NG where noted.

| System | Reach |
|--------|-------|
| International Passport Backoffice | 830k passport applications across 54 embassies, with the ability to approve or deny them |
| Domestic Passport Backoffice (and Admin) | 2.47 million applications since 13 November 2023, refunds and booklet fee settings, vetting and creation at NIS headquarters |
| Newworks Backoffice and Config | 830k international passport, 404k visa and 304k e-visa applications, 262k visa on arrival applications, global fee settings, and the option to suspend embassies (not attempted) |
| Passport Production Dashboard (Iris Smart Technologies) | Open registration, then production statistics |
| Biopulse Insight | Immigration dashboards that needed no login |
| Border Management Information System (BMIS) | Traveler lookup, a real-time entry and exit list, a 1,278-person watchlist, 5 million advance passenger information records, nearly 13k work permits, nearly 50k e-CERPAC residence permits, 1.4k ECOWAS ID card applications, and eGate data on nearly 189k Nigerians. Zveare says he could have flagged a traveler for investigation (not attempted) |

**A count that does not add up.** Zveare's summary and the news say 830k applications for the international passport back office. His own walkthrough shows 370k across the 54 embassies (121k for London as of 30 January 2026). The 830k figure also appears for the Newworks Backoffice. We could not reconcile the two.

**How it worked, at a high level.** The passport back offices checked access in the browser. Zveare made a normal applicant account on the public site, then edited the back office's client-side token and role handling so the staff dashboard loaded. BMIS answered its traveler lookup without any authentication, and its login handler could be made to accept any response. BMIS had MFA, IP and country restrictions and geofencing, and none of it stopped this. TechCrunch reports the bugs were in the login pages' web code, not on the servers. Dark Reading lists the classes as broken object-level authorization, broken function-level authorization and missing authentication. Exploit code changes are deliberately not reproduced here.

BMIS was found in August 2026, and Zveare says it looks like a new "vibe-coded" system that went online over the summer. That is his read, not a confirmed fact about how it was built.

## The other five countries

| Country | System | Reach, per Zveare |
|---------|--------|-------------------|
| Ethiopia | E-Visa admin portal | About 1.3 million e-visa applications, plus approve, deny, fee and validity changes. Reported 22 February, fixed 11 June |
| Fiji | ImmiHub | 24k to 26k visa and permit applications (the write-up gives both). Verification codes and the OTP came back in API responses. Reported 4 February, fixed 12 October |
| Ghana | eCIMS visa admin | Up to 1.5 million visa applications, unauthenticated APIs, unsalted MD5 passwords. Taken down in March, replaced in May |
| Sri Lanka | Readmission Case Management System | About 40k deportation and readmission cases, plaintext passwords returned by an API. Fixed in two days after he reached the contractor |
| Zambia | ZIMS web service | Search by name returned passport details and photos. The contractor's listing suggests over 1 million records. Taken down in three days |

WIRED adds data on more than 1,200 North Koreans across the Nigerian, Ethiopian and Zambian exposures. CERTs in Ethiopia, Sri Lanka, Zambia and Ghana did not respond to Zveare, so he found contractors directly.

## Signs someone got there first

- **Nigeria:** later chats with the BMIS AI assistant showed someone trying to pull sensitive data, and in some cases getting e-visa data. Zveare writes that if they could use the assistant, "they probably had access to everything else too." That is his inference. Who it was, when, and what they took is unknown.
- **Sri Lanka:** an agency profile in the RCMS carried a defacement signed **UnM@SK**. This is Sri Lanka, not Nigeria.

Zveare told WIRED: "This is one of the few cases where I did find that people had gotten there before me in at least two cases."

## Timeline

- **Fall 2025:** Zveare finds the Nigerian passport back office through a Bing search.
- **8 December 2025:** he reports to a contact at US CISA, who relays it to ngCERT.
- **12 to 14 December 2025:** the NIS announces "routine maintenance" on its passport platform (window per Punch). Zveare says Nigeria took the passport systems offline in response and fixed many issues in that downtime. The link between the notice and his report is his account.
- **9 September 2026:** all responsible parties are told about the Black Hat briefing.
- **10 December 2026:** talk, write-up, and coverage from WIRED, TechCrunch and others.

## Who is named, and by whom

- **Zveare's write-up** names Prince Harry, Meghan Markle and Prince Edward, the Queen of Denmark, the Crown Princess of Sweden, Narendra Modi, Bill Gates and Sam Altman. It also has sections for UK prime ministers and UK national security advisers, but those names are only in redacted images, not in text.
- **Tony Blair and Boris Johnson** are named by [Businessday NG](https://businessday.ng/technology/article/security-flaws-expose-millions-of-travellers-world-leaders-royals-across-six-countries/), [Punch](https://punchng.com/bill-gates-presidents-passports-exposed-via-nigerias-immigration-system-report/) and IBTimes UK as among those exposed.
- **Jonathan Powell**, the UK national security adviser, is named by the Telegraph. We found no second outlet. WIRED and TechCrunch say national security advisers were exposed but do not name the British ones.
- OpenAI confirmed to WIRED that Altman was affected and has replaced his passport.

## UK Government response

The Telegraph reports Downing Street said security officials are "urgently investigating." Its spokesman is quoted as saying: "We are urgently investigating a potential breach of British nationals' data from international databases. While that investigation continues, it would be inappropriate to comment further." The article is paywalled; we read the syndicated copy on Yahoo News UK. Spokesmen for the Sussexes, Blair and Johnson declined to comment, per the Telegraph. No statement from the FCDO or Home Office by name, and none from NIS or ngCERT, as of 4:30 PM CT on 10 December.

## The passport images

Images claiming to show passports of Blair, Johnson, the Sussexes and others are circulating on X. They are unverified. Replies under vx-underground's post call some of them fake, citing royal titles in the surname field and name order. Title placement alone does not settle it. [HM Passport Office guidance](https://www.gov.uk/government/publications/titles-included-in-passports/titles-accessible) puts titles of nobility in the surname field for people entitled to them, with an observation. [ICAO Doc 9303 Part 3](https://www.icao.int/sites/default/files/publications/DocSeries/9303_p3_cons_en.pdf) says prefixes and suffixes including titles "should not" appear in the visual zone unless the issuing state treats them as legally part of the name, which is a "should not" and not a ban. Zveare says his own examples are redacted. We did not view or save any passport image and publish none here.

## Operator actions

1. **Enforce authorization on the server, per object and per role.** Every bypass here came down to the browser deciding who the caller was, or no check at all. A working identity provider does not help if the API ignores the token and roles.
2. **Keep staff back offices off the open internet.** Zveare found the first one with a search engine. Use VPN, server-enforced IP allowlists or private networks.
3. **Do not count on MFA, IP limits or geofencing** to cover a missing API check. BMIS had all three.
4. **Log and review AI assistants wired into back-office APIs.** Here the assistant's chat history was the evidence of earlier access.
5. **Review every contractor portal** the same way as your own, and give each one a disclosure channel and a working CERT contact.
6. **Publish honest incident notices** and say whether affected people will be told.
7. **If you applied for a Nigerian passport or visa abroad, or flew into Nigeria in recent years,** expect phishing that uses real travel details.

## Sources

- [Eaton Zveare: God Mode at the Border (10 December 2026)](https://eaton-works.com/2026/12/10/god-mode-at-the-border/)
- [WIRED: The Passport Data of World Leaders Was Exposed by Flaws in Border Systems](https://www.wired.com/story/passport-data-for-world-leaders-and-top-executives-exposed-by-flaws-in-6-countries-border-systems/)
- [TechCrunch: Government immigration systems around the world exposed millions of people's passports and travel data](https://techcrunch.com/2026/12/10/government-immigration-systems-around-the-world-exposed-millions-of-peoples-passports-and-travel-data/)
- [Businessday NG: Security flaws expose millions of travellers, world leaders, royals across six countries](https://businessday.ng/technology/article/security-flaws-expose-millions-of-travellers-world-leaders-royals-across-six-countries/)
- [Punch: Bill Gates, presidents' passports exposed via Nigeria's immigration system](https://punchng.com/bill-gates-presidents-passports-exposed-via-nigerias-immigration-system-report/)
- [Telegraph via Yahoo News UK: Hackers 'post Harry and Meghan's passport online'](https://uk.news.yahoo.com/hackers-post-harry-meghan-passport-213156840.html)
- [Dark Reading: 'God Mode' Flaws Could Wreak Border-Control Havoc (24 November 2026)](https://www.darkreading.com/vulnerabilities-threats/god-mode-flaws-wreak-border-control-havoc)
