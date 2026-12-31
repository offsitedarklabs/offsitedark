---
title: "Zoho Confirms Attackers Copied Customer Records From Compromised Employee Accounts"
slug: "zoho-customer-records-breach-dec-2026"
date: 2026-12-30
type: news
category: news
tags: [zoho, breach, social-engineering, data-theft]
excerpt: "Zoho confirmed that attackers copied customer contact, subscription and billing records after compromising two employee accounts through social engineering. Zoho says application data and login credentials were not exposed. No software fix applies. Not in CISA KEV."
source: "Zoho"
sourceUrl: "https://www.zoho.com/blog/general/security-notice.html"
draft: false
---

## Summary

Zoho confirmed on 30 December 2026 that attackers copied information from the system where it keeps customer records. The attackers used social engineering to compromise the work accounts of two Zoho employees, and one of those accounts copied the data. Zoho says it has shut off that access and secured both accounts. Status: **Actively Exploited**, confidence Medium, based on Zoho's notice.

## What is confirmed and what is not

| Question | Status | Notes |
|---|---|---|
| How did the attackers get in? | Confirmed by Zoho | Social engineering against two employees compromised their work accounts |
| What may have been exposed? | Listed by Zoho | Names, job titles, email addresses, phone numbers, company names and addresses; subscription, renewal, invoice, payment and contract details; records of sales and support interactions |
| Was data stored in Zoho applications exposed? | Zoho says no | Zoho also says login credentials, including password hashes and tokens, and card and bank account numbers were not exposed |
| How many customers are affected? | Not stated | Zoho says it is notifying affected customers directly |
| Who carried out the attack? | Not stated | Zoho named no attacker; its investigation continues |
| Is there a CVE? | No | The incident does not involve a disclosed software vulnerability. Not in CISA KEV catalog `2026.12.30` |

Zoho warns that attackers could use these details to impersonate Zoho, a supplier or a colleague, for example by quoting a real invoice or renewal date in a payment request.

## Operator actions

1. Share Zoho's notice with your finance team and the people who manage your Zoho account.
2. Check payment requests before paying. Zoho asks customers to ignore any message or call asking for payment to a different bank account or by another payment method.
3. Ignore suspicious or unsolicited messages and calls that appear to come from Zoho. Verify unusual requests through a contact you already know.
4. Zoho says it never asks for passwords, one-time codes or backup codes by phone or email, never asks users to approve a sign-in they did not start, and never asks for payment to a personal account, by gift card or in cryptocurrency.
5. Direct questions to `breach-notification@zohocorp.com`. Zoho's US number in the notice only receives calls, so a call appearing to come from that number is not from Zoho.

## Sources

- [Zoho security notice, 30 December 2026](https://www.zoho.com/blog/general/security-notice.html)
- [The Hacker News: Zoho confirms hackers stole customer data](https://thehackernews.com/2026/12/zoho-confirms-hackers-stole-customer.html)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
