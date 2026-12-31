---
title: "CISA KEV after September 9: the late-2026 cluster"
slug: "cisa-kev-late-2026-cluster"
date: 2026-11-25
type: news
category: news
tags: [cisa, kev, bod-26-04, drupal, mitel, juniper, vmware, citrix, cisco, f5]
excerpt: "Catalog 2026.12.31 (1,883 entries) adds HaloPSA CVE-2026-160777 on 31 December 2026, due 3 January 2027. Catalog 2026.12.30 added eight PaperCut NG/MF, Trellix HX and VMware vCenter vulnerabilities on 30 December 2026, due 2 or 13 January 2027. Catalog 2026.12.29 added Nu Html Checker, GLPI and CAREL boss flaws. Earlier December additions include SonicWall SMA1000, Quantum CatDV, Vite, TeamCity, FortiManager and Cisco."
source: "CISA"
sourceUrl: "https://www.cisa.gov/news-events/alerts/2026/11/25/cisa-adds-10-known-exploited-vulnerabilities-catalog"
draft: false
---

## Summary

Signals already cover the [2-4 September cluster](/signals/cisa-kev-september-2026-cluster) and the [8-9 September cluster](/signals/cisa-kev-september-8-9-2026). A pass of KEV catalog **2026.11.25** (1,805 entries) counted **102 additions dated 2026-09-10 through 2026-11-25** with no matching file in `content/news` at the start of that pass.

This card is the index for that window. It is not 102 advisories. The 20, 24, and 25 November alerts were opened again and the type names below are CISA’s. Earlier rows are the CVE IDs that pass flagged; their full catalog text was not re-opened one by one. BOD **26-04** still requires federal civilian agencies to prioritize KEV items on publicly exposed assets that yield total control, and to check for compromise before trusting the patch.

**Update, 1 December 2026:** re-checked against catalog **2026.11.30** (released 30 November 2026, 19:44 UTC, **1,810** entries). Sections for the 27 and 30 November alerts are added below.

**Update, 3 December 2026:** re-checked against catalog **2026.12.03** (released 3 December 2026, 17:50 UTC, **1,811** entries). The 3 December alert is added below.

**Update, 4 December 2026:** re-checked against catalog **2026.12.04** (released 4 December 2026, 18:49 UTC, **1,814** entries). The 4 December alert is added below. All three entries are due 7 December, with forensic triage set to Yes.

**Update, 7 December 2026:** re-checked against catalog **2026.12.07** (released 7 December 2026, 17:52 UTC, **1,815** entries). The 7 December alert is added below.

**Update, 9 December 2026:** re-checked against catalog **2026.12.09** (released 9 December 2026, 16:44 UTC, **1,819** entries). Catalog 2026.12.08 added nothing. The four 9 December additions are below. Three are due 12 December with forensic triage Yes.

**Update, 9 December 2026 (evening):** the 9 December release was re-issued at 20:16 UTC at **1,821** entries. CISA's alert now exists and lists **six** additions for the day. The two new rows are the Linux kernel and WhatsApp for Android.

**Update, 10 December 2026:** re-checked against catalog **2026.12.10** (released 10 December 2026, 17:25 UTC, **1,824** entries). The three 10 December additions are below. CISA's alert page for the day was not live at check time, so the rows come from the JSON feed.

**Update, 10 December 2026 (evening):** the 10 December release was re-issued at 20:48 UTC at **1,825** entries. The new row is Microsoft IIS CVE-2026-105519, due 13 December.

**Update, 11 December 2026:** re-checked against catalog **2026.12.11** (released 11 December 2026, 20:18 UTC, **1,826** entries). The single 11 December addition is Vite CVE-2026-140097, due 14 December, forensic triage Yes.

**Update, 16 December 2026:** re-checked against catalog **2026.12.15** (released 15 December 2026, 17:48 UTC, **1,828** entries). The two 15 December additions are below. Both are due 18 December, forensic triage Yes.

**Update, 16 December 2026 (evening):** re-checked against catalog **2026.12.16** (released 16 December 2026, 20:17 UTC, **1,850** entries). The 22 additions dated 16 December are below.

**Update, 23 December 2026:** re-checked against catalog **2026.12.22** (released 22 December 2026, 17:44 UTC, **1,863** entries). No entries carry a dateAdded of 12 to 14 December or 19 to 21 December. The 15, 16, 17, 18 and 22 December additions (39 entries) are added below. The 16 December alert added 22 entries, 15 of them previously identified by Italy's CSIRT as targeted in campaigns using AI agents, as reported by Eclypsium's December InfraTrust report via BleepingComputer.

**Update, 23 December 2026:** re-checked against catalog **2026.12.23** (released 23 December 2026, 17:48 UTC, **1,867** entries). Four additions dated 23 December (Quantum CatDV Server CVE-2026-156441 and CVE-2026-156442; Six Apart Movable Type CVE-2026-125615 and CVE-2026-144980) are added below, all with BOD 26-04 due date 26 December.

**Update, 28 December 2026:** re-checked against catalog **2026.12.28** (released 28 December 2026, 18:50 UTC, **1,870** entries). No entries carry a dateAdded of 24 to 27 December. Three additions dated 28 December (SonicWall SMA1000 CVE-2026-152654, Six Apart Movable Type CVE-2026-139968 and Rocket Terminal Emulator CVE-2026-155261) are added below, all due 31 December.

**Update, 29 December 2026:** re-checked against catalog **2026.12.29** (released 29 December 2026, 17:48 UTC, **1,874** entries). Four additions dated 29 December (Nu Html Checker CVE-2026-161211, GLPI GenericObject plugin CVE-2026-52728, GLPI CVE-2020-15175 and CAREL boss supervisors CVE-2026-149358) are added below, all due 1 January 2027.

**Update, 30 December 2026:** re-checked against catalog **2026.12.30** (released 30 December 2026, 15:51 UTC, **1,882** entries). Eight additions dated 30 December (three Trellix HX, four PaperCut NG/MF and one VMware vCenter) are added below. Six are due 2 January 2027; PaperCut CVE-2026-160616 and CVE-2026-160618 are due 13 January 2027.

**Update, 31 December 2026:** re-checked against catalog **2026.12.31** (released 31 December 2026, 16:00 UTC, **1,883** entries). One addition dated 31 December (HaloPSA CVE-2026-160777, Halo2Shell) is added below, due 3 January 2027, forensic triage Yes.

Dedicated Signals now filed from this same gap (updated through **31 December**):

