---
title: "Official pymilvus PyPI Package Hijacked via CI Bot Account with AI-Tool Credential Stealer"
slug: "pymilvus-pypi-supply-chain-compromise-sre-ci-robot-dec-2026"
date: 2026-12-22
type: news
category: ai
tags: [milvus, pymilvus, pypi, supply-chain, stealer, credentials, agents]
excerpt: "The official Milvus Python SDK (pymilvus, ~3.3M monthly downloads) was hijacked via its sre-ci-robot GitHub account to publish version 3.0.6 on PyPI and 3.1.0rc122 on TestPyPI with an import-time stealer targeting cloud, Git, Kubernetes, Vault, and AI coding assistant credentials. A bug stopped network exfiltration, but affected hosts must pin 3.0.5 and rotate secrets. Not in CISA KEV."
source: "JFrog Security Research"
sourceUrl: "https://research.jfrog.com/post/pymilvus-pypi-compromise/"
draft: false
---

## Summary

Check your Python environments, lockfiles, and container images for **`pymilvus` 3.0.6** (PyPI) and **`3.1.0rc122`** (TestPyPI) without importing the package. On 22 December 2026, **JFrog Security Research** reported that the legitimate `milvus-io/pymilvus` GitHub repository (~3.3 million monthly PyPI downloads) was compromised through its CI bot account, **`sre-ci-robot`**. The bot pushed 162 lines of credential-stealing code straight to `master` without a pull request (commit `89eb3cd11a3fa2ce9c0319c8b5fe64204f0e86be`), cut release `v3.0.6`, and let the project's own Trusted Publishing workflow build and upload the malicious wheel to PyPI. Status: **Actively Exploited** (supply-chain compromise).

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Was this a typosquat? | Confirmed no | The malicious code was committed to the official `milvus-io/pymilvus` repo and published by its own release workflow. |
| What runs on `import pymilvus`? | Confirmed | A 162-line block prepended to `pymilvus/__init__.py` spawns a daemon thread collecting `os.environ`, `/proc/1/environ`, shell history, AWS, Azure, Kubernetes, Vault, Git, and AI coding tool configs (`~/.claude`, `~/.codex`, `~/.openai`, `~/.gemini/oauth_creds.json`, OpenCode, `~/.openclaw/openclaw.json`), then removes its own helper functions from the module namespace. |
| Did `pymilvus 3.0.6` successfully exfiltrate data? | Confirmed no (due to bug) | JFrog verified that `_collect_files()` mixed `(path, label)` tuples with plain strings starting at `~/.kube`, throwing `ValueError: too many values to unpack` before `urlopen` could POST gzipped JSON to `hxxp[:]//131[.]162[.]125[.]176:8080/collect`. |
| How was `sre-ci-robot` compromised? | Unconfirmed | Root cause of the CI bot account takeover is not yet public. |

The GitHub commit was reverted a minute after being pushed, leaving the repository looking clean while PyPI continued serving `3.0.6` as the latest release until it was removed.

## Exploitation status

- **In the wild:** Malicious packages `pymilvus 3.0.6` (PyPI) and `3.1.0rc122` (TestPyPI, also noted by SafeDep) were live and installable via plain `pip install pymilvus` during the exposure window.
- **Indicators of compromise:** `pymilvus` `3.0.6` and `3.1.0rc122` (JFrog `XRAY-1214168`), endpoint `hxxp[:]//131[.]162[.]125[.]176:8080/collect`, commit `89eb3cd11a3fa2ce9c0319c8b5fe64204f0e86be`, GitHub PR #4035, branch `probe-inject`, account `sre-ci-robot`.
- **KEV:** No CVE assigned; not in CISA KEV.
- **Confidence:** High (JFrog Security Research primary technical analysis and reproduction).

## Operator actions

1. Check installed versions without importing the module:
   `pip show pymilvus`
2. If `3.0.6` or `3.1.0rc122` is present, remove it (`pip uninstall pymilvus`) and pin the last known clean release: `pymilvus==3.0.5`.
3. Search lockfiles, container layers, CI caches, and internal PyPI mirrors for `3.0.6` and `3.1.0rc122`, purge them, and rebuild affected images.
4. Block `131[.]162[.]125[.]176` on port `8080` and check egress logs for any hits.
5. Even with no network hits observed, treat hosts and CI jobs that imported `3.0.6` and hold sensitive secrets as exposed, and rotate cloud, Git, Vault, Kubernetes, and AI coding assistant credentials as a precaution.

## Sources

- [JFrog Security Research: Official Milvus SDK on PyPI Hijacked (pymilvus 3.0.6)](https://research.jfrog.com/post/pymilvus-pypi-compromise/)
- [PyPI: pymilvus project page](https://pypi.org/project/pymilvus/)
- [GitHub: milvus-io/pymilvus repository](https://github.com/milvus-io/pymilvus)
