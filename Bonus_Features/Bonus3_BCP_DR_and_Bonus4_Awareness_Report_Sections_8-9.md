# Sections 8–9: Business Continuity, Disaster Recovery, and Security Awareness

**NileCart Egypt GRC Project — Member 4**  
**Academic case:** NileCart, its operations, sample records, and recovery scenario are fictional.  
**Status:** Proposed plan and prototype evidence; RTO/RPO values require business-owner validation.

## 8. Business Continuity and Disaster Recovery (BCP/DR)

### 8.1 Purpose and basis

This section extends the risk and asset work in Member 1's Sections 2–4. It addresses continuity of order intake and fulfillment, payment reconciliation, and recovery of supporting data. The source risk register identifies R4 (backup files kept in one location and never test-restored), R5 (inventory database outage), R6 (online-store outage), R1 (order-file loss), and R2 (staff-account compromise) as relevant. CT3—backup restoration testing and an offline copy—was selected in the project, but the source material does not establish that an offline copy has been deployed.

The case provides no outage history, approved service levels, or quantified process-impact interviews. Accordingly, this BIA and the target times below are reasoned academic assumptions and are not approved operational objectives.

### 8.2 BIA and recovery objectives

The highest recovery priority is restoring a trustworthy order-intake path and the order data required for fulfillment. Inventory is next; payment processing depends partly on a fictional external payment gateway. The case states that payment-card data is not stored by NileCart, so recovery focuses on service availability and reconciliation reports rather than cardholder data.

| Service/asset | Priority | Proposed RTO | Proposed RPO | Rationale / risks |
|---|---:|---:|---:|---|
| Online store A6 | Critical | 4 hours | 1 hour | Order intake is customer-facing; R6/R1. |
| Order file A1 | Critical | 4 hours | 1 hour | Orders are needed for shipping; R1. |
| Staff accounts A5 | High | 4 hours for verified access restoration | 1 hour for recoverable account/configuration records | Trusted access is needed, but suspected compromised accounts stay disabled; R2/R3. |
| Inventory database A3 | High | 8 hours | 4 hours | A prolonged outage stops picking/shipping; R5. |
| Customer data A2 | High | 8 hours | 4 hours | Needed for customer service and delivery; access must remain restricted; R3. |
| Payment reports A4 | High | 8 hours | 4 hours | Reconciliation depends on provider references; R7. |
| Backup repository A7 | Critical recovery dependency | 1 hour to identify/validate a usable restore point | 1 hour target for the newest usable copy | R4; validate copies before recovery. |
| Admin console/settings A8 | Medium/high recovery dependency | 12 hours | 24 hours | Restore only after integrity and privileged-access checks; R8/R2. |

RTO means target maximum time to restore usable service; RPO means target maximum age of data restored before the disruption. An equal or lower data age does not, by itself, prove that a production RPO has been met; the source backup schedule and incident time must also be evidenced.

### 8.3 Continuity and recovery approach

For a website interruption, the incident lead records the event and IT assesses whether the cause may be a security compromise. If a pre-approved restricted workflow exists, the business may temporarily queue only the minimum necessary order references in a controlled company location; otherwise, order intake is paused and customers are given a service-delay message. Personal email, uncontrolled spreadsheets, consumer file-sharing, and manual collection of payment-card data are prohibited in this scenario.

For corrupted or unavailable order/inventory data, IT stops writes, preserves relevant evidence, chooses a known-good backup that predates the incident, and restores to an isolated location rather than overwriting the source or only backup. The IT administrator and relevant process owner validate hashes, record timestamps, check representative records, and approve staged return to service. Suspected account compromise requires disabling the account, preserving logs, verifying identity, and requiring MFA before privileged access is restored. Finance reconciles payment references with the external provider and avoids blind retries that could create duplicate transactions.

The full step-by-step plan, roles, communications, access safeguards, and improvement actions are in `BCP_DR/02_BCP_DR_Plan.md`. Proposed RTO/RPO values should be confirmed by the fictional business owners before operational use.

### 8.4 Sample backup/restore exercise

A repeatable Node.js script copied three synthetic CSV files to a backup directory, restored them to a new directory, calculated SHA-256 digests before and after restoration, altered a separate disposable copy of the order file, and checked whether the altered copy had a different digest. The final run was recorded on 2026-11-30 at 13:37:47 UTC.

| File / check | SHA-256 before | SHA-256 after | Result |
|---|---|---|---|
| `inventory.csv` | `EFF7D3CC0B1BBFF691F596C4DDDC0306A76417C6910E95C3B2B8ED143D7BA9B7` | Same value | MATCH |
| `orders.csv` | `98AAE9F200E9860C3B74A8FA53F5C2787FDF297CB0CC5A7B591A4569C73C4D4F` | Same value | MATCH |
| `payment_summary.csv` | `742C3159AB08636AE1CF649F94CBF9D05B9C91D2B621147E78CE1E6691385815` | Same value | MATCH |
| Tampered disposable order copy | Original: `98AAE9F200E9860C3B74A8FA53F5C2787FDF297CB0CC5A7B591A4569C73C4D4F` | Modified: `2877046DDF6685FA1396DAD1DCAE50C5AFBC8CF133141CE4C18763F07154FCC3` | DETECTED |

The final measured local restore-and-check duration was **0.016 seconds** (run started 2026-11-30 at 13:37:47 UTC), below the illustrative four-hour RTO. The scenario metadata defines the source snapshot as **30 minutes** before the simulated incident (13:07:47 UTC), within the illustrative one-hour RPO. The age is a scenario value, not a measured production backup age; therefore the exercise does **not** prove production RTO/RPO achievement. Results and repeatable instructions are in `BCP_DR/restore_test/results/` and `BCP_DR/restore_test/README.md`.

SHA-256 checks help detect a content change when a trusted reference digest is available; hashing does not encrypt files or prevent modification. The exercise does not test a real application, offline/immutable backups, malware recovery, production throughput, or external-provider commitments.

## 9. Arabic Security Awareness Mini-App

### 9.1 Design and implementation

The static application is written in HTML, CSS, and JavaScript. It opens locally in a modern browser, uses Arabic right-to-left layout, and does not require a server, login, internet connection, analytics, or personal data. Six fictional multiple-choice scenarios cover phishing, unexpected MFA requests, safe handling of customer files, password sharing, unknown USB devices, and finance/backup requests. Each answer produces immediate feedback, an explanation, and a link to relevant risks or controls. The final screen reports a score, an interpretation, an answer review, and a retry option.

The app's content links to R2/R3/R4/R7/R8 and CT1/CT3/CT6/CT7/CT8. It complements awareness material by letting users practice situations rather than merely repeating poster text. Source files and run instructions are in `Awareness_App/`.

### 9.2 Test evidence

The Node.js logic test passed. It verified six scenarios, valid answer indexes, scenario feedback and control links, full/zero/partial score calculations, and score-band messages. The JavaScript files passed Node syntax checks. Browser-rendered screenshots show the welcome page, first scenario, correct-answer feedback, and an illustrative results screen. Responsive layout rules are included, but visual verification on the class's target browser and a physical mobile device remains pending. The sample results screen is a design preview—not an employee result or evidence of training completion.

### 9.3 Limitations

The app's score is formative feedback for six scenarios, not a scientific measure of staff awareness. It does not authenticate users, record completion, enforce a training policy, or replace an enterprise learning platform. Screenshots demonstrate interface states only. All scenarios and data are fictional.
