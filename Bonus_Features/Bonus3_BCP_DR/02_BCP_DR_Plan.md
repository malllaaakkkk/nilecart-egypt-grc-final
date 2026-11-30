# Business Continuity and Disaster Recovery Plan (Member 4)

**Case:** NileCart Egypt (fictional)  
**Scope:** Academic tabletop plan for disruption to order intake, fulfillment, payment reconciliation, and supporting data.  
**Approval status:** Draft scenario plan. Names, roles, thresholds, and targets must be confirmed by business owners before any real use.

## 1. Objectives and activation

The plan aims to keep critical customer/order work safe during a disruption, recover systems from a known-good backup, and prevent corrupted or compromised data from being reintroduced. Activate the plan when a critical service is unavailable beyond its agreed threshold, integrity is in doubt, a backup appears corrupt, or a security incident makes normal access unsafe.

**Initial decision:** The fictional incident lead (Operations Manager or appointed delegate) declares a continuity event after consulting the IT administrator and affected process owner. For suspected cyber compromise, the IT administrator isolates affected systems first and does not restore until a clean recovery point is identified. No real contact details are included.

## 2. Roles (fictional role assignments)

| Role | Responsibility during disruption |
|---|---|
| Incident lead / Operations Manager | Declare and coordinate the event; set business priority; approve a temporary operational workaround; authorize return to normal operations with process owners. |
| IT administrator | Triage technical failure; isolate affected components; preserve relevant logs; validate identity/MFA; identify and restore a known-good backup; document timestamps and test results. |
| Warehouse Manager | Pause unsafe picking; use only an approved, time-limited verified pick list; reconcile picks and stock after recovery. |
| Finance Manager | Coordinate payment-gateway status and payment-report reconciliation; prevent duplicate payment actions; approve finance-related reconciliation. |
| Customer Support Lead | Use approved customer communication; avoid requesting passwords, card data, or unnecessary personal details; log customer follow-up references. |
| Process owners | Confirm service/data correctness, backlog reconciliation, and business acceptance before normal operations resume. |

These are role labels drawn from the project; they are not evidence that a real team has been assigned or trained.

## 3. Continuity actions by scenario

### Scenario A — Store website / order intake unavailable (A6, A1; R1/R6)

1. Incident lead records start time, symptoms, affected services, and decision to activate the plan.
2. IT checks hosting/network status and protects evidence; if compromise is suspected, isolate and escalate rather than repeatedly restarting the service.
3. If the outage is short and a pre-approved restricted workflow exists, support records only the minimum order reference/details in an access-controlled business location. Do not use personal email, consumer messaging, removable media, or uncontrolled local spreadsheets. If that safe workflow is not available, pause new order intake and communicate a service delay.
4. Do not collect or store payment-card data manually. Do not promise an order or payment until the payment gateway provides a valid reference.
5. On recovery, reconcile queued requests against the live order system, deduplicate, verify payment status, and close the temporary queue securely.

### Scenario B — Inventory or order data unavailable/corrupt (A1/A3/A7; R4/R5)

1. Stop writes to the affected data source and record last known-good timestamp.
2. IT preserves the affected copy/logs for investigation and identifies an isolated restore environment.
3. Select the latest verified backup that predates the suspected corruption; verify hashes where available. Never overwrite the only backup during recovery.
4. Restore A1/A3 to a separate location; validate counts, representative records, and timestamps with the Warehouse Manager and process owner.
5. Release read/write access gradually after approval; reconcile work done during the outage and record any data gap against the RPO.

### Scenario C — Suspected account compromise or admin-console misuse (A5/A8; R2/R8)

1. Disable suspected accounts and revoke sessions/tokens where the fictional platform supports it; preserve audit logs.
2. Keep affected privileged access isolated. Reissue access only after identity verification, password reset through the approved process, and MFA verification.
3. Check recent administrative changes and confirm a clean configuration baseline before restoring A8.
4. Treat account and settings recovery as a security incident; do not trade integrity for a shorter RTO.

### Scenario D — Payment gateway outage / reconciliation backlog (A4; R7)

1. Finance checks the fictional provider's status through its approved channel and records outage timing.
2. Do not retry ambiguous payment requests blindly and do not capture/store card details in a spreadsheet.
3. Keep gateway transaction/reference IDs and minimal reconciliation state in the approved finance process; queue unresolved items for review.
4. After service returns, Finance reconciles provider reports with NileCart order references and documents exceptions/approvals.

## 4. Disaster recovery sequence

1. **Declare and scope:** identify affected process, assets, start time, suspected cause, and safety/security risks.
2. **Contain:** isolate failed or potentially compromised systems; preserve available logs; prevent writes to corrupted data.
3. **Choose a recovery point:** select a backup with known creation time and integrity evidence; check it predates the incident.
4. **Restore in isolation:** restore the required dataset/system to a separate recovery location; do not overwrite the production source or only backup.
5. **Verify:** run hash comparisons when a reference hash exists; validate application start, required records, timestamps, role-based access, and representative business transactions using test/synthetic records.
6. **Approve return:** IT plus the relevant process owner confirm integrity and usability; the incident lead records the decision.
7. **Resume and reconcile:** restore normal service in priority order; reconcile temporary records/backlogs and flag data loss beyond RPO.
8. **Close and improve:** record actual RTO/RPO, root cause if known, lessons, owners, due dates, and next test date.

## 5. Backup safeguards and access

- Maintain a separate, protected offline or immutable backup copy as the proposed CT3 improvement; the project's initial risk description says backups were kept in one location and not test-restored, so do not describe this safeguard as already deployed.
- Restrict backup access to authorized IT roles; require MFA for privileged console access where supported; record access and restoration actions.
- Keep at least one known-good generation isolated from normal administrative credentials. Retention, encryption, key custody, and physical location must be set by the fictional system owner.
- Check backup job status and integrity on a defined schedule. Perform restore exercises at least quarterly in this academic proposal and after material backup changes; owners must confirm an operational cadence.
- Store no production secrets, personal information, or customer records in the demonstration test.

## 6. Exercise evidence and limitations

The repeatable sample-file test is in `restore_test/`. It copies three fictional CSV files, calculates SHA-256 hashes before and after a restore, checks a tampered test copy, measures elapsed time, and records a scenario-only data age. It is an actual local file operation but **not** a production restore, offline-backup validation, malware recovery, external-provider test, or proof that all RTO/RPO targets can be achieved.

**Minimum event record:** incident/test ID; start/restore timestamps; affected assets; backup timestamp; before/after hashes; elapsed restore time; data age; MATCH/MISMATCH; RTO/RPO result; approvals; issues and corrective action owner/date.

## 7. Post-exercise improvement actions

| Gap / improvement | Priority | Owner role | Evidence to close |
|---|---:|---|---|
| Validate proposed RTO/RPO with business owners | High | Incident lead + process owners | Dated approval and updated BIA |
| Implement and verify a separate offline/immutable backup | High | IT administrator | Configuration evidence and access test |
| Expand from sample files to an isolated, representative recovery exercise | High | IT administrator + process owners | Repeatable test log, hashes, timings, business sign-off |
| Confirm hosting/payment-provider escalation and continuity commitments | Medium | IT Manager / Finance Manager | Fictional vendor register and documented service assumptions |
| Train role owners on declaration, communications, and reconciliation | Medium | Incident lead | Attendance-free exercise record and after-action report |