- [HaloPSA Halo2Shell unauthenticated bypass, CVE-2026-160777](/signals/halo-halopsa-halo2shell-unauthenticated-zero-day-dec-2026) (KEV 31 December)
- [Trellix HX zero-day chain, CVE-2026-13403](/signals/trellix-hx-appliances-zero-day-rce-auth-bypass-cve-2026-13403) (KEV 30 December)
- [PaperCut NG/MF attack chains, CVE-2026-160619](/signals/papercut-ng-mf-ai-assisted-zero-day-attacks-dec-2026) (KEV 30 December)
- [VMware vCenter sendmail command injection, CVE-2026-149566](/signals/vmware-vcenter-sendmail-command-injection-cve-2026-149566) (KEV 30 December)
- [CAREL boss supervisors predictable admin credentials, CVE-2026-149358](/signals/carel-boss-supervisors-predictable-admin-credentials-kev-cve-2026-149358) (KEV 29 December)
- [GLPI GenericObject PHP injection, CVE-2026-52728](/signals/glpi-genericobject-locale-php-injection-kev-cve-2026-52728) (KEV 29 December)
- [Nu Html Checker unauthenticated RCE, CVE-2026-161211](/signals/nu-html-checker-vnu-schema-unauthenticated-rce-cve-2026-161211) (KEV 29 December)
- [Rocket TE Web unauthenticated WebSocket proxy, CVE-2026-155261](/signals/rocket-te-web-unauthenticated-websocket-proxy-kev-cve-2026-155261) (KEV 28 December)
- [SonicWall SMA 1000 management API auth bypass, CVE-2026-152654](/signals/sonicwall-sma1000-management-api-auth-bypass-cve-2026-152654) (KEV 28 December)
- [Six Apart Movable Type Listing Framework Perl RCE, CVE-2026-139968](/signals/movable-type-data-api-kev-listing-framework-rce-cve-2026-144980) (KEV 28 December)
- [Quantum CatDV Server zero-day chain, CVE-2026-156441 and CVE-2026-156442](/signals/quantum-catdv-server-zero-day-admin-takeover-kev-cve-2026-156441) (KEV 23 December)
- [Six Apart Movable Type Data API flaw and Perl RCE, CVE-2026-144980](/signals/movable-type-data-api-kev-listing-framework-rce-cve-2026-144980) (KEV 23 December)
- [Six Apart Movable Type mt-wizard.cgi RCE, CVE-2026-125615](/signals/movable-type-mt-wizard-rce-cve-2026-125615) (KEV 23 December)
- [Cisco ASA and FTD VPN web server RCE, CVE-2026-131524](/signals/cisco-asa-ftd-vpn-web-server-rce-exploited-cve-2026-131524) (KEV 16 December)
- [FortiWeb GUI path traversal auth bypass, CVE-2026-142383](/signals/fortinet-fortiweb-gui-path-traversal-auth-bypass-exploited-cve-2026-142383) (KEV 16 December)
- [SAP NetWeaver AS ABAP SAML authentication bypass, CVE-2026-120017](/signals/sap-netweaver-abap-saml-auth-bypass-exploited-cve-2026-120017) (KEV 16 December)
- [iis2bleed HTTP.sys over-read, CVE-2026-145705](/signals/microsoft-httpsys-iis2bleed-http2-range-over-read-cve-2026-145705) (KEV 16 December)
- [Veeam Service Provider Console, CVE-2026-58073 and CVE-2026-58072](/signals/veeam-service-provider-console-exploited-cve-2026-58073-58072) (KEV 16 December)
- [Next.js middleware authorization bypass, CVE-2025-29927](/signals/nextjs-middleware-auth-bypass-cve-2025-29927) (KEV 16 December)
- [vCenter vmdir auth bypass, CVE-2026-123903](/signals/vmware-vmsa-2026-0011-vcenter-esx-cve-2026-123903) (KEV 15 December)
- [ONLYOFFICE Workspace ViewState RCE, CVE-2026-142119](/signals/onlyoffice-workspace-viewstate-rce-token-forgery-cve-2026-142119) (KEV 15 December)
- [Vite dev server RCE, CVE-2026-140097](/signals/vite-dev-server-rce-cve-2026-140097) (KEV 11 December)
- [Microsoft IIS path equivalence, CVE-2026-105519](/signals/microsoft-iis-path-equivalence-out-of-band-exploited-kev-cve-2026-105519) (KEV 10 December)
- [JetBrains TeamCity agent takeover, CVE-2026-136858](/signals/jetbrains-teamcity-agent-registration-auth-bypass-cve-2026-136858) (KEV 10 December)
- [FortiManager and FortiAnalyzer auth bypass, CVE-2026-147577](/signals/fortinet-fortimanager-fortianalyzer-auth-bypass-exploited-cve-2026-147577) (KEV 10 December)
- [PAN-OS SAML signature validation, CVE-2026-0342](/signals/palo-alto-pan-os-saml-signature-validation-dos-ssrf-cve-2026-0342) (KEV 10 December)
- [.NET Framework NemesIIS, CVE-2026-142748](/signals/dotnet-nemesiis-aspnet-request-path-code-injection-cve-2026-142748) (KEV 9 December)
- [F5 BIG-IP APM VDI, CVE-2026-145717](/signals/f5-big-ip-apm-vdi-tmm-rce-kev-cve-2026-145717) (KEV 9 December)
- [F5 AI Guardrails and Red Team SSRF, CVE-2026-144435](/signals/f5-ai-guardrails-red-team-ssrf-kev-cve-2026-144435) (KEV 9 December)
- [Linux kernel BPF reuseport use-after-free, CVE-2026-52910](/signals/linux-kernel-bpf-reuseport-uaf-lpe-kev-cve-2026-52910) (KEV 9 December)
- [WhatsApp for Android ad-reply IP leak, CVE-2026-23871](/signals/whatsapp-android-click-to-whatsapp-ad-reply-ip-leak-kev-cve-2026-23871) (KEV 9 December)
- [Cisco Secure Email Gateway, CVE-2026-131530](/signals/cisco-secure-email-gateway-antispam-header-root-rce-kev-cve-2026-131530) (KEV 9 December)
- [Microsoft Exchange Server SE OWA zero-day, CVE-2026-145693](/signals/microsoft-exchange-owa-email-xss-zero-day-cve-2026-145693) (KEV 7 December)

