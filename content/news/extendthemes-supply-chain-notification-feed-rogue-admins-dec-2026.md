---
title: "ExtendThemes Supply-Chain Compromise: Poisoned Notification Feeds Create Rogue and Hidden WordPress Admins"
slug: "extendthemes-supply-chain-notification-feed-rogue-admins-dec-2026"
date: 2026-12-06
type: news
category: news
tags: [wordpress, extendthemes, kubio, supply-chain, xss, malware]
excerpt: "Attackers poisoned the vendor notification feeds used by eight ExtendThemes WordPress plugins. The plugins print the notice unescaped, so the notice runs JavaScript in wp-admin and, in the confirmed Kubio case, created rogue and hidden administrator accounts and installed a fake plugin. WordPress.org closed the plugins on 6 December 2026. No CVE. Wordfence scores the XSS CVSS 3.1 5.4. Not in CISA KEV."
source: "Wordfence"
sourceUrl: "https://www.wordfence.com/blog/2026/12/extendthemes-supply-chain-compromise/"
draft: false
---

## Summary

Attackers took over a promotional channel. Eight WordPress plugins from **ExtendThemes** pull admin notices from vendor-run notification feeds and print the notice `message` field without escaping. Someone put malicious notices on two of those feeds, `kubiobuilder[.]com` and `extendthemes[.]com`. When a logged-in administrator opened wp-admin, the notice loaded JavaScript from the attacker's server, and that script created administrator accounts.

The plugin files on WordPress.org were not modified. Wordfence Threat Labs, which published the PSA on **6 December 2026** after a tip from researcher Théophile Bellintani, calls it a supply-chain compromise of the ExtendThemes ecosystem. Status: **Actively Exploited**. Wordfence confirmed exploitation through Kubio. No CVE has been assigned. Wordfence scores the XSS **CVSS 3.1 5.4 Medium** (`CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:C/C:L/I:L/A:N`). That score rates the script injection, not the site takeover that followed.

## Vulnerability details

| Plugin | Slug | Affected (Wordfence) | WordPress.org status, checked 8 December 2026 |
|--------|------|----------------------|-----------------------------------------------|
| Kubio AI Page Builder | `kubio` | 2.9.5 and older | Closed since 6 December, listing shows 2.9.6 |
| Colibri Page Builder | `colibri-page-builder` | 1.0.392 and older | Closed since 6 December |
| Mesmerize Companion | `mesmerize-companion` | 1.6.179 and older | Closed since 6 December |
| One Page Express Companion | `one-page-express-companion` | 1.6.55 and older | Listed again, version 1.6.58 |
| Materialis Companion | `materialis-companion` | 1.3.61 and older | Closed since 6 December |
| SiteLeads | `siteleads` | 1.3.0 and older | Closed since 6 December |
| iConvert Email Marketer | `iconvert-email-marketer` | 1.2.1 and older | Listed again, version 1.2.2 |
| iConvert Promoter | `iconvert-promoter` | 1.3.0 and older | Closed since 6 December |

- **Two feeds.** Kubio, SiteLeads, iConvert Email Marketer and iConvert Promoter read a standard `notification` post type from the product site, for example `https://kubiobuilder.com/wp-json/wp/v2/notification`. The older Colibri, Mesmerize, Materialis and One Page Express plugins read `http://extendthemes.com/wp-json/extendthemes/v1/notifications` over plain HTTP, so a network attacker who can tamper with that traffic could also inject a notice.
- **Execution in Kubio.** The poisoned Kubio feed returned notification ID 88002 with no time boundary. The notice held a broken image whose `onerror` handler loaded `loader.js` from `kiingxross[.]com`. Every page view that showed it could log a 404 for `/wp-admin/x`.
- **Legacy feed.** The extendthemes.com feed served the same payload as notification ID 88003, but with start and end dates of `01-01-1970`. In Wordfence's tests the four legacy plugins cached it and did not display it. The same notice with a valid date range did render unescaped in all four.
- **Who triggers it.** Wordfence saw the notice shown to every logged-in user, subscribers included. For the script to create accounts, the viewer needs administrator rights, because it uses that user's own session.
- **Install base.** Wordfence says Kubio has more than 80,000 active installations and the four legacy plugins about 145,000 more.

## What the payload did

Per Wordfence's analysis of the loader and the package served by the C2 server:

