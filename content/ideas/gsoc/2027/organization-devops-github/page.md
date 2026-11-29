---
title: "Configure GitHub organization, repository teams and access management"
description: "Configure and organize the existing GitHub organization; it has already been created. Make repository access team-based, consistent, secure and easy to maintain without granting repository settings/administrative access to ordinary collaborators."
updated: 2026-11-29
draft: true
placeholder: false
---

**Project length:** 350 hours (large)

## Description

Configure and organize the existing GitHub organization; it has already been created. Make repository access team-based, consistent, secure and easy to maintain without granting repository settings/administrative access to ordinary collaborators.

## Expected outcomes and deliverables

- Design reusable team/repository provisioning and access-policy validation: least-privilege roles, reproducible repository creation, ownership, branch protections and drift reports. Exercise against isolated test repositories; document rollback and avoid granting ordinary collaborators repository settings/admin access.
- Audit the current repositories, projects, existing CI/CD, release processes, templates and cloud deployments. As a new organization, useful automation and shared conventions may be missing: identify concrete gaps and describe their value, prioritization, estimated effort and acceptance tests in your proposal. Do not introduce workflows, bots or templates merely because they exist elsewhere.
- Inventory existing cloud-based services and propose and implement appropriate migrations to Kubernetes-native architecture, aligned with the Agent Platform approach. Prefer OCI Free Tier / OKE Basic with eligible free resources; evaluate ARM/K3s where appropriate. Preserve availability, persistent data, rollback and security; document justified exceptions rather than force Kubernetes onto projects that do not need it.
- Follow Agent Platform development, help improve its deployment and operations, and coordinate reusable infrastructure, observability and CI/CD improvements with its maintainers.
- Measure and reduce resource usage across services: identify actual CPU, memory, storage, network and idle costs; simplify or redesign inefficient architecture where evidence supports it. Compare before/after measurements and preserve functionality, performance and reliability. Avoid over-engineering and unnecessary complexity. Coordinate cost attribution and pricing with the separate cloud-cost idea.
- Deliver bounded reusable software and validated migrations, not routine administration. Use isolated environments and least privilege; no production credentials needed for pre-evaluation.

## Willing to learn the following tech stack

GitHub Actions, Terraform, Kubernetes, Oracle Cloud Infrastructure.


## Scope and constraints

Archived internal concept, not an approved public GSoC idea. Routine administration, privileged access, purchases and operational configuration are outside contributor scope. Only a reusable, testable open-source engineering component may be reconsidered after owner approval and mentor confirmation.

## Mentors

To be confirmed before publication.

## Pre-evaluation

Contact mentors in the [official Discord server](https://discord.gg/5HkAwUjNR) for the project-specific pre-evaluation assessment or assigned task. Follow the [MVP submission rules](https://discord.com/channels/1576086775686893618/1576086775686893620/1576202533351727235) and [proposal requirements](https://discord.com/channels/1576086775686893618/1576086775686893620/1576211760606617771).
