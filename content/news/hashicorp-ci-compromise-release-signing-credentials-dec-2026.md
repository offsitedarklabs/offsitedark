---
title: "HashiCorp CI Compromise: Secret-Stealing Workflows Pushed to 12 Repos, New Releases Paused (HCSEC-2026-64)"
slug: "hashicorp-ci-compromise-release-signing-credentials-dec-2026"
date: 2026-12-07
type: news
category: news
tags: [hashicorp, terraform, vault, ci-cd, supply-chain, github, breach]
excerpt: "HashiCorp confirmed in HCSEC-2026-64 that it found malicious activity in its CI systems on 5 December. Aikido reports two bot accounts pushed secret-stealing GitHub Actions workflows to 12 repos, and says release-signing and Signore credentials appear to be among the secrets taken. HashiCorp has found no evidence published releases were compromised and is restricting new releases. On 9 December it added unauthorized access in HCP Terraform and suspended that service. On 11 December it said a small subset of customers were impacted and notified directly. No CVE, not in CISA KEV."
source: "HashiCorp"
sourceUrl: "https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844"
draft: false
---

## Summary

On **7 December 2026** HashiCorp published bulletin **HCSEC-2026-64**. It says that on **5 December 2026** it "identified potentially malicious activity involving our continuous integration (CI) systems", contained it, and is still working out the scope, including "potential unauthorized access to credentials used in our software build, signing, and distribution processes". HashiCorp says it has **not identified evidence that published community or enterprise releases of HashiCorp products have been compromised**, and that it is **restricting new software releases** while it validates and rotates credentials.

Earlier the same day, Aikido published its own investigation. It reports that two HashiCorp bot accounts pushed branches to 12 `hashicorp` repositories carrying GitHub Actions workflows and Go tests built to steal CI/CD secrets and cloud identity tokens. Aikido says the exposed secrets appear to include HashiCorp's release keys and the credentials for Signore, its signing service.

No CVE is involved, so nothing applies to CISA KEV.

**Update, 12 December 2026:** HashiCorp updated HCSEC-2026-64 on 11 December (18:25 UTC): "A small subset of customers have been impacted, and we have notified those customers directly." HCP Terraform is still suspended while HashiCorp hardens it for restoration, and the investigation is ongoing. HashiCorp has not said what data was touched or how many customers. HCP Terraform holds state files, workspace variables and provider credentials, so treat secrets stored there as exposed until you hear otherwise.

**Update, 9 December 2026:** HashiCorp updated HCSEC-2026-64 twice. On 8 December (21:49 UTC) it said its Signore1 signing key investigation is complete with no evidence the key was compromised or exfiltrated, found no unauthorized successful release-signing activity from 4 to 8 December, and verified the Vault Enterprise and Community release binaries. On 9 December (16:13 UTC) it added that it **identified unauthorized access within the HCP Terraform environment** (formerly Terraform Cloud) and suspended HCP Terraform services to contain it. Self-managed Vault, Terraform, Packer, Boundary, Consul and Nomad are said to be out of scope. Releases on releases.hashicorp.com and IBM Passport Advantage, and HashiCorp-maintained Terraform providers (AWS, Azure, GCP) and Vault plugins, were verified as authentic. HashiCorp has not said when the cloud access began, whether customer data was touched, or whether it is linked to the CI compromise. It says the investigation is not complete. The recommended precautions above still apply. Source: [HCSEC-2026-64](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844).

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Compromise of HashiCorp CI | Confirmed by HashiCorp | Detected 5 December 2026, bulletin 7 December 2026 |
| Method | Reported by Aikido | Bot accounts `hc-github-team-secure-vault-core` and `hashibot-web` pushed branches with secret-stealing workflows; pull requests used where branch workflows did not reach the secrets |
| Repositories | Reported by Aikido | 12 repos touched, including Vault, Packer, dev-portal and the AWS, Google, Azure and HCP Terraform providers. Credentials left the CI of at least six |
| Release-signing credentials taken | Reported by Aikido. HashiCorp found no compromise of the Signore1 signing key (8 December) | Aikido lists `HC_RELEASES_KEY_PROD`, `HC_RELEASES_KEY_STAGING`, `SIGNORE_CLIENT_ID` and `SIGNORE_CLIENT_SECRET`, an Artifactory token, a Terraform Registry sync token, GitHub tokens and a Vercel token for the developer site |
| Published releases tampered with | No evidence, per HashiCorp and Aikido | Both say they found nothing malicious on default branches, release branches, releases or the production developer site |
| Rotation finished | Not stated | HashiCorp says it is still identifying and rotating affected credentials |
| HCP Terraform access | Confirmed by HashiCorp (9 December) | Unauthorized access identified, service suspended. Timing, data impact and link to the CI incident not stated |
| HCP Terraform customers impacted | Confirmed by HashiCorp (11 December) | "A small subset of customers", notified directly. Number and data types not stated |
| Attribution | None | Neither source names an actor |

## Why it matters

Terraform checks provider signatures and the checksums in `.terraform.lock.hcl` when it installs. If the signing credentials were taken, a valid signature on a **new** release is not proof on its own. The checksums already in your lock file still protect the versions you run today. The Vercel token Aikido lists matters because developer.hashicorp.com hosts download links and install commands.

## Operator actions

HashiCorp's recommended precautions while the investigation continues:

1. Review activity logs for suspicious activity, including the IOCs below.
2. Pin Terraform dependencies with the dependency lock file (`.terraform.lock.hcl`).
3. Get Terraform providers only from official distribution channels, including the Terraform Registry.
4. Temporarily avoid automated upgrades of Terraform, providers and other HashiCorp software while HashiCorp rotates potentially affected signing credentials.

HCP Terraform customers, whether or not you got a notice: rotate cloud provider credentials, sensitive workspace variables and user, team and organization API tokens that were stored in HCP Terraform, and review cloud audit logs from 5 December onward for use of those credentials. This is our recommendation, not HashiCorp's.

Aikido adds: hold automatic upgrades from Dependabot, Renovate and `terraform init -upgrade`, and before adopting a new release check that it appears in HashiCorp's normal channels with a matching tag, changelog and announcement, not only that its signature verifies.

## Indicators of compromise

From HashiCorp HCSEC-2026-64:

- `154.192.25[.]245`
- `32.197.127[.]15`
- `84.75.40[.]249`
- `euploading[.]com`
- `app.lhr[.]life`

Aikido publishes more, including branch name patterns such as `probe-[0-9]{4}-*`, `ci/preview-env-*` and `ci/envprobe-*`, workflow files named `zz-probe-*.yml`, and workflow display names `docs-check` and `docs-link-check`.

## Sources

- [HashiCorp: HCSEC-2026-64, updated 11 December 2026](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-11-2026/78844)
- [HashiCorp: HCSEC-2026-64 Security Update Regarding HashiCorp CI Systems (7 December 2026)](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844)
- [Aikido: Stolen HashiCorp release keys put Terraform and Vault users at risk (7 December 2026)](https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk)
- [BleepingComputer: HashiCorp confirms Terraform cloud breach, suspends services (9 December 2026)](https://www.bleepingcomputer.com/news/security/hashicorp-confirms-terraform-cloud-breach-suspends-services/)
- [BleepingComputer: HashiCorp GitHub breach exposes keys used to publish software](https://www.bleepingcomputer.com/news/security/hashicorp-github-breach-exposes-keys-used-to-publish-software/)