- [Azure API Management Classic, CVE-2026-139934](/signals/azure-api-management-classic-secrets-exploited-kev-cve-2026-139934) (KEV 4 December)
- [Ping Identity PingIDM, CVE-2026-80325 and CVE-2026-80326](/signals/ping-identity-pingidm-script-exec-privesc-kev-cve-2026-80325) (KEV 4 December)
- [Acronis Backup plugin for cPanel and Plesk, CVE-2026-87887](/signals/acronis-backup-cpanel-plesk-info-disclosure-kev-cve-2026-87887) (KEV 3 December)
- [GreyNoise GT13 Check Point intrusions and Rejetto HFS CVE-2026-61500](/signals/checkpoint-sms-gt13-intrusions-cve-2026-16232) (KEV 30 November for CVE-2026-61500)
- [Drupal Fail2Install, CVE-2026-132165 and SA-CORE-2026-019](/signals/drupal-fail2install-takeover-cve-2026-136716) (KEV 24 November for CVE-2026-132165; CVE-2026-136716 added 27 November)
- [GeoServer CVE-2026-120705 and CVE-2026-129243, chain to CVE-2026-129245](/signals/geoserver-preauth-rce-chain-cve-2026-129245) (KEV 27 November)
- [HPE Juniper Session Smart Conductor RCE, CVE-2026-103406](/signals/juniper-session-smart-conductor-rce-cve-2026-103406) (KEV 25 November)
- [Mitel MiCollab zero-day intrusions, CVE-2026-133323+](/signals/mitel-micollab-zero-day-ai-intrusions-cve-2026-133323) (KEV 25 November)
- [MONAI Label CVE-2026-133968 & N-able MailAssure CVE-2026-134624](/signals/monai-label-mailassure-kev-nov-23-2026) (KEV 23 November)
- [PAN-OS Fragnesia LPE chained with PHP2Shell, CVE-2026-46300](/signals/pan-os-fragnesia-php2shell-lpe-cve-2026-46300) (KEV 28 October)
- [Optimizely CVE-2026-132224](/signals/optimizely-web-experimentation-cve-2026-132224) (KEV 24 November)
- [php2shell, CVE-2026-109618 and CVE-2026-109619](/signals/php2shell-unauth-rce-cve-2026-109618) (KEV 26 October)
- [SSHole, CVE-2026-123158](/signals/openssh-musl-auth-bypass-cve-2026-123158) (KEV 9 November)
- [Vates Xen Orchestra auth bypass, CVE-2026-133469](/signals/vates-xen-orchestra-auth-bypass-cve-2026-133469) (KEV 25 November)
- [VMware vCenter CVE-2026-123890 vs VMSA-2026-0011 (CVE-2026-123903)](/signals/vmware-vmsa-2026-0011-vcenter-esx-cve-2026-123903) (KEV 20 November context)
- [Java4Shell, CVE-2026-114938](/signals/java4shell-openjdk-base64-cve-2026-114938) is the 17 November CISA *alert*. It is not a row in the KEV JSON.

## 31 December: one addition

From the [KEV JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), catalog 2026.12.31. CISA's alert page for the day returned HTTP 403 at check time; the row below comes from the feed.

| CVE | CISA's name |
|-----|-------------|
| CVE-2026-160777 | Halo Service Solutions HaloPSA Authentication Bypass Using an Alternate Path or Channel Vulnerability. Due 3 January 2027. [Dedicated Signal](/signals/halo-halopsa-halo2shell-unauthenticated-zero-day-dec-2026) |

## 30 December: eight additions

From the [KEV JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), catalog 2026.12.30. No CISA alert for this date was in CISA's advisory feed at check time; the rows below come from the JSON feed.

| CVE | CISA's name |
|-----|-------------|
| CVE-2026-13403 | Trellix HX Console Server-Side Request Forgery Vulnerability. Due 2 January 2027. [Dedicated Signal](/signals/trellix-hx-appliances-zero-day-rce-auth-bypass-cve-2026-13403) |
| CVE-2026-107101 | Trellix HX Console Authentication Bypass by Spoofing Vulnerability. Due 2 January 2027. [Dedicated Signal](/signals/trellix-hx-appliances-zero-day-rce-auth-bypass-cve-2026-13403) |
| CVE-2026-107105 | Trellix HX Console Authentication Bypass Using an Alternate Path or Channel Vulnerability. Due 2 January 2027. [Dedicated Signal](/signals/trellix-hx-appliances-zero-day-rce-auth-bypass-cve-2026-13403) |
| CVE-2026-94182 | PaperCut NG/MF Weak Authentication Vulnerability. Due 2 January 2027. [Dedicated Signal](/signals/papercut-ng-mf-ai-assisted-zero-day-attacks-dec-2026) |
| CVE-2026-160616 | PaperCut NG/MF Insufficient Granularity of Access Control Vulnerability. Due 13 January 2027. [Dedicated Signal](/signals/papercut-ng-mf-ai-assisted-zero-day-attacks-dec-2026) |
| CVE-2026-160618 | PaperCut MF External Control of File Name or Path Vulnerability. Due 13 January 2027. [Dedicated Signal](/signals/papercut-ng-mf-ai-assisted-zero-day-attacks-dec-2026) |
| CVE-2026-160619 | PaperCut MF Deserialization of Untrusted Data Vulnerability. Due 2 January 2027. [Dedicated Signal](/signals/papercut-ng-mf-ai-assisted-zero-day-attacks-dec-2026) |
| CVE-2026-149566 | Broadcom VMware vCenter OS Command Injection Vulnerability. Due 2 January 2027. [Dedicated Signal](/signals/vmware-vcenter-sendmail-command-injection-cve-2026-149566) |

## 29 December: four additions

From the [KEV JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), catalog 2026.12.29. CISA's alert page for the day returned HTTP 403 at check time; the rows below come from the feed.

