---
title: "gVisor Escape: Four Chained Bugs Take a Container Image to Host Root in the Default Config"
slug: "gvisor-systrap-directfs-container-escape-xint-dec-2026"
date: 2026-12-09
type: news
category: news
tags: [gvisor, google, containers, sandbox-escape, privilege-escalation, agents, linux]
excerpt: "Xint chained three systrap bugs and one DirectFS bug in gVisor so an attacker-controlled OCI image could write the host root disk and run code as host root, no special flags. Affects release-20261019.0 through release-20261109.0, fixed in release-20261130.0. No CVE assigned, no exploitation known. Not in CISA KEV."
source: "Xint"
sourceUrl: "https://xint.io/blog/4-vulnerabilities-that-enabled-a-gvisor-escape"
draft: false
---

## Summary

Xint published "4 Vulnerabilities That Enabled a gVisor Escape" on 8 December 2026. Researcher Taisic Yun found and chained four bugs in **gVisor**, Google's userspace-kernel sandbox. Starting from an attacker-controlled OCI image running under gVisor, the chain got read and write access to the host's root block device and then code execution as **UID 0 on the host**. Xint says no special flags or extra configuration were needed.

Status: **Disclosed**. The finder's lab result; no exploitation reported. No CVE IDs were found in public records at check time (9 December 2026). Not in CISA KEV.

## Vulnerability details

| Bug | Component | What goes wrong | Fix |
|-----|-----------|-----------------|-----|
| 1 | systrap | A writable mapping stays in place after sysmsg (stub thread) setup fails | #18072 |
| 2 | systrap | An unverified system call return value becomes the new stub PID | #18073 |
| 3 | systrap | Two objects own one seccomp listener FD | #18074 |
| 4 | DirectFS | A data FD to a host file is opened before its file type is checked | #15597 |

| Field | Value |
|-------|-------|
| Affected | `release-20261019.0` through `release-20261109.0` |
| Fixed | `release-20261130.0` (released 2 December 2026), fixes bugs 1 to 3 and blocks the chain |
| Bug 4 | Treated as a duplicate of an earlier report and fixed in #15597 (`release-20261116.0`, 17 November) |
| Open issue | Xint reported a bypass of #15597 on 2 December; under vendor review at publication |

The same release added device cgroup restrictions (#16485), which Xint says gives another layer against the final step of its chain.

## Exploitation status

- **In the wild:** none reported.
- **Public PoC:** the write-up describes the chain; no exploit code was opened or run here.
- **Confidence:** High on the chain and the fixed release (finder's write-up with linked upstream patches). The DirectFS bypass is reported by Xint and not yet confirmed by the gVisor team.

## Operator actions

1. **Check `runsc --version`** on every node that runs gVisor, and move to `release-20261130.0` or later.
2. **Do not rely on the sandbox alone** for untrusted or agent-generated code. Keep host devices, mounts and credentials out of reach, run untrusted tenants on separate nodes, and watch the follow-up report on DirectFS.
3. **Managed platforms** (GKE Sandbox and other gVisor-based services): check your provider's notes for the runsc version they run.

## Sources

- [Xint: 4 Vulnerabilities That Enabled a gVisor Escape](https://xint.io/blog/4-vulnerabilities-that-enabled-a-gvisor-escape)
- [gVisor releases on GitHub](https://github.com/google/gvisor/releases)
