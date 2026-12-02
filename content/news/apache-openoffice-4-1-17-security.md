---
title: "Apache OpenOffice 4.1.17 security fixes"
slug: "apache-openoffice-4-1-17-security"
date: 2026-10-14
type: news
category: news
tags: [apache, openoffice, rce, document, cve-2026-59265, cve-2026-90624]
excerpt: "Apache OpenOffice 4.1.17 (14 October 2026) lists 16 security CVEs fixed, including document-driven takeover and PDF/DXF/WW8 memory corruption bugs. Not in CISA KEV."
source: "Apache OpenOffice"
sourceUrl: "https://www.openoffice.org/security/bulletin.html"
draft: false
---

## Summary

On **14 October 2026** Apache OpenOffice announced **4.1.17** (project blog: Wakefield, DE). The [Security Team Bulletin](https://www.openoffice.org/security/bulletin.html) lists **16** CVEs as fixed in that release. No single CNA CVSS was pulled for this cluster Signal. **Not in CISA KEV** (catalog 2026.11.30) for the IDs checked in this write-up’s scope.

## Fixed in 4.1.17 (bulletin list)

| CVE | Bulletin summary |
|-----|------------------|
| CVE-2026-59263 | Crafted documents display different data across programs instead of corrupt |
| CVE-2026-59264 | Uncontrolled search path in Windows installer |
| CVE-2026-59265 | Opening a malicious document can lead to system takeover |
| CVE-2026-59267 | Heap buffer overflow in DXF LWPOLYLINE import |
| CVE-2026-59268 | Heap OOB write in WW8 PLCF reader |
| CVE-2026-90624 | PDF parsing heap overflow → RCE |
| CVE-2026-90625 | HyperHyperSQL arbitrary file creation |
| CVE-2026-90626 | OOB write importing encrypted PDFs |
| CVE-2026-90627 | Local file inclusion via SQL provider / flat DB refs |
| CVE-2026-90628 | Stack overflow in CFF hint handling |
| CVE-2026-90629 | OOB memory access during WMF import |
| CVE-2026-90631 | Remote document loaded without prompt (possible env leak) |
| CVE-2026-90632 | Local file inclusion via GStreamer plugin |
| CVE-2026-90634 | OOB write importing encrypted PDFs |
| CVE-2026-90638 | OOB write in CFF / OpenType decoding |
| CVE-2026-90640 | Local file disclosure via SVG/HTML `file://` refs |

## Mitigation

Upgrade to **Apache OpenOffice 4.1.17** from the project download site. Treat untrusted documents as hostile until upgraded.

## Sources

- [OpenOffice Security Team Bulletin](https://www.openoffice.org/security/bulletin.html)
- [Apache OpenOffice blog / 4.1.17 announce (14 Oct 2026)](https://blogs.apache.org/ooo/)
- [Download](https://www.openoffice.org/download/)