1. **Check-in.** The loader asks the C2 whether to run and whether to skip either chain, so operators can avoid re-infecting a site.
2. **Visible rogue admin.** It pulls a nonce from `/wp-admin/user-new.php` and creates an administrator with a random lowercase username and a free-mail address. On the reporter's site, four such accounts appeared within about 30 seconds of an administrator opening the dashboard.
3. **Fake plugin.** In parallel it uploads a plugin posing as "WP Object Cache Extension" 1.1.3 by "CachePress Team" (slug `wp-object-cache-ext`). It is never activated.
4. **Hidden admin.** The script then requests `wp-content/plugins/wp-object-cache-ext/cache-rebuild.php` directly. That file creates a second administrator with a service-like name such as `handler`, `support` or `backup`, backdated to before the oldest existing user, and stores its credentials in a non-autoloaded option named `_wp_<6 hex>_hd`.
5. **Cloaking.** `cache-rebuild.php` writes an encrypted, per-site must-use plugin in `wp-content/mu-plugins/` that hides the hidden admin from user lists and from Wordfence's stored admin list, and backdates file timestamps to match `wp-config.php`.

Every request comes from the administrator's own browser and IP, so server logs look like normal admin work.

## Exploitation status

- **In the wild:** confirmed. First confirmed compromise on the reporter's site (Kubio 2.9.5) at 09:13 UTC on 6 December 2026, per Wordfence. The earliest date the payload was served is unknown.
- **WordPress.org:** closed all eight plugins on 6 December. At 18:2x CST on 8 December, six were still closed. iConvert Email Marketer 1.2.2 (last updated 7 December 2026, 18:19 UTC) is listed again, and its changelog says the remote notifications system was removed. One Page Express Companion 1.6.58 (last updated 7 December 2026, 18:23 UTC) is listed again; we found no changelog text for it.
- **Vendor:** Wordfence says it had not confirmed the malicious notifications were removed from the vendor endpoints. BleepingComputer said on 8 December that ExtendThemes had not published a statement.
- **KEV:** not applicable, no CVE. Not in CISA KEV catalog `2026.12.08`, checked against the KEV JSON feed on 8 December 2026.
- **Confidence:** High. Wordfence's primary write-up and the WordPress.org closure notices agree.

## Operator actions

1. **If you run any of the eight plugins, check for compromise first.** Query `wp_users` and `wp_usermeta` in the database directly. Do not trust the Users screen, because the must-use plugin hides its account there, and do not trust registration dates, because it is backdated.
2. Look for the `wp-content/plugins/wp-object-cache-ext/` folder (even inactive), unexpected files in `wp-content/mu-plugins/`, and an option named `_wp_<6 hex>_hd` in `wp_options`.
3. Check cached notices: `_transient_kubio_remote_notifications` and `_transient_<theme>_notifications` (for example `mesmerize_notifications`, `colibri-wp_notifications`) for `onerror` or `kiingxross`.
4. Check access logs for 404s on `/wp-admin/x` from admin sessions, followed by requests to `/wp-admin/user-new.php`, `/wp-admin/plugin-install.php?tab=upload`, `/wp-admin/update.php?action=upload-plugin` and `cache-rebuild.php`.
5. **Cut the feed.** While the plugins are closed, block the two vendor feeds with a `pre_http_request` filter that returns a `WP_Error`, or deactivate the plugin.
6. **If you find signs of compromise,** treat the site as fully compromised. Remove the rogue accounts, the fake plugin and the mu-plugin, then rotate all administrator passwords, end active sessions, and regenerate the keys and salts in `wp-config.php`.

## Sources

- [Wordfence: PSA, Supply Chain Compromise in ExtendThemes Ecosystem via Poisoned Notification Feeds (6 December 2026)](https://www.wordfence.com/blog/2026/12/extendthemes-supply-chain-compromise/)
- [WordPress.org plugin directory: Kubio (closed as of 6 December 2026)](https://wordpress.org/plugins/kubio/)
- [WordPress.org plugin directory: iConvert Email Marketer](https://wordpress.org/plugins/iconvert-email-marketer/)
- [WordPress.org plugin directory: One Page Express Companion](https://wordpress.org/plugins/one-page-express-companion/)
- [BleepingComputer: ExtendThemes supply chain attack creates rogue WordPress admins (8 December 2026)](https://www.bleepingcomputer.com/news/security/extendthemes-supply-chain-attack-creates-rogue-wordpress-admins/)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
