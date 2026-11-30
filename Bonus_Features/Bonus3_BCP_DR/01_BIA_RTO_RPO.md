# Business Impact Analysis and Recovery Targets (Member 4)

**Project:** NileCart Egypt — fictional GRC case study  
**Purpose:** Set a defensible, testable starting point for continuity and recovery planning.  
**Status:** Member 4 planning proposal; targets below are assumptions for the academic scenario and require business-owner approval before any operational use.

## 1. Basis and assumptions

The asset names, risk IDs, and impact descriptions below follow Member 1's Sections 2–4 and the risk workbook. The source material identifies order loss as preventing shipments, inventory disruption as stopping picking/shipping, R4 as backups held in one location and never test-restored, and R6 as an online-store interruption risk. The selected control CT3 is a backup restoration test and offline copy. Payment processing is handled by a fictional external payment gateway; the case states that NileCart does not store payment-card data. The BIA therefore focuses on service continuity and payment reconciliation data, not cardholder-data recovery.

The case has no measured outage history, business-owner interviews, transaction volumes, contractual SLAs, or approved recovery targets. Impact ratings and RTO/RPO values are reasoned scenario assumptions, not observed facts. RTO means maximum target time to restore a usable service; RPO means maximum target age of restored data measured back from the disruption. These are targets, not guarantees.

## 2. Impact scale and prioritization method

- **High:** customer-facing or revenue/fulfillment operation is materially stopped; rapid workaround or recovery is needed.
- **Medium:** work can continue temporarily with a controlled workaround, but backlog, reconciliation, or operational exposure grows.
- **Lower:** disruption is inconvenient but does not immediately stop order fulfillment; recovery can follow critical services.

Priority is based on customer/revenue impact, dependencies, and risks R1/R4/R5/R6. It does not replace a quantified financial BIA.

## 3. Business impact analysis

| Business process | Supporting assets / dependencies | Disruption impact (fictional scenario) | Priority | Continuity approach |
|---|---|---|---|---|
| Receive and manage customer orders | A6 online store; A1 order file; A2 customer data; A5 staff accounts; A7 backups | New orders may stop; existing orders may be unavailable and shipments delayed (R1/R6). | Critical | Use a controlled minimal-order queue only if the outage is short and the approved channel is available; otherwise communicate service interruption and avoid unsafe local copies. |
| Pick, pack, and ship orders | A1 orders; A3 inventory; A2 delivery fields; A5 accounts; shipping provider | Warehouse cannot confirm items or delivery details; fulfillment backlog grows (R5). | High | Pause affected picks; use the last verified pick list only under a documented, time-limited approval; reconcile after restoration. |
| Process and reconcile payments | External payment gateway; A4 payment reports; A5 accounts; A7 backups | Checkout or reconciliation is delayed; duplicate retries or mismatched settlement records may create financial errors (R7). | High | Do not bypass the payment gateway or manually collect card data; queue reconciliation using gateway reference IDs when service returns. |
| Restore systems and business data | A7 backup files; A1, A3, A4, A6; A5/A8 administrative access | If backup is missing, corrupt, or untested, recovery may fail or restore stale data (R4). | Critical dependency | Validate an isolated restore point before returning services; keep a separate offline copy as a proposed control. |
| Administer systems and accounts | A5 staff accounts; A8 admin console; MFA (CT1) | Compromised admin access can prevent recovery or alter settings (R2/R8). | High | Revoke/disable suspected accounts, preserve logs, use a verified administrator and MFA before restoring privileged access. |

## 4. Proposed RTO/RPO targets

| Service / asset | Proposed priority | Proposed RTO | Proposed RPO | Reason and dependency | Related risks |
|---|---:|---:|---:|---|---|
| Store website (A6) | Critical | 4 hours | 1 hour | Customer-facing order intake is the first operational dependency; the values are planning targets, not an SLA. | R6, R1 |
| Order file (A1) | Critical | 4 hours | 1 hour | Orders are needed for shipping; limiting lost order changes to one hour is a scenario target. | R1 |
| Staff accounts (A5) | High | 4 hours for verified access restoration; suspected compromised accounts are disabled immediately | 1 hour for account/configuration records where backups exist | Operations depend on trusted access; recovery must not reactivate compromised accounts. | R2, R3 |
| Inventory database (A3) | High | 8 hours | 4 hours | Warehouse work can be temporarily limited, but delayed inventory accuracy affects picking/shipping. | R5 |
| Customer personal data (A2) | High | 8 hours | 4 hours | Needed for service and delivery; restore only through restricted, verified sources. | R3 |
| Payment reports (A4) | High | 8 hours | 4 hours | Payment gateway processing is external; NileCart's local reconciliation/report data must be recovered and reconciled. | R7 |
| Backup repository (A7) | Critical recovery dependency | 1 hour to identify and validate a usable restore point | 1 hour target for the newest usable copy | Member 1 describes a single-location backup and no prior restore test; a separate offline copy is a recommended gap closure. | R4 |
| Admin console/settings (A8) | Medium/High recovery dependency | 12 hours | 24 hours | Restore after identity and integrity checks; avoid rushing unsafe privileged access. | R8, R2 |

**Interpretation:** targets should be refined through business-owner interviews and dependency/SLA confirmation. An RPO is not achieved merely because a copied file has a matching hash; the organization must also demonstrate that the restored point is recent enough.

## 5. Dependencies and unresolved validation

1. Confirm whether A1, A3, A4, and A6 have backups, their frequency, retention, encryption, and tested restore instructions.
2. Confirm who owns each system and who can authorize business continuity/manual workarounds.
3. Confirm payment-gateway and hosting-provider support/availability assumptions; no real vendor has been assessed in this Member 4 package.
4. Confirm RTO/RPO, acceptable manual processing duration, and customer communications with the relevant fictional business owners.
5. Confirm CT3 implementation status. The local exercise in `restore_test/` proves only the sample-file procedure; it does not create an actual offline backup service.

## 6. Review cadence

Review this BIA and targets at least annually and after a major process/system change or a recovery exercise. Record approver, date, changes, and evidence in the final project report.
