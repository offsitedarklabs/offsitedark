---
title: "PyPI Package machine-learning-safe-json Runs Downloaded Code on Import"
slug: "pypi-machine-learning-safe-json-remote-code-loader-dec-2026"
date: 2026-12-31
type: news
category: ai
tags: [pypi, machine-learning-safe-json, python, malware, supply-chain, code-execution, agents]
excerpt: "GitHub published GHSA-xcw4-7xwj-xq3f for the PyPI package machine-learning-safe-json 1.1.2. Importing it downloads and executes unsigned Python code from an unrelated server. No fixed version; remove it. Not in CISA KEV."
source: "GitHub Advisory Database"
sourceUrl: "https://github.com/advisories/GHSA-xcw4-7xwj-xq3f"
draft: false
---

## Summary

Search Python environments for `machine-learning-safe-json`. Version `1.1.2` downloads code from a remote server when imported and runs it inside the Python process. GitHub published the critical malware advisory GHSA-xcw4-7xwj-xq3f on 31 December 2026 at 00:30 CST. Status: **Weaponized**, because the package was distributed with the code loader.

## Vulnerability details

| Package | Malicious version | Fixed in |
|---|---|---|
| `machine-learning-safe-json` | `1.1.2` | No fix listed |

The package advertises JSON extraction and repair for LLM output. According to the Amazon Inspector analysis cited by OpenSSF, one module does implement that function. Another module runs automatically during import:

- It requests `fortrana-update[.]com/images/SafeJson.png`.
- It decodes the response as text and executes it as Python.
- It does not check a hash or signature, so the server can return different code at any time.
- That host is unrelated to the repository the package names.

The downloaded code runs with the permissions of the importing process. That includes access to the process environment, files and any credentials available to it.

## What is confirmed and what is not

| Question | Status | Notes |
|---|---|---|
| Does the package execute remote code? | Reported by Amazon Inspector | Published through OpenSSF and GitHub |
| What did the remote server return? | Unknown | The advisory does not describe the downloaded content |
| How many people installed it? | Unknown | No download or victim counts |
| Who published it? | Unknown | No attribution is given |

## Exploitation status

- **Status:** Weaponized.
- **Confidence:** Medium. GitHub and OpenSSF both rely on the same Amazon Inspector analysis.
- The package was not downloaded or run here.

## Operator actions

1. Search `requirements.txt`, `uv.lock`, `poetry.lock`, `pyproject.toml`, container images and notebooks for `machine-learning-safe-json`. Check installed packages with `python3 -m pip list`.
2. Isolate any workstation or build runner that imported it. Rebuild the environment from reviewed dependencies.
3. From a clean system, rotate credentials available to that environment, including cloud keys, API tokens and package publishing tokens.
4. Search DNS and proxy logs for `fortrana-update[.]com`.
5. Pin and hash dependencies, and review new packages before adding them to projects that handle credentials.

## Sources

- [GitHub advisory: GHSA-xcw4-7xwj-xq3f](https://github.com/advisories/GHSA-xcw4-7xwj-xq3f)
- [OSV: MAL-2026-22533](https://osv.dev/vulnerability/MAL-2026-22533)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
