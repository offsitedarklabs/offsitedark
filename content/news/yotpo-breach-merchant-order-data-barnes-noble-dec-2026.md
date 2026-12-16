---
title: "Yotpo Breach Exposes Shopper Order Data at Merchants Including Barnes & Noble"
slug: "yotpo-breach-merchant-order-data-barnes-noble-dec-2026"
date: 2026-12-10
type: news
category: news
tags: [yotpo, barnes-and-noble, breach, supply-chain, ecommerce]
excerpt: "Yotpo, the reviews and loyalty platform, says a third party accessed data on orders placed with merchants that use it: shopper names, emails, phone numbers, and order and product details. Customers were told on 10 December 2026, and containment was confirmed on 14 December. Barnes & Noble told customers its review data went through Yotpo and that payment data was not included. No CVE. Not in CISA KEV."
source: "Yotpo"
sourceUrl: "https://www.yotpo.com/blog/notice-of-security-incident/"
draft: false
---

## Summary

**Yotpo**, which runs reviews, ratings and loyalty programs for online stores, disclosed a security incident affecting data on **orders placed with merchants that use Yotpo**. Yotpo says it told customers on **10 December 2026** that it had become aware of third-party claims of access to Yotpo data. On **14 December 2026** its outside experts confirmed the unauthorized access was contained.

Depending on the merchant, the data may include **shopper names, email addresses, phone numbers, and order and product details**. Yotpo recommends that all customers rotate their Yotpo API secret and Loyalty API key. Some merchants told Yotpo they received messages from the third party.

**Barnes & Noble** told customers in a notice that the service provider behind reviews and ratings on bn.com and papersource.com, Yotpo, had suffered a data breach. It said it only shares first name, last name, email address and in some cases phone number with Yotpo, and that payment data was not included.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Third party accessed Yotpo data | Confirmed by Yotpo | Order data of merchants' shoppers |
| Data types | Stated by Yotpo | Names, emails, phones, order and product details |
| Customers notified | Stated by Yotpo | 10 December, merchant report 12 December |
| Containment | Confirmed by Yotpo's external experts | 14 December 2026 |
| Barnes & Noble affected | Stated by Barnes & Noble, via BleepingComputer | Reviews on bn.com and papersource.com, no payment data |
| Attacker, extortion | Not confirmed | Yotpo mentions messages from the third party to some merchants |
| Attack method | Not disclosed | |

## Operator actions

1. Merchants using Yotpo: rotate the Yotpo API secret and Loyalty API key, following Yotpo's instructions.
2. Check the merchant notice Yotpo sent on 12 December for your store.
3. Warn support staff and customers about phishing that quotes real order details.
4. If you received a message from the third party, do not reply or open attachments. Yotpo asks merchants to forward it to security@yotpo.com.

## Sources

- [Yotpo: Notice of Security Incident (updated 14 December 2026)](https://www.yotpo.com/blog/notice-of-security-incident/)
- [BleepingComputer: Barnes & Noble discloses data breach exposing customer info](https://www.bleepingcomputer.com/news/security/barnes-and-noble-discloses-data-breach-exposing-customer-info/)
