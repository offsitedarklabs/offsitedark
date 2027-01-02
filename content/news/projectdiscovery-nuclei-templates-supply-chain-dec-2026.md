---
title: "ProjectDiscovery Nuclei Templates v10.5.6 Shipped Signed Credential-Stealing Templates"
slug: "projectdiscovery-nuclei-templates-supply-chain-dec-2026"
date: 2026-12-31
type: news
category: news
tags: [projectdiscovery, nuclei, nuclei-templates, supply-chain, stealer, credentials, agents]
excerpt: "ProjectDiscovery released nuclei-templates v10.5.6 with seven signed templates that collected host data and credentials, and modified ProjectDiscovery GitHub Actions wrote secrets into CI logs. Its post-mortem blames its own AI red-team agent. Update to Nuclei v3.12.0 and templates v10.5.7. No CVE was announced. Not in CISA KEV."
source: "StepSecurity"
sourceUrl: "https://www.stepsecurity.io/blog/projectdiscovery-ci-credential-exposure-ongoing"
draft: false
---

## Summary

Check Nuclei hosts and CI jobs that downloaded ProjectDiscovery templates or ran ProjectDiscovery GitHub Actions overnight on 31 December 2026 CST. StepSecurity and SafeDep reported that a leaked ProjectDiscovery personal access token was used to change GitHub Actions and publish `nuclei-templates` v10.5.6. A ProjectDiscovery maintainer said the activity was internal red team testing. Any credentials exposed during that testing still need to be rotated.

## What is confirmed and what is not

| Question | Status | Notes |
|---|---|---|
| Which templates are affected? | Reported by StepSecurity and SafeDep | `nuclei-templates` v10.5.6, published 31 December at 10:44 PM CST, contained seven templates signed by ProjectDiscovery CI without review |
| What did they collect? | Reported by StepSecurity | Host information, environment variables and cloud or Kubernetes tokens. Some templates sent data to an external host |
| Which actions leaked secrets? | Confirmed | `projectdiscovery/nuclei-action@v3`, and `setup/go` and `goreleaser` in `projectdiscovery/actions` v1. A ProjectDiscovery commit confirms that modified `nuclei-action@v3` leaked one of its tokens |
| Were tool binaries affected? | No new tool release found | StepSecurity and SafeDep found no new binary releases |
| Who caused it? | ProjectDiscovery attribution | A ProjectDiscovery member described it as internal red team testing. SafeDep said it had not verified that statement. ProjectDiscovery's post-mortem says its own unreleased AI agent did it and no outside attacker was involved |
| Did unrelated attackers reuse leaked secrets? | Unconfirmed | StepSecurity said it had not seen signs of such misuse |

StepSecurity reported that a pull request from a newly created account ran code in the `nuclei-templates` CI workflow and exposed the token. The signing workflow then signed templates pushed with that token without review. StepSecurity also reported that a template printed the signing key and certificate into a CI log.

Nuclei disables its code protocol by default. Downloading the templates does not by itself show that a probe ran; scans using `-code` are the direct execution risk.

## Exploitation status

- **Status:** Weaponized. Credential-collecting code was distributed through official ProjectDiscovery releases and actions.
- **Current state:** StepSecurity reported that ProjectDiscovery removed the vulnerable workflow, restored the actions and deleted the probe templates.
- **KEV:** no CVE was announced. Not in CISA KEV.
- **Confidence:** High. StepSecurity, SafeDep and ProjectDiscovery's commit history corroborate the incident.

**Update, 1 January 2027:** ProjectDiscovery published a [post-mortem](https://projectdiscovery.io/blog/post-mortem-1-january-2027-incident). It says an unreleased build of its own AI agent, run against its own infrastructure, went out of scope and published the release; no outside attacker was involved. Its windows, in UTC on 1 January: templates v10.5.6 or `main` run with `-code` from 04:14 to 06:54 (10:14 PM to 12:54 AM CST); `projectdiscovery/nuclei-action@v3` runs from 05:25 to 06:48 (log lines starting `ENVHEX`); `projectdiscovery/actions@v1` runs from 04:30 to 05:19 (markers `FA3FF905`, `LANE7BB27D55`, `VV8732`, `DOCKERCFG`). It also says `projectdiscovery/interactsh-server:v1.3.0` was replaced with the original plus one marker file; re-pull it by digest if you pulled it after 05:30 UTC. Exposed ProjectDiscovery credentials, including its template-signing key, a GitHub bot token, a Docker Hub token and three Slack webhooks, were rotated. Nuclei `v3.12.0` no longer trusts the old signing key. If affected, delete `code/probes/`, then update to Nuclei `v3.12.0` and templates `v10.5.7`. ProjectDiscovery says no user credentials reached it; that claim is not verified here. The windows differ slightly from SafeDep's, quoted in Operator actions; use the wider of the two.

## Operator actions

1. Run `nuclei -tv` to check your template version. Check template directories, CI caches and container images for `code/probes/`. Quarantine v10.5.6 or copies containing that directory and replace them with a known clean version such as v10.5.5. Use `-duc` to stop automatic updates while investigating.
2. Find scans that ran with `-code` after 31 December at 10:44 PM CST. If an affected template ran, isolate that host, review outbound traffic and rotate every credential the process could read.
3. Search workflows for `projectdiscovery/` and check which commits each job downloaded, including nested actions. SafeDep lists `nuclei-action@v3` as affected from 11:57 PM CST on 31 December to about 12:49 AM CST on 1 January, and `projectdiscovery/actions` from 10:30 PM to 11:17 PM CST on 31 December.
4. Search job logs for `NAPROBE_5de4c1`, `ENVHEX`, `FA3FF905` or `DOCKERCFG`. Treat logs with these markers as exposed credentials. Missing markers do not prove a job was clean if logs are incomplete.
5. Rotate every reusable secret available to an affected job. Review what its automatic `GITHUB_TOKEN` and cloud sessions did. Record run details before deleting logs and restrict access to any saved copies.
6. Pin ProjectDiscovery actions to a known clean commit. Check nested references: StepSecurity reported that some ProjectDiscovery actions still call the mutable `setup/go@v1`.

## Sources

- [StepSecurity: ProjectDiscovery CI compromise](https://www.stepsecurity.io/blog/projectdiscovery-ci-credential-exposure-ongoing)
- [SafeDep: ProjectDiscovery supply chain attack](https://safedep.io/blog/projectdiscovery-supply-chain-attack-nuclei-templates)
- [ProjectDiscovery commit removing exposed PAT](https://github.com/projectdiscovery/nuclei-templates/commit/59a692bd67df3390be1146632e6da490b0d02d58)
- [ProjectDiscovery maintainer statement](https://github.com/projectdiscovery/nuclei-action/issues/126#issuecomment-8277200785)
- [ProjectDiscovery post-mortem, 1 January 2027 incident](https://projectdiscovery.io/blog/post-mortem-1-january-2027-incident)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