| CVE | CISA's name |
|-----|-------------|
| CVE-2026-161211 | Validator Nu.Validator, improper control of generation of code. Due 1 January 2027. [Dedicated Signal](/signals/nu-html-checker-vnu-schema-unauthenticated-rce-cve-2026-161211) |
| CVE-2026-52728 | pluginsGLPI GenericObject, improper control of generation of code. CISA notes it was seen chained with a separate authorization weakness for unauthenticated RCE. Due 1 January 2027. [Dedicated Signal](/signals/glpi-genericobject-locale-php-injection-kev-cve-2026-52728) |
| CVE-2020-15175 | Teclib GLPI, files or directories accessible to external parties (`pluginimage.send.php`). Fixed in GLPI 9.5.2 per the [GLPI advisory](https://github.com/glpi-project/glpi/security/advisories/GHSA-rm52-jx9h-rwcp). Due 1 January 2027. |
| CVE-2026-149358 | CAREL boss Supervisors, use of weak credentials. Due 1 January 2027. [Dedicated Signal](/signals/carel-boss-supervisors-predictable-admin-credentials-kev-cve-2026-149358) |

## 28 December: three additions

From [CISA's alert](https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog) and the [KEV JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), catalog 2026.12.28.

| CVE | CISA's name |
|-----|-------------|
| CVE-2026-152654 | SonicWall SMA1000 Appliances, authentication bypass using an alternate path or channel. Due 31 December. [Dedicated Signal](/signals/sonicwall-sma1000-management-api-auth-bypass-cve-2026-152654) |
| CVE-2026-139968 | Six Apart Movable Type, code injection. Due 31 December. [Dedicated Signal](/signals/movable-type-data-api-kev-listing-framework-rce-cve-2026-144980) |
| CVE-2026-155261 | Rocket Software Rocket Terminal Emulator, missing authentication for critical function. Due 31 December. [Dedicated Signal](/signals/rocket-te-web-unauthenticated-websocket-proxy-kev-cve-2026-155261) |

## 23 December: four additions

From [CISA's alert](https://www.cisa.gov/news-events/alerts/2026/12/23/cisa-adds-four-known-exploited-vulnerabilities-catalog) and the [KEV JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), catalog 2026.12.23.

| CVE | CISA's name |
|-----|-------------|
| CVE-2026-156441 | Quantum CatDV Server, missing authentication for critical function. Due 26 December. [Dedicated Signal](/signals/quantum-catdv-server-zero-day-admin-takeover-kev-cve-2026-156441) |
| CVE-2026-156442 | Quantum CatDV Server, SQL injection. Due 26 December. [Dedicated Signal](/signals/quantum-catdv-server-zero-day-admin-takeover-kev-cve-2026-156441) |
| CVE-2026-125615 | Six Apart Movable Type, OS command injection in mt-wizard.cgi. Due 26 December. [Dedicated Signal](/signals/movable-type-mt-wizard-rce-cve-2026-125615) |
| CVE-2026-144980 | Six Apart Movable Type, observable discrepancy in Data API. Due 26 December. [Dedicated Signal](/signals/movable-type-data-api-kev-listing-framework-rce-cve-2026-144980) |

## 22 December: two additions

From the [KEV JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), catalog 2026.12.22.

| CVE | CISA's name |
|-----|-------------|
| CVE-2026-138442 | ServiceNow AI Platform Unsafe Reflection Vulnerability. Due 25 December. Forensic triage Yes. [Dedicated Signal](/signals/servicenow-ai-platform-sandbox-escape-rce-cve-2026-138442) |
| CVE-2026-145459 | Apple iOS and iPadOS SQL Injection Vulnerability. Due 25 December. Forensic triage Yes. [Dedicated Signal](/signals/apple-ios-mobilebackup-zero-day-targeted-attacks-cve-2026-145459) |

## 18 December: ten additions

From the [KEV JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), catalog 2026.12.22.

| CVE | CISA's name |
|-----|-------------|
| CVE-2026-146857 | Mitel MiCollab SQL Injection Vulnerability. Due 21 December. Forensic triage Yes. [Dedicated Signal](/signals/mitel-micollab-mivb-svi-exploited-batch-cve-2026-146888) |
| CVE-2026-146859 | Mitel MiCollab OS Command Injection Vulnerability. Due 21 December. Forensic triage Yes. [Dedicated Signal](/signals/mitel-micollab-mivb-svi-exploited-batch-cve-2026-146888) |
| CVE-2026-146868 | Mitel MiCollab and MiVoice Unrestricted Upload of File with Dangerous Type Vulnerability. Due 21 December. Forensic triage Yes. [Dedicated Signal](/signals/mitel-micollab-mivb-svi-exploited-batch-cve-2026-146888) |
| CVE-2026-146879 | Mitel MiCollab Use of Hard-coded Credentials Vulnerability. Due 21 December. Forensic triage No. [Dedicated Signal](/signals/mitel-micollab-mivb-svi-exploited-batch-cve-2026-146888) |
| CVE-2026-146888 | Mitel MiCollab OS Command Injection Vulnerability. Due 21 December. Forensic triage Yes. [Dedicated Signal](/signals/mitel-micollab-mivb-svi-exploited-batch-cve-2026-146888) |
| CVE-2026-152070 | Acronis Backup Improper Authorization Vulnerability. Due 1 January 2027. Forensic triage No. [Dedicated Signal](/signals/acronis-backup-cpanel-plugin-exploited-privesc-cve-2026-152070-152079) |
| CVE-2026-152079 | Acronis Backup OS Command Injection Vulnerability. Due 1 January 2027. Forensic triage No. [Dedicated Signal](/signals/acronis-backup-cpanel-plugin-exploited-privesc-cve-2026-152070-152079) |
| CVE-2026-155111 | Mitel MiCollab Initialization of a Resource with an Insecure Default Vulnerability. Due 21 December. Forensic triage Yes. [Dedicated Signal](/signals/mitel-micollab-mivb-svi-exploited-batch-cve-2026-146888) |
| CVE-2026-155112 | Mitel MiCollab OS Command Injection Vulnerability. Due 21 December. Forensic triage Yes. [Dedicated Signal](/signals/mitel-micollab-mivb-svi-exploited-batch-cve-2026-146888) |
| CVE-2026-155117 | Mitel MiCollab Untrusted Search Path Vulnerability. Due 21 December. Forensic triage Yes. [Dedicated Signal](/signals/mitel-micollab-mivb-svi-exploited-batch-cve-2026-146888) |

## 17 December: three additions

From the [KEV JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), catalog 2026.12.22.

| CVE | CISA's name |
|-----|-------------|
| CVE-2026-133146 | Ping Identity PingAM Incomplete List of Disallowed Inputs Vulnerability. Due 20 December. Forensic triage Yes. |
| CVE-2026-151754 | Barracuda Email Security Gateway OS Command Injection Vulnerability. Due 20 December. Forensic triage Yes. |
| CVE-2026-154269 | Drupal Core Missing Authorization Vulnerability. Due 20 December. Forensic triage No. |

## 16 December: 22 additions

From [CISA's alert](https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog) and the [KEV JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), catalog 2026.12.16.

| CVE | CISA's name |
|-----|-------------|
| CVE-2022-32793 | Apple Multiple Products Out-of-Bounds Write Vulnerability. Due 19 December. Forensic triage No. |
| CVE-2022-26771 | Apple Multiple Products Out-of-Bounds Write Vulnerability. Due 19 December. Forensic triage Yes. |
| CVE-2024-3157 | Google Chromium Out-of-Bounds Write Vulnerability. Due 30 December. Forensic triage No. |
| CVE-2026-120017 | SAP NetWeaver AS ABAP and ABAP Platform Improper Verification of Cryptographic Signature Vulnerability. Due 19 December. Forensic triage Yes. [Dedicated Signal](/signals/sap-netweaver-abap-saml-auth-bypass-exploited-cve-2026-120017) |
| CVE-2025-29927 | Vercel Next.js Improper Authorization Vulnerability. Due 19 December. Forensic triage Yes. [Dedicated Signal](/signals/nextjs-middleware-auth-bypass-cve-2025-29927) |
| CVE-2026-86934 | Claris FileMaker Server Authorization Bypass Through User-Controlled Key Vulnerability. Due 19 December. Forensic triage Yes. |
| CVE-2026-58072 | Veeam Service Provider Console Path Traversal Vulnerability. Due 19 December. Forensic triage Yes. [Dedicated Signal](/signals/veeam-service-provider-console-exploited-cve-2026-58073-58072) |
| CVE-2026-58073 | Veeam Service Provider Console Authentication Bypass Using an Alternate Path or Channel Vulnerability. Due 19 December. Forensic triage Yes. [Dedicated Signal](/signals/veeam-service-provider-console-exploited-cve-2026-58073-58072) |
| CVE-2026-41225 | F5 BIG-IP Incorrect Use of Privileged APIs Vulnerability. Due 19 December. Forensic triage Yes. |
| CVE-2025-54249 | Adobe Experience Manager Server-Side Request Forgery Vulnerability. Due 30 December. Forensic triage No. |
| CVE-2025-4576 | Liferay Portal and DXP Cross-Site Scripting Vulnerability. Due 19 December. Forensic triage No. |
| CVE-2025-4123 | Grafana Cross-Site Scripting and Open Redirect Vulnerability. Due 30 December. Forensic triage No. |
| CVE-2025-4388 | Liferay Portal and DXP Cross-Site Scripting Vulnerability. Due 19 December. Forensic triage No. |
| CVE-2025-46337 | ADOdb SQL Injection Vulnerability. Due 19 December. Forensic triage Yes. |
| CVE-2024-38474 | Apache HTTP Server Improper Encoding or Escaping of Output Vulnerability. Due 19 December. Forensic triage Yes. |
| CVE-2024-25608 | Liferay Portal and DXP Open Redirect Vulnerability. Due 30 December. Forensic triage No. |
| CVE-2024-37152 | Argo Project Argo CD Improper Authentication Vulnerability. Due 19 December. Forensic triage No. |
| CVE-2023-45648 | Apache Tomcat Improper Input Validation Vulnerability. Due 19 December. Forensic triage No. |
| CVE-2022-0342 | Zyxel Multiple Firewalls Improper Authentication Vulnerability. Due 19 December. Forensic triage Yes. |
| CVE-2026-142383 | Fortinet FortiWeb Path Traversal Vulnerability. Due 19 December. Forensic triage Yes. [Dedicated Signal](/signals/fortinet-fortiweb-gui-path-traversal-auth-bypass-exploited-cve-2026-142383) |
| CVE-2026-131524 | Cisco Secure Firewall Adaptive Security Appliance (ASA) Software and Secure Firewall Threat Defense (FTD) Software Heap-based Buffer Overflow Vulnerability. Due 19 December. Forensic triage Yes. [Dedicated Signal](/signals/cisco-asa-ftd-vpn-web-server-rce-exploited-cve-2026-131524) |
| CVE-2026-145705 | Microsoft Windows Out-of-bounds Read Vulnerability. Due 19 December. Forensic triage No. [Dedicated Signal](/signals/microsoft-httpsys-iis2bleed-http2-range-over-read-cve-2026-145705) |

## 15 December: two additions

From [CISA's alert](https://www.cisa.gov/news-events/alerts/2026/12/15/cisa-adds-two-known-exploited-vulnerabilities-catalog) and the [KEV JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), catalog 2026.12.15.

| CVE | CISA's name |
|-----|-------------|
| CVE-2026-123903 | Broadcom VMware vCenter Server, improper authentication. Due 18 December. Forensic triage Yes. [Dedicated Signal](/signals/vmware-vmsa-2026-0011-vcenter-esx-cve-2026-123903) |
| CVE-2026-142119 | ONLYOFFICE Workspace, insufficient verification of data authenticity. Due 18 December. Forensic triage Yes. [Dedicated Signal](/signals/onlyoffice-workspace-viewstate-rce-token-forgery-cve-2026-142119) |

## 11 December: one addition

From [CISA's alert](https://www.cisa.gov/news-events/alerts/2026/12/11/cisa-adds-one-known-exploited-vulnerability-catalog) and the [KEV JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), catalog 2026.12.11.

| CVE | CISA's name |
|-----|-------------|
| CVE-2026-140097 | Vite, improper encoding or escaping of output. Due 14 December. Forensic triage Yes. [Dedicated Signal](/signals/vite-dev-server-rce-cve-2026-140097) |

## 10 December: four additions

From the [KEV JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), catalog 2026.12.10.

| CVE | CISA's name |
|-----|-------------|
| CVE-2026-136858 | JetBrains TeamCity, authorization bypass through user-controlled key. Due 13 December. Forensic triage Yes. [Dedicated Signal](/signals/jetbrains-teamcity-agent-registration-auth-bypass-cve-2026-136858) |
| CVE-2026-147577 | Fortinet FortiAnalyzer and FortiManager, improper authentication. Due 13 December. Forensic triage Yes. [Dedicated Signal](/signals/fortinet-fortimanager-fortianalyzer-auth-bypass-exploited-cve-2026-147577) |
| CVE-2026-0342 | Palo Alto PAN-OS, improper verification of cryptographic signature. Due 24 December. Forensic triage No. [Dedicated Signal](/signals/palo-alto-pan-os-saml-signature-validation-dos-ssrf-cve-2026-0342) |
| CVE-2026-105519 | Microsoft Windows, improper resolution of path equivalence (IIS). Due 13 December. Forensic triage Yes. [Dedicated Signal](/signals/microsoft-iis-path-equivalence-out-of-band-exploited-kev-cve-2026-105519) |

## 9 December: six additions

From [CISA's alert](https://www.cisa.gov/news-events/alerts/2026/12/09/cisa-adds-six-known-exploited-vulnerabilities-catalog) and the [KEV JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), catalog 2026.12.09.

| CVE | CISA's name |
|-----|-------------|
| CVE-2026-142748 | Microsoft .NET Framework, code injection. Due 12 December. Forensic triage Yes. [Dedicated Signal](/signals/dotnet-nemesiis-aspnet-request-path-code-injection-cve-2026-142748) |
| CVE-2026-145717 | F5 BIG-IP APM, eval injection. Due 12 December. Forensic triage Yes. [Dedicated Signal](/signals/f5-big-ip-apm-vdi-tmm-rce-kev-cve-2026-145717) |
| CVE-2026-144435 | F5 AI Guardrails and Red Team, server-side request forgery. Due 23 December. Forensic triage No. [Dedicated Signal](/signals/f5-ai-guardrails-red-team-ssrf-kev-cve-2026-144435) |
| CVE-2026-131530 | Cisco Secure Email Gateway, eval injection. Due 12 December. Forensic triage Yes. [Dedicated Signal](/signals/cisco-secure-email-gateway-antispam-header-root-rce-kev-cve-2026-131530) |
| CVE-2026-52910 | Linux Kernel, BPF reuseport race condition. Due 12 December. Forensic triage Yes. [Dedicated Signal](/signals/linux-kernel-bpf-reuseport-uaf-lpe-kev-cve-2026-52910) |
| CVE-2026-23871 | Meta Platforms WhatsApp, improper input validation. Due 23 December. Forensic triage No. [Dedicated Signal](/signals/whatsapp-android-click-to-whatsapp-ad-reply-ip-leak-kev-cve-2026-23871) |

## 7 December: one addition

[CISA's alert](https://www.cisa.gov/news-events/alerts/2026/12/07/cisa-adds-one-known-exploited-vulnerability-catalog):

| CVE | CISA's name |
|-----|-------------|
| CVE-2026-145693 | Microsoft Exchange Server, improper neutralization of input during web page generation (XSS) in Outlook on the web. Due 10 December. Forensic triage Yes. [Dedicated Signal](/signals/microsoft-exchange-owa-email-xss-zero-day-cve-2026-145693) |

## 4 December: three additions

[CISA's alert](https://www.cisa.gov/news-events/alerts/2026/12/04/cisa-adds-three-known-exploited-vulnerabilities-catalog):

| CVE | CISA's name |
|-----|-------------|
| CVE-2026-80325 | Ping Identity PingIDM, incorrect permission assignment for critical resource. Due 7 December. [Dedicated Signal](/signals/ping-identity-pingidm-script-exec-privesc-kev-cve-2026-80325) |
| CVE-2026-80326 | Ping Identity PingIDM, improper preservation of permissions. Due 7 December. [Dedicated Signal](/signals/ping-identity-pingidm-script-exec-privesc-kev-cve-2026-80325) |
| CVE-2026-139934 | Microsoft Azure API Management (APIM), incorrect authorization. Due 7 December. Platform fixed 19 November; rotate secrets. [Dedicated Signal](/signals/azure-api-management-classic-secrets-exploited-kev-cve-2026-139934) |

## 3 December: one addition

[CISA's alert](https://www.cisa.gov/news-events/alerts/2026/12/03/cisa-adds-one-known-exploited-vulnerability-catalog):

| CVE | CISA's name |
|-----|-------------|
| CVE-2026-87887 | Acronis Backup, incorrect authorization. Due 17 December. Fixed in cPanel & WHM plugin 1.9.3.1031 and Plesk extension 1.8.12.659 ([Acronis SEC-12645](https://security-advisory.acronis.com/advisories/SEC-12645)). [Dedicated Signal](/signals/acronis-backup-cpanel-plesk-info-disclosure-kev-cve-2026-87887) |

## 30 November: two additions

[CISA's alert](https://www.cisa.gov/news-events/alerts/2026/11/30/cisa-adds-two-known-exploited-vulnerabilities-catalog):

| CVE | CISA's name |
|-----|-------------|
| CVE-2026-61500 | Rejetto HTTP File Server (HFS), use of cryptographically weak pseudo-random number generator (PRNG). Due 3 December. Fixed in HFS 3.2.1. GT13 relay use: [dedicated Signal](/signals/checkpoint-sms-gt13-intrusions-cve-2026-16232) |
| CVE-2026-125160 | TYPO3 CMS, information disclosure. Due 14 December. Fixed in TYPO3 10.4.63, 11.5.57, 12.4.52, 13.4.40 and 14.3.12 per the CVE record (10.x to 12.x are ELTS releases) ([TYPO3-CORE-SA-2026-029](https://news.typo3.com/security/advisory/typo3-core-sa-2026-029)) |

## 27 November: three additions

[CISA's alert](https://www.cisa.gov/news-events/alerts/2026/11/27/cisa-adds-three-known-exploited-vulnerabilities-catalog):

| CVE | CISA's name |
|-----|-------------|
| CVE-2026-120705 | OSGeo GeoServer, XML injection. [Dedicated Signal](/signals/geoserver-preauth-rce-chain-cve-2026-129245) |
| CVE-2026-129243 | OSGeo GeoServer, incorrect authorization. [Dedicated Signal](/signals/geoserver-preauth-rce-chain-cve-2026-129245) |
| CVE-2026-136716 | Drupal Core, improper check for unusual or exceptional conditions. [Dedicated Signal](/signals/drupal-fail2install-takeover-cve-2026-136716) |

All three had a due date of 30 November.

## 25 November: ten additions

[CISA’s alert](https://www.cisa.gov/news-events/alerts/2026/11/25/cisa-adds-10-known-exploited-vulnerabilities-catalog) names these, and only these type strings:

| CVE | CISA’s name |
|-----|-------------|
| CVE-2023-25914 | Danfoss AK-SM 800A path traversal |
| CVE-2023-25915 | Danfoss AK-SM 800A improper input validation |
| CVE-2025-41450 | Danfoss AK-SM 800A improper authentication |
| CVE-2026-103406 | HPE Juniper Session Smart Conductor and Router, OS command injection: [dedicated Signal](/signals/juniper-session-smart-conductor-rce-cve-2026-103406) |
| CVE-2026-133275 | Mitel MiCollab, unrestricted upload of a dangerous file type: [dedicated Signal](/signals/mitel-micollab-zero-day-ai-intrusions-cve-2026-133323) |
| CVE-2026-133303 | Mitel MiCollab, XML injection |
| CVE-2026-133311 | Mitel MiCollab, weak authentication |
| CVE-2026-133323 | Mitel MiCollab, OS command injection |
| CVE-2026-133324 | Mitel MiCollab, not failing securely |
| CVE-2026-133469 | Vates Xen Orchestra, improper validation of a specified type of input: [dedicated Signal](/signals/vates-xen-orchestra-auth-bypass-cve-2026-133469) |

The three Danfoss IDs are 2023 and 2025. They are new to *this* catalog drop, not new bugs.

## 24 November: three additions

[The alert](https://www.cisa.gov/news-events/alerts/2026/11/24/cisa-adds-three-known-exploited-vulnerabilities-catalog):

| CVE | CISA’s name |
|-----|-------------|
| CVE-2026-131914 | Idunno AntiCsrf, deserialization of untrusted data |
| CVE-2026-132165 | Drupal core, remote code execution: [dedicated Signal](/signals/drupal-fail2install-takeover-cve-2026-136716) |
| CVE-2026-132224 | Optimizely Web Experimentation: [dedicated Signal](/signals/optimizely-web-experimentation-cve-2026-132224) |

## 23 November: two additions

[The alert](https://www.cisa.gov/news-events/alerts/2026/11/23/cisa-adds-two-known-exploited-vulnerabilities-catalog) (remediation due **26 November 2026**, BOD 26-04 forensic triage; covered in [our dedicated Signal](/signals/monai-label-mailassure-kev-nov-23-2026)):

| CVE | CISA’s name |
|-----|-------------|
| CVE-2026-133968 | Project MONAI MONAI Label path traversal (CAIRN autonomous AI-agent zero-day) |
| CVE-2026-134624 | N-able MailAssure (SpamExperts) SSRF |

## 20 November: four additions

[The alert](https://www.cisa.gov/news-events/alerts/2026/11/20/cisa-adds-four-known-exploited-vulnerabilities-catalog):

| CVE | CISA’s name |
|-----|-------------|
| CVE-2025-42884 | SAP NetWeaver, improper neutralization of special elements in a data query |
| CVE-2026-76466 | Cisco Expressway Series, hard-coded credentials |
| CVE-2026-123890 | VMware vCenter, authentication bypass using an alternate path or channel (ARMORY CASTLE / `BONESAW` since Sept; contrast with non-KEV `CVE-2026-123903` in [VMSA-2026-0011](/signals/vmware-vmsa-2026-0011-vcenter-esx-cve-2026-123903)) |
| CVE-2026-129448 | Apache Roller, deserialization of untrusted data |

## 10-18 November: verified catalog rows

Catalog `2026.11.25` also includes these November additions verified directly against the JSON export:

| Date Added | CVE | Product & Issue | Due Date |
|------------|-----|-----------------|----------|
| 2026-11-18 | **CVE-2024-10441** | Synology DiskStation Manager (DSM), improper output encoding (**Known ransomware campaign use**) | 2026-11-21 |
| 2026-11-18 | **CVE-2026-40217** | BerriAI LiteLLM (see [CVE-2026-42208](/signals/litellm-proxy-sqli-cve-2026-42208)) | 2026-12-02 |
| 2026-11-18 | **CVE-2026-90817** | Vanderbilt University REDCap code injection | 2026-11-21 |
| 2026-11-18 | **CVE-2026-90436** | Apache Axis unsafe reflection (used in the [Citrix Endpoint Management cloud breach](/signals/citrix-endpoint-management-cloud-breach-dec-2026)) | 2026-11-21 |
| 2026-11-17 | **CVE-2026-115731** | Perforce Puppet Enterprise deserialization of untrusted data | 2026-12-01 |
| 2026-11-13 | **CVE-2026-123039** | Check Point Gaia DynamicCLI world-writable socket LPE (chained with PHP2Shell per `sk1000362`) | 2026-11-16 |
| 2026-11-13 | **CVE-2026-114713** | UnrealIRCd | 2026-11-16 |
| 2026-11-10 | **CVE-2026-124194 / -125350 / -20320 / -111793** | Microsoft Office, Google Chromium, Cisco BroadWorks, Openwave Webtop Media Transcoder | 2026-11-24 |
| 2026-11-10 | **CVE-2026-111560 / -116606** | Barracuda Networks & Barracuda ESG | 2026-11-13 |

## Earlier in the window, still without their own Signal

These IDs were on the catalog pass and still have no file of their own. The class words are not repeated here, because those catalog descriptions were not re-opened for this card. Confirm each one in the [KEV catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) before you treat the row as a specific bug class.

- Citrix NetScaler: CVE-2026-88771, CVE-2026-88772, CVE-2026-88779. The existing NetScaler note is [CVE-2026-19490](/signals/cisa-kev-september-8-9-2026).
- Ivanti Connect Secure: CVE-2026-104935, CVE-2026-111357, CVE-2026-118527.
- Barracuda: CVE-2026-116606, CVE-2026-111560.
- PAN-OS: CVE-2026-0322.
- Cisco Secure Email Gateway: CVE-2026-76461, CVE-2026-76519.
- Check Point: CVE-2026-85102, CVE-2026-93616.
- F5 BIG-IP APM: CVE-2026-94127.
- Cisco ISE: CVE-2026-76460. [Cisco’s advisory](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-ISE-ABP-VNSW7Tn5) is the vendor page the pass cited.
- SonicOS SSLVPN: CVE-2026-19868. The existing SonicWall file is [SMA1000](/signals/sonicwall-sma1000-ssrf-rce-cve-2026-83548).
- WordPress core: CVE-2026-87902. The existing WordPress file is [WP2Shell](/signals/wp2shell-wordpress-sqli-rce-cve-2026-63030).
- Catalyst SD-WAN Manager: CVE-2026-76504.
- LiteLLM: CVE-2026-40217. The existing LiteLLM file is [CVE-2026-42208](/signals/litellm-proxy-sqli-cve-2026-42208).
- Also still unfiled: FortiMail CVE-2026-104286, Arista VeloCloud CVE-2026-93952, GitLab CVE-2026-85706 (not [CVE-2026-110264](/signals/gitlab-regex-compiler-rce-cve-2026-110264)), SharePoint CVE-2026-65660, ScreenConnect CVE-2026-84869, AhsayCBS CVE-2026-105133 and CVE-2026-105134, JFrog CVE-2026-42016 and CVE-2026-42018 (the existing Artifactory file is [CVE-2026-82329](/signals/jfrog-artifactory-auth-bypass-cve-2026-82329)).

CVE-2026-20182 (Cisco Catalyst SD-WAN Controller, Manager, and Validator) has been on KEV since May 2026. The CVE.now critical feed’s 26 November update only recorded that public exploit code exists. [Cisco’s advisory](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-sdwan-rpa2-v69WY2SW) is the vendor page. It is a backfill, not a November discovery.

## NightmareEclipse, same window

Three repos on Project Nightcrawler have no Signal yet. The pages were opened. The claims below are the README titles, not a reproduced result, and none of them names a CVE.

- [FastUnlock](https://git.projectnightcrawler.dev/NightmareEclipse/FastUnlock) (commits through 21 November): the author calls it a Windows Narrator lock-screen bypass that can get past BitLocker and run as the lock-screen account `WsiAccount`.
- [SignDrop](https://git.projectnightcrawler.dev/NightmareEclipse/SignDrop) (10 November): the author calls it a Common Log File System local privilege escalation.
- [BigDiskBuster](https://git.projectnightcrawler.dev/NightmareEclipse/BigDiskBuster) (19 September): the author calls it a Windows Defender update denial of service, in the same family as [UnDefend](/signals/undefend-defender-dos-cve-2026-45498), and says the proof of concept is buggy.

## What was checked and is not a new story

CVE.now is up. `latest.md` is a newest-first CVE feed, 100 to a page, not a September-to-November archive. The critical JSON feed is KEV, or CVSS at least 9.0 on a tracked product, or EPSS at least 10% with CVSS at least 7.0. Re-checked **27 November 2026** after the 18:03 UTC release: CISA KEV is at catalog `2026.11.27` (1,808 entries). Three CVEs were added on 27 November: GeoServer `CVE-2026-120705` and `CVE-2026-129243` (due 30 November), and Drupal `CVE-2026-136716` (due 30 November). Church of Malware’s visible 25-26 November stream adds Cacti `4HTTP2SHELL` ([dedicated Signal](/signals/cacti-4http2root-unpatched-sqli-rce-zero-day)), while Sploitus Trending on 27 November indexes already-covered [React2Shell](/signals/react2shell-cve-2025-55182), [Node2Shell](/signals/node2shell-cve-2026-111497), [Chrome CVE-2026-134401](/signals/chrome-variations-sandbox-escape-cve-2026-134401), [binary-parser CVE-2026-134814](/signals/binary-parser-code-injection-cve-2026-134814), an October NGINX map/regex PoC (`CVE-2026-93479`, patched in `1.30.6 / 1.31.7`; noted in [our NGINX update](/signals/nginx2root-http2-heap-overflow-cve-2026-123007)), Linux kernel POSIX timer UAF `CVE-2026-98260`, and a non-CVE Windows `FileLock.sys` LPE PoC. Confirmed **absent** from KEV catalog `2026.11.27` as of 27 November: Cacti `4HTTP2ROOT`, Mitel OpenScape `MISA-2026-0013` (`CVE-2026-137724 / -137721 / -137723`), RealVNC `CVE-2026-137738`, Broadcom `VMSA-2026-0011` (`CVE-2026-123903` et al.), Jenkins `CVE-2026-136835`, Webmin `CVE-2026-137715`, W3 Total Cache `CVE-2026-119071 / -135616`, Sneeit/CRMPerks (`CVE-2026-106125 / -115867`), GeoServer `CVE-2026-129245`, NGINX2Root `CVE-2026-123007`, Hex.pm `CVE-2026-129514`, SEPPMAIL `CVE-2026-130637`, and `llama.cpp` `CVE-2026-137567`.

## Operator order

1. Internet-facing, from the alerts actually re-read: Drupal core, MiCollab, Juniper Session Smart, Xen Orchestra, vCenter, Cisco Expressway.
2. Then the edge products in the earlier list: NetScaler, Connect Secure, Barracuda, PAN-OS, Secure Email Gateway, Check Point, F5 APM, ISE, SonicOS SSLVPN.
3. The dedicated Signals (Optimizely, PHP, OpenSSH, the GitLab regex compiler, Node.js Brotli) are the rows where versions were checked. Do not invent a build number from this cluster.

## Related Signals

- [CISA KEV 8-9 September](/signals/cisa-kev-september-8-9-2026)
- [CISA KEV early September](/signals/cisa-kev-september-2026-cluster)
- [Optimizely](/signals/optimizely-web-experimentation-cve-2026-132224)
- [php2shell](/signals/php2shell-unauth-rce-cve-2026-109618)
- [SSHole](/signals/openssh-musl-auth-bypass-cve-2026-123158)
- [Java4Shell](/signals/java4shell-openjdk-base64-cve-2026-114938)

## Sources

- [CISA KEV JSON feed, catalog 2026.12.31](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
- [CISA KEV JSON feed, catalog 2026.12.29](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
- [CISA alert: 28 December 2026 (three additions)](https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog)
- [CISA KEV JSON feed, catalog 2026.12.28](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
- [CISA KEV JSON feed, catalog 2026.12.22](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
- [CISA KEV JSON feed, catalog 2026.12.11](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
- [CISA: one KEV addition, 11 December 2026](https://www.cisa.gov/news-events/alerts/2026/12/11/cisa-adds-one-known-exploited-vulnerability-catalog)
- [CISA: six KEV additions, 9 December 2026](https://www.cisa.gov/news-events/alerts/2026/12/09/cisa-adds-six-known-exploited-vulnerabilities-catalog)
- [CISA: one KEV addition, 7 December 2026](https://www.cisa.gov/news-events/alerts/2026/12/07/cisa-adds-one-known-exploited-vulnerability-catalog)
- [CISA: three KEV additions, 4 December 2026](https://www.cisa.gov/news-events/alerts/2026/12/04/cisa-adds-three-known-exploited-vulnerabilities-catalog)
- [CISA: one KEV addition, 3 December 2026](https://www.cisa.gov/news-events/alerts/2026/12/03/cisa-adds-one-known-exploited-vulnerability-catalog)
- [CISA: two KEV additions, 30 November 2026](https://www.cisa.gov/news-events/alerts/2026/11/30/cisa-adds-two-known-exploited-vulnerabilities-catalog)
- [CISA: three KEV additions, 27 November 2026](https://www.cisa.gov/news-events/alerts/2026/11/27/cisa-adds-three-known-exploited-vulnerabilities-catalog)
- [CISA: 10 KEV additions, 25 November 2026](https://www.cisa.gov/news-events/alerts/2026/11/25/cisa-adds-10-known-exploited-vulnerabilities-catalog)
- [CISA: three KEV additions, 24 November 2026](https://www.cisa.gov/news-events/alerts/2026/11/24/cisa-adds-three-known-exploited-vulnerabilities-catalog)
- [CISA: four KEV additions, 20 November 2026](https://www.cisa.gov/news-events/alerts/2026/11/20/cisa-adds-four-known-exploited-vulnerabilities-catalog)
- [CISA KEV catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [FastUnlock](https://git.projectnightcrawler.dev/NightmareEclipse/FastUnlock)
- [SignDrop](https://git.projectnightcrawler.dev/NightmareEclipse/SignDrop)
- [BigDiskBuster](https://git.projectnightcrawler.dev/NightmareEclipse/BigDiskBuster)
- [CISA alert: 23 December 2026 (four additions)](https://www.cisa.gov/news-events/alerts/2026/12/23/cisa-adds-four-known-exploited-vulnerabilities-catalog)
- [CISA: 22 KEV additions, 16 December 2026](https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog)
- [CISA: two KEV additions, 15 December 2026](https://www.cisa.gov/news-events/alerts/2026/12/15/cisa-adds-two-known-exploited-vulnerabilities-catalog)
